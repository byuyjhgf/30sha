const WebSocket = require('ws');
const ws = new WebSocket('ws://127.0.0.1:6071/ws');
ws.on('open', () => { console.log('OPEN'); ws.send(JSON.stringify(["server","key",["probe"+Date.now(),"1.11.6"]])); });
ws.on('message', d => { const s = String(d); console.log('MSG:', s.length>800?s.slice(0,800)+'...':s); });
ws.on('error', e => console.log('ERR', String(e).slice(0,120)));
setTimeout(()=>{ console.log('DONE'); process.exit(0); }, 6000);
