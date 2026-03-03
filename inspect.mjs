import { chromium } from '@playwright/test';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'inspect-out';
mkdirSync(OUT, { recursive: true });

const BASE = 'http://localhost:3000';

async function run() {
  const browser = await chromium.launch({ headless: true });
  const results = { consoleErrors: [], networkErrors: [], issues: [] };

  async function capture(page, name) {
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  }

  async function checkPage(url, name) {
    const page = await browser.newPage();
    const consoleErrs = [];
    const netErrs = [];

    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrs.push(msg.text());
    });
    page.on('requestfailed', req => {
      netErrs.push({ url: req.url(), failure: req.failure()?.errorText });
    });

    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // --- Desktop (1440px) ---
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(500);
    await capture(page, `${name}-desktop`);

    // --- Tablet (768px) ---
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(400);
    await capture(page, `${name}-tablet`);

    // --- Mobile (375px) ---
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(400);
    await capture(page, `${name}-mobile`);

    // --- Accessibility tree ---
    await page.setViewportSize({ width: 1440, height: 900 });
    const title = await page.title();

    // Gather spacing/layout metrics for key elements
    const metrics = await page.evaluate(() => {
      const issues = [];

      // 1. Check for horizontal overflow
      const body = document.body;
      if (body.scrollWidth > window.innerWidth + 5) {
        issues.push({ type: 'OVERFLOW', msg: `Horizontal overflow: body.scrollWidth=${body.scrollWidth} > innerWidth=${window.innerWidth}` });
      }

      // 2. Check touch targets < 44px
      const interactives = document.querySelectorAll('a, button, [role="button"], select, input');
      interactives.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && (r.width < 40 || r.height < 32)) {
          issues.push({ type: 'TOUCH_TARGET', msg: `${el.tagName.toLowerCase()}[${el.textContent?.trim().slice(0, 30)}] size: ${Math.round(r.width)}×${Math.round(r.height)}px` });
        }
      });

      // 3. Check for missing alt text on images
      document.querySelectorAll('img:not([alt])').forEach(img => {
        issues.push({ type: 'ALT_MISSING', msg: `img src="${img.src.slice(0, 60)}" has no alt attribute` });
      });

      // 4. Check for text contrast (basic: dark bg, light text ratio)
      // Just check if any text is very low contrast by color proximity
      // (full WCAG check would need canvas)

      // 5. Check heading hierarchy
      const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')];
      let prev = 0;
      headings.forEach(h => {
        const level = parseInt(h.tagName[1]);
        if (level > prev + 1 && prev > 0) {
          issues.push({ type: 'HEADING_SKIP', msg: `Heading jump from h${prev} to h${level}: "${h.textContent?.trim().slice(0, 40)}"` });
        }
        prev = level;
      });

      // 6. Check for duplicate IDs
      const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
      const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
      if (dupes.length) {
        issues.push({ type: 'DUPE_ID', msg: `Duplicate IDs: ${[...new Set(dupes)].join(', ')}` });
      }

      // 7. Card count / grid uniformity
      const cards = document.querySelectorAll('article');
      const cardHeights = [...cards].map(c => Math.round(c.getBoundingClientRect().height));
      issues.push({ type: 'INFO', msg: `Cards found: ${cards.length}, heights: [${[...new Set(cardHeights)].join(', ')}]px` });

      // 8. Font loading
      const fontsLoaded = document.fonts.status;
      issues.push({ type: 'INFO', msg: `Fonts status: ${fontsLoaded}` });

      return issues;
    });

    await page.close();
    return { url, name, title, consoleErrs, netErrs, metrics };
  }

  // Check all pages
  const pages = [
    { url: BASE, name: 'home' },
    { url: `${BASE}/marketplace`, name: 'marketplace' },
    { url: `${BASE}/agent/alpha-trader`, name: 'agent-detail' },
    { url: `${BASE}/publish`, name: 'publish' },
    { url: `${BASE}/verification`, name: 'verification' },
  ];

  const allResults = [];
  for (const p of pages) {
    console.log(`Checking ${p.url}...`);
    const r = await checkPage(p.url, p.name);
    allResults.push(r);
    console.log(`  Console errors: ${r.consoleErrs.length}`);
    console.log(`  Network errors: ${r.netErrs.length}`);
    console.log(`  Metrics/issues: ${r.metrics.length}`);
  }

  await browser.close();

  // Write JSON report
  writeFileSync(`${OUT}/report.json`, JSON.stringify(allResults, null, 2));
  console.log('\n=== REPORT ===');
  for (const r of allResults) {
    console.log(`\n[${r.name.toUpperCase()}] ${r.url}`);
    if (r.consoleErrs.length) console.log('  CONSOLE ERRORS:', r.consoleErrs);
    if (r.netErrs.length) console.log('  NETWORK ERRORS:', r.netErrs);
    r.metrics.forEach(m => console.log(`  [${m.type}] ${m.msg}`));
  }
}

run().catch(console.error);
