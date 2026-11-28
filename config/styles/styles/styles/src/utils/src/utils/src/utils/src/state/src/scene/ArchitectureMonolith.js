import * as THREE from 'three';

function createBeveledSlabGeometry(width, height, depth, bevel = 0.04) {
  const w = Math.max(0.1, width - bevel * 2);
  const h = Math.max(0.1, height - bevel * 2);
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;

  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.05, depth - bevel * 2),
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geom.center();
  return geom;
}

export class ArchitectureMonolith {
  constructor(config, qualityTier = 'high') {
    this.config = config;
    this.qualityTier = qualityTier;
    this.group = new THREE.Group();
    this.slabs = [];
    this.targetMorph = {
      'SRV-01': { spread: 1.0, tilt: 0.14, ringScale: 1.0 },
      'SRV-02': { spread: 1.45, tilt: -0.22, ringScale: 1.18 },
      'SRV-03': { spread: 0.78, tilt: 0.28, ringScale: 0.88 },
    };
    this.currentMorph = { spread: 1.0, tilt: 0.14, ringScale: 1.0 };

    this._buildMaterials();
    this._buildGrid();
    this._buildMonolithSlabs();
    this._buildKineticCore();
  }

  _buildMaterials() {
    const { palette } = this.config;
    const isLow = this.qualityTier === 'low';

    this.obsidianMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.obsidianCanvas),
      roughness: isLow ? 0.55 : 0.34,
      metalness: isLow ? 0.45 : 0.72,
    });

    this.panelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.elevatedPanel),
      roughness: 0.42,
      metalness: 0.62,
    });

    this.alabasterMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.alabasterText),
      roughness: 0.28,
      metalness: 0.25,
    });

    this.slateWireMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(palette.slateMetadata),
      transparent: true,
      opacity: 0.45,
    });

    this.orangeAccentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.signalOrange),
      emissive: new THREE.Color(palette.signalOrange),
      emissiveIntensity: 0.38,
      roughness: 0.3,
      metalness: 0.2,
    });

    this.orangeLineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(palette.signalOrange),
    });
  }

  _buildGrid() {
    const gridHelper = new THREE.GridHelper(18, 12, 0x5f6872, 0x242830);
    gridHelper.position.y = -3.4;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.32;
    this.group.add(gridHelper);

    const axisPoints = [
      new THREE.Vector3(-8, -3.39, 0),
      new THREE.Vector3(8, -3.39, 0),
      new THREE.Vector3(0, -3.39, -8),
      new THREE.Vector3(0, -3.39, 8),
    ];
    const axisGeom = new THREE.BufferGeometry().setFromPoints(axisPoints);
    const axes = new THREE.LineSegments(axisGeom, this.orangeLineMat);
    this.group.add(axes);
  }

  _buildMonolithSlabs() {
    const slabSpecs = [
      { w: 2.8, h: 4.4, d: 0.24, x: -2.1, y: 0.2, z: -0.6, mat: this.obsidianMat, baseSpread: -1 },
      { w: 2.3, h: 3.6, d: 0.2, x: 0.0, y: 0.5, z: 0.2, mat: this.panelMat, baseSpread: 0 },
      { w: 2.6, h: 4.1, d: 0.22, x: 2.1, y: 0.0, z: -0.4, mat: this.obsidianMat, baseSpread: 1 },
    ];

    slabSpecs.forEach((spec, idx) => {
      const geom = createBeveledSlabGeometry(spec.w, spec.h, spec.d, 0.035);
      const mesh = new THREE.Mesh(geom, spec.mat);
      mesh.position.set(spec.x, spec.y, spec.z);

      const edges = new THREE.EdgesGeometry(geom);
      const outline = new THREE.LineSegments(edges, idx === 1 ? this.orangeLineMat : this.slateWireMat);
      mesh.add(outline);

      this.group.add(mesh);
      this.slabs.push({
        mesh,
        baseX: spec.x,
        baseY: spec.y,
        baseZ: spec.z,
        baseSpread: spec.baseSpread,
        phase: idx * 1.1,
      });
    });
  }

  _buildKineticCore() {
    this.coreGroup = new THREE.Group();
    this.coreGroup.position.set(0, 0.35, 1.35);

    const octGeom = new THREE.OctahedronGeometry(0.95, 0);
    this.octSolid = new THREE.Mesh(octGeom, this.alabasterMat);
    this.octSolid.scale.setScalar(0.55);
    this.coreGroup.add(this.octSolid);

    const octEdges = new THREE.EdgesGeometry(octGeom);
    this.octWire = new THREE.LineSegments(octEdges, this.orangeLineMat);
    this.coreGroup.add(this.octWire);

    const ringGeom = new THREE.TorusGeometry(1.55, 0.024, 12, 64);
    this.gimbalOuter = new THREE.Mesh(ringGeom, this.orangeAccentMat);
    this.coreGroup.add(this.gimbalOuter);

    const innerRingGeom = new THREE.TorusGeometry(1.25, 0.018, 10, 48);
    this.gimbalInner = new THREE.Mesh(innerRingGeom, this.alabasterMat);
    this.gimbalInner.rotation.x = Math.PI / 3;
    this.coreGroup.add(this.gimbalInner);

    this.group.add(this.coreGroup);
  }

  setServicePreset(serviceId) {
    this.activePreset = this.targetMorph[serviceId] || this.targetMorph['SRV-01'];
  }

  update(elapsed, delta, serviceId, reducedMotion = false) {
    const target = this.targetMorph[serviceId] || this.targetMorph['SRV-01'];
    const lerpRate = Math.min(1, delta * 4.5);

    this.currentMorph.spread += (target.spread - this.currentMorph.spread) * lerpRate;
    this.currentMorph.tilt += (target.tilt - this.currentMorph.tilt) * lerpRate;
    this.currentMorph.ringScale += (target.ringScale - this.currentMorph.ringScale) * lerpRate;

    const motionScale = reducedMotion ? 0.15 : 1.0;

    this.slabs.forEach((s) => {
      s.mesh.position.x = s.baseX * this.currentMorph.spread;
      s.mesh.position.y =
        s.baseY + Math.sin(elapsed * 0.9 * motionScale + s.phase) * 0.12 * motionScale;
      s.mesh.rotation.y = this.currentMorph.tilt * 0.65;
    });

    if (this.coreGroup) {
      this.coreGroup.rotation.y = elapsed * 0.35 * motionScale;
      this.coreGroup.rotation.x = Math.sin(elapsed * 0.5 * motionScale) * 0.22;
      this.gimbalOuter.rotation.z = elapsed * 0.5 * motionScale;
      this.gimbalOuter.scale.setScalar(this.currentMorph.ringScale);
      this.gimbalInner.rotation.y = -elapsed * 0.65 * motionScale;
    }
  }

  dispose() {
    this.group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }
}
