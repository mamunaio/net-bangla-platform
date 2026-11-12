const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3050';
const QA_DIR = path.join(__dirname, '..', 'artifacts', 'qa');

async function scrollPage(page) {
  await page.evaluate(async () => {
    const sections = document.querySelectorAll('section, header, footer');
    for (const sec of sections) {
      sec.scrollIntoView({ behavior: 'auto', block: 'center' });
      await new Promise(r => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 300));
}

(async () => {
  console.log('=== BRAND ASSETS QA CAPTURE ===');
  console.log('Base URL:', BASE_URL);
  console.log('Output Dir:', QA_DIR);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Helper for overflow checking
  async function checkOverflow(width, name) {
    await page.setViewport({ width, height: 800 });
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
    const overflow = await page.evaluate(() => {
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth
      };
    });
    console.log(`[${name} ${width}px Overflow]`, overflow);
    if (overflow.hasOverflow) {
      throw new Error(`Horizontal overflow detected at ${width}px on ${name}`);
    }
  }

  // 1. 1440px Desktop Captures
  console.log('\n[1] Capturing 1440px Desktop...');
  await page.setViewport({ width: 1440, height: 900 });

  // Home Desktop
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'brand-home-1440px-full.png'), fullPage: true });

  // Header close-up desktop
  const headerElem = await page.$('header');
  if (headerElem) {
    await headerElem.screenshot({ path: path.join(QA_DIR, 'brand-header-1440px.png') });
  }

  // Footer close-up desktop
  const footerElem = await page.$('footer');
  if (footerElem) {
    await footerElem.screenshot({ path: path.join(QA_DIR, 'brand-footer-1440px.png') });
  }

  // Partners / Credentials close-up desktop
  const partnersElem = await page.$('#partners');
  if (partnersElem) {
    await partnersElem.screenshot({ path: path.join(QA_DIR, 'brand-credentials-home-1440px.png') });
  }

  // About Desktop
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'brand-about-1440px-full.png'), fullPage: true });

  // Leadership section close-up on About (with prepared portraits)
  const leadershipElem = await page.$('#leadership');
  if (leadershipElem) {
    await leadershipElem.screenshot({ path: path.join(QA_DIR, 'brand-leadership-about-1440px.png') });
  }

  // Credentials section close-up on About
  const aboutCredElem = await page.evaluateHandle(() => {
    const sections = Array.from(document.querySelectorAll('section'));
    return sections.find(s => s.textContent.includes('Credentials & relationships') || s.textContent.includes('BASIS & BACCO'));
  });
  if (aboutCredElem && aboutCredElem.asElement()) {
    await aboutCredElem.asElement().screenshot({ path: path.join(QA_DIR, 'brand-credentials-about-1440px.png') });
  }

  // 2. 390px Mobile Captures
  console.log('\n[2] Capturing 390px Mobile...');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  // Home Mobile
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'brand-home-390px-full.png'), fullPage: true });

  // Header close-up mobile
  const mobileHeader = await page.$('header');
  if (mobileHeader) {
    await mobileHeader.screenshot({ path: path.join(QA_DIR, 'brand-header-390px.png') });
  }

  // Footer close-up mobile
  const mobileFooter = await page.$('footer');
  if (mobileFooter) {
    await mobileFooter.screenshot({ path: path.join(QA_DIR, 'brand-footer-390px.png') });
  }

  // About Mobile
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'brand-about-390px-full.png'), fullPage: true });

  // 3. 360px Ultra-Mobile Overflow & Layout Checks
  console.log('\n[3] Testing 360px Ultra-Mobile Layout & Overflow...');
  await checkOverflow(360, 'Home');

  await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  const aboutOverflow360 = await page.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    };
  });
  console.log('[About 360px Overflow]', aboutOverflow360);
  if (aboutOverflow360.hasOverflow) {
    throw new Error('Horizontal overflow on /about at 360px');
  }

  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'brand-home-360px-full.png'), fullPage: true });

  // 4. Verify office image preservation
  console.log('\n[4] Verifying office image preservation...');
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  const officeImageCheck = await page.evaluate(() => {
    const img = document.querySelector('img[src*="operations.jpg"], img[alt*="operations" i], img[alt*="facility" i]');
    return {
      found: !!img,
      src: img ? img.src : null,
      naturalWidth: img ? img.naturalWidth : null,
      naturalHeight: img ? img.naturalHeight : null
    };
  });
  console.log('Office Image Check:', officeImageCheck);

  // 5. Verify logo image properties in DOM
  const logoCheck = await page.evaluate(() => {
    const headerLogo = document.querySelector('header img[src*="net-bangla-logo"]');
    const footerLogo = document.querySelector('footer img[src*="net-bangla-logo"]');
    const basisLogo = document.querySelector('img[src*="basis-logo"]');
    const baccoLogo = document.querySelector('img[src*="bacco-logo"]');
    return {
      headerLogo: headerLogo ? { naturalWidth: headerLogo.naturalWidth, naturalHeight: headerLogo.naturalHeight, clientHeight: headerLogo.clientHeight } : null,
      footerLogo: footerLogo ? { naturalWidth: footerLogo.naturalWidth, naturalHeight: footerLogo.naturalHeight, clientHeight: footerLogo.clientHeight } : null,
      basisLogo: basisLogo ? { naturalWidth: basisLogo.naturalWidth, naturalHeight: basisLogo.naturalHeight } : null,
      baccoLogo: baccoLogo ? { naturalWidth: baccoLogo.naturalWidth, naturalHeight: baccoLogo.naturalHeight } : null,
    };
  });
  console.log('\n[5] Brand Image DOM Verification:', logoCheck);

  await browser.close();
  console.log('\n=== BRAND ASSETS QA CAPTURE COMPLETE ===');
})();

