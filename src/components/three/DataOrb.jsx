import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function DataOrb() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const sphere = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.2, 3),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
        emissive: 0xffffff,
        emissiveIntensity: 0.15
      })
    );

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.02, 16, 160),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })
    );
    ring.rotation.x = Math.PI / 2.9;

    const halo = new THREE.Points(
      new THREE.SphereGeometry(2.8, 24, 24),
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.8 })
    );

    group.add(sphere);
    group.add(ring);
    group.add(halo);

    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    const point = new THREE.PointLight(0xffffff, 2, 25);
    point.position.set(4, 2, 6);
    scene.add(ambient, point);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    let raf;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      group.rotation.y += 0.004;
      group.rotation.x += 0.0015;
      group.rotation.x += (pointer.y * 0.12 - group.rotation.x) * 0.03;
      group.rotation.y += (pointer.x * 0.12 - group.rotation.y) * 0.03;
      halo.rotation.y = -t * 0.08;
      ring.rotation.z = t * 0.22;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener('resize', resize);
    mount.addEventListener('pointermove', onPointerMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      mount.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
      sphere.geometry.dispose();
      sphere.material.dispose();
      ring.geometry.dispose();
      ring.material.dispose();
      halo.geometry.dispose();
      halo.material.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="glass-card"
      ref={mountRef}
      style={{
        width: '100%',
        height: '420px',
        minHeight: '280px',
        position: 'relative',
        overflow: 'hidden'
      }}
    />
  );
}

export default DataOrb;
