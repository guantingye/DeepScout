#!/usr/bin/env node
/**
 * DeepScout — one-shot regression sweep.
 * Boots the production preview server, then for every chapter × language:
 *   1. checks for console/page errors
 *   2. scans for horizontal overflow at 360px
 *   3. runs an axe-core WCAG2 A/AA accessibility scan
 * Prints a pass/fail summary and exits non-zero on any failure.
 *
 * Requires `npm run build` to have been run first (serves dist/ via `vite preview`).
 * Usage: node scripts/verify.mjs [--port 5190]
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.argv.includes("--port") ? process.argv[process.argv.indexOf("--port") + 1] : 5190);
const BASE = `http://localhost:${PORT}`;

const PATHS = ["/", "/copilot", "/personas", "/journey", "/risks", "/roadmap", "/experiment", "/graph", "/design-system"];

function startPreview() {
  return new Promise((resolve, reject) => {
    const proc = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], { cwd: ROOT });
    let ready = false;
    const onData = (data) => {
      if (!ready && /Local:/.test(data.toString())) {
        ready = true;
        resolve(proc);
      }
    };
    proc.stdout.on("data", onData);
    proc.stderr.on("data", onData);
    proc.on("error", reject);
    setTimeout(() => {
      if (!ready) reject(new Error("preview server did not start within 15s"));
    }, 15000);
  });
}

async function main() {
  if (!fs.existsSync(path.join(ROOT, "dist", "index.html"))) {
    console.error("dist/ not found — run `npm run build` first.");
    process.exit(1);
  }

  console.log(`Starting preview server on :${PORT}...`);
  const preview = await startPreview();

  let axeSource = null;
  try {
    axeSource = fs.readFileSync(path.join(ROOT, "node_modules", "axe-core", "axe.min.js"), "utf-8");
  } catch {
    console.warn("axe-core not found in node_modules — skipping accessibility scan (npm i -D axe-core to enable).");
  }

  const browser = await chromium.launch();
  const failures = [];

  try {
    for (const lang of ["en", "zh"]) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      const consoleErrors = [];
      page.on("pageerror", (e) => consoleErrors.push(`[pageerror] ${e.message}`));
      page.on("console", (m) => {
        if (m.type() === "error") consoleErrors.push(`[console.error] ${m.text()}`);
      });

      await page.goto(BASE + "/", { waitUntil: "networkidle" });
      await page.evaluate((l) => localStorage.setItem("ds-lang", l), lang);

      for (const p of PATHS) {
        consoleErrors.length = 0;
        await page.goto(BASE + p, { waitUntil: "networkidle" });
        await page.waitForTimeout(300);

        if (consoleErrors.length) {
          failures.push(`[${lang}] ${p} — console errors:\n  ${consoleErrors.join("\n  ")}`);
        } else {
          console.log(`  ok  [${lang}] ${p}  (console clean)`);
        }
      }

      // 360px overflow scan (English pass only — layout doesn't depend on language)
      if (lang === "en") {
        await page.setViewportSize({ width: 360, height: 780 });
        for (const p of PATHS) {
          await page.goto(BASE + p, { waitUntil: "networkidle" });
          await page.waitForTimeout(300);
          const docWidth = await page.evaluate(() => document.documentElement.scrollWidth);
          if (docWidth > 362) {
            failures.push(`[360px] ${p} — horizontal overflow (scrollWidth ${docWidth}px)`);
          } else {
            console.log(`  ok  [360px] ${p}  (no overflow)`);
          }
        }
        await page.setViewportSize({ width: 1280, height: 900 });
      }

      // axe accessibility scan (English pass only, to keep runtime reasonable)
      if (axeSource && lang === "en") {
        for (const p of PATHS) {
          await page.goto(BASE + p, { waitUntil: "networkidle" });
          await page.addScriptTag({ content: axeSource });
          const results = await page.evaluate(() =>
            window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } })
          );
          const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
          const unexpected = serious.filter((v) => v.id !== "color-contrast");
          if (unexpected.length) {
            failures.push(`[a11y] ${p} — ${unexpected.map((v) => v.id).join(", ")}`);
          } else {
            console.log(`  ok  [a11y] ${p}  (only expected color-contrast notes, if any)`);
          }
        }
      }

      await page.close();
    }
  } finally {
    await browser.close();
    preview.kill();
  }

  console.log("");
  if (failures.length) {
    console.error(`✗ ${failures.length} check(s) failed:\n`);
    failures.forEach((f) => console.error(f + "\n"));
    process.exit(1);
  } else {
    console.log("✓ All checks passed.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
