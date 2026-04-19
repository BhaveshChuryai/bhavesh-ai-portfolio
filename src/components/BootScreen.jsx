import React, { useEffect, useState } from 'react';

const LINES = [
  { text: 'BHAVESH OS v2.0 — INITIALIZING...',          color: '#00e5ff',  pct: 0   },
  { text: '[  OK  ] Neural Interface ........... LOADED', color: '#00ff88',  pct: 0.2 },
  { text: '[  OK  ] AI Core (JARVIS) ........... ONLINE', color: '#00ff88',  pct: 0.4 },
  { text: '[  OK  ] Portfolio Modules .......... ACTIVE', color: '#00ff88',  pct: 0.6 },
  { text: '[  OK  ] Security Protocols ......... ENGAGED',color: '#00ff88',  pct: 0.75 },
  { text: 'SYSTEM READY — WELCOME, SIR.',                 color: '#ffffff',  pct: 0.9 },
];

export default function BootScreen({ onComplete }) {
  const [shown,    setShown]    = useState([]);
  const [progress, setProgress] = useState(0);
  const [fadeOut,  setFadeOut]  = useState(false);
  const isMobile = window.innerWidth < 768;
  const TOTAL    = isMobile ? 2600 : 4000;

  useEffect(() => {
    const start = Date.now();

    // Reveal lines as progress hits their threshold
    const iv = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(elapsed / TOTAL, 1);
      setProgress(p * 100);
      setShown(LINES.filter(l => p >= l.pct).map(l => l.text));
      if (p >= 1) clearInterval(iv);
    }, 40);

    const endTimer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 550);
    }, TOTAL + 300);

    return () => { clearInterval(iv); clearTimeout(endTimer); };
  }, []); // eslint-disable-line

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      background: '#020810',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: fadeOut ? 0 : 1,
      transition: 'opacity 0.55s ease',
    }}>
      {/* Arc Reactor */}
      <div style={{ position: 'relative', width: 108, height: 108, marginBottom: 48 }}>
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          width: 18, height: 18, borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 0 20px #00e5ff, 0 0 50px rgba(0,229,255,0.55)',
          animation: 'coreFlare 1.4s ease-in-out infinite',
        }} />
        {[30, 52, 78].map((s, i) => (
          <div key={i} style={{
            position:'absolute', top:'50%', left:'50%',
            width:s, height:s, borderRadius:'50%',
            transform:'translate(-50%,-50%)',
            border:`1px solid rgba(0,229,255,${0.85 - i * 0.22})`,
            boxShadow:`0 0 ${8 + i*5}px rgba(0,229,255,${0.45 - i*0.1})`,
            animation:`${['spinSlow','spinMed','spinFast'][i]} ${2.4 + i*0.9}s linear infinite`,
          }} />
        ))}
        {[0,60,120,180,240,300].map((deg, i) => (
          <div key={i} style={{
            position:'absolute', top:'50%', left:'50%',
            width:5, height:5, borderRadius:'50%',
            background:'#00e5ff', boxShadow:'0 0 5px #00e5ff',
            transform:`translate(-50%,-50%) rotate(${deg}deg) translateY(-46px)`,
            animation:`breathe 2s ${i * 0.32}s ease-in-out infinite`,
          }} />
        ))}
      </div>

      {/* Boot text */}
      <div style={{
        fontFamily:"'Share Tech Mono',monospace", fontSize: 13,
        lineHeight: 2.1, width: 'min(440px, 90vw)', minHeight: 140,
      }}>
        {LINES.map((l, i) =>
          shown.includes(l.text) ? (
            <div key={i} style={{ color: l.color, animation: 'bootLine 0.3s ease both' }}>
              {l.text}
            </div>
          ) : null
        )}
      </div>

      {/* Progress bar */}
      <div style={{ marginTop: 36, width: 'min(440px, 90vw)' }}>
        <div style={{ height: 2, background: 'rgba(0,229,255,0.1)', borderRadius: 1, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: 'linear-gradient(90deg,#0a84ff,#00e5ff)',
            boxShadow: '0 0 8px #00e5ff',
            transition: 'width 0.06s linear',
          }} />
        </div>
        <div style={{
          fontFamily:"'Share Tech Mono',monospace", fontSize: 10,
          color: 'rgba(0,229,255,0.4)', marginTop: 8,
          letterSpacing: 2, textAlign: 'center',
        }}>
          {Math.floor(progress)}% LOADED
        </div>
      </div>
    </div>
  );
}
