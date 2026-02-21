import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 500);
    camera.position.z = 55;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const particlesCount = 850;
    const particlePositions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 1) {
      particlePositions[i] = (Math.random() - 0.5) * 180;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.19,
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const nodeCount = 44;
    const bound = 22;
    const thresholdSq = 48;
    const maxConnections = 230;

    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i += 1) {
      const idx = i * 3;
      nodePositions[idx] = (Math.random() - 0.5) * bound * 2;
      nodePositions[idx + 1] = (Math.random() - 0.5) * bound * 2;
      nodePositions[idx + 2] = (Math.random() - 0.5) * bound;
      nodeVelocities[idx] = (Math.random() - 0.5) * 0.04;
      nodeVelocities[idx + 1] = (Math.random() - 0.5) * 0.04;
      nodeVelocities[idx + 2] = (Math.random() - 0.5) * 0.025;
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const nodeMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.34,
      transparent: true,
      opacity: 0.92
    });
    const nodes = new THREE.Points(nodeGeometry, nodeMaterial);
    scene.add(nodes);

    const linePositions = new Float32Array(maxConnections * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setDrawRange(0, 0);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending
    });

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);

    const cursor = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      cursor.x = (event.clientX / window.innerWidth) * 2 - 1;
      cursor.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    let raf;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      particles.rotation.y = elapsed * 0.02;
      particles.rotation.x = Math.sin(elapsed * 0.07) * 0.05;

      for (let i = 0; i < nodeCount; i += 1) {
        const idx = i * 3;
        nodePositions[idx] += nodeVelocities[idx];
        nodePositions[idx + 1] += nodeVelocities[idx + 1];
        nodePositions[idx + 2] += nodeVelocities[idx + 2];

        for (let c = 0; c < 3; c += 1) {
          const pIdx = idx + c;
          const clamp = c === 2 ? bound * 0.8 : bound;
          if (nodePositions[pIdx] > clamp || nodePositions[pIdx] < -clamp) {
            nodeVelocities[pIdx] *= -1;
            nodePositions[pIdx] = THREE.MathUtils.clamp(nodePositions[pIdx], -clamp, clamp);
          }
        }
      }

      let connectionCount = 0;
      for (let i = 0; i < nodeCount; i += 1) {
        const i3 = i * 3;
        for (let j = i + 1; j < nodeCount; j += 1) {
          if (connectionCount >= maxConnections) break;
          const j3 = j * 3;
          const dx = nodePositions[i3] - nodePositions[j3];
          const dy = nodePositions[i3 + 1] - nodePositions[j3 + 1];
          const dz = nodePositions[i3 + 2] - nodePositions[j3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < thresholdSq) {
            const lineIdx = connectionCount * 6;
            linePositions[lineIdx] = nodePositions[i3];
            linePositions[lineIdx + 1] = nodePositions[i3 + 1];
            linePositions[lineIdx + 2] = nodePositions[i3 + 2];
            linePositions[lineIdx + 3] = nodePositions[j3];
            linePositions[lineIdx + 4] = nodePositions[j3 + 1];
            linePositions[lineIdx + 5] = nodePositions[j3 + 2];
            connectionCount += 1;
          }
        }
      }

      nodeGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.setDrawRange(0, connectionCount * 2);

      camera.position.x += ((cursor.x * 2.6) - camera.position.x) * 0.03;
      camera.position.y += ((cursor.y * 1.5) - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      particleGeometry.dispose();
      particleMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }} />;
}

export default ThreeBackground;
