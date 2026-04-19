import React from 'react';
import useCountUp from '../hooks/useCountUp';

const items = [
  { target:1,   suffix:'+', label:'Years in Stock Market' },
  { target:10,  suffix:'+', label:'Projects Built' },
  { target:5,   suffix:'+', label:'Technologies Mastered' },
  { target:100, suffix:'%', label:'Commitment Level' },
];

function StatItem({ target, suffix, label }) {
  const { count, ref } = useCountUp(target, 2200);
  return (
    <div ref={ref} style={{
      flex:'1 1 140px', textAlign:'center', padding:'32px 16px',
      borderRight:'1px solid rgba(0,229,255,0.07)',
    }}>
      <div style={{
        fontFamily:"'Orbitron',monospace", fontWeight:900,
        fontSize:'clamp(34px,5vw,54px)', lineHeight:1,
        color:'#00e5ff', textShadow:'0 0 20px rgba(0,229,255,0.45)',
        marginBottom:8,
      }}>{count}{suffix}</div>
      <div style={{
        fontFamily:"'Share Tech Mono',monospace", fontSize:10,
        color:'#7ab8d4', letterSpacing:2, textTransform:'uppercase',
      }}>{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" style={{ padding:0, position:'relative', zIndex:5 }}>
      <div style={{ margin:'0 40px' }}>
        <div style={{
          display:'flex', flexWrap:'wrap',
          background:'rgba(7,20,36,0.82)',
          border:'1px solid rgba(0,229,255,0.09)',
          backdropFilter:'blur(12px)',
        }}>
          {items.map(it => <StatItem key={it.label} {...it}/>)}
        </div>
      </div>
      <style>{`@media(max-width:600px){#stats .container{margin:0 20px}}`}</style>
    </section>
  );
}
