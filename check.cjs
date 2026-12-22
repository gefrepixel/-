const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
const nodes={};
class Element{
 insertBefore(){}
 constructor(){this.value='';this.events={};this.scrollTop=0;this.clientHeight=this.scrollHeight=600;this.children=[];this.classList={toggle(){},add(){},remove(){},contains:n=>this.className===n}}
 set innerHTML(s){if(s.includes('id="cats"'))document.getElementById('cats').replaceChildren();if(s.includes('id="strip"'))document.getElementById('strip').children=Array.from({length:20},()=>new Element())}
 insertAdjacentHTML(){} addEventListener(k,fn){this.events[k]=fn}
 querySelectorAll(){return []}querySelector(){return new Element()}
 replaceChildren(){this.children=[]}append(...b){this.children.push(...b)} focus(){}
 showModal(){this.open=true}close(){this.open=false}
 closest(k){return this===nodes.edge}
 click(){this.onclick?.({detail:0,preventDefault(){}})} setPointerCapture(){} setAttribute(k,v){this[k]=v} before(){} after(){} remove(){} attachShadow(){return document} content={cloneNode(){}};style={};
}
const document={append(){},querySelectorAll:()=>[],getElementById:id=>id==='key'?null:nodes[id]??=new Element(),createElement:()=>new Element(),addEventListener(){},body:{hasAttribute:()=>false},querySelectorAll:()=>[]};
let saved;const storage=new Map();
const ctx=vm.createContext({document,URLSearchParams,location:{search:'',protocol:'file:'},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>{storage.set(k,v);if(k==='gefre.slides.v1')saved=JSON.parse(v)}},structuredClone,clearTimeout,setTimeout:()=>0,assert});

Object.assign(ctx,{window:{},matchMedia:()=>({matches:true})});
document.querySelector=()=>new Element();
document.body.dataset={};
document.removeEventListener=()=>{};
Element.prototype.scrollIntoView=()=>{};
vm.runInContext('Math.random=()=>0.99999',ctx);
vm.runInContext(fs.readFileSync('app.js','utf8'),ctx);
vm.runInContext(fs.readFileSync('lessons.js','utf8'),ctx);
assert.equal(nodes.categoryBar.children[0].textContent,'All');
assert.equal(nodes.count.textContent,'1 / 4');
function swipe(start,end,edge=false,el=nodes.reader){
 const event=p=>({target:edge?nodes.edge:el,touches:[{clientX:p[0],clientY:p[1]}],changedTouches:[{clientX:p[0],clientY:p[1]}]});
 el.events.touchstart(event(start));el.events.touchmove?.(event(end));el.events.touchend(event(end));
}
swipe([270,350],[80,350]);assert.equal(saved.pos.saturn,1);
swipe([150,500],[150,250]);assert.equal(saved.last,'powers');
swipe([150,250],[150,500]);assert.equal(saved.pos.saturn,0);assert.equal(nodes.count.textContent,'1 / 4');
nodes.page.scrollHeight=900;swipe([150,500],[150,250]);assert.equal(saved.last,'saturn');assert.equal(nodes.page.scrollTop,250);

nodes.categoryBar.children.find(el=>el.textContent==='მათემატიკა').onclick();
assert.equal(saved.cat,'მათემატიკა');
nodes.bottomActionBtn.onclick();
nodes.saveModalNoteInput.value='test';
nodes.saveVideoForm.onsubmit({preventDefault(){}});
assert(saved.saved.powers&&saved.notes.powers==='test');
nodes.savedSearchInput.value='test';
nodes.viewToggle.onclick();assert.equal(nodes.savedList.children.length,1);
nodes.viewToggle.onclick();
assert.equal(nodes.account.hidden,true);
nodes.account.onclick();assert(!nodes.panel.open);
vm.runInContext('canEditLessons=true;window.feed.refresh()',ctx);
assert.equal(nodes.account.hidden,false);
nodes.account.onclick();nodes.copy.onclick();
nodes.add.onclick();nodes.title.oninput({target:{value:'test'}});nodes.left.onclick();

nodes.preview.onclick();nodes.category.onclick();assert.equal(saved.last,'powers');
console.log('PASS • slide / topic / scroll / restore / filter / bookmark / notes / editor / preview');

nodes.panel.close();vm.runInContext('canEditLessons=false;window.feed.refresh()',ctx);nodes.authModal.className="hidden";nodes.saveVideoModal.className="hidden";
const pad=nodes.categoryPad;
function dragPad(dx,dy=0,target=nodes.subjectNext,cancel=false){
 const point={isPrimary:true,pointerId:8,clientX:90,clientY:12,button:0,target};
 pad.events.pointerdown(point);
 point.clientX+=dx;point.clientY+=dy;
 pad.events.pointermove(point);
 pad.events[cancel?'pointercancel':'pointerup'](point);
 target.onclick?.({detail:1});
}
assert.equal(nodes.viewToggle.textContent,'შენახულები (1)');
nodes.brandHomeLink.onclick({preventDefault(){}});
assert.equal(nodes.subjectName.textContent,'All');
dragPad(55);assert.equal(nodes.subjectName.textContent,'Tech');
dragPad(-55,0,nodes.subjectPrev);assert.equal(nodes.subjectName.textContent,'All');
dragPad(-48,0,nodes.subjectName);assert.equal(nodes.subjectName.textContent,'ქიმია');
dragPad(0);assert.equal(nodes.subjectName.textContent,'All');
dragPad(30,65);dragPad(45,0,nodes.subjectNext,true);assert.equal(nodes.subjectName.textContent,'All');
nodes.viewToggle.onclick();assert.equal(nodes.viewToggle.textContent,'მთავარი');
assert.equal(nodes.savedList.children[0].className,'saved-card is-active');
dragPad(44);assert.equal(nodes.savedList.children[0].className,'empty-state');
assert.equal(nodes.subjectName.textContent,'Tech');
dragPad(-44);assert.equal(nodes.savedList.children[0].className,'saved-card is-active');
nodes.viewToggle.onclick();assert.equal(nodes.viewToggle.textContent,'შენახულები (1)');
nodes.categoryBar.children[2].onclick();assert.equal(nodes.subjectName.textContent,'Psychology');
swipe([270,350],[80,350]);assert.equal(nodes.subjectName.textContent,'Psychology');
assert.equal(nodes.count.textContent,'2 / 3');
console.log('PASS • footer, taps, swipe direction, cancellation, wrap, Saved filters, slide isolation');

let waiting=new Map(),seq=0,clips=[];
ctx.setTimeout=(fn,ms)=>{waiting.set(++seq,{fn,ms});return seq};
ctx.clearTimeout=id=>waiting.delete(id);
ctx.navigator={clipboard:{writeText:async text=>clips.push(text)}};
function press(move){
 const evt={isPrimary:true,button:0,clientX:100,clientY:200};
 nodes.page.events.pointerdown(evt);
 if(move)nodes.page.events.pointermove({...evt,clientX:140});
 for(const [id,t] of waiting)if(t.ms===530){waiting.delete(id);t.fn()}
 nodes.page.events.pointerup(evt);
}
press(true);assert(!nodes.panel.open);
press(false);assert(nodes.panel.open);assert.equal(clips.length,0);
nodes['action-pin'].click();
assert.equal(nodes.pin['aria-pressed'],'false');nodes.pin.click();
assert.equal(nodes.pin['aria-pressed'],'true');
assert.equal(nodes.viewToggle.textContent,'შენახულები (2)');
nodes.more.click();nodes['action-note'].click();
const field=document.getElementById('slideMemo');
field.value='my note';nodes.saveMemo.click();
nodes.prev.click();assert.equal(nodes.pin['aria-pressed'],'false');
nodes.savedSearchInput.value='my note';nodes.viewToggle.click();
assert.equal(nodes.savedList.children.length,1);
nodes.savedList.children[0].children[0].children[2].click();
assert.equal(nodes.count.textContent,'სლაიდი 2');
assert.equal(nodes.track.hidden,true);
ctx.Date=class extends Date {static now=()=>Date.now()+1500};
swipe([270,350],[80,350]);assert.equal(nodes.count.textContent,'სლაიდი 2');
nodes.more.click();nodes['action-recall'].click();nodes.reveal.click();
assert.equal(nodes.solution.hidden,false);
nodes.panel.close();
nodes.more.click();nodes['action-copy'].click();
assert.equal(clips.length,1);assert(clips[0].includes('შუაში'));
console.log('PASS • hold vs swipe, no automatic copy, mark, note, exact reopen, recall, explicit copy');
async function testScopes(){
 nodes.page.scrollHeight=600;ctx.Date=class extends Date {static now=()=>Date.now()+2000};
 await Promise.resolve();
 nodes.panel.close();
 nodes.category.click();
 nodes.savedSearchInput.value='';
 nodes.viewToggle.click();
 assert.equal(nodes.count.textContent,'1 / 3');
 nodes.next.click();
 nodes.bottomActionBtn.click();nodes.saveOne.click();
 assert.equal(nodes.saveOne['aria-pressed'],'true');
 assert.equal(nodes.saveModalNoteInput.value,'my note');
 nodes.saveAll.click();
 assert.equal(nodes.saveModalNoteInput.value,'');
 nodes.saveModalNoteInput.value='full lesson';
 nodes.saveOne.click();assert.equal(nodes.saveModalNoteInput.value,'my note');
 nodes.saveAll.click();assert.equal(nodes.saveModalNoteInput.value,'full lesson');
 nodes.saveVideoForm.onsubmit({preventDefault(){}});
 nodes.viewToggle.click();
 assert.equal(nodes.savedList.children.length,2);
 nodes.savedList.children[0].children[0].children[2].click();
 assert.equal(nodes.count.textContent,'1 / 3');
 swipe([270,350],[80,350]);assert.equal(nodes.count.textContent,'2 / 3');
 swipe([150,500],[150,250]);assert.equal(nodes.count.textContent,'სლაიდი 2');
 swipe([150,250],[150,500]);assert.equal(nodes.count.textContent,'1 / 3');
 ctx.confirm=()=>true;
 nodes.bottomActionBtn.click();
 nodes.unsaveFromModalBtn.click();
 assert.equal(nodes.savedList.children.length,1);
 assert.equal(nodes.savedList.children[0].children[0].children[1].textContent,'my note');
 const role=vm.runInContext('resolveUserRole',ctx);
 assert.equal(await role(null),'user');
 assert.equal(await role({app_metadata:{role:'teacher'}}),'teacher');
 assert.equal(await role({app_metadata:{role:'admin'}}),'admin');
 assert.equal(await role({user_metadata:{role:'admin'}}),'user');
 console.log('PASS • role visibility, scope picker, independent notes and deletion, saved lesson and single page navigation');
}
function testOutline(){
 nodes.contentsBtn.click();
 assert(nodes.panel.open);
 assert.equal(nodes.tocList.children.length,1);
 const section=nodes.tocList.children[0];
 assert(!section.open);
 assert.equal(section.children[1].children.length,2);
 section.children[1].children[1].click();
 assert.equal(nodes.count.textContent,'სლაიდი 2');
 nodes.viewToggle.click();
 function subject(name){nodes.categoryBar.children.find(b=>b.textContent===name).click()}
 subject('მათემატიკა');
 nodes.contentsBtn.click();
 const [powers,fractions]=nodes.tocList.children;
 assert(!powers.open&&!fractions.open);
 assert.match(powers.children[0].textContent,/ხარისხები ·/);
 assert(!powers.children[1].open);
 powers.children[1].children[2].click();
 assert.equal(nodes.count.textContent,'2 / 4');
 nodes.pin.click();assert.equal(nodes.pin['aria-pressed'],'true');
 nodes.brandHomeLink.click();
 nodes.contentsBtn.click();
 assert.equal(nodes.markList.children.length,2);
 nodes.markList.children[0].click();
 assert.equal(nodes.subjectName.textContent,'მათემატიკა');
 assert.equal(nodes.count.textContent,'2 / 4');
 nodes.next.click();assert.equal(nodes.count.textContent,'3 / 4');
 swipe([140,480],[140,180]);assert.equal(saved.last,'zero-power');
 assert.equal(nodes.count.textContent,'1 / 3');
 nodes.contentsBtn.click();
 assert.equal(nodes.tocSubject.value,'მათემატიკა');
 assert.equal(nodes.markList.children.length,1);
 assert.equal(nodes.markCount.textContent,'სანიშნეები · 1');
 document.getElementById('bookmarks').open=true;
 function pick(name){nodes.tocSubject.value=name;nodes.tocSubject.onchange()}
 pick('');
 assert.equal(nodes.markList.children.length,2);
 assert(nodes.bookmarks.open);
 pick('Tech');assert.equal(nodes.markList.children.length,0);
 pick('Psychology');assert.equal(nodes.markList.children.length,1);
 assert.equal(nodes.subjectName.textContent,'მათემატიკა');
 nodes.panel.close();nodes.contentsBtn.click();
 assert.equal(nodes.tocSubject.value,'მათემატიკა');
 pick('Psychology');nodes.markList.children[0].click();
 assert.equal(nodes.subjectName.textContent,'Psychology');
 assert.equal(nodes.count.textContent,'2 / 3');
 nodes.contentsBtn.click();pick('მათემატიკა');
 nodes.tocList.children[1].children[1].children[2].click();
 assert.equal(saved.last,'fraction-sub');assert.equal(nodes.count.textContent,'2 / 3');
 nodes.order.click();assert.equal(nodes.order['aria-pressed'],'true');
 subject('Tech');subject('მათემატიკა');assert.equal(nodes.order['aria-pressed'],'true');
 nodes.order.click();assert.equal(saved.last,'powers');
 nodes.brandHomeLink.click();
 assert.equal(nodes.order.hidden,true);
 vm.runInContext('Math.random=()=>0.45',ctx);
 for(let j=0;j<20;j++){
  const previous=saved.last;
  nodes.brandHomeLink.click();
  assert.notEqual(saved.last,previous);
  const ids=new Set([saved.last]);
  for(let i=1;i<11;i++){swipe([140,480],[140,180]);ids.add(saved.last)}
  assert.equal(ids.size,11);
 }
 // Continue across many round boundaries, without pressing the logo.
 function forward(){swipe([140,480],[140,180])}
 function back(){swipe([140,180],[140,480])}
 function rounds(size,total){
  for(let j=0;j<total;j++){
   const last=saved.last;
   forward();const first=saved.last;
   if(size>1)assert.notEqual(first,last);
   back();assert.equal(saved.last,last);
   forward();assert.equal(saved.last,first);
   const seen=new Set([first]);
   for(let i=1;i<size;i++){forward();seen.add(saved.last)}
   assert.equal(seen.size,size);
  }
 }
 rounds(11,100);
 subject('მათემატიკა');
 back();assert.equal(saved.last,'powers');
 forward();forward();forward();assert.equal(saved.last,'fraction-sub');
 nodes.order.click();
 const first=saved.last;
 back();assert.notEqual(saved.last,first);
 forward();assert.equal(saved.last,first);
 forward();forward();forward();rounds(4,50);
 nodes.order.click();assert.equal(saved.last,'powers');
 subject('Tech');nodes.order.click();nodes.next.click();
 assert.equal(nodes.count.textContent,'2 / 3');
 forward();assert.equal(nodes.count.textContent,'1 / 3');
 nodes.brandHomeLink.click();
 console.log('PASS • 100 All rounds, 50 random subject rounds, reverse and replay, fixed boundaries and single lesson');
 const previous=saved.last;
 const reboot=vm.createContext({...ctx,window:{}});
 vm.runInContext(fs.readFileSync('app.js','utf8'),reboot);
 vm.runInContext(fs.readFileSync('lessons.js','utf8'),reboot);
 assert.notEqual(saved.last,previous);
 console.log('PASS • compact tree, current category, all/empty/other subjects, cancel, bookmark category resume, order, 20 permutations and reload');
}
testScopes().then(testOutline).catch(e=>{console.error(e);process.exitCode=1});
