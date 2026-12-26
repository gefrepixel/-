/* GeFRe v51 — private, per-material feedback. No local fake-success writes. */
(function(global){
'use strict';
let config,dialog=null,dialogOwner=null;
const TABLE='gefre_feedback',REPLIES='gefre_feedback_replies',PAGE=20;
const LABELS=['ვერ გავიგე','ნაწილობრივ გავიგე','საშუალოდ','კარგად გავიგე','სრულად გავიგე'];
const EMOJI=['😕','🙁','😐','🙂','🤩'];
const col='id,lesson_key,lesson_title,lesson_path,rating,message,updated_at,gefre_feedback_replies(reply,updated_at)';
const node=(tag,cls='',text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const btn=(p,t,fn,cls='gfButton')=>{const b=node('button',cls,t);b.type='button';b.onclick=fn;p.append(b);return b};
const owner=()=>config?.owner?.()||null,admin=()=>!!(owner()&&config?.admin?.()),db=()=>config?.client?.();
const same=(actor,root)=>!!actor&&actor===owner()&&root.isConnected;
const status=(e,t,error=false)=>{e.textContent=t;e.dataset.error=String(error)};
const fail='კავშირი ვერ დამყარდა. შეამოწმე ინტერნეტი და უკუკავშირის ბაზის დაყენება, შემდეგ სცადე ხელახლა.';
const replyOf=r=>Array.isArray(r?.gefre_feedback_replies)?r.gefre_feedback_replies[0]:r?.gefre_feedback_replies;
const date=t=>{try{return new Date(t).toLocaleString('ka-GE')}catch{return ''}};
function connect(c){config=c}
function close(){if(dialog?.open)dialog.close();else dialog?.remove();dialog=null;dialogOwner=null;config?.nav?.()}
function authChanged(){if(dialog&&dialogOwner!==owner())close()}
function valid(ref){return ref&&typeof ref.key==='string'&&ref.key.length>0&&ref.key.length<=180&&typeof ref.title==='string'&&ref.title.trim()}
function draftRef(ref){return {p_key:ref.key,p_title:ref.title.trim().slice(0,300),p_path:String(ref.path||'').slice(0,600)}}
function validateRating(r,msg){return Number.isInteger(r)&&r>=1&&r<=5&&typeof msg==='string'&&msg.length<=3000}
function makeTrigger(parent,ref){
 if(!valid(ref))return;
 const b=btn(parent,'☆  მასალის შეფასება / უკუკავშირი',()=>open(ref),'gfTrigger');return b
}
function open(ref){
 if(!valid(ref))return;
 close();
 const actor=owner(),d=node('dialog','gfDialog');dialog=d;dialogOwner=actor;
 d.setAttribute('aria-label','მასალის შეფასება');
 d.addEventListener('close',()=>{d.remove();if(dialog===d){dialog=null;dialogOwner=null;config?.nav?.()}});
 d.addEventListener('keydown',e=>e.stopPropagation());
 const top=node('header','gfTop');top.append(node('h2','','უკუკავშირი'));btn(top,'×',()=>d.close(),'gfClose');
 const content=node('div','gfBody');content.append(node('p','gfSub',[ref.path,ref.title].filter(Boolean).join(' › ')));
 d.append(top,content);document.body.append(d);d.showModal();config?.nav?.();
 if(!actor){
  content.append(node('p','','შეფასებისა და პასუხის მისაღებად საჭიროა ანგარიშში შესვლა.'));
  btn(content,'პროფილზე გადასვლა',()=>{close();config?.login?.()},'gfPrimary');return
 }
 const live=node('p','gfStatus','იტვირთება…');live.setAttribute('role','status');content.append(live);
 let rating=0,busy=false;
 const form=node('div','gfForm');form.hidden=true;
 form.append(node('h3','','რამდენად გასაგები იყო ეს მასალა?'));
 const scores=node('div','gfScores');scores.setAttribute('role','group');scores.setAttribute('aria-label','შეფასება 1-დან 5-მდე');
 const scoreLabel=node('p','gfSub','აირჩიე შეფასება');
 const send=btn(node('div'),'გაგზავნა',submit,'gfPrimary');
 const choices=EMOJI.map((emoji,i)=>{
  const b=btn(scores,emoji+' '+(i+1),()=>setRating(i+1),'gfScore');b.setAttribute('aria-label',(i+1)+' — '+LABELS[i]);return b
 });
 const scale=node('div','gfScale');scale.append(node('span','','ვერ გავიგე'),node('span','','სრულად გავიგე'));
 const label=node('label','gfField','რისი თქმა გსურს ჩვენთვის? (არასავალდებულო)');
 const message=node('textarea');message.maxLength=3000;message.rows=4;message.placeholder='რა მოგეწონა ან რა ვერ გაიგე?';label.append(message);
 const answer=node('div','gfReply');answer.hidden=true;
 form.append(scores,scale,scoreLabel,label,send,answer);content.append(form);
 function setRating(n){rating=n;choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===n)));scoreLabel.textContent=n?LABELS[n-1]:'აირჩიე შეფასება';send.disabled=busy||!n}
 setRating(0);
 function renderReply(row){const r=replyOf(row);answer.hidden=!r;answer.replaceChildren();if(r)answer.append(node('strong','','აკადემიის პასუხი'),node('p','',r.reply),node('small','gfSub',date(r.updated_at)))}
 async function load(){
  try{
   if(!db())throw Error();
   const {data,error}=await db().from(TABLE).select(col).eq('user_id',actor).eq('lesson_key',ref.key).maybeSingle();
   if(!same(actor,d))return;if(error)throw error;
   if(data){setRating(data.rating);message.value=data.message||'';send.textContent='განახლება';renderReply(data)}
   status(live,'');form.hidden=false;
  }catch{if(!same(actor,d))return;status(live,fail,true);const retry=btn(content,'ხელახლა ცდა',()=>{retry.remove();status(live,'იტვირთება…');load()},'gfRetry')}
 }
 async function submit(){
  if(busy||!same(actor,d)||!validateRating(rating,message.value.trim()))return;
  busy=true;send.disabled=true;choices.forEach(b=>b.disabled=true);message.disabled=true;status(live,'იგზავნება…');
  try{
   if(!db())throw Error();
   const {error}=await db().rpc('gefre_submit_feedback',{...draftRef(ref),p_rating:rating,p_message:message.value.trim()});
   if(error)throw error;if(!same(actor,d))return;
   status(live,'✓ მადლობა! შეფასება შენახულია. პასუხს ნახავ პროფილში → ჩემი უკუკავშირი.');send.textContent='განახლება';
  }catch{if(same(actor,d))status(live,fail,true)}
  finally{busy=false;if(same(actor,d)){choices.forEach(b=>b.disabled=false);message.disabled=false;send.disabled=!rating}}
 }
 load()
}
function show(parent,isAdmin=false){
 const actor=owner(),root=node('section','gfInbox');parent.append(root);
 root.append(node('h1','nationalTitle',isAdmin?'მოსწავლეთა უკუკავშირი':'ჩემი უკუკავშირი'));
 if(!actor||isAdmin&&!admin()){root.append(node('p','','საჭიროა შესაბამისი ანგარიში.'));return}
 const alive=()=>same(actor,root)&&(!isAdmin||admin());
 const summary=node('div','gfSummary'),ctrl=node('div','gfFilters'),live=node('p','gfStatus'),list=node('div','gfList'),pager=node('div','gfPager');
 live.setAttribute('role','status');root.append(summary,ctrl,live,list,pager);
 let page=0,serial=0,topic='',rating='';
 function select(label,options,fn){const l=node('label','gfField',label),s=node('select');for(const [v,t] of options){const o=node('option','',t);o.value=v;s.append(o)}s.onchange=()=>{fn(s.value);page=0;load()};l.append(s);ctrl.append(l);return s}
 let topics;
 if(isAdmin){topics=select('მასალა',[['','ყველა მასალა']],v=>topic=v);select('შეფასება',[['','ყველა'],...LABELS.map((t,i)=>[String(i+1),(i+1)+' — '+t])],v=>rating=v)}
 btn(ctrl,'↻ განახლება',()=>{stats();load()});
 const prev=btn(pager,'← წინა',()=>{if(page>0){page--;load()}}),counter=node('span','gfSub'),next=btn(pager,'შემდეგი →',()=>{page++;load()});pager.insertBefore(counter,next);
 let loadedCount=0;
 function card(row){
  const c=node('article','gfCard'),head=node('div','gfTop');head.append(node('strong','',row.lesson_title),node('span','gfRating',EMOJI[row.rating-1]+' '+row.rating+'/5'));c.append(head);
  c.append(node('small','gfSub',row.lesson_path),node('p','gfSub',LABELS[row.rating-1]+' · '+date(row.updated_at)));
  if(row.message)c.append(node('p','gfMessage',row.message));
  else c.append(node('p','gfSub','ტექსტი არ დაუმატებია.'));
  const r=replyOf(row);
  if(!isAdmin){if(r){const reply=node('div','gfReply');reply.append(node('strong','','აკადემიის პასუხი'),node('p','',r.reply),node('small','gfSub',date(r.updated_at)));c.append(reply)}else c.append(node('small','gfSub','პასუხი ჯერ არ არის.'));return c}
  const field=node('label','gfField',r?'პასუხის რედაქტირება':'პასუხი მოსწავლეს'),input=node('textarea');input.rows=3;input.maxLength=3000;input.value=r?.reply||'';field.append(input);c.append(field);
  const note=node('p','gfStatus');note.setAttribute('role','status');let busy=false;
  const send=btn(c,r?'პასუხის განახლება':'პასუხის გაგზავნა',async()=>{
   if(busy||!alive()||!input.value.trim())return;
   busy=true;send.disabled=true;input.disabled=true;status(note,'იგზავნება…');
   try{const {error}=await db().from(REPLIES).upsert({feedback_id:row.id,reply:input.value.trim()},{onConflict:'feedback_id'});if(error)throw error;if(alive()){status(note,'✓ პასუხი შენახულია.');send.textContent='პასუხის განახლება'}}
   catch{if(alive())status(note,fail,true)}
   finally{busy=false;if(alive()){send.disabled=false;input.disabled=false}}
  },'gfPrimary');c.append(note);return c
 }
 async function stats(){
  if(!isAdmin)return;
  try{
   if(!db())throw Error();
   const {data,error}=await db().rpc('gefre_feedback_summary');if(!alive())return;if(error)throw error;
   const groups=data||[],total=groups.reduce((n,r)=>n+Number(r.total),0),low=groups.reduce((n,r)=>n+Number(r.low),0);
   summary.replaceChildren(node('strong','',total+' შეფასება · '+low+' დაბალი (1–2)'));
   if(groups.length)summary.append(node('p','gfSub','თემები საშუალო შეფასების მიხედვით — აირჩიე ყველაზე რთული.'));
   topics.replaceChildren();const all=node('option','','ყველა მასალა');all.value='';topics.append(all);
   for(const g of groups){const o=node('option','',g.lesson_title+' · '+g.average+'/5 ('+g.total+')');o.value=g.lesson_key;topics.append(o)}topics.value=topic;
  }catch{if(alive())summary.textContent='სტატისტიკა ვერ ჩაიტვირთა.'}
 }
 async function load(){
  const token=++serial;status(live,'იტვირთება…');prev.disabled=next.disabled=true;
  list.replaceChildren();
  try{
   if(!db())throw Error();
   let q=db().from(TABLE).select(col,{count:'exact'}).order('updated_at',{ascending:false}).order('id',{ascending:false});
   if(!isAdmin)q=q.eq('user_id',actor);
   if(isAdmin&&topic)q=q.eq('lesson_key',topic);
   if(isAdmin&&rating)q=q.eq('rating',Number(rating));
   const {data,error,count}=await q.range(page*PAGE,page*PAGE+PAGE-1);
   if(!alive()||token!==serial)return;if(error)throw error;
   loadedCount=count??(data||[]).length;
   if(page&&page*PAGE>=loadedCount){page=0;load();return}
   status(live,data?.length?'':'შეფასებები ჯერ არ არის.');
   for(const r of data||[])list.append(card(r));
   counter.textContent=loadedCount?(page+1)+' / '+Math.ceil(loadedCount/PAGE):'0';
   prev.disabled=page===0;next.disabled=(page+1)*PAGE>=loadedCount;
  }catch{if(alive()&&token===serial)status(live,fail,true)}
 }
 stats();load()
}
global.GeFReFeedback={connect,makeTrigger,open,show,authChanged,close,get opened(){return !!dialog?.open},validateRating};
if(typeof module!=='undefined')module.exports=global.GeFReFeedback;
})(typeof window!=='undefined'?window:globalThis);
