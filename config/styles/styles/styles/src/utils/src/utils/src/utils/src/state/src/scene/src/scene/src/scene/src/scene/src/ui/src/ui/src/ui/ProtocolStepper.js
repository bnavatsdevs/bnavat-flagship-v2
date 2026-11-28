export class ProtocolStepper {
  constructor(config, store) {
    this.config = config;
    this.store = store;
    this.stepperEl = document.getElementById('protocol-stepper');
    this.detailEl = document.getElementById('protocol-detail');

    this._renderButtons();
    this.render(this.store.getState().activeStageIndex);

    this.store.subscribe((state) => {
      this.render(state.activeStageIndex);
    });
  }

  _renderButtons() {
    if (!this.stepperEl) return;
    this.stepperEl.innerHTML = this.config.protocol.stages
      .map(
        (stage, idx) => `
          <button
            type="button"
            role="tab"
            id="step-tab-${idx}"
            class="step-btn"
            data-step-index="${idx}"
            aria-selected="false"
          >
            <span class="mono step-btn__num">${stage.code}</span>
            <span class="mono step-btn__label">${stage.label}</span>
          </button>
        `
      )
      .join('');

    this.stepperEl.querySelectorAll('[data-step-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-step-index'));
        this.store.setStage(idx);
      });
    });
  }

  render(activeIndex) {
    const stages = this.config.protocol.stages;
    const stage = stages[activeIndex] || stages[0];

    if (this.stepperEl) {
      this.stepperEl.querySelectorAll('[data-step-index]').forEach((btn) => {
        const idx = Number(btn.getAttribute('data-step-index'));
        const isActive = idx === activeIndex;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
    }

    if (this.detailEl && stage) {
      this.detailEl.setAttribute('aria-labelledby', `step-tab-${activeIndex}`);
      this.detailEl.innerHTML = `
        <h3 class="protocol-detail__title">${stage.title}</h3>
        <p class="protocol-detail__summary">${stage.summary}</p>
        <ul class="protocol-artifacts">
          ${stage.artifacts.map((art) => `<li class="mono">↳ ${art}</li>`).join('')}
        </ul>
      `;
    }
  }
}
