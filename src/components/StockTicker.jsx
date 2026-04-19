import React from 'react';

const tickers = [
  { s:'NIFTY 50',   v:'▲ 2.3%',  up:true  },
  { s:'SENSEX',     v:'▲ 1.8%',  up:true  },
  { s:'RELIANCE',   v:'▲ 0.9%',  up:true  },
  { s:'TCS',        v:'▼ 0.4%',  up:false },
  { s:'INFY',       v:'▲ 1.2%',  up:true  },
  { s:'MARKETS',    v:'OPEN',    up:true  },
  { s:'HDFC BANK',  v:'▲ 1.5%',  up:true  },
  { s:'WIPRO',      v:'▼ 0.2%',  up:false },
  { s:'BAJAJ FIN',  v:'▲ 2.1%',  up:true  },
  { s:'ADANI ENT',  v:'▲ 0.7%',  up:true  },
  { s:'HCLTECH',    v:'▲ 1.1%',  up:true  },
  { s:'SUNPHARMA',  v:'▼ 0.3%',  up:false },
];

const Item = ({s,v,up}) => (
  <span style={{ marginRight:36, whiteSpace:'nowrap' }}>
    <span style={{ color:'rgba(200,232,255,0.45)', fontSize:10, letterSpacing:1, fontFamily:"'Share Tech Mono',monospace" }}>{s}</span>
    {' '}
    <span style={{ color:up?'#00ff88':'#ff3b3b', fontSize:10, fontFamily:"'Share Tech Mono',monospace" }}>{v}</span>
    <span style={{ marginLeft:30, color:'rgba(0,229,255,0.15)' }}>│</span>
  </span>
);

export default function StockTicker() {
  const doubled = [...tickers,...tickers,...tickers];
  return (
    <div style={{
      height:28, background:'rgba(2,8,16,0.97)',
      borderBottom:'1px solid rgba(0,229,255,0.08)',
      overflow:'hidden', display:'flex', alignItems:'center',
      position:'sticky', top:0, zIndex:9999,
    }}>
      <div style={{ position:'absolute',left:0,top:0,bottom:0,width:50,background:'linear-gradient(90deg,#020810,transparent)',zIndex:1,pointerEvents:'none'}}/>
      <div style={{ position:'absolute',right:0,top:0,bottom:0,width:50,background:'linear-gradient(-90deg,#020810,transparent)',zIndex:1,pointerEvents:'none'}}/>
      <div style={{ display:'flex', animation:'marquee 35s linear infinite', paddingLeft:'100%', willChange:'transform' }}>
        {doubled.map((t,i) => <Item key={i} {...t}/>)}
      </div>
    </div>
  );
}
