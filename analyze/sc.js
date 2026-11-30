const fs=require('fs'),acorn={parse:s=>require('espree').parse(s,{ecmaVersion:2022,range:true,loc:true})},es=require('eslint-scope');
const D='/home/claude/ftk-vite/split/js/',fl=fs.readdirSync(D).sort();
let src='',starts=[];fl.forEach(f=>{starts.push(src.length);src+=fs.readFileSync(D+f,'utf8')});
const secOf=p=>{let i=0;while(i+1<starts.length&&starts[i+1]<=p)i++;return i};
const ast=acorn.parse(src);
const sm=es.analyze(ast,{ecmaVersion:2022});
const outerFn=sm.scopes.find(s=>s.type==='function'&&s.block.range[0]===ast.body[0].expression.callee.range[0]);
// variables defined directly in outer function scope
const edges={},names={};
function visit(scope){
  for(const r of scope.references){
    const v=r.resolved; if(!v||v.scope!==outerFn) continue;
    const def=v.defs[0]; if(!def) continue;
    const dpos=def.name.range[0], rpos=r.identifier.range[0];
    const ds=secOf(dpos), rs=secOf(rpos);
    if(ds!==rs){const k=rs+'>'+ds;(edges[k]=edges[k]||new Set()).add(v.name);(names[v.name]=names[v.name]||new Set()).add(rs)}
  }
  scope.childScopes.forEach(visit);
}
visit(outerFn);
// global (implicit) refs ignore. Summarize
const n=fl.length;
const defs=Array(n).fill(0);outerFn.variables.forEach(v=>{if(v.defs[0])defs[secOf(v.defs[0].name.range[0])]++});
const dep=Array.from({length:n},()=>new Set());
Object.keys(edges).forEach(k=>{const[a,b]=k.split('>').map(Number);dep[a].add(b)});
console.log('outer-scope variables:',outerFn.variables.length);
console.log('cross-section reference pairs:',Object.keys(edges).length);
const shared=Object.entries(names).map(([k,v])=>[k,v.size]).sort((a,b)=>b[1]-a[1]);
console.log('most-shared names:',shared.slice(0,25).map(x=>x.join(':')).join(' '));
console.log('names used by exactly 1 other section:',shared.filter(x=>x[1]===1).length,'of',shared.length);
fl.forEach((f,i)=>console.log(String(i).padStart(2),f.slice(3,34).padEnd(32),'defs',String(defs[i]).padStart(3),'uses-from',[...dep[i]].sort((a,b)=>a-b).join(',')||'-'));
fs.writeFileSync('edges.json',JSON.stringify(Object.fromEntries(Object.entries(edges).map(([k,v])=>[k,[...v]])),null,1));
