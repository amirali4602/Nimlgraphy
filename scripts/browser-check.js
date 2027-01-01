import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { once } from "node:events";
import { chromium, firefox } from "playwright";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const mimeTypes = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const filePath = resolve(root, pathname === "/" ? "index.html" : pathname.slice(1));
    if (filePath !== root && !filePath.startsWith(root + sep)) return response.writeHead(403).end("Forbidden");
    const body = await readFile(filePath);
    response.writeHead(200, { "content-type": mimeTypes[extname(filePath)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const baseUrl = `http://127.0.0.1:${server.address().port}/`;

async function verify(label, browser) {
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.querySelector("#home")?.classList.contains("on"));
    await page.waitForSelector("#posts-grid .post-card", { state: "attached" });
    assert.equal(await page.title(), "نیمول گرافی | عکاسی عروس، کودک و پرتره", `${label}: wrong title`);
    const imageState = await page.locator("#home img[data-k]").first().evaluate((img) => ({ src: img.src, alt: img.alt, complete: img.complete, naturalWidth: img.naturalWidth }));
    assert.match(imageState.src, /^data:image\//, `${label}: hero image is not embedded`);
    assert.ok(imageState.alt && imageState.naturalWidth > 0, `${label}: embedded hero image did not load`);

    for (const width of [320, 375, 430, 620, 768, 820, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const metrics = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, page: document.documentElement.scrollWidth }));
      assert.ok(metrics.page <= metrics.viewport + 1, `${label}: horizontal overflow at ${width}px (${metrics.page}/${metrics.viewport})`);
    }

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.locator('nav a[href="#gallery"]').first().click();
    await page.waitForFunction(() => document.querySelector("#gallery")?.classList.contains("on"));
    assert.equal(await page.locator("#gallery").evaluate((el) => el.classList.contains("on")), true, `${label}: gallery navigation failed`);
    await page.locator('nav a[href="#posts"]').first().click();
    await page.waitForFunction(() => document.querySelector("#posts")?.classList.contains("on"));
    assert.equal(await page.locator("#posts-grid .post-card").count(), 6, `${label}: first posts batch was not rendered`);
    await page.locator("#posts-grid .post-cover").first().click();
    assert.equal(await page.locator("#post-dialog").evaluate((el) => el.open), true, `${label}: post dialog did not open`);
    assert.ok(await page.locator("#post-dialog-gallery img").count() > 0, `${label}: post images missing in dialog`);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#post-dialog").evaluate((el) => el.open), false, `${label}: Escape did not close post dialog`);
    await page.locator("#posts-more").click();
    assert.equal(await page.locator("#posts-grid .post-card").count(), 12, `${label}: show-more did not append posts`);
    await page.locator('nav a[href="#gallery"]').first().click();
    await page.waitForFunction(() => document.querySelector("#gallery")?.classList.contains("on"));

    await page.locator('.chip[data-f="kids"]').click();
    assert.ok(await page.locator("#grid .pic:visible").count() > 0, `${label}: kids filter hid all images`);
    assert.equal(await page.locator('#grid .pic:not([style*="display: none"])').count(), await page.locator('#grid .pic[data-c="kids"]').count(), `${label}: filter did not isolate kids`);
    await page.locator('.chip[data-f="all"]').click();

    const firstPhoto = page.locator("#grid .pic").first();
    await firstPhoto.focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#lb").evaluate((el) => el.classList.contains("on")), true, `${label}: keyboard did not open lightbox`);
    const before = await page.locator("#lb img").getAttribute("src");
    await page.keyboard.press("ArrowRight");
    const after = await page.locator("#lb img").getAttribute("src");
    assert.notEqual(after, before, `${label}: next-image keyboard control failed`);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#lb").evaluate((el) => el.classList.contains("on")), false, `${label}: Escape did not close lightbox`);

    await page.locator("#services").evaluate((el) => el.classList.add("on"));
    await page.locator(".hch").nth(0).click();
    assert.match(await page.locator("#pp").textContent(), /۳,۹۰۰,۰۰۰/);
    await page.locator("#pb").click();
    await page.waitForFunction(() => document.querySelector("#booking")?.classList.contains("on"));
    assert.equal(await page.locator("#booking").evaluate((el) => el.classList.contains("on")), true, `${label}: package booking link failed`);

    await page.locator("#send").click();
    assert.match(await page.locator("#er").textContent(), /نام و راه ارتباطی/);
    await page.locator("#n").fill("آزمون");
    await page.locator("#ph").fill("@test");
    const popupPromise = page.waitForEvent("popup");
    await page.locator("#send").click();
    const popup = await popupPromise;
    await popup.waitForLoadState("domcontentloaded").catch(() => {});
    assert.match(popup.url(), /t\.me\/nimolgraphi\?text=/, `${label}: Telegram booking URL was not opened`);
    await popup.close();

    if (errors.length) throw new Error(`${label}: JavaScript errors: ${errors.join("; ")}`);
    await page.close();
    process.stdout.write(`PASS ${label}: responsive layout, navigation, Telegram posts, dialog, gallery, services and booking\n`);
  } finally {
    await browser.close();
  }
}

try {
  await verify("Chromium", await chromium.launch({ headless: true }));
  await verify("Firefox", await firefox.launch({ headless: true }));
} finally {
  server.close();
  await once(server, "close");
}
