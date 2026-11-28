export function hydrateStaticBrandCopy(config) {
  const byId = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === 'string') {
      el.textContent = text;
    }
  };

  byId('hero-eyebrow', config.hero.eyebrow);
  byId('hero-headline', config.hero.headline);
  byId('hero-subcopy', config.hero.subcopy);

  const telemetryList = document.getElementById('hero-telemetry-list');
  if (telemetryList) {
    telemetryList.innerHTML = config.hero.telemetry
      .map(
        (item) => `
          <div class="telemetry-list__row">
            <dt>${item.label}</dt>
            <dd>${item.value}</dd>
          </div>
        `
      )
      .join('');
  }

  byId('manifesto-heading', config.manifesto.heading);
  byId('manifesto-philosophy', config.manifesto.philosophy);
  byId('founder-quote-text', config.manifesto.founderQuote);

  const pillarsGrid = document.getElementById('pillars-grid');
  if (pillarsGrid) {
    pillarsGrid.innerHTML = config.manifesto.pillars
      .map(
        (p) => `
          <article class="glass-panel pillar-card spotlight-card" data-spotlight>
            <span class="pillar-card__code mono">${p.code}</span>
            <h3 class="pillar-card__title">${p.title}</h3>
            <p class="pillar-card__desc">${p.description}</p>
          </article>
        `
      )
      .join('');
  }

  byId('capabilities-heading', config.capabilities.heading);
  byId('tech-matrix-note', config.capabilities.stackNote);

  byId('standard-heading', config.standard.heading);
  const standardsGrid = document.getElementById('standards-grid');
  if (standardsGrid) {
    standardsGrid.innerHTML = config.standard.items
      .map(
        (s) => `
          <article class="glass-panel standard-card spotlight-card" data-spotlight>
            <span class="standard-card__code mono">${s.code}</span>
            <h3 class="standard-card__title">${s.title}</h3>
            <p class="standard-card__desc">${s.description}</p>
          </article>
        `
      )
      .join('');
  }

  byId('protocol-heading', config.protocol.heading);
  byId('benchmarks-heading', config.benchmarks.heading);
  byId('contact-heading', config.contact.heading);
  byId('contact-subcopy', config.contact.subcopy);
  byId('entity-disclosure-box', config.entityDisclosure);

  const channelsList = document.getElementById('channels-list');
  if (channelsList) {
    channelsList.innerHTML = config.contact.channels
      .map(
        (ch) => `
          <a
            href="${ch.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="channel-pill mono"
          >
            ${ch.label} ↗
          </a>
        `
      )
      .join('');
  }
}

export function initSpotlightSheen() {
  document.addEventListener('pointermove', (event) => {
    const card = event.target.closest?.('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', `${x.toFixed(1)}%`);
    card.style.setProperty('--my', `${y.toFixed(1)}%`);
  });
}

export function initMagneticButtons(reducedMotion = false) {
  if (reducedMotion) return;
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}
