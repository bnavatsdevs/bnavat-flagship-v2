import * as THREE from 'three';

const SECTION_VIEWS = {
  hero: { pos: [0.4, 0.8, 7.6], lookAt: [0, 0.2, 0] },
  manifesto: { pos: [-2.4, 1.3, 7.2], lookAt: [0.3, 0.1, 0] },
  capabilities: { pos: [2.6, 1.1, 6.8], lookAt: [-0.2, 0.3, 0] },
  standard: { pos: [0.0, 2.2, 7.5], lookAt: [0, 0.0, 0] },
  protocol: { pos: [-1.8, 0.6, 6.6], lookAt: [0.2, 0.25, 0] },
  benchmarks: { pos: [2.2, 1.5, 7.2], lookAt: [0, 0.15, 0] },
  contact: { pos: [0.0, 1.0, 6.4], lookAt: [0, 0.3, 0] },
};

export class CameraChoreography {
  constructor(camera) {
    this.camera = camera;
    this.targetPos = new THREE.Vector3(...SECTION_VIEWS.hero.pos);
    this.targetLook = new THREE.Vector3(...SECTION_VIEWS.hero.lookAt);
    this.currentLook = new THREE.Vector3(...SECTION_VIEWS.hero.lookAt);
    this.pointer = { x: 0, y: 0 };

    window.addEventListener(
      'pointermove',
      (e) => {
        const w = window.innerWidth || 1;
        const h = window.innerHeight || 1;
        this.pointer.x = (e.clientX / w - 0.5) * 2;
        this.pointer.y = (e.clientY / h - 0.5) * 2;
      },
      { passive: true }
    );
  }

  setSection(sectionId) {
    const view = SECTION_VIEWS[sectionId] || SECTION_VIEWS.hero;
    this.targetPos.set(...view.pos);
    this.targetLook.set(...view.lookAt);
  }

  update(delta, scrollProgress = 0, reducedMotion = false) {
    const parallaxScale = reducedMotion ? 0.08 : 0.55;
    const desiredX = this.targetPos.x + this.pointer.x * parallaxScale;
    const desiredY =
      this.targetPos.y - this.pointer.y * parallaxScale * 0.65 + (scrollProgress - 0.5) * -0.9;
    const desiredZ = this.targetPos.z;

    const damp = Math.min(1, delta * 3.2);
    this.camera.position.x += (desiredX - this.camera.position.x) * damp;
    this.camera.position.y += (desiredY - this.camera.position.y) * damp;
    this.camera.position.z += (desiredZ - this.camera.position.z) * damp;

    this.currentLook.lerp(this.targetLook, damp);
    this.camera.lookAt(this.currentLook);
  }
}
