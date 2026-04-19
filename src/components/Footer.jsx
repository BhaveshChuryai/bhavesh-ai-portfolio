import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      background:'rgba(5,15,28,0.97)',
      borderTop:'1px solid rgba(0,229,255,0.08)',
      padding:'44px 0',
      textAlign:'center', position:'relative', zIndex:5,
    }}>
      {/* Mini arc reactor */}
      <div style={{ position:'relative', width:44, height:44, margin:'0 auto 20px' }}>
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          width:9, height:9, borderRadius:'50%',
          background:'#00e5ff',
          boxShadow:'0 0 10px #00e5ff, 0 0 24px rgba(0,229,255,0.35)',
          animation:'breathe 2s ease-in-out infinite',
        }}/>
        {[16, 27, 38].map((s,i) => (
          <div key={i} style={{
            position:'absolute', top:'50%', left:'50%',
            width:s, height:s, borderRadius:'50%',
            transform:'translate(-50%,-50%)',
            border:`1px solid rgba(0,229,255,${0.6-i*0.15})`,
            animation:`${['spinSlow','spinMed','spinFast'][i]} ${4+i}s linear infinite`,
          }}/>
        ))}
      </div>

      <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:900, fontSize:13, color:'#c8e8ff', letterSpacing:4, marginBottom:8 }}>
        BHAVESH CHURYAI © 2025
      </div>
      <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:10, color:'#00ff88', letterSpacing:3, marginBottom:10 }}>
        ALL SYSTEMS OPERATIONAL
      </div>
      <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:10, color:'rgba(0,229,255,0.35)', letterSpacing:2 }}>
        Built with React · Three.js · JARVIS AI
      </div>
    </footer>
  );
}
