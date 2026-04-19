import React, { useState, useEffect } from 'react';

const links = [
  { label:'HOME',     id:'hero'     },
  { label:'ABOUT',    id:'about'    },
  { label:'SKILLS',   id:'skills'   },
  { label:'PROJECTS', id:'projects' },
  { label:'CONTACT',  id:'contact'  },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, {passive:true});
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
    setMenuOpen(false);
  };

  const isActive = (id) => activeSection === id || (id==='hero' && activeSection==='hero');

  return (
    <>
      <nav style={{
        position:'fixed', top:28, left:0, right:0, zIndex:9998, height:60,
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 40px',
        background: scrolled ? 'rgba(2,8,16,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,229,255,0.1)' : '1px solid transparent',
        transition:'all 0.35s ease',
      }}>
        {/* Logo */}
        <div onClick={()=>goto('hero')} style={{
          fontFamily:"'Orbitron',monospace", fontWeight:900,
          fontSize:22, color:'#00e5ff', cursor:'none',
          textShadow:'0 0 20px rgba(0,229,255,0.65)', letterSpacing:3,
          userSelect:'none',
        }}>BX</div>

        {/* Desktop links */}
        <div style={{ display:'flex', gap:36, alignItems:'center' }} className="nav-desktop">
          {links.map(l => (
            <button key={l.id} onClick={()=>goto(l.id)} style={{
              fontFamily:"'Orbitron',monospace", fontSize:10, fontWeight:700,
              letterSpacing:3, color: isActive(l.id) ? '#00e5ff' : '#7ab8d4',
              background:'none', border:'none', cursor:'none',
              position:'relative', padding:'4px 0',
              textShadow: isActive(l.id) ? '0 0 12px rgba(0,229,255,0.6)' : 'none',
              transition:'color 0.3s',
            }}>
              {l.label}
              {isActive(l.id) && (
                <span style={{
                  position:'absolute', bottom:-3, left:0, right:0,
                  height:'1px', background:'#00e5ff',
                  boxShadow:'0 0 6px #00e5ff',
                }}/>
              )}
            </button>
          ))}
        </div>

        {/* Status + hamburger */}
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <div style={{
            fontFamily:"'Share Tech Mono',monospace", fontSize:10,
            color:'#00ff88', letterSpacing:2, display:'flex', alignItems:'center', gap:7,
          }}>
            <span style={{
              width:6, height:6, borderRadius:'50%',
              background:'#00ff88', boxShadow:'0 0 7px #00ff88',
              display:'inline-block', animation:'breathe 2s ease-in-out infinite',
            }}/>
            <span className="status-text">SYSTEM ONLINE</span>
          </div>
          {/* Hamburger for mobile */}
          <button
            onClick={()=>setMenuOpen(o=>!o)}
            className="nav-hamburger"
            style={{
              background:'none', border:'1px solid rgba(0,229,255,0.3)',
              padding:'6px 10px', cursor:'none', display:'none', flexDirection:'column', gap:4,
            }}
          >
            {[0,1,2].map(i=>(
              <span key={i} style={{ width:18, height:1, background:'#00e5ff', display:'block' }}/>
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position:'fixed', top:88, left:0, right:0, zIndex:9997,
          background:'rgba(5,15,28,0.98)', backdropFilter:'blur(16px)',
          borderBottom:'1px solid rgba(0,229,255,0.15)',
          padding:'20px 40px',
          animation:'slideUp 0.25s ease',
        }}>
          {links.map(l => (
            <button key={l.id} onClick={()=>goto(l.id)} style={{
              display:'block', width:'100%', textAlign:'left',
              fontFamily:"'Orbitron',monospace", fontSize:11, fontWeight:700,
              letterSpacing:3, color: isActive(l.id) ? '#00e5ff' : '#7ab8d4',
              background:'none', border:'none', cursor:'none',
              padding:'14px 0', borderBottom:'1px solid rgba(0,229,255,0.06)',
            }}>{l.label}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display:none !important; }
          .nav-hamburger { display:flex !important; }
          .status-text { display:none; }
        }
      `}</style>
    </>
  );
}
