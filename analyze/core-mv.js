const fs=require('fs'),es=require('eslint-scope'),espree=require('espree');
const src=fs.readFileSync('src_all.js','utf8'),plan=JSON.parse(fs.readFileSync('plan.json','utf8'));
const ast=espree.parse(src,{ecmaVersion:2022,range:true,loc:true});
const fnode=ast.body[0].expression.callee,all=fnode.body.body,body=all.slice(0,plan.L+1);
const markers=[...src.matchAll(/\/\* -{3,} (.+?) -{3,} \*\//g)].map(m=>({p:m.index,t:m[1]})).filter(m=>m.p<plan.coreEnd);
const secOf=p=>{let s=0;markers.forEach((m,i)=>{if(m.p<=p)s=i+1});return s};
const sm=es.analyze(ast,{ecmaVersion:2022});
const outer=sm.scopes.find(s=>s.type==='function'&&s.block===fnode);
const stOf=p=>body.findIndex(s=>p>=s.range[0]&&p<s.range[1]);
const declStmt={},declSec={};outer.variables.filter(v=>v.defs.length).forEach(v=>{const p=v.defs[0].name.range[0];declStmt[v.name]=stOf(p);declSec[v.name]=secOf(p)});
// refs per statement
const refs=body.map(()=>new Set());
(function visit(sc){for(const r of sc.references){const v=r.resolved;if(!v||v.scope!==outer)continue;const i=stOf(r.identifier.range[0]);if(i>=0&&declStmt[v.name]!==i)refs[i].add(v.name)}sc.childScopes.forEach(visit)})(outer);
const cand={toast:0,toastTimer:0,$:0,SHARED:0,ic:0,syncSeats:1,fzState:5,fdI:5,frzRule:5,negCard:5,ledgerCard:5};
for(const [n,t] of Object.entries(cand)){const i=declStmt[n];if(i===undefined){console.log(n,'not found');continue}
 const bad=[...refs[i]].filter(x=>declSec[x]>t);
 console.log(n.padEnd(11),'stmt',i,body[i].type,'sec',declSec[n],'->',t,'| stmt refs',[...refs[i]].join(',')||'-','| later-than-target:',bad.join(',')||'none','| stmt names declared:',Object.keys(declStmt).filter(k=>declStmt[k]===i).join(','));}
