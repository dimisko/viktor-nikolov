// Generates every store asset from the live game build.
//
//   npm run store-assets            -> icons, feature graphics and screenshots
//   npm run store-assets -- icons   -> only one step (icons | graphics | screenshots)
//
// Needs Chrome or Edge installed. Set CHROME_PATH if it is not found automatically.
// Output: public/icons (PWA icons), store/google-play, store/ios.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STORE = path.join(ROOT, 'store');
const SVG = fs.readFileSync(path.join(ROOT, 'public/favicon.svg'));
const LANGS = ['mk', 'en'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- browser ----------

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error('No Chrome or Edge found. Set CHROME_PATH to its executable.');
  return found;
}

const launch = () => puppeteer.launch({ executablePath: findBrowser(), headless: true });

// ---------- icons ----------

/** Square opaque icon, artwork scaled to `scale` of the canvas on black. */
async function icon(size, scale, out) {
  const inner = Math.round(size * scale);
  const art = await sharp(SVG, { density: 1200 }).resize(inner, inner).flatten({ background: '#000' }).png().toBuffer();
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await sharp({ create: { width: size, height: size, channels: 3, background: '#000' } })
    .composite([{ input: art, gravity: 'center' }])
    .png()
    .toFile(out);
}

async function icons() {
  // PWA / Android launcher icons. Maskable ones keep the art inside the 80% safe zone.
  for (const s of [192, 512]) {
    await icon(s, 1, path.join(ROOT, `public/icons/icon-${s}.png`));
    await icon(s, 0.7, path.join(ROOT, `public/icons/icon-maskable-${s}.png`));
  }
  await icon(512, 0.8, path.join(STORE, 'google-play/icon/icon-512.png'));
  await icon(1024, 0.8, path.join(STORE, 'ios/icon/AppIcon-1024.png'));
  console.log('icons done');
}

// ---------- feature graphic (Google Play, 1024x500) ----------

const GRAPHIC_TEXT = {
  mk: { stamp: 'ДОСИЕ #01', name: 'ВИКТОР НИКОЛОВ', tag: 'Решете го убиството на Камен Мост' },
  en: { stamp: 'CASE FILE #01', name: 'VIKTOR NIKOLOV', tag: 'Solve the murder on the Stone Bridge' },
};

function graphicHtml(t) {
  const bridge = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, 'public/assets/locations/stone_bridge.jpg')).toString('base64');
  const logo = 'data:image/svg+xml;base64,' + SVG.toString('base64');
  return `<html><head><link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;800&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1024px;height:500px;overflow:hidden;font-family:'JetBrains Mono',monospace;background:#000}
.bg{position:absolute;inset:0;background:url(${bridge}) center/cover;filter:grayscale(1) brightness(.55) contrast(1.25)}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#000 0%,rgba(0,0,0,.85) 38%,rgba(0,0,0,.1) 75%)}
.c{position:absolute;left:64px;top:50%;transform:translateY(-50%);color:#e4e4e7}
.stamp{display:inline-block;background:#991b1b;color:#fff;font-size:14px;font-weight:800;padding:4px 10px;letter-spacing:.2em;margin-bottom:22px}
.n{font-size:22px;letter-spacing:.45em;color:#fbbf24;font-weight:800}
.t{font-size:84px;font-weight:800;letter-spacing:-.02em;line-height:1;margin:10px 0 22px}
.g{font-size:20px;color:#a1a1aa;border-left:4px solid #d97706;padding-left:14px}
.logo{position:absolute;right:56px;bottom:48px;width:96px;opacity:.9}</style></head><body>
<div class="bg"></div><div class="fade"></div>
<div class="c"><div class="stamp">${t.stamp}</div><div class="n">${t.name}</div><div class="t">SKOPJE NOIR</div><div class="g">${t.tag}</div></div>
<img class="logo" src="${logo}"></body></html>`;
}

async function graphics() {
  const browser = await launch();
  const dir = path.join(STORE, 'google-play/feature-graphic');
  fs.mkdirSync(dir, { recursive: true });
  for (const lang of LANGS) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1024, height: 500 });
    await page.setContent(graphicHtml(GRAPHIC_TEXT[lang]), { waitUntil: 'networkidle0' });
    await sleep(500);
    const png = await page.screenshot({ type: 'png' });
    await sharp(png).removeAlpha().png().toFile(path.join(dir, `feature-graphic-${lang}.png`));
    await page.close();
  }
  await browser.close();
  console.log('feature graphics done');
}

// ---------- screenshots ----------

// [store, device, cssWidth, cssHeight, devicePixelRatio] -> pixels = css * dpr
const DEVICES = [
  ['google-play', 'phone', 360, 640, 3],        // 1080x1920
  ['google-play', 'tablet-7in', 600, 960, 2],   // 1200x1920
  ['google-play', 'tablet-10in', 800, 1280, 2], // 1600x2560
  ['ios', 'iphone-6.9in', 440, 956, 3],         // 1320x2868
  ['ios', 'iphone-6.5in', 428, 926, 3],         // 1284x2778
  ['ios', 'ipad-13in', 1032, 1376, 2],          // 2064x2752
];

// Button labels the walkthrough clicks (matched case-insensitively on text content).
const LABELS = {
  mk: {
    start: 'ЗАПОЧНИ ИСТРАГА', talkViktor: 'РАЗГОВАРАЈ СО ВИКТОР', suspects: 'Кои се нашите главни осомничени?',
    keep: 'Ќе го имам предвид', end: 'Ќе продолжам да копам.', endConv: 'ЗАВРШИ РАЗГОВОР',
    bridge: 'Камен Мост', search: 'ПРЕБАРАЈ ОБЛАСТ', station: 'МВР Скопје', warrant: 'ПОДНЕСИ НАЛОГ',
  },
  en: {
    start: 'START INVESTIGATION', talkViktor: 'TALK TO VIKTOR', suspects: 'Who are our main suspects?',
    keep: "I'll keep that in mind", end: "I'll keep digging.", endConv: 'END CONVERSATION',
    bridge: 'Stone Bridge', search: 'SEARCH AREA', station: 'Skopje Police', warrant: 'FILE WARRANT',
  },
};

async function click(page, text) {
  const ok = await page.evaluate((text) => {
    const b = [...document.querySelectorAll('button')].find((el) => el.textContent.toLowerCase().includes(text.toLowerCase()));
    if (b) b.click();
    return !!b;
  }, text);
  if (!ok) throw new Error('Button not found: ' + text);
  await sleep(500);
}

async function walkthrough(page, l, shot) {
  const top = () => page.evaluate(() => window.scrollTo(0, 0));

  await shot(1, 'intro');

  await click(page, l.start);
  await top();
  await shot(2, 'police-station');

  await click(page, l.talkViktor);
  await click(page, l.suspects);
  await top();
  await shot(3, 'viktor-dialogue');
  await click(page, l.keep);
  await click(page, l.end);
  await click(page, l.endConv);

  await click(page, l.bridge);
  await click(page, l.search);
  await sleep(4200); // let the first search toast clear
  await click(page, l.search);
  await top();
  await shot(4, 'crime-scene-search');
  await sleep(4200);

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await shot(5, 'evidence-locker');

  await click(page, l.station);
  await top();
  await click(page, l.warrant);
  // Fill motive and evidence with WRONG answers so the screenshot doesn't spoil the case.
  await page.evaluate(() => {
    const selects = document.querySelectorAll('select');
    const pick = (el, i) => {
      if (!el || el.options.length <= i) return;
      Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(el, el.options[i].value);
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    pick(selects[1], 2);
    pick(selects[2], 1);
  });
  await shot(6, 'arrest-warrant');
}

async function screenshots() {
  const server = await preview({ root: ROOT, preview: { port: 4173, strictPort: false }, logLevel: 'warn' });
  const base = server.resolvedUrls.local[0];
  const browser = await launch();
  try {
    for (const [store, device, w, h, dpr] of DEVICES) {
      for (const lang of LANGS) {
        const dir = path.join(STORE, store, 'screenshots', lang, device);
        fs.rmSync(dir, { recursive: true, force: true });
        fs.mkdirSync(dir, { recursive: true });
        const page = await browser.newPage();
        await page.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: w < 700, hasTouch: true });
        await page.evaluateOnNewDocument((lang) => {
          localStorage.setItem('lang', lang);
          localStorage.setItem('pwa_install_dismissed', '1');
        }, lang);
        await page.goto(base, { waitUntil: 'networkidle0' });
        await sleep(1500);
        const shot = async (n, name) => {
          await sleep(700);
          await page.screenshot({ path: path.join(dir, `${n}-${name}.png`) });
        };
        await walkthrough(page, LABELS[lang], shot);
        await page.close();
        console.log(`screenshots: ${store} ${device} ${lang}`);
      }
    }
  } finally {
    await browser.close();
    await new Promise((r) => server.httpServer.close(r));
  }
}

// ---------- main ----------

const steps = { icons, graphics, screenshots };
const wanted = process.argv.slice(2);
for (const name of wanted.length ? wanted : Object.keys(steps)) {
  if (!steps[name]) throw new Error(`Unknown step "${name}". Use: ${Object.keys(steps).join(', ')}`);
  await steps[name]();
}
