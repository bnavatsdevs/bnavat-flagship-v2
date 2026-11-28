export class LegalDrawerController {
  constructor(config, store, onToast) {
    this.config = config;
    this.store = store;
    this.onToast = onToast;

    this.backdrop = document.getElementById('legal-drawer-backdrop');
    this.panel = this.backdrop?.querySelector('.drawer-panel');
    this.titleEl = document.getElementById('legal-drawer-title');
    this.bodyEl = document.getElementById('legal-drawer-body');
    this.closeBtn = document.getElementById('legal-close-btn');
    this.toggleInput = document.getElementById('cookie-analytics-toggle');
    this.toggleText = document.getElementById('cookie-toggle-text');
    this.cookieReadout = document.getElementById('cookie-status-readout');

    this._bindEvents();
    this.render(this.store.getState());
    this.store.subscribe((state) => this.render(state));
  }

  _bindEvents() {
    document.querySelectorAll('[data-legal-doc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const docKey = btn.getAttribute('data-legal-doc') || 'privacy';
        this.store.openLegal(docKey);
      });
    });

    this.backdrop?.querySelectorAll('[data-legal-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const tabKey = tab.getAttribute('data-legal-tab') || 'privacy';
        this.store.openLegal(tabKey);
      });
    });

    this.closeBtn?.addEventListener('click', () => this.store.closeLegal());

    this.backdrop?.addEventListener('click', (e) => {
      if (e.target === this.backdrop) {
        this.store.closeLegal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.store.getState().legalDoc !== null) {
        this.store.closeLegal();
      }
    });

    this.toggleInput?.addEventListener('change', (e) => {
      const enabled = Boolean(e.target.checked);
      this.store.setAnalyticsEnabled(enabled);
      if (this.onToast) {
        this.onToast(
          enabled
            ? 'Optional telemetry preference saved: ON'
            : 'Optional telemetry preference saved: OFF'
        );
      }
    });
  }

  render(state) {
    const enabled = Boolean(state.analyticsEnabled);
    if (this.toggleInput) {
      this.toggleInput.checked = enabled;
    }
    if (this.toggleText) {
      this.toggleText.textContent = enabled
        ? 'OPTIONAL TELEMETRY: ON'
        : 'OPTIONAL TELEMETRY: OFF';
    }
    if (this.cookieReadout) {
      this.cookieReadout.textContent = enabled
        ? 'COOKIES: ESSENTIAL + TELEMETRY'
        : 'COOKIES: ESSENTIAL ONLY';
    }

    if (!this.backdrop) return;
    const isOpen = state.legalDoc !== null;
    this.backdrop.hidden = !isOpen;

    if (!isOpen) return;

    const activeKey = state.legalTab || 'privacy';
    this.backdrop.querySelectorAll('[data-legal-tab]').forEach((tab) => {
      const isActive = tab.getAttribute('data-legal-tab') === activeKey;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    const doc = this.config.legal[activeKey] || this.config.legal.privacy;
    if (this.titleEl) {
      this.titleEl.textContent = doc.title;
    }

    if (this.bodyEl) {
      this.bodyEl.innerHTML = `
        <div class="mono" style="font-size: var(--text-mono-xs); color: var(--color-orange);">${doc.updated}</div>
        ${doc.sections
          .map(
            (sec) => `
              <section class="legal-section">
                <h4>${sec.heading}</h4>
                <p>${sec.body}</p>
              </section>
            `
          )
          .join('')}
      `;
    }

    this.panel?.focus?.();
  }
}
