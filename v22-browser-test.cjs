const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('PAGE ERROR',e.message)});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});await p.locator('#lobby .tiles .tile').first().waitFor();
 await p.evaluate(()=>document.documentElement.dataset.theme='light');
 await p.screenshot({path:'/tmp/gefre22-light.png'});
 assert(Number.parseFloat(await p.locator('#lobby .tiles').evaluate(e=>getComputedStyle(e).rowGap))>=12);
 await p.locator('#dock [data-go=stream]').click();
 await p.locator('.v22StreamConfig').waitFor();
 await p.getByRole('button',{name:'ამოცანები',exact:true}).click();
 await p.locator('.v22Exercise').waitFor();console.log('all tasks',await p.locator('.v22StreamCount').innerText());
 await p.getByRole('button',{name:'კატეგორიების მიხედვით',exact:true}).click();
 await p.locator('select[aria-label="სტრიმის კატეგორია"]').waitFor();
 const opts=await p.locator('select[aria-label="სტრიმის კატეგორია"] option').evaluateAll(els=>els.map(e=>({v:e.value,t:e.textContent})));
 const alg=opts.find(x=>x.t==='ზუსტი მეცნიერებები › მათემატიკა › ალგებრა');assert(alg);
 await p.locator('select[aria-label="სტრიმის კატეგორია"]').selectOption(alg.v);
 await p.locator('.v22Exercise').waitFor();const count=await p.locator('.v22StreamCount').innerText();console.log('algebra',count);
 assert(count.includes('ალგებრა'));assert((await p.locator('.gcPostPath').innerText()).includes('ალგებრა'));
 if(await p.locator('.gcStreamNav .gcFeedNext').isEnabled()){await p.keyboard.press('ArrowRight');await p.waitForTimeout(100);assert((await p.locator('.gcPostPath').innerText()).includes('ალგებრა'))}
 await p.screenshot({path:'/tmp/gefre22-stream.png'});
 const empty=opts.find(x=>x.t==='უცხო ენები › ესპანური');assert(empty);
 await p.locator('select[aria-label="სტრიმის კატეგორია"]').selectOption(empty.v);
 await p.locator('.gcSentinel').waitFor();assert((await p.locator('.v22StreamCount').innerText()).startsWith('0 '));assert.equal(await p.locator('.gcPost').count(),0);
 await p.locator('select[aria-label="სტრიმის კატეგორია"]').selectOption(alg.v);await p.locator('.gcPost').waitFor();await p.locator('.gcTopicLink').click();
 await p.locator('#mainApp:not([inert])').waitFor();assert.equal(await p.locator('#mainApp .category-row').isVisible(),false);assert.equal(await p.locator('#mainApp #categoryPad').isVisible(),false);
 await p.screenshot({path:'/tmp/gefre22-legacy.png'});
 await p.locator('#dock [data-go=catalogue]').click();await p.locator('#v21Catalogue[open]').waitFor();assert(await p.locator('.v22TreeRow').count()>0);await p.screenshot({path:'/tmp/gefre22-toc.png'});
 await p.locator('.v21CatalogueClose').click();
 await p.setViewportSize({width:1366,height:768});await p.locator('#dock [data-go=main]').click();await p.screenshot({path:'/tmp/gefre22-desktop.png'});
 assert.deepEqual(errors,[]);console.log('PASS v2.2 browser: category scoping, empty category, exercise stream, legacy ribbon removal, catalogue and mobile/desktop');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
