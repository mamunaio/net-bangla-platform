const fs = require('fs');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const b64 = fs.readFileSync('public/brand/net-bangla-logo.png').toString('base64');
  await page.setContent(`
    <style>
      body { font-family: sans-serif; padding: 24px; background: #333; }
      .row { margin-bottom: 20px; }
      .label { color: #fff; margin-bottom: 8px; font-size: 14px; }
    </style>
    <div class="row">
      <div class="label">1. On Header White (#FFFFFF):</div>
      <div style="background: #ffffff; padding: 16px 24px; display: inline-block; border-radius: 4px;">
        <img src="data:image/png;base64,${b64}" style="height: 40px; display: block;">
      </div>
    </div>
    <div class="row">
      <div class="label">2. On Dark Footer Direct (#0A192F):</div>
      <div style="background: #0A192F; padding: 16px 24px; display: inline-block; border-radius: 4px;">
        <img id="dark-logo" src="data:image/png;base64,${b64}" style="height: 40px; display: block;">
      </div>
    </div>
    <div class="row">
      <div class="label">3. On Dark Footer with Restrained Light Background (inline-block bg-white/95 or #F8FAFC):</div>
      <div style="background: #0A192F; padding: 16px 24px; display: inline-block; border-radius: 4px;">
        <div style="background: #ffffff; padding: 6px 12px; border-radius: 6px; display: inline-block; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          <img src="data:image/png;base64,${b64}" style="height: 36px; display: block;">
        </div>
      </div>
    </div>
    <canvas id="cv"></canvas>
  `);
  
  const stats = await page.evaluate(async () => {
    const img = document.getElementById('dark-logo');
    await img.decode();
    const cv = document.getElementById('cv');
    cv.width = img.naturalWidth;
    cv.height = img.naturalHeight;
    const ctx = cv.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    const colorBuckets = {};
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] > 100) {
        // Round to nearest 32
        const r = Math.round(d[i] / 32) * 32;
        const g = Math.round(d[i+1] / 32) * 32;
        const b = Math.round(d[i+2] / 32) * 32;
        const key = `rgb(${r},${g},${b})`;
        colorBuckets[key] = (colorBuckets[key] || 0) + 1;
      }
    }
    return colorBuckets;
  });

  console.log('Color buckets in logo:', stats);


  await page.screenshot({ path: 'artifacts/qa/logo-bg-test.png' });
  await browser.close();
  console.log('Saved artifacts/qa/logo-bg-test.png');
})();

