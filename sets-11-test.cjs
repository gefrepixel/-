const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),crypto=require('crypto');
const source=fs.readFileSync('lessons.js','utf8');
const start=source.indexOf('// Full theory, sets: 1.1'),end=source.indexOf('function openNational(',start);
assert.ok(start>=0&&end>start);
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.atts={};this.style={setProperty(k,v){this[k]=v}};this.events={};this.hidden=false;this.scrollTop=0}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 setAttribute(k,v){this.atts[k]=v}
 addEventListener(k,f){this.events[k]=f}
 removeEventListener(k,f){if(this.events[k]===f)delete this.events[k]}
 querySelector(s){return this.select?.[s]}
 getBoundingClientRect(){return {top:0}}
}
const slider=new Node('input'),swatch=new Node('div');slider.value='48';
const storage=new Map(),map=new Map();
const ctx=vm.createContext({currentUser:null,nationalStudyMaterials:map,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{createElement(tag){const node=new Node(tag);if(tag==='article')node.select={'.snRange':slider,'.snSwatch':swatch};return node}},
 el(parent,label,fn,cls){const b=new Node('button');b.textContent=label;b.onclick=fn;b.className=cls;parent.append(b);return b}
});
vm.runInContext(source.slice(start,end),ctx);
const walk=(n,cls)=>[...(n.className?.split(' ').includes(cls)?[n]:[]),...n.children.flatMap(c=>walk(c,cls))];
function mount(){
 const material=new Node('div'),scroller=new Node('div');scroller.append(material);
 ctx.renderSetsTheory(material,scroller);
 const root=walk(material,'setsReader')[0];
 root.getBoundingClientRect=()=>({top:400-scroller.scrollTop});
 const rail=walk(material,'snQuickRail')[0],chips=walk(material,'snQuickChip'),prev=walk(material,'snQuickPrev')[0],next=walk(material,'snQuickNext')[0];
 rail.clientWidth=180;chips.forEach((c,i)=>{c.offsetLeft=i*120;c.offsetWidth=115});
 const panel=walk(material,'snReadingPanel')[0];
 assert.equal(chips.length,5);assert.equal(walk(material,'snReadingPanel').length,1);
 assert.equal(root.children.length,3);assert.equal(root.children[0].className,'snQuickNav');assert.equal(root.children[1],panel);
 assert.equal(walk(material,'snSubchapterButton').length,0);
 const bottomPrev=walk(material,'snReadingPrev')[0],bottomNext=walk(material,'snReadingNext')[0];
 return {material,scroller,root,rail,chips,prev,next,bottomPrev,bottomNext,panel};
}
const names=['სიმრავლის საჭიროება','სიმრავლეთა თეორიის წარმოშობა','სიმრავლის განმარტება','სიმრავლე და მისი ელემენტები','კუთვნილება და არაკუთვნილება'];
const open=(v,i)=>{
 assert.deepEqual(v.chips.map(b=>b.atts['aria-pressed']),v.chips.map((_,j)=>String(j===i)));
 assert.equal(v.panel.children[0].textContent,'1.'+(i+1)+'. '+names[i]);
 assert.equal(v.prev.disabled,i===0);assert.equal(v.next.disabled,i===4);
 assert.equal(v.bottomPrev.disabled,i===0);assert.equal(v.bottomNext.disabled,i===4);
 assert.equal(v.panel.children.length,2);
 assert.equal(walk(v.panel,'nationalEmpty').length,i<=1?0:1);
};
let v=mount();open(v,0);
v.bottomPrev.onclick();open(v,0);v.bottomNext.onclick();open(v,1);v.bottomPrev.onclick();open(v,0);
const wrap=walk(v.material,'setsNeedLesson')[0];
v.chips.forEach(c=>assert.equal(c.atts['aria-controls'],v.panel.id));
v.scroller.scrollTop=850;v.scroller.events.scroll();
v.next.onclick();open(v,1);assert.equal(v.scroller.scrollTop,400);
v.prev.onclick();open(v,0);
v.chips[3].onclick();open(v,3);assert.ok(v.rail.scrollLeft>0);
v.chips[3].onclick();open(v,3);
v.next.onclick();open(v,4);v.next.onclick();open(v,4);v.prev.onclick();open(v,3);
const touch=(panel,dx,dy,{interactive=false,cancel=false,verticalFirst=false,multi=false}={})=>{
 const x=200,y=150;
 panel.events.touchstart({touches:multi?[{clientX:x,clientY:y},{clientX:x+10,clientY:y}]:[{clientX:x,clientY:y}],target:{closest:()=>interactive?{}:null}});
 if(verticalFirst)panel.events.touchmove({touches:[{clientX:x+1,clientY:y+30}]});
 if(cancel)panel.events.touchcancel();
 panel.events.touchend({touches:[],changedTouches:[{clientX:x+dx,clientY:y+dy}]});
};
v.bottomNext.onclick();open(v,4);v.bottomNext.onclick();open(v,4);touch(v.panel,-110,5);open(v,4);
touch(v.panel,110,5);open(v,3);
touch(v.panel,-10,180);open(v,3);
touch(v.panel,-120,85);open(v,3);
touch(v.panel,-150,0,{interactive:true});open(v,3);
touch(v.panel,-150,0,{cancel:true});open(v,3);
touch(v.panel,-150,0,{verticalFirst:true});open(v,3);
touch(v.panel,-150,0,{multi:true});open(v,3);
v.chips[0].onclick();open(v,0);touch(v.panel,120,0);open(v,0);
v.bottomNext.onclick();open(v,1);touch(v.panel,-120,0);open(v,2);touch(v.panel,120,0);open(v,1);
v.chips[0].onclick();open(v,0);
assert.equal(walk(v.panel,'setsNeedLesson')[0],wrap);
v.scroller.scrollTop=1773;v.scroller.events.scroll();
const guestKey='gefre.sets.full.reader.v1.guest';
assert.deepEqual(JSON.parse(storage.get(guestKey)),{subsection:'1.1',top:1773});
ctx.closeSetsReader();assert.equal(v.scroller.events.scroll,undefined);
v=mount();open(v,0);assert.equal(v.scroller.scrollTop,1773);
v.chips[3].onclick();open(v,3);v.scroller.scrollTop=470;
ctx.closeSetsReader();
v=mount();open(v,3);assert.equal(v.scroller.scrollTop,470);
ctx.closeSetsReader();ctx.currentUser={id:'account-2'};
v=mount();open(v,0);assert.equal(v.scroller.scrollTop,0);
v.chips[2].onclick();open(v,2);ctx.closeSetsReader();
ctx.currentUser=null;v=mount();open(v,3);assert.equal(v.scroller.scrollTop,470);
ctx.closeSetsReader();
storage.set(guestKey,JSON.stringify({subsection:'1.99',top:7000}));
v=mount();open(v,0);assert.equal(v.scroller.scrollTop,0);
ctx.closeSetsReader();
const html=wrap.innerHTML;
assert.equal((html.match(/class="snCard"/g)||[]).length,3);
assert.equal((html.match(/class="snPhoto snPhoto[0-5]"/g)||[]).length,3);
assert.equal((html.match(/class="snPlantPhoto"/g)||[]).length,3);
assert.equal((html.match(/<input/g)||[]).length,0);
assert.ok(html.includes('დასახელება და განზოგადება'));
assert.ok(html.includes('აზროვნება, საუბარი და შესწავლა'));
assert.ok(html.includes('თუმცა ობიექტების გაერთიანება მხოლოდ მათ შორის არსებული მსგავსებით არ შემოიფარგლება.'));
assert.ok(!html.includes('მათემატიკური სიზუსტის საჭიროება'));
const plantImages=[...html.matchAll(/class="snPlantPhoto" src="data:image\/webp;base64,([^"]+)"/g)].map(x=>Buffer.from(x[1],'base64'));assert.equal(plantImages.length,3);assert.equal(new Set(plantImages.map(b=>crypto.createHash('sha256').update(b).digest('hex'))).size,3);
assert.ok(!/type="radio"|type="checkbox"|src="gefre-sets-|snCarousel|snSlideNav|snFooter/.test(html));
const hero=html.match(/src="data:image\/png;base64,([^"]+)"/)[1];
assert.equal(crypto.createHash('sha256').update(Buffer.from(hero,'base64')).digest('hex'),'b8bf8ace1a3f8a6584ff61ed8b4de6b7cc03c2e4564e325999c62918423f6a0c');
const plants=wrap.style['--sn-botanical-image'].match(/data:image\/webp;base64,([^"]+)/)[1];
assert.ok(Buffer.from(plants,'base64').subarray(8,12).toString()==='WEBP');
const supplement=new Node('div');ctx.renderSetsNeedSupplement(supplement);assert.ok(supplement.children[0].innerHTML.includes('მათემატიკური სიზუსტის საჭიროება'));
for(const [value,expect] of [[0,'rgb(255,130,205)'],[24,'rgb(255,55,125)'],[43,'rgb(255,0,0)'],[70,'rgb(255,135,0)'],[100,'rgb(255,245,0)']]){slider.value=String(value);slider.events.input();assert.equal(swatch.style.backgroundColor,expect)}
const css=fs.readFileSync('style.css','utf8');
assert.ok(!css.includes('.snCarousel'));assert.ok(!css.includes('.snSubchapterButton'));
assert.ok(css.includes('background-image:var(--sn-botanical-image)'));
assert.ok(fs.readFileSync('sw.js','utf8').includes('shell-academy-1.1'));
assert.ok(css.includes('.snQuickNav{position:sticky;top:0'));assert.ok(css.includes('.snQuickRail{position:relative;display:flex;min-width:0;gap:6px;overflow-x:auto'));
console.log('PASS • bottom arrows and subsequent swipes, single direct reading panel, initial 1.1, navigation, horizontal gesture filtering, scroll reset/resume, stored subsection, account isolation, cleanup, exact original PNG and color preview');
