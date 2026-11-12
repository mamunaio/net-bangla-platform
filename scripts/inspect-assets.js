const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const brandDir = path.join(__dirname, '..', 'public', 'brand');
const files = fs.readdirSync(brandDir);
console.log('Brand files:', files);

// Let's create an HTML preview file to inspect all assets side by side in artifacts/qa/asset-inspection.html
const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Brand Asset Inspection</title>
  <style>
    body { font-family: sans-serif; background: #e2e8f0; padding: 40px; margin: 0; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; }
    .card { background: white; border-radius: 8px; padding: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    .dark-preview { background: #0A192F; padding: 20px; border-radius: 6px; margin-top: 10px; }
    .light-preview { background: #ffffff; border: 1px solid #cbd5e1; padding: 20px; border-radius: 6px; margin-top: 10px; }
    img { max-width: 100%; display: block; }
    h3 { margin-top: 0; }
  </style>
</head>
<body>
  <h1>Brand Assets Inspection</h1>
  <div class="grid">
    <div class="card">
      <h3>net-bangla-logo.png (2048x722)</h3>
      <p>On Light:</p>
      <div class="light-preview"><img src="../../public/brand/net-bangla-logo.png" style="height: 48px;"></div>
      <p>On Dark (#0A192F):</p>
      <div class="dark-preview"><img src="../../public/brand/net-bangla-logo.png" style="height: 48px;"></div>
    </div>
    <div class="card">
      <h3>net-bangla-symbol.png (512x512)</h3>
      <div class="light-preview"><img src="../../public/brand/net-bangla-symbol.png" style="height: 64px;"></div>
      <div class="dark-preview"><img src="../../public/brand/net-bangla-symbol.png" style="height: 64px;"></div>
    </div>
    <div class="card">
      <h3>basis-logo.jpg (750x357)</h3>
      <div class="light-preview"><img src="../../public/brand/basis-logo.jpg" style="height: 60px;"></div>
      <div class="dark-preview"><img src="../../public/brand/basis-logo.jpg" style="height: 60px;"></div>
    </div>
    <div class="card">
      <h3>bacco-logo.png (300x105)</h3>
      <div class="light-preview"><img src="../../public/brand/bacco-logo.png" style="height: 60px;"></div>
      <div class="dark-preview"><img src="../../public/brand/bacco-logo.png" style="height: 60px;"></div>
    </div>
    <div class="card">
      <h3>portrait-01.jpg (587x587)</h3>
      <div class="light-preview"><img src="../../public/brand/portrait-01.jpg" style="height: 200px; object-fit: cover;"></div>
    </div>
    <div class="card">
      <h3>portrait-02.png (291x376)</h3>
      <div class="light-preview"><img src="../../public/brand/portrait-02.png" style="height: 200px; object-fit: contain;"></div>
    </div>
  </div>
</body>
</html>
`;

const htmlFilePath = path.join(__dirname, '..', 'artifacts', 'qa', 'asset-inspection.html');
fs.writeFileSync(htmlFilePath, html);
console.log('Wrote asset-inspection.html');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 1200 });
  const fileUrl = 'file:///' + htmlFilePath.replace(/\\/g, '/');
  await page.goto(fileUrl, { waitUntil: 'load' });
  // Wait a small moment for images to render
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(__dirname, '..', 'artifacts', 'qa', 'brand-assets-overview.png'), fullPage: true });
  await browser.close();
  console.log('Captured brand-assets-overview.png successfully!');
})();

