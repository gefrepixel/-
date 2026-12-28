const assert=require('node:assert/strict'),fs=require('node:fs');
class E{
 constructor(t='div'){this.tagName=t.toUpperCase();this.children=[];this.dataset={};this.attrs={};this.hidden=false;this.listeners={};this.text='';this.value='';this.parent=null}
 get isConnected(){return this===document.body||!!this.parent?.isConnected}
 set textContent(v){this.text=String(v);this.replaceChildren()}
 get textContent(){return this.text+this.children.map(e=>e.textContent).join('')}
 append(...args){for(const el of args){el.remove();this.children.push(el);el.parent=this}}
 replaceChildren(...args){this.children.forEach(e=>e.parent=null);this.children=[];this.append(...args)}
 insertBefore(a,b){this.children.splice(this.children.indexOf(b),0,a);a.parent=this}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(e=>e!==this);this.parent=null}}
 setAttribute(k,v){this.attrs[k]=String(v)}
 addEventListener(k,v){this.listeners[k]=v}
 showModal(){this.open=true}
 close(){this.open=false;this.listeners.close?.()}
 querySelectorAll(q){const ok=e=>q.startsWith('.')?e.className?.split(' ').includes(q.slice(1)):e.tagName===q.toUpperCase();return this.children.flatMap(e=>[...(ok(e)?[e]:[]),...e.querySelectorAll(q)])}
 querySelector(q){return this.querySelectorAll(q)[0]}
 click(){if(!this.disabled)return this.onclick?.()}
}
global.document={body:new E('body'),createElement:t=>new E(t)};
const fb=require('./academy-feedback.js');
let actor='student',admin=false,rows=[],rpcCount=0,broken=false;
const now='2026-12-26T12:00:00Z';
const ref={key:'national-algebra-01-full-1-1',title:'1.1. სიმრავლის საჭიროება',path:'მათემატიკა › სიმრავლეები'};
const db={
 from(table){
  let filters={};
  return {
   select(){return this},order(){return this},eq(k,v){filters[k]=v;return this},
   async maybeSingle(){if(broken)return {error:{message:'offline'}};return {data:rows.find(r=>r.user_id===actor&&Object.entries(filters).every(([k,v])=>r[k]===v))||null}},
   async range(a,b){let found=rows.filter(r=>(admin||r.user_id===actor)&&Object.entries(filters).every(([k,v])=>r[k]===v));return {data:found.slice(a,b+1),count:found.length}},
   async upsert(payload){assert.equal(table,'gefre_feedback_replies');if(!admin)return {error:{message:'not allowed'}};rows.find(r=>r.id===payload.feedback_id).gefre_feedback_replies={reply:payload.reply,updated_at:now};return {data:null}}
  }
 },
 async rpc(name,p={}){if(name==='gefre_feedback_summary'){assert(admin);return {data:rows.map(r=>({lesson_key:r.lesson_key,lesson_title:r.lesson_title,total:1,average:r.rating,low:r.rating<=2?1:0}))}}
  assert.equal(name,'gefre_submit_feedback');rpcCount++;if(broken)return {error:{message:'offline'}};
  assert(actor);let row=rows.find(r=>r.user_id===actor&&r.lesson_key===p.p_key);
  if(!row){row={id:'id'+rows.length,user_id:actor,lesson_key:p.p_key};rows.push(row)}
  Object.assign(row,{lesson_title:p.p_title,lesson_path:p.p_path,rating:p.p_rating,message:p.p_message,updated_at:now});
  return {data:row.id}
 }
};
const tick=()=>new Promise(r=>setImmediate(r));
const byButton=(p,t)=>p.querySelectorAll('button').find(e=>e.textContent===t);
const d=()=>document.body.querySelector('dialog');
fb.connect({owner:()=>actor,admin:()=>admin,client:()=>db,login:()=>{}});
(async()=>{
 assert(fb.validateRating(1,'test'));assert(!fb.validateRating(6,''));assert(!fb.validateRating(1,'a'.repeat(3001)));
 fb.open(ref);await tick();assert(d().querySelector('.gfPrimary').disabled);d().querySelectorAll('.gfScore')[0].click();
 d().querySelector('textarea').value='<img onerror=alert(1)> ვერ გავიგე';
 await d().querySelector('.gfPrimary').click();assert.equal(rows.length,1);assert.equal(rows[0].rating,1);assert(d().textContent.includes('მადლობა'));
 fb.close();fb.open(ref);await tick();assert.equal(d().querySelector('textarea').value,rows[0].message);assert.equal(d().querySelectorAll('.gfScore')[0].attrs['aria-pressed'],'true');
 d().querySelectorAll('.gfScore')[4].click();await d().querySelector('.gfPrimary').click();assert.equal(rows.length,1);assert.equal(rows[0].rating,5);
 fb.close();fb.open({...ref,key:'national-algebra-01-full-1-2'});await tick();assert.equal(d().querySelector('textarea').value||'','');assert(d().querySelector('.gfPrimary').disabled);fb.close();
 actor='other';fb.open(ref);await tick();assert.equal(d().querySelector('textarea').value||'','');fb.close();
 actor=null;fb.open(ref);assert(d().textContent.includes('ანგარიშში შესვლა'));fb.close();
 actor='admin';admin=true;let root=new E;document.body.append(root);fb.show(root,true);await tick();assert(root.textContent.includes('1 შეფასება'));assert(root.textContent.includes('<img onerror=alert(1)>'));root.querySelector('textarea').value='გავაუმჯობესებთ!';
 await byButton(root,'პასუხის გაგზავნა').click();assert.equal(rows[0].gefre_feedback_replies.reply,'გავაუმჯობესებთ!');
 actor='student';admin=false;root.remove();root=new E;document.body.append(root);fb.show(root,false);await tick();assert(root.textContent.includes('გავაუმჯობესებთ!'));assert(!byButton(root,'პასუხის გაგზავნა'));root.remove();
 actor='other';fb.open(ref);await tick();d().querySelectorAll('.gfScore')[3].click();broken=true;await d().querySelector('.gfPrimary').click();assert(!d().textContent.includes('მადლობა'));assert.equal(rows.length,1);assert(!d().querySelector('.gfPrimary').disabled);
 actor=null;fb.authChanged();assert(!fb.opened);
 const sql=fs.readFileSync('GeFRe-Feedback.sql','utf8');assert.equal((sql.match(/enable row level security/g)||[]).length,2);assert(!/security definer/i.test(sql));assert(sql.includes('unique(user_id,lesson_key)'));assert(sql.includes('reply_insert'));assert(sql.includes('grant update(lesson_title,lesson_path,rating,message)'));
 const source=fs.readFileSync('lessons.js','utf8');for(const s of ['national-algebra-01-full-','feedbackMaterialRef(m)','trig-slide-','feedbackAdmin','feedbackMine','legacySlideId(l,i)'])assert(source.includes(s));
 assert(fs.readFileSync('sw.js','utf8').includes('academy-feedback.js?v=academy-1.1'));
 console.log('PASS • one rating per account and subsection, update, input validation, failed send, guest gate, account isolation, admin reply, student inbox, source and migration guards (mock database/DOM).');
})().catch(e=>{console.error(e);process.exitCode=1})
