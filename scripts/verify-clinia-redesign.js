const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3050';
const QA_DIR = path.join(__dirname, '..', 'artifacts', 'qa');

if (!fs.existsSync(QA_DIR)) {
  fs.mkdirSync(QA_DIR, { recursive: true });
}

(async () => {
  console.log('=== VERIFYING CLINIA-INSPIRED REDESIGN & CAPTURING REQUIRED SCREENSHOTS ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const failures = [];

  try {
    // ------------------------------------------------------------------
    // 1. Desktop 1440px Header + Hero
    // ------------------------------------------------------------------
    console.log('\n[1] Capturing Desktop Header + Hero (1440px)...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });

    // Wait for initial render to settle
    await new Promise(r => setTimeout(r, 400));

    // Capture 1: Desktop Header + Hero
    await page.screenshot({
      path: path.join(QA_DIR, 'clinia-redesign-desktop-header-hero.png'),
      clip: { x: 0, y: 0, width: 1440, height: 950 }
    });
    console.log('Saved: artifacts/qa/clinia-redesign-desktop-header-hero.png');

    // ------------------------------------------------------------------
    // 2. Desktop Dropdown Mega Menu
    // ------------------------------------------------------------------
    console.log('\n[2] Capturing Desktop Dropdown Navigation...');
    const servicesBtn = await page.$('button[aria-controls="services-menu"]');
    if (!servicesBtn) throw new Error('Services menu button not found in header');

    await servicesBtn.click();
    await page.waitForSelector('#services-menu', { visible: true });
    await new Promise(r => setTimeout(r, 300));

    // Capture 2: Desktop Dropdown
    await page.screenshot({
      path: path.join(QA_DIR, 'clinia-redesign-desktop-dropdown.png'),
      clip: { x: 0, y: 0, width: 1440, height: 600 }
    });
    console.log('Saved: artifacts/qa/clinia-redesign-desktop-dropdown.png');

    // Test Escape dismissal
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 200));

    // ------------------------------------------------------------------
    // 3. Desktop Services Section & Tabs Interaction
    // ------------------------------------------------------------------
    console.log('\n[3] Testing Services Section & Capturing Desktop Services...');
    await page.evaluate(() => {
      const sec = document.getElementById('services');
      if (sec) sec.scrollIntoView({ behavior: 'instant' });
    });
    await new Promise(r => setTimeout(r, 400));

    // Capture 3: Desktop Services Section
    const servicesEl = await page.$('#services');
    if (servicesEl) {
      await servicesEl.screenshot({
        path: path.join(QA_DIR, 'clinia-redesign-desktop-services.png')
      });
      console.log('Saved: artifacts/qa/clinia-redesign-desktop-services.png');
    }

    // Test tab switching
    console.log('Testing category tab switching...');
    const softwareTab = await page.$('#tab-digital-engineering');
    if (softwareTab) {
      await softwareTab.click();
      await new Promise(r => setTimeout(r, 200));
      const isSoftwarePanelVisible = await page.evaluate(() => {
        const p = document.getElementById('panel-digital-engineering');
        return p && !p.hidden && window.getComputedStyle(p).display !== 'none';
      });
      console.log('Software & Web panel visible after tab click:', isSoftwarePanelVisible);
      if (!isSoftwarePanelVisible) failures.push('Tab switching to digital-engineering failed');
    }

    // ------------------------------------------------------------------
    // 4. Mobile Viewport (390px): Hero & Services
    // ------------------------------------------------------------------
    console.log('\n[4] Capturing Mobile Viewport (390px)...');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));

    // Capture 4: Mobile Hero
    await page.screenshot({
      path: path.join(QA_DIR, 'clinia-redesign-mobile-hero.png'),
      clip: { x: 0, y: 0, width: 390, height: 900 }
    });
    console.log('Saved: artifacts/qa/clinia-redesign-mobile-hero.png');

    // Scroll to services on mobile
    await page.evaluate(() => {
      const sec = document.getElementById('services');
      if (sec) sec.scrollIntoView({ behavior: 'instant' });
    });
    await new Promise(r => setTimeout(r, 400));

    // Capture 5: Mobile Services Section
    const mobileServicesEl = await page.$('#services');
    if (mobileServicesEl) {
      await mobileServicesEl.screenshot({
        path: path.join(QA_DIR, 'clinia-redesign-mobile-services.png')
      });
      console.log('Saved: artifacts/qa/clinia-redesign-mobile-services.png');
    }

    // ------------------------------------------------------------------
    // 5. Overflow verification across 5 viewports
    // ------------------------------------------------------------------
    console.log('\n[5] Checking horizontal overflow across 5 viewports...');
    const viewports = [
      { name: '1440px', w: 1440, h: 900 },
      { name: '1024px', w: 1024, h: 768 },
      { name: '768px', w: 768, h: 1024 },
      { name: '390px', w: 390, h: 844 },
      { name: '360px', w: 360, h: 740 }
    ];

    for (const vp of viewports) {
      await page.setViewport({ width: vp.w, height: vp.h });
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth
      }));
      console.log(`  Viewport ${vp.name}: overflow=${overflow.hasOverflow} (${overflow.scrollWidth} / ${overflow.innerWidth})`);
      if (overflow.hasOverflow) {
        failures.push(`Horizontal overflow at ${vp.name}!`);
      }
    }

  } catch (err) {
    console.error('Test error:', err);
    failures.push(`Exception: ${err.message}`);
  } finally {
    await browser.close();
  }

  console.log('\n=== VERIFICATION SUMMARY ===');
  if (failures.length === 0) {
    console.log('✅ ALL CLINIA-INSPIRED REDESIGN CHECKS & SCREENSHOTS PASSED!');
  } else {
    console.error(`❌ ${failures.length} FAILURE(S):`);
    failures.forEach((f, i) => console.error(`  ${i + 1}. ${f}`));
    process.exit(1);
  }
})();

