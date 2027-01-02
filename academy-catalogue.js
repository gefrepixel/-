/* v2.2: stable navigation identities with separately published presentation metadata. */
(function(g){
'use strict';
const clean=()=>({version:1,folders:[],overrides:{}});
const clone=x=>JSON.parse(JSON.stringify(x));
function id(path){if(!path.length)return 'root';let a=2166136261,b=5381;for(const c of JSON.stringify(path)){a=Math.imul(a^c.charCodeAt(0),16777619);b=Math.imul(b,33)^c.charCodeAt(0)}return 'folder:'+ (a>>>0).toString(36)+'-'+(b>>>0).toString(36)}
function build(entries,metadata=clean()){
 const nodes=new Map([['root',{id:'root',title:'ყველა მიმართულება',path:[],folder:true,parent:null}]]);
 for(const n of [...entries,...(metadata.folders||[])])if(n.id!=='root'&&!nodes.has(n.id))nodes.set(n.id,{...n,originalParent:n.parent});
 const ov=metadata.overrides||{};
 for(const n of nodes.values()){if(n.id==='root')continue;const o=Object.hasOwn(ov,n.id)?ov[n.id]:{};if(typeof o?.title==='string'&&o.title.trim())n.title=o.title.trim().slice(0,240);if(Number.isFinite(o?.rank))n.rank=o.rank;
  if(o?.parent!==undefined&&nodes.get(o.parent)?.folder)n.parent=o.parent;
  if(!nodes.get(n.parent)?.folder)n.parent='root';
 }
 for(const n of nodes.values()){if(n.id==='root')continue;const seen=new Set([n.id]);let p=n.parent;while(p&&nodes.has(p)){if(seen.has(p)){n.parent='root';break}seen.add(p);p=nodes.get(p).parent}}
 const children=p=>[...nodes.values()].filter(n=>n.parent===p).sort((a,b)=>(a.rank??1e9)-(b.rank??1e9));
 const contains=(parent,child)=>{let n=nodes.get(child);while(n){if(n.id===parent)return true;n=nodes.get(n.parent)}return false};
 const lineage=child=>{const a=[];let n=nodes.get(child);while(n){a.unshift(n);n=nodes.get(n.parent)}return a};
 return {nodes,children,contains,lineage};
}
function scopePosts(tree,posts,scope){const order=[];function walk(id){order.push(id);tree.children(id).forEach(n=>walk(n.id))}walk(scope);const rank=new Map(order.map((k,i)=>[k,i]));return posts.filter(p=>tree.contains(scope,p.node)).sort((a,b)=>(rank.get(a.node)??0)-(rank.get(b.node)??0))}
// Each level contains only the immediate children of the preceding selection.
function scopeLevels(tree,selected='root'){
 const chain=tree.nodes.has(selected)?tree.lineage(selected):tree.lineage('root');
 const levels=[];
 for(let i=0;i<chain.length;i++){
  const parent=chain[i],children=tree.children(parent.id);
  if(!children.length)break;
  levels.push({parent,value:chain[i+1]?.id||parent.id,children});
 }
 return levels;
}
function renderScopePicker(parent,tree,selected,onSelect){
 const container=document.createElement('div');container.className='v23ScopePicker';container.setAttribute('role','group');container.setAttribute('aria-label','სტრიმის კატეგორიის არჩევა');
 for(const [i,level] of scopeLevels(tree,selected).entries()){
  const wrap=document.createElement('div');wrap.className='v23ScopeLevel';wrap.dataset.parent=level.parent.id;
  const select=document.createElement('select');select.className='v23ScopeSelect';select.setAttribute('aria-label',i===0?'მიმართულება':level.parent.title+' — ქვეკატეგორია');
  function option(value,title){const o=document.createElement('option');o.value=value;o.textContent=title;select.append(o)}
  option(level.parent.id,i===0?'ყველა მიმართულება':'ყველა ქვეთემა');
  for(const n of level.children)option(n.id,n.title);
  select.value=level.value;select.onchange=()=>onSelect(select.value);
  wrap.append(select);container.append(wrap);
 }
 parent.append(container);return container;
}
function move(meta,tree,child,parent,pos){
 if(child==='root'||!tree.nodes.has(child)||!tree.nodes.get(parent)?.folder||tree.contains(child,parent))throw Error('აქ გადატანა შეუძლებელია.');
 const out=clone(meta),ids=tree.children(parent).map(n=>n.id).filter(id=>id!==child);ids.splice(Math.max(0,Math.min(ids.length,pos)),0,child);
 ids.forEach((id,rank)=>out.overrides[id]={...(out.overrides[id]||{}),parent,rank});return out;
}
function rename(meta,id,title){if(id==='root'||!title.trim())throw Error('სათაური აუცილებელია.');const out=clone(meta);out.overrides[id]={...(out.overrides[id]||{}),title:title.trim().slice(0,240)};return out}
function add(meta,tree,parent,title){const n=tree.nodes.get(parent);title=title.trim();if(!n?.folder||!title||title.length>120||title.includes('›')||n.path.length>=7)throw Error('კატეგორიის სახელწოდება ან მდებარეობა არასწორია.');const path=[...n.path,title],key=id(path);if(tree.nodes.has(key))throw Error('ასეთი კატეგორია უკვე არსებობს.');const out=clone(meta);out.folders.push({id:key,title,path,parent,folder:true});return out}
let meta=clean(),revision=0,ready=false,config,loading;
function connect(c){config=c}
async function refresh(){if(loading)return loading;const db=config?.client?.();if(!db)return false;loading=(async()=>{try{const {data,error}=await db.from('gefre_catalogue').select('body,revision').eq('id',1).single();if(error||!data)throw error||Error('missing');if(data.body?.version!==1||!Array.isArray(data.body.folders)||!data.body.overrides)throw Error('format');const changed=JSON.stringify(meta)!==JSON.stringify(data.body);meta=data.body;revision=data.revision;ready=true;if(changed)config.changed?.();return true}catch{ready=false;return false}finally{loading=null}})();return loading}
async function save(next){if(!config?.admin?.()||!ready)throw Error('საჭიროა ადმინისტრატორი და GeFRe-Catalogue-v2.2.sql-ის გაშვება.');const {data,error}=await config.client().rpc('gefre_save_catalogue',{p_body:next,p_expected:revision});if(error||!Number.isInteger(data)){await refresh();throw Error('ცვლილება ვერ შეინახა. გადაამოწმე კავშირი და სცადე თავიდან.')}meta=next;revision=data;config.changed?.();return true}
g.GeFReCatalogue={id,build,scopePosts,scopeLevels,renderScopePicker,move,rename,add,clean,connect,refresh,save,metadata:()=>meta,ready:()=>ready};if(typeof module!=='undefined')module.exports=g.GeFReCatalogue;
})(typeof window!=='undefined'?window:globalThis);
