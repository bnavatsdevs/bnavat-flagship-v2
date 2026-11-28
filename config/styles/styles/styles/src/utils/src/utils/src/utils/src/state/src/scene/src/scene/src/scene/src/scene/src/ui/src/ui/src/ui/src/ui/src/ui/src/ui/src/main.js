import { SITE_CONFIG } from '../config/site.config.js';
import { detectDeviceCapability } from './utils/deviceCapability.js';
import { hydrateStaticBrandCopy, initSpotlightSheen, initMagneticButtons } from './utils/domHelpers.js';
import { StudioStore } from './state/studioStore.js';
import { SpatialEngine } from './scene/SpatialEngine.js';
import { PreloaderController } from './ui/PreloaderController.js';
import { CapabilitiesMatrix } from './ui/CapabilitiesMatrix.js';
import { ProtocolStepper } from './ui/ProtocolStepper.js';
import { BenchmarkInspector } from './ui/BenchmarkInspector.js';
import { SowBriefBuilder } from './ui/SowBriefBuilder.js';
import { LegalDrawerController } from './ui/LegalDrawerController.js';

function createToastController() {
  const toastEl = document.getElementById('toast');
  let timer = null;

  return (message) => {
    if (!toastEl || !message) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  };
}

function initScrollSpyAndFallback(store, engine, qualityLabelEl) {
  const sections = Array.from(document.querySelectorAll('[data-scene-section]'));
  const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
  const fallbackEl = document.getElementById('webgl-fallback');
  const restoreBtn = document.getElementById('webgl-restore-btn');

  if (qualityLabelEl) {
    qualityLabelEl.textContent = store.getState().qualityTier.toUpperCase();
  }

  const updateScrollProgress = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

    let currentSection = store.getState().activeSection;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.42) {
        currentSection = sec.getAttribute('data-scene-section') || currentSection;
      }
    }

    store.setSectionAndScroll(currentSection, progress);

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-nav-section');
      link.classList.toggle('is-active', target === currentSection);
    });
  };

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  store.subscribe((state) => {
    if (fallbackEl) {
      fallbackEl.hidden = !state.webglLost;
    }
  });

  restoreBtn?.addEventListener('click', () => {
    engine?.restoreContext();
  });
}

async function bootstrap() {
  const capability = detectDeviceCapability();
  const store = new StudioStore(capability.tier);
  const showToast = createToastController();
  const preloader = new PreloaderController(capability.tier);

  hydrateStaticBrandCopy(SITE_CONFIG);
  initSpotlightSheen();
  initMagneticButtons(capability.prefersReducedMotion);

  new CapabilitiesMatrix(SITE_CONFIG, store);
  new ProtocolStepper(SITE_CONFIG, store);
  new BenchmarkInspector(SITE_CONFIG, store, showToast);
  new SowBriefBuilder(SITE_CONFIG, showToast);
  new LegalDrawerController(SITE_CONFIG, store, showToast);

  const canvas = document.getElementById('spatial-canvas');
  let engine = null;
  if (canvas) {
    engine = new SpatialEngine({
      canvas,
      config: SITE_CONFIG,
      capability,
      store,
    });
    engine.start();
  }

  initScrollSpyAndFallback(
    store,
    engine,
    document.getElementById('telemetry-quality-label')
  );

  await preloader.runSequence();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
