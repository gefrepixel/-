const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const file=name=>fs.readFileSync(name,'utf8');
const src=file('lessons.js');
class E{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.attrs={};this.dataset={};this.style={setProperty(){}};this.parentElement=null;this.value='';this.className='';this.classList={toggle:(c,on)=>{this.attrs[c]=!!on},add:c=>{this.className+=(this.className?' ':'')+c}}}
 detach(n){if(n.parentElement){n.parentElement.children=n.parentElement.children.filter(x=>x!==n)}n.parentElement=this}
 append(...nodes){nodes.forEach(n=>{this.detach(n);this.children.push(n)})}
 prepend(...nodes){nodes.reverse().forEach(n=>{this.detach(n);this.children.unshift(n)})}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
}
const body=new E(),dock=new E(),lookup=new E('input'),wrap=new E('label');wrap.append(lookup);
for(const name of ['main','stream','saved','profile']){const b=new E('button');b.dataset.go=name;dock.append(b)}
const nodes={homeBody:body,dock,lookup,mainApp:new E(),creatorActions:new E(),backHome:new E()};
const document={createElement:tag=>new E(tag)};
const fields=[['ზუსტი მეცნიერებები'],['საბუნებისმეტყველო მეცნიერებები']];
const lessons=[{cat:'მათემატიკა',name:'ტესტი',slides:[1],path:['ზუსტი მეცნიერებები','მათემატიკა','ალგებრა']},{cat:'ბიოლოგია',name:'ტესტი 2',slides:[1],path:['საბუნებისმეტყველო მეცნიერებები','ბიოლოგია']}];
const append=(p,cls)=>{const e=new E();e.className=cls;p.append(e);return e};
let nextFeed=null,owner='guest',opened=0;
const storage=new Map(),nationalPath=['ზუსტი მეცნიერებები','მათემატიკა','ეროვნულები'];
const topic={id:'algebra-01',title:'სიმრავლეები. ოპერაციები სიმრავლეებზე'};
const ctx=vm.createContext({document,window:{GeFReContent:{matching:()=>[]},GeFReStream:{}}, homeUI:true,
 resetTheoryFocus(){},enableTheoryFocus(){},closeHomePosition(){},installHomePosition(){},closeNewFeed(){},closeSetsReader(){},navChanged(){},streamTopicReader:false,inMenu:false,route:[],screen:'main',scopePath:[],trail:[],panel:{close(){}},lobby:new E(),byId:n=>nodes[n],
 canEditLessons:false,isAdminUser:false,state:{homeRecent:{},resume:{}},prefs:{},
 lessons,fields,belongs:(l,p)=>p.every((v,i)=>l.path[i]===v),pathOf:l=>l.path,labelOf:v=>v,
 searchable:v=>String(v).toLowerCase(),esc:v=>String(v),locate:()=>null,ico:()=>'',orbital:()=>'',percent:()=>0,
 el:(p,t,f,cls)=>{const e=append(p,cls);e.textContent=t;e.onclick=f;return e},
 dailyCard:p=>append(p,'dailyCard'),labShelf:p=>append(p,'labShelf'),courseCard:p=>append(p,'courseCard'),trigCard:p=>append(p,'trigCard'),
 nationalPath,setsReaderSections:[{number:'1.4'}],setsAllReaderSections:()=>[{number:'1.4'}],setsFutureNumber:n=>/^2\./.test(n),nationalTopics:[topic],nationalById:new Map([[topic.id,topic]]),openNational:()=>opened++,ownerId:()=>owner,
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
 isNationalRoute:p=>nationalPath.every((part,i)=>part===p[i]),nationalScreen:(p,path)=>{append(p,'nationalScreen').path=path},renderNewFeed:(p,saved)=>{nextFeed=saved;append(p,'gcFeed')},
 searchLesson:()=>null,progress:()=>0
});
vm.runInContext(src.slice(src.indexOf('const academyCourses=['),src.indexOf('function nationalScreen(')),ctx);
vm.runInContext(src.slice(src.indexOf("function showHome(next='main'"),src.indexOf('// One browser entry per view')),ctx);
vm.runInContext('showHome()',ctx);
assert.equal(body.children[0].textContent,'მიმართულებები');
assert.equal(body.children[1].className,'tiles');
assert.equal(body.children[1].children.length,2);
for(const name of ['dailyCard','discover','labShelf','academyCourseShelf'])assert(body.children.some(c=>c.className===name),name+' lost');
assert(!body.children.some(c=>c.className==='courseCard'));
let shelf=body.children.find(c=>c.className==='academyCourseShelf');
assert.equal(shelf.children[0].textContent,'კურსები');
assert.equal(shelf.children.length,2);
shelf.children[1].onclick();assert.equal(opened,1);
vm.runInContext("showHome('main',nationalPath.slice(0,2))",ctx);
const featured=body.children.find(c=>c.className.includes('academyCourseCard'));
assert.ok(featured);
assert.equal(body.children[1].className,'academySubjectTitle');
assert.equal(body.children[2],featured);
assert(!body.children.some(c=>c.className==='courseCard'||c.className==='discover'));
assert.ok(body.children.some(c=>c.children.some(n=>n.className==='trigCard')));
featured.onclick();assert.equal(opened,2);
vm.runInContext("rememberAcademyCourse('national-math',[...nationalPath,'algebra-01','mode:full']);showHome()",ctx);
shelf=body.children.find(c=>c.className==='academyCourseShelf');
assert.equal(shelf.children[0].textContent,'გააგრძელე სწავლა');
assert.ok(shelf.children[1].innerHTML.includes(topic.title));
shelf.children[1].onclick();
assert.deepEqual(Array.from(body.children.find(c=>c.className==='nationalScreen').path),[...nationalPath,'algebra-01','mode:full']);
owner='different-account';vm.runInContext('showHome()',ctx);
assert.equal(body.children.find(c=>c.className==='academyCourseShelf').children[0].textContent,'კურსები');
storage.set('gefre.sets.full.reader.v2.different-account',JSON.stringify({subsection:'1.4',top:100}));
vm.runInContext('showHome()',ctx);
assert.equal(body.children.find(c=>c.className==='academyCourseShelf').children[0].textContent,'გააგრძელე სწავლა');
owner='guest';
assert.equal(dock.children[0].attrs['aria-current'],'page');
vm.runInContext("showHome('feed')",ctx);assert.equal(nextFeed,false);assert.equal(dock.children[1].attrs['aria-current'],'page');
vm.runInContext("showHome('feedSaved')",ctx);assert.equal(nextFeed,true);assert.equal(dock.children[2].attrs['aria-current'],'page');
const sw=file('sw.js'),index=file('index.html'),css=file('style.css');
for(const asset of ['gefre-georgian-regular.ttf','gefre-georgian-bold.ttf','gefre-georgian-title.ttf']){
 assert(fs.statSync(asset).size>1024);assert(sw.includes(asset));assert(css.includes(asset));
}
assert(index.includes('GEFRE - ACADEMY'));assert(index.includes('--crest-shape:polygon('));assert(sw.includes('shell-academy-2.1'));
assert(index.includes("localStorage.getItem('gefre.theme')==='dark'?'dark':'light'"));
assert(css.includes('--academy-gold:#FFDF00'));
assert(css.includes('--gold:#806018;--gold-bright:#806018;--sun:#806018'));
assert(css.includes('--gold:#FFDF00;--gold-bright:#FFDF00;--sun:#FFDF00'));
assert(css.includes('color:var(--academy-gold);-webkit-text-fill-color:var(--academy-gold)'));
assert(!css.includes('--academy-gold-edge'));
assert.equal((index.match(/class="academy-emblem"/g)||[]).length,2);
assert.equal((index.match(/aria-hidden="true">GEFRE<span/g)||[]).length,2);
assert(css.includes('background:var(--column) center/100% 100% no-repeat'));
const wide=css.slice(css.indexOf('/* 1.4 — National examinations'));
assert(wide.includes('width:100%;max-width:none;margin-inline:0;min-width:0'));
assert(wide.includes('.nationalTabs,#lobby .nationalModes,#lobby .snQuickNav{width:100%;max-width:none'));
assert(wide.includes('@media(min-width:960px)'));
console.log('PASS • pinned national course first, only active course at home, exact topic resume and account isolation, desktop width rules, navigation, brand and themes');
