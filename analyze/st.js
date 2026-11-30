const fs=require('fs'),es=require('eslint-scope');const espree=require('espree');
const D='/home/claude/ftk-vite/split/js/',fl=fs.readdirSync(D).sort();
let src='';fl.forEach(f=>{src+=fs.readFileSync(D+f,'utf8')});
const ast=espree.parse(src,{ecmaVersion:2022,range:true,loc:true});
const fnode=ast.body[0].expression.callee, body=fnode.body.body;
const sm=es.analyze(ast,{ecmaVersion:2022});
const outer=sm.scopes.find(s=>s.type==='function'&&s.block===fnode);
const declPos=outer.variables.filter(v=>v.defs[0]).map(v=>v.defs[0].name.range[0]);
let L=-1;body.forEach((s,i)=>{if(declPos.some(p=>p>=s.range[0]&&p<s.range[1]))L=i});
console.log('stmts',body.length,'last stmt with outer decl',L,'line',body[L].loc.start.line,'type',body[L].type,'len',body[L].range[1]-body[L].range[0]);
const markers=[...src.matchAll(/\/\* -{3,} (.+?) -{3,} \*\//g)].map(m=>({p:m.index,t:m[1]}));
// group stmts after L by last marker that starts before stmt start
let groups=[];let cur=null;
for(let i=L+1;i<body.length;i++){const s=body[i];let mk=-1;markers.forEach((m,j)=>{if(m.p<=s.range[0])mk=j});
 if(!cur||cur.mk!==mk){cur={mk,from:i,to:i};groups.push(cur)}else cur.to=i}
// merge groups with the same marker not needed; report
console.log('groups',groups.length);groups.slice(0,8).forEach(g=>console.log(g.mk,markers[g.mk].t.slice(0,40),g.from,g.to));
fs.writeFileSync('plan.json',JSON.stringify({L,coreEnd:body[L].range[1],bodyStart:body[0].range[0],groups:groups.map(g=>({mk:g.mk,title:markers[g.mk].t,start:body[g.from].range[0],end:body[g.to].range[1]})),outerEnd:body[body.length-1].range[1]}));
fs.writeFileSync('src_all.js',src);
