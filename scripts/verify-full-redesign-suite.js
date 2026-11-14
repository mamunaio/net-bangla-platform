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

function getPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24) return null;
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height };
}

async function performNormalScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      const step = 350;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, document.documentElement.scrollHeight);
          resolve();
        }
      }, 120);
    });
  });
  await new Promise(r => setTimeout(r, 800));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 400));
}

(async () => {
  console.log('=== VERIFYING RECOMPOSED HOMEPAGE & CAPTURING REQUIRED SCREENSHOTS ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const failures = [];
  const capturedFiles = [];

  try {
    // ------------------------------------------------------------------
    // 1. Desktop 1440px Viewport, Incremental Scroll & Full-Page Capture
    // ------------------------------------------------------------------
    console.log('\n[1] Capturing Desktop 1440x900 Hero Viewport & Populated Full Homepage...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 500));

    // Capture TRUE 1440x900 Hero Viewport Screenshot
    const heroDesktopPath = path.join(QA_DIR, 'recomposed-hero-1440px.png');
    await page.screenshot({
      path: heroDesktopPath,
      fullPage: false
    });
    capturedFiles.push(heroDesktopPath);
    console.log('Saved: artifacts/qa/recomposed-hero-1440px.png');

    // Perform normal incremental scroll through the entire page to trigger all GsapReveals
    await performNormalScroll(page);

    // Assert every homepage section and GsapReveal child wrapper is opacity === "1" and visible
    const revealCheckDesktop = await page.evaluate(() => {
      const sectionIds = [
        'home',
        'partners-strip',
        'company',
        'sectors',
        'services',
        'approach',
        'experience',
        'partners',
        'leadership',
        'contact'
      ];
      const sectionResults = sectionIds.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, missing: true, opacity: '0', height: 0 };
        const style = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        const revealEl = el.querySelector(':scope > div > div');
        const revealStyle = revealEl ? window.getComputedStyle(revealEl) : null;
        return {
          id,
          missing: false,
          opacity: style.opacity,
          revealOpacity: revealStyle ? revealStyle.opacity : '1',
          height: Math.round(rect.height)
        };
      });

      const hasUnverifiedCaption = document.body.innerText.includes('Net Bangla Operations');
      const duplicateHomeCount = document.querySelectorAll('#home').length;

      // Check Services panel heights
      const activePanel = document.querySelector('#services [role="tabpanel"]:not(.hidden)');
      const leftCard = activePanel ? activePanel.querySelector('.lg\\:col-span-5') : null;
      const rightStack = activePanel ? activePanel.querySelector('.lg\\:col-span-7') : null;
      const leftHeight = leftCard ? Math.round(leftCard.getBoundingClientRect().height) : 0;
      const rightHeight = rightStack ? Math.round(rightStack.getBoundingClientRect().height) : 0;

      return {
        sectionResults,
        hasUnverifiedCaption,
        duplicateHomeCount,
        leftHeight,
        rightHeight,
        heightDiff: Math.abs(leftHeight - rightHeight)
      };
    });

    console.log('Desktop Section Visibility & Layout Audit:', JSON.stringify(revealCheckDesktop, null, 2));

    for (const sec of revealCheckDesktop.sectionResults) {
      if (sec.missing || sec.opacity !== '1' || sec.revealOpacity !== '1' || sec.height <= 60) {
        failures.push(`Desktop section #${sec.id} failed visibility check: ${JSON.stringify(sec)}`);
      }
    }
    if (revealCheckDesktop.hasUnverifiedCaption) {
      failures.push('Unverified "Net Bangla Operations" caption still found in DOM!');
    }
    if (revealCheckDesktop.duplicateHomeCount !== 1) {
      failures.push(`Expected exactly 1 #home element, found ${revealCheckDesktop.duplicateHomeCount}`);
    }
    if (revealCheckDesktop.leftHeight >= 380 || revealCheckDesktop.heightDiff >= 120) {
      failures.push(`Services panel height balance failed: left=${revealCheckDesktop.leftHeight}, right=${revealCheckDesktop.rightHeight}, diff=${revealCheckDesktop.heightDiff}`);
    }

    // Capture Full Homepage (1440px)
    const fullDesktopPath = path.join(QA_DIR, 'recomposed-home-1440px-full.png');
    await page.screenshot({
      path: fullDesktopPath,
      fullPage: true
    });
    capturedFiles.push(fullDesktopPath);
    console.log('Saved: artifacts/qa/recomposed-home-1440px-full.png');

    // Capture Separate Services Section (1440px)
    const servicesEl = await page.$('#services');
    if (servicesEl) {
      await page.evaluate(() => document.getElementById('services').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      const servicesDesktopPath = path.join(QA_DIR, 'recomposed-services-1440px.png');
      await servicesEl.screenshot({ path: servicesDesktopPath });
      capturedFiles.push(servicesDesktopPath);
      console.log('Saved: artifacts/qa/recomposed-services-1440px.png');
    } else {
      failures.push('Services element #services not found');
    }

    // Capture Separate Testimonials Section (1440px)
    const testimonialsEl = await page.$('#experience');
    if (testimonialsEl) {
      await page.evaluate(() => document.getElementById('experience').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      const testimonialsDesktopPath = path.join(QA_DIR, 'recomposed-testimonials-1440px.png');
      await testimonialsEl.screenshot({ path: testimonialsDesktopPath });
      capturedFiles.push(testimonialsDesktopPath);
      console.log('Saved: artifacts/qa/recomposed-testimonials-1440px.png');
    } else {
      failures.push('Testimonials element #experience not found');
    }

    // ------------------------------------------------------------------
    // 2. Services Section: Active Panel Initial Visibility & 12 Services Test
    // ------------------------------------------------------------------
    console.log('\n[2] Verifying Services Section Active Panel Visibility & Tab Switching...');
    const tabIds = [
      'bpo-operations',
      'digital-engineering',
      'ai-data-analytics',
      'growth-marketing-security'
    ];
    const initialPanelCheck = await page.evaluate(() => {
      const panel1 = document.getElementById('panel-bpo-operations');
      const style1 = panel1 ? window.getComputedStyle(panel1) : null;
      return {
        isPanel1Visible: !!(panel1 && !panel1.hidden && style1 && style1.display !== 'none'),
        panelDisplay: style1 ? style1.display : 'none'
      };
    });
    if (!initialPanelCheck.isPanel1Visible) {
      failures.push(`Active service panel is NOT visible on initial load! (display: ${initialPanelCheck.panelDisplay})`);
    }

    const visibleServicesFound = new Set();
    for (const tabId of tabIds) {
      await page.click(`#tab-${tabId}`);
      await new Promise(r => setTimeout(r, 150));
      const tabResult = await page.evaluate((id) => {
        const panel = document.getElementById(`panel-${id}`);
        const style = panel ? window.getComputedStyle(panel) : null;
        const visible = !!(panel && !panel.hidden && style && style.display !== 'none');
        const headings = panel ? Array.from(panel.querySelectorAll('h4')).map((h) => h.innerText.trim()) : [];
        return { id, visible, headings };
      }, tabId);
      if (!tabResult.visible) {
        failures.push(`Service panel #panel-${tabId} failed to display after clicking #tab-${tabId}`);
      }
      tabResult.headings.forEach((h) => visibleServicesFound.add(h));
    }

    const missingServices = EXPECTED_12_SERVICES.filter((s) => !visibleServicesFound.has(s));
    console.log('Services Tabs Audit:', {
      isPanel1Visible: initialPanelCheck.isPanel1Visible,
      panelDisplay: initialPanelCheck.panelDisplay,
      verifiedCount: visibleServicesFound.size,
      missingServices
    });
    if (missingServices.length > 0) {
      failures.push(`Missing service titles across tabs in #services: ${missingServices.join(', ')}`);
    }

    // ------------------------------------------------------------------
    // 3. Mobile 390px Viewport: Hero, Incremental Scroll, Full Page, Services, Testimonials
    // ------------------------------------------------------------------
    console.log('\n[3] Capturing Mobile 390px Viewport Screenshots...');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 500));

    // Mobile Hero
    const mobileHero = await page.$('#home');
    if (mobileHero) {
      const heroMobilePath = path.join(QA_DIR, 'recomposed-hero-390px.png');
      await mobileHero.screenshot({ path: heroMobilePath });
      capturedFiles.push(heroMobilePath);
      console.log('Saved: artifacts/qa/recomposed-hero-390px.png');
    }

    // Incremental scroll on mobile
    await performNormalScroll(page);

    const mobileRevealCheck = await page.evaluate(() => {
      const sectionIds = ['home', 'partners-strip', 'company', 'sectors', 'services', 'approach', 'experience', 'partners', 'leadership', 'contact'];
      return sectionIds.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, missing: true, opacity: '0', height: 0 };
        const style = window.getComputedStyle(el);
        const revealEl = el.querySelector(':scope > div > div');
        const revealStyle = revealEl ? window.getComputedStyle(revealEl) : null;
        return {
          id,
          missing: false,
          opacity: style.opacity,
          revealOpacity: revealStyle ? revealStyle.opacity : '1',
          height: Math.round(el.getBoundingClientRect().height)
        };
      });
    });

    for (const sec of mobileRevealCheck) {
      if (sec.missing || sec.opacity !== '1' || sec.revealOpacity !== '1' || sec.height <= 60) {
        failures.push(`Mobile section #${sec.id} failed visibility check: ${JSON.stringify(sec)}`);
      }
    }

    // Full Mobile Page Screenshot
    const fullMobilePath = path.join(QA_DIR, 'recomposed-home-390px-full.png');
    await page.screenshot({
      path: fullMobilePath,
      fullPage: true
    });
    capturedFiles.push(fullMobilePath);
    console.log('Saved: artifacts/qa/recomposed-home-390px-full.png');

    // Mobile Services
    const mobileServices = await page.$('#services');
    if (mobileServices) {
      await page.evaluate(() => document.getElementById('services').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      const servicesMobilePath = path.join(QA_DIR, 'recomposed-services-390px.png');
      await mobileServices.screenshot({ path: servicesMobilePath });
      capturedFiles.push(servicesMobilePath);
      console.log('Saved: artifacts/qa/recomposed-services-390px.png');
    }

    // Mobile Testimonials
    const mobileTestimonials = await page.$('#experience');
    if (mobileTestimonials) {
      await page.evaluate(() => document.getElementById('experience').scrollIntoView({ behavior: 'instant' }));
      await new Promise(r => setTimeout(r, 400));
      const testimonialsMobilePath = path.join(QA_DIR, 'recomposed-testimonials-390px.png');
      await mobileTestimonials.screenshot({ path: testimonialsMobilePath });
      capturedFiles.push(testimonialsMobilePath);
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

    // ------------------------------------------------------------------
    // 5. Log Exact PNG Pixel Dimensions
    // ------------------------------------------------------------------
    console.log('\n[5] PNG Pixel Dimensions Verification:');
    for (const file of capturedFiles) {
      const dims = getPngDimensions(file);
      const rel = path.relative(path.join(__dirname, '..'), file).replace(/\\/g, '/');
      console.log(`  ${rel}: ${dims ? `${dims.width}x${dims.height}` : 'UNKNOWN'}`);
      if (rel.endsWith('recomposed-hero-1440px.png')) {
        if (!dims || dims.width !== 1440 || dims.height !== 900) {
          failures.push(`recomposed-hero-1440px.png expected 1440x900, got ${dims ? `${dims.width}x${dims.height}` : 'null'}`);
        }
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
