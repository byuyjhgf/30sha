const fs=require('fs'), path=require('path');
const parser=require('@babel/parser');
const root=process.argv[2];
const counts={}; let files=0, parseErrors=[];
function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);const st=fs.statSync(p);if(st.isDirectory())walk(p);else if(f.endsWith('.js'))scan(p);}}
function add(t){counts[t]=(counts[t]||0)+1;}
function scan(p){
  files++;
  const code=fs.readFileSync(p,'utf8');
  let ast;
  try{ast=parser.parse(code,{sourceType:'module',plugins:['jsx','typescript','dynamicImport','importMeta','topLevelAwait','classProperties','classPrivateProperties','classPrivateMethods','decorators-legacy','exportDefaultFrom','exportNamespaceFrom','importAssertions','importAttributes','explicitResourceManagement']});}
  catch(e){parseErrors.push([p,e.message]);return;}
  const stack=[ast];
  while(stack.length){
    const n=stack.pop(); if(!n||typeof n!=='object')continue;
    if(Array.isArray(n)){for(const x of n)stack.push(x);continue;}
    if(n.type){
      switch(n.type){
        case 'OptionalMemberExpression': case 'OptionalCallExpression': add('optional'); break;
        case 'LogicalExpression': if(n.operator==='??')add('nullish'); break;
        case 'AssignmentExpression': if(['||=','&&=','??='].includes(n.operator))add('logical-assign'); break;
        case 'ClassProperty': add('class-field'); break;
        case 'ClassPrivateProperty': case 'ClassPrivateMethod': add('private'); break;
        case 'StaticBlock': add('static-block'); break;
        case 'ImportExpression': add('dynamic-import'); break;
        case 'MetaProperty': if(n.meta&&n.meta.name==='import')add('import.meta'); break;
        case 'AwaitExpression': add('await'); break;
        case 'BigIntLiteral': add('bigint'); break;
        case 'NumericLiteral': if(n.extra&&n.extra.raw&&n.extra.raw.includes('_'))add('numeric-separator'); break;
      }
    }
    for(const k in n){if(k==='loc'||k==='start'||k==='end'||k==='extra'||k==='leadingComments'||k==='trailingComments'||k==='innerComments')continue;const v=n[k];if(v&&typeof v==='object')stack.push(v);}
  }
}
walk(root);
console.log(JSON.stringify({files,counts,parseErrors:parseErrors.slice(0,20),parseErrorCount:parseErrors.length},null,2));
