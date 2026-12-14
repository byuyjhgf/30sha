const fs=require('fs'),path=require('path'),parser=require('@babel/parser');
const root='new-js'; const found={topAwait:[],dynImport:[],exportNs:[],importMeta:[],regex:[],builtins:{}};
const builtinPatterns={
  'Array.at':/\.at\s*\(/g,'flat(': /\.flat\s*\(/g,'flatMap(': /\.flatMap\s*\(/g,
  'Object.fromEntries':/Object\.fromEntries/g,'Object.hasOwn':/Object\.hasOwn/g,
  'String.replaceAll':/\.replaceAll\s*\(/g,'String.matchAll':/\.matchAll\s*\(/g,
  'Promise.allSettled':/Promise\.allSettled/g,'Promise.any':/Promise\.any/g,
  'globalThis':/globalThis/g,'structuredClone':/structuredClone/g,'queueMicrotask':/queueMicrotask/g,
  'WeakRef':/WeakRef/g,'FinalizationRegistry':/FinalizationRegistry/g,'Intl.Segmenter':/Intl\.Segmenter/g,
  'Array.findLast':/\.findLast\s*\(/g,'Object.groupBy':/Object\.groupBy/g,'Map.groupBy':/Map\.groupBy/g,
  'Array.toSorted':/\.toSorted\s*\(/g,'Array.toReversed':/\.toReversed\s*\(/g,'Array.with':/\.with\s*\(/g
};
function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);const st=fs.statSync(p);if(st.isDirectory())walk(p);else if(f.endsWith('.js')&&!p.startsWith('new-js/src/'))scan(p);}}
function scan(p){let ast;try{ast=parser.parse(fs.readFileSync(p,'utf8'),{sourceType:'module',plugins:['jsx','typescript','dynamicImport','importMeta','topLevelAwait','classProperties','classPrivateProperties','classPrivateMethods']});}catch(e){console.log('PARSE',p,e.message);return;}
const stack=[{n:ast,func:0}];
while(stack.length){const {n,func}=stack.pop();if(!n||typeof n!=='object')continue;if(Array.isArray(n)){for(const x of n)stack.push({n:x,func});continue;}
  if(n.type==='ImportExpression'){found.dynImport.push(p+':'+n.loc.start.line);}
  if(n.type==='ExportNamedDeclaration'&&n.exportKind==='type'){}
  if(n.type==='ExportAllDeclaration'&&n.exported) {found.exportNs.push(p+':'+n.loc.start.line);}
  if(n.type==='MetaProperty'&&n.meta&&n.meta.name==='import'){found.importMeta.push(p+':'+n.loc.start.line);}
  if(n.type==='AwaitExpression'&&func===0){found.topAwait.push(p+':'+n.loc.start.line);}
  const nf=func+((n.type==='FunctionDeclaration'||n.type==='FunctionExpression'||n.type==='ArrowFunctionExpression'||n.type==='ObjectMethod'||n.type==='ClassMethod')?1:0);
  for(const k in n){if(['loc','start','end','extra','leadingComments','trailingComments','innerComments'].includes(k))continue;const v=n[k];if(v&&typeof v==='object')stack.push({n:v,func:nf});}
}
const s=fs.readFileSync(p,'utf8');
for(const [k,re] of Object.entries(builtinPatterns)){const m=s.match(re);if(m){(found.builtins[k]=found.builtins[k]||[]).push(p+':'+m.length);}}
}
walk(root);
console.log('topAwait',found.topAwait.length,found.topAwait.slice(0,10));
console.log('dynImport',found.dynImport.length,found.dynImport.slice(0,10));
console.log('exportNs',found.exportNs.length,found.exportNs.slice(0,10));
console.log('importMeta',found.importMeta.length,found.importMeta.slice(0,5));
for(const [k,v] of Object.entries(found.builtins)) console.log('BUILTIN',k,v.length);
