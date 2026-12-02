// Records the 7-scene demo storyboard as separate .webm clips using
// Playwright, driving a fake animated cursor (cursor-overlay.js) so clicks
// and movement are visible in the recording. Run with the app already
// served at BASE_URL. Each scene is its own browser context so a bad take
// can be re-recorded without re-shooting the whole video.
//
// Usage: BASE_URL=http://localhost:3000 node scripts/demo-video/record.cjs [sceneName]

const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const OUT_DIR = path.join(__dirname, "output", "raw");
const VIEWPORT = { width: 1280, height: 720 };
const cursorScript = fs.readFileSync(path.join(__dirname, "cursor-overlay.js"), "utf-8");

fs.mkdirSync(OUT_DIR, { recursive: true });

async function moveAndClick(page, selector, { clickOffset } = {}) {
  const el = page.locator(selector).first();
  await el.waitFor({ state: "visible", timeout: 10000 });
  const box = await el.boundingBox();
  if (!box) throw new Error(`No bounding box for ${selector}`);
  const x = box.x + (clickOffset?.x ?? box.width / 2);
  const y = box.y + (clickOffset?.y ?? box.height / 2);
  await page.evaluate(([x, y]) => window.__moveCursorTo(x, y), [x, y]);
  await page.waitForTimeout(650);
  await page.evaluate(([x, y]) => window.__clickRipple(x, y), [x, y]);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.up();
  return { x, y };
}

async function moveTo(page, selector, opts = {}) {
  const el = page.locator(selector).first();
  await el.waitFor({ state: "visible", timeout: 10000 });
  const box = await el.boundingBox();
  if (!box) throw new Error(`No bounding box for ${selector}`);
  const x = box.x + (opts.x ?? box.width / 2);
  const y = box.y + (opts.y ?? box.height / 2);
  await page.evaluate(([x, y]) => window.__moveCursorTo(x, y), [x, y]);
  return { x, y };
}

async function newRecordedContext(browser, sceneName) {
  const dir = path.join(OUT_DIR, sceneName);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: VIEWPORT,
    recordVideo: { dir, size: VIEWPORT },
  });
  await context.addInitScript(cursorScript);
  return { context, dir };
}

async function finalize(context, dir, sceneName) {
  const page = context.pages()[0];
  const videoPath = await page.video().path();
  await context.close();
  const dest = path.join(path.dirname(dir), `${sceneName}.webm`);
  fs.copyFileSync(videoPath, dest);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`[${sceneName}] saved -> ${dest}`);
}

const SCENES = {
  async scene1_home(browser) {
    const { context, dir } = await newRecordedContext(browser, "scene1_home");
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await moveTo(page, "text=Start learning");
    await page.waitForTimeout(1200);
    await moveTo(page, "text=New here? Start with these 3 things");
    await page.waitForTimeout(3600);
    await finalize(context, dir, "scene1_home");
  },

  async scene2_academy(browser) {
    const { context, dir } = await newRecordedContext(browser, "scene2_academy");
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/academy/ai-fundamentals-what-is-ai`, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await moveTo(page, "text=It's a prediction engine");
    await page.waitForTimeout(1600);
    await page.evaluate(() => window.scrollBy({ top: 420, behavior: "smooth" }));
    await page.waitForTimeout(900);
    await moveTo(page, "text=Don't do this");
    await page.waitForTimeout(2800);
    await moveTo(page, "text=Knowledge check");
    await page.waitForTimeout(2800);
    await finalize(context, dir, "scene2_academy");
  },

  async scene3_prompts(browser) {
    const { context, dir } = await newRecordedContext(browser, "scene3_prompts");
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/prompts`, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    await page.click("text=Structure a board meeting agenda");
    await page.waitForTimeout(1200);
    await moveAndClick(page, 'button:has-text("Copy prompt")');
    await page.waitForTimeout(2600);
    await finalize(context, dir, "scene3_prompts");
  },

  async scene4_workflow(browser) {
    const { context, dir } = await newRecordedContext(browser, "scene4_workflow");
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/workflows/research-emerging-market-ecosystem`, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    await moveTo(page, "text=data: public");
    await page.waitForTimeout(1200);
    await moveTo(page, "text=See it in action");
    await page.waitForTimeout(2600);
    await finalize(context, dir, "scene4_workflow");
  },

  async scene5_calculator(browser) {
    const { context, dir } = await newRecordedContext(browser, "scene5_calculator");
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/apps/irr-moic-calculator`, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    const amountInputs = page.locator('input[type="number"]').nth(1);
    const box = await amountInputs.boundingBox();
    if (box) {
      await page.evaluate(([x, y]) => window.__moveCursorTo(x, y), [box.x + box.width / 2, box.y + box.height / 2]);
    }
    await page.waitForTimeout(700);
    await amountInputs.click();
    await amountInputs.fill("-750000");
    await page.waitForTimeout(900);
    await moveTo(page, "text=IRR");
    await page.waitForTimeout(2600);
    await finalize(context, dir, "scene5_calculator");
  },

  async scene6_search(browser) {
    const { context, dir } = await newRecordedContext(browser, "scene6_search");
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    const input = page.locator('input[aria-label="Search the platform"]');
    const box = await input.boundingBox();
    if (box) await page.evaluate(([x, y]) => window.__moveCursorTo(x, y), [box.x + 30, box.y + box.height / 2]);
    await page.waitForTimeout(600);
    await input.click();
    await input.type("IRR", { delay: 110 });
    await page.waitForTimeout(2600);
    await finalize(context, dir, "scene6_search");
  },

  async scene7_responsible(browser) {
    const { context, dir } = await newRecordedContext(browser, "scene7_responsible");
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/responsible-ai`, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    await moveTo(page, "text=Draft — pending approval");
    await page.waitForTimeout(3200);
    await finalize(context, dir, "scene7_responsible");
  },
};

async function main() {
  const only = process.argv[2];
  const browser = await chromium.launch();
  try {
    const entries = only ? [[only, SCENES[only]]] : Object.entries(SCENES);
    for (const [name, fn] of entries) {
      if (!fn) throw new Error(`Unknown scene: ${name}`);
      console.log(`Recording ${name}...`);
      await fn(browser);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
