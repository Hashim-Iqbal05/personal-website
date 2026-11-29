/**
 * Regenerates public/N-Hashim-Iqbal-Resume.pdf from the /resume page.
 *
 *   1. npm run build && npm start        (in one terminal)
 *   2. npm run resume:pdf                (in another)
 *
 * Uses your installed Chrome or Edge (no browser download). Override the browser
 * with CHROME_PATH, or the page with RESUME_URL.
 */
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import puppeteer from "puppeteer-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const url = process.env.RESUME_URL ?? "http://localhost:3000/resume";
const out = join(root, "public", "N-Hashim-Iqbal-Resume.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) {
  console.error("Could not find Chrome or Edge. Set CHROME_PATH to your browser executable.");
  process.exit(1);
}

const browser = await puppeteer.launch({ executablePath, headless: true });
try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
  const res = await page.goto(url, { waitUntil: "networkidle0" });
  if (!res || !res.ok()) throw new Error(`Could not load ${url} (status ${res?.status()}). Is the site running?`);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
  console.log(`Resume written to ${out}`);
} finally {
  await browser.close();
}
