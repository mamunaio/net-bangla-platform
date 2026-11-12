const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  const toDataUrl = (filename) => {
    const ext = path.extname(filename).slice(1);
    const mime = ext === 'jpg' ? 'image/jpeg' : 'image/png';
    const b64 = fs.readFileSync(path.join(__dirname, '..', 'public', 'brand', filename)).toString('base64');
    return `data:${mime};base64,${b64}`;
  };

  const images = {
    logo: toDataUrl('net-bangla-logo.png'),
    symbol: toDataUrl('net-bangla-symbol.png'),
    basis: toDataUrl('basis-logo.jpg'),
    bacco: toDataUrl('bacco-logo.png'),
    p1: toDataUrl('portrait-01.jpg'),
    p2: toDataUrl('portrait-02.png'),
  };

  await page.setContent(`
    <html>
    <body>
      <canvas id="cv"></canvas>
    </body>
    </html>
  `);

  const results = await page.evaluate(async (imgs) => {
    const cv = document.getElementById('cv');
    const ctx = cv.getContext('2d');
    const report = {};

    for (const [key, dataUrl] of Object.entries(imgs)) {
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = dataUrl;
      });

      cv.width = img.naturalWidth;
      cv.height = img.naturalHeight;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data;

      let nonTrans = 0;
      let rSum = 0, gSum = 0, bSum = 0;
      const corner = [data[0], data[1], data[2], data[3]];

      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] > 10) {
          nonTrans++;
          rSum += data[i];
          gSum += data[i + 1];
          bSum += data[i + 2];
        }
      }

      report[key] = {
        width: img.naturalWidth,
        height: img.naturalHeight,
        aspectRatio: (img.naturalWidth / img.naturalHeight).toFixed(3),
        cornerPixelRGBA: corner,
        isTransparent: corner[3] === 0,
        avgColorNonTrans: nonTrans > 0 ? [Math.round(rSum / nonTrans), Math.round(gSum / nonTrans), Math.round(bSum / nonTrans)] : [0, 0, 0]
      };
    }
    return report;
  }, images);

  console.log('Brand Analysis:\n', JSON.stringify(results, null, 2));
  await browser.close();
})();

