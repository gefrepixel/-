/* GeFRe v50 — curated feed: read vertically, change posts horizontally. */
(function(global){
'use strict';
const keyFor=(owner,scope)=>'gefre.stream.v50.'+(owner||'guest')+'.'+JSON.stringify(scope||[]);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const write=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
const node=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!==undefined)e.textContent=s;return e;};
const btn=(p,s,f,c)=>{let e=node('button',c||'gcBtn',s);e.type='button';e.onclick=f;p.append(e);return e;};
const markKey=owner=>'gefre.stream.bookmarks.v47.'+(owner||'guest');
function bookmarks(owner){const v=read(markKey(owner),[]);return new Set(Array.isArray(v)?v.filter(s=>typeof s==='string'):[])}
function comparePath(a,b){return a.every((p,i)=>p===b[i])}
function shuffle(posts,random=Math.random){const a=posts.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
function prioritize(posts,path){if(!path?.length)return posts.slice();return [...posts.filter(p=>comparePath(path,p.path)),...posts.filter(p=>!comparePath(path,p.path))];}
function mount(scroller,posts,opt={}){
 const owner=opt.owner||'guest',saved=!!opt.saved,scope=opt.scope||[],key=keyFor(owner,scope),state=opt.resume&&!saved?read(key,{}):{},marks=bookmarks(owner);
 const byId=new Map(posts.map(p=>[p.id,p])),available=(saved?posts.filter(p=>marks.has(p.id)):posts).slice(),restored=(Array.isArray(state.order)?state.order:[]).filter(id=>byId.has(id)&&available.some(p=>p.id===id));
 const randomDeck=()=>opt.ordered?available.slice():scope.length?[...shuffle(available.filter(p=>comparePath(scope,p.path))),...shuffle(available.filter(p=>!comparePath(scope,p.path)))]:shuffle(available);
 let order=saved?available:opt.resume?[...restored.map(id=>byId.get(id)),...(opt.ordered?available:shuffle(available)).filter(p=>!restored.includes(p.id))]:randomDeck();
 let index=Math.max(0,order.findIndex(p=>p.id===(opt.initialPost||state.anchor))),positions=state.positions&&typeof state.positions==='object'?state.positions:{};
 let disposed=false,version=0,recordTimer=null,start=null,restoring=false;
 const feed=node('div','gcFeed gcHorizontalFeed');scroller.append(feed);
 const toolbar=node('div','gcStreamNav'),view=node('div','gcStreamView');feed.append(toolbar,view);
 const prev=btn(toolbar,'‹',()=>go(-1),'gcFeedPrev');prev.setAttribute('aria-label','წინა პოსტი');
 const counter=node('span','gcStreamCounter');toolbar.append(counter);
 const next=btn(toolbar,'›',()=>go(1),'gcFeedNext');next.setAttribute('aria-label','შემდეგი პოსტი');
 function save(){
  if(disposed||saved||restoring)return;const p=order[index];if(p)positions[p.id]=Math.max(0,(Number(scroller.scrollTop)||0)+(Number(scroller._gefreReadingOffset)||0));
  write(key,{anchor:p?.id||'',order:order.map(p=>p.id),positions});
 }
 function updateNav(){counter.textContent=order.length?(index+1)+' / '+order.length:'სტრიმი';prev.disabled=index===0;next.disabled=index===order.length-1||!order.length;toolbar.hidden=!order.length;}
 async function draw(){
  const token=++version;updateNav();view.replaceChildren();restoring=true;
  const p=order[index];opt.onChange?.(p?.id||'');if(!p){view.append(node('p','gcSentinel',saved?'შენახული ამონარიდები აქ გამოჩნდება.':(opt.emptyText||'სტრიმში ამონარიდი ჯერ არ არის გამოქვეყნებული.')));restoring=false;return;}
  const article=node('article','gcPost');article.dataset.post=p.id;view.append(article);
  const top=node('div','gcPostTop');top.append(node('small','gcPostPath',p.label));
  if(opt.admin&&p.edit){const edit=btn(top,'✎',()=>p.edit(edit),'gcPostEdit');edit.setAttribute('aria-label','ამონარიდის რედაქტირება');}
  const saveBtn=btn(top,marks.has(p.id)?'★':'☆',()=>{
   if(marks.has(p.id))marks.delete(p.id);else marks.add(p.id);write(markKey(owner),[...marks]);saveBtn.textContent=marks.has(p.id)?'★':'☆';saveBtn.setAttribute('aria-label',marks.has(p.id)?'შენახულის ამოღება':'შენახვა');
   if(saved&&!marks.has(p.id)){order.splice(index,1);index=Math.max(0,Math.min(index,order.length-1));draw();}
  },'gcPostSave');saveBtn.setAttribute('aria-label',marks.has(p.id)?'შენახულის ამოღება':'შენახვა');
  article.append(top,node('h3','gcPostTitle',p.title));const body=node('div','gcPostBody');article.append(body);
  try{if(p.render)await p.render(body);else for(const b of p.blocks||[])global.GeFReContent.renderBlock(b,body);}
  catch(e){if(token===version&&!disposed)body.textContent=e.message||'ამონარიდი ვერ ჩაიტვირთა.';}
  if(disposed||token!==version)return;
  const link=btn(article,'',()=>{save();p.open()},'gcTopicLink');link.append(node('span','','სრული თემა'),node('small','',p.topic),node('span','gcLinkArrow','↗'));
  const foot=node('div','gcStreamEndNav');article.append(foot);
  if(index>0)btn(foot,'‹ წინა',()=>go(-1),'gcFeedPrev');
  if(index<order.length-1)btn(foot,'შემდეგი ›',()=>go(1),'gcFeedNext');
  else if(!saved&&order.length>1)btn(foot,opt.ordered?'თავიდან ›':'თავიდან, შემთხვევითი რიგით ›',()=>{save();const old=p.id;order=randomDeck();if(!opt.ordered&&order[0]?.id===old&&order.length>1)[order[0],order[1]]=[order[1],order[0]];index=0;positions={};draw()},'gcFeedNext');
  scroller.scrollTop=Math.max(0,(Number(positions[p.id])||0)-(Number(scroller._gefreReadingOffset)||0));restoring=false;save();
 }
 function go(dir){const i=index+dir;if(disposed||restoring||i<0||i>=order.length)return;save();index=i;draw();}
 const touchStart=e=>{const t=e.touches?.[0];start=e.touches?.length===1&&!e.target.closest?.('input,textarea,select,button,a,summary,svg,.gcTableScroll,.gcImagePicker')?{x:t.clientX,y:t.clientY}:null;};
 const touchEnd=e=>{if(!start||e.touches?.length)return;const t=e.changedTouches?.[0],dx=t.clientX-start.x,dy=t.clientY-start.y;start=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.65)go(dx<0?1:-1);};
 const touchCancel=()=>{start=null;};
 const keyboard=e=>{
  if(disposed||restoring||feed.isConnected===false||e.defaultPrevented||e.isComposing||
     e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'))return;
  if(e.target?.isContentEditable||e.target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="slider"],[role="textbox"]')||
     document.querySelector?.('dialog[open],.modal-backdrop:not(.hidden)')||global.getSelection?.()?.isCollapsed===false)return;
  e.preventDefault();if(!e.repeat)go(e.key==='ArrowRight'?1:-1);
 };
 document.addEventListener?.('keydown',keyboard);
 const onScroll=()=>{clearTimeout(recordTimer);recordTimer=setTimeout(save,120);};
 scroller.addEventListener('touchstart',touchStart,{passive:true});scroller.addEventListener('touchend',touchEnd,{passive:true});scroller.addEventListener('touchcancel',touchCancel,{passive:true});scroller.addEventListener('scroll',onScroll,{passive:true});
 draw();
 return {save,go,current:()=>order[index]?.id||'',dispose(){save();disposed=true;version++;document.removeEventListener?.('keydown',keyboard);clearTimeout(recordTimer);scroller.removeEventListener('touchstart',touchStart);scroller.removeEventListener('touchend',touchEnd);scroller.removeEventListener('touchcancel',touchCancel);scroller.removeEventListener('scroll',onScroll);}};
}
global.GeFReStream={mount,prioritize,comparePath,bookmarks,shuffle};
if(typeof module!=='undefined')module.exports=global.GeFReStream;
})(typeof window!=='undefined'?window:globalThis);
