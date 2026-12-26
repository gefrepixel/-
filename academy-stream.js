/* Vertical feed: one catalogue, independent reading position per account and scope. */
(function(global){
'use strict';
const keyFor=(owner,scope)=>'gefre.stream.v47.'+(owner||'guest')+'.'+JSON.stringify(scope||[]);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const write=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
const node=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!==undefined)e.textContent=s;return e;};
const btn=(p,s,f,c)=>{let e=node('button',c||'gcBtn',s);e.type='button';e.onclick=f;p.append(e);return e;};
const markKey=owner=>'gefre.stream.bookmarks.v47.'+(owner||'guest');
function bookmarks(owner){const v=read(markKey(owner),[]);return new Set(Array.isArray(v)?v.filter(s=>typeof s==='string'):[])}
function comparePath(a,b){return a.every((p,i)=>p===b[i])}
function prioritize(posts,path){if(!path?.length)return posts.slice();return [...posts.filter(p=>comparePath(path,p.path)),...posts.filter(p=>!comparePath(path,p.path))];}
function mount(scroller,posts,opt={}){
 const owner=opt.owner||'guest',saved=!!opt.saved,scope=opt.scope||[],key=keyFor(owner,scope),state=saved?{}:read(key,{}),marks=bookmarks(owner),expanded=new Set(Array.isArray(state?.expanded)?state.expanded:[]);let disposed=false,count=0,recordTimer=null,observer=null,resize=null,restoring=true;
 const feed=node('div','gcFeed');scroller.append(feed);const cards=new Map();
 const order=saved?posts.filter(p=>marks.has(p.id)):prioritize(posts,scope);
 const sentinel=node('div','gcSentinel');sentinel.setAttribute('aria-hidden','true');feed.append(sentinel);
 function writePosition(){
  if(disposed||saved||restoring||!feed.isConnected)return;
  const top=scroller.getBoundingClientRect().top;
  const visible=[...cards].find(([,el])=>el.getBoundingClientRect().bottom>top+1);
  const anchor=visible?.[0]||'',offset=visible?Math.max(0,top-visible[1].getBoundingClientRect().top):0;
  write(key,{anchor,offset,top:scroller.scrollTop,expanded:[...expanded].slice(0,250)});
 }
 function fitCard(article){
  const body=article.querySelector('.gcPostBody'),more=article.querySelector('.gcMore'),isExpanded=expanded.has(article.dataset.post);
  body.style.maxHeight='';body.classList.remove('gcClipped');body.inert=false;more.hidden=false;
  const overhead=article.offsetHeight-body.offsetHeight,budget=Math.max(44,Math.floor(scroller.clientHeight-overhead-18));
  const tooTall=body.scrollHeight>budget+3;
  if(!isExpanded&&tooTall){body.style.maxHeight=budget+'px';body.classList.add('gcClipped');body.inert=true;}
  more.hidden=!isExpanded&&!tooTall;more.textContent=isExpanded?'შემოკლება ↑':'სრულად წაკითხვა ↓';more.setAttribute('aria-expanded',String(isExpanded));
 }
 function fit(){if(disposed)return;for(const article of cards.values())fitCard(article);}
 function renderPost(post){
  const article=node('article','gcPost');article.dataset.post=post.id;
  const top=node('div','gcPostTop'),label=node('small','gcPostPath',post.label);top.append(label);
  const save=btn(top,marks.has(post.id)?'★':'☆',()=>{
   if(marks.has(post.id))marks.delete(post.id);else marks.add(post.id);
   write(markKey(owner),[...marks]);save.textContent=marks.has(post.id)?'★':'☆';save.setAttribute('aria-label',marks.has(post.id)?'შენახულის ამოღება':'შენახვა');
   if(saved&&!marks.has(post.id)){cards.delete(post.id);article.remove();}
  },'gcPostSave');save.setAttribute('aria-label',marks.has(post.id)?'შენახულის ამოღება':'შენახვა');
  article.append(top,node('h3','gcPostTitle',post.title));const body=node('div','gcPostBody');article.append(body);
  for(const b of post.blocks)global.GeFReContent.renderBlock(b,body);
  const more=btn(article,'სრულად წაკითხვა ↓',()=>{
   const was=expanded.has(post.id);was?expanded.delete(post.id):expanded.add(post.id);fitCard(article);
   if(was&&article.getBoundingClientRect().top<scroller.getBoundingClientRect().top)scroller.scrollTop+=article.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
   writePosition();
  },'gcMore');
  const link=btn(article,'',()=>{writePosition();post.open()},'gcTopicLink');link.append(node('span','','სრული თემა'),node('small','',post.topic),node('span','gcLinkArrow','↗'));
  for(const img of body.querySelectorAll('img'))img.addEventListener('load',()=>{if(!disposed&&article.isConnected)fitCard(article)},{once:true});
  return article;
 }
 function append(n=8){
  if(disposed)return;
  const until=Math.min(order.length,count+n);
  while(count<until){const p=order[count++],card=renderPost(p);feed.insertBefore(card,sentinel);cards.set(p.id,card);fitCard(card)}
  if(count>=order.length){sentinel.textContent=order.length?'ყველა ხელმისაწვდომი პოსტი ნაჩვენებია.':saved?'სტრიმიდან შენახული პოსტები აქ გამოჩნდება.':'მასალა ჯერ არ დამატებულა.';observer?.disconnect();}
 }
 const anchorIndex=order.findIndex(p=>p.id===state?.anchor);
 append(Math.max(8,anchorIndex+3));
 function finishRestore(){
  if(disposed||!feed.isConnected)return;fit();
  if(!saved){const a=cards.get(state?.anchor);if(a)scroller.scrollTop+=a.getBoundingClientRect().top-scroller.getBoundingClientRect().top+(Number(state?.offset)||0);else scroller.scrollTop=Math.max(0,Number(state?.top)||0);}
  restoring=false;writePosition();
 }
 function onScroll(){
  if(count<order.length&&scroller.scrollTop+scroller.clientHeight>=scroller.scrollHeight-280)append();
  clearTimeout(recordTimer);recordTimer=setTimeout(writePosition,100);
 }
 scroller.addEventListener('scroll',onScroll,{passive:true});
 if(typeof IntersectionObserver==='function'&&count<order.length){observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))append()},{root:scroller,rootMargin:'250px'});observer.observe(sentinel);}
 if(typeof ResizeObserver==='function'){resize=new ResizeObserver(fit);resize.observe(scroller)}
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(finishRestore);else finishRestore();
 return {save:writePosition,dispose(){writePosition();disposed=true;clearTimeout(recordTimer);observer?.disconnect();resize?.disconnect();scroller.removeEventListener('scroll',onScroll)}};
}
global.GeFReStream={mount,prioritize,comparePath,bookmarks};
if(typeof module!=='undefined')module.exports=global.GeFReStream;
})(typeof window!=='undefined'?window:globalThis);
