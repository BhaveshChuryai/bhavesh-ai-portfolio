import React from 'react';

const timeline = [
  { year:'2023', text:'Began B.Tech Information Technology' },
  { year:'2023', text:'Started Stock Market Journey' },
  { year:'2024', text:'Entered Web Development' },
  { year:'2025', text:'Exploring AI + 3D Web Interfaces' },
  { year:'2026', text:'Building Toward Financial Independence' },
];
const traits = ['Analytical','Problem Solver','Stock Market','React / Three.js','Continuous Learner','3D Interfaces'];
const rows = [
  ['SUBJECT',   'BHAVESH_CHURYAI.exe', 't-value'],
  ['AGE',       '19 YRS',              't-value'],
  ['LOCATION',  'INDIA',               't-value'],
  ['STATUS',    'ACTIVE — LEARNING',   't-value'],
  ['EDUCATION', 'B.Tech IT',           't-value'],
  ['THREAT LVL','EXTREMELY HIGH',      't-threat'],
  ['CORE.1',    '[PRECISION]',         't-value'],
  ['CORE.2',    '[GROWTH]',            't-value'],
  ['CORE.3',    '[INNOVATION]',        't-value'],
];

export default function About() {
  return (
    <section id="about" style={{ padding:'120px 0', position:'relative', zIndex:5 }}>
      <div className="container">
        <div style={{ marginBottom:64 }}>
          <div className="section-label">// ABOUT.exe</div>
          <h2 className="section-title">SYSTEM <span>DOSSIER</span></h2>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:32 }}>

          {/* Terminal card */}
          <div className="terminal-card" style={{ position:'relative' }}>
            <div style={{ position:'absolute',top:0,left:0,width:18,height:18,borderTop:'1px solid rgba(0,229,255,0.4)',borderLeft:'1px solid rgba(0,229,255,0.4)' }}/>
            <div style={{ position:'absolute',bottom:0,right:0,width:18,height:18,borderBottom:'1px solid rgba(0,229,255,0.4)',borderRight:'1px solid rgba(0,229,255,0.4)' }}/>
            <div className="t-border" style={{ marginBottom:4 }}>┌─ SUBJECT_SCAN ─────────────────────┐</div>
            {rows.map(([k,v,cls]) => (
              <div key={k} className="t-row">
                <span className="t-label">{k}</span>
                <span className="t-colon"> : </span>
                <span className={cls}>{v}</span>
              </div>
            ))}
            <div className="t-border" style={{ marginTop:4 }}>└────────────────────────────────────┘</div>
          </div>

          {/* Bio + timeline */}
          <div>
            <div className="glass-card" style={{ padding:28, marginBottom:24 }}>
              <p style={{ fontFamily:"'Exo 2',sans-serif", fontSize:14, color:'#7ab8d4', lineHeight:1.85, fontWeight:300 }}>
                A 19-year-old IT student from India driven by the mission to build efficient, visually powerful,
                and meaningful digital systems. With over a year of hands-on stock market experience, Bhavesh
                blends analytical precision with creative engineering — specialising in scalable web apps,
                immersive 3D experiences, and AI-driven interfaces. His core values: consistency, precision,
                adaptability, and long-term growth.
              </p>
            </div>

            <div className="timeline">
              {timeline.map((it,i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot"/>
                  <div className="timeline-year">{it.year}</div>
                  <div className="timeline-text">{it.text}</div>
                </div>
              ))}
            </div>

            <div className="trait-chips">
              {traits.map(t => <span key={t} className="trait-chip">{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
