const fs=require('fs'),es=require('eslint-scope'),espree=require('espree');
const OUT='/home/claude/ftk-vite/app/src/modules';
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const src=fs.readFileSync('src_all.js','utf8'),plan=JSON.parse(fs.readFileSync('plan.json','utf8'));
const ast=espree.parse(src,{ecmaVersion:2022,range:true,loc:true});
const fnode=ast.body[0].expression.callee,all=fnode.body.body,body=all.slice(0,plan.L+1);
const markers=[...src.matchAll(/\/\* -{3,} (.+?) -{3,} \*\//g)].map(m=>({p:m.index,t:m[1]})).filter(m=>m.p<plan.coreEnd);
const secOf=p=>{let s=0;markers.forEach((m,i)=>{if(m.p<=p)s=i+1});return s};
const MODS=['kabuk','seans','bekleme-listesi','uyeler','uye-islemleri','pasiflestirme'];
const secMod={0:0,1:1,2:1,3:2,4:3,5:4,6:4,7:4,8:5};
const sm=es.analyze(ast,{ecmaVersion:2022});
const outer=sm.scopes.find(s=>s.type==='function'&&s.block===fnode);
const stOf=p=>body.findIndex(s=>p>=s.range[0]&&p<s.range[1]);
// statement -> module
const stMod=body.map(s=>secMod[secOf(s.range[0])]);
const declStmt={};outer.variables.filter(v=>v.defs.length).forEach(v=>{declStmt[v.name]=stOf(v.defs[0].name.range[0])});
const MOVE=['$','SHARED','toastTimer','toast'];const moved=MOVE.map(n=>declStmt[n]);moved.forEach(i=>stMod[i]=0);
const modOf=n=>stMod[declStmt[n]];
// references
const groupOf=p=>plan.groups.findIndex(g=>p>=g.start&&p<g.end);
const imp=MODS.map(()=>new Set()),gimp=plan.groups.map(()=>new Set()),exp=MODS.map(()=>new Set()),writes=[];
(function visit(sc){for(const r of sc.references){const v=r.resolved;if(!v||v.scope!==outer||!v.defs.length)continue;
  const p=r.identifier.range[0],dm=modOf(v.name);
  const si=stOf(p);
  if(si>=0){const um=stMod[si];if(um!==dm){imp[um].add(v.name);exp[dm].add(v.name);if(r.isWrite()&&!r.init)writes.push(v.name+'@'+MODS[um])}}
  else{const g=groupOf(p);if(g>=0){gimp[g].add(v.name);exp[dm].add(v.name);if(r.isWrite()&&!r.init)writes.push(v.name+'@g'+g)}}}
  sc.childScopes.forEach(visit)})(outer);
if(writes.length){console.log('ABORT cross-module writes:',writes.join(' '));process.exit(1)}
// dependency order check: deps of module i must be < i
let ok=true;MODS.forEach((m,i)=>{const deps=new Set([...imp[i]].map(modOf));deps.forEach(d=>{if(d>=i){ok=false;console.log('ORDER problem:',m,'uses',MODS[d],[...imp[i]].filter(n=>modOf(n)===d).join(','))}})});
if(!ok)process.exit(1);
// emit core modules
const prelude=src.slice(0,src.indexOf('(function () {'));
const parts=MODS.map(()=>[]);let prevEnd=plan.bodyStart;
body.forEach((s,i)=>{parts[stMod[i]].push({i,t:src.slice(prevEnd,s.range[1])});prevEnd=s.range[1]});
// moved statements first in kabuk (keep original comment text with them)
parts[0].sort((a,b)=>(moved.includes(a.i)?-1:0)-(moved.includes(b.i)?-1:0)||a.i-b.i);
const importsFor=(set)=>{const by={};[...set].forEach(n=>{const m=MODS[modOf(n)];(by[m]=by[m]||[]).push(n)});return Object.entries(by).map(([m,ns])=>`import { ${ns.sort().join(', ')} } from './${m}.js';\n`).join('')};
MODS.forEach((m,i)=>{const txt=(i===0?prelude:'')+importsFor(imp[i])+parts[i].map(x=>x.t).join('')+'\n'+(exp[i].size?`\nexport { ${[...exp[i]].sort().join(', ')} };\n`:'');fs.writeFileSync(`${OUT}/${m}.js`,txt)});
// groups
const slug=t=>t.toLowerCase().replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,34);
const names=[...MODS];
plan.groups.forEach((g,i)=>{const n=String(i+1).padStart(2,'0')+'-'+slug(g.title);fs.writeFileSync(`${OUT}/${n}.js`,importsFor(gimp[i])+src.slice(g.start,g.end)+'\n');names.push(n)});
fs.writeFileSync('/home/claude/ftk-vite/app/src/main.js',names.map(n=>`import './modules/${n}.js';\n`).join(''));
console.log('modules',names.length,'|',MODS.map((m,i)=>m+':'+parts[i].reduce((a,x)=>a+x.t.length,0)+'B exp'+exp[i].size).join(' | '));
