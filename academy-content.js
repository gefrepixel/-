/* GeFRe v50: structured, validated material. No executable HTML/JS is imported. */
(function(global){
'use strict';
const MAX=6*1024*1024, TYPES={heading:'სათაური',text:'ტექსტი',formula:'ფორმულა',image:'სურათი',list:'სია',table:'ცხრილი',details:'გასაშლელი მონაკვეთი',venn:'ვენის დიაგრამა',link:'ბმული',video:'ვიდეო (HTTPS)',exercise:'ამოცანა'};
const idOk=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9._-]{0,95}$/.test(s);
const textOk=(s,n)=>typeof s==='string'&&s.length<=n&&!s.includes('\u0000');
const imageOk=s=>typeof s==='string'&&s.length<=MAX&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(s);
const urlOk=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&s.length<=2048}catch{return false}};
const clone=x=>JSON.parse(JSON.stringify(x));
const newId=()=>global.crypto?.randomUUID?.()||'x-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,11);
function slotId(path,mode,number){
 if(path.length===4&&path[2]==='ეროვნულები')return 'national-'+path[3]+'-'+mode+(number?'-'+number.replaceAll('.','-'):'');
 return null;
}
function validate(raw) {
 if(!raw||raw.format!=='gefre-material'||raw.version!==1||!idOk(raw.id)||!textOk(raw.title,240)||!raw.title.trim()||
 !Array.isArray(raw.path)||raw.path.length<2||raw.path.length>7||raw.path.some(x=>!textOk(x,120)||!x.trim()||x.includes('›'))||
 !Array.isArray(raw.blocks)||raw.blocks.length<1||raw.blocks.length>150)throw Error('ფაილის ფორმატი ან მასალის მონაცემები არასწორია.');
 const mode=raw.mode||'full',number=raw.number||'';
 if(!['full','short','review'].includes(mode)||!textOk(number,18)||number&&!/^\d{1,3}\.\d{1,3}(\.\d{1,3})?$/.test(number))throw Error('რეჟიმი ან ქვეთავის ნომერი არასწორია.');
 const path=raw.path.map(s=>s.trim());const aliases={'ტექნოლოგიები':'Tech','ისტორია':'History','ფსიქოლოგია':'Psychology','ბიზნესი':'Business'};if(Object.hasOwn(aliases,path[1]))path[1]=aliases[path[1]];const national=path[2]==='ეროვნულები';
 if(national&&(path.length!==4||path[0]!=='ზუსტი მეცნიერებები'||path[1]!=='მათემატიკა'||!idOk(path[3])))throw Error('ეროვნულების განთავსება არასწორია.');
 const groupingPatch=national&&path[3]==='algebra-01'&&mode==='full'&&number==='1.2'&&raw.layout==='sets-original-v1'&&raw.id==='national-algebra-01-full-1-2-grouping';
 if(national&&raw.layout!=='stream-excerpt-v1'&&raw.id!==slotId(path,mode,number)&&!groupingPatch)throw Error('ეროვნულების ფაილის ID არ ემთხვევა დანიშნულებას.');
 const layout=raw.layout||'';
 if(layout&&!['sets-original-v1','slide-original-v1','stream-excerpt-v1'].includes(layout))throw Error('უცნობი განლაგება.');
 if(layout==='sets-original-v1'&&(!national||path[3]!=='algebra-01'||mode!=='full'||!['1.1','1.2'].includes(number)))throw Error('არასწორი საწყისი ქვეთავი.');
 if(layout==='stream-excerpt-v1'&&(raw.blocks.length!==1||!raw.id.startsWith('stream-')||!textOk(raw.sourceKey,180)||!raw.sourceKey||!Array.isArray(raw.units)||raw.units.length<1||raw.units.length>150||raw.units.some(x=>!idOk(x))||new Set(raw.units).size!==raw.units.length||typeof raw.archived!=='boolean'))throw Error('ამონარიდის მონიშვნა არასწორია.');
 if(layout==='slide-original-v1'&&(national||!raw.id.startsWith('legacy-slide-')))throw Error('არასწორი საწყისი სლაიდი.');
 const ids=new Set();
 const blocks=raw.blocks.map(b=>{
  if(!b||!idOk(b.id)||ids.has(b.id)||!Object.prototype.hasOwnProperty.call(TYPES,b.type)||!textOk(b.text??'',40000)||typeof b.stream!=='boolean')throw Error('ბლოკის ფორმატი არასწორია.');
  ids.add(b.id);
  const x={id:b.id,type:b.type,text:b.text??'',stream:b.stream};
  if(b.type==='exercise'){
   if(!['choice','input','open'].includes(b.kind))throw Error('აირჩიე ამოცანის ტიპი.');
   x.kind=b.kind;if(!textOk(b.solution??'',40000))throw Error('ამოხსნა ზედმეტად გრძელია.');x.solution=b.solution??'';
   if(b.kind==='choice'){if(!Array.isArray(b.options)||b.options.length<2||b.options.length>12||b.options.some(o=>!textOk(o,1000)||!o.trim())||!Number.isInteger(b.correct)||b.correct<0||b.correct>=b.options.length)throw Error('მიუთითე პასუხები და სწორი ნომერი.');x.options=b.options;x.correct=b.correct;}
   if(b.kind==='input'){if(!Array.isArray(b.accepted)||!b.accepted.length||b.accepted.length>30||b.accepted.some(a=>!textOk(a,1000)||!a.trim()))throw Error('მიუთითე მისაღები პასუხები.');x.accepted=b.accepted;}
   if(b.src){if(!imageOk(b.src))throw Error('არასწორი სურათი.');x.src=b.src;x.alt=textOk(b.alt??'',1000)?b.alt??'':'';}
  }
  if(b.type==='image'){if(!imageOk(b.src))throw Error('სურათი უნდა იყოს ჩაშენებული PNG, JPEG ან WebP.');x.src=b.src;}
  if(b.type==='link'||b.type==='video'){if(!urlOk(b.url))throw Error('ბმული უნდა იყოს უსაფრთხო HTTPS მისამართი.');x.url=b.url;}
  if(b.type==='details'){if(!textOk(b.title,240)||!b.title.trim())throw Error('გასაშლელ ბლოკს სათაური სჭირდება.');x.title=b.title;}
  if(b.type==='venn'){
   for(const k of ['a','b'])if(!Array.isArray(b[k])||b[k].length>20||b[k].some(v=>!textOk(v,32)||!v.trim()))throw Error('ვენის დიაგრამაში მაქსიმუმ 20 ელემენტია.');
   x.a=[...new Set(b.a.map(v=>v.trim()))];x.b=[...new Set(b.b.map(v=>v.trim()))];
  }
  if(!layout&&!['image','venn'].includes(x.type)&&!x.text.trim())throw Error('შეავსე ბლოკის ტექსტი ან წაშალე ცარიელი ბლოკი.');
  return x;
 });
 const m={format:'gefre-material',version:1,id:raw.id,path,title:raw.title.trim(),number,mode,blocks,...(layout?{layout}:{}),...(layout==='stream-excerpt-v1'?{sourceKey:raw.sourceKey,units:[...raw.units],archived:raw.archived}:{})};
 if(layout&&(blocks.filter(b=>b.id==='layout'&&b.type==='text'&&b.text===layout).length!==1||blocks.some(b=>b.stream||!['text','image'].includes(b.type))))throw Error('საწყისი განლაგების ცვლილებები არასწორია.');
 if(new TextEncoder().encode(JSON.stringify(m)).length>MAX)throw Error('ერთი მასალის მაქსიმალური მოცულობა 6 მბ-ია.');
 return m;
}
function make(path=['ზუსტი მეცნიერებები','მათემატიკა','ალგებრა'],mode='full',number=''){
 return {format:'gefre-material',version:1,id:slotId(path,mode,number)||newId(),path:[...path],title:'',number,mode,blocks:[{id:newId(),type:'text',text:'',stream:true}]};
}
const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const button=(parent,label,fn,cls='gcBtn')=>{const b=node('button',cls,label);b.type='button';b.onclick=fn;parent.append(b);return b;};
function renderBlock(b,parent){
 const box=node('section','gcBlock gcBlock-'+b.type);box.dataset.block=b.id;parent.append(box);
 const add=(tag,t,cls='')=>box.append(node(tag,cls,t));
 switch(b.type){
 case 'exercise':if(global.GeFReTasks)global.GeFReTasks.render(b,box);else add('p',b.text);break;
 case 'heading':add('h3',b.text);break;
 case 'formula':add('p',b.text,'gcFormula');break;
 case 'image':if(imageOk(b.src)||urlOk(b.src)){const i=node('img','gcImage');i.src=b.src;i.alt=b.text||'სასწავლო ილუსტრაცია';i.loading='lazy';box.append(i);}if(b.text)add('small',b.text,'gcCaption');break;
 case 'list':{const l=node('ul');b.text.split('\n').filter(Boolean).forEach(t=>l.append(node('li','',t)));box.append(l);break;}
 case 'table':{const table=node('table','gcTable'),scroll=node('div','gcTableScroll');b.text.split('\n').filter(Boolean).slice(0,50).forEach((r,i)=>{const row=node('tr');r.split('|').slice(0,12).forEach(v=>row.append(node(i===0?'th':'td','',v.trim())));table.append(row)});scroll.append(table);box.append(scroll);break;}
 case 'details':{const d=node('details','gcDetails');d.append(node('summary','',b.title),node('p','',b.text));box.append(d);break;}
 case 'video':{if(urlOk(b.url)){const v=node('video','gcVideo');v.controls=true;v.preload='none';v.src=b.url;v.setAttribute('playsinline','');box.append(v);if(b.text)add('small',b.text,'gcCaption')}break;}
 case 'link':{if(urlOk(b.url)){const a=node('a','gcLink',b.text);a.href=b.url;a.target='_blank';a.rel='noopener noreferrer';box.append(a)}break;}
 case 'venn':{const a=b.a||[],c=b.b||[],common=a.filter(v=>c.includes(v));const title=node('p','',b.text||'ოპერაციები სიმრავლეებზე');box.append(title);const visual=node('div','gcVenn'),left=node('div','gcVennLeft','A: '+a.filter(v=>!c.includes(v)).join(', ')),mid=node('div','gcVennMid',common.join(', ')||'∅'),right=node('div','gcVennRight','B: '+c.filter(v=>!a.includes(v)).join(', '));visual.append(left,mid,right);box.append(visual);const controls=node('div','gcRow'),out=node('p','gcFormula');box.append(controls,out);const result=(name,items)=>{out.textContent=name+' = '+(items.length?'{'+items.join(', ')+'}':'∅')};button(controls,'A ∪ B',()=>result('A ∪ B',[...new Set([...a,...c])]));button(controls,'A ∩ B',()=>result('A ∩ B',common));button(controls,'A ∖ B',()=>result('A ∖ B',a.filter(v=>!c.includes(v))));result('A ∪ B',[...new Set([...a,...c])]);break;}
 default:add('p',b.text);
 }
 return box;
}
function renderMaterial(m,parent){for(const b of m.blocks)renderBlock(b,parent);}
let published=[],draftRows=[],loaded=false,errorText='',loading=null,config=null,activeEditor=null;
const list=()=>published.map(x=>x.body).filter(m=>!m.layout);
const get=id=>published.find(x=>x.id===id)?.body;
const excerpts=()=>published.map(x=>x.body).filter(m=>m.layout==='stream-excerpt-v1'&&!m.archived);
function matching(path){return list().filter(m=>path.every((p,i)=>m.path[i]===p))}
function connect(options){config=options;}
function db(){return config?.client?.();}
function admin(){return !!(config?.admin?.()&&config?.owner?.());}
async function refresh(force=false){
 if(loading)return loading;
 if(!db())return false;if(loaded&&!force)return true;
 const client=db();
 loading=(async()=>{try{
  const {data,error}=await client.from('gefre_materials').select('id,revision,body,updated_at').order('id');
  if(error)throw error;
  const next=(data||[]).flatMap(r=>{try{const body=validate(r.body);if(r.id!==body.id)return [];return [{...r,body}]}catch{return []}});
  const changed=!loaded||JSON.stringify(next.map(r=>[r.id,r.revision]))!==JSON.stringify(published.map(r=>[r.id,r.revision]));published=next;
  loaded=true;errorText='';
  if(changed)config?.changed?.();return true;
 }catch(e){errorText='სასწავლო ბაზა მიუწვდომელია. არსებული მასალები შენარჩუნებულია.';return false;}finally{loading=null}})();
 return loading;
}
async function loadDrafts(){
 if(!admin()||!db())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const actor=config?.owner?.();const {data,error}=await db().from('gefre_material_drafts').select('id,revision,body,updated_at').order('id');
 if(error)throw error;if(!admin()||actor!==config?.owner?.())return;
 draftRows=(data||[]).flatMap(r=>{try{return [{...r,body:validate(r.body)}]}catch{return []}});
}
const rowFor=id=>draftRows.find(x=>x.id===id);
const publishedRow=id=>published.find(x=>x.id===id);
async function saveDraft(material,expected){
 if(!admin()||!db())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const body=validate(material);config?.validateDestination?.(body);
 const {data,error}=await db().rpc('gefre_save_draft',{p_body:body,p_expected:expected});
 if(error)throw Error(error.message||'მონახაზის შენახვა ვერ მოხერხდა.');
 return Number(data);
}
async function publishDraft(id,revision){
 if(!admin()||!db())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const {error}=await db().rpc('gefre_publish_draft',{p_id:id,p_expected:revision});
 if(error)throw Error(error.message||'გამოქვეყნება ვერ მოხერხდა.');
 if(loading)await loading;if(!await refresh(true))throw Error('მასალა გამოქვეყნდა, მაგრამ სია ვერ განახლდა. დააჭირე განახლებას.');
}
async function deleteDraft(id,revision){
 if(!admin()||!db())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const {data,error}=await db().from('gefre_material_drafts').delete().eq('id',id).eq('revision',revision).select('id');
 if(error||!data?.length)throw Error(error?.message||'მონახაზის ვერსია შეიცვალა. განაახლე სია.');
 await loadDrafts();
}
async function deletePublished(id,revision){
 if(!admin()||!db())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const {error}=await db().rpc('gefre_delete_published',{p_id:id,p_expected:revision});
 if(error){
  if(['PGRST202','42883'].includes(error.code))throw Error('წაშლისთვის Supabase-ში გაუშვი GeFRe-Materials-Management.sql.');
  throw Error(error.message||'გამოქვეყნებული მასალა ვერ წაიშალა.');
 }
 if(loading)await loading;
 if(!await refresh(true))throw Error('მასალა წაიშალა, მაგრამ სია ვერ განახლდა. დააჭირე განახლებას.');
 await loadDrafts();
}
async function deletedRows(){
 if(!admin()||!db())return null;
 try{const actor=config.owner(),result=await db().rpc('gefre_list_deleted_materials');
  if(!admin()||actor!==config.owner()||!result||result.error)return null;
  return Array.isArray(result.data)?result.data:[];
 }catch{return null;}
}
async function archivedVersion(id,revision){
 if(!admin()||!db())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const {data,error}=await db().from('gefre_material_history').select('body').eq('id',id).eq('revision',revision).limit(1);
 if(error||!data?.length)throw Error(error?.message||'არქივის ვერსია ვერ მოიძებნა.');
 const body=validate(data[0].body);config?.validateDestination?.(body);return body;
}
async function publishExcerpt(material){
 if(!admin())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const actor=config.owner();await loadDrafts();
 if(!admin()||actor!==config.owner())throw Error('ანგარიში შეიცვალა.');
 const body=validate(material);if(body.layout!=='stream-excerpt-v1')throw Error('ამონარიდი არასწორია.');
 const revision=await saveDraft(body,rowFor(body.id)?.revision||0);await publishDraft(body.id,revision);await loadDrafts();
}
function makeExcerpt(source,units,existing){
 return {format:'gefre-material',version:1,id:existing?.id||'stream-'+newId(),path:[...source.path],title:(existing?.title||source.title).slice(0,240),number:'',mode:'full',layout:'stream-excerpt-v1',sourceKey:source.key,units:[...units],archived:false,blocks:[{id:'layout',type:'text',text:'stream-excerpt-v1',stream:false}]};
}
function parsePackage(raw){
 if(typeof raw!=='string')throw Error('ფაილის ტექსტი ვერ წაიკითხა.');
 if(new TextEncoder().encode(raw).length>MAX+256*1024)throw Error('ფაილი ზედმეტად დიდია.');
 let data;try{data=JSON.parse(raw.replace(/^\uFEFF/,''))}catch{throw Error('ეს არ არის წაკითხვადი .gefre/JSON პაკეტი. დარწმუნდი, რომ ZIP-იდან თავად .gefre ფაილი ამოიღე.');}
 return validate(data);
}
async function importFile(file){
 if(!file)throw Error('ფაილი არ არის არჩეული.');
 if(file.size>MAX+256*1024)throw Error('ფაილი ზედმეტად დიდია. მაქსიმუმ 6 მბ.');
 // Android providers may return application/octet-stream or append .txt/.json.
 // Never execute content: all accepted packages must pass the same strict schema.
 if(!/\.(gefre|json|txt)$/i.test(file.name))throw Error('აირჩიე .gefre, .json ან .txt ფაილი, არა ZIP არქივი.');
 let raw;
 if(typeof file.text==='function')try{raw=await file.text()}catch{}
 if(typeof raw!=='string')raw=await new Promise((resolve,reject)=>{
  if(typeof FileReader==='undefined'){reject(Error('ფაილის წაკითხვა ვერ მოხერხდა.'));return}
  const r=new FileReader();r.onload=()=>resolve(r.result);
  r.onerror=()=>reject(Error('ფაილის წაკითხვა ვერ მოხერხდა.'));r.onabort=()=>reject(Error('ფაილის წაკითხვა გაუქმდა.'));r.readAsText(file,'UTF-8');
 });
 return parsePackage(raw);
}
function download(m){const validated=validate(m),url=URL.createObjectURL(new Blob([JSON.stringify(validated,null,2)],{type:'application/json'}));const a=node('a');a.href=url;a.download=validated.id+'.gefre';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function readImage(file){return new Promise((resolve,reject)=>{if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>4*1024*1024){reject(Error('აირჩიე მაქსიმუმ 4 მბ PNG, JPEG ან WebP სურათი.'));return}const r=new FileReader();r.onload=()=>imageOk(r.result)?resolve(r.result):reject(Error('სურათის ფორმატი არასწორია.'));r.onerror=()=>reject(Error('ფაილი ვერ წაიკითხა.'));r.readAsDataURL(file);});}
function textField(parent,label,value,onchange,multi=false){
 const wrap=node('div','gcField'),id='gc-'+newId(),lab=node('span','',label),field=node(multi?'textarea':'input');field.id=id;field.setAttribute('aria-label',label);field.value=value??'';if(!multi)field.type='text';else field.rows=3;field.oninput=()=>onchange(field.value);wrap.append(lab,field);parent.append(wrap);return field;
}
function selectField(parent,label,entries,value,onchange){const wrap=node('div','gcField'),select=node('select');select.setAttribute('aria-label',label);for(const [v,t] of entries){const o=node('option','',t);o.value=v;select.append(o)}select.value=value;select.onchange=()=>onchange(select.value);wrap.append(node('span','',label),select);parent.append(wrap);return select;}
async function startEdit(material,returnTo){
 if(!admin())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');
 const actor=config.owner();let warning='';
 if(activeEditor?.owner===actor&&activeEditor.m.id!==material.id&&!confirm('სხვა მასალა უკვე რედაქტირდება. გადავიდე ახალ მასალაზე? შეუნახავი ცვლილებები დაიკარგება.'))return false;
 try{await loadDrafts()}catch(e){warning='ბაზის მონახაზი ვერ შემოწმდა. შენახვისას ვერსია გადამოწმდება.'}
 if(!admin()||config.owner()!==actor)throw Error('ანგარიში შეიცვალა.');
 const existing=rowFor(material.id),live=publishedRow(material.id);
 if(activeEditor?.owner===actor&&activeEditor.m.id===material.id){activeEditor.returnTo=returnTo;activeEditor.warning=warning;return;}
 activeEditor={owner:actor,m:clone(existing?.body||live?.body||material),revision:existing?.revision||0,preview:false,returnTo,warning,advanced:material.blocks.some(b=>b.type==='exercise')};
}
function showAdmin(parent,api){
 const owner=config?.owner?.();if(!admin()){parent.append(node('p','gcStatus','მასალების მართვა მხოლოდ ადმინისტრატორისთვისაა.'));return;}
 const root=node('div','gcAdmin');parent.append(root);let busy=false,session=activeEditor&&activeEditor.owner===owner?activeEditor:null;
 let shelfHost=null,initialPending=true,archive=null,query='',archiveOpen=false,legacyOpen=false,pathFilter='';
 const alive=()=>root.isConnected&&owner===config?.owner?.()&&admin();
 const sameOwner=()=>root.isConnected&&owner===config?.owner?.();
 function status(text,kind=''){const el=root.querySelector('.gcStatus');if(el){el.textContent=text;el.dataset.kind=kind;el.setAttribute('role',kind==='error'?'alert':'status');if(kind==='error')el.scrollIntoView?.({block:'nearest'});}}
 function guarded(fn){return async()=>{if(!sameOwner())return;if(!admin()){status('ადმინისტრატორის ავტორიზაცია ჯერ მიმდინარეობს. სცადე კიდევ ერთხელ.','error');return;}if(busy){status('წინა ოპერაცია ჯერ მიმდინარეობს.');return;}busy=true;root.querySelectorAll('button').forEach(b=>b.disabled=true);try{await fn()}catch(e){if(sameOwner())status(e.message||e.details||'ოპერაცია ვერ შესრულდა.','error')}finally{busy=false;if(sameOwner())root.querySelectorAll('button').forEach(b=>b.disabled=false)}};}
 function begin(m,revision=0,imported=false){session=activeEditor={owner,m:clone(m),revision,preview:false,imported};draw();parent.scrollTop=0;}
 function reset(){session=activeEditor=null;draw();}
 function renderShelves(){
  if(!shelfHost||!shelfHost.isConnected||session)return;
  const filtered=m=>(!pathFilter||m.path?.join(' › ')===pathFilter)&&(!query||[m.title,m.number,m.id,m.path&&api.pathLabel?.(m.path),m.path?.join(' ')].filter(Boolean).join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const ordered=rows=>rows.slice().sort((a,b)=>(a.body.path.join(' › ').localeCompare(b.body.path.join(' › '))||a.body.number.localeCompare(b.body.number,undefined,{numeric:true})||a.body.title.localeCompare(b.body.title)));
  const normal=r=>r.body.layout!=='stream-excerpt-v1';
  const modeName={full:'სრული თეორია',short:'მოკლე თეორია',review:'სწრაფი გამეორება'};
  const materialTitle=m=>[m.number&&m.id!=='national-algebra-01-full-1-2'?m.number+'.':'',m.title].filter(Boolean).join(' ');
  const dateLabel=t=>{if(!t)return '';const d=new Date(t);return Number.isNaN(+d)?'':d.toLocaleString('ka-GE',{dateStyle:'short',timeStyle:'short'});};
  function entry(parent,r,kind){
   const m=r.body,d=rowFor(r.id),card=node('article','gcManageItem');card.dataset.material=r.id;
   const title=node('strong','gcManageTitle',materialTitle(m));
   const meta=node('p','gcManageMeta',[api.pathLabel?.(m.path)||m.path.join(' › '),modeName[m.mode],kind==='draft'?'მონახაზი · r'+r.revision:kind==='builtin'?'ჩაშენებული':'v'+r.revision,dateLabel(r.updated_at)].filter(Boolean).join(' · '));
   card.append(title,meta);
   if(kind==='live'&&d)card.append(node('small','gcMuted','შესანახი მონახაზი არსებობს'));
   const actions=node('div','gcManageActions');card.append(actions);parent.append(card);
   button(actions,'რედაქტირება',()=>begin(kind==='draft'?m:d?.body||m,kind==='draft'?r.revision:d?.revision||0));
   if(kind==='builtin')return;
   button(actions,'ექსპორტი',()=>{try{download(m)}catch(e){status(e.message,'error')}});
   if(kind==='live')button(actions,m.layout?'ცვლილებების გაუქმება':'წაშლა',guarded(async()=>{
    const prompt=m.layout?'მოიხსნას ამ ჩაშენებული მასალის გამოქვეყნებული ცვლილებები? საწყისი მასალა დარჩება.':'წაიშალოს „'+materialTitle(m)+'“ გამოქვეყნებული მასალა? მომხმარებლები მას აღარ ნახავენ. არქივში აღდგენა შესაძლებელი იქნება.';
    if(!confirm(prompt))return;await deletePublished(r.id,r.revision);archive=await deletedRows();renderShelves();status(m.layout?'საწყისი მასალა აღდგენილია.':'მასალა წაიშალა და არქივში გადავიდა.');
   }),'gcBtn gcDanger');
   if(kind==='draft')button(actions,'წაშლა',guarded(async()=>{if(!confirm('წაიშალოს მონახაზი „'+materialTitle(m)+'“? გამოქვეყნებული მასალა უცვლელი დარჩება.'))return;await deleteDraft(r.id,r.revision);renderShelves();status('მონახაზი წაიშალა.');}),'gcBtn gcDanger');
  }
  const drafts=node('div','gcShelf');const draftItems=ordered(draftRows.filter(normal)).filter(r=>filtered(r.body));
  drafts.append(node('h3','','მონახაზები ('+draftRows.filter(normal).length+')'));
  function entries(parent,rows,kind){let last='';for(const r of rows){const path=r.body.path.join(' › ');if(last!==path){parent.append(node('h4','v2ManagePath',api.pathLabel?.(r.body.path)||path));last=path;}entry(parent,r,kind);}}
  entries(drafts,draftItems,'draft');
  if(!draftItems.length)drafts.append(node('p','gcMuted',initialPending?'იტვირთება…':query?'მონახაზი ვერ მოიძებნა.':'მონახაზი ჯერ არ არის.'));
  const shelf=node('div','gcShelf'),liveItems=ordered(published.filter(normal)).filter(r=>filtered(r.body));
  shelf.append(node('h3','','გამოქვეყნებული მასალები ('+published.filter(normal).length+')'));
  entries(shelf,liveItems,'live');
  if(!liveItems.length)shelf.append(node('p','gcMuted',initialPending?'იტვირთება…':query?'მასალა ვერ მოიძებნა.':'გამოქვეყნებული მასალა ჯერ არ არის.'));
  const sections=[drafts,shelf];
  const embedded=(api.legacyMaterials?.()||[]).filter(m=>!publishedRow(m.id)&&!rowFor(m.id));
  if(embedded.length){
   const built=node('details','gcCard gcShelfDetails');built.open=!!query||legacyOpen;built.ontoggle=()=>{legacyOpen=built.open};
   built.append(node('summary','','ჩაშენებული მასალები ('+embedded.length+')'));
   for(const m of embedded.filter(filtered))entry(built,{id:m.id,body:m},'builtin');
   sections.push(built);
  }
  if(archive!==null){
   const removed=archive.filter(r=>!publishedRow(r.id)).filter(r=>!r.id.startsWith('stream-'));
   const history=node('details','gcCard gcShelfDetails');history.open=!!query||archiveOpen;history.ontoggle=()=>{archiveOpen=history.open};
   history.append(node('summary','','წაშლილი მასალები ('+removed.length+')'));
   for(const r of removed.filter(filtered)){
    const card=node('article','gcManageItem');card.append(node('strong','gcManageTitle',[r.number? r.number+'.':'',r.title].filter(Boolean).join(' ')),node('p','gcManageMeta','v'+r.revision+' · '+dateLabel(r.updated_at)));
    const actions=node('div','gcManageActions');card.append(actions);
    button(actions,'აღდგენა',guarded(async()=>{if(!confirm('აღადგინო ეს ვერსია რედაქტორში? გამოქვეყნდება მხოლოდ შენი დადასტურების შემდეგ.'))return;const m=await archivedVersion(r.id,r.revision);const d=rowFor(r.id);if(d&&!confirm('არსებობს მონახაზი. გახსნა მისი ნაცვლად არქივის ვერსია?'))return;begin(m,d?.revision||0);}));
    history.append(card);
   }
   sections.push(history);
  }
  const filter=node('select','v2ManageFilter');filter.setAttribute('aria-label','მასალის კატეგორია');const paths=[...new Set([...draftRows.filter(normal).map(r=>r.body),...published.filter(normal).map(r=>r.body),...embedded].map(m=>m.path.join(' › ')))].sort();const all=node('option','','ყველა კატეგორია');all.value='';filter.append(all);for(const path of paths){const o=node('option','',api.pathLabel?.(path.split(' › '))||path);o.value=path;filter.append(o);}filter.value=pathFilter;filter.onchange=()=>{pathFilter=filter.value;renderShelves()};shelfHost.replaceChildren(filter,...sections);
 }
 function openImported(m,filename){
  config?.validateDestination?.(m);
  const old=rowFor(m.id),pub=publishedRow(m.id);
  if((old||pub)&&!confirm('ამ მასალისთვის უკვე არსებობს ვერსია. შემოიტანო ახალი მონახაზი? გამოქვეყნებული ვერსია არ შეიცვლება.')){status('იმპორტი გაუქმდა.');return;}
  // File decoding is local; the database is required for saving, not preview.
  // If an existing draft is still loading, expected revision 0 safely conflicts.
  begin(m,old?.revision||0,true);
  status('ფაილი გაიხსნა: '+filename+' · '+m.blocks.length+' ბლოკი. მონახაზი ჯერ არ არის შენახული.');
 }
 function draw(){
  if(!alive())return;
  shelfHost=null;
  root.replaceChildren(node('h2','gcHeading',session?.returnTo?'მასალის რედაქტირება':'მასალების მართვა'),node('p','gcStatus',session?.warning||errorText));
  if(!session){
   const importBox=node('div','gcCard gcImportCard');
   const chooser=node('input','gcFile');chooser.type='file';
   chooser.setAttribute('aria-label','.gefre ფაილის არჩევა');
   // Native visible input avoids the mobile file picker losing focus.
   // No accept filter: Android may label valid .gefre files as unknown MIME.
   importBox.append(node('strong','','.gefre ფაილის შემოტანა'),chooser);
   const fileInfo=node('p','gcMuted','აირჩიე ZIP-იდან ამოღებული .gefre ფაილი.');importBox.append(fileInfo);
   chooser.onchange=async()=>{
    const file=chooser.files?.[0];if(!file){fileInfo.textContent='ფაილი არ არის არჩეული.';return;}
    if(!sameOwner())return;
    fileInfo.textContent='არჩეულია: '+file.name;
    if(!admin()){status('ადმინისტრატორის ავტორიზაცია ჯერ მიმდინარეობს. აირჩიე ფაილი კიდევ ერთხელ.','error');chooser.value='';return;}
    if(busy){status('წინა ოპერაცია ჯერ მიმდინარეობს. სცადე ხელახლა.','error');chooser.value='';return;}
    busy=true;chooser.disabled=true;
    status('ფაილის წაკითხვა მიმდინარეობს…');
    try{const m=await importFile(file);if(alive())openImported(m,file.name);}
    catch(e){if(sameOwner())status(e.message||'ფაილის წაკითხვა ვერ მოხერხდა.','error');}
    finally{busy=false;chooser.disabled=false;chooser.value='';}
   };
   const paste=node('details','gcDetails');paste.append(node('summary','','ტექსტიდან შემოტანა'));
   const textarea=node('textarea','gcPaste');textarea.setAttribute('aria-label','.gefre JSON ტექსტი');textarea.placeholder='აქ ჩასვი .gefre ფაილის სრული ტექსტი';textarea.rows=5;paste.append(textarea);
   button(paste,'ტექსტის გახსნა',()=>{try{if(!alive())throw Error('საჭიროა ადმინისტრატორის ანგარიში.');openImported(parsePackage(textarea.value),'JSON');}catch(e){status(e.message,'error')}},'gcBtn');importBox.append(paste);root.append(importBox);
   button(root,'＋ ახალი მასალა',()=>begin(make(api.defaultPath?.()||undefined)),'gcBtn');
   const tools=node('div','gcManageTools'),search=node('input','gcManageSearch');search.type='search';search.placeholder='მასალის ძებნა';search.value=query;search.setAttribute('aria-label','მასალის ძებნა');search.oninput=()=>{query=search.value;renderShelves()};tools.append(search);
   button(tools,'განახლება',guarded(async()=>{if(loading)await loading;if(!await refresh(true))throw Error(errorText);await loadDrafts();archive=await deletedRows();initialPending=false;renderShelves();status('მასალების სია განახლდა.');}));
   root.append(tools);shelfHost=node('div','gcShelves');root.append(shelfHost);renderShelves();
   return;
  }
  const m=session.m;button(root,session.returnTo?'← მასალაზე დაბრუნება':'← მასალების სია',()=>{if(confirm('დაბრუნდე? შეუნახავი ცვლილებები დაიკარგება.')){const back=session.returnTo;reset();back?.();}});
  if(m.layout&&!api.legacyFields){status('საწყისი განლაგება ვერ მოიძებნა.','error');return;}
  if(session.preview){
   root.append(node('h3','',m.path.map(api.label||String).join(' › ')),node('h2','',m.title));if(m.layout)api.previewLegacy(m,root);else{renderMaterial(m,root);root.append(node('h3','','სტრიმში გამოჩნდება'));for(const b of m.blocks.filter(b=>b.stream))renderBlock(b,root);}
   button(root,'← რედაქტირება',()=>{session.preview=false;draw()});
   button(root,'გამოქვეყნება',guarded(async()=>{if(!confirm('გამოაქვეყნო მასალა ყველა მომხმარებლისთვის?'))return;const revision=await saveDraft(m,session.revision);session.revision=revision;await publishDraft(m.id,revision);await loadDrafts();archive=await deletedRows();const back=session.returnTo;reset();if(back)back();else status('გამოქვეყნებულია.');}),'gcPrimary');
   return;
  }
  if(api.renderInline&&!session.advanced&&m.layout!=='stream-excerpt-v1'&&(m.title||session.returnTo)){
   const actions=node('div','gcInlineActions');root.append(actions);
   const save=button(actions,'შენახვა',guarded(async()=>{session.m=validate(m);session.revision=await saveDraft(session.m,session.revision);await loadDrafts();draw();status('მონახაზი შენახულია.');}));
   button(actions,'გამოქვეყნება',guarded(async()=>{if(!confirm('გამოაქვეყნო ცვლილებები ყველასთვის?'))return;session.m=validate(m);config?.validateDestination?.(session.m);session.revision=await saveDraft(session.m,session.revision);await publishDraft(session.m.id,session.revision);await loadDrafts();archive=await deletedRows();const back=session.returnTo;reset();if(back)back();else status('გამოქვეყნებულია.');}),'gcPrimary');
   if(!m.layout)button(actions,'სტრუქტურა',()=>{session.advanced=true;draw()});
   button(actions,'ექსპორტი',()=>{try{download(m)}catch(e){status(e.message,'error')}});
   const preview=node('div','gcInlineMaterial');root.append(preview);
   api.renderInline(m,preview,readImage,(error)=>status(error,'error'));
   return;
  }
  if(m.layout){
   root.append(node('p','gcMuted','ტექსტი და სურათები იცვლება არსებულ განლაგებაში. ინტერაქტივები და ფორმულების აგების კოდი უცვლელია.'));
   if(m.layout==='sets-original-v1')textField(root,'ქვეთავის სათაური',m.title,v=>m.title=v);
   const source=api.legacyFields(m);if(!source.length){status('საწყისი მასალა ვერ მოიძებნა.','error');return;}
   const get=id=>m.blocks.find(b=>b.id===id);
   const set=(field,value)=>{m.blocks=m.blocks.filter(b=>b.id!==field.id);if(value!==field.source)m.blocks.push(field.type==='image'?{id:field.id,type:'image',src:value,text:field.label,stream:false}:{id:field.id,type:'text',text:value,stream:false});};
   let group=null,section=null;
   for(const field of source){
    if(group!==field.group){group=field.group;section=node('details','gcCard gcLegacyGroup');section.open=false;section.append(node('summary','',group||'მასალა'));root.append(section);}
    const current=get(field.id);
    if(field.type==='image'){
     const row=node('div','gcField');row.append(node('span','',field.label||'სურათი'));const img=node('img','gcThumb');img.src=current?.src||field.source;img.alt=field.label||'სურათი';row.append(img);
     const input=node('input');input.type='file';input.accept='image/png,image/jpeg,image/webp';input.setAttribute('aria-label',field.label||'სურათი');
     input.onchange=guarded(async()=>{set(field,await readImage(input.files[0]));img.src=get(field.id)?.src||field.source;input.value='';});row.append(input);
     button(row,'საწყისი სურათი',()=>{set(field,field.source);img.src=field.source;});section.append(row);
    }else{
     const input=textField(section,field.label||'ტექსტი',current?.text??field.source,v=>set(field,v),true);
     button(section,'საწყისი ტექსტი',()=>{set(field,field.source);input.value=field.source;});
    }
   }
   root.querySelectorAll('.gcLegacyGroup')[0].open=true;
   const actions=node('div','gcRow gcEditorActions');root.append(actions);
   button(actions,'შენახვა',guarded(async()=>{session.m=validate(m);session.revision=await saveDraft(session.m,session.revision);await loadDrafts();draw();status('მონახაზი შენახულია.');}));
   button(actions,'წინასწარი ნახვა',()=>{try{session.m=validate(m);config?.validateDestination?.(session.m);session.preview=true;draw()}catch(e){status(e.message,'error')}},'gcPrimary');
   button(actions,'ექსპორტი .gefre',()=>{try{download(m)}catch(e){status(e.message,'error')}});
   if(publishedRow(m.id))button(root,'ვერსიების ისტორია',guarded(async()=>{const {data,error}=await db().from('gefre_material_history').select('revision,body').eq('id',m.id).order('revision',{ascending:false});if(error)throw error;const box=node('div','gcCard');box.append(node('h3','','ადრინდელი ვერსიები'));for(const r of data||[])button(box,'v'+r.revision+' · '+r.body.title,()=>{if(confirm('აღადგინო ეს ვერსია მონახაზად?')){session.m=validate(r.body);draw()}});root.append(box);}));
   return;
  }
  if(api.renderInline&&session.advanced)button(root,'← ვიზუალური რედაქტირება',()=>{session.advanced=false;draw()});
  const loc=node('div','gcCard'),isNational=m.path[2]==='ეროვნულები';root.append(loc);
  const known=api.paths?.()||[],exact=JSON.stringify(m.path);
  const opts=[['custom','სხვა განთავსება'],...known.map(p=>[JSON.stringify(p),api.pathLabel(p)])];if(!opts.some(([v])=>v===exact))opts.push([exact,api.pathLabel(m.path)]);
  selectField(loc,'განთავსება',opts,exact,v=>{if(v==='custom')return;const old=m.id;m.path=JSON.parse(v);m.id=slotId(m.path,m.mode,m.number)||(!old.startsWith('national-')?old:newId());if(m.id!==old)session.revision=rowFor(m.id)?.revision||0;draw();});
  if(!isNational)textField(loc,'კატეგორიის გზა ( › ნიშნით გამოყავი)',m.path.join(' › '),v=>{m.path=v.split('›').map(x=>x.trim());});
  else{selectField(loc,'რეჟიმი',[['full','სრული თეორია'],['short','მოკლე თეორია'],['review','სწრაფი გამეორება']],m.mode,v=>{m.mode=v;const old=m.id;m.id=slotId(m.path,m.mode,m.number);if(m.id!==old)session.revision=rowFor(m.id)?.revision||0;draw()});}
  textField(loc,'ქვეთავის ნომერი (არასავალდებულო)',m.number,v=>{m.number=v;const old=m.id;m.id=slotId(m.path,m.mode,m.number)||old;if(m.id!==old)session.revision=rowFor(m.id)?.revision||0;});
  textField(loc,'სათაური',m.title,v=>m.title=v);
  for(const [i,b] of m.blocks.entries()){
   const card=node('div','gcCard'),head=node('div','gcRow');card.append(head);head.append(node('strong','',TYPES[b.type]));
   button(head,'↑',()=>{if(i>0){[m.blocks[i-1],m.blocks[i]]=[m.blocks[i],m.blocks[i-1]];draw()}}).setAttribute('aria-label','ზემოთ გადატანა');
   button(head,'↓',()=>{if(i<m.blocks.length-1){[m.blocks[i+1],m.blocks[i]]=[m.blocks[i],m.blocks[i+1]];draw()}}).setAttribute('aria-label','ქვემოთ გადატანა');
   button(head,'✕',()=>{if(confirm('წაიშალოს ეს ბლოკი მონახაზიდან?')){m.blocks.splice(i,1);draw()}}).setAttribute('aria-label','ბლოკის წაშლა');
   if(!m.layout&&b.type==='text')button(head,'ამოცანად მონიშვნა',()=>{b.type='exercise';b.kind='open';b.solution='';draw()});
   if(b.type==='exercise'){
    selectField(card,'ამოცანის სახე',[['open','ღია ამოცანა'],['choice','არჩევითი პასუხები'],['input','ჩასაწერი პასუხი']],b.kind||'open',v=>{b.kind=v;b.options??=['',''];b.correct??=0;b.accepted??=[''];draw()});
    if(b.kind==='choice'){textField(card,'პასუხები (თითო ახალ ხაზზე)',(b.options||[]).join('\n'),v=>b.options=v.split('\n'),true);textField(card,'სწორი პასუხის ნომერი',String((b.correct??0)+1),v=>b.correct=Number(v)-1);}
    if(b.kind==='input')textField(card,'მისაღები პასუხები (თითო ახალ ხაზზე)',(b.accepted||[]).join('\n'),v=>b.accepted=v.split('\n').filter(Boolean),true);
    textField(card,'ამოხსნა / ახსნა',b.solution||'',v=>b.solution=v,true);
    const f=node('input');f.type='file';f.accept='image/png,image/jpeg,image/webp';f.setAttribute('aria-label','ამოცანის სურათი');f.onchange=guarded(async()=>{b.src=await readImage(f.files[0]);draw()});card.append(f);
    if(b.src){const img=node('img','gcThumb');img.src=b.src;img.alt='';card.append(img);button(card,'სურათის ამოღება',()=>{delete b.src;draw()});}
   }
   if(b.type==='details')textField(card,'გასაშლელი სათაური',b.title,v=>b.title=v);
   textField(card,b.type==='image'?'სურათის აღწერა':b.type==='table'?'ცხრილი — სვეტები | ნიშნით, რიგები ახალ ხაზზე':'შინაარსი',b.text,v=>b.text=v,true);
   if(b.type==='image'){if(imageOk(b.src)){const img=node('img','gcThumb');img.src=b.src;img.alt=b.text||'სურათი';card.append(img);}const f=node('input');f.type='file';f.accept='image/png,image/jpeg,image/webp';f.setAttribute('aria-label','სურათის ატვირთვა');f.onchange=guarded(async()=>{b.src=await readImage(f.files[0]);draw()});card.append(f);}
   if(b.type==='link'||b.type==='video')textField(card,'HTTPS ბმული',b.url,v=>b.url=v);
   if(b.type==='venn')for(const k of ['a','b'])textField(card,k.toUpperCase()+' — ელემენტები მძიმით',b[k].join(', '),v=>b[k]=v.split(',').map(x=>x.trim()).filter(Boolean));
   const opt=node('div','gcCheck'),check=node('input');check.type='checkbox';check.checked=b.stream;check.setAttribute('aria-label','სტრიმში გამოჩენა');check.onchange=()=>b.stream=check.checked;opt.append(check,node('span','','სტრიმშიც გამოჩნდეს'));card.append(opt);root.append(card);
  }
  const bar=node('div','gcRow');root.append(bar);let kind='text';selectField(bar,'ახალი ბლოკი',Object.entries(TYPES),kind,v=>kind=v);button(bar,'＋ დამატება',()=>{const b={id:newId(),type:kind,text:'',stream:false};if(kind==='exercise'){b.kind='open';b.solution=''}if(kind==='details')b.title='';if(kind==='link'||kind==='video')b.url='';if(kind==='image')b.src='';if(kind==='venn'){b.a=['1','2','3'];b.b=['3','4','5'];}m.blocks.push(b);draw()});
  const actions=node('div','gcRow gcEditorActions');root.append(actions);
  button(actions,'შენახვა',guarded(async()=>{session.m=validate(m);session.revision=await saveDraft(session.m,session.revision);await loadDrafts();draw();status('მონახაზი შენახულია.');}));
  button(actions,'წინასწარი ნახვა',()=>{try{session.m=validate(m);config?.validateDestination?.(session.m);session.preview=true;draw()}catch(e){status(e.message,'error')}},'gcPrimary');
  button(actions,'ექსპორტი .gefre',()=>{try{download(m)}catch(e){status(e.message,'error')}});
  if(session.revision)button(root,'მონახაზის წაშლა',guarded(async()=>{if(!confirm('წაიშალოს მონახაზი? გამოქვეყნებული მასალა უცვლელი დარჩება.'))return;await deleteDraft(m.id,session.revision);reset();status('მონახაზი წაიშალა.');}));
  if(publishedRow(m.id))button(root,'ვერსიების ისტორია',guarded(async()=>{const {data,error}=await db().from('gefre_material_history').select('revision,body').eq('id',m.id).order('revision',{ascending:false});if(error)throw error;const box=node('div','gcCard');box.append(node('h3','','ადრინდელი ვერსიები'));for(const r of data||[])button(box,'v'+r.revision+' · '+r.body.title,()=>{if(confirm('აღადგინო ეს ვერსია მონახაზად?'))begin(validate(r.body),rowFor(m.id)?.revision||0)});if(!data?.length)box.append(node('p','gcMuted','წინა ვერსია ჯერ არ არსებობს.'));root.append(box);}));
 }
 draw();(async()=>{try{const ok=await refresh(true);if(!sameOwner())return;await loadDrafts();initialPending=false;if(alive()&&!session)renderShelves();if(!ok&&sameOwner())status(errorText,'error');archive=await deletedRows();if(alive()&&!session)renderShelves()}
 catch(e){initialPending=false;if(sameOwner()){if(!session)renderShelves();status('ბაზის შემოწმება ვერ დასრულდა: '+(e.message||e.details||'დაკვშირების შეცდომა')+'. ფაილის გახსნა მაინც შეგიძლია.','error')}}})();
}
function clearEditor(){activeEditor=null;draftRows=[];}
global.GeFReContent={validate,make,slotId,renderMaterial,renderBlock,list,get,matching,connect,refresh,isLoaded:()=>loaded,showAdmin,startEdit,clearEditor,importFile,parsePackage,excerpts,makeExcerpt,publishExcerpt,readImage,MAX,TYPES};
if(typeof module!=='undefined')module.exports=global.GeFReContent;
})(typeof window!=='undefined'?window:globalThis);
