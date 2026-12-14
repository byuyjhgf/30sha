/* 盯房守护：有玩家进房就开局，之后停滞就托管推进 */
const WebSocket = require('ws');
const ROOMS = (process.env.ROOMS || '*');
const ROOM_LIST = ROOMS === '*' ? null : ROOMS.split(',');
const API = 'http://127.0.0.1:6081';
const CDP = 'http://127.0.0.1:9444/json/list';

async function evalIn(room, expr, timeout=6000) {
  let list;
  try { list = await (await fetch(CDP)).json(); } catch(e) { return null; }
  const t = list.find(x => x.type === 'page' && x.url.includes('host=' + room));
  if (!t) return null;
  return new Promise((res) => {
    let done = false;
    const fin = (v) => { if (!done) { done = true; res(v); } };
    let ws;
    try { ws = new WebSocket(t.webSocketDebuggerUrl, { rejectUnauthorized: false, perMessageDeflate: false }); }
    catch(e) { return fin(null); }
    let id = 0; const pend = new Map();
    const send = (m, p) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
    ws.on('message', d => { try { const m = JSON.parse(d); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } } catch(e){} });
    ws.on('error', () => fin(null));
    ws.on('open', async () => {
      try {
        const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
        fin(r && r.result ? r.result.value : null);
      } catch(e) { fin(null); }
      try { ws.close(); } catch(e){}
    });
    setTimeout(() => { try { ws.close(); } catch(e){}; fin(null); }, timeout);
  });
}

async function tick() {
  let j;
  try { j = await (await fetch(API + '/api/room/list')).json(); } catch(e) { return; }
  for (const r of (j.rooms || [])) {
    const rid = r.rid;
    if (ROOM_LIST && !ROOM_LIST.includes(rid)) continue;
    const n = r.clients || 0;
    if (n < 1) continue; // 没人不进 CDP，省 ARM 开销
    const raw = await evalIn(rid, 'window.__CORE ? JSON.stringify(__CORE.snapshot()) : null');
    if (!raw) continue;
    let s; try { s = JSON.parse(raw); } catch(e) { continue; }
    if (n >= 1 && s.waiting) {
      console.log(`[${rid}] join(${n}) -> start`);
      await evalIn(rid, '__CORE.startGame()');
    } else if (n >= 1 && !s.waiting && !s.over) {
      await evalIn(rid, '(()=>{try{window.__M.ui.click.auto();return 1}catch(e){return 0}})()');
    }
  }
}
setInterval(() => tick().catch(()=>{}), 4000);
tick().catch(()=>{});
console.log('auto-host watching:', ROOMS);
