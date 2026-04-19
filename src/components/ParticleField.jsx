import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ParticleField() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(70, mount.clientWidth / mount.clientHeight, 0.1, 200);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const count = window.innerWidth < 768 ? 500 : 1200;
    const pos   = new Float32Array(count * 3);
    const vel   = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i*3]   = (Math.random()-0.5)*24;
      pos[i*3+1] = (Math.random()-0.5)*24;
      pos[i*3+2] = (Math.random()-0.5)*12;
      vel[i*3]   = (Math.random()-0.5)*0.0015;
      vel[i*3+1] = (Math.random()-0.5)*0.0015;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color:0x00e5ff, size:0.022, transparent:true, opacity:0.45, sizeAttenuation:true });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);

    const mouse = { x:0, y:0 };
    const onMouse = (e) => { mouse.x = (e.clientX/window.innerWidth-0.5)*1.5; mouse.y = -(e.clientY/window.innerHeight-0.5)*1.5; };
    window.addEventListener('mousemove', onMouse, {passive:true});

    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const p = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        p[i*3]   += vel[i*3];
        p[i*3+1] += vel[i*3+1];
        if (Math.abs(p[i*3])   > 12) vel[i*3]   *= -1;
        if (Math.abs(p[i*3+1]) > 12) vel[i*3+1] *= -1;
      }
      geo.attributes.position.needsUpdate = true;
      pts.rotation.y += 0.00025;
      pts.rotation.x += 0.0001;
      camera.position.x += (mouse.x * 0.25 - camera.position.x) * 0.025;
      camera.position.y += (mouse.y * 0.25 - camera.position.y) * 0.025;
      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      try { if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement); } catch(_){}
      geo.dispose(); mat.dispose(); renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ position:'fixed', inset:0, zIndex:2, pointerEvents:'none' }}/>;
}
