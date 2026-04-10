/**
 * Captures mobile viewport screenshots for docs/PR review.
 * Requires: `npx next dev -p 3333` running locally.
 * Usage: node scripts/capture-mobile-screenshots.mjs
 */
import { chromium } from "playwright";
import { mkdir } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "docs", "mobile-review");
const base = process.env.SCREENSHOT_BASE_URL ?? "http://127.0.0.1:3333";

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});

await page.goto(base, { waitUntil: "networkidle", timeout: 60_000 });
await page.screenshot({ path: join(outDir, "01-hero.png") });

await page.getByRole("button", { name: /open navigation menu/i }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: join(outDir, "02-nav-open.png") });

await page.keyboard.press("Escape");
await page.waitForTimeout(200);

for (const [name, sel] of [
  ["03-pricing", "#pricing"],
  ["04-faq", "#faq"],
  ["05-inquiry", "#inquiry"],
]) {
  await page.locator(sel).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(outDir, `${name}.png`) });
}

await browser.close();
console.log(`Wrote PNGs to ${outDir}`);
