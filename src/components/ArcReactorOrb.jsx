import React from 'react';

export default function ArcReactorOrb({ isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      title={isActive ? 'Close JARVIS' : 'Activate JARVIS'}
      style={{
        position:'fixed', bottom:28, right:28,
        width:64, height:64, borderRadius:'50%',
        background:'transparent', border:'none',
        cursor:'none', zIndex:9985, padding:0,
      }}
    >
      <div style={{ position:'relative', width:64, height:64 }}>
        {/* Core glow */}
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          width: isActive ? 20 : 16,
          height: isActive ? 20 : 16,
          borderRadius:'50%',
          background: isActive ? '#fff' : '#00e5ff',
          boxShadow: isActive
            ? '0 0 24px #fff, 0 0 48px #00e5ff, 0 0 80px rgba(0,229,255,0.5)'
            : '0 0 12px #00e5ff, 0 0 26px rgba(0,229,255,0.35)',
          animation:'breathe 1.8s ease-in-out infinite',
          transition:'all 0.4s',
        }}/>
        {/* Rings */}
        {[
          { s:26, dur:3.2,  dir:'spinSlow' },
          { s:42, dur:2.1,  dir:'spinMed'  },
          { s:58, dur:1.4,  dir:'spinFast' },
        ].map((r,i) => (
          <div key={i} style={{
            position:'absolute', top:'50%', left:'50%',
            width:r.s, height:r.s, borderRadius:'50%',
            transform:'translate(-50%,-50%)',
            border:`1px solid rgba(0,229,255,${isActive ? 0.9-i*0.18 : 0.5-i*0.1})`,
            boxShadow:`0 0 ${isActive ? 14 : 4}px rgba(0,229,255,${isActive ? 0.55 : 0.18})`,
            animation:`${r.dir} ${isActive ? r.dur*0.35 : r.dur}s linear infinite`,
            transition:'all 0.4s',
          }}/>
        ))}
        {/* Hex dots */}
        {[0,60,120,180,240,300].map((deg,i) => (
          <div key={i} style={{
            position:'absolute', top:'50%', left:'50%',
            width:4, height:4, borderRadius:'50%',
            background: isActive ? '#fff' : '#00e5ff',
            boxShadow:`0 0 ${isActive ? 8 : 4}px rgba(0,229,255,${isActive ? 0.9 : 0.5})`,
            transform:`translate(-50%,-50%) rotate(${deg}deg) translateY(-29px)`,
            animation:`breathe 1.8s ${i*0.28}s ease-in-out infinite`,
            transition:'all 0.4s',
          }}/>
        ))}
      </div>
    </button>
  );
}
