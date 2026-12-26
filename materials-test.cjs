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
 get offsetHeight(){if(this.hidden)return 0;if(this.classList.contains('gcPostBody'))return Math.min((this.textContent.length>200?650:80),this.style.maxHeight?parseInt(this.style.maxHeight):Infinity);if(this.classList.contains('gcPost'))return 160+this.querySelector('.gcPostBody').offsetHeight;return 30+this.children.reduce((n,c)=>n+c.offsetHeight,0)}
 get scrollHeight(){if(this.classList.contains('gcPostBody'))return this.textContent.length>200?650:80;return this.children.reduce((n,c)=>n+c.offsetHeight,0)}
 getBoundingClientRect(){let top=0;if(this.classList.contains('gcPost')){for(const x of this.parent.children){if(x===this)break;top+=x.offsetHeight}top-=this.parent.parent.scrollTop}return {top,bottom:top+this.offsetHeight}}
 click(){return this.onclick?.()}
}
global.document={body:new E('body'),createElement:t=>new E(t)};
global.localStorage={m:new Map(),getItem(k){return this.m.get(k)||null},setItem(k,v){this.m.set(k,v)}};
global.confirm=()=>true;
const parent=new E;document.body.append(parent);
content.renderMaterial(clean,parent);assert.equal(parent.children.length,4);
assert.ok(parent.textContent.includes('საცდელი სათაური'));
let opened=null;const items=Array.from({length:12},(_,i)=>({id:'p'+i,path:[i<8?'a':'b'],label:'მათემატიკა',title:'Post '+i,topic:'Theme',blocks:[{id:'t',type:'text',text:i===0?'Long text '.repeat(80):'Short text',stream:true}],open(){opened=i}}));
assert.equal(stream.prioritize(items,['b'])[0].id,'p8');
const scroller=new E;document.body.append(scroller);
let session=stream.mount(scroller,items,{owner:'reader',scope:[]});
assert.equal(scroller.querySelectorAll('.gcPost').length,8);
const first=scroller.querySelectorAll('.gcPost')[0],second=scroller.querySelectorAll('.gcPost')[1];
assert.equal(first.querySelector('.gcMore').hidden,false);
assert.equal(second.querySelector('.gcMore').hidden,true);
assert.equal(first.querySelector('.gcPostBody').inert,true);
first.querySelector('.gcMore').click();assert.equal(first.querySelector('.gcMore').attrs['aria-expanded'],'true');
first.querySelector('.gcMore').click();assert.equal(first.querySelector('.gcMore').attrs['aria-expanded'],'false');
scroller.scrollTop=330;first.querySelector('.gcTopicLink').click();assert.equal(opened,0);
session.dispose();scroller.replaceChildren();scroller.scrollTop=0;
session=stream.mount(scroller,items,{owner:'reader',scope:[]});assert.equal(scroller.scrollTop,330);
scroller.querySelectorAll('.gcPost')[1].querySelector('.gcPostSave').click();assert(stream.bookmarks('reader').has('p1'));assert.equal(stream.bookmarks('other').size,0);
scroller.scrollTop=10000;scroller.events.scroll();assert.equal(scroller.querySelectorAll('.gcPost').length,12);session.dispose();
const sql=fs.readFileSync('GeFRe-Materials.sql','utf8');
assert.ok(sql.includes('enable row level security'));assert.ok(!/security definer/i.test(sql.replace(/--[^\n]*/g,'')));assert.ok(sql.includes('gefre_material_admin()'));assert.ok(sql.includes('gefre_material_history'));assert.ok(sql.includes('pg_advisory_xact_lock'));
(async()=>{
 assert.deepEqual(await content.importFile({name:'x.gefre',size:350,text:async()=>JSON.stringify(sample)}),clean);
 await assert.rejects(content.importFile({name:'x.js',size:10,text:async()=>JSON.stringify(sample)}));
 const rows={gefre_materials:[],gefre_material_drafts:[],gefre_material_history:[]};let owner='admin',admin=true,revision=0;
 const db={from:t=>({select:()=>({order:async()=>({data:rows[t],error:null})})}),rpc:async(name,args)=>{
   if(!admin)return {error:{message:'Denied'}};
   if(name==='gefre_save_draft'){const old=rows.gefre_material_drafts.find(x=>x.id===args.p_body.id);if((old?.revision||0)!==args.p_expected)return {error:{message:'Conflict'}};const r={id:args.p_body.id,body:args.p_body,revision:++revision};rows.gefre_material_drafts=[r];return {data:r.revision}}
   if(name==='gefre_publish_draft'){const r=rows.gefre_material_drafts.find(x=>x.id===args.p_id);if(r?.revision!==args.p_expected)return {error:{message:'Conflict'}};rows.gefre_materials=[{...r,revision:1}];rows.gefre_material_drafts=[];return {data:1}}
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
 admin=false;const guest=new E;document.body.append(guest);content.showAdmin(guest,{});assert.ok(guest.textContent.includes('მხოლოდ ადმინისტრატორისთვისაა'));
 console.log('PASS • .gefre validation/import, safe block types, feed expansion, progressive loading, read-position restoration, account bookmarks, mocked admin draft/publication, guest restriction');
})().catch(e=>{console.error(e);process.exitCode=1});
