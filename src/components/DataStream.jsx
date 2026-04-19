import React, { useMemo } from 'react';

export default function DataStream() {
  const lines = useMemo(() => {
    const out = [];
    for (let i = 0; i < 90; i++) {
      out.push(Array.from({length:6}, () =>
        Math.floor(Math.random()*256).toString(16).padStart(2,'0').toUpperCase()
      ).join(' '));
    }
    return out;
  }, []);

  return (
    <div className="data-stream">
      <div className="data-stream-inner">
        {[...lines,...lines].map((l,i) => <span key={i}>{l}</span>)}
      </div>
    </div>
  );
}
