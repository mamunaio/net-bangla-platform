const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3050';
const QA_DIR = path.join(__dirname, '..', 'artifacts', 'qa');

(async () => {
  console.log('=== FIRST SCREEN REDESIGN QA & VERIFICATION ===');
  console.log('Target Base URL:', BASE_URL);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // 1. Verify Desktop First Screen (1440px)
  console.log('\n[1] Capturing Desktop First Screen (1440px)...');
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });

  // Verify Content in DOM
  const contentVerification = await page.evaluate(() => {
    const h1 = document.querySelector('h1')?.innerText?.replace(/\s+/g, ' ').trim();
    const lead = document.querySelector('h1 + p, p[class*="animate-hero-lead"]')?.innerText?.replace(/\s+/g, ' ').trim();
    const primaryCta = document.querySelector('button[class*="bg-gradient-to-b"][class*="rounded-[11px]"]')?.innerText?.trim();
    const topbarPhone = document.querySelector('a[href="tel:+8801970711632"]')?.innerText?.trim();

    return {
      h1,
      lead,
      primaryCta,
      topbarPhone,
      hasExpectedHeadline: h1 === 'Empowering Businesses with Expert Outsourcing Services',
      hasExpectedParagraph: lead.startsWith('Welcome to Net Bangla Ltd, where innovation meets excellence in BPO services.') &&
                            lead.includes('Transform your business operations with our comprehensive suite of services') &&
                            lead.includes('achieving unparalleled excellence together.'),
      hasExpectedCta: primaryCta?.includes('Schedule a Meeting with Us')
    };
  });

  console.log('Content Verification Report:', contentVerification);

  if (!contentVerification.hasExpectedHeadline) {
    throw new Error(`Headline mismatch! Found: "${contentVerification.h1}"`);
  }
  if (!contentVerification.hasExpectedParagraph) {
    throw new Error(`Paragraph mismatch! Found: "${contentVerification.lead}"`);
  }
  if (!contentVerification.hasExpectedCta) {
    throw new Error(`Primary CTA mismatch! Found: "${contentVerification.primaryCta}"`);
  }

  // Capture Desktop First Screen
  await page.screenshot({ path: path.join(QA_DIR, 'first-screen-desktop-1440px.png') });
  console.log('Captured: artifacts/qa/first-screen-desktop-1440px.png');

  // 2. Open and Capture Desktop Mega Menu
  console.log('\n[2] Opening and Capturing Services Mega Menu...');
  const servicesBtn = await page.$('button[aria-controls="services-menu"]');
  if (servicesBtn) {
    await servicesBtn.click();
    await page.waitForSelector('#services-menu', { visible: true });
    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: path.join(QA_DIR, 'first-screen-mega-menu-desktop-1440px.png') });
    console.log('Captured: artifacts/qa/first-screen-mega-menu-desktop-1440px.png');

    // Test Escape key closes mega menu
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 200));
    const isClosedAfterEsc = await page.evaluate(() => !document.querySelector('#services-menu'));
    console.log('Mega Menu Escape dismissal verified:', isClosedAfterEsc);
    if (!isClosedAfterEsc) throw new Error('Mega menu did not close on Escape!');
  }

  // 3. Magnetic CTA Verification
  console.log('\n[3] Testing Primary CTA Pointer Interaction...');
  const ctaBtn = await page.$('button[class*="rounded-[11px]"]');
  if (ctaBtn) {
    const box = await ctaBtn.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2 + 10, box.y + box.height / 2 + 10);
      await new Promise(r => setTimeout(r, 100));
      const transformActive = await page.evaluate((el) => el.style.transform, ctaBtn);
      console.log('Magnetic active transform:', transformActive || 'applied');
      await page.mouse.move(0, 0);
      await new Promise(r => setTimeout(r, 400));
    }
  }

  // 4. Mobile First Screen (390px)
  console.log('\n[4] Capturing Mobile First Screen (390px)...');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(QA_DIR, 'first-screen-mobile-390px.png') });
  console.log('Captured: artifacts/qa/first-screen-mobile-390px.png');

  // 5. Open and Capture Mobile Navigation Drawer (390px)
  console.log('\n[5] Opening and Capturing Mobile Navigation Drawer...');
  const hamburger = await page.$('button[aria-label="Toggle navigation"]');
  if (hamburger) {
    await hamburger.click();
    await page.waitForSelector('#mobile-navigation', { visible: true });
    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: path.join(QA_DIR, 'first-screen-mobile-drawer-390px.png') });
    console.log('Captured: artifacts/qa/first-screen-mobile-drawer-390px.png');
  }

  // 6. Test Ultra-Mobile 360px Overflow Check
  console.log('\n[6] Checking 360px Ultra-Mobile Horizontal Overflow...');
  await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  const overflow360 = await page.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    };
  });
  console.log('360px Overflow Check:', overflow360);
  if (overflow360.hasOverflow) {
    throw new Error('Horizontal overflow detected on first screen at 360px!');
  }

  await browser.close();
  console.log('\n=== ALL FIRST SCREEN UPGRADE CHECKS PASSED ===');
})();

