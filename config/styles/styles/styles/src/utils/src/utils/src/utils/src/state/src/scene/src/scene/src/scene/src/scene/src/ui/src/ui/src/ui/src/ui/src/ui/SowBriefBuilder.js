import { copyToClipboard } from '../utils/clipboard.js';

export class SowBriefBuilder {
  constructor(config, onToast) {
    this.config = config;
    this.onToast = onToast;

    this.form = document.getElementById('sow-form');
    this.nameInput = document.getElementById('sow-name');
    this.emailInput = document.getElementById('sow-email');
    this.capabilitySelect = document.getElementById('sow-capability');
    this.budgetSelect = document.getElementById('sow-budget');
    this.objectiveInput = document.getElementById('sow-objective');
    this.outputArea = document.getElementById('sow-output');
    this.copyBtn = document.getElementById('sow-copy-btn');
    this.emailBtn = document.getElementById('sow-email-btn');
    this.whatsappBtn = document.getElementById('sow-whatsapp-btn');

    this._bindEvents();
    this._updateLinks();
  }

  compileSummary() {
    const name = (this.nameInput?.value || '').trim() || '[Name / Venture]';
    const email = (this.emailInput?.value || '').trim() || '[Official Email]';
    const capability = this.capabilitySelect?.value || 'SRV-01 // WEB ENGINEERING';
    const budget = this.budgetSelect?.value || 'INR 50,000 – 1,50,000';
    const objective =
      (this.objectiveInput?.value || '').trim() ||
      '[Describe system objective, key workflows, and target timeline]';

    return [
      'BNAVAT // STATEMENT OF WORK (SOW) DISCOVERY BRIEF',
      '--------------------------------------------------',
      `VENTURE / LEAD : ${name}`,
      `CONTACT EMAIL  : ${email}`,
      `CAPABILITY     : ${capability}`,
      `BUDGET TIER    : ${budget}`,
      `DELIVERY TARGET: ${this.config.contactEmail}`,
      '',
      'PROJECT OBJECTIVE & TIMELINE:',
      objective,
      '',
      'PROTOCOL: 01 DISCOVER -> 02 ARCHITECT -> 03 DESIGN -> 04 ENGINEER -> 05 VERIFY -> 06 RELEASE',
    ].join('\n');
  }

  _updateLinks() {
    const summary = this.compileSummary();
    if (this.outputArea) {
      this.outputArea.value = summary;
    }

    const subject = encodeURIComponent(
      `BNAVAT SOW Inquiry — ${this.capabilitySelect?.value || 'Project Brief'}`
    );
    const body = encodeURIComponent(summary);
    if (this.emailBtn) {
      this.emailBtn.href = `mailto:${this.config.contactEmail}?subject=${subject}&body=${body}`;
    }

    if (this.whatsappBtn) {
      this.whatsappBtn.href = this.config.whatsappDispatchUrl;
    }
  }

  _bindEvents() {
    if (!this.form) return;

    [
      this.nameInput,
      this.emailInput,
      this.capabilitySelect,
      this.budgetSelect,
      this.objectiveInput,
    ].forEach((el) => {
      el?.addEventListener('input', () => this._updateLinks());
      el?.addEventListener('change', () => this._updateLinks());
    });

    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      this._updateLinks();
      const summary = this.compileSummary();
      const ok = await copyToClipboard(summary);
      if (this.onToast) {
        this.onToast(
          ok
            ? 'SOW brief compiled and copied to clipboard.'
            : 'SOW brief compiled below.'
        );
      }
    });

    this.copyBtn?.addEventListener('click', async () => {
      this._updateLinks();
      const ok = await copyToClipboard(this.compileSummary());
      if (this.onToast) {
        this.onToast(ok ? 'SOW brief copied.' : 'Unable to copy SOW brief.');
      }
    });
  }
}
