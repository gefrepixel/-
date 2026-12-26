/* GeFRe v49 — one post per viewport, native vertical scroll snapping. */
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
 const owner=opt.owner||'guest',saved=!!opt.saved,scope=opt.scope||[],key=keyFor(owner,scope),state=saved?{}:read(key,{}),marks=bookmarks(owner),expanded=new Set(Array.isArray(state?.expanded)?state.expanded:[]);
 let disposed=false,count=0,recordTimer=null,observer=null,resize=null,restoring=true;
 const feed=node('div','gcFeed');scroller.append(feed);const cards=new Map();
 const allIds=p=>[p.id,...(p.aliases||[])],marked=p=>allIds(p).some(id=>marks.has(id));
 const order=saved?posts.filter(marked):prioritize(posts,scope);
 const sentinel=node('div','gcSentinel');sentinel.setAttribute('aria-hidden','true');feed.append(sentinel);
 const viewHeight=()=>Math.max(200,Math.floor(scroller.clientHeight||500)-8);
 function topOf(el){return el.getBoundingClientRect().top-scroller.getBoundingClientRect().top-8}
 function current(){
  let best=null,d=Infinity;for(const [id,el] of cards){const distance=Math.abs(topOf(el));if(distance<d){d=distance;best={id,el}}}return best;
 }
 function writePosition(){
  if(disposed||saved||restoring||!feed.isConnected)return;
  const active=current();
  write(key,{anchor:active?.id||'',offset:0,top:scroller.scrollTop,expanded:[...expanded].slice(0,250)});
 }
 function fitCard(article){
  article.style.height=viewHeight()+'px';article.style.minHeight=viewHeight()+'px';
  const body=article.querySelector('.gcPostBody'),more=article.querySelector('.gcMore');
  const isExpanded=expanded.has(article.dataset.post);
  more.hidden=true;body.classList.remove('gcClipped','gcExpanded');body.inert=false;
  // Real layout uses flex space left after the title, links, bookmark and next control.
  const budget=body.clientHeight||Math.max(44,viewHeight()-160);
  const tooTall=body.scrollHeight>budget+3;
  more.hidden=!tooTall&&!isExpanded;
  if(isExpanded){body.classList.add('gcExpanded');more.textContent='შემოკლება ↑';}
  else if(tooTall){body.classList.add('gcClipped');body.inert=true;more.textContent='სრულად წაკითხვა ↓';}
  more.setAttribute('aria-expanded',String(isExpanded));
 }
 function fit(){if(disposed)return;for(const article of cards.values())fitCard(article);}
 function go(index,direction=1){
  if(saved)while(index>=0&&index<order.length&&!marked(order[index]))index+=direction;
  if(disposed||index<0||index>=order.length)return;
  if(index>=count)append(Math.max(8,index-count+1));
  const target=cards.get(order[index].id);if(!target)return;
  const top=Math.max(0,scroller.scrollTop+topOf(target));
  if(typeof scroller.scrollTo==='function')scroller.scrollTo({top,behavior:global.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?'instant':'smooth'});
  else{scroller.scrollTop=top;writePosition();}
 }
 function renderPost(post,index){
  const article=node('article','gcPost');article.dataset.post=post.id;article.setAttribute('aria-label',post.title);
  const top=node('div','gcPostTop'),label=node('small','gcPostPath',post.label);top.append(label);
  if(opt.admin&&post.edit){const edit=btn(top,'✎',()=>post.edit(edit),'gcPostEdit');edit.setAttribute('aria-label','ამ მასალის რედაქტირება');}
  const save=btn(top,marked(post)?'★':'☆',()=>{
   if(marked(post))allIds(post).forEach(id=>marks.delete(id));else marks.add(post.id);
   write(markKey(owner),[...marks]);save.textContent=marked(post)?'★':'☆';save.setAttribute('aria-label',marked(post)?'შენახულის ამოღება':'შენახვა');
   if(saved&&!marked(post)){cards.delete(post.id);article.remove();}
  },'gcPostSave');save.setAttribute('aria-label',marked(post)?'შენახულის ამოღება':'შენახვა');
  article.append(top,node('h3','gcPostTitle',post.title));const body=node('div','gcPostBody');article.append(body);
  for(const b of post.blocks)global.GeFReContent.renderBlock(b,body);
  const more=btn(article,'სრულად წაკითხვა ↓',()=>{
   const was=expanded.has(post.id);was?expanded.delete(post.id):expanded.add(post.id);fitCard(article);body.scrollTop=0;writePosition();
  },'gcMore');
  const link=btn(article,'',()=>{writePosition();post.open()},'gcTopicLink');link.append(node('span','','სრული თემა'),node('small','',post.topic),node('span','gcLinkArrow','↗'));
  const foot=node('div','gcFeedPager');article.append(foot);
  if(index>0){const prev=btn(foot,'↑',()=>go(index-1,-1),'gcFeedPrev');prev.setAttribute('aria-label','წინა პოსტი');}
  const next=order[index+1];
  if(next){const same=next.topic===post.topic&&JSON.stringify(next.path)===JSON.stringify(post.path);
   const down=btn(foot,'',()=>go(index+1),'gcFeedNext');
   down.append(node('span','',same?'შემდეგი პოსტი':'შემდეგი თემა'),node('span','gcFeedDown','↓'));down.setAttribute('aria-label',(same?'შემდეგი პოსტი: ':'შემდეგი თემა: ')+next.title);}
  else foot.append(node('small','gcFeedEnd','მასალა ამოიწურა'));
  for(const img of body.querySelectorAll('img'))img.addEventListener('load',()=>{if(!disposed&&article.isConnected)fitCard(article)},{once:true});
  return article;
 }
 function append(n=8){
  if(disposed)return;
  const until=Math.min(order.length,count+n);
  while(count<until){const i=count++,p=order[i];if(saved&&!marked(p))continue;const card=renderPost(p,i);feed.insertBefore(card,sentinel);cards.set(p.id,card);fitCard(card)}
  if(count>=order.length){sentinel.hidden=!!order.length;sentinel.textContent=order.length?'':saved?'სტრიმიდან შენახული პოსტები აქ გამოჩნდება.':'მასალა ჯერ არ დამატებულა.';observer?.disconnect();}
 }
 const anchorIndex=order.findIndex(p=>allIds(p).includes(state?.anchor));
 append(Math.max(8,anchorIndex+3));
 function finishRestore(){
  if(disposed||!feed.isConnected)return;fit();
  if(!saved){const a=anchorIndex>=0?cards.get(order[anchorIndex].id):null;if(a)scroller.scrollTop=Math.max(0,scroller.scrollTop+topOf(a));else scroller.scrollTop=0;}
  restoring=false;writePosition();
 }
 function onScroll(){
  if(count<order.length&&scroller.scrollTop+scroller.clientHeight>=scroller.scrollHeight-2*viewHeight())append();
  clearTimeout(recordTimer);recordTimer=setTimeout(writePosition,100);
 }
 scroller.addEventListener('scroll',onScroll,{passive:true});
 if(typeof IntersectionObserver==='function'&&count<order.length){observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))append()},{root:scroller,rootMargin:'250px'});observer.observe(sentinel);}
 if(typeof ResizeObserver==='function'){resize=new ResizeObserver(()=>{const active=current();fit();if(active&&!restoring){scroller.scrollTop=Math.max(0,scroller.scrollTop+topOf(active.el));}});resize.observe(scroller)}
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(finishRestore);else finishRestore();
 return {save:writePosition,dispose(){writePosition();disposed=true;clearTimeout(recordTimer);observer?.disconnect();resize?.disconnect();scroller.removeEventListener('scroll',onScroll)}};
}
global.GeFReStream={mount,prioritize,comparePath,bookmarks};
if(typeof module!=='undefined')module.exports=global.GeFReStream;
})(typeof window!=='undefined'?window:globalThis);
