const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', 'artifacts', 'clinia-inspection');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

(async () => {
  console.log('=== INSPECTING ALL HOMEPAGE SECTIONS ON CLINIA.COM ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('https://clinia.com/', { waitUntil: 'networkidle2' });

  // 1. Capture full page desktop
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-homepage-1440px-full.png'), fullPage: true });
  console.log('Saved: clinia-homepage-1440px-full.png');

  // 2. Capture mobile full page
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('https://clinia.com/', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-homepage-390px-full.png'), fullPage: true });
  console.log('Saved: clinia-homepage-390px-full.png');

  // 3. Switch back to 1440px and inspect each section
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('https://clinia.com/', { waitUntil: 'networkidle2' });

  const sectionsData = await page.evaluate(() => {
    const sections = Array.from(document.querySelectorAll('main > section, header, footer, [class*="section"]'));
    return sections.map((sec, i) => {
      const s = window.getComputedStyle(sec);
      const h2 = sec.querySelector('h1, h2, h3');
      const h2Style = h2 ? window.getComputedStyle(h2) : null;
      const p = sec.querySelector('p');
      const pStyle = p ? window.getComputedStyle(p) : null;

      return {
        index: i,
        className: sec.className,
        tagName: sec.tagName,
        id: sec.id,
        bg: s.backgroundColor,
        color: s.color,
        padding: s.padding,
        heading: h2 ? {
          tag: h2.tagName,
          text: h2.innerText.trim().slice(0, 80),
          fontFamily: h2Style ? h2Style.fontFamily : '',
          fontSize: h2Style ? h2Style.fontSize : '',
          fontWeight: h2Style ? h2Style.fontWeight : '',
          lineHeight: h2Style ? h2Style.lineHeight : ''
        } : null,
        pText: p ? p.innerText.trim().slice(0, 100) : null,
        buttons: Array.from(sec.querySelectorAll('a, button')).map(b => b.innerText.trim()).filter(Boolean).slice(0, 3)
      };
    });
  });

  fs.writeFileSync(path.join(OUTPUT_DIR, 'clinia-sections-structure.json'), JSON.stringify(sectionsData, null, 2));
  console.log('Found', sectionsData.length, 'sections.');
  console.log(JSON.stringify(sectionsData.slice(0, 10), null, 2));

  await browser.close();
})();

