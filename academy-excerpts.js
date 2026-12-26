/* GeFRe v50 — responsive semantic selection; no screenshots or executable imports. */
(function(global){
'use strict';
const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const button=(p,label,fn,cls='gcBtn')=>{const b=node('button',cls,label);b.type='button';b.onclick=fn;p.append(b);return b;};
const clamp=(n,min,max)=>Math.min(Math.max(n,min),max);
function replaceText(el,value){
 // Keep unchanged inline emphasis and special embedded equations.
 const accents=Array.from(el.querySelectorAll?.('em,strong,b,i,a,sub,sup,.thFrac')||[]).filter(e=>!e.closest?.('.thEq')).map(e=>({copy:e.cloneNode(true),text:e.textContent})).filter(a=>a.text);
 const equations=Array.from(el.querySelectorAll?.('.thEq')||[]);el.replaceChildren();
 let at=0;
 for(const a of accents){const i=value.indexOf(a.text,at);if(i<0)continue;el.append(document.createTextNode(value.slice(at,i)));el.append(a.copy);at=i+a.text.length;}
 el.append(document.createTextNode(value.slice(at)),...equations);
}
function text(el,value,onChange,label='ტექსტის რედაქტირება',display=replaceText){
 let active=null,current=String(value??'');
 const state={get value(){return active?.value??current},focus(){activate()},after(n){el.after(n)}};
 el.classList.add('gcTapText');el.setAttribute('tabindex','0');el.setAttribute('aria-label',label);
 function activate(event){
  event?.preventDefault();event?.stopPropagation();if(active)return;
  active=node('textarea','gcInlineText');active.value=current;active.rows=1;active.setAttribute('aria-label',label);el.hidden=true;el.after(active);
  const grow=()=>{active.style.height='auto';active.style.height=Math.max(44,active.scrollHeight+5)+'px'};
  active.oninput=()=>{grow();onChange(active.value)};
  active.onblur=()=>{const t=active.value;if(t!==current){current=t;display(el,t);onChange(t)}active.remove();active=null;el.hidden=false;};
  active.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')active.blur()};
  grow();active.focus();
 }
 el.addEventListener('click',activate);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){activate(e)}});
 return state;
}
function image(el,onChange,readImage,onError){
 const wrap=node('div','gcImageEditWrap'),parent=el.parentNode;parent.insertBefore(wrap,el);wrap.append(el);
 const input=node('input','gcImagePicker');input.type='file';input.accept='image/png,image/jpeg,image/webp';input.hidden=true;
 const pick=button(wrap,'✎ ფოტოს შეცვლა',()=>input.click(),'gcImageEdit');wrap.append(input);
 input.onchange=async()=>{pick.disabled=true;try{const src=await readImage(input.files?.[0]);onChange(src)}catch(e){onError?.(e.message||'ფოტო ვერ შეიცვალა.')}finally{pick.disabled=false;input.value=''}};
 return wrap;
}
function intersects(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function selectionFor(rect,boxes){return boxes.filter(b=>intersects(rect,b)).map(b=>b.id)}
function crop(parent,source,initial,onChange){
 // The rectangle selects complete intersecting paragraphs, pictures and visual groups.
 const stage=node('div','gcCropStage'),content=node('div','gcCropContent');stage.append(content);parent.append(stage);
 const overlay=node('div','gcCropRect');overlay.setAttribute('aria-label','ამონარიდის მონიშვნა');stage.append(overlay);
 const handles=['nw','ne','sw','se'].map(k=>{const h=node('span','gcCropHandle gcCrop-'+k);h.dataset.handle=k;overlay.append(h);return h});
 const move=node('span','gcCropMove','↔');overlay.append(move);
 let rect={x:0,y:0,w:0,h:0},units=[],chosen=[],drag=null,dead=false,frame=0,observer=null;
 function boxes(){
  const base=content.getBoundingClientRect();
  return units.map(u=>{const b=u.el.getBoundingClientRect();return {id:u.id,x:b.left-base.left,y:b.top-base.top,w:b.width,h:b.height}}).filter(b=>b.w>0&&b.h>0);
 }
 function bounds(){return {w:content.clientWidth,h:content.scrollHeight};}
 function paint(select=true){
  const {w,h}=bounds();if(!w||!h)return;
  rect.w=clamp(rect.w,Math.min(30,w),w);rect.h=clamp(rect.h,Math.min(30,h),h);
  rect.x=clamp(rect.x,0,w-rect.w);rect.y=clamp(rect.y,0,h-rect.h);
  Object.assign(overlay.style,{left:rect.x+'px',top:rect.y+'px',width:rect.w+'px',height:rect.h+'px'});
  if(select){chosen=selectionFor(rect,boxes());for(const u of units)u.el.classList.toggle('gcCropSelected',chosen.includes(u.id));onChange(chosen);}
 }
 function fit(ids){
  const bs=boxes(),selected=ids?.length?bs.filter(b=>ids.includes(b.id)):bs.slice(0,Math.min(3,bs.length));if(!selected.length)return;
  const minX=Math.min(...selected.map(b=>b.x)),minY=Math.min(...selected.map(b=>b.y)),maxX=Math.max(...selected.map(b=>b.x+b.w)),maxY=Math.max(...selected.map(b=>b.y+b.h));
  rect={x:minX+1,y:minY+1,w:Math.max(30,maxX-minX-2),h:Math.max(30,maxY-minY-2)};paint();
 }
 function pointer(e){
  if(!drag)return;const b=content.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,start=drag.rect,dx=x-drag.x,dy=y-drag.y;
  if(drag.handle==='move'){rect={...start,x:start.x+dx,y:start.y+dy};}
  else{
   const {w,h}=bounds(),west=drag.handle.includes('w'),north=drag.handle.includes('n');
   const x1=west?clamp(start.x+dx,0,start.x+start.w-30):start.x,y1=north?clamp(start.y+dy,0,start.y+start.h-30):start.y;
   const x2=west?start.x+start.w:clamp(start.x+start.w+dx,start.x+30,w),y2=north?start.y+start.h:clamp(start.y+start.h+dy,start.y+30,h);
   rect={x:x1,y:y1,w:x2-x1,h:y2-y1};
  }paint();
 }
 function autoScroll(){
  if(!drag||dead)return;
  const scroller=stage.closest('#homeBody')||parent,box=scroller.getBoundingClientRect(),e=drag.event;
  const margin=55,dy=e.clientY<box.top+margin?-Math.ceil((box.top+margin-e.clientY)/5):e.clientY>box.bottom-margin?Math.ceil((e.clientY-box.bottom+margin)/5):0;
  if(dy){scroller.scrollTop+=clamp(dy,-25,25);pointer(e);}frame=requestAnimationFrame(autoScroll);
 }
 overlay.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();e.stopPropagation();const b=content.getBoundingClientRect();drag={handle:e.target.dataset.handle||'move',rect:{...rect},x:e.clientX-b.left,y:e.clientY-b.top,event:e};overlay.setPointerCapture?.(e.pointerId);cancelAnimationFrame(frame);frame=requestAnimationFrame(autoScroll);});
 overlay.addEventListener('pointermove',e=>{if(!drag)return;drag.event=e;pointer(e);});
 const stop=()=>{drag=null;cancelAnimationFrame(frame);};overlay.addEventListener('pointerup',stop);overlay.addEventListener('pointercancel',stop);overlay.addEventListener('lostpointercapture',stop);
 // Tapping outside the selection recenters it; scrolling outside remains native.
 let start=null;
 content.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY};});
 content.addEventListener('pointerup',e=>{if(!start||Math.hypot(e.clientX-start.x,e.clientY-start.y)>8||e.target.closest('button,input,a,summary,svg'))return;const b=content.getBoundingClientRect();rect.x=e.clientX-b.left-rect.w/2;rect.y=e.clientY-b.top-rect.h/2;paint();start=null;});
 const ready=Promise.resolve(source.render(content)).then(result=>{
  if(dead)return;units=result.units||[];requestAnimationFrame(()=>{if(dead)return;fit(initial);if(typeof ResizeObserver==='function'){observer=new ResizeObserver(()=>{if(dead||drag)return;const prev=[...chosen];if(prev.length)fit(prev);});observer.observe(content);}});
 });
 return {ready,all(){fit(units.map(u=>u.id))},dispose(){dead=true;stop();observer?.disconnect();},selection:()=>chosen.slice()};
}
function composer(parent,opt){
 const root=node('div','gcComposer');parent.append(root);let current=null,cropper=null,epoch=0,selection=[],busy=false,previewing=false;
 const sources=opt.sources,existing=opt.existing,paths=new Map();
 for(const s of sources){const k=JSON.stringify(s.path);if(!paths.has(k))paths.set(k,s.path)}
 const header=node('div','gcComposeHead');root.append(header);header.append(node('h2','',existing?'ამონარიდის რედაქტირება':'სტრიმის შექმნა'));
 const category=node('select','gcComposeSelect'),topic=node('select','gcComposeSelect');category.setAttribute('aria-label','კატეგორია');topic.setAttribute('aria-label','თემა');
 const option=(v,t)=>{const o=node('option','',t);o.value=v;return o};
 for(const [key,path] of paths)category.append(option(key,opt.pathLabel(path)));
 header.append(category,topic);const controls=node('div','gcComposeControls');header.append(controls);
 const status=node('p','gcStatus','აირჩიე მასალა და მონიშნე სასურველი სივრცე.');header.append(status);
 const all=button(controls,'სრული მონიშვნა',()=>cropper?.all());
 const check=button(controls,'წინასწარი ნახვა',async()=>{if(!current||!selection.length)return;if(previewing){chooseSource([...selection]);return;}previewing=true;check.textContent='მონიშვნაზე დაბრუნება';all.disabled=true;cropper?.dispose();preview.replaceChildren();const token=++epoch;status.textContent='ასე გამოჩნდება ამონარიდი სტრიმში.';try{await opt.renderPreview(current,selection,preview)}catch(e){if(token===epoch)status.textContent=e.message||'წინასწარი ნახვა ვერ გაიხსნა.'}},'gcBtn');check.disabled=true;
 const send=button(controls,existing?'განახლება':'გამოქვეყნება',async()=>{
  if(busy||!current||!selection.length)return;busy=true;send.disabled=true;
  try{await opt.publish(current,selection,existing);opt.back()}catch(e){status.textContent=e.message||'გამოქვეყნება ვერ მოხერხდა.';status.dataset.kind='error'}finally{busy=false;send.disabled=false}
 },'gcPrimary');send.disabled=true;
 button(controls,'გაუქმება',()=>opt.back());
 if(existing)button(controls,'სტრიმიდან ამოღება',async()=>{if(!confirm('ამოიღო ამონარიდი სტრიმიდან? ძირითადი მასალა უცვლელი დარჩება.'))return;try{await opt.archive(existing);opt.back()}catch(e){status.textContent=e.message}},'gcBtn');
 const preview=node('div','gcComposePreview');root.append(preview);
 function chooseSource(restore){
  const token=++epoch;cropper?.dispose();preview.replaceChildren();selection=[];send.disabled=true;check.disabled=true;previewing=false;check.textContent='წინასწარი ნახვა';all.disabled=false;
  current=sources.find(s=>s.key===topic.value);if(!current){status.textContent='მასალა ვერ მოიძებნა.';return;}
  status.textContent='მონიშვნა: გადაადგილე ჩარჩო ან მისი კუთხეები.';
  cropper=crop(preview,current,Array.isArray(restore)?restore:existing?.sourceKey===current.key?existing.units:null,ids=>{if(token!==epoch)return;selection=ids;send.disabled=!ids.length||busy;check.disabled=!ids.length;status.textContent='მონიშნულია '+ids.length+' ბლოკი';});
  cropper.ready.catch(e=>{if(token===epoch)status.textContent=e.message||'მასალა ვერ ჩაიტვირთა.'});
 }
 function choosePath(preference){topic.replaceChildren();const options=sources.filter(s=>JSON.stringify(s.path)===category.value);for(const s of options)topic.append(option(s.key,s.title));if(preference&&options.some(s=>s.key===preference))topic.value=preference;else if(options.length)topic.value=options[0].key;chooseSource();}
 const preferred=sources.find(s=>s.key===(existing?.sourceKey||opt.sourceKey));if(preferred)category.value=JSON.stringify(preferred.path);else if(paths.size)category.value=paths.keys().next().value;
 category.onchange=()=>choosePath();topic.onchange=chooseSource;
 if(paths.size)choosePath(preferred?.key);else status.textContent='ჯერ არცერთი სასწავლო მასალა არ არის.';
 return {dispose(){epoch++;cropper?.dispose();}};
}
global.GeFReInline={text,image,replaceText};
global.GeFReExcerpts={crop,composer,intersects,selectionFor};
if(typeof module!=='undefined')module.exports={intersects,selectionFor};
})(typeof window!=='undefined'?window:globalThis);
