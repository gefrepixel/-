const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('lessons.js','utf8');
const start=source.indexOf('// Full theory, sets: 1.2. History.'),end=source.indexOf('// Full theory chapter:',start);
assert.ok(start>=0&&end>start);
const events={},attributes=Array.from({length:6},()=>({}));
const buttons=attributes.map((r,i)=>({dataset:{row:String(i)},setAttribute:(k,v)=>r[k]=v}));
const buttonGroup={addEventListener:(name,f)=>events[name]=f,querySelectorAll:()=>buttons};
const comparison={innerHTML:''};
let focused=false,scrolled=false;
const summary={focus:()=>focused=true,scrollIntoView:()=>scrolled=true};
const detail={open:true,querySelector:()=>summary};
const close={addEventListener:(name,f)=>events.close=f};
const article={setAttribute(){},querySelector(s){return ({'.shCompareButtons':buttonGroup,'.shCompare':comparison,'.shCloseProof':close,'.shProof':detail})[s]}};
const ctx=vm.createContext({document:{createElement:()=>article}});
vm.runInContext(source.slice(start,end),ctx);
ctx.renderSetsHistoryLesson({append:()=>{}});
const html=article.innerHTML;
assert.equal((html.match(/class="snCard"/g)||[]).length,11);
for(const title of ['გალილეო გალილეი','ბერნარდ ბოლცანო','გეორგ კანტორი','ბერტრან რასელი','ერნსტ ცერმელო','მტკიცების დახურვა','გამოყენებული წყაროები','დიაგონალური მეთოდი'])assert.ok(html.includes(title),title);
assert.ok(html.includes('0.121221…'));
assert.ok(html.includes('<details class="shDisclosure shProof">'));
assert.ok(html.includes('<details class="shDisclosure shSources">'));
assert.equal((html.match(/<img src="data:image\/webp;base64,/g)||[]).length,6);
for(const m of html.matchAll(/<img src="data:image\/webp;base64,([^"]+)"/g)){
 const decoded=Buffer.from(m[1],'base64');
 assert.equal(decoded.subarray(0,4).toString(),'RIFF');
 assert.equal(decoded.subarray(8,12).toString(),'WEBP');
}
const before=['3','1','7','1','1','3'],after=['1','2','1','2','2','1'];
for(let i=0;i<6;i++){
 const b=buttons[i];events.click({target:{closest:()=>b}});
 assert.equal(attributes.filter(x=>x['aria-pressed']==='true').length,1);
 assert.equal(attributes[i]['aria-pressed'],'true');
 assert.ok(comparison.innerHTML.includes(before[i]+' ≠ '+after[i]),i);
 assert.equal((comparison.innerHTML.match(/shGuaranteed/g)||[]).length,2);
 assert.ok(comparison.innerHTML.includes('№'+(i+1)));
}
events.close();assert.equal(detail.open,false);assert.ok(focused&&scrolled);
assert.ok(source.includes("title:'სიმრავლეთა თეორიის წარმოშობა',render:renderSetsHistoryLesson"));
assert.ok(source.includes("select,a,label,summary,[contenteditable]"));
console.log('PASS • 1.2 full history, portraits and original paper embedded, closed proof/sources, all six comparisons, close button, reader integration.');
