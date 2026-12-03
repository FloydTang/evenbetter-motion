#!/usr/bin/env node
/**
 * EvenBetter Motion — 3-Layer Hybrid Editorial Cover Renderer (3:4, 1080x1440)
 *
 * Layer 1: Person-free, text-free 3:4 editorial studio background (warm parchment + oak desk + 3D prop)
 * Layer 2: Crisp local typography (hand-torn gold ribbon, strong-keyword burnt-orange title, hex banner, restrained prop labels)
 * Layer 3: 100% real photographed person cutout PNG with crisp white die-cut sticker outline & soft studio shadow
 *
 * Usage:
 *   node tools/render_cover.mjs --config path/to/cover.json
 *   node tools/render_cover.mjs --batch path/to/covers.json
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_FONT = path.resolve(__dirname, '../engine/fonts/NotoSansSC.ttf');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k.startsWith('--')) {
      args[k.slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

function escapeHtml(s) {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderSegments(segs, hlClass = 'hl') {
  if (typeof segs === 'string') return escapeHtml(segs);
  if (!Array.isArray(segs)) return '';
  return segs
    .map((seg) => {
      if (typeof seg === 'string') return escapeHtml(seg);
      const txt = escapeHtml(seg.text ?? '');
      if (seg.hl) return `<span class="${hlClass}${seg.latin ? ' latin' : ''}">${txt}</span>`;
      return seg.latin ? `<span class="latin">${txt}</span>` : txt;
    })
    .join('');
}

function fileToDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:${mime};base64,${b64}`;
}

function buildHtml(cfg) {
  const fontPath = cfg.font ? path.resolve(cfg.font) : DEFAULT_FONT;
  const bgUri = cfg.bg && fs.existsSync(cfg.bg) ? fileToDataUri(cfg.bg) : '';
  const cutoutUri = cfg.cutout && fs.existsSync(cfg.cutout) ? fileToDataUri(cfg.cutout) : '';

  const line1Size = cfg.line1Size ?? 86;
  const line2Size = cfg.line2Size ?? 88;
  const subSize = cfg.subSize ?? 36;
  const person = {
    right: -18,
    bottom: -68,
    height: 915,
    outlineRadius: 9,
    outlineColor: '#FFFDF8',
    ...(cfg.person || {}),
  };

  const propTagHtml = cfg.propTag
    ? `<div class="prop-tag" style="left:${cfg.propTag.left ?? 132}px; top:${cfg.propTag.top ?? 646}px;">
         <div class="prop-pill"><span class="dot"></span><span>${escapeHtml(cfg.propTag.text)}</span></div>
         ${cfg.propTag.arrow === false ? '' : '<div class="prop-arrow">▼</div>'}
       </div>`
    : '';

  const deskBadgeHtml = cfg.deskBadge
    ? `<div class="desk-badge" style="left:${cfg.deskBadge.left ?? 72}px; bottom:${cfg.deskBadge.bottom ?? 52}px;">
         <div class="db-stat">${escapeHtml(cfg.deskBadge.stat)}</div>
         <div class="db-txt">${escapeHtml(cfg.deskBadge.title)}<span>${escapeHtml(cfg.deskBadge.sub ?? '')}</span></div>
       </div>`
    : '';

  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face {
    font-family: 'BrandSans';
    src: url('file://${fontPath}') format('truetype');
    font-weight: 100 900;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1080px; height: 1440px; overflow: hidden; position: relative;
    font-family: "BrandSans", "PingFang SC", "Noto Sans SC", sans-serif;
    -webkit-font-smoothing: antialiased;
    background: linear-gradient(165deg, #F5E9D4 0%, #ECD8B8 55%, #E3C9A2 100%);
  }
  .bg-photo {
    position: absolute; inset: 0; width: 1080px; height: 1440px; object-fit: cover; z-index: 1;
  }
  .top-wrap {
    position: relative; z-index: 10; padding: 62px 36px 0; text-align: center;
  }
  .ribbon-wrap {
    position: relative; display: inline-flex; align-items: center; justify-content: center;
    padding: 13px 58px;
  }
  .ribbon-svg {
    position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1;
    filter: drop-shadow(0 4px 10px rgba(135, 82, 22, 0.20));
  }
  .ribbon-txt {
    font-size: 38px; font-weight: 900; color: #19140F; letter-spacing: 3px;
  }
  .title-1 {
    margin-top: 32px; font-size: ${line1Size}px; font-weight: 900; line-height: 1.13;
    color: #191410; letter-spacing: 0px; white-space: nowrap;
  }
  .title-2 {
    margin-top: 10px; font-size: ${line2Size}px; font-weight: 900; line-height: 1.13;
    color: #191410; letter-spacing: 1px; white-space: nowrap;
  }
  .hl { color: #B6490A; }
  .latin { letter-spacing: -1.5px; margin-right: 3px; }
  .hex-wrap {
    margin: 28px auto 0; position: relative; display: inline-flex; align-items: center; justify-content: center;
    padding: 14px 54px;
  }
  .hex-svg {
    position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1;
    filter: drop-shadow(0 4px 12px rgba(115, 65, 20, 0.10));
  }
  .hex-txt {
    font-size: ${subSize}px; font-weight: 800; color: #221B14; letter-spacing: 1.2px; white-space: nowrap;
  }
  .hex-txt .sub-hl { color: #B6490A; font-weight: 900; }
  .prop-tag {
    position: absolute; z-index: 12;
    display: inline-flex; flex-direction: column; align-items: center;
  }
  .prop-pill {
    display: inline-flex; align-items: center; gap: 10px;
    background: rgba(28, 23, 18, 0.90);
    border: 2px solid rgba(236, 185, 102, 0.85);
    border-radius: 12px; padding: 9px 20px;
    box-shadow: 0 10px 24px rgba(45, 28, 10, 0.24);
    color: #FFF8EC; font-size: 24px; font-weight: 800; letter-spacing: 0.5px; white-space: nowrap;
  }
  .prop-pill .dot {
    width: 11px; height: 11px; border-radius: 50%; background: #F5B851;
    box-shadow: 0 0 8px #F5B851;
  }
  .prop-arrow {
    color: #A85A24; font-size: 22px; font-weight: 900; line-height: 1; margin-top: 4px;
    text-shadow: 0 1px 0 rgba(255,255,255,0.6);
  }
  .desk-badge {
    position: absolute; z-index: 12;
    display: inline-flex; align-items: center; gap: 16px;
    background: rgba(255, 251, 243, 0.94);
    border: 2.5px solid #B6490A;
    border-radius: 16px; padding: 14px 24px;
    box-shadow: 0 14px 30px rgba(55, 32, 10, 0.26);
  }
  .db-stat {
    font-size: 36px; font-weight: 900; color: #B6490A; line-height: 1; white-space: nowrap;
    padding-right: 16px; border-right: 2px solid rgba(182, 73, 10, 0.28);
  }
  .db-txt { font-size: 23px; font-weight: 900; color: #1E1711; line-height: 1.25; white-space: nowrap; }
  .db-txt span { display: block; font-size: 17px; font-weight: 700; color: #7C4B24; margin-top: 2px; }
  .person {
    position: absolute;
    right: ${person.right}px;
    bottom: ${person.bottom}px;
    height: ${person.height}px;
    width: auto;
    z-index: 15;
    filter: url(#sticker-cream);
  }
</style></head><body>
  <svg width="0" height="0" style="position:absolute">
    <defs>
      <filter id="sticker-cream" x="-15%" y="-15%" width="130%" height="130%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="${person.outlineRadius}" result="dilated"/>
        <feGaussianBlur in="dilated" stdDeviation="1.2" result="smooth"/>
        <feComponentTransfer in="smooth" result="crisp">
          <feFuncA type="linear" slope="8" intercept="-3"/>
        </feComponentTransfer>
        <feFlood flood-color="${person.outlineColor}" result="white"/>
        <feComposite in="white" in2="crisp" operator="in" result="outline"/>
        <feDropShadow in="outline" dx="-10" dy="16" stdDeviation="18" flood-color="#2A1B0C" flood-opacity="0.32" result="shadowed"/>
        <feMerge>
          <feMergeNode in="shadowed"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
  </svg>

  ${bgUri ? `<img class="bg-photo" src="${bgUri}" />` : ''}

  <div class="top-wrap">
    <div class="ribbon-wrap">
      <svg class="ribbon-svg" viewBox="0 0 460 76" preserveAspectRatio="none">
        <defs>
          <linearGradient id="tapeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#E7B365"/>
            <stop offset="50%" stop-color="#F2C880"/>
            <stop offset="100%" stop-color="#E4AC5B"/>
          </linearGradient>
        </defs>
        <path d="M12,6 L448,3 L456,16 L450,28 L458,42 L449,56 L454,71 L10,73 L3,59 L9,45 L2,30 L10,17 Z" fill="url(#tapeGrad)"/>
      </svg>
      <span class="ribbon-txt">${escapeHtml(cfg.ribbon ?? '看懂 ｜ 中国供应链')}</span>
    </div>

    <div class="title-1">${renderSegments(cfg.line1, 'hl')}</div>
    <div class="title-2">${renderSegments(cfg.line2, 'hl')}</div>

    <div class="hex-wrap">
      <svg class="hex-svg" viewBox="0 0 880 76" preserveAspectRatio="none">
        <polygon points="24,3 856,3 877,38 856,73 24,73 3,38" fill="rgba(255,250,240,0.74)" stroke="#A85A24" stroke-width="3.2"/>
      </svg>
      <span class="hex-txt">${renderSegments(cfg.subtitle, 'sub-hl')}</span>
    </div>
  </div>

  ${propTagHtml}
  ${deskBadgeHtml}
  ${cutoutUri ? `<img class="person" src="${cutoutUri}" />` : ''}
</body></html>`;
}

async function renderJobs(jobs) {
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'eb-cover-'));
  const htmlDir = fs.mkdtempSync(path.join(os.tmpdir(), 'eb-cover-html-'));
  const port = 19640 + Math.floor(Math.random() * 200);
  const chromeBin = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromeBin, [
    '--headless=new',
    `--user-data-dir=${userDir}`,
    `--remote-debugging-port=${port}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1080,1440',
    'about:blank',
  ], { stdio: 'ignore' });

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  try {
    let tab;
    for (let i = 0; i < 40; i++) {
      try {
        const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        tab = list.find((t) => t.type === 'page');
        if (tab) break;
      } catch {}
      await sleep(200);
    }
    if (!tab) throw new Error('Headless Chrome did not expose a debug tab');

    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let seq = 0;
    const pend = new Map();
    ws.onmessage = (e) => {
      const d = JSON.parse(e.data);
      if (d.id && pend.has(d.id)) {
        pend.get(d.id)(d.result);
        pend.delete(d.id);
      }
    };
    const send = (method, params = {}) =>
      new Promise((resolve) => {
        const id = ++seq;
        pend.set(id, resolve);
        ws.send(JSON.stringify({ id, method, params }));
      });

    await send('Emulation.setDeviceMetricsOverride', {
      width: 1080,
      height: 1440,
      deviceScaleFactor: 1,
      mobile: false,
    });

    for (let i = 0; i < jobs.length; i++) {
      const cfg = jobs[i];
      const htmlPath = path.join(htmlDir, `cover_${i}.html`);
      fs.writeFileSync(htmlPath, buildHtml(cfg), 'utf8');
      await send('Page.navigate', { url: `file://${htmlPath}` });
      await sleep(900);
      const outPath = path.resolve(cfg.out);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const isJpg = /\.(jpe?g)$/i.test(outPath);
      const shot = await send(
        'Page.captureScreenshot',
        isJpg ? { format: 'jpeg', quality: 94 } : { format: 'png' }
      );
      fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
      console.log(`Rendered [${i + 1}/${jobs.length}]: ${outPath}`);
    }
    ws.close();
  } finally {
    try { chrome.kill('SIGKILL'); } catch {}
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
    try { fs.rmSync(htmlDir, { recursive: true, force: true }); } catch {}
  }
}

const args = parseArgs(process.argv.slice(2));
if (!args.config && !args.batch) {
  console.error('Usage: node tools/render_cover.mjs --config cover.json | --batch covers.json');
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(args.config || args.batch, 'utf8'));
const jobs = Array.isArray(raw) ? raw : [raw];
await renderJobs(jobs);
