import React from 'react';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" style={{ padding:'120px 0', position:'relative', zIndex:5 }}>
      <div className="container">
        <div style={{ marginBottom:60 }}>
          <div className="section-label">// CLASSIFIED.BUILDS</div>
          <h2 className="section-title">MISSION <span>RECORDS</span></h2>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:24 }}>
          {projects.map(p =>
            p.status === 'classified' ? (
              <div key={p.id} className="classified-card">
                <div style={{ position:'absolute',top:0,left:0,width:18,height:18,borderTop:'1px solid rgba(255,59,59,0.35)',borderLeft:'1px solid rgba(255,59,59,0.35)' }}/>
                <div style={{ position:'absolute',bottom:0,right:0,width:18,height:18,borderBottom:'1px solid rgba(255,59,59,0.35)',borderRight:'1px solid rgba(255,59,59,0.35)' }}/>
                <div style={{ fontSize:46, marginBottom:16 }}>🔒</div>
                <div style={{ fontFamily:"'Orbitron',monospace", fontWeight:700, fontSize:16, color:'#ff3b3b', letterSpacing:3, marginBottom:12 }}>
                  ACCESS DENIED
                </div>
                <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:11, color:'rgba(255,59,59,0.55)', letterSpacing:2, lineHeight:2 }}>
                  PROJECT IN DEVELOPMENT<br/>
                  CLEARANCE LEVEL: RESTRICTED<br/>
                  ETA: COMING SOON
                </div>
              </div>
            ) : (
              <div key={p.id} className="project-card">
                <div className="project-num">{p.id}</div>
                <div className="project-type">{p.type}</div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.description}</div>
                <div className="tech-chips">
                  {p.tech.map(t => <span key={t} className="tech-chip">{t}</span>)}
                </div>
                <div className="project-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="project-link">⑂ GITHUB</a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="project-link">↗ LIVE DEMO</a>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
