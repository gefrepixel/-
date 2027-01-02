const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('check.cjs','utf8').split("vm.runInContext(fs.readFileSync('lessons.js'")[0];
eval(src+`
Element.prototype.setAttribute=function(k,v){this[k]=String(v)};
Element.prototype.replaceChildren=function(...items){this.children=items};
Object.defineProperty(Element.prototype,'innerHTML',{set(s){this.html=s},get(){return this.html||''},configurable:true});
ctx.requestAnimationFrame=f=>f();
ctx.console=console;ctx.twoOneMaterial=JSON.parse(fs.readFileSync('../GeFRe-Sets-2.1.gefre','utf8'));
const js=fs.readFileSync('lessons.js','utf8').replace('ready=true;\\nstart().then','window.routeTest=()=>{'+fs.readFileSync('material-route-test.cjs','utf8').split('// BEGIN CHECKS').at(-1).split('*/')[0]+'};ready=true;\\nstart().then');
vm.runInContext(js,ctx);ctx.window.routeTest();
`);
/* // BEGIN CHECKS
const demo={id:'national-algebra-01-full-1-3',path:[...nationalPath,'algebra-01'],mode:'full',number:'1.3',title:'დამტკიცებული ქვეთავი',blocks:[{id:'b',type:'text',text:'ახალი შინაარსი',stream:true}]};
const callbacks=[];
window.GeFReContent={get:id=>id===demo.id?demo:null,matching:p=>p.every((x,i)=>x===demo.path[i])?[demo]:[],list:()=>[demo],renderMaterial:(m,p)=>{const e=document.createElement('p');e.textContent=m.blocks[0].text;p.append(e)}};
const oldShowHome=showHome;showHome=(v,p)=>callbacks.push({v,p});openStructured(demo,'b');
assert.equal(callbacks[0].v,'main');assert.deepEqual(callbacks[0].p,[...nationalPath,'algebra-01','mode:full']);
assert.equal(setsStreamTarget.number,'1.3');assert.equal(setsStreamTarget.anchor,'b');
const mount=document.createElement('div'),scroller=document.createElement('div');
renderSetsTheory(mount,scroller);
const walk=(n,cls)=>[...(n.className?.split(' ').includes(cls)?[n]:[]),...n.children.flatMap(c=>walk(c,cls))];
const panel=walk(mount,'snReadingPanel')[0];assert.equal(panel.children[0].textContent,'1.3. დამტკიცებული ქვეთავი');assert.equal(panel.children[1].children[0].textContent,'ახალი შინაარსი');
closeSetsReader();
assert.throws(()=>validateDestination({...demo,number:'1.2'}));
assert.doesNotThrow(()=>validateDestination(demo));
const twoOne=twoOneMaterial;
const future={...twoOne,id:'national-algebra-01-full-2-10',number:'2.10',title:'შემდგომი ქვეთავი'};
const twoTwo={...twoOne,id:'national-algebra-01-full-2-2',number:'2.2',title:'სიმბოლოები'};
assert.doesNotThrow(()=>validateDestination(twoOne));assert.doesNotThrow(()=>validateDestination(twoTwo));assert.doesNotThrow(()=>validateDestination(future));
assert.throws(()=>validateDestination({...demo,number:'1.6'}));
const imported=[demo,future,twoOne,twoTwo];
window.GeFReContent={get:id=>imported.find(m=>m.id===id),matching:p=>imported.filter(m=>p.every((x,i)=>x===m.path[i])),list:()=>imported,renderMaterial:(m,p)=>{const e=document.createElement('p');e.textContent=m.blocks[0].text;p.append(e)}};
assert.deepEqual(setsPublishedSections().map(x=>x.number),['1.1','1.2','1.3','1.4','1.5','2.1','2.2','2.10']);
openStructured(twoOne);assert.equal(setsStreamTarget.number,'2.1');
const chapterMount=document.createElement('div');renderSetsTheory(chapterMount,scroller);
const chapterPanel=walk(chapterMount,'snReadingPanel')[0];
assert.equal(chapterPanel.children[0].textContent,'2.1. სიმრავლის განმარტება');
const chapterTitles=walk(chapterMount,'gfTocChapter');assert.equal(chapterTitles.length,2);
assert.equal(chapterTitles[1].textContent,'II. სიმრავლეები მათემატიკაში');
walk(chapterMount,'snReadingNext')[0].onclick();assert.equal(chapterPanel.children[0].textContent,'2.2. სიმბოლოები');
walk(chapterMount,'snReadingPrev')[0].onclick();assert.equal(chapterPanel.children[0].textContent,'2.1. სიმრავლის განმარტება');
closeSetsReader();
window.GeFReContent.isLoaded=()=>true;
assert.deepEqual(setsPublishedSections().map(x=>x.number),['1.1','1.2','1.3','2.1','2.2','2.10']);
window.GeFReContent.matching=()=>imported.filter(m=>m.number!=='1.3'&&m.number!=='2.1');
assert.deepEqual(setsPublishedSections().map(x=>x.number),['1.1','1.2','2.2','2.10']);
// V2: exact section bookmarks and reading completion, isolated from the old slide state.
window.GeFReContent.matching=()=>imported;
v2OpenSection('2.1');assert.equal(setsStreamTarget.number,'2.1');assert.equal(setsStreamTarget.fresh,true);
const v2Mount=document.createElement('div');renderSetsTheory(v2Mount,scroller);
const v2Finish=walk(v2Mount,'v2Finish')[0],v2Save=walk(v2Mount,'v2Bookmark')[0];
v2Finish.onclick();assert(v2Reading().done[setsSubId(setsPublishedSections().find(s=>s.number==='2.1'))]);
v2Save.onclick();assert(v2Reading().saved['national-algebra-01-full-2-1']);
assert.equal(v2CourseProgress().count,1);
v2Finish.onclick();assert.equal(v2CourseProgress().count,0);
v2Save.onclick();assert(!v2Reading().saved['national-algebra-01-full-2-1']);
closeSetsReader();
console.log('PASS • V2 exact section route, bookmark, completion, progress and toggling');
console.log('PASS • deleted imported chapters disappear from TOC, original 1.1/1.2 retained');
console.log('PASS • 2.1 actual import destination, dynamic chapters, sorted new materials, TOC grouping, arrow navigation.');

const generic={...demo,id:'new',path:['ზუსტი მეცნიერებები','მათემატიკა','ახალი'],number:''};
openStructured(generic,'b');assert.deepEqual(callbacks.at(-1),{v:'material',p:['new','b']});
// A per-slide patch changes the displayed text, not the original asset.
const l=lessons.find(x=>x.slides.some(s=>s.type==='text')),i=l.slides.findIndex(s=>s.type==='text'),base=l.slides[i],patch=slidePatch(l,i);
patch.blocks.push({id:'t-title',type:'text',text:'რედაქტირებული სათაური',stream:false});
assert.doesNotThrow(()=>validateDestination(patch));
assert.equal(effectiveSlide(l,i,patch).title,'რედაქტირებული სათაური');
assert.notEqual(base.title,'რედაქტირებული სათაური');
assert.throws(()=>validateDestination({...patch,blocks:[...patch.blocks,{id:'unknown',type:'text',text:'x',stream:false}]}));
// Multiple selected blocks in one section form one coherent feed post.
const grouped={...demo,blocks:[{id:'h1',type:'heading',text:'პირველი',stream:true},{id:'b1',type:'text',text:'ერთი',stream:true},{id:'b2',type:'text',text:'ორი',stream:true},{id:'h2',type:'heading',text:'მეორე',stream:false},{id:'b3',type:'text',text:'სამი',stream:true}]};
window.GeFReContent.list=()=>[grouped];
const posts=structuredPosts();assert.equal(posts.length,2);assert.equal(posts[0].blocks.length,2);assert.equal(posts[0].title,'პირველი');assert.equal(posts[1].title,'მეორე');assert.equal(posts[0].aliases.length,2);
// Real patch walker contract: edit a text node while leaving the diagram and
// interactive comparison subtree intact (synthetic DOM, no visual browser).
const tn={nodeType:3,nodeValue:'  ძველი ტექსტი  '};
const protectedText={nodeType:3,nodeValue:'დიაგონალური ციფრი'};
const n=(children,excluded=false)=>({nodeType:1,childNodes:children,matches:q=>excluded&&q.includes('.shExperiment'),querySelector:()=>null});
const card=n([n([tn]),n([protectedText],true)]);
const originalRoot={querySelectorAll:()=>[card]};
const fields=setsLegacyFields(originalRoot);assert.equal(fields.length,1);assert.equal(fields[0].source,'ძველი ტექსტი');
applySetsPatch(originalRoot,{layout:'sets-original-v1',blocks:[{id:fields[0].id,type:'text',text:'შესწორება'}]});
assert.equal(tn.nodeValue,'  შესწორება  ');assert.equal(protectedText.nodeValue,'დიაგონალური ციფრი');
console.log('PASS • original slide patch, unchanged source slide, coherent section grouping');
showHome=oldShowHome;
console.log('PASS • imported 1.3 renders in the original subsection, exact national and generic destinations, legacy 1.1/1.2 protected');
*/
