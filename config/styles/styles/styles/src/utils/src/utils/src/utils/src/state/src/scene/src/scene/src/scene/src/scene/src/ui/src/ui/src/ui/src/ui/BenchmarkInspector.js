import { copyToClipboard } from '../utils/clipboard.js';

export class BenchmarkInspector {
  constructor(config, store, onToast) {
    this.config = config;
    this.store = store;
    this.onToast = onToast;
    this.gridEl = document.getElementById('benchmarks-grid');

    this.render();
    this._bindEvents();
    this.store.subscribe(() => this.render());
  }

  render() {
    if (!this.gridEl) return;
    const modes = this.store.getState().benchmarkModes;

    this.gridEl.innerHTML = this.config.benchmarks.systems
      .map((sys) => {
        const mode = modes[sys.id] || 'preview';
        const isJson = mode === 'json';

        const bodyHtml = isJson
          ? `<pre class="bench-json mono">${JSON.stringify(sys.topologyJson, null, 2)}</pre>`
          : `
            <div class="token-swatches mono">
              ${sys.tokens
                .map(
                  (hex) => `
                    <span class="token-swatch">
                      <i class="token-swatch__dot" style="background:${hex}"></i>${hex}
                    </span>
                  `
                )
                .join('')}
            </div>
            <ul class="bench-notes">
              ${sys.previewNotes.map((n) => `<li>${n}</li>`).join('')}
            </ul>
          `;

        return `
          <article class="glass-panel bench-card spotlight-card" data-spotlight>
            <div class="bench-card__head">
              <span class="bench-card__code mono">${sys.code}</span>
              <h3 class="bench-card__title">${sys.title}</h3>
              <p class="bench-card__summary">${sys.summary}</p>
              <span class="bench-card__badge mono">${sys.highlightMetric}</span>
            </div>

            <div>
              <div class="bench-toggle-bar" style="margin-bottom: 0.65rem;">
                <div class="segmented mono" role="group" aria-label="${sys.id} inspection mode">
                  <button
                    type="button"
                    data-bench-mode="preview"
                    data-bench-id="${sys.id}"
                    class="${!isJson ? 'is-active' : ''}"
                  >
                    VISUAL PREVIEW
                  </button>
                  <button
                    type="button"
                    data-bench-mode="json"
                    data-bench-id="${sys.id}"
                    class="${isJson ? 'is-active' : ''}"
                  >
                    TOPOLOGY SPEC JSON
                  </button>
                </div>
                <button
                  type="button"
                  class="btn btn--ghost btn--sm mono"
                  data-copy-json="${sys.id}"
                >
                  COPY JSON
                </button>
              </div>
              <div class="bench-body">${bodyHtml}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  _bindEvents() {
    if (!this.gridEl) return;
    this.gridEl.addEventListener('click', async (e) => {
      const modeBtn = e.target.closest?.('[data-bench-mode]');
      if (modeBtn) {
        const benchId = modeBtn.getAttribute('data-bench-id');
        const mode = modeBtn.getAttribute('data-bench-mode');
        this.store.setBenchmarkMode(benchId, mode);
        return;
      }

      const copyBtn = e.target.closest?.('[data-copy-json]');
      if (copyBtn) {
        const benchId = copyBtn.getAttribute('data-copy-json');
        const sys = this.config.benchmarks.systems.find((s) => s.id === benchId);
        if (sys) {
          const ok = await copyToClipboard(JSON.stringify(sys.topologyJson, null, 2));
          if (this.onToast) {
            this.onToast(ok ? `${benchId} topology JSON copied.` : 'Unable to copy JSON.');
          }
        }
      }
    });
  }
}
