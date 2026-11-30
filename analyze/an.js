const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
const D='/home/claude/ftk-vite/split/js/',fl=fs.readdirSync(D).sort();
const src=fl.map(f=>fs.readFileSync(D+f,'utf8')).join('');
const ast=acorn.parse(src,{ecmaVersion:'latest',locations:true});
const outer=ast.body[0].expression.callee.body.body; // outer IIFE body
console.log('top stmts',ast.body.length,'outer body stmts',outer.length);
const kinds={};outer.forEach(s=>{const k=s.type+(s.type==='ExpressionStatement'?':'+s.expression.type:'');kinds[k]=(kinds[k]||0)+1});console.log(kinds);
// outer-scope declarations
const decl=new Set();outer.forEach(s=>{if(s.type==='VariableDeclaration')s.declarations.forEach(d=>d.id.name&&decl.add(d.id.name));if(s.type==='FunctionDeclaration')decl.add(s.id.name)});
console.log('outer-scope declared names:',[...decl].join(' '));
// sections = IIFE statements
const secs=outer.filter(s=>s.type==='ExpressionStatement'&&s.expression.type==='CallExpression'&&['FunctionExpression','ArrowFunctionExpression'].includes(s.expression.callee.type));
console.log('IIFE sections',secs.length);
// free-variable usage of outer names inside each section, and SHARED members
const out=[];
secs.forEach((s,i)=>{
  const used=new Set(),shW=new Set(),shR=new Set();
  walk.full(s,n=>{
    if(n.type==='Identifier'&&decl.has(n.name))used.add(n.name);
  });
  walk.full(s,n=>{
    if(n.type==='MemberExpression'&&n.object.type==='Identifier'&&n.object.name==='SHARED'&&!n.computed)shR.add(n.property.name);
    if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&n.left.object.name==='SHARED'&&!n.left.computed)shW.add(n.left.property.name);
  });
  out.push({i,line:s.loc.start.line,len:s.end-s.start,outerNames:[...used],writes:[...shW],reads:[...shR].filter(x=>!shW.has(x))});
});
fs.writeFileSync('sections.json',JSON.stringify(out,null,1));
out.forEach(o=>console.log(o.i,'L'+o.line,o.len,'outer:',o.outerNames.join(',')||'-','| writesSHARED',o.writes.length,'readsSHARED',o.reads.length));
