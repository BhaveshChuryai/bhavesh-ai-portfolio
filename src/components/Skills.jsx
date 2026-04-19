import React, { useState, useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { skills, radarLabels, radarValues } from '../data/skills';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const radarData = {
  labels: radarLabels,
  datasets: [{
    label: 'Bhavesh',
    data: radarValues,
    backgroundColor: 'rgba(0,229,255,0.07)',
    borderColor: '#00e5ff',
    borderWidth: 2,
    pointBackgroundColor: '#00e5ff',
    pointBorderColor: '#020810',
    pointBorderWidth: 2,
    pointRadius: 4,
    pointHoverRadius: 6,
  }],
};

const radarOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(5,15,28,0.95)',
      borderColor: 'rgba(0,229,255,0.3)',
      borderWidth: 1,
      titleColor: '#00e5ff',
      bodyColor: '#c8e8ff',
      titleFont: { family: "'Share Tech Mono'" },
      bodyFont:  { family: "'Exo 2'" },
    },
  },
  scales: {
    r: {
      min: 0, max: 100,
      ticks: { display: false, stepSize: 25 },
      grid: { color: 'rgba(0,229,255,0.1)' },
      angleLines: { color: 'rgba(0,229,255,0.14)' },
      pointLabels: {
        color: '#7ab8d4',
        font: { family: "'Share Tech Mono'", size: 11 },
      },
    },
  },
};

function SkillBar({ name, percent, icon, active }) {
  return (
    <div className="skill-bar-wrap">
      <div className="skill-bar-header">
        <span style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ color:'#00e5ff', fontSize:12 }}>{icon}</span>
          {name}
        </span>
        <span className="skill-pct">{percent}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{
            width: active ? `${percent}%` : '0%',
            transition: active ? `width ${0.8 + percent / 100}s cubic-bezier(0.22,1,0.36,1)` : 'none',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [view,   setView]   = useState('bars');
  const [active, setActive] = useState(false);
  const secRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setActive(true); },
      { threshold: 0.15 }
    );
    if (secRef.current) obs.observe(secRef.current);
    return () => obs.disconnect();
  }, []);

  const half = Math.ceil(skills.length / 2);

  return (
    <section id="skills" ref={secRef} style={{ padding:'120px 0', position:'relative', zIndex:5 }}>
      <div className="container">
        {/* Header row */}
        <div style={{
          display:'flex', justifyContent:'space-between', alignItems:'flex-end',
          marginBottom:60, flexWrap:'wrap', gap:16,
        }}>
          <div>
            <div className="section-label">// TECHNICAL.LOG</div>
            <h2 className="section-title">SKILL <span>MATRIX</span></h2>
          </div>
          <div style={{ display:'flex', gap:8 }}>
            {['bars','radar'].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                fontFamily:"'Share Tech Mono',monospace", fontSize:10, letterSpacing:2,
                padding:'8px 20px',
                background: view===v ? 'rgba(0,229,255,0.1)' : 'transparent',
                border:`1px solid ${view===v ? '#00e5ff' : 'rgba(0,229,255,0.2)'}`,
                color: view===v ? '#00e5ff' : '#7ab8d4',
                cursor:'none', transition:'all 0.3s', borderRadius:2,
              }}>
                {v === 'bars' ? 'GRID VIEW' : 'RADAR VIEW'}
              </button>
            ))}
          </div>
        </div>

        {view === 'bars' ? (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:28 }}>
            <div className="glass-card" style={{ padding:32 }}>
              {skills.slice(0, half).map(s => <SkillBar key={s.name} {...s} active={active} />)}
            </div>
            <div className="glass-card" style={{ padding:32 }}>
              {skills.slice(half).map(s => <SkillBar key={s.name} {...s} active={active} />)}
            </div>
          </div>
        ) : (
          <div style={{ maxWidth:480, margin:'0 auto' }}>
            <div className="glass-card" style={{ padding:32 }}>
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
