export const SITE_CONFIG = {
  brandName: 'BNAVAT',
  fullTitle: 'BNAVAT | Digital Architecture & Web Engineering Studio',
  contactEmail: 'bnavatbuilds@gmail.com',
  studioEmail: 'bnavatdevs@gmail.com',
  whatsappDispatchUrl: 'https://whatsapp.com/channel/0029VbDblft0LKZFiQdXV83b',
  copyright: '© 2026 BNAVAT. All rights reserved. — BUILT BY BNAVAT',
  entityDisclosure:
    'Entity Disclosure: BNAVAT is currently an unincorporated technology venture. Website visitors should contact bnavatbuilds@gmail.com for business and privacy enquiries. The identity of the contracting party for a project, and the rights and obligations of the parties, will be stated in the relevant signed agreement.',

  palette: {
    obsidianCanvas: '#111214',
    elevatedPanel: '#121212',
    alabasterText: '#F4F3EE',
    slateMetadata: '#5F6872',
    signalOrange: '#FF6A1A',
  },

  hero: {
    eyebrow: 'DIGITAL ARCHITECTURE. WEB ENGINEERING. INTERFACE SYSTEMS.',
    headline: 'We engineer what the internet runs on.',
    subcopy:
      'High-performance websites, scalable web applications and digital systems—engineered with precision, designed with intent, and built to move businesses forward.',
    telemetry: [
      { label: 'EDGE TOPOLOGY', value: '< 18ms P99' },
      { label: 'FRAME BUDGET', value: '60 FPS TARGET' },
      { label: 'DPR CLAMP', value: '[1.0, 1.5]' },
      { label: 'VERIFICATION', value: '6-GATE PROTOCOL' },
    ],
  },

  manifesto: {
    heading: 'Less noise. More architecture.',
    philosophy:
      'A digital product is only as strong as the system beneath it. We approach every build as an engineered asset: clear structure, deliberate interfaces, maintainable code and performance measured in the real world. We do not add complexity to make a project look advanced. We remove what does not serve the product, strengthen what does, and document the decisions that keep the system reliable.',
    founderQuote:
      '“Founded by NAMAH and OM, BNAVAT is built around a simple standard: design with intent, engineer with discipline, and execute with accountability.”',
    pillars: [
      {
        code: '01',
        title: 'Geometric Precision',
        description:
          'Every layout grid, spacing rhythm, typographic proportion, and spatial transition is governed by deterministic structural rules rather than ad-hoc decoration.',
      },
      {
        code: '02',
        title: 'Architecture Before Acceleration',
        description:
          'We establish clear system boundaries, data models, API contracts, and modular components early so velocity increases without compounding technical debt.',
      },
      {
        code: '03',
        title: 'Performance Without Payload',
        description:
          'Sub-second rendering, disciplined asset budgets, adaptive hardware scaling, and clean execution keep interfaces responsive across real-world networks and devices.',
      },
      {
        code: '04',
        title: 'Commercial & Legal Clarity',
        description:
          'Transparent scopes, structured delivery milestones, documented architectural trade-offs, and explicit contractual terms protect both product vision and commercial risk.',
      },
    ],
  },

  capabilities: {
    heading: 'Engineered Systems. Deliberate Interfaces.',
    services: [
      {
        id: 'SRV-01',
        code: 'SRV-01',
        name: 'WEB ENGINEERING',
        subtitle: 'Frontend Systems & Full-Stack Execution',
        scenePreset: 'engineering',
        summary:
          'End-to-end engineering of high-throughput web applications, interactive surfaces, and resilient full-stack services built for long-term maintainability.',
        deliverables: [
          'Next.js App Router & TypeScript',
          'WebGL / Three.js & GSAP Interactive Systems',
          'API Design, Database Modeling & Edge Deployment',
          'Core Web Vitals & Sub-Second Load Optimization',
        ],
        metrics: [
          { key: 'TARGET FCP', val: '< 0.80s' },
          { key: 'TYPE SAFETY', val: 'STRICT TS' },
          { key: 'RELEASE CADENCE', val: 'ATOMIC CI/CD' },
        ],
      },
      {
        id: 'SRV-02',
        code: 'SRV-02',
        name: 'DIGITAL ARCHITECTURE',
        subtitle: 'System Boundaries & Cloud Infrastructure',
        scenePreset: 'architecture',
        summary:
          'Blueprint-first system design defining request routing, caching layers, security controls, and fault-isolated data flows before heavy feature expansion.',
        deliverables: [
          'Edge Request Topology <18ms latency',
          'Rate Limit + SSL',
          'RSC Streaming',
          '1ms Cache Layer',
          'Zero-Downtime CI/CD',
        ],
        metrics: [
          { key: 'EDGE LATENCY', val: '<18ms' },
          { key: 'CACHE HIT', val: '1ms LAYER' },
          { key: 'UPTIME POSTURE', val: 'ZERO-DOWNTIME' },
        ],
      },
      {
        id: 'SRV-03',
        code: 'SRV-03',
        name: 'UI/UX SYSTEMS',
        subtitle: 'Design Tokens & Interface Precision',
        scenePreset: 'ux',
        summary:
          'Cohesive design systems and conversion-focused user journeys engineered around unmistakable hierarchy, accessibility, and reusable UI primitives.',
        deliverables: [
          'Deterministic 12-column grids',
          'WCAG AAA monochrome contrast',
          'Fluid typography',
          'Interactive component libraries',
        ],
        metrics: [
          { key: 'GRID SYSTEM', val: '12-COL LOCK' },
          { key: 'CONTRAST', val: 'WCAG AAA' },
          { key: 'TOKEN SYNC', val: '1:1 CODE' },
        ],
      },
    ],
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Three.js / R3F',
      'GSAP',
      'PostgreSQL',
      'Supabase',
      'Vercel',
      'Figma',
    ],
    stackNote:
      'The final stack is selected per project; tools are defined in the signed Statement of Work.',
  },

  standard: {
    heading: 'A build is not finished when it looks finished.',
    items: [
      {
        code: '01',
        title: 'Performance Budgets',
        description:
          'Strict bundle, asset weight, layout shift, and rendering frame budgets enforced before release so speed is preserved under real traffic.',
      },
      {
        code: '02',
        title: 'Responsive Precision',
        description:
          'Deliberate adaptation across desktop, tablet, and touch viewports with safe touch targets, fluid type scales, and zero horizontal overflow.',
      },
      {
        code: '03',
        title: 'Accessibility Standard',
        description:
          'Semantic landmarks, keyboard navigation, high-contrast legibility, reduced-motion respect, and clear focus states across interactive flows.',
      },
      {
        code: '04',
        title: 'Security Hygiene',
        description:
          'Least-privilege access patterns, validated boundaries, safe transport/headers, and careful handling of secrets, sessions, and external inputs.',
      },
      {
        code: '05',
        title: 'Maintainable Codebase',
        description:
          'Modular file structure, explicit domain naming, typed interfaces, and clear separation of concerns so engineers can evolve the system safely.',
      },
      {
        code: '06',
        title: 'Governance & QA',
        description:
          'Structured pre-release checklists, cross-device verification, regression checks, and documented handoff artifacts before production sign-off.',
      },
    ],
  },

  protocol: {
    heading: 'Clear scope. Controlled milestones. No ambiguity.',
    stages: [
      {
        code: '01',
        label: 'DISCOVER',
        title: '01 DISCOVER — Objectives, Constraints & Scope Alignment',
        summary:
          'Audit product goals, target users, commercial requirements, technical constraints, and success criteria to establish an unambiguous baseline.',
        artifacts: [
          'Stakeholder & system discovery brief',
          'Functional & non-functional requirements',
          'Signed Statement of Work (SOW) scope',
        ],
      },
      {
        code: '02',
        label: 'ARCHITECT',
        title: '02 ARCHITECT — System Topology, Data & Integration Blueprint',
        summary:
          'Define service boundaries, data models, API contracts, caching/edge flows, and third-party dependencies before writing production UI.',
        artifacts: [
          'System & data flow architecture spec',
          'API & security boundary definitions',
          'Risk & trade-off decision log',
        ],
      },
      {
        code: '03',
        label: 'DESIGN',
        title: '03 DESIGN — Design Tokens, User Journeys & Interface System',
        summary:
          'Translate user flows and brand identity into structured grids, tokens, states, and responsive interface specifications ready for implementation.',
        artifacts: [
          'Tokenized design system & component states',
          'End-to-end user journey & conversion flows',
          'Approved interactive design specifications',
        ],
      },
      {
        code: '04',
        label: 'ENGINEER',
        title: '04 ENGINEER — Modular Implementation & System Integration',
        summary:
          'Build frontend modules, backend services, database schemas, and interactive motion systems in disciplined, reviewable increments.',
        artifacts: [
          'Production application & API codebase',
          'Database migrations & environment setup',
          'Incremental staging builds & telemetry hooks',
        ],
      },
      {
        code: '05',
        label: 'VERIFY',
        title: '05 VERIFY — Performance, Security, Accessibility & QA Audit',
        summary:
          'Test real-world responsiveness, Core Web Vitals, edge cases, access controls, and functional integrity against every engineering standard.',
        artifacts: [
          'Performance & responsiveness verification report',
          'Functional, accessibility & security QA pass',
          'Issue resolution & release readiness sign-off',
        ],
      },
      {
        code: '06',
        label: 'RELEASE',
        title: '06 RELEASE — Production Cutover, Observability & Handover',
        summary:
          'Execute controlled deployment, verify live production health, and deliver documentation so your team can operate and scale with confidence.',
        artifacts: [
          'Zero-downtime production deployment',
          'Monitoring, error tracking & DNS/SSL verification',
          'Architecture documentation & operational handover',
        ],
      },
    ],
  },

  benchmarks: {
    heading: 'Production Reference Systems.',
    systems: [
      {
        id: 'ARC-01',
        code: 'ARC-01 / SOVEREIGN WEB INFRASTRUCTURE',
        title: 'Modular Enterprise Architecture & Design System',
        summary:
          'High-speed static and edge-rendered web architecture anchored by shared design tokens, strict visual discipline, and sub-second first contentful paint.',
        highlightMetric: 'FCP: 0.62s',
        tokens: ['#121212', '#F4F3EE', '#5F6872'],
        previewNotes: [
          'Deterministic token cascade across surface, ink, and hairline border layers',
          'Edge-cached asset delivery with zero layout shift on initial paint',
          'Modular section blocks built for rapid campaign & product evolution',
        ],
        topologyJson: {
          systemId: 'ARC-01',
          classification: 'SOVEREIGN_WEB_INFRASTRUCTURE',
          metrics: {
            fcp: '0.62s',
            layoutShift: '0.00 CLS',
          },
          designTokens: {
            surface: '#121212',
            ink: '#F4F3EE',
            mutedAxis: '#5F6872',
            signalAccent: '#FF6A1A',
          },
          pipeline: [
            'Edge CDN PoP',
            'Tokenized Design System',
            'Static + Streaming Hydration',
          ],
        },
      },
      {
        id: 'ARC-02',
        code: 'ARC-02 / INTERACTIVE 3D & MOTION',
        title: 'Hardware-Accelerated WebGL Brand Experience',
        summary:
          'Spatial 3D product and brand stage engineered with adaptive pixel density, GPU-friendly geometry, and graceful fallback when hardware context is constrained.',
        highlightMetric: '60 FPS LOCKED',
        tokens: ['#111214', '#FF6A1A', '#F4F3EE'],
        previewNotes: [
          'Adaptive DPR cap [1, 1.5] paired with automatic device quality scaling',
          'Graceful webglcontextlost handler and static SVG/UI fallback state',
          'Scroll-choreographed camera framing with reduced-motion respect',
        ],
        topologyJson: {
          systemId: 'ARC-02',
          classification: 'INTERACTIVE_3D_AND_MOTION',
          frameTarget: '60 FPS LOCKED',
          rendererConfig: {
            dprClamp: [1, 1.5],
            qualityTiers: ['low', 'balanced', 'high'],
            contextLossRecovery: true,
            staticFallback: 'inline-svg-and-state-panel',
          },
          motionRules: {
            respectsReducedMotion: true,
            pausesOnHiddenTab: true,
          },
        },
      },
      {
        id: 'ARC-03',
        code: 'ARC-03 / FULL-STACK APPLICATION SYSTEM',
        title: 'High-Throughput Client Portal & Workflow Engine',
        summary:
          'Transactional application architecture combining strict relational integrity, authenticated session controls, and tamper-evident operational auditing.',
        highlightMetric: 'ZERO_TRUST_PORTAL // RLS + AUDIT LEDGER',
        tokens: ['#121212', '#5F6872', '#FF6A1A'],
        previewNotes: [
          'ACID-compliant relational transactions for multi-step workflows',
          'Row-level security (RLS) policies with JWT + MFA session enforcement',
          'Append-only audit ledger recording state transitions and actor context',
        ],
        topologyJson: {
          systemId: 'ARC-03',
          classification: 'FULL_STACK_APPLICATION_SYSTEM',
          securityProfile: 'ZERO_TRUST_PORTAL // RLS + AUDIT LEDGER',
          dataIntegrity: 'ACID compliant',
          identityAndAccess: ['JWT', 'MFA', 'Row-Level Security (RLS)'],
          observability: 'immutable audit log',
        },
      },
    ],
  },

  contact: {
    heading: 'Have a serious build in mind?',
    subcopy:
      'Bring the objective. We will help define the system. Every project begins with a structured discovery review and a written Statement of Work.',
    channels: [
      { label: 'Instagram', url: 'https://www.instagram.com/bnavat.builds?lqvp=MXZycTdrMzhxeG1oZA==' },
      { label: 'X / Twitter', url: 'https://x.com/bnavatbuilds' },
      { label: 'Threads', url: 'https://www.threads.com/@bnavat.builds' },
      { label: 'WhatsApp', url: 'https://whatsapp.com/channel/0029VbDblft0LKZFiQdXV83b' },
    ],
  },

  legal: {
    privacy: {
      title: 'Privacy Policy',
      updated: 'Effective 2026 // BNAVAT Governance',
      sections: [
        {
          heading: '1. Scope & Contact',
          body: 'This Privacy Policy explains how BNAVAT handles information submitted through this website or direct correspondence. For business and privacy enquiries, contact bnavatbuilds@gmail.com.',
        },
        {
          heading: '2. Information We Collect',
          body: 'When you prepare a Statement of Work (SOW) brief or reach out directly, we receive the details you choose to provide—such as your name or venture name, email address, selected service track, budget range, and project notes. We do not ask for sensitive payment card credentials inside general inquiry forms.',
        },
        {
          heading: '3. How Information Is Used',
          body: 'Submitted brief details are used strictly to evaluate project fit, prepare scope discussions or written Statements of Work, and respond to requested inquiries. We do not sell personal contact lists to third-party data brokers.',
        },
        {
          heading: '4. Retention & Security',
          body: 'Inquiry records are retained only as long as reasonably required for project scoping, commercial follow-up, or record-keeping obligations, protected by reasonable technical and organizational safeguards.',
        },
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      updated: 'Effective 2026 // BNAVAT Governance',
      sections: [
        {
          heading: '1. Informational Purpose & Scope',
          body: 'Content on this site presents BNAVAT’s engineering capabilities, reference architectures, and delivery methodology for informational purposes. Binding project scope, timelines, deliverables, and fees are governed solely by a written Statement of Work (SOW) or master agreement signed by the parties.',
        },
        {
          heading: '2. Reference Benchmarks & Illustrative Specs',
          body: 'Reference systems and architectural topologies illustrate engineering patterns, performance targets, and system designs. Specific client metrics and SLAs apply only where expressly committed in a signed agreement.',
        },
        {
          heading: '3. Acceptable Use',
          body: 'You agree not to misuse this website, interfere with its operation, attempt unauthorized access to underlying infrastructure, or submit unlawful, infringing, or harmful material.',
        },
        {
          heading: '4. Limitation of Liability',
          body: 'To the fullest extent permitted by applicable law, BNAVAT provides this informational website on an "as-is" and "as-available" basis without implied warranties. Contractual liability for engagements is governed by the executed agreement.',
        },
      ],
    },
    ip: {
      title: 'Intellectual Property Assignment',
      updated: 'Effective 2026 // BNAVAT Governance',
      sections: [
        {
          heading: '1. Studio Brand & Site Materials',
          body: 'All BNAVAT marks, wordmarks, visual compositions, 3D scene implementations, documentation, and site code belong to BNAVAT or their respective licensors unless otherwise stated in writing.',
        },
        {
          heading: '2. Client Deliverables & Assignment Mechanics',
          body: 'For custom client engagements, ownership and assignment of bespoke deliverables are defined explicitly in the signed Statement of Work or development agreement—typically taking effect upon full payment of agreed milestones.',
        },
        {
          heading: '3. Pre-Existing Tooling, Libraries & Know-How',
          body: 'BNAVAT retains ownership of pre-existing frameworks, internal utilities, architectural patterns, boilerplates, and general engineering know-how. Where such components are incorporated into a deliverable, the signed agreement defines the applicable license or usage rights.',
        },
        {
          heading: '4. Third-Party & Open-Source Components',
          body: 'Projects may incorporate third-party libraries, cloud services, or open-source packages governed by their respective licenses and terms.',
        },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      updated: 'Effective 2026 // BNAVAT Governance',
      sections: [
        {
          heading: '1. Essential Storage & State',
          body: 'Essential browser storage and session state support core site functionality, such as remembering your cookie preference selection and maintaining smooth interactive navigation.',
        },
        {
          heading: '2. Optional Telemetry & Preferences',
          body: 'Optional telemetry or analytics storage is gated behind your preference below. You can update your selection at any time from the footer or this drawer.',
        },
        {
          heading: '3. Browser Controls',
          body: 'You can also clear or restrict cookies and local storage directly through your browser settings, though disabling essential storage may affect saved preferences.',
        },
      ],
    },
  },
};
