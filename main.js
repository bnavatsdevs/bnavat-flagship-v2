/* BNAVAT // main.js — content, interaction layer and scene bootstrap (ES module). */

/* ================= CONTENT (exact BNAVAT copy) ================= */
const SITE = {
  hero: {
    eyebrow: 'DIGITAL ARCHITECTURE. WEB ENGINEERING. INTERFACE SYSTEMS.',
    headline: 'We engineer what the internet runs on.',
    subcopy: 'High-performance websites, scalable web applications and digital systems—engineered with precision, designed with intent, and built to move businesses forward.',
  },
  manifesto: {
    heading: 'Less noise. More architecture.',
    philosophy: 'A digital product is only as strong as the system beneath it. We approach every build as an engineered asset: clear structure, deliberate interfaces, maintainable code and performance measured in the real world. We do not add complexity to make a project look advanced. We remove what does not serve the product, strengthen what does, and document the decisions that keep the system reliable.',
    founderQuote: '“Founded by NAMAH and OM, BNAVAT is built around a simple standard: design with intent, engineer with discipline, and execute with accountability.”',
    pillars: [
      { code: '01', title: 'Geometric Precision', description: 'Every layout grid, spacing rhythm, typographic proportion, and spatial transition is governed by deterministic structural rules rather than ad-hoc decoration.' },
      { code: '02', title: 'Architecture Before Acceleration', description: 'We establish clear system boundaries, data models, API contracts, and modular components early so velocity increases without compounding technical debt.' },
      { code: '03', title: 'Performance Without Payload', description: 'Sub-second rendering, disciplined asset budgets, adaptive hardware scaling, and clean execution keep interfaces responsive across real-world networks and devices.' },
      { code: '04', title: 'Commercial & Legal Clarity', description: 'Transparent scopes, structured delivery milestones, documented architectural trade-offs, and explicit contractual terms protect both product vision and commercial risk.' },
    ],
  },
  capabilities: {
    heading: 'Engineered Systems. Deliberate Interfaces.',
    services: [
      {
        id: 'SRV-01', code: '01', name: 'WEB ENGINEERING', subtitle: 'Frontend Systems & Full-Stack Execution', scenePreset: 'engineering',
        summary: 'End-to-end engineering of high-throughput web applications, interactive surfaces, and resilient full-stack services built for long-term maintainability.',
        deliverables: ['Next.js App Router & TypeScript', 'WebGL / Three.js & GSAP Interactive Systems', 'API Design, Database Modeling & Edge Deployment', 'Core Web Vitals & Sub-Second Load Optimization'],
      },
      {
        id: 'SRV-02', code: '02', name: 'DIGITAL ARCHITECTURE', subtitle: 'System Boundaries & Cloud Infrastructure', scenePreset: 'architecture',
        summary: 'Blueprint-first system design defining request routing, caching layers, security controls, and fault-isolated data flows before heavy feature expansion.',
        deliverables: ['Edge Request Topology <18ms latency', 'Rate Limit + SSL', 'RSC Streaming', '1ms Cache Layer', 'Zero-Downtime CI/CD'],
      },
      {
        id: 'SRV-03', code: '03', name: 'UI/UX SYSTEMS', subtitle: 'Design Tokens & Interface Precision', scenePreset: 'ux',
        summary: 'Cohesive design systems and conversion-focused user journeys engineered around unmistakable hierarchy, accessibility, and reusable UI primitives.',
        deliverables: ['Deterministic 12-column grids', 'WCAG AAA monochrome contrast', 'Fluid typography', 'Interactive component libraries'],
      },
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js / R3F', 'GSAP', 'PostgreSQL', 'Supabase', 'Vercel', 'Figma'],
    stackNote: 'The final stack is selected per project; tools are defined in the signed Statement of Work.',
  },
  standard: {
    heading: 'A build is not finished when it looks finished.',
    items: [
      { code: '01', title: 'Performance Budgets', description: 'Strict bundle, asset weight, layout shift, and rendering frame budgets enforced before release so speed is preserved under real traffic.' },
      { code: '02', title: 'Responsive Precision', description: 'Deliberate adaptation across desktop, tablet, and touch viewports with safe touch targets, fluid type scales, and zero horizontal overflow.' },
      { code: '03', title: 'Accessibility Standard', description: 'Semantic landmarks, keyboard navigation, high-contrast legibility, reduced-motion respect, and clear focus states across interactive flows.' },
      { code: '04', title: 'Security Hygiene', description: 'Least-privilege access patterns, validated boundaries, safe transport/headers, and careful handling of secrets, sessions, and external inputs.' },
      { code: '05', title: 'Maintainable Codebase', description: 'Modular file structure, explicit domain naming, typed interfaces, and clear separation of concerns so engineers can evolve the system safely.' },
      { code: '06', title: 'Governance & QA', description: 'Structured pre-release checklists, cross-device verification, regression checks, and documented handoff artifacts before production sign-off.' },
    ],
  },
  protocol: {
    heading: 'Clear scope. Controlled milestones. No ambiguity.',
    stages: [
      { code: '01', label: 'DISCOVER', title: '01 DISCOVER — Objectives, Constraints & Scope Alignment', summary: 'Audit product goals, target users, commercial requirements, technical constraints, and success criteria to establish an unambiguous baseline.', artifacts: ['Stakeholder & system discovery brief', 'Functional & non-functional requirements', 'Signed Statement of Work (SOW) scope'] },
      { code: '02', label: 'ARCHITECT', title: '02 ARCHITECT — System Topology, Data & Integration Blueprint', summary: 'Define service boundaries, data models, API contracts, caching/edge flows, and third-party dependencies before writing production UI.', artifacts: ['System & data flow architecture spec', 'API & security boundary definitions', 'Risk & trade-off decision log'] },
      { code: '03', label: 'DESIGN', title: '03 DESIGN — Design Tokens, User Journeys & Interface System', summary: 'Translate user flows and brand identity into structured grids, tokens, states, and responsive interface specifications ready for implementation.', artifacts: ['Tokenized design system & component states', 'End-to-end user journey & conversion flows', 'Approved interactive design specifications'] },
      { code: '04', label: 'ENGINEER', title: '04 ENGINEER — Modular Implementation & System Integration', summary: 'Build frontend modules, backend services, database schemas, and interactive motion systems in disciplined, reviewable increments.', artifacts: ['Production application & API codebase', 'Database migrations & environment setup', 'Incremental staging builds & telemetry hooks'] },
      { code: '05', label: 'VERIFY', title: '05 VERIFY — Performance, Security, Accessibility & QA Audit', summary: 'Test real-world responsiveness, Core Web Vitals, edge cases, access controls, and functional integrity against every engineering standard.', artifacts: ['Performance & responsiveness verification report', 'Functional, accessibility & security QA pass', 'Issue resolution & release readiness sign-off'] },
      { code: '06', label: 'RELEASE', title: '06 RELEASE — Production Cutover, Observability & Handover', summary: 'Execute controlled deployment, verify live production health, and deliver documentation so your team can operate and scale with confidence.', artifacts: ['Zero-downtime production deployment', 'Monitoring, error tracking & DNS/SSL verification', 'Architecture documentation & operational handover'] },
    ],
  },
  benchmarks: {
    heading: 'Production Reference Systems.',
    systems: [
      {
        id: 'ARC-01', code: 'WEB INFRASTRUCTURE', title: 'Modular Enterprise Architecture & Design System',
        summary: 'High-speed static and edge-rendered web architecture anchored by shared design tokens, strict visual discipline, and sub-second first contentful paint.',
        previewNotes: ['Deterministic token cascade across surface, ink, and hairline border layers', 'Edge-cached asset delivery with zero layout shift on initial paint', 'Modular section blocks built for rapid campaign & product evolution'],
      },
      {
        id: 'ARC-02', code: 'INTERACTIVE 3D & MOTION', title: 'Hardware-Accelerated WebGL Brand Experience',
        summary: 'Spatial 3D product and brand stage engineered with adaptive pixel density, GPU-friendly geometry, and graceful fallback when hardware context is constrained.',
        previewNotes: ['Rendering quality that adapts automatically to each visitor’s device', 'Graceful fallback experience when hardware acceleration is unavailable', 'Scroll-choreographed camera framing with reduced-motion respect'],
      },
      {
        id: 'ARC-03', code: 'FULL-STACK APPLICATIONS', title: 'High-Throughput Client Portal & Workflow Engine',
        summary: 'Transactional application architecture combining strict relational integrity, authenticated session controls, and tamper-evident operational auditing.',
        previewNotes: ['Reliable relational transactions for multi-step workflows', 'Role-based access policies with authenticated, multi-factor sessions', 'Append-only audit ledger recording state transitions and actor context'],
      },
    ],
  },
  contact: {
    heading: 'Have a serious build in mind?',
    subcopy: 'Bring the objective. We will help define the system. Every project begins with a structured discovery review and a written Statement of Work.',
    email: 'bnavatops@gmail.com',
    waBusiness: 'https://wa.me/918126452110',
    channels: [
      { label: 'WhatsApp Business', url: 'https://wa.me/918126452110' },
      { label: 'Instagram', url: 'https://www.instagram.com/bnavat.builds?lqvp=MXZycTdrMzhxeG1oZA==' },
      { label: 'X / Twitter', url: 'https://x.com/bnavatbuilds' },
      { label: 'Threads', url: 'https://www.threads.com/@bnavat.builds' },
      { label: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbDblft0LKZFiQdXV83b' },
    ],
  },
  entityDisclosure: 'BNAVAT is an independent digital architecture and web engineering studio. For client engagements, partnerships, or privacy inquiries, contact bnavatops@gmail.com. Specific deliverables, commercial terms, and intellectual property rights are governed by a mutually executed Statement of Work (SOW).',
  legal: {
    privacy: {
      title: 'Privacy Policy', updated: 'Effective: 2026',
      sections: [
        { heading: '1. Scope & Contact', body: 'This Privacy Policy explains how BNAVAT handles information submitted through this website or direct correspondence. For business and privacy enquiries, contact bnavatops@gmail.com.' },
        { heading: '2. Information We Collect', body: 'When you send an inquiry through the contact form, WhatsApp or email, we receive the details you choose to provide—such as your name or venture name, email address or phone number, the service you need, and your project details. We do not ask for sensitive payment card credentials inside general inquiry forms.' },
        { heading: '3. How Information Is Used', body: 'Submitted inquiry details are used strictly to evaluate project fit, prepare scope discussions or written Statements of Work, and respond to requested inquiries. We do not sell personal contact lists to third-party data brokers.' },
        { heading: '4. Retention & Security', body: 'Inquiry records are retained only as long as reasonably required for project scoping, commercial follow-up, or record-keeping obligations, protected by reasonable technical and organizational safeguards.' },
      ],
    },
    terms: {
      title: 'Terms & Conditions', updated: 'Effective: 2026',
      sections: [
        { heading: '1. Informational Purpose & Scope', body: 'Content on this site presents BNAVAT’s engineering capabilities, reference architectures, and delivery methodology for informational purposes. Binding project scope, timelines, deliverables, and fees are governed solely by a written Statement of Work (SOW) or master agreement signed by the parties.' },
        { heading: '2. Reference Benchmarks & Illustrative Specs', body: 'Reference systems and architectural topologies illustrate engineering patterns, performance targets, and system designs. Specific client metrics and SLAs apply only where expressly committed in a signed agreement.' },
        { heading: '3. Acceptable Use', body: 'You agree not to misuse this website, interfere with its operation, attempt unauthorized access to underlying infrastructure, or submit unlawful, infringing, or harmful material.' },
        { heading: '4. Limitation of Liability', body: 'To the fullest extent permitted by applicable law, BNAVAT provides this informational website on an "as-is" and "as-available" basis without implied warranties. Contractual liability for engagements is governed by the executed agreement.' },
      ],
    },
    ip: {
      title: 'Intellectual Property Assignment', updated: 'Effective: 2026',
      sections: [
        { heading: '1. Studio Brand & Site Materials', body: 'All BNAVAT marks, wordmarks, visual compositions, 3D scene implementations, documentation, and site code belong to BNAVAT or their respective licensors unless otherwise stated in writing.' },
        { heading: '2. Client Deliverables & Assignment Mechanics', body: 'For custom client engagements, ownership and assignment of bespoke deliverables are defined explicitly in the signed Statement of Work or development agreement—typically taking effect upon full payment of agreed milestones.' },
        { heading: '3. Pre-Existing Tooling, Libraries & Know-How', body: 'BNAVAT retains ownership of pre-existing frameworks, internal utilities, architectural patterns, boilerplates, and general engineering know-how. Where such components are incorporated into a deliverable, the signed agreement defines the applicable license or usage rights.' },
        { heading: '4. Third-Party & Open-Source Components', body: 'Projects may incorporate third-party libraries, cloud services, or open-source packages governed by their respective licenses and terms.' },
      ],
    },
    cookies: {
      title: 'Cookie Policy', updated: 'Effective: 2026',
      sections: [
        { heading: '1. Essential Storage & State', body: 'Essential browser storage and session state support core site functionality, such as remembering your cookie preference selection and maintaining smooth interactive navigation.' },
        { heading: '2. Optional Telemetry & Preferences', body: 'Optional telemetry or analytics storage is gated behind your preference below. You can update your selection at any time from the footer or this drawer.' },
        { heading: '3. Browser Controls', body: 'You can also clear or restrict cookies and local storage directly through your browser settings, though disabling essential storage may affect saved preferences.' },
      ],
    },
  },
};

/* ================= HELPERS ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const boot = window.BNAVAT_BOOT || { set() {}, tier() {}, finish() {}, fail() {} };
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function safe(label, fn) {
  try { fn(); } catch (err) { console.error('[BNAVAT] ' + label + ' failed:', err); }
}

function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(label + ' timed out')), ms);
    promise.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}

let toastTimer = 0;
function toast(message) {
  const el = $('#toast');
  if (!el || !message) return;
  el.textContent = message;
  el.hidden = false;
  el.classList.remove('is-in');
  void el.offsetWidth;
  el.classList.add('is-in');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

function tablistKeys(container, selector) {
  if (!container) return;
  container.addEventListener('keydown', (e) => {
    const tabs = $$(selector, container);
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let n = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = tabs.length - 1;
    else return;
    e.preventDefault();
    tabs[n].focus();
    tabs[n].click();
  });
}

/* ================= SHARED RUNTIME STATE ================= */
let sceneApi = null;
let sectionIndex = 0;
let activePreset = 'engineering';

/* ================= HYDRATION ================= */
function cardHTML(item, extra = '') {
  return `<article class="card glass-panel spotlight-card reveal" data-spotlight style="--d:${extra}s">
    <span class="card__code mono">${esc(item.code)}</span>
    <h3 class="card__title">${esc(item.title)}</h3>
    <p class="card__desc">${esc(item.description)}</p>
  </article>`;
}

function hydrateHero() {
  $('#hero-eyebrow').textContent = SITE.hero.eyebrow;
  $('#hero-headline').innerHTML = esc(SITE.hero.headline).replace('internet', '<span class="accent">internet</span>');
  $('#hero-subcopy').textContent = SITE.hero.subcopy;
}

function hydrateManifesto() {
  $('#manifesto-heading').textContent = SITE.manifesto.heading;
  $('#manifesto-philosophy').textContent = SITE.manifesto.philosophy;
  $('#founder-quote-text').textContent = SITE.manifesto.founderQuote;
  $('#pillars-grid').innerHTML = SITE.manifesto.pillars.map((p, i) => cardHTML(p, (i * 0.07).toFixed(2))).join('');
}

function hydrateCapabilitiesStatic() {
  $('#capabilities-heading').textContent = SITE.capabilities.heading;
  $('#tech-chips').innerHTML = SITE.capabilities.techStack.map((t) => `<span class="chip mono">${esc(t)}</span>`).join('');
  $('#tech-matrix-note').textContent = SITE.capabilities.stackNote;
}

function hydrateStandards() {
  $('#standard-heading').textContent = SITE.standard.heading;
  $('#standards-grid').innerHTML = SITE.standard.items.map((p, i) => cardHTML(p, ((i % 3) * 0.07).toFixed(2))).join('');
}

function hydrateContactStatic() {
  $('#benchmarks-heading').textContent = SITE.benchmarks.heading;
  $('#protocol-heading').textContent = SITE.protocol.heading;
  $('#contact-heading').textContent = SITE.contact.heading;
  $('#contact-subcopy').textContent = SITE.contact.subcopy;
  $('#channels-list').innerHTML = SITE.contact.channels
    .map((c) => `<a class="channel mono" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(c.label)}</span><span aria-hidden="true">↗</span></a>`).join('');
  $('#entity-disclosure-box').textContent = SITE.entityDisclosure;
}

/* ================= CAPABILITIES SWITCHER ================= */
function initServices() {
  const tabs = $$('.service-tab');
  const panel = $('#service-detail-panel');
  const render = (id) => {
    const s = SITE.capabilities.services.find((x) => x.id === id) || SITE.capabilities.services[0];
    tabs.forEach((t) => {
      const on = t.dataset.serviceId === s.id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', 'tab-' + s.id.toLowerCase());
    panel.innerHTML = `<div class="service-detail__inner">
      <div class="service-detail__head">
        <span class="mono tag-signal">${esc(s.code)}</span>
        <h3 class="capability-title">${esc(s.name)}</h3>
        <p class="service-detail__sub mono">${esc(s.subtitle)}</p>
      </div>
      <p class="service-detail__summary">${esc(s.summary)}</p>
      <div><h4 class="label mono">DELIVERABLES</h4><ul class="check-list check-list--2">${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></div>
    </div>`;
    activePreset = s.scenePreset;
    if (sceneApi) sceneApi.setPreset(activePreset);
  };
  tabs.forEach((t) => t.addEventListener('click', () => render(t.dataset.serviceId)));
  tablistKeys($('.service-tabs'), '.service-tab');
  render('SRV-01');
}

/* ================= PROTOCOL STEPPER ================= */
function initProtocol() {
  const stepper = $('#protocol-stepper');
  const detail = $('#protocol-detail');
  const stages = SITE.protocol.stages;
  stepper.innerHTML = stages.map((s, i) => `<button type="button" role="tab" class="step" id="step-${s.code}" data-stage="${i}" aria-controls="protocol-detail" aria-selected="false" tabindex="-1">
    <span class="step__code mono">${esc(s.code)}</span><span class="step__label mono">${esc(s.label)}</span></button>`).join('');
  const buttons = $$('.step', stepper);
  const render = (i) => {
    const s = stages[i];
    buttons.forEach((b, k) => {
      b.classList.toggle('is-active', k === i);
      b.classList.toggle('is-past', k < i);
      b.setAttribute('aria-selected', String(k === i));
      b.tabIndex = k === i ? 0 : -1;
    });
    detail.setAttribute('aria-labelledby', 'step-' + s.code);
    detail.innerHTML = `<div class="protocol-detail__inner">
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.summary)}</p>
      <h4 class="label mono">STAGE ARTIFACTS</h4>
      <ul class="artifact-list">${s.artifacts.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      <div class="protocol-progress" aria-hidden="true"><i style="width:${((i + 1) / stages.length) * 100}%"></i></div>
    </div>`;
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => render(i)));
  tablistKeys(stepper, '.step');
  render(0);
}

/* ================= SELECTED WORK ================= */
function benchSvg(id, label) {
  const frame = '<rect x="1" y="1" width="238" height="78" rx="6" fill="none" stroke="#5F6872" stroke-opacity=".6"/>';
  let inner = '';
  if (id === 'ARC-01') {
    inner = '<rect x="14" y="14" width="212" height="14" rx="3" fill="#121212" stroke="#5F6872"/><rect x="14" y="34" width="150" height="14" rx="3" fill="#F4F3EE"/><rect x="14" y="54" width="90" height="12" rx="3" fill="#5F6872"/><rect x="212" y="54" width="14" height="12" rx="2" fill="#FF6A1A"/>';
  } else if (id === 'ARC-02') {
    inner = '<polygon points="120,10 158,40 120,70 82,40" fill="none" stroke="#F4F3EE" stroke-width="1.2"/><line x1="120" y1="10" x2="120" y2="70" stroke="#5F6872"/><line x1="82" y1="40" x2="158" y2="40" stroke="#5F6872"/><ellipse cx="120" cy="40" rx="56" ry="14" fill="none" stroke="#FF6A1A" stroke-width="1.2"/><circle cx="176" cy="40" r="3" fill="#FF6A1A"/>';
  } else {
    inner = '<rect x="14" y="26" width="38" height="28" rx="4" fill="#121212" stroke="#5F6872"/><rect x="76" y="26" width="38" height="28" rx="4" fill="#121212" stroke="#5F6872"/><rect x="138" y="26" width="38" height="28" rx="4" fill="#121212" stroke="#5F6872"/><rect x="190" y="26" width="38" height="28" rx="4" fill="#FF6A1A"/><path d="M52 40h24M114 40h24M176 40h14" stroke="#F4F3EE" stroke-opacity=".6"/>';
  }
  return `<svg class="bench__svg" viewBox="0 0 240 80" role="img" aria-label="${esc(label)} diagram">${frame}${inner}</svg>`;
}

function initBenchmarks() {
  $('#benchmarks-grid').innerHTML = SITE.benchmarks.systems.map((s, i) => `
    <article class="card bench glass-panel spotlight-card reveal" data-spotlight data-bench="${esc(s.id)}" style="--d:${(i * 0.08).toFixed(2)}s">
      <span class="card__code mono">${esc(s.code)}</span>
      <h3 class="bench__title">${esc(s.title)}</h3>
      <p class="bench__summary">${esc(s.summary)}</p>
      ${benchSvg(s.id, s.code)}
      <ul class="bench__notes">${s.previewNotes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
    </article>`).join('');
}

/* ================= CONTACT FORM (WhatsApp / Email) ================= */
function initContact() {
  const form = $('#contact-form');
  const nameEl = $('#cf-name');
  const contactEl = $('#cf-contact');
  const serviceEl = $('#cf-service');
  const detailsEl = $('#cf-details');
  const waBtn = $('#cf-whatsapp-btn');
  const mailBtn = $('#cf-email-btn');

  [nameEl, contactEl, detailsEl].forEach((el) => el.addEventListener('input', () => el.setAttribute('aria-invalid', 'false')));

  const isContact = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || (/^[+\d][\d\s().-]*$/.test(v) && v.replace(/\D/g, '').length >= 8);

  const validate = () => {
    let first = null;
    const mark = (el, ok) => { el.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (!ok && !first) first = el; };
    mark(nameEl, nameEl.value.trim().length >= 2);
    mark(contactEl, isContact(contactEl.value.trim()));
    mark(detailsEl, detailsEl.value.trim().length >= 10);
    if (first) { first.focus(); toast('PLEASE COMPLETE THE HIGHLIGHTED FIELDS'); return false; }
    return true;
  };

  const message = () => [
    'Hello BNAVAT, I would like to discuss a project.',
    '',
    'Name / Venture: ' + nameEl.value.trim(),
    'Email or Phone: ' + contactEl.value.trim(),
    'Service Needed: ' + serviceEl.value,
    '',
    'Project Details:',
    detailsEl.value.trim(),
  ].join('\n');

  form.addEventListener('submit', (e) => e.preventDefault());

  waBtn.addEventListener('click', (e) => {
    if (!validate()) { e.preventDefault(); return; }
    waBtn.href = SITE.contact.waBusiness + '?text=' + encodeURIComponent(message());
  });

  mailBtn.addEventListener('click', (e) => {
    if (!validate()) { e.preventDefault(); return; }
    const subject = 'BNAVAT Inquiry — ' + nameEl.value.trim();
    mailBtn.href = 'mailto:' + SITE.contact.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message());
  });
}

/* ================= LEGAL DRAWER + COOKIE PREFS ================= */
function initLegal() {
  const backdrop = $('#legal-drawer-backdrop');
  const panel = backdrop && $('.drawer-panel', backdrop);
  const body = backdrop && $('#legal-drawer-body', backdrop);
  const title = backdrop && $('#legal-drawer-title', backdrop);
  const tabs = backdrop ? $$('[data-legal-tab]', backdrop) : [];
  const readout = $('#cookie-status-readout');
  const banner = $('#cookie-consent-banner');
  if (!backdrop || !panel || !body || !title) {
    console.error('[BNAVAT] Legal reader markup is incomplete.');
    return;
  }

  const KEY = 'bnavat.telemetry';
  const CONSENT_KEY = 'bnavat.cookie-consent';
  let current = 'privacy';
  let lastFocus = null;
  let telemetryOn = false;

  try { telemetryOn = localStorage.getItem(KEY) === 'on'; } catch (e) { /* storage unavailable */ }

  const paintCookie = () => {
    const toggle = $('#cookie-analytics-toggle', body);
    const toggleText = $('#cookie-toggle-text', body);
    if (toggle) toggle.checked = telemetryOn;
    if (toggleText) toggleText.textContent = 'Analytics Cookies: ' + (telemetryOn ? 'On' : 'Off');
    if (readout) readout.textContent = telemetryOn ? 'COOKIES: ESSENTIAL + ANALYTICS' : 'COOKIES: ESSENTIAL ONLY';
  };

  const saveCookieChoice = (choice) => {
    telemetryOn = choice === 'all';
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      localStorage.setItem(KEY, telemetryOn ? 'on' : 'off');
    } catch (e) { /* storage unavailable */ }
    if (banner) banner.hidden = true;
    paintCookie();
  };

  if (banner) {
    try {
      banner.hidden = !!localStorage.getItem(CONSENT_KEY);
    } catch (e) {
      banner.hidden = false;
    }
    banner.addEventListener('click', (e) => {
      const button = e.target.closest('[data-cookie-choice]');
      if (button) saveCookieChoice(button.dataset.cookieChoice);
    });
  }

  body.addEventListener('change', (e) => {
    if (!e.target.matches('#cookie-analytics-toggle')) return;
    telemetryOn = e.target.checked;
    try { localStorage.setItem(KEY, telemetryOn ? 'on' : 'off'); } catch (err) { /* ignore */ }
    paintCookie();
    toast(telemetryOn ? 'ANALYTICS COOKIES ENABLED' : 'ESSENTIAL COOKIES ONLY');
  });

  const render = (key) => {
    const doc = SITE.legal[key] || SITE.legal.privacy;
    current = SITE.legal[key] ? key : 'privacy';
    title.textContent = doc.title;

    body.replaceChildren();
    const updated = document.createElement('p');
    updated.className = 'legal-updated mono';
    updated.textContent = doc.updated || 'Effective: 2026';
    body.appendChild(updated);

    (Array.isArray(doc.sections) ? doc.sections : []).forEach((section) => {
      const article = document.createElement('section');
      article.className = 'legal-sec';
      const heading = document.createElement('h4');
      heading.textContent = section.heading || '';
      const copy = document.createElement('p');
      copy.textContent = section.body || '';
      article.append(heading, copy);
      body.appendChild(article);
    });

    if (current === 'cookies') {
      const preferences = document.createElement('div');
      preferences.className = 'cookie-pref-box';
      preferences.innerHTML = `
        <div class="cookie-pref-box__copy">
          <strong class="mono">COOKIE PREFERENCES</strong>
          <p class="mono">Essential cookies stay active. You can choose whether to allow optional analytics cookies.</p>
        </div>
        <label class="switch">
          <input type="checkbox" id="cookie-analytics-toggle" />
          <span class="switch__slider" aria-hidden="true"></span>
          <span class="switch__label mono" id="cookie-toggle-text">Analytics Cookies: Off</span>
        </label>`;
      body.appendChild(preferences);
    }

    body.hidden = false;
    body.style.display = 'grid';
    body.scrollTop = 0;
    paintCookie();
    tabs.forEach((tab) => {
      const active = tab.dataset.legalTab === current;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
  };

  const open = (key) => {
    if (backdrop.hidden) lastFocus = document.activeElement;
    render(key);
    backdrop.hidden = false;
    document.documentElement.classList.add('is-locked');
    panel.focus();
  };

  const close = () => {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.documentElement.classList.remove('is-locked');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest('[data-legal-doc]');
    if (trigger) { open(trigger.dataset.legalDoc); return; }
    const tab = target.closest('[data-legal-tab]');
    if (tab && backdrop.contains(tab)) render(tab.dataset.legalTab);
  });
  const closeButton = $('#legal-close-btn', backdrop);
  if (closeButton) closeButton.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  tablistKeys($('.drawer-tabs', backdrop), '[data-legal-tab]');

  document.addEventListener('keydown', (e) => {
    if (backdrop.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const focusable = $$('button, input, [href], [tabindex]:not([tabindex="-1"])', panel).filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}
/* ================= NAV, SCROLL SPY, REVEAL, POINTER FX ================= */
function initNav() {
  const toggle = $('#nav-toggle');
  const nav = $('#primary-nav');
  const setOpen = (o) => { nav.classList.toggle('is-open', o); toggle.setAttribute('aria-expanded', String(o)); };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  const sections = $$('[data-scene-section]');
  const links = $$('[data-nav-section]');
  let current = '';
  const apply = (id) => {
    if (id === current) return;
    current = id;
    links.forEach((l) => {
      const on = l.dataset.navSection === id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    sectionIndex = Math.max(0, sections.findIndex((s) => s.id === id));
    if (sceneApi) sceneApi.setSection(sectionIndex);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) apply(en.target.dataset.sceneSection); });
    }, { rootMargin: '-42% 0px -52% 0px' });
    sections.forEach((s) => io.observe(s));
  }
}

function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) { items.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  items.forEach((el) => io.observe(el));
  setTimeout(() => items.forEach((el) => el.classList.add('is-in')), 6000);
}

function initPointerFx() {
  if (!finePointer) return;
  document.addEventListener('pointermove', (e) => {
    const t = e.target.closest && e.target.closest('[data-spotlight]');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  if (reduceMotion) return;
  $$('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
}

/* ================= WEBGL SCENE BOOTSTRAP ================= */
const THREE_URLS = [
  'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js',
  'https://unpkg.com/three@0.169.0/build/three.module.js',
];

async function loadThree() {
  let lastErr = null;
  for (const url of THREE_URLS) {
    try { return await withTimeout(import(url), 7000, 'three.js'); } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('three.js unavailable');
}

function pickTier() {
  const q = new URLSearchParams(location.search).get('quality');
  if (q === 'low' || q === 'balanced' || q === 'high') return { tier: q, lock: true };
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const save = !!(navigator.connection && navigator.connection.saveData);
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 520;
  let score = (cores >= 8 ? 2 : cores >= 4 ? 1 : 0) + (mem >= 8 ? 2 : mem >= 4 ? 1 : 0);
  if (coarse) score -= 1;
  if (small) score -= 1;
  if (save || reduceMotion) score -= 3;
  return { tier: score >= 3 ? 'high' : score >= 1 ? 'balanced' : 'low', lock: false };
}

const stageEl = () => $('#webgl-stage');
function setFallback(on, reason) {
  const fb = $('#webgl-fallback');
  if (!fb) return;
  fb.hidden = !on;
  if (on) {
    stageEl().classList.remove('is-live');
    if (reason) $('#webgl-fallback-reason').textContent = reason;
  }
}
function onTier(t) {
  boot.tier(t);
}
function freshCanvas() {
  const old = $('#spatial-canvas');
  const c = document.createElement('canvas');
  c.id = 'spatial-canvas';
  if (old) old.replaceWith(c); else stageEl().appendChild(c);
  return c;
}

let sceneBusy = false;
async function startScene() {
  if (sceneBusy) return;
  sceneBusy = true;
  setFallback(false);
  try {
    const THREE = await loadThree();
    const mod = await withTimeout(import('./scene.js'), 8000, 'scene module');
    if (sceneApi) { sceneApi.dispose(); sceneApi = null; }
    const canvas = freshCanvas();
    const picked = pickTier();
    sceneApi = mod.createScene(THREE, {
      canvas, tier: picked.tier, lockTier: picked.lock, reducedMotion: reduceMotion,
      onTier,
      onContextLost: () => setFallback(true, 'WebGL context was lost by the graphics driver. Architectural telemetry and interactive systems remain fully operational.'),
      onContextRestored: () => { setFallback(false); stageEl().classList.add('is-live'); },
    });
    sceneApi.setSection(sectionIndex);
    sceneApi.setPreset(activePreset);
    stageEl().classList.add('is-live');
    boot.set(92, 'SCENE ONLINE');
  } catch (err) {
    console.warn('[BNAVAT] WebGL scene unavailable:', err);
    setFallback(true, 'WebGL scene could not start (' + (err && err.message ? err.message : 'unknown error') + '). Architectural telemetry and interactive systems remain fully operational.');
  } finally {
    sceneBusy = false;
  }
}

/* ================= MAIN ================= */
(async function main() {
  boot.set(30, 'MOUNTING SHELL');
  safe('hero', hydrateHero);
  safe('manifesto', hydrateManifesto);
  safe('capabilities-static', hydrateCapabilitiesStatic);
  safe('standards', hydrateStandards);
  safe('contact-static', hydrateContactStatic);
  safe('services', initServices);
  safe('protocol', initProtocol);
  safe('benchmarks', initBenchmarks);
  safe('contact', initContact);
  safe('legal', initLegal);
  safe('nav', initNav);
  safe('pointer-fx', initPointerFx);
  safe('reveal', initReveal);
  window.__BNAVAT_READY = true;

  boot.set(60, 'SYSTEMS HYDRATED');
  boot.tier(pickTier().tier);

  const restore = $('#webgl-restore-btn');
  if (restore) restore.addEventListener('click', () => startScene());

  const scenePromise = startScene();
  await Promise.race([scenePromise, sleep(2400)]);
  boot.finish();
})();
