const COOKIE_STORAGE_KEY = 'bnavat_cookie_analytics_v1';

function loadSavedAnalyticsConsent() {
  try {
    return window.localStorage.getItem(COOKIE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export class StudioStore {
  constructor(initialQualityTier = 'high') {
    this.state = {
      activeServiceId: 'SRV-01',
      activeStageIndex: 0,
      activeSection: 'hero',
      scrollProgress: 0,
      qualityTier: initialQualityTier,
      webglLost: false,
      legalDoc: null,
      legalTab: 'privacy',
      analyticsEnabled: loadSavedAnalyticsConsent(),
      benchmarkModes: {
        'ARC-01': 'preview',
        'ARC-02': 'preview',
        'ARC-03': 'preview',
      },
    };
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  setState(patch) {
    this.state = {
      ...this.state,
      ...patch,
    };
    this.listeners.forEach((fn) => fn(this.state));
  }

  setService(serviceId) {
    if (this.state.activeServiceId === serviceId) return;
    this.setState({ activeServiceId: serviceId });
  }

  setStage(index) {
    if (this.state.activeStageIndex === index) return;
    this.setState({ activeStageIndex: index });
  }

  setSectionAndScroll(activeSection, scrollProgress) {
    if (
      this.state.activeSection === activeSection &&
      Math.abs(this.state.scrollProgress - scrollProgress) < 0.002
    ) {
      return;
    }
    this.setState({ activeSection, scrollProgress });
  }

  setBenchmarkMode(benchId, mode) {
    if (this.state.benchmarkModes[benchId] === mode) return;
    this.setState({
      benchmarkModes: {
        ...this.state.benchmarkModes,
        [benchId]: mode,
      },
    });
  }

  openLegal(tab = 'privacy') {
    this.setState({ legalDoc: tab, legalTab: tab });
  }

  closeLegal() {
    if (this.state.legalDoc === null) return;
    this.setState({ legalDoc: null });
  }

  setAnalyticsEnabled(enabled) {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, enabled ? 'true' : 'false');
    } catch {
      // Ignore storage quota / privacy mode blocks
    }
    this.setState({ analyticsEnabled: Boolean(enabled) });
  }

  setWebglLost(lost) {
    this.setState({ webglLost: Boolean(lost) });
  }
}
