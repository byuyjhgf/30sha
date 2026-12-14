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
  for (let i=0;i<8;i++){
    console.log(i, 'auto:', await ev('(()=>{try{ui.click.auto();return "ok"}catch(e){return String(e).slice(0,60)}})()'));
    await new Promise(r=>setTimeout(r,4000));
    const s = await ev('JSON.stringify({e:__CORE.snapshot().event,ph:__CORE.snapshot().phase,me:__CORE.snapshot().meId,p:__CORE.snapshot().players.filter(x=>x.char).map(x=>x.id+":"+x.name+"/"+x.char+"/hp"+x.hp)})');
    console.log('  ', s);
    const j = JSON.parse(s);
    if (j.ph >= 2 && j.p.length >= 2) break;
  }
  console.log('err:', JSON.stringify(await ev('window.__CORE ? __CORE.log.slice(-8) : null')));
  ws.close();
})();
