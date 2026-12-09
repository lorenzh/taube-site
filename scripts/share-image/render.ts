// Renders scripts/share-image/og.html to public/og.png (1200 x 630).
// Needs a local Playwright with Chromium; it is not a dependency of this site.
// Run it after changing og.html and commit the PNG: bun scripts/share-image/render.ts
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = await import("playwright" as string);
const here = import.meta.dirname;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(resolve(here, "og.html")).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve(here, "..", "..", "public", "og.png") });
await browser.close();
