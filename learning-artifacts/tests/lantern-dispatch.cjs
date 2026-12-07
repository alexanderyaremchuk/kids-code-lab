// Run against a loopback server serving learning-artifacts on port 4188.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const url=process.env.DISPATCH_URL||'http://127.0.0.1:4188/lantern-dispatch.html';
const shots=path.join(__dirname,'screenshots','dispatch');
fs.mkdirSync(shots,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const errors=[],external=[];
 try{
  const context=await browser.newContext({viewport:{width:1280,height:1000},reducedMotion:'reduce',acceptDownloads:true});
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(!r.url().startsWith(new URL('.',url).href)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.push(r.url());});
  await page.goto(url);
  const act=async(a)=>page.locator(`[data-action="${a}"]`).click();
  const msg=async()=>page.locator('#feedback').innerText();
  const room=async(i)=>page.locator(`[data-go="${i}"]`).click();
  async function checks(key){for(const c of await page.locator(`[data-review="${key}"]`).all())await c.check();}
  async function fit(label){for(const width of [320,390,768,1280]){await page.setViewportSize({width,height:1000});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${label}: overflow ${width}`);const clipped=await page.locator('button:visible,input:visible,textarea:visible').evaluateAll(nodes=>nodes.filter(n=>{const r=n.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(n=>n.id||n.textContent));assert.deepEqual(clipped,[],`${label}: clipped ${width}`);}}
  await fit('welcome');await page.screenshot({path:path.join(shots,'welcome.png')});
  await act('begin');await act('check-clues');assert.match(await msg(),/Choose the explanation/);
  await page.locator('[data-claim="battery"]').click();await act('check-clues');assert.match(await msg(),/still glowing/);
  await page.locator('[data-claim="protect"]').click();await act('check-clues');assert.match(await msg(),/two useful clues/);
  await page.locator('[data-clue="0"]').click();await page.locator('[data-clue="1"]').click();await act('check-clues');assert.match(await msg(),/do not help/);
  await page.locator('[data-clue="2"]').click();await page.locator('[data-clue="5"]').click();await act('check-clues');assert.match(await msg(),/supporting evidence/);
  await fit('evidence');await act('next');
  await page.locator('[data-headline="theft"]').click();assert.match(await msg(),/established fact/);
  await page.locator('[data-headline="shelf"]').click();assert.match(await msg(),/misses the main change/);
  await page.locator('[data-headline="rain"]').click();await page.locator('[data-review-writing="summary"]').click();assert.match(await msg(),/Write your idea first/);
  const summary='The rain made Lina move the paper lantern into the greenhouse.';
  await page.locator('#summary').fill(summary);await page.locator('[data-review-writing="summary"]').click();assert.match(await msg(),/both review questions/);
  await checks('summary');await page.locator('[data-review-writing="summary"]').click();assert.match(await msg(),/does not automatically assess/);
  await page.locator('#summary').fill(summary+' Visitors followed the signs.');assert.equal(await page.locator('[data-review="summary"]:checked').count(),0);assert.equal(await page.locator('[data-action="next"]').count(),0);
  await act('example');assert.equal(await page.locator('#summary').inputValue(),summary+' Visitors followed the signs.');
  await checks('summary');await page.locator('[data-review-writing="summary"]').click();await fit('summary');await act('next');
  await page.locator('#clarity').fill('Move the lantern to the greenhouse before the visitors arrive.');
  await page.locator('[data-intent="1"]').click();assert.match(await page.locator('#clarity').inputValue(),/lantern/);
  await page.locator('#clarity').fill('Put the blue sign on the garden gate before the visitors arrive.');await act('example');assert.match(await page.locator('#example').innerText(),/blue sign/);
  await checks('clarity');await page.locator('[data-review-writing="clarity"]').click();
  await room(1);assert.equal(await page.locator('#summary').inputValue(),summary+' Visitors followed the signs.');
  await room(2);await fit('clarity');await act('next');
  await act('check-order');assert.match(await msg(),/starting place/);
  let order=[3,0,4,2,1];for(let i=0;i<5;i++){const j=order.indexOf(i);if(j!==i){await page.locator(`[data-step="${i}"]`).click();await page.locator(`[data-step="${j}"]`).click();[order[i],order[j]]=[order[j],order[i]];}}
  await act('check-order');assert.match(await msg(),/visitor’s journey/);await fit('order');await act('next');
  await page.locator('[data-cause="liar"]').click();assert.match(await msg(),/unkind motive/);
  await page.locator('[data-cause="jargon"]').click();assert.match(await msg(),/difficult words/);
  await page.locator('[data-cause="guess"]').click();
  await page.locator('#explanation').fill('The table was empty, so the visitor guessed that the lantern was stolen. But Milo found it on a dry shelf indoors.');
  await checks('explanation');await page.locator('[data-review-writing="explanation"]').click();await fit('explanation');await act('next');
  await act('review-draft');assert.match(await msg(),/Write a first draft/);
  const first='It is in there now. Rain came. Follow them.';
  await page.locator('#draft').fill(first);await act('example');assert.equal(await page.locator('#draft').inputValue(),first);
  await act('review-draft');assert.equal(await page.locator('#revision').inputValue(),first);
  await act('finish-report');assert.match(await msg(),/one useful change/);
  const revised='The moon lantern display is now in the greenhouse. Lina moved the paper lantern indoors when rain began so it could stay dry. Start at the garden gate and follow the blue signs to the greenhouse.';
  await page.locator('#revision').fill(revised);await act('finish-report');assert.match(await msg(),/all four review questions/);
  await checks('report');await fit('revision');await page.locator('.draft-columns').screenshot({path:path.join(shots,'draft-and-revision.png')});
  await act('finish-report');assert.equal(await page.locator('.final-message .prose').innerText(),revised);
  await act('revise-again');assert.equal(await page.locator('#revision').inputValue(),revised);
  const final=revised+' Enjoy the display!';await page.locator('#revision').fill(final);await checks('report');await act('finish-report');
  await page.locator('details summary').filter({hasText:'Compare with your first draft'}).click();assert.equal(await page.locator('details .prose').innerText(),first);
  const downloadPromise=page.waitForEvent('download');await act('download');const dl=await downloadPromise;assert.equal(dl.suggestedFilename(),'my-lantern-dispatch.txt');const stream=await dl.createReadStream();let downloaded='';for await(const chunk of stream)downloaded+=chunk.toString('utf8');assert(downloaded.includes(first));assert(downloaded.includes(final));assert(downloaded.includes(summary));
  await act('next');assert.match(await page.locator('#view h2').innerText(),/clear voice/);assert.equal(await page.locator('.completion-list div').count(),6);assert.match(await page.locator('.completion-list div').nth(1).innerText(),/Self-reviewed with an example/);
  await fit('notebook');await page.locator('#grownups').click();assert(await page.locator('#parent-dialog').isVisible());await page.keyboard.press('Escape');
  // User prose is rendered as text, not executable markup, including in before/after views.
  await page.reload();await room(5);const payload='<img src=x onerror="window.injected=true"> My report & Måne.';await page.locator('#draft').fill(payload);await act('review-draft');assert.equal(await page.locator('.draft-box .prose').innerText(),payload);assert.equal(await page.locator('#view img').count(),0);assert.equal(await page.evaluate(()=>window.injected),undefined);
  assert.equal(await page.evaluate(()=>localStorage.length),0);
  // Hints and demonstrations complete closed tasks but leave writing as a real learner action.
  await room(0);await act('hint');await act('example');assert(await page.locator('[data-action="next"]').isVisible());await room(3);await act('example');assert(await page.locator('[data-action="next"]').isVisible());await room(1);await act('example');assert.equal(await page.locator('#summary').inputValue(),'');assert.equal(await page.locator('[data-action="next"]').count(),0);
  await room(3);await page.locator('[data-step="0"]').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.dataset.step),'0');
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const touch=await mobile.newPage();touch.on('pageerror',e=>errors.push(e.message));await touch.goto(url);await touch.locator('[data-go="2"]').tap();await touch.locator('[data-intent="1"]').tap();await touch.locator('#clarity').fill('Put the blue sign on the gate.');assert.equal(await touch.locator('#clarity').inputValue(),'Put the blue sign on the gate.');await touch.locator('#clarity').scrollIntoViewIfNeeded();await touch.screenshot({path:path.join(shots,'mobile-writing.png')});
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('PASS: all six missions; evidence and claim checks; wrong-answer guidance; open writing review; examples preserve drafts; drafts survive navigation; edits reset review; ordering; first/revised/final copies; Unicode text download; no HTML injection; keyboard and touch; 320–1280px layouts; no runtime errors, external requests, or automatic storage.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
