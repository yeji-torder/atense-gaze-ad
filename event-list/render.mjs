// 이벤트 리스트 소재 렌더: 250×410 관리자 규격 + 750×1230 고해상도 3배
// 사용: 프로젝트 루트에서 python3 -m http.server 5180 을 띄운 뒤 node event-list/render.mjs (playwright-core 는 cocacola 레포 것을 씀)
import { createRequire } from "node:module"; import fs from "node:fs";
const { chromium } = createRequire(`${process.env.HOME}/orca/projects/torder-ads-cocacola/`)("playwright-core");
const exe = `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b = await chromium.launch({ executablePath: exe, headless: true });
fs.mkdirSync("event-list/out", { recursive: true });
for (const s of [1, 3]) {
  const p = await (await b.newContext({ viewport: { width: 250, height: 410 }, deviceScaleFactor: s })).newPage();
  await p.goto("http://localhost:5180/event-list/card.html"); await p.evaluate(() => window.__done); await p.waitForTimeout(200);
  const f = `event-list/out/이벤트리스트_어텐스_${250 * s}x${410 * s}.png`;
  await p.locator("#card").screenshot({ path: f }); console.log(f, (fs.statSync(f).size / 1024).toFixed(0) + "KB"); await p.close();
}
await b.close();
