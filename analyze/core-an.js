const fs=require('fs'),es=require('eslint-scope'),espree=require('espree');
const src=fs.readFileSync('src_all.js','utf8'),plan=JSON.parse(fs.readFileSync('plan.json','utf8'));
const ast=espree.parse(src,{ecmaVersion:2022,range:true,loc:true});
const fnode=ast.body[0].expression.callee,body=fnode.body.body.slice(0,plan.L+1);
const markers=[...src.matchAll(/\/\* -{3,} (.+?) -{3,} \*\//g)].map(m=>({p:m.index,t:m[1]})).filter(m=>m.p<plan.coreEnd);
console.log('markers in core',markers.length,markers.map(m=>m.t.slice(0,30)));
const secOf=p=>{let s=0;markers.forEach((m,i)=>{if(m.p<=p)s=i+1});return s};
const sm=es.analyze(ast,{ecmaVersion:2022});
const outer=sm.scopes.find(s=>s.type==='function'&&s.block===fnode);
const declSec={},dups=[];
outer.variables.forEach(v=>{const secs=[...new Set(v.defs.map(d=>secOf(d.name.range[0])))];declSec[v.name]=secs[0];if(v.defs.length>1)dups.push(v.name+':'+v.defs.length+'defs@'+secs.join(','))});
console.log('names',outer.variables.length,'multi-def:',dups.join(' ')||'none');
const writes={},reads={},top={};let crossW=0;
(function visit(sc,inFn){for(const r of sc.references){const v=r.resolved;if(!v||v.scope!==outer)continue;
  const rs=secOf(r.identifier.range[0]),ds=declSec[v.name];if(rs===ds)continue;
  const k=rs+'>'+ds;(reads[k]=reads[k]||new Set()).add(v.name);
  if(r.isWrite()&&!r.init){crossW++;(writes[v.name]=writes[v.name]||new Set()).add(rs)}}
  sc.childScopes.forEach(c=>visit(c))})(outer);
console.log('cross-section WRITES (assign to a name declared in another section):',crossW,Object.keys(writes).map(n=>n+'<-'+[...writes[n]]).join(' '));
const g={};Object.keys(reads).forEach(k=>{const[a,b]=k.split('>');(g[a]=g[a]||new Set()).add(+b)});
console.log('section deps (user->defined-in):');for(const a in g)console.log(' ',a,'->',[...g[a]].sort().join(','));
// cycles
const n=9;const reach=(s,t,seen=new Set())=>{if(s===t&&seen.size)return true;if(seen.has(s))return false;seen.add(s);return [...(g[s]||[])].some(x=>reach(x,t,new Set(seen)))};
const cyc=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if((g[a]&&g[a].has(b))&&(g[b]&&g[b].has(a)))cyc.push(a+'<->'+b);console.log('direct 2-cycles:',cyc.join(' ')||'none');
console.log('--- cycle edge names & section sizes');
const sizes=[];markers.forEach((m,i)=>{const e=i+1<markers.length?markers[i+1].p:plan.coreEnd;sizes[i+1]=e-m.p});sizes[0]=markers[0].p-plan.bodyStart;console.log('sizes',sizes.join(' '));
for(const k of ['0>1','1>0','1>2','2>1','5>7','7>5'])console.log(k,[...(reads[k]||[])].join(','));
// kind of each name (function decl vs var) and where used at top-level
const kind={};outer.variables.forEach(v=>kind[v.name]=v.defs[0].type);
for(const k of ['0>1','1>0','1>2','2>1','5>7','7>5'])console.log(k,[...(reads[k]||[])].map(n=>n+':'+kind[n]).join(' '));
