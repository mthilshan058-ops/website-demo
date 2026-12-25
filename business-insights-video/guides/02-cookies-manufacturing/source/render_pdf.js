// Renders guide.html to an A4 PDF and page PNG previews with Playwright Chromium.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [out, prevDir] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'guide.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (prevDir) {
    await p.setViewportSize({ width: 794, height: 1123 });
    const pages = await p.$$('section.page');
    for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: `${prevDir}/page${i + 1}.png` });
    // overflow check
    const o = await p.evaluate(() => [...document.querySelectorAll('section.page .in')].map(e => [...e.children].map(c => c.getBoundingClientRect().bottom - e.getBoundingClientRect().bottom).reduce((a, b) => Math.max(a, b), -1e9)));
    console.log('overflow px per page (>0 = clipped):', o.map(v => v.toFixed(1)).join(', '));
  }
  await b.close();
})();
