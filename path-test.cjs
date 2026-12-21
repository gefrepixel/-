// Exercise the reader closure in the DOM harness without exposing a production test API.
const source=require('fs').readFileSync('check.cjs','utf8').split("vm.runInContext(fs.readFileSync('lessons.js'")[0];
eval(source+`
ctx.console=console;ctx.window.ACADEMY_CLOUD=false;
ctx.document.getElementById('authForm').reset=()=>{};
const js=fs.readFileSync('lessons.js','utf8').replace('ready=true;\\nstart().then', 'window.test=async()=>{'+fs.readFileSync('path-test.cjs','utf8').split('// BEGIN CHECKS').at(-1).split('*/')[0]+'};ready=true;\\nstart().then');
vm.runInContext(js,ctx);
setImmediate(()=>ctx.window.test().catch(e=>{console.error(e);process.exitCode=1}));
`);
/* // BEGIN CHECKS
const output=document.createElement('div');
const units=courseList();
assert.equal(units.length,7);
assert.equal(units.reduce((n,l)=>n+l.slides.length,0),22);
assert.equal(searchable('3⁻²'),searchable('3 ^ -2'));
assert.equal(searchable('3 × 4'),searchable('3*4'));
assert.equal(searchLesson(units[3],searchable('მრიცხველში')).i,2);
assert(!searchLesson(units[3],'გამოგონილი შეკითხვა'));
const week=weekRows(new Date(2027,0,2));
assert.equal(week.length,7);assert.equal(week[0].date,'27/12');assert.equal(week[6].date,'2/1');
assert.equal(weekRows(new Date(2024,2,1))[5].date,'29/2');
assert.equal(new Set(units.map(l=>l.id)).size,7);
assert.equal(courseSummary().count,0);
assert.equal(dailyProgress().count,0);
for(const lesson of units)assert(valid(lesson));
for(const invalid of ['1/0','1/','1+1','-0.25','0,2 5','0.25text'])assert(!equivalentAnswer(invalid,'1/4'));
for(const valid of ['2/8','1 / 4',' 0,25 ','0.25'])assert(equivalentAnswer(valid,'1/4'));
let trials=0;
for(const l of units)for(const [i,slide] of l.slides.entries()){
 if(!graded(slide))continue;
 for(let t=0;t<18;t++){
  const [expr,solution,hint]=practiceExample(l.id,i,t);
  assert(expr&&hint&&solution&&equivalentAnswer(solution,solution));trials++;
 }
}
assert.equal(trials,162);
{
 const orderButton=$('order');orderButton.removeAttribute=name=>delete orderButton[name];
}
openUnit(courseSummary().next);
assert(isCourse());assert.equal(index,0);
assert.equal(filtered()[0],active);
topic(1);assert.equal(active,units[1]);
topic(-1);assert.equal(active,units[0]);
const task=active.slides.at(-1);
choose(active,2);
answer(false,task,output,'8');
assert.equal(courseSummary().next.missed,1);
assert.equal(courseSummary().next.resume,2);
assert.equal(dailyProgress().count,0);
followAside();resumeAt(units[1],0);assert(!isCourse());
backToLesson();assert(isCourse());assert.equal(index,2);
answer(true,task,output);
assert.equal(dailyProgress().count,1);assert.equal(courseSummary().count,1);
answer(true,task,output);assert.equal(dailyProgress().count,1);
for(const l of units.slice(1))for(const [i,slide] of l.slides.entries()){
 if(!graded(slide))continue;
 choose(l,i);answer(true,slide,output);
}
assert.equal(courseSummary().count,7);assert.equal(dailyProgress().count,9);
assert.equal(dailyProgress().percent,100);
prefs.goal=10;persistPrefs();assert.equal(dailyProgress().percent,90);
state=readState();assert.equal(courseSummary().count,7);
answer(false,active.slides[index],output);
assert.equal(courseSummary().count,6);assert.equal(courseSummary().next.resume,2);
currentUser={id:'fresh-test'};loadPrefs();await changeProfile();
assert.equal(courseSummary().count,0);assert.equal(dailyProgress().count,0);assert.equal(dailyProgress().goal,3);
currentUser=null;loadPrefs();await changeProfile();
assert.equal(courseSummary().count,6);assert.equal(dailyProgress().goal,10);
console.log('PASS • seven units, 162 generated practice cases, resume, mistakes, unique daily credits and profile isolation');
*/
