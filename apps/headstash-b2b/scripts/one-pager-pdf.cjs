// Renders print/one-pager.html to public/headstash-one-pager.pdf (US Letter, one page).
// Run: pnpm --filter headstash-b2b pdf:one-pager   (needs Playwright with Chromium)
const path = require("node:path");
const { chromium } = require("playwright");

(async () => {
  const root = path.join(__dirname, "..");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(root, "print/one-pager.html"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const out = path.join(root, "public/headstash-one-pager.pdf");
  await page.pdf({ path: out, width: "8.5in", height: "11in", printBackground: true, pageRanges: "1" });
  await page.setViewportSize({ width: 816, height: 1056 });
  if (process.env.PREVIEW_PNG) await page.screenshot({ path: process.env.PREVIEW_PNG });
  const overflow = await page.evaluate(() => {
    const main = document.querySelector("main");
    return main ? main.scrollHeight - main.clientHeight : 0;
  });
  await browser.close();
  if (overflow > 0) {
    console.error(`Content runs ${overflow}px past the page; tighten print/one-pager.html.`);
    process.exit(1);
  }
  console.log("Wrote " + path.relative(process.cwd(), out));
})();
