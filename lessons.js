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
 if(kind==='power-grid'||kind==='fraction-bars')return mathFigure(kind);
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
// Enable only after applying the migration in a separate Supabase project.
const cloud=window.ACADEMY_CLOUD===true;
const ownerId=()=>currentUser?.id||'guest';
const dataKey=()=> 'gefre.slides.v1'+(currentUser?'.'+currentUser.id:'');
function blankState(){return {pages:{},pos:{},saved:{},notes:{},passed:{},large:false,days:{},seen:{},errors:{},review:{},reports:{},resume:{},known:{},less:{},correct:{}}}
function readState(){
 const data=blankState();try{Object.assign(data,JSON.parse(localStorage.getItem(dataKey())))}catch{}return data;
}
let syncStatus=cloud?'ლოკალური ასლი':'ამ მოწყობილობაზე',syncTimer,syncing=false,epoch=0,ready=false,change=0;
function saveLocal(){
 localStorage.setItem(dataKey(),JSON.stringify(state));
 localStorage.setItem(profileKey,JSON.stringify(prefs));
}
function dirty(){
 if(!cloud||!currentUser)return;
 change++;state.pending=true;
 clearTimeout(syncTimer);syncTimer=setTimeout(()=>synchronize(),1600);
}
function status(t){syncStatus=t;if($('syncInfo'))$('syncInfo').textContent=t}
function restore(row){
 state={...blankState(),...row.payload.state,rev:row.rev,pending:false};
 prefs=row.payload.prefs;saveLocal();runs.clear();if(savedMode)drawSaved();else if(!empty&&!preview)render();
}
async function synchronize(manual=false){
 if(!cloud||!sbClient||!currentUser||syncing||!ready)return;
 const owner=currentUser.id,token=epoch;
 syncing=true;status('სინქრონიზაცია…');
 try{
  const table=()=>sbClient.from('academy_progress');
  const {data:row,error}=await table().select('rev,payload').eq('owner',owner).maybeSingle();
  if(token!==epoch)return;
  if(error)throw error;
  if(row&&row.rev!==(state.rev||0)){
   if(!state.pending){restore(row);status('განახლდა ანგარიშიდან');if(manual)dashboard();return}
   status('ორი განსხვავებული ასლი · გახსენი სინქრონიზაცია');
   if(!manual)return;
   modal('აირჩიე ასლი','<p>არჩეული ასლი ჩაანაცვლებს მეორეს. ადგილობრივი სარეზერვო ასლი დარჩება ბრაუზერში.</p><div id="versions"></div>');
   const backup=()=>localStorage.setItem(dataKey()+'.backup.'+Date.now(),JSON.stringify({local:{state,prefs},remote:row}));
   el($('versions'),'ანგარიშიდან აღდგენა',()=>{backup();restore(row);dashboard()});
   el($('versions'),'ამ მოწყობილობის ასლის ატვირთვა',()=>{backup();state.rev=row.rev;store();dashboard()});return;
  }
  if(state.pending||!row){
   const stamp=change,rev=(row?.rev||0)+1,payload=structuredClone({state,prefs});
   const write=row?table().update({rev,payload}).eq('owner',owner).eq('rev',row.rev):table().insert({owner,rev,payload});
   const result=await write.select('rev').single();
   if(epoch!==token)return;
   if(result.error)throw result.error;
   state.rev=rev;state.pending=stamp!==change;saveLocal();
  }
  status('სინქრონიზებულია');
 }catch{if(token===epoch)status('სინქრონიზაცია ვერ მოხერხდა · ასლი ბრაუზერშია')}
 finally{if(token===epoch){syncing=false;if(change&&state.pending&&syncStatus==='სინქრონიზებულია')syncTimer=setTimeout(()=>synchronize(),2000)}}
}
async function catalog(){
 const token=epoch;
 let packs=[],own=[],published=[];
 try{packs=await dbCall('getAll',undefined,true)}catch{}
 if(canEditLessons)try{own=await dbCall('getAll')}catch{}
 if(cloud&&sbClient)try{
  const {data,error}=await sbClient.from('academy_lessons').select('id,body').eq('stage','published');
  if(!error)published=data.map(row=>({...row.body,id:'pub-'+row.id}));
 }catch{}
 if(token!==epoch)return;
 const merged=new Map(examples.map(l=>[l.id,l]));
 for(const l of [...packs,...published,...own])if(!examples.some(e=>e.id===l.id)){try{if(valid(l))merged.set(l.id,l)}catch{}}
 lessons=[...merged.values()];runs.clear();
 if(inMenu&&screen==='main'&&!byId('lookup').value)showHome('main',route);const current=merged.get(active.id);
 if(!preview&&!savedMode&&!empty&&current){active=current;index=Math.min(index,current.slides.length-1);render()}
 paintBar();paintBottom();
}
async function changeProfile(){
 if(homeUI){scopePath=[];if(inMenu){visited=false;route=[];screen='main'}}
 epoch++;syncing=false;clearTimeout(syncTimer);change=0;ready=false;
 panel.close();$('zoom').close();closeNote();lock(false);editing=preview=reading=null;trail=[];runs.clear();
 $('continue').replaceChildren();savedList.replaceChildren();savedSearchInput.value='';saveModalNoteInput.value='';
 state=readState();lessons=[...examples];cat=sub='';showStream();active=lessons[0];index=0;render();if(inMenu)showHome();
 const token=epoch;ready=true;status('ამ მოწყობილობაზე');
 await Promise.all([synchronize(),catalog()]);
 if(token===epoch){if(inMenu){launch();return}followLink();if(!location.hash?.startsWith('#slide=')&&state.cat){const a=state.resume['@'+state.cat];if(locate(a))resumeButton($('continue'),state.cat)}}
}
async function queueStudio(){
 const token=epoch;
 modal('გაკვეთილების განხილვა','<div id="queue"></div>');
 const box=$('queue');
 const {data,error}=await sbClient.from('academy_lessons').select('*').eq('stage','pending');
 if(token!==epoch)return;
 if(error){box.textContent='შეამოწმე ბაზის პარამეტრები';return}
 if(!data.length)box.textContent='განსახილველი მასალა არ არის.';
 for(const row of data){
  try{if(!valid(row.body))continue}catch{continue}
  el(box,row.body.name+' · დათვალიერება',()=>{
   preview={active,index,queue:true};panel.close();lock(true);choose({...row.body,id:'pub-'+row.id},0);
  });
  if(isAdminUser)for(const [stage,label] of [['published','გამოქვეყნება'],['rejected','უარყოფა']])el(box,label,async()=>{
   if(!confirm(row.body.name+' · '+label+'?'))return;
   const {error}=await sbClient.from('academy_lessons').update({stage}).eq('id',row.id).eq('stage','pending').select('id').single();
   if(error)return alert('ცვლილება ვერ შესრულდა');await catalog();queueStudio();
  });
 }
 if(isAdminUser){
  const {data}=await sbClient.from('academy_reports').select('slide,note').limit(100);
  for(const r of data||[]){const line=document.createElement('p');line.textContent=r.slide+' · '+r.note;box.append(line)}
 }
}
async function submitLesson(l){
 if(!confirm('გაიგზავნოს განსახილველად? დამტკიცების შემდეგ გაკვეთილი საჯარო იქნება.'))return;
 const {error}=await sbClient.from('academy_lessons').insert({owner:currentUser.id,body:l});
 alert(error?'ვერ გაიგზავნა · შეამოწმე ზომა და წვდომა':'გაიგზავნა განსახილველად');
}


const drills={input:'პასუხის ჩაწერა',blank:'გამოტოვებული სიტყვა',match:'წყვილები',order:'დალაგება',spot:'ფოტოზე მონიშვნა',steps:'ნაბიჯები',card:'ორმხრივი ბარათი'};
const graded=s=>['quiz','input','blank','match','order','spot'].includes(s.type);
const lines=s=>String(s.task||'').split('\n').map(x=>x.trim()).filter(Boolean);
const normalize=x=>String(x).trim().normalize().toLowerCase().replace(/\s/g,'').replace('−','-').replace(',','.');
function taskOK(s){
 const a=lines(s);
 if(s.type==='spot')return !!s.src&&a.length===1&&/^\d{1,3} *, *\d{1,3} *, *\d{1,3}$/.test(a[0])&&a[0].split(',').every((x,i)=>+x<=100&&(i<2||+x>0));
 if(s.type==='match')return a.length>=2&&a.every(x=>x.split('=').length===2&&x.split('=').every(filled))&&new Set(a.map(x=>x.split('=')[1].trim())).size===a.length;
 if(s.type==='order')return a.length>=2&&new Set(a).size===a.length;
 if(s.type==='card')return filled(s.text);
 return !(s.type in drills)||!!a.length;
}
function exercise(type,title,task,text=''){return {...page(title,text),type,task}}
const workshop={id:'practice',cat:'მათემატიკა',subcategory:'ხარისხები',name:'ხარისხები • პრაქტიკა',slides:[
 exercise('card','რას ნიშნავს 2⁻³?','','2⁻³ = 1/2³ = 1/8'),
 exercise('steps','რატომ მივიღეთ 1/8?','2¹ = 2\n2⁰ = 2 ÷ 2 = 1\n2⁻¹ = 1 ÷ 2 = 1/2\n2⁻² = 1/4\n2⁻³ = 1/8'),
 exercise('input','რას უდრის 4⁻²?','1/16\n0.0625','4⁻² = 1/(4 × 4) = 1/16'),
 exercise('blank','5⁰ = ___','1','5¹ ÷ 5 = 1'),
 exercise('match','შეაწყვილე ტოლი მნიშვნელობები','3²=9\n3⁰=1\n3⁻²=1/9'),
 exercise('order','დაალაგე ზრდადობით','2⁻²\n2⁰\n2²'),
 {...exercise('spot','შეეხე ¼-ის შესაბამის მონაკვეთს','12,50,13','პირველი ნაწილი ოთხიდან ერთია.'),alt:'ოთხ თანაბარ ნაწილად დაყოფილი ზოლი, მარცხენა მეოთხედი ოქროსფერია',src:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAyAAAADICAIAAACf7RJNAAAEGUlEQVR4nO3YwUkDURRAUSOxiVSQVUgRwQ5swbWkgWADknVasAOxHpvIxp0IGgjkTgbHc3Yz/y/e4i0uf7ZeLW8AAOjcjj0AAMDUCCwAgJjAAgCIzb9/vL0+jzUH03D/sPv5015xIXvFEOwVQ/jaKy9YAAAxgQUAEBNYAACx+amDu4/3a87B33VcbM6//Pj0MtwkTMlhvz3/sr3iTPaKIfy6V16wAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAICawAABiAgsAIDY/dXBcbK45B//EYb8dewQmyF4xBHvFJbxgAQDEBBYAQExgAQDEZuvVcuwZAAAmxQsWAEBMYAEAxD4BmkUgzrWIfJwAAAAASUVORK5CYII='}
]};
examples.find(x=>x.id==='powers').slides.at(-1).hint='მინუსი მაჩვენებელშია. 5² ჯერ გამოთვალე და შემდეგ აიღე მისი შებრუნებული რიცხვი.';
examples.find(x=>x.id==='powers').related='zero-power,fraction-sub';
examples.find(x=>x.id==='fraction-sub').related='powers';
examples.find(x=>x.id==='zero-power').related='powers';
examples.push(workshop);
// Five interactive lessons use the same slide IDs, notes and scoring as the reader.
const labScope='ლაბორატორია';
function labMode(path=scopePath){return path[0]===labScope}
function lab(id,cat,subcategory,name,title,guide,summary,question,options,key,explain,draw){
 return {id:'lab-'+id,cat,subcategory,name,draw,slides:[page(title,guide),page('რა შევამჩნიეთ?',summary),quiz(question,options,key,explain)]};
}
const labs=[
 lab('tri','მათემატიკა','გეომეტრია','სამკუთხედის კუთხეები','იპოვე მართი კუთხე','გადაადგილე ზედა წვერო. სცადე, ერთი კუთხე 90° გახდეს.','სამკუთხედის შიდა კუთხეების ჯამი ყოველთვის 180°-ია. თუ ორი მათგანი იცი, მათი ჯამი 180°-ს გამოაკელი.','ორი კუთხეა 35° და 55°. რამდენია მესამე?',['80°','90°','100°'],1,'180° − 35° − 55° = 90°.',triangleLab),
 lab('fall','ფიზიკა','მექანიკა','თავისუფალი ვარდნა','სად დაეცემა უფრო მალე?','აირჩიე ციური სხეული და გაუშვი ბურთი 10 მეტრიდან. ჰაერის წინააღმდეგობას არ ვითვალისწინებთ.','უძრაობიდან ვარდნისას გავლილი მანძილია g × t² / 2. ერთსა და იმავე სიმაღლეზე, რაც მეტია სიმძიმის აჩქარება, მით ნაკლები დრო სჭირდება ვარდნას.','სად გასტანს ვარდნა ყველაზე დიდხანს?',['მთვარეზე','მარსზე','დედამიწაზე'],0,'მთვარეზე სიმძიმის აჩქარება ამ სამიდან ყველაზე მცირეა.',fallLab),
 lab('orbit','ასტრონომია','მზის სისტემა','პლანეტის ორბიტა','შეცვალე ორბიტა','ლურჯი წერტილი დედამიწაა. შეცვალე ოქროსფერი პლანეტის ორბიტა. მანძილები სქემატურია.','მზის გარშემო წრიულ ორბიტაზე პერიოდი წლებად დაახლოებით r√r-ია, როცა r ასტრონომიულ ერთეულებშია. ერთი ასეთი ერთეული დედამიწისა და მზის საშუალო მანძილია.','თუ ორბიტის რადიუსი 4-ჯერ გაიზარდა, როგორ შეიცვლება პერიოდი?',['2-ჯერ გაიზრდება','4-ჯერ გაიზრდება','8-ჯერ გაიზრდება'],2,'4 × √4 = 8. შორეულ პლანეტას მეტი დრო სჭირდება.',orbitLab),
 lab('atoms','ქიმია','მოლეკულები','მოლეკულის აწყობა','ააწყვე მოლეკულა','შეარჩიე ატომები ფორმულის მიხედვით. შემდეგ სცადე სხვა მოლეკულებიც.','ფორმულაში პატარა ციფრი მის წინ მდგომი ელემენტის ატომების რაოდენობას აღნიშნავს. ციფრის გარეშე ერთი ატომი იგულისხმება. მოდელები სქემატურია.','სულ რამდენი ატომია CO₂-ის ერთ მოლეკულაში?',['2','3','4'],1,'ერთი ნახშირბადი და ორი ჟანგბადი სულ სამი ატომია.',atomLab),
 lab('time','History','ევროპა','გერმანიის გაერთიანება','კედელი და საზღვარი','აირჩიე წელი. სქემა აჩვენებს ორ გერმანულ სახელმწიფოსა და ბერლინს. საზღვრები პირობითია.','ბერლინის კედლის გახსნა და გერმანიის გაერთიანება სხვადასხვა მოვლენაა. კედელი ბერლინში ყოფდა ქალაქის ნაწილებს, ხოლო ორ სახელმწიფოს შორის საზღვარი 1990 წლამდე არსებობდა.','რომელ წელს გაერთიანდა გერმანია?',['1961','1989','1990'],2,'გერმანია 1990 წლის 3 ოქტომბერს გაერთიანდა.',timeLab)
];
examples.push(...labs.map(({draw,...lesson})=>lesson));
function labList(){return labs.map(x=>examples.find(l=>l.id===x.id))}
function enterLab(i,pageIndex=0){
 leave();panel.close();scopePath=[labScope];trail=[];sub=cat='';
 choose(labList()[i],pageIndex);
}
function labShelf(body){
 const titles=['გეომეტრია','ფიზიკა','კოსმოსი','ქიმია','ისტორია'];
 const symbols=['M4 25 13 5l15 20H4ZM11 25q0-5-5-6M18 25v-5h5v5','M5 27h22M16 4v9m-4-4 4 4 4-4M21 20a5 5 0 1 1-10 0 5 5 0 0 1 10 0','M26 16a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14C-15 35 44 8 24 11','M12 4h8m-6 0v9L6 25q-1 3 3 3h14q4 0 3-3l-8-12V4M10 20h12','M4 26h24M7 22V13m9 9V13m9 9V13M3 10l13-6 13 6Z'];
 const shelf=document.createElement('section');shelf.className='labShelf';
 const list=labList();
 shelf.innerHTML='<h2>ლაბორატორია <small>'+list.filter(l=>state.correct[keyOf(l,2)]).length+' / 5</small></h2><div></div>';
 list.forEach((l,i)=>{
  const b=el(shelf.querySelector('div'),'',()=>enterLab(i),'labTile');
  b.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+symbols[i]+'"/></svg>'+titles[i];
  if(state.correct[keyOf(l,2)])b.classList.add('solved');
  b.setAttribute('aria-label',titles[i]+' · '+l.name);
 });
 body.append(shelf);
}
function mountLab(box,unit,config){
 const view=document.createElement('div');view.className='experiment';
 view.innerHTML='<svg class="stage" viewBox="0 0 300 154" role="img" aria-label="'+esc(unit.name)+'"></svg><div class="labInfo" role="status"></div><div class="labTools"></div>';
 box.append(view);
 const stage=view.firstChild,info=view.children[1],tools=view.lastChild;
 const button=(label,fn)=>el(tools,label,fn,'labKey');
 const slider=(name,max,start,fn)=>{
  const s=document.createElement('input');s.type='range';s.min=0;s.max=max;s.value=start;s.setAttribute('aria-label',name);s.oninput=()=>fn(+s.value);tools.append(s);return s;
 };
 unit.draw(stage,info,button,slider,config);
 if(config)return;
 el(box,'შეამოწმე ცოდნა →',()=>choose(active,2,true),'related labTest');
}
function triangleLab(svg,out,button,slider,c={x:118,y:104}){
 let x=c.x,y=130-c.y;
 const paint=()=>{
  const a=Math.atan2(130-y,x-44)*180/Math.PI,b=Math.atan2(130-y,256-x)*180/Math.PI;
  const angles=[a,b,180-a-b].map(v=>Math.round(v*10)/10);
  svg.innerHTML='<path d="M44 130H256L'+x+' '+y+'Z" fill="#dfa33126" stroke="currentColor" stroke-width="2"/><path d="M'+x+' '+y+'V130" stroke="currentColor" stroke-dasharray="3 5" opacity=".55"/><circle cx="'+x+'" cy="'+y+'" r="16" fill="#eeae352e"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="#ffbf46" stroke="#fff1c4" stroke-width="2"/><text x="44" y="148">A</text><text x="256" y="148">B</text><text x="'+(x+20)+'" y="'+(y+4)+'">C</text>';
  out.textContent=angles.map((v,i)=>'ABC'[i]+' '+v+'°').join('  ·  ')+(angles.includes(90)?'  ✓':'');
 };
 svg.classList.add('dragPoint');
 function move(e){
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  x=Math.round(Math.max(24,Math.min(276,pt.x)));y=Math.round(Math.max(20,Math.min(106,pt.y)));
  for(const edge of [44,256])if(Math.abs(x-edge)<6)x=edge;
  paint();
 }
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);move(e)};
 svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))move(e)};
 for(const [label,X,Y] of [['90°',44,30],['45° + 45°',150,24],['თავიდან',c.x,130-c.y]])button(label,()=>{x=X;y=Y;paint()});
 paint();
}
function fallLab(svg,out,button,slider,c={h:10,planet:2}){
 let g=[1.62,3.71,9.81][c.planet],frame;
 const sets=[['მთვარე',1.62],['მარსი',3.71],['დედამიწა',9.81]];
 svg.innerHTML='<path stroke="currentColor" d="M24 141H276M48 16V141M42 16h12M42 78h12"/><text x="82" y="22">'+c.h+' მ</text><text x="77" y="82">'+c.h/2+' მ</text><path stroke="currentColor" opacity=".4" stroke-dasharray="2 4" d="M150 16V141"/><circle cx="150" cy="16" r="9" fill="#f7bd55"/>'+sets.map(([name,v],i)=>'<text x="228" y="'+(50+i*25)+'">'+name+' '+Math.sqrt(2*c.h/v).toFixed(2)+' წმ</text>').join('');
 const ball=svg.querySelector('circle');
 const buttons=sets.map(([label,v])=>button(label,()=>{g=v;reset()}));
 const play=button('გაშვება',()=>{
  cancelAnimationFrame(frame);const start=performance.now(),end=Math.sqrt(2*c.h/g);
  const tick=now=>{
   if(!svg.isConnected||(panel.contains(svg)&&!panel.open)||inMenu||savedMode||document.hidden)return;
   const t=Math.min(end,Math.max(0,(now-start)/1000));
   ball.setAttribute('cy',16+116*g*t*t/(2*c.h));
   out.textContent='g = '+g+' მ/წმ²  ·  '+t.toFixed(2)+' წმ';
   if(t<end)frame=requestAnimationFrame(tick);else play.textContent='ხელახლა';
  };tick(matchMedia('(prefers-reduced-motion: reduce)').matches?start+10000:start);
 });
 function reset(){cancelAnimationFrame(frame);ball.setAttribute('cy',16);out.textContent='g = '+g+' მ/წმ²';play.textContent='გაშვება';buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(sets[i][1]===g)))}
 reset();
}
function orbitLab(svg,out,button,slider,c={radius:2}){
 let r=c.radius,t=0,frame,running=false,last=0;
 svg.innerHTML='<g transform="translate(150 77)"><circle r="9" fill="#ffbd38"/><circle r="15" fill="#ffbd3833"/><circle r="30" fill="none" stroke="#74bfff" opacity=".65"/><circle class="orbit" fill="none" stroke="currentColor" stroke-dasharray="3 3"/><circle class="earth" r="4" fill="#74bfff"/><circle class="body" r="5" fill="#ffbe55"/></g>';
 const mark=(name,a,d)=>svg.querySelector(name).setAttribute('transform','rotate('+a+') translate('+d+' 0)');
 function paint(){
  const period=r**1.5,d=16+14*r;
  svg.querySelector('.orbit').setAttribute('r',d);
  mark('.earth',-360*t,30);mark('.body',145-360*t/period,d);
  const caption=r+' ა.ე. · პერიოდი '+period.toFixed(2)+' წელი';if(out.textContent!==caption)out.textContent=caption;
 }
 const range=slider('ორბიტის რადიუსი',7,r*2-1,n=>{r=(n+1)/2;t=0;paint()});
 range.min=0;
 function tick(now){
  if(!svg.isConnected||(panel.contains(svg)&&!panel.open)||inMenu||savedMode||document.hidden||(panel.open&&!panel.contains(svg))){stop();return}
  t+=Math.min(64,now-last)/6000;last=now;paint();frame=requestAnimationFrame(tick);
 }
 function stop(){cancelAnimationFrame(frame);running=false;play.textContent='გაშვება'}
 const play=button('გაშვება',()=>{if(running)return stop();last=performance.now();running=true;play.textContent='პაუზა';frame=requestAnimationFrame(tick)});
 button('1 თვე +',()=>{stop();t+=1/12;paint()});
 button('თავიდან',()=>{stop();t=0;paint()});
 paint();
}
function atomLab(svg,out,button,slider,c={target:0}){
 const targets=[['H₂O','წყალი','HHO',[[150,54],[98,95],[202,95]],'OHH'],['CO₂','ნახშირორჟანგი','COO',[[150,74],[72,74],[228,74]],'COO'],['O₂','ჟანგბადი','OO',[[115,74],[185,74]],'OO']];
 const colors={O:'#ff9475',C:'#bbbbd9',H:'#ffc65b'};
 let target=c.target,chosen='';
 function paint(){
  const [formula,name,goal,points,atoms]=targets[target],ok=chosen.split('').sort().join('')===goal;
  const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(c==='H'?17:23)+'" fill="'+colors[c]+'"/><text x="'+x+'" y="'+(y+6)+'" style="fill:#25190e;font-size:18px;font-weight:bold">'+c+'</text>';
  const bonds=points.slice(1).map(([x,y])=>'<path d="M'+points[0].join(' ')+'L'+x+' '+y+'" stroke="currentColor" stroke-width="5"/>').join('');
  svg.innerHTML=(ok?bonds+points.map(([x,y],i)=>dot(x,y,atoms[i])).join(''):Array.from(goal,(_,i)=>{
   const x=150+(i-(goal.length-1)/2)*78;
   return chosen[i]?dot(x,72,chosen[i]):'<circle cx="'+x+'" cy="72" r="24" fill="none" stroke="currentColor" stroke-dasharray="4 4"/>';
  }).join(''))+'<text x="150" y="143">'+name+' · '+formula+'</text>';
  out.textContent=ok?'სწორია ✓':chosen.length===goal.length?'სცადე სხვა კომბინაცია':'ატომები · '+chosen.length+' / '+goal.length;
  keys.forEach(b=>b.disabled=chosen.length===goal.length);
  undo.disabled=!chosen;next.disabled=!ok;
 }
 const keys=['H','O','C'].map(c=>button(c,()=>{chosen+=c;paint()}));
 const undo=button('წაშლა',()=>{chosen=chosen.slice(0,-1);paint()});
 const next=button('შემდეგი →',()=>{target=(target+1)%3;chosen='';paint()});
 paint();
}
function timeLab(svg,out,button,slider){
 const events=['შეიქმნა ორი გერმანული სახელმწიფო. ბერლინი უკვე დაყოფილი იყო.','13 აგვისტოს დაიწყო ბერლინის კედლის მშენებლობა.','9 ნოემბერს ბერლინის კედელზე გადასასვლელები გაიხსნა.','3 ოქტომბერს გერმანია გაერთიანდა.'];
 const years=[1949,1961,1989,1990];
 const range=slider('აირჩიე ისტორიული მოვლენა',3,0,paint);
 const keys=years.map((y,i)=>button(String(y),()=>paint(i)));
 function paint(i){
  range.value=i;range.setAttribute('aria-valuetext',years[i]);keys.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  const west='M98 10L140 18L161 11L167 36L142 57L152 83L141 116L174 139L100 147L60 126L68 94L44 74L59 39L99 41Z';
  const east='M167 36L202 18L237 33L230 62L248 86L210 97L184 91L141 116L152 83L142 57Z';
  const whole='M98 10L140 18L161 11L167 36L202 18L237 33L230 62L248 86L210 97L184 91L141 116L174 139L100 147L60 126L68 94L44 74L59 39L99 41Z';
  svg.innerHTML='<path d="'+(i===3?whole:west)+'" fill="#e6b85c50" stroke="currentColor"/><path d="'+(i===3?'':east)+'" fill="'+(i===3?'#e6b85c50':'#6199bc66')+'" stroke="currentColor"/>'+
   (i===3?'<text x="132" y="93">გერმანია</text>':'<text x="98" y="76">დასავლეთი</text><text x="194" y="47">აღმოსავლეთი</text>')+
   '<circle cx="206" cy="65" r="6" fill="#ffc143"/><text x="206" y="86">ბერლინი</text>'+
   (i===1?'<path d="M206 58v14" stroke="#38170d" stroke-width="3"/>':'')+'<text x="245" y="137">'+years[i]+'</text>';
  out.textContent=events[i];
 }
 paint(0);
}

// Each course points at normal lessons. No parallel copy of learner progress.
const powersCourse={
 title:'ხარისხები და წილადები',
 ids:['power-basics','power-product','zero-power','powers','fraction-base','fraction-sub','power-check']
};
const mathLesson=(id,name,slides,subcategory='ხარისხები')=>({id,cat:'მათემატიკა',subcategory,name,slides});
examples.push(
 mathLesson('power-basics','ფუძე და მაჩვენებელი',[
  page('რა განსხვავებაა 3 × 4-სა და 3⁴-ს შორის?','3 × 4 ნიშნავს ოთხი სამიანის შეკრებას.\n3 + 3 + 3 + 3 = 12\n\n3⁴ ნიშნავს ოთხი სამიანის გამრავლებას.\n3 × 3 × 3 × 3 = 81'),
  page('რას გვეუბნება პატარა ოთხიანი?','3⁴-ში ფუძეა 3, მაჩვენებელი კი 4. ის გვიჩვენებს, რამდენჯერ გვხვდება 3 მამრავლად.','power-grid'),
  quiz('რამდენია 2⁴?',['6','8','16'],2,'2 × 2 × 2 × 2 = 16. ოთხი ორიანი გვაქვს მამრავლად.')
 ]),
 mathLesson('power-product','ერთი და იმავე ფუძის ხარისხები',[
  page('შეგიძლია ისე გადააჯგუფო, როგორც გირჩევნია','4 × 3³ = 4 × 3 × 3 × 3\n\nპირველი ორი მამრავლი ერთად ავიღოთ, შემდეგ დანარჩენი ორი.\n\n(4 × 3) × (3 × 3) = 12 × 9 = 108'),
  page('რატომ ვკრებთ მაჩვენებლებს?','3² × 3³ = (3 × 3) × (3 × 3 × 3)\n\nსულ ხუთი სამიანი მივიღეთ. ამიტომ 3² × 3³ = 3⁵. ამ წესისთვის ფუძეები ერთნაირი უნდა იყოს.'),
  quiz('რომელი გამოსახულებაა 2³ × 2⁴-ის ტოლი?',['2⁷','2¹²','4⁷'],0,'სამი ორიანი და კიდევ ოთხი ორიანი სულ შვიდი მამრავლია.')
 ]),
 mathLesson('fraction-base','ტოლი წილადები',[
  page('ერთი და იგივე ნაწილი','შეცვალე ქვედა ზოლის დაყოფა. ორი მეოთხედი, სამი მეექვსედი და ოთხი მერვედი ზუსტად იმავე სიგრძეს იკავებს, რასაც ნახევარი.','fraction-bars'),
  page('როგორ შევცვალოთ მნიშვნელი?','თუ მრიცხველსაც და მნიშვნელსაც ერთსა და იმავე არანულოვან რიცხვზე გავამრავლებთ, წილადის მნიშვნელობა იგივე დარჩება.\n\n2/3 = (2 × 3)/(3 × 3) = 6/9'),
  quiz('რისი ტოლია 5/9, თუ მნიშვნელი 27 უნდა გახდეს?',['5/27','15/27','10/27'],1,'9 × 3 = 27. მრიცხველიც 3-ზე უნდა გავამრავლოთ, ამიტომ 5 × 3 = 15.')
 ],'წილადები'),
 mathLesson('power-check','შემაჯამებელი ტესტი',[
  quiz('რა არის 4 × 3³-ის სწორი ჩანაწერი?',['(4 × 3)³','(4 × 3) × (3 × 3)','4 × 3 × 3'],1,'მაჩვენებელი 3 მხოლოდ სამიანს ეკუთვნის. ოთხიანი ერთხელ გვხვდება.'),
  quiz('რას უდრის 2⁰ + 2⁻²?',['1/4','5','5/4'],2,'2⁰ = 1, ხოლო 2⁻² = 1/4. მივიღეთ 4/4 + 1/4 = 5/4.'),
  quiz('რას უდრის 3/2² − 1/2³?',['5/8','2/8','1/4'],0,'3/4 = 6/8. გავაკლოთ 1/8 და დაგვრჩება 5/8.')
 ],'შემოწმება')
);
const tips={
 'power-basics':['დაწერე ოთხი ორიანი და მათ შორის გამრავლების ნიშნები ჩასვი.'],
 'power-product':['დაითვალე, სულ რამდენჯერ შეგხვდება 2 მამრავლად.'],
 'zero-power':['გაიხსენე 12¹ და გაყავი ფუძეზე.'],
 'fraction-base':['რამდენზე გაამრავლე 9, რომ 27 მიგეღო? იგივე გააკეთე მრიცხველშიც.'],
 'fraction-sub':['ჯერ 5 გაამრავლე 3-ზე. გამოკლებისას საერთო მნიშვნელი უცვლელი რჩება.'],
 'power-check':['დააკვირდი, რომელ რიცხვს უწერია მაჩვენებელი.','ჯერ ცალ-ცალკე გამოთვალე ორივე ხარისხი.','ორივე წილადი მერვედებში გადაიყვანე.']
};
for(const l of examples)l.slides.filter(graded).forEach((s,i)=>{
 if(tips[l.id]?.[i])s.hint=tips[l.id][i];
});
const barRow=(n,y,label)=>'<text x="4" y="'+(y+22)+'" fill="currentColor" font-size="17">'+label+'</text>'+
  Array.from({length:n},(_,i)=>'<rect x="'+(52+i*240/n)+'" y="'+y+'" width="'+(240/n-3)+'" height="32" rx="5" fill="currentColor" fill-opacity="'+(i<n/2?'.87':'.1')+'" stroke="currentColor" stroke-opacity=".5"/>').join('');
function mathFigure(kind){
 const bars=kind==='fraction-bars';
 const content=bars?barRow(2,10,'1/2')+barRow(4,58,'2/4'):
  [0,1,2,3].map(i=>'<rect x="'+(8+76*i)+'" y="18" width="48" height="48" rx="12" fill="currentColor" fill-opacity=".11" stroke="currentColor"/><text x="'+(32+76*i)+'" y="50" font-size="24" text-anchor="middle" fill="currentColor">3</text>'+(i<3?'<text x="'+(70+76*i)+'" y="49" font-size="20" text-anchor="middle" fill="currentColor">×</text>':'')).join('');
 return '<svg class="mathFigure" viewBox="0 0 300 '+(bars?100:84)+'" role="img" aria-label="'+(bars?'ნახევარი და ორი მეოთხედი ერთნაირი სიგრძისაა':'ოთხი სამიანის ნამრავლი')+'">'+content+'</svg>';
}

const dayKey=(date=new Date())=>[date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
function daily(){return state.days[dayKey()]??={sec:0,seen:{},topics:{},right:0,total:0}}
function address(l=active,i=index){return {id:l.id,k:keyOf(l,i),i}}
function locate(a){
 const l=lessons.find(x=>x.id===a?.id);if(!l)return;
 const i=l.slides.findIndex((_,j)=>keyOf(l,j)===a.k);if(i>=0)return {l,i};
}
function recordView(){
 const d=daily(),a=address();
 if(isCourse())a.course=true;
 if(labMode())a.lab=true;
 state.homeLast=a;state.homeRecent??={};state.homeRecent['@'+active.cat]={...a,time:Date.now()};
 d.seen[a.k]=1;d.topics[active.id]=1;
 state.seen[a.k]=Date.now();
 if(index>0||active.slides.length===1)state.resume['@'+active.cat]=a;
}
function progress(l){
 const keys=l.slides.map((_,i)=>keyOf(l,i));
 if(keys.some(k=>state.errors[k]||state.review[k]))return 'გასამეორებელი';
 if(state.known[l.id]||state.passed[l.id])return 'ათვისებული';
 return keys.some(k=>state.seen[k])?'დაწყებული':'ახალი';
}
function percent(items){
 const unique=[...new Set(items)];
 return Math.round(100*unique.filter(l=>progress(l)==='ათვისებული').length/(unique.length||1))+'%';
}
function ranked(list,avoid){
 const a=shuffle(list,avoid);
 if(state.smart===false)return a;
 const affinity=new Map();
 for(const l of list)if(l.slides.slice(1).some((_,j)=>state.seen[keyOf(l,j+1)]))affinity.set(l.cat,(affinity.get(l.cat)||0)+1);
 const weight=l=>{
  const status=progress(l),pref=state.less[l.id]?0.08:1;
  const due=l.slides.some((_,i)=>state.review[keyOf(l,i)]?.due<=Date.now());
  return pref*(due?8:status==='ახალი'?4:status==='გასამეორებელი'?3:status==='დაწყებული'?2:1)*(1+Math.min(3,affinity.get(l.cat)||0)/4);
 };
 const order=a.map(l=>({l,r:Math.random()**(1/weight(l))})).sort((x,y)=>y.r-x.r).map(x=>x.l);
 if(order.length>1&&order[0].id===avoid)order.push(order.shift());
 return order;
}
function el(parent,label,fn,cls='learnBtn'){
 const b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=fn;parent.append(b);return b;
}
function openRef(a){const p=locate(a);if(p)resumeAt(p.l,p.i);else message('გაკვეთილი მიუწვდომელია')}
function resumeButton(where,name){
 const a=state.resume['@'+name],p=locate(a);
 if(!p)return;
 return el(where,'გააგრძელე · '+p.l.name+' · '+(p.i+1)+'/'+p.l.slides.length,()=>openRef(a));
}
let resumeTimer,trail=[];
function offerResume(){
 clearTimeout(resumeTimer);const bar=$('continue');bar.replaceChildren();
 if(cat&&resumeButton(bar,cat))resumeTimer=setTimeout(()=>bar.replaceChildren(),5500);
}
function related(l){
 const ids=(l.related||'').split(',');
 return lessons.filter(x=>x!==l&&(ids.includes(x.id)||x.cat===l.cat&&subOf(x)===subOf(l)));
}
function connectLessons(){
 modal('დაკავშირებული თემები','<div id="links"></div>');
 const box=$('links');
 for(const l of related(active))el(box,l.name,()=>{
  followAside();resumeAt(l,0);
 });
 if(!box.children.length)box.textContent='ამ თემას ჯერ არ აქვს კავშირები.';
}
function followAside(a=address()){trail.push({...a,cat,sub,reading,path:[...scopePath]})}
function backToLesson(){
 const a=trail.pop(),p=locate(a);if(!p)return;
 cat=a.cat;sub=a.sub;reading=a.reading;scopePath=a.path||[];choose(p.l,p.i,true);
}
function answer(ok,s,output,wrong=''){
 output.replaceChildren();
 const msg=document.createElement('p');
 msg.textContent=ok?'სწორია! '+(s.text||''):'კიდევ სცადე. '+(s.hint||s.text||'დაუბრუნდი ახსნას და გადაამოწმე პასუხი.');
 msg.className=ok?'good':'bad';output.append(msg);
 if(!preview){
  const d=daily(),a=address(),k=a.k;
  d.total++;if(ok){d.right++;d.solved??={};d.solved[k]=true}
  if(ok){
   state.correct[k]=true;delete state.errors[k];delete state.review[k];
   const tests=active.slides.map((s,i)=>graded(s)?keyOf(active,i):null).filter(Boolean);
   if(tests.length&&tests.every(x=>state.correct[x]))state.passed[active.id]=true;
  }else{
   delete state.known[active.id];delete state.correct[k];delete state.passed[active.id];
   state.errors[k]={...a,wrong:String(wrong).slice(0,140),count:(state.errors[k]?.count||0)+1};
   state.review[k]={...a,due:Date.now()+86400000};
   el(output,'თავიდან ამიხსენი',()=>{followAside(a);resumeAt(active,0)});
   el(output,'მსგავსი მაგალითი',()=>similar(s));
  }
  store();
  if(ok&&isCourse()&&!reading)courseAction(output);
  if(ok&&labMode()&&!reading){
   const i=labs.findIndex(l=>l.id===active.id);
   if(i<labs.length-1)el(output,'შემდეგი ცდა →',()=>enterLab(i+1),'primary pathNext');
   else el(output,'მთავარზე დაბრუნება',()=>showHome(),'primary pathNext');
  }
 }
 output.scrollIntoView({block:'nearest'});
}
// Extra practice is deliberately separate from the scored exercise.
function practiceExample(id,slide,seed){
 const superscript=n=>String(n).split('').map(v=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[v]).join('');
 const n=2+seed%6,m=2+seed%3;
 const pow=(base,exponent)=>base+superscript(exponent);
 const squared=n*n;
 switch(id){
 case 'power-basics':{
  const factors=Array(m).fill(n).join(' × ');
  return [pow(n,m),String(n**m),factors];
 }
 case 'power-product':{
  const x=2+seed%2, y=2+Math.floor(seed/2)%2;
  return [pow(x,y)+' × '+pow(x,m),String(x**(y+m)),'მაჩვენებლები შეკრიბე. '+pow(x,y+m)+' = '+Array(m+y).fill(x).join(' × ')];
 }
 case 'zero-power':return [pow(n+2,0),'1',(n+2)+'¹ ÷ '+(n+2)];
 case 'powers':return [n+'⁻²','1/'+squared,'1 ÷ ('+n+' × '+n+')'];
 case 'fraction-base':return ['1/'+n+' = ?/'+(n*m),String(m),'მნიშვნელიც და მრიცხველიც '+m+'-ზე გაამრავლე.'];
 case 'fraction-sub':return ['2/'+n+' − 1/'+squared,(2*n-1)+'/'+squared,2*n+'/'+squared+' − 1/'+squared];
 case 'power-check':
  if(slide===0)return [m+' × '+n+'²',String(m*squared),m+' × '+n+' × '+n];
  if(slide===1)return [n+'⁰ + '+n+'⁻²',(squared+1)+'/'+squared,'1 + 1/'+squared];
  return practiceExample('fraction-sub',0,seed);
 }
}
function equivalentAnswer(raw,expected){
 const parse=s=>{
  const v=String(s).trim().replace(/\s*\/\s*/g,'/').replace(',','.').replace('−','-');
  if(!/^-?\d{1,8}(?:\.\d{1,8}|\/\d{1,8})?$/.test(v))return;
  const [a,b='1']=v.split('/');
  if(+b===0)return;
  return +a / +b;
 };
 const value=parse(raw);
 return value!==undefined&&value===parse(expected);
}
function practiceDialog(){
 let seed=Math.floor(Math.random()*18);
 function draw(){
  const [task,correct,tip]=practiceExample(active.id,index,seed);
  const missing=active.id==='fraction-base';
  modal('მსგავსი მაგალითი','<small class="hint">სავარჯიშო ქულაზე არ მოქმედებს</small><h2 class="problem">'+esc(task)+(missing?'':' = ?')+'</h2>'+
   '<form id="tryForm"><input id="try" autocomplete="off" maxlength="20" placeholder="'+(missing?'ჩაწერე მრიცხველი':'ჩაწერე რიცხვი ან წილადი')+'" aria-label="პასუხი"><button class="primary">შემოწმება</button></form><p role="status" id="hint"></p><div id="practiceActions"></div>');
  const input=$('try'),out=$('hint'),actions=$('practiceActions');
  $('tryForm').onsubmit=e=>{
   e.preventDefault();
   if(!input.value.trim()){input.focus();return}
   const ok=equivalentAnswer(input.value,correct);
   out.className=ok?'good':'bad';
   out.textContent=ok?'სწორია! '+tip+(missing?'':' = '+correct):'კიდევ სცადე. '+tip;
   if(ok){$('tryForm').hidden=true;input.disabled=true}
   else input.select();
  };
  el(actions,'სხვა მაგალითი',()=>{seed=(seed+1)%18;draw()},'related');
  el(actions,'დავალებაზე დაბრუნება',()=>panel.close(),'learnBtn');
 }
 draw();
}

function similar(s){
 if(powersCourse.ids.includes(active.id))return practiceDialog();
 if(active.id==='practice'){
  const x=2+Math.floor(Math.random()*8),zero=s.type==='blank';
  modal('ივარჯიშე','<h2>'+x+(zero?'⁰':'⁻²')+' = ?</h2><input id="try" aria-label="პასუხი"><button id="verify">შემოწმება</button><p id="hint" role="status"></p>');
  $('verify').onclick=()=>{$('hint').textContent=normalize($('try').value)===(zero?'1':'1/'+(x*x))?'სწორია!':zero?'გაიხსენე ნულოვანი ხარისხის წესი':'აიღე 1 და გაყავი '+x+'²-ზე.'};return;
 }
 const other=lessons.filter(l=>l.cat===active.cat).flatMap(l=>l.slides.map((x,i)=>x!==s&&graded(x)?address(l,i):null)).find(Boolean);
 if(other){followAside();openRef(other)}else recall();
}
function renderTask(s,a){
 const box=a.querySelector('.content');box.replaceChildren();
 const h=document.createElement('h1');h.textContent=s.title;box.append(h);
 const area=document.createElement('div'),out=document.createElement('div');out.setAttribute('role','status');box.append(area,out);
 const data=lines(s),check=(ok,x)=>answer(ok,s,out,x);
 const write=(txt)=>{const p=document.createElement('p');p.textContent=txt;area.append(p);return p};
 if(s.type==='input'||s.type==='blank'){
  const input=document.createElement('input');input.setAttribute('aria-label',s.title);input.placeholder='ჩაწერე პასუხი';input.maxLength=150;area.append(input);
  const submit=()=>{if(input.value.trim())check(data.some(x=>normalize(x)===normalize(input.value)),input.value)};
  input.onkeydown=e=>{if(e.key==='Enter')submit()};el(area,'შემოწმება',submit);
 }else if(s.type==='card'){
  let open=false;const b=el(area,'პასუხის ნახვა',()=>{open=!open;b.textContent=open?s.text:'პასუხის ნახვა'},'learnBtn flipCard');
 }else if(s.type==='steps'){
  let n=0;const b=el(area,'შემდეგი ნაბიჯი',()=>{area.insertBefore(write(data[n++]),b);if(n===data.length){b.remove();if(s.text)write(s.text)}});
 }else if(s.type==='match'){
  const pairs=data.map(x=>x.split('=').map(v=>v.trim())),values=shuffle(pairs.map(x=>x[1]),null);
  const fields=pairs.map(([x])=>{const label=document.createElement('label');label.textContent=x;
   const select=document.createElement('select');select.innerHTML='<option value="">აირჩიე</option>'+values.map(v=>'<option>'+esc(v)+'</option>').join('');
   label.append(select);area.append(label);return select});
  el(area,'შემოწმება',()=>{if(fields.every(x=>x.value))check(fields.every((x,i)=>x.value===pairs[i][1]),fields.map(x=>x.value).join(', '))});
 }else if(s.type==='order'){
  const selected=[];function draw(){
   area.replaceChildren();write(selected.join(' → ')||'შეეხე სწორი თანმიმდევრობით');
   for(const x of shuffle(data.filter(x=>!selected.includes(x)),null))el(area,x,()=>{selected.push(x);draw()});
   if(selected.length===data.length)el(area,'შემოწმება',()=>check(data.every((x,i)=>x===selected[i]),selected.join(' → ')));
   el(area,'თავიდან',()=>{selected.length=0;out.replaceChildren();draw()});
  }draw();
 }else if(s.type==='spot'){
  const img=document.createElement('img');img.src=s.src;img.alt=s.alt;img.className='target';area.append(img);
  const [x,y,r]=data[0].split(',').map(Number);
  img.onclick=e=>{const rect=img.getBoundingClientRect();check(Math.hypot(100*(e.clientX-rect.left)/rect.width-x,100*(e.clientY-rect.top)/rect.height-y)<=r,'მონიშნული ადგილი')};
 }
}
// Local to each slide. Changing the example never submits a graded answer.
function powerLab(box,c={base:1,n:0}){
 const lab=document.createElement('section');
 lab.className='mathLab';
 lab.setAttribute('aria-label','ექსპერიმენტი ხარისხებზე');
 lab.innerHTML='<div class="labBases"><span>ფუძე</span></div><div class="labSteps"></div><div class="labValue" aria-live="polite"></div><div class="labArrows"></div>';
 const bases=lab.querySelector('.labBases'),steps=lab.querySelector('.labSteps'),value=lab.querySelector('.labValue'),row=lab.querySelector('.labArrows');
 let base=[2,3,5][c.base],n=c.n;
 const display=k=>k<0?'1/'+base**(-k):String(base**k);
 const power=k=>String(base)+(k<0?'⁻':'')+'⁰¹²³'[Math.abs(k)];
 const choices=[2,3,5].map(x=>el(bases,String(x),()=>{base=x;paint()},'baseChoice'));
 const marks=[-3,-2,-1,0,1,2,3].map(x=>el(steps,'',()=>{n=x;paint()},'expChoice'));
 const dec=el(row,'',()=>{n--;paint(-1)},'shift');
 const inc=el(row,'',()=>{n++;paint(1)},'shift');
 function paint(dir=0){
  choices.forEach(b=>b.setAttribute('aria-pressed',String(+b.textContent===base)));
  marks.forEach((b,i)=>{
   b.textContent=power(i-3);b.setAttribute('aria-pressed',String(i-3===n));
   b.setAttribute('aria-label','მაჩვენებელი '+(i-3));
  });
  dec.textContent='÷ '+base;inc.textContent='× '+base;
  dec.disabled=n<=-3;inc.disabled=n>=3;
  dec.setAttribute('aria-label','გაყავი '+base+'-ზე');inc.setAttribute('aria-label','გაამრავლე '+base+'-ზე');
  const previous=dir===0?'':display(n-dir)+(dir<0?' ÷ ':' × ')+base+' = ';
  value.textContent=power(n)+' = '+previous+display(n);
 }
 paint();box.append(lab);
}
function fractionLab(box){
 const figure=box.querySelector('.mathFigure');
 if(!figure)return;
 const picker=document.createElement('div');picker.className='fractions';
 figure.after(picker);
 const buttons=[2,3,4].map(factor=>el(picker,factor+'/'+(factor*2),()=>{
  figure.innerHTML=barRow(2,10,'1/2')+barRow(2*factor,58,factor+'/'+(factor*2));
  figure.setAttribute('aria-label','ნახევრის ტოლია '+factor+'/'+(factor*2));
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i+2===factor)));
 },'baseChoice'));
 buttons[0].setAttribute('aria-pressed','true');
}

function enrich(s,a){
 if(s.type in drills)renderTask(s,a);
 if(s.type==='widget'&&homeUI)renderWidget(a.querySelector('.content'),s.widget);
 const bar=$('return');bar.replaceChildren();
 if(preview)return;
 const currentKey=keyOf();
 if(!reading&&state.review[currentKey]&&!graded(s)){
  el(bar,'გამეორებულია ✓',()=>{delete state.review[currentKey];store();render();message('გამეორება დასრულდა')},'related');
 }
 if(trail.length)el(bar,'‹ დაბრუნება · '+(locate(trail.at(-1))?.l.name||'გაკვეთილი'),backToLesson);
 const box=a.querySelector('.content');
 const experiment=labs.find(l=>l.id===active.id);
 if(box&&homeUI&&experiment&&index===0){
  mountLab(box,experiment);if(isSingle())box.querySelector('.labTest').remove();
 }
 if(box&&homeUI&&active.id==='powers'&&index===2)powerLab(box);
 if(box&&homeUI&&s.art==='fraction-bars')fractionLab(box);
 if(box&&related(active).length){
  const p=box.querySelector('p');
  if(p&&s.type==='text'&&active.id==='powers'&&p.textContent?.includes('3⁰')){
   const chunks=p.textContent.split('3⁰');p.replaceChildren(chunks.shift());
   for(const chunk of chunks){el(p,'3⁰',()=>{followAside();resumeAt(lessons.find(l=>l.id==='zero-power'),0)},'term');p.append(chunk)}
  }
  el(box,'დაკავშირებული თემები ↗',connectLessons,'related');
 }
}


function dashboard(){
 closeAuthModal();modal('ჩემი სწავლა','<div id="hub"></div>');
 const hub=$('hub'),d=daily();let streak=0;
 const date=new Date();if(!d.sec&&!d.total&&!Object.keys(d.seen).length)date.setDate(date.getDate()-1);
 while(state.days[dayKey(date)]&&Object.keys(state.days[dayKey(date)].seen).length){streak++;date.setDate(date.getDate()-1)}
 const stats=[['წუთი',Math.floor(d.sec/60)],['ნანახი თემა',Object.keys(d.topics).length],['სლაიდი',Object.keys(d.seen).length],['სიზუსტე',d.total?Math.round(100*d.right/d.total)+'%':'—'],['სწორი პასუხი',d.right+' / '+d.total],['დღე ზედიზედ',streak]];
 hub.innerHTML='<p class="hint">დღეს · '+esc(currentUser?.email||'სტუმარი')+'</p><div class="metrics">'+stats.map(([name,value])=>'<div><strong>'+value+'</strong>'+name+'</div>').join('')+'</div><p class="hint" id="syncInfo">'+esc(syncStatus)+'</p>';
 el(hub,'შეცდომების რვეული · '+Object.keys(state.errors).length,()=>notebook('errors'));
 el(hub,'გასამეორებელი · '+Object.keys(state.review).length,()=>notebook('review'));
 el(hub,'ჩემი შეტყობინებები · '+Object.keys(state.reports).length,()=>notebook('reports'));
 el(hub,'ოფლაინ შენახვა',downloads);
 el(hub,'ჭკვიანი არევა · '+(state.smart===false?'გამორთულია':'ჩართულია'),()=>{state.smart=state.smart===false;runs.clear();store();dashboard()});
 if(currentUser&&cloud)el(hub,'სინქრონიზაცია',()=>synchronize(true));
 if(canEditLessons)el(hub,'სტუდია',studio);
 for(const name of Object.keys(state.resume))resumeButton(hub,name.slice(1));
}
function notebook(type){
 modal(({errors:'შეცდომების რვეული',review:'გამეორება',reports:'შეტყობინებები'})[type],'<div id="list"></div>');
 const box=$('list');el(box,'‹ ჩემი სწავლა',dashboard);
 const items=Object.values(state[type]).sort((a,b)=>a.due-b.due);
 if(!items.length)box.append('ჯერ ცარიელია');
 for(const a of items){
  const p=locate(a);
  const label=p?p.l.name+' · '+(p.i+1)+'\n'+(p.l.slides[p.i].title||p.l.slides[p.i].alt):'მასალა ამ მოწყობილობაზე არ არის';
  el(box,label+(a.wrong?'\n'+a.wrong+' · '+a.count+' შეცდომა':'')+(a.due?'\n'+(a.due<=Date.now()?'დღეს':new Date(a.due).toLocaleDateString('ka-GE')):'')+(a.note?'\n'+a.note:''),()=>openRef(a));
  if(type==='review')el(box,'გამეორებულია ✓',()=>{delete state.review[a.k];store();notebook(type)},'related');
 }
}
function feedback(kind){
 const a=address(),id=active.id;
 if(kind==='known'){
  if(state.known[id])delete state.known[id];else state.known[id]=true;
 }else if(kind==='less'){
  if(state.less[id])delete state.less[id];else state.less[id]=true;
 }else state.review[a.k]={...a,due:Date.now()+(kind==='later'?86400000:0)};
 store();panel.close();message('დამახსოვრებულია');
 if(kind==='help')connectLessonsOrExplain();
}
function connectLessonsOrExplain(){
 const s=active.slides[index];
 modal('ახსნა','<p>'+esc(s.hint||s.text||s.alt||'დაიწყე პირველი სლაიდიდან')+'</p><div id="links"></div>');
 el($('links'),'თავიდან ამიხსენი',()=>{followAside();resumeAt(active,0)});
 if(related(active).length)el($('links'),'დაკავშირებული თემები',connectLessons);
}
function shareSlide(){
 if(active.id.startsWith('local-')||location.protocol==='file:')return message('გაზიარებისთვის ჯერ გამოაქვეყნე გაკვეთილი');
 const url=location.href.split('#')[0]+'#slide='+encodeURIComponent(keyOf());
 modal('გააზიარე სლაიდი','<input readonly id="url" value="'+esc(url)+'"><button id="copyUrl">ბმულის კოპირება</button>');
 $('copyUrl').onclick=async()=>{try{await navigator.clipboard.writeText(url);panel.close();message('ბმული დაკოპირდა')}catch{$('url').select()}};
}
function followLink(){
 if(!location.hash?.startsWith('#slide='))return;
 let k;try{k=decodeURIComponent(location.hash.slice(7))}catch{return}
 for(const l of lessons){
  const i=l.slides.findIndex((_,n)=>keyOf(l,n)===k);
  if(i>=0){resumeAt(l,i);return}
 }
 message('სლაიდი ჯერ ვერ მოიძებნა');
}
function report(){
 const a=address(),user=currentUser?.id,send=cloud&&user;
 modal('შეცდომის შეტყობინება','<textarea id="issue" maxlength="800" placeholder="რა არის შესასწორებელი?"></textarea><button id="send">'+(send?'ადმინისტრატორთან გაგზავნა':'ჩემთან შენახვა')+'</button>');
 $('send').onclick=async()=>{
  const note=$('issue').value.trim();if(!note)return;
  state.reports[a.k]={...a,note};store();panel.close();
  if(send){const {error}=await sbClient.from('academy_reports').insert({owner:user,slide:a.k,note});message(error?'ვერ გაიგზავნა · შენახულია შენთან':'გაიგზავნა')}
  else message('შენახულია შენთან');
 };
}
function downloads(){
 modal('ოფლაინ სწავლა','<p class="hint">არჩეული მასალა შეინახება ამ ბრაუზერში. აპის ოფლაინ გახსნას სჭირდება HTTPS და პირველად ინტერნეტით ჩატვირთვა.</p><div id="packs"></div>');
 const box=$('packs');
 const save=async list=>{
  try{
   const owner=profileKey;
   for(const l of list){if(owner!==profileKey)return;await dbCall('put',{...l,offline:true},true)}
   if(owner!==profileKey)return;
   panel.close();message('შენახულია · '+list.length+' თემა');
  }catch{alert('შენახვა ვერ დასრულდა. შეამოწმე თავისუფალი ადგილი.')}
 };
 if(!empty&&!active.id.startsWith('local-')){
  const list=lessons.filter(x=>x.cat===active.cat&&!x.id.startsWith('local-'));
  el(box,'თემა · '+active.name,()=>save([active]));
  el(box,'ქვეთავი · '+subOf(active),()=>save(list.filter(x=>subOf(x)===subOf(active))));
  el(box,'საგანი · '+active.cat,()=>save(list));
 }
 dbCall('getAll',undefined,true).then(list=>{for(const l of list)el(box,'✓ '+l.name+' · ასლის წაშლა',async()=>{await dbCall('delete',l.id,true);downloads()})}).catch(()=>box.append('საცავი მიუწვდომელია'));
}
function picture(img,size){
 const scale=Math.min(1,size/Math.max(img.naturalWidth,img.naturalHeight));
 const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 return c.toDataURL('image/webp',0.91);
}
let lastInteraction=Date.now(),tick=Date.now();
for(const evt of ['pointerdown','keydown','wheel','touchstart'])document.addEventListener(evt,()=>lastInteraction=Date.now(),true);
if(typeof setInterval==='function')setInterval(()=>{
 const now=Date.now(),elapsed=Math.min(6,Math.round((now-tick)/1000));tick=now;
 if(!inMenu&&!document.hidden&&!panel.open&&!isAnyModalOpen()&&!preview&&!empty&&!savedMode&&now-lastInteraction<60000){
  daily().sec+=elapsed;store(!syncing&&syncStatus==='სინქრონიზებულია'&&daily().sec%30<5);
 }
},5000);


let state=readState();
let lessons=[...examples],cat='',sub='',active=lessons[0],index=0,preview=null,editing,at=0,timer;
const panel=$('panel'),reader=$('reader');
function message(s){clearTimeout(timer);$('toast').textContent=s;timer=setTimeout(()=>$('toast').textContent='',2800)}
function store(push=true){try{if(push)dirty();saveLocal();return true}catch{message('ბრაუზერმა პროგრესი ვერ შეინახა')}}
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
  order=ranked(list,active.id);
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
 try{dirty();saveLocal();return true}
 catch{message('ბრაუზერმა ცვლილება ვერ შეინახა');return false}
}
loadPrefs();
// Home and reader share the same catalogue, page IDs and progress.
const byId=id=>document.getElementById(id);
const lobby=byId('lobby'), homeUI=typeof window.addEventListener==='function'&&!!lobby;
let inMenu=homeUI,route=[],scopePath=[],screen='main',visited=false,menuTop=0;
const namesKa={Tech:'ტექნოლოგიები',History:'ისტორია',Business:'ბიზნესი',Psychology:'ფსიქოლოგია'};
const labelOf=x=>Object.hasOwn(namesKa,x)?namesKa[x]:x;
const fields=[
 ['ზუსტი მეცნიერებები',['მათემატიკა','ინფორმატიკა']],
 ['ბუნების მეცნიერებები',['ფიზიკა','გეოგრაფია','ასტრონომია','ქიმია','ბიოლოგია']],
 ['ჰუმანიტარული',['ისტორია','ლიტერატურა','ფილოსოფია']],
 ['ტექნოლოგიები',['ტექნოლოგიები','პროგრამირება']],
 ['ბიზნესი და ფინანსები',['ბიზნესი','ეკონომიკა','ფინანსები']],
 ['ფსიქოლოგია',['ფსიქოლოგია']],
 ['უცხო ენები',['ინგლისური','გერმანული','ფრანგული','ესპანური']],
 ['ხელოვნება',['ხელოვნება','მუსიკა','ხატვა']],
 ['სამართალი',['სამართალი']],
 ['პრაქტიკული უნარები',['პრაქტიკული უნარები']]
];
function pathOf(l){
 const n=labelOf(l.cat),f=fields.find(x=>x[1].includes(n))?.[0]||'სხვა საგნები';
 const s=subOf(l);
 return [f,l.cat,...(n==='მათემატიკა'?[s==='გეომეტრია'?'გეომეტრია':'ალგებრა']:[]),s];
}
function belongs(l,path){if(labMode(path))return labs.some(x=>x.id===l.id);if(isCourse(path))return powersCourse.ids.includes(l.id);const p=pathOf(l);return path.every((x,i)=>p[i]===x)}
function leave(){
 if(!homeUI)return;
 navChanged();if(inMenu)menuTop=byId('homeBody').scrollTop;inMenu=false;lobby.hidden=true;byId('mainApp').removeAttribute('inert');
}
function runPath(p){
 leave();trail=[];reading=null;scopePath=p.slice();
 cat=p[1]||'';sub='';barSignature='';
 if(!p.length){mixAll(active.id);return}
 const list=filtered();if(list.length){choose(list[0]);if(p.length===2)offerResume()}else showEmpty();
}
function jump(l,i=0){leave();scopePath=[];trail=[];resumeAt(l,i)}
const icons={
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 play:'M6 3 21 12 6 21Z',save:'M5 3h14v18l-7-5-7 5Z',
 person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
 find:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 next:'M5 12h14m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 math:'M3 17 11 3l10 14ZM6 12h12M11 3v14M4 21h16',
 nature:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3c-7 5-7 13 0 18 7-5 7-13 0-18Z',
 history:'M2 8 12 3l10 5ZM5 11v7m5-7v7m4-7v7m5-7v7M3 21h18',
 tech:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 money:'M3 21h18M5 17v-4m6 4V9m6 8v-6M3 9l6-5 6 2 6-4',
 mind:'M12 5C10 1 5 3 5 7 1 8 1 13 4 14c-2 5 5 10 8 5 3 5 10 0 8-5 3-1 3-6-1-7 0-4-5-6-7-2v14M5 7q4 0 4 4m10-4q-4 0-4 4M4 14h4m8 0h4'
};
const ico=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(icons[name]||icons.home)+'"/></svg>';
function orbital(){
 let strokes='';
 for(let i=-34;i<=34;i++){
  const r=Math.sqrt(35**2-i*i);
  strokes+='<path d="M'+(-r)+' '+i+'q'+r+' '+(12-i*.22)+' '+2*r+' 0" stroke-width=".56" opacity="'+(.62-i*.009)+'"/>';
 }
 return '<svg class="planet" viewBox="0 0 188 130" aria-hidden="true"><g transform="translate(106 65) rotate(-24)" stroke="#efc87e" fill="none">'+
 [51,68,84].map(r=>'<circle r="'+r+'" stroke-opacity=".22" stroke-width=".65"/>').join('')+
 '<circle r="35" fill="#392711"/>'+strokes+'<ellipse rx="77" ry="12" stroke-width="2"/><ellipse rx="72" ry="10" stroke-width=".6"/><circle cx="-49" cy="-14" r="3" fill="#f6ce82"/><circle cx="60" cy="32" r="5" fill="#e3b15e"/></g><path fill="#ffdc9b" d="m36 27 2 6 6 2-6 2-2 6-2-6-6-2 6-2zM159 9l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/></svg>';
}
// The course map uses normal history entries, so Android Back returns to the same list.
const courseScope='ხარისხების კურსი';
function isCourse(path=scopePath){return path[0]===courseScope}
const courseLessons=powersCourse.ids.map(id=>examples.find(l=>l.id===id));
function courseList(){return courseLessons.slice()}
function courseUnit(l){
 const checks=[],missed=[];
 let seen=false;
 l.slides.forEach((s,i)=>{
  const key=keyOf(l,i);
  if(state.seen[key])seen=true;
  if(graded(s)){
   if(!state.correct[key])checks.push(i);
   if(state.errors[key])missed.push(i);
  }
 });
 const done=checks.length===0, saved=state.pos[l.id];
 // Prioritize corrections, then the last explanation or first unanswered exercise.
 const onExplanation=Number.isInteger(saved)&&saved>=0&&saved<checks[0]&&!graded(l.slides[saved]);
 let resume=0;
 if(!done&&missed.length)resume=missed[0];
 else if(!done&&onExplanation)resume=saved;
 else if(!done&&seen)resume=checks[0];
 return {l,done,seen,resume,pending:checks[0],missed:missed.length};
}
function courseSummary(){
 const units=courseList().map(courseUnit),total=units.length;
 const count=units.filter(u=>u.done).length;
 const next=units.find(u=>!u.done);
 return {units,count,total,next,started:units.some(u=>u.seen||u.done)};
}
function openUnit(unit){
 leave();trail=[];panel.close();scopePath=[courseScope];cat=unit.l.cat;sub='';
 choose(unit.l,unit.resume);
}
const goalOptions=[1,3,5,10];
function dailyProgress(){
 const goal=goalOptions.includes(prefs.goal)?prefs.goal:3;
 const d=state.days[dayKey()];
 const count=Object.keys(d?.solved||{}).length;
 const due=Object.values(state.review).filter(ref=>ref.due<=Date.now()&&locate(ref)).sort((a,b)=>a.due-b.due);
 return {goal,count,due,percent:Math.min(100,100*count/goal)};
}
function dailyCard(body){
 const {goal,count,due,percent}=dailyProgress();
 if(!count&&!due.length&&!state.days[dayKey()]?.total&&!prefs.goal&&!Object.keys(state.errors).length)return;
 const b=el(body,'',()=>showHome('plan'),'dailyCard');
 b.setAttribute('aria-label','დღის მიზანი · '+count+' / '+goal+' · დავალებები და გამეორება');
 b.innerHTML='<span>'+(count>=goal?'დღის მიზანი შესრულდა ✓':'დღის მიზანი')+'</span><strong>'+count+' / '+goal+'</strong>'+
 '<span class="dailyLine"><i style="width:'+percent+'%"></i></span>'+
 (due.length?'<span class="dueText">გასამეორებელია '+due.length+' სლაიდი</span>':'')+ico('next');
}
// Calendar days use the same local-date keys as the reader, including across DST.
function weekRows(today=new Date()){
 const names=['კვ','ორ','სა','ოთ','ხუ','პა','შა'];
 return Array.from({length:7},(_,i)=>{
  const date=new Date(today.getFullYear(),today.getMonth(),today.getDate()+i-6,12);
  const data=state.days[dayKey(date)];
  return {label:names[date.getDay()],date:date.getDate()+'/'+(date.getMonth()+1),
   viewed:Object.keys(data?.seen||{}).length,seconds:Math.max(0,Math.round(data?.sec||0)),
   total:data?.total||0,right:data?.right||0};
 });
}
function activityWeek(body){
 const rows=weekRows(),max=Math.max(1,...rows.map(d=>d.viewed));
 const card=document.createElement('section');card.className='week';
 card.innerHTML='<h3>ბოლო 7 დღე</h3><small>დღეში ნანახი სლაიდები</small><div class="weekBars"></div><p aria-live="polite"></p>';
 const bars=card.querySelector('.weekBars'),info=card.querySelector('p');
 function select(i){
  const d=rows[i];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const time=d.seconds<60?d.seconds+' წმ':Math.floor(d.seconds/60)+' წთ '+d.seconds%60+' წმ';
  info.textContent=(i===6?'დღეს':d.date)+' · '+(!d.viewed&&!d.seconds&&!d.total?'აქტივობა არ ყოფილა':time+' · '+(d.total?'სწორი პასუხები '+d.right+' / '+d.total:'პასუხები არ არის'));
 }
 const buttons=rows.map((d,i)=>{
  const b=el(bars,'',()=>select(i),'weekDay');
  b.setAttribute('aria-label',d.date+' · '+d.viewed+' სლაიდი');
  b.innerHTML='<span>'+d.viewed+'</span><span class="dayTrack"><i style="height:'+100*d.viewed/max+'%"></i></span><span>'+d.label+'</span>';
  return b;
 });
 select(6);body.append(card);
}

function planScreen(body,draw){
 const {goal,count,due,percent}=dailyProgress();
 const box=document.createElement('section');box.className='courseHero';body.append(box);
 box.innerHTML='<small>დღის მიზანი</small><h1>'+count+' / '+goal+' დავალება'+(count>=goal?' ✓':'')+'</h1>'+
 '<span class="dailyLine"><i style="width:'+percent+'%"></i></span>'+
 '<p>ყოველი სწორად ამოხსნილი დავალება დღეში ერთხელ ითვლება. აირჩიე, რამდენის შესრულება გინდა.</p><div class="goalOptions" role="group" aria-label="დღიური მიზანი"></div>';
 const choices=box.querySelector('.goalOptions');
 for(const n of goalOptions){
  const b=el(choices,String(n),()=>{prefs.goal=n;persistPrefs();draw();body.querySelector(".goalOptions [aria-pressed=true]")?.focus()},'goalChoice');
  b.setAttribute('aria-pressed',String(n===goal));
 }
 const section=t=>{const h=document.createElement('h2');h.textContent=t;body.append(h)};
 const errors=Object.values(state.errors).filter(a=>locate(a));
 const listed=new Set(errors.map(a=>a.k));
 const reviews=due.filter(a=>!listed.has(a.k));
 const row=a=>{
  const {l,i}=locate(a);
  const b=el(body,'',()=>powersCourse.ids.includes(l.id)?openUnit({l,resume:i}):jump(l,i),'catalogItem');
  b.innerHTML='<span><b>'+esc(l.slides[i].title||l.name)+'</b><small>'+esc(l.name)+' · '+(i+1)+' / '+l.slides.length+'</small></span>'+ico('next');
 };
 if(errors.length){section('შეცდომები · '+errors.length);errors.forEach(row)}
 if(reviews.length){section('დღეს გასამეორებელი · '+reviews.length);reviews.forEach(row)}
 const todo=[];
 for(const l of [...courseList(),...lessons.filter(l=>!powersCourse.ids.includes(l.id))]){
  const i=l.slides.findIndex((s,i)=>graded(s)&&!state.days[dayKey()]?.solved?.[keyOf(l,i)]&&!state.errors[keyOf(l,i)]&&!state.review[keyOf(l,i)]);
  if(i!==-1)todo.push(address(l,i));
 }
 if(todo.length&&count<goal){section('ივარჯიშე');todo.slice(0,Math.min(3,goal-count)).forEach(row)}

 activityWeek(body);
 courseCard(body);
}

function launchCourse(){showHome('course')}
function trigCard(parent,query=''){
const chapters=['სამკუთხედი და ბრუნვა','ერთეულოვანი წრეწირი','სიმეტრია და ზუსტი მნიშვნელობები','ფორმულების სახელოსნო','გრაფიკები და შებრუნებული ფუნქციები'];
// Chapter, lesson, rule, reasoning, example, prompt, options (first is correct), feedback, initial degrees, curve
const units=[
[0,'რომელი გვერდია მოპირდაპირე?','sin α = მოპირდაპირე კათეტი / ჰიპოტენუზა','მართკუთხა სამკუთხედში ჯერ მონიშნე მახვილი კუთხე α. მისი მოპირდაპირე გვერდი ამ კუთხეს არ ეხება. ჰიპოტენუზა კი ყოველთვის მართი კუთხის მოპირდაპირეა.','კიბის სიგრძეა 5 მ, ზედა ბოლო კედელზე 3 მ სიმაღლეს აღწევს. კიბესა და მიწას შორის კუთხის სინუსია 3/5. კიბისა და სიმაღლის გაორმაგებით იგივე 6/10 გამოდის.','თუ იმავე კიბის კედელთან შექმნილ კუთხეს ავიღებთ, რა იქნება მისი სინუსი?',['4/5','3/5','3/4'],'მიწაზე მანძილია √(25−9) = 4. ზედა კუთხეს სწორედ ეს გვერდი უპირისპირდება.',37],
[0,'ოთხი შეფარდება','cos α = b/c   ·   tg α = a/b   ·   ctg α = b/a','a მოპირდაპირე კათეტია, b მიმდებარეა, c ჰიპოტენუზაა. სინუსი და კოსინუსი კათეტებს ჰიპოტენუზას ადარებს. ტანგენსი და კოტანგენსი კი კათეტებს ერთმანეთს ადარებს.','თუ a = 5 და b = 12, მაშინ c = √(25 + 144) = 13. ამიტომ sin α = 5/13, cos α = 12/13 და tg α = 5/12.','რას უდრის ctg α ამ სამკუთხედში?',['12/5','5/12','12/13'],'მიმდებარე კათეტი გაყავი მოპირდაპირეზე. tg α · ctg α = 1, როცა ორივე არსებობს.',23,2],
[0,'კუთხე როგორც ბრუნვა','α და α + 360°·k  (k ∈ ℤ)','დაიწყე დადებითი x ღერძიდან. საათის ისრის საწინააღმდეგო ბრუნვა დადებითია, მის გასწვრივ კი უარყოფითი. სრული ბრუნვა სხივს საწყის ადგილზე აბრუნებს.','−60° და 300° ერთსა და იმავე სხივს გვაძლევს, რადგან −60° + 360° = 300°.','რომელ კუთხეს ემთხვევა 810°-ის ბოლო სხივი?',['90°','45°','180°'],'810° − 2·360° = 90°.',-60],
[0,'გრადუსიდან რადიანამდე','θ = s/r   ·   180° = π რად','რადიანი გვეუბნება, რკალის სიგრძე s რადიუსზე რამდენჯერ დიდია. სრული წრისთვის s = 2πr, ამიტომ სრული ბრუნვა 2π რადიანია.','150° · π/180° = 5π/6. უკუღმა გადასაყვანად რადიანების რაოდენობა 180°/π-ზე გაამრავლე.','რამდენი გრადუსია 3π/4 რადიანი?',['135°','120°','270°'],'3·180°/4 = 135°.',135],
[1,'წერტილის ორი კოორდინატი','P = (cos α, sin α)','ერთეულოვანი წრეწირის რადიუსია 1. დახრილი რადიუსის ჰორიზონტალური პროექცია კოსინუსია, ვერტიკალური კი სინუსი. სცადე წერტილის თითით გადაადგილება.','90°-ზე წერტილი ზუსტად ცენტრის ზემოთაა. ამიტომ x = 0 და y = 1.','რა კოორდინატები აქვს წერტილს 180°-ზე?',['(−1, 0)','(0, −1)','(1, 0)'],'ნახევარი ბრუნვის შემდეგ მარცხენა კიდეზე ხარ.',90,1],
[1,'ტანგენსი და კოტანგენსი','tg α = sin α / cos α   ·   ctg α = cos α / sin α','წრეწირზე tg α არის y/x. თუ x ნულია, განაყოფი არ არსებობს. ctg α-სთვის პირიქით, y უნდა განსხვავდებოდეს ნულისგან.','90°-ზე tg განუსაზღვრელია, ctg კი 0/1 = 0. გადართე გრაფიკი და ნახე, სად წყდება ხაზი.','რომელი არ არის განსაზღვრული 180°-ზე?',['ctg','tg','cos'],'sin 180° = 0, რაც კოტანგენსის მნიშვნელს ანულებს.',90,2],
[1,'პითაგორას იგივეობა','sin²α + cos²α = 1','წრეწირის წერტილისთვის x² + y² = 1. ჩასვი კოორდინატები. თუ ტოლობას cos²α-ზე გაყოფ, მიიღებ 1 + tg²α = 1/cos²α, როცა cos α ≠ 0.','თუ sin α = 3/5, მაშინ cos²α = 1 − 9/25 = 16/25. ნიშნის ასარჩევად მეოთხედი გვჭირდება.','მეორე მეოთხედში რას უდრის ამ კუთხის კოსინუსი?',['−4/5','4/5','−16/25'],'მარცხენა ნახევარში x უარყოფითია, ამიტომ ვირჩევთ −√(16/25).',143,1],
[1,'ნიშნები ოთხ მეოთხედში','I (+,+)   II (−,+)   III (−,−)   IV (+,−)','წყვილში ჯერ x-ის, შემდეგ y-ის ნიშანია. ტანგენსი და კოტანგენსი დადებითია, როცა ნიშნები ემთხვევა. ღერძებზე მნიშვნელობები ცალკე შეამოწმე.','210° მესამე მეოთხედშია. სინუსი და კოსინუსი ორივე უარყოფითია, ამიტომ მათი განაყოფი დადებითია.','რომელი ფუნქციაა დადებითი 320°-ზე?',['cos','sin','tg'],'მეოთხე მეოთხედში x > 0 და y < 0.',320,1],
[2,'ლუწობა და პერიოდულობა','sin(−α) = −sin α   ·   cos(−α) = cos α','x ღერძის მიმართ არეკვლისას სიმაღლე ნიშანს იცვლის. სინუსი, ტანგენსი და კოტანგენსი კენტია. სინუსისა და კოსინუსის უმცირესი დადებითი პერიოდია 2π, ტანგენსისა და კოტანგენსის კი π.','ნახევარი ბრუნვისას ორივე კოორდინატი ნიშანს იცვლის, ამიტომ tg 225° = tg 45° = 1.','რას უდრის tg(−225°)?',['−1','1','0'],'კენტი ფუნქციისთვის არგუმენტის ნიშნის შეცვლა პასუხის ნიშანსაც ცვლის.',-225,2],
[2,'30°, 45° და 60°','sin 30° = ½   ·   sin 45° = √2/2   ·   sin 60° = √3/2','გვერდით 2 ტოლგვერდა სამკუთხედი სიმაღლით გაყავი. მიიღებ კათეტებს 1 და √3. 45°-ისთვის აიღე ორი ტოლი კათეტი სიგრძით 1 და ჰიპოტენუზა √2.','cos 30° = √3/2. ამიტომ tg 30° = (1/2)/(√3/2) = √3/3.','რას უდრის tg 60°?',['√3','√3/2','√3/3'],'(√3/2)/(1/2) = √3.',60,2],
[2,'დაყვანის ფორმულები','sin(90° − α) = cos α   ·   cos(180° − α) = −cos α','ჯერ გაარკვიე საბოლოო ნიშანი მეოთხედით. 90°-ისა და 270°-ის მიმართ გადათვლისას sin და cos ადგილებს ცვლიან, 180°-ისა და 360°-ის მიმართ ფორმულებში ფუნქცია იგივე რჩება.','cos 120° = cos(90° + 30°) = −sin 30° = −1/2.','რას უდრის sin 240°?',['−√3/2','√3/2','−1/2'],'240° = 180° + 60°. მესამე მეოთხედში სინუსი უარყოფითია.',240],
[3,'ჯამი და სხვაობა','sin(a ± b) = sin a cos b ± cos a sin b','კოსინუსისთვის ნიშანი იცვლება. cos(a ± b) = cos a cos b ∓ sin a sin b. კუთხე დაშალე ორ ისეთ კუთხედ, რომელთა მნიშვნელობები იცი.','sin 75° = sin(45° + 30°) = √2/2 · √3/2 + √2/2 · 1/2 = (√6 + √2)/4.','რას უდრის cos 75°?',['(√6 − √2)/4','(√6 + √2)/4','√3/2'],'cos 45° cos 30° − sin 45° sin 30° = (√6 − √2)/4.',75,1],
[3,'დახრილობა და ტანგენსი','tg(a + b) = (tg a + tg b)/(1 − tg a tg b)','წრფის დახრილობაა სიმაღლის ცვლილება გაყოფილი ჰორიზონტალურ ცვლილებაზე. ჯამის ფორმულა მიიღება sin(a+b)-ის cos(a+b)-ზე გაყოფით. შეამოწმე, რომ ყველა განაყოფი არსებობს.','თუ tg a = 1/2 და tg b = 1/3, მაშინ tg(a+b) = (5/6)/(5/6) = 1.','რატომ ვერ მივიღებთ რიცხვს, თუ a = b = 45°?',['მნიშვნელი ნულია','მრიცხველი ნულია','tg 45° არ არსებობს'],'1 − 1·1 = 0. ჯამი 90°-ია და წრფე ვერტიკალურია.',45,2],
[3,'ორმაგი კუთხე','sin 2a = 2 sin a cos a   ·   cos 2a = cos²a − sin²a','ჯამის ფორმულაში ორივე კუთხე a-თი შეცვალე. პითაგორას იგივეობით კიდევ ორ ფორმას მიიღებ. cos 2a = 1 − 2sin²a = 2cos²a − 1.','თუ sin a = 3/5, მაშინ cos 2a = 1 − 2·9/25 = 7/25.','რას უდრის cos 2a, როცა cos a = 1/2?',['−1/2','1/2','0'],'2·(1/2)² − 1 = −1/2.',120,1],
[3,'ნახევარი კუთხე და ხარისხის დაწევა','sin²(a/2) = (1 − cos a)/2','ანალოგიურად cos²(a/2) = (1 + cos a)/2. ფესვის ამოღებისას ნიშანს a/2-ის მდებარეობა განსაზღვრავს.','sin²15° = (1 − cos 30°)/2 = (2 − √3)/4. რადგან 15° პირველ მეოთხედშია, sin 15° = √(2 − √3)/2.','რა არის cos 150°, თუ cos 300° = 1/2?',['−√3/2','√3/2','−1/2'],'cos²150° = 3/4 და მეორე მეოთხედში კოსინუსი უარყოფითია.',150,1],
[4,'სინუსის გრაფიკი','y = A sin(bx)   ·   T = 2π/|b|','წერტილი რომ მოძრაობს, მისი სიმაღლე გრაფიკზე გადაიტანე. ერთი ბრუნვისას მიიღებ მიმდევრობას 0, 1, 0, −1, 0. არანულოვანი A და b-სთვის ამპლიტუდაა |A|.','y = 3 sin(2x) ორჯერ სწრაფად მეორდება, ხოლო სიმაღლე −3-დან 3-მდე იცვლება.','რა პერიოდია y = 3 sin(2x)-ისთვის?',['π','2π','3π'],'2π/2 = π. გარეთა 3 მხოლოდ სიმაღლეს ცვლის.',90],
[4,'კოსინუსი და ფაზა','cos x = sin(x + π/2)','გრაფიკზე გადართე sin და cos. კოსინუსი მაქსიმუმით იწყება. მისი ნულებია π/2 + πk, სადაც k მთელი რიცხვია.','y = cos x + 2-ის ყველა წერტილი 2 ერთეულით ზემოთ ადის. მინიმუმი ხდება 1, მაქსიმუმი 3.','რა არის cos x-ის მინიმუმი და სად მიიღება ის [0, 2π]-ზე?',['−1, როცა x = π','0, როცა x = 0','−1, როცა x = π/2'],'ნახევარ ბრუნვაზე x კოორდინატი −1-ია.',180,1],
[4,'გრაფიკის წყვეტა','tg x → წყვეტა π/2 + πk   ·   ctg x → წყვეტა πk','როცა მნიშვნელი ნულს უახლოვდება, განაყოფის მოდული შეუზღუდავად იზრდება. წყვეტის ორივე მხარეს გრაფიკის ტოტები ერთმანეთთან არ შეაერთო.','შეადარე tg 89° და tg 91°. ისინი დაახლოებით 57.29 და −57.29 გამოდის. 90°-ზე მნიშვნელობა არ არსებობს.','რა არის ctg x-ის პერიოდი?',['π','π/2','2π მხოლოდ'],'ორივე კოორდინატის ნიშანი π-ით ბრუნვისას იცვლება, მათი შეფარდება იგივე რჩება.',89,2],
[4,'არკსინუსი და არკკოსინუსი','arcsin x ∈ [−π/2, π/2]   ·   arccos x ∈ [0, π]','რომელ კუთხეს აქვს ეს მნიშვნელობა? ერთ პასუხს რომ მივიღოთ, კუთხეების შუალედს ვზღუდავთ. ორივე ფუნქციის არგუმენტი −1-დან 1-მდე უნდა იყოს.','sin 150° = 1/2, მაგრამ arcsin(1/2) = 30°, რადგან 150° მთავარ შუალედში არ შედის.','რას უდრის arccos(−1/2)?',['120°','240°','60°'],'ორივე 120° და 240° იძლევა −1/2-ს, მაგრამ მხოლოდ 120° ეკუთვნის [0°, 180°]-ს.',120,1],
[4,'არკტანგენსი და არკკოტანგენსი','arctg x ∈ (−π/2, π/2)   ·   arcctg x ∈ (0, π)','აქ arcctg-სთვის ვირჩევთ (0, π) შუალედს. ორივე ფუნქცია ნებისმიერ ნამდვილ რიცხვს იღებს. შესაბამისი კუთხეების ჯამი π/2-ია.','arctg(−1) = −π/4. ამიტომ arcctg(−1) = π/2 + π/4 = 3π/4.','რას უდრის arcctg 0?',['π/2','0','π'],'π/2-ზე cos ნულია და sin ერთია, ამიტომ ctg = 0.',90,3]
];
const exam=[
['კედლიდან 6 მ-ში დგახარ. წვეროს 45°-ით ზემოთ ხედავ. რამდენით მაღლაა წვერო შენს თვალებზე?',['6 მ','3 მ','6√2 მ'],'tg 45° = h/6 = 1.'],
['რა სიგრძისაა 120°-იანი რკალი 3 სმ რადიუსის წრეწირზე?',['2π სმ','π სმ','6π სმ'],'s = rθ = 3 · 2π/3.'],
['რომელ მეოთხედშია კუთხე, თუ sin α < 0 და tg α < 0?',['IV','II','III'],'y უარყოფითია და x დადებითი უნდა იყოს.'],
['რას უდრის cos(−420°)?',['1/2','−1/2','√3/2'],'კოსინუსი ლუწია. 420° − 360° = 60°.'],
['sin a = 3/5 და cos a = 4/5. იპოვე sin 2a.',['24/25','7/25','12/25'],'2 · 3/5 · 4/5 = 24/25.'],
['სად არ არსებობს tg x?',['3π/2','π','π/4'],'cos(3π/2) = 0.'],
['რა არის y = 2 cos(4x)-ის უმცირესი დადებითი პერიოდი?',['π/2','π','4π'],'2π/4 = π/2.'],
['რას უდრის arcsin(sin 210°)?',['−30°','210°','30°'],'sin 210° = −1/2. მთავარ შუალედში კუთხეა −30°.']
];
const key='gefre.trig.1.'+(currentUser?.id||'guest');
let data={done:[],best:0},local=true;
try{let v=JSON.parse(localStorage.getItem(key));if(Array.isArray(v?.done))data=v}catch{local=false}
const n=units.length;
const card=el(parent,'',open,'catalogItem');card.id='trigCard';
function update(){
card.innerHTML='<span><b>ტრიგონომეტრია</b><small>თეორია · 3 სლაიდი · პრაქტიკა '+data.done.length+'/'+n+'</small></span>'+ico('next')}
update();
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{local=false}update()}
function open(){
const d=document.createElement('dialog');d.id='trig';d.setAttribute('aria-label','ტრიგონომეტრია');document.body.append(d);
d.onclose=()=>d.remove();d.onkeydown=e=>e.stopPropagation();d.showModal();
const add=(p,s,f,c='')=>el(p,s,f,c);
function frame(label,back){
d.innerHTML='<main><header></header><article></article></main>';
const h=d.querySelector('header');if(back)add(h,'‹ სარჩევი',()=>map());
const title=document.createElement('strong');title.textContent=label;h.append(title);
add(h,'×',()=>d.close()).setAttribute('aria-label','დახურვა');
d.scrollTop=0;return d.querySelector('article')
}
const captions=['კუთხეები და გვერდები','ტრიგონომეტრიული თანაფარდობები','ურთიერთდამატებითი კუთხეები'];
let height=6,ratioIndex=0;
function theory(i){
const a=frame('თეორია · '+(i+1)+' / 3',true);
a.className='thSlide';
const fraction=(x,y)=>'<span class="thFrac"><span>'+x+'</span><span>'+y+'</span></span>';
const labels=['sin','cos','tg','ctg'],names=['სინუსი','კოსინუსი','ტანგენსი','კოტანგენსი'];
const ratios=[['a','c'],['b','c'],['a','b'],['b','a']];
const swap=x=>x==='a'?'b':x==='b'?'a':x;
const title=['მართკუთხა სამკუთხედში კუთხეებს და გვერდებს შორის ტრიგონომეტრიული თანაფარდობები','მართკუთხა სამკუთხედში','ურთიერთდამატებითი კუთხეები'][i];
const intro=[
'მოცემული მართკუთხა სამკუთხედის (<em>△ABC</em>) მახვილი კუთხეებია <em>α</em> და <em>β</em>, კათეტებია <em>a</em> და <em>b</em>, ჰიპოტენუზა კი <em>c</em>.',
'სახელითაა ცნობილი.',
'მართკუთხა სამკუთხედში მახვილ კუთხეებს <em>ურთიერთდამატებით</em> კუთხეებსაც უწოდებენ, რადგანაც მათი ჯამი <em>ყოველთვის 90°-ის ტოლია.</em>'][i];
a.innerHTML='<div class="thTabs"></div>'+(i===1?'<p class="thCarry">…'+intro+'</p>':'')+'<h1>'+title+'</h1>'+(i===1?'':'<p>'+intro+'</p>')+
'<div class="thLab"><div class="thModes"></div><svg viewBox="0 0 340 235" aria-label="მართკუთხა სამკუთხედი ABC"></svg><div class="thNumbers"></div><label>კათეტი a <input type="range" aria-label="კათეტი a" min="2" max="8" step=".1" value="'+height+'"><output></output></label><div class="thHint"></div></div><div class="thCopy"></div><div class="thBottom"></div>';
const tabs=a.querySelector('.thTabs');
captions.forEach((t,k)=>{const b=add(tabs,'0'+(k+1),()=>theory(k));b.title=t;b.setAttribute('aria-current',i===k?'step':'false')});
const lab=a.querySelector('.thLab'),svg=lab.querySelector('svg'),slider=lab.querySelector('input'),numbers=lab.querySelector('.thNumbers'),copy=a.querySelector('.thCopy'),modes=lab.querySelector('.thModes');
const hint=lab.querySelector('.thHint');
hint.innerHTML='<span>გადაადგილე '+(i?'B':'B₁')+' ↕</span>';
add(hint,'საწყისი ზომა',()=>set(3));
if(!i){
copy.innerHTML='<p>სამკუთხედ △ABC-ში α მახვილი კუთხის ზომამ განაპირობა მოპირდაპირე კათეტის (a) და ჰიპოტენუზის (c) შესაბამისი ზომა. აქედან გამომდინარე <em>მართკუთხა სამკუთხედის მახვილი კუთხეების გრადუსული ზომის ცვლილება, განაპირობებს ამ სამკუთხედის გვერდების სიგრძეთა გარკვეულ ცვლილებას.</em></p><p>შესაბამისად, მართკუთხა სამკუთხედში კუთხეებსა და გვერდებს შორის არსებობს გარკვეული <em>თანაფარდობები</em>, რომელნიც <em>ტრიგონომეტრიული თანაფარდობების</em> (ფუნქციების)…</p>';
}
if(i===1){
const side={a:'მოპირდაპირე კათეტის',b:'მიმდებარე კათეტის',c:'ჰიპოტენუზის'};
ratios.forEach(([x,y],j)=>{
 const pick=()=>{ratioIndex=j;draw()};
 add(modes,labels[j],pick);
 let b=add(copy,'',pick,'thDef');
 b.innerHTML='<em>α კუთხის '+names[j]+'</em> ('+labels[j]+'α) ეწოდება ამ კუთხის <em>'+side[x]+' სიგრძის</em> შეფარდებას <em>'+side[y]+'</em> სიგრძესთან.<span class="thEq">'+labels[j]+' α = '+fraction(x,y)+'　'+labels[j]+' β = '+fraction(swap(x),swap(y))+'</span>';
})
}
if(i===2){
copy.innerHTML='<p>sin α და cos α ფუნქციები <em>კოფუნქციებია</em>, რადგან ორივე მათგანი გამოისახება კათეტის და ჰიპოტენუზის საშუალებით.</p><p>ასევე tg α და ctg α ფუნქციებსაც კოფუნქციებს უწოდებენ, რადგან ორივე მათგანი გამოისახება მხოლოდ კათეტების საშუალებით.</p><p><em>ურთიერთდამატებითი კუთხეების კოფუნქციები ტოლია.</em></p><div class="thEq">sin α = cos β　 sin β = cos α<br>tg α = ctg β　 ctg α = tg β</div><p>ერთი და იმავე კუთხის sin და cos ფუნქციების შეფარდებით ვიღებთ.</p><div class="thEq">'+fraction('sin α','cos α')+' = '+fraction('a','c')+' : '+fraction('b','c')+' = '+fraction('a','c')+' · '+fraction('c','b')+' = '+fraction('a','b')+' = tg α</div><p>აქედან გამომდინარე</p><div class="thEq">tg α = '+fraction('sin α','cos α')+'</div><p>ერთი და იმავე კუთხის tg და ctg გამრავლებით კი</p><div class="thEq">tg α · ctg α = '+fraction('a','b')+' · '+fraction('b','a')+' = 1</div><p>შესაბამისად</p><div class="thEq">tg α = '+fraction('1','ctg α')+'　ctg α = '+fraction('1','tg α')+'</div>';
}
const bottom=a.querySelector('.thBottom');
if(i)add(bottom,'‹ წინა',()=>theory(i-1));
add(bottom,i===2?'პრაქტიკა →':'შემდეგი →',()=>i===2?lesson(0):theory(i+1),'primary');
let sx,sy;
a.addEventListener('touchstart',e=>{sx=e.target.closest('svg,button,input,label')?null:e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
a.addEventListener('touchend',e=>{if(sx==null||e.touches.length)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-sy)){if(dx<0&&i<2)theory(i+1);if(dx>0&&i>0)theory(i-1)}},{passive:true});
function set(v){slider.value=v;height=+slider.value;draw()}
slider.oninput=()=>set(slider.value);
function move(e){let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());set((201-p.y)/21)}
svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);move(e)};
svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))move(e)};
function draw(){
const y=201-height*21,angle=Math.atan2(height,10),alpha=angle*180/Math.PI,base=Math.atan2(3,10),fixed=x=>Number(x.toFixed(1)),gold='var(--gold-bright)',cool='var(--sea)',ink='var(--text)',muted='var(--muted)';
const lengths={a:height,b:10,c:Math.hypot(10,height)},[x,z]=ratios[ratioIndex];
const side=s=>i!==1?(s==='b'?cool:gold):s===x?gold:s===z?cool:muted;
const label=(x,y,t,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle">'+t+'</text>';
const line=(path,c,dash='')=>'<path d="'+path+'" fill="none" stroke="'+c+'" stroke-width="2.3" stroke-dasharray="'+dash+'"/>';
const arc=(r,theta,c)=>line('M'+(47+r)+' 201 A'+r+' '+r+' 0 0 0 '+(47+r*Math.cos(theta))+' '+(201-r*Math.sin(theta)),c);
let ghost=!i&&Math.abs(height-3)>.35;
svg.innerHTML=(ghost?line('M47 201 L257 138',cool,'5 4')+label(268,136,'B',cool)+arc(34,base,cool):'')+
'<path d="M47 201 H257 V'+y+'Z" fill="'+gold+'" opacity=".075"/>'+
line('M47 201H257',side('b'))+line('M257 201V'+y,side('a'))+line('M47 201L257 '+y,side('c'))+line('M245 201v-12h12',muted)+
arc(56,angle,gold)+line('M257 '+(y+23)+' A23 23 0 0 1 '+(257-23*Math.cos(angle))+' '+(y+23*Math.sin(angle)),gold)+
label(32,211,'A')+label(265,220,'C')+label(257,y-15,i?'B':'B₁',gold)+label(151,222,'b = 10',side('b'))+label(306,(201+y)/2+9,'a = '+height,side('a'))+
label(145,(201+y)/2-16,'c = '+lengths.c.toFixed(2),side('c'))+label(119,205-72*Math.sin(angle/2),i?'α':'α₁',gold)+label(236,y+34,'β',gold)+
'<circle cx="257" cy="'+y+'" r="15" fill="'+gold+'" opacity=".17"/><circle cx="257" cy="'+y+'" r="7" fill="'+gold+'"/>';
lab.querySelector('output').textContent=height.toFixed(1);
numbers.innerHTML=i===1?labels[ratioIndex]+' α = '+fraction(x,z)+' ≈ '+(lengths[x]/lengths[z]).toFixed(3):i===2?fixed(alpha)+'° + '+fixed(90-alpha)+'° = 90°':'<span style="color:var(--sea)">α = 16.7°</span> → <em>α₁ = '+fixed(alpha)+'°</em>';
if(i===1){[modes,copy].forEach(row=>[...row.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===ratioIndex)))}
}
draw()
}
function map(q=''){
let a=frame('GeFRe  /  მათემატიკა');let next=units.findIndex((_,i)=>!data.done.includes(i));
a.innerHTML='<h1>ტრიგონომეტრია</h1><small>'+data.done.length+' / '+n+' გაკვეთილი · '+(local?'პროგრესი ამ ბრაუზერში ინახება':'შენახვა მიუწვდომელია')+'</small><progress max="20" value="'+data.done.length+'"></progress>';
add(a,'თეორია · მართკუთხა სამკუთხედი',()=>theory(0),'primary');
captions.forEach((name,k)=>add(a,'0'+(k+1)+'　'+name,()=>theory(k)));
a.insertAdjacentHTML('beforeend','<h3>დამატებითი პრაქტიკა</h3>');
if(!q)add(a,next<0?'საბოლოო ტესტი':(data.done.length?'გაგრძელება · ':'დაწყება · ')+units[next][1],()=>next<0?test():lesson(next),'primary');
else add(a,'ყველა გაკვეთილი',()=>map());
chapters.forEach((t,j)=>{
let label=false;
units.forEach((u,i)=>{
if(u[0]!==j||q&&!searchable(u.join(' ')+' '+t+' ტრიგონომეტრია').includes(q))return;
if(!label){a.insertAdjacentHTML('beforeend','<h3>0'+(j+1)+'  /  '+t+'</h3>');label=true}
add(a,(data.done.includes(i)?'✓ ':String(i+1).padStart(2,'0')+'  ')+u[1],()=>lesson(i),data.done.includes(i)?'passed':'')
})});
add(a,'საბოლოო ტესტი · საუკეთესო '+data.best+'/8',()=>test(),'primary')
}
function question(a,[prompt,opts,why],finish){
const box=document.createElement('section');a.append(box);box.innerHTML='<h2>'+prompt+'</h2>';
let order=[0,1,2],attempt=0,locked=false;
for(let k=2;k>0;k--){let r=Math.floor(Math.random()*(k+1));[order[k],order[r]]=[order[r],order[k]]}
const msg=document.createElement('p');msg.setAttribute('role','status');
for(let i of order){
let b=add(box,opts[i],()=>{
if(locked)return;
attempt++;b.disabled=true;
if(i){b.className='wrong';msg.textContent='კიდევ სცადე. '+why;return}
locked=true;b.className='passed';box.querySelectorAll('button').forEach(x=>x.disabled=true);msg.textContent='სწორია! '+why;finish(box,attempt===1);
box.lastElementChild.scrollIntoView({block:'nearest'})
})}
box.append(msg)
}
function lesson(i){
const u=units[i],a=frame((i+1)+' / '+n,true);
a.innerHTML='<small>'+chapters[u[0]]+'</small><h1>'+u[1]+'</h1><p>'+u[3]+'</p><div class="rule">'+u[2]+'</div><h3>მაგალითი</h3><p>'+u[4]+'</p>';
if(i===11||i===14)a.insertAdjacentHTML('beforeend',i===11?'<details><summary>ჯამის ნამრავლად გარდაქმნა</summary><p>ავიღოთ m = (a+b)/2 და n = (a−b)/2. მაშინ a = m+n და b = m−n. ჯამისა და სხვაობის ფორმულების შეკრებით მივიღებთ</p><div class="rule">sin a + sin b = 2 sin m cos n<br>cos a + cos b = 2 cos m cos n<br>sin a − sin b = 2 cos m sin n<br>cos a − cos b = −2 sin m sin n</div><p>მაგალითად, sin 75° + sin 15° = 2 sin 45° cos 30° = √6/2.</p></details>':'<details><summary>ორმაგი კუთხიდან ნამრავლამდე</summary><p>2 sin a cos b = sin(a+b) + sin(a−b)<br>2 cos a cos b = cos(a−b) + cos(a+b)<br>2 sin a sin b = cos(a−b) − cos(a+b)</p><p>როცა b = a, ბოლო ფორმულა გვაძლევს 2 sin²a = 1 − cos 2a.</p></details>');
labView(a,u[8],u[9]||0,i<2);
question(a,u.slice(5,8),(box)=>{
if(!data.done.includes(i))data.done.push(i);save();
add(box,i+1<n?'შემდეგი გაკვეთილი →':'საბოლოო ტესტი →',()=>i+1<n?lesson(i+1):test(),'primary')
});
if(i)add(a,'‹ წინა გაკვეთილი',()=>lesson(i-1));
if(data.done.includes(i)&&i+1<n)add(a,'შემდეგი გაკვეთილი ›',()=>lesson(i+1))
}
function test(){
let misses=[];
function step(k){
if(k===exam.length){
let a=frame('შედეგი',true),score=8-misses.length;data.best=Math.max(score,data.best);save();
a.innerHTML='<small>პირველივე ცდაზე სწორია</small><h1>'+score+' / 8</h1><p>'+(misses.length?'გაიმეორე ეს გაკვეთილები':'ყველა პასუხი სწორია!')+'</p>';
for(let m of misses){let i=[1,3,7,8,13,5,16,18][m];add(a,units[i][1],()=>lesson(i))}
add(a,'თავიდან ცდა',test,'primary');add(a,'სარჩევი',()=>map());return}
let a=frame('ტესტი · '+(k+1)+' / 8',true);a.innerHTML='<small>ქულას პირველი პასუხი განსაზღვრავს.</small>';
question(a,exam[k],(box,ok)=>{if(!ok)misses.push(k);add(box,k===7?'შედეგი':'შემდეგი →',()=>step(k+1),'primary')})
}step(0)
}
function labView(a,angle,curve,triangle){
const w=document.createElement('section');a.append(w);
w.innerHTML='<small>'+(triangle?'შეცვალე მახვილი კუთხე':'გადაადგილე წერტილი ან შეცვალე კუთხე')+'</small><h2></h2><svg viewBox="0 0 320 224" aria-label="კუთხე და პროექციები"></svg><input type="range" aria-label="გრადუსი" min="'+(triangle?1:-360)+'" max="'+(triangle?89:360)+'" value="'+angle+'"><div class="presets"></div><div class="func"></div><svg viewBox="0 0 320 130" aria-label="ფუნქციის გრაფიკი"></svg>';
if(!triangle)w.querySelector('.presets').insertAdjacentHTML('afterend','<details><summary>ზუსტი მნიშვნელობები</summary><table><tr><th>α</th><th>sin</th><th>cos</th><th>tg</th><th>ctg</th></tr>'+['0° 0 1 0 —','30° ½ √3/2 √3/3 √3','45° √2/2 √2/2 1 1','60° √3/2 ½ √3 √3/3','90° 1 0 — 0'].map(r=>'<tr><td>'+r.split(' ').join('</td><td>')+'</td></tr>').join('')+'</table><small>ტირე განუსაზღვრელ მნიშვნელობას აღნიშნავს.</small></details>');
const [circle,plot]=w.querySelectorAll('svg'),slider=w.querySelector('input');
const pi=Math.PI,rad=x=>x*pi/180,fn=(x,j)=>{let c=Math.cos(rad(x)),s=Math.sin(rad(x));return [s,c,Math.abs(c)<1e-9?NaN:s/c,Math.abs(s)<1e-9?NaN:c/s][j]};
const names=['sin','cos','tg','ctg'],fmt=x=>isFinite(x)?String(+x.toFixed(3)):'არ არსებობს';
const line=(x,y,X,Y,c='currentColor',dash='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="1.5" stroke-dasharray="'+dash+'"/>';
const dot=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--gold-bright)"/>';
const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="12" fill="currentColor">'+s+'</text>';
const gold='var(--gold)',soft='var(--muted)',blue='var(--trigblue)';
for(let x of triangle?[15,30,45,60,75]:[0,30,45,60,90,120,180,270])add(w.querySelector('.presets'),x+'°',()=>set(x));
const buttons=names.map((name,j)=>add(w.querySelector('.func'),name,()=>{curve=j;draw()}));
function set(x){slider.value=x;angle=+slider.value;draw()}
slider.oninput=()=>set(slider.value);
function move(e){
const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(circle.getScreenCTM().inverse());
let x=p.x-(triangle?55:160),y=(triangle?199:112)-p.y;
if(Math.hypot(x,y)>4)set(Math.round(Math.atan2(y,x)*180/pi))
}
circle.onpointerdown=e=>{circle.setPointerCapture(e.pointerId);move(e)};
circle.onpointermove=e=>{if(circle.hasPointerCapture(e.pointerId))move(e)};
function draw(){
const gcd=(a,b)=>b?gcd(b,a%b):a,g=gcd(Math.abs(angle),180),num=angle/g,den=180/g;
w.querySelector('h2').textContent=angle+'°  =  '+(num===0?'0':(num<0?'−':'')+(Math.abs(num)===1?'':Math.abs(num))+'π'+(den===1?'':'/'+den))+' რად';
let x=triangle?55:160,y=triangle?199:112,r=triangle?173:91,X=x+r*fn(angle,1),Y=y-r*fn(angle,0);
circle.innerHTML=(triangle?txt((x+X)/2-17,(y+Y)/2-9,'c = 1')+txt((x+X)/2,216,'b')+txt(X+13,(y+Y)/2,'a'):'<circle cx="160" cy="112" r="91" stroke="'+soft+'" fill="none"/>'+line(40,112,280,112,soft)+line(160,8,160,217,soft)+txt(292,116,'x')+txt(175,12,'y')+txt(243,44,'I')+txt(77,44,'II')+txt(77,192,'III')+txt(243,192,'IV'))+
'<path fill="'+gold+'" opacity=".13" d="M'+x+' '+y+' L'+X+' '+y+' L'+X+' '+Y+'Z"/>'+line(x,y,X,y,blue)+line(X,y,X,Y,gold)+line(x,y,X,Y)+'<path d="M'+(x+26)+' '+y+' '+Array.from({length:60},(_,j)=>'L'+(x+26*Math.cos(rad(angle*(j+1)/60)))+' '+(y-26*Math.sin(rad(angle*(j+1)/60)))).join(' ')+'" stroke="'+gold+'" stroke-width="2" fill="none"/>'+dot(X,Y,7);
buttons.forEach((b,j)=>{b.innerHTML=names[j]+'<br>'+fmt(fn(angle,j));b.setAttribute('aria-pressed',j===curve)});
const px=t=>160+t*.4,py=v=>59-v*(curve<2?42:15);
let path='',pen=false;
for(let i=-360;i<=360;i++){let h=py(fn(i,curve));if(!isFinite(h)||h<0||h>116){pen=false;continue}path+=(pen?'L':'M')+px(i).toFixed(1)+' '+h.toFixed(1);pen=true}
const h=py(fn(angle,curve));
plot.innerHTML=line(12,59,308,59,soft)+line(160,3,160,115,soft)+['−2π','−π','0','π','2π'].map((s,i)=>txt(16+i*72,128,s)).join('')+'<path d="'+path+'" fill="none" stroke="'+gold+'" stroke-width="2.3"/>'+line(px(angle),0,px(angle),115,blue,'4 3')+(h>=0&&h<=116?dot(px(angle),h,5):txt(160,14,isFinite(h)?'მასშტაბს სცდება':'არ არსებობს'))
}draw()
}
theory(0)
}
}

function courseCard(body){

 const {count,total,next,started}=courseSummary();
 const card=el(body,'',launchCourse,'courseCard');
 const ring='<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" stroke-opacity=".18"/><circle cx="26" cy="26" r="22" pathLength="100" transform="rotate(-90 26 26)" stroke-dasharray="'+(100*count/total)+' 100"/></svg>';
 card.innerHTML='<span class="courseCount">'+ring+'<span>'+count+'/'+total+'</span></span><span><small>'+
 (!next?'კურსი დასრულებულია':started?'კურსის გაგრძელება':'მათემატიკის კურსი')+'</small><b>'+powersCourse.title+'</b></span>'+ico('next');
 card.setAttribute('aria-label',powersCourse.title+' · გავლილია '+count+' / '+total+' · კურსის რუკა');
}
function courseMap(body){
 const {units,count,total,next,started}=courseSummary();
 const hero=document.createElement('section');hero.className='courseHero';
 hero.innerHTML='<small>მათემატიკა &nbsp;·&nbsp; '+count+' / '+total+' თემა</small><h1>'+powersCourse.title+'</h1>'+
 '<div class="unitMeter" aria-hidden="true">'+units.map(u=>'<i class="'+(u.done?'filled':'')+'"></i>').join('')+'</div>'+
 '<p>'+(!next?'კურსი დასრულებულია! შვიდივე თემის დავალებები სწორად შეასრულე.':'გადაფურცლე მარცხნივ და ამოხსენი დავალებები. ყველა სწორი პასუხის შემდეგ თემა შესრულებულად ჩაითვლება.')+'</p>';
 if(!next){
  hero.classList.add('finished');
  hero.insertAdjacentHTML('afterbegin','<svg class="courseSeal" viewBox="0 0 72 78" aria-hidden="true"><path class="ribbons" d="M18 45 9 73l13-5 8 8 6-26 7 26 8-8 12 5-9-28"/><circle cx="36" cy="31" r="27"/><circle cx="36" cy="31" r="22" stroke-dasharray="1 4"/><path class="tick" d="m24 32 8 8 16-18"/></svg>');
 }
 body.append(hero);
 el(hero,!next?'ტესტის გამეორება':next.missed?'შეცდომის გასწორება':started?'გააგრძელე სწავლა':'დაიწყე სწავლა',()=>openUnit(next||units.at(-1)),'startUnit');
 const list=document.createElement('ol');list.className='unitList';body.append(list);
 for(const [i,u] of units.entries()){
  const row=document.createElement('li');list.append(row);
  const b=el(row,'',()=>openUnit(u),'unitRow');
  const status=u.done?'შესრულებულია':u.missed?'გასასწორებელი · '+u.missed:u.seen?'დაწყებულია':u===next?(started?'შემდეგი თემა':'დაიწყე აქ'):'ახალი';
  if(u===next)b.setAttribute('aria-current','step');
  b.dataset.status=u.done?'done':u.missed?'retry':'open';
  b.innerHTML='<span class="unitNo">'+(u.done?'✓':i+1)+'</span><span><b>'+esc(u.l.name)+'</b><small>'+status+' · '+u.l.slides.length+' სლაიდი</small></span>'+ico('next');
 }
}
function courseAction(out){
 const {units,next}=courseSummary(),unit=units.find(u=>u.l===active);
 if(!unit)return;
 const upcoming=active.slides.findIndex((s,i)=>i>index&&graded(s));
 if(!unit.done||upcoming>=0){
  el(out,'შემდეგი დავალება →',()=>choose(active,unit.pending??upcoming),'primary pathNext');
 }else{
  const following=next||units[units.indexOf(unit)+1];
  if(following)el(out,'შემდეგი თემა · '+following.l.name+' →',()=>openUnit(following),'primary pathNext');
  else el(out,'კურსი დასრულებულია ✓ · შედეგი',launchCourse,'primary pathNext');
 }
}

// Search titles first and land on the matching slide when a phrase occurs in the body.
function searchable(value){
 return String(value||'').toLowerCase()
  .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>'^'+[...s].map(c=>'-0123456789'['⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]).join(''))
  .normalize('NFKC').replace(/[−–]/g,'-').replace(/[×⋅·]/g,'*').replace(/[÷⁄]/g,'/')
  .replace(/\s*([\^*+/=-])\s*/g,'$1').replace(/\s+/g,' ').trim();
}
const searchCache=new WeakMap();
function searchLesson(l,q){
 let row=searchCache.get(l);
 if(!row){
  row={name:searchable(l.name),path:searchable(pathOf(l).map(labelOf).join(' ')),
   slides:l.slides.map(s=>({title:searchable(s.title||s.alt),text:searchable(s.text)}))};
  searchCache.set(l,row);
 }
 if(row.name.includes(q))return {l,i:0,rank:0};
 if(row.path.includes(q))return {l,i:0,rank:1};
 let i=row.slides.findIndex(s=>s.title.includes(q));
 if(i>=0)return {l,i,rank:2};
 i=row.slides.findIndex(s=>s.text.includes(q));
 if(i>=0)return {l,i,rank:3};
}

function showHome(next='main',path=[]){
 if(!homeUI)return;
 navChanged();
 inMenu=true;route=path;screen=next;scopePath=[];trail=[];panel.close();
 byId('mainApp').setAttribute('inert','');lobby.hidden=false;
 const body=byId('homeBody');body.replaceChildren();body.scrollTop=0;
 const search=byId('lookup');search.value='';search.parentElement.hidden=next!=='main';
 byId('backHome').hidden=!path.length&&next==='main';
 for(const btn of byId('dock').children)btn.classList.toggle('here',btn.dataset.go===next);
 const list=lessons.filter(l=>belongs(l,path));
 function section(text){const h=document.createElement('h2');h.textContent=text;body.append(h)}
 function item(title,info,fn,parent=body,css='catalogItem',icon=''){
  const b=el(parent,'',fn,css);
  b.innerHTML=icon+'<span><b>'+esc(title)+'</b><small>'+esc(info)+'</small></span>'+ico('next');return b;
 }
 function hero(title,subtitle,fn){
  const b=el(body,'',fn,'discover');b.innerHTML=orbital()+'<span><b>'+esc(title)+'</b><small>'+esc(subtitle)+'</small><em>'+ico('play')+' სტრიმის გახსნა</em></span>';
 }
 function topics(items){for(const l of items)item(l.name,labelOf(l.cat)+' · '+l.slides.length+' სლაიდი · '+progress(l),()=>jump(l))}
 function draw(){
  body.replaceChildren();body.scrollTop=0;
  const q=searchable(search.value);
  if(q){
   const found=list.map(l=>searchLesson(l,q)).filter(Boolean).sort((a,b)=>a.rank-b.rank);
   const trigHit=['ტრიგონომეტრია','სინუსი','კოსინუსი','ტანგენსი','რადიანი','წრეწირი','კოტანგენსი','არკსინუსი','არკკოსინუსი','გრადუსი'].some(t=>t.includes(q));
   if(trigHit)trigCard(body);
   section(found.length?'ნაპოვნია · '+found.length:trigHit?'ტრიგონომეტრიის კურსი':'თემა ვერ მოიძებნა');
   for(const {l,i,rank} of found){
    const slide=l.slides[i];
    item(rank>1?(slide.title||slide.alt||l.name):l.name,
     rank>1?l.name+' · სლაიდი '+(i+1)+' / '+l.slides.length:labelOf(l.cat)+' · '+l.slides.length+' სლაიდი · '+progress(l),()=>jump(l,i));
   }
   if(!found.length&&path.length)item('ყველა საგანში ძიება',search.value,()=>{
    const query=search.value;showHome();search.value=query;search.oninput();
   });
   return;
  }
  if(next==='course'){courseMap(body);return}
  if(next==='plan'){planScreen(body,draw);return}
  if(next==='profile'){
   section(currentUser?.email||'ჩემი პროფილი');
   item('ჩემი სწავლა','პროგრესი, შეცდომები და გამეორება',()=>{leave();showStream();render();dashboard()});
   if(!window.homeDemo)item(currentUser?'ანგარიში':'შესვლა','ანგარიშის მართვა',()=>{leave();authMenuBtn.click()});
   item('დღის მიზანი','დავალებები, გამეორება და ბოლო 7 დღე',()=>showHome('plan'));
   section('გახსნისას მაჩვენე');
   const opts=[['main','მთავარი მენიუ'],['stream','შემთხვევითი სტრიმი'],['last','ბოლო გაკვეთილი'],['favorite','საყვარელი საგანი']];
   for(const [id,text] of opts){
    const b=el(body,text,()=>{prefs.start=id;persistPrefs();draw()},'pref');
    b.setAttribute('aria-pressed',String((prefs.start||'main')===id));
   }
   section('საყვარელი საგანი');
   const select=document.createElement('select');select.setAttribute('aria-label','საყვარელი საგანი');
   for(const catName of new Set(lessons.map(l=>l.cat)))select.add(new Option(labelOf(catName),catName));
   if(lessons.some(l=>l.cat===prefs.favorite))select.value=prefs.favorite;
   select.onchange=()=>{prefs.favorite=select.value;persistPrefs()};body.append(select);return;
  }
  if(!path.length){
   const recent=Object.values(state.homeRecent||{}).sort((a,b)=>b.time-a.time).map(locate).filter(Boolean);
   if(!recent.length)recent.push(...Object.values(state.resume).map(locate).filter(Boolean));
   dailyCard(body);
   if(recent.length){
    section('გააგრძელე სწავლა');
    const rail=document.createElement('div');rail.className='recent';body.append(rail);
    for(const {l,i} of recent){
     const b=item(l.name,labelOf(l.cat)+' · სლაიდი '+(i+1)+' / '+l.slides.length,()=>state.homeRecent?.['@'+l.cat]?.lab&&labs.some(x=>x.id===l.id)?enterLab(labs.findIndex(x=>x.id===l.id),i):state.homeRecent?.['@'+l.cat]?.course&&powersCourse.ids.includes(l.id)?openUnit({l,resume:i}):jump(l,i),rail,'resumeTile');
     b.style.setProperty('--done',Math.round((i+1)*100/l.slides.length)+'%');
    }
   }
   hero('აღმოაჩინე','ყველა საგანი ერთად',()=>runPath([]));
   labShelf(body);
   courseCard(body);
   section('მიმართულებები');
  }else{
   if(path.length>1&&labelOf(path[1])!==path[0])el(body,path.slice(0,-1).map(labelOf).join('  ›  '),()=>showHome('main',path.slice(0,-1)),'trail');
   hero(labelOf(path.at(-1)),list.length+' თემა · '+percent(list)+' ათვისებული',()=>runPath(path));
   if(path.length===2&&path[1]==='მათემატიკა')courseCard(body);
   section(path.length===1?'საგნები':list.every(l=>pathOf(l).length===path.length)?'თემები':'ქვეკატეგორიები');
  }
  const children=[...new Set(list.map(l=>pathOf(l)[path.length]).filter(Boolean))];
  if(!path.length)children.sort((a,b)=>fields.findIndex(x=>x[0]===a)-fields.findIndex(x=>x[0]===b));
  const grid=document.createElement('div');if(!path.length)grid.className='tiles';body.append(grid);
  for(const child of children){
   const branch=[...path,child],part=list.filter(l=>belongs(l,branch));
   if(!path.length&&part.every(l=>l.cat===part[0].cat)&&labelOf(part[0].cat)===child)branch.push(part[0].cat);
   const shape=['math','nature','history','tech','money','mind'][fields.findIndex(x=>x[0]===child)]||'history';
   item(labelOf(child),part.length+' თემა'+(path.length?' · '+percent(part):''),()=>showHome('main',branch),grid,path.length?'catalogItem':'tile',path.length?'':ico(shape));
  }
  if(path.length===2&&labelOf(path[1])==='მათემატიკა')trigCard(grid);
  topics(list.filter(l=>pathOf(l).length===path.length));
 }
 search.oninput=()=>{byId('backHome').hidden=!search.value&&!path.length&&next==='main';draw();navChanged()};draw();
}
// One browser entry per view, never one entry per swipe.
let navReady=false,replaying=false,pendingNav=false,undoingLayer=false;
function viewSnapshot(){
 if(inMenu)return {view:screen,route:[...route],q:byId('lookup').value,top:byId('homeBody').scrollTop,rail:lobby.querySelector('.recent')?.scrollLeft||0};
 return {view:savedMode?'saved':reading?'item':'stream',cat,sub,path:[...scopePath],
  slide:empty?null:address(),single:isSingle(),filter:savedSearchInput.value,top:savedMode?savedList.scrollTop:$('page').scrollTop};
}
function screenKey(v){
 return JSON.stringify([v.view,v.route,v.cat,v.sub,v.path,!!v.q]);
}
function layerOpen(){return !!(panel.open||$('zoom').open||isAnyModalOpen()||preview)}
function writeNav(v,mode='replaceState',overlay=false){
 // The deferred Supabase client must consume the email confirmation fragment first.
 if(/(?:^#|&)(?:access_token|refresh_token|error_description)=/.test(location.hash))return;
 const depth=(history.state?.gefre19?.depth||0)+(mode==='pushState'?1:0);
 const url=location.hash.startsWith('#slide=')&&!visited&&inMenu?location.href:location.href.split('#')[0];
 try{history[mode]({gefre19:{...v,depth,overlay}},'',url)}catch{}
}
function navChanged(){
 if(!navReady||replaying||pendingNav||undoingLayer)return;
 pendingNav=true;
 queueMicrotask(()=>{
  pendingNav=false;
  if(replaying||undoingLayer)return;
  const v=viewSnapshot(),prev=history.state?.gefre19;
  const selected=inMenu?(screen==='profile'?'profile':'main'):savedMode||reading?'saved':'stream';
  for(const btn of byId('dock').children){
   btn.classList.toggle('here',btn.dataset.go===selected);
   if(btn.dataset.go===selected)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');
  }
  byId('dock').inert=!!preview;
  const changed=!prev||screenKey(prev)!==screenKey(v);
  if(layerOpen()){
   if(!prev?.overlay)writeNav(v,'pushState',true);
   return;
  }
  if(prev?.overlay){
   if(changed||v.slide?.k!==prev.slide?.k){writeNav(v);return}
   undoingLayer=true;history.back();return;
  }
  writeNav(v,changed?'pushState':'replaceState');
 });
}
function restoreNav(v){
 replaying=true;
 try{
  panel.close();$('zoom').close();closeNote();
  if(!authModal.classList.contains('hidden'))closeAuthModal();
  if(preview){preview=null;lock(false)}
  trail=[];visited=true;
  if(!v||v.view==='main'||v.view==='profile'||v.view==='course'||v.view==='plan'){
   showHome(v?.view||'main',v?.route||[]);
   const input=byId('lookup');
   if(v?.q){input.value=v.q;input.oninput()}
   byId('homeBody').scrollTop=v?.top||0;
   const rail=lobby.querySelector('.recent');if(rail)rail.scrollLeft=v?.rail||0;
  }else{
   leave();reading=null;cat=v.cat;sub=v.sub;scopePath=v.path||[];
   savedSearchInput.value=v.filter||'';barSignature='';
   if(v.view==='saved'){paintBar();showSaved();savedList.scrollTop=v.top}
   else{
    const pos=locate(v.slide);
    if(pos){
     if(v.view==='item')reading={l:pos.l,i:v.single?pos.i:null};
     choose(pos.l,pos.i,true);$('page').scrollTop=v.top;
    }else{showStream();paintBar();showEmpty()}
   }
  }
 }finally{replaying=false;writeNav(viewSnapshot());navChanged()}
}
function installNav(){
 if(!homeUI)return;
 history.scrollRestoration='manual';
 navReady=true;
 const initial=history.state?.gefre19;
 if(initial&&initial.depth&&!location.hash&&performance.getEntriesByType('navigation')[0]?.type==='back_forward')restoreNav(initial);
 else if(!location.hash)history.replaceState({gefre19:{...viewSnapshot(),depth:0}},'');
 else history.replaceState({gefre19:{view:'main',route:[],q:'',depth:0}},'');
 byId('dock').addEventListener('pointerdown',()=>{visited=true});
 window.addEventListener('popstate',e=>{
  const closing=undoingLayer||panel.open||$('zoom').open;
  undoingLayer=false;
  const target=e.state?.gefre19;
  if(closing&&target?.view==='stream'&&!target.overlay&&!inMenu&&!savedMode&&!reading&&!preview&&
     target.slide?.k===keyOf()&&screenKey(target)===screenKey(viewSnapshot())){
   panel.close();$('zoom').close();navChanged();return;
  }
  if(!e.state?.gefre19&&location.hash.startsWith('#slide='))return;
  restoreNav(e.state?.gefre19);
 });
 const observer=new MutationObserver(navChanged);
 for(const el of [panel,$('zoom'),authModal,saveVideoModal])observer.observe(el,{attributes:true,attributeFilter:['open','class']});
 for(const box of [byId('homeBody'),savedList,$('page')])box.addEventListener('scroll',navChanged,{passive:true});
 lobby.addEventListener('scroll',navChanged,true);
 byId('backHome').onclick=()=>{
  if(history.state?.gefre19?.depth)history.back();
  else showHome();
 };
 navChanged();
}

function initMenu(){
 const dock=byId('dock');
 for(const [id,label,icon] of [['main','მთავარი','home'],['stream','სტრიმი','play'],['saved','შენახული','save'],['profile','პროფილი','person']]){
  const b=el(dock,'',()=>{
   if(id==='stream'){
    if(inMenu)runPath(route);
    else if(savedMode||reading)returnToStream();
    else if(empty)runPath([]);
   }
   else if(id==='saved'){if(savedMode)return;leave();scopePath=[];cat=sub='';savedSearchInput.value='';paintBar();showSaved()}
   else showHome(id);
  },'dockBtn');
  b.dataset.go=id;b.innerHTML=ico(icon)+label;
 }
 byId('menuEntry').onclick=()=>{showHome();byId('homeBody').scrollTop=menuTop};
 byId('homeProfile').onclick=()=>showHome('profile');
 
 lobby.addEventListener('keydown',e=>{if(e.key==='Escape')byId('backHome').click()});
 byId('homeLogo').onclick=()=>showHome();
 lobby.addEventListener('pointerdown',()=>{visited=true});
 lobby.addEventListener('keydown',()=>{visited=true});
 showHome();
}
function launch(){
 if(!homeUI||visited||!inMenu)return;
 if(location.hash.startsWith('#slide=')){followLink();return}
 if(prefs.start==='last'){
  const p=locate(state.homeLast)||locate(state.resume['@'+state.cat]);
  if(p){
   if(state.homeLast?.lab&&labs.some(x=>x.id===p.l.id))enterLab(labs.findIndex(x=>x.id===p.l.id),p.i);
   else if(state.homeLast?.course&&powersCourse.ids.includes(p.l.id))openUnit({l:p.l,resume:p.i});
   else jump(p.l,p.i);
   return;
  }
 }
 if(prefs.start==='stream')return runPath([]);
 if(prefs.start==='favorite')return runPath(pathOf(lessons.find(l=>l.cat===prefs.favorite)||lessons[0]).slice(0,2));
 showHome();
}

function randomMode(){if(labMode()||isCourse())return false;return !cat||prefs.modes['cat:'+cat]==='random'}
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
 if(labMode())return labList();
 if(isCourse())return courseList();
 const list=lessons.filter(l=>belongs(l,scopePath)&&(!cat||l.cat===cat)&&(!sub||subOf(l)===sub));
 if(!randomMode())return list;
 const key=JSON.stringify([cat,sub]);
 let order=runs.get(key);
 const members=new Set(list);
 if(!order||order.length!==list.length||!order.every(x=>members.has(x))){
  order=ranked(list,active?.id);
  runs.set(key,order);
 }
 return order;
}
function mixAll(avoid){scopePath=[];
 cat='';sub='';
 const order=ranked(lessons,avoid);
 runs.set('["",""]',order);
 choose(order[0],0);
}
function setOrderButton(){
 const button=$('order');
 if(labMode()&&!reading&&!preview&&!empty){
  button.hidden=false;button.textContent='ცდა '+(labs.findIndex(l=>l.id===active.id)+1)+'/5';button.title='ლაბორატორია';button.removeAttribute('aria-pressed');return;
 }
 button.hidden=!cat||!!reading||!!preview||empty;
 if(isCourse()){
  button.textContent='რუკა · '+(powersCourse.ids.indexOf(active.id)+1)+'/'+powersCourse.ids.length;
  button.title='კურსის რუკა';button.removeAttribute('aria-pressed');return;
 }
 button.textContent=randomMode()?'⇄ შემთხვევითი':'≡ რიგით';
 button.title=randomMode()?'ფიქსირებულ რიგზე გადასვლა':'თემების არევა';
 button.setAttribute('aria-pressed',String(randomMode()));
}
$('order').onclick=()=>{
 if(labMode()){
  modal('ლაბორატორია','<div id="labMenu"></div>');
  labs.forEach((l,i)=>el($('labMenu'),l.name,()=>enterLab(i)));
  return;
 }
 if(isCourse())return launchCourse();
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
function resumeAt(l,i){scopePath=[];leave();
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
function choose(l,i=0,keepReading=false){navChanged();
 if(!l)return;
 if(!keepReading)reading=null;
 if(!preview&&sub&&subOf(l)!==sub)sub='';
 if(!preview){if(scopePath.length&&!belongs(l,scopePath))scopePath=[];showStream()}
 $('continue').replaceChildren();active=l;index=Math.max(0,Math.min(i,l.slides.length-1));
 if(!inMenu&&!preview&&!reading){recordView();state.pos[l.id]=index;state.last=l.id;state.cat=cat;state.sub=sub;store()}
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
 if(b.disabled)return;
 const ok=i===s.key;
 b.disabled=true;
 if(ok)a.querySelectorAll('.answer').forEach(btn=>{btn.disabled=true});
 b.classList.add(ok?'good':'bad');answer(ok,s,$('result'),s.answers[i]);
 });
 enrich(s,a);
 if(photo&&s.type!=='spot'&&s.small&&a.querySelector('img')){
 const img=a.querySelector('img');img.srcset=s.small+' 720w, '+s.src+' 1920w';img.sizes='(max-width: 600px) 96vw, 720px';
 }
 if(photo&&s.type!=='spot')a.querySelector('button').onclick=()=>{
 $('zoom').innerHTML='<button class="close" aria-label="დახურვა">×</button>'+'<img src="'+esc(s.src)+'" alt="'+esc(s.alt)+'">';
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
  const answer=s.type==='quiz'?[s.answers[s.key],s.text].join('\n'):s.text||s.task||s.alt||active.name;
  $('solution').innerHTML=(s.src?'<img class="thumb" src="'+esc(s.src)+'" alt="'+esc(s.alt)+'">':art(s.art))+'<p>'+esc(answer)+'</p>';
  $('solution').hidden=false;$('reveal').hidden=true;
 };
}
const glyph={
 known:'M4 12l5 5L20 6',later:'M12 6v6l4 2M12 2a10 10 0 1 0 .01 0',help:'M7 8a5 5 0 1 1 8 4q-3 1-3 5M12 20v1',
 less:'M4 12h16',share:'M12 16V3m-5 5 5-5 5 5M4 13v8h16v-8',issue:'M5 22V3l14 3-14 6',
 study:'M4 21v-8m8 8V3m8 18V8',offline:'M12 3v13m-5-5 5 5 5-5M3 18v3h18v-3',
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
  ['recall','შეამოწმე თავი',recall],
 ['known',state.known[active.id]?'ისევ ვისწავლი':'უკვე ვიცი',()=>feedback('known')],
 ['later','გაიმეორე ხვალ',()=>feedback('later')],
 ['help','ვერ გავიგე',()=>feedback('help')],
 ['less',state.less[active.id]?'ჩვეულებრივი სიხშირე':'ნაკლებად მაჩვენე',()=>feedback('less')],
 ['share','სლაიდის გაზიარება',shareSlide],['issue','შეცდომის შეტყობინება',report],
 ['study','ჩემი სწავლა',dashboard],['offline','ოფლაინ შენახვა',downloads]
 ];
 modal('სლაიდი '+(index+1)+' / '+active.slides.length,'<p class="hint">'+esc(active.name)+'</p><div class="actions">'+options.map(([id,label])=>'<button id="action-'+id+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(glyph[id]||glyph.recall)+'"/></svg>'+label+'</button>').join('')+'</div>');
 options.forEach(([id,,fn])=>$('action-'+id).onclick=fn);
}
$('pin').onclick=toggleBookmark;
$('more').onclick=actions;
const surface=$('page');
let hold=null,holdTimer,blockUntil=0;
function stopHold(){clearTimeout(holdTimer);hold=null}
surface.addEventListener('pointerdown',e=>{
 stopHold();
 if((homeUI&&e.target?.closest?.(".experiment"))||!e.isPrimary||e.button!==0||empty||preview||e.target?.matches?.('input,textarea,select'))return;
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
  if((homeUI&&e.target?.closest?.('.dragPoint'))||e.target?.matches?.('input,select,textarea')||e.touches?.length>1){start=null;return}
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
 if(inMenu||root.activeElement?.matches?.('input,textarea,select')||panel.open||$('zoom').open||isAnyModalOpen()||savedMode)return;
 const commands={ArrowDown:()=>topic(1),ArrowUp:()=>topic(-1),ArrowLeft:()=>step(-1),ArrowRight:()=>step(1),Escape:()=>preview&&endPreview()};
 if(Object.prototype.hasOwnProperty.call(commands,e.key)){e.preventDefault();commands[e.key]()}
});
// Local studio. Each lesson is committed in one transaction.
function dbCall(method,arg,pack=false){
 return new Promise((resolve,reject)=>{
 const req=indexedDB.open(pack?'gefre-public-packs':'gefre-studio-'+ownerId(),1);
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
// Editable widgets store plain data, never user-supplied markup or scripts.
const widgets={
 tri:['სამკუთხედი','გეომეტრია','მათემატიკა','M3 25 12 4l17 21H3ZM9 25l1-5-4-2',triangleLab],
 fall:['ვარდნა','ფიზიკა','ფიზიკა','M4 27h24M16 3v10m-5-4 5 5 5-5M20 20a4 4 0 1 1-8 0 4 4 0 0 1 8 0',fallLab],
 orbit:['ორბიტა','ასტრონომია','ასტრონომია','M26 16a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 14C-13 34 44 8 24 11',orbitLab],
 atoms:['მოლეკულა','ქიმია','ქიმია','M12 4h8m-6 0v9L6 25q-1 3 3 3h14q4 0 3-3l-8-12V4M10 20h12',atomLab],
 fraction:['წილადები','მათემატიკა','მათემატიკა','M4 6h24v7H4ZM4 19h24v7H4ZM16 6v7m0 6v7M10 19v7m12-7v7',partsWidget],
 power:['ხარისხები','მათემატიკა','მათემატიკა','M5 14l12 12M5 26l12-12M19 7q7-6 8 0 0 3-8 8h9',null],
 story:['დროის ხაზი','ისტორია','History','M3 16h26M7 16V6m9 10v10m9-10V6',storyWidget]
};
const fieldsFor={
 tri:[['x','წვეროს მდებარეობა',24,276,1,118],['y','სიმაღლე',24,110,1,104]],
 fall:[['h','სიმაღლე (მ)',1,100,1,10],['planet','საწყისი გარემო',['მთვარე','მარსი','დედამიწა'],2]],
 orbit:[['radius','რადიუსი (ა.ე.)',.5,4,.5,2]],
 atoms:[['target','პირველი მოლეკულა',['H₂O','CO₂','O₂'],0]],
 power:[['base','საწყისი ფუძე',['2','3','5'],1],['n','მაჩვენებელი',-3,3,1,0]],
 fraction:[['den','რამდენ ნაწილად გავყოთ?',2,12,1,4],['num','გაფერადებული ნაწილები',0,12,1,1]],
 story:[]
};
function widgetConfig(kind){
 const c={kind};
 for(const f of fieldsFor[kind])c[f[0]]=f.at(-1);
 if(kind==='story')c.rows=[['1949','ორი გერმანული სახელმწიფო შეიქმნა.'],['1989','ბერლინის კედელზე გადასასვლელები გაიხსნა.'],['1990','გერმანია გაერთიანდა.']];
 return c;
}
function validWidget(c){
 if(!c||typeof c.kind!=='string'||!Object.hasOwn(widgets,c.kind))return false;
 if(c.kind==='story')return Array.isArray(c.rows)&&c.rows.length>=2&&c.rows.length<=12&&c.rows.every(r=>Array.isArray(r)&&r.length===2&&r.every(filled)&&r[0].length<=20&&r[1].length<=400);
 return fieldsFor[c.kind].every(([id,,min,max,step])=>{
  const v=c[id];
  return Array.isArray(min)?Number.isInteger(v)&&v>=0&&v<min.length:Number.isFinite(v)&&v>=min&&v<=max&&Number.isInteger((v-min)/step);
 })&&(c.kind!=='fraction'||c.num<=c.den);
}
function partsWidget(svg,out,button,slider,c){
 let n=c.num,k=1;
 const split=slider('გაყოფის კოეფიციენტი',3,0,v=>{k=v+1;paint()});
 const minus=button('− 1',()=>{n--;paint()}),plus=button('+ 1',()=>{n++;paint()});
 button('თავიდან',()=>{n=c.num;k=1;split.value=0;paint()});
 function paint(){
  const row=(factor,y)=>Array.from({length:c.den*factor},(_,i)=>{
   const w=264/(c.den*factor);
   return '<rect x="'+(18+w*i)+'" y="'+y+'" width="'+(w-1.5)+'" height="34" rx="2" fill="currentColor" opacity="'+(i<n*factor?'.95':'.14')+'"/>';
  }).join('');
  svg.innerHTML=row(1,30)+row(k,104)+'<text x="150" y="22">'+n+'/'+c.den+'</text><text x="150" y="96">'+n*k+'/'+(c.den*k)+'</text>';
  out.textContent=n+'/'+c.den+' = '+n*k+'/'+(c.den*k);minus.disabled=n===0;plus.disabled=n===c.den;
 }paint();
}
function storyWidget(svg,out,button,slider,c){
 const items=c.rows;let i=0;
 const range=slider('მოვლენა',items.length-1,0,paint);
 const prev=button('← წინა',()=>paint(i-1)),next=button('შემდეგი →',()=>paint(i+1));
 function paint(n){
  i=n;range.value=i;prev.disabled=i===0;next.disabled=i===items.length-1;
  svg.innerHTML='<path d="M20 96H280" stroke="currentColor" opacity=".35"/>'+items.map((r,j)=>'<circle cx="'+(20+260*j/(items.length-1))+'" cy="96" r="'+(i===j?8:4)+'" fill="currentColor" opacity="'+(j<=i?1:.35)+'"/>').join('')+'<text x="150" y="55" style="font-size:'+(items[i][0].length>12?14:22)+'px">'+esc(items[i][0])+'</text><text x="150" y="133">'+(i+1)+' / '+items.length+'</text>';
  out.textContent=items[i][1];
 }paint(0);
}
function renderWidget(box,c){
 if(!validWidget(c))return;
 if(c.kind==='power')return powerLab(box,c);
 const w=widgets[c.kind];mountLab(box,{name:w[0],draw:w[4]},c);
}
function fromTemplate(kind){
 const w=widgets[kind],base=labs.find(l=>l.id==='lab-'+kind);
 const slides=base?structuredClone(base.slides):[];
 if(kind==='fall')slides[0].text='აირჩიე ციური სხეული და გაუშვი ბურთი. ჰაერის წინააღმდეგობას არ ვითვალისწინებთ.';
 if(kind==='fraction')slides.push(page('რომელი წილადებია ტოლი?','გადაადგილე სლაიდერი და შეადარე ორი ზოლი.'),quiz('რომელი წილადი უდრის 1/2-ს?',['2/4','1/4','3/4'],0,'ერთი ნახევარი ორი მეოთხედია.'));
 if(kind==='power')slides.push(page('როგორ იცვლება ხარისხი?','აირჩიე ფუძე და შეცვალე მაჩვენებელი.'),quiz('რას უდრის 3⁻²?',['−9','1/9','9'],1,'3⁻² = 1/3² = 1/9.'));
 if(kind==='story')slides.push(page('მოვლენები დროში','გადაადგილდი მოვლენებს შორის და დააკვირდი თანმიმდევრობას.'));
 slides[0].type='widget';slides[0].widget=widgetConfig(kind);
 edit({name:base?.name||w[0],cat:w[2],subcategory:base?.subcategory||w[1],slides});
}
function studioGallery(){
 return '<div class="makerHead">ინტერაქტიული შაბლონები</div><div class="makerGrid">'+Object.entries(widgets).map(([kind,w])=>'<button data-widget="'+kind+'"><svg viewBox="0 0 32 32"><path d="'+w[3]+'"/></svg>'+w[0]+'</button>').join('')+'</div>';
}
function mountSettings(s){
 const target=$('builder'),c=s.widget;
 const chooser=document.createElement('select');chooser.setAttribute('aria-label','მოდელი');
 chooser.innerHTML=options(Object.fromEntries(Object.entries(widgets).map(([k,w])=>[k,w[0]])),c.kind);
 chooser.onchange=()=>{s.widget=widgetConfig(chooser.value);target.replaceChildren();mountSettings(s)};
 target.append(chooser);
 const controls=document.createElement('div'),demo=document.createElement('div');demo.className='widgetDemo';target.append(controls,demo);
 function paint(){demo.replaceChildren();renderWidget(demo,c)}
 function fields(){
  controls.replaceChildren();
  for(const [id,title,min,max,step] of fieldsFor[c.kind]){
   const label=document.createElement('label');label.textContent=title;
   const choice=Array.isArray(min),input=document.createElement(choice?'select':'input');
   const value=document.createElement('strong');value.textContent=choice?'':c[id];label.append(value,input);controls.append(label);
   if(choice)input.innerHTML=options(min,c[id]);
   else{input.type='range';input.min=min;input.max=id==='num'?c.den:max;input.step=step}
   input.value=c[id];input.dataset.param=id;
   input.oninput=()=>{
    c[id]=Number(input.value);if(!choice)value.textContent=c[id];
    if(id==='den'){
     c.num=Math.min(c.num,c.den);const other=controls.querySelector('[data-param=num]');
     other.max=c.den;other.value=c.num;other.previousSibling.textContent=c.num;
    }
    paint();
   };
  }
  if(c.kind==='story'){
   c.rows.forEach((r,i)=>{
    const row=document.createElement('div');row.className='eventRow';
    r.forEach((text,j)=>{
     const input=document.createElement(j?'textarea':'input');input.maxLength=j?400:20;input.value=text;
     input.placeholder=j?'მოვლენა':'თარიღი';input.setAttribute('aria-label',input.placeholder+' '+(i+1));
     input.oninput=()=>{r[j]=input.value;paint()};row.append(input);
    });
    const remove=el(row,'×',()=>{c.rows.splice(i,1);fields();paint()},'bad');remove.disabled=c.rows.length<=2;controls.append(row);
   });
   if(c.rows.length<12)el(controls,'＋ მოვლენა',()=>{c.rows.push(['','']);fields();paint()},'outline');
  }
 }
 fields();paint();
}

function studio(){
 if(!canEditLessons)return;
 modal('სტუდია',`<p class="hint">ადგილობრივი რეჟიმი · ცვლილებები მხოლოდ ამ ბრაუზერში ინახება. სარეზერვო ასლისთვის ჩამოტვირთე გაკვეთილი.</p>
 <hr><div class="row"><button class="primary" id="create">＋ ცარიელი გაკვეთილი</button><button class="outline" id="import">იმპორტი</button></div>
 ${studioGallery()}<div class="makerHead" id="shelfHead">ჩემი გაკვეთილები</div><input hidden id="json" type="file" accept=".json"><div id="mine"></div><hr><button id="copy">მიმდინარე თემის ასლი</button>
 `);

 if(homeUI)panel.querySelectorAll('[data-widget]').forEach(b=>b.onclick=()=>fromTemplate(b.dataset.widget));
 if(homeUI&&!lessons.some(l=>l.id.startsWith('local-')))$('mine').textContent='შენახული გაკვეთილები აქ გამოჩნდება.';
 if(cloud&&currentUser)el($('mine'),'განსახილველი მასალა',queueStudio);
 $('create').onclick=()=>edit({cat:'',subcategory:'',name:'',slides:[page('','')]});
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
 $('mine').append(row);if(cloud&&currentUser)el($('mine'),'განხილვაზე გაგზავნა · '+l.name,()=>submitLesson(l));
 }
}
$('account').onclick=studio;
function download(l){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:'application/json'}));
 a.download=l.name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
const types={text:'ტექსტი',image:'ფოტო',both:'ფოტო + ტექსტი',quiz:'ტესტი',widget:'ინტერაქტიული მოდელი',...drills};
const options=(dict,value)=>Object.keys(dict).map(k=>'<option value="'+k+'" '+(value===k?'selected':'')+'>'+dict[k]+'</option>').join('');
const filled=v=>typeof v==='string'&&v.trim().length>0;
function valid(l){
 return (!l.related||typeof l.related==='string')&&(l.subcategory==null||typeof l.subcategory==='string')&&filled(l.name)&&filled(l.cat)&&Array.isArray(l.slides)&&l.slides.length>0&&l.slides.length<=50&&l.slides.every(s=>
 (s.type!=='widget'||validWidget(s.widget))&&taskOK(s)&&(!s.small||/^data:image\/(png|jpeg|webp);base64,/.test(s.small))&&Object.prototype.hasOwnProperty.call(types,s.type)&&Object.prototype.hasOwnProperty.call(effects,s.effect)&&
 (s.type==='image'||filled(s.title))&&
 (!['both','image','spot'].includes(s.type)||(/^data:image\/(png|jpeg|webp);base64,/.test(s.src)&&filled(s.alt)))&&
 (!s.src||/^data:image\/(png|jpeg|webp);base64,/.test(s.src))&&
 (s.type!=='quiz'||(Array.isArray(s.answers)&&s.answers.length===3&&s.answers.every(filled)&&[0,1,2].includes(s.key))));
}
function edit(l,keep=false){
 if(!canEditLessons)return;
 editing=structuredClone(l);
 const model=labs.find(x=>x.id===l.id);
 if(model){const k=model.id.slice(4);if(Object.hasOwn(widgets,k)){editing.slides[0].type='widget';editing.slides[0].widget=widgetConfig(k)}}
 editing.slides.forEach((slide,i)=>{slide.pageId=keep?(slide.pageId||'p'+i):freshId()});if(!keep)editing.id='local-'+Date.now();at=0;editor();
}
function editor(){
 if(!canEditLessons)return;
 const l=editing,s=l.slides[at],pic=['image','both','spot'].includes(s.type);
 modal('რედაქტორი',`<button id="studioBack" class="related">‹ სტუდია</button>
 <label>თემა<input id="name" maxlength="100" value="${esc(l.name)}"></label>
 <label>საგანი<input id="cat" list="choices" maxlength="40" value="${esc(l.cat)}"></label>
 <datalist id="choices">${[...new Set([...subjects().filter(x=>x!=='All'),...lessons.map(x=>x.cat)])].map(x=>'<option value="'+esc(x)+'"></option>').join('')}</datalist>
 <label>ქვეკატეგორია<input id="subcategory" maxlength="60" list="subOptions" value="${esc(l.subcategory)}" placeholder="მაგ. წილადები"></label>
 <details><summary>დაკავშირებული გაკვეთილები</summary><label>აირჩიე თემები<select multiple id="related">${lessons.filter(x=>x.id!==l.id&&!x.id.startsWith('local-')).map(x=>'<option value="'+esc(x.id)+'" '+((l.related||'').split(',').includes(x.id)?'selected':'')+'>'+esc(x.name)+'</option>').join('')}</select></label></details>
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
 ${s.type in drills&&s.type!=='card'?'<label>'+({match:'თითო წყვილი ხაზზე, მაგ. 3²=9',order:'სწორი რიგი, თითო ელემენტი ხაზზე',steps:'თითო ნაბიჯი ხაზზე',spot:'ცენტრი X,Y და რადიუსი პროცენტებში, მაგ. 50,40,12'}[s.type]||'მისაღები პასუხები, თითო ხაზზე')+'<textarea id="task">'+esc(s.task)+'</textarea></label>':''}
 ${graded(s)?'<label>მინიშნება შეცდომისას<input id="hintText" value="'+esc(s.hint)+'"></label>':''}
 ${s.type==='widget'?'<section id="builder"></section>':''}
 <label>გადასვლა<select id="effect">${options(effects,s.effect)}</select></label>
 <div class="row editorActions"><button id="preview" class="outline">წინასწარი ნახვა</button><button id="commit" class="primary">შენახვა</button></div>`);
 if(homeUI){
  $('studioBack').onclick=()=>{if(confirm('გახვიდე შენახვის გარეშე?'))studio()};
  if(s.type==='widget')mountSettings(s);
 }
 const suggest=()=>{$('subOptions').innerHTML=subNames(l.cat.trim()).map(x=>'<option value="'+esc(x)+'"></option>').join('')};
 suggest();
 $('related').onchange=e=>l.related=[...e.target.selectedOptions].map(x=>x.value).join(',');
 if($('task'))$('task').oninput=e=>s.task=e.target.value;
 if($('hintText'))$('hintText').oninput=e=>s.hint=e.target.value;
 for(const k of ['name','cat','subcategory'])$(k).oninput=e=>{l[k]=e.target.value;if(k==='cat')suggest()};
 for(const k of ['title','text','effect','alt','placement'])if($(k))$(k).oninput=e=>s[k]=e.target.value;
 if($('key')){
 $('key').onchange=e=>s.key=Number(e.target.value);
 s.answers.forEach((_,i)=>$('ans'+i).oninput=e=>s.answers[i]=e.target.value);
 }
 $('type').onchange=e=>{
 s.type=e.target.value;s.art='';
 if(s.type==='widget')s.widget??=widgetConfig('tri');else delete s.widget;
 if(!['image','both','spot'].includes(s.type)){delete s.src;delete s.small}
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
 try{s.src=picture(img,1920);s.small=picture(img,720)}catch{return alert('ფოტო ვერ დამუშავდა')}if(!s.alt)s.alt=f.name.replace(/\.[^.]+$/,'');if(panel.open&&$('strip')&&editing===l)editor();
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
 const issue=l.slides.findIndex(x=>x.type==='widget'&&!validWidget(x.widget));
 if(issue>=0)return alert('შეავსე მოდელის ყველა ველი · სლაიდი '+(issue+1));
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
 const token=epoch;await dbCall('put',l);if(token!==epoch)return;
 const previous=lessons.find(x=>x.id===l.id);
 const currentKeys=new Set(l.slides.map((_,i)=>keyOf(l,i)));
 previous?.slides.forEach((_,i)=>{const k=keyOf(previous,i);if(!currentKeys.has(k))delete state.pages[k]});
 lessons=[l,...lessons.filter(x=>x.id!==l.id)];
 l.slides.forEach((_,i)=>delete state.correct[keyOf(l,i)]);delete state.known[l.id];delete state.passed[l.id];cat='';sub='';panel.close();choose(l,0);message('შენახულია ამ მოწყობილობაზე');
 }catch{if(confirm('ადგილობრივად ვერ შეინახა. ჩამოტვირთო JSON ასლი?'))download(l)}
 finally{panel.inert=false}
 };
}
function lock(on){if(homeUI)byId('dock').inert=on;document.querySelectorAll('.top-bar,.bottom-bar').forEach(el=>el.inert=on)}
function endPreview(){
 const old=preview;preview=null;lock(false);if(old.queue){choose(old.active,old.index);queueStudio();return}if(empty){showEmpty();$('account').disabled=false}else choose(old.active,old.index);editor();
}
async function start(){
 // Never block first paint on IndexedDB.
 const initialEpoch=epoch;const prior=state.last;
 cat=typeof state.cat==='string'?state.cat:'';
 sub=typeof state.sub==='string'?state.sub:'';
 if(inMenu){active=examples[0];index=0;render()}else if(!cat)mixAll(prior);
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
  const local=await Promise.race([dbCall('getAll',undefined,true),timeout]);if(initialEpoch!==epoch)return;
  lessons=[...local.filter(l=>{try{return l.id.startsWith('pub-')&&valid(l)}catch{return false}}).reverse(),...examples];
 }catch{
  message('საცავი მიუწვდომელია • გაიხსნა მაგალითები');
  return;
 }finally{
  clearTimeout(deadline);
  for(const evt of ['pointerdown','keydown','wheel','touchstart'])document.removeEventListener(evt,touched,true);
 }
 if(interacted||homeUI&&!inMenu){
  if(!cat&&lessons.length>examples.length&&lessons.includes(active)){
   runs.set('["",""]',[active,...shuffle(lessons.filter(l=>l!==active))]);
  }
  paintBar();paintBottom();return
 }
 if(inMenu)return;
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
 const signature=JSON.stringify([cat,names,scopePath]);
 if(signature===barSignature)return;
 subjectName.textContent=isCourse()?'კურსი':scopePath.length?labelOf(scopePath.at(-1)):cat||'All';
 subjectName.title=subjectName.textContent;
 barSignature=signature;categoryBar.replaceChildren();
 for(const name of names){
  const button=document.createElement('button');
  button.type='button';button.className='cat-btn'+(name===(cat||'All')?' active':'');
  button.textContent=name;
  button.onclick=()=>{
   scopePath=[];cat=name==='All'?'':name;sub='';
   paintBar();
   if(savedMode||reading){savedList.scrollTop=0;showSaved();return}
   const list=filtered();
   if(!list.length){showEmpty();return}
   choose(list[0]);offerResume();
  };
  categoryBar.append(button);
 }
 categoryBar.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'});
}
function showEmpty(){navChanged();
 empty=true;paintMark();
 $('category').textContent=cat;
 $('page').innerHTML='<div class="content"><p>ამ კატეგორიაში ჯერ გაკვეთილი არ არის.</p><button class="gold" id="firstLesson">＋ ცარიელი გაკვეთილი</button></div>';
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
function showSaved(){navChanged();
 reading=null;savedMode=true;

 streamView.classList.add('hidden');savedView.classList.remove('hidden');
 drawSaved();paintBottom();
};
savedSearchInput.oninput=()=>{drawSaved();navChanged()};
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
  <div id="studyRow"></div><details id="bookmarks">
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
 function enter(l,i,n,sectionOnly=false){scopePath=[];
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
  const row=$('studyRow');row.replaceChildren();
  el(row,'ჩემი სწავლა · '+percent(lessons.filter(l=>!selected||l.cat===selected)),dashboard);
  if(selected&&!savedOnly)resumeButton(row,selected);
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
   const subject=selected?results:branch(results,name+' · '+percent([...groups.values()].flat().map(x=>x.l)),[...groups.values()].some(items=>items.some(x=>x.marked)));
   for(const [section,items] of groups){
    const group=branch(subject,section+' · '+percent(items.map(x=>x.l)),items.some(x=>x.marked));
    for(const {l,i,pages,marked} of items){
     const current=!empty&&!savedMode&&l===active&&i===(reading?.i??null);
     const box=branch(group,l.name+' · '+progress(l)+(i===null?'':' · სლაიდი '+(i+1)),marked);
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
 if(homeUI&&byId('creatorActions'))byId('creatorActions').hidden=!canEditLessons;
 const old=profileKey;loadPrefs();if(old!==profileKey){changeProfile()}else if(canEditLessons||cloud)catalog();
 $('account').hidden=!canEditLessons||!!reading;
 if(empty&&!preview)showEmpty();
 paintBar();paintBottom();
}};
document.getElementById('myStudy').onclick=dashboard;
window.addEventListener?.('hashchange',followLink);
window.addEventListener?.('online',()=>{synchronize();catalog()});
window.addEventListener?.('pagehide',()=>{if(currentUser&&cloud){store(false);synchronize()}});
if(homeUI){
 const actions=byId('creatorActions');
 if(actions){
  actions.hidden=!canEditLessons&&!window.homeDemo;
  function openCreator(mine){
   if(!canEditLessons)return;
   leave();scopePath=[];trail=[];reading=null;showStream();render();studio();
   if(mine)$('shelfHead').scrollIntoView({block:'start'});
  }
  byId('makeLesson').onclick=()=>openCreator(false);
  byId('myLessons').onclick=()=>openCreator(true);
 }
 initMenu();installNav()
}
ready=true;
start().then(()=>{if(homeUI){launch();return}if(!epoch){followLink();if(cat&&!location.hash?.startsWith('#slide='))offerResume()}});
})(()=>state.categories);
