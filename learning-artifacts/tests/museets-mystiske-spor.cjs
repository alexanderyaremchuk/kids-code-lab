// Run against a loopback server serving learning-artifacts on port 4189.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const url=process.env.MUSEUM_URL||'http://127.0.0.1:4189/museets-mystiske-spor.html';
const shots=path.join(__dirname,'screenshots','museum');
fs.mkdirSync(shots,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const errors=[],external=[];
 try{
  const context=await browser.newContext({viewport:{width:1280,height:1000},reducedMotion:'reduce',acceptDownloads:true});
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(!r.url().startsWith(new URL('.',url).href)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.push(r.url());});
  await page.goto(url);assert.equal(await page.locator('html').getAttribute('lang'),'da');
  const act=async(a)=>page.locator(`[data-action="${a}"]`).click();
  const msg=async()=>page.locator('#feedback').innerText();
  const room=async(i)=>page.locator(`[data-go="${i}"]`).click();
  async function checks(key){for(const c of await page.locator(`[data-review="${key}"]`).all())await c.check();}
  async function clues(ids){for(const i of await page.locator('[data-clue][aria-pressed="true"]').evaluateAll(nodes=>nodes.map(n=>n.dataset.clue)))await page.locator(`[data-clue="${i}"]`).click();for(const i of ids)await page.locator(`[data-clue="${i}"]`).click();}
  async function fit(label){for(const width of [320,390,768,1280]){await page.setViewportSize({width,height:1000});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${label}: overflow ${width}`);const clipped=await page.locator('button:visible,input:visible,textarea:visible').evaluateAll(nodes=>nodes.filter(n=>{const r=n.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(n=>n.id||n.textContent));assert.deepEqual(clipped,[],`${label}: clipped ${width}`);}for(const t of await page.locator('textarea').all())assert.equal(await t.getAttribute('lang'),'da');}
  await fit('welcome');await page.screenshot({path:path.join(shots,'welcome.png')});
  await act('begin');await act('check-clues');assert.match(await msg(),/Vælg først den forklaring/);
  await page.locator('[data-claim="dinosaur"]').click();await act('check-clues');assert.match(await msg(),/træ og plastik/);
  await page.locator('[data-claim="prank"]').click();await act('check-clues');assert.match(await msg(),/drengestreg/);
  await page.locator('[data-claim="robot"]').click();await act('check-clues');assert.match(await msg(),/én fra hver tekst/);
  await clues([1,2]);await act('check-clues');assert.match(await msg(),/samme tekst/);
  await clues([0,6]);await act('check-clues');assert.match(await msg(),/sand uden at støtte/);
  await clues([2,5]);await act('check-clues');assert.match(await msg(),/sammenholdt oplysninger/);
  await clues([1,5]);assert.equal(await page.locator('[data-action="next"]').count(),0);await act('check-clues');assert.match(await msg(),/sammenholdt oplysninger/);
  await fit('evidence');await page.locator('.case-file').screenshot({path:path.join(shots,'two-sources.png')});await act('next');
  await page.locator('[data-headline="alive"]').click();assert.match(await msg(),/spørgsmål er ikke et bevis/);
  await page.locator('[data-headline="certain"]').click();assert.match(await msg(),/lover mere/);
  await page.locator('[data-headline="clue"]').click();await page.locator('[data-review-writing="summary"]').click();assert.match(await msg(),/Skriv først din idé/);
  const summary='Alma og Yusuf fandt mærkelige spor på museet. Robotforsøget gav en mulig forklaring.';
  await page.locator('#summary').fill(summary);await page.locator('[data-review-writing="summary"]').click();assert.match(await msg(),/begge punkter/);
  await checks('summary');await page.locator('[data-review-writing="summary"]').click();assert.match(await msg(),/bedømmer ikke automatisk/);
  await page.locator('[data-review="summary"]').first().uncheck();assert.equal(await page.locator('[data-action="next"]').count(),0);
  await checks('summary');await page.locator('[data-review-writing="summary"]').click();
  await page.locator('#summary').fill(summary+' Vi mangler stadig viden.');assert.equal(await page.locator('[data-review="summary"]:checked').count(),0);assert.equal(await page.locator('[data-action="next"]').count(),0);
  await act('example');assert.equal(await page.locator('#summary').inputValue(),summary+' Vi mangler stadig viden.');
  await checks('summary');await page.locator('[data-review-writing="summary"]').click();await fit('summary');await act('next');
  await page.locator('#clarity').fill('Læg målebåndet i den blå kasse, når du har målt sporene.');
  await page.locator('[data-intent="1"]').click();assert.match(await page.locator('#clarity').inputValue(),/målebåndet/);
  const clarity='Læg notesbogen på bordet ved døren, når forsøget er færdigt.';
  await page.locator('#clarity').fill(clarity);await act('example');assert.match(await page.locator('#example').innerText(),/notesbogen på bordet/);assert.equal(await page.locator('#clarity').inputValue(),clarity);
  await checks('clarity');await page.locator('[data-review-writing="clarity"]').click();
  await room(1);assert.equal(await page.locator('#summary').inputValue(),summary+' Vi mangler stadig viden.');
  await room(2);await fit('clarity');await act('next');
  await act('check-order');assert.match(await msg(),/Sandbanen skal være klar/);
  let order=[3,0,4,2,1];for(let i=0;i<5;i++){const j=order.indexOf(i);if(j!==i){await page.locator(`[data-step="${i}"]`).click();await page.locator(`[data-step="${j}"]`).click();[order[i],order[j]]=[order[j],order[i]];}}
  await act('check-order');assert.match(await msg(),/følge forsøget/);
  await page.locator('[data-step="0"]').click();await page.locator('[data-step="1"]').click();assert.equal(await page.locator('[data-action="next"]').count(),0);
  await page.locator('[data-step="0"]').click();await page.locator('[data-step="1"]').click();await act('check-order');await fit('order');await act('next');
  await page.locator('[data-cause="nothing"]').click();assert.match(await msg(),/Vi ved faktisk noget/);
  await page.locator('[data-cause="jargon"]').click();assert.match(await msg(),/mange svære ord/);
  await page.locator('[data-cause="clear"]').click();
  const explanation='Robotten kan lave Y-formede spor, så den kan have lavet sporene. Men teksterne fortæller ikke, hvem der faktisk lavede de første spor.';
  await page.locator('#explanation').fill(explanation);await act('example');assert.equal(await page.locator('#explanation').inputValue(),explanation);
  await checks('explanation');await page.locator('[data-review-writing="explanation"]').click();await fit('explanation');await act('next');
  await act('review-draft');assert.match(await msg(),/Skriv først en kladde/);
  const first='Der var spor. Det var nok den. Den kørte derhen.';
  await page.locator('#draft').fill(first);await act('example');assert.equal(await page.locator('#draft').inputValue(),first);
  await act('review-draft');assert.equal(await page.locator('#revision').inputValue(),first);
  await act('finish-report');assert.match(await msg(),/én nyttig ændring/);
  const revised='Alma og Yusuf fandt Y-formede spor ved museets dinosaurmodel. Robotten havde sand på hjulene, og Astas journal viste, at den havde kørt gennem salen. Et forsøg gav spor med samme mønster og afstand. Robotten lavede sandsynligvis sporene, men vi ved det ikke med sikkerhed. Jeg vil undersøge, om andre hjul har samme mønster.';
  await page.locator('#revision').fill(revised);await act('finish-report');assert.match(await msg(),/alle fem punkter/);
  await checks('report');await fit('revision');await page.locator('.draft-columns').screenshot({path:path.join(shots,'draft-and-revision.png')});
  await act('finish-report');assert.equal(await page.locator('.final-message .prose').innerText(),revised);
  await act('revise-again');assert.equal(await page.locator('#revision').inputValue(),revised);assert.equal(await page.locator('[data-go="5"].done').count(),0);
  const final=revised+' Måske kan Asta hjælpe os med det næste forsøg.';await page.locator('#revision').fill(final);await checks('report');await act('finish-report');
  await page.locator('details summary').filter({hasText:'Sammenlign med din første kladde'}).click();assert.equal(await page.locator('details .prose').innerText(),first);
  const downloadPromise=page.waitForEvent('download');await act('download');const dl=await downloadPromise;assert.equal(dl.suggestedFilename(),'mine-museumstekster.txt');const stream=await dl.createReadStream();const chunks=[];for await(const chunk of stream)chunks.push(chunk);const downloaded=Buffer.concat(chunks).toString('utf8');assert.equal(downloaded.charCodeAt(0),0xFEFF);for(const value of [first,final,summary,clarity,explanation,'MIN FØRSTE KLADDE','MIN SENESTE UDGAVE'])assert(downloaded.includes(value));
  await act('next');assert.match(await page.locator('#view h2').innerText(),/sat ord på sporene/);assert.equal(await page.locator('.completion-list div').count(),6);assert.match(await page.locator('.completion-list div').nth(1).innerText(),/Gennemgået med et eksempel/);
  await fit('notebook');await page.locator('#grownups').click();assert(await page.locator('#parent-dialog').isVisible());await page.keyboard.press('Escape');
  // Reload clears the session; learner text remains escaped in before/after views.
  await page.reload();await room(5);assert.equal(await page.locator('#draft').inputValue(),'');const payload='<img src=x onerror="window.injected=true"> Min nyhed & Æ Ø Å.';await page.locator('#draft').fill(payload);await act('review-draft');assert.equal(await page.locator('.draft-box .prose').innerText(),payload);assert.equal(await page.locator('#view img').count(),0);assert.equal(await page.evaluate(()=>window.injected),undefined);assert.equal(await page.evaluate(()=>localStorage.length),0);
  // Closed examples demonstrate an answer; open examples never manufacture writing.
  await room(0);await act('hint');await act('example');assert(await page.locator('[data-action="next"]').isVisible());await room(3);await act('example');assert(await page.locator('[data-action="next"]').isVisible());await room(1);await act('example');assert.equal(await page.locator('#summary').inputValue(),'');assert.equal(await page.locator('[data-action="next"]').count(),0);
  await room(3);await page.locator('[data-step="0"]').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.dataset.step),'0');
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const touch=await mobile.newPage();touch.on('pageerror',e=>errors.push(e.message));await touch.goto(url);await touch.locator('[data-go="2"]').tap();await touch.locator('[data-intent="1"]').tap();await touch.locator('#clarity').fill(clarity);assert.equal(await touch.locator('#clarity').inputValue(),clarity);await touch.locator('#clarity').scrollIntoViewIfNeeded();await touch.screenshot({path:path.join(shots,'mobile-writing.png')});
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('PASS: six Danish missions; two-source evidence; wrong-answer guidance; draft-preserving examples; review resets; ordering; first/revised/final texts; Danish Unicode download; no HTML injection; keyboard and touch; 320–1280px layouts; no runtime errors, external requests, or automatic storage.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
