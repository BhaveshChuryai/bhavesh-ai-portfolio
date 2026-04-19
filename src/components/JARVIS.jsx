import React, { useState, useCallback, useEffect, useRef } from 'react';
import useJARVIS from '../hooks/useJARVIS';
import useTextToSpeech from '../hooks/useTextToSpeech';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import ArcReactorOrb from './ArcReactorOrb';
import JARVISPanel from './JARVISPanel';
import HoloScan from './HoloScan';
import TargetReticle from './TargetReticle';

/* ── Matrix Rain ── */
function MatrixRain({ active, onDone }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx   = canvas.getContext('2d');
    const cols  = Math.floor(canvas.width / 14);
    const drops = Array(cols).fill(0);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*<>{}[]';
    const iv = setInterval(() => {
      ctx.fillStyle = 'rgba(2,8,16,0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff88';
      ctx.font = '13px "Share Tech Mono"';
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 14, y * 14);
        if (y * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    }, 35);
    const t = setTimeout(() => { clearInterval(iv); onDone?.(); }, 3200);
    return () => { clearInterval(iv); clearTimeout(t); };
  }, [active, onDone]);
  if (!active) return null;
  return <canvas ref={canvasRef} style={{ position:'fixed', inset:0, zIndex:99998, pointerEvents:'none' }} />;
}

/* ── Iron Man Flash ── */
function IronFlash({ active }) {
  if (!active) return null;
  return (
    <div style={{
      position:'fixed', inset:0, zIndex:99997,
      background:'rgba(255,255,255,0.92)',
      pointerEvents:'none',
      animation:'ironFlash 0.7s ease forwards',
    }} />
  );
}

/* ── Arc reactor pulse overlay on wake ── */
function ArcPulse({ active }) {
  if (!active) return null;
  return (
    <div style={{
      position:'fixed', inset:0, zIndex:99996,
      background:'radial-gradient(circle at 50% 50%, rgba(0,229,255,0.06) 0%, transparent 70%)',
      pointerEvents:'none',
      animation:'ironFlash 0.5s ease forwards',
    }} />
  );
}

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export default function JARVIS({ onRecruiterMode }) {
  const [isOpen,        setIsOpen]        = useState(false);
  const [holoTrigger,   setHoloTrigger]   = useState(0);
  const [reticleTarget, setReticleTarget] = useState(null);
  const [matrixOn,      setMatrixOn]      = useState(false);
  const [ironFlash,     setIronFlash]     = useState(false);
  const [arcPulse,      setArcPulse]      = useState(false);
  const konamiKeys  = useRef([]);
  const lastSection = useRef(null);
  const prevCount   = useRef(0);

  const {
    messages, setIsActive, status, setStatus,
    processInput, onSectionEnter, addMessage,
  } = useJARVIS();

  const { speak, isSpeaking } = useTextToSpeech();

  /* Speak every new JARVIS message */
  useEffect(() => {
    if (messages.length > prevCount.current) {
      const latest = messages[messages.length - 1];
      if (latest.sender === 'jarvis') speak(latest.text);
      prevCount.current = messages.length;
    }
  }, [messages, speak]);

  /* Navigate to section + show reticle */
  const navigate = useCallback((section) => {
    if (!section) return;
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      const key = section + '_' + Date.now();
      setReticleTarget(key);
      setTimeout(() => setReticleTarget(null), 1600);
    }
  }, []);

  /* Process result of any command */
  const doAction = useCallback((result) => {
    if (!result) return;
    if (result.action === 'ironMan') {
      setIronFlash(true);
      setTimeout(() => setIronFlash(false), 750);
    }
    if (result.action === 'recruiterMode') {
      onRecruiterMode?.();
    }
    if (result.section) navigate(result.section);
  }, [navigate, onRecruiterMode]);

  /* Handle typed / quick-button command */
  const handleCommand = useCallback((cmd) => {
    addMessage(cmd, 'user');
    setStatus('PROCESSING');
    setTimeout(() => {
      const result = processInput(cmd);
      setStatus('RESPONDING');
      setTimeout(() => setStatus('LISTENING'), 2200);
      doAction(result);
    }, 320);
  }, [addMessage, setStatus, processInput, doAction]);

  /* Open / close orb */
  const handleOpen = useCallback(() => {
    setIsOpen(true);
    setIsActive(true);
    setHoloTrigger(t => t + 1);
    setArcPulse(true);
    setStatus('LISTENING');
    setTimeout(() => setArcPulse(false), 600);
  }, [setIsActive, setStatus]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setIsActive(false);
    setStatus('STANDBY');
  }, [setIsActive, setStatus]);

  /* Voice recognition — always listening for "hey jarvis" */
  const onVoiceResult = useCallback((transcript) => {
    if (!transcript.includes('jarvis')) return;
    if (!isOpen) {
      setIsOpen(true);
      setIsActive(true);
      setHoloTrigger(t => t + 1);
      setStatus('LISTENING');
    }
    const result = processInput(transcript);
    doAction(result);
  }, [isOpen, processInput, doAction, setIsActive, setStatus]);

  useSpeechRecognition({ onResult: onVoiceResult, continuous: true });

  /* Konami code */
  useEffect(() => {
    const onKey = (e) => {
      konamiKeys.current = [...konamiKeys.current, e.key].slice(-KONAMI.length);
      if (konamiKeys.current.join(',') === KONAMI.join(',')) {
        setMatrixOn(true);
        if (!isOpen) { setIsOpen(true); setIsActive(true); }
        addMessage('Impressive input, sir. You clearly know your way around a keyboard.', 'jarvis');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [addMessage, isOpen, setIsActive]);

  /* Auto-comment as user scrolls into sections */
  useEffect(() => {
    const ids = ['hero', 'about', 'skills', 'projects', 'contact'];
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && id !== lastSection.current) {
          lastSection.current = id;
          onSectionEnter(id);
        }
      }, { threshold: 0.45 });
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, [onSectionEnter]);

  return (
    <>
      <HoloScan trigger={holoTrigger} />
      <TargetReticle target={reticleTarget} />
      <MatrixRain active={matrixOn} onDone={() => setMatrixOn(false)} />
      <IronFlash active={ironFlash} />
      <ArcPulse active={arcPulse} />
      <ArcReactorOrb isActive={isOpen} onClick={isOpen ? handleClose : handleOpen} />
      <JARVISPanel
        messages={messages}
        status={status}
        isActive={isOpen}
        onCommand={handleCommand}
        onClose={handleClose}
        isSpeaking={isSpeaking}
      />
    </>
  );
}
