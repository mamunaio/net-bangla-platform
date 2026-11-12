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
      await new Promise(r => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 200));
}

(async () => {
  console.log('=== VERIFYING POLISHED BRAND INTEGRATION ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // 1. Check Header logo size and collision at various viewports
  const widths = [1440, 1024, 840, 768, 390, 360];
  const headerMetrics = {};

  for (const w of widths) {
    await page.setViewport({ width: w, height: 800, isMobile: w < 768, hasTouch: w < 768 });
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });

    const metrics = await page.evaluate(() => {
      const header = document.querySelector('header');
      const logo = document.querySelector('header img[src*="net-bangla-logo"]');
      const nav = document.querySelector('header nav');
      const contactBtn = document.querySelector('header a[href*="enquiry"], header button');
      
      const headerRect = header ? header.getBoundingClientRect() : null;
      const logoRect = logo ? logo.getBoundingClientRect() : null;
      const navRect = nav && window.getComputedStyle(nav).display !== 'none' ? nav.getBoundingClientRect() : null;

      // Check collision between logo and nav
      let hasCollision = false;
      if (logoRect && navRect) {
        hasCollision = logoRect.right > navRect.left;
      }

      return {
        headerHeight: headerRect ? Math.round(headerRect.height) : null,
        logoWidth: logoRect ? Math.round(logoRect.width) : null,
        logoHeight: logoRect ? Math.round(logoRect.height) : null,
        aspectRatio: logoRect ? (logoRect.width / logoRect.height).toFixed(3) : null,
        hasCollision,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth
      };
    });

    headerMetrics[w] = metrics;
    console.log(`[Viewport ${w}px]`, metrics);

    // Assertions
    if (metrics.hasOverflow) {
      throw new Error(`Horizontal overflow detected at ${w}px!`);
    }
    if (metrics.hasCollision) {
      throw new Error(`Nav collision with logo detected at ${w}px!`);
    }

    if (w >= 1024) {
      // Must be approximately 150-160px on desktop
      if (metrics.logoWidth < 145 || metrics.logoWidth > 165) {
        throw new Error(`Desktop logo width expected 150-160px, got ${metrics.logoWidth}px`);
      }
      if (metrics.headerHeight < 88 || metrics.headerHeight > 90) {
        throw new Error(`Desktop header height changed! Expected 88-89px, got ${metrics.headerHeight}px`);
      }
    } else if (w === 390 || w === 360) {
      // Must be approximately 125-135px on mobile
      if (metrics.logoWidth < 120 || metrics.logoWidth > 140) {
        throw new Error(`Mobile logo width expected 125-135px, got ${metrics.logoWidth}px`);
      }
      if (metrics.headerHeight < 76 || metrics.headerHeight > 78) {
        throw new Error(`Mobile header height changed! Expected 76-77px, got ${metrics.headerHeight}px`);
      }
    }
  }

  // 2. Check About page: Ensure portraits showcase and badges are removed
  console.log('\n[2] Checking /about page content clean-up...');
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  const aboutCheck = await page.evaluate(() => {
    const text = document.body.innerText;
    const hasShowcaseText = text.includes('Supplied Executive Portraits');
    const hasPendingBadge = text.includes('Portrait Pending Confirmation');
    const hasMappingNote = text.includes('Portrait-to-person mapping');
    const hasDimensionText = text.includes('291 × 376') || text.includes('587 × 587');
    
    // Check initials are present
    const hasMR = Array.from(document.querySelectorAll('article')).some(a => a.textContent.includes('MR') && a.textContent.includes('Mamunur'));
    const hasAS = Array.from(document.querySelectorAll('article')).some(a => a.textContent.includes('AS') && a.textContent.includes('Abu Sama'));

    return {
      hasShowcaseText,
      hasPendingBadge,
      hasMappingNote,
      hasDimensionText,
      hasMR,
      hasAS
    };
  });
  console.log('About Content Verification:', aboutCheck);

  if (aboutCheck.hasShowcaseText || aboutCheck.hasPendingBadge || aboutCheck.hasMappingNote || aboutCheck.hasDimensionText) {
    throw new Error('Public About page still contains internal showcase or preparation text!');
  }
  if (!aboutCheck.hasMR || !aboutCheck.hasAS) {
    throw new Error('Initials MR or AS missing from leadership profile cards!');
  }

  // 3. Capture Screenshots
  console.log('\n[3] Capturing polished verification screenshots...');
  
  // Desktop 1440px
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'polished-home-1440px-full.png'), fullPage: true });

  const header1440 = await page.$('header');
  if (header1440) {
    await header1440.screenshot({ path: path.join(QA_DIR, 'polished-header-1440px.png') });
  }

  // Tablet 768px
  await page.setViewport({ width: 768, height: 1024 });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  const header768 = await page.$('header');
  if (header768) {
    await header768.screenshot({ path: path.join(QA_DIR, 'polished-header-768px.png') });
  }

  // Mobile 390px
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'polished-home-390px-full.png'), fullPage: true });

  const header390 = await page.$('header');
  if (header390) {
    await header390.screenshot({ path: path.join(QA_DIR, 'polished-header-390px.png') });
  }

  // About 1440px
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'polished-about-1440px-full.png'), fullPage: true });

  const leadershipElem = await page.$('#leadership');
  if (leadershipElem) {
    await leadershipElem.screenshot({ path: path.join(QA_DIR, 'polished-leadership-about-1440px.png') });
  }

  // About 390px
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  await scrollPage(page);
  await page.screenshot({ path: path.join(QA_DIR, 'polished-about-390px-full.png'), fullPage: true });

  await browser.close();
  console.log('\n=== POLISHED VERIFICATION COMPLETE & PASSED ===');
})();
