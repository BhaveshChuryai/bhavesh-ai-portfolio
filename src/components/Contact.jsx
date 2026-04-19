import React, { useState } from 'react';

export default function Contact({ onJarvisFocus }) {
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };
  const handleFocus = () => { onJarvisFocus && onJarvisFocus(); };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name:'', email:'', message:'' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" style={{ padding:'120px 0', position:'relative', zIndex:5 }}>
      <div className="container">
        <div style={{ marginBottom:60 }}>
          <div className="section-label">// TRANSMISSION.CHANNEL</div>
          <h2 className="section-title">OPEN <span>TRANSMISSION</span></h2>
          <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:10, color:'rgba(0,229,255,0.45)', letterSpacing:3, marginTop:8 }}>
            SECURE CHANNEL ESTABLISHED — END-TO-END ENCRYPTED
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:48 }}>
          {/* Form */}
          <div className="glass-card" style={{ padding:36, position:'relative' }}>
            <div style={{ position:'absolute',top:0,left:0,width:18,height:18,borderTop:'1px solid rgba(0,229,255,0.4)',borderLeft:'1px solid rgba(0,229,255,0.4)' }}/>
            <div style={{ position:'absolute',bottom:0,right:0,width:18,height:18,borderBottom:'1px solid rgba(0,229,255,0.4)',borderRight:'1px solid rgba(0,229,255,0.4)' }}/>

            <form onSubmit={handleSubmit}>
              <input  className="contact-input" type="text"  name="name"    placeholder="// IDENTIFICATION"      value={form.name}    onChange={handleChange} onFocus={handleFocus} required/>
              <input  className="contact-input" type="email" name="email"   placeholder="// RETURN ADDRESS"      value={form.email}   onChange={handleChange} onFocus={handleFocus} required/>
              <textarea className="contact-input"            name="message" placeholder="// TRANSMISSION CONTENT" value={form.message} onChange={handleChange} onFocus={handleFocus} required/>
              <button type="submit" className="btn-primary" style={{ width:'100%' }}>
                <span>{sent ? '✓ TRANSMISSION SENT' : 'SEND TRANSMISSION'}</span>
              </button>
            </form>

            {sent && (
              <div style={{
                marginTop:14, fontFamily:"'Share Tech Mono',monospace", fontSize:10,
                color:'#00ff88', letterSpacing:2, textAlign:'center', animation:'fadeIn 0.4s ease',
              }}>
                MESSAGE RECEIVED — BHAVESH RESPONDS WITHIN 24 HRS
              </div>
            )}
            <div style={{ marginTop:16, fontFamily:"'Share Tech Mono',monospace", fontSize:10, color:'rgba(0,229,255,0.3)', letterSpacing:2, textAlign:'center' }}>
              ● TRANSMISSION READY
            </div>
          </div>

          {/* Info */}
          <div style={{ display:'flex', flexDirection:'column', gap:24, justifyContent:'center' }}>
            <div className="glass-card" style={{ padding:28 }}>
              <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:10, color:'#00e5ff', letterSpacing:3, marginBottom:16 }}>
                DIRECT CHANNELS
              </div>
              {[
                ['EMAIL',       'bhavesh@developer.in'],
                ['LOCATION',    'INDIA'],
                ['AVAILABLE',   'OPEN TO OPPORTUNITIES'],
                ['RESPONSE',    'WITHIN 24 HOURS'],
              ].map(([k,v]) => (
                <div key={k} style={{ display:'flex', gap:14, marginBottom:12, fontFamily:"'Share Tech Mono',monospace", fontSize:12 }}>
                  <span style={{ color:'rgba(122,184,212,0.6)', minWidth:88 }}>{k}</span>
                  <span style={{ color:'#c8e8ff' }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="social-links">
              {[
                { icon:'⑂', label:'GitHub',   href:'https://github.com/bhaveshchuryai' },
                { icon:'in', label:'LinkedIn', href:'#' },
                { icon:'𝕏',  label:'Twitter',  href:'#' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-link" title={s.label}>
                  <span style={{ fontFamily:"'Share Tech Mono',monospace" }}>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
