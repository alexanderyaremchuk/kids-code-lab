/* Run against the local server; see README.md. Browser actions test actual UI behavior. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const base=process.env.LAB_URL||'http://127.0.0.1:4173/';
const shots=process.env.LAB_SCREENSHOTS||path.join(__dirname,'screenshots');
fs.mkdirSync(shots,{recursive:true});
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
  try {
    const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
    const page=await context.newPage(),errors=[],external=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))external.push(r.url());});
    await page.goto(base);
    await page.locator('.hero').waitFor();
    assert.equal(await page.locator('.node-button').count(),6);
    await page.screenshot({path:path.join(shots,'desktop-map.png'),fullPage:true});
    async function open(id,subject='maths') {
      await page.locator(`[data-action="subject"][data-subject="${subject}"]`).click();
      await page.locator(`.node-button[data-id="${id}"]`).click();
      await page.locator('#activity-title').waitFor();
    }
    async function fill(values){for(let i=0;i<values.length;i++){await page.locator(`[data-card="${values[i]}"]`).click();await page.locator(`[data-slot="${i}"]`).click();}}
    async function pass(){await page.locator('[data-action="check"]').click();await page.locator('.feedback.success').waitFor();assert.equal(await page.locator('[data-action="next"]').isVisible(),true);}
    await open('pairs');
    await page.screenshot({path:path.join(shots,'desktop-activity.png'),fullPage:true});
    await page.locator('[data-action="check"]').click();
    assert.match(await page.locator('.feedback').innerText(),/tomme pladser/);
    await fill([1,2,3,4,5,6]);await page.locator('[data-action="check"]').click();
    assert.match(await page.locator('.feedback').innerText(),/3, 7, 11/);
    for(let i=0;i<6;i++)await page.locator(`[data-slot="${i}"]`).click();
    await page.locator('[data-card="6"]').focus();await page.keyboard.press('Enter');
    await page.locator('[data-slot="0"]').focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('[data-slot="0"]').innerText(),'6');
    await page.locator('[data-card="1"]').dragTo(page.locator('[data-slot="1"]'));
    assert.equal(await page.locator('[data-slot="1"]').innerText(),'1');
    for(const [index,value] of [[2,4],[3,3],[4,5],[5,2]]){await page.locator(`[data-card="${value}"]`).click();await page.locator(`[data-slot="${index}"]`).click();}
    await pass();
    await open('half');for(const i of [1,3,5,7])await page.locator(`[data-action="paint"][data-index="${i}"]`).click();await pass();
    await open('steps');await page.locator('[data-action="choice"][data-index="0"]').click();await page.locator('[data-action="check"]').click();assert.match(await page.locator('.feedback').innerText(),/ikke helt/);await page.locator('[data-action="choice"][data-index="2"]').click();await pass();
    await open('picnic');await fill([8,3,1,6,4,2]);await pass();
    await open('quarter');for(const i of [2,6,10])await page.locator(`[data-action="paint"][data-index="${i}"]`).click();await pass();
    await open('towers');await fill([1,6,8,2,4,9,3,5,7]);await pass();
    await page.locator('[data-action="next"]').click();assert.equal(await page.locator('.finish-banner').isVisible(),true);
    await open('balance','science');
    await page.locator('#mass').focus();await page.keyboard.press('Home');await page.keyboard.press('ArrowRight');
    await page.locator('#distance').focus();await page.keyboard.press('End');
    assert.equal(await page.locator('#mass').inputValue(),'2');assert.equal(await page.locator('#distance').inputValue(),'4');
    assert.match(await page.locator('.balance-status').innerText(),/i balance/);
    await page.screenshot({path:path.join(shots,'desktop-science.png'),fullPage:true});await pass();
    await open('matter','science');
    for(const [i,bin] of [[0,0],[1,1],[2,2],[3,0],[4,1],[5,2]]){await page.locator(`[data-action="sort-card"][data-index="${i}"]`).click();await page.locator(`[data-bin="${bin}"]`).click();}await pass();
    async function order(initial){const current=[...initial];for(let i=0;i<current.length;i++){const j=current.indexOf(i);if(j!==i){await page.locator(`[data-action="order"][data-index="${i}"]`).click();await page.locator(`[data-action="order"][data-index="${j}"]`).click();[current[i],current[j]]=[current[j],current[i]];}}await pass();}
    await open('water-cycle','science');await order([2,0,3,1]);
    await open('pattern','logic');await page.locator('[data-action="choice"][data-index="1"]').click();await pass();
    await open('robot','logic');for(const dir of ['right','up'])await page.locator(`[data-direction="${dir}"]`).click();await page.locator('[data-action="check"]').click();
    await page.waitForFunction(()=>document.querySelector('.feedback')?.textContent.includes('ramte'));
    await page.locator('[data-action="undo"]').click();await page.locator('[data-action="undo"]').click();
    for(const dir of ['up','up','up','right','right','right'])await page.locator(`[data-direction="${dir}"]`).click();await pass();
    await open('queue','logic');await order([3,2,0,1]);
    await page.locator('#parent-open').click();assert.equal(await page.locator('.progress-entry').count(),12);assert.equal(await page.locator('.progress-status').filter({hasText:/^Løst$/}).count(),12);await page.locator('#parent-close').click();
    await open('pairs');await page.locator('[data-action="replay"]').click();
    await page.locator('[data-action="hint"]').click();assert.equal(await page.locator('[data-action="solution"]').count(),0);
    await page.locator('[data-action="hint"]').click();await page.locator('[data-action="solution"]').click();assert.match(await page.locator('.feedback').innerText(),/kigge på en løsning/);
    await page.locator('[data-action="replay"]').click();await page.locator('[data-card="2"]').click();await page.locator('[data-slot="0"]').click();
    await page.locator('[data-lang="en"]').click();assert.match(await page.locator('#activity-title').innerText(),/three pairs/);
    await page.reload();assert.equal(await page.locator('[data-slot="0"]').innerText(),'2');assert.equal(await page.locator('html').getAttribute('lang'),'en');
    await page.locator('#parent-open').click();assert.match(await page.locator('.progress-entry').first().innerText(),/Explored with help/);await page.locator('#parent-close').click();
    await page.locator('[data-lang="da"]').click();
    // Real touch emulation and every renderer at narrow widths.
    const touch=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,reducedMotion:'reduce'});
    const mobile=await touch.newPage();mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto(base);
    await mobile.screenshot({path:path.join(shots,'mobile-map.png'),fullPage:true});
    await mobile.locator('.node-button[data-id="pairs"]').tap();await mobile.locator('[data-card="1"]').tap();await mobile.locator('[data-slot="0"]').tap();assert.equal(await mobile.locator('[data-slot="0"]').innerText(),'1');
    await mobile.screenshot({path:path.join(shots,'mobile-activity.png'),fullPage:true});
    for(const width of [320,390,768,1024,1440]){
      await page.setViewportSize({width,height:1000});
      for(const [id,subject] of [['pairs','maths'],['towers','maths'],['half','maths'],['steps','maths'],['balance','science'],['matter','science'],['water-cycle','science'],['robot','logic']]){
        await open(id,subject);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${id} overflow at ${width}`);
        const clipped=await page.locator('button:visible').evaluateAll(buttons=>buttons.filter(b=>{const r=b.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(b=>b.textContent));
        assert.deepEqual(clipped,[],`${id} clipped at ${width}`);
      }
    }
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
    // Corrupt local data must never break rendering.
    await page.evaluate(()=>localStorage.setItem('lille-lab-v1',JSON.stringify({version:1,current:'pairs',drafts:{pairs:{hints:0,solved:true,demo:false,board:[1,1,1,1,1,1]}},done:{bad:{helped:false,demonstrated:false}}})));
    await page.reload();assert.equal(await page.locator('[data-slot="0"]').innerText(),'?');
    console.log('PASS: 12 activities, alternate maths solutions and balance, invalid answers, hints/demonstration/replay, mouse drag, keyboard, touch taps, saved board/language, parent statuses, corruption recovery, all renderers at 320–1440px, no browser exceptions or external requests.');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
