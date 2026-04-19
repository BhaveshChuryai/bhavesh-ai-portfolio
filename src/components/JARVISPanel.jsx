import React, { useState, useRef, useEffect, useCallback } from 'react';

const QUICK_CMDS = [
  'Show Skills', 'Open Projects', 'About Bhavesh',
  'Contact', 'Go Home', 'I am Iron Man',
];

/* Typewriter text renderer */
function TypewriterText({ text, speed = 26 }) {
  const [out, setOut] = useState('');
  const textRef = useRef(text);

  useEffect(() => {
    textRef.current = text;
    setOut('');
    let i = 0;
    const iv = setInterval(() => {
      i++;
      if (i > textRef.current.length) { clearInterval(iv); return; }
      setOut(textRef.current.slice(0, i));
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed]);

  return (
    <span>
      {out}
      {out.length < text.length && (
        <span style={{ animation:'blink 0.8s step-end infinite', color:'#00e5ff' }}>▋</span>
      )}
    </span>
  );
}

/* Waveform bars */
function Waveform({ active }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:3, height:22 }}>
      {[1,2,3,4,5].map(i => (
        <div key={i} style={{
          width:3, borderRadius:2,
          background:'#00e5ff',
          boxShadow:'0 0 4px rgba(0,229,255,0.5)',
          minHeight:3,
          animation: active ? `wave${i} ${0.44 + i * 0.09}s ease-in-out infinite` : 'none',
          height: active ? undefined : 3,
          transition:'height 0.2s',
        }} />
      ))}
    </div>
  );
}

export default function JARVISPanel({ messages, status, isActive, onCommand, onClose, isSpeaking }) {
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  /* Scroll to bottom on new messages */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const val = input.trim();
    if (!val) return;
    onCommand(val);
    setInput('');
    inputRef.current?.focus();
  }, [input, onCommand]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') handleSubmit(e);
  }, [handleSubmit]);

  if (!isActive) return null;

  return (
    <div style={{
      position:'fixed', bottom:106, right:22,
      width:'min(390px, calc(100vw - 44px))',
      maxHeight:'72vh',
      background:'rgba(4,13,26,0.97)',
      backdropFilter:'blur(22px)',
      WebkitBackdropFilter:'blur(22px)',
      border:'1px solid rgba(0,229,255,0.32)',
      borderRadius:4,
      boxShadow:'0 0 48px rgba(0,229,255,0.07), inset 0 1px 0 rgba(0,229,255,0.08)',
      animation:'slideUp 0.28s cubic-bezier(0.22,1,0.36,1)',
      zIndex:9980,
      display:'flex', flexDirection:'column',
      overflow:'hidden',
    }}>

      {/* ── Header ── */}
      <div style={{
        padding:'12px 18px',
        borderBottom:'1px solid rgba(0,229,255,0.1)',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        flexShrink:0,
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:9 }}>
          <div style={{
            width:7, height:7, borderRadius:'50%',
            background:'#00ff88', boxShadow:'0 0 7px #00ff88',
          }} />
          <span style={{
            fontFamily:"'Orbitron',monospace", fontSize:11,
            fontWeight:700, letterSpacing:2, color:'#c8e8ff',
          }}>
            JARVIS — SYSTEM ACTIVE
          </span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <Waveform active={isSpeaking} />
          <button
            onClick={onClose}
            style={{
              background:'none', border:'none',
              color:'rgba(122,184,212,0.6)',
              cursor:'pointer', fontSize:15, lineHeight:1,
              padding:'2px 4px',
              transition:'color 0.2s',
            }}
          >✕</button>
        </div>
      </div>

      {/* ── Sub-header: JARVIS full name + status ── */}
      <div style={{
        padding:'4px 18px 4px',
        display:'flex', justifyContent:'space-between', alignItems:'center',
        background:'rgba(0,229,255,0.02)',
        borderBottom:'1px solid rgba(0,229,255,0.06)',
        flexShrink:0,
      }}>
        <span style={{
          fontFamily:"'Share Tech Mono',monospace", fontSize:8,
          color:'rgba(0,229,255,0.28)', letterSpacing:1.5,
        }}>
          JUST A RATHER VERY INTELLIGENT SYSTEM
        </span>
        <span style={{
          fontFamily:"'Share Tech Mono',monospace", fontSize:9,
          color:'#00e5ff', letterSpacing:2,
        }}>
          ● {status}
        </span>
      </div>

      {/* ── Messages ── */}
      <div style={{
        flex:1, overflowY:'auto', padding:'14px 18px',
        display:'flex', flexDirection:'column', gap:10,
        minHeight:180,
      }}>
        {messages.length === 0 && (
          <div style={{
            fontFamily:"'Share Tech Mono',monospace", fontSize:11,
            color:'rgba(0,229,255,0.25)', textAlign:'center', marginTop:24,
          }}>
            AWAITING COMMAND, SIR.
          </div>
        )}
        {messages.map(msg => (
          <div
            key={msg.id}
            style={{
              display:'flex',
              justifyContent: msg.sender === 'jarvis' ? 'flex-start' : 'flex-end',
            }}
          >
            <div style={{
              maxWidth:'84%', padding:'9px 14px',
              background: msg.sender === 'jarvis'
                ? 'rgba(0,229,255,0.05)' : 'rgba(10,132,255,0.12)',
              border:`1px solid ${msg.sender === 'jarvis'
                ? 'rgba(0,229,255,0.16)' : 'rgba(10,132,255,0.26)'}`,
              borderRadius: msg.sender === 'jarvis' ? '0 4px 4px 4px' : '4px 0 4px 4px',
              fontFamily:"'Exo 2',sans-serif", fontWeight:300,
              fontSize:13, lineHeight:1.68,
              color: msg.sender === 'jarvis' ? '#c8e8ff' : '#7ab8d4',
            }}>
              {msg.sender === 'jarvis'
                ? <TypewriterText text={msg.text} />
                : msg.text
              }
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* ── Quick command chips ── */}
      <div style={{
        padding:'8px 18px',
        borderTop:'1px solid rgba(0,229,255,0.07)',
        display:'flex', flexWrap:'wrap', gap:5,
        flexShrink:0,
      }}>
        {QUICK_CMDS.map(cmd => (
          <button
            key={cmd}
            onClick={() => onCommand(cmd)}
            style={{
              fontFamily:"'Share Tech Mono',monospace", fontSize:9,
              padding:'4px 11px',
              background:'rgba(0,229,255,0.03)',
              border:'1px solid rgba(0,229,255,0.16)',
              color:'#00e5ff', cursor:'pointer', borderRadius:2,
              transition:'all 0.2s', letterSpacing:0.8, whiteSpace:'nowrap',
            }}
          >{cmd}</button>
        ))}
      </div>

      {/* ── Text input ── */}
      <div style={{
        padding:'10px 18px',
        borderTop:'1px solid rgba(0,229,255,0.1)',
        display:'flex', gap:8, flexShrink:0,
      }}>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter command, sir…"
          style={{
            flex:1, background:'rgba(0,229,255,0.03)',
            border:'1px solid rgba(0,229,255,0.18)',
            borderRadius:2, padding:'8px 13px',
            fontFamily:"'Share Tech Mono',monospace",
            fontSize:11, color:'#c8e8ff', outline:'none',
            cursor:'text',
            transition:'border-color 0.3s',
          }}
          onFocus={e => { e.target.style.borderColor = 'rgba(0,229,255,0.5)'; }}
          onBlur={e  => { e.target.style.borderColor = 'rgba(0,229,255,0.18)'; }}
        />
        <button
          onClick={handleSubmit}
          style={{
            fontFamily:"'Share Tech Mono',monospace", fontSize:9,
            padding:'8px 14px',
            background:'rgba(0,229,255,0.08)',
            border:'1px solid rgba(0,229,255,0.28)',
            color:'#00e5ff', cursor:'pointer', letterSpacing:1,
            transition:'all 0.2s', borderRadius:2,
            whiteSpace:'nowrap',
          }}
        >SEND</button>
      </div>
    </div>
  );
}
