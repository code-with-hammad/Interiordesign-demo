// Full-page visual + runtime verification for the Islam Din Interior redesign.
// Serves the production build via vite preview, screenshots desktop + mobile,
// and runs the premium-web-design checklist as DOM assertions.
import { mkdir, writeFile } from "node:fs/promises";
import { launch } from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const BASE_URL = "http://localhost:4173";
const OUT = decodeURIComponent(
  new URL("../verification/", import.meta.url).pathname,
).replace(/^\//, "");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const results = [];
const check = (name, ok, detail = "") =>
  results.push({ name, ok, detail });

async function run() {
  await mkdir(OUT, { recursive: true });

  const browser = await launch({
    executablePath: CHROME,
    headless: "new",
    protocolTimeout: 120000,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));
  page.on("requestfailed", (req) =>
    failedRequests.push(`${req.url()} :: ${req.failure()?.errorText}`),
  );
  const httpErrors = [];
  page.on("response", (res) => {
    if (res.status() >= 400) httpErrors.push(`${res.status()} ${res.url()}`);
  });

  const visit = async (width, height) => {
    await page.setViewport({ width, height });
    const res = await page.goto(BASE_URL, { waitUntil: "load", timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await wait(1200);

    // scroll the whole page (slowly, so lazy images actually load)
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight / 3);
      for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 350));
      }
      window.scrollTo(0, 0);
    });
    await page.evaluate(async () => {
      // wait for every image to finish loading (bounded)
      const deadline = Date.now() + 20000;
      while (Date.now() < deadline) {
        if ([...document.images].every((img) => img.complete)) return;
        await new Promise((r) => setTimeout(r, 250));
      }
    });
    await wait(600);
    return res;
  };

  // ------- desktop 1440 -------
  let res = await visit(1440, 900);

  const desktop = await page.evaluate(() => {
    const h1s = document.querySelectorAll("h1").length;
    const h2s = document.querySelectorAll("h2").length;
    const imgs = [...document.querySelectorAll("img")];
    const overflow =
      document.documentElement.scrollWidth - window.innerWidth > 1;
    const sections = [...document.querySelectorAll("section")].map((s) => s.id);
    const bodyText = document.body.innerText;
    return {
      title: document.title,
      h1s,
      h2s,
      overflow,
      sections,
      imgCount: imgs.length,
      brokenImgs: imgs.filter((i) => !i.complete || i.naturalWidth === 0).length,
      hasMetaDesc: !!document.querySelector('meta[name="description"]'),
      hasCanonical: !!document.querySelector('link[rel="canonical"]'),
      hasOgTitle: !!document.querySelector('meta[property="og:title"]'),
      hasJsonLd: !!document.querySelector('script[type="application/ld+json"]'),
      lang: document.documentElement.lang,
      altMissing: imgs.filter((i) => i.alt == null).length,
      navVisible: !!document.querySelector("header nav[aria-label=Primary] a"),
      emDash: bodyText.includes("\u2014") || bodyText.includes("\u2013"),
    };
  });

  await page.screenshot({ path: `${OUT}desktop-full.png`, fullPage: true });
  check("http", res.status() === 200, `status ${res.status()}`);
  check("title", desktop.title.includes("Islam Din Interior"), desktop.title);
  check("single h1", desktop.h1s === 1, `found ${desktop.h1s}`);
  check("section order", desktop.sections.join("|") ===
    "top|problem|services|founder|work|process|reviews|visit|faq|cta",
    desktop.sections.join(", "));
  check("no horizontal overflow", !desktop.overflow);
  check("no broken images", desktop.brokenImgs === 0,
    `${desktop.brokenImgs}/${desktop.imgCount} broken`);
  check("all images have alt", desktop.altMissing === 0,
    `${desktop.altMissing}/${desktop.imgCount} missing`);
  check("meta description", desktop.hasMetaDesc);
  check("canonical", desktop.hasCanonical);
  check("og:title", desktop.hasOgTitle);
  check("json-ld present", desktop.hasJsonLd);
  check("lang set", desktop.lang === "en", desktop.lang);
  check("nav links render", desktop.navVisible);
  check("no em/en dashes", !desktop.emDash);

  // nav solidifies + sticky cta appears after scroll
  await page.evaluate(() => window.scrollTo(0, 900));
  await wait(700);
  const navState = await page.evaluate(() => {
    const header = document.querySelector("header");
    const sticky = [...document.querySelectorAll("div")]
      .some((d) => d.textContent?.includes("Need a fixed quote"));
    return {
      headerBg: getComputedStyle(header).backdropFilter || getComputedStyle(header).backgroundColor,
      stickyVisible: sticky,
    };
  });
  check("sticky CTA on scroll", navState.stickyVisible);
  check("header solid after scroll", navState.headerBg !== "rgba(0, 0, 0, 0)");
  await page.evaluate(() => window.scrollTo(0, 0));

  // ------- mobile 390 -------
  res = await visit(390, 844);
  await page.evaluate(() => window.scrollTo(0, 1400));
  await wait(800);
  const mobile = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth > 1,
    stickyCta: !!document.querySelector(".fixed.inset-x-0.bottom-0 a[href^='https://wa.me']"),
    hamburger: !!document.querySelector('button[aria-controls="mobile-menu"]'),
    mapEmbed: !!document.querySelector("iframe[title*=Map]"),
  }));

  await page.screenshot({ path: `${OUT}mobile-full.png`, fullPage: true });
  check("mobile no overflow", !mobile.overflow);
  check("mobile sticky bar present", mobile.stickyCta);
  check("mobile menu button", mobile.hamburger);
  check("map iframe present", mobile.mapEmbed);

  // mobile menu opens
  await page.click('button[aria-controls="mobile-menu"]');
  await wait(500);
  const menuOpen = await page.evaluate(
    () => !!document.querySelector("#mobile-menu a[href='#services']"),
  );
  check("mobile menu opens", menuOpen);

  // ------- wrap up -------
  check("no console errors", consoleErrors.length === 0, consoleErrors.join(" | "));
  check("no page errors", pageErrors.length === 0, pageErrors.join(" | "));
  check("no failed requests", failedRequests.length === 0,
    failedRequests.slice(0, 5).join(" | "));
  check("no http errors", httpErrors.length === 0, httpErrors.slice(0, 5).join(" | "));

  await browser.close();

  const fails = results.filter((r) => !r.ok);
  await writeFile(
    `${OUT}report.json`,
    JSON.stringify({ results, summary: { total: results.length, fails: fails.length } }, null, 2),
  );

  console.log("\n=== VERIFICATION REPORT ===");
  for (const r of results)
    console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  (${r.detail})` : ""}`);
  console.log(`\n${results.length - fails.length}/${results.length} passed`);
  if (fails.length) {
    console.log("--- console errors ---\n", consoleErrors.join("\n"));
    console.log("--- failed requests ---\n", failedRequests.join("\n"));
    process.exit(1);
  }
}

run().catch((e) => {
  console.error("verify crashed:", e);
  process.exit(2);
});
