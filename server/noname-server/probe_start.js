const WebSocket = require('ws');
(async () => {
  const r = await fetch('http://127.0.0.1:9444/json/list');
  const list = await r.json();
  const t = list.find(t => t.type === 'page' && t.url.includes('host=t0'));
  const ws = new WebSocket(t.webSocketDebuggerUrl, { rejectUnauthorized: false, perMessageDeflate: false });
  let id = 0; const pend = new Map();
  const send = (m, p) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({id:i, method:m, params:p})); });
  ws.on('message', d => { const m = JSON.parse(d); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } });
  await new Promise(r => ws.on('open', r));
  const ev = async (e) => { const r = await send('Runtime.evaluate', {expression:e, returnByValue:true, awaitPromise:true}); return r && r.result ? r.result.value : r; };
  console.log('start:', JSON.stringify(await ev('__CORE.startGame()')));
  for (let i=0;i<10;i++){
    await new Promise(r=>setTimeout(r,3000));
    const s = await ev('JSON.stringify({w:__CORE.snapshot().waiting,e:__CORE.snapshot().event,ph:__CORE.snapshot().phase,p:__CORE.snapshot().players.map(x=>x.name+"|"+x.hp)})');
    console.log(i, s);
    if (!JSON.parse(s).w && JSON.parse(s).ph >= 2) break;
  }
  ws.close();
})();
