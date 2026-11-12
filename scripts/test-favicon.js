const fs = require('fs');
const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const b64 = fs.readFileSync('public/brand/net-bangla-symbol.png').toString('base64');
  
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Favicon Appearance Verification</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 40px; margin: 0; }
        .grid { display: flex; flex-direction: column; gap: 32px; max-width: 900px; }
        .card { background: #1e293b; border-radius: 12px; padding: 24px; border: 1px solid #334155; }
        .sizes-row { display: flex; align-items: flex-end; gap: 32px; margin-top: 16px; flex-wrap: wrap; }
        .size-box { display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .preview-light { background: #ffffff; padding: 12px; border-radius: 8px; border: 1px solid #cbd5e1; display: flex; align-items: center; justify-content: center; }
        .preview-dark { background: #0f172a; padding: 12px; border-radius: 8px; border: 1px solid #334155; display: flex; align-items: center; justify-content: center; }
        .tab-sim { display: flex; align-items: center; gap: 8px; background: #e2e8f0; color: #1e293b; padding: 8px 16px; border-radius: 8px 8px 0 0; width: 220px; font-size: 13px; font-weight: 500; }
        .tab-sim-dark { display: flex; align-items: center; gap: 8px; background: #1e293b; color: #e2e8f0; padding: 8px 16px; border-radius: 8px 8px 0 0; width: 220px; font-size: 13px; font-weight: 500; border: 1px solid #334155; }
        img { image-rendering: auto; }
      </style>
    </head>
    <body>
      <h1>Net Bangla Symbol Favicon Verification</h1>
      <p style="color: #94a3b8;">Testing net-bangla-symbol.png proportions and readability across 16px, 24px, 32px, 48px, 64px.</p>

      <div class="grid">
        <!-- Light context -->
        <div class="card">
          <h3 style="margin-top: 0;">Light Background Context</h3>
          <div class="sizes-row">
            <div class="size-box">
              <div class="preview-light"><img src="data:image/png;base64,${b64}" width="16" height="16"></div>
              <span>16×16</span>
            </div>
            <div class="size-box">
              <div class="preview-light"><img src="data:image/png;base64,${b64}" width="24" height="24"></div>
              <span>24×24</span>
            </div>
            <div class="size-box">
              <div class="preview-light"><img src="data:image/png;base64,${b64}" width="32" height="32"></div>
              <span>32×32</span>
            </div>
            <div class="size-box">
              <div class="preview-light"><img src="data:image/png;base64,${b64}" width="48" height="48"></div>
              <span>48×48</span>
            </div>
            <div class="size-box">
              <div class="preview-light"><img src="data:image/png;base64,${b64}" width="64" height="64"></div>
              <span>64×64</span>
            </div>
          </div>
        </div>

        <!-- Dark context -->
        <div class="card">
          <h3 style="margin-top: 0;">Dark Background Context</h3>
          <div class="sizes-row">
            <div class="size-box">
              <div class="preview-dark"><img src="data:image/png;base64,${b64}" width="16" height="16"></div>
              <span>16×16</span>
            </div>
            <div class="size-box">
              <div class="preview-dark"><img src="data:image/png;base64,${b64}" width="24" height="24"></div>
              <span>24×24</span>
            </div>
            <div class="size-box">
              <div class="preview-dark"><img src="data:image/png;base64,${b64}" width="32" height="32"></div>
              <span>32×32</span>
            </div>
            <div class="size-box">
              <div class="preview-dark"><img src="data:image/png;base64,${b64}" width="48" height="48"></div>
              <span>48×48</span>
            </div>
            <div class="size-box">
              <div class="preview-dark"><img src="data:image/png;base64,${b64}" width="64" height="64"></div>
              <span>64×64</span>
            </div>
          </div>
        </div>

        <!-- Simulated Browser Tab -->
        <div class="card">
          <h3 style="margin-top: 0;">Browser Tab Simulation (16×16)</h3>
          <div style="display: flex; gap: 24px;">
            <div>
              <div style="font-size: 12px; color: #94a3b8; margin-bottom: 8px;">Light Theme Tab</div>
              <div class="tab-sim">
                <img src="data:image/png;base64,${b64}" width="16" height="16">
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Net Bangla Limited — Business & Tech...</span>
              </div>
            </div>
            <div>
              <div style="font-size: 12px; color: #94a3b8; margin-bottom: 8px;">Dark Theme Tab</div>
              <div class="tab-sim-dark">
                <img src="data:image/png;base64,${b64}" width="16" height="16">
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Net Bangla Limited — Business & Tech...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);

  await page.screenshot({ path: path.join(__dirname, '..', 'artifacts', 'qa', 'favicon-sizes.png'), fullPage: true });
  await browser.close();
  console.log('Saved artifacts/qa/favicon-sizes.png');
})();

