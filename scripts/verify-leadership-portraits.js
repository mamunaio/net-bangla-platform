const puppeteer = require('puppeteer');
const path = require('path');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3050';
const QA_DIR = path.join(__dirname, '..', 'artifacts', 'qa');

async function scrollPage(page) {
  await page.evaluate(async () => {
    const sections = document.querySelectorAll('section, header, footer');
    for (const sec of sections) {
      sec.scrollIntoView({ behavior: 'auto', block: 'center' });
      await new Promise(r => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 200));
}

(async () => {
  console.log('=== LEADERSHIP PORTRAITS VERIFICATION ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // 1. Desktop 1440px
  console.log('\n[1] Checking Desktop 1440px...');
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  await scrollPage(page);

  const desktopReport = await page.evaluate(() => {
    const section = document.querySelector('#leadership');
    if (!section) return { error: 'Section #leadership not found' };

    const articles = Array.from(section.querySelectorAll('article'));
    if (articles.length !== 2) return { error: `Expected 2 articles, found ${articles.length}` };

    const [card1, card2] = articles;
    const img1 = card1.querySelector('img');
    const img2 = card2.querySelector('img');

    const container1 = img1 ? img1.parentElement : null;
    const container2 = img2 ? img2.parentElement : null;

    const r1 = container1 ? container1.getBoundingClientRect() : null;
    const r2 = container2 ? container2.getBoundingClientRect() : null;

    return {
      card1: {
        name: card1.querySelector('h3')?.textContent?.trim(),
        role: card1.querySelector('small')?.textContent?.trim(),
        hasImg: !!img1,
        imgSrc: img1?.src,
        naturalWidth: img1?.naturalWidth,
        naturalHeight: img1?.naturalHeight,
        isLoaded: img1?.complete && img1?.naturalWidth > 0,
        containerWidth: r1 ? Math.round(r1.width) : null,
        containerHeight: r1 ? Math.round(r1.height) : null,
        aspectRatio: r1 ? (r1.width / r1.height).toFixed(3) : null
      },
      card2: {
        name: card2.querySelector('h3')?.textContent?.trim(),
        role: card2.querySelector('small')?.textContent?.trim(),
        hasImg: !!img2,
        imgSrc: img2?.src,
        naturalWidth: img2?.naturalWidth,
        naturalHeight: img2?.naturalHeight,
        isLoaded: img2?.complete && img2?.naturalWidth > 0,
        containerWidth: r2 ? Math.round(r2.width) : null,
        containerHeight: r2 ? Math.round(r2.height) : null,
        aspectRatio: r2 ? (r2.width / r2.height).toFixed(3) : null
      }
    };
  });

  console.log('Desktop Report:', JSON.stringify(desktopReport, null, 2));

  // Assertions for Desktop
  if (!desktopReport.card1.isLoaded || !desktopReport.card2.isLoaded) {
    throw new Error('Portraits failed to load!');
  }
  if (!desktopReport.card1.imgSrc.includes('portrait-01') || !desktopReport.card2.imgSrc.includes('portrait-02')) {
    throw new Error('Portraits are not in the expected cards!');
  }

  // Capture Desktop screenshots
  const leadershipSection = await page.$('#leadership');
  if (leadershipSection) {
    await leadershipSection.screenshot({ path: path.join(QA_DIR, 'leadership-portraits-desktop-1440px.png') });
  }
  await page.screenshot({ path: path.join(QA_DIR, 'about-leadership-desktop-full.png'), fullPage: true });

  // 2. Mobile 390px
  console.log('\n[2] Checking Mobile 390px...');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
  await scrollPage(page);

  const mobileReport = await page.evaluate(() => {
    const section = document.querySelector('#leadership');
    const articles = Array.from(section.querySelectorAll('article'));
    const [card1, card2] = articles;
    const r1 = card1.querySelector('img')?.parentElement?.getBoundingClientRect();
    const r2 = card2.querySelector('img')?.parentElement?.getBoundingClientRect();

    return {
      container1Width: r1 ? Math.round(r1.width) : null,
      container1Height: r1 ? Math.round(r1.height) : null,
      container2Width: r2 ? Math.round(r2.width) : null,
      container2Height: r2 ? Math.round(r2.height) : null,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    };
  });
  console.log('Mobile Report:', mobileReport);

  const mobileLeadership = await page.$('#leadership');
  if (mobileLeadership) {
    await mobileLeadership.screenshot({ path: path.join(QA_DIR, 'leadership-portraits-mobile-390px.png') });
  }
  await page.screenshot({ path: path.join(QA_DIR, 'about-leadership-mobile-full.png'), fullPage: true });

  await browser.close();
  console.log('\n=== LEADERSHIP PORTRAITS VERIFICATION COMPLETE & PASSED ===');
})();

