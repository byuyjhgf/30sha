const http=require('http');const WebSocket=require('/root/noname-server/node_modules/ws');
http.get('http://127.0.0.1:9444/json',r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{
 const list=JSON.parse(d); const t=list.find(x=>x.type==='page'&&x.url.includes('/play?core='));
 if(!t){console.log('no core target');process.exit(0)}
 const ws=new WebSocket(t.webSocketDebuggerUrl); let id=0;
 ws.on('open',()=>{ws.send(JSON.stringify({id:++id,method:'Runtime.evaluate',params:{expression:"JSON.stringify({title:document.title,tail:(window.__CORE&&window.__CORE.log||[]).slice(-40)})",returnByValue:true}}))});
 ws.on('message',m=>{const j=JSON.parse(m);if(j.id===1){console.log(j.result.result.value);ws.close();}});
});});
