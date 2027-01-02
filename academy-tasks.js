/* Exercises are referenced, never copied into a second catalogue. */
(function(g){
'use strict';
const lines=s=>String(s.task||'').split('\n').map(x=>x.trim()).filter(Boolean);
const normalize=x=>String(x).trim().normalize().toLowerCase().replace(/\s/g,'').replace('−','-').replace(',','.');
function legacy(s){const type=s.type;if(!['quiz','input','blank','match','order','spot'].includes(type))return null;return {kind:type==='quiz'?'choice':type==='blank'?'input':type,text:s.title||'',detail:'',options:s.answers||[],correct:s.key,accepted:lines(s),solution:s.text||s.explain||s.explanation||'',src:s.src,alt:s.alt};}
function block(b){return b.type==='exercise'?{...b}:null}
const el=(p,tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;p.append(n);return n};
function render(t,parent){const box=el(parent,'section',undefined,'v22Exercise'),prompt=el(box,'p',t.text,'v22Question');if(t.detail)el(box,'p',t.detail,'v22QuestionDetail');const area=el(box,'div',undefined,'v22ExerciseControls'),out=el(box,'p','','v22Answer');out.setAttribute('role','status');
 const button=(s,fn,p=area)=>{const b=el(p,'button',s,'gcBtn');b.type='button';b.onclick=fn;return b};
 function check(ok){out.textContent=ok?'სწორია!':'კიდევ სცადე.';out.dataset.correct=String(ok);if(ok&&t.solution)out.textContent+=' '+t.solution}
 if(t.src){const img=el(box,'img',undefined,'gcImage');img.src=t.src;img.alt=t.alt||'ამოცანის ილუსტრაცია';box.insertBefore(img,area);if(t.kind==='spot'){const [x,y,r]=String(t.accepted?.[0]).split(',').map(Number);img.onclick=e=>{const d=img.getBoundingClientRect();check(Math.hypot(100*(e.clientX-d.left)/d.width-x,100*(e.clientY-d.top)/d.height-y)<=r)};el(area,'p','მონიშნე შესაბამისი ადგილი სურათზე.')}}
 if(t.kind==='choice'){(t.options||[]).forEach((x,i)=>button(x,()=>check(i===t.correct)))}
 else if(t.kind==='input'){const input=el(area,'input');input.placeholder='ჩაწერე პასუხი';input.setAttribute('aria-label','პასუხი');const submit=()=>{if(input.value.trim())check((t.accepted||[]).some(a=>normalize(a)===normalize(input.value)))};button('შემოწმება',submit);input.onkeydown=e=>{if(e.key==='Enter')submit()}}
 else if(t.kind==='match'){const pairs=(t.accepted||[]).map(x=>x.split('=').map(s=>s.trim()));const values=[...new Set(pairs.map(p=>p[1]))].sort();const fields=pairs.map(([a])=>{const l=el(area,'label',a),s=el(l,'select');el(s,'option','აირჩიე').value='';values.forEach(v=>el(s,'option',v).value=v);return s});button('შემოწმება',()=>{if(fields.every(f=>f.value))check(fields.every((f,i)=>f.value===pairs[i][1]))})}
 else if(t.kind==='order'){const chosen=[],all=t.accepted||[];function draw(){area.replaceChildren();el(area,'p',chosen.map(i=>all[i]).join(' → ')||'აირჩიე სწორი თანმიმდევრობა');all.map((x,i)=>({x,i})).sort((a,b)=>a.x.localeCompare(b.x)).filter(x=>!chosen.includes(x.i)).forEach(({x,i})=>button(x,()=>{chosen.push(i);draw()}));if(chosen.length===all.length)button('შემოწმება',()=>check(chosen.every((v,i)=>v===i)));button('თავიდან',()=>{chosen.length=0;out.textContent='';draw()})}draw()}
 else if(t.kind==='open'){const input=el(area,'textarea');input.placeholder='შენი პასუხი';input.setAttribute('aria-label','შენი პასუხი');if(t.solution)button('ამოხსნის ნახვა',()=>{out.textContent=t.solution;delete out.dataset.correct});else el(area,'small','ღია ამოცანა — ავტომატური შეფასების გარეშე.')}
 return {box,prompt};
}
g.GeFReTasks={legacy,block,render,normalize};if(typeof module!=='undefined')module.exports=g.GeFReTasks;
})(typeof window!=='undefined'?window:globalThis);
