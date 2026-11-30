const fs=require('fs'),walk=require('acorn-walk'),acorn=require('acorn');
const D='/home/claude/ftk-vite/split/js/',fl=fs.readdirSync(D).sort();
let src='',st=[];fl.forEach(f=>{st.push(src.length);src+=fs.readFileSync(D+f,'utf8')});
const sec=p=>{let i=0;while(i+1<st.length&&st[i+1]<=p)i++;return i};
const ast=acorn.parse(src,{ecmaVersion:'latest'});
const W={},R={};
walk.full(ast,n=>{
 if(n.type==='MemberExpression'&&n.object.type==='Identifier'&&n.object.name==='SHARED'){
  const k=n.computed?(n.property.type==='Literal'?n.property.value:'?dyn'):n.property.name;(R[k]=R[k]||new Set()).add(sec(n.start))}
});
walk.ancestor(ast,{AssignmentExpression(n){const l=n.left;if(l.type==='MemberExpression'&&l.object.name==='SHARED'&&!l.computed){(W[l.property.name]=W[l.property.name]||new Set()).add(sec(n.start))}}});
let keys=Object.keys(W),cross=0,list=[];
keys.forEach(k=>{const ws=[...W[k]],rs=[...(R[k]||[])].filter(x=>!ws.includes(x));if(rs.length){cross++;list.push(k)}});
console.log('SHARED keys defined:',keys.length,'| read by another section:',cross);
const dyn=R['?dyn'];console.log('dynamic SHARED[...] uses:',dyn?dyn.size+' sections':0);
const undefinedReads=Object.keys(R).filter(k=>!W[k]&&k!=='?dyn');console.log('read but never assigned:',undefinedReads.join(' '));
