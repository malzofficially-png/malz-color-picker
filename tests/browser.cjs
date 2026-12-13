const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME || '/usr/bin/chromium', args:['--no-sandbox']});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});
    page.setDefaultTimeout(5500);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', e => { if(e.type() === 'error') errors.push(e.text()); });
    const url = process.env.DEMO || pathToFileURL(path.resolve('index.html')).href;
    const get = id => page.locator('#'+id);
    const click = id => get(id).click();
    const fill = (id,value) => get(id).fill(value);
    const content = id => get(id).innerText();
    const val = id => get(id).inputValue();
    await page.goto(url);
    for (const width of [1440, 820, 390, 320]) {
      await page.setViewportSize({width,height:900});
      for (const mode of ['light','dark']) {
        await click('theme');
        assert.equal(await page.locator('html').getAttribute('data-theme'),mode);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at '+width);
      }
    }
    await page.setViewportSize({width:1320,height:880});
    await page.waitForFunction(()=>Array.from(document.images).every(i=>i.complete && i.naturalWidth));
    if (process.env.CAPTURE) {
      const fs = require('node:fs');
      fs.mkdirSync('screenshots',{recursive:true});
      await page.screenshot({path:'screenshots/desktop.png',fullPage:true});
      await page.setViewportSize({width:390,height:844});
      await page.screenshot({path:'screenshots/mobile.png',fullPage:true});
      await page.setViewportSize({width:1320,height:880});
    }
    await fill('hex','#ff0000');await get('hex').press('Tab');
assert.match(await content('colors'),/rgb\(255, 0, 0\)/);
assert.match(await content('colors'),/hsl\(0, 100%, 50%\)/);
await get('mode').selectOption('Monochrome');
assert.equal(await get('colors').locator('section').count(),5);
const pending=page.waitForEvent('download');await click('export');
assert.equal((await pending).suggestedFilename(),'palette.css');
    assert.deepEqual(errors, []);
    console.log('Passed layout, theme, image and interaction checks');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e); process.exitCode=1;});
