// Render the Orbit page, freeze it into a static, script-free HTML for Figma import.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const W = +(process.argv[2] || 1280), out = process.argv[3];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: 900 } });
  await p.goto('file:///home/user/claude-use-01/site/orbit/index.html');
  await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await p.waitForTimeout(900);
  const desk = W > 1080;
  const caps = [];
  if (desk) {
    for (let i = 0; i < 3; i++) {
      await p.evaluate(i => { const s = document.querySelectorAll('#steps .step')[i]; scrollTo(0, s.getBoundingClientRect().top + scrollY - 200); }, i);
      await p.waitForTimeout(1500);
      caps.push(await p.evaluate(() => {
        const st = document.querySelector('.pin .stage'); const f = st.querySelector('.fit');
        const c = st.cloneNode(true); c.classList.add('cap');
        c.querySelector('.fit').style.height = f.offsetHeight + 'px'; c.style.width = st.offsetWidth + 'px'; c.style.flex = 'none';
        return c.outerHTML;
      }));
    }
  }
  // settle other in-view effects
  for (const sel of ['.nl', '.mst']) { await p.evaluate(sel => document.querySelectorAll(sel).forEach(e => e.scrollIntoView({ block: 'center' })), sel); await p.waitForTimeout(1200); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600);
  const html = await p.evaluate(({ caps, desk }) => {
    const d = document;
    d.querySelectorAll('script').forEach(s => s.remove());
    d.querySelectorAll('.pre').forEach(e => e.classList.remove('pre'));
    const nn = d.getElementById('ncount'); if (nn) nn.textContent = '새 알림 2';
    const q = d.querySelector('.qa details'); if (q) q.open = true;
    if (desk) {
      d.querySelector('.pin').remove();
      d.querySelectorAll('#steps .step').forEach((s, i) => {
        s.classList.add('on'); s.classList.remove('past');
        s.querySelectorAll('li').forEach((l, k) => l.classList.toggle('at', k === 0));
        const m = s.querySelector('.mst'); if (m) m.remove();
        s.insertAdjacentHTML('beforeend', caps[i]);
      });
    }
    const css = `header{position:relative!important}
*{animation:none!important}.flt,.hero .try{opacity:1!important;transform:none!important}
.qa summary::after{content:'+'!important;background:none!important;width:auto!important;height:auto!important;font-size:24px;font-weight:300;line-height:1;transform:none!important}.qa details[open] summary::after{content:'\u2212'!important}
${desk ? `.feat{grid-template-columns:minmax(0,1fr)!important}.steps{display:block}
#steps .step{display:grid!important;grid-template-columns:minmax(0,1fr) auto;gap:clamp(32px,4vw,64px);min-height:0!important;opacity:1!important;transform:none!important;margin-bottom:clamp(96px,8vw,128px);align-items:center}
#steps .step:last-child{margin-bottom:0}.si{position:static!important}
.cap{padding:20px 0 20px 20px!important;border-radius:var(--r)}.cap .fit{border-radius:14px 0 0 14px;overflow:hidden;position:relative}` : ''}`;
    d.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
    d.querySelectorAll('link[rel=preconnect],link[rel=stylesheet]').forEach(l => l.remove());
    d.documentElement.style.setProperty('--font', '"Pretendard Variable"');
    return '<!DOCTYPE html>\n' + d.documentElement.outerHTML;
  }, { caps, desk });
  let fin = html.replace(/font-family:\s*"?Pretendard Variable"?/g, 'font-family:"Pretendard Variable"');
  if (!desk) { // html_to_figma renders at 1280 wide: force the phone rules and fix viewport units
    fin = fin.replace(/@media ?\(max-width:(1080|760|600|480)px\)/g, '@media all').replace(/@media ?\(min-width:1081px\)/g, '@media not all')
      .replace(/(^|[^\w.#-])(\d*\.?\d+)vw/g, (m, p, n) => p + (n * W / 100).toFixed(2) + 'px')
      .replace(/(^|[^\w.#-])(\d*\.?\d+)vh/g, (m, p, n) => p + (n * 8.44).toFixed(2) + 'px')
      .replace('</head>', `<style>html,body{width:${W}px!important;max-width:${W}px;overflow-x:hidden}</style></head>`);
  }
  if (desk && W !== 1280) { // html_to_figma renders at 1280 wide: pin the wider desktop width and its breakpoints
    fin = fin.replace(/@media ?\(min-width:1280px\) and \(max-width:1439px\)/g, W >= 1440 ? '@media not all' : '@media all')
      .replace(/@media ?\(min-width:1081px\) and \(max-width:1279px\)/g, '@media not all')
      .replace(/(^|[^\w.#-])(\d*\.?\d+)vw/g, (m, p, n) => p + (n * W / 100).toFixed(2) + 'px')
      .replace('</head>', `<style>html,body{width:${W}px!important;max-width:${W}px;overflow-x:hidden}</style></head>`);
  }
  fs.writeFileSync(out, fin);
  // verify the frozen file renders
  const q = await b.newPage({ viewport: { width: desk ? W : 1280, height: 900 } });
  await q.goto('file://' + out); await q.waitForTimeout(500);
  await q.screenshot({ path: out.replace('.html', '.png'), fullPage: true });
  console.log(out, html.length, await q.evaluate(() => document.documentElement.scrollHeight));
  await b.close();
})();
