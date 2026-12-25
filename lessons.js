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
 if(box&&s.type==='text'&&Object.hasOwn(reasonByLesson,active.id)&&box.querySelector('h1'))whyButton(box.querySelector('h1'),reasonByLesson[active.id]);
 if(box&&related(active).length){
  const p=box.querySelector('p');
  if(p&&s.type==='text'&&active.id==='powers'&&p.textContent?.includes('3⁰')){
   const chunks=p.textContent.split('3⁰');p.replaceChildren(chunks.shift());
   for(const chunk of chunks){el(p,'3⁰',()=>openReason('zero'),'term');p.append(chunk)}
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
// 2026 National examination syllabus. These are catalogue entries, not published lessons.
const nationalPath=['ზუსტი მეცნიერებები','მათემატიკა','ეროვნულები'];
const nationalSyllabus=[{"name":"ალგებრა","topics":[{"n":1,"title":"სიმრავლეები. ოპერაციები სიმრავლეებზე","page":1,"id":"algebra-01","source":["სიმრავლეთა თანაკვეთა, გაერთიანება, სიმრავლის დამატება; ვენის დიაგრამები."],"requirements":[{"title":"სიმრავლეთა თანაკვეთა"},{"title":"გაერთიანება"},{"title":"სიმრავლის დამატება"},{"title":"ვენის დიაგრამები"}]},{"n":2,"title":"ნატურალური რიცხვები. მარტივი და შედგენილი რიცხვები. გამყოფი და ჯერადი","page":1,"id":"algebra-02","source":["არითმეტიკული მოქმედებები ნატურალურ რიცხვებზე.","რიცხვის დაშლა მარტივ მამრავლებად.","რამდენიმე რიცხვის უდიდესი საერთო გამყოფისა და უმცირესი საერთო ჯერადის პოვნა.","2-ზე, 3-ზე, 5-ზე, 9-ზე და 10-ზე გაყოფადობის ნიშნები.","ნაშთიანი გაყოფა."],"requirements":[{"title":"არითმეტიკული მოქმედებები ნატურალურ რიცხვებზე"},{"title":"რიცხვის დაშლა მარტივ მამრავლებად"},{"title":"უდიდესი საერთო გამყოფის პოვნა"},{"title":"უმცირესი საერთო ჯერადის პოვნა"},{"title":"2-ზე გაყოფადობის ნიშანი"},{"title":"3-ზე გაყოფადობის ნიშანი"},{"title":"5-ზე გაყოფადობის ნიშანი"},{"title":"9-ზე გაყოფადობის ნიშანი"},{"title":"10-ზე გაყოფადობის ნიშანი"},{"title":"ნაშთიანი გაყოფა"}]},{"n":3,"title":"მთელი რიცხვები","page":1,"id":"algebra-03","source":["არითმეტიკული მოქმედებები მთელ რიცხვებზე."],"requirements":[{"title":"არითმეტიკული მოქმედებები მთელ რიცხვებზე"}]},{"n":4,"title":"რაციონალური რიცხვები. წილადები და ათწილადები","page":1,"id":"algebra-04","source":["რაციონალური რიცხვების შედარება და არითმეტიკული მოქმედებები რაციონალურ რიცხვებზე. მთელი რიცხვებისა და ათწილადების დამრგვალება."],"requirements":[{"title":"რაციონალური რიცხვების შედარება"},{"title":"არითმეტიკული მოქმედებები რაციონალურ რიცხვებზე"},{"title":"მთელი რიცხვების დამრგვალება"},{"title":"ათწილადების დამრგვალება"}]},{"n":5,"title":"ირაციონალური რიცხვები. ნამდვილი რიცხვები","page":1,"id":"algebra-05","source":["ნამდვილი რიცხვების შედარება და არითმეტიკული მოქმედებები მათზე."],"requirements":[{"title":"ნამდვილი რიცხვების შედარება"},{"title":"არითმეტიკული მოქმედებები ნამდვილ რიცხვებზე"}]},{"n":6,"title":"რიცხვითი ღერძი","page":1,"id":"algebra-06","source":["წერტილის კოორდინატი. ნამდვილი რიცხვის შესაბამისი წერტილის გამოსახვა რიცხვით ღერძზე."],"requirements":[{"title":"წერტილის კოორდინატი"},{"title":"ნამდვილი რიცხვის შესაბამისი წერტილის გამოსახვა რიცხვით ღერძზე"}]},{"n":7,"title":"რიცხვითი შუალედები","page":1,"id":"algebra-07","source":["რიცხვითი შუალედების გაერთიანება და თანაკვეთა."],"requirements":[{"title":"რიცხვითი შუალედების გაერთიანება"},{"title":"რიცხვითი შუალედების თანაკვეთა"}]},{"n":8,"title":"რიცხვის მოდული","page":1,"id":"algebra-08","source":["რიცხვის მოდულის გეომეტრიული აზრი."],"requirements":[{"title":"რიცხვის მოდულის გეომეტრიული აზრი"}]},{"n":9,"title":"ნატურალური რიცხვების წარმოდგენა სხვადასხვა პოზიციურ სისტემაში","page":1,"id":"algebra-09","source":["ათობით პოზიციურ სისტემაში მოცემული რიცხვების ჩაწერა ორობითში და პირიქით."],"requirements":[{"title":"ათობითი სისტემიდან ორობითში გადაყვანა"},{"title":"ორობითი სისტემიდან ათობითში გადაყვანა"}]},{"n":10,"title":"პროპორცია","page":1,"id":"algebra-10","source":["პროპორციის ძირითადი თვისება, პროპორციის უცნობი წევრის პოვნა, რიცხვის დაყოფა მოცემული შეფარდებით. პირდაპირპროპორციული და უკუპროპორციული დამოკიდებულება სიდიდეებს შორის."],"requirements":[{"title":"პროპორციის ძირითადი თვისება"},{"title":"პროპორციის უცნობი წევრის პოვნა"},{"title":"რიცხვის დაყოფა მოცემული შეფარდებით"},{"title":"პირდაპირპროპორციული დამოკიდებულება სიდიდეებს შორის"},{"title":"უკუპროპორციული დამოკიდებულება სიდიდეებს შორის"}]},{"n":11,"title":"რიცხვის პროცენტი და ნაწილი","page":1,"id":"algebra-11","source":["რიცხვის პროცენტისა და ნაწილის პოვნა. რიცხვის პოვნა მისი პროცენტით ან ნაწილით.","ორი რიცხვის ფარდობის პროცენტული გამოსახვა."],"requirements":[{"title":"რიცხვის პროცენტის პოვნა"},{"title":"რიცხვის ნაწილის პოვნა"},{"title":"რიცხვის პოვნა მისი პროცენტით"},{"title":"რიცხვის პოვნა მისი ნაწილით"},{"title":"ორი რიცხვის ფარდობის პროცენტული გამოსახვა"}]},{"n":12,"title":"რამდენიმე რიცხვის არითმეტიკული საშუალო","page":2,"id":"algebra-12","source":[],"requirements":[]},{"n":13,"title":"ხარისხი ნატურალური და მთელი მაჩვენებლით","page":2,"id":"algebra-13","source":["ნამრავლის, ფარდობის და ხარისხის ახარისხება. ტოლფუძიანი ხარისხების ნამრავლი და შეფარდება."],"requirements":[{"title":"ნამრავლის ახარისხება"},{"title":"ფარდობის ახარისხება"},{"title":"ხარისხის ახარისხება"},{"title":"ტოლფუძიანი ხარისხების ნამრავლი"},{"title":"ტოლფუძიანი ხარისხების შეფარდება"}]},{"n":14,"title":"ერთწევრი და მრავალწევრი","page":2,"id":"algebra-14","source":["მრავალწევრების შეკრება, გამოკლება და გამრავლება."],"requirements":[{"title":"მრავალწევრების შეკრება"},{"title":"მრავალწევრების გამოკლება"},{"title":"მრავალწევრების გამრავლება"}]},{"n":15,"title":"შემოკლებული გამრავლების ფორმულები","page":2,"id":"algebra-15","source":["(a ± b)² = a² ± 2ab + b²","(a + b)(a − b) = a² − b²","(a ± b)(a² ∓ ab + b²) = a³ ± b³","(a ± b)³ = a³ ± 3a²b + 3ab² ± b³"],"requirements":[{"title":"ჯამისა და სხვაობის კვადრატი","detail":"(a ± b)² = a² ± 2ab + b²"},{"title":"კვადრატების სხვაობა","detail":"(a + b)(a − b) = a² − b²"},{"title":"კუბების ჯამი და სხვაობა","detail":"(a ± b)(a² ∓ ab + b²) = a³ ± b³"},{"title":"ჯამისა და სხვაობის კუბი","detail":"(a ± b)³ = a³ ± 3a²b + 3ab² ± b³"}]},{"n":16,"title":"მრავალწევრის დაშლა მამრავლებად","page":2,"id":"algebra-16","source":["საერთო მამრავლის ფრჩხილებს გარეთ გატანა, დაჯგუფების ხერხი, მამრავლებად დაშლა შემოკლებული გამრავლების ფორმულების გამოყენებით. იგივურად ტოლი მრავალწევრები."],"requirements":[{"title":"საერთო მამრავლის ფრჩხილებს გარეთ გატანა"},{"title":"დაჯგუფების ხერხი"},{"title":"მამრავლებად დაშლა შემოკლებული გამრავლების ფორმულების გამოყენებით"},{"title":"იგივურად ტოლი მრავალწევრები"}]},{"n":17,"title":"რაციონალური გამოსახულება","page":2,"id":"algebra-17","source":["მოქმედებები რაციონალურ გამოსახულებებზე."],"requirements":[{"title":"მოქმედებები რაციონალურ გამოსახულებებზე"}]},{"n":18,"title":"n-ური ხარისხის ფესვი, არითმეტიკული ფესვი","page":2,"id":"algebra-18","source":["არითმეტიკული ფესვის თვისებები."],"requirements":[{"title":"არითმეტიკული ფესვის თვისებები"}]},{"n":19,"title":"რაციონალურმაჩვენებლიანი ხარისხი","page":2,"id":"algebra-19","source":["რაციონალურმაჩვენებლიანი ხარისხის თვისებები."],"requirements":[{"title":"რაციონალურმაჩვენებლიანი ხარისხის თვისებები"}]},{"n":20,"title":"ალგებრული გამოსახულება","page":2,"id":"algebra-20","source":["ალგებრული გამოსახულების გარდაქმნა და მისი რიცხვითი მნიშვნელობების გამოთვლა."],"requirements":[{"title":"ალგებრული გამოსახულების გარდაქმნა"},{"title":"ალგებრული გამოსახულების რიცხვითი მნიშვნელობების გამოთვლა"}]},{"n":21,"title":"რიცხვის ლოგარითმი","page":2,"id":"algebra-21","source":["ძირითადი ლოგარითმული იგივეობა. ნამრავლის, შეფარდების და ხარისხის ლოგარითმი. ლოგარითმში ფუძის შეცვლის ფორმულა."],"requirements":[{"title":"ძირითადი ლოგარითმული იგივეობა"},{"title":"ნამრავლის ლოგარითმი"},{"title":"შეფარდების ლოგარითმი"},{"title":"ხარისხის ლოგარითმი"},{"title":"ლოგარითმში ფუძის შეცვლის ფორმულა"}]},{"n":22,"title":"მართკუთხა კოორდინატთა სისტემა სიბრტყეზე და სივრცეში","page":2,"id":"algebra-22","source":["წერტილის კოორდინატები. ნამდვილ რიცხვთა წყვილის და სამეულის გამოსახვა შესაბამისად საკოორდინატო სიბრტყეზე და საკოორდინატო სივრცეში. ორ წერტილს შორის მანძილის გამოსათვლელი ფორმულა."],"requirements":[{"title":"წერტილის კოორდინატები"},{"title":"ნამდვილ რიცხვთა წყვილის გამოსახვა საკოორდინატო სიბრტყეზე"},{"title":"ნამდვილ რიცხვთა სამეულის გამოსახვა საკოორდინატო სივრცეში"},{"title":"ორ წერტილს შორის მანძილის გამოსათვლელი ფორმულა"}]},{"n":23,"title":"ფუნქცია. ფუნქციის გრაფიკი. ფუნქციათა კომპოზიცია","page":2,"id":"algebra-23","source":["ფუნქციის განსაზღვრის არე. ფუნქციის მნიშვნელობათა სიმრავლე. ფუნქციის ზრდადობა, კლებადობა, ლუწობა, კენტობა, პერიოდულობა. ფუნქციის უდიდესი და უმცირესი მნიშვნელობა. ფუნქციათა კომპოზიცია. პარამეტრის შემცველი ფუნქციები.","ფუნქციის მოცემა ცხრილის, ფორმულისა და გრაფიკის საშუალებით.","ფუნქციის მნიშვნელობის გამოთვლა არგუმენტის მოცემული მნიშვნელობისთვის."],"requirements":[{"title":"ფუნქციის განსაზღვრის არე"},{"title":"ფუნქციის მნიშვნელობათა სიმრავლე"},{"title":"ფუნქციის ზრდადობა"},{"title":"ფუნქციის კლებადობა"},{"title":"ფუნქციის ლუწობა"},{"title":"ფუნქციის კენტობა"},{"title":"ფუნქციის პერიოდულობა"},{"title":"ფუნქციის უდიდესი და უმცირესი მნიშვნელობა"},{"title":"ფუნქციათა კომპოზიცია"},{"title":"პარამეტრის შემცველი ფუნქციები"},{"title":"ფუნქციის მოცემა ცხრილის საშუალებით"},{"title":"ფუნქციის მოცემა ფორმულის საშუალებით"},{"title":"ფუნქციის მოცემა გრაფიკის საშუალებით"},{"title":"ფუნქციის მნიშვნელობის გამოთვლა არგუმენტის მოცემული მნიშვნელობისთვის"}]},{"n":24,"title":"კუთხის გრადუსული და რადიანული ზომა","page":3,"id":"algebra-24","source":["კავშირი კუთხის რადიანულ და გრადუსულ ზომებს შორის."],"requirements":[{"title":"კავშირი კუთხის რადიანულ და გრადუსულ ზომებს შორის"}]},{"n":25,"title":"ტრიგონომეტრიული ფუნქციები: სინუსი, კოსინუსი და ტანგენსი","page":3,"id":"algebra-25","source":["სინუსის, კოსინუსის და ტანგენსის მნიშვნელობები 0, π/6, π/4, π/3, π/2, π, 3π/2 არგუმენტებისთვის; ნიშნები მეოთხედების მიხედვით; პერიოდულობა, ლუწობა და კენტობა.","ძირითადი დამოკიდებულებები ერთი და იმავე არგუმენტის ტრიგონომეტრიულ ფუნქციებს შორის.","დაყვანის ფორმულები."],"requirements":[{"title":"ტრიგონომეტრიული ფუნქციების მნიშვნელობები","detail":"სინუსის, კოსინუსის და ტანგენსის მნიშვნელობები 0, π/6, π/4, π/3, π/2, π, 3π/2 არგუმენტებისთვის."},{"title":"ნიშნები მეოთხედების მიხედვით"},{"title":"პერიოდულობა"},{"title":"ლუწობა"},{"title":"კენტობა"},{"title":"ძირითადი დამოკიდებულებები ერთი და იმავე არგუმენტის ტრიგონომეტრიულ ფუნქციებს შორის"},{"title":"დაყვანის ფორმულები"}]},{"n":26,"title":"განტოლება, განტოლებათა სისტემა","page":3,"id":"algebra-26","source":["განტოლებისა და განტოლებათა სისტემის ამონახსნისა და ამონახსნთა სიმრავლის ცნებები. ტოლფასი განტოლებები და განტოლებათა სისტემები."],"requirements":[{"title":"განტოლების ამონახსნი და ამონახსნთა სიმრავლე"},{"title":"განტოლებათა სისტემის ამონახსნი და ამონახსნთა სიმრავლე"},{"title":"ტოლფასი განტოლებები"},{"title":"ტოლფასი განტოლებათა სისტემები"}]},{"n":27,"title":"ერთუცნობიანი წრფივი განტოლებები","page":3,"id":"algebra-27","source":["წრფივი განტოლების ამოხსნა."],"requirements":[{"title":"წრფივი განტოლების ამოხსნა"}]},{"n":28,"title":"ერთუცნობიანი კვადრატული განტოლებები","page":3,"id":"algebra-28","source":["დისკრიმინანტი.","კვადრატული განტოლების ამოხსნა.","ვიეტის თეორემა."],"requirements":[{"title":"დისკრიმინანტი"},{"title":"კვადრატული განტოლების ამოხსნა"},{"title":"ვიეტის თეორემა"}]},{"n":29,"title":"კვადრატული სამწევრი","page":3,"id":"algebra-29","source":["კვადრატული სამწევრის ნულები. კვადრატული სამწევრის დაშლა წრფივ მამრავლებად."],"requirements":[{"title":"კვადრატული სამწევრის ნულები"},{"title":"კვადრატული სამწევრის დაშლა წრფივ მამრავლებად"}]},{"n":30,"title":"ორუცნობიანი ალგებრულ განტოლებათა სისტემები","page":3,"id":"algebra-30","source":["ისეთი ორუცნობიანი ალგებრულ განტოლებათა სისტემის ამოხსნა, რომელშიც ერთი განტოლება წრფივია, ხოლო მეორე განტოლების ხარისხი არ აღემატება ორს."],"requirements":[{"title":"ისეთი ორუცნობიანი ალგებრულ განტოლებათა სისტემის ამოხსნა, რომელშიც ერთი განტოლება წრფივია, ხოლო მეორე განტოლების ხარისხი არ აღემატება ორს"}]},{"n":31,"title":"ამოცანები განტოლებისა და განტოლებათა სისტემის შედგენაზე","page":3,"id":"algebra-31","source":["ამოცანების ამოხსნა განტოლებისა და განტოლებათა სისტემის გამოყენებით."],"requirements":[{"title":"ამოცანების ამოხსნა განტოლებისა და განტოლებათა სისტემის გამოყენებით"}]},{"n":32,"title":"რიცხვითი უტოლობები","page":3,"id":"algebra-32","source":["რიცხვითი უტოლობების თვისებები."],"requirements":[{"title":"რიცხვითი უტოლობების თვისებები"}]},{"n":33,"title":"უტოლობა, უტოლობათა სისტემა","page":3,"id":"algebra-33","source":["უტოლობისა და უტოლობათა სისტემის ამონახსნისა და ამონახსნთა სიმრავლის ცნებები. ორუცნობიანი წრფივი უტოლობისა და უტოლობათა სისტემის ამონახსნის წარმოდგენა საკოორდინატო სიბრტყეზე. ტოლფასი უტოლობები."],"requirements":[{"title":"უტოლობისა და უტოლობათა სისტემის ამონახსნისა და ამონახსნთა სიმრავლის ცნებები"},{"title":"ორუცნობიანი წრფივი უტოლობის ამონახსნის წარმოდგენა საკოორდინატო სიბრტყეზე"},{"title":"უტოლობათა სისტემის ამონახსნის წარმოდგენა საკოორდინატო სიბრტყეზე"},{"title":"ტოლფასი უტოლობები"}]},{"n":34,"title":"ერთუცნობიანი უტოლობები და უტოლობათა სისტემები","page":4,"id":"algebra-34","source":["ერთუცნობიანი წრფივი, კვადრატული და რაციონალური უტოლობების და უტოლობათა სისტემების ამოხსნა."],"requirements":[{"title":"ერთუცნობიანი წრფივი უტოლობების ამოხსნა"},{"title":"ერთუცნობიანი კვადრატული უტოლობების ამოხსნა"},{"title":"ერთუცნობიანი რაციონალური უტოლობების ამოხსნა"},{"title":"უტოლობათა სისტემების ამოხსნა"}]},{"n":35,"title":"წრფივი, კვადრატული, ხარისხოვანი, მაჩვენებლიანი, ლოგარითმული, ტრიგონომეტრიული ფუნქციები და მათი გრაფიკები","page":4,"id":"algebra-35","source":["y = kx + b, y = ax² + bx + c, y = x³, y = √x, y = k/x, y = aˣ, y = logₐ x, y = sin x, y = cos x, y = tg x ფუნქციების განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."],"requirements":[{"title":"y = kx + b","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = ax² + bx + c","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = x³","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = √x","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = k/x","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = aˣ","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = logₐ x","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = sin x","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = cos x","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."},{"title":"y = tg x","detail":"ფუნქციის განსაზღვრის არე, მნიშვნელობათა სიმრავლე, ზრდადობისა და კლებადობის შუალედები."}]},{"n":36,"title":"ირაციონალური განტოლებები და უტოლობები","page":4,"id":"algebra-36","source":["ერთუცნობიან წრფივ და კვადრატულ განტოლებებზე დაყვანადი ირაციონალური განტოლების ამოხსნა. ერთუცნობიან წრფივ და კვადრატულ უტოლობათა სისტემაზე დაყვანადი ირაციონალური უტოლობის ამოხსნა."],"requirements":[{"title":"ერთუცნობიან წრფივ და კვადრატულ განტოლებებზე დაყვანადი ირაციონალური განტოლების ამოხსნა"},{"title":"ერთუცნობიან წრფივ და კვადრატულ უტოლობათა სისტემაზე დაყვანადი ირაციონალური უტოლობის ამოხსნა"}]},{"n":37,"title":"მაჩვენებლიანი განტოლებები და უტოლობები","page":4,"id":"algebra-37","source":["მაჩვენებლიანი განტოლებების და უტოლობების ამოხსნა."],"requirements":[{"title":"მაჩვენებლიანი განტოლებების ამოხსნა"},{"title":"მაჩვენებლიანი უტოლობების ამოხსნა"}]},{"n":38,"title":"ლოგარითმული განტოლებები და უტოლობები","page":4,"id":"algebra-38","source":["ლოგარითმული (არაცვლადფუძიანი) განტოლებების და უტოლობების ამოხსნა."],"requirements":[{"title":"ლოგარითმული (არაცვლადფუძიანი) განტოლებების ამოხსნა"},{"title":"ლოგარითმული (არაცვლადფუძიანი) უტოლობების ამოხსნა"}]},{"n":39,"title":"ტრიგონომეტრიული განტოლებები","page":4,"id":"algebra-39","source":["sin x = a, cos x = a, tg x = a სახის განტოლებების ამოხსნა."],"requirements":[{"title":"sin x = a სახის განტოლებების ამოხსნა"},{"title":"cos x = a სახის განტოლებების ამოხსნა"},{"title":"tg x = a სახის განტოლებების ამოხსნა"}]},{"n":40,"title":"რიცხვითი მიმდევრობა","page":4,"id":"algebra-40","source":["მიმდევრობის n − ური წევრის ფორმულის მიხედვით მიმდევრობის წევრების პოვნა."],"requirements":[{"title":"მიმდევრობის n − ური წევრის ფორმულის მიხედვით მიმდევრობის წევრების პოვნა"}]},{"n":41,"title":"არითმეტიკული პროგრესია","page":4,"id":"algebra-41","source":["არითმეტიკული პროგრესიის n−ური წევრისა და პირველი n წევრის ჯამის გამოსათვლელი ფორმულები."],"requirements":[{"title":"არითმეტიკული პროგრესიის n-ური წევრის ფორმულა"},{"title":"პირველი n წევრის ჯამის გამოსათვლელი ფორმულა"}]},{"n":42,"title":"გეომეტრიული პროგრესია","page":4,"id":"algebra-42","source":["გეომეტრიული პროგრესიის n − ური წევრისა და პირველი n წევრის ჯამის გამოსათვლელი ფორმულები."],"requirements":[{"title":"გეომეტრიული პროგრესიის n-ური წევრის ფორმულა"},{"title":"პირველი n წევრის ჯამის გამოსათვლელი ფორმულა"}]},{"n":43,"title":"კომბინატორიკის ელემენტები","page":4,"id":"algebra-43","source":["გადანაცვლებათა რიცხვი; ჯუფთებათა რიცხვი; წყობათა რიცხვი."],"requirements":[{"title":"გადანაცვლებათა რიცხვი"},{"title":"ჯუფთებათა რიცხვი"},{"title":"წყობათა რიცხვი"}]}],"id":"algebra"},{"name":"პლანიმეტრია","topics":[{"n":1,"title":"წერტილი, წრფე. სხივი, მონაკვეთი, ტეხილი","page":5,"id":"plane-01","source":[],"requirements":[]},{"n":2,"title":"მონაკვეთის სიგრძე, ტეხილის სიგრძე","page":5,"id":"plane-02","source":[],"requirements":[]},{"n":3,"title":"კუთხე, კუთხის გრადუსული ზომა, მართი, მახვილი, ბლაგვი და გაშლილი კუთხეები","page":5,"id":"plane-03","source":[],"requirements":[]},{"n":4,"title":"კუთხის ბისექტრისა","page":5,"id":"plane-04","source":["კუთხის ბისექტრისის თვისება."],"requirements":[{"title":"კუთხის ბისექტრისის თვისება"}]},{"n":5,"title":"მონაკვეთის შუამართობი","page":5,"id":"plane-05","source":["მონაკვეთის შუამართობის თვისება."],"requirements":[{"title":"მონაკვეთის შუამართობის თვისება"}]},{"n":6,"title":"მოსაზღვრე და ვერტიკალური კუთხეები","page":5,"id":"plane-06","source":["მოსაზღვრე კუთხეების ჯამი.","ვერტიკალური კუთხეების ტოლობა."],"requirements":[{"title":"მოსაზღვრე კუთხეების ჯამი"},{"title":"ვერტიკალური კუთხეების ტოლობა"}]},{"n":7,"title":"წრფეთა პარალელობა. ორი წრფის მესამე წრფით გადაკვეთისას მიღებული კუთხეები","page":5,"id":"plane-07","source":["ორი პარალელური წრფის მესამეთი გადაკვეთისას მიღებული კუთხეების თვისებები.","წრფეთა პარალელობის ნიშნები."],"requirements":[{"title":"ორი პარალელური წრფის მესამეთი გადაკვეთისას მიღებული კუთხეების თვისებები"},{"title":"წრფეთა პარალელობის ნიშნები"}]},{"n":8,"title":"კუთხე ორ წრფეს შორის. წრფეთა მართობულობა. მართობი, დახრილი და გეგმილი. მანძილი წერტილიდან წრფემდე","page":5,"id":"plane-08","source":[],"requirements":[]},{"n":9,"title":"მრავალკუთხედი და მისი ელემენტები: გვერდი, წვერო, კუთხე, დიაგონალი. მრავალკუთხედის პერიმეტრი","page":5,"id":"plane-09","source":[],"requirements":[]},{"n":10,"title":"ამოზნექილი მრავალკუთხედი","page":5,"id":"plane-10","source":["ამოზნექილი მრავალკუთხედის კუთხეების ჯამი."],"requirements":[{"title":"ამოზნექილი მრავალკუთხედის კუთხეების ჯამი"}]},{"n":11,"title":"სამკუთხედი და მისი ელემენტები: გვერდი, კუთხე, წვერო, მედიანა, ბისექტრისა, სიმაღლე","page":5,"id":"plane-11","source":[],"requirements":[]},{"n":12,"title":"სამკუთხედის კუთხეები","page":6,"id":"plane-12","source":["სამკუთხედის კუთხეების ჯამი. სამკუთხედის გარე კუთხის თვისება."],"requirements":[{"title":"სამკუთხედის კუთხეების ჯამი"},{"title":"სამკუთხედის გარე კუთხის თვისება"}]},{"n":13,"title":"სამკუთხედების ტოლობა","page":6,"id":"plane-13","source":["სამკუთხედების ტოლობის ნიშნები."],"requirements":[{"title":"სამკუთხედების ტოლობის ნიშნები"}]},{"n":14,"title":"სამკუთხედის უტოლობა","page":6,"id":"plane-14","source":[],"requirements":[]},{"n":15,"title":"დამოკიდებულებანი სამკუთხედის გვერდებსა და კუთხეებს შორის","page":6,"id":"plane-15","source":["სამკუთხედში დიდი გვერდის (კუთხის) პირდაპირ დიდი კუთხე (გვერდი) ძევს."],"requirements":[{"title":"სამკუთხედში დიდი გვერდის (კუთხის) პირდაპირ დიდი კუთხე (გვერდი) ძევს"}]},{"n":16,"title":"სამკუთხედის მედიანა","page":6,"id":"plane-16","source":["სამკუთხედის მედიანების თვისება (სამკუთხედის სამივე მედიანა ერთ წერტილში იკვეთება და თითოეული მათგანი გადაკვეთის წერტილით 2 :1 შეფარდებით იყოფა წვეროს მხრიდან)."],"requirements":[{"title":"სამკუთხედის მედიანების თვისება","detail":"სამკუთხედის სამივე მედიანა ერთ წერტილში იკვეთება და თითოეული მათგანი გადაკვეთის წერტილით 2 : 1 შეფარდებით იყოფა წვეროს მხრიდან."}]},{"n":17,"title":"სამკუთხედის ბისექტრისა","page":6,"id":"plane-17","source":["სამკუთხედის ბისექტრისის თვისება (სამკუთხედის კუთხის ბისექტრისა ამ კუთხის მოპირდაპირე გვერდს მიმდებარე გვერდების პროპორციულ მონაკვეთებად ყოფს)."],"requirements":[{"title":"სამკუთხედის ბისექტრისის თვისება","detail":"სამკუთხედის კუთხის ბისექტრისა ამ კუთხის მოპირდაპირე გვერდს მიმდებარე გვერდების პროპორციულ მონაკვეთებად ყოფს."}]},{"n":18,"title":"სამკუთხედის კერძო სახეები: მართკუთხა, მახვილკუთხა, ბლაგვკუთხა, ტოლფერდა, ტოლგვერდა სამკუთხედები","page":6,"id":"plane-18","source":[],"requirements":[]},{"n":19,"title":"ტოლფერდა სამკუთხედი","page":6,"id":"plane-19","source":["ტოლფერდა სამკუთხედის თვისებები (ტოლფერდა სამკუთხედში ფუძესთან მდებარე კუთხეები ტოლია; ტოლფერდა სამკუთხედში ფუძისადმი გავლებული მედიანა, ბისექტრისა და სიმაღლე ერთმანეთს ემთხვევა)."],"requirements":[{"title":"ტოლფერდა სამკუთხედში ფუძესთან მდებარე კუთხეების ტოლობა"},{"title":"ფუძისადმი გავლებული მედიანის, ბისექტრისისა და სიმაღლის თანხვედრა"}]},{"n":20,"title":"მართკუთხა სამკუთხედი","page":6,"id":"plane-20","source":["მართკუთხა სამკუთხედების ტოლობის ნიშნები.","მართკუთხა სამკუთხედში 30°-იანი კუთხის მოპირდაპირე კათეტის თვისება.","მართკუთხა სამკუთხედში კუთხეებსა და გვერდებს შორის ტრიგონომეტრიული თანაფარდობები.","თანაფარდობები ჰიპოტენუზაზე დაშვებულ სიმაღლეს, კათეტებს, კათეტების გეგმილებს და ჰიპოტენუზას შორის (h² = a_c b_c, a² = ca_c, b² = cb_c, ch = ab)."],"requirements":[{"title":"მართკუთხა სამკუთხედების ტოლობის ნიშნები"},{"title":"მართკუთხა სამკუთხედში 30°-იანი კუთხის მოპირდაპირე კათეტის თვისება"},{"title":"მართკუთხა სამკუთხედში კუთხეებსა და გვერდებს შორის ტრიგონომეტრიული თანაფარდობები"},{"title":"თანაფარდობები ჰიპოტენუზაზე დაშვებულ სიმაღლეს, კათეტებს, კათეტების გეგმილებს და ჰიპოტენუზას შორის","detail":"თანაფარდობები ჰიპოტენუზაზე დაშვებულ სიმაღლეს, კათეტებს, კათეტების გეგმილებს და ჰიპოტენუზას შორის (h² = a_c b_c, a² = ca_c, b² = cb_c, ch = ab)."}]},{"n":21,"title":"პითაგორას თეორემა","page":7,"id":"plane-21","source":[],"requirements":[]},{"n":22,"title":"თალესის თეორემა","page":7,"id":"plane-22","source":[],"requirements":[]},{"n":23,"title":"სამკუთხედის შუახაზი","page":7,"id":"plane-23","source":["სამკუთხედის შუახაზის თვისებები."],"requirements":[{"title":"სამკუთხედის შუახაზის თვისებები"}]},{"n":24,"title":"სამკუთხედების მსგავსება","page":7,"id":"plane-24","source":["სამკუთხედების მსგავსების ნიშნები.","მსგავსი სამკუთხედების პერიმეტრებისა და ფართობების შეფარდება."],"requirements":[{"title":"სამკუთხედების მსგავსების ნიშნები"},{"title":"მსგავსი სამკუთხედების პერიმეტრების შეფარდება"},{"title":"მსგავსი სამკუთხედების ფართობების შეფარდება"}]},{"n":25,"title":"სინუსების თეორემა","page":7,"id":"plane-25","source":[],"requirements":[]},{"n":26,"title":"კოსინუსების თეორემა","page":7,"id":"plane-26","source":[],"requirements":[]},{"n":27,"title":"სამკუთხედების ამოხსნა","page":7,"id":"plane-27","source":[],"requirements":[]},{"n":28,"title":"პარალელოგრამი","page":7,"id":"plane-28","source":["პარალელოგრამის გვერდებისა და კუთხეების თვისებები.","პარალელოგრამის დიაგონალების თვისებები (პარალელოგრამის დიაგონალების გადაკვეთის წერტილი პარალელოგრამის სიმეტრიის ცენტრია; პარალელოგრამის დიაგონალების სიგრძეების კვადრატების ჯამი მისი გვერდების სიგრძეების კვადრატების ჯამის ტოლია)."],"requirements":[{"title":"პარალელოგრამის გვერდების თვისებები"},{"title":"პარალელოგრამის კუთხეების თვისებები"},{"title":"პარალელოგრამის დიაგონალების გადაკვეთის წერტილი","detail":"პარალელოგრამის დიაგონალების გადაკვეთის წერტილი პარალელოგრამის სიმეტრიის ცენტრია."},{"title":"პარალელოგრამის დიაგონალების სიგრძეები","detail":"პარალელოგრამის დიაგონალების სიგრძეების კვადრატების ჯამი მისი გვერდების სიგრძეების კვადრატების ჯამის ტოლია."}]},{"n":29,"title":"რომბი","page":7,"id":"plane-29","source":["რომბის დიაგონალების თვისებები."],"requirements":[{"title":"რომბის დიაგონალების თვისებები"}]},{"n":30,"title":"მართკუთხედი, კვადრატი","page":7,"id":"plane-30","source":["მართკუთხედის დიაგონალების ტოლობა."],"requirements":[{"title":"მართკუთხედის დიაგონალების ტოლობა"}]},{"n":31,"title":"ტრაპეცია და მისი ელემენტები: ფუძე, ფერდი, სიმაღლე. ტრაპეციის შუახაზი","page":7,"id":"plane-31","source":["ტრაპეციის შუახაზის თვისებები."],"requirements":[{"title":"ტრაპეციის შუახაზის თვისებები"}]},{"n":32,"title":"ტრაპეციის კერძო სახეები: ტოლფერდა ტრაპეცია, მართკუთხა ტრაპეცია","page":7,"id":"plane-32","source":[],"requirements":[]},{"n":33,"title":"ტოლფერდა ტრაპეცია","page":8,"id":"plane-33","source":["ტოლფერდა ტრაპეციის თვისებები."],"requirements":[{"title":"ტოლფერდა ტრაპეციის თვისებები"}]},{"n":34,"title":"ბრტყელი ფიგურის ფართობი","page":8,"id":"plane-34","source":["ბრტყელი ფიგურის ფართობი მისი შემადგენელი ნაწილების ფართობების ჯამის ტოლია;"],"requirements":[{"title":"ბრტყელი ფიგურის ფართობი მისი შემადგენელი ნაწილების ფართობების ჯამის ტოლია"}]},{"n":35,"title":"კვადრატის, მართკუთხედის, სამკუთხედის, პარალელოგრამის და ტრაპეციის ფართობი","page":8,"id":"plane-35","source":["კვადრატის, მართკუთხედის, სამკუთხედის, პარალელოგრამის და ტრაპეციის ფართობების გამოსათვლელი ფორმულები."],"requirements":[{"title":"კვადრატის ფართობის გამოსათვლელი ფორმულები"},{"title":"მართკუთხედის ფართობის გამოსათვლელი ფორმულები"},{"title":"სამკუთხედის ფართობის გამოსათვლელი ფორმულები"},{"title":"პარალელოგრამის ფართობის გამოსათვლელი ფორმულები"},{"title":"ტრაპეციის ფართობის გამოსათვლელი ფორმულები"}]},{"n":36,"title":"წრეწირი, წრე და მათი ელემენტები: ცენტრი, რადიუსი, დიამეტრი, ქორდა, რკალი, სექტორი, სეგმენტი","page":8,"id":"plane-36","source":["რკალის გრადუსული და რადიანული ზომა.","რიცხვი π.","წრეწირის და მისი რკალის სიგრძის გამოსათვლელი ფორმულები.","ქორდის მართობული დიამეტრის თვისება."],"requirements":[{"title":"რკალის გრადუსული ზომა"},{"title":"რკალის რადიანული ზომა"},{"title":"რიცხვი π"},{"title":"წრეწირის სიგრძის გამოსათვლელი ფორმულა"},{"title":"რკალის სიგრძის გამოსათვლელი ფორმულა"},{"title":"ქორდის მართობული დიამეტრის თვისება"}]},{"n":37,"title":"ცენტრალური და ჩახაზული კუთხეები","page":8,"id":"plane-37","source":["ერთსა და იმავე რკალზე დაყრდნობილი ჩახაზული და ცენტრალური კუთხეების სიდიდეებს შორის ურთიერთდამოკიდებულება."],"requirements":[{"title":"ერთსა და იმავე რკალზე დაყრდნობილი ჩახაზული და ცენტრალური კუთხეების სიდიდეებს შორის ურთიერთდამოკიდებულება"}]},{"n":38,"title":"წრეწირის მხები და მკვეთი","page":8,"id":"plane-38","source":["წრეწირის მხების თვისება.","წერტილიდან წრეწირისადმი გავლებული ორი მხები მონაკვეთის ტოლობა. ურთიერთგადამკვეთი ქორდების თვისებები. წრეწირისადმი ერთი წერტილიდან გავლებული მხებისა და მკვეთის თვისებები."],"requirements":[{"title":"წრეწირის მხების თვისება"},{"title":"წერტილიდან წრეწირისადმი გავლებული ორი მხები მონაკვეთის ტოლობა"},{"title":"ურთიერთგადამკვეთი ქორდების თვისებები"},{"title":"წრეწირისადმი ერთი წერტილიდან გავლებული მხებისა და მკვეთის თვისებები"}]},{"n":39,"title":"სამკუთხედში ჩახაზული და სამკუთხედზე შემოხაზული წრეწირები","page":8,"id":"plane-39","source":["სამკუთხედში ჩახაზული წრეწირის ცენტრის მდებარეობა; სამკუთხედზე შემოხაზული წრეწირის ცენტრის მდებარეობა."],"requirements":[{"title":"სამკუთხედში ჩახაზული წრეწირის ცენტრის მდებარეობა"},{"title":"სამკუთხედზე შემოხაზული წრეწირის ცენტრის მდებარეობა"}]},{"n":40,"title":"წესიერი მრავალკუთხედები. წესიერ მრავალკუთხედებში ჩახაზული და შემოხაზული წრეწირები","page":8,"id":"plane-40","source":[],"requirements":[]},{"n":41,"title":"წესიერი მრავალკუთხედების ფართობი","page":9,"id":"plane-41","source":["წესიერი მრავალკუთხედის ფართობის გამოსათვლელი ფორმულები მასში ჩახაზული, მასზე შემოხაზული წრეწირების რადიუსების და მრავალკუთხედის გვერდის საშუალებით."],"requirements":[{"title":"წესიერი მრავალკუთხედის ფართობის გამოსათვლელი ფორმულები მასში ჩახაზული, მასზე შემოხაზული წრეწირების რადიუსების და მრავალკუთხედის გვერდის საშუალებით"}]},{"n":42,"title":"წრიული სექტორისა და წრის ფართობი","page":9,"id":"plane-42","source":["წრიული სექტორის და წრის ფართობის გამოსათვლელი ფორმულები."],"requirements":[{"title":"წრიული სექტორის ფართობის გამოსათვლელი ფორმულა"},{"title":"წრის ფართობის გამოსათვლელი ფორმულა"}]},{"n":43,"title":"გეომეტრიული გარდაქმნები სიბრტყეზე","page":9,"id":"plane-43","source":["ცენტრული სიმეტრია. სიმეტრიის ცენტრი. ფიგურის სიმეტრიულობა წერტილის მიმართ.","ღერძული სიმეტრია. სიმეტრიის ღერძი. ფიგურის სიმეტრიულობა ღერძის მიმართ.","პარალელური გადატანა. ჰომოთეტია. მობრუნება წერტილის გარშემო."],"requirements":[{"title":"ცენტრული სიმეტრია"},{"title":"სიმეტრიის ცენტრი"},{"title":"ფიგურის სიმეტრიულობა წერტილის მიმართ"},{"title":"ღერძული სიმეტრია"},{"title":"სიმეტრიის ღერძი"},{"title":"ფიგურის სიმეტრიულობა ღერძის მიმართ"},{"title":"პარალელური გადატანა"},{"title":"ჰომოთეტია"},{"title":"მობრუნება წერტილის გარშემო"}]}],"id":"plane"},{"name":"სტერეომეტრია","topics":[{"n":1,"title":"წერტილი, წრფე და სიბრტყე სივრცეში","page":10,"id":"solid-01","source":[],"requirements":[]},{"n":2,"title":"წრფეთა ურთიერთგანლაგება სივრცეში","page":10,"id":"solid-02","source":["ურთიერთგადამკვეთი, პარალელური და აცდენილი წრფეები. წრფეთა პარალელობის ნიშანი."],"requirements":[{"title":"ურთიერთგადამკვეთი წრფეები"},{"title":"პარალელური წრფეები"},{"title":"აცდენილი წრფეები"},{"title":"წრფეთა პარალელობის ნიშანი"}]},{"n":3,"title":"წერტილის, წრფის, მონაკვეთის ორთოგონალური დაგეგმილება სიბრტყეზე","page":10,"id":"solid-03","source":[],"requirements":[]},{"n":4,"title":"წრფისა და სიბრტყის მართობულობა","page":10,"id":"solid-04","source":["წრფისა და სიბრტყის ურთიერთმართობულობის ნიშანი."],"requirements":[{"title":"წრფისა და სიბრტყის ურთიერთმართობულობის ნიშანი"}]},{"n":5,"title":"წრფისა და სიბრტყის პარალელობა","page":10,"id":"solid-05","source":["წრფის და სიბრტყის პარალელობის ნიშანი."],"requirements":[{"title":"წრფის და სიბრტყის პარალელობის ნიშანი"}]},{"n":6,"title":"სიბრტყეთა პარალელობა","page":10,"id":"solid-06","source":["ორი სიბრტყის პარალელობის ნიშანი."],"requirements":[{"title":"ორი სიბრტყის პარალელობის ნიშანი"}]},{"n":7,"title":"კუთხე სიბრტყეებს შორის","page":10,"id":"solid-07","source":[],"requirements":[]},{"n":8,"title":"სიბრტყეთა მართობულობა","page":10,"id":"solid-08","source":["ორი სიბრტყის მართობულობის ნიშანი."],"requirements":[{"title":"ორი სიბრტყის მართობულობის ნიშანი"}]},{"n":9,"title":"მონაკვეთი, მართობი და დახრილი. მანძილი წერტილიდან სიბრტყემდე","page":10,"id":"solid-09","source":["სამი მართობის თეორემა."],"requirements":[{"title":"სამი მართობის თეორემა"}]},{"n":10,"title":"კუთხე წრფესა და სიბრტყეს შორის","page":10,"id":"solid-10","source":[],"requirements":[]},{"n":11,"title":"ორწახნაგა კუთხე. ორწახნაგა კუთხის ზომა","page":10,"id":"solid-11","source":[],"requirements":[]},{"n":12,"title":"მრავალწახნაგა და მისი ელემენტები (წვერო, წიბო, წახნაგი)","page":10,"id":"solid-12","source":["ეილერის ფორმულა."],"requirements":[{"title":"ეილერის ფორმულა"}]},{"n":13,"title":"პრიზმა და მისი ელემენტები (ფუძე, გვერდითი წახნაგი, გვერდითი წიბო, სიმაღლე, დიაგონალი)","page":11,"id":"solid-13","source":[],"requirements":[]},{"n":14,"title":"პრიზმის კერძო სახეები (მართი პრიზმა, წესიერი პრიზმა, მართი პარალელეპიპედი, მართკუთხა პარალელეპიპედი, კუბი). მართი პრიზმის დიაგონალური კვეთა","page":11,"id":"solid-14","source":[],"requirements":[]},{"n":15,"title":"პირამიდა და მისი ელემენტები (წვერო, გვერდითი წიბო, ფუძე, გვერდითი წახნაგი, სიმაღლე)","page":11,"id":"solid-15","source":[],"requirements":[]},{"n":16,"title":"წესიერი პირამიდა. აპოთემა","page":11,"id":"solid-16","source":[],"requirements":[]},{"n":17,"title":"ცილინდრი და მისი ელემენტები (რადიუსი, მსახველი, ფუძეები, სიმაღლე, ცილინდრის ღერძი). ცილინდრის ღერძული კვეთა","page":11,"id":"solid-17","source":[],"requirements":[]},{"n":18,"title":"კონუსი და მისი ელემენტები (წვერო, ფუძე, მსახველი, სიმაღლე). კონუსის ღერძული კვეთა","page":11,"id":"solid-18","source":[],"requirements":[]},{"n":19,"title":"ბირთვი, სფერო და მათი ელემენტები (ცენტრი, რადიუსი, დიამეტრი)","page":11,"id":"solid-19","source":[],"requirements":[]},{"n":20,"title":"ბირთვის მხები სიბრტყე. ბირთვის კვეთა სიბრტყით","page":11,"id":"solid-20","source":[],"requirements":[]},{"n":21,"title":"სხეულის მოცულობა და ზედაპირის ფართობი","page":11,"id":"solid-21","source":["სხეულის მოცულობა მისი შემადგენელი ნაწილების მოცულობათა ჯამის ტოლია;","კუბის, მართკუთხა პარალელეპიპედის, მართი პრიზმის, პირამიდის, ცილინდრის და კონუსის გვერდითი და სრული ზედაპირის ფართობისა და მოცულობის გამოთვლა.","სფეროს ზედაპირის ფართობისა და ბირთვის მოცულობის გამოთვლა.","წრფის გარშემო მრავალკუთხედის ბრუნვის შედეგად მიღებული ფიგურის ზედაპირის ფართობი და მოცულობა."],"requirements":[{"title":"სხეულის მოცულობა მისი შემადგენელი ნაწილების მოცულობათა ჯამის ტოლია"},{"title":"კუბის გვერდითი და სრული ზედაპირის ფართობისა და მოცულობის გამოთვლა"},{"title":"მართკუთხა პარალელეპიპედის გვერდითი და სრული ზედაპირის ფართობისა და მოცულობის გამოთვლა"},{"title":"მართი პრიზმის გვერდითი და სრული ზედაპირის ფართობისა და მოცულობის გამოთვლა"},{"title":"პირამიდის გვერდითი და სრული ზედაპირის ფართობისა და მოცულობის გამოთვლა"},{"title":"ცილინდრის გვერდითი და სრული ზედაპირის ფართობისა და მოცულობის გამოთვლა"},{"title":"კონუსის გვერდითი და სრული ზედაპირის ფართობისა და მოცულობის გამოთვლა"},{"title":"სფეროს ზედაპირის ფართობის გამოთვლა"},{"title":"ბირთვის მოცულობის გამოთვლა"},{"title":"წრფის გარშემო მრავალკუთხედის ბრუნვის შედეგად მიღებული ფიგურის ზედაპირის ფართობი და მოცულობა"}]},{"n":22,"title":"კუბის, მართკუთხა პარალელეპიპედის, მართი პრიზმის, პირამიდის, ცილინდრის და კონუსის შლილები","page":12,"id":"solid-22","source":["ამ ფიგურების აღდგენა მათი შლილების საშუალებით."],"requirements":[{"title":"ამ ფიგურების აღდგენა მათი შლილების საშუალებით"}]},{"n":23,"title":"ვექტორები სიბრტყეზე და სივრცეში","page":12,"id":"solid-23","source":["ვექტორები და მათზე განსაზღვრული ოპერაციები: შეკრება, სკალარზე გამრავლება. ვექტორთა სკალარული ნამრავლი. კუთხე ორ ვექტორს შორის. ვექტორის სიგრძე.","ვექტორებისა და მათზე მოქმედებების გამოსახვა კოორდინატებში."],"requirements":[{"title":"ვექტორების შეკრება"},{"title":"ვექტორის სკალარზე გამრავლება"},{"title":"ვექტორთა სკალარული ნამრავლი"},{"title":"კუთხე ორ ვექტორს შორის"},{"title":"ვექტორის სიგრძე"},{"title":"ვექტორებისა და მათზე მოქმედებების გამოსახვა კოორდინატებში"}]}],"id":"solid"},{"name":"მონაცემთა ანალიზი, ალბათობა და სტატისტიკა","topics":[{"n":1,"title":"მონაცემების თვალსაჩინოდ წარმოდგენის ხერხები","page":13,"id":"statistics-01","source":["წერტილოვანი, ხაზოვანი, სვეტოვანი და წრიული დიაგრამები. მასშტაბი. სკალა."],"requirements":[{"title":"წერტილოვანი დიაგრამები"},{"title":"ხაზოვანი დიაგრამები"},{"title":"სვეტოვანი დიაგრამები"},{"title":"წრიული დიაგრამები"},{"title":"მასშტაბი"},{"title":"სკალა"}]},{"n":2,"title":"მონაცემთა რიცხვითი მახასიათებლები","page":13,"id":"statistics-02","source":["სიხშირე, ფარდობითი სიხშირე, საშუალო, მედიანა, მოდა, გაბნევის დიაპაზონი, საშუალო კვადრატული გადახრა."],"requirements":[{"title":"სიხშირე"},{"title":"ფარდობითი სიხშირე"},{"title":"საშუალო"},{"title":"მედიანა"},{"title":"მოდა"},{"title":"გაბნევის დიაპაზონი"},{"title":"საშუალო კვადრატული გადახრა"}]},{"n":3,"title":"ალბათობის თეორიის ელემენტები","page":13,"id":"statistics-03","source":["ელემენტარულ ხდომილობათა სივრცე; ხდომილობა; ოპერაციები ხდომილობებზე; არათავსებადი ხდომილობები; საწინააღმდეგო ხდომილობა; დამოუკიდებელი ხდომილობები.","ალბათობის კლასიკური განსაზღვრება. ხდომილობის ალბათობის გამოთვლა.","ხდომილობათა ჯამის ალბათობის გამოთვლა: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).","საწინააღმდეგო ხდომილობის ალბათობის გამოთვლა: P(A̅) = 1 − P(A).","დამოუკიდებელ ხდომილობათა ნამრავლის ალბათობის გამოთვლა: P(A ∩ B) = P(A) · P(B).","გეომეტრიული ალბათობა (მონაკვეთზე და ბრტყელ ფიგურაზე)."],"requirements":[{"title":"ელემენტარულ ხდომილობათა სივრცე"},{"title":"ხდომილობა"},{"title":"ოპერაციები ხდომილობებზე"},{"title":"არათავსებადი ხდომილობები"},{"title":"საწინააღმდეგო ხდომილობა"},{"title":"დამოუკიდებელი ხდომილობები"},{"title":"ალბათობის კლასიკური განსაზღვრება"},{"title":"ხდომილობის ალბათობის გამოთვლა"},{"title":"ხდომილობათა ჯამის ალბათობის გამოთვლა","detail":"ხდომილობათა ჯამის ალბათობის გამოთვლა: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"title":"საწინააღმდეგო ხდომილობის ალბათობის გამოთვლა","detail":"საწინააღმდეგო ხდომილობის ალბათობის გამოთვლა: P(A̅) = 1 − P(A)."},{"title":"დამოუკიდებელ ხდომილობათა ნამრავლის ალბათობის გამოთვლა","detail":"დამოუკიდებელ ხდომილობათა ნამრავლის ალბათობის გამოთვლა: P(A ∩ B) = P(A) · P(B)."},{"title":"გეომეტრიული ალბათობა (მონაკვეთზე და ბრტყელ ფიგურაზე)"}]}],"id":"statistics"},{"name":"ზომის ერთეულები","topics":[{"n":1,"title":"სიგრძის ერთეულები","page":14,"id":"units-01","source":["მილიმეტრი (მმ), სანტიმეტრი (სმ), დეციმეტრი (დმ), მეტრი (მ), კილომეტრი (კმ).","კავშირი სიგრძის ერთეულებს შორის."],"requirements":[{"title":"მილიმეტრი (მმ)"},{"title":"სანტიმეტრი (სმ)"},{"title":"დეციმეტრი (დმ)"},{"title":"მეტრი (მ)"},{"title":"კილომეტრი (კმ)"},{"title":"კავშირი სიგრძის ერთეულებს შორის"}]},{"n":2,"title":"ფართობის ერთეულები","page":14,"id":"units-02","source":["კვადრატული მილიმეტრი (მმ²), კვადრატული სანტიმეტრი (სმ²), კვადრატული დეციმეტრი (დმ²), კვადრატული მეტრი (მ²), ჰექტარი (ჰა), კვადრატული კილომეტრი (კმ²).","კავშირი ფართობის ერთეულებს შორის."],"requirements":[{"title":"კვადრატული მილიმეტრი (მმ²)"},{"title":"კვადრატული სანტიმეტრი (სმ²)"},{"title":"კვადრატული დეციმეტრი (დმ²)"},{"title":"კვადრატული მეტრი (მ²)"},{"title":"ჰექტარი (ჰა)"},{"title":"კვადრატული კილომეტრი (კმ²)"},{"title":"კავშირი ფართობის ერთეულებს შორის"}]},{"n":3,"title":"მოცულობის ერთეულები","page":14,"id":"units-03","source":["კუბური მილიმეტრი (მმ³), კუბური სანტიმეტრი (სმ³), კუბური დეციმეტრი (დმ³), ლიტრი (ლ), კუბური მეტრი (მ³).","კავშირი მოცულობის ერთეულებს შორის."],"requirements":[{"title":"კუბური მილიმეტრი (მმ³)"},{"title":"კუბური სანტიმეტრი (სმ³)"},{"title":"კუბური დეციმეტრი (დმ³)"},{"title":"ლიტრი (ლ)"},{"title":"კუბური მეტრი (მ³)"},{"title":"კავშირი მოცულობის ერთეულებს შორის"}]},{"n":4,"title":"მასის ერთეულები","page":14,"id":"units-04","source":["გრამი (გ), კილოგრამი (კგ), ცენტნერი (ც), ტონა (ტ).","კავშირი მასის ერთეულებს შორის."],"requirements":[{"title":"გრამი (გ)"},{"title":"კილოგრამი (კგ)"},{"title":"ცენტნერი (ც)"},{"title":"ტონა (ტ)"},{"title":"კავშირი მასის ერთეულებს შორის"}]},{"n":5,"title":"დროის ერთეულები","page":14,"id":"units-05","source":["წამი (წმ), წუთი (წთ), საათი (სთ).","კავშირი დროის ერთეულებს შორის."],"requirements":[{"title":"წამი (წმ)"},{"title":"წუთი (წთ)"},{"title":"საათი (სთ)"},{"title":"კავშირი დროის ერთეულებს შორის"}]},{"n":6,"title":"სიჩქარის ერთეულები","page":14,"id":"units-06","source":["მეტრი წამში (მ/წმ), მეტრი წუთში (მ/წთ), კილომეტრი საათში (კმ/სთ).","კავშირი სიჩქარის ერთეულებს შორის."],"requirements":[{"title":"მეტრი წამში (მ/წმ)"},{"title":"მეტრი წუთში (მ/წთ)"},{"title":"კილომეტრი საათში (კმ/სთ)"},{"title":"კავშირი სიჩქარის ერთეულებს შორის"}]}],"id":"units"}];
const nationalTopics=nationalSyllabus.flatMap(section=>section.topics.map(topic=>({...topic,section:section.name,sectionId:section.id})));
const nationalById=new Map(nationalTopics.map(topic=>[topic.id,topic]));
function isNationalRoute(path){return nationalPath.every((part,i)=>path[i]===part)}
// A topic or clarification has independent content in each of the three study modes.
const nationalModes=[
 {id:'review',title:'სწრაფი გამეორება',description:'ძირითადი ფორმულები, აღნიშვნები და თვისებები.'},
 {id:'short',title:'მოკლე თეორია',description:'საგამოცდო პროგრამის აუცილებელი თეორია, განმარტებები და მაგალითები.'},
 {id:'full',title:'სრული თეორია',description:'სრული განმარტებები, ისტორიული წინაპირობები, დასაბუთებები და გაღრმავებული მასალა.'}
];
const defaultNationalMode='short';
function nationalModeId(value){return nationalModes.some(m=>m.id===value)?value:defaultNationalMode}
function nationalPageMode(path){
 const token=path.slice(4).find(part=>typeof part==='string'&&part.startsWith('mode:'));
 return nationalModeId(token?.slice(5))
}
function nationalMaterialKey(topic,requirement,mode){
 const scope=Number.isInteger(requirement)&&requirement>=0&&requirement<topic.requirements.length?'requirement:'+requirement:'topic';
 return topic.id+'/'+scope+'/'+nationalModeId(mode)
}
// Reserved content slots. Materials will be added after the source research;
// no mode contains speculative or duplicated theory.
const nationalStudyMaterials=new Map(nationalTopics.flatMap(topic=>
 [-1,...topic.requirements.map((_,i)=>i)].flatMap(requirement=>
 nationalModes.map(mode=>[nationalMaterialKey(topic,requirement,mode.id),[]]))
));
// Full theory, sets: 1.1 (approved GeFRe lesson). All copy stays in this block.
nationalStudyMaterials.set('algebra-01/topic/full', [{kind:'sets-need-lesson'}]);
function renderSetsNeedLesson(material){
 const wrap=document.createElement('article');
 wrap.className='setsNeedLesson';
 wrap.setAttribute('aria-label','1.1. სიმრავლის საჭიროება');
 material.append(wrap);
 const footer=n=>'<footer class="snFooter"><span>'+String(n).padStart(2,'0')+' / 05</span><span class="snDots" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<i'+(i===n-1?' class="current"':'')+'></i>').join('')+'</span></footer>';
 const icon=(d)=>'<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
 const icons=[
 icon('<path d="M15 6c-3-3-7-1-7 3-4 1-5 6-2 9-1 4 2 7 6 7 2 0 3-1 3-3V6Zm2 0c3-3 7-1 7 3 4 1 5 6 2 9 1 4-2 7-6 7-2 0-3-1-3-3V6ZM8 9l4 3M6 18l5-2M24 9l-4 3M26 18l-5-2"/>'),
 icon('<path d="M4 5h20v15H12l-7 5v-5H4zM26 11h3v13h-5l-4 4v-4"/>'),
 icon('<path d="M16 7C12 4 7 4 3 6v20c5-2 9-1 13 2 4-3 8-4 13-2V6c-4-2-9-2-13 1Zm0 0v21"/>'),
 icon('<path d="M2 16s5-9 14-9 14 9 14 9-5 9-14 9S2 16 2 16Z"/><circle cx="16" cy="16" r="4"/>'),
 icon('<circle cx="13" cy="13" r="8"/><path d="m19 19 9 9"/>'),
 icon('<path d="m3 11 13-7 13 7-13 7-13-7Zm0 6 13 7 13-7M3 23l13 7 13-7"/>'),
 icon('<path d="M5 5h5v23H5zM13 5h5v23h-5zM21 6l5-1 4 22-5 1z"/>'),
 icon('<path d="M20 4a8 8 0 0 0-9 10L3 24a3 3 0 0 0 5 5l10-9a8 8 0 0 0 10-9l-5 5-5-5 5-5Z"/>'),
 icon('<path d="m3 24 9-9 6 6L29 8m-8 0h8v8"/>')
 ];
 const brace=label=>'<div class="snBrace" aria-label="'+label+'"><span></span><b>'+label+'</b></div>';
 const photo=(index,alt)=>'<div class="snPhoto snPhoto'+index+'" role="img" aria-label="'+alt+'"></div>';
 const card=(title,body,n)=>'<section class="snCard"><h'+(n===1?'2':'3')+' class="snTitle">'+title+'</h'+(n===1?'2':'3')+'>'+body+footer(n)+'</section>';
 wrap.innerHTML=
 card('1.1. სიმრავლის საჭიროება',`
 <img class="snHero" src="assets/sets-1-1/sorting.png" alt="ადამიანი მსგავს ფიგურებს ფორმებისა და ფერების მიხედვით ცალკე ყუთებში ათავსებს." width="1672" height="941">
 <h3>მსგავსება და განსხვავება</h3>
 <p>ადამიანის აზროვნების ერთ-ერთი მნიშვნელოვანი თავისებურება მის გარშემო არსებული ობიექტების ერთმანეთისგან განსხვავებისა და მათ შორის მსგავსების აღმოჩენის უნარია.</p>
 <p>ჩვენ შეგვიძლია დავაკვირდეთ სხვადასხვა ობიექტს, შევისწავლოთ მათი თვისებები, აღმოვაჩინოთ მათ შორის მსგავსება და განსხვავება და, საერთო ნიშნების საფუძველზე, ერთი სახელით მოვიხსენიოთ ისინი.</p>
 <p>მაგალითად, ბუნებაში უამრავი განსხვავებული ხე არსებობს.</p>
 <div class="snTreeGrid">
 <figure>${photo(0,'მუხა')}<figcaption>მუხა</figcaption></figure>
 <figure>${photo(1,'ნაძვი')}<figcaption>ნაძვი</figcaption></figure>
 <figure>${photo(2,'ტირიფი')}<figcaption>ტირიფი</figcaption></figure>
 </div>
 ${brace('ხე')}
 <p>მიუხედავად იმისა, რომ ისინი ერთმანეთისგან განსხვავდებიან ფორმით, ზომით, აგებულებითა და მრავალი სხვა თვისებით, მათ შორის არსებობს ისეთი მსგავსებაც, რომლის საფუძველზეც თითოეულ მათგანს <strong>ხეს</strong> ვუწოდებთ.</p>
 <p>სიტყვა „ხე“, თავისი ზოგადი მნიშვნელობით, რომელიმე კონკრეტულ ობიექტს კი არ აღნიშნავს, არამედ ისეთ ცნებას, რომელიც მრავალ განსხვავებულ ობიექტს მოიცავს.</p>
 <p>ამგვარად, ერთი სიტყვის გამოყენებით შეგვიძლია მივუთითოთ ობიექტთა მთელ ერთობლიობაზე ისე, რომ თითოეული მათგანის დამოუკიდებლად დასახელება არ დაგვჭირდეს.</p>
 `,1)+
 card('განზოგადება',`
 <p>მსგავსი მიდგომა გვხვდება არა მხოლოდ საგნების, არამედ მათი თვისებების დასახელების დროსაც.</p>
 <p>მაგალითად, განვიხილოთ წითელი ფერი.</p>
 <div class="snRedGrid" role="img" aria-label="წითელი ფერის რვა განსხვავებული ელფერი">${['#FF6961','#FF2400','#FF0000','#DC143C','#E32636','#B22222','#990000','#800000'].map(c=>'<span style="background:'+c+'"></span>').join('')}</div>
 ${brace('წითელი')}
 <p>არსებობს წითელი ფერის მრავალი განსხვავებული ელფერი. მიუხედავად მათ შორის არსებული განსხვავებისა, თითოეულ მათგანს მაინც წითელი ფერის გარკვეულ ელფერად აღვიქვამთ.</p>
 <p>შესაბამისად, სიტყვა „წითელი“ მხოლოდ ერთ კონკრეტულ ელფერს არ აღნიშნავს. იგი საშუალებას გვაძლევს, მრავალი განსხვავებული ელფერი საერთო ცნების ქვეშ გავაერთიანოთ.</p>
 <p>ასეთი განზოგადების უნარი ადამიანს საშუალებას აძლევს, მრავალ განსხვავებულ ობიექტზე ერთდროულად იფიქროს, ისაუბროს და შეისწავლოს მათი საერთო თვისებები.</p>
 <div class="snBenefits">${['აზროვნება','საუბარი','შესწავლა'].map((v,i)=>'<div>'+icons[i]+'<b>'+v+'</b></div>').join('')}</div>
 `,2)+
 card('ცოდნის ორგანიზება და განვითარება',`
 <p>ამ უნარს მნიშვნელოვანი პრაქტიკული დანიშნულებაც აქვს.</p>
 <p>ბუნებაში უამრავი განსხვავებული მცენარე არსებობს.</p>
 <p>მათზე დაკვირვებითა და გამოცდილების დაგროვებით ადამიანმა შეძლო გამოევლინა, რომელი მცენარეები იყო საკვებად ვარგისი, რომელი შეიძლებოდა გამოეყენებინა სამკურნალო დანიშნულებით და რომელი იყო შხამიანი.</p>
 <div class="snPlants">${[
 ['საკვებად ვარგისი მცენარეები','საკვებად გამოყენება','ოხრახუში, კამა და რეჰანი'],
 ['სამკურნალოდ გამოყენებული მცენარეები','სამკურნალო დანიშნულებით გამოყენება','გვირილა'],
 ['შხამიანი მცენარეები','საფრთხის ამოცნობა','ბელადონას ილუსტრაცია']
 ].map((r,i)=>'<figure>'+photo(i+3,r[2])+'<figcaption><b>'+r[0]+'</b><small>'+r[1]+'</small></figcaption></figure>').join('')}</div>
 <p>მცენარეების გარკვეული თვისებების მიხედვით დაჯგუფებამ ადამიანს გაუადვილა მათი შესწავლა, პრაქტიკული გამოყენება და მიღებული ცოდნის სხვებისთვის გადაცემა.</p>
 <p>მსგავსი მიდგომა გვხვდება ცხოველების, მინერალების, ბუნებრივი მოვლენებისა და მრავალი სხვა ობიექტის შესწავლის დროსაც.</p>
 <div class="snProcess">${['დაკვირვება','თვისებების აღმოჩენა','დაჯგუფება','ცოდნის ორგანიზება','პრაქტიკული გამოყენება','განვითარება'].map((v,i)=>'<div>'+icons[i+3]+'<b>'+v+'</b></div>').join('<span class="snDown" aria-hidden="true">↓</span>')}</div>
 <p>ამრიგად, ობიექტების დაჯგუფება მხოლოდ მათი მოხსენიების გამარტივების საშუალება არ არის. იგი ცოდნის ორგანიზების, დაგროვების, გადაცემისა და ახალი ცოდნის მიღების მნიშვნელოვანი საშუალებაცაა, რომელიც ადამიანის გამოცდილების გამდიდრებასა და განვითარებას უწყობს ხელს.</p>
 `,3)+
 card('ყოველდღიური აზროვნებიდან მათემატიკამდე',`
 <p>მათემატიკაშიც ხშირად გვჭირდება მრავალი ობიექტის ერთ მთლიანობად განხილვა.</p>
 <p>მაგალითად, შეიძლება გვაინტერესებდეს არა რომელიმე კონკრეტული რიცხვი, არამედ ყველა ლუწი რიცხვი, ყველა დადებითი რიცხვი ან ყველა ისეთი რიცხვი, რომელიც გარკვეულ პირობას აკმაყოფილებს.</p>
 <div class="snNumbers">
 <div><small>ლუწი ნატურალური რიცხვები</small><div class="snNumberRow">${[2,4,6,8,10,12,14].map(n=>'<b>'+n+'</b>').join('')}<span>…</span></div></div>
 <div><small>დადებითი მთელი რიცხვები</small><div class="snNumberRow">${[1,2,3,4,5,6,7].map(n=>'<b>'+n+'</b>').join('')}<span>…</span></div></div>
 </div>
 <p>თუმცა მათემატიკაში მხოლოდ ობიექტების საერთო სახელით მოხსენიება საკმარისი არ არის.</p>
 `,4)+
 card('მათემატიკური სიზუსტის საჭიროება',`
 <p>განვიხილოთ კვლავ ფერების მაგალითი.</p>
 <p>თუ ვარდისფერიდან თანდათან წითელი, ნარინჯისფერი და ყვითელი ფერებისკენ გადავალთ, შესაძლოა გაგვიჭირდეს იმის ზუსტად განსაზღვრა, სად მთავრდება ერთი ფერი და სად იწყება მეორე.</p>
 <div class="snSpectrum">
  <div class="snGradient" role="img" aria-label="ფერის უწყვეტი გადასვლა ვარდისფერიდან წითელში, ნარინჯისფერში და ყვითელში"></div>
  <div class="snColorLabels"><span>ვარდისფერი</span><span>წითელი</span><span>ნარინჯისფერი</span><span>ყვითელი</span></div>
  <input class="snRange" type="range" min="0" max="100" step="1" value="48" aria-label="ფერის ცვლილება">
  <div class="snSwatch" role="img" aria-label="არჩეული ელფერი"></div>
 </div>
 <p>სხვადასხვა ადამიანს ამ კითხვაზე განსხვავებული პასუხი შეიძლება ჰქონდეს.</p>
 <p>მათემატიკაში კი, როდესაც ობიექტთა კონკრეტულ ერთობლიობას განვიხილავთ, აუცილებელია ზუსტად იყოს განსაზღვრული, რომელი ობიექტი ეკუთვნის ამ ერთობლიობას და რომელი — არა.</p>
 <p>გარდა ამისა, ხშირად გვჭირდება თავად ერთობლიობების ერთმანეთთან შედარება, მათი თვისებების შესწავლა, მათ შორის არსებული მიმართებების დადგენა და მათზე სხვადასხვა მოქმედების შესრულება.</p>
 <div class="snSetWord">
  <div class="snEllipse" role="img" aria-label="ერთმანეთთან გაერთიანებული რიცხვების მაგალითი: 2, 4, 6, 8, 10"><span>2</span><span>4</span><span>6</span><span>8</span><span>10</span></div>
  <h3>ამისათვის მათემატიკაში ვიყენებთ სიმრავლის ცნებას.</h3>
 </div>
 <p>ამრიგად, ობიექტების ერთობლიობად აღქმა ადამიანის აზროვნებისთვის ბუნებრივი მიდგომაა, რომელსაც მათემატიკაში ზუსტი და სისტემატური ფორმა ეძლევა.</p>
 <div class="snEnd"><span aria-hidden="true">✓</span><b>ქვეთავის დასასრული</b><small>შემდეგი — სიმრავლეთა თეორიის წარმოშობა</small></div>
 `,5);
 const slider=wrap.querySelector('.snRange'),swatch=wrap.querySelector('.snSwatch');
 if(slider&&swatch){
  const stops=[[0,[255,130,205]],[24,[255,55,125]],[43,[255,0,0]],[70,[255,135,0]],[100,[255,245,0]]];
  const update=()=>{
   const x=Math.max(0,Math.min(100,Number(slider.value)||0));
   let i=stops.findIndex((s,i)=>i>0&&s[0]>=x);if(i<1)i=1;
   const [u,a]=stops[i-1],[v,b]=stops[i],t=(x-u)/(v-u);
   const color='rgb('+a.map((c,j)=>Math.round(c+(b[j]-c)*t)).join(',')+')';
   swatch.style.backgroundColor=color;
  };
  slider.addEventListener('input',update);update();
 }
}

function openNational(topic,requirement,mode=defaultNationalMode){
 const p=[...nationalPath];
 if(topic)p.push(topic.id);
 if(topic&&Number.isInteger(requirement)&&requirement>=0&&requirement<topic.requirements.length)p.push('requirement:'+requirement);
 if(topic&&nationalModeId(mode)!==defaultNationalMode)p.push('mode:'+nationalModeId(mode));
 showHome('main',p);
}
function nationalMatch(topic,q){
 return searchable([topic.title,topic.section,...topic.requirements.map(r=>r.title+' '+(r.detail||'')),...topic.source].join(' ')).includes(q)
}
function nationalCard(parent){
 const b=el(parent,'',()=>openNational(),'catalogItem nationalEntry');
 b.innerHTML='<span><b>ეროვნულები</b><small>2026 წლის საგამოცდო პროგრამა · '+nationalTopics.length+' თემა</small></span>'+ico('next');
 return b;
}
function nationalScreen(body,path){
 const topic=nationalById.get(path[3]);
 const head=document.createElement('div');head.className='nationalHead';body.append(head);
 function label(parent,tag,content,cls){
  const node=document.createElement(tag);node.className=cls||'';node.textContent=content;parent.append(node);return node
 }
 if(topic){
  el(head,'მათემატიკა  ›  ეროვნულები',()=>openNational(),'trail nationalTrail');
  label(head,'small',topic.section+' · საკითხი '+topic.n,'nationalOverline');
  label(head,'h1',topic.title,'nationalTitle');
  const tabs=document.createElement('nav');tabs.className='nationalTabs';tabs.setAttribute('aria-label','თემა და მოთხოვნები');head.append(tabs);
  const value=path[4]?.startsWith('requirement:')?Number(path[4].slice(12)):-1;
  const selected=Number.isInteger(value)&&value>=0&&value<topic.requirements.length?value:-1;
  const mode=nationalPageMode(path);
  const selectedMode=nationalModes.find(m=>m.id===mode);
  const choices=[{title:'თემა'},...topic.requirements];
  let activeTab;
  choices.forEach((req,i)=>{
   const n=i-1;
   const b=el(tabs,req.title,()=>{if(n!==selected)openNational(topic,n,mode)},'nationalTab');
   if(n===selected){b.setAttribute('aria-current','page');activeTab=b}
  });
  const modeNav=document.createElement('nav');modeNav.className='nationalModes';
  modeNav.setAttribute('aria-label','სწავლის რეჟიმი');head.append(modeNav);
  for(const item of nationalModes){
   const b=el(modeNav,item.title,()=>{if(item.id!==mode)openNational(topic,selected,item.id)},'nationalMode');
   b.setAttribute('aria-pressed',String(item.id===mode));
   b.setAttribute('data-mode',item.id);
  }
  const panel=document.createElement('section');panel.className='nationalDetail';body.append(panel);
  if(selected>=0){
   const req=topic.requirements[selected];
   label(panel,'small','მოთხოვნები და დაზუსტება','nationalOverline');
   label(panel,'h2',req.title,'nationalDetailTitle');
   if(req.detail&&req.detail!==req.title)label(panel,'p',req.detail,'nationalRequirement');
  }else{
   label(panel,'h2','სასწავლო მასალა','nationalDetailTitle');
  }
  const material=document.createElement('div');material.className='nationalMaterial';
  material.setAttribute('data-material',nationalMaterialKey(topic,selected,mode));
  material.setAttribute('aria-label',selectedMode.title);panel.append(material);
  const blocks=nationalStudyMaterials.get(nationalMaterialKey(topic,selected,mode))||[];
  if(!blocks.length){
   label(material,'p',selectedMode.description,'nationalModePurpose');
   label(material,'p','ამ რეჟიმის სასწავლო მასალა ჯერ არ არის დამატებული.','nationalEmpty');
  }else{
   for(const block of blocks){
    if(block?.kind==='sets-need-lesson')renderSetsNeedLesson(material);
    else if(typeof block==='string')label(material,'p',block,'nationalMaterialParagraph');
    else if(block&&typeof block.text==='string')label(material,block.kind==='heading'?'h3':'p',block.text,block.kind==='heading'?'nationalMaterialHeading':'nationalMaterialParagraph');
   }
  }
  // Retain the complete source wording independently of the shorter navigation labels.
  if(selected===-1&&topic.source.length){
   const source=document.createElement('details');source.className='nationalSource';panel.append(source);
   label(source,'summary','მოთხოვნები და დაზუსტება (საგამოცდო პროგრამა)');
   for(const paragraph of topic.source)label(source,'p',paragraph);
  }
  const footer=document.createElement('div');footer.className='nationalPager';body.append(footer);
  const i=nationalTopics.findIndex(t=>t.id===topic.id);
  if(i>0)el(footer,'← წინა საკითხი',()=>openNational(nationalTopics[i-1],-1,mode),'nationalPage');
  if(i+1<nationalTopics.length)el(footer,'შემდეგი საკითხი →',()=>openNational(nationalTopics[i+1],-1,mode),'nationalPage');
  // Keep the selected chip visible without scrolling the page vertically.
  if(activeTab)requestAnimationFrame(()=>{tabs.scrollLeft=Math.max(0,activeTab.offsetLeft-tabs.offsetLeft-(tabs.clientWidth-activeTab.offsetWidth)/2)});
  return;
 }
 el(head,'მათემატიკა',()=>showHome('main',nationalPath.slice(0,2)),'trail nationalTrail');
 label(head,'h1','ეროვნულები','nationalTitle');
 label(head,'p','2026 წლის ერთიანი ეროვნული საგამოცდო პროგრამა','nationalSub');
 const input=document.createElement('input');input.type='search';input.placeholder='საკითხის მოძებნა';input.className='nationalSearch';input.setAttribute('aria-label','საგამოცდო საკითხის მოძებნა');head.append(input);
 const filters=document.createElement('nav');filters.className='nationalTabs nationalFilters';filters.setAttribute('aria-label','საგამოცდო პროგრამის მიმართულებები');head.append(filters);
 let groupId='';
 const groups=[{id:'',name:'ყველა'},...nationalSyllabus];
 const list=document.createElement('div');list.className='nationalList';body.append(list);
 const buttons=groups.map(group=>el(filters,group.name,()=>{groupId=group.id;drawList()},'nationalTab'));
 function drawList(){
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(groups[i].id===groupId)));
  list.replaceChildren();
  const q=searchable(input.value);
  let hits=0;
  for(const section of nationalSyllabus){
   if(groupId&&groupId!==section.id)continue;
   const items=section.topics.map(t=>nationalById.get(t.id)).filter(t=>!q||nationalMatch(t,q));
   if(!items.length)continue;
   hits+=items.length;
   const heading=document.createElement('div');heading.className='nationalGroup';list.append(heading);
   label(heading,'h2',section.name);label(heading,'small',items.length+' თემა');
   for(const t of items){
    const b=el(list,'',()=>openNational(t),'catalogItem nationalRow');
    const count=t.requirements.length;
    b.innerHTML='<span class="nationalNumber">'+t.n+'</span><span class="nationalRowText"><b>'+esc(t.title)+'</b>'+(count?'<small>'+count+' დაზუსტება</small>':'')+'</span>'+ico('next');
   }
  }
  if(!hits)label(list,'p','საკითხი ვერ მოიძებნა.','nationalEmpty');
 }
 input.oninput=drawList;
 drawList();
}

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
 if(isNationalRoute(p))p=nationalPath.slice(0,2);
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
const reasonCards={
 "neg": {
  "title": "უარყოფითი ხარისხი",
  "q": "საიდან გაჩნდა ერთიანი?",
  "links": [
   "zero",
   "divide"
  ],
  "art": "power",
  "steps": [
   [
    "3² = 9",
    "მაჩვენებელს ყოველი ნაბიჯისას ერთით ვამცირებთ. მნიშვნელობა ყოველ ჯერზე 3-ზე იყოფა."
   ],
   [
    "3¹ = 9 ÷ 3 = 3",
    "ორი სამიანიდან ერთი დაგვრჩა. კიდევ ერთხელ გავყოთ სამზე."
   ],
   [
    "3⁰ = 3 ÷ 3 = 1",
    "აი, საიდან გაჩნდა ერთიანი. ნებისმიერი არანულოვანი რიცხვის თავის თავზე გაყოფა ერთს გვაძლევს."
   ],
   [
    "3⁻¹ = 1 ÷ 3 = ⅓",
    "ნულის შემდეგაც იმავე წესს ვაგრძელებთ. ახლა ერთ მთლიანს სამ ტოლ ნაწილად ვყოფთ."
   ],
   [
    "3⁻² = ⅓ ÷ 3 = ⅑",
    "ერთი მესამედი კიდევ სამად გავყავით. აქედან მოდის a⁻ⁿ = 1/aⁿ, როცა a ≠ 0 და n დადებითი მთელი რიცხვია."
   ]
  ]
 },
 "zero": {
  "title": "ნულოვანი ხარისხი",
  "q": "რატომ უდრის 3⁰ ერთს?",
  "links": [
   "product",
   "divide"
  ],
  "art": "power",
  "steps": [
   [
    "3² = 9",
    "ავიღოთ ორი ერთნაირი მამრავლი, 3 × 3."
   ],
   [
    "3¹ = 9 ÷ 3 = 3",
    "ერთი მამრავლის ამოსაღებად ნამრავლს სამზე ვყოფთ."
   ],
   [
    "3⁰ = 3 ÷ 3 = 1",
    "ამავე წესით ვიღებთ ერთს. ნულის შემთხვევაში ეს მსჯელობა არ გამოგვადგება, რადგან ნულზე ვერ გავყოფთ."
   ]
  ]
 },
 "base": {
  "title": "ფუძე და მაჩვენებელი",
  "q": "რას ითვლის პატარა ოთხიანი?",
  "links": [
   "product"
  ],
  "art": "power",
  "steps": [
   [
    "3 × 4 = 12",
    "ეს ოთხი სამიანის ჯამია. 3 + 3 + 3 + 3."
   ],
   [
    "3⁴ = 3 × 3 × 3 × 3",
    "აქ 4 გვიჩვენებს, რამდენჯერ გვაქვს 3 მამრავლად."
   ],
   [
    "3⁴ = 9 × 9 = 81",
    "დავაწყვილოთ მამრავლები. თითოეულ წყვილში 3 × 3 = 9."
   ]
  ]
 },
 "product": {
  "title": "ხარისხების ნამრავლი",
  "q": "რატომ ვკრებთ მაჩვენებლებს?",
  "links": [
   "base",
   "zero"
  ],
  "art": "power",
  "steps": [
   [
    "3² × 3³",
    "ორივე ხარისხში ფუძეა 3."
   ],
   [
    "(3 × 3) × (3 × 3 × 3)",
    "გავხსნათ ხარისხები. ორ სამიანს კიდევ სამი სამიანი მოჰყვება."
   ],
   [
    "3²⁺³ = 3⁵",
    "სულ ხუთი ერთნაირი მამრავლია. ამიტომ ერთი და იმავე ფუძის ხარისხების გამრავლებისას მაჩვენებლებს ვკრებთ."
   ]
  ]
 },
 "divide": {
  "title": "წილადის გაყოფა",
  "q": "რატომ იზრდება მნიშვნელი?",
  "links": [
   "equal",
   "neg"
  ],
  "art": "bars",
  "steps": [
   [
    "1 ÷ 3 = ⅓",
    "ერთი მთელი სამ ტოლ ნაწილად დავყავით."
   ],
   [
    "⅓ ÷ 3",
    "თითოეული მესამედი სამ პატარა ნაწილად დაყავი. მთელში უკვე ცხრა ტოლი ნაწილი ეტევა."
   ],
   [
    "⅓ ÷ 3 = ⅑",
    "საწყისი მესამედიდან ავიღეთ მხოლოდ ერთი ასეთი პატარა ნაწილი."
   ]
  ]
 },
 "equal": {
  "title": "ტოლი წილადები",
  "q": "რატომ არ იცვლება წილადის მნიშვნელობა?",
  "links": [
   "divide"
  ],
  "art": "bars",
  "steps": [
   [
    "½",
    "ზოლის ნახევარი მონიშნულია."
   ],
   [
    "2/4",
    "თითოეული ნახევარი ორად გავყავით. მონიშნული სიგრძე იგივეა."
   ],
   [
    "3/6",
    "ახლა თითოეული ნახევარი სამად გავყავით. მრიცხველიც და მნიშვნელიც სამჯერ გაიზარდა."
   ]
  ]
 },
 "sub": {
  "title": "საერთო მნიშვნელი",
  "q": "ერთი მამრავლი 3 საიდან მივიღეთ?",
  "links": [
   "equal",
   "product"
  ],
  "art": "power",
  "steps": [
   [
    "3⁵ = 3⁴ × 3",
    "პირველი წილადის მნიშვნელში 3⁴ გვაქვს. 3⁵-მდე მისასვლელად ერთი სამიანი გვაკლია."
   ],
   [
    "5/3⁴ = (5 × 3)/(3⁴ × 3)",
    "ორივე ნაწილი 3-ზე გავამრავლეთ. ფაქტობრივად წილადი 3/3-ზე, ანუ ერთზე გავამრავლეთ."
   ],
   [
    "15/3⁵ − 1/3⁵ = 14/243",
    "ახლა ორივე წილადი ერთნაირი ზომის ნაწილებს ითვლის. შეგვიძლია მრიცხველები გამოვაკლოთ."
   ]
  ]
 },
 "root": {
  "title": "კვადრატული ფესვი",
  "q": "რატომ ჩნდება √3?",
  "links": [
   "base",
   "pyth"
  ],
  "art": "square",
  "steps": [
   [
    "2² − 1² = 3",
    "თუ ჰიპოტენუზაა 2 და ერთი კათეტი 1, მეორე კათეტზე აგებული კვადრატის ფართობია 3."
   ],
   [
    "x² = 3",
    "რომელი დადებითი სიგრძე მოგვცემს თავის თავზე გამრავლებისას 3-ს?"
   ],
   [
    "x = √3 ≈ 1.732",
    "√3 სწორედ ამ რიცხვის სახელია. სიგრძისთვის დადებით ფესვს ვიღებთ. განტოლება x² = 3 კი ორ პასუხს გვაძლევს, ±√3."
   ]
  ]
 },
 "pyth": {
  "title": "პითაგორას თეორემა",
  "q": "რატომ არის a² + b² = c²?",
  "links": [
   "root",
   "base"
  ],
  "art": "tiles",
  "steps": [
   [
    "(a + b)²",
    "კვადრატში მოვათავსოთ ოთხი ტოლი მართკუთხა სამკუთხედი. თითოეულის კათეტებია a და b."
   ],
   [
    "4 × ab/2 = 2ab",
    "ფერადი სამკუთხედების ჯამური ფართობია 2ab. შუაში დარჩენილი კვადრატის ყოველი გვერდი ჰიპოტენუზა c-ია."
   ],
   [
    "c² = (a + b)² − 2ab = a² + b²",
    "დიდ ფართობს გამოვაკლოთ ოთხივე სამკუთხედი. ფრჩხილების გახსნისას ორი შერეული წევრი ერთმანეთს აბათილებს."
   ]
  ]
 },
 "angle": {
  "title": "კათეტები და კუთხე",
  "q": "როდის იცვლება კუთხე?",
  "links": [
   "ratio",
   "pyth"
  ],
  "art": "triangle",
  "steps": [
   [
    "a = 3, b = 6",
    "კუთხეს განსაზღვრავს, რამდენით ავდივართ მაღლა ყოველ ჰორიზონტალურ ერთეულზე."
   ],
   [
    "a = 6, b = 6",
    "ფუძე იგივე დავტოვეთ, სიმაღლე გავაორმაგეთ. გვერდი უფრო ციცაბოა და კუთხე 45° გახდა."
   ],
   [
    "a = 6, b = 12",
    "ახლა ორივე საწყისი კათეტი ორჯერ დიდია. შეფარდება ისევ ½-ია და საწყისი კუთხე დაბრუნდა."
   ]
  ]
 },
 "ratio": {
  "title": "სინუსი და კოსინუსი",
  "q": "რატომ ვიყენებთ შეფარდებას?",
  "links": [
   "angle",
   "equal"
  ],
  "art": "triangle",
  "steps": [
   [
    "sin α = a/c",
    "α-ს მოპირდაპირე კათეტის სიგრძეს ჰიპოტენუზას ვადარებთ."
   ],
   [
    "cos α = b/c",
    "ახლა მიმდებარე კათეტს ვადარებთ იმავე ჰიპოტენუზას."
   ],
   [
    "2a/2c = a/c",
    "მსგავსი სამკუთხედის ორჯერ გაზრდისას შეფარდებები უცვლელია. ამიტომ ისინი მხოლოდ კუთხეზეა დამოკიდებული."
   ]
  ]
 },
 "complement": {
  "title": "დამატებითი კუთხეები",
  "q": "რატომ არის sin α = cos β?",
  "links": [
   "ratio",
   "tangent"
  ],
  "art": "triangle",
  "steps": [
   [
    "α + β = 90°",
    "მართი კუთხე უკვე 90°-ია. დანარჩენი ორი კუთხისთვის 180°-დან კიდევ 90° რჩება."
   ],
   [
    "sin α = a/c",
    "α-ს მოპირდაპირე კათეტია a."
   ],
   [
    "cos β = a/c",
    "იმავე სამკუთხედში β-სთვის a მიმდებარე კათეტია. ამიტომ ორივე შეფარდება ტოლია."
   ]
  ]
 },
 "radian": {
  "title": "რადიანი",
  "q": "რატომ არის 180° იგივე π რადიანი?",
  "links": [
   "ratio",
   "unit"
  ],
  "art": "circle",
  "steps": [
   [
    "θ = s/r",
    "რადიანებში კუთხეს ვზომავთ რკალის სიგრძის რადიუსზე გაყოფით. როცა s = r, გვაქვს ერთი რადიანი."
   ],
   [
    "2πr ÷ r = 2π",
    "სრული ბრუნვის რკალი მთელი წრეწირია. რადიუსი იკვეცება და რჩება 2π."
   ],
   [
    "180° = π რად",
    "ნახევარი ბრუნვა ორივე ზომაშიც ნახევარია. გრადუსებიდან რადიანებზე გადასასვლელად გაამრავლე π/180-ზე."
   ]
  ]
 },
 "unit": {
  "title": "ერთეულოვანი წრეწირი",
  "q": "რატომ არის x კოსინუსი და y სინუსი?",
  "links": [
   "ratio",
   "radian"
  ],
  "art": "circle",
  "steps": [
   [
    "P = (x, y)",
    "პირველ მეოთხედში ჩამოვუშვათ წერტილიდან მართობი x ღერძზე. რადიუსი ჰიპოტენუზად იქცა."
   ],
   [
    "cos α = x/1 = x",
    "მიმდებარე კათეტის სიგრძეა x და რადიუსი ერთია."
   ],
   [
    "sin α = y/1 = y",
    "მოპირდაპირე კათეტის სიგრძეა y. სხვა მეოთხედებში კოორდინატების ნიშნებიც გავითვალისწინოთ."
   ]
  ]
 },
 "identity": {
  "title": "ძირითადი იგივეობა",
  "q": "რატომ უდრის ჯამი ერთს?",
  "links": [
   "pyth",
   "unit",
   "root"
  ],
  "art": "circle",
  "steps": [
   [
    "x² + y² = r²",
    "პითაგორას თეორემით წერტილის კოორდინატების კვადრატთა ჯამი ცენტრამდე მანძილის კვადრატია."
   ],
   [
    "x = cos α, y = sin α",
    "ერთეულოვან წრეწირზე რადიუსია 1. ჩავსვათ კოორდინატების მნიშვნელობები."
   ],
   [
    "sin²α + cos²α = 1",
    "მობრუნებისას კოორდინატები იცვლება, ცენტრამდე მანძილი იგივე რჩება."
   ]
  ]
 },
 "tangent": {
  "title": "ტანგენსი და კოტანგენსი",
  "q": "რატომ არის tg α = sin α / cos α?",
  "links": [
   "ratio",
   "divide",
   "zeroDiv"
  ],
  "art": "triangle",
  "steps": [
   [
    "sin α = a/c, cos α = b/c",
    "ორივე კათეტი ერთსა და იმავე ჰიპოტენუზას შევადარეთ."
   ],
   [
    "(a/c) ÷ (b/c) = (a/c) × (c/b)",
    "მეორე წილადის შებრუნებულზე ვამრავლებთ. საერთო c იკვეცება."
   ],
   [
    "tg α = a/b, ctg α = b/a",
    "ორი კათეტის შეფარდება დაგვრჩა. ყოველი განაყოფისთვის მნიშვნელი ნულისგან განსხვავებული უნდა იყოს."
   ]
  ]
 },
 "zeroDiv": {
  "title": "ნულზე გაყოფა",
  "q": "რატომ არ არსებობს tg 90°?",
  "links": [
   "unit",
   "tangent"
  ],
  "art": "circle",
  "steps": [
   [
    "tg α = y/x",
    "ტანგენსი გვიჩვენებს სიმაღლის შეფარდებას ჰორიზონტალურ გადაადგილებასთან."
   ],
   [
    "P = (0, 1)",
    "90°-ზე წერტილი ზედა კიდეზეა. მისთვის განაყოფი უნდა ყოფილიყო 1/0."
   ],
   [
    "0 × t = 1 ?",
    "ასეთი ნამდვილი t არ არსებობს. ნებისმიერი რიცხვის ნულზე ნამრავლი ნულია. კოტანგენსი აქ 0/1 = 0 გამოდის."
   ]
  ]
 },
 "sign": {
  "title": "მეოთხედები",
  "q": "როგორ ვიგებთ ნიშანს?",
  "links": [
   "unit",
   "tangent"
  ],
  "art": "circle",
  "steps": [
   [
    "I · x > 0, y > 0",
    "მარჯვნივ და ზემოთ ორივე კოორდინატი დადებითია."
   ],
   [
    "II · x < 0, y > 0",
    "მარცხნივ გადასვლისას კოსინუსი უარყოფითია, სინუსი დადებითი რჩება. მათი განაყოფი უარყოფითია."
   ],
   [
    "III · x < 0, y < 0",
    "ახლა ორივე კოორდინატი უარყოფითია და ტანგენსი დადებითია. IV მეოთხედში x დადებითია, y უარყოფითი."
   ]
  ]
 },
 "mirror": {
  "title": "სიმეტრია",
  "q": "რატომ არის სინუსი კენტი?",
  "links": [
   "unit",
   "sign"
  ],
  "art": "circle",
  "steps": [
   [
    "P(α) = (x, y)",
    "დადებით კუთხეს საათის ისრის საწინააღმდეგოდ გადავზომავთ."
   ],
   [
    "P(−α) = (x, −y)",
    "იმავე სიდიდის უარყოფითი კუთხე საწყის წერტილს x ღერძის მიმართ აირეკლავს."
   ],
   [
    "sin(−α) = −sin α",
    "სიმაღლემ ნიშანი შეიცვალა. ჰორიზონტალური კოორდინატი იგივეა, ამიტომ cos(−α) = cos α."
   ]
  ]
 },
 "period": {
  "title": "პერიოდი",
  "q": "რატომ მეორდება მნიშვნელობა?",
  "links": [
   "unit",
   "radian",
   "tangent"
  ],
  "art": "circle",
  "steps": [
   [
    "P(α) = (x, y)",
    "დავიმახსოვროთ საწყისი წერტილი."
   ],
   [
    "P(α + π) = (−x, −y)",
    "ნახევარ ბრუნვაზე ორივე ნიშანი იცვლება. ამიტომ მათი განაყოფი იგივეა, როცა განსაზღვრულია."
   ],
   [
    "P(α + 2π) = (x, y)",
    "სრული ბრუნვა ორივე კოორდინატს აბრუნებს. სინუსისა და კოსინუსის პერიოდია 2π, ტანგენსისა და კოტანგენსის კი π."
   ]
  ]
 },
 "special": {
  "title": "30°, 45° და 60°",
  "q": "საიდან მოდის ცხრილის რიცხვები?",
  "links": [
   "root",
   "pyth",
   "ratio"
  ],
  "art": "triangle",
  "steps": [
   [
    "sin 30° = 1/2",
    "ტოლგვერდა სამკუთხედი გვერდით 2 სიმაღლით შუაზე გავყოთ. მოკლე კათეტი 1 გამოვა, ჰიპოტენუზა 2."
   ],
   [
    "sin 60° = √3/2",
    "იმავე სამკუთხედში დიდი კათეტი √(4 − 1) = √3 გამოდის. ის 60°-ის მოპირდაპირეა."
   ],
   [
    "sin 45° = 1/√2 = √2/2",
    "თუ ორივე კათეტია 1, ჰიპოტენუზა √2-ია. მრიცხველი და მნიშვნელი √2-ზე გავამრავლოთ."
   ]
  ]
 },
 "reduce": {
  "title": "დაყვანის ფორმულები",
  "q": "რატომ იცვლება ფუნქციის სახელი?",
  "links": [
   "complement",
   "sign",
   "period"
  ],
  "art": "circle",
  "steps": [
   [
    "P(30°) = (√3/2, 1/2)",
    "წერტილი პირველ მეოთხედშია."
   ],
   [
    "P(120°) = (−1/2, √3/2)",
    "90°-ით მობრუნება (x, y)-ს გადააქცევს წყვილად (−y, x). კოორდინატები ადგილს იცვლიან."
   ],
   [
    "cos(90° + α) = −sin α",
    "ახალი x ძველი y-ის მოპირდაპირეა. ამიტომ კოსინუსის ადგილას მინუს სინუსი ჩნდება."
   ]
  ]
 },
 "sum": {
  "title": "კუთხეების ჯამი",
  "q": "როგორ მიიღება ჯამის ფორმულა?",
  "links": [
   "ratio",
   "unit",
   "complement"
  ],
  "art": "sum",
  "steps": [
   [
    "α + β",
    "ერთეულ სიგრძეს α მიმართულებით და მის მართობულად ორ ნაწილად ვშლით. მათი სიგრძეებია cos β და sin β."
   ],
   [
    "sin α · cos β",
    "პირველი ნაწილის სიმაღლეა მისი სიგრძე გამრავლებული sin α-ზე."
   ],
   [
    "sin(α + β) = sin α cos β + cos α sin β",
    "დავუმატოთ მეორე ნაწილის სიმაღლე. ჰორიზონტალურად მეორე ნაწილი მარცხნივ მიდის, ამიტომ კოსინუსის ფორმულაში სხვაობა გვხვდება."
   ]
  ]
 },
 "double": {
  "title": "ორმაგი კუთხე",
  "q": "საიდან ჩნდება ორმაგი ნამრავლი?",
  "links": [
   "sum",
   "identity"
  ],
  "art": "sum",
  "steps": [
   [
    "sin(α + β) = sin α cos β + cos α sin β",
    "დავიწყოთ ორი კუთხის ჯამით."
   ],
   [
    "β = α",
    "ორივე შესაკრები ერთი და იგივე ნამრავლია. მამრავლების ადგილების შეცვლა შედეგს არ ცვლის."
   ],
   [
    "sin 2α = 2 sin α cos α",
    "ორი ტოლი შესაკრების ჯამი ერთის გაორმაგებაა."
   ]
  ]
 },
 "half": {
  "title": "ნახევარი კუთხე",
  "q": "რატომ გვჭირდება ± ნიშანი?",
  "links": [
   "double",
   "identity",
   "root"
  ],
  "art": "circle",
  "steps": [
   [
    "cos 2t = 1 − 2 sin²t",
    "დავწეროთ t = α/2. მაშინ 2t = α."
   ],
   [
    "sin²(α/2) = (1 − cos α)/2",
    "კოსინუსი გადავიტანოთ მეორე მხარეს და გავყოთ ორზე."
   ],
   [
    "sin(α/2) = ±√((1 − cos α)/2)",
    "რიცხვსა და მის მოპირდაპირეს ერთნაირი კვადრატები აქვთ. ნიშანს ნახევარი კუთხის მეოთხედი გვიჩვენებს."
   ]
  ]
 },
 "wave": {
  "title": "სინუსოიდა",
  "q": "როგორ იქცევა ბრუნვა ტალღად?",
  "links": [
   "unit",
   "period"
  ],
  "art": "wave",
  "steps": [
   [
    "sin 0° = 0",
    "წრის წერტილის სიმაღლე გრაფიკზე გადავიტანოთ. ჰორიზონტალურად კუთხეს გადავზომავთ."
   ],
   [
    "sin 90° = 1",
    "მეოთხედ ბრუნვაზე წერტილი ზედა კიდეს აღწევს. გრაფიკიც მაქსიმუმზეა."
   ],
   [
    "sin 360° = 0",
    "სიმაღლე ნულზე გაივლის, −1-მდე ჩამოვა და საწყის სიმაღლეს დაუბრუნდება."
   ]
  ]
 },
 "coswave": {
  "title": "კოსინუსოიდა",
  "q": "რატომ იწყება კოსინუსი ერთით?",
  "links": [
   "unit",
   "period"
  ],
  "art": "wave",
  "steps": [
   [
    "cos 0° = 1",
    "წრეწირზე საწყისი წერტილია (1, 0). კოსინუსი მის x კოორდინატს გვიჩვენებს."
   ],
   [
    "cos 90° = 0",
    "ზედა წერტილის x კოორდინატი ნულია."
   ],
   [
    "cos 360° = 1",
    "მარცხენა კიდეზე კოსინუსი −1-ს აღწევს, შემდეგ ნულს გაივლის და ერთს უბრუნდება."
   ]
  ]
 },
 "breaks": {
  "title": "გრაფიკის წყვეტა",
  "q": "რატომ წყდება ტანგენსის გრაფიკი?",
  "links": [
   "zeroDiv",
   "tangent",
   "period"
  ],
  "art": "wave",
  "steps": [
   [
    "tg 89° ≈ 57.29",
    "კოსინუსი მცირე დადებითი რიცხვია, ამიტომ განაყოფი დიდია."
   ],
   [
    "tg 90°",
    "კოსინუსი ნულია. ამ კუთხეზე გრაფიკს წერტილი არ აქვს."
   ],
   [
    "tg 91° ≈ −57.29",
    "კოსინუსმა ნიშანი შეიცვალა. წყვეტის ორ მხარეს ტოტებს ვერ შევაერთებთ."
   ]
  ]
 },
 "asin": {
  "title": "არკსინუსი",
  "q": "რატომ არის arcsin(½) მხოლოდ 30°?",
  "links": [
   "special",
   "unit",
   "period"
  ],
  "art": "circle",
  "steps": [
   [
    "sin 30° = ½",
    "თუ სინუსი ვიცით და კუთხეს ვეძებთ, რამდენიმე პასუხი შეიძლება მივიღოთ."
   ],
   [
    "sin 150° = ½",
    "მეორე წერტილიც იმავე სიმაღლეზეა."
   ],
   [
    "arcsin(½) = 30°",
    "ერთმნიშვნელოვანი პასუხისთვის ვირჩევთ შუალედს [−90°, 90°]. აქ ამ სიმაღლეს მხოლოდ 30° შეესაბამება."
   ]
  ]
 },
 "acos": {
  "title": "არკკოსინუსი",
  "q": "რატომ არის arccos(½) მხოლოდ 60°?",
  "links": [
   "mirror",
   "unit"
  ],
  "art": "circle",
  "steps": [
   [
    "cos 60° = ½",
    "ვიპოვოთ წრეწირზე წერტილი, რომლის x კოორდინატიც ნახევარია."
   ],
   [
    "cos(−60°) = ½",
    "ქვედა ნახევარზეც იგივე x გვხვდება."
   ],
   [
    "arccos(½) = 60°",
    "არკკოსინუსის მნიშვნელობები [0°, 180°] შუალედშია. ზედა ნახევარზე მხოლოდ ერთი შესაბამისი წერტილია."
   ]
  ]
 },
 "atan": {
  "title": "არკტანგენსი",
  "q": "რატომ ვზღუდავთ კუთხეს?",
  "links": [
   "tangent",
   "period",
   "breaks"
  ],
  "art": "circle",
  "steps": [
   [
    "tg 45° = 1",
    "როცა x და y ტოლი და არანულოვანია, მათი განაყოფი ერთია."
   ],
   [
    "tg 225° = 1",
    "ნახევარი ბრუნვის შემდეგაც განაყოფი იგივეა."
   ],
   [
    "arctg 1 = 45°",
    "ვირჩევთ (−90°, 90°) შუალედს, სადაც ყოველი ნამდვილი მნიშვნელობა ზუსტად ერთხელ გვხვდება."
   ]
  ]
 }
};
const reasonByPage='angle ratio complement unit radian radian mirror unit unit tangent identity identity sign sign mirror mirror period period complement unit zeroDiv zeroDiv special special special reduce reduce reduce sum sum sum sum double half half wave wave coswave coswave breaks breaks asin acos atan'.split(' ');
const reasonByLesson={'power-basics':'base','power-product':'product','zero-power':'zero',powers:'neg','fraction-base':'equal','fraction-sub':'sub'};
function whyButton(anchor,id){
 const b=document.createElement('button');b.className='whyLaunch';b.type='button';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','რატომ? '+reasonCards[id].q);
 b.innerHTML='<span>?</span> რატომ?';b.onclick=()=>openReason(id);anchor.after(b)
}
function attachWhy(a,i){
 const id=reasonByPage[i],title=a.querySelector('h1');
 whyButton(title,id);
 a.querySelectorAll('.eq30>div,.thCopy>.thEq').forEach(f=>{
 const txt=f.textContent;
 const topic=txt.includes('√')?'root':txt.includes('sin²α + cos²α')?'identity':id;
 f.setAttribute('role','button');f.tabIndex=0;f.classList.add('whyFormula');f.setAttribute('aria-label',txt+' · ახსნა');f.setAttribute('aria-haspopup','dialog');
 f.onclick=()=>openReason(topic);
 f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openReason(topic)}}
 });
 for(const p of a.querySelectorAll('p')){
  const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),nodes=[];
  while(walker.nextNode())if(walker.currentNode.data.includes('√'))nodes.push(walker.currentNode);
  for(const node of nodes){
   const parts=node.data.split(/(√[0-9]*)/g),frag=document.createDocumentFragment();
   for(const word of parts)if(word.startsWith('√')){const b=el(frag,word,()=>openReason('root'),'whyRoot');b.setAttribute('aria-label',word+' · კვადრატული ფესვი')}else frag.append(word);
   node.replaceWith(frag)
  }
 }
}
function whyDrawing(id,k){
 const {art,steps}=reasonCards[id],g='var(--gold-bright)',c='var(--whyC)',m='var(--muted)',ink='var(--text)';
 const txt=(x,y,t,color=ink,size=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+color+'">'+esc(t)+'</text>';
 const line=(x,y,X,Y,color=m,dash='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+color+'" stroke-width="2" stroke-dasharray="'+dash+'" fill="none"/>';
 const dot=(x,y,r=5,color=g)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
 const rect=(x,y,w,h,color,op=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+color+'" opacity="'+op+'"/>';
 let s='',pi=Math.PI;
 if(art==='power'){
 const vals={neg:['3²','3¹','3⁰','3⁻¹','3⁻²'],zero:['3²','3¹','3⁰'],base:['3 × 4','3⁴','3⁴'],product:['3²','× 3³','3⁵'],sub:['3⁴','× 3','3⁵']}[id];
 const nums={neg:['9','3','1','⅓','⅑'],zero:['9','3','1'],base:['12','3⁴','81'],product:['9','× 27','243'],sub:['81','× 3','243']}[id];
 const gap=260/(vals.length-1);
 for(let j=0;j<vals.length;j++){
 const x=40+j*gap,col=j===k?g:j<k?c:m;
 if(j)s+=line(x-gap+12,77,x-12,77,j<=k?c:m,'3 4');
 if(k===j)s+=rect(x-28,23,56,108,g,.1);
 s+=txt(x,53,vals[j],col,18)+dot(x,77,j===k?7:4,col)+txt(x,111,nums[j],col,21);
 if(j&&['neg','zero'].includes(id))s+=txt(x-gap/2,71,'÷3',m,12)
 }
 }else if(art==='bars'){
 const n=(id==='equal'?[2,4,6]:[3,9,9])[k],fill=(id==='equal'?[1,2,3]:[1,3,1])[k];
 for(let j=0;j<n;j++)s+=rect(24+j*292/n,54,292/n-3,49,j<fill?g:m,j<fill?.9:.16);
 s+=txt(170,36,fill+' / '+n,g,21)+line(24,119,313,119,c)+txt(170,140,'1',c)
 }else if(art==='tiles'){
 const v=['110,15 185,15 110,60','185,15 230,15 230,90','230,90 230,135 155,135','155,135 110,135 110,60'];
 s+=rect(110,15,120,120,g,k===2?.24:.08)+v.map(p=>'<polygon points="'+p+'" fill="'+c+'" fill-opacity="'+(k===1?.66:.2)+'" stroke="'+c+'"/>').join('')+txt(145,12,'a')+txt(210,12,'b')+txt(170,82,'c²',g,22)
 }else if(art==='square'){
 const side=113;s+=rect(170-side/2,76-side/2,side,side,g,.32)+txt(170,83,['4 − 1','3','3'][k],g,24)+txt(260,81,['?','x','√3'][k],c,18)
 }else if(art==='triangle'){
 const [w,h]=({angle:[[90,45],[90,90],[180,90]],ratio:[[112,58],[112,58],[224,116]],special:[[90*Math.sqrt(3),90],[90*Math.sqrt(3),90],[106,106]]}[id]||Array(3).fill([166,98]))[k];
 const x=170-w/2,X=x+w,y=131-h;
 s+=line(x,131,X,131,c)+line(X,131,X,y,g)+line(x,131,X,y,ink)+line(X-10,131,X-10,121)+line(X-10,121,X,121)+txt(170,148,'b',c)+txt(X+15,(131+y)/2+5,'a',g)+txt(160,(131+y)/2-9,'c')+txt(x+38,126,id==='special'?(k===2?'45°':'30°'):'α',g)+txt(X-18,y+34,id==='special'?(k===2?'45°':'60°'):'β',c);
 }else if(art==='sum'){
 const a=pi/6,b=id==='double'&&k?pi/6:pi/8,x=95+121*Math.cos(a)*Math.cos(b),y=136-121*Math.sin(a)*Math.cos(b),X=95+121*Math.cos(a+b),Y=136-121*Math.sin(a+b);
 s+=line(95,136,250,136)+line(95,136,x,y,c)+line(x,y,X,Y,g)+line(95,136,X,Y)+line(95,Y,95,136,m,'4 4')+line(95,Y,X,Y,m,'4 4')+line(X,Y,245,Y,m,'4 4')+line(x,y,245,y,m,'4 4')+line(245,136,245,y,c)+line(245,y,245,Y,g)+txt(140,129,'α')+txt(145,90,'β')+txt(265,109,'y',c)+txt(265,(Y+y)/2+5,'d',g)
 }else if(art==='wave'){
 const deg=(id==='breaks'?[89,90,91]:[0,90,360])[k],f=id==='wave'?Math.sin:id==='coswave'?Math.cos:Math.tan;
 const X=n=>24+n*.805,Y=n=>76-f(n*pi/180)*(id==='breaks'?22:52);
 s+=line(15,76,326,76)+line(24,10,24,140);
 let last=null;
 for(let n=0;n<=360;n+=2){const y=Y(n);if(y<7||y>144){last=null;continue}if(last!==null)s+=line(X(n-2),last,X(n),y,n<=deg?g:c);last=y}
 s+=line(X(deg),9,X(deg),141,g,'4 3');if(id!=='breaks')s+=dot(X(deg),Y(deg));
 }else{
 const deg=({radian:[180/pi,360,180],unit:[32,32,32],identity:[25,45,60],zeroDiv:[65,90,90],sign:[35,145,215],mirror:[40,-40,-40],period:[30,210,390],reduce:[30,120,120],half:[120,60,60],asin:[30,150,30],acos:[60,-60,60],atan:[45,225,45]}[id])[k];
 const X=d=>170+59*Math.cos(d*pi/180),Y=d=>76-59*Math.sin(d*pi/180),x=X(deg),y=Y(deg);
 s+='<circle cx="170" cy="76" r="59" fill="none" stroke="'+m+'"/>'+line(83,76,255,76)+line(170,6,170,146)+txt(265,82,'x')+txt(181,14,'y');
 if(id==='radian'){
 for(let j=0;j<72;j++)s+=line(X(j*deg/72),Y(j*deg/72),X((j+1)*deg/72),Y((j+1)*deg/72),g)
 }
 if(id==='mirror'||id==='asin'||id==='acos')s+=dot(id==='asin'?340-x:x,id==='asin'?y:152-y,4,m);
 s+=line(170,76,x,y,g)+line(x,y,x,76,c,'4 3')+line(170,76,x,76,c)+dot(x,y)+txt(50,81,id==='radian'&&!k?'1 rad':Math.round(deg)+'°',g,16)
 }
 return '<svg viewBox="0 0 340 155" aria-hidden="true">'+s+'</svg>'
}
function openReason(first){
 const sheet=document.createElement('dialog'),stack=[{id:first,k:0}];let timer;
 sheet.id='whySheet';sheet.setAttribute('aria-label','ნაბიჯობრივი ახსნა');document.body.append(sheet);
 const view=()=>stack[stack.length-1];
 const clear=()=>{clearTimeout(timer);timer=null};
 const leave=()=>{clear();sheet.close();sheet.remove()};
 sheet.onclose=()=>{clear();sheet.remove()};
 const back=()=>{clear();if(stack.length===1)return leave();stack.pop();draw()};
 sheet.oncancel=e=>{e.preventDefault();back()};
 sheet.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
 function step(n){clear();const v=view();v.k=Math.max(0,Math.min(reasonCards[v.id].steps.length-1,v.k+n));draw()}
 function draw(){
 const {id,k}=view(),{q,steps,links}=reasonCards[id],last=k===steps.length-1;
 sheet.innerHTML='<header></header><h2>'+esc(q)+'</h2><div class="whyArt">'+whyDrawing(id,k)+'</div><div aria-live="polite"><div class="whyMath">'+esc(steps[k][0])+'</div><p>'+esc(steps[k][1])+'</p></div><nav></nav><small>გაიხსენე</small><div class="whyLinks"></div>';
 const h=sheet.querySelector('header'),nav=sheet.querySelector('nav'),linksBox=sheet.querySelector('.whyLinks');
 el(h,stack.length>1?'‹ წინა ახსნა':'‹ გაკვეთილი',back);h.insertAdjacentHTML('beforeend','<span>'+(k+1)+' / '+steps.length+'</span>');
 el(h,'×',leave).setAttribute('aria-label','დახურვა');
 el(nav,'‹',()=>step(-1)).disabled=k===0;
 const play=el(nav,timer?'Ⅱ პაუზა':'▷ ჩვენება',()=>{
 if(timer){clear();draw();return}
 if(last)view().k=0;
 const tick=()=>{const v=view();v.k++;timer=v.k<steps.length-1?setTimeout(tick,3900):null;draw()};
 timer=setTimeout(tick,3200);draw()
 });
 play.setAttribute('aria-label',timer?'პაუზა':'ნაბიჯების ავტომატური ჩვენება');
 el(nav,last?'დაბრუნება':'შემდეგი ›',last?back:()=>step(1),'whyGo');
 for(const link of links)el(linksBox,reasonCards[link].title+' ↗',()=>{
 clear();const prev=stack.findIndex(x=>x.id===link);
 if(prev>=0)stack.splice(prev+1);else stack.push({id:link,k:0});draw()
 });
 sheet.scrollTop=0
 }
 draw();sheet.showModal()
}

function trigCard(parent){
const pages=[
 [
  "ერთეულოვანი წრეწირი",
  "ერთეულოვანი წრეწირი ეწოდება წრეწირს რომლის სათავე საკოორდინატო სიბრტყის სათავეში ძევს, ხოლო მისი რადიუსი ერთი ერთეულის ტოლია.",
  "@unit 0",
  "=სათავე O(0; 0) | რადიუსი R = 1",
  "ერთეულოვანი წრეწირის სიგრძე 2π ერთეულია",
  "=l = 2π | ფართობი π ერთეულია · S = π",
  "+კუთხური სიდიდეები, რადიანული ზომა",
  "კუთხეებს ვზომავთ კუთხეების ზომის სხვადასხვა ერთეულით 1°, 1′, 1″ და ა.შ. მათ გარდა გვაქვს კუთხის ზომის კიდევ ერთი ერთეული. *იმ ცენტრალური კუთხის სიდიდეს, რომლის შესაბამისი რკალის სიგრძე რადიუსის ტოლია რადიანი ეწოდება.*"
 ],
 [
  "რადიანი",
  "სხვაგვარად რომ ვთქვათ, *იმ ცენტრალური კუთხის სიდიდეს, რომლის მიერ მოჭიმული რკალის სიგრძეც, ტოლია რადიუსის სიგრძისა, რადიანი ეწოდება.* თავად ამ ცენტრალურ კუთხეს კი რადიანული კუთხე.",
  "რადგან ნახევარწრეწირის სიგრძე πR-ის ტოლია, ხოლო მისი შესაბამისი ცენტრალური კუთხის სიდიდე 180°-ია, ამიტომ *რადიანი π-ჯერ ნაკლებია 180°-ზე.*",
  "=1 რად = {180°;π} ≈ 57°17′45″",
  "=1° = {π;180°} რად ≈ 0.017 რად",
  "@arc 180",
  "ხშირად ჩანაწერში აღნიშვნა „რადიანი“ გამოტოვებულია და ამგვარად წერენ",
  "=360° = 2π | 90° = π/2 | 60° = π/3 | 45° = π/4 | 30° = π/6 და ა.შ."
 ],
 [
  "კუთხის გრადუსული და რადიანული ზომა",
  "როგორც უკვე აღვნიშნეთ, რადიანული კუთხის ერთეულით ზომა მუდმივი სიდიდეა და იგი დაახლოებით 57°-ის ტოლია, რადგანაც ერთეულოვანი წრეწირის სიგრძე 2π-ია და შესაბამისად ნახევარწრეწირის სიგრძეა π ერთეული, ამასთან ნახევარწრეწირის შესაბამისი რკალის გრადუსული ზომაა 180°.",
  "=π რადიანი = 180°",
  "შესაბამისად კუთხის *გრადუსული* ზომის *რადიანულ* ზომაში გამოსახვისათვის, მოცემული გრადუსული ზომა უნდა გავამრავლოთ π/180°-ზე, ხოლო კუთხის რადიანული ზომის გრადუსულ ზომაში გამოსახვისათვის, მოცემული რადიანული ზომა უნდა გავამრავლოთ 180°/π-ზე.",
  "მაგალითად",
  "=150° = 150° · {π;180°} = {5π;6} რად",
  "={2π;3} რად = {2π;3} · {180°;π} = 120°"
 ],
 [
  "მობრუნება ერთეულოვან წრეწირზე",
  "მოცემული ერთეულოვანი წრეწირის რადიუსია OA მონაკვეთი, ამასთან A წერტილის კოორდინატებია A(1; 0).",
  "@turn 30",
  "OA რადიუსს ვუწოდოთ *საწყისი რადიუსი*. თუ მას გადავაადგილებთ საათის ისრის მოძრაობის *საწინააღმდეგო* მიმართულებით (I ნახევარსიბრტყეში), მაშინ მობრუნების კუთხე იქნება *დადებითი* (ასეთ მობრუნებას *მზარდი კუთხის მობრუნებით* მობრუნებასაც უწოდებენ). ხოლო OA საწყისი რადიუსი აისახება OA₁ რადიუსში.",
  "იმ შემთხვევაში თუ მოცემულ საწყის რადიუსს გადავაადგილებთ საათის ისრის მოძრაობის *მიმართულებით* (II ნახევარსიბრტყეში), მაშინ მობრუნების კუთხე იქნება *უარყოფითი*, შესაბამისად…"
 ],
 [
  "წერტილის კოორდინატები",
  "OA საწყისი რადიუსი აისახება OA₂ რადიუსში.",
  "@point 45",
  "წრეწირის რადიუსია 1. ერთეულოვანი წრეწირია — *მისი ცენტრი კოორდინატთა სათავეშია.*",
  "P₀(1; 0) — P₀ წერტილის კოორდინატებია (1; 0) (1 — x ღერძზე, 0 — y ღერძზე).",
  "Pₜ — არის წერტილი, რომელშიც აისახება P₀ კოორდინატთა სათავის გარშემო t რადიანით მობრუნებისას. Pₜ წერტილის yₜ ორდინატს t რიცხვის, ან t რადიანი კუთხის *სინუსი* ეწოდება და sin t სიმბოლოთი აღინიშნება.",
  "ხოლო xₜ აბსცისას t რიცხვის, ან t რადიანი კუთხის *კოსინუსი* ეწოდება და cos t სიმბოლოთი აღინიშნება.",
  "=yₜ = sin t | xₜ = cos t"
 ],
 [
  "ნამდვილი რიცხვის სინუსი, კოსინუსი, ტანგენსი და კოტანგენსი",
  "@acute 45",
  "მოცემული OA საწყისი რადიუსის O სათავის მიმართ α დადებითი მახვილი კუთხით (0° < α < 90°) მობრუნებისას, A(1; 0) წერტილი აისახება A₁(x; y) წერტილში, ხოლო OA საწყისი რადიუსი OA₁ რადიუსში. A₁(x; y) წერტილიდან აბსცისთა და ორდინატთა ღერძებამდე მანძილები შესაბამისად მისი ორდინატისა და აბსცისის ტოლია.",
  "=A₁B = y და OB = x",
  "შესაბამისად მივიღეთ მართკუთხა სამკუთხედი OA₁B, რომლის მახვილი კუთხეა α, ხოლო კათეტები x და y, ჰიპოტენუზა კი ერთი ერთეულის ტოლია.",
  "ვიცით რომ მართკუთხა სამკუთხედში *მახვილი კუთხის მოპირდაპირე კათეტის შეფარდება ჰიპოტენუზასთან, ამ კუთხის სინუსის…*"
 ],
 [
  "სინუსი, კოსინუსი, ტანგენსი და კოტანგენსი",
  "*ტოლია.* შესაბამისად, მოცემულ შემთხვევაში მივიღებთ, რომ *α ნამდვილი რიცხვის სინუსი* ეწოდება A₁(x; y) წერტილის ორდინატს.",
  "=sin α = y",
  "ამასთან, ვიცით რომ მართკუთხა სამკუთხედში *მახვილი კუთხის მიმდებარე კათეტის შეფარდება ჰიპოტენუზასთან, ამ კუთხის კოსინუსის ტოლია.* შესაბამისად, მოცემულ შემთხვევაში α ნამდვილი რიცხვის კოსინუსი ეწოდება A₁(x; y) წერტილის აბსცისას.",
  "=cos α = x",
  "ასევე, ვიცით რომ, მართკუთხა სამკუთხედში მახვილი კუთხის მოპირდაპირე კათეტის შეფარდება მიმდებარე კათეტთან, ამ კუთხის ტანგენსის ტოლია. შესაბამისად, მივიღებთ რომ α ნამდვილი რიცხვის ტანგენსი ეწოდება A₁(x; y) წერტილის ორდინატისა და აბსცისის განაყოფს.",
  "=tg α = {y;x} | tg α = {sin α;cos α} | სადაც cos α ≠ 0",
  "აგრეთვე მართკუთხა სამკუთხედში მახვილი კუთხის მიმდებარე კათეტის შეფარდება მოპირდაპირე კათეტთან, ამ კუთხის კოტანგენსის ტოლია. შესაბამისად, α ნამდვილი რიცხვის კოტანგენსი ეწოდება A₁(x; y) წერტილის აბსცისისა და ორდინატის განაყოფს.",
  "=ctg α = {x;y} | ctg α = {cos α;sin α}",
  "ასევე",
  "=ctg α = {1;tg α} და პირიქით tg α = {1;ctg α}"
 ],
 [
  "დამოკიდებულება ერთი და იმავე არგუმენტის ტრიგონომეტრიულ ფუნქციებს შორის",
  "@triangle 40",
  "=sin α = {BC;AB} = {a;c} | cos α = {AC;AB} = {b;c}",
  "=tg α = {BC;AC} = {a;b} | ctg α = {AC;BC} = {b;a}",
  "Ⅰ · მოპირდაპირე ჰიპოტენუზასთან (sin α)",
  "Ⅱ · მიმდებარე ჰიპოტენუზასთან (cos α)",
  "Ⅲ · მოპირდაპირე მიმდებარესთან (tg α)",
  "Ⅳ · მიმდებარე მოპირდაპირესთან (ctg α)",
  "ერთეულოვანი წრეწირის ნებისმიერი A(x; y) წერტილის კოორდინატები აკმაყოფილებენ პირობას *x² + y² = 1*. (ეს გამომდინარეობს მართკუთხა სამკუთხედიდან, რომლის კათეტებია x და y, ხოლო ჰიპოტენუზა 1 ერთეულია), ხოლო რადგანაც x = cos α და y = sin α, გვაქვს რომ",
  "=sin²α + cos²α = 1　(α ∈ ℝ)",
  "მიღებულ ფორმულას *ძირითადი ტრიგონომეტრიული იგივეობა*, ან *ტრიგონომეტრიული ერთი* ეწოდება.",
  "=sin²α = (sin α)² | cos²α = (cos α)² | tg²α = (tg α)² | ctg²α = (ctg α)²"
 ],
 [
  "ძირითადი ტრიგონომეტრიული იგივეობა",
  "@roof 45",
  "=sin α = {a;c} | cos α = {b;c} | tg α = {a;b} | ctg α = {b;a}",
  "=sin²α + cos²α = ({a;c})² + ({b;c})² = {a²;c²} + {b²;c²} = {a² + b²;c²} = {c²;c²} = 1",
  "რადგან c² = a² + b² (პითაგორას თეორემა).",
  "=sin²α + cos²α = 1",
  "თუ მოცემული ტრიგონომეტრიული ერთის ორივე მხარეს გავყოფთ cos²α-ზე, მაშინ მივიღებთ",
  "=1 + tg²α = {1;cos²α}　(cos α ≠ 0)",
  "=tg²α = {sin²α;cos²α} | 1 + tg²α = 1 + {sin²α;cos²α}",
  "თუ მოცემული ტრიგონომეტრიული ერთის ორივე მხარეს გავყოფთ sin²α-ზე, მივიღებთ",
  "=1 + ctg²α = {1;sin²α}　(sin α ≠ 0)",
  "=1 + {cos²α;sin²α} = {sin²α + cos²α;sin²α} = {1;sin²α}",
  "რამეთუ",
  "={sin α;cos α} = {a;c} : {b;c} = {a;c} · {c;b} = {a;b} = tg α",
  "={cos α;sin α} = {b;c} : {a;c} = {b;c} · {c;a} = {b;a} = ctg α",
  "თუ tg α-ს და ctg α-ს გავამრავლებთ ერთმანეთზე, მივიღებთ",
  "=tg α · ctg α = {a;b} · {b;a} = 1",
  "აქედან გამომდინარე",
  "=tg α = {1;ctg α} | ctg α = {1;tg α}"
 ],
 [
  "მეოთხედების საზღვრები გრადუსული და რადიანული ზომების მიხედვით",
  "მიღებულ ფორმულებს *ერთი და იმავე არგუმენტის შესაბამის ტრიგონომეტრიულ ფუნქციებს შორის* (sin α; cos α; tg α; ctg α) *ძირითადი დამოკიდებულებები* ჰქვია.",
  "წრეწირის გრადუსული ზომაა 360°, რადიანული კი 2π რად. აქედან გამომდინარე I და II მეოთხედის საზღვარს წარმოადგენს 90° ანუ π/2 რადიანი, II და III მეოთხედის საზღვარს — 180° ანუ π რადიანი, III და IV მეოთხედისას 270° ანუ 3π/2 რადიანი, ხოლო IV და I მეოთხედის საზღვარს — 360° ანუ 2π რადიანი, ასევე 0° ანუ 0 რადიანი.",
  "@quad 90",
  "შესაბამისად, საკოორდინატო სიბრტყის მეოთხედები გრადუსულ და რადიანულ ზომებში გამოისახება *ღია შუალედების* სახით.",
  "=Ⅰ　(0°; 90°)　(0; π/2)",
  "=Ⅱ　(90°; 180°)　(π/2; π)",
  "=Ⅲ　(180°; 270°)　(π; 3π/2)",
  "=Ⅳ　(270°; 360°)　(3π/2; 2π)",
  "ერთეულოვან წრეწირზე 0° და 360°, 0 რად და 2π რად ერთსა და იმავე წერტილს შეესაბამება."
 ],
 [
  "ტრიგონომეტრიული ფუნქციების ნიშნები საკოორდინატო მეოთხედებში",
  "ტრიგონომეტრიული ფუნქციების განსაზღვრებების საფუძველზე შესაძლებელია დავადგინოთ მათი *ნიშნები* იმ მეოთხედებში, რომლებადაც ყოფენ სიბრტყეს *საკოორდინატო ღერძები.*",
  "კერძოდ sin α ფუნქცია დადებითია იმ მეოთხედებში, რომლებშიც y > 0 და შესაბამისად უარყოფითია იმ მეოთხედებში, სადაც y < 0, რამეთუ sin α = y.",
  "ანუ sin α ფუნქცია *დადებითია I და II* მეოთხედებში, ხოლო *უარყოფითია III და IV* მეოთხედებში.",
  "მსგავსად, cos α ფუნქცია დადებითია იმ მეოთხედებში, რომლებშიც x > 0 და შესაბამისად უარყოფითია იმ მეოთხედებში, სადაც x < 0, რამეთუ cos α = x.",
  "ანუ cos α ფუნქცია *დადებითია I და IV* მეოთხედებში, ხოლო *უარყოფითია II და III* მეოთხედებში.",
  "შესაბამისად tg α და ctg α ფუნქციები დადებითია იმ მეოთხედებში, სადაც sin α და cos α ფუნქციებს აქვთ ერთნაირი ნიშნები, ხოლო tg α და ctg α ფუნქციები უარყოფითია იმ მეოთხედებში, რომლებშიც sin α და cos α ფუნქციებს სხვადასხვა ნიშნები აქვთ."
 ],
 [
  "ტრიგონომეტრიულ ფუნქციათა ლუწ-კენტობა",
  "ანუ tg α და ctg α ფუნქციები *დადებითია I და III* მეოთხედებში, ხოლო *უარყოფითია II და IV* მეოთხედებში.",
  "@sign 35",
  "მარტივი შესამჩნევია რომ ნებისმიერი α-სათვის (როგორც α > 0, ისე α < 0) sin(−α) = −sin α, რადგან *აბსცისთა ღერძის მიმართ სიმეტრიული* Aα და A₋α წერტილთა *ორდინატები* განსხვავდება მხოლოდ *ნიშნით*.",
  "@mirror 40"
 ],
 [
  "ლუწი და კენტი ფუნქციები",
  "რამეთუ sin α = y და y-ები დადებითია OX ღერძის ზედა ნახევარსიბრტყეში (I და II მეოთხედები), ხოლო უარყოფითია OX ღერძის ქვედა ნახევარსიბრტყეში (III და IV მეოთხედები). შესაბამისად, Aα და A₋α წერტილთა ორდინატები მოპირდაპირე რიცხვები იქნება. ანუ sin α ფუნქცია კენტი ფუნქციაა და",
  "=sin(−α) = −sin α",
  "ასევე, ცხადია, რომ ნებისმიერი α-სათვის cos(−α) = cos α, რადგან აბსცისთა ღერძის მიმართ სიმეტრიული Aα და A₋α წერტილების აბსცისები ტოლია, ვინაიდან cos α = x და x დადებითია OY ღერძის მარჯვნივ ნახევარსიბრტყეში (I და IV მეოთხედები), ხოლო უარყოფითია OY ღერძის მარცხნივ ნახევარსიბრტყეში (II და III მეოთხედები). შესაბამისად, Aα და A₋α წერტილთა აბსცისები ტოლი რიცხვებია. ანუ cos α ფუნქცია ლუწი ფუნქციაა და",
  "=cos(−α) = cos α",
  "ასევე ცხადია, რომ ნებისმიერი α-სათვის tg(−α) = −tg α და ctg(−α) = −ctg α, რადგან",
  "=tg(−α) = {sin(−α);cos(−α)} = {−sin α;cos α} = −tg α",
  "=ctg(−α) = {cos(−α);sin(−α)} = {cos α;−sin α} = −ctg α",
  "ე.ი. tg α და ctg α ფუნქციები კენტი ფუნქციებია.",
  "=tg(−α) = −tg α | ctg(−α) = −ctg α"
 ],
 [
  "ტრიგონომეტრიულ ფუნქციათა პერიოდულობა",
  "ტრიგონომეტრიული ფუნქციები *პერიოდული* ფუნქციებია. ამასთან sin α და cos α ფუნქციათა *უმცირესი დადებითი პერიოდია 2π ანუ 360°*. რადგან Rₒ(α) = Rₒ(α + 2π) (Rₒ(α) — მობრუნება O წერტილის ირგვლივ α კუთხით), ამიტომ 2π წარმოადგენს ერთ-ერთ პერიოდს.",
  "ეს ნიშნავს, რომ sin α და cos α ფუნქციათა მნიშვნელობები არ შეიცვლება, თუ კუთხეს (არგუმენტს, α-ს) დავუმატებთ 2πn (ანუ 360°n) სახის რიცხვებს, სადაც n ∈ ℤ.",
  "შესაბამისად",
  "=sin α = sin(α + 2πn)　(n ∈ ℤ და α ∈ ℝ)",
  "=sin α = sin(α + 360°n)",
  "აგრეთვე",
  "=cos α = cos(α + 2πn)　(n ∈ ℤ და α ∈ ℝ)",
  "=cos α = cos(α + 360°n)",
  "ხოლო, tg α და ctg α ფუნქციათა *უმცირესი დადებითი პერიოდია π ანუ 180°*. რადგან Rₒ(α) = Rₒ(α + 2π), ამიტომ 2π წარმოადგენს ერთ-ერთ პერიოდს. გარდა ამისა, α-ს ნებისმიერი მნიშვნელობისათვის განსაზღვრის არიდან α და α ± π რიცხვები გამოისახებიან ერთეულოვანი წრეწირის Aα და Aα±π წერტილებით, რომლებიც სიმეტრიულია კოორდინატთა O სათავის მიმართ და…"
 ],
 [
  "ტანგენსისა და კოტანგენსის პერიოდი",
  "ამ წერტილების შესაბამისი წერტილები *ტანგენსების და კოტანგენსების ღერძებზე ემთხვევიან* ერთმანეთს. სწორედ ამიტომ, tg α და ctg α ფუნქციათა მნიშვნელობები არ შეიცვლება, თუ კუთხეს (არგუმენტს α-ს) დავუმატებთ πn (180°n) სახის რიცხვებს.",
  "შესაბამისად",
  "=tg α = tg(α + πn) | tg α = tg(α + 180°n)",
  "აგრეთვე",
  "=ctg α = ctg(α + πn) | ctg α = ctg(α + 180°n)　(n ∈ ℤ)",
  "თვალსაჩინო მაგალითები",
  "=sin 780° = sin(60° + 720°) = sin(60° + 2 · 360°) = sin 60° = {√3;2}",
  "=cos {7π;3} = cos {6π + π;3} = cos(2π + π/3) = cos {π;3} = {1;2}",
  "=tg 600° = tg(60° + 540°) = tg(60° + 3 · 180°) = tg 60° = √3",
  "=ctg {11π;2} = ctg {10π + π;2} = ctg(5π + π/2) = ctg {π;2} = 0",
  "+ურთიერთდამატებითი კუთხეები და კოფუნქციები",
  "კუთხეებს, რომელთა გრადუსული ზომების ჯამი 90°-ის ტოლია (უდრის), *ურთიერთდამატებითი* კუთხეები ეწოდება."
 ],
 [
  "ურთიერთდამატებითი კუთხეების კოფუნქციები",
  "თუ α + β = 90°, მაშინ α და β ურთიერთდამატებითი კუთხეებია.",
  "როგორც დასაწყისში ვთქვით ურთიერთდამატებითი კუთხეების კოფუნქციები ერთმანეთის ტოლია და sin და cos ფუნქციები და tg და ctg ფუნქციები კოფუნქციებია (წყვილი).",
  "=sin α = cos β, sin β = cos α, თუ α + β = 90°",
  "=tg α = ctg β, tg β = ctg α, თუ α + β = 90°",
  "მაგალითად",
  "=sin 60° = cos 30°, რადგან 60° + 30° = 90°",
  "=tg 30° = ctg 60°, რადგან 30° + 60° = 90°",
  "=cos 15° = sin 75°, რადგან 15° + 75° = 90°",
  "=ctg 40° = tg 50°, რადგან 50° + 40° = 90°",
  "ეს თავი წარმოადგენს მე-3 გვერდის ჩანაწერს (ურთიერთდამატებითი კუთხეების კოფუნქციები)."
 ],
 [
  "ტრიგონომეტრიულ ფუნქციათა მნიშვნელობების გამოთვლა არგუმენტის ზოგიერთი მნიშვნელობისათვის",
  "გამოვთვალოთ ტრიგონომეტრიულ ფუნქციათა მნიშვნელობები",
  "=0 (0°) | π/6 (30°) | π/4 (45°) | π/3 (60°) | π/2 (90°) | π (180°) | 3π/2 (270°)",
  "არგუმენტებისათვის. ამისათვის განვიხილოთ ერთეულოვანი წრეწირის A₀(1; 0), Aπ⁄₂(0; 1), Aπ(−1; 0) და A₃π⁄₂(0; −1) წერტილები.",
  "@axes 0",
  "ტრიგონომეტრიულ ფუნქციათა განსაზღვრებიდან გამომდინარე",
  "*sin 0 = 0*, რადგან sin α = y და A₀(1; 0) წერტილის y კოორდინატი 0-ის ტოლია.",
  "*cos 0 = 1*, რადგან cos α = x და A₀(1; 0) წერტილის x კოორდინატი 1-ის ტოლია."
 ],
 [
  "0, π/2 და π",
  "*tg 0 = 0*, რადგან",
  "=tg 0 = {sin 0;cos 0} = {0;1} = 0",
  "*ctg 0 — არ არსებობს*, რადგან ctg 0 = cos 0 / sin 0 = 1/0 და 0-ზე გაყოფა არ შეიძლება (არ განისაზღვრება).",
  "+π/2",
  "*sin(π/2) = 1*, რადგან sin α = y და Aπ⁄₂(0; 1) წერტილის y კოორდინატი 1-ის ტოლია.",
  "*cos(π/2) = 0*, რადგან cos α = x და Aπ⁄₂(0; 1) წერტილის x კოორდინატი 0-ის ტოლია.",
  "*tg(π/2) — არ არსებობს*, რადგან tg(π/2) = sin(π/2) / cos(π/2) = 1/0 და 0-ზე გაყოფა არ შეიძლება.",
  "*ctg(π/2) = 0*, რადგან ctg(π/2) = cos(π/2) / sin(π/2) = 0/1 = 0.",
  "+π",
  "*sin π = 0*, რადგან sin α = y და Aπ(−1; 0) წერტილის y კოორდინატი 0-ის ტოლია.",
  "*cos π = −1*, რადგან cos α = x და Aπ(−1; 0) წერტილის x კოორდინატი −1-ის ტოლია.",
  "*tg π = 0*, რადგან tg π = sin π / cos π = 0/(−1) = 0."
 ],
 [
  "3π/2 და 2π",
  "*ctg π არ არსებობს*, რადგან ctg π = cos π / sin π = −1/0 და 0-ზე გაყოფა არ შეიძლება.",
  "+3π/2",
  "*sin(3π/2) = −1*, რადგან sin α = y და A₃π⁄₂(0; −1) წერტილის y კოორდინატი −1-ის ტოლია.",
  "*cos(3π/2) = 0*, რადგან cos α = x და A₃π⁄₂(0; −1) წერტილის x კოორდინატი 0-ის ტოლია.",
  "*tg(3π/2) არ არსებობს*, რადგან tg(3π/2) = sin(3π/2) / cos(3π/2) = −1/0 და 0-ზე გაყოფა არ შეიძლება.",
  "*ctg(3π/2) = 0*, რადგან ctg(3π/2) = cos(3π/2) / sin(3π/2) = 0/(−1) = 0.",
  "ტრიგონომეტრიულ ფუნქციათა მნიშვნელობები 0 (0°) და 2π (360°) არგუმენტებზე ტოლია, რამეთუ A₀(1; 0) და A₂π(1; 0) წერტილები, ერთეულოვან წრეწირზე ერთმანეთს ემთხვევა.",
  "=cos 2π = 1 | tg 2π = 0 | ctg 2π არ არსებობს"
 ],
 [
  "30° და 45°",
  "@special 30",
  "*sin(π/6) = 1/2*, რადგან sin α = y და y = 1/2, რამეთუ მართკუთხა სამკუთხედში 30°-იანი კუთხის მოპირდაპირე კათეტი ჰიპოტენუზის ნახევარია.",
  "*cos(π/6) = √3/2*, რადგან cos α = x და",
  "=x = √(1 − y²) = √(1 − (1/2)²) = √(1 − 1/4) = √(3/4) = {√3;2}",
  "პითაგორას თეორემა.",
  "=tg(π/6) = {√3;3} = {1;√3}",
  "=tg(π/6) = {sin(π/6);cos(π/6)} = {1;2} · {2;√3} = {1;√3}",
  "=ctg(π/6) = {cos(π/6);sin(π/6)} = {√3;2} · {2;1} = √3",
  "@special 45",
  "*sin(π/4) = √2/2 = 1/√2*, რადგან sin α = y, ხოლო მიღებული △OAB მართკუთხა ტოლფერდა სამკუთხედია.",
  "შესაბამისად x = y, აქედან",
  "=2y² = 1 | y² = {1;2} | y = {1;√2}"
 ],
 [
  "45° და 60°",
  "*cos(π/4) = √2/2 = 1/√2*, რადგან cos α = x, ხოლო მიღებული △OAB მართკუთხა, ტოლფერდა სამკუთხედია.",
  "შესაბამისად",
  "=x = y | 2x² = 1 | x² = {1;2} | x = {1;√2}",
  "=tg(π/4) = {sin(π/4);cos(π/4)} = {1;√2} · {√2;1} = 1",
  "=ctg(π/4) = {cos(π/4);sin(π/4)} = {1;√2} · {√2;1} = 1",
  "@special 60",
  "*cos(π/3) = 1/2*, რადგან cos α = x და x = 1/2, რამეთუ 30°-იანი კუთხის წინ მდებარე კათეტი ჰიპოტენუზის ნახევარია (რადგან ∠AOB = 60°, ∠OAB = 30°).",
  "*sin(π/3) = √3/2*, რადგან sin α = y და y = √(1 − x²).",
  "=y = √(1 − (1/2)²) = √(1 − 1/4) = √(3/4) = {√3;2}",
  "=tg(π/3) = {sin(π/3);cos(π/3)} = {√3;2} · {2;1} = √3",
  "=ctg(π/3) = {cos(π/3);sin(π/3)} = {1;2} · {2;√3} = {1;√3} = {√3;3}"
 ],
 [
  "ტრიგონომეტრიულ ფუნქციათა მიღებულ მნიშვნელობათა ცხრილი",
  "@table 0",
  "+დაყვანის ფორმულები",
  "საგულისხმოა, რომ ტრიგონომეტრიულ ფუნქციათა პერიოდულობის გათვალისწინებით მათი მნიშვნელობის პოვნა შეიძლება დავიყვანოთ [0; 2π] შუალედზე sin α და cos α ფუნქციათა შემთხვევაში, ხოლო [0; π] შუალედზე tg α და ctg α ფუნქციათა შემთხვევაში.",
  "დაყვანის ფორმულები გვეხმარება ტრიგონომეტრიულ ფუნქციათა მნიშვნელობების გამოთვლა *დავიყვანოთ [0; π/2] შუალედზე.*",
  "აქედან გამომდინარე დაყვანის ფორმულების გამოყენებით შესაძლებელია ტრ. ფუნქციათა მნიშვნელობების გამოთვლა ისეთ არგუმენტებზე, რომლებიც არ არის მოცემულ ცხრილში."
 ],
 [
  "დაყვანის ფორმულების გამოყენება",
  "იმისათვის რომ დაყვანის ფორმულები გამოვიყენოთ, საჭიროა ტრიგონომეტრიული ფუნქციის *არგუმენტი წარმოვადგინოთ ისეთი რიცხვების ჯამის ან სხვაობის სახით, რომელთაგან ერთ-ერთი შესაკრები ან საკლები წარმოადგენს მეოთხედების საზღვრების აღმნიშვნელი რიცხვებიდან ერთ-ერთს მაინც.*",
  "ესენია",
  "=π/2 (90°) | π (180°) | 3π/2 (270°) | 2π (360°)",
  "მაგალითად",
  "=cos 240° = cos(180° + 60°)",
  "=sin 240° = sin(270° − 30°)",
  "=tg {5π;6} = tg(π − π/6)",
  "=ctg {5π;6} = ctg(π/2 + π/3)",
  "თუ მოცემული ტრიგონომეტრიული ფუნქციის არგუმენტში *ათვლა ვერტიკალური ღერძიდანაა* (π/2 და 3π/2), მაშინ ტოლობის მეორე მხარეში საწყისი ტრიგონომეტრიული ფუნქციის დასახელება იცვლება მისი *კოფუნქციით.*",
  "იმ შემთხვევაში, თუ მოცემული ტრიგონომეტრიული ფუნქციის არგუმენტში ათვლა ჰორიზონტალური ღერძიდანაა (π და 2π), მაშინ ტოლობის მეორე მხარეში საწყისი ტრიგონომეტრიული ფუნქციის დასახელება უცვლელად გადადის."
 ],
 [
  "სინუსისა და კოსინუსის დაყვანის ფორმულები",
  "დასახელებულ შემთხვევებში, ტოლობის *მარჯვნივ ნიშნის შერჩევა* ხდება საწყისი ტრიგონომეტრიული ფუნქციის (ტოლობის მარცხენა მხარეს მდგარის) სათანადო *მეოთხედებში არსებული ნიშნის* მიხედვით, რომელ მეოთხედსაც ეკუთვნის მისი *არგუმენტი.*",
  "შესაბამისად ვიღებთ რომ",
  "=sin(π/2 + α) = cos α | sin(π/2 − α) = cos α",
  "=sin(π + α) = −sin α | sin(π − α) = sin α",
  "=sin(3π/2 + α) = −cos α | sin(3π/2 − α) = −cos α",
  "=sin(2π + α) = sin α | sin(2π − α) = −sin α",
  "=cos(π/2 + α) = −sin α | cos(π/2 − α) = sin α",
  "=cos(π + α) = −cos α | cos(π − α) = −cos α",
  "=cos(3π/2 + α) = sin α | cos(3π/2 − α) = −sin α",
  "=cos(2π + α) = cos α | cos(2π − α) = cos α"
 ],
 [
  "ტანგენსისა და კოტანგენსის დაყვანის ფორმულები",
  "=tg(π/2 + α) = −ctg α | tg(π/2 − α) = ctg α",
  "=tg(π + α) = tg α | tg(π − α) = −tg α",
  "=tg(3π/2 + α) = −ctg α | tg(3π/2 − α) = ctg α",
  "=tg(2π + α) = tg α | tg(2π − α) = −tg α",
  "=ctg(π/2 + α) = −tg α | ctg(π/2 − α) = tg α",
  "=ctg(π + α) = ctg α | ctg(π − α) = −ctg α",
  "=ctg(3π/2 + α) = −tg α | ctg(3π/2 − α) = tg α",
  "=ctg(2π + α) = ctg α | ctg(2π − α) = −ctg α"
 ],
 [
  "ორი არგუმენტის ჯამისა და სხვაობის ფორმულები",
  "ნებისმიერი α და β რიცხვებისათვის ჭეშმარიტია შემდეგი ტოლობები",
  "=sin(α + β) = sin α · cos β + cos α · sin β",
  "=sin(α − β) = sin α · cos β − cos α · sin β",
  "=cos(α + β) = cos α · cos β − sin α · sin β",
  "=cos(α − β) = cos α · cos β + sin α · sin β",
  "თუ α ≠ π/2 + πk, β ≠ π/2 + πn და α ± β ≠ π/2 + πm, სადაც k, n, m ∈ ℤ, მაშინ მართებულია შემდეგი ტოლობები",
  "=tg(α + β) = {tg α + tg β;1 − tg α · tg β}",
  "=tg(α − β) = {tg α − tg β;1 + tg α · tg β}",
  "ჯამისა და სხვაობის ტრიგონომეტრიულ ფუნქციათა გამომსახველ ფორმულებს *შეკრების ფორმულები* ეწოდება.",
  "=sin(75°) = sin(30° + 45°) = sin(30°) · cos(45°) + cos(30°) · sin(45°)",
  "=({1;2}) · ({√2;2}) + ({√3;2}) · ({√2;2}) = {√2;4} + {√3 · √2;4} = {√2;4} + {√6;4} = {√2 + √6;4}"
 ],
 [
  "შეკრების ფორმულების დამტკიცება",
  "ამ თავში მოცემული ფორმულების დამტკიცება და გააზრება არ არის მარტივი საქმე, ამიტომ ვთვლი რომ უმჯობესია მარტივად, თვალსაჩინოდ ავხსნათ. მოკლედ",
  "=sin(α ± β) = sin α cos β ± sin β cos α",
  "=cos(α ± β) = cos α cos β ∓ sin α sin β",
  "გავიხსენოთ რომ",
  "@hyp 30",
  "რადგან",
  "=sin α = {მოპირ.;h} ⇒ h = მოპირ. : sin α",
  "=cos α = {მიმდ.;h} ⇒ h = მიმდ. : cos α",
  "ანუ",
  "=a = h · cos α | b = h · sin α",
  "აქედან გამომდინარე გავიგებთ მოცემულ ნახაზში",
  "=sin β = {a;1} ⇒ a = sin β · 1 = sin β",
  "Ⅰ სამკუთხედი",
  "=cos β = {b;1} ⇒ b = cos β · 1 = cos β",
  "Ⅰ სამკუთხედი"
 ],
 [
  "ჯამის ფორმულის ნახაზი",
  "@proof 30",
  "=cos α = {x;cos β} ⇒ x = cos α · cos β",
  "Ⅱ სამკუთხედი",
  "=sin α = {y;cos β} ⇒ y = sin α · cos β",
  "Ⅱ სამკუთხედი",
  "თუ კარგად დავაკვირდებით III სამკუთხედს აღმოვაჩენთ, რომ მისი ერთ-ერთი მახვილი კუთხის გამოთვლა შეგვიძლია *შიდა ჯვარედინი* კუთხეების ტოლობის თეორიით. მაშ ასე.",
  "თუ CD გვერდს და cos β გვერდს (ნახ.) გავაგრძელებთ მივიღებთ ახალ სამკუთხედს, მართკუთხედის გარეთ. △MND (V სამკ.)"
 ],
 [
  "შიდა ჯვარედინი კუთხეები",
  "@extend 30",
  "ამ სამკუთხედში D წერტილთან მდებარე კუთხე მართია, ხოლო N წერტილთან მდებარე კუთხე ტოლია α კუთხის, ისინი შიდა ჯვარედინად მდებარე კუთხეებია.",
  "რადგან ∠MDN მართი კუთხეა ∠DMN = 90° − α. ამასთან AMN სწორი KM-ით (∠KMN-ით) მართი კუთხით იკვეთება. ∠KMN-იც მართი კუთხეა, ამ ყველაფრიდან გამომდინარე ∠DMK = α.",
  "ახლა როდესაც ვიცით რომ ∠KMD = α და ის რომ ამ სამკუთხედის (III სამკ.) ჰიპოტენუზაა sin β, შეგვიძლია გავიგოთ კათეტებიც.",
  "=sin α = {c;sin β} ⇒ c = sin α · sin β",
  "=cos α = {d;sin β} ⇒ d = cos α · sin β",
  "რაც შეეხება IV სამკუთხედს მისი ∠AKC შიდა ჯვარედინი კუთხეების ტოლობიდან გამომდინარე უდრის ∠KAM-ს, შესაბამისად α + β-ს. ვიცით რომ ამ სამკუთხედის ჰიპოტენუზა 1-ია, ჰოდა გავიგოთ კათეტებიც.",
  "=sin(α + β) = {a;1} ⇒ sin(α + β) = a",
  "=cos(α + β) = {e;1} ⇒ e = cos(α + β)"
 ],
 [
  "ორმაგი არგუმენტის ფორმულები",
  "ამ ყველაფრის შემდეგ უკვე კარგად ჩანს ორივე ფორმულის ჭეშმარიტების მტკიცებულება, რამეთუ",
  "=AC = DB ⇒ sin(α + β) = sin β · cos α + sin α · cos β",
  "=AB = CD ⇒ cos(α + β) = cos α · cos β − sin α · sin β",
  "+ორმაგი არგუმენტის ფორმულები",
  "თუ ორი არგუმენტის ჯამისა და სხვაობის ფორმულებში დავუშვებთ რომ α და β ტოლი სიდიდეებია (α = β), მაშინ მივიღებთ ფორმულებს, რომლებსაც *ორმაგი არგუმენტის ფორმულები* ეწოდებათ.",
  "=sin(α + α) = sin 2α = 2 sin α · cos α　(1)",
  "=cos(α + α) = cos 2α = cos²α − sin²α　(2)",
  "მეორე ფორმულაში cos²α შეიძლება გამოვსახოთ ტრიგონომეტრიული ერთის საშუალებით (ანუ cos²α = 1 − sin²α), ამის შედეგად მივიღებთ",
  "=cos 2α = 1 − 2 sin²α　(3)",
  "ხოლო თუ მეორე (2) ფორმულაში sin²α-ს გამოვსახავთ ანალოგიურად, მივიღებთ",
  "=cos 2α = 2 cos²α − 1　(4)",
  "ანუ",
  "=cos 2α = cos²α − sin²α = 1 − 2 sin²α = 2 cos²α − 1",
  "თუ (3) და (4) ფორმულებში გამოვსახავთ sin²α-ს და cos²α-ს მივიღებთ →"
 ],
 [
  "ნახევარი არგუმენტის ფორმულები",
  "=sin²α = {1 − cos 2α;2} | cos²α = {1 + cos 2α;2}",
  "ხოლო, იმ შემთხვევაში, თუ α ≠ π/2 + πn, n ∈ ℤ, მაშინ",
  "=tg 2α = {2 tg α;1 − tg²α}　(tg²α ≠ 1)",
  "+ნახევარი არგუმენტის ფორმულები",
  "თუ sin²α = (1 − cos 2α)/2 და cos²α = (1 + cos 2α)/2 ფორმულებში α-ს შევცვლით α/2-ით, მივიღებთ *ნახევარი არგუმენტის* ფორმულებს.",
  "=sin²(α/2) = {1 − cos α;2}",
  "შესაბამისად",
  "=sin(α/2) = ±√({1 − cos α;2})　(1)",
  "=cos²(α/2) = {1 + cos α;2}",
  "შესაბამისად",
  "=cos(α/2) = ±√({1 + cos α;2})　(2)",
  "=tg²(α/2) = {1 − cos α;1 + cos α}",
  "შესაბამისად",
  "=tg(α/2) = ±√({1 − cos α;1 + cos α})　(3)",
  "მიღებულ ფორმულებში ნიშანი „+“ ან „−“ განისაზღვრება შესაბამისი ფუნქციის ნიშნის მიხედვით იმ მეოთხედში, რომელსაც ეკუთვნის არგუმენტი α/2."
 ],
 [
  "ტრიგონომეტრიულ ფუნქციათა თვისებები და გრაფიკები",
  "ნახევარი არგუმენტის ტანგენსი შეიძლება აგრეთვე გამოვსახოთ შემდეგი ფორმულებით",
  "=tg(α/2) = {sin α;1 + cos α}　α ≠ π + 2πn, n ∈ ℤ",
  "=tg(α/2) = {1 − cos α;sin α}　α ≠ πn, n ∈ ℤ",
  "+1) y = sin α ფუნქცია",
  "ფუნქციის განსაზღვრის არეა ნამდვილ რიცხვთა სიმრავლე.",
  "=D(f) = ℝ",
  "ფუნქციის მნიშვნელობათა სიმრავლეა [−1; 1] შუალედი.",
  "=E(f) = [−1; 1]",
  "ფუნქცია კენტია. *sin(−α) = −sin α*. შესაბამისად მისი გრაფიკი სიმეტრიულია O სათავის მიმართ.",
  "ფუნქციის ნულებია πn (n ∈ ℤ) სახის რიცხვები, როცა α = πn (n ∈ ℤ), მაშინ sin α = 0.",
  "ფუნქცია ზრდადია",
  "=[−π/2 + 2πn; π/2 + 2πn]　(n ∈ ℤ)"
 ],
 [
  "სინუსის თვისებები",
  "შუალედებში და იგი იზრდება −1-დან 1-მდე.",
  "ფუნქცია კლებადია",
  "=[π/2 + 2πn; 3π/2 + 2πn]　(n ∈ ℤ)",
  "შუალედებში და იგი მცირდება 1-დან −1-მდე.",
  "ფუნქციის უდიდესი მნიშვნელობაა 1, max = 1, რომელიც მიიღწევა α = π/2 + 2πn (n ∈ ℤ) წერტილებში.",
  "ფუნქციის უმცირესი მნიშვნელობაა −1, min = −1, რომელიც მიიღწევა α = −π/2 + 2πn (n ∈ ℤ) წერტილებში.",
  "შესაბამისად, ფუნქცია *ორმხრივ შემოსაზღვრულია.*",
  "ფუნქცია პერიოდულია 2π უმცირესი დადებითი პერიოდით.",
  "=sin α = sin(α + 2πn)　(n ∈ ℤ)",
  "y = sin α ფუნქციის გრაფიკს *სინუსოიდა* ეწოდება.",
  "სიმეტრიის გათვალისწინებით, ჯერ ავაგებთ მას [−π; π] შუალედში (2π პერიოდის სიგრძის შუალედში), ხოლო შემდეგ ავაგებთ მთელ განსაზღვრის არეზე მისი პერიოდულობის გათვალისწინებით."
 ],
 [
  "სინუსოიდა",
  "@sin 30",
  "+2) y = cos α ფუნქცია",
  "ფუნქციის განსაზღვრის არეა ნამდვილ რიცხვთა სიმრავლე.",
  "=D(f) = ℝ",
  "ფუნქციის მნიშვნელობათა სიმრავლეა [−1; 1] შუალედი.",
  "=E(f) = [−1; 1]",
  "ფუნქცია ლუწია. *cos(−α) = cos α*. შესაბამისად, მისი გრაფიკი სიმეტრიულია OY ღერძის მიმართ.",
  "ფუნქციის ნულებია π/2 + πn (n ∈ ℤ) სახის რიცხვები.",
  "=cos α = 0, როცა α = π/2 + πn　(n ∈ ℤ)",
  "ფუნქცია ზრდადია [−π + 2πn; 2πn] (n ∈ ℤ) შუალედებში…"
 ],
 [
  "კოსინუსის თვისებები და გრაფიკი",
  "და იგი იზრდება −1-დან 1-მდე.",
  "ფუნქცია კლებადია [2πn; π + 2πn] (n ∈ ℤ) შუალედებში და იგი მცირდება 1-დან −1-მდე.",
  "ფუნქციის უდიდესი მნიშვნელობაა 1, max = 1, რომელიც მიიღწევა α = 2πn (n ∈ ℤ) წერტილებში.",
  "ფუნქციის უმცირესი მნიშვნელობაა −1, min = −1, რომელიც მიიღწევა α = π + 2πn (n ∈ ℤ) წერტილებში.",
  "ამრიგად ფუნქცია *ორმხრივ შემოსაზღვრულია.*",
  "ფუნქცია პერიოდულია 2π უმცირესი დადებითი პერიოდით.",
  "=cos α = cos(α + 2πn)　(n ∈ ℤ)",
  "y = cos α ფუნქციის გრაფიკს *კოსინუსოიდა* ეწოდება. სიმეტრიის გათვალისწინებით, ჯერ ავაგებთ მას [−π; π] შუალედში (2π), ხოლო შემდეგ ავაგებთ მთელ განსაზღვრის არეზე მისი პერიოდულობის გათვალისწინებით.",
  "@cos 0"
 ],
 [
  "3) y = tg α ფუნქცია",
  "ფუნქციის განსაზღვრის არეა ნამდვილ რიცხვთა სიმრავლე, გარდა π/2 + πn (n ∈ ℤ) სახის რიცხვებისა.",
  "=α ∈ ℝ, α ≠ π/2 + πn　(n ∈ ℤ)",
  "ფუნქციის მნიშვნელობათა სიმრავლეა ნამდვილ რიცხვთა სიმრავლე.",
  "=E(f) = ℝ",
  "ფუნქცია კენტია. *tg(−α) = −tg α.* შესაბამისად, მისი გრაფიკი სიმეტრიულია O სათავის მიმართ.",
  "ფუნქციის ნულებია πn (n ∈ ℤ) რიცხვები.",
  "=tg α = 0, როცა α = πn　(n ∈ ℤ)",
  "ფუნქცია ზრდადია (−π/2 + πn; π/2 + πn) (n ∈ ℤ) შუალედებში და იგი იზრდება −∞-დან +∞-მდე.",
  "ფუნქციას კლებადობის შუალედი არ გააჩნია.",
  "ფუნქციას არ გააჩნია ექსტრემუმები (max და min). ანუ ფუნქცია ორმხრივ შემოუსაზღვრელია.",
  "ფუნქცია პერიოდულია π უმცირესი დადებითი პერიოდით.",
  "=tg α = tg(α + πn)　(n ∈ ℤ)"
 ],
 [
  "ტანგენსოიდა",
  "y = tg α ფუნქციის გრაფიკს *ტანგენსოიდა* ეწოდება.",
  "მის ასაგებად, ჯერ ავაგებთ (−π/2; π/2) შუალედზე მას, შემდეგ ავაგებთ მთელ განსაზღვრის არეზე მისი პერიოდულობის გათვალისწინებით.",
  "რადგან y = tg α ფუნქცია არ განისაზღვრება α = π/2 + πn (n ∈ ℤ) სახის რიცხვებზე, ამიტომ x = π/2 + πn (n ∈ ℤ) წრფეებს, რომლებიც წარმოადგენენ OY ღერძის პარალელურ წრფეებს, *ტანგენსოიდის ღერძებს* უწოდებენ. შესაბამისად, ტანგენსოიდა ასიმპტოტურად უახლოვდება მოცემულ წრფეებს, მაგრამ არ კვეთს მათ.",
  "@tg 45"
 ],
 [
  "ნამდვილი რიცხვის არკსინუსი, არკკოსინუსი და არკტანგენსი",
  "−1 ≤ a ≤ 1 ნამდვილი რიცხვის *არკსინუსი* ეწოდება ისეთ α კუთხეს [−π/2; π/2] შუალედიდან, რომლის სინუსიც a რიცხვის ტოლია.",
  "a რიცხვის არკსინუსი აღინიშნება arcsin a სიმბოლოთი.",
  "=arcsin a ∈ [−π/2; π/2] და a ∈ [−1; 1]",
  "შესაბამისად, თუ arcsin a = α, მაშინ α ∈ [−π/2; π/2] და −1 ≤ a ≤ 1 (|a| ≤ 1).",
  "მაგალითად",
  "=arcsin {1;2} = 30°, რადგან sin 30° = {1;2}",
  "არკსინუსისათვის სამართლიანია ტოლობა",
  "=sin(arcsin a) = a",
  "მაგ.",
  "=sin(arcsin {1;2}) = sin 30° = {1;2}",
  "არკსინუსი *კენტია.*",
  "=arcsin(−a) = −arcsin a　(|a| ≤ 1)",
  "მაგალითად",
  "=arcsin(−{√3;2}) = −arcsin({√3;2}) = −60°"
 ],
 [
  "არკკოსინუსი",
  "−1 ≤ a ≤ 1 ნამდვილი რიცხვის *არკკოსინუსი* ეწოდება ისეთ α კუთხეს [0; π] შუალედიდან, რომლის კოსინუსიც a რიცხვის ტოლია.",
  "a რიცხვის არკკოსინუსი აღინიშნება arccos a სიმბოლოთი.",
  "=arccos a ∈ [0; π] და a ∈ [−1; 1]",
  "ანუ თუ arccos a = α, მაშინ α ∈ [0; π] და −1 ≤ a ≤ 1 (|a| ≤ 1).",
  "მაგალითად",
  "=arccos {1;2} = 60°, რადგან cos 60° = {1;2}",
  "არკკოსინუსისათვის სამართლიანია შემდეგი იგივეობა",
  "=cos(arccos a) = a　(|a| ≤ 1)",
  "მაგალითად",
  "=cos(arccos {1;2}) = cos 60° = {1;2}",
  "არკკოსინუსი *არც ლუწია, არც კენტი.*",
  "=arccos(−a) = π − arccos a　(|a| ≤ 1)",
  "მაგალითად",
  "=arccos(−{1;2}) = π − arccos {1;2} = π − {π;3} = {2π;3} = 120°"
 ],
 [
  "არკტანგენსი",
  "a ნებისმიერი ნამდვილი რიცხვის (a ∈ (−∞; +∞)) *არკტანგენსი* ეწოდება ისეთ α კუთხეს (−π/2; π/2) შუალედიდან, რომლის *ტანგენსიც* a რიცხვის ტოლია.",
  "a რიცხვის არკტანგენსი აღინიშნება arctg a სიმბოლოთი.",
  "=arctg a ∈ (−π/2; π/2) და a ∈ ℝ",
  "ანუ თუ arctg a = α, მაშინ α ∈ (−π/2; π/2) და a ∈ (−∞; +∞).",
  "მაგალითად",
  "=arctg √3 = 60°, რადგან tg 60° = √3",
  "არკტანგენსისათვის სამართლიანია ტოლობა",
  "=tg(arctg a) = a　(a ∈ ℝ)",
  "მაგალითად",
  "=tg(arctg √3) = tg 60° = √3",
  "არკტანგენსი *კენტია.*",
  "=arctg(−a) = −arctg a　(a ∈ ℝ)",
  "მაგალითად",
  "=arctg(−√3) = −arctg √3 = −60°"
 ]
];
const titles=['კუთხეები და გვერდები','ტრიგონომეტრიული თანაფარდობები','ურთიერთდამატებითი კუთხეები',...pages.map(p=>p[0])];
const key='gefre.trig43.page.'+(currentUser?.id||'guest');
let index=0;
try{let j=Number(localStorage.getItem(key));if(Number.isInteger(j)&&j>=0&&j<43)index=j}catch{}
const card=el(parent,'',open,'catalogItem');card.id='trigCard';
function refresh(){card.innerHTML='<span><b>ტრიგონომეტრია</b><small>თეორია · '+(index?index+1+' / ':'')+'43 სლაიდი</small></span>'+ico('next')}
refresh();
async function open(){
const d=document.createElement('dialog');d.id='trig';d.setAttribute('aria-label','ტრიგონომეტრია');document.body.append(d);
d.onclose=()=>d.remove();d.showModal();
const add=(p,s,f,c='')=>el(p,s,f,c);
const actor=currentUser?.id||'guest';
const allowed=()=>!!window.homeDemo||!!(isAdminUser&&currentUser?.id===actor);
const localKey='gefre.trig43.edits.1.'+(window.homeDemo?'demo':actor);
const publicKey='gefre.trig43.public.1.'+location.pathname;
function cleanText(obj){
 if(!obj||obj.format!=='gefre-trig-1'||!obj.text||typeof obj.text!=='object')throw Error('format');
 const v={};
 for(const [k,t] of Object.entries(obj.text)){
 if(!/^(?:[1-9]|[1-3]\d|4[0-3])\.(?:title|p\d{1,2})$/.test(k)||typeof t!=='string'||t.length>8000||k.endsWith('.title')&&!t.trim())throw Error('field');
 v[k]=t
 }
 return v
}
const encode=text=>JSON.stringify({format:'gefre-trig-1',text},null,2);
function readText(k){try{return cleanText(JSON.parse(localStorage.getItem(k)))}catch{return {}}}
const demo=!!window.homeDemo;
const remoteKey=publicKey+'.cloud';
let published=demo?{}:readText(publicKey),remote=demo?{}:readText(remoteKey),edits=allowed()?readText(localKey):{};
let revision=null;
const baseText=(id,source)=>remote[id]??published[id]??source;
const textAt=(id,source)=>(allowed()?edits[id]:undefined)??baseText(id,source);
const table=()=>sbClient.from('gefre_trig_text');
function accept(row){
 if(!Number.isInteger(row?.revision)||!row.content||Array.isArray(row.content))throw Error('format');
 remote=cleanText({format:'gefre-trig-1',text:row.content});revision=row.revision;
 try{localStorage.setItem(remoteKey,encode(remote))}catch{}
}
async function query(builder){
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),9000);
 try{const {data,error}=await builder.abortSignal(ac.signal).maybeSingle();if(error)throw error;return data}finally{clearTimeout(timer)}
}
async function fetchCloud(){
 if(demo)return;
 if(!sbClient&&window.supabase)connectAccount();
 if(!sbClient)throw Error('offline');
 accept(await query(table().select('revision,content').eq('id',1)))
}
async function legacy(){
 if(demo||location.protocol==='file:')return;
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),3500);
 try{
 const res=await fetch('./trig-text.json',{cache:'no-store',signal:ac.signal});
 if(res.ok){published=cleanText(await res.json());localStorage.setItem(publicKey,encode(published))}
 }catch{}finally{clearTimeout(timer)}
}
const downloaded=Promise.all([legacy(),fetchCloud().catch(()=>{})]);
function fields(a,i){
 let j=0;
 return Array.from(a.querySelectorAll('h1,h3,p,.thDef'),node=>{
 const title=node.tagName==='H1',id=(i+1)+'.'+(title?'title':'p'+j++);
 const copy=node.cloneNode(true);copy.querySelectorAll('.thEq').forEach(x=>x.remove());
 return {node,id,title,source:copy.textContent}
 })
}
function applyText(a,i){
 for(const {node,id,source} of fields(a,i)){
 const t=textAt(id,source);
 if(t===source)continue;
 const eq=node.querySelector('.thEq');
 const accents=[...node.querySelectorAll('em')].map(e=>e.textContent).filter(Boolean);
 node.replaceChildren();node.style.whiteSpace='pre-line';
 let offset=0;
 for(const word of accents){
 const pos=t.indexOf(word,offset);if(pos<0)continue;
 node.append(t.slice(offset,pos));const em=document.createElement('em');em.textContent=word;node.append(em);offset=pos+word.length
 }
 node.append(t.slice(offset));if(eq)node.append(eq);
 if(!t.trim()&&!eq)node.hidden=true;
 }
 if(allowed()){
 const bar=document.createElement('div');bar.className='teBar';
 add(bar,'✎  რედაქტირება',()=>editSlide(i),'teOpen');
 const note=document.createElement('small');
 const draft=Object.keys(edits).some(k=>k.startsWith((i+1)+'.'));
 note.textContent=demo?'დემო · ამ ბრაუზერში':draft?'ადგილობრივი მონახაზი':revision===null?'კავშირი ვერ დამყარდა':'Supabase · დაკავშირებულია';bar.append(note);
 a.prepend(bar)
 }
}
function editSlide(i){
 if(!allowed())return;
 const oldTop=d.scrollTop;
 const editor=document.createElement('dialog');editor.className='teDialog';editor.setAttribute('aria-label','ტექსტის რედაქტირება');
 editor.innerHTML='<header></header><main><small>'+(demo?'დემო · ცვლილებები მხოლოდ ამ ბრაუზერში ინახება.':'შენახვისას არჩეული გვერდების შესწორებები ყველასთვის გამოქვეყნდება.')+'</small><div class="teJump"></div><div class="teFields"></div></main><footer><span role="status"></span></footer>';
 document.body.append(editor);
 const head=editor.querySelector('header'),foot=editor.querySelector('footer'),status=foot.querySelector('span'),fieldsBox=editor.querySelector('.teFields'),jump=editor.querySelector('.teJump');
 const rows=[];
 const dirty=()=>rows.some(r=>r.input.value!==r.initial);
 const pending=()=>!demo&&rows.some(r=>Object.hasOwn(edits,r.id));
 function close(){if(busy)return;if(!dirty()||confirm('გახვიდე შენახვის გარეშე?'))editor.close()}
 editor.oncancel=e=>{e.preventDefault();close()};editor.onclose=()=>editor.remove();
 editor.onkeydown=e=>e.stopPropagation();
 add(head,'გაუქმება',close);
 const tag=document.createElement('strong');tag.textContent='გვ. '+(i+1);head.append(tag);
 const save=add(head,'შენახვა',commit,'teSave');
 function grow(t){t.style.height='auto';t.style.height=t.scrollHeight+4+'px'}
 function feedback(){status.textContent=dirty()?'ცვლილებები შესანახია':pending()?'მონახაზი მზადაა გამოსაქვეყნებლად':'რედაქტირება';save.disabled=!dirty()&&!pending()}
 for(const k of (i===42?[i]:[i,i+1])){
 const temp=document.createElement('article');paint(temp,k);
 const box=document.createElement('section');fieldsBox.append(box);
 box.innerHTML='<h2>გვერდი '+(k+1)+'</h2>';
 add(jump,(k===i?'მიმდინარე':'შემდეგი')+' · '+(k+1),()=>box.scrollIntoView({block:'start'}));
 let count=0;
 for(const r of fields(temp,k)){
 const label=document.createElement('label');box.append(label);
 const name=r.title?'სათაური':r.node.matches('h3')?'ქვესათაური':'ტექსტი '+(++count);
 const caption=document.createElement('span');caption.textContent=name;label.append(caption);
 const t=document.createElement('textarea');t.dataset.field=r.id;t.setAttribute('aria-label',(k+1)+' · '+name);t.maxLength=8000;t.rows=1;
 t.value=textAt(r.id,r.source);t.oninput=()=>{grow(t);feedback()};label.append(t);
 rows.push({...r,input:t,initial:t.value});
 }
 add(box,'ამ გვერდის საწყისი ტექსტი',()=>{
 if(!confirm('დააბრუნო მე-'+(k+1)+' გვერდის საწყისი ტექსტი? ცვლილება ძალაში შევა შენახვის შემდეგ.'))return;
 for(const r of rows)if(box.contains(r.input)){r.input.value=r.source;grow(r.input)}feedback()
 },'teReset')
 }
 let busy=false;
 async function commit(){
 if(busy)return;
 if(!allowed()){status.textContent='ადმინისტრატორის სესია დასრულდა';return}
 const changes={},next={...edits};
 editor.querySelectorAll('.teCompare').forEach(e=>e.remove());
 for(const r of rows){
 if(r.input.value===r.initial&&!Object.hasOwn(edits,r.id))continue;
 const t=r.input.value.trim();
 if(r.title&&!t){status.textContent='შეავსე სათაური';r.input.focus();return}
 if(t!==baseText(r.id,r.source)){changes[r.id]=t;next[r.id]=t}else delete next[r.id];
 }
 function keep(obj){
 try{
 if(encode(readText(localKey))!==encode(edits))return false;
 localStorage.setItem(localKey,encode(obj));edits=obj;return true
 }catch{return false}
 }
 function finish(msg){
 editor.close();theory(i);d.scrollTop=oldTop;
 const note=document.createElement('small');note.setAttribute('role','status');note.textContent=msg;d.querySelector('.teBar')?.after(note)
 }
 if(!keep(next)){status.textContent='მონახაზი ვერ შეინახა. შეამოწმე სხვა ფანჯარა ან ბრაუზერის მეხსიერება.';return}
 if(demo){finish('დემო · შენახულია მხოლოდ ამ ბრაუზერში');return}
 if(!Object.keys(changes).length){finish('ტექსტი უკვე ემთხვევა გამოქვეყნებულს.');return}
 busy=true;
 editor.querySelectorAll('button,textarea').forEach(b=>b.disabled=true);
 status.textContent='მიმდინარეობს გამოქვეყნება…';
 let conflict=false;
 try{
 const before={...remote};
 await fetchCloud();
 for(const id of Object.keys(changes)){
 if(before[id]!==remote[id]&&remote[id]!==changes[id])conflict=true
 }
 if(!allowed())throw Error('session');
 if(!conflict&&Object.keys(changes).some(id=>remote[id]!==changes[id])){
 const row=await query(table().update({content:{...remote,...changes}}).eq('id',1).eq('revision',revision).select('revision,content'));
 if(!row){conflict=true;await fetchCloud()}else accept(row)
 }
 if(conflict){
 for(const r of rows)if(Object.hasOwn(changes,r.id)){
 const info=document.createElement('small');info.className='teCompare';
 info.textContent='საიტზე ახლა წერია — '+baseText(r.id,r.source);r.input.after(info)
 }
 status.textContent='ტექსტი სხვაგან შეიცვალა. შეადარე ვერსიები. ხელახლა შენახვა შენს ტექსტს გამოაქვეყნებს.';return
 }
 const remaining={...next};for(const id in changes)delete remaining[id];
 const cleared=keep(remaining);
 finish(cleared?'✓ გამოქვეყნდა ყველასთვის':'გამოქვეყნდა. ადგილობრივი მონახაზი ცალკე დარჩა.')
 }catch{
 status.textContent='გამოქვეყნება ვერ დადასტურდა. მონახაზი ამ ბრაუზერშია. შეამოწმე კავშირი და Supabase, შემდეგ ისევ შეინახე.'
 }finally{
 busy=false;editor.querySelectorAll('button,textarea').forEach(b=>b.disabled=false)
 }
 }
 editor.showModal();for(const r of rows)grow(r.input);feedback();editor.scrollTop=0
}

function frame(label,back=true){
d.innerHTML='<main><header></header><article class="thSlide"></article></main>';
const h=d.querySelector('header');add(h,back?'‹ სარჩევი':'‹ დაბრუნება',()=>back?map():theory(index));
const title=document.createElement('strong');title.textContent=label;h.append(title);
add(h,'×',()=>d.close()).setAttribute('aria-label','დახურვა');
d.scrollTop=0;return d.querySelector('article')
}
function map(){
const a=frame('ტრიგონომეტრია',false);
titles.forEach((t,k)=>{let b=add(a,'',()=>theory(k),'thIndex');b.innerHTML='<span>'+String(k+1).padStart(2,'0')+'</span>'+esc(textAt((k+1)+'.title',t));if(k===index)b.setAttribute('aria-current','step')});
a.querySelector('[aria-current]').scrollIntoView({block:'center'})
}
d.onkeydown=e=>{e.stopPropagation();if(e.target.matches('input')||d.querySelector('.thIndex'))return;
if(e.key==='ArrowRight'&&index<42)theory(index+1);if(e.key==='ArrowLeft'&&index)theory(index-1)};
function navigate(a,i){
const bottom=a.querySelector('.thBottom');
if(i)add(bottom,'‹ წინა',()=>theory(i-1));
add(bottom,i===42?'სარჩევი':'შემდეგი →',()=>i===42?map():theory(i+1),'primary');
let x,y;
a.ontouchstart=e=>{x=e.target.closest('svg,button,input,label,table')||e.touches.length!==1?null:e.touches[0].clientX;y=e.touches[0].clientY};
a.ontouchend=e=>{if(x===null||e.touches.length)return;const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-y)){if(dx<0&&i<42)theory(i+1);if(dx>0&&i)theory(i-1)}};
}
function render(a,i){
const [title,...lines]=pages[i-3];
a.innerHTML='<h1>'+esc(title)+'</h1>';
for(const line of lines){
 if(line.startsWith('@')){let [kind,v]=line.slice(1).split(' ');diagram(a,kind,Number(v));continue}
 const math=line.startsWith('='),sub=line.startsWith('+');
 const block=document.createElement(math?'div':sub?'h3':'p');
 let s=esc(line.slice(math||sub?1:0)).replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\{([^;{}]+);([^{}]+)\}/g,'<span class="thFrac"><span>$1</span><span>$2</span></span>');
 if(math){block.className='eq30';s=s.split(' | ').map(x=>'<div>'+x+'</div>').join('')}
 block.innerHTML=s;a.append(block)
}
a.insertAdjacentHTML('beforeend','<div class="thBottom"></div>');navigate(a,i)
}
function diagram(a,kind,v){
const w=document.createElement('div');w.className='thLab art30';a.append(w);
if(kind==='table'){
 const rows=['რად 0 π/6 π/4 π/3 π/2 π 3π/2 2π','° 0° 30° 45° 60° 90° 180° 270° 360°','sin 0 ½ √2/2 √3/2 1 0 −1 0','cos 1 √3/2 √2/2 ½ 0 −1 0 1','tg 0 √3/3 1 √3 — 0 — 0','ctg — √3 1 √3/3 0 — 0 —'].map(r=>r.split(' '));
 w.innerHTML='<table>'+rows[0].map((_,j)=>'<tr>'+rows.map((r,k)=>'<td>'+r[j]+'</td>').join('')+'</tr>').join('')+'</table>';return
}
const gold='var(--gold-bright)',c='var(--sea)',grey='var(--muted)',pi=Math.PI,R=x=>x*pi/180;
const path=(s,color=grey,dash='')=>'<path d="'+s+'" stroke="'+color+'" stroke-width="1.8" stroke-dasharray="'+dash+'" fill="none"/>';
const line=(x,y,u,t,col,dash)=>path('M'+x+' '+y+'L'+u+' '+t,col,dash);
const label=(x,y,t,col='var(--text)')=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" fill="'+col+'">'+t+'</text>';
const dot=(x,y,col=gold,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>';
const graph=['sin','cos','tg'].includes(kind),tri=['triangle','roof','hyp'].includes(kind),proof=['proof','extend'].includes(kind),acute=tri||['acute','special'].includes(kind);
let min=graph?-360:proof?20:acute?15:kind==='turn'?-180:0,max=proof?50:acute?75:kind==='turn'||kind==='mirror'?180:360;
let sign=0;
if(kind==='sign'){
 const m=document.createElement('div');m.className='thModes';w.append(m);
 ['sin','cos','tg · ctg'].forEach((s,j)=>add(m,s,()=>{sign=j;draw()}))
}
w.insertAdjacentHTML('beforeend','<svg role="img" aria-label="'+esc(titles[index])+'" viewBox="0 0 340 250"></svg><div class="thNumbers"></div><input aria-label="კუთხე გრადუსებში" type="range" min="'+min+'" max="'+max+'" value="'+v+'">');
const svg=w.querySelector('svg'),out=w.querySelector('.thNumbers'),input=w.querySelector('input');
function set(n){input.value=Math.round(n);v=+input.value;draw()}
input.oninput=()=>set(input.value);
const fmt=n=>isFinite(n)?String(+n.toFixed(3)):'—';
function draw(){
const rad=R(v),u=Math.cos(rad),t=Math.sin(rad);
let s='',msg=v+'°',x=170+91*u,y=125-91*t;
if(graph){
const f=z=>kind==='sin'?Math.sin(R(z)):kind==='cos'?Math.cos(R(z)):Math.abs(Math.cos(R(z)))<1e-9?NaN:Math.tan(R(z));
const X=z=>170+z*.405,Y=z=>118-z*(kind==='tg'?35:74);
s=line(12,118,330,118)+line(170,5,170,233)+label(328,109,'α')+label(181,14,'y');
if(kind!=='tg')for(let j of [-1,1])s+=line(12,Y(j),328,Y(j),grey,'3 5')+label(182,Y(j)-6,j);
for(let j=-4;j<=4;j++){
 const xx=X(90*j);
 if(kind==='tg'&&j%2)s+=line(xx,9,xx,227,grey,'4 4');
 s+=label(xx,245,['−2π','−3π/2','−π','−π/2','0','π/2','π','3π/2','2π'][j+4])
}
let p='',pen=false;
for(let j=-385;j<=385;j++){const yy=Y(f(j));if(!(yy>=6&&yy<=228)){pen=false;continue}p+=(pen?'L':'M')+X(j).toFixed(2)+' '+yy.toFixed(2);pen=true}
s+=path(p,gold)+line(X(v),8,X(v),228,c,'3 4');if(Y(f(v))>5&&Y(f(v))<229)s+=dot(X(v),Y(f(v)),c);
msg='y = '+kind+' '+v+'° '+(isFinite(f(v))?'≈ '+fmt(f(v)):'· არ არსებობს')
}else if(proof){
const b=R(25),k=kind==='extend',scale=k?132:190,ax=32,ay=220,m=ax+scale*u*Math.cos(b),n=ay-scale*t*Math.cos(b),h=ax+scale*Math.cos(rad+b),l=ay-scale*Math.sin(rad+b),end=m+(n-l)*u/t;
s=line(ax,ay,m,ay,c)+line(m,ay,m,l,c)+line(ax,l,m,l,c)+line(ax,ay,ax,l,c)+line(ax,ay,h,l,gold)+line(h,l,m,n,gold)+line(ax,ay,m,n,gold)+label(ax-9,ay+13,'A')+label(m,ay+17,'B')+label(ax-9,l,'C')+label(h,l-9,'K')+label(m+9,l-4,'D')+label(m+13,n+6,'M')+label((ax+m)/2,239,'x',c)+label(m+12,(n+ay)/2+5,'y',c)+label((ax+h)/2,l-8,'e',c)+label((h+m)/2,l-8,'c',c)+label(m+11,(l+n)/2,'d',c)+label(ax+44,ay-10,'α')+label(ax+58*Math.cos(rad+b/2),ay-58*Math.sin(rad+b/2)+4,'β')+label((ax+h)/2-10,(ay+l)/2,'1')+label((ax+m)/2+20,(ay+n)/2+12,'cos β')+label((h+m)/2-15,(n+l)/2+16,'sin β');
s+=path('M'+(m-10)+' '+ay+'v-10h10')+path('M'+(ax+10)+' '+l+'v10h-10')+path('M'+(m-10)+' '+l+'v10h10')+path('M'+(m-10*u)+' '+(n+10*t)+'l'+(-10*t)+' '+(-10*u)+'l'+(10*u)+' '+(-10*t),gold);
if(k)s+=line(m,l,end,l,c,'5 3')+line(m,n,end,l,gold)+label(end+9,l,'N')+label(end-23,l+12,'α');
msg='α = '+v+'°　 β = 25°　 α + β = '+(v+25)+'°'
}else if(tri){
let roof=kind==='roof',hyp=kind==='hyp',bx=roof?283:57+212*u,by=roof?205:205-182*t,dx=roof?57+226*u*u:bx,dy=roof?205-226*u*t:205;
if(!roof){bx=57+186*u;dx=bx;by=205-186*t}
s=line(57,205,bx,by,gold)+line(bx,by,dx,dy,c)+line(dx,dy,57,205)+label(44,218,'A')+label(bx+11,by+(roof?16:-6),'B')+label(dx,dy+(roof?-10:20),'C')+label((57+bx)/2,(205+by)/2+(roof?22:-14),hyp?'h':'c',gold)+label((dx+bx)/2+15,(dy+by)/2,hyp?'b':'a',c)+label((dx+57)/2-8,(dy+205)/2+(roof?-8:20),hyp?'a':'b')+label(86,200,'α');
msg+='　 β = '+(90-v)+'°'
}else{
 s='<circle cx="170" cy="125" r="91" fill="none" stroke="'+grey+'" stroke-width="1.6"/>'+line(39,125,303,125)+line(170,12,170,236)+label(315,130,'x')+label(182,14,'y')+label(159,142,'O');
 const axis=kind==='axes',quad=kind==='quad',signs=kind==='sign';
 s+=label(286,114,axis?'(1; 0)':quad?'0°':'1')+label(137,24,axis?'(0; 1)':quad?'90°':'1')+label(54,114,axis?'(−1; 0)':quad?'180°':'−1')+label(163,239,axis?'(0; −1)':quad?'270°':'−1');
 if(quad||signs)[[215,82],[125,82],[125,174],[215,174]].forEach(([a,b],j)=>s+=label(a,b,signs?['++−−','+−−+','+−+−'][sign][j]:['I','II','III','IV'][j],gold));
 if(signs)w.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===sign));
 if(kind==='turn'||kind==='mirror'){const angle=kind==='turn'?(v<0?30:-60):-v,xx=170+91*Math.cos(R(angle)),yy=125-91*Math.sin(R(angle));s+=line(170,125,xx,yy,c)+dot(xx,yy,c)+label(xx+12,yy+14,kind==='turn'?(v<0?'A₁':'A₂'):'A₋α',c)}
 if(['acute','point','special','mirror'].includes(kind))s+=line(x,125,x,y,c)+line(170,125,x,125,gold)+label((170+x)/2,144,'x',gold)+label(x+12,(125+y)/2,'y',c)+(acute?label(x,143,'B'):'');
 if(['arc','turn'].includes(kind)&&v){let p='M261 125';for(let j=1;j<=90;j++)p+='L'+(170+91*Math.cos(rad*j/90))+' '+(125-91*Math.sin(rad*j/90));s+=path(p,gold)}
 s+=line(170,125,x,y,gold)+dot(x,y);
 if(acute)s+=path('M'+(x-7)+' 125v-7h7',grey)+label(170+54*Math.cos(rad/2),129-54*Math.sin(rad/2),kind==='special'?v+'°':'α',gold);
 if(kind==='point')s+=label(267,145,'P₀');
 if(kind==='turn')s+=label(272,145,'A');
 if(!quad&&!axis&&!signs)s+=label(x+(u>0?13:-13),y+(t>=0?-8:17),({point:'Pₜ',turn:v<0?'A₂':'A₁',acute:'A₁',mirror:'Aα',unit:'R',arc:''})[kind]??'A');
 if(kind==='unit')msg='R = 1';
 else if(kind==='arc'||quad){const gcd=(a,b)=>b?gcd(b,a%b):a,g=gcd(v,180);msg+=' = '+(!v?'0':(v===g?'':v/g)+'π'+(g===180?'':'/'+180/g))+' რად'}
 else if(signs)msg+='　'+['sin','cos','tg'][sign]+' α ≈ '+fmt(sign===0?t:sign===1?u:Math.abs(u)<1e-9?NaN:t/u)+(sign===2?'　ctg α ≈ '+fmt(Math.abs(t)<1e-9?NaN:u/t):'');
 else if(kind!=='turn')msg+='　 ('+fmt(u)+'; '+fmt(t)+')'
}
svg.innerHTML=s;out.textContent=msg
}
function drag(e){
const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
let n=Math.atan2(125-p.y,p.x-170)*180/pi;
if(graph)n=(p.x-170)/.405;
else if(tri||proof)n=Math.atan2((proof?220:205)-p.y,p.x-(proof?32:57))*180/pi;
else if(n<0&&min===0&&!acute&&kind!=='mirror')n+=360;
set(n)
}
svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);drag(e)};
svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))drag(e)};draw()
}
const captions=['კუთხეები და გვერდები','ტრიგონომეტრიული თანაფარდობები','ურთიერთდამატებითი კუთხეები'];
let height=6,ratioIndex=0;
function theory(i){
const a=frame('თეორია · '+(i+1)+' / 43',true);
index=i;try{localStorage.setItem(key,i)}catch{}refresh();paint(a,i);applyText(a,i);attachWhy(a,i)
}
function paint(a,i){
if(i>=3)return render(a,i);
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
navigate(a,i);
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

d.innerHTML='<main><article>იტვირთება…</article></main>';
await downloaded;
if(d.open)theory(index)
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
  if(next==='main'&&isNationalRoute(path)){nationalScreen(body,path);return}
  const q=searchable(search.value);
  if(q){
   const found=list.map(l=>searchLesson(l,q)).filter(Boolean).sort((a,b)=>a.rank-b.rank);
   const trigHit=['ტრიგონომეტრია','სინუსი','კოსინუსი','ტანგენსი','რადიანი','წრეწირი','კოტანგენსი','არკსინუსი','არკკოსინუსი','გრადუსი'].some(t=>t.includes(q));
   if(trigHit)trigCard(body);
   const nationalHits=next==='main'&&!path.length?nationalTopics.filter(t=>nationalMatch(t,q)||searchable('ეროვნულები').includes(q)):[];
   if(nationalHits.length){
    section('ეროვნულები · '+nationalHits.length+' საკითხი');
    for(const t of nationalHits.slice(0,10))item(t.title,t.section+' · ეროვნულები',()=>openNational(t));
    if(nationalHits.length>10)item('ყველა საგამოცდო საკითხი','ეროვნულები',()=>openNational());
   }
   if(found.length||!nationalHits.length)section(found.length?'ნაპოვნია · '+found.length:trigHit?'ტრიგონომეტრიის კურსი':'თემა ვერ მოიძებნა');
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
  if(path.length===2&&labelOf(path[1])==='მათემატიკა'){nationalCard(grid);trigCard(grid)}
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
  if(!savedOnly&&(!selected||selected==='მათემატიკა'))el(row,'მათემატიკა › ეროვნულები',()=>{panel.close();openNational()});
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
