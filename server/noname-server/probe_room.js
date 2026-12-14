const WebSocket = require('ws');
const ROOM = process.env.R || 'j43ne2';
(async () => {
  const list = await (await fetch('http://127.0.0.1:9444/json/list')).json();
  const t = list.find(x => x.type==='page' && x.url.includes('host='+ROOM));
  if (!t) { console.log('NO_TARGET for', ROOM, '| pages:', list.filter(x=>x.type==='page').map(x=>x.url.slice(-45))); return; }
  const ws = new WebSocket(t.webSocketDebuggerUrl, { rejectUnauthorized:false, perMessageDeflate:false });
  let id=0; const pend=new Map();
  const send=(m,p)=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method:m,params:p}));});
  ws.on('message', d=>{const m=JSON.parse(d); if(m.id&&pend.has(m.id)){pend.get(m.id)(m.result);pend.delete(m.id);}});
  await new Promise(r=>ws.on('open',r));
  const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});return r&&r.result?r.result.value:null;};
  console.log('snap:', await ev('window.__CORE?JSON.stringify(__CORE.snapshot()):"no core"'));
  console.log('clients:', await ev('window.__CORE?JSON.stringify(__CORE.clients):null'));
  ws.close();
})();
