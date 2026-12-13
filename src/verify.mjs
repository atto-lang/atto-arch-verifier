export function verify_graph(ir, claims) {
 const nodes=new Set(ir.components.map(c=>c.id));
 if(ir.version!==1||ir.complete!==true)throw Error("incomplete or unsupported IR");
 if(nodes.size!==ir.components.length)throw Error("duplicate node");
 const graphs=new Map(["build","startup","communication"].map(k=>[k,new Map([...nodes].map(n=>[n,[]]))]));
 for(const e of ir.edges){if(!nodes.has(e.from)||!nodes.has(e.to)||!graphs.has(e.kind))throw Error("invalid edge");graphs.get(e.kind).get(e.from).push(e.to)}
 const reach=(g,a,b,skip=null)=>{
  if(a===skip||b===skip)return false;
  const visited=new Set([a]),queue=[a];
  for(let i=0;i<queue.length;i++){const n=queue[i];for(const t of g.get(n)){if(t===skip)continue;if(t===b)return true;if(!visited.has(t)){visited.add(t);queue.push(t)}}}return false;
 };
 const cycle=g=>{const degree=new Map([...nodes].map(n=>[n,0]));for(const a of g.values())for(const b of a)degree.set(b,degree.get(b)+1);const q=[...nodes].filter(n=>degree.get(n)===0);for(let i=0;i<q.length;i++)for(const b of g.get(q[i])){degree.set(b,degree.get(b)-1);if(degree.get(b)===0)q.push(b)}return q.length!==nodes.size};
 const diagnostics=[];
 for(const kind of ["build","startup"])if(cycle(graphs.get(kind)))diagnostics.push({kind:"cycle",graph:kind});
 const g=graphs.get("communication");
 for(const c of claims){
  if(!c||!nodes.has(c.from)||!nodes.has(c.to)||c.from===c.to)throw Error("invalid claim endpoints");
  const keys=c.kind==="only_through"?["kind","from","to","via"]:["kind","from","to"];
  if(Object.keys(c).length!==keys.length||keys.some(k=>!Object.hasOwn(c,k)))throw Error("invalid claim fields");
  const path=reach(g,c.from,c.to);
  let ok;
  if(c.kind==="require_path")ok=path;
  else if(c.kind==="forbid_path")ok=!path;
  else if(c.kind==="only_through"){if(!nodes.has(c.via)||c.via===c.from||c.via===c.to)throw Error("invalid intermediary");ok=path&&!reach(g,c.from,c.to,c.via)}
  else throw Error("unsupported claim");
  if(!ok)diagnostics.push({kind:"claim_failed",claim:c});
 }
 return {passed:diagnostics.length===0,diagnostics};
}
