import React, { useEffect, useState, useRef } from 'react';

export default function HoloScan({ trigger }) {
  const [vis, setVis] = useState(false);
  const prevTrigger = useRef(0);

  useEffect(() => {
    if (trigger !== prevTrigger.current && trigger > 0) {
      prevTrigger.current = trigger;
      setVis(true);
      const t = setTimeout(() => setVis(false), 1600);
      return () => clearTimeout(t);
    }
  }, [trigger]);

  if (!vis) return null;
  return (
    <div style={{ position:'fixed', inset:0, zIndex:99000, pointerEvents:'none', overflow:'hidden' }}>
      <div style={{
        position:'absolute', left:0, right:0, height:3, top:0,
        background:'linear-gradient(90deg,transparent,rgba(0,229,255,0.5),rgba(0,229,255,0.9),rgba(0,229,255,0.5),transparent)',
        boxShadow:'0 0 24px rgba(0,229,255,0.5)',
        animation:'holoScan 1.5s ease-in-out forwards',
      }}/>
      <div style={{
        position:'absolute', inset:0,
        background:'rgba(0,229,255,0.018)',
      }}/>
      <div style={{
        position:'absolute', inset:0,
        background:'repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(0,229,255,0.012) 28px,rgba(0,229,255,0.012) 29px)',
      }}/>
    </div>
  );
}
