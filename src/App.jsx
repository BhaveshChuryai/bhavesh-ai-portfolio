import React, { useState, useEffect, useCallback, useRef } from 'react';
import './styles/globals.css';
import './styles/animations.css';
import './styles/hud.css';

import BootScreen     from './components/BootScreen';
import StockTicker    from './components/StockTicker';
import Navbar         from './components/Navbar';
import Hero           from './components/Hero';
import Stats          from './components/Stats';
import About          from './components/About';
import Skills         from './components/Skills';
import Projects       from './components/Projects';
import Contact        from './components/Contact';
import Footer         from './components/Footer';
import JARVIS         from './components/JARVIS';
import CustomCursor   from './components/CustomCursor';
import ParticleField  from './components/ParticleField';
import DataStream     from './components/DataStream';
import ScrollProgress from './components/ScrollProgress';

// Sections visible in recruiter mode (all key ones)
const RECRUITER_SECTIONS = ['about', 'skills', 'projects', 'contact'];

export default function App() {
  const [booting,       setBooting]       = useState(true);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const recruiterTimer = useRef(null);

  // Track active section for navbar highlight
  useEffect(() => {
    if (booting) return;
    const ids = ['hero', 'about', 'skills', 'projects', 'contact'];
    const obs = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      o.observe(el);
      return o;
    });
    return () => obs.forEach(o => o?.disconnect());
  }, [booting]);

  const handleRecruiterMode = useCallback(() => {
    setRecruiterMode(true);
    clearTimeout(recruiterTimer.current);
    // Auto-exit recruiter mode after 15s
    recruiterTimer.current = setTimeout(() => setRecruiterMode(false), 15000);
  }, []);

  if (booting) return <BootScreen onComplete={() => setBooting(false)} />;

  return (
    <>
      <CustomCursor />
      <ParticleField />
      <div className="bg-grid" />
      <div className="scanlines" />
      <DataStream />
      <ScrollProgress />

      <div style={{ position: 'relative', zIndex: 5 }}>
        <StockTicker />
        <Navbar activeSection={activeSection} />

        <main>
          {/* Hero — dimmed in recruiter mode */}
          <div className={recruiterMode ? 'recruiter-dimmed' : ''}>
            <Hero />
          </div>

          {/* Stats — always visible */}
          <Stats />

          {/* About — highlighted in recruiter mode */}
          <About />

          {/* Skills — highlighted */}
          <Skills />

          {/* Projects — highlighted */}
          <Projects />

          {/* Contact — highlighted */}
          <Contact />
        </main>

        <Footer />
      </div>

      <JARVIS onRecruiterMode={handleRecruiterMode} />
    </>
  );
}
