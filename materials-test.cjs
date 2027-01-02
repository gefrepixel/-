const assert=require('node:assert/strict'),fs=require('fs');
const content=require('./academy-content.js'),stream=require('./academy-stream.js');
const sample=JSON.parse(fs.readFileSync('GeFRe-Demo.gefre','utf8'));
const clean=content.validate(sample);
assert.equal(clean.blocks.length,4);
assert.equal(content.slotId(['ზუსტი მეცნიერებები','მათემატიკა','ეროვნულები','algebra-01'],'full','1.3'),'national-algebra-01-full-1-3');
assert.throws(()=>content.validate({...sample,blocks:[{id:'bad',type:'html',text:'<script>alert(1)</script>',stream:true}]}));
assert.throws(()=>content.validate({...sample,blocks:[{id:'bad',type:'image',text:'',src:'data:image/svg+xml;base64,AAAA',stream:true}]}));
assert.throws(()=>content.validate({...sample,blocks:[{id:'bad',type:'link',text:'link',url:'javascript:alert(1)',stream:true}]}));
assert.throws(()=>content.validate({...sample,blocks:[sample.blocks[0],sample.blocks[0]]}));
assert.throws(()=>content.validate({...sample,path:['ზუსტი მეცნიერებები','მათემატიკა','ეროვნულები','algebra-01'],number:'1.3'}));
assert.equal(content.validate({...sample,path:['ჰუმანიტარული','ისტორია']}).path[1],'History');
// Minimal DOM for block/editor and feed logic; not a visual browser.
class E {
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.style={};this.attrs={};this.events={};this.parent=null;this._text='';this.scrollTop=0;this.clientHeight=500;this.className='';this.hidden=false;this.classList={add:c=>{if(!this.className.split(' ').includes(c))this.className+=' '+c},remove:c=>this.className=this.className.split(' ').filter(x=>x!==c).join(''),contains:c=>this.className.split(' ').includes(c)};}
 get isConnected(){return this===document.body||!!this.parent?.isConnected}
 set textContent(t){this._text=String(t??'');this.children=[]}
 get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 append(...args){for(const el of args){el.parent=this;this.children.push(el)}}
 insertBefore(el,before){el.parent=this;this.children.splice(this.children.indexOf(before),0,el)}
 replaceChildren(...args){this.children.forEach(c=>c.parent=null);this.children=[];this._text='';this.append(...args)}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(c=>c!==this);this.parent=null}}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]}
 addEventListener(k,f){this.events[k]=f}
 removeEventListener(k,f){if(this.events[k]===f)delete this.events[k]}
 querySelectorAll(sel){const match=e=>sel.startsWith('.')?e.classList.contains(sel.slice(1)):e.tagName.toLowerCase()===sel;return this.children.flatMap(c=>[...(match(c)?[c]:[]),...c.querySelectorAll(sel)])}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}
 get offsetHeight(){if(this.hidden)return 0;if(this.style.height)return parseInt(this.style.height);if(this.classList.contains('gcPostBody'))return Math.min((this.textContent.length>200?650:80),this.style.maxHeight?parseInt(this.style.maxHeight):Infinity);if(this.classList.contains('gcPost'))return 160+(this.querySelector('.gcPostBody')?.offsetHeight||0);return 30+this.children.reduce((n,c)=>n+c.offsetHeight,0)}
 get scrollHeight(){if(this.classList.contains('gcPostBody'))return this.textContent.length>200?650:80;return this.children.reduce((n,c)=>n+c.offsetHeight,0)}
 getBoundingClientRect(){let top=0;if(this.classList.contains('gcPost')){for(const x of this.parent.children){if(x===this)break;top+=x.offsetHeight}top-=this.parent.parent.scrollTop}return {top,bottom:top+this.offsetHeight}}
 click(){return this.onclick?.()}
}
const docKeys=new Set();
global.document={body:new E('body'),createElement:t=>new E(t),addEventListener(k,fn){if(k==='keydown')docKeys.add(fn)},removeEventListener(k,fn){if(k==='keydown')docKeys.delete(fn)}};
global.localStorage={m:new Map(),getItem(k){return this.m.get(k)||null},setItem(k,v){this.m.set(k,v)}};
global.confirm=()=>true;
const parent=new E;document.body.append(parent);
content.renderMaterial(clean,parent);assert.equal(parent.children.length,4);
assert.ok(parent.textContent.includes('საცდელი სათაური'));
let opened=null;const items=Array.from({length:12},(_,i)=>({id:'p'+i,path:[i<8?'a':'b'],label:'მათემატიკა',title:'Post '+i,topic:'Theme',blocks:[{id:'t',type:'text',text:i===0?'Long text '.repeat(80):'Short text',stream:true}],open(){opened=i}}));
assert.equal(stream.prioritize(items,['b'])[0].id,'p8');
const scroller=new E;document.body.append(scroller);
const oldRandom=Math.random;Math.random=()=>0.99999;
let session=stream.mount(scroller,items,{owner:'reader',scope:[]});
assert.equal(scroller.querySelectorAll('.gcPost').length,1);
const current=()=>scroller.querySelector('.gcPost').dataset.post;
assert.equal(current(),'p0');assert.ok(scroller.querySelector('.gcPostBody').textContent.includes('Long text'));
assert.equal(scroller.querySelector('.gcPost').style.height,undefined);
scroller.scrollTop=330;
const target={closest:()=>null};
scroller.events.touchstart({touches:[{clientX:200,clientY:500}],target});
scroller.events.touchend({touches:[],changedTouches:[{clientX:195,clientY:200}]});assert.equal(current(),'p0');
scroller.events.touchstart({touches:[{clientX:280,clientY:300}],target});
scroller.events.touchend({touches:[],changedTouches:[{clientX:80,clientY:305}]});assert.equal(current(),'p1');
scroller.events.touchstart({touches:[{clientX:80,clientY:300}],target});
scroller.events.touchend({touches:[],changedTouches:[{clientX:280,clientY:300}]});assert.equal(current(),'p0');assert.equal(scroller.scrollTop,330);
scroller.querySelector('.gcTopicLink').click();assert.equal(opened,0);
scroller.querySelector('.gcPostSave').click();assert(stream.bookmarks('reader').has('p0'));assert.equal(stream.bookmarks('other').size,0);
session.dispose();scroller.replaceChildren();scroller.scrollTop=0;
session=stream.mount(scroller,items,{owner:'reader',scope:[],resume:true});assert.equal(current(),'p0');assert.equal(scroller.scrollTop,330);
assert.equal(docKeys.size,1);
const press=(key,extra={})=>{let prevented=false;for(const f of [...docKeys])f({key,target:{closest:()=>null},preventDefault(){prevented=true},...extra});return prevented};
assert(!press('ArrowDown'));assert(!press('ArrowUp'));assert.equal(current(),'p0');
assert(!press('ArrowRight',{target:{isContentEditable:true}}));assert.equal(current(),'p0');
scroller._gefreReadingOffset=170;scroller.scrollTop=160;session.save();
assert(press('ArrowRight'));assert.equal(current(),'p1');assert.equal(scroller.scrollTop,0);
scroller.scrollTop=90;assert(press('ArrowLeft'));assert.equal(current(),'p0');assert.equal(scroller.scrollTop,160);
assert(press('ArrowRight',{repeat:true}));assert.equal(current(),'p0');
assert(press('ArrowRight'));assert.equal(current(),'p1');assert.equal(scroller.scrollTop,90);
scroller.scrollTop+=scroller._gefreReadingOffset;scroller._gefreReadingOffset=0;session.save();
session.dispose();assert.equal(docKeys.size,0);scroller.replaceChildren();scroller.scrollTop=0;
session=stream.mount(scroller,items,{owner:'reader',scope:[],resume:true});assert.equal(current(),'p1');assert.equal(scroller.scrollTop,260);
session.dispose();assert.equal(docKeys.size,0);Math.random=oldRandom;
assert.deepEqual(new Set(stream.shuffle(items,()=>0).map(p=>p.id)),new Set(items.map(p=>p.id)));
assert.notDeepEqual(stream.shuffle(items,()=>0).map(p=>p.id),items.map(p=>p.id));
const crop=require('./academy-excerpts.js');
assert.deepEqual(crop.selectionFor({x:0,y:5,w:80,h:25},[{id:'p',x:0,y:0,w:100,h:20},{id:'photo',x:0,y:20,w:100,h:80},{id:'next',x:0,y:100,w:100,h:30}]),['p','photo']);

// Tapping the actual displayed paragraph opens one editable value (not its text-node fragments).
const inline=global.GeFReInline,paragraph=new E('p'),inlineHost=new E;document.body.append(inlineHost);inlineHost.append(paragraph);paragraph.textContent='მთლიანი აბზაცი';
paragraph.after=e=>inlineHost.append(e);
const originalCreate=document.createElement;document.createElement=t=>{const el=originalCreate(t);el.focus=()=>{el.focused=true};el.blur=()=>el.onblur?.();return el};
let edited='';const inlineState=inline.text(paragraph,paragraph.textContent,v=>edited=v,'აბზაცი',(el,v)=>el.textContent=v);
paragraph.events.click({preventDefault(){},stopPropagation(){}});
const textarea=inlineHost.querySelector('textarea');assert(textarea.focused);assert.equal(textarea.value,'მთლიანი აბზაცი');textarea.value='ახალი სრული აბზაცი';textarea.oninput();assert.equal(edited,textarea.value);textarea.blur();assert.equal(paragraph.textContent,'ახალი სრული აბზაცი');assert.equal(inlineState.value,paragraph.textContent);assert(!paragraph.hidden);document.createElement=originalCreate;
const cycle=new E;document.body.append(cycle);const cs=stream.mount(cycle,items.slice(0,2),{owner:'cycle'});
cs.go(1);cycle.querySelectorAll('button').find(b=>b.textContent.includes('შემთხვევითი რიგით')).click();assert.equal(cycle.querySelector('.gcStreamCounter').textContent,'1 / 2');cs.dispose();
console.log('PASS • click-to-edit full paragraph and next randomized cycle');
console.log('PASS • random deck, vertical scroll, left/right swipe, exact resume, bookmarks, whole-block rectangle selection');
const sql=fs.readFileSync('GeFRe-Materials.sql','utf8');
assert.ok(sql.includes('enable row level security'));assert.ok(!/security definer/i.test(sql.replace(/--[^\n]*/g,'')));assert.ok(sql.includes('gefre_material_admin()'));assert.ok(sql.includes('gefre_material_history'));assert.ok(sql.includes('pg_advisory_xact_lock'));
(async()=>{
 assert.deepEqual(await content.importFile({name:'x.gefre',size:350,text:async()=>JSON.stringify(sample)}),clean);
 await assert.rejects(content.importFile({name:'x.js',size:10,text:async()=>JSON.stringify(sample)}));
 const rows={gefre_materials:[],gefre_material_drafts:[],gefre_material_history:[]};let owner='admin',admin=true,revision=0;
 const db={from:t=>{let filters=[];const match=x=>filters.every(([k,v])=>x[k]===v);
 const select={order:async()=>({data:rows[t].filter(match),error:null}),eq(k,v){filters.push([k,v]);return this},limit:async n=>({data:rows[t].filter(match).slice(0,n),error:null})};
 const del={eq(k,v){filters.push([k,v]);return this},async select(){if(!admin)return {error:{message:'Denied'}};const removed=rows[t].filter(match);rows[t]=rows[t].filter(x=>!match(x));return {data:removed}}};
 return {select:()=>select,delete:()=>del}
 },rpc:async(name,args)=>{
   if(!admin)return {error:{message:'Denied'}};
   if(name==='gefre_save_draft'){const old=rows.gefre_material_drafts.find(x=>x.id===args.p_body.id);if((old?.revision||0)!==args.p_expected)return {error:{message:'Conflict'}};const r={id:args.p_body.id,body:args.p_body,revision:++revision};rows.gefre_material_drafts=[...rows.gefre_material_drafts.filter(x=>x.id!==r.id),r];return {data:r.revision}}
   if(name==='gefre_publish_draft'){const r=rows.gefre_material_drafts.find(x=>x.id===args.p_id);if(r?.revision!==args.p_expected)return {error:{message:'Conflict'}};const old=rows.gefre_materials.find(x=>x.id===r.id);if(old)rows.gefre_material_history.push(old);const rev=1+Math.max(0,...rows.gefre_material_history.filter(x=>x.id===r.id).map(x=>x.revision));rows.gefre_materials=[{...r,revision:rev},...rows.gefre_materials.filter(x=>x.id!==r.id)];rows.gefre_material_drafts=rows.gefre_material_drafts.filter(x=>x.id!==r.id);return {data:rev}}
   if(name==='gefre_delete_published'){const r=rows.gefre_materials.find(x=>x.id===args.p_id);if(r?.revision!==args.p_expected)return {error:{message:'Conflict'}};rows.gefre_material_history.push(r);rows.gefre_materials=rows.gefre_materials.filter(x=>x.id!==r.id);return {data:null}}
   if(name==='gefre_list_deleted_materials'){const latest=new Map;for(const x of rows.gefre_material_history)if(!rows.gefre_materials.some(y=>y.id===x.id)&&(!latest.has(x.id)||latest.get(x.id).revision<x.revision))latest.set(x.id,x);return {data:[...latest.values()].map(x=>({id:x.id,revision:x.revision,title:x.body.title,number:x.body.number}))}}
 }};
 content.connect({client:()=>db,admin:()=>admin,owner:()=>owner,validateDestination:()=>{}});
 const el=new E;document.body.append(el);content.showAdmin(el,{defaultPath:()=>sample.path,paths:()=>[sample.path],pathLabel:p=>p.join(' › '),label:x=>x});
 await new Promise(r=>setImmediate(r));
 const find=(text)=>el.querySelectorAll('button').find(x=>x.textContent===text);
 find('＋ ახალი მასალა').click();
 const title=el.querySelectorAll('input').find(x=>x.attrs['aria-label']==='სათაური');title.value='სატესტო გამოქვეყნება';title.oninput();
 const body=el.querySelectorAll('textarea')[0];body.value='ახალი ტექსტი';body.oninput();
 find('წინასწარი ნახვა').click();assert.ok(el.textContent.includes('ახალი ტექსტი'));
 await find('გამოქვეყნება').click();
 assert.equal(content.list()[0].title,'სატესტო გამოქვეყნება');assert.equal(content.list()[0].blocks[0].text,'ახალი ტექსტი');assert.equal(rows.gefre_material_drafts.length,0);
 // Regression: keep the native file picker mounted through background loading;
 // decoding a selected file never waits for the database.
 let releaseDrafts, requestedDrafts=false;
 const pendingDrafts=new Promise(resolve=>{releaseDrafts=resolve});
 const delayedDb={...db,from:t=>t==='gefre_material_drafts'?{select:()=>({order:()=>{requestedDrafts=true;return pendingDrafts;}})}:db.from(t)};
 content.connect({client:()=>delayedDb,admin:()=>admin,owner:()=>owner,validateDestination:()=>{}});
 const importer=new E;document.body.append(importer);
 const api={defaultPath:()=>sample.path,paths:()=>[sample.path],pathLabel:p=>p.join(' › '),label:x=>x};
 content.showAdmin(importer,api);
 const chooser=importer.querySelector('.gcFile');assert(chooser);assert.equal(chooser.type,'file');
 await new Promise(r=>setImmediate(r));assert(requestedDrafts);
 chooser.files=[{name:'broken.gefre',size:30,text:async()=>'{invalid'}];
 await chooser.onchange();assert.equal(importer.querySelector('.gcStatus').dataset.kind,'error');
 chooser.files=[{name:'sample.gefre.json',size:350,text:async()=>String.fromCharCode(0xfeff)+JSON.stringify(sample)}];
 await chooser.onchange();
 assert.equal(importer.querySelectorAll('input').find(x=>x.attrs['aria-label']==='სათაური').value,sample.title);
 assert.ok(importer.querySelector('.gcStatus').textContent.includes('sample.gefre.json'));
 releaseDrafts({data:[],error:null});await new Promise(r=>setImmediate(r));
 assert.equal(importer.querySelectorAll('input').find(x=>x.attrs['aria-label']==='სათაური').value,sample.title);
 importer.querySelectorAll('button').find(x=>x.textContent==='← მასალების სია').click();
 const secondImporter=new E;document.body.append(secondImporter);
 content.showAdmin(secondImporter,api);const stillMounted=secondImporter.querySelector('.gcFile');
 await new Promise(r=>setImmediate(r));
 assert.equal(secondImporter.querySelector('.gcFile'),stillMounted);assert(stillMounted.isConnected);
 secondImporter.querySelector('.gcPaste').value=JSON.stringify(sample);
 secondImporter.querySelectorAll('button').find(x=>x.textContent==='ტექსტის გახსნა').click();
 assert.equal(secondImporter.querySelectorAll('input').find(x=>x.attrs['aria-label']==='სათაური').value,sample.title);
 secondImporter.querySelectorAll('button').find(x=>x.textContent==='← მასალების სია').click();
 console.log('PASS • real admin input onchange, parse errors, BOM, immediate editor before DB, stable picker, text fallback');
 // Direct edit of an existing published item (not an accidental duplicate).
 content.connect({client:()=>db,admin:()=>admin,owner:()=>owner,validateDestination:()=>{}});
 let backCount=0;
 await content.startEdit(content.list()[0],()=>backCount++);
 const direct=new E;document.body.append(direct);content.showAdmin(direct,api);
 const t=direct.querySelectorAll('input').find(x=>x.attrs['aria-label']==='სათაური');
 assert.equal(t.value,'სატესტო გამოქვეყნება');t.value='შესწორებული სათაური';t.oninput();
 direct.querySelectorAll('button').find(x=>x.textContent==='წინასწარი ნახვა').click();
 await direct.querySelectorAll('button').find(x=>x.textContent==='გამოქვეყნება').click();
 assert.equal(content.list()[0].title,'შესწორებული სათაური');assert.equal(backCount,1);
 // Legacy override is a separate validated layout record, never a new feed material.
 const patch={format:'gefre-material',version:1,id:'national-algebra-01-full-1-1',path:['ზუსტი მეცნიერებები','მათემატიკა','ეროვნულები','algebra-01'],title:'სიმრავლის საჭიროება',number:'1.1',mode:'full',layout:'sets-original-v1',blocks:[{id:'layout',type:'text',text:'sets-original-v1',stream:false}]};
 assert.equal(content.validate(patch).layout,patch.layout);
 assert.throws(()=>content.validate({...patch,number:'1.2'}));
 assert.throws(()=>content.validate({...patch,blocks:[{...patch.blocks[0],stream:true}]}));
 const customApi={...api,legacyFields:()=>[{id:'c0-t0',type:'text',label:'ტექსტი',source:'საწყისი',group:'პირველი ნაწილი'}],previewLegacy:(m,p)=>{const e=new E('p');e.textContent=m.blocks.find(b=>b.id==='c0-t0')?.text||'საწყისი';p.append(e)}};
 await content.startEdit(patch,()=>backCount++);
 const legacy=new E;document.body.append(legacy);content.showAdmin(legacy,customApi);
 assert.ok(legacy.textContent.includes('პირველი ნაწილი'));
 const lt=legacy.querySelector('textarea');assert.equal(lt.value,'საწყისი');lt.value='ახალი ტექსტი';lt.oninput();
 legacy.querySelectorAll('button').find(x=>x.textContent==='წინასწარი ნახვა').click();assert.ok(legacy.textContent.includes('ახალი ტექსტი'));
 await legacy.querySelectorAll('button').find(x=>x.textContent==='გამოქვეყნება').click();
 assert.equal(content.get(patch.id).blocks.find(b=>b.id==='c0-t0').text,'ახალი ტექსტი');assert(!content.list().some(m=>m.id===patch.id));assert.equal(backCount,2);
 // Admin-only feed edit control and exact next-post navigation.
 let edits=0;const editPosts=items.slice(0,2).map(p=>({...p,edit:()=>edits++}));
 const afeed=new E;document.body.append(afeed);const as=stream.mount(afeed,editPosts,{admin:true,owner:'administrator'});
 afeed.querySelector('.gcPostEdit').click();assert.equal(edits,1);
 assert.equal(afeed.querySelectorAll('.gcPost').length,1);as.go(1);assert.equal(afeed.querySelectorAll('.gcPost').length,1);as.dispose();
 const gfeed=new E;document.body.append(gfeed);const gs=stream.mount(gfeed,editPosts,{admin:false});assert.equal(gfeed.querySelectorAll('.gcPostEdit').length,0);gs.dispose();
 console.log('PASS • direct published edit + return, original-layout patch publish and exclusion, admin-only stream edit');
 const source={key:'sets:1.1',title:'საცდელი ამონარიდი',path:patch.path};
 const excerpt=content.makeExcerpt(source,['c0-u0','c0-u1']);
 assert.equal(content.validate(excerpt).layout,'stream-excerpt-v1');
 assert.throws(()=>content.validate({...excerpt,units:['c0-u0','c0-u0']}));
 assert.throws(()=>content.validate({...excerpt,units:[]}));
 await content.publishExcerpt(excerpt);assert.equal(content.excerpts()[0].id,excerpt.id);assert(!content.list().some(m=>m.id===excerpt.id));
 await content.publishExcerpt({...excerpt,archived:true});assert.equal(content.excerpts().length,0);
 console.log('PASS • curated excerpt publish, national source, validated unit IDs, archiving, no material duplication');
 // Management: clear latest number/version, refresh, search, draft-only delete,
 // confirm/cancel, optimistic published deletion, archive restoration.
 const testMat=content.validate(JSON.parse(fs.readFileSync('../GeFRe-Sets-2.1-Corrected.gefre','utf8')));
 rows.gefre_materials.push({id:testMat.id,revision:2,body:testMat,updated_at:'2026-12-30T00:00:00Z'});
 const draftMat={...testMat,title:'მონახაზის სათაური'};
 rows.gefre_material_drafts.push({id:testMat.id,revision:++revision,body:draftMat});
 const manage=new E;document.body.append(manage);content.showAdmin(manage,{...api,legacyMaterials:()=>[patch]});
 await new Promise(r=>setImmediate(r));
 const item=(id,kind)=>manage.querySelectorAll('.gcManageItem').find(e=>e.dataset.material===id&&e.querySelector('.gcManageMeta').textContent.includes(kind));
 const draft=item(testMat.id,'მონახაზი');assert(draft);assert(item(testMat.id,'v2'));
 assert(manage.textContent.includes('2.1. სიმრავლის განმარტება'));
 const search=manage.querySelector('.gcManageSearch');search.value='არარსებული';search.oninput();assert(!item(testMat.id,'v2'));search.value='2.1';search.oninput();assert(item(testMat.id,'v2'));search.value='';search.oninput();
 function act(card,name){return card.querySelectorAll('button').find(x=>x.textContent===name)}
 await act(item(testMat.id,'მონახაზი'),'წაშლა').click();
 assert(!rows.gefre_material_drafts.some(x=>x.id===testMat.id));assert(rows.gefre_materials.some(x=>x.id===testMat.id));
 global.confirm=()=>false;await act(item(testMat.id,'v2'),'წაშლა').click();assert(rows.gefre_materials.some(x=>x.id===testMat.id));global.confirm=()=>true;
 // Simulate another admin updating the revision before deletion.
 rows.gefre_materials.find(x=>x.id===testMat.id).revision=3;
 await act(item(testMat.id,'v2'),'წაშლა').click();assert(manage.querySelector('.gcStatus').dataset.kind==='error');assert(rows.gefre_materials.some(x=>x.id===testMat.id));
 await manage.querySelectorAll('button').find(x=>x.textContent==='განახლება').click();assert(item(testMat.id,'v3'));
 await act(item(testMat.id,'v3'),'წაშლა').click();assert(!rows.gefre_materials.some(x=>x.id===testMat.id));assert(!content.get(testMat.id));assert(rows.gefre_material_history.some(x=>x.id===testMat.id&&x.revision===3));
 const restore=manage.querySelectorAll('button').find(x=>x.textContent==='აღდგენა');assert(restore);await restore.click();
 assert(manage.querySelectorAll('input').some(x=>x.attrs['aria-label']==='სათაური'&&x.value===testMat.title));
 manage.querySelectorAll('button').find(x=>x.textContent==='წინასწარი ნახვა').click();
 await manage.querySelectorAll('button').find(x=>x.textContent==='გამოქვეყნება').click();
 assert.equal(rows.gefre_materials.find(x=>x.id===testMat.id).revision,4);assert(content.get(testMat.id));assert(item(testMat.id,'v4'));
 console.log('PASS • admin shelf search, versions, manual reload, draft-only deletion, cancellation, stale revision, archive + restore with increasing revision');
 admin=false;const guest=new E;document.body.append(guest);content.showAdmin(guest,{});assert.ok(guest.textContent.includes('მხოლოდ ადმინისტრატორისთვისაა'));
 console.log('PASS • .gefre validation/import, safe block types, horizontal feed, random deck, read-position restoration, account bookmarks, mocked admin draft/publication, guest restriction');
})().catch(e=>{console.error(e);process.exitCode=1});
