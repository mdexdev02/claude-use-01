// usage: node cook/shoot.js NN  -> cook/stills/rNN/*.png and prints checks
const { chromium } = require('playwright');
const r = process.argv[2] || '01', out = `${__dirname}/stills/r${r}`;
require('fs').mkdirSync(out, { recursive: true });
const URL = 'file:///home/user/claude-use-01/site/orbit/index.html';
(async () => {
  const b = await chromium.launch(); const errs = [];
  const open = async (w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL, { waitUntil: 'networkidle' }); await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await p.waitForTimeout(500); return p; };
  // P1 hero
  let p = await open(1440, 900); await p.screenshot({ path: `${out}/P1.png` });
  // P2/P3 feature steps: scroll so step i is at viewport centre
  for (const [i, n] of [[0, 'P2a'], [1, 'P2'], [2, 'P3']]) {
    await p.evaluate(i => document.querySelectorAll('.step')[i].scrollIntoView({ block: 'center' }), i);
    await p.waitForTimeout(700); await p.screenshot({ path: `${out}/${n}.png` });
  }
  await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0); }); await p.waitForTimeout(400);
  // drag test
  await p.evaluate(() => document.querySelector('.hero .stage').scrollIntoView({ block: 'end' })); await p.waitForTimeout(300);
  const c = await p.locator('#card').boundingBox(), d = await p.locator('#drop').boundingBox();
  await p.mouse.move(c.x + c.width / 2, c.y + c.height / 2); await p.mouse.down();
  await p.mouse.move(d.x + d.width / 2, d.y + d.height / 2, { steps: 12 }); await p.mouse.up();
  await p.waitForTimeout(500); await p.screenshot({ path: `${out}/I1.png` });
  await p.waitForTimeout(2200); await p.screenshot({ path: `${out}/I2.png` });
  const st = await p.evaluate(() => [document.querySelector('#qn')?.textContent, document.querySelector('#lane-t .blk:last-child .st')?.textContent, document.querySelector('#t-h')?.textContent]);
  console.log('drag result', st);
  await p.click('#try-btn'); await p.waitForTimeout(300);
  console.log('reset', await p.evaluate(() => [!!document.querySelector('#card'), document.querySelector('#qn').textContent]));
  await p.click('#try-btn'); await p.waitForTimeout(2600);
  console.log('auto', await p.evaluate(() => document.querySelector('#lane-t .blk:last-child .st')?.textContent));
  await p.evaluate(() => { scrollTo(0, 0); document.querySelector('header').style.position = 'relative'; }); await p.waitForTimeout(300);
  await p.screenshot({ path: `${out}/P4.png`, fullPage: true });
  // tap test (click without moving)
  await p.reload({ waitUntil: 'networkidle' }); await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await p.waitForTimeout(400);
  await p.locator('#card').scrollIntoViewIfNeeded(); await p.locator('#card').click(); await p.waitForTimeout(2700);
  console.log('tap', await p.evaluate(() => document.querySelector('#lane-t .blk:last-child .st')?.textContent));
  // tour: viewport shots while scrolling (true sticky behaviour)
  await p.reload({ waitUntil: 'networkidle' }); await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await p.waitForTimeout(400);
  const H = await p.evaluate(() => document.documentElement.scrollHeight); let k = 0;
  for (let y = 0; y < H; y += 800) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(1300); await p.screenshot({ path: `${out}/tour${String(k++).padStart(2, '0')}.png` }); }
  console.log('desk height', await p.evaluate(() => document.documentElement.scrollHeight));
  // tablet + mobile
  for (const [n, w, h] of [['T1', 820, 1180], ['M1', 390, 844]]) {
    const q = await open(w, h); await q.evaluate(() => { document.querySelector('header').style.position = 'relative'; }); await q.screenshot({ path: `${out}/${n}.png`, fullPage: true });
    console.log(n, 'scrollW', await q.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight]));
    if (n === 'M1') { await q.locator('#try-btn').tap?.().catch(() => {}); }
  }
  console.log('errors', errs);
  await b.close();
})();
