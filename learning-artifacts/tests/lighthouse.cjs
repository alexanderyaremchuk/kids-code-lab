// Development verification: serve learning-artifacts on 127.0.0.1:4187 first.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const url=process.env.LIGHTHOUSE_URL||'http://127.0.0.1:4187/lighthouse-of-why.html';
const shots=path.join(__dirname,'screenshots','lighthouse');
fs.mkdirSync(shots,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const errors=[],external=[];
 try{
  const context=await browser.newContext({viewport:{width:1280,height:1000},reducedMotion:'reduce'});
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(!r.url().startsWith(new URL('.',url).href)&&!r.url().startsWith('data:'))external.push(r.url());});
  await page.goto(url);
  const act=async(a)=>page.locator(`[data-action="${a}"]`).click();
  const choose=async(c)=>page.locator(`[data-choice="${c}"]`).click();
  const msg=async()=>page.locator('#feedback').innerText();
  async function fit(label){for(const width of [320,390,768,1280]){await page.setViewportSize({width,height:1000});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${label} overflow ${width}`);const clipped=await page.locator('button:visible,input:visible').evaluateAll(nodes=>nodes.filter(n=>{const r=n.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(n=>n.textContent));assert.deepEqual(clipped,[],`${label} clipped ${width}`);}}
  await fit('welcome');
  await page.screenshot({path:path.join(shots,'welcome.png'),fullPage:true});
  assert.equal(await page.locator('[data-go]:disabled').count(),0);
  await act('begin');
  await choose('double');assert.match(await msg(),/so does the other/);assert.equal(await page.locator('[data-action="next"]').count(),0);
  await choose('both');assert.match(await msg(),/careful conclusion/);
  await page.locator('#machine-input').fill('2');await page.locator('#test-machine button').click();assert.match(await msg(),/repeats/);
  await page.locator('#machine-input').fill('0');await page.locator('#test-machine button').click();assert.equal(await page.locator('#machine-output').innerText(),'1');
  await choose('add');assert.match(await msg(),/predicts 3/);
  await choose('double');assert.match(await msg(),/separated/);
  await fit('machine');await act('next');
  await act('check-rect');assert.match(await msg(),/perimeter 12/);
  await page.locator('#width').fill('5');await page.locator('#height').fill('5');await act('check-rect');assert.match(await msg(),/area 25/);
  await act('hint');
  await page.locator('#width').fill('4');await page.locator('#height').fill('6');await act('check-rect');assert.match(await msg(),/area 24/);
  await page.locator('#width').fill('1');await page.locator('#height').fill('9');await act('check-rect');assert.match(await msg(),/area 9/);
  await fit('rectangles');await page.screenshot({path:path.join(shots,'counterexample.png'),fullPage:true});
  await act('next');
  for(let i=0;i<4;i++)await page.locator('[data-move="double"]').click();assert.match(await msg(),/Four moves/);
  await act('undo-route');assert.equal(await page.locator('.route-stop.current').innerText(),'16');
  await page.locator('[data-direction="backward"]').click();assert(await page.locator('[data-move="double"]').isDisabled());
  await page.locator('[data-move="add"]').click();await page.locator('[data-move="double"]').click();await page.locator('[data-move="double"]').click();await page.locator('[data-move="add"]').click();assert.match(await msg(),/found a route/);
  await fit('route');await act('next');
  await act('check-triangle');assert.match(await msg(),/all six/);
  async function arrange(values){for(let i=0;i<values.length;i++){await page.locator(`[data-number="${values[i]}"]`).click();await page.locator(`[data-slot="${i}"]`).click();}}
  await arrange([1,2,3,4,5,6]);await act('check-triangle');assert.match(await msg(),/side totals/);
  await act('clear-triangle');await arrange([1,4,5,2,3,6]);await act('check-triangle');assert.match(await msg(),/All three sides/);
  await act('clear-triangle');await arrange([3,2,5,4,1,6]);await act('check-triangle');assert.match(await msg(),/All three sides/);
  await fit('triangle');await page.screenshot({path:path.join(shots,'triangle.png'),fullPage:true});
  await act('next');
  await choose('unsure');assert.match(await msg(),/honest/);
  async function flip(a,b){await page.locator(`[data-lamp="${a}"]`).click();await page.locator(`[data-lamp="${b}"]`).click();await act('flip');}
  await flip(0,1);assert.match(await page.locator('#light-count').innerText(),/2 on/);
  await flip(0,2);assert.match(await page.locator('#light-count').innerText(),/2 on/);
  await flip(1,2);assert.match(await page.locator('#light-count').innerText(),/0 on/);
  await choose('impossible');await page.locator('[data-proof="tries"]').click();assert.match(await msg(),/failed search/);assert.equal(await page.locator('[data-action="next"]').count(),0);
  await page.locator('[data-proof="six"]').click();assert.match(await msg(),/only two or four/);
  await page.locator('[data-proof="parity"]').click();assert.match(await msg(),/invariant/);
  await fit('lights');await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(shots,'mobile-lights.png'),fullPage:true});
  await act('next');
  await page.locator('#maker-target').fill('5');await act('seal');assert.match(await msg(),/can be reached/);assert.equal(await page.locator('[data-action="next"]').count(),0);
  await page.locator('#maker-target').fill('1');await act('seal');assert.match(await msg(),/already reached/);
  await page.locator('#maker-target').fill('4');await act('seal');assert.match(await page.locator('#seal').innerText(),/starts odd and stays odd/);
  await page.locator('[data-maker="1"]').click();await page.locator('#maker-target').fill('5');await act('seal');assert.match(await page.locator('#seal').innerText(),/starts even and stays even/);
  await fit('maker');await act('next');assert.match(await page.locator('#view h2').innerText(),/brought your own light/);
  assert.match(await page.locator('.completion-list div').nth(1).innerText(),/Solved with hints/);
  await fit('finish');
  await page.locator('#grownups').click();assert(await page.locator('#parent-dialog').isVisible());await page.keyboard.press('Escape');assert(!(await page.locator('#parent-dialog').isVisible()));
  await act('restart');await act('begin');
  // Every room can be taught directly without trapping a learner behind a prerequisite.
  for(let i=0;i<6;i++){await act('show');assert(await page.locator('[data-action="next"]').isVisible());await act('next');}
  assert.equal(await page.locator('.completion-list span').filter({hasText:'Explored with an explanation'}).count(),6);
  await page.reload();assert.equal(await page.evaluate(()=>localStorage.length),0);
  // New content can be entered directly, and semantic keyboard focus survives a board re-render.
  await page.locator('[data-go="3"]').click();await page.locator('[data-number="1"]').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.dataset.number),'1');await page.locator('[data-slot="0"]').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.dataset.slot),'0');assert.equal(await page.locator('[data-slot="0"]').innerText(),'1');
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const touch=await mobile.newPage();touch.on('pageerror',e=>errors.push(e.message));await touch.goto(url);await touch.locator('[data-go="3"]').tap();await touch.locator('[data-number="6"]').tap();await touch.locator('[data-slot="0"]').tap();assert.equal(await touch.locator('[data-slot="0"]').innerText(),'6');
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('PASS: six rooms; discriminating tests; valid and invalid counterexamples; reverse route; alternate triangle solutions; all pair-flip types; proof vs failed search; odd/even challenge invention; hints and demonstrations; session reset; direct navigation; keyboard focus; touch; 320–1280px layouts; no runtime errors or external requests.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
