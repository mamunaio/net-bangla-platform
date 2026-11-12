const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3050';
const QA_DIR = path.join(__dirname, '..', 'artifacts', 'qa');

const EXPECTED_SERVICES = [
  "BPO & Contact Center with CRM/CX",
  "Finance & Accounting (F&A) BPO",
  "IT BPO",
  "Data Analytics and Visualization",
  "Analytics Services & Business Intelligence (BI)",
  "Full Stack Website Development and UI/UX Design",
  "E-commerce Solutions",
  "B2B & B2C Lead Generation (AI based)",
  "Digital Marketing, Graphic & Branding",
  "AI-Powered Services",
  "Backend Development & Cloud Deployment (AWS / Azure)",
  "IT & Security Services"
];

(async () => {
  console.log('=== VERIFYING FIDELITY, SERVICES CATALOG & SCREENSHOTS ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // 1. Desktop 1440px First Screen & Content Checks
  console.log('\n[1] Checking Desktop First Screen (1440px)...');
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });

  const heroChecks = await page.evaluate(() => {
    const text = document.body.innerText;
    const hasUnsupportedClaim = text.includes("24/7 MISSION-CRITICAL INFRASTRUCTURE");
    const img = document.querySelector('section img[src*="operations.jpg"]');
    const altText = img?.getAttribute('alt');
    const isNeutralAlt = altText === "Business operations and technology workspace" || altText === "";

    return {
      hasUnsupportedClaim,
      altText,
      isNeutralAlt
    };
  });
  console.log('Hero checks:', heroChecks);
  if (heroChecks.hasUnsupportedClaim) {
    throw new Error('Unsupported infrastructure claim still present in hero!');
  }
  if (!heroChecks.isNeutralAlt) {
    throw new Error(`Placeholder image alt text is not neutral! Got: "${heroChecks.altText}"`);
  }

  // Capture clean Desktop First Screen
  await page.screenshot({ path: path.join(QA_DIR, 'first-screen-desktop-1440px.png') });
  console.log('Saved: artifacts/qa/first-screen-desktop-1440px.png');

  // 2. Open Mega Menu, Verify Opaque Background, Wait for Animation to Settle, Verify 12 Services
  console.log('\n[2] Checking Mega Menu Opaque Background & 12 Services Catalog...');
  const servicesBtn = await page.$('button[aria-controls="services-menu"]');
  if (!servicesBtn) throw new Error('Services menu button not found');

  await servicesBtn.click();
  await page.waitForSelector('#services-menu', { visible: true });
  // Wait 400ms for entrance transition and layout to fully settle
  await new Promise(r => setTimeout(r, 400));

  const megaMenuAnalysis = await page.evaluate((expectedList) => {
    const menu = document.querySelector('#services-menu');
    const style = window.getComputedStyle(menu);
    const bgColor = style.backgroundColor;
    
    // Check all service links inside menu
    const links = Array.from(menu.querySelectorAll('a')).map(a => a.innerText.trim());
    const foundAll = expectedList.every(expected => links.some(l => l.includes(expected)));
    const missing = expectedList.filter(expected => !links.some(l => l.includes(expected)));

    return {
      bgColor,
      isOpaque: bgColor === 'rgb(255, 255, 255)' || bgColor === '#ffffff' || !bgColor.includes('0.'),
      foundAll,
      missing,
      totalLinks: links.length
    };
  }, EXPECTED_SERVICES);

  console.log('Mega menu analysis:', megaMenuAnalysis);
  if (!megaMenuAnalysis.isOpaque) {
    throw new Error(`Mega menu background is not opaque! Got: ${megaMenuAnalysis.bgColor}`);
  }
  if (!megaMenuAnalysis.foundAll) {
    throw new Error(`Missing expected services in mega menu: ${JSON.stringify(megaMenuAnalysis.missing)}`);
  }

  // Capture settled Mega Menu screenshot
  await page.screenshot({ path: path.join(QA_DIR, 'first-screen-mega-menu-desktop-1440px.png') });
  console.log('Saved: artifacts/qa/first-screen-mega-menu-desktop-1440px.png');

  // Close mega menu with Escape
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 200));

  // 3. Magnetic CTA Reliability Test
  console.log('\n[3] Testing Fixed Button Hit Box & Reliable Click Target...');
  const ctaBtn = await page.$('button[class*="bg-gradient-to-b"][class*="rounded-[11px]"]');
  if (!ctaBtn) throw new Error('Primary CTA button not found');

  const btnBoxBefore = await ctaBtn.boundingBox();
  // Move mouse near edge of button
  await page.mouse.move(btnBoxBefore.x + 5, btnBoxBefore.y + 5);
  await new Promise(r => setTimeout(r, 150));

  const btnBoxDuringHover = await ctaBtn.boundingBox();
  const boxShiftX = Math.abs(btnBoxBefore.x - btnBoxDuringHover.x);
  const boxShiftY = Math.abs(btnBoxBefore.y - btnBoxDuringHover.y);
  console.log('Button container shift during hover:', { boxShiftX, boxShiftY });

  if (boxShiftX > 0.1 || boxShiftY > 0.1) {
    throw new Error('Button clickable bounding box moved! The outer button must remain fixed.');
  }

  // Test click reliability near edge: should open enquiry modal
  await page.mouse.click(btnBoxBefore.x + 5, btnBoxBefore.y + 5);
  await new Promise(r => setTimeout(r, 300));
  const isModalOpenAfterEdgeClick = await page.evaluate(() => {
    const d = document.querySelector('#enquiry-dialog');
    return d && d.open;
  });
  console.log('Modal opened from edge click:', isModalOpenAfterEdgeClick);
  if (!isModalOpenAfterEdgeClick) {
    throw new Error('Edge click on primary CTA failed to open modal!');
  }

  // Close modal
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 300));

  // 4. Mobile 390px Captures and Services Check
  console.log('\n[4] Checking Mobile 390px & Services Drawer...');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });

  // Capture Mobile First Screen
  await page.screenshot({ path: path.join(QA_DIR, 'first-screen-mobile-390px.png') });
  console.log('Saved: artifacts/qa/first-screen-mobile-390px.png');

  // Open mobile drawer and expand services accordion
  const hamburger = await page.$('button[aria-label="Toggle navigation"]');
  if (hamburger) {
    await hamburger.click();
    await page.waitForSelector('#mobile-navigation', { visible: true });
    
    // Expand services accordion
    const accordionBtn = await page.$('button[aria-controls="mobile-services-panel"]');
    if (accordionBtn) {
      await accordionBtn.click();
      await page.waitForSelector('#mobile-services-panel', { visible: true });
      await new Promise(r => setTimeout(r, 200));

      const mobileServicesCheck = await page.evaluate((expectedList) => {
        const panel = document.querySelector('#mobile-services-panel');
        const links = Array.from(panel.querySelectorAll('a')).map(a => a.innerText.trim());
        const foundAll = expectedList.every(expected => links.some(l => l.includes(expected)));
        const missing = expectedList.filter(expected => !links.some(l => l.includes(expected)));
        return { foundAll, missing, totalCount: links.length };
      }, EXPECTED_SERVICES);

      console.log('Mobile Services Check:', mobileServicesCheck);
      if (!mobileServicesCheck.foundAll) {
        throw new Error(`Mobile drawer missing services: ${JSON.stringify(mobileServicesCheck.missing)}`);
      }
    }

    await page.screenshot({ path: path.join(QA_DIR, 'first-screen-mobile-drawer-390px.png') });
    console.log('Saved: artifacts/qa/first-screen-mobile-drawer-390px.png');
  }

  // 5. 360px Ultra-Mobile Horizontal Overflow
  console.log('\n[5] Checking 360px Ultra-Mobile Overflow...');
  await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  const overflow360 = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    hasOverflow: document.documentElement.scrollWidth > window.innerWidth
  }));
  console.log('360px overflow:', overflow360);
  if (overflow360.hasOverflow) {
    throw new Error('Horizontal overflow detected on first screen at 360px!');
  }

  await browser.close();
  console.log('\n=== ALL FIDELITY CHECKS & SCREENSHOT CAPTURES PASSED ===');
})();

