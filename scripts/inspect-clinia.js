const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', 'artifacts', 'clinia-inspection');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

(async () => {
  console.log('=== INSPECTING CLINIA.COM IN PUPPETEER ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to https://clinia.com/...');
  await page.goto('https://clinia.com/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));

  // Screenshot 1: Desktop First Screen
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-desktop-hero.png') });
  console.log('Saved: clinia-desktop-hero.png');

  // Extract computed styles of key elements
  const designData = await page.evaluate(() => {
    function getStyles(sel) {
      const el = document.querySelector(sel);
      if (!el) return null;
      const s = window.getComputedStyle(el);
      return {
        tag: el.tagName,
        fontFamily: s.fontFamily,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: s.lineHeight,
        letterSpacing: s.letterSpacing,
        color: s.color,
        backgroundColor: s.backgroundColor,
        borderRadius: s.borderRadius,
        border: `${s.borderWidth} ${s.borderStyle} ${s.borderColor}`,
        padding: s.padding,
        margin: s.margin
      };
    }

    const bodyStyle = window.getComputedStyle(document.body);
    const h1Style = getStyles('h1');
    const heroP = getStyles('h1 + p, main p, header + main p');
    const headerStyle = getStyles('header, nav');
    const buttons = Array.from(document.querySelectorAll('a, button'))
      .filter(el => {
        const text = el.innerText.trim();
        const s = window.getComputedStyle(el);
        return s.display !== 'none' && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.borderWidth !== '0px') && text.length > 0 && text.length < 35;
      })
      .slice(0, 6)
      .map(el => {
        const s = window.getComputedStyle(el);
        return {
          text: el.innerText.trim(),
          fontFamily: s.fontFamily,
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          color: s.color,
          backgroundColor: s.backgroundColor,
          borderRadius: s.borderRadius,
          border: `${s.borderWidth} ${s.borderStyle} ${s.borderColor}`,
          padding: s.padding,
          hasSvg: !!el.querySelector('svg'),
          innerHTML: el.innerHTML.slice(0, 300)
        };
      });

    // Check nav links and dropdown triggers
    const navItems = Array.from(document.querySelectorAll('nav a, header a, header button')).map(el => ({
      text: el.innerText.trim(),
      tag: el.tagName,
      hasArrow: !!el.querySelector('svg'),
      classes: el.className
    })).filter(x => x.text.length > 0 && x.text.length < 30);

    // Check hero structure
    const heroContainer = document.querySelector('main > section:first-of-type, section');
    const heroVisual = document.querySelector('svg, canvas, [class*="graph"], [class*="network"], [class*="diagram"]');

    return {
      bodyBg: bodyStyle.backgroundColor,
      bodyColor: bodyStyle.color,
      bodyFont: bodyStyle.fontFamily,
      h1: h1Style,
      heroP,
      header: headerStyle,
      buttons,
      navItems,
      heroVisualFound: !!heroVisual,
      heroVisualTag: heroVisual ? heroVisual.tagName : null
    };
  });

  fs.writeFileSync(path.join(OUTPUT_DIR, 'clinia-design-tokens.json'), JSON.stringify(designData, null, 2));
  console.log('Saved design tokens:', JSON.stringify(designData, null, 2));

  // Try opening a navigation dropdown
  console.log('Testing navigation dropdown...');
  const navDropdownTrigger = await page.$('header nav button, header nav a[aria-haspopup], header button:not([aria-label="Toggle navigation"])');
  if (navDropdownTrigger) {
    try {
      await navDropdownTrigger.hover();
      await new Promise(r => setTimeout(r, 600));
      await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-nav-dropdown-hover.png') });
      console.log('Saved: clinia-nav-dropdown-hover.png');
    } catch (e) {
      console.log('Dropdown hover error:', e.message);
    }
  }

  // Scroll down to capture interactive sections
  console.log('Scrolling down to inspect interactive sections...');
  await page.evaluate(() => window.scrollBy(0, 1000));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-interactive-section-1.png') });

  await page.evaluate(() => window.scrollBy(0, 1200));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-interactive-section-2.png') });

  // Mobile Viewport (390px)
  console.log('Switching to mobile viewport 390px...');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('https://clinia.com/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-mobile-hero.png') });
  console.log('Saved: clinia-mobile-hero.png');

  // Try opening mobile menu
  const mobileToggle = await page.$('header button[aria-label*="menu" i], header button[aria-expanded], header button:has(svg)');
  if (mobileToggle) {
    try {
      await mobileToggle.click();
      await new Promise(r => setTimeout(r, 600));
      await page.screenshot({ path: path.join(OUTPUT_DIR, 'clinia-mobile-menu.png') });
      console.log('Saved: clinia-mobile-menu.png');
    } catch (e) {
      console.log('Mobile menu error:', e.message);
    }
  }

  await browser.close();
  console.log('=== CLINIA INSPECTION COMPLETE ===');
})();

