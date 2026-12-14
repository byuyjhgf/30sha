const http=require('http');const WebSocket=require('/root/noname-server/node_modules/ws');
http.get('http://127.0.0.1:9444/json',r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{
 const t=JSON.parse(d).find(x=>x.type==='page'&&x.url.includes('/play?core='));
 const ws=new WebSocket(t.webSocketDebuggerUrl);let id=0;
 ws.on('open',()=>ws.send(JSON.stringify({id:++id,method:'Runtime.evaluate',params:{expression:"JSON.stringify((window.__CORE&&window.__CORE.log||[]).filter(x=>/admin|pick/i.test(x.evt)).slice(-50))",returnByValue:true}})));
 ws.on('message',m=>{const j=JSON.parse(m);if(j.id===1){console.log(j.result.result.value);ws.close();}});
});});
