const http = require('http');
const WebSocket = require('/root/noname-server/node_modules/ws');
const expr = process.argv[2] || '1';
http.get('http://127.0.0.1:9444/json/list', (r) => {
  let d = '';
  r.on('data', (c) => d += c);
  r.on('end', () => {
    const list = JSON.parse(d);
    const t = list.find(x => x.type === 'page' && x.url.includes('core=1'));
    if (!t) { console.log('NO_CORE'); process.exit(1); }
    const ws = new WebSocket(t.webSocketDebuggerUrl, { rejectUnauthorized: false });
    let id = 1;
    ws.on('open', () => ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true, awaitPromise: true } })));
    ws.on('message', (raw) => {
      const m = JSON.parse(raw);
      if (m.id === id) {
        console.log(JSON.stringify(m.result && m.result.result ? m.result.result.value : m.result));
        ws.close();
      }
    });
    ws.on('error', (e) => { console.log('WSERR', String(e)); process.exit(1); });
  });
}).on('error', (e) => { console.log('HTTPERR', String(e)); process.exit(1); });
