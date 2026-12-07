const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const url=process.env.DICE_URL||'http://127.0.0.1:4190/terningeoen.html';
const shots=path.join(__dirname,'screenshots','dice');fs.mkdirSync(shots,{recursive:true});
// Verify the die generator and scoring for every possible division of its faces.
const html=fs.readFileSync(path.join(__dirname,'..','terningeoen.html'),'utf8');
const fn=html.match(/function roll\(n,rules\)\{[^\n]+/)[0];
for(let mask=0;mask<64;mask++){
 const rules=Array.from({length:6},(_,i)=>mask&(1<<i)?'moon':'sun');
 let k=0;const math=Object.create(Math);math.random=()=>((k++%6)+.5)/6;
 const r=vm.runInNewContext(fn+';roll(600,rules)',{Math:math,rules});
 assert.equal(r.faces.length,600);assert.equal(r.moon,rules.filter(v=>v==='moon').length*100);
 for(let face=1;face<=6;face++)assert.equal(r.faces.filter(v=>v===face).length,100);
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const errors=[],external=[];
 try{
  const context=await browser.newContext({viewport:{width:1280,height:1000},reducedMotion:'reduce',acceptDownloads:true});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(new URL('.',url).href)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))external.push(r.url());});
  await page.goto(url);
  const act=async a=>page.locator(`[data-action="${a}"]`).click();
  const room=async n=>page.locator(`[data-go="${n}"]`).first().click();
  const choose=async q=>page.locator(`[data-choice="${q}"]`).click();
  const msg=async()=>page.locator('#feedback').innerText();
  async function checks(){for(const c of await page.locator('[data-review]').all())await c.check();}
  async function fit(name){for(const width of [320,390,768,1280]){await page.setViewportSize({width,height:1000});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow '+width);const clipped=await page.locator('button:visible,input:visible,textarea:visible').evaluateAll(nodes=>nodes.filter(n=>{const r=n.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(n=>n.id||n.textContent));assert.deepEqual(clipped,[],name+' clipped '+width);}}
  assert.equal(await page.locator('html').getAttribute('lang'),'da');await fit('welcome');await page.locator('#view').screenshot({path:path.join(shots,'welcome.png')});
  await act('begin');await choose('chance:equal');assert.match(await msg(),/holdene har ikke lige mange/);await choose('chance:moon');assert.match(await msg(),/kun side 1 og 2/);await choose('chance:sun');assert.match(await msg(),/4 af 6/);await fit('chance');await act('next');
  assert(await page.locator('[data-action="roll-hundred"]').isDisabled());
  // Deliberately make 10 rolls closer to the expected proportion than 100.
  await page.evaluate(()=>{let i=0;const seq=[0,0,0,...Array(7).fill(.9),...Array(100).fill(.9)];Math.random=()=>seq[i++%seq.length];});
  await act('roll-ten');assert.match(await page.locator('[data-result="10"] .big').innerText(),/3 af 10/);assert.match(await page.locator('[data-result="10"]').innerText(),/30 af 100/);
  await act('roll-hundred');assert.match(await page.locator('[data-result="100"] .big').innerText(),/0 af 100/);await choose('sample:proof');assert.match(await msg(),/Tæl også siderne/);await choose('sample:10');assert.match(await msg(),/Med få kast/);await choose('sample:100');assert.match(await msg(),/10 kast faktisk tættere/);await fit('two trials');await page.locator('.pair').screenshot({path:path.join(shots,'ten-and-hundred.png')});
  // New tests invalidate earlier completion; the generated trials remain separate.
  await act('roll-ten');assert.equal(await page.locator('#next').count(),0);await choose('sample:100');await act('next');
  await act('finish-rules');assert.match(await msg(),/hvert hold tre sider/);
  await page.locator('[data-face="2"]').click();await act('check-rules');assert.match(await msg(),/samme chance/);await act('finish-rules');assert.match(await msg(),/Skriv en kort forklaring/);
  const explanation='Begge hold har tre sider. Begge får ét point, når de vinder et kast.';
  await page.locator('#game-name').fill('Øens ærlige terning');await page.locator('#explanation').fill(explanation);await act('example');assert.equal(await page.locator('#explanation').inputValue(),explanation);assert.match(await page.locator('#hint').innerText(),/1, 3 og 5/);
  await act('finish-rules');assert.match(await msg(),/begge spørgsmål/);await checks();await act('finish-rules');assert.match(await msg(),/selv gennemgået/);
  await page.locator('[data-review="0"]').uncheck();assert.equal(await page.locator('#next').count(),0);await checks();await act('finish-rules');
  await act('test-rules');assert.equal(await page.locator('#explanation').inputValue(),explanation);assert.match(await msg(),/fair efter reglerne/);await fit('builder');await page.locator('.faces').screenshot({path:path.join(shots,'own-rules.png')});await act('next');
  await page.evaluate(()=>{let i=0;Math.random=()=>((i++%6)+.5)/6;});
  await act('variation');assert.equal(await page.locator('[data-trial="10"]').count(),4);assert.equal(await page.locator('[data-trial="100"]').count(),4);await choose('variation:yes');assert.match(await msg(),/ikke, at holdene altid ender lige/);await choose('variation:no');assert.match(await msg(),/stadig 3 af 6/);await fit('variation');await act('next');
  await act('check-mean');assert.match(await msg(),/begge felter/);await page.locator('#mean-a').fill('15');await page.locator('#mean-b').fill('15');await act('check-mean');assert.match(await msg(),/alle fem tal 3/);
  await page.locator('#mean-a').fill('3');await act('check-mean');assert.match(await msg(),/summen/);await act('balance');assert.equal(await page.locator('.dots-panel').nth(1).locator('.dot').count(),15);assert.deepEqual(await page.locator('.dots-panel').nth(1).locator('.pile b').allTextContents(),['3','3','3','3','3']);await page.locator('#mean-b').fill('3');await act('check-mean');assert.match(await msg(),/Begge gennemsnit er 3/);await choose('spread:same');assert.match(await msg(),/enkelte tal/);await choose('spread:b');assert.match(await msg(),/Gennemsnittet fortæller ikke alt/);
  await act('balance');assert.deepEqual(await page.locator('.dots-panel').nth(1).locator('.pile b').allTextContents(),['1','2','3','4','5']);await fit('mean');await page.locator('.pair').screenshot({path:path.join(shots,'same-average.png')});await act('next');
  let bars=await page.locator('.chart rect').evaluateAll(nodes=>nodes.map(n=>Number(n.getAttribute('height'))));assert(Math.abs(bars[1]/bars[0]-7/3)<1e-9);
  await choose('graph:yes');assert.match(await msg(),/96/);await choose('graph:no');assert.equal(await page.locator('#next').count(),0);assert.match(await msg(),/starte aksen ved 0/);await page.locator('.chart').screenshot({path:path.join(shots,'cropped-axis.png')});
  await page.locator('[data-axis="0"]').click();assert.match(await msg(),/4 point mere/);bars=await page.locator('.chart rect').evaluateAll(nodes=>nodes.map(n=>Number(n.getAttribute('height'))));assert(Math.abs(bars[1]/bars[0]-52/48)<1e-9);await fit('graph');await page.locator('.chart').screenshot({path:path.join(shots,'zero-axis.png')});await act('next');
  assert.match(await page.locator('#view h2').innerText(),/undersøgt heldet/);assert.match(await page.locator('#view').innerText(),/6 af 6/);assert.equal(await page.locator('.prose').innerText(),explanation);
  const downloadPromise=page.waitForEvent('download');await act('download');const dl=await downloadPromise;assert.equal(dl.suggestedFilename(),'mit-spil-paa-terningeoen.txt');const stream=await dl.createReadStream();const chunks=[];for await(const chunk of stream)chunks.push(chunk);const downloaded=Buffer.concat(chunks).toString('utf8');assert.equal(downloaded.charCodeAt(0),0xFEFF);for(const s of ['Øens ærlige terning',explanation,'100 kast: Måne 0, Sol 100.','Side 3: Måne','VARIATION'])assert(downloaded.includes(s));
  await fit('notebook');await page.locator('#grownups').click();assert(await page.locator('#parent-dialog').isVisible());await page.keyboard.press('Escape');
  // Changing a game's rules clears dependent results, not the learner's words.
  await room(2);await page.locator('[data-face="2"]').click();assert.equal(await page.locator('[data-go="2"].done').count(),0);assert.equal(await page.locator('[data-go="3"].done').count(),0);assert.equal(await page.locator('[data-result="10"]').count(),0);assert.equal(await page.locator('#explanation').inputValue(),explanation);await room(3);assert.equal(await page.locator('[data-trial]').count(),0);assert.match(await page.locator('.rules').innerText(),/Her bruger vi en fair regel/);
  // Every three-face allocation is valid, including nonconsecutive faces.
  await room(2);await page.locator('[data-face="1"]').click();await page.locator('[data-face="2"]').click();await page.locator('[data-face="4"]').click();await act('check-rules');assert.match(await msg(),/samme chance/);
  await page.locator('[data-face="0"]').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.dataset.face),'0');
  await page.reload();await room(2);assert.equal(await page.locator('#explanation').inputValue(),'');assert.equal(await page.evaluate(()=>localStorage.length),0);
  const payload='<img src=x onerror="window.injected=true"> Æ Ø Å';await page.locator('#game-name').fill(payload);await page.locator('#explanation').fill(payload);await room(1);await room(2);assert.equal(await page.locator('#game-name').inputValue(),payload);assert.equal(await page.locator('#view img').count(),0);assert.equal(await page.evaluate(()=>window.injected),undefined);
  // Touch and narrow layouts include editable dice, graphs, and text.
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const touch=await mobile.newPage();touch.on('pageerror',e=>errors.push(e.message));await touch.goto(url);await touch.locator('[data-go="2"]').tap();await touch.locator('[data-face="2"]').tap();await touch.locator('#explanation').fill(explanation);await touch.locator('.faces').scrollIntoViewIfNeeded();await touch.screenshot({path:path.join(shots,'mobile-builder.png')});await touch.locator('[data-go="5"]').tap();await touch.locator('[data-axis="0"]').tap();await touch.locator('.chart').scrollIntoViewIfNeeded();await touch.screenshot({path:path.join(shots,'mobile-graph.png')});
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('PASS: all 64 scoring allocations; six missions; independent 10/100 trials; honest feedback when 10 is closer; fair-game creation; variation; averages; both graph baselines; draft preservation and invalidation; Unicode download; escaping; keyboard/touch; responsive 320–1280px; no external requests, runtime errors, or auto-storage.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
