export class CapabilitiesMatrix {
  constructor(config, store) {
    this.config = config;
    this.store = store;
    this.panelEl = document.getElementById('service-detail-panel');
    this.chipsEl = document.getElementById('tech-chips');
    this.tabs = Array.from(document.querySelectorAll('[data-service-id]'));

    this._renderTechChips();
    this._bindEvents();
    this.render(this.store.getState().activeServiceId);

    this.store.subscribe((state) => {
      this.render(state.activeServiceId);
    });
  }

  _renderTechChips() {
    if (!this.chipsEl) return;
    this.chipsEl.innerHTML = this.config.capabilities.techStack
      .map((tool) => `<span class="tech-chip mono">${tool}</span>`)
      .join('');
  }

  _bindEvents() {
    this.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.getAttribute('data-service-id');
        if (id) this.store.setService(id);
      });
    });
  }

  render(activeId) {
    this.tabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-service-id') === activeId;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    const svc =
      this.config.capabilities.services.find((s) => s.id === activeId) ||
      this.config.capabilities.services[0];

    if (!this.panelEl || !svc) return;

    this.panelEl.setAttribute('aria-labelledby', `tab-${svc.id.toLowerCase()}`);
    this.panelEl.innerHTML = `
      <div class="service-detail__top">
        <div>
          <span class="mono tag-signal">${svc.code} // ACTIVE TOPOLOGY</span>
          <h3 class="service-detail__title">${svc.name}</h3>
        </div>
        <span class="mono" style="font-size: var(--text-mono-xs); color: var(--ink-muted);">${svc.subtitle}</span>
      </div>
      <p class="service-detail__summary">${svc.summary}</p>
      <ul class="service-deliverables">
        ${svc.deliverables.map((d) => `<li>${d}</li>`).join('')}
      </ul>
      <div class="service-metrics mono">
        ${svc.metrics
          .map(
            (m) => `
              <div class="service-metric">
                <span>${m.key}</span>
                <strong>${m.val}</strong>
              </div>
            `
          )
          .join('')}
      </div>
    `;
  }
}
