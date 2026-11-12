const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('https://clinia.com/', { waitUntil: 'networkidle2' });
  
  const details = await page.evaluate(() => {
    const ctaBtn = document.querySelector('.site-header__cta, .btn.--cta');
    const ctaComputed = ctaBtn ? window.getComputedStyle(ctaBtn) : null;
    const ctaHtml = ctaBtn ? ctaBtn.outerHTML : '';

    const heroH1 = document.querySelector('h1');
    const heroH1Computed = heroH1 ? window.getComputedStyle(heroH1) : null;

    const heroGraph = document.querySelector('.hero-graph, svg, canvas');
    
    // Check buttons with arrow tiles
    const allButtons = Array.from(document.querySelectorAll('a.btn, button.btn')).map(b => {
      const s = window.getComputedStyle(b);
      return {
        text: b.innerText.trim(),
        html: b.innerHTML,
        bg: s.backgroundColor,
        color: s.color,
        border: s.border,
        radius: s.borderRadius,
        padding: s.padding,
        font: s.fontFamily,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight
      };
    }).slice(0, 5);

    return {
      ctaComputed: ctaComputed ? {
        display: ctaComputed.display,
        alignItems: ctaComputed.alignItems,
        justifyContent: ctaComputed.justifyContent,
        gap: ctaComputed.gap,
        padding: ctaComputed.padding,
        borderRadius: ctaComputed.borderRadius,
        border: ctaComputed.border,
        background: ctaComputed.backgroundColor,
        color: ctaComputed.color,
        fontSize: ctaComputed.fontSize,
        fontWeight: ctaComputed.fontWeight,
        textTransform: ctaComputed.textTransform,
        fontFamily: ctaComputed.fontFamily
      } : null,
      ctaHtml,
      h1: heroH1Computed ? {
        fontFamily: heroH1Computed.fontFamily,
        fontSize: heroH1Computed.fontSize,
        lineHeight: heroH1Computed.lineHeight,
        letterSpacing: heroH1Computed.letterSpacing
      } : null,
      allButtons
    };
  });
  console.log(JSON.stringify(details, null, 2));
  await browser.close();
})();

