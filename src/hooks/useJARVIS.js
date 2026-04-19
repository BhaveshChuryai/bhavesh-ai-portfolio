import { useState, useCallback, useRef, useEffect } from 'react';
import { getGreeting, responses, commands } from '../data/jarvisResponses';

const useJARVIS = () => {
  const [messages,     setMessages]     = useState([]);
  const [isActive,     setIsActive]     = useState(false);
  const [status,       setStatus]       = useState('STANDBY');
  const [awaitingName, setAwaitingName] = useState(false);
  const idleTimer   = useRef(null);
  const idleIdx     = useRef(0);
  const initialized = useRef(false);

  const addMessage = useCallback((text, sender = 'jarvis') => {
    setMessages(prev => [...prev, { text, sender, id: Date.now() + Math.random() }]);
  }, []);

  const resetIdle = useCallback(() => {
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      const msg = responses.idle[idleIdx.current % responses.idle.length];
      idleIdx.current++;
      addMessage(msg, 'jarvis');
    }, 30000);
  }, [addMessage]);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const stored = localStorage.getItem('jarvis_visitor_name');

    // Greeting fires 500ms after boot screen fades (boot = ~4s, we add 500ms buffer)
    const t1 = setTimeout(() => {
      const greeting = getGreeting();
      if (stored) {
        addMessage(`Welcome back, ${stored}, sir. ${greeting.split('. ').slice(1).join('. ')}`, 'jarvis');
      } else {
        addMessage(greeting, 'jarvis');
      }
    }, 500);

    // Ask for name 4s after greeting if no stored name
    const t2 = !stored ? setTimeout(() => {
      addMessage(responses.firstVisit, 'jarvis');
      setAwaitingName(true);
    }, 4800) : null;

    resetIdle();

    // Exit alert — red glow on page edges
    const handleExit = (e) => {
      e.preventDefault();
      e.returnValue = responses.exit;
      document.body.classList.add('red-alert-border');
      setTimeout(() => document.body.classList.remove('red-alert-border'), 1400);
    };
    window.addEventListener('beforeunload', handleExit);

    return () => {
      clearTimeout(t1);
      if (t2) clearTimeout(t2);
      clearTimeout(idleTimer.current);
      window.removeEventListener('beforeunload', handleExit);
    };
  }, []); // eslint-disable-line

  const processInput = useCallback((input) => {
    const lower = input.toLowerCase().trim();
    resetIdle();

    // Awaiting visitor name
    if (awaitingName) {
      const name = input.trim().split(' ')[0];
      localStorage.setItem('jarvis_visitor_name', name);
      setAwaitingName(false);
      addMessage(`A pleasure to meet you, ${name}, sir. How may I assist you today?`, 'jarvis');
      return { action: null };
    }

    // Easter eggs (check before general commands)
    if (lower.includes('i am iron man')) {
      addMessage(responses.ironMan, 'jarvis');
      return { action: 'ironMan' };
    }
    if (lower.includes('namaste') || lower.includes('नमस्ते')) {
      addMessage(responses.namaste, 'jarvis');
      return { action: 'namaste' };
    }

    // Command matching
    for (const cmd of commands) {
      if (cmd.triggers.some(t => lower.includes(t))) {
        if (cmd.action === 'recruiterMode') {
          addMessage(responses.recruiterMode, 'jarvis');
          return { action: 'recruiterMode', section: null };
        }
        if (responses[cmd.action]) addMessage(responses[cmd.action], 'jarvis');
        return { action: cmd.action, section: cmd.section };
      }
    }

    addMessage(responses.unknown, 'jarvis');
    return { action: null };
  }, [awaitingName, resetIdle, addMessage]);

  const onSectionEnter = useCallback((section) => {
    resetIdle();
    const map = {
      skills:   responses.skills,
      projects: responses.projects,
      about:    responses.about,
      contact:  responses.contact,
    };
    if (!map[section]) return;
    setMessages(prev => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      if (last.sender === 'jarvis' && last.text === map[section]) return prev;
      return [...prev, { text: map[section], sender: 'jarvis', id: Date.now() + Math.random() }];
    });
  }, [resetIdle]);

  return {
    messages, isActive, setIsActive,
    status, setStatus,
    processInput, onSectionEnter,
    addMessage, resetIdle,
  };
};

export default useJARVIS;
