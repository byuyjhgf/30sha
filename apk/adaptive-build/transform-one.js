const babel=require('@babel/core');const fs=require('fs');
const code=fs.readFileSync(process.argv[2],'utf8');
const out=babel.transformSync(code,{sourceType:'module',babelrc:false,configFile:false,compact:false,comments:true,presets:[['@babel/preset-env',{targets:{chrome:'70'},modules:false,bugfixes:true,useBuiltIns:false}]],filename:process.argv[2]});
console.log(out.code.slice(0,1200));
