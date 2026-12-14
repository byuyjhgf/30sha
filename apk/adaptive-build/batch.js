const fs=require('fs'), path=require('path'), parser=require('@babel/parser'), babel=require('@babel/core');
const SRC=path.resolve('new-js');
const WORK=path.resolve('/home/user/Doubao/chats/38443931363053314/legacy-work');
const OUT=path.join(WORK,'out');
const QUEUE=path.join(WORK,'queue.json');
const STATE=path.join(WORK,'state.json');
const PLUGINS=['jsx','typescript','dynamicImport','importMeta','topLevelAwait','classProperties','classPrivateProperties','classPrivateMethods','decorators-legacy','exportDefaultFrom','exportNamespaceFrom','importAssertions','importAttributes','explicitResourceManagement'];
function walk(d,arr=[]){for(const f of fs.readdirSync(d)){const p=path.join(d,f);const st=fs.statSync(p);if(st.isDirectory())walk(p,arr);else if(f.endsWith('.js'))arr.push(p);}return arr;}
function rel(p){return path.relative(SRC,p).replace(/\\/g,'/');}
function features(code){
  let ast; try{ast=parser.parse(code,{sourceType:'module',plugins:PLUGINS});}catch(e){return {error:e.message,counts:{}};}
  const c={optional:0,nullish:0,classField:0,private:0,logical:0,staticBlock:0,numeric:0};
  const stack=[ast];
  while(stack.length){const n=stack.pop();if(!n||typeof n!=='object')continue;if(Array.isArray(n)){for(const x of n)stack.push(x);continue;}
    switch(n.type){case 'OptionalMemberExpression':case 'OptionalCallExpression':c.optional++;break;case 'LogicalExpression':if(n.operator==='??')c.nullish++;break;case 'AssignmentExpression':if(['||=','&&=','??='].includes(n.operator))c.logical++;break;case 'ClassProperty':c.classField++;break;case 'ClassPrivateProperty':case 'ClassPrivateMethod':c.private++;break;case 'StaticBlock':c.staticBlock++;break;case 'NumericLiteral':if(n.extra&&n.extra.raw&&n.extra.raw.includes('_'))c.numeric++;break;}
    for(const k in n){if(['loc','start','end','extra','leadingComments','trailingComments','innerComments'].includes(k))continue;const v=n[k];if(v&&typeof v==='object')stack.push(v);}
  }
  return {counts:c};
}
function imports(code){let ast;try{ast=parser.parse(code,{sourceType:'module',plugins:PLUGINS});}catch(e){return null;}const out=[];for(const n of ast.program.body){if(n.type==='ImportDeclaration')out.push('i:'+n.source.value);else if(n.type==='ExportNamedDeclaration'&&n.source)out.push('e:'+n.source.value);else if(n.type==='ExportAllDeclaration')out.push('a:'+n.source.value);}return out.sort();}
function styleOf(code){const lines=code.split('\n');const long=lines.filter(x=>x.length>400).length;const avg=code.length/Math.max(1,lines.length);return {lines:lines.length,avg:Math.round(avg),long,minified:lines.length<5&&code.length>2000||long>lines.length*0.15};}
function detectIndent(code){
  const lines=code.split('\n').filter(l=>l.trim());
  let tabs=0,sp2=0,sp4=0;
  for(const l of lines){
    const m=l.match(/^[ \t]+/); if(!m) continue;
    const w=m[0];
    if(w.includes('\t')) tabs++;
    else if(w.length%4===0&&w.length>=4) sp4++;
    else if(w.length%2===0) sp2++;
  }
  if(tabs>lines.length*0.08) return '\t';
  if(sp4>sp2) return '    ';
  return '  ';
}
function reindent(out,unit){
  if(unit==='  ') return out;
  return out.split('\n').map(l=>{
    const m=l.match(/^( +)/); if(!m) return l;
    const n=m[1].length;
    return unit.repeat(Math.floor(n/2))+l.slice(n);
  }).join('\n');
}
function transform(code,filename,minified,unit){
  const r=babel.transformSync(code,{filename,sourceType:'module',babelrc:false,configFile:false,compact:minified,comments:true,retainLines:!minified,generatorOpts:{jsescOption:{minimal:true}},presets:[['@babel/preset-env',{targets:{chrome:'64'},modules:false,bugfixes:true,useBuiltIns:false}]]});
  return minified?r.code:reindent(r.code,unit);
}
function ensureQueue(){
  if(fs.existsSync(QUEUE)) return JSON.parse(fs.readFileSync(QUEUE,'utf8'));
  const all=walk(SRC).map(p=>rel(p));
  const priority=(p)=>{
    if(p.startsWith('src/'))return 3;
    if(p.includes('node_modules/'))return 2;
    if(p.endsWith('service-worker.js')||p.endsWith('core-agent.js'))return 4;
    return 1;
  };
  all.sort((a,b)=>priority(a)-priority(b)||a.localeCompare(b));
  const q=all.map((p,i)=>({i:i+1,path:p,status:'pending'}));
  fs.writeFileSync(QUEUE,JSON.stringify(q,null,1)); return q;
}
function state(){try{return JSON.parse(fs.readFileSync(STATE,'utf8'));}catch(e){return {next:0,batches:0,changed:0,unchanged:0,errors:0};}}
function saveState(s){fs.writeFileSync(STATE,JSON.stringify(s,null,1));}
function processBatch(batchNo){
  const q=ensureQueue(); const st=state();
  const start=st.next; const slice=q.slice(start,start+5);
  if(!slice.length) return {done:true};
  const rows=[]; let changed=0, unchanged=0, errors=0;
  for(const item of slice){
    const src=path.join(SRC,item.path); const dst=path.join(OUT,item.path);
    const code=fs.readFileSync(src,'utf8'); const feat=features(code); const sty=styleOf(code); sty.unit=detectIndent(code);
    let out=code, status='unchanged', note='';
    if(feat.error){status='error';errors++;note='parse: '+feat.error;}
    else {
      const c=feat.counts; const need=c.optional+c.nullish+c.classField+c.private+c.logical+c.staticBlock+c.numeric>0;
      if(!need){status='unchanged';unchanged++;}
      else{
        try{
          const next=transform(code,src,sty.minified,sty.unit);
          const beforeImports=imports(code)||[]; const afterImports=imports(next)||[];
          if(JSON.stringify(beforeImports)!==JSON.stringify(afterImports)) throw new Error('imports changed');
          const afterFeat=features(next);
          if(afterFeat.error) throw new Error('output parse: '+afterFeat.error);
          const ac=afterFeat.counts; const left=(ac.optional||0)+(ac.nullish||0)+(ac.classField||0)+(ac.private||0)+(ac.logical||0)+(ac.staticBlock||0)+(ac.numeric||0);
          if(left) throw new Error('syntax remains: '+JSON.stringify(ac));
          out=next; status='changed'; changed++;
          note=`optional ${c.optional}, nullish ${c.nullish}, classField ${c.classField}, private ${c.private}, logical ${c.logical}, numeric ${c.numeric}`;
        }catch(e){status='error';errors++;note=e.message; out=code;}
      }
    }
    fs.mkdirSync(path.dirname(dst),{recursive:true}); fs.writeFileSync(dst,out);
    item.status=status; item.note=note; item.outBytes=Buffer.byteLength(out); item.srcBytes=Buffer.byteLength(code);
    rows.push({path:item.path,status,note,lines:sty.lines,src:item.srcBytes,out:item.outBytes});
  }
  st.next=start+slice.length; st.batches++; st.changed+=changed; st.unchanged+=unchanged; st.errors+=errors; saveState(st);
  fs.writeFileSync(QUEUE,JSON.stringify(q,null,1));
  const rep=[`# 批次 ${String(batchNo).padStart(3,'0')}（文件 ${start+1}-${start+slice.length}）`,'',`状态：changed ${changed} / unchanged ${unchanged} / error ${errors}`,''];
  for(const r of rows) rep.push(`- \`${r.path}\` — **${r.status}**${r.note?' — '+r.note:''}（${r.lines} 行，${r.src}→${r.out} B）`);
  rep.push('',`累计：${st.batches} 批，${st.next}/${q.length} 文件，changed ${st.changed}，unchanged ${st.unchanged}，error ${st.errors}`,'');
  fs.writeFileSync(path.join(WORK,'reports',`batch-${String(batchNo).padStart(3,'0')}.md`),rep.join('\n'));
  return {batchNo,rows,changed,unchanged,errors,state:st,total:q.length};
}
const batchNo=parseInt(process.argv[2]||'0',10);
const r=processBatch(batchNo);
if(r.done){console.log('ALL DONE');process.exit(0)}
console.log(JSON.stringify(r,null,2));
