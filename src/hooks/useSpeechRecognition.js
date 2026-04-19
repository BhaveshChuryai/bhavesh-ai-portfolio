import { useEffect, useRef, useState, useCallback } from 'react';

const useSpeechRecognition = ({ onResult, continuous = true }) => {
  const recRef     = useRef(null);
  const shouldRun  = useRef(true);
  const [isListening, setIsListening] = useState(false);
  const [supported,   setSupported]   = useState(false);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setSupported(false); return; }
    setSupported(true);

    const start = () => {
      if (!shouldRun.current) return;
      try {
        const rec = new SR();
        rec.continuous      = false; // restart-on-end is more reliable cross-browser
        rec.interimResults  = false;
        rec.lang            = 'en-US';
        rec.maxAlternatives = 1;

        rec.onstart  = () => setIsListening(true);
        rec.onend    = () => {
          setIsListening(false);
          if (shouldRun.current && continuous) {
            setTimeout(start, 300);
          }
        };
        rec.onerror = (e) => {
          setIsListening(false);
          if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
            shouldRun.current = false; // mic denied, stop retrying
          } else if (shouldRun.current && continuous) {
            setTimeout(start, 500);
          }
        };
        rec.onresult = (e) => {
          const t = Array.from(e.results)
            .map(r => r[0].transcript)
            .join(' ')
            .toLowerCase()
            .trim();
          if (t) onResultRef.current?.(t);
        };

        recRef.current = rec;
        rec.start();
      } catch (err) {
        // Already started or other error — retry
        if (shouldRun.current && continuous) setTimeout(start, 800);
      }
    };

    start();

    return () => {
      shouldRun.current = false;
      try { recRef.current?.stop(); } catch (_) {}
    };
  }, []); // eslint-disable-line

  const stop = useCallback(() => {
    shouldRun.current = false;
    try { recRef.current?.stop(); } catch (_) {}
    setIsListening(false);
  }, []);

  return { isListening, supported, stop };
};

export default useSpeechRecognition;
