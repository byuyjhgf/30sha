const fs=require('fs'), path=require('path');
const babel=require('@babel/core');
const SRC=path.resolve('new-js');
const OUT=path.resolve('legacy-js');
const EXCLUDE_PREFIX='src/';
let files=0, skipped=0, errors=[];
function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);const st=fs.statSync(p);if(st.isDirectory())walk(p);else if(f.endsWith('.js')){const rel=path.relative(SRC,p).split(path.sep).join('/');if(rel.startsWith(EXCLUDE_PREFIX)){skipped++;continue;}transform(p,rel);}}}
function transform(p,rel){
  const code=fs.readFileSync(p,'utf8');
  let out;
  try{
    out=babel.transformSync(code,{
      filename:p, sourceType:'module', babelrc:false, configFile:false,
      compact:false, comments:false, minified:false,
      presets:[['@babel/preset-env',{targets:{chrome:'70'},modules:false,bugfixes:true,useBuiltIns:false}]]
    }).code;
  }catch(e){errors.push([rel,e.message]);return;}
  const dst=path.join(OUT,rel); fs.mkdirSync(path.dirname(dst),{recursive:true}); fs.writeFileSync(dst,out);
  files++;
  if(files%50===0) console.log('transformed',files,rel);
}
fs.rmSync(OUT,{recursive:true,force:true}); fs.mkdirSync(OUT,{recursive:true});
walk(SRC);
console.log(JSON.stringify({files,skipped,errorCount:errors.length,errors:errors.slice(0,20)},null,2));
