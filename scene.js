/* BNAVAT // scene.js — Three.js (r169) spatial engine. THREE is injected by main.js. */

export function createScene(THREE, opts = {}) {
  const canvas = opts.canvas;
  const reduced = !!opts.reducedMotion;
  const lockTier = !!opts.lockTier;

  const TIERS = {
    low: { dpr: 1, particles: 260 },
    balanced: { dpr: 1.25, particles: 720 },
    high: { dpr: 1.5, particles: 1500 },
  };
  const ORDER = ['low', 'balanced', 'high'];
  let tier = TIERS[opts.tier] ? opts.tier : 'balanced';

  let disposed = false;
  let lost = false;
  let running = false;
  let raf = 0;
  let last = 0;
  let downgraded = false;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  /* ---------- Renderer ---------- */
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas, antialias: tier !== 'low', alpha: true, powerPreference: 'high-performance', stencil: false,
    });
  } catch (err) {
    throw new Error('WebGL rendering context is unavailable on this device');
  }
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x111214, 11, 30);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  camera.position.set(1, 0.9, 10.5);

  /* ---------- 3-point lighting ---------- */
  const keyLight = new THREE.DirectionalLight(0xF4F3EE, 3.0);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);
  const fillLight = new THREE.PointLight(0x5F6872, 140, 0, 2);
  fillLight.position.set(-5, 2, 4);
  scene.add(fillLight);
  const rimLight = new THREE.PointLight(0xFF6A1A, 160, 0, 2);
  rimLight.position.set(2.5, 3, -5);
  scene.add(rimLight);
  scene.add(new THREE.AmbientLight(0x2a2f36, 0.9));

  /* ---------- Procedural architectural monolith ---------- */
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.45, roughness: 0.42 });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xF4F3EE, transparent: true, opacity: 0.3, toneMapped: false });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xFF6A1A, transparent: true, opacity: 0.9, toneMapped: false });

  const monolith = new THREE.Group();
  scene.add(monolith);

  const coreGeo = new THREE.BoxGeometry(1.1, 3.6, 1.1);
  monolith.add(new THREE.Mesh(coreGeo, darkMat));
  monolith.add(new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), edgeMat));

  const plinthGeo = new THREE.BoxGeometry(2.1, 0.16, 2.1);
  const plinth = new THREE.Mesh(plinthGeo, darkMat);
  plinth.position.y = -1.72;
  monolith.add(plinth);
  const plinthEdges = new THREE.LineSegments(new THREE.EdgesGeometry(plinthGeo), edgeMat);
  plinthEdges.position.y = -1.72;
  monolith.add(plinthEdges);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.22, 0.62), darkMat);
  cap.position.y = 1.91;
  monolith.add(cap);

  const finGeo = new THREE.BoxGeometry(0.07, 2.3, 0.34);
  [-1, 1].forEach((sx) => {
    [-1, 1].forEach((sz) => {
      const fin = new THREE.Mesh(finGeo, darkMat);
      fin.position.set(sx * 0.78, -0.5, sz * 0.78);
      fin.rotation.y = sx * sz * (Math.PI / 4);
      monolith.add(fin);
    });
  });

  const stripGeo = new THREE.BoxGeometry(1.13, 0.018, 1.13);
  [-1.2, -0.55, 0.1, 0.75, 1.4].forEach((y) => {
    const strip = new THREE.Mesh(stripGeo, glowMat);
    strip.position.y = y;
    monolith.add(strip);
  });
  const slit = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.012), glowMat);
  slit.position.set(0, 0.2, 0.557);
  monolith.add(slit);

  const pulseMat = new THREE.MeshBasicMaterial({ color: 0xFF6A1A, transparent: true, opacity: 0, toneMapped: false });
  const pulseRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.01, 6, 80), pulseMat);
  pulseRing.rotation.x = Math.PI / 2;
  monolith.add(pulseRing);

  const grid = new THREE.GridHelper(40, 40, 0x5F6872, 0x5F6872);
  grid.position.y = -1.8;
  grid.material.transparent = true;
  grid.material.opacity = 0.14;
  grid.material.depthWrite = false;
  scene.add(grid);

  /* ---------- Gyroscopic wireframe-to-solid octahedron ---------- */
  const gyro = new THREE.Group();
  gyro.position.set(1.9, 0.2, 1.2);
  scene.add(gyro);

  const octGeo = new THREE.OctahedronGeometry(0.62, 0);
  const solidMat = new THREE.MeshStandardMaterial({
    color: 0xF4F3EE, metalness: 0.5, roughness: 0.3, emissive: 0xFF6A1A, emissiveIntensity: 0.12,
    transparent: true, opacity: 0, flatShading: true,
  });
  const solid = new THREE.Mesh(octGeo, solidMat);
  const wireMat = new THREE.LineBasicMaterial({ color: 0xF4F3EE, transparent: true, opacity: 1, toneMapped: false });
  const wire = new THREE.LineSegments(new THREE.EdgesGeometry(octGeo), wireMat);
  gyro.add(solid);
  gyro.add(wire);

  const makeRing = (r, color, opacity) => new THREE.Mesh(
    new THREE.TorusGeometry(r, 0.006, 6, 96),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, toneMapped: false })
  );
  const gA = new THREE.Group();
  const gB = new THREE.Group();
  const gC = new THREE.Group();
  gA.add(makeRing(1.0, 0x5F6872, 0.9));
  gA.add(gB);
  gB.add(makeRing(1.18, 0xF4F3EE, 0.6));
  gB.add(gC);
  gC.add(makeRing(1.36, 0xFF6A1A, 0.85));
  gyro.add(gA);

  /* ---------- Signal-forge data-pulse particles ---------- */
  const MAX_P = TIERS.high.particles;
  const pPos = new Float32Array(MAX_P * 3);
  const pRad = new Float32Array(MAX_P);
  const pAng = new Float32Array(MAX_P);
  const pSpd = new Float32Array(MAX_P);
  const respawn = (i, randomY) => {
    pRad[i] = 0.7 + Math.pow(Math.random(), 0.6) * 6.5;
    pAng[i] = Math.random() * Math.PI * 2;
    pSpd[i] = 0.25 + Math.random() * 1.1;
    pPos[i * 3 + 1] = randomY ? -1.8 + Math.random() * 7 : -1.8;
  };
  for (let i = 0; i < MAX_P; i++) respawn(i, true);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xFF6A1A, size: 0.07, sizeAttenuation: true, transparent: true, opacity: 0.85,
    depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  });
  const points = new THREE.Points(pGeo, pMat);
  points.frustumCulled = false;
  scene.add(points);

  /* ---------- Scroll / choreography ---------- */
  const KEYS = [
    { p: [1.0, 0.9, 10.5], l: [-2.6, 0.2, 0] },
    { p: [-3.5, 1.8, 8.0], l: [2.2, 0.8, 0] },
    { p: [3.0, 0.4, 7.5], l: [-2.0, 0.2, 0] },
    { p: [-1.5, 3.2, 8.5], l: [1.8, 0.0, 0] },
    { p: [4.0, 2.0, 9.0], l: [-2.2, 0.6, 0] },
    { p: [-2.5, -0.5, 7.0], l: [2.0, 0.4, 0] },
    { p: [0.0, 1.2, 12.0], l: [-2.5, 0.6, 0] },
  ];
  let anchors = [];
  const recalcAnchors = () => {
    anchors = Array.from(document.querySelectorAll('[data-scene-section]'))
      .map((el) => el.getBoundingClientRect().top + window.scrollY);
  };
  const sectionFloat = () => {
    if (!anchors.length) return 0;
    const y = window.scrollY + window.innerHeight * 0.4;
    let i = 0;
    for (let k = 0; k < anchors.length; k++) if (y >= anchors[k]) i = k;
    const a = anchors[i];
    const b = i < anchors.length - 1 ? anchors[i + 1] : Math.max(a + 1, document.documentElement.scrollHeight);
    return i + clamp((y - a) / Math.max(1, b - a), 0, 1);
  };

  const camTarget = new THREE.Vector3();
  const lookNow = new THREE.Vector3(-2.6, 0.2, 0);
  const lookTarget = new THREE.Vector3();
  let progSm = 0;
  let px = 0, py = 0, pxS = 0, pyS = 0;
  let boost = 0;
  let pulseT = 0;
  const presetTargets = {
    engineering: { spin: 1.0, bias: 0.0, grid: 0.0 },
    architecture: { spin: 0.7, bias: -0.2, grid: 0.14 },
    ux: { spin: 1.3, bias: 0.35, grid: 0.04 },
  };
  let presetTarget = presetTargets.engineering;
  const preset = { spin: 1, bias: 0, grid: 0 };

  const onPointer = (e) => {
    if (reduced || e.pointerType === 'touch') return;
    px = (e.clientX / window.innerWidth - 0.5) * 2;
    py = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  /* ---------- Sizing / quality ---------- */
  const dprFor = (t) => Math.max(1, Math.min(window.devicePixelRatio || 1, TIERS[t].dpr));
  let lastW = 0, lastH = 0;
  const resize = (force) => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (!force && w === lastW && h === lastH) return;
    lastW = w; lastH = h;
    renderer.setPixelRatio(dprFor(tier));
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  };
  const onResize = () => { resize(false); recalcAnchors(); };
  window.addEventListener('resize', onResize);
  let ro = null;
  if ('ResizeObserver' in window) { ro = new ResizeObserver(recalcAnchors); ro.observe(document.body); }

  const applyTier = (next) => {
    tier = next;
    renderer.setPixelRatio(dprFor(tier));
    renderer.setSize(lastW || window.innerWidth, lastH || window.innerHeight, false);
    pGeo.setDrawRange(0, TIERS[tier].particles);
    if (typeof opts.onTier === 'function') opts.onTier(tier);
  };

  let ema = 16.7, slow = 0, fast = 0, cooldown = 4000, warm = 0;
  const adapt = (ms) => {
    if (lockTier) return;
    if (warm < 60) { warm++; return; }
    ema = ema * 0.95 + ms * 0.05;
    cooldown -= ms;
    if (cooldown > 0) return;
    const idx = ORDER.indexOf(tier);
    if (ema > 26) { slow++; fast = 0; }
    else if (ema < 18.5) { fast++; slow = 0; }
    else { slow = 0; fast = 0; }
    if (slow > 45 && idx > 0) {
      downgraded = true; slow = 0; cooldown = 5000; ema = 16.7;
      applyTier(ORDER[idx - 1]);
    } else if (fast > 600 && idx < ORDER.length - 1 && !downgraded) {
      fast = 0; cooldown = 5000;
      applyTier(ORDER[idx + 1]);
    }
  };

  /* ---------- Update + render ---------- */
  const update = (dt, t) => {
    const ts = reduced ? 0.15 : 1;
    const f = sectionFloat();
    const i = Math.min(Math.floor(f), KEYS.length - 1);
    const frac = f - Math.floor(f);
    const s = smooth(clamp((frac - 0.5) / 0.5, 0, 1));
    const A = KEYS[Math.min(i, KEYS.length - 1)];
    const B = KEYS[Math.min(i + 1, KEYS.length - 1)];
    const wide = clamp((camera.aspect - 0.75) / 0.85, 0, 1);
    const prog = clamp(f / (KEYS.length - 1), 0, 1);

    pxS += (px - pxS) * (1 - Math.exp(-dt * 3));
    pyS += (py - pyS) * (1 - Math.exp(-dt * 3));

    camTarget.set(
      lerp(A.p[0], B.p[0], s) + pxS * 0.4,
      lerp(A.p[1], B.p[1], s) - pyS * 0.25,
      lerp(A.p[2], B.p[2], s) + (1 - wide) * 5
    );
    lookTarget.set(lerp(A.l[0], B.l[0], s) * wide, lerp(A.l[1], B.l[1], s), lerp(A.l[2], B.l[2], s));
    const k = 1 - Math.exp(-dt * 3.2);
    camera.position.lerp(camTarget, k);
    lookNow.lerp(lookTarget, k);
    camera.lookAt(lookNow);

    progSm += (prog - progSm) * (1 - Math.exp(-dt * 4));
    const kp = 1 - Math.exp(-dt * 2.5);
    preset.spin += (presetTarget.spin - preset.spin) * kp;
    preset.bias += (presetTarget.bias - preset.bias) * kp;
    preset.grid += (presetTarget.grid - preset.grid) * kp;
    boost = Math.max(0, boost - dt * 0.9);

    monolith.rotation.y = t * 0.07 * ts + progSm * 2.4;
    gA.rotation.x = t * 0.6 * ts * preset.spin;
    gB.rotation.y = t * 0.45 * ts * preset.spin;
    gC.rotation.z = t * 0.3 * ts * preset.spin;
    solid.rotation.y = wire.rotation.y = t * 0.5 * ts * preset.spin;
    solid.rotation.x = wire.rotation.x = t * 0.3 * ts * preset.spin;
    gyro.position.y = 0.2 + Math.sin(t * 0.8 * ts) * 0.12;

    const base = smooth(clamp((progSm - 0.06) / 0.38, 0, 1)) * (1 - 0.55 * smooth(clamp((progSm - 0.78) / 0.22, 0, 1)));
    const mix = clamp(base + preset.bias, 0, 1);
    solidMat.opacity = mix * 0.92;
    solidMat.emissiveIntensity = 0.1 + boost * 0.8;
    wireMat.opacity = 1 - mix * 0.75;
    grid.material.opacity = 0.14 + preset.grid;

    pulseT = (pulseT + dt * ts * (0.35 + boost * 0.9)) % 1;
    pulseRing.position.y = -1.7 + pulseT * 3.6;
    pulseMat.opacity = Math.sin(pulseT * Math.PI) * 0.9;

    const count = TIERS[tier].particles;
    const speedMul = ts * (1 + boost * 2.2);
    for (let n = 0; n < count; n++) {
      let y = pPos[n * 3 + 1] + pSpd[n] * dt * speedMul;
      if (y > 5.2) { respawn(n, false); y = pPos[n * 3 + 1]; }
      pAng[n] += dt * 0.12 * pSpd[n] * ts;
      pPos[n * 3] = Math.cos(pAng[n]) * pRad[n];
      pPos[n * 3 + 1] = y;
      pPos[n * 3 + 2] = Math.sin(pAng[n]) * pRad[n] - 0.5;
    }
    pGeo.attributes.position.needsUpdate = true;
    pMat.opacity = clamp(0.8 + boost * 0.2, 0, 1);
  };

  const frame = (now) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dtMs = now - last;
    last = now;
    const dt = Math.min(dtMs / 1000, 0.05);
    update(dt, now / 1000);
    renderer.render(scene, camera);
    adapt(dtMs);
  };
  const start = () => {
    if (running || lost || disposed || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  const onVisibility = () => { if (document.hidden) stop(); else start(); };
  document.addEventListener('visibilitychange', onVisibility);

  const onLost = (e) => {
    e.preventDefault();
    if (disposed) return;
    lost = true;
    stop();
    if (typeof opts.onContextLost === 'function') opts.onContextLost();
  };
  const onRestored = () => {
    if (disposed) return;
    lost = false;
    resize(true);
    start();
    if (typeof opts.onContextRestored === 'function') opts.onContextRestored();
  };
  canvas.addEventListener('webglcontextlost', onLost, false);
  canvas.addEventListener('webglcontextrestored', onRestored, false);

  /* ---------- Public API ---------- */
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    stop();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.removeEventListener('webglcontextlost', onLost, false);
    canvas.removeEventListener('webglcontextrestored', onRestored, false);
    if (ro) ro.disconnect();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    renderer.dispose();
    try { renderer.forceContextLoss(); } catch (e) { /* ignore */ }
  };

  pGeo.setDrawRange(0, TIERS[tier].particles);
  resize(true);
  recalcAnchors();
  renderer.render(scene, camera);
  if (typeof opts.onTier === 'function') opts.onTier(tier);
  start();

  return {
    get tier() { return tier; },
    setTier(next) { if (TIERS[next]) applyTier(next); },
    setPreset(name) { presetTarget = presetTargets[name] || presetTargets.engineering; boost = Math.max(boost, 0.5); },
    setSection() { boost = 1; },
    start, stop, resize: () => resize(true), dispose,
  };
}
