import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const subtitles = [
  'Scalable Web Applications',
  '3D Interactive Experiences',
  'AI-Driven Interfaces',
  'Stock Market Analyst',
];

export default function Hero() {
  const mountRef = useRef(null);
  const [subIdx, setSubIdx]       = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting]   = useState(false);

  // Typewriter
  useEffect(() => {
    const full = subtitles[subIdx];
    let t;
    if (!deleting) {
      if (displayed.length < full.length)
        t = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 58);
      else
        t = setTimeout(() => setDeleting(true), 2400);
    } else {
      if (displayed.length > 0)
        t = setTimeout(() => setDisplayed(d => d.slice(0, -1)), 32);
      else {
        setDeleting(false);
        setSubIdx(i => (i + 1) % subtitles.length);
      }
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, subIdx]);

  // Three.js
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const W = mount.clientWidth, H = mount.clientHeight;
    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.z = 4.5;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0, 0);
    mount.appendChild(renderer.domElement);

    // TorusKnot wireframe
    const tGeo = new THREE.TorusKnotGeometry(1.15, 0.32, 128, 14);
    const tMat = new THREE.MeshBasicMaterial({ color:0x00e5ff, wireframe:true, transparent:true, opacity:0.15 });
    const torus = new THREE.Mesh(tGeo, tMat);
    scene.add(torus);

    // Inner sphere
    const sGeo = new THREE.SphereGeometry(0.42, 14, 14);
    const sMat = new THREE.MeshBasicMaterial({ color:0x0a84ff, wireframe:true, transparent:true, opacity:0.22 });
    const sphere = new THREE.Mesh(sGeo, sMat);
    scene.add(sphere);

    // Orbit ring
    const rGeo = new THREE.TorusGeometry(2.1, 0.004, 8, 100);
    const rMat = new THREE.MeshBasicMaterial({ color:0x00e5ff, transparent:true, opacity:0.28 });
    const ring  = new THREE.Mesh(rGeo, rMat);
    ring.rotation.x = 1.1;
    scene.add(ring);

    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      torus.rotation.x  += 0.004;
      torus.rotation.y  += 0.005;
      sphere.rotation.y += 0.009;
      ring.rotation.z   += 0.003;
      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      const nw = mount.clientWidth, nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      try { if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement); } catch(_){}
      tGeo.dispose(); tMat.dispose(); sGeo.dispose(); sMat.dispose();
      rGeo.dispose(); rMat.dispose(); renderer.dispose();
    };
  }, []);

  return (
    <section id="hero" style={{ minHeight:'100vh', display:'flex', alignItems:'center', position:'relative', paddingTop:80 }}>
      {/* 3D canvas bg */}
      <div ref={mountRef} style={{ position:'absolute', inset:0, zIndex:3, pointerEvents:'none' }}/>

      {/* HUD corners */}
      {[
        {top:80, left:28,  borderTop:'2px solid rgba(0,229,255,0.45)', borderLeft:'2px solid rgba(0,229,255,0.45)'},
        {top:80, right:28, borderTop:'2px solid rgba(0,229,255,0.45)', borderRight:'2px solid rgba(0,229,255,0.45)'},
        {bottom:32, left:28,  borderBottom:'2px solid rgba(0,229,255,0.45)', borderLeft:'2px solid rgba(0,229,255,0.45)'},
        {bottom:32, right:28, borderBottom:'2px solid rgba(0,229,255,0.45)', borderRight:'2px solid rgba(0,229,255,0.45)'},
      ].map((s,i) => (
        <div key={i} style={{ position:'absolute', width:28, height:28, ...s, zIndex:4 }}/>
      ))}

      <div className="container" style={{ position:'relative', zIndex:4 }}>
        <div style={{ animation:'fadeInUp 0.6s 0.2s both' }}>
          <div style={{
            fontFamily:"'Share Tech Mono',monospace", fontSize:11, letterSpacing:4,
            color:'rgba(0,229,255,0.65)', marginBottom:22,
            display:'flex', alignItems:'center', gap:12,
          }}>
            <span style={{ width:28, height:1, background:'rgba(0,229,255,0.4)', display:'inline-block' }}/>
            IT STUDENT · DEVELOPER · BUILDER
            <span style={{ width:28, height:1, background:'rgba(0,229,255,0.4)', display:'inline-block' }}/>
          </div>
        </div>

        <h1 style={{ lineHeight:1.02, marginBottom:20, animation:'fadeInUp 0.6s 0.4s both' }}>
          <span style={{
            display:'block',
            fontFamily:"'Orbitron',monospace", fontWeight:900,
            fontSize:'clamp(50px, 8.5vw, 108px)',
            color:'#ffffff', letterSpacing:6,
          }}>BHAVESH</span>
          <span style={{
            display:'block',
            fontFamily:"'Orbitron',monospace", fontWeight:900,
            fontSize:'clamp(50px, 8.5vw, 108px)',
            color:'#00e5ff', letterSpacing:6,
            textShadow:'0 0 30px rgba(0,229,255,0.55), 0 0 80px rgba(0,229,255,0.18)',
          }}>CHURYAI</span>
        </h1>

        <div style={{ animation:'fadeInUp 0.6s 0.6s both', marginBottom:44 }}>
          <span style={{
            fontFamily:"'Exo 2',sans-serif", fontWeight:300,
            fontSize:'clamp(15px, 2.2vw, 22px)', color:'#7ab8d4',
          }}>
            {displayed}
            <span style={{ animation:'blink 1s step-end infinite', color:'#00e5ff' }}>▋</span>
          </span>
        </div>

        <div style={{ display:'flex', gap:14, flexWrap:'wrap', animation:'fadeInUp 0.6s 0.8s both' }}>
          <button
            className="btn-primary"
            onClick={() => document.getElementById('about')?.scrollIntoView({behavior:'smooth'})}
          >
            <span>EXPLORE SYSTEM</span>
          </button>
          <button className="btn-outline" onClick={()=>{}}>
            DOWNLOAD CV
          </button>
        </div>
      </div>

      <div style={{
        position:'absolute', bottom:28, left:'50%', transform:'translateX(-50%)',
        fontFamily:"'Share Tech Mono',monospace", fontSize:9,
        color:'rgba(0,229,255,0.35)', letterSpacing:3, zIndex:4,
        animation:'breathe 2.5s ease-in-out infinite',
      }}>
        SCROLL TO EXPLORE ↓
      </div>
    </section>
  );
}
