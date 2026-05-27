'use client';

import { useRef, useEffect } from 'react';

// Subtle Three.js particle field for the contact section
export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    async function init() {
      const THREE = await import('three');

      const renderer = new THREE.WebGLRenderer({ canvas: canvas!, alpha: true, antialias: false });
      renderer.setSize(canvas!.offsetWidth, canvas!.offsetHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, canvas!.offsetWidth / canvas!.offsetHeight, 0.1, 100);
      camera.position.z = 5;

      // Create particle system
      const count = 800;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);

      for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 14;
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0x4a4844,
        size: 0.015,
        transparent: true,
        opacity: 0.6,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      let frame: number;
      let t = 0;

      const animate = () => {
        frame = requestAnimationFrame(animate);
        t += 0.0004;
        points.rotation.y = t * 0.15;
        points.rotation.x = t * 0.08;
        renderer.render(scene, camera);
      };

      animate();

      const onResize = () => {
        if (!canvas) return;
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('resize', onResize, { passive: true });

      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
        geometry.dispose();
        material.dispose();
      };
    }

    let cleanup: (() => void) | undefined;
    init().then((fn) => { cleanup = fn; });
    return () => { cleanup?.(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity: 0.6,
      }}
    />
  );
}
