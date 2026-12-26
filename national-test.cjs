// Current 2026 programme catalogue and navigation tested in the existing app's DOM harness.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('check.cjs','utf8').split("vm.runInContext(fs.readFileSync('lessons.js'")[0];
// Reuse the same foundation as path-test.cjs; keep production code free of test hooks.
eval(src+`
Object.defineProperty(Element.prototype,'innerHTML',{set(s){this.html=s},get(){return this.html||''},configurable:true});
Element.prototype.setAttribute=function(k,v){this[k]=String(v)};
Element.prototype.replaceChildren=function(...items){this.children=items};
ctx.requestAnimationFrame=f=>f();
ctx.console=console;
const js=fs.readFileSync('lessons.js','utf8').replace('ready=true;\\nstart().then', 'window.test=()=>{'+fs.readFileSync('national-test.cjs','utf8').split('// BEGIN CHECKS').at(-1).split('*/')[0]+'};ready=true;\\nstart().then');
vm.runInContext(js,ctx);ctx.window.test();
`);
/* // BEGIN CHECKS
assert.equal(nationalTopics.length,118);
assert.deepEqual(nationalSyllabus.map(x=>x.topics.length),[43,43,23,3,6]);
assert.equal(new Set(nationalTopics.map(t=>t.id)).size,118);
assert.equal(nationalTopics.reduce((a,t)=>a+t.requirements.length,0),284);
assert.equal(nationalTopics[0].title,'სიმრავლეები. ოპერაციები სიმრავლეებზე');
assert.deepEqual(nationalTopics[0].requirements.map(r=>r.title),['სიმრავლეთა თანაკვეთა','გაერთიანება','სიმრავლის დამატება','ვენის დიაგრამები']);
assert.ok(nationalTopics.every(t=>t.requirements.every(r=>r.title&&r.title.trim())));
assert.ok(nationalTopics.every(t=>t.source.every(p=>!/[\uE000-\uF8FF]/.test(p))));
assert.ok(isNationalRoute([...nationalPath,nationalTopics[0].id,'requirement:0']));
assert.ok(!isNationalRoute(nationalPath.slice(0,2)));
const body=document.createElement('div');
const nav=[];
const originalShowHome=showHome;
showHome=(view,path)=>nav.push({view,path});
const walk=(n,cls)=>[...(n.className?.split(' ').includes(cls)?[n]:[]),...n.children.flatMap(c=>walk(c,cls))];
const card=nationalCard(body);card.onclick();assert.deepEqual(nav.at(-1).path,nationalPath);
body.replaceChildren();
nationalScreen(body,nationalPath);
assert.equal(walk(body,'nationalRow').length,118);
assert.equal(walk(body,'nationalGroup').length,5);
const filters=walk(body,'nationalTab');
filters[3].onclick();assert.equal(walk(body,'nationalRow').length,23);
filters[0].onclick();assert.equal(walk(body,'nationalRow').length,118);
const input=walk(body,'nationalSearch')[0];input.value='ვენის დიაგრამები';input.oninput();
assert.equal(walk(body,'nationalRow').length,1);
walk(body,'nationalRow')[0].onclick();assert.deepEqual(nav.at(-1).path,[...nationalPath,'algebra-01']);
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
const tabs=walk(body,'nationalTab');
assert.deepEqual(tabs.map(b=>b.textContent),['თემა','სიმრავლეთა თანაკვეთა','გაერთიანება','სიმრავლის დამატება','ვენის დიაგრამები']);
assert.equal(tabs[0]['aria-current'],'page');
tabs[4].onclick();assert.deepEqual(nav.at(-1).path,[...nationalPath,'algebra-01','requirement:3']);
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
assert.equal(walk(body,'nationalDetailTitle')[0].textContent,'ვენის დიაგრამები');
assert.equal(walk(body,'nationalTab')[4]['aria-current'],'page');
walk(body,'nationalPage')[0].onclick();assert.deepEqual(nav.at(-1).path,[...nationalPath,'algebra-02']);
body.replaceChildren();nationalScreen(body,[...nationalPath,'plane-01']);
assert.equal(walk(body,'nationalTab').length,1);
// Study-mode paths, distinct content, and coverage for every page.
assert.deepEqual(nationalModes.map(m=>m.title),['სწრაფი გამეორება','მოკლე თეორია','სრული თეორია']);
assert.equal(nationalStudyMaterials.size,(118+284)*3);
assert.equal(new Set(nationalStudyMaterials.values()).size,(118+284)*3);
const first=nationalTopics[0];
body.replaceChildren();nationalScreen(body,[...nationalPath,first.id]);
const modeButtons=()=>walk(body,'nationalMode');
assert.equal(modeButtons().length,3);
assert.equal(modeButtons()[1]['aria-pressed'],'true');
modeButtons()[2].onclick();
assert.deepEqual(nav.at(-1).path,[...nationalPath,first.id,'mode:full']);
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
assert.equal(modeButtons()[2]['aria-pressed'],'true');
walk(body,'nationalTab')[1].onclick();
assert.deepEqual(nav.at(-1).path,[...nationalPath,first.id,'requirement:0','mode:full']);
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
assert.equal(modeButtons()[2]['aria-pressed'],'true');
assert.equal(walk(body,'nationalTab')[1]['aria-current'],'page');
modeButtons()[0].onclick();
assert.deepEqual(nav.at(-1).path,[...nationalPath,first.id,'requirement:0','mode:review']);
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
assert.equal(modeButtons()[0]['aria-pressed'],'true');
const review= nationalMaterialKey(first,0,'review'),full=nationalMaterialKey(first,0,'full');
nationalStudyMaterials.get(review).push('ONLY REVIEW');
nationalStudyMaterials.get(full).push({kind:'paragraph',text:'ONLY FULL'});
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
assert.equal(walk(body,'nationalMaterialParagraph')[0].textContent,'ONLY REVIEW');
modeButtons()[2].onclick();
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
assert.equal(walk(body,'nationalMaterialParagraph')[0].textContent,'ONLY FULL');
modeButtons()[1].onclick();
assert.deepEqual(nav.at(-1).path,[...nationalPath,first.id,'requirement:0']);
body.replaceChildren();nationalScreen(body,nav.at(-1).path);
assert.equal(walk(body,'nationalMaterialParagraph').length,0);
assert.equal(walk(body,'nationalEmpty').length,1);
modeButtons()[2].onclick();body.replaceChildren();nationalScreen(body,nav.at(-1).path);
walk(body,'nationalPage').at(-1).onclick();
assert.deepEqual(nav.at(-1).path,[...nationalPath,nationalTopics[1].id,'mode:full']);
nationalStudyMaterials.get(review).pop();nationalStudyMaterials.get(full).pop();
const keys=new Set();
for(const topic of nationalTopics){
 for(const req of [-1,...topic.requirements.map((_,i)=>i)]){
  for(const mode of nationalModes){
   const p=[...nationalPath,topic.id,...(req>=0?['requirement:'+req]:[]),...(mode.id==='short'?[]:['mode:'+mode.id])];
   body.replaceChildren();nationalScreen(body,p);
   assert.equal(modeButtons().filter(b=>b['aria-pressed']==='true').length,1);
   assert.equal(modeButtons().find(b=>b['aria-pressed']==='true')['data-mode'],mode.id);
   const key=walk(body,'nationalMaterial')[0]['data-material'];
   assert.equal(key,nationalMaterialKey(topic,req,mode.id));
   assert.ok(!keys.has(key));keys.add(key);
   assert.ok(nationalStudyMaterials.has(key));
  }
 }
}
assert.equal(keys.size,1206);
// The sets full theory footer must remain on the same national topic.
body.replaceChildren();nationalScreen(body,[...nationalPath,first.id,'mode:full']);
assert.equal(walk(body,'nationalPager').length,0);
assert.equal(walk(body,'snReadingPager').length,1);
const countBefore=nav.length;
const quick=walk(body,'snQuickChip');
quick[0].onclick();
assert.equal(walk(body,'snReadingTitle')[0].textContent,'1.1. სიმრავლის საჭიროება');
walk(body,'snReadingNext')[0].onclick();
assert.equal(walk(body,'snReadingTitle')[0].textContent,'1.2. სიმრავლეთა თეორიის წარმოშობა');
assert.equal(quick[1]['aria-pressed'],'true');
walk(body,'snReadingPrev')[0].onclick();
assert.equal(walk(body,'snReadingTitle')[0].textContent,'1.1. სიმრავლის საჭიროება');
assert.equal(nav.length,countBefore);
closeSetsReader();
body.replaceChildren();nationalScreen(body,[...nationalPath,first.id]);
assert.equal(walk(body,'nationalPager').length,1);
assert.equal(walk(body,'snReadingPager').length,0);
assert.equal(nationalPageMode([...nationalPath,first.id,'mode:invalid']),'short');
console.log('PASS • all 1206 distinct mode pages, mode selection, earlier path compatibility, persistent mode on clarification and next topic, independent content.');
showHome=originalShowHome;
console.log('PASS • 118 syllabus rows, 284 requirements, group filtering, search, separate routes, selected header, next topic, no invented requirements for blank cells.');
*/
