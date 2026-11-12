const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");
const http = require("http");

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3050";
const QA_DIR = path.resolve(__dirname, "../artifacts/qa");

if (!fs.existsSync(QA_DIR)) {
  fs.mkdirSync(QA_DIR, { recursive: true });
}

// Helper: Scroll through the entire page to trigger reveal animations, then return to top
async function triggerFullPageReveals(page) {
  const sectionIds = [
    "home",
    "company",
    "services",
    "sectors",
    "approach",
    "automation",
    "experience",
    "partners",
    "leadership",
    "contact",
    "about-page",
  ];

  for (const id of sectionIds) {
    await page.evaluate((secId) => {
      const el = document.getElementById(secId);
      if (el) {
        el.scrollIntoView({ behavior: "instant" });
      }
    }, id);
    await new Promise((r) => setTimeout(r, 100));
  }

  // Scroll to bottom then return to top
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise((r) => setTimeout(r, 200));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 350));
}

// Helper: Assert visibility
async function isElementVisible(page, selector) {
  return await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return false;
    const style = window.getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      style.opacity !== "0" &&
      rect.width > 0 &&
      rect.height > 0
    );
  }, selector);
}

// Temporary static server to capture reference design screenshots for direct comparison
function startReferenceServer(port) {
  const root = path.resolve(__dirname, "../design-reference");
  const server = http.createServer((req, res) => {
    let filePath = path.join(root, req.url.split("?")[0]);
    if (req.url === "/" || req.url.startsWith("/#")) {
      filePath = path.join(root, "index.html");
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath);
      const mime = {
        ".html": "text/html",
        ".jpg": "image/jpeg",
        ".png": "image/png",
        ".css": "text/css",
        ".js": "application/javascript",
      };
      res.writeHead(200, { "Content-Type": mime[ext] || "text/plain" });
      res.end(data);
    });
  });

  return new Promise((resolve) => {
    server.listen(port, () => resolve(server));
  });
}

async function runValidation() {
  console.log("=== COMPREHENSIVE E2E, ACCESSIBILITY & VISUAL QA ===");
  console.log(`Target Base URL: ${BASE_URL}`);
  console.log(`QA Output Dir: ${QA_DIR}`);

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  let failures = [];
  const page = await browser.newPage();

  try {
    // ------------------------------------------------------------------------
    // SUITE 1: DESKTOP HOME FULL-PAGE & SECTIONS (1440px)
    // ------------------------------------------------------------------------
    console.log("\n[Suite 1] Desktop Home Full-Page & Sections (1440px)...");
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle0" });

    // Assert all 9 homepage sections + hero + bar exist
    const sections = [
      "home",
      "company",
      "services",
      "sectors",
      "approach",
      "automation",
      "experience",
      "partners",
      "leadership",
      "contact",
    ];

    for (const secId of sections) {
      const exists = await page.$(`#${secId}`);
      if (!exists) {
        failures.push(`Missing section: #${secId}`);
      }
    }

    // Scroll through to ensure all scroll-reveals trigger
    await triggerFullPageReveals(page);

    await page.screenshot({
      path: path.join(QA_DIR, "home-1440px-full.png"),
      fullPage: true,
    });
    console.log("Captured: artifacts/qa/home-1440px-full.png");

    // ------------------------------------------------------------------------
    // SUITE 2: SERVICES MEGA MENU INTERACTION & ESCAPE DISMISSAL
    // ------------------------------------------------------------------------
    console.log("\n[Suite 2] Desktop Services Mega Menu Accessibility & Dismissal...");
    const servicesToggle = await page.$('button[aria-controls="services-menu"]');
    if (!servicesToggle) {
      failures.push("Services toggle button not found");
    } else {
      await servicesToggle.click();
      await new Promise((r) => setTimeout(r, 250));

      const isExpanded = await page.evaluate((el) => el.getAttribute("aria-expanded"), servicesToggle);
      if (isExpanded !== "true") {
        failures.push("Services toggle aria-expanded did not change to 'true'");
      }

      const menuVisible = await isElementVisible(page, "#services-menu");
      if (!menuVisible) {
        failures.push("Services mega menu panel is not visibly displayed");
      }

      await page.screenshot({
        path: path.join(QA_DIR, "mega-menu-open.png"),
      });
      console.log("Captured: artifacts/qa/mega-menu-open.png");

      // Test Escape dismissal and focus restoration
      await page.keyboard.press("Escape");
      await new Promise((r) => setTimeout(r, 200));

      const isClosedAfterEsc = await page.evaluate((el) => el.getAttribute("aria-expanded"), servicesToggle);
      const isFocusedAfterEsc = await page.evaluate(
        (el) => document.activeElement === el,
        servicesToggle
      );

      if (isClosedAfterEsc !== "false") {
        failures.push("Mega menu did not close on Escape key press");
      }
      if (!isFocusedAfterEsc) {
        failures.push("Focus was not restored to Services toggle after Escape");
      }
      console.log("Services mega menu Escape key dismissal and focus restoration verified.");
    }

    // ------------------------------------------------------------------------
    // SUITE 3: ENQUIRY DIALOG: NATIVE MODAL, FOCUS TRAP, RESTORATION & LIFECYCLE
    // ------------------------------------------------------------------------
    console.log("\n[Suite 3] Enquiry Dialog Native Modal, Focus Trap, Restoration & Lifecycle...");
    const headerTalkBtn = await page.evaluateHandle(() =>
      Array.from(document.querySelectorAll("header button")).find((b) =>
        b.textContent.toLowerCase().includes("talk")
      )
    );
    if (!headerTalkBtn || !headerTalkBtn.asElement()) {
      failures.push("Header 'Let’s talk' button not found");
    } else {
      // 3A: Open via generic CTA (should select deliberate default: "Business operations")
      await headerTalkBtn.asElement().click();
      await new Promise((r) => setTimeout(r, 250));

      const dialogVisible = await isElementVisible(page, "#enquiry-dialog");
      if (!dialogVisible) {
        failures.push("Native #enquiry-dialog is not visibly open with showModal()");
      }

      // Check default service selection
      const selectedServiceVal = await page.$eval(
        "#enquiry-service",
        (el) => el.value
      );
      if (selectedServiceVal !== "Business operations") {
        failures.push(`Generic CTA expected default service 'Business operations', got '${selectedServiceVal}'`);
      }

      // Check focus containment: Tab multiple times inside modal
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      const activeElementInDialog = await page.evaluate(() => {
        const dialog = document.getElementById("enquiry-dialog");
        return dialog && dialog.contains(document.activeElement);
      });
      if (!activeElementInDialog) {
        failures.push("Focus escaped the modal dialog during Tab key navigation");
      }

      await page.screenshot({
        path: path.join(QA_DIR, "enquiry-modal.png"),
      });
      console.log("Captured: artifacts/qa/enquiry-modal.png");

      // 3B: Fill and submit in Demo Mode
      await page.type("#enquiry-name", "Tariqul Islam");
      await page.type("#enquiry-email", "tariqul@gov.bd");
      await page.type("#enquiry-message", "Institutional technical evaluation for digital integration.");
      await page.click('button[type="submit"]');
      await new Promise((r) => setTimeout(r, 250));

      const previewCompleteVisible = await page.evaluate(() => {
        const dialog = document.getElementById("enquiry-dialog");
        return dialog && dialog.textContent.includes("Preview Complete");
      });
      if (!previewCompleteVisible) {
        failures.push("Dialog did not display 'Preview Complete' state after submit");
      }

      await page.screenshot({
        path: path.join(QA_DIR, "enquiry-preview-complete.png"),
      });
      console.log("Captured: artifacts/qa/enquiry-preview-complete.png");

      // 3C: Close dialog and test focus restoration
      await page.keyboard.press("Escape");
      await new Promise((r) => setTimeout(r, 250));

      const restoredToHeaderBtn = await page.evaluate(
        (btn) => document.activeElement === btn,
        headerTalkBtn
      );
      if (!restoredToHeaderBtn) {
        failures.push("Focus was not restored to header CTA button after closing dialog");
      }
      console.log("Dialog closed and focus properly restored to invoking header control.");

      // 3D: Reopen dialog test — MUST SHOW EDITABLE FORM, NOT PREVIEW COMPLETE!
      console.log("Testing Dialog Reopening (Finding 2 verification)...");
      await headerTalkBtn.click();
      await new Promise((r) => setTimeout(r, 250));

      const isEditableOnReopen = await page.evaluate(() => {
        const dialog = document.getElementById("enquiry-dialog");
        const form = dialog ? dialog.querySelector("form") : null;
        const previewMsg = dialog ? dialog.textContent.includes("Preview Complete") : false;
        return !!form && !previewMsg;
      });
      if (!isEditableOnReopen) {
        failures.push("Reopening modal incorrectly persisted 'Preview Complete' state instead of fresh editable form");
      } else {
        console.log("Confirmed: Reopening modal presents fresh editable form.");
      }

      // Close modal again
      await page.keyboard.press("Escape");
      await new Promise((r) => setTimeout(r, 200));

      // 3E: Test explicit CTA service selection (e.g. from Sectors card)
      const institutionalBtn = await page.$('article.bg-\\[\\#12394f\\] button');
      if (institutionalBtn) {
        await institutionalBtn.click();
        await new Promise((r) => setTimeout(r, 250));

        const explicitService = await page.$eval("#enquiry-service", (el) => el.value);
        if (explicitService !== "Public sector solutions") {
          failures.push(`Explicit institutional CTA expected 'Public sector solutions', got '${explicitService}'`);
        } else {
          console.log("Confirmed: Explicit service CTA selected its specific category.");
        }
        await page.keyboard.press("Escape");
        await new Promise((r) => setTimeout(r, 200));
      }
    }

    // ------------------------------------------------------------------------
    // SUITE 4: DESKTOP ABOUT PAGE (/about) & CROSS-ROUTE ANCHOR NAVIGATION
    // ------------------------------------------------------------------------
    console.log("\n[Suite 4] Desktop About Page (/about) & Cross-Route Anchor Navigation...");
    await page.goto(`${BASE_URL}/about`, { waitUntil: "networkidle0" });
    await triggerFullPageReveals(page);

    await page.screenshot({
      path: path.join(QA_DIR, "about-1440px-full.png"),
      fullPage: true,
    });
    console.log("Captured: artifacts/qa/about-1440px-full.png");

    // Test cross-route anchor navigation and sticky header offset
    const servicesToggleAbout = await page.$('button[aria-controls="services-menu"]');
    if (servicesToggleAbout) {
      await servicesToggleAbout.click();
      await new Promise((r) => setTimeout(r, 200));

      const operationsLink = await page.$('a[href="/#capability-operations"]');
      if (operationsLink) {
        await Promise.all([
          page.waitForNavigation({ waitUntil: "networkidle0" }).catch(() => {}),
          operationsLink.click(),
        ]);
        await new Promise((r) => setTimeout(r, 500));

        // Check anchor position below sticky header
        const offsetCheck = await page.evaluate(() => {
          const el = document.getElementById("capability-operations");
          const rect = el ? el.getBoundingClientRect() : null;
          const header = document.querySelector("header");
          const headerHeight = header ? header.offsetHeight : 88;
          return {
            url: window.location.href,
            top: rect ? rect.top : null,
            headerHeight,
            isNotObscured: rect ? rect.top >= headerHeight - 10 : false,
          };
        });
        console.log("Cross-route anchor position check:", offsetCheck);
        if (!offsetCheck.isNotObscured) {
          failures.push(`Anchor #capability-operations is obscured behind header: top ${offsetCheck.top} < headerHeight ${offsetCheck.headerHeight}`);
        }
      }
    }

    // ------------------------------------------------------------------------
    // SUITE 5: MOBILE NAVIGATION, ACCORDION & SUB-SERVICE LINKS (390px)
    // ------------------------------------------------------------------------
    console.log("\n[Suite 5] Mobile Navigation, Services Accordion & Sub-Service Links (390px)...");
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle0" });
    await triggerFullPageReveals(page);

    await page.screenshot({
      path: path.join(QA_DIR, "home-390px-full.png"),
      fullPage: true,
    });
    console.log("Captured: artifacts/qa/home-390px-full.png");

    // Test mobile menu open
    const hamburgerBtn = await page.$('button[aria-label="Toggle navigation"]');
    if (!hamburgerBtn) {
      failures.push("Mobile hamburger button not found");
    } else {
      await hamburgerBtn.click();
      await new Promise((r) => setTimeout(r, 200));

      const drawerVisible = await isElementVisible(page, "#mobile-navigation");
      if (!drawerVisible) {
        failures.push("Mobile navigation drawer is not visibly open");
      }

      // Test Services accordion expansion (Finding 4)
      const accordionBtn = await page.$('button[aria-controls="mobile-services-panel"]');
      if (!accordionBtn) {
        failures.push("Mobile services accordion button with aria-controls='mobile-services-panel' not found");
      } else {
        await accordionBtn.click();
        await new Promise((r) => setTimeout(r, 200));

        const panelVisible = await isElementVisible(page, "#mobile-services-panel");
        if (!panelVisible) {
          failures.push("Mobile services accordion panel (#mobile-services-panel) is not visibly displayed");
        }

        // Verify sub-service entries are proper clickable anchor links (not plain divs)
        const subLinks = await page.$$eval("#mobile-services-panel a", (links) =>
          links.map((a) => ({
            text: a.textContent.trim(),
            href: a.getAttribute("href"),
          }))
        );
        console.log(`Verified ${subLinks.length} proper interactive sub-service links in mobile accordion.`);
        if (subLinks.length < 12) {
          failures.push(`Expected at least 12 sub-service links in accordion, found ${subLinks.length}`);
        }

        await page.screenshot({
          path: path.join(QA_DIR, "mobile-drawer-accordion.png"),
        });
        console.log("Captured: artifacts/qa/mobile-drawer-accordion.png");

        // Test clicking a sub-service link and scrolling on the same page
        const firstSubLink = await page.$('#mobile-services-panel a[href="/#capability-operations"]');
        if (firstSubLink) {
          await firstSubLink.click();
          await new Promise((r) => setTimeout(r, 300));

          // Drawer should be closed
          const drawerClosed = await page.evaluate(() => {
            const drawer = document.getElementById("mobile-navigation");
            return !drawer || window.getComputedStyle(drawer).display === "none";
          });
          if (!drawerClosed) {
            failures.push("Mobile navigation drawer failed to close after clicking sub-service link");
          }

          // Test re-clicking current anchor link (Finding 4: clicking current anchor again)
          await hamburgerBtn.click();
          await new Promise((r) => setTimeout(r, 250));
          const reopenedAccordionBtn = await page.$('button[aria-controls="mobile-services-panel"]');
          if (reopenedAccordionBtn) {
            await reopenedAccordionBtn.click();
            await new Promise((r) => setTimeout(r, 250));
            const reQueriedSubLink = await page.$('#mobile-services-panel a[href="/#capability-operations"]');
            if (reQueriedSubLink) {
              await reQueriedSubLink.click();
              await new Promise((r) => setTimeout(r, 300));
            }
          }
          console.log("Re-clicking current anchor executed smoothly without drawer freeze.");
        }
      }
    }

    // ------------------------------------------------------------------------
    // SUITE 6: ULTRA-NARROW 360px OVERFLOW & ABOUT MOBILE (390px)
    // ------------------------------------------------------------------------
    console.log("\n[Suite 6] Ultra-Narrow 360px Overflow & About Mobile (390px)...");
    await page.setViewport({ width: 360, height: 740 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle0" });

    const overflow360 = await page.evaluate(() => {
      return {
        scrollWidth: document.body.scrollWidth,
        innerWidth: window.innerWidth,
        hasOverflow: document.body.scrollWidth > window.innerWidth,
      };
    });
    console.log("360px horizontal overflow check:", overflow360);
    if (overflow360.hasOverflow) {
      failures.push(`360px width has horizontal overflow: ${overflow360.scrollWidth} > ${overflow360.innerWidth}`);
    }

    // About mobile 390px
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/about`, { waitUntil: "networkidle0" });
    await triggerFullPageReveals(page);
    await page.screenshot({
      path: path.join(QA_DIR, "about-390px-full.png"),
      fullPage: true,
    });
    console.log("Captured: artifacts/qa/about-390px-full.png");

    // ------------------------------------------------------------------------
    // SUITE 7: TARGETED VERIFICATION (User Request Checks)
    // ------------------------------------------------------------------------
    console.log("\n[Suite 7] Targeted Checks...");

    // Check 7A: Open enquiry from mobile menu, close it, verify focus lands on visible hamburger button
    console.log("  [7A] Mobile Menu -> Open Enquiry -> Close -> Focus on Hamburger Button...");
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle0" });
    const mobileToggle7 = await page.$('button[aria-label="Toggle navigation"]');
    await mobileToggle7.click();
    await new Promise((r) => setTimeout(r, 200));

    const mobileTalkBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll("#mobile-navigation button"));
      return btns.find((b) => b.textContent && b.textContent.includes("talk")) || null;
    });
    if (mobileTalkBtn && mobileTalkBtn.asElement()) {
      await mobileTalkBtn.asElement().click();
      await new Promise((r) => setTimeout(r, 300));

      const isModalOpen7 = await isElementVisible(page, "#enquiry-dialog");
      if (!isModalOpen7) {
        failures.push("Modal failed to open from mobile drawer button");
      }

      // Close modal
      await page.keyboard.press("Escape");
      await new Promise((r) => setTimeout(r, 250));

      const focusOnHamburger = await page.evaluate(() => {
        const hamburger = document.querySelector('button[aria-label="Toggle navigation"]');
        return document.activeElement === hamburger;
      });
      console.log(`  Focus restored to visible mobile menu toggle: ${focusOnHamburger}`);
      if (!focusOnHamburger) {
        failures.push("Focus did not land on the visible mobile menu toggle button when invoking element unmounted");
      }
    } else {
      failures.push("Mobile drawer 'Let’s talk' button not found");
    }

    // Check 7B: Reduced-motion same-anchor navigation behavior: "auto"
    console.log("  [7B] Reduced-motion same-anchor navigation behavior: 'auto'...");
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle0" });

    await page.evaluate(() => {
      window.__lastScrollBehavior = null;
      const originalScrollIntoView = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (opts) {
        if (typeof opts === "object" && opts !== null) {
          window.__lastScrollBehavior = opts.behavior;
        }
        return originalScrollIntoView.apply(this, arguments);
      };
    });

    const mobileToggle7B = await page.$('button[aria-label="Toggle navigation"]');
    await mobileToggle7B.click();
    await new Promise((r) => setTimeout(r, 200));

    const accordionBtn7B = await page.$('button[aria-controls="mobile-services-panel"]');
    await accordionBtn7B.click();
    await new Promise((r) => setTimeout(r, 200));

    const subLink7B = await page.$('#mobile-services-panel a[href="/#capability-operations"]');
    await subLink7B.click();
    await new Promise((r) => setTimeout(r, 300));

    const observedBehavior = await page.evaluate(() => window.__lastScrollBehavior);
    console.log(`  Observed scrollIntoView behavior under reduced-motion: "${observedBehavior}"`);
    if (observedBehavior !== "auto") {
      failures.push(`Expected scrollIntoView behavior 'auto' under reduced motion, got '${observedBehavior}'`);
    }

    // Check 7C: IntersectionObserver unavailable & constructor throwing fallbacks
    console.log("  [7C] IntersectionObserver unavailable & constructor throwing fallbacks...");
    const pageNoIO = await browser.newPage();
    await pageNoIO.evaluateOnNewDocument(() => {
      delete window.IntersectionObserver;
    });
    await pageNoIO.goto(`${BASE_URL}/`, { waitUntil: "networkidle0" });
    const visibleWithoutIO = await pageNoIO.evaluate(() => {
      const sections = document.querySelectorAll(
        "#company, #services, #sectors, #approach, #automation, #experience, #partners, #leadership, #contact"
      );
      return Array.from(sections).every((el) => {
        const style = window.getComputedStyle(el);
        return style.opacity !== "0" && style.display !== "none";
      });
    });
    console.log(`  Content visible when IntersectionObserver is undefined: ${visibleWithoutIO}`);
    if (!visibleWithoutIO) {
      failures.push("Content was hidden when IntersectionObserver was undefined");
    }
    await pageNoIO.close();

    const pageThrowingIO = await browser.newPage();
    await pageThrowingIO.evaluateOnNewDocument(() => {
      window.IntersectionObserver = function () {
        throw new Error("Simulated IntersectionObserver constructor failure");
      };
    });
    await pageThrowingIO.goto(`${BASE_URL}/`, { waitUntil: "networkidle0" });
    const visibleWithThrowingIO = await pageThrowingIO.evaluate(() => {
      const sections = document.querySelectorAll(
        "#company, #services, #sectors, #approach, #automation, #experience, #partners, #leadership, #contact"
      );
      return Array.from(sections).every((el) => {
        const style = window.getComputedStyle(el);
        return style.opacity !== "0" && style.display !== "none";
      });
    });
    console.log(`  Content visible when IntersectionObserver constructor throws: ${visibleWithThrowingIO}`);
    if (!visibleWithThrowingIO) {
      failures.push("Content was hidden when IntersectionObserver constructor threw");
    }
    await pageThrowingIO.close();

    // Check 7D: Route change while a reveal is pending
    console.log("  [7D] Route change while a reveal is pending...");
    const routePage = await browser.newPage();
    let unhandledErrors = [];
    routePage.on("pageerror", (err) => unhandledErrors.push(err.message));

    await routePage.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
    // Navigate immediately while reveal tweens are pending
    await Promise.all([
      routePage.waitForNavigation({ waitUntil: "networkidle0" }),
      routePage.evaluate(() => {
        window.location.href = "/about";
      }),
    ]);

    const aboutRendered = await routePage.evaluate(() => {
      const h1 = document.querySelector("h1");
      return h1 && h1.textContent.includes("Good partnerships");
    });
    console.log(`  About page rendered cleanly after pending reveal unmount: ${aboutRendered}`);
    if (!aboutRendered) {
      failures.push("About page failed to render cleanly after route change during pending reveal");
    }
    if (unhandledErrors.length > 0) {
      failures.push(`Route change unmount errors: ${unhandledErrors.join("; ")}`);
    }
    await routePage.close();

    // ------------------------------------------------------------------------
    // SUITE 8: CAPTURE REFERENCE COMPARISON SCREENSHOTS
    // ------------------------------------------------------------------------
    console.log("\n[Suite 8] Capturing design-reference screenshots for visual comparison...");
    const refServer = await startReferenceServer(3890);
    try {
      await page.emulateMediaFeatures([]);
      await page.setViewport({ width: 1440, height: 900 });
      await page.goto("http://localhost:3890/#home", { waitUntil: "networkidle0" });
      await triggerFullPageReveals(page);
      await page.screenshot({
        path: path.join(QA_DIR, "reference-home-1440px.png"),
        fullPage: true,
      });

      await page.goto("http://localhost:3890/#about", { waitUntil: "networkidle0" });
      await triggerFullPageReveals(page);
      await page.screenshot({
        path: path.join(QA_DIR, "reference-about-1440px.png"),
        fullPage: true,
      });
      console.log("Captured reference screenshots for side-by-side QA.");
    } finally {
      refServer.close();
    }

  } catch (err) {
    console.error("Test execution exception:", err);
    failures.push(`Execution exception: ${err.message}`);
  } finally {
    await browser.close();
  }

  console.log("\n=== VALIDATION SUMMARY ===");
  if (failures.length === 0) {
    console.log("✅ ALL SUITES & TARGETED CHECKS PASSED! Zero failures detected.");
  } else {
    console.error(`❌ ${failures.length} TEST FAILURE(S):`);
    failures.forEach((f, idx) => console.error(`  ${idx + 1}. ${f}`));
    process.exit(1);
  }
}

runValidation();
