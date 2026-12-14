const fs=require('fs'),path=require('path'),parser=require('@babel/parser'),babel=require('@babel/core');
const SRC=path.resolve('new-js'), WORK=path.resolve('/home/user/Doubao/chats/38443931363053314/legacy-work');
const Q=JSON.parse(fs.readFileSync(path.join(WORK,'queue.json'),'utf8'));
const P=['jsx','typescript','dynamicImport','importMeta','topLevelAwait','classProperties','classPrivateProperties','classPrivateMethods','decorators-legacy','exportDefaultFrom','exportNamespaceFrom','importAssertions','importAttributes','explicitResourceManagement'];
function scan(code){const ast=parser.parse(code,{sourceType:'module',plugins:P});let c={catch:0,exportns:0,privin:0,bigint:0,using:0};const st=[ast];while(st.length){const n=st.pop();if(!n||typeof n!=='object')continue;if(Array.isArray(n)){for(const x of n)st.push(x);continue;}if(n.type==='CatchClause'&&!n.param)c.catch++;if(n.type==='ExportNamespaceSpecifier')c.exportns++;if(n.type==='BinaryExpression'&&n.operator==='in'&&n.left&&n.left.type==='PrivateName')c.privin++;if(n.type==='BigIntLiteral')c.bigint++;if(n.type==='UsingDeclaration')c.using++;for(const k in n){if(['loc','start','end','extra','leadingComments','trailingComments','innerComments'].includes(k))continue;const v=n[k];if(v&&typeof v==='object')st.push(v)}}return c;}
function unitOf(code){const lines=code.split('\n').filter(l=>l.trim());let tabs=0,s2=0,s4=0;for(const l of lines){const m=l.match(/^[ \t]+/);if(!m)continue;const w=m[0];if(w.includes('\t'))tabs++;else if(w.length%4===0&&w.length>=4)s4++;else if(w.length%2===0)s2++;}return tabs>lines.length*0.08?'\t':s4>s2?'    ':'  ';}
function reindent(out,u){if(u==='  ')return out;return out.split('\n').map(l=>{const m=l.match(/^( +)/);if(!m)return l;const n=m[1].length;return u.repeat(Math.floor(n/2))+l.slice(n)}).join('\n')}
const changed=[];const errors=[];
for(const it of Q){
 if(it.status==='pending')continue;
 const src=path.join(SRC,it.path),code=fs.readFileSync(src,'utf8');let c;
 try{c=scan(code)}catch(e){continue}
 if(!(c.catch+c.exportns+c.privin+c.bigint+c.using))continue;
 try{
  const r=babel.transformSync(code,{filename:src,sourceType:'module',babelrc:false,configFile:false,compact:false,comments:true,retainLines:true,generatorOpts:{jsescOption:{minimal:true}},presets:[['@babel/preset-env',{targets:{chrome:'64'},modules:false,bugfixes:true,useBuiltIns:false}]]});
  const out=reindent(r.code,unitOf(code));
  const ast=parser.parse(out,{sourceType:'module',plugins:P});let left=scan(out);
  if(left.catch||left.exportns||left.privin||left.bigint||left.using)throw new Error('remains '+JSON.stringify(left));
  fs.mkdirSync(path.dirname(path.join(WORK,'out',it.path)),{recursive:true});fs.writeFileSync(path.join(WORK,'out',it.path),out);
  it.status='changed';it.note=`retouch: catch ${c.catch}, exportns ${c.exportns}, privin ${c.privin}, bigint ${c.bigint}, using ${c.using}`;changed.push(it.path);
 }catch(e){errors.push([it.path,e.message]);}
}
fs.writeFileSync(path.join(WORK,'queue.json'),JSON.stringify(Q,null,1));
const rep=['# 补充批次：Chrome 64 其他语法','',`重处理 ${changed.length} 个，错误 ${errors.length} 个`,'',...changed.map(x=>'- `'+x+'`'),...errors.map(x=>'- ERROR `'+x[0]+'` — '+x[1])];
fs.writeFileSync(path.join(WORK,'reports','retouch-catch.md'),rep.join('\n'));
console.log(JSON.stringify({changed:changed.length,errors,total:changed.length+errors.length},null,2));
