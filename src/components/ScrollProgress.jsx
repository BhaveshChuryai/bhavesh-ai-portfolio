import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id:'hero',     label:'HERO'     },
  { id:'about',    label:'ABOUT'    },
  { id:'skills',   label:'SKILLS'   },
  { id:'projects', label:'PROJECTS' },
  { id:'contact',  label:'CONTACT'  },
];

export default function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const fn = () => {
      const tot = document.documentElement.scrollHeight - window.innerHeight;
      setPct(tot > 0 ? (window.scrollY / tot) * 100 : 0);
    };
    window.addEventListener('scroll', fn, {passive:true});
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div className="scroll-progress-bar">
      <div className="scroll-progress-fill" style={{ height:`${pct}%` }}/>
      {SECTIONS.map((s,i) => (
        <div
          key={s.id}
          onClick={() => document.getElementById(s.id)?.scrollIntoView({behavior:'smooth'})}
          style={{
            position:'absolute',
            top:`${8 + i * 19}%`,
            left:8,
            fontFamily:"'Share Tech Mono',monospace",
            fontSize:8, color:'rgba(0,229,255,0.45)', letterSpacing:1,
            writingMode:'vertical-rl',
            transform:'rotate(180deg)',
            cursor:'pointer',
            transition:'color 0.3s',
          }}
        >{s.label}</div>
      ))}
    </div>
  );
}
