// Reusable Canvas graphics for D07 (Year-End Audit: 3 Digital Assets for Export Owners).
// Grid: x=72..1008 (w=936), stage graphics zone y=264..796 (max height 532) cleanly above portrait hair top (y>=825).
// Strict "speak-then-appear" sync: zero spoilers before spoken timestamps.

const X0 = 72;
const W_GRID = 936;
const CX = 540;
const WHITE = '#f3f5f8';
const SKY = '#4fb3ff';
const BLUE = '#0091ff';
const CYAN = '#38d9f5';
const GREEN = '#35e092';
const AMBER = '#ffbf47';
const RED = '#e5484d';
const GREY = '#9eb2c7';
const MUTED = '#697f96';
const SANS = '"Noto Sans SC"';
const SERIF = '"Noto Serif SC"';
const MONO = '"JetBrains Mono", "Helvetica Neue", "Arial", "Noto Sans SC"';
const EN_SANS = '"Helvetica Neue", "Arial", "Noto Sans SC"';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t, a, b) => {
  const u = clamp01((t - a) / Math.max(0.001, b - a));
  return 1 - Math.pow(1 - u, 3);
};
const easeInOut = (t, a, b) => {
  const u = clamp01((t - a) / Math.max(0.001, b - a));
  return u * u * (3 - 2 * u);
};
const easeOutBack = (t, a, b) => {
  const u = clamp01((t - a) / Math.max(0.001, b - a));
  const c1 = 1.35, c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
};

function drawPanel(f, x, {
  top = 264, height = 528, alpha = 1,
  badge = '', title = '', sub = '',
  tag = '', accent = BLUE,
}) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = 'rgba(7, 12, 20, 0.93)';
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, accent === RED ? 'rgba(229, 72, 77, 0.16)' : 'rgba(0, 145, 255, 0.15)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === RED ? 'rgba(229, 72, 77, 0.45)' : 'rgba(79, 179, 255, 0.38)';
  x.lineWidth = 1.5;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, accent === RED ? RED : SKY, 0.88, 18);

  let curX = X0 + 26;
  if (badge) {
    x.font = `700 18px ${MONO}`;
    const bw = x.measureText(badge).width + 24;
    x.fillStyle = accent === RED ? 'rgba(229, 72, 77, 0.22)' : 'rgba(0, 145, 255, 0.20)';
    x.fillRect(curX, top + 18, bw, 32);
    x.strokeStyle = accent;
    x.lineWidth = 1.2;
    x.strokeRect(curX, top + 18, bw, 32);
    f.mono(x, badge, curX + bw / 2, top + 34, {
      size: 18, weight: 700, color: accent === RED ? '#ff8a8f' : SKY, align: 'center',
    });
    curX += bw + 14;
  }
  if (title) {
    f.tx(x, title, curX, top + 34, { size: 30, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 1 });
  }
  if (sub) {
    f.mono(x, sub, X0 + 26, top + 68, { size: 17, weight: 600, color: GREY, align: 'left' });
  }
  if (tag) {
    const ty = sub ? top + 68 : top + 34;
    f.mono(x, `[ ${tag} ]`, X0 + W_GRID - 24, ty, { size: 16, weight: 700, color: '#86a2be', align: 'right' });
  }
  f.line(x, X0 + 24, top + (sub ? 88 : 64), X0 + W_GRID - 24, top + (sub ? 88 : 64), 'rgba(90, 120, 152, 0.35)', 1);
  x.restore();
  return top + (sub ? 98 : 76);
}

// Draw clean crisp geometric folder icon (no emoji rendering jitter across fonts)
function drawFolderIcon(x, cx, cy, w, h, color, open = false) {
  x.save();
  const x0 = cx - w / 2, y0 = cy - h / 2;
  x.fillStyle = color;
  x.globalAlpha *= 0.22;
  x.beginPath();
  x.moveTo(x0, y0 + 2);
  x.lineTo(x0 + w * 0.40, y0 + 2);
  x.lineTo(x0 + w * 0.50, y0 + h * 0.24);
  x.lineTo(x0 + w, y0 + h * 0.24);
  x.lineTo(x0 + w, y0 + h);
  x.lineTo(x0, y0 + h);
  x.closePath();
  x.fill();

  x.globalAlpha /= 0.22;
  x.strokeStyle = color;
  x.lineWidth = 1.8;
  x.stroke();
  if (open) {
    x.beginPath();
    x.moveTo(x0 + 3, y0 + h * 0.45);
    x.lineTo(x0 + w - 3, y0 + h * 0.45);
    x.stroke();
  }
  x.restore();
}

// ============================================================================
// 1. ACT 1 (0.00s..26.55s): Opening Year-End Audit + Public Model vs Data Moat
//    Dynamically expands when "AI 模型的能力是公共的" begins at 14.80s!
// ============================================================================
export function openingMoatCard(f, x, t, {
  at = 0.20,
  revAt = 2.65,
  assetAt = 9.65,
  expandAt = 14.85,
  publicAt = 15.50,
  peerAt = 17.50,
  moatAt = 20.90,
  dataAt = 23.45,
  outAt = 26.55,
  top = 264,
  height = 528,
} = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uRev = easeOut(t, revAt, revAt + 0.45);
  const uAsset = easeOut(t, assetAt, assetAt + 0.50);
  const uExp = easeInOut(t, expandAt, expandAt + 0.55);
  const uPub = easeOut(t, publicAt, publicAt + 0.45);
  const uPeer = easeOut(t, peerAt, peerAt + 0.45);
  const uMoat = easeOut(t, moatAt, moatAt + 0.45);
  const uData = easeOutBack(t, dataAt, dataAt + 0.48);

  // Compact top bar (234px) until 14.85s, then smoothly unfolds to full 528px for comparison!
  const curH = 234 + (height - 234) * uExp;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: '2026 YEAR-END AUDIT',
    title: '比算营收更重要的年终盘点',
    sub: t >= expandAt ? 'AI MODELS ARE PUBLIC · PROPRIETARY DATA IS YOUR MOAT' : 'BEYOND REVENUE & PROFIT · AUDIT YOUR 2026 DIGITAL ASSETS',
    tag: '核心认知 · INSIGHT',
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  x.save();
  x.globalAlpha = a;

  // --- TOP STRIP: Traditional Revenue Audit -> 2026 Digital Assets Audit ---
  const rowY = bodyY + 10, rowH = 104;
  const lw = 382, rw = innerW - lw - 54;

  // Left box: Traditional Year-End Books (2.65s)
  if (uRev > 0) {
    const dim = uAsset > 0.3 ? 0.65 : 1.0;
    x.save();
    x.globalAlpha = a * uRev * dim;
    x.fillStyle = 'rgba(20, 27, 38, 0.90)';
    x.fillRect(innerX, rowY, lw, rowH);
    x.fillStyle = '#687e96';
    x.fillRect(innerX, rowY, 4, rowH);
    x.strokeStyle = 'rgba(130, 150, 174, 0.32)';
    x.lineWidth = 1.2;
    x.strokeRect(innerX, rowY, lw, rowH);

    f.mono(x, 'ROUTINE LEDGER · 常规盘点', innerX + 20, rowY + 26, { size: 15, weight: 700, color: '#8fa5bc' });
    f.tx(x, '算营收账 · 算利润账', innerX + 20, rowY + 60, { size: 28, weight: 800, font: SANS, color: '#d0dce8', align: 'left' });
    f.mono(x, 'REVENUE & PROFIT SHEETS', innerX + 20, rowY + 87, { size: 14.5, weight: 600, color: MUTED });
    x.restore();
  }

  // Arrow + Right box: Digital Assets Audit (9.65s)
  if (uAsset > 0) {
    const ax = innerX + lw + 27;
    const rx = innerX + lw + 54;
    x.save();
    x.globalAlpha = a * uAsset;
    f.tx(x, '→', ax, rowY + rowH / 2, { size: 32, weight: 900, font: SANS, color: CYAN });

    x.fillStyle = 'rgba(0, 145, 255, 0.18)';
    x.fillRect(rx, rowY, rw, rowH);
    x.fillStyle = CYAN;
    x.fillRect(rx, rowY, 5, rowH);
    x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
    x.lineWidth = 1.6;
    x.strokeRect(rx, rowY, rw, rowH);

    f.mono(x, 'HIGHER PRIORITY · 2026 年底更重要', rx + 20, rowY + 26, { size: 15, weight: 800, color: CYAN });
    f.tx(x, '盘一盘攒下多少「数字资产」', rx + 20, rowY + 60, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'AUDIT YOUR ENTERPRISE DIGITAL ASSETS', rx + 20, rowY + 87, { size: 14.5, weight: 700, color: '#9ed8ff' });
    x.restore();
  }

  // --- LOWER COMPARISON ZONE (15.50s..26.55s): Public Utility vs Enterprise Data Moat ---
  if (uExp > 0.12) {
    const cmpY = rowY + rowH + 22;
    const cmpH = 276;
    const gutter = 28;
    const colW = (innerW - gutter) / 2; // 428
    const lx = innerX, rx = innerX + colW + gutter;

    f.line(x, innerX, cmpY - 11, innerX + innerW, cmpY - 11, 'rgba(79, 179, 255, 0.25)', 1, a * uExp);

    // Left Card: Public AI Model Base (15.50s)
    if (uPub > 0) {
      x.save();
      x.globalAlpha = a * uPub * (uMoat > 0.5 ? 0.74 : 1);
      x.fillStyle = 'rgba(22, 16, 22, 0.90)';
      x.fillRect(lx, cmpY, colW, cmpH);
      x.fillStyle = '#7c91a8';
      x.fillRect(lx, cmpY, colW, 4);
      x.strokeStyle = 'rgba(150, 168, 190, 0.35)';
      x.lineWidth = 1.4;
      x.strokeRect(lx, cmpY, colW, cmpH);

      f.mono(x, 'PUBLIC BASE · 公共底座', lx + colW / 2, cmpY + 34, { size: 16, weight: 700, color: '#9eb2c7', align: 'center' });
      f.tx(x, 'AI 模型能力', lx + colW / 2, cmpY + 86, { size: 42, weight: 900, font: SERIF, color: '#dce6f2', ls: 2 });
      f.line(x, lx + 42, cmpY + 124, lx + colW - 42, cmpY + 124, 'rgba(150, 170, 190, 0.30)', 1.2);

      if (uPeer > 0) {
        x.save();
        x.globalAlpha = a * uPub * uPeer * (uMoat > 0.5 ? 0.78 : 1);
        f.tx(x, '明年你用的模型', lx + colW / 2, cmpY + 162, { size: 28, weight: 800, font: SANS, color: '#c4d3e3' });
        f.tx(x, '同行同价都能用', lx + colW / 2, cmpY + 204, { size: 30, weight: 900, font: SANS, color: '#ff8a8f' });
        f.mono(x, 'SAME PRICE · ZERO EXCLUSIVITY', lx + colW / 2, cmpY + 246, { size: 15, weight: 700, color: '#cf8f94', align: 'center' });
        x.restore();
      }
      x.restore();
    }

    // Center VS badge aligned cleanly on horizontal divider axis (zero border collision)
    if (uMoat > 0) {
      x.save();
      x.globalAlpha = a * uMoat;
      x.fillStyle = '#071222';
      x.beginPath(); x.arc(CX, cmpY + 124, 19, 0, Math.PI * 2); x.fill();
      x.strokeStyle = CYAN; x.lineWidth = 1.6; x.stroke();
      f.mono(x, 'VS', CX, cmpY + 125, { size: 14, weight: 800, color: CYAN, align: 'center' });
      x.restore();
    }

    // Right Card: Enterprise Proprietary Data Moat (20.90s -> 23.45s)
    if (uMoat > 0) {
      x.save();
      x.globalAlpha = a * uMoat;
      x.fillStyle = 'rgba(6, 26, 52, 0.96)';
      x.fillRect(rx, cmpY, colW, cmpH);
      x.fillStyle = CYAN;
      x.fillRect(rx, cmpY, colW, 4);
      x.strokeStyle = CYAN;
      x.lineWidth = 2;
      x.shadowColor = 'rgba(0, 145, 255, 0.45)';
      x.shadowBlur = 16;
      x.strokeRect(rx, cmpY, colW, cmpH);
      x.shadowBlur = 0;

      f.mono(x, 'TRUE MOAT · 决定明年差距', rx + colW / 2, cmpY + 34, { size: 16, weight: 800, color: CYAN, align: 'center' });
      f.tx(x, uData > 0.05 ? '企业自有数据' : '真正拉开差距的', rx + colW / 2, cmpY + 86, {
        size: 42, weight: 900, font: SERIF, color: WHITE, ls: 2,
      });
      f.line(x, rx + 42, cmpY + 124, rx + colW - 42, cmpY + 124, 'rgba(56, 217, 245, 0.45)', 1.2);

      if (uData > 0) {
        const sc = 0.92 + 0.08 * Math.min(1.04, uData);
        x.save();
        x.translate(rx + colW / 2, cmpY + 184);
        x.scale(sc, sc);
        x.fillStyle = 'rgba(0, 145, 255, 0.22)';
        x.fillRect(-178, -38, 356, 76);
        x.fillStyle = CYAN;
        x.fillRect(-178, -38, 5, 76);
        x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
        x.lineWidth = 1.4;
        x.strokeRect(-178, -38, 356, 76);
        f.tx(x, '喂给 AI 的独家燃料', 0, -10, { size: 28, weight: 900, font: SANS, color: WHITE });
        f.mono(x, 'PROPRIETARY DATA MOAT', 0, 20, { size: 15, weight: 700, color: '#9ee8ff', align: 'center' });
        x.restore();

        f.mono(x, 'DECIDES WHO WINS IN 2027 →', rx + colW / 2, cmpY + 246, {
          size: 15, weight: 800, color: SKY, align: 'center', a: clamp01(uData),
        });
      }
      x.restore();
    }
  }

  x.restore();
}

// ============================================================================
// 2. PANE PREVIEW (for Blue Window inside aux buffer — ZERO spoilers!)
// ============================================================================
export function assetTreePreview(f, x, t) {
  const top = 264, height = 528;
  const bodyY = drawPanel(f, x, {
    top, height, alpha: 1,
    badge: 'ASSET TREE',
    title: '外贸企业数字资产目录',
    sub: '/ENTERPRISE-AI-ASSETS/  ·  INITIALIZING AUDIT',
    tag: '3-ITEM CHECKLIST',
  });

  const innerX = X0 + 28, innerW = W_GRID - 56;
  // Clean root directory shell + 3 sealed slots (no asset names revealed early!)
  f.mono(x, '▾  /company-digital-assets/', innerX, bodyY + 24, { size: 22, weight: 800, color: CYAN });
  for (let i = 0; i < 3; i++) {
    const sy = bodyY + 62 + i * 108;
    x.save();
    x.fillStyle = 'rgba(10, 24, 42, 0.85)';
    x.fillRect(innerX + 26, sy, innerW - 26, 84);
    x.strokeStyle = 'rgba(79, 179, 255, 0.38)';
    x.lineWidth = 1.4;
    x.strokeRect(innerX + 26, sy, innerW - 26, 84);
    drawFolderIcon(x, innerX + 66, sy + 42, 34, 24, SKY, false);
    f.mono(x, `0${i + 1}_[ READY TO AUDIT ]/`, innerX + 104, sy + 42, { size: 23, weight: 700, color: '#8ab8e0' });
    x.restore();
  }
}

// ============================================================================
// 3. ACT 2 (30.35s..86.75s): Interactive Enterprise Asset File Tree (Accordion)
//    Strict "speak-then-appear":
//    - Asset 01 starts 30.49s (02 & 03 hidden)
//    - Asset 02 starts 48.51s (01 folds cleanly into checked tree row; 03 hidden)
//    - Asset 03 starts 65.97s (01 & 02 folded as checked tree rows; 03 expanded)
// ============================================================================
export function assetTreeCard(f, x, t, {
  at = 30.35,
  // Asset 01 timings (source sec)
  f1At = 30.49,
  f1NodesAt = [33.30, 34.33, 35.05, 35.77],
  f1SharedAt = 37.00,
  f1WechatAt = 39.80,
  f1WarnAt = 43.55,
  // Asset 02 timings (source sec)
  f2At = 48.51,
  f2NodesAt = [53.45, 56.00, 58.15],
  f2OutAt = [60.70, 61.85, 62.75],
  f2AmmoAt = 64.05,
  // Asset 03 timings (source sec)
  f3At = 65.97,
  f3WinAt = 69.35,
  f3LossAt = 73.20,
  f3LossTagsAt = [74.85, 75.33, 76.35],
  f3NewbieAt = 79.40,
  f3RetainAt = 83.65,
  outAt = 86.75,
  top = 264,
  height = 532,
} = {}) {
  const uIn = easeOut(t, at, at + 0.38);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const activeIdx = t >= f3At ? 2 : (t >= f2At ? 1 : 0);
  const statusTag = activeIdx === 0 ? '1 / 3 · 产品事实' : (activeIdx === 1 ? '2 / 3 · 客户问题' : '3 / 3 · 复盘沉淀');

  // Progressive dynamic container height so there is ZERO empty dark void before sub-rows enter!
  const u1Cmp = easeInOut(t, f1SharedAt - 0.10, f1SharedAt + 0.35);
  const u1Warn = easeInOut(t, f1WarnAt - 0.10, f1WarnAt + 0.35);
  const u2OutH = easeInOut(t, f2OutAt[0] - 0.15, f2OutAt[0] + 0.30);
  const u2AmmoH = easeInOut(t, f2AmmoAt - 0.10, f2AmmoAt + 0.30);
  const u3ValH = easeInOut(t, f3NewbieAt - 0.10, f3NewbieAt + 0.35);

  const box1H = 216 + 104 * u1Cmp + 64 * u1Warn; // 216 -> 320 -> 384
  const box2H = 186 + 96 * u2OutH + 52 * u2AmmoH; // 186 -> 282 -> 334
  const box3H = 206 + 76 * u3ValH; // 206 -> 282
  const panelH = activeIdx === 0
    ? (148 + box1H)
    : activeIdx === 1
      ? (200 + box2H)
      : (250 + box3H);

  const bodyY = drawPanel(f, x, {
    top, height: panelH, alpha: a,
    badge: 'ASSET TREE',
    title: '企业数字资产文件树 · 年终盘点',
    sub: '/company-digital-assets/  ·  INTERACTIVE AUDIT TREE',
    tag: statusTag,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  const treeSpineX = innerX + 18;
  const rowX = innerX + 36, rowW = innerW - 36; // 848

  x.save();
  x.globalAlpha = a;

  // Root line at very top of body
  f.mono(x, '▾  /company-digital-assets/', innerX + 4, bodyY + 14, { size: 17, weight: 800, color: CYAN });
  f.mono(x, activeIdx === 0 ? 'SCANNING 01...' : (activeIdx === 1 ? '01 AUDITED · SCANNING 02...' : '01 & 02 AUDITED · SCANNING 03...'),
    innerX + innerW, bodyY + 14, { size: 15, weight: 700, color: '#7fa7cc', align: 'right' });

  let curY = bodyY + 32;
  const spineTop = bodyY + 26;

  // Helper: draw a compact folded completed folder row
  const drawCollapsedRow = (num, name, summary, isLast = false) => {
    const h = 44;
    // Tree connector
    f.line(x, treeSpineX, curY + h / 2, rowX, curY + h / 2, 'rgba(53, 224, 146, 0.55)', 1.8);
    x.save();
    x.fillStyle = 'rgba(11, 28, 36, 0.88)';
    x.fillRect(rowX, curY, rowW, h);
    x.fillStyle = GREEN;
    x.fillRect(rowX, curY, 4, h);
    x.strokeStyle = 'rgba(53, 224, 146, 0.36)';
    x.lineWidth = 1.2;
    x.strokeRect(rowX, curY, rowW, h);

    f.mono(x, '✓', rowX + 18, curY + h / 2, { size: 20, weight: 900, color: GREEN });
    drawFolderIcon(x, rowX + 54, curY + h / 2, 24, 17, GREEN, false);
    f.tx(x, `${num}_${name}/`, rowX + 78, curY + h / 2, { size: 22, weight: 800, font: SANS, color: '#d8f5e8', align: 'left' });
    f.tx(x, summary, rowX + rowW - 18, curY + h / 2, { size: 17, weight: 600, font: SANS, color: '#8ab8a4', align: 'right' });
    x.restore();
    curY += h + 8;
  };

  // =========================================================================
  // ASSET 01: 01_产品事实库/ (30.49s .. 48.51s expanded, then folded)
  // =========================================================================
  if (activeIdx === 0) {
    const u1 = easeOut(t, f1At, f1At + 0.42);
    const boxH = box1H;
    f.line(x, treeSpineX, spineTop, treeSpineX, curY + 26, 'rgba(56, 217, 245, 0.65)', 2);
    f.line(x, treeSpineX, curY + 26, rowX, curY + 26, 'rgba(56, 217, 245, 0.65)', 2);

    x.save();
    x.globalAlpha = a * u1;
    // Active folder container
    x.fillStyle = 'rgba(6, 22, 44, 0.94)';
    x.fillRect(rowX, curY, rowW, boxH);
    x.fillStyle = CYAN;
    x.fillRect(rowX, curY, 5, boxH);
    x.strokeStyle = 'rgba(56, 217, 245, 0.62)';
    x.lineWidth = 1.6;
    x.strokeRect(rowX, curY, rowW, boxH);

    // Folder header
    drawFolderIcon(x, rowX + 34, curY + 30, 30, 21, CYAN, true);
    f.tx(x, '01_产品事实库/', rowX + 62, curY + 30, { size: 32, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5 });
    f.mono(x, 'PRODUCT FACT BASE', rowX + rowW - 18, curY + 30, { size: 16, weight: 700, color: CYAN, align: 'right' });
    f.line(x, rowX + 18, curY + 56, rowX + rowW - 18, curY + 56, 'rgba(79, 179, 255, 0.30)', 1);

    // 4 sub-file nodes (2x2 clean geek file grid with tree branches!)
    const files1 = [
      { cn: '核心产品参数', file: 'core_specs.json', sym: '├──' },
      { cn: '工艺优势', file: 'craft_edge.md', sym: '├──' },
      { cn: '质检标准', file: 'qc_standard.pdf', sym: '├──' },
      { cn: '车间实拍', file: 'factory_raw/', sym: '└──' },
    ];
    const fw = (rowW - 52) / 2; // 398
    const fh = 60, fgapX = 16, fgapY = 10;
    const fTop = curY + 68;
    files1.forEach((it, idx) => {
      const uNode = easeOut(t, f1NodesAt[idx], f1NodesAt[idx] + 0.36);
      if (uNode <= 0) return;
      const col = idx % 2, row = Math.floor(idx / 2);
      const fx = rowX + 18 + col * (fw + fgapX);
      const fy = fTop + row * (fh + fgapY) + (1 - uNode) * 8;

      x.save();
      x.globalAlpha = a * u1 * uNode;
      x.fillStyle = 'rgba(0, 145, 255, 0.14)';
      x.fillRect(fx, fy, fw, fh);
      x.fillStyle = SKY;
      x.fillRect(fx, fy, 3, fh);
      x.strokeStyle = 'rgba(79, 179, 255, 0.42)';
      x.lineWidth = 1.2;
      x.strokeRect(fx, fy, fw, fh);

      f.mono(x, it.sym, fx + 14, fy + fh / 2, { size: 18, weight: 700, color: CYAN });
      f.tx(x, it.cn, fx + 58, fy + 22, { size: 25, weight: 800, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, it.file, fx + 58, fy + 46, { size: 14.5, weight: 600, color: '#95c5ec' });
      x.restore();
    });

    // Comparison Row: Shared Company Repo (37.00s) vs Scattered in WeChat (39.80s)
    const cmpY = fTop + 144, cmpH = 92;
    const uShared = easeOut(t, f1SharedAt, f1SharedAt + 0.40);
    const uWechat = easeOut(t, f1WechatAt, f1WechatAt + 0.40);

    if (uShared > 0) {
      x.save();
      x.globalAlpha = a * u1 * uShared;
      x.fillStyle = 'rgba(10, 36, 36, 0.92)';
      x.fillRect(rowX + 18, cmpY, fw, cmpH);
      x.fillStyle = GREEN;
      x.fillRect(rowX + 18, cmpY, 5, cmpH);
      x.strokeStyle = 'rgba(53, 224, 146, 0.58)';
      x.lineWidth = 1.4;
      x.strokeRect(rowX + 18, cmpY, fw, cmpH);

      f.mono(x, '✓  IDEAL · 沉淀入库', rowX + 36, cmpY + 24, { size: 15, weight: 800, color: GREEN });
      f.tx(x, '整齐躺在公司共享库', rowX + 36, cmpY + 55, { size: 26, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, 'SHARED REPO · AI DIRECTLY CALLABLE', rowX + 36, cmpY + 80, { size: 13.5, weight: 600, color: '#9edbc0' });
      x.restore();
    }

    if (uWechat > 0) {
      const wx = rowX + 18 + fw + fgapX;
      x.save();
      x.globalAlpha = a * u1 * uWechat;
      x.fillStyle = 'rgba(34, 12, 16, 0.94)';
      x.fillRect(wx, cmpY, fw, cmpH);
      x.fillStyle = RED;
      x.fillRect(wx, cmpY, 5, cmpH);
      x.strokeStyle = 'rgba(229, 72, 77, 0.65)';
      x.lineWidth = 1.4;
      x.strokeRect(wx, cmpY, fw, cmpH);

      f.mono(x, '✕  RISK · 现状隐患', wx + 18, cmpY + 24, { size: 15, weight: 800, color: '#ff8489' });
      f.tx(x, '零散藏在老业务/厂长微信', wx + 18, cmpY + 55, { size: 25, weight: 900, font: SANS, color: '#ffd6d8', align: 'left' });
      f.mono(x, 'SCATTERED IN PERSONAL CHATS', wx + 18, cmpY + 80, { size: 13.5, weight: 600, color: '#dba1a5' });
      x.restore();
    }

    // Bottom Warning Strip (43.55s): AI cannot write copy or videos
    const uWarn = easeOut(t, f1WarnAt, f1WarnAt + 0.42);
    if (uWarn > 0) {
      const wy = cmpY + cmpH + 14, wh = 54;
      x.save();
      x.globalAlpha = a * u1 * uWarn;
      x.fillStyle = 'rgba(42, 12, 18, 0.96)';
      x.fillRect(rowX + 18, wy, rowW - 36, wh);
      x.fillStyle = RED;
      x.fillRect(rowX + 18, wy, 6, wh);
      x.strokeStyle = RED;
      x.lineWidth = 1.6;
      x.strokeRect(rowX + 18, wy, rowW - 36, wh);

      f.tx(x, '✕  没整理入库 → AI 写好文案、做海外视频都无从下手', rowX + 42, wy + wh / 2, {
        size: 24, weight: 900, font: SANS, color: '#ff9ea3', align: 'left', ls: 0.5,
      });
      x.restore();
    }

    x.restore();
  }

  // =========================================================================
  // ASSET 02: 02_客户问题库/ (48.51s .. 65.97s expanded; 01 folded above)
  // =========================================================================
  else if (activeIdx === 1) {
    const u2 = easeOut(t, f2At, f2At + 0.42);
    const boxH = box2H;
    // Vertical spine spans from root down to active folder 02
    f.line(x, treeSpineX, spineTop, treeSpineX, curY + 52 + 28, 'rgba(56, 217, 245, 0.65)', 2);
    drawCollapsedRow('01', '产品事实库', '参数 · 工艺 · 质检 · 车间实拍');

    f.line(x, treeSpineX, curY + 28, rowX, curY + 28, 'rgba(56, 217, 245, 0.72)', 2);

    x.save();
    x.globalAlpha = a * u2;
    x.fillStyle = 'rgba(6, 22, 44, 0.94)';
    x.fillRect(rowX, curY, rowW, boxH);
    x.fillStyle = CYAN;
    x.fillRect(rowX, curY, 5, boxH);
    x.strokeStyle = 'rgba(56, 217, 245, 0.62)';
    x.lineWidth = 1.6;
    x.strokeRect(rowX, curY, rowW, boxH);

    drawFolderIcon(x, rowX + 34, curY + 28, 30, 21, CYAN, true);
    f.tx(x, '02_客户问题库/', rowX + 62, curY + 28, { size: 32, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5 });
    f.mono(x, 'CUSTOMER QUESTION BANK', rowX + rowW - 18, curY + 28, { size: 16, weight: 700, color: CYAN, align: 'right' });
    f.line(x, rowX + 18, curY + 52, rowX + rowW - 18, curY + 52, 'rgba(79, 179, 255, 0.30)', 1);

    // 3 Input Sub-Files (horizontal 3-column tree cards)
    const qFiles = [
      { cn: '高频 20 问', file: 'top20_faq.md', note: '询盘问得最多' },
      { cn: '交付顾虑', file: 'delivery_risk.md', note: '买家最担心的风险' },
      { cn: '真实原话', file: 'buyer_quotes.log', note: '原汁原味攒下来' },
    ];
    const qGap = 14;
    const qw = (rowW - 36 - qGap * 2) / 3; // 261
    const qy = curY + 66, qh = 104;
    qFiles.forEach((q, idx) => {
      const uNode = easeOut(t, f2NodesAt[idx], f2NodesAt[idx] + 0.38);
      if (uNode <= 0) return;
      const qx = rowX + 18 + idx * (qw + qGap);
      const lift = (1 - uNode) * 10;

      x.save();
      x.globalAlpha = a * u2 * uNode;
      x.fillStyle = 'rgba(0, 145, 255, 0.14)';
      x.fillRect(qx, qy + lift, qw, qh);
      x.fillStyle = SKY;
      x.fillRect(qx, qy + lift, qw, 3);
      x.strokeStyle = 'rgba(79, 179, 255, 0.45)';
      x.lineWidth = 1.2;
      x.strokeRect(qx, qy + lift, qw, qh);

      f.mono(x, idx === 2 ? `└── ${q.file}` : `├── ${q.file}`, qx + 14, qy + lift + 22, { size: 14, weight: 700, color: CYAN });
      f.tx(x, q.cn, qx + 14, qy + lift + 55, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.tx(x, q.note, qx + 14, qy + lift + 86, { size: 17, weight: 600, font: SANS, color: '#a8c6e0', align: 'left' });
      x.restore();
    });

    // Connector Divider -> Output Channels (60.70s)
    const uOutCh = easeOut(t, f2OutAt[0] - 0.15, f2OutAt[0] + 0.25);
    if (uOutCh > 0) {
      const dy = qy + qh + 18;
      f.line(x, rowX + 18, dy, rowX + 250, dy, 'rgba(56, 217, 245, 0.35)', 1.2, a * u2 * uOutCh);
      f.line(x, rowX + rowW - 250, dy, rowX + rowW - 18, dy, 'rgba(56, 217, 245, 0.35)', 1.2, a * u2 * uOutCh);
      f.mono(x, '▼  直接赋能明年三大前线输出  ·  FUEL FOR 2027  ▼', rowX + rowW / 2, dy, {
        size: 15.5, weight: 800, color: CYAN, align: 'center', a: a * u2 * uOutCh,
      });
    }

    // 3 Output Fuel Pills (strictly synced: 官网 FAQ 60.70s / 短视频选题 61.85s / 开发信话术 62.75s)
    const outs = [
      { cn: '官网 FAQ', en: 'WEBSITE FAQ' },
      { cn: '短视频选题', en: 'VIDEO TOPICS' },
      { cn: '开发信话术', en: 'OUTREACH COPY' },
    ];
    const oy = qy + qh + 36, oh = 64;
    outs.forEach((o, idx) => {
      const uO = easeOutBack(t, f2OutAt[idx], f2OutAt[idx] + 0.40);
      if (uO <= 0) return;
      const ox = rowX + 18 + idx * (qw + qGap);
      x.save();
      x.globalAlpha = a * u2 * clamp01(uO * 1.4);
      x.fillStyle = 'rgba(0, 145, 255, 0.22)';
      x.fillRect(ox, oy, qw, oh);
      x.fillStyle = CYAN;
      x.fillRect(ox, oy, 4, oh);
      x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
      x.lineWidth = 1.4;
      x.strokeRect(ox, oy, qw, oh);

      f.tx(x, o.cn, ox + qw / 2, oy + 24, { size: 26, weight: 900, font: SANS, color: WHITE });
      f.mono(x, o.en, ox + qw / 2, oy + 49, { size: 13.5, weight: 700, color: '#9ae2ff', align: 'center' });
      x.restore();
    });

    // Bottom Ammo Conclusion Strip (64.05s)
    const uAmmo = easeOut(t, f2AmmoAt, f2AmmoAt + 0.40);
    if (uAmmo > 0) {
      const ay = oy + oh + 12, ah = 42;
      x.save();
      x.globalAlpha = a * u2 * uAmmo;
      x.fillStyle = 'rgba(8, 38, 56, 0.96)';
      x.fillRect(rowX + 18, ay, rowW - 36, ah);
      x.fillStyle = GREEN;
      x.fillRect(rowX + 18, ay, 5, ah);
      x.strokeStyle = 'rgba(53, 224, 146, 0.65)';
      x.lineWidth = 1.3;
      x.strokeRect(rowX + 18, ay, rowW - 36, ah);
      f.tx(x, '⚡ 全都有了最精准的弹药', rowX + 38, ay + ah / 2, { size: 22, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, 'HIGH-PRECISION CONTENT AMMO', rowX + rowW - 34, ay + ah / 2, { size: 14.5, weight: 800, color: GREEN, align: 'right' });
      x.restore();
    }

    x.restore();
  }

  // =========================================================================
  // ASSET 03: 03_成交与丢单复盘/ (65.97s .. 86.75s expanded; 01 & 02 folded above)
  // =========================================================================
  else {
    const u3 = easeOut(t, f3At, f3At + 0.42);
    const boxH = box3H;
    // Vertical spine spans root -> 01 -> 02 -> 03
    f.line(x, treeSpineX, spineTop, treeSpineX, curY + 104 + 28, 'rgba(56, 217, 245, 0.65)', 2);
    drawCollapsedRow('01', '产品事实库', '参数 · 工艺 · 质检 · 车间实拍');
    drawCollapsedRow('02', '客户问题库', '高频 20 问 · 交付顾虑 · 真实原话');

    f.line(x, treeSpineX, curY + 26, rowX, curY + 26, 'rgba(56, 217, 245, 0.72)', 2);

    x.save();
    x.globalAlpha = a * u3;
    x.fillStyle = 'rgba(6, 22, 44, 0.94)';
    x.fillRect(rowX, curY, rowW, boxH);
    x.fillStyle = CYAN;
    x.fillRect(rowX, curY, 5, boxH);
    x.strokeStyle = 'rgba(56, 217, 245, 0.62)';
    x.lineWidth = 1.6;
    x.strokeRect(rowX, curY, rowW, boxH);

    drawFolderIcon(x, rowX + 34, curY + 26, 30, 21, CYAN, true);
    f.tx(x, '03_成交与丢单复盘/', rowX + 62, curY + 26, { size: 30, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5 });
    f.mono(x, 'WIN & LOSS REVIEW', rowX + rowW - 18, curY + 26, { size: 15.5, weight: 700, color: CYAN, align: 'right' });
    f.line(x, rowX + 18, curY + 48, rowX + rowW - 18, curY + 48, 'rgba(79, 179, 255, 0.30)', 1);

    // Split Cards: Win Triggers (69.35s) vs Lost Deal Bottlenecks (73.20s)
    const cw = (rowW - 52) / 2; // 398
    const cy = curY + 60, ch = 132;
    const uWin = easeOut(t, f3WinAt, f3WinAt + 0.40);
    const uLoss = easeOut(t, f3LossAt, f3LossAt + 0.40);

    if (uWin > 0) {
      x.save();
      x.globalAlpha = a * u3 * uWin;
      x.fillStyle = 'rgba(10, 34, 38, 0.92)';
      x.fillRect(rowX + 18, cy, cw, ch);
      x.fillStyle = GREEN;
      x.fillRect(rowX + 18, cy, 4, ch);
      x.strokeStyle = 'rgba(53, 224, 146, 0.52)';
      x.lineWidth = 1.3;
      x.strokeRect(rowX + 18, cy, cw, ch);

      f.mono(x, '├── win_triggers.md', rowX + 34, cy + 24, { size: 15, weight: 700, color: GREEN });
      f.tx(x, '✓ 成交打动点', rowX + 34, cy + 62, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.tx(x, '今年拿下的好客户 · 哪一步打动对方', rowX + 34, cy + 98, { size: 19, weight: 600, font: SANS, color: '#b4e4cf', align: 'left' });
      x.restore();
    }

    if (uLoss > 0) {
      const lx2 = rowX + 18 + cw + 16;
      x.save();
      x.globalAlpha = a * u3 * uLoss;
      x.fillStyle = 'rgba(34, 14, 18, 0.94)';
      x.fillRect(lx2, cy, cw, ch);
      x.fillStyle = RED;
      x.fillRect(lx2, cy, 4, ch);
      x.strokeStyle = 'rgba(229, 72, 77, 0.62)';
      x.lineWidth = 1.3;
      x.strokeRect(lx2, cy, cw, ch);

      f.mono(x, '└── loss_postmortem.md', lx2 + 16, cy + 24, { size: 15, weight: 700, color: '#ff8a8f' });
      f.tx(x, '✕ 丢单真实卡点', lx2 + 16, cy + 60, { size: 28, weight: 900, font: SANS, color: '#ffd6d8', align: 'left' });

      // 3 spoken bottleneck chips: 报价 (74.85s) · 打样 (75.33s) · 回复慢 (76.35s)
      const tags = ['报价', '打样', '回复太慢'];
      let tx = lx2 + 16;
      tags.forEach((tg, i) => {
        const uT = easeOutBack(t, f3LossTagsAt[i], f3LossTagsAt[i] + 0.34);
        if (uT <= 0) return;
        const tw = i === 2 ? 124 : 96;
        x.save();
        x.globalAlpha = a * u3 * uLoss * clamp01(uT * 1.4);
        x.fillStyle = 'rgba(229, 72, 77, 0.22)';
        x.fillRect(tx, cy + 84, tw, 34);
        x.strokeStyle = RED;
        x.lineWidth = 1.2;
        x.strokeRect(tx, cy + 84, tw, 34);
        f.tx(x, tg, tx + tw / 2, cy + 101, { size: 20, weight: 800, font: SANS, color: WHITE });
        x.restore();
        tx += tw + 12;
      });
      x.restore();
    }

    // Bottom Value Bar: Newbie Avoids Mistakes (79.40s) + Knowledge Stays After Turnover (83.65s)
    const uNew = easeOut(t, f3NewbieAt, f3NewbieAt + 0.40);
    const uRet = easeOut(t, f3RetainAt, f3RetainAt + 0.40);
    const by = cy + ch + 14, bh = 62;

    if (uNew > 0) {
      x.save();
      x.globalAlpha = a * u3 * uNew;
      x.fillStyle = 'rgba(0, 145, 255, 0.18)';
      x.fillRect(rowX + 18, by, cw, bh);
      x.fillStyle = CYAN;
      x.fillRect(rowX + 18, by, 5, bh);
      x.strokeStyle = 'rgba(56, 217, 245, 0.65)';
      x.lineWidth = 1.3;
      x.strokeRect(rowX + 18, by, cw, bh);

      f.tx(x, '新人配 AI · 少踩一半坑', rowX + 36, by + 23, { size: 23, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, 'FASTER ONBOARDING WITH AI', rowX + 36, by + 48, { size: 13.5, weight: 700, color: '#9ee8ff' });
      x.restore();
    }

    if (uRet > 0) {
      const rx2 = rowX + 18 + cw + 16;
      x.save();
      x.globalAlpha = a * u3 * uRet;
      x.fillStyle = 'rgba(10, 38, 36, 0.94)';
      x.fillRect(rx2, by, cw, bh);
      x.fillStyle = GREEN;
      x.fillRect(rx2, by, 5, bh);
      x.strokeStyle = 'rgba(53, 224, 146, 0.68)';
      x.lineWidth = 1.4;
      x.strokeRect(rx2, by, cw, bh);

      f.tx(x, '经验不随老员工离职流失', rx2 + 18, by + 23, { size: 23, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, 'ZERO KNOW-HOW LOSS ON TURNOVER', rx2 + 18, by + 48, { size: 13.5, weight: 700, color: GREEN });
      x.restore();
    }

    x.restore();
  }

  x.restore();
}

// ============================================================================
// 4. ACT 3A (86.75s..93.60s): Missing Assets -> Start From Zero Warning Card
// ============================================================================
export function closingWarningCard(f, x, t, {
  at = 86.80,
  toolAt = 89.25,
  zeroAt = 91.85,
  outAt = 93.60,
  top = 264,
  height = 428,
} = {}) {
  const uIn = easeOut(t, at, at + 0.38);
  const uOut = 1 - easeInOut(t, outAt - 0.22, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uTool = easeOut(t, toolAt, toolAt + 0.42);
  const uZero = easeOutBack(t, zeroAt, zeroAt + 0.42);

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: 'REALITY CHECK · 底线提醒',
    title: '这 3 份资产今年没攒下来',
    sub: 'TOOLS CHANGE EVERY MONTH · YOUR DATA BASELINE IS PERMANENT',
    tag: '避坑警示 · ALERT',
    accent: RED,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52;
  x.save();
  x.globalAlpha = a;

  // Row 1: 3 Missing Asset Chips
  const assets = [
    { num: '01', cn: '产品事实库' },
    { num: '02', cn: '客户问题库' },
    { num: '03', cn: '成交与丢单复盘' },
  ];
  const gap = 16;
  const cw = (innerW - gap * 2) / 3;
  const cy = bodyY + 14, ch = 96;
  assets.forEach((as, i) => {
    const uC = easeOut(t, at + 0.08 + i * 0.14, at + 0.42 + i * 0.14);
    const cx0 = innerX + i * (cw + gap);
    x.save();
    x.globalAlpha = a * uC;
    x.fillStyle = 'rgba(32, 12, 16, 0.92)';
    x.fillRect(cx0, cy, cw, ch);
    x.fillStyle = RED;
    x.fillRect(cx0, cy, cw, 3);
    x.strokeStyle = 'rgba(229, 72, 77, 0.58)';
    x.lineWidth = 1.4;
    x.strokeRect(cx0, cy, cw, ch);

    f.mono(x, `✕  MISSING ${as.num}`, cx0 + 18, cy + 28, { size: 15, weight: 800, color: '#ff8086' });
    f.tx(x, as.cn, cx0 + 18, cy + 66, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
    x.restore();
  });

  // Row 2: Expensive AI Tool vs Start From Zero (89.25s -> 91.85s)
  if (uTool > 0) {
    const ry = cy + ch + 20, rh = 170;
    x.save();
    x.globalAlpha = a * uTool;
    x.fillStyle = 'rgba(24, 12, 16, 0.94)';
    x.fillRect(innerX, ry, innerW, rh);
    x.strokeStyle = uZero > 0.1 ? RED : 'rgba(229, 72, 77, 0.45)';
    x.lineWidth = uZero > 0.1 ? 2 : 1.4;
    x.setLineDash([8, 5]);
    x.strokeRect(innerX + 1, ry + 1, innerW - 2, rh - 2);
    x.setLineDash([]);

    f.tx(x, '明年哪怕换最贵的 AI 工具', CX, ry + 42, {
      size: 32, weight: 800, font: SANS, color: '#e2d0d4', ls: 1,
    });

    if (uZero > 0) {
      const sc = 0.90 + 0.10 * Math.min(1.06, uZero);
      x.save();
      x.translate(CX, ry + 114);
      x.scale(sc, sc);
      f.tx(x, '依然只能「从零开始」', 0, -6, {
        size: 50, weight: 900, font: SERIF, color: '#ff7077', ls: 3,
        shadow: 'rgba(229, 72, 77, 0.55)', blur: 18,
      });
      f.mono(x, 'STILL STARTING FROM ZERO WITHOUT YOUR DATA BASELINE', 0, 34, {
        size: 16, weight: 700, color: '#dfa1a6', align: 'center',
      });
      x.restore();
    }
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 5. ACT 3B (93.60s..104.50s): Comments Poll (0/1/2/3) + Co-Creation Camp CTA
//    Faithful to spoken script ONLY — zero unmentioned SKUs!
// ============================================================================
export function closingPollCtaCard(f, x, t, {
  at = 93.65,
  pollAt = 95.30,
  campAt = 97.50,
  liveAt = 100.20,
  outAt = 104.50,
  top = 264,
  height = 466,
} = {}) {
  const uIn = easeOut(t, at, at + 0.38);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uPoll = easeOut(t, pollAt, pollAt + 0.42);
  const uCamp = easeOut(t, campAt, campAt + 0.48);
  const uLive = easeOut(t, liveAt, liveAt + 0.45);

  const curH = 318 + (height - 318) * uCamp;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'COMMENTS · 评论区打卡',
    title: '你的公司目前攒齐了几份？',
    sub: 'DROP 0, 1, 2, OR 3 IN THE COMMENTS BELOW',
    tag: '年底自查 · CHECK-IN',
  });

  const innerX = X0 + 26, innerW = W_GRID - 52;
  x.save();
  x.globalAlpha = a;

  // 4 Poll Score Tiles: 0 / 1 / 2 / 3
  const opts = [
    { n: '0', cn: '还没开始', en: 'ZERO', col: '#7c91a8' },
    { n: '1', cn: '刚起步', en: '1 OF 3', col: SKY },
    { n: '2', cn: '差一份', en: '2 OF 3', col: BLUE },
    { n: '3', cn: '全部攒齐', en: 'READY', col: GREEN },
  ];
  const gap = 16;
  const cw = (innerW - gap * 3) / 4; // 209
  const cy = bodyY + 12, ch = 122;

  opts.forEach((o, i) => {
    const uO = easeOutBack(t, at + 0.10 + i * 0.12, at + 0.46 + i * 0.12);
    if (uO <= 0) return;
    const ox = innerX + i * (cw + gap);
    const lift = (1 - Math.min(1, uO)) * 12;

    x.save();
    x.globalAlpha = a * clamp01(uO * 1.4);
    x.fillStyle = i === 3 ? 'rgba(10, 36, 36, 0.94)' : 'rgba(10, 22, 38, 0.94)';
    x.fillRect(ox, cy + lift, cw, ch);
    x.fillStyle = o.col;
    x.fillRect(ox, cy + lift, cw, 4);
    x.strokeStyle = i === 3 ? 'rgba(53, 224, 146, 0.65)' : 'rgba(79, 179, 255, 0.42)';
    x.lineWidth = 1.4;
    x.strokeRect(ox, cy + lift, cw, ch);

    f.tx(x, o.n, ox + cw / 2, cy + lift + 44, {
      size: 48, weight: 900, font: MONO, color: i === 3 ? GREEN : (i === 0 ? '#b2c2d4' : CYAN),
    });
    f.tx(x, o.cn, ox + cw / 2, cy + lift + 86, { size: 22, weight: 800, font: SANS, color: WHITE });
    f.mono(x, o.en, ox + cw / 2, cy + lift + 109, { size: 13, weight: 700, color: GREY, align: 'center' });
    x.restore();
  });

  // Glowing CTA Pill: 评论区打个数字告诉我 (95.30s)
  if (uPoll > 0) {
    const py = cy + ch + 14, ph = 52;
    x.save();
    x.globalAlpha = a * uPoll;
    x.fillStyle = BLUE;
    x.shadowColor = 'rgba(0, 145, 255, 0.45)';
    x.shadowBlur = 16;
    x.fillRect(innerX, py, innerW, ph);
    x.shadowBlur = 0;
    x.strokeStyle = '#8ad4ff';
    x.lineWidth = 1.6;
    x.strokeRect(innerX, py, innerW, ph);
    f.tx(x, '评论区打个数字告诉我：0 / 1 / 2 / 3', CX, py + ph / 2, {
      size: 28, weight: 900, font: SANS, color: WHITE, ls: 1.5,
    });
    x.restore();
  }

  // Co-Creation Camp Live Baseline Card (97.50s -> 100.20s)
  if (uCamp > 0) {
    const by = cy + ch + 82, bh = 132;
    x.save();
    x.globalAlpha = a * uCamp;
    x.fillStyle = 'rgba(6, 26, 52, 0.96)';
    x.fillRect(innerX, by, innerW, bh);
    x.fillStyle = CYAN;
    x.fillRect(innerX, by, 6, bh);
    x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
    x.lineWidth = 1.6;
    x.strokeRect(innerX, by, innerW, bh);

    f.mono(x, 'YEAR-END CO-CREATION CAMP · 年底实战落地', innerX + 24, by + 26, {
      size: 16, weight: 800, color: CYAN,
    });
    f.tx(x, '看懂增长共创营', innerX + 24, by + 66, {
      size: 38, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 2,
    });
    if (uLive > 0) {
      f.tx(x, '拿真实企业资料 · 现场把这套底座搭起来', innerX + 24, by + 106, {
        size: 24, weight: 800, font: SANS, color: '#a8dcff', align: 'left', a: uLive,
      });
    }
    // Right subtle badge
    const bx = innerX + innerW - 226, bw = 204;
    x.fillStyle = 'rgba(0, 145, 255, 0.18)';
    x.fillRect(bx, by + 24, bw, 84);
    x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
    x.lineWidth = 1.2;
    x.strokeRect(bx, by + 24, bw, 84);
    f.mono(x, 'HANDS-ON', bx + bw / 2, by + 50, { size: 17, weight: 800, color: CYAN, align: 'center' });
    f.tx(x, '带资料 · 搭底座', bx + bw / 2, by + 82, { size: 22, weight: 800, font: SANS, color: WHITE });
    x.restore();
  }

  x.restore();
}
