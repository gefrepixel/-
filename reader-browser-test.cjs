const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
 await p.locator('#lobby .academyCourseCard').first().waitFor({timeout:20000});
 await p.locator('#lobby .academyCourseCard').first().click();
 await p.locator('.nationalRow').first().click();
 await p.locator('.nationalMode[data-mode="full"]').click();
 await p.locator('.snReadingTitle').waitFor();
 const top=()=>p.locator('#homeBody').evaluate(el=>el.scrollTop);
 const scroll=async n=>{await p.locator('#homeBody').evaluate((el,n)=>el.scrollTop=n,n);await p.waitForTimeout(200)};
 const title=()=>p.locator('.snReadingTitle').innerText();
 const openToc=async n=>{await p.locator('.gfTocToggle').click();await p.locator('.gfTheoryDrawer.isOpen').waitFor();await p.locator('.gfTocItem').nth(n).click();await p.waitForTimeout(150)};
 assert.match(await title(),/^1\.1/);
 assert.equal(await p.locator('header #theoryFocusToggle').count(),0);
 assert.equal(await p.locator('.snReaderTools #theoryFocusToggle').count(),1);
 await p.locator('.snReadingContent img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode().catch(()=>{}))));
 await scroll(900);const at1=await top();assert(at1>500);
 await openToc(1);assert.match(await title(),/^1\.2/);
 await p.locator('.snReadingContent img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode().catch(()=>{}))));
 await scroll(1100);const at2=await top();assert(at2>500);
 await openToc(0);assert.match(await title(),/^1\.1/);assert(Math.abs(await top()-at1)<5,'1.1 position '+await top()+' vs '+at1);
 await p.keyboard.press('ArrowRight');assert.match(await title(),/^1\.2/);assert(Math.abs(await top()-at2)<5,'1.2 position '+await top()+' vs '+at2);
 await p.locator('#theoryFocusToggle').click();assert(await p.locator('#lobby').evaluate(e=>e.classList.contains('theoryFocused')));
 assert(await p.locator('.snReaderTools #theoryFocusToggle').isVisible());assert.equal(await p.locator('#lobby>header').isVisible(),false);
 await p.locator('.gfTocToggle').click();assert(await p.locator('.gfTheoryDrawer.isOpen').isVisible());await p.screenshot({path:'/tmp/gefre18-focus.png'});await p.locator('.gfTocToggle').click();
 await p.locator('#theoryFocusToggle').click();await p.waitForTimeout(200);assert(Math.abs(await top()-at2)<5,'focus restore '+await top()+' vs '+at2);
 await p.keyboard.press('ArrowLeft');assert.match(await title(),/^1\.1/);assert(Math.abs(await top()-at1)<5);
 await p.reload({waitUntil:'domcontentloaded'});await p.locator('#lobby .academyCourseCard').first().waitFor();await p.locator('#lobby .academyCourseCard').first().click();await p.locator('.snReadingTitle').waitFor();await p.waitForTimeout(350);
 assert.match(await title(),/^1\.1/);assert(Math.abs(await top()-at1)<6,'reload '+await top()+' vs '+at1);
 await p.locator('.nationalTrail').click();await p.locator('.nationalRow').first().waitFor();
 await scroll(2300);const catalog=await top();
 await p.locator('.nationalRow').nth(25).click();await p.locator('.nationalDetail').waitFor();await p.locator('.nationalTrail').click();await p.waitForTimeout(250);
 assert(Math.abs(await top()-catalog)<6,'catalog restore '+await top()+' vs '+catalog);
 assert.deepEqual(errors,[]);
 console.log('PASS: mobile local controls, TOC, independent scroll positions, keyboard, focus, reload, catalogue back');
 await p.setViewportSize({width:1366,height:768});await p.locator('.nationalRow').first().click();await p.locator('.nationalMode[data-mode="full"]').click();await p.locator('.snReadingTitle').waitFor();await p.locator('.gfTocToggle').click();await p.screenshot({path:'/tmp/gefre18-desktop.png'});assert(await p.locator('.gfTheoryDrawer.isOpen').isVisible());
 console.log('PASS: desktop layout');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
