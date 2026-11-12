const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3050';
const QA_DIR = path.join(__dirname, '..', 'artifacts', 'qa');

if (!fs.existsSync(QA_DIR)) {
  fs.mkdirSync(QA_DIR, { recursive: true });
}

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

const VIEWPORTS = [
  { name: 'desktop-1440px', width: 1440, height: 900, isMobile: false },
  { name: 'tablet-landscape-1024px', width: 1024, height: 768, isMobile: false },
  { name: 'tablet-portrait-768px', width: 768, height: 1024, isMobile: false },
  { name: 'mobile-390px', width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: 'ultra-mobile-360px', width: 360, height: 740, isMobile: true, hasTouch: true }
];

async function triggerFullPageScroll(page) {
  const sectionIds = [
    "company",
    "services",
    "sectors",
    "approach",
    "automation",
    "experience",
    "partners",
    "leadership",
    "contact"
  ];

  for (const id of sectionIds) {
    await page.evaluate((secId) => {
      const el = document.getElementById(secId);
      if (el) el.scrollIntoView({ behavior: 'instant' });
    }, id);
    await new Promise(r => setTimeout(r, 60));
  }

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 200));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 200));
}

(async () => {
  console.log('=== STARTING LOWER-HOMEPAGE COMPREHENSIVE VERIFICATION ===');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const failures = [];

  try {
    // -------------------------------------------------------------
    // 1. Desktop 1440px DOM & Structural Analysis
    // -------------------------------------------------------------
    console.log('\n[1] Checking Desktop 1440px Homepage DOM & Elements...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
    await triggerFullPageScroll(page);

    const domChecks = await page.evaluate((expectedServices) => {
      const results = {};

      // 1. Capabilities section
      const serviceCards = document.querySelectorAll('#services article');
      results.serviceCardsCount = serviceCards.length;
      const serviceTexts = Array.from(serviceCards).map(el => el.innerText);
      results.all12ServicesFound = expectedServices.every(srv => 
        serviceTexts.some(txt => txt.includes(srv))
      );
      results.missingServices = expectedServices.filter(srv =>
        !serviceTexts.some(txt => txt.includes(srv))
      );

      // 2. Sectors section
      const govtSector = document.querySelector('#sectors article');
      results.hasGovtFeatured = govtSector && govtSector.innerText.toLowerCase().replace(/\s+/g, ' ').includes('government & public sector');

      // 3. Operations & Approach
      const approachSection = document.querySelector('#approach');
      results.hasApproachSection = !!approachSection;
      results.approachStepsCount = approachSection ? approachSection.querySelectorAll('ol li').length : 0;

      // 4. AI Editorial section
      const aiSection = document.querySelector('#automation');
      results.hasAiSection = !!aiSection;
      const aiStyle = aiSection ? window.getComputedStyle(aiSection) : null;
      results.aiSectionBg = aiStyle ? aiStyle.backgroundColor : null;

      // 5. Testimonials
      const expSection = document.querySelector('#experience');
      results.hasNesco = expSection && (expSection.innerText.includes('NESCO') || expSection.innerText.includes('Northern Electricity'));
      results.hasSterling = expSection && expSection.innerText.includes('Sterling BPO');
      results.hasPrasad = expSection && expSection.innerText.includes('Prasad Siriwardena');

      // 6. Partners & Credentials
      const partnersSection = document.querySelector('#partners');
      const partnerLogos = partnersSection ? partnersSection.querySelectorAll('img') : [];
      results.partnerLogosCount = partnerLogos.length;
      results.hasBasis = partnersSection && partnersSection.innerText.includes('BASIS');
      results.hasBacco = partnersSection && partnersSection.innerText.includes('BACCO');

      // 7. Leadership preview
      const leadershipSection = document.querySelector('#leadership');
      results.hasMamun = leadershipSection && leadershipSection.innerText.includes('Engr. Md Mamunur Rahman');
      results.hasSama = leadershipSection && leadershipSection.innerText.includes('MD Abu Sama');
      const leadershipLink = leadershipSection ? leadershipSection.querySelector('a[href="/about#leadership"]') : null;
      results.hasLeadershipLink = !!leadershipLink;

      // 8. Contact / Enquiry section
      const contactSection = document.querySelector('#contact');
      results.hasPhone = contactSection && contactSection.innerText.includes('+880 1970 711632');
      results.hasAddress = contactSection && contactSection.innerText.includes('Aftabnagar');
      const enquiryBtn = contactSection ? contactSection.querySelector('button') : null;
      results.hasEnquiryBtn = !!enquiryBtn;

      // 9. Footer
      const footer = document.querySelector('footer');
      results.hasFooter = !!footer;
      const footerText = footer ? footer.innerText : '';
      results.hasStagingDisclaimer = footerText.includes('UI concept') || footerText.includes('pending formal confirmation');
      results.hasFooterPhone = footerText.includes('+880 1970 711632');
      const footerLogo = footer ? footer.querySelector('img[src*="net-bangla-logo.png"]') : null;
      results.hasFooterLogo = !!footerLogo;

      return results;
    }, EXPECTED_SERVICES);

    console.log('DOM checks summary:', domChecks);

    if (!domChecks.all12ServicesFound) {
      failures.push(`Missing services in Capabilities section: ${JSON.stringify(domChecks.missingServices)}`);
    }
    if (!domChecks.hasGovtFeatured) {
      failures.push('Government & public sector featured card missing in Sectors section');
    }
    if (domChecks.approachStepsCount !== 3) {
      failures.push(`Expected 3 approach steps, got ${domChecks.approachStepsCount}`);
    }
    if (!domChecks.hasNesco || !domChecks.hasSterling || !domChecks.hasPrasad) {
      failures.push('Authentic testimonials missing or corrupted (NESCO, Sterling BPO, Prasad Siriwardena)');
    }
    if (!domChecks.hasBasis || !domChecks.hasBacco) {
      failures.push('Credentials missing BASIS or BACCO references');
    }
    if (!domChecks.hasMamun || !domChecks.hasSama || !domChecks.hasLeadershipLink) {
      failures.push('Leadership preview missing executive names or /about#leadership link');
    }
    if (!domChecks.hasPhone || !domChecks.hasAddress || !domChecks.hasEnquiryBtn) {
      failures.push('Enquiry section missing telephone, address, or modal trigger');
    }
    if (domChecks.hasStagingDisclaimer) {
      failures.push('Footer still contains internal staging disclaimer ("UI concept · Contact details pending formal confirmation")');
    }
    if (!domChecks.hasFooterLogo || !domChecks.hasFooterPhone) {
      failures.push('Footer missing brand logo or contact phone');
    }

    // Test Contact Section "Open enquiry form" button
    console.log('\n[2] Testing EnquirySection button modal interaction...');
    const openEnquiryBtn = await page.$('#contact button');
    if (openEnquiryBtn) {
      await openEnquiryBtn.click();
      await page.waitForSelector('#enquiry-dialog', { visible: true });
      await new Promise(r => setTimeout(r, 200));

      const modalSelectedService = await page.evaluate(() => {
        const select = document.querySelector('#enquiry-dialog select#enquiry-service') || document.querySelector('#enquiry-dialog select[name="service"]');
        return select ? select.value : null;
      });
      console.log('Modal selected service:', modalSelectedService);
      if (modalSelectedService !== 'BPO & Contact Center with CRM/CX') {
        failures.push(`Expected default modal service "BPO & Contact Center with CRM/CX", got "${modalSelectedService}"`);
      }

      // Close modal
      await page.keyboard.press('Escape');
      await new Promise(r => setTimeout(r, 250));
    } else {
      failures.push('Could not find Open enquiry form button in #contact');
    }

    // -------------------------------------------------------------
    // 3. Multi-Viewport Full Page Screenshots & Overflow Tests
    // -------------------------------------------------------------
    console.log('\n[3] Capturing full-page screenshots & checking horizontal overflow across 5 viewports...');
    for (const vp of VIEWPORTS) {
      console.log(`  Testing ${vp.name} (${vp.width}x${vp.height})...`);
      await page.setViewport({
        width: vp.width,
        height: vp.height,
        isMobile: vp.isMobile || false,
        hasTouch: vp.hasTouch || false
      });
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
      await triggerFullPageScroll(page);

      // Verify no horizontal overflow
      const overflow = await page.evaluate(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          hasOverflow: document.documentElement.scrollWidth > window.innerWidth
        };
      });
      console.log(`    Overflow check for ${vp.name}:`, overflow);
      if (overflow.hasOverflow) {
        failures.push(`Horizontal overflow detected at ${vp.name}! scrollWidth: ${overflow.scrollWidth}, innerWidth: ${overflow.innerWidth}`);
      }

      // Capture full-page screenshot
      const shotPath = path.join(QA_DIR, `home-full-${vp.name}.png`);
      await page.screenshot({ path: shotPath, fullPage: true });
      console.log(`    Saved: ${shotPath}`);
    }

    // -------------------------------------------------------------
    // 4. About Page Verification
    // -------------------------------------------------------------
    console.log('\n[4] Verifying About Page & Leadership Portraits...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle0' });
    await triggerFullPageScroll(page);

    const aboutChecks = await page.evaluate(() => {
      const leadershipSec = document.querySelector('#leadership');
      const images = leadershipSec ? Array.from(leadershipSec.querySelectorAll('img')) : [];
      const imageSrcs = images.map(img => img.getAttribute('src'));
      const hasPortrait1 = imageSrcs.some(src => src && src.includes('portrait-01.jpg'));
      const hasPortrait2 = imageSrcs.some(src => src && src.includes('portrait-02.png'));
      const text = document.body.innerText;
      const hasDevNotes = text.includes('Supplied Executive Portraits') || text.includes('Portrait Pending Confirmation');

      return {
        hasPortrait1,
        hasPortrait2,
        hasDevNotes,
        imageCount: images.length
      };
    });
    console.log('About page checks:', aboutChecks);
    if (!aboutChecks.hasPortrait1 || !aboutChecks.hasPortrait2) {
      failures.push('About page leadership portraits (portrait-01.jpg / portrait-02.png) missing!');
    }
    if (aboutChecks.hasDevNotes) {
      failures.push('About page still contains developer staging notes or pending badges!');
    }

    // Capture About page full screenshot
    const aboutShot = path.join(QA_DIR, 'about-full-1440px.png');
    await page.screenshot({ path: aboutShot, fullPage: true });
    console.log(`Saved: ${aboutShot}`);

  } catch (err) {
    console.error('Test error:', err);
    failures.push(`Exception: ${err.message}`);
  } finally {
    await browser.close();
  }

  console.log('\n=== LOWER-HOMEPAGE VERIFICATION SUMMARY ===');
  if (failures.length === 0) {
    console.log('✅ ALL LOWER-HOMEPAGE VERIFICATION CHECKS & SCREENSHOTS PASSED!');
  } else {
    console.error(`❌ ${failures.length} TEST FAILURE(S):`);
    failures.forEach((f, i) => console.error(`  ${i + 1}. ${f}`));
    process.exit(1);
  }
})();

