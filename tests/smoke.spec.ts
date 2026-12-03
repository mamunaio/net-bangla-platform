import { test, expect } from "@playwright/test";

test.describe("Net Bangla Homepage Smoke Test", () => {
  test("renders without console errors and validates landmarks and visual sections", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    // Navigate to homepage
    await page.goto("/", { waitUntil: "networkidle" });

    // Assert main landmarks
    await expect(page.locator("header#hd")).toBeVisible();
    await expect(page.locator("main#home")).toBeVisible();
    await expect(page.locator("footer.ft")).toBeVisible();

    // Assert key section headings & elements
    await expect(page.locator("h1")).toContainText("Empowering businesses with expert");
    await expect(page.locator("#orb")).toBeVisible();
    await expect(page.locator("#st")).toBeVisible();
    await expect(page.locator("#expertise")).toBeVisible();
    await expect(page.locator("#about")).toBeVisible();
    await expect(page.locator("#industries")).toBeVisible();
    await expect(page.locator("#testimonials")).toBeVisible();
    await expect(page.locator("#trust")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();

    // Verify no console errors or uncaught exceptions
    expect(consoleErrors, `Console errors found: ${consoleErrors.join("; ")}`).toEqual([]);
    expect(pageErrors, `Page errors found: ${pageErrors.join("; ")}`).toEqual([]);

    // Scroll through the page so all intersection observers reveal sections
    await page.evaluate(async () => {
      const scrollStep = 400;
      const totalHeight = document.body.scrollHeight;
      for (let y = 0; y < totalHeight; y += scrollStep) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      window.scrollTo(0, 0);
      await new Promise((resolve) => setTimeout(resolve, 300));
    });

    // Capture screenshots per project viewport
    const width = page.viewportSize()?.width || 1440;
    await page.screenshot({
      path: `tests/screenshots/home-${width}.png`,
      fullPage: true,
    });
  });

  test("validates navigation menu interactions and accessibility", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const width = page.viewportSize()?.width || 1440;

    if (width >= 1180) {
      // Desktop MegaMenu interaction
      const svcBtn = page.locator("#svcBtn");
      await svcBtn.hover();
      const mega = page.locator("#mega");
      await expect(mega).toHaveClass(/open/);

      // Verify active division pane is visible
      await expect(page.locator(".dv.active .pane")).toBeVisible();

      // Test Escape closes mega menu
      await page.keyboard.press("Escape");
      await expect(mega).not.toHaveClass(/open/);
    } else {
      // Mobile hamburger interaction
      const burger = page.locator("#burger");
      await expect(burger).toBeVisible();
      await burger.click();
      await expect(page.locator("#links")).toHaveClass(/show/);
      await burger.click();
      await expect(page.locator("#links")).not.toHaveClass(/show/);
    }
  });
});
