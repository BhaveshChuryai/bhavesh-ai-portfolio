import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const pos     = useRef({ x: -100, y: -100 });
  const ring    = useRef({ x: -100, y: -100 });
  const rafRef  = useRef(null);

  useEffect(() => {
    if (window.innerWidth < 768) return;
    document.body.style.cursor = 'none';

    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top  = `${e.clientY}px`;
      }
    };
    document.addEventListener('mousemove', move);

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.13;
      ring.current.y += (pos.current.y - ring.current.y) * 0.13;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`;
        ringRef.current.style.top  = `${ring.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    const grow = () => { if (ringRef.current) ringRef.current.style.transform = 'translate(-50%,-50%) scale(1.6)'; };
    const shrink = () => { if (ringRef.current) ringRef.current.style.transform = 'translate(-50%,-50%) scale(1)'; };
    document.querySelectorAll('a,button,[role="button"]').forEach(el => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });

    return () => {
      document.removeEventListener('mousemove', move);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <>
      <div ref={dotRef} style={{
        position:'fixed', pointerEvents:'none', zIndex:999999,
        width:10, height:10, borderRadius:'50%',
        background:'#00e5ff',
        boxShadow:'0 0 8px #00e5ff, 0 0 18px rgba(0,229,255,0.4)',
        transform:'translate(-50%,-50%)',
        transition:'transform 0.1s',
        mixBlendMode:'screen',
      }}/>
      <div ref={ringRef} style={{
        position:'fixed', pointerEvents:'none', zIndex:999998,
        width:34, height:34, borderRadius:'50%',
        border:'1px solid rgba(0,229,255,0.55)',
        transform:'translate(-50%,-50%)',
        transition:'transform 0.25s ease',
        mixBlendMode:'screen',
      }}/>
    </>
  );
}
