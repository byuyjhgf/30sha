const fs=require('fs'),path=require('path'),parser=require('@babel/parser');
const ROOT=path.resolve('/home/user/Doubao/chats/38443931363053314/legacy-work/out');
const P=['jsx','typescript','dynamicImport','importMeta','topLevelAwait','classProperties','classPrivateProperties','classPrivateMethods','decorators-legacy','exportDefaultFrom','exportNamespaceFrom','importAssertions','importAttributes','explicitResourceManagement'];
const ALIAS={
  'noname': 'noname.js',
  'vue': 'node_modules/.pnpm/vue@3.5.28/node_modules/vue/dist/vue.esm-browser.js',
  'pinyin-pro': 'node_modules/.pnpm/pinyin-pro@3.28.0/node_modules/pinyin-pro/dist/index.js',
  'dedent': 'node_modules/.pnpm/dedent@1.7.1/node_modules/dedent/dist/dedent.js',
  'crypto-js': 'node_modules/.pnpm/crypto-js@4.2.0/node_modules/crypto-js/index.js',
  'jszip': 'node_modules/.pnpm/jszip@2.7.0/node_modules/jszip/lib/index.js'
};
function resolveAlias(spec,file){
  if(Object.prototype.hasOwnProperty.call(ALIAS,spec)) return ALIAS[spec];
  if(spec.startsWith('@/')){
    let p='src/noname/'+spec.slice(2);
    const candidates=[p,p+'.js',p.replace(/\.ts$/,'.js'),p.replace(/\.tsx$/,'.js')];
    return candidates.find(x=>fs.existsSync(path.join(ROOT,x)))||null;
  }
  return null;
}
function walk(d,a=[]){for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p,a);else if(f.endsWith('.js'))a.push(p)}return a}
let changed=[],unresolved=[],files=0;
for(const p of walk(ROOT)){
  const code=fs.readFileSync(p,'utf8');let ast;try{ast=parser.parse(code,{sourceType:'module',plugins:P})}catch(e){continue}
  const reps=[];
  function add(source){
    if(!source||!source.value||source.value.startsWith('.')||source.value.startsWith('/')||source.value.startsWith('http:')||source.value.startsWith('https:')||source.value.startsWith('data:')||source.value.startsWith('#'))return;
    const target=resolveAlias(source.value,p);
    if(!target){unresolved.push([path.relative(ROOT,p),source.value]);return;}
    let rel=path.relative(path.dirname(p),path.join(ROOT,target)).replace(/\\/g,'/');
    if(!rel.startsWith('.'))rel='./'+rel;
    const raw=code.slice(source.start,source.end);
    const q=raw[0]==="'"?"'":raw[0]==='`'?'`':'"';
    reps.push([source.start,source.end,q+rel+q]);
  }
  for(const n of ast.program.body){
    if(n.type==='ImportDeclaration'||n.type==='ExportNamedDeclaration'||n.type==='ExportAllDeclaration')add(n.source);
  }
  (function scan(n){
    if(!n||typeof n!=='object')return;
    if(Array.isArray(n)){n.forEach(scan);return}
    if(n.type==='CallExpression'&&n.callee&&n.callee.type==='Import'&&n.arguments&&n.arguments[0]&&n.arguments[0].type==='StringLiteral')add(n.arguments[0]);
    for(const k in n){if(['loc','start','end','extra','leadingComments','trailingComments','innerComments'].includes(k))continue;const v=n[k];if(v&&typeof v==='object')scan(v)}
  })(ast);
  if(!reps.length)continue;
  reps.sort((a,b)=>b[0]-a[0]);let out=code;for(const [s,e,v] of reps)out=out.slice(0,s)+v+out.slice(e);
  fs.writeFileSync(p,out);changed.push([path.relative(ROOT,p),reps.length]);files++;
}
const report={filesChanged:files,edges:changed.reduce((a,x)=>a+x[1],0),changed,unresolved};
fs.writeFileSync(path.join(path.dirname(ROOT),'import-rewrite.json'),JSON.stringify(report,null,1));
console.log(JSON.stringify({filesChanged:files,edges:report.edges,unresolved:unresolved.length,top:changed.slice(0,10),unresolvedSample:unresolved.slice(0,10)},null,2));
