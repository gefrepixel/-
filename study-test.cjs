// Exercise the reader closure in the DOM harness without exposing a production test API.
const source=require('fs').readFileSync('check.cjs','utf8').split("vm.runInContext(fs.readFileSync('lessons.js'")[0];
eval(source+`
ctx.console=console;ctx.window.ACADEMY_CLOUD=true;
ctx.document.getElementById('authForm').reset=()=>{};
const js=fs.readFileSync('lessons.js','utf8').replace('ready=true;\\nstart().then', 'window.test=async()=>{'+fs.readFileSync('study-test.cjs','utf8').split('// BEGIN CHECKS').at(-1).split('*/')[0]+'};ready=true;\\nstart().then');
vm.runInContext(js,ctx);
setImmediate(()=>ctx.window.test().catch(e=>{console.error(e);process.exitCode=1}));
`);
/* // BEGIN CHECKS
assert(valid(workshop));assert.equal(workshop.slides.length,7);
assert(!taskOK(exercise('match','x','a=x\nb=x')));
assert(!taskOK(exercise('spot','x','999,1,2')));
assert.equal(normalize(' 1 / 16 '),'1/16');
const output=document.createElement('div');
for(let n=0;n<7;n++){
 choose(workshop,n);
 const s=active.slides[n];
 if(graded(s)){
  answer(false,s,output,'test');
  assert.equal(state.errors[keyOf()].count,1);assert.equal(progress(active),'გასამეორებელი');
  answer(true,s,output);assert(!state.review[keyOf()]);assert(!state.errors[keyOf()]);
  if(n<6)assert(!state.passed[active.id]);
 }
}
assert(state.passed.practice);assert.equal(progress(active),'ათვისებული');
assert.equal(daily().right,5);assert.equal(daily().total,10);
const a=state.resume['@მათემატიკა'];choose(examples[1],0);assert.equal(locate(a).i,6);
openRef(a);assert.equal(index,6);
feedback('later');assert(state.review[a.k]);notebook('review');dashboard();
location.hash='#slide=powers%3Ap2';followLink();assert.equal(index,2);assert.equal(active.id,'powers');
toggleBookmark();const guestKey=keyOf();
currentUser={id:'abc'};loadPrefs();await changeProfile();
assert(!prefs.marks[guestKey]);assert(!state.passed.practice);
let row=null;
sbClient={from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:row})})}),insert:r=>({select:()=>({single:()=>{row=r;return {data:r}}})})})};
choose(examples[2],1);await synchronize();assert.equal(row.rev,1);assert.equal(state.pending,false);
row.rev=2;row.payload.state.large=true;await synchronize();assert(state.large);
store();row.rev=3;await synchronize();assert.equal(state.rev,2);assert(state.pending);
currentUser=null;loadPrefs();sbClient=null;await changeProfile();assert(state.passed.practice);assert(prefs.marks[guestKey]);
console.log('PASS • task types, review, mastery, daily totals, resume, links, account isolation, mock sync and conflict protection');
*/
