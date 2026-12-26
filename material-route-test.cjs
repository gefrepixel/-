const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('check.cjs','utf8').split("vm.runInContext(fs.readFileSync('lessons.js'")[0];
eval(src+`
Element.prototype.setAttribute=function(k,v){this[k]=String(v)};
Element.prototype.replaceChildren=function(...items){this.children=items};
Object.defineProperty(Element.prototype,'innerHTML',{set(s){this.html=s},get(){return this.html||''},configurable:true});
ctx.requestAnimationFrame=f=>f();
ctx.console=console;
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
const generic={...demo,id:'new',path:['ზუსტი მეცნიერებები','მათემატიკა','ახალი'],number:''};
openStructured(generic,'b');assert.deepEqual(callbacks.at(-1),{v:'material',p:['new','b']});
showHome=oldShowHome;
console.log('PASS • imported 1.3 renders in the original subsection, exact national and generic destinations, legacy 1.1/1.2 protected');
*/
