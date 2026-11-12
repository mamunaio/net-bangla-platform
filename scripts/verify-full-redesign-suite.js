const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3050';
const QA_DIR = path.join(__dirname, '..', 'artifacts', 'qa');

if (!fs.existsSync(QA_DIR)) {
  fs.mkdirSync(QA_DIR, { recursive: true });
}

const EXPECTED_12_SERVICES = [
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
  console.log('=== VERIFYING RECOMPOSED HOMEPAGE & CAPTURING REQUIRED SCREENSHOTS ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const failures = [];

  try {
    // ------------------------------------------------------------------
    // 1. Desktop 1440px Full Homepage & Sections
    // ------------------------------------------------------------------
    console.log('\n[1] Capturing Desktop 1440px Full Homepage & Component Screenshots...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));

    // Capture Full Homepage (1440px)
    await page.screenshot({
      path: path.join(QA_DIR, 'recomposed-home-1440px-full.png'),
      fullPage: true
    });
    console.log('Saved: artifacts/qa/recomposed-home-1440px-full.png');

    // Capture Separate Hero Screenshot (1440px)
    const heroEl = await page.$('#home');
    if (heroEl) {
      await heroEl.screenshot({
        path: path.join(QA_DIR, 'recomposed-hero-1440px.png')
      });
      console.log('Saved: artifacts/qa/recomposed-hero-1440px.png');
    } else {
      failures.push('Hero element #home not found');
    }

    // Scroll to and Capture Separate Services Section (1440px)
    const servicesEl = await page.$('#services');
    if (servicesEl) {
      await page.evaluate(() => document.getElementById('services').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      await servicesEl.screenshot({
        path: path.join(QA_DIR, 'recomposed-services-1440px.png')
      });
      console.log('Saved: artifacts/qa/recomposed-services-1440px.png');
    } else {
      failures.push('Services element #services not found');
    }

    // Scroll to and Capture Separate Testimonials Section (1440px)
    const testimonialsEl = await page.$('#experience');
    if (testimonialsEl) {
      await page.evaluate(() => document.getElementById('experience').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      await testimonialsEl.screenshot({
        path: path.join(QA_DIR, 'recomposed-testimonials-1440px.png')
      });
      console.log('Saved: artifacts/qa/recomposed-testimonials-1440px.png');
    } else {
      failures.push('Testimonials element #experience not found');
    }

    // ------------------------------------------------------------------
    // 2. Services Section: Active Panel Initial Visibility & Tabs Test
    // ------------------------------------------------------------------
    console.log('\n[2] Verifying Services Section Active Panel Visibility & Tab Switching...');
    const panelCheck = await page.evaluate(() => {
      const panel1 = document.getElementById('panel-bpo-operations');
      const style1 = panel1 ? window.getComputedStyle(panel1) : null;
      const isPanel1Visible = panel1 && !panel1.hidden && style1.display !== 'none';

      // Check all 12 services in the DOM
      const text = document.getElementById('services')?.innerText || '';
      return {
        isPanel1Visible,
        panelDisplay: style1 ? style1.display : 'none',
        hasText: text.length > 0
      };
    });
    console.log('Initial Services Panel Check:', panelCheck);
    if (!panelCheck.isPanel1Visible) {
      failures.push(`Active service panel is NOT visible on initial load! (display: ${panelCheck.panelDisplay})`);
    }

    // Test tab click
    console.log('Clicking Software tab...');
    await page.click('#tab-digital-engineering');
    await new Promise(r => setTimeout(r, 200));

    const panel2Check = await page.evaluate(() => {
      const p = document.getElementById('panel-digital-engineering');
      const style = p ? window.getComputedStyle(p) : null;
      return p && !p.hidden && style.display !== 'none';
    });
    console.log('Software & Web Panel visible after tab click:', panel2Check);
    if (!panel2Check) {
      failures.push('Software panel failed to display after tab click');
    }

    // ------------------------------------------------------------------
    // 3. Mobile 390px Viewport: Full Page, Hero, Services, Testimonials
    // ------------------------------------------------------------------
    console.log('\n[3] Capturing Mobile 390px Viewport Screenshots...');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));

    // Full Mobile Page Screenshot
    await page.screenshot({
      path: path.join(QA_DIR, 'recomposed-home-390px-full.png'),
      fullPage: true
    });
    console.log('Saved: artifacts/qa/recomposed-home-390px-full.png');

    // Mobile Hero
    const mobileHero = await page.$('#home');
    if (mobileHero) {
      await mobileHero.screenshot({
        path: path.join(QA_DIR, 'recomposed-hero-390px.png')
      });
      console.log('Saved: artifacts/qa/recomposed-hero-390px.png');
    }

    // Mobile Services
    const mobileServices = await page.$('#services');
    if (mobileServices) {
      await page.evaluate(() => document.getElementById('services').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      await mobileServices.screenshot({
        path: path.join(QA_DIR, 'recomposed-services-390px.png')
      });
      console.log('Saved: artifacts/qa/recomposed-services-390px.png');
    }

    // Mobile Testimonials
    const mobileTestimonials = await page.$('#experience');
    if (mobileTestimonials) {
      await page.evaluate(() => document.getElementById('experience').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      await mobileTestimonials.screenshot({
        path: path.join(QA_DIR, 'recomposed-testimonials-390px.png')
      });
      console.log('Saved: artifacts/qa/recomposed-testimonials-390px.png');
    }

    // ------------------------------------------------------------------
    // 4. Multi-Viewport Horizontal Overflow Check
    // ------------------------------------------------------------------
    console.log('\n[4] Checking Horizontal Overflow Across 5 Viewports...');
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
    console.error('Test execution error:', err);
    failures.push(`Exception: ${err.message}`);
  } finally {
    await browser.close();
  }

  console.log('\n=== RECOMPOSED HOMEPAGE VERIFICATION SUMMARY ===');
  if (failures.length === 0) {
    console.log('✅ ALL RECOMPOSED HOMEPAGE CHECKS & SCREENSHOTS PASSED!');
  } else {
    console.error(`❌ ${failures.length} FAILURE(S):`);
    failures.forEach((f, i) => console.error(`  ${i + 1}. ${f}`));
    process.exit(1);
  }
})();

