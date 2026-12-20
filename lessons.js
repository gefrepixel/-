(function(subjects){
'use strict';
const host=document.getElementById('lessonStage');

const root=host.attachShadow({mode:'open'});
root.append(document.getElementById('lessonTemplate').content.cloneNode(true));

const $ = id => root.getElementById(id);
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page=(title,text,art='',effect='slide')=>({type:'text',title,text,art,effect});
const quiz=(title,answers,key,text)=>({type:'quiz',title,answers,key,text,effect:'grow'});
const examples=[
{id:'saturn',subcategory:'მზის სისტემა',cat:'ასტრონომია',name:'სატურნის რგოლები',slides:[
page('რისგან შედგება სატურნის რგოლები?','შორიდან რგოლები ერთიან დისკოს ჰგავს. სინამდვილეში ისინი ძირითადად ყინულის უთვალავი ნაწილაკისგან შედგება.','planet','fade'),
page('რა აკავებს ყინულს ორბიტაზე?','სატურნი ნაწილაკებს თავისკენ იზიდავს. მათ გვერდითი სიჩქარეც აქვთ, ამიტომ პლანეტისკენ ვარდნისას მის გარშემო მოძრაობენ.','orbit'),
page('შიდა რგოლი უფრო სწრაფია','პლანეტასთან ახლოს მყოფ ნაწილაკს ერთი სრული ბრუნისთვის ნაკლები დრო სჭირდება. ამიტომ რგოლები ერთ მყარ ფირფიტასავით ვერ ბრუნავს.','','flip'),
quiz('რომელი ნაწილაკი მოასწრებს პირველ ბრუნს?',['სატურნთან უფრო ახლო','სატურნიდან უფრო შორი','ორივე ერთად'],0,'შიდა ორბიტაზე გზა უფრო მოკლეა და ორბიტული სიჩქარეც მეტია.')]},
{id:'powers',subcategory:'ხარისხები',cat:'მათემატიკა',name:'უარყოფითი ხარისხი',slides:[
page('რატომ არის 3⁻² წილადი?','ყოველ ნაბიჯზე ხარისხის მაჩვენებელს ერთით ვამცირებთ. რომ კანონზომიერება შევინარჩუნოთ, წინა შედეგი 3-ზე უნდა გავყოთ.','power'),
page('გავაგრძელოთ ნულის შემდეგ','3² = 9\n3¹ = 9 ÷ 3 = 3\n3⁰ = 3 ÷ 3 = 1\n3⁻¹ = 1 ÷ 3 = ⅓\n3⁻² = ⅓ ÷ 3 = ⅑','','rise'),
page('საიდან გაჩნდა ერთიანი?','მრიცხველში 1 იმიტომ მივიღეთ, რომ 3⁰ = 1. ამის შემდეგ ორჯერ გავყავით 3-ზე.\n\na⁻ⁿ = 1 / aⁿ, როცა a ≠ 0.'),
quiz('რას უდრის 5⁻²?',['−25','1/25','1/10'],1,'5⁻² = 1 / (5 × 5) = 1/25.')]},
{id:'earth',subcategory:'დედამიწის მოძრაობა',cat:'გეოგრაფია',name:'დღე და ღამე',slides:[
page('რატომ ღამდება?','დედამიწა საკუთარი ღერძის გარშემო ბრუნავს. როცა შენი ქალაქი მზისგან ზურგშექცეულ მხარეს გადადის, იქ ღამე იწყება.','earth'),
page('ერთი ბრუნი','მზის მიმართ დედამიწის ერთ სრულ ბრუნს საშუალოდ 24 საათი სჭირდება. 360° ÷ 24 = 15°.'),
quiz('რამდენი გრადუსით შემობრუნდება დედამიწა 6 საათში მზის მიმართ?',['15°','60°','90°'],2,'6 × 15° = 90°, ანუ ბრუნის მეოთხედი.')]},
{id:'physics',subcategory:'მექანიკა',cat:'ფიზიკა',name:'საშუალო სიჩქარე',slides:[
page('რამდენად სწრაფად მიდიხარ?','თუ 12 კილომეტრი 3 საათში გაიარე, შენი საშუალო სიჩქარე საათში 4 კილომეტრია.','speed'),
page('შესვენებაც ითვლება','თუ იმავე გზაზე კიდევ ერთი საათი დაისვენე, მთელი მოგზაურობის საშუალო სიჩქარე 12 ÷ 4 = 3 კმ/სთ იქნება.'),
quiz('რა არის საშუალო სიჩქარე, თუ 20 კმ-ს 5 საათში გადიხარ?',['4 კმ/სთ','5 კმ/სთ','100 კმ/სთ'],0,'მთელი მანძილი გაყავი მთლიან დროზე.')]}];
examples.push(
 {id:'pixels',subcategory:'ციფრული სურათი',cat:'Tech',name:'ფოტოს გარჩევადობა',slides:[
 page('რამდენი პიქსელია ეკრანზე?','თუ სურათის სიგანე 1080 პიქსელია, სიმაღლე კი 1920, პიქსელების რაოდენობა მათი ნამრავლია.'),
 page('1080 × 1920 = 2 073 600','ეს დაახლოებით 2.07 მეგაპიქსელია. ფაილის ზომა შეკუმშვასა და გამოსახულების დეტალებზეცაა დამოკიდებული.'),
 quiz('თუ სიგანესაც და სიმაღლესაც გავაორმაგებთ, რამდენჯერ გაიზრდება პიქსელების რაოდენობა?',['ორჯერ','ოთხჯერ','რვაჯერ'],1,'სიგანე × 2 და სიმაღლე × 2. ფართობი ოთხჯერ იზრდება.')]},
 {id:'recall',subcategory:'მეხსიერება',cat:'Psychology',name:'დამახსოვრება',slides:[
 page('დაიმახსოვრე სამი სიტყვა','მზე • ხიდი • წიგნი\n\nმარცხნივ გადაფურცლე და სცადე მათი გახსენება.'),
 page('რომელი სიტყვა იყო შუაში?','ჯერ გონებაში უპასუხე და მხოლოდ ამის შემდეგ გადაფურცლე.'),
 quiz('აირჩიე მეორე სიტყვა',['წიგნი','მზე','ხიდი'],2,'სიტყვები იყო მზე, ხიდი, წიგნი.')]},
 {id:'centuries',subcategory:'ქრონოლოგია',cat:'History',name:'საუკუნის დადგენა',slides:[
 page('რომელ საუკუნეშია 1121 წელი?','პირველი საუკუნე მოიცავს 1–100 წლებს. ყოველი შემდეგი ასწლეული ახალი საუკუნეა.'),
 page('1101–1200 წლები','ეს მეთორმეტე საუკუნეა. 1200 წელი მისი ბოლო წელია, 1201 კი მეცამეტე საუკუნის დასაწყისი.'),
 quiz('რომელ საუკუნეშია 1200 წელი?',['XI','XII','XIII'],1,'მეცამეტე საუკუნე 1201 წლიდან იწყება.')]},
 {id:'revenue',subcategory:'ფინანსები',cat:'Business',name:'შემოსავალი და მოგება',slides:[
 page('100 გამოწერა თვეში','თუ 100 ადამიანს თითოეული გამოწერა 5 ლარი უჯდება, შენი თვიური შემოსავალი 500 ლარია.'),
 page('რა თანხა დარჩება?','თუ ყველა ხარჯი ჯამში 350 ლარია, მოგება 500 − 350 = 150 ლარია.'),
 quiz('თუ ხარჯმა 400 ლარი შეადგინა, რამდენი დარჩა?',['100 ₾','400 ₾','500 ₾'],0,'შემოსავალს გამოვაკელით ხარჯი.')]});

examples.push(
 {id:'zero-power',cat:'მათემატიკა',subcategory:'ხარისხები',name:'ნულოვანი ხარისხი',slides:[
 page('რატომ არის 5⁰ = 1?','დაიწყე 5² = 25-ით. მაჩვენებლის ერთით შემცირებისას შედეგი 5-ზე იყოფა.'),
 page('კიდევ ერთი ნაბიჯი','5¹ = 25 ÷ 5 = 5\n5⁰ = 5 ÷ 5 = 1\n\nიგივე წესი მოქმედებს ნებისმიერი არანულოვანი ფუძისთვის.'),
 quiz('რას უდრის 12⁰?',['0','1','12'],1,'ნებისმიერი არანულოვანი რიცხვის ნულოვანი ხარისხი ერთია.')]},
 {id:'fraction-sub',cat:'მათემატიკა',subcategory:'წილადები',name:'წილადების გამოკლება',slides:[
 page('როგორ გამოვაკლოთ 5/3⁴-ს 1/3⁵?','საერთო მნიშვნელად ავირჩიოთ 3⁵. პირველ წილადს მნიშვნელში ერთი მამრავლი 3 აკლია.'),
 page('გაერთმნიშვნელიანება','5/3⁴ = (5 × 3)/(3⁴ × 3) = 15/3⁵\n\nახლა ორივე წილადს ერთი და იგივე მნიშვნელი აქვს.'),
 quiz('რას უდრის სხვაობა?',['4/3⁵','14/3⁵','14/3⁴'],1,'(15 − 1)/3⁵ = 14/243.')]});
function art(kind){
 if(!kind)return '';
 const formula=kind==='power'?'3⁻² = ⅑':kind==='speed'?'v = s / t':'';
 const earth=kind==='earth', ring=kind==='planet';
 const stars=Array.from({length:83},(_,i)=>`<circle cx="${(i*173)%420}" cy="${i*i*13%247}" r="${i%7===0?1.45:.68}" fill="#ffecbe" opacity="${.22+i%5*.15}"/>`).join('');
 const bands=Array.from({length:42},(_,i)=>`<ellipse rx="${108+i*1.85}" ry="${(108+i*1.85)*.25}" stroke="${['#795743','#ffd592','#d9a66e','#ffebc7'][i%4]}" opacity="${i>27&&i<32?.04:.86}" fill="none" stroke-width="1.95"/>`).join('');
 return `<svg class="art" viewBox="0 0 420 247" aria-hidden="true"><defs>
 <linearGradient id="gas" x2="0" y2="1"><stop stop-color="#915b36"/><stop offset=".23" stop-color="#f7c578"/><stop offset=".39" stop-color="#fbe1ae"/><stop offset=".42" stop-color="#cd8954"/><stop offset=".49" stop-color="#ffd79b"/><stop offset=".61" stop-color="#d79559"/><stop offset=".64" stop-color="#f4c585"/><stop offset="1" stop-color="#633524"/></linearGradient>
 <radialGradient id="shade" cx=".22" cy=".24" r=".78"><stop stop-color="#fff5cb" stop-opacity=".18"/><stop offset=".52" stop-opacity="0"/><stop offset="1" stop-color="#120e12" stop-opacity=".95"/></radialGradient>
 <clipPath id="front"><rect x="-200" width="400" height="70"/></clipPath><clipPath id="disk"><circle r="86"/></clipPath></defs>
 ${stars}<g transform="translate(210 123) rotate(-19)">
 ${formula?`<ellipse rx="192" ry="71" fill="none" stroke="#966936"/><circle cx="192" r="5" fill="#ffd479"/><text text-anchor="middle" transform="rotate(19)" y="20" font-family="Georgia,serif" fill="#ffda8d" font-size="67">${formula}</text>`:
 `${ring?bands:''}<circle r="86" fill="${earth?'#448dbc':'url(#gas)'}"/>
 ${earth?'<path clip-path="url(#disk)" fill="#83bc95" d="M-88 -43L-31 -70L-15 -31L-47 -14L-34 0L-2 22L-37 68L-46 20L-86 -5ZM10 -63L80 -52L50 -18L76 8L34 40L5 3L23 -13L-4 -32Z"/>':''}
 <circle r="86" fill="url(#shade)"/>${ring?`<g clip-path="url(#front)">${bands}</g>`:earth?'':'<ellipse rx="180" ry="96" fill="none" stroke="#ffdc99" stroke-dasharray="5 4"/><circle cx="180" r="7" fill="white"/>'}`}</g></svg>`;
}
// Only lightweight reading state lives in localStorage. Photos use IndexedDB.
let state={pages:{},pos:{},saved:{},notes:{},passed:{},large:false};
try{Object.assign(state,JSON.parse(localStorage.getItem('gefre.slides.v1')))}catch{}
let lessons=[...examples],cat='',sub='',active=lessons[0],index=0,preview=null,editing,at=0,timer;
const panel=$('panel'),reader=$('reader');
function message(s){clearTimeout(timer);$('toast').textContent=s;timer=setTimeout(()=>$('toast').textContent='',2800)}
function store(){try{localStorage.setItem('gefre.slides.v1',JSON.stringify(state));return true}catch{message('ბრაუზერმა პროგრესი ვერ შეინახა')}}
// One stable shuffle per round. Keep nearby rounds for reverse swipes without
// growing the DOM or retaining an unbounded history of the feed.
let historyWindow={current:null,before:[],after:[]};
function nextRound(list,direction){
 if(historyWindow.current!==list)historyWindow={current:list,before:[],after:[]};
 const forward=direction>0;
 const from=forward?historyWindow.after:historyWindow.before;
 const to=forward?historyWindow.before:historyWindow.after;
 let order=from.pop();
 if(!order){
  order=shuffle(list,active.id);
  if(!forward)order.reverse();
 }
 to.push(list);
 const limit=Math.max(1,Math.min(24,Math.floor(5000/list.length)));
 if(to.length>limit)to.shift();
 historyWindow.current=order;
 runs.set(JSON.stringify([cat,sub]),order);
 return forward?order[0]:order[order.length-1];
}
const runs=new Map();
let profileKey='',prefs={marks:{},modes:{}};
function loadPrefs(){
 const key='gefre.reader.v1.'+(currentUser?.id||'guest');
 if(key===profileKey)return;
 profileKey=key; prefs={marks:{},modes:{}};
 try{
  const data=JSON.parse(localStorage.getItem(key));
  if(data?.marks&&data?.modes)prefs=data;
 }catch{}
 for(const key of runs.keys())if(key!=='["",""]')runs.delete(key);
}
function persistPrefs(){
 try{localStorage.setItem(profileKey,JSON.stringify(prefs));return true}
 catch{message('ბრაუზერმა ცვლილება ვერ შეინახა');return false}
}
loadPrefs();
function randomMode(){return !cat||prefs.modes['cat:'+cat]==='random'}
function shuffle(list,avoid){
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 if(a.length>1&&a[0].id===avoid){
  const j=1+Math.floor(Math.random()*(a.length-1));
  [a[0],a[j]]=[a[j],a[0]];
 }
 return a;
}
function filtered(){
 const list=lessons.filter(l=>(!cat||l.cat===cat)&&(!sub||subOf(l)===sub));
 if(!randomMode())return list;
 const key=JSON.stringify([cat,sub]);
 let order=runs.get(key);
 const members=new Set(list);
 if(!order||order.length!==list.length||!order.every(x=>members.has(x))){
  order=shuffle(list,active?.id);
  runs.set(key,order);
 }
 return order;
}
function mixAll(avoid){
 cat='';sub='';
 const order=shuffle(lessons,avoid);
 runs.set('["",""]',order);
 choose(order[0],0);
}
function setOrderButton(){
 const button=$('order');
 button.hidden=!cat||!!reading||!!preview||empty;
 button.textContent=randomMode()?'⇄ შემთხვევითი':'≡ რიგით';
 button.title=randomMode()?'ფიქსირებულ რიგზე გადასვლა':'თემების არევა';
 button.setAttribute('aria-pressed',String(randomMode()));
}
$('order').onclick=()=>{
 if(!cat||reading||preview||empty)return;
 const random=!randomMode();
 prefs.modes['cat:'+cat]=random?'random':'fixed';
 persistPrefs();
 runs.delete(JSON.stringify([cat,sub]));
 const list=filtered();
 choose(list[0]);
 message(list.length===1?'აქ ჯერ ერთი თემაა':random?'თემები აირია':'ფიქსირებული თანმიმდევრობა');
};
function toggleBookmark(){
 if(preview||empty)return;
 const key=keyOf(),old=prefs.marks[key];
 if(old)delete prefs.marks[key];else prefs.marks[key]=Date.now();
 if(!persistPrefs()){
  if(old)prefs.marks[key]=old;else delete prefs.marks[key];
  return;
 }
 paintMark();
 message(old?'სანიშნე ამოღებულია':'სანიშნე დაემატა · '+active.cat+' · '+(index+1));
}
function markedPages(){
 const result=[];
 for(const l of lessons)l.slides.forEach((s,i)=>{
  const stamp=prefs.marks[keyOf(l,i)];
  if(stamp)result.push({l,s,i,stamp});
 });
 return result.sort((a,b)=>b.stamp-a.stamp);
}
function resumeAt(l,i){
 panel.close();
 cat=l.cat;sub='';
 if(randomMode()){
  const rest=lessons.filter(x=>x.cat===cat&&x!==l);
  runs.set(JSON.stringify([cat,'']),[l,...shuffle(rest)]);
 }
 choose(l,i);
}
let reading=null;
function isSingle(){return reading!==null&&reading.i!==null}
function openSaved(l,i){
 reading={l,i};
 choose(l,i??0,true);
}
function choose(l,i=0,keepReading=false){
 if(!l)return;
 if(!keepReading)reading=null;
 if(!preview&&sub&&subOf(l)!==sub)sub='';
 if(!preview)showStream();
 active=l;index=Math.max(0,Math.min(i,l.slides.length-1));
 if(!preview&&!reading){state.pos[l.id]=index;state.last=l.id;state.cat=cat;state.sub=sub;store()}
 render();
}
function topic(d){
 if(empty)return;
 if(preview)return;
 if(reading){
  const list=visibleItems();
  const pos=list.findIndex(item=>item.l===active&&item.i===reading.i);
  const next=list[pos+d];
  if(next)openSaved(next.l,next.i);else message(d>0?'ბოლო შენახული მასალაა':'პირველი შენახული მასალაა');
  return;
 }
 const list=filtered();
 let next=list[list.indexOf(active)+d];
 if(!next&&list.length&&randomMode())next=nextRound(list,d);
 if(next){
 choose(next,0);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $('page').style.animation='none';
  $('page').animate([{transform:'translateY('+(d*60)+'px)',opacity:.25},{transform:'translateY(0)',opacity:1}],{duration:230,easing:'ease-out'});
 }
 }else message(d>0?'ბოლო თემაა':'პირველი თემაა');
}
function step(d){
 if(empty&&!preview)return;
 if(isSingle())return;
 if(index+d>=0&&index+d<active.slides.length)choose(active,index+d,true);
 else if(d>0&&!preview)message('შემდეგი თემისთვის გაასრიალე ზემოთ');
}
function listInto(el,list){
 el.replaceChildren();
 list.forEach((l,i)=>{
 const b=document.createElement('button');b.className='item'+(active===l?' selected':'');
 b.innerHTML=`<strong>${String(i+1).padStart(2,'0')}</strong><span>${esc(l.name)}<small>${esc(l.cat)} · ${Math.min((state.pos[l.id]||0)+1,l.slides.length)} / ${l.slides.length} ${state.passed[l.id]?' ✓':''}</small></span>`;
 b.onclick=()=>{panel.close();if(cat!==l.cat)cat='';choose(l)};
 el.append(b);
 });
 if(!list.length)el.textContent='გაკვეთილი ვერ მოიძებნა';
}
const effects={slide:'გასრიალება',fade:'გამოჩენა',grow:'მოახლოება',flip:'გადაბრუნება',rise:'ქვემოდან',none:'ეფექტის გარეშე'};
function render(){
 stopHold();paintMark();setOrderButton();
 paintBar();paintBottom();
 const s=active.slides[index],n=active.slides.length,last=index===n-1;
 $('category').textContent=reading?'‹ შენახულები · '+active.name:preview?'× რედაქტორში დაბრუნება':active.name;
 $('count').textContent=isSingle()?'სლაიდი '+(index+1):(index+1)+' / '+n;
 $('track').hidden=$('prev').hidden=$('next').hidden=isSingle();
 $('controls').classList.toggle('solo',isSingle());
 $('track').innerHTML=active.slides.map((_,i)=>`<button aria-label="სლაიდი ${i+1}" class="${i<=index?'lit':''}"></button>`).join('');
 [...$('track').children].forEach((b,i)=>b.onclick=()=>choose(active,i,true));
 $('prev').disabled=!index;
 $('next').disabled=last;
 $('account').hidden=!canEditLessons||!!reading;
 $('account').disabled=!!preview;
 const a=$('page'),photo=s.src?'<button class="photo '+(s.type==='image'?'full':'')+'" aria-label="გადიდება"><img alt="'+esc(s.alt)+'" src="'+esc(s.src)+'"></button>':'';
 a.innerHTML=s.type==='image'?photo:`<div class="content">${art(s.art)}${photo}${s.type==='quiz'?'<small>შეამოწმე ცოდნა</small>':''}<h1>${esc(s.title)}</h1>${s.type==='quiz'?s.answers.map(x=>'<button class="answer">'+esc(x)+'</button>').join('')+'<p id="result" role="status"></p>':'<p>'+esc(s.text)+'</p>'}</div>`;
 if(s.type==='both'){
  const wrap=a.querySelector('.content');
  if(s.placement==='above')wrap.append(wrap.querySelector('.photo'));
  if(s.placement==='overlay'){
   wrap.classList.add('overlay');
   const caption=document.createElement('div');caption.className='caption';
   for(const child of [...wrap.children])if(!child.matches('.photo'))caption.append(child);
   wrap.append(caption);
  }
 }
 a.style.fontSize=state.large?'21px':'17px';
 a.scrollTop=0;a.style.animation='none';void a.offsetWidth;
 a.style.animation=(Object.prototype.hasOwnProperty.call(effects,s.effect)?s.effect:'fade')+' .32s ease-out';
 a.querySelectorAll('.answer').forEach((b,i)=>b.onclick=()=>{
 const ok=i===s.key;b.classList.add(ok?'good':'bad');$('result').textContent=ok?'სწორია! '+s.text:'კიდევ სცადე';
 if(ok&&!preview){state.passed[active.id]=true;store()}
 $('result').scrollIntoView({block:'nearest'});
 });
 if(photo)a.querySelector('button').onclick=()=>{
 $('zoom').innerHTML='<button class="close" aria-label="დახურვა">×</button>'+a.querySelector('img').outerHTML;
 $('zoom').showModal();$('zoom').querySelector('button').onclick=()=>$('zoom').close();
 };

}
function modal(title,html){
 panel.innerHTML='<div class="row"><h2>'+esc(title)+'</h2><button class="close" aria-label="დახურვა">×</button></div>'+html;
 panel.querySelector('.close').onclick=()=>panel.close();
 if(!panel.open)panel.showModal();panel.scrollTop=0;
}
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()};
function library(saved=false){
 modal(saved?'შენახული და ჩანაწერები':'ყველა თემა','<input type="search" id="query" placeholder="მოძებნე თემა ან ჩანაწერი"><button id="size" class="gold">ტექსტის ზომის შეცვლა</button><div id="results"></div>');
 const update=()=>listInto($('results'),lessons.filter(l=>(!saved||state.saved[l.id]||state.notes[l.id])&&[l.cat,l.name,state.notes[l.id],...l.slides.map(s=>s.title)].join(' ').toLowerCase().includes($('query').value.trim().toLowerCase())));
 $('size').onclick=()=>{state.large=!state.large;store();panel.close();if(!empty)render()};
 $('query').oninput=update;update();
}
$('account').onclick=studio;
$('category').onclick=()=>reading?showSaved():preview?endPreview():library();
$('prev').onclick=()=>step(-1);
$('next').onclick=()=>step(1);
// Horizontal swipes always stay in the current lesson.
// Stable page references survive edits and reordering. Existing lessons use their initial index.
function keyOf(l=active,i=index){return l.id+':'+(l.slides[i].pageId||'p'+i)}
function freshId(){return 'u'+Date.now().toString(36)+Math.random().toString(36).slice(2)}
function savedItems(){
 const items=[];
 for(const l of lessons){
  if(state.saved[l.id]||state.notes[l.id])items.push({l,i:null,note:state.notes[l.id]});
  l.slides.forEach((s,i)=>{
   const entry=state.pages[keyOf(l,i)];
   if(entry)items.push({l,i,note:entry.note});
  });
 }
 return items;
}
function paintMark(){
 const marked=!!prefs.marks[keyOf()];
 $('pin').hidden=$('more').hidden=!!preview||empty;
 $('pin').setAttribute('aria-pressed',String(marked));
 $('pin').title=marked?'სანიშნის ამოღება':'სანიშნის ჩადება';
 $('pin').setAttribute('aria-label',$('pin').title);
}
function changeMark(){
 const k=keyOf(),entry=state.pages[k];
 if(entry?.note&&!confirm('სლაიდი შენახულებიდან ჩანაწერთან ერთად ამოიღო?'))return;
 if(entry)delete state.pages[k];else state.pages[k]={note:''};
 panel.close();paintMark();paintBottom();
 if(store())message(entry?'სლაიდი ამოღებულია':'სლაიდი შენახულია');
 if(entry&&isSingle())showSaved();
}
function slideNote(){
 const k=keyOf();
 modal('სლაიდის ჩანაწერი','<p class="hint">'+esc(active.name)+' · '+(index+1)+'</p><textarea id="slideMemo" maxlength="4000" placeholder="რა გინდა დაიმახსოვრო?">'+esc(state.pages[k]?.note)+'</textarea><button class="primary" id="saveMemo">სლაიდის და ჩანაწერის შენახვა</button>');
 $('saveMemo').onclick=()=>{
  state.pages[k]={note:$('slideMemo').value.trim()};
  panel.close();paintMark();paintBottom();if(store())message('სლაიდი და ჩანაწერი შენახულია');
 };
 $('slideMemo').focus();
}
function copyText(s){
 if(s.type==='image')return s.alt;
 return [s.title,s.type==='quiz'?s.answers.join('\n'):s.text].filter(Boolean).join('\n\n');
}
async function copyCurrent(){
 const text=copyText(active.slides[index]);
 // HTTP Live Server may lack navigator.clipboard. Selection is only made after an explicit tap.
 try{
  if(!navigator.clipboard?.writeText)throw Error();
  await navigator.clipboard.writeText(text);
 }catch{
  const field=document.createElement('textarea');
  field.value=text;field.readOnly=true;field.className='copyField';
  panel.append(field);field.focus();field.select();field.setSelectionRange(0,text.length);
  let ok=false;try{ok=document.execCommand('copy')}catch{}
  field.remove();
  if(!ok){
   modal('კოპირება','<p class="hint">ბრაუზერმა ავტომატური კოპირება შეზღუდა. მონიშნე და დააკოპირე ტექსტი ამ ველიდან.</p><textarea id="manualCopy" readonly></textarea>');
   $('manualCopy').value=text;$('manualCopy').focus();$('manualCopy').select();return;
  }
 }
 panel.close();message('დაკოპირებულია');
}
function recall(){
 const s=active.slides[index];
 const prompt=s.type==='image'?'გაიხსენე, რა იყო გამოსახული ფოტოზე':s.title;
 modal('შეამოწმე თავი','<p class="hint">ჯერ გაიხსენე პასუხი, შემდეგ შეადარე სლაიდს.</p><h2>'+esc(prompt)+'</h2><div id="solution" hidden></div><button class="primary" id="reveal">ჩვენება</button>');
 $('reveal').onclick=()=>{
  const answer=s.type==='quiz'?[s.answers[s.key],s.text].join('\n'):s.text||s.alt||active.name;
  $('solution').innerHTML=(s.src?'<img class="thumb" src="'+esc(s.src)+'" alt="'+esc(s.alt)+'">':art(s.art))+'<p>'+esc(answer)+'</p>';
  $('solution').hidden=false;$('reveal').hidden=true;
 };
}
const glyph={
 bookmark:"M6 3h12v18l-6-4-6 4Z",
 all:'M4 4h13v13H4z M8 21h13V8',
 pin:'M6 3h12v18l-6-4-6 4Z',
 copy:'M8 8h12v13H8z M4 16V3h12v2',
 note:'M4 16 16 4l4 4L8 20l-5 1z M13 7l4 4',
 recall:'M4 11a8 8 0 1 1 2 7M4 5v6h6M12 8v5l3 2'
};
function actions(){
 if(preview||empty||savedMode||isAnyModalOpen()||panel.open||$('zoom').open)return;
 const entry=state.pages[keyOf()];
 const options=[
  ['bookmark',prefs.marks[keyOf()]?'სანიშნის ამოღება':'სანიშნის ჩადება',()=>{panel.close();toggleBookmark()}],
  ['pin',entry?'შენახულებიდან ამოღება':'სლაიდის შენახვა',changeMark],
  ['all',state.saved[active.id]?'გაკვეთილის შენახვის მართვა':'მთელი გაკვეთილის შენახვა',()=>openSave('all')],
  ['copy',active.slides[index].type==='image'?'ფოტოს აღწერის კოპირება':'ტექსტის კოპირება',copyCurrent],
  ['note',entry?.note?'ჩანაწერის შეცვლა':'ჩანაწერის დამატება',slideNote],
  ['recall','შეამოწმე თავი',recall]
 ];
 modal('სლაიდი '+(index+1)+' / '+active.slides.length,'<p class="hint">'+esc(active.name)+'</p><div class="actions">'+options.map(([id,label])=>'<button id="action-'+id+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyph[id]+'"/></svg>'+label+'</button>').join('')+'</div>');
 options.forEach(([id,,fn])=>$('action-'+id).onclick=fn);
}
$('pin').onclick=toggleBookmark;
$('more').onclick=actions;
const surface=$('page');
let hold=null,holdTimer,blockUntil=0;
function stopHold(){clearTimeout(holdTimer);hold=null}
surface.addEventListener('pointerdown',e=>{
 stopHold();
 if(!e.isPrimary||e.button!==0||empty||preview)return;
 blockUntil=0;
 hold={x:e.clientX,y:e.clientY,key:keyOf()};
 holdTimer=setTimeout(()=>{
  if(!hold||hold.key!==keyOf())return;
  stopHold();blockUntil=Date.now()+850;actions();
 },530);
});
surface.addEventListener('pointermove',e=>{
 if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>10)stopHold();
});
for(const type of ['pointerup','pointercancel','pointerleave','lostpointercapture'])surface.addEventListener(type,stopHold);
surface.addEventListener('click',e=>{
 if(Date.now()<blockUntil&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}
},true);
surface.addEventListener('contextmenu',e=>{
 e.preventDefault();
 if(e.pointerType==='mouse'||e.button===2){stopHold();actions()}
});
for(const type of ['selectstart','dragstart'])surface.addEventListener(type,e=>e.preventDefault());

function gestures(el,callback){
 let start;
 function begin(e){
  if(e.touches?.length>1){start=null;return}
  const p=e.touches?.[0]||e;
  start={x:p.clientX,y:p.clientY,top:$('page').scrollTop};
 }
 function end(e){
  if(panel.open||Date.now()<blockUntil){start=null;if(e.cancelable)e.preventDefault();return}
  if(!start)return;
  const p=e.changedTouches?.[0]||e,t=start;start=null;
  const x=p.clientX-t.x,y=p.clientY-t.y;
  if(Math.max(Math.abs(x),Math.abs(y))<30)return;
  if(e.cancelable)e.preventDefault();
  callback(x,y,t);
 }
 if(el===reader)el.addEventListener('touchmove',e=>{
  if(!start||e.touches.length!==1)return;
  const a=$('page'),p=e.touches[0],dy=p.clientY-start.y;
  if(Math.abs(dy)>Math.abs(p.clientX-start.x)&&Math.abs(dy)>6){
    a.scrollTop=start.top-dy;
  }
 },{passive:true});
 el.addEventListener('touchstart',begin,{passive:true});
 el.addEventListener('touchend',end,{passive:false});
 el.addEventListener('touchcancel',()=>start=null);
 el.addEventListener('mousedown',begin);
 el.addEventListener('mouseup',end);
 el.addEventListener('mouseleave',()=>start=null);
}
gestures(reader,(x,y,t)=>{

 if(Math.abs(x)>Math.abs(y)*1.2)step(x<0?1:-1);
 else if(Math.abs(y)>52&&Math.abs(y)>Math.abs(x)*1.2){
 const a=$('page');
 if(y<0?t.top+a.clientHeight>=a.scrollHeight-2:t.top<=0)topic(y<0?1:-1);
 }
});
let wheelTime=0;
reader.addEventListener('wheel',e=>{
 const a=$('page'),horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
 if(e.ctrlKey||(!horizontal&&(e.deltaY>0?a.scrollTop+a.clientHeight<a.scrollHeight-2:a.scrollTop>0)))return;
 const delta=horizontal?e.deltaX:e.deltaY;
 if(Math.abs(delta)<10||Date.now()-wheelTime<480)return;
 wheelTime=Date.now();(horizontal?step:topic)(Math.sign(delta));
});
document.addEventListener('keydown',e=>{
 if(panel.open||$('zoom').open||isAnyModalOpen()||savedMode)return;
 const commands={ArrowDown:()=>topic(1),ArrowUp:()=>topic(-1),ArrowLeft:()=>step(-1),ArrowRight:()=>step(1),Escape:()=>preview&&endPreview()};
 if(Object.prototype.hasOwnProperty.call(commands,e.key)){e.preventDefault();commands[e.key]()}
});
// Local studio. Each lesson is committed in one transaction.
function dbCall(method,arg){
 return new Promise((resolve,reject)=>{
 const req=indexedDB.open('gefre-studio',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('lessons',{keyPath:'id'});
 req.onerror=()=>reject(req.error);
 req.onsuccess=()=>{
 const db=req.result,tx=db.transaction('lessons',method==='getAll'?'readonly':'readwrite');
 const op=tx.objectStore('lessons')[method](arg);
 tx.oncomplete=()=>{db.close();resolve(op.result)};
 tx.onabort=()=>{db.close();reject(tx.error)};
 };
 });
}
function studio(){
 if(!canEditLessons)return;
 modal('სტუდია',`<p class="hint">ადგილობრივი რეჟიმი · ცვლილებები მხოლოდ ამ ბრაუზერში ინახება. სარეზერვო ასლისთვის ჩამოტვირთე გაკვეთილი.</p>
 <hr><div class="row"><button class="primary" id="create">＋ გაკვეთილი</button><button class="outline" id="import">იმპორტი</button></div>
 <input hidden id="json" type="file" accept=".json"><div id="mine"></div><hr><button id="copy">მიმდინარე თემის ასლი</button>
 `);

 $('create').onclick=()=>edit({cat:cat||active.cat,subcategory:sub,name:'',slides:[page('','')]});
 $('copy').onclick=()=>edit({...active,name:active.name+' • ასლი'});
 $('import').onclick=()=>$('json').click();
 $('json').onchange=async e=>{
 try{
 const l=JSON.parse(await e.target.files[0].text());
 if(!valid(l))throw Error();
 edit(l);
 }catch{alert('ფაილი არ შეესაბამება გაკვეთილის ფორმატს')}
 };
 for(const l of lessons.filter(x=>x.id.startsWith('local-'))){
 const row=document.createElement('div');row.className='row';
 row.innerHTML='<button class="item">'+esc(l.name)+' ✎</button><button>ჩამოტვირთვა</button><button class="bad">წაშლა</button>';
 row.children[0].onclick=()=>edit(l,true);
 row.children[1].onclick=()=>download(l);
 row.children[2].onclick=async()=>{
 if(!confirm('წაიშალოს ადგილობრივი გაკვეთილი?'))return;
 try{await dbCall('delete',l.id)}catch{return alert('ვერ წაიშალა')}
 l.slides.forEach((_,i)=>delete state.pages[keyOf(l,i)]);
 lessons=lessons.filter(x=>x!==l);cat='';sub='';
 for(const k of ['pos','notes','saved','passed'])delete state[k][l.id];
 choose(active===l?lessons[0]:active);studio();
 };
 $('mine').append(row);
 }
}
$('account').onclick=studio;
function download(l){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:'application/json'}));
 a.download=l.name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
const types={text:'ტექსტი',image:'ფოტო',both:'ფოტო + ტექსტი',quiz:'ტესტი'};
const options=(dict,value)=>Object.keys(dict).map(k=>'<option value="'+k+'" '+(value===k?'selected':'')+'>'+dict[k]+'</option>').join('');
const filled=v=>typeof v==='string'&&v.trim().length>0;
function valid(l){
 return (l.subcategory==null||typeof l.subcategory==='string')&&filled(l.name)&&filled(l.cat)&&Array.isArray(l.slides)&&l.slides.length>0&&l.slides.length<=50&&l.slides.every(s=>
 Object.prototype.hasOwnProperty.call(types,s.type)&&Object.prototype.hasOwnProperty.call(effects,s.effect)&&
 (s.type==='image'||filled(s.title))&&
 (!['both','image'].includes(s.type)||(/^data:image\/(png|jpeg|webp);base64,/.test(s.src)&&filled(s.alt)))&&
 (!s.src||/^data:image\/(png|jpeg|webp);base64,/.test(s.src))&&
 (s.type!=='quiz'||(Array.isArray(s.answers)&&s.answers.length===3&&s.answers.every(filled)&&[0,1,2].includes(s.key))));
}
function edit(l,keep=false){
 if(!canEditLessons)return;
 editing=structuredClone(l);
 editing.slides.forEach((slide,i)=>{slide.pageId=keep?(slide.pageId||'p'+i):freshId()});if(!keep)editing.id='local-'+Date.now();at=0;editor();
}
function editor(){
 if(!canEditLessons)return;
 const l=editing,s=l.slides[at],pic=['image','both'].includes(s.type);
 modal('გაკვეთილის რედაქტორი',`
 <label>თემა<input id="name" maxlength="100" value="${esc(l.name)}"></label>
 <label>საგანი<input id="cat" list="choices" maxlength="40" value="${esc(l.cat)}"></label>
 <datalist id="choices">${[...new Set([...subjects().filter(x=>x!=='All'),...lessons.map(x=>x.cat)])].map(x=>'<option value="'+esc(x)+'"></option>').join('')}</datalist>
 <label>ქვეკატეგორია<input id="subcategory" maxlength="60" list="subOptions" value="${esc(l.subcategory)}" placeholder="მაგ. წილადები"></label>
 <datalist id="subOptions"></datalist>
 <div class="strip" id="strip">${l.slides.map((_,i)=>'<button class="'+(i===at?'primary':'')+'">'+(i+1)+'</button>').join('')}</div>
 <div class="row"><button id="left" aria-label="მარცხნივ">←</button><button id="add">＋ ახალი</button><button id="dup">ასლი</button><button id="del" class="bad">წაშლა</button><button id="right" aria-label="მარჯვნივ">→</button></div>
 <label>სლაიდი ${at+1}<select id="type">${options(types,s.type)}</select></label>
 ${pic?`<label>ფოტო (JPG, PNG, WebP · 12 MB-მდე)<input type="file" id="file" accept="image/jpeg,image/png,image/webp"></label>
 ${s.src?'<img class="thumb" src="'+esc(s.src)+'">':''}
 <label>ფოტოს აღწერა<input id="alt" value="${esc(s.alt)}"></label>`:''}
 ${s.type!=='image'?`<label>${s.type==='quiz'?'კითხვა':'სათაური'}<input id="title" value="${esc(s.title)}"></label>
 <label>${s.type==='quiz'?'პასუხის ახსნა':'ტექსტი'}<textarea id="text">${esc(s.text)}</textarea></label>`:''}
 ${s.type==='quiz'?s.answers.map((x,i)=>'<input id="ans'+i+'" placeholder="ვარიანტი '+(i+1)+'" value="'+esc(x)+'">').join('')+'<label>სწორი პასუხი<select id="key">'+options(['1','2','3'],String(s.key))+'</select></label>':''}
 ${s.type==='both'?'<label>წარწერა<select id="placement">'+options({below:'ფოტოს ქვემოთ',above:'ფოტოს ზემოთ',overlay:'ფოტოზე'},s.placement||'below')+'</select></label>':''}
 <label>გადასვლა<select id="effect">${options(effects,s.effect)}</select></label>
 <div class="row"><button id="preview" class="outline">წინასწარი ნახვა</button><button id="commit" class="primary">შენახვა</button></div>`);
 const suggest=()=>{$('subOptions').innerHTML=subNames(l.cat.trim()).map(x=>'<option value="'+esc(x)+'"></option>').join('')};
 suggest();
 for(const k of ['name','cat','subcategory'])$(k).oninput=e=>{l[k]=e.target.value;if(k==='cat')suggest()};
 for(const k of ['title','text','effect','alt','placement'])if($(k))$(k).oninput=e=>s[k]=e.target.value;
 if($('key')){
 $('key').onchange=e=>s.key=Number(e.target.value);
 s.answers.forEach((_,i)=>$('ans'+i).oninput=e=>s.answers[i]=e.target.value);
 }
 $('type').onchange=e=>{
 s.type=e.target.value;s.art='';
 if(!['image','both'].includes(s.type))delete s.src;
 if(s.type==='quiz'){s.answers??=['','',''];s.key??=0}
 editor();
 };
 if(pic)$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>12000000)return alert('შეამოწმე ფორმატი და ზომა');
 const r=new FileReader();
 r.onload=async()=>{
 const img=new Image();img.src=r.result;
 try{await img.decode()}catch{return alert('ფოტო ვერ გაიხსნა')}
 s.src=r.result;if(!s.alt)s.alt=f.name.replace(/\.[^.]+$/,'');if(panel.open&&$('strip')&&editing===l)editor();
 };
 r.readAsDataURL(f);
 };
 [...$('strip').children].forEach((b,i)=>b.onclick=()=>{at=i;editor()});
 $('strip').scrollLeft=$('strip').children[at].offsetLeft-120;
 function move(d){l.slides.splice(at,1);l.slides.splice(at+=d,0,s);editor()}
 $('left').disabled=at===0;$('right').disabled=at===l.slides.length-1;
 $('left').onclick=()=>move(-1);$('right').onclick=()=>move(1);
 function add(x){if(l.slides.length>=50)return alert('ერთ თემაში მაქსიმუმ 50 სლაიდია');x.pageId=freshId();l.slides.splice(++at,0,x);editor()}
 $('add').onclick=()=>add(page('',''));$('dup').onclick=()=>add(structuredClone(s));
 $('del').disabled=l.slides.length===1;
 $('del').onclick=()=>{if(state.pages[keyOf(l,at)]&&!confirm('შენახვისას ამ სლაიდის სანიშნე და ჩანაწერიც წაიშლება. გავაგრძელოთ?'))return;l.slides.splice(at,1);at=Math.max(0,at-1);editor()};
 function check(){
 l.name=l.name.trim();l.cat=l.cat.trim();l.subcategory=l.subcategory?.trim()||'ზოგადი';
 if(l.cat==='All')return alert('საგანს დაარქვი სხვა სახელი. All ყველა საგანს აერთიანებს.');
 if(valid(l))return true;
 alert('შეავსე თემა, საგანი და ყველა სლაიდის სათაური, ფოტოს აღწერა ან ტესტის სამი პასუხი.');return false;
 }
 $('preview').onclick=()=>{
 if(!canEditLessons||!check())return;
 preview={active,index};$('controls').hidden=false;panel.close();lock(true);choose(l,at);
 };
 $('commit').onclick=async()=>{
 if(!canEditLessons||!check())return;
 panel.inert=true;
 try{
 await dbCall('put',l);
 const previous=lessons.find(x=>x.id===l.id);
 const currentKeys=new Set(l.slides.map((_,i)=>keyOf(l,i)));
 previous?.slides.forEach((_,i)=>{const k=keyOf(previous,i);if(!currentKeys.has(k))delete state.pages[k]});
 lessons=[l,...lessons.filter(x=>x.id!==l.id)];
 delete state.passed[l.id];cat='';sub='';panel.close();choose(l,0);message('შენახულია ამ მოწყობილობაზე');
 }catch{if(confirm('ადგილობრივად ვერ შეინახა. ჩამოტვირთო JSON ასლი?'))download(l)}
 finally{panel.inert=false}
 };
}
function lock(on){document.querySelectorAll('.top-bar,.bottom-bar').forEach(el=>el.inert=on)}
function endPreview(){
 const old=preview;preview=null;lock(false);if(empty){showEmpty();$('account').disabled=false}else choose(old.active,old.index);editor();
}
async function start(){
 // Never block first paint on IndexedDB.
 const prior=state.last;
 cat=typeof state.cat==='string'?state.cat:'';
 sub=typeof state.sub==='string'?state.sub:'';
 if(!cat)mixAll(prior);
 else {
  active=examples.find(l=>l.id===prior)||examples.find(l=>l.cat===cat)||examples[0];
  index=0;render();
 }
 document.body.dataset.readerReady='yes';
 let interacted=false,deadline;
 const touched=()=>{interacted=true};
 for(const evt of ['pointerdown','keydown','wheel','touchstart'])document.addEventListener(evt,touched,true);
 try{
  const timeout=new Promise((_,reject)=>{deadline=setTimeout(()=>reject(Error('timeout')),3000)});
  const local=await Promise.race([dbCall('getAll'),timeout]);
  lessons=[...local.filter(l=>{try{return valid(l)}catch{return false}}).reverse(),...examples];
 }catch{
  message('საცავი მიუწვდომელია • გაიხსნა მაგალითები');
  return;
 }finally{
  clearTimeout(deadline);
  for(const evt of ['pointerdown','keydown','wheel','touchstart'])document.removeEventListener(evt,touched,true);
 }
 if(interacted){
  if(!cat&&lessons.length>examples.length&&lessons.includes(active)){
   runs.set('["",""]',[active,...shuffle(lessons.filter(l=>l!==active))]);
  }
  paintBar();paintBottom();return
 }
 if(!cat){
  if(lessons.length>examples.length)mixAll(prior);
  return;
 }
 cat=lessons.some(l=>l.cat===state.cat)?state.cat:'';
 sub=state.sub&&subNames(cat).includes(state.sub)?state.sub:'';
 const list=filtered();choose((!randomMode()&&list.find(l=>l.id===state.last))||list[0]);
}
// The footer and the original category strip share one selection.
let savedMode=false,empty=false,barSignature='';
function paintBar(){
 const names=[...new Set(['All',...subjects(),...lessons.map(l=>l.cat)])];
 contentsBtn.classList.toggle('active',!!sub);
 contentsBtn.title=sub?'ქვეკატეგორია · '+sub:'ქვეკატეგორიები და სარჩევი';
 const signature=JSON.stringify([cat,names]);
 if(signature===barSignature)return;
 subjectName.textContent=cat||'All';
 subjectName.title=subjectName.textContent;
 barSignature=signature;categoryBar.replaceChildren();
 for(const name of names){
  const button=document.createElement('button');
  button.type='button';button.className='cat-btn'+(name===(cat||'All')?' active':'');
  button.textContent=name;
  button.onclick=()=>{
   cat=name==='All'?'':name;sub='';
   paintBar();
   if(savedMode||reading){savedList.scrollTop=0;showSaved();return}
   const list=filtered();
   if(!list.length){showEmpty();return}
   choose(list[0]);
  };
  categoryBar.append(button);
 }
 categoryBar.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'});
}
function showEmpty(){
 empty=true;paintMark();
 $('category').textContent=cat;
 $('page').innerHTML='<div class="content"><p>ამ კატეგორიაში ჯერ გაკვეთილი არ არის.</p><button class="gold" id="firstLesson">＋ გაკვეთილი</button></div>';
 $('firstLesson').hidden=!canEditLessons;
 $('firstLesson').onclick=()=>edit({cat,name:'',slides:[page('','')]});
 $('track').replaceChildren();$('controls').hidden=true;
 paintBottom();
}
function paintBottom(){
 const savedTotal=savedItems().length;
 viewToggle.textContent=savedMode||reading?'მთავარი':'შენახულები ('+savedTotal+')';
 bottomActionBtn.disabled=!!preview||empty||savedMode;
 const marked=state.pages[keyOf()]||state.saved[active.id];
 bottomActionBtn.classList.toggle('is-saved-state',!savedMode&&!empty&&!!marked);
 bottomActionBtn.textContent=savedMode?'შენახული მასალა':!empty&&marked?'★ შენახულია':'☆ შენახვა';
}
function showStream(){
 savedMode=false;empty=false;
 $('controls').hidden=false;
 savedView.classList.add('hidden');streamView.classList.remove('hidden');

}
function visibleItems(){
 const q=savedSearchInput.value.trim().toLowerCase();
 return savedItems().filter(({l,i,note})=>{
  if((cat&&cat!==l.cat)||(sub&&subOf(l)!==sub))return false;
  const slides=i===null?l.slides:[l.slides[i]];
  return [l.name,l.cat,note,...slides.map(copyText)].join(' ').toLowerCase().includes(q);
 });
}
function drawSaved(){
 const list=visibleItems();
 savedList.replaceChildren();savedFilterLabel.textContent=(cat||'ყველა')+' · '+list.length;
 for(const {l,i,note} of list){
  const card=document.createElement('article');card.className='saved-card is-active';
  const content=document.createElement('div');content.className='media-stage';
  content.style.cssText='flex-direction:column;gap:14px;padding:16px;overflow-wrap:anywhere';
  const title=document.createElement('h2');title.textContent=i===null?l.name+' · '+l.slides.length+' სლაიდი':l.name+' · მხოლოდ სლაიდი '+(i+1);
  title.style.cssText='font-size:1.1rem;max-width:100%;max-height:22%;overflow:auto';
  const caption=document.createElement('p');caption.textContent=note||(i===null?l.cat:copyText(l.slides[i]));
  caption.style.cssText='max-height:35%;overflow:auto;white-space:pre-wrap;width:100%;text-align:center';
  const open=document.createElement('button');open.className='primary-btn';open.textContent=i===null?'მთელი გაკვეთილის გახსნა':'სლაიდის გახსნა';
  open.onclick=()=>openSaved(l,i);
  content.append(title,caption,open);card.append(content);savedList.append(card);
 }
 if(!list.length){const box=document.createElement('div');box.className='empty-state';box.textContent='შენახული მასალა ვერ მოიძებნა';savedList.append(box)}
}
function showSaved(){
 reading=null;savedMode=true;

 streamView.classList.add('hidden');savedView.classList.remove('hidden');
 drawSaved();paintBottom();
};
savedSearchInput.oninput=drawSaved;
function returnToStream(){
 showStream();const list=filtered();
 if(!list.length)return showEmpty();
 choose(list.includes(active)?active:list[0]);
};
viewToggle.onclick=()=>savedMode||reading?returnToStream():showSaved();
// One horizontal drag on the footer moves one category in the indicated direction.
// Pointer capture keeps the gesture local even if the thumb leaves the pad.
const pad=document.getElementById('categoryPad');
const previous=document.getElementById('subjectPrev');
const following=document.getElementById('subjectNext');
let drag=null, suppressClick=false;
function moveCategory(delta){
 if(preview||isAnyModalOpen()||panel.open||$('zoom').open)return;
 const tabs=Array.from(categoryBar.children);
 if(tabs.length<2)return;
 const current=tabs.findIndex(b=>b.textContent===(cat||'All'));
 const target=tabs[(current+delta+tabs.length)%tabs.length];
 target.click();
 if(savedMode)savedList.scrollTop=0;
}
function releasePad(){
 drag=null;
 pad.classList.remove('moving-left','moving-right');
}
pad.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||drag)return;
 suppressClick=false;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY};
 e.target.setPointerCapture(e.pointerId);
});
pad.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x;
 pad.classList.toggle('moving-left',dx< -10);
 pad.classList.toggle('moving-right',dx>10);
});
pad.addEventListener('pointerup',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 releasePad();
 suppressClick=Math.max(Math.abs(dx),Math.abs(dy))>10;
 if(Math.abs(dx)>=24&&Math.abs(dx)>Math.abs(dy)*1.2)moveCategory(Math.sign(dx));
});
for(const event of ['pointercancel','lostpointercapture']){
 pad.addEventListener(event,e=>{
  if(drag&&drag.id===e.pointerId){releasePad();suppressClick=true}
 });
}
previous.onclick=e=>{if(!suppressClick||e.detail===0)moveCategory(-1)};
following.onclick=e=>{if(!suppressClick||e.detail===0)moveCategory(1)};
pad.addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 e.stopPropagation();e.preventDefault();moveCategory(e.key==='ArrowRight'?1:-1);
});

brandHomeLink.onclick=e=>{e.preventDefault();mixAll(active.id)};
categoryBar.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){categoryBar.scrollLeft+=e.deltaY;e.preventDefault()}
},{passive:false});
function closeNote(){saveVideoModal.classList.add('hidden');}
// Keep both notes independent even while switching the selected scope.
const only=document.getElementById('saveOne'),all=document.getElementById('saveAll');
let scope='all',drafts={};
function selectScope(next){
 drafts[scope]=saveModalNoteInput.value;
 scope=next;
 const single=scope==='one';
 const exists=single?state.pages[keyOf()]:state.saved[active.id]||state.notes[active.id];
 only.setAttribute('aria-pressed',String(single));
 all.setAttribute('aria-pressed',String(!single));
 saveModalNoteInput.value=drafts[scope];
 unsaveFromModalBtn.classList.toggle('hidden',!exists);
 unsaveFromModalBtn.textContent=single?'სლაიდის ამოღება':'გაკვეთილის ამოღება';
 confirmSaveVideoBtn.textContent=exists?'განახლება':'შენახვა';
}
only.onclick=()=>selectScope('one');
all.onclick=()=>selectScope('all');
function openSave(initial){
 if(empty||preview||savedMode)return;
 panel.close();
 saveModalVideoPreview.textContent=active.name;
 only.textContent='მხოლოდ ეს სლაიდი · '+(index+1);
 all.textContent='მთელი გაკვეთილი · '+active.slides.length+' სლაიდი';
 drafts={one:state.pages[keyOf()]?.note||'',all:state.notes[active.id]||''};
 scope=initial;saveModalNoteInput.value=drafts[scope];selectScope(initial);
 saveVideoModal.classList.remove('hidden');
}
bottomActionBtn.onclick=()=>openSave(isSingle()?'one':'all');
cancelSaveModalBtn.onclick=closeSaveModalBtn.onclick=closeNote;
saveVideoModal.onclick=e=>{if(e.target===saveVideoModal)closeNote()};
function finishSave(text){
 closeNote();paintMark();paintBottom();
 if(store())message(text);
}
saveVideoForm.onsubmit=e=>{
 e.preventDefault();
 const note=saveModalNoteInput.value.trim();
 if(scope==='one')state.pages[keyOf()]={note};
 else {state.notes[active.id]=note;state.saved[active.id]=true}
 finishSave(scope==='one'?'სლაიდი შენახულია':'ყველა სლაიდი შენახულია');
};
unsaveFromModalBtn.onclick=()=>{
 const single=scope==='one';
 const note=single?state.pages[keyOf()]?.note:state.notes[active.id];
 if(note&&!confirm('ჩანაწერიც წაიშალოს?'))return;
 if(single)delete state.pages[keyOf()];
 else {delete state.notes[active.id];delete state.saved[active.id]}
 finishSave(single?'სლაიდი ამოღებულია':'გაკვეთილი ამოღებულია');
 if(reading&&isSingle()===single)showSaved();
};
// The table of contents uses the same lesson references as the reader.
// Browsing the outline does not move the reader until the user selects an entry.
function subOf(l){return l.subcategory?.trim()||'ზოგადი'}
function subNames(subject){
 return [...new Set(lessons.filter(l=>!subject||l.cat===subject).map(subOf))];
}
function outline(){
 if(preview||isAnyModalOpen()||panel.open||$('zoom').open)return;
 const savedOnly=!!(savedMode||reading);
 const entries=savedOnly?savedItems():lessons.map(l=>({l,i:null}));
 const marks=markedPages();
 // This selection stays local until a lesson or a bookmark is opened.
 let selected=cat;
 const names=[...new Set([...subjects(),...lessons.map(l=>l.cat),cat])].filter(n=>n&&n!=='All');
 modal(savedOnly?'შენახულების სარჩევი':'სარჩევი',`
 <section id="outline">
  <div class="subjectPicker">
   <select id="tocSubject" aria-label="სანიშნეებისა და სარჩევის კატეგორია">
    <option value="">ყველა</option>
    ${names.map(n=>'<option value="'+esc(n)+'">'+esc(n)+'</option>').join('')}
   </select>
  </div>
  <details id="bookmarks">
   <summary id="markCount" aria-live="polite"></summary>
   <div id="markList"></div>
  </details>
  <div id="tocList"></div>
 </section>`);
 const picker=$('tocSubject');picker.value=selected;
 function drawMarks(){
  const visible=marks.filter(({l})=>!selected||l.cat===selected);
  $('markCount').textContent='სანიშნეები · '+visible.length;
  const shelf=$('markList');shelf.replaceChildren();
  if(!visible.length){
   shelf.textContent=marks.length?'ამ კატეგორიაში სანიშნე არ გაქვს. სხვა საგნების სანახავად აირჩიე „ყველა“.':'სანიშნეს დასამატებლად შეეხე სლაიდის ზედა ლენტს.';
  }
  for(const {l,s,i} of visible){
   const b=document.createElement('button');
   b.innerHTML='<small>'+esc(l.cat)+' › '+esc(subOf(l))+'</small><b>'+esc(l.name)+' · '+(i+1)+' / '+l.slides.length+'</b><span>'+esc(s.type==='image'?s.alt:s.title)+'</span>';
   b.onclick=()=>resumeAt(l,i);shelf.append(b);
  }
 }
 function enter(l,i,n,sectionOnly=false){
  panel.close();cat=l.cat;sub=sectionOnly?subOf(l):'';
  if(savedOnly){
   savedSearchInput.value='';reading={l,i};choose(l,i??n,true);
  }else choose(l,n);
 }
 function branch(parent,label,marked){
  const node=document.createElement('details');
  node.open=false;
  const title=document.createElement('summary');
  title.textContent=label;
  if(marked){title.className='hasMark';title.title='შეიცავს სანიშნეს'}
  node.append(title);parent.append(node);return node;
 }
 function draw(){
  drawMarks();
  const results=$('tocList');results.replaceChildren();
  const tree=new Map();
  for(const {l,i} of entries){
   if(selected&&selected!==l.cat)continue;
   const section=subOf(l);
   const pages=l.slides.map((s,n)=>({s,n,marked:!!prefs.marks[keyOf(l,n)]})).filter(({n})=>i===null||n===i);
   if(!pages.length)continue;
   if(!tree.has(l.cat))tree.set(l.cat,new Map());
   const topics=tree.get(l.cat);
   if(!topics.has(section))topics.set(section,[]);
   topics.get(section).push({l,i,pages,marked:pages.some(p=>p.marked)});
  }
  if(!tree.size){results.textContent='ამ არჩევანით მასალა ვერ მოიძებნა.';return}
  for(const [name,groups] of tree){
   const subject=selected?results:branch(results,name,[...groups.values()].some(items=>items.some(x=>x.marked)));
   for(const [section,items] of groups){
    const group=branch(subject,section,items.some(x=>x.marked));
    for(const {l,i,pages,marked} of items){
     const current=!empty&&!savedMode&&l===active&&i===(reading?.i??null);
     const box=branch(group,l.name+(i===null?'':' · სლაიდი '+(i+1)),marked);
     for(const {s,n,marked:flag} of pages){
      const button=document.createElement('button');
      button.setAttribute('aria-current',current&&n===index?'step':'false');
      if(flag)button.className='hasMark';
      button.innerHTML='<span>'+String(n+1).padStart(2,'0')+'</span><span>'+esc(s.type==='image'?s.alt:s.title)+'</span>';
      button.onclick=()=>flag&&!savedOnly?resumeAt(l,n):enter(l,i,n);
      box.append(button);
     }
    }
    if(items.length>1){
     const only=document.createElement('button');only.className='onlySection';
     only.textContent='მხოლოდ ეს ქვეკატეგორია';
     only.onclick=()=>enter(items[0].l,items[0].i,0,true);
     group.append(only);
    }
   }
  }
 }
 picker.onchange=()=>{selected=picker.value;draw()};draw();
}
contentsBtn.onclick=outline;
window.feed={refresh(){
 const old=profileKey;loadPrefs();if(old!==profileKey){panel.close();paintMark();setOrderButton()}
 $('account').hidden=!canEditLessons||!!reading;
 if(empty&&!preview)showEmpty();
 paintBar();paintBottom();
}};
start();
})(()=>state.categories);
