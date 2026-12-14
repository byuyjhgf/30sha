const fs=require('fs'), path=require('path'), babel=require('@babel/core');
const SRC='new-js', OUT='transpiled';
const skip=(p)=>p.startsWith('new-js/src/')||p.endsWith('/core-agent.js')||p.endsWith('/service-worker.js');
let files=0, ok=0, errors=[];
function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);const st=fs.statSync(p);if(st.isDirectory())walk(p);else if(f.endsWith('.js')){files++;if(skip(p))continue;transform(p);}}}
function transform(p){
  const rel=path.relative(SRC,p); const out=path.join(OUT,rel);
  try{
    const code=fs.readFileSync(p,'utf8');
    const r=babel.transformSync(code,{filename:p,sourceType:'module',babelrc:false,configFile:false,compact:true,comments:false,sourceMaps:false,presets:[['@babel/preset-env',{targets:{chrome:'64'},modules:false,bugfixes:true,useBuiltIns:false,shippedProposals:true}]]});
    fs.mkdirSync(path.dirname(out),{recursive:true}); fs.writeFileSync(out,r.code);
    ok++;
  }catch(e){errors.push([rel,e.message]);}
}
walk(SRC);
console.log(JSON.stringify({files,ok,errors:errors.slice(0,30),errorCount:errors.length},null,2));
