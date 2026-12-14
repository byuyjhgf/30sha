const WebSocket = require('ws');
(async () => {
  const r = await fetch('http://127.0.0.1:9444/json/list');
  const list = await r.json();
  const targets = list.filter(t => t.type === 'page' && t.url.includes('host=t0'));
  if (!targets.length) { console.log('NO_TARGET', list.map(t=>t.url.slice(-60))); return; }
  const t = targets[0];
  const ws = new WebSocket(t.webSocketDebuggerUrl, { rejectUnauthorized: false, perMessageDeflate: false });
  let id = 0; const pend = new Map();
  const send = (method, params) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({id:i, method, params})); });
  ws.on('message', d => { const m = JSON.parse(d); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } });
  await new Promise(r => ws.on('open', r));
  const ev = async (expr) => { const r = await send('Runtime.evaluate', {expression: expr, returnByValue: true, awaitPromise: true}); return r && r.result ? r.result.value : r; };
  console.log('snapshot:', JSON.stringify(await ev('window.__CORE ? __CORE.snapshot() : "no core"')));
  console.log('log:', JSON.stringify(await ev('window.__CORE ? __CORE.log.slice(-15) : null')));
  console.log('hostStarted:', await ev('!!window.__HOST_STARTED'));
  console.log('status:', JSON.stringify(await ev('window.__M ? {waiting:!!__M._status.waitingForPlayer, cm:!!__M._status.connectMode, gp:!!__M.game.connectPlayers} : null')));
  ws.close();
})();
