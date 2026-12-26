import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.PREVIEW_URL ?? "http://127.0.0.1:4173/";
const ARTIFACTS = "/opt/cursor/artifacts";

const viewports = [
  { name: "desktop", width: 1280, height: 800, file: "nature_breeze_desktop_1280.png" },
  { name: "mobile", width: 390, height: 844, file: "nature_breeze_mobile_390.png" },
];

function attachCollectors(page) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    pageErrors.push(String(err));
  });
  page.on("requestfailed", (request) => {
    failedRequests.push(`${request.failure()?.errorText ?? "failed"} ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      failedRequests.push(`${response.status()} ${response.url()}`);
    }
  });

  return { consoleErrors, pageErrors, failedRequests };
}

async function runViewport(browser, viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const collectors = attachCollectors(page);

  await page.goto(BASE, { waitUntil: "networkidle" });

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));

  await page.screenshot({
    path: `${ARTIFACTS}/${viewport.file}`,
    fullPage: true,
  });

  await page.locator("#estimate").scrollIntoViewIfNeeded();
  await page.locator('input[name="name"]').fill("Alex Rivera");
  await page.locator('input[name="phone"]').fill("2535550100");
  await page.locator('input[name="email"]').fill("alex@example.com");
  await page.locator('select[name="city"]').selectOption("Federal Way");
  await page.locator('select[name="service"]').selectOption("Lawn maintenance");
  await page.locator('textarea[name="details"]').fill("Front lawn mowing and a yard cleanup.");
  await page.getByRole("button", { name: "Preview Request" }).click();

  const confirmation = page.getByTestId("estimate-confirmation");
  await confirmation.waitFor({ state: "visible" });
  const confirmationText = (await confirmation.innerText()).trim();

  await page.screenshot({
    path: `${ARTIFACTS}/nature_breeze_${viewport.name}_form_confirmation.png`,
    fullPage: false,
  });

  const result = {
    viewport: viewport.name,
    overflowOk: overflow.scrollWidth <= overflow.innerWidth,
    ...overflow,
    confirmationVisible: await confirmation.isVisible(),
    confirmationText,
    consoleErrors: collectors.consoleErrors,
    pageErrors: collectors.pageErrors,
    failedRequests: collectors.failedRequests,
  };

  await context.close();
  return result;
}

await mkdir(ARTIFACTS, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];
for (const viewport of viewports) {
  results.push(await runViewport(browser, viewport));
}
await browser.close();

const failed = results.filter(
  (result) =>
    !result.overflowOk ||
    !result.confirmationVisible ||
    result.consoleErrors.length ||
    result.pageErrors.length ||
    result.failedRequests.length,
);

console.log(JSON.stringify({ results, failed: failed.length }, null, 2));
if (failed.length) process.exit(1);
