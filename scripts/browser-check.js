import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { once } from "node:events";
import { chromium, firefox } from "playwright";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml"
};

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const requested = pathname === "/" ? "index.html" : pathname.slice(1);
    const filePath = resolve(root, requested);
    if (filePath !== root && !filePath.startsWith(root + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const body = await readFile(filePath);
    response.writeHead(200, { "content-type": mimeTypes[extname(filePath)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

server.listen(0, "127.0.0.1");
await once(server, "listening");
const address = server.address();
const baseUrl = `http://127.0.0.1:${address.port}/`;

async function verifyBrowser(label, browser) {
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
    await page.route(/https:\/\/images\.unsplash\.com\/photo-1500530855697-b586d89ba3ee.*/, (route) => route.abort());
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await page.locator("#gallery .gallery-card").first().waitFor();
    const firstImage = page.locator("#gallery .gallery-card img").first();
    await page.waitForFunction(() => {
      const image = document.querySelector("#gallery .gallery-card img");
      return image?.classList.contains("is-fallback") && image.currentSrc.endsWith("/assets/image-unavailable.svg");
    });
    const reservedDimensions = await firstImage.evaluate((image) => ({
      width: image.getAttribute("width"),
      height: image.getAttribute("height"),
      alt: image.alt
    }));
    assert.equal(reservedDimensions.width, "1200", `${label}: gallery image width reservation is missing`);
    assert.equal(reservedDimensions.height, "900", `${label}: gallery image height reservation is missing`);
    assert.match(reservedDimensions.alt, /تصویر در دسترس نیست/);
    assert.equal(await firstImage.evaluate((image) => image.classList.contains("is-loading")), false, `${label}: failed image kept its loading state`);
    const fallbackBounds = await firstImage.boundingBox();
    assert.ok(fallbackBounds && fallbackBounds.height > 0, `${label}: fallback image has no layout box`);

    for (const width of [320, 360, 420, 620, 621, 850, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
      }));
      assert.ok(
        dimensions.content <= dimensions.viewport,
        `${label}: horizontal overflow at ${width}px (${dimensions.content}px content / ${dimensions.viewport}px viewport)`
      );
    }

    await page.setViewportSize({ width: 390, height: 844 });
    const menuButton = page.locator(".menu-toggle");
    await menuButton.click();
    assert.equal(await menuButton.getAttribute("aria-expanded"), "true", `${label}: mobile menu did not open`);
    await page.setViewportSize({ width: 900, height: 900 });
    await page.waitForFunction(() => document.querySelector(".menu-toggle")?.getAttribute("aria-expanded") === "false");
    assert.equal(await menuButton.getAttribute("aria-expanded"), "false", `${label}: mobile menu did not close at desktop breakpoint`);

    await page.locator('[data-filter="people"]').click();
    assert.equal(await page.locator("#gallery .gallery-card:visible").count(), 1, `${label}: gallery filter did not isolate people category`);
    await page.locator('[data-filter="all"]').click();

    const firstPhoto = page.locator("#gallery .photo-button").first();
    await firstPhoto.focus();
    await page.keyboard.press("Enter");
    const dialog = page.locator(".lightbox");
    assert.equal(await dialog.evaluate((element) => element.open), true, `${label}: keyboard did not open the lightbox`);
    const closeButton = dialog.locator(".lightbox-close");
    await closeButton.focus();
    await page.keyboard.press("Tab");
    assert.equal(await closeButton.evaluate((element) => element === document.activeElement), true, `${label}: Tab escaped the lightbox focus boundary`);
    await page.keyboard.press("Shift+Tab");
    assert.equal(await closeButton.evaluate((element) => element === document.activeElement), true, `${label}: Shift+Tab escaped the lightbox focus boundary`);
    await page.waitForFunction(() => document.querySelector(".lightbox img")?.classList.contains("is-fallback"));
    const lightboxAlt = await dialog.locator("img").getAttribute("alt");
    assert.match(lightboxAlt, /تصویر در دسترس نیست/, `${label}: lightbox failure was not announced accessibly`);
    await page.keyboard.press("Escape");
    assert.equal(await dialog.evaluate((element) => element.open), false, `${label}: Escape did not close the lightbox`);
    assert.equal(await firstPhoto.evaluate((element) => element === document.activeElement), true, `${label}: focus was not restored after closing the lightbox`);

    await page.setViewportSize({ width: 844, height: 390 });
    await firstPhoto.click();
    const dialogBounds = await dialog.boundingBox();
    assert.ok(dialogBounds && dialogBounds.y >= 0 && dialogBounds.y + dialogBounds.height <= 391, `${label}: landscape lightbox exceeds the viewport`);
    await page.locator(".lightbox-close").click();
    await page.close();
    process.stdout.write(`PASS ${label}: responsive widths, navigation, filters, keyboard lightbox and landscape dialog\n`);
  } finally {
    await browser.close();
  }
}

try {
  await verifyBrowser("Chromium", await chromium.launch({ headless: true }));
  await verifyBrowser("Firefox", await firefox.launch({ headless: true }));

  const touchBrowser = await chromium.launch({ headless: true });
  try {
    const context = await touchBrowser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: "reduce"
    });
    const page = await context.newPage();
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    const media = await page.evaluate(() => ({
      touch: matchMedia("(hover: none)").matches,
      reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      transition: getComputedStyle(document.querySelector(".photo-button img")).transitionDuration,
      animation: getComputedStyle(document.querySelector(".photo-button img")).animationDuration
    }));
    assert.equal(media.touch, true, "Touch emulation did not activate the no-hover media query");
    assert.equal(media.reducedMotion, true, "Reduced-motion preference was not exposed to the page");
    assert.equal(media.transition, "0s", "Reduced-motion preference did not disable image transitions");
    assert.equal(media.animation, "0s", "Reduced-motion preference did not disable image loading animation");
    await context.close();
    process.stdout.write("PASS Chromium touch/reduced-motion emulation\n");
  } finally {
    await touchBrowser.close();
  }
} finally {
  server.close();
  await once(server, "close");
}
