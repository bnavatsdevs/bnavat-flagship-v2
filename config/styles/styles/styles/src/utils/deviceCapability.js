export function detectDeviceCapability() {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 4;
  const memory = typeof navigator !== 'undefined' && navigator.deviceMemory ? navigator.deviceMemory : 4;
  const width = typeof window !== 'undefined' ? window.innerWidth : 1280;

  let tier = 'high';
  if (prefersReducedMotion || cores <= 2 || memory <= 2 || width < 640) {
    tier = 'low';
  } else if (cores <= 6 || memory <= 4 || width < 1080) {
    tier = 'balanced';
  }

  const maxDpr = tier === 'high' ? 1.5 : tier === 'balanced' ? 1.25 : 1.0;

  return {
    tier,
    maxDpr,
    prefersReducedMotion,
    particleCount: tier === 'high' ? 96 : tier === 'balanced' ? 56 : 28,
  };
}
