export class PreloaderController {
  constructor(tierLabel = 'HIGH') {
    this.el = document.getElementById('preloader');
    this.fillEl = document.getElementById('preloader-fill');
    this.percentEl = document.getElementById('preloader-percent');
    this.statusEl = document.getElementById('preloader-status');
    this.tierEl = document.getElementById('preloader-tier');
    if (this.tierEl) {
      this.tierEl.textContent = `TIER: ${tierLabel.toUpperCase()}`;
    }
  }

  setProgress(value, statusText = '') {
    const clamped = Math.max(0, Math.min(100, Math.round(value)));
    if (this.fillEl) this.fillEl.style.width = `${clamped}%`;
    if (this.percentEl) this.percentEl.textContent = `${clamped}%`;
    if (this.statusEl && statusText) this.statusEl.textContent = statusText;
  }

  async runSequence() {
    if (!this.el) return;
    this.setProgress(24, 'LOADING TOKENS & MANIFESTO');
    await new Promise((r) => setTimeout(r, 90));
    this.setProgress(62, 'MOUNTING SPATIAL TOPOLOGY');
    await new Promise((r) => setTimeout(r, 110));
    this.setProgress(100, 'SYSTEMS READY');
    await new Promise((r) => setTimeout(r, 120));
    this.el.classList.add('is-done');
    window.setTimeout(() => {
      this.el.hidden = true;
    }, 450);
  }
}
