import React, { useEffect, useState, useRef } from 'react';

export default function TargetReticle({ target }) {
  const [pos, setPos] = useState(null);
  const [vis, setVis] = useState(false);
  const prevRef = useRef(null);

  useEffect(() => {
    if (!target || target === prevRef.current) return;
    prevRef.current = target;
    // Extract section id — target may be "skills_1234567890"
    const sectionId = target.split('_')[0];
    const el = document.getElementById(sectionId);
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({ x: r.left + r.width / 2, y: r.top + 80 });
    setVis(true);
    const t = setTimeout(() => setVis(false), 1500);
    return () => clearTimeout(t);
  }, [target]);

  if (!vis || !pos) return null;
  return (
    <div className="targeting-reticle" style={{ left: pos.x - 40, top: pos.y - 40 }}>
      <div className="reticle-corner reticle-tl" />
      <div className="reticle-corner reticle-tr" />
      <div className="reticle-corner reticle-bl" />
      <div className="reticle-corner reticle-br" />
      <div style={{
        position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%,-50%)',
        width:5, height:5, borderRadius:'50%',
        background:'#00e5ff', boxShadow:'0 0 8px #00e5ff',
        animation:'reticlePulse 0.5s ease infinite',
      }} />
    </div>
  );
}
