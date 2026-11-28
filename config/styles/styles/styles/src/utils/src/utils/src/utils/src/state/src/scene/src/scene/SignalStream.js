import * as THREE from 'three';

export class SignalStream {
  constructor(palette, particleCount = 72) {
    this.count = particleCount;
    this.group = new THREE.Group();

    const geom = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(palette.signalOrange),
    });

    this.instanced = new THREE.InstancedMesh(geom, mat, this.count);
    this.seeds = [];
    this.dummy = new THREE.Object3D();

    for (let i = 0; i < this.count; i++) {
      this.seeds.push({
        lane: i % 3,
        offset: (i / this.count) * Math.PI * 2,
        speed: 0.55 + (i % 7) * 0.09,
        radius: 1.8 + (i % 5) * 0.55,
        yBase: -1.6 + (i % 9) * 0.45,
      });
    }

    this.group.add(this.instanced);
  }

  update(elapsed, reducedMotion = false) {
    const speedFactor = reducedMotion ? 0.1 : 1.0;

    for (let i = 0; i < this.count; i++) {
      const s = this.seeds[i];
      const t = elapsed * s.speed * speedFactor + s.offset;
      const x = Math.cos(t) * s.radius;
      const z = Math.sin(t) * (s.radius * 0.72);
      const y = s.yBase + Math.sin(t * 1.4 + s.lane) * 0.25;

      this.dummy.position.set(x, y, z);
      this.dummy.rotation.set(t, t * 0.7, 0);
      const pulse = 0.75 + 0.35 * Math.sin(t * 2.2);
      this.dummy.scale.setScalar(pulse);
      this.dummy.updateMatrix();
      this.instanced.setMatrixAt(i, this.dummy.matrix);
    }

    this.instanced.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    this.instanced.geometry.dispose();
    this.instanced.material.dispose();
  }
}
