import * as THREE from 'three';
import { ArchitectureMonolith } from './ArchitectureMonolith.js';
import { SignalStream } from './SignalStream.js';
import { CameraChoreography } from './cameraChoreography.js';

export class SpatialEngine {
  constructor({ canvas, config, capability, store }) {
    this.canvas = canvas;
    this.config = config;
    this.capability = capability;
    this.store = store;

    this.rafId = null;
    this.isPausedByVisibility = false;
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    this._initRendererAndScene();
    this._bindEvents();
  }

  _initRendererAndScene() {
    this.scene = new THREE.Scene();

    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    this.camera.position.set(0.4, 0.8, 7.6);

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: this.capability.tier !== 'low',
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      this.store.setWebglLost(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, this.capability.maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this._setupStudioLights();

    this.monolith = new ArchitectureMonolith(this.config, this.capability.tier);
    this.scene.add(this.monolith.group);

    this.signalStream = new SignalStream(this.config.palette, this.capability.particleCount);
    this.scene.add(this.signalStream.group);

    this.choreography = new CameraChoreography(this.camera);

    this.store.subscribe((nextState) => {
      if (this.choreography) {
        this.choreography.setSection(nextState.activeSection);
      }
    });
  }

  _setupStudioLights() {
    const ambient = new THREE.AmbientLight(0xf4f3ee, 0.55);
    this.scene.add(ambient);

    // Key light
    const keyLight = new THREE.DirectionalLight(0xf4f3ee, 2.1);
    keyLight.position.set(5.5, 7.5, 6.0);
    this.scene.add(keyLight);

    // Rim light
    const rimLight = new THREE.DirectionalLight(0xff6a1a, 1.35);
    rimLight.position.set(-6.0, 3.0, -5.0);
    this.scene.add(rimLight);

    // Fill light
    const fillLight = new THREE.PointLight(0x5f6872, 1.6, 22);
    fillLight.position.set(0, -2.5, 4.5);
    this.scene.add(fillLight);
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize());

    document.addEventListener('visibilitychange', () => {
      this.isPausedByVisibility = document.hidden;
      if (!this.isPausedByVisibility) {
        this.clock.getDelta();
      }
    });

    this.canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      this.store.setWebglLost(true);
      this.stop();
    });

    this.canvas.addEventListener('webglcontextrestored', () => {
      this.store.setWebglLost(false);
      this.resize();
      this.start();
    });
  }

  resize() {
    if (!this.renderer || !this.camera) return;
    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, this.capability.maxDpr);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
  }

  restoreContext() {
    if (!this.renderer) {
      this._initRendererAndScene();
    }
    this.store.setWebglLost(false);
    this.resize();
    this.start();
  }

  start() {
    if (!this.renderer || this.rafId !== null) return;
    this.clock.getDelta();

    const tick = () => {
      this.rafId = window.requestAnimationFrame(tick);
      if (this.isPausedByVisibility || this.store.getState().webglLost) return;

      const delta = Math.min(this.clock.getDelta(), 0.05);
      this.elapsed += delta;

      const state = this.store.getState();
      const reduced = this.capability.prefersReducedMotion;

      this.monolith.update(this.elapsed, delta, state.activeServiceId, reduced);
      this.signalStream.update(this.elapsed, reduced);
      this.choreography.update(delta, state.scrollProgress, reduced);

      this.renderer.render(this.scene, this.camera);
    };

    tick();
  }

  stop() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  dispose() {
    this.stop();
    if (this.monolith) this.monolith.dispose();
    if (this.signalStream) this.signalStream.dispose();
    if (this.renderer) this.renderer.dispose();
  }
}
