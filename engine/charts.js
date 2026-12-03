// Reusable code-driven data visualization engine for vertical 1080x1920 videos (evenbetter-motion quality-v2).
// Grid: x=72..1008 (w=936), default stage graphics zone y=284..816 (h=532).
// Every chart carries a subtle [ 示例数据 · DEMO ] tag by default, smooth cubic/back easing, and speech-synced triggers.

const X0 = 72;
const W_GRID = 936;
const CX = 540;
const WHITE = '#f3f5f8';
const SKY = '#4fb3ff';
const BLUE = '#0091ff';
const CYAN = '#38d9f5';
const GREY = '#9eb2c7';
const MUTED = '#5a7088';
const RED = '#e5484d';
const SANS = '"Noto Sans SC"';
const SERIF = '"Noto Serif SC"';
const MONO = '"JetBrains Mono", "Noto Sans SC"';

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
  const c1 = 1.45, c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
};

// Shared card frame with architectural top bar, title, subtitle, and DEMO tag
function drawPanel(f, x, { top = 284, height = 516, alpha = 1, badge = '', title = '', sub = '', demo = '示例数据 · DEMO', accent = BLUE }) {
  x.save();
  x.globalAlpha = alpha;
  // Deep ink backing
  x.fillStyle = 'rgba(7, 12, 20, 0.93)';
  x.fillRect(X0, top, W_GRID, height);
  // Subtle top glow wash
  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, accent === RED ? 'rgba(229, 72, 77, 0.14)' : 'rgba(0, 145, 255, 0.13)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  // Top accent hairline & border
  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === RED ? 'rgba(229, 72, 77, 0.42)' : 'rgba(79, 179, 255, 0.34)';
  x.lineWidth = 1.5;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, accent === RED ? RED : SKY, 0.85, 18);

  // Header row inside panel
  let curX = X0 + 28;
  if (badge) {
    x.font = `700 20px ${MONO}`;
    const bw = x.measureText(badge).width + 26;
    x.fillStyle = accent === RED ? 'rgba(229, 72, 77, 0.2)' : 'rgba(0, 145, 255, 0.2)';
    x.fillRect(curX, top + 20, bw, 34);
    x.strokeStyle = accent;
    x.lineWidth = 1.2;
    x.strokeRect(curX, top + 20, bw, 34);
    f.mono(x, badge, curX + bw / 2, top + 37, { size: 20, weight: 700, color: accent === RED ? '#ff8a8f' : SKY, align: 'center' });
    curX += bw + 16;
  }
  if (title) {
    f.tx(x, title, curX, top + 37, { size: 30, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 1 });
  }
  if (sub) {
    f.mono(x, sub, X0 + 28, top + 72, { size: 18, weight: 500, color: GREY, align: 'left' });
  }
  if (demo) {
    const dy = sub ? top + 72 : top + 37;
    f.mono(x, `[ ${demo} ]`, X0 + W_GRID - 26, dy, { size: 17, weight: 700, color: '#7f97b0', align: 'right' });
  }
  f.line(x, X0 + 24, top + (sub ? 92 : 68), X0 + W_GRID - 24, top + (sub ? 92 : 68), 'rgba(90, 120, 152, 0.35)', 1);
  x.restore();
  return top + (sub ? 104 : 80);
}

// ============================================================================
// 0. OPENING CONTRAST: Dense Excel Spec Sheet -> Crimson Strike-through
// ============================================================================
export function excelTableStrike(f, x, t, { at = 13.0, strikeAt = 14.3, outAt = 23.3, top = 284, height = 368 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.35, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uStrike = easeOut(t, strikeAt, strikeAt + 0.45);
  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: 'RAW_SPECS_V4.XLSX',
    title: '原始产品参数表',
    sub: 'DENSE UNSTRUCTURED SPEC TABLE  ·  2s SWIPE-AWAY RISK',
    demo: '反面示意 · DEMO',
    accent: uStrike > 0.1 ? RED : '#60758c',
  });

  x.save();
  x.globalAlpha = a;
  const cols = ['SKU_ID', 'MATERIAL', 'PRESSURE', 'LIFE_H', 'TOLERANCE', 'MOQ / LEAD'];
  const colW = [125, 165, 145, 130, 145, 174];
  const rows = [
    ['EX-2041A', 'SUS316L-HD', '112.4 MPa', '10,200h', '±0.008mm', '500 / 27d'],
    ['EX-2041B', 'SUS304-ST', '84.1 MPa', '6,400h', '±0.025mm', '1000 / 45d'],
    ['EX-3090C', 'AL6061-T6', '96.8 MPa', '8,950h', '±0.012mm', '300 / 32d'],
    ['EX-3092D', 'TI-6AL-4V', '138.0 MPa', '14,500h', '±0.005mm', '200 / 24d'],
    ['EX-4110E', 'PA66-GF30', '72.5 MPa', '5,800h', '±0.030mm', '2000 / 38d'],
  ];

  const tx0 = X0 + 26;
  const rowH = 40;
  // Header cells
  x.fillStyle = 'rgba(42, 56, 72, 0.55)';
  x.fillRect(tx0, bodyY, W_GRID - 52, 34);
  let cx = tx0;
  cols.forEach((c, i) => {
    f.mono(x, c, cx + 10, bodyY + 17, { size: 17, weight: 700, color: '#9eb2c7' });
    cx += colW[i];
  });

  // Rows
  rows.forEach((r, ri) => {
    const ry = bodyY + 34 + ri * rowH;
    x.fillStyle = ri % 2 === 0 ? 'rgba(20, 29, 40, 0.65)' : 'rgba(13, 20, 30, 0.65)';
    x.fillRect(tx0, ry, W_GRID - 52, rowH);
    x.strokeStyle = 'rgba(85, 108, 134, 0.22)';
    x.lineWidth = 1;
    x.strokeRect(tx0, ry, W_GRID - 52, rowH);
    let rx = tx0;
    r.forEach((cell, ci) => {
      f.mono(x, cell, rx + 10, ry + rowH / 2, { size: 18, weight: 500, color: '#8298b0' });
      rx += colW[ci];
    });
  });

  // Crimson slash + stamp overlay
  if (uStrike > 0) {
    x.fillStyle = `rgba(18, 8, 12, ${0.58 * uStrike})`;
    x.fillRect(tx0, bodyY, W_GRID - 52, 34 + rows.length * rowH);

    // Diagonal slash
    x.save();
    x.strokeStyle = RED;
    x.lineWidth = 8;
    x.shadowColor = 'rgba(229, 72, 77, 0.8)';
    x.shadowBlur = 18;
    x.beginPath();
    x.moveTo(tx0 + 24, bodyY + 216);
    x.lineTo(tx0 + 24 + (W_GRID - 100) * uStrike, bodyY + 216 - 190 * uStrike);
    x.stroke();
    x.restore();

    // Center bold warning stamp (stays cleanly above portrait head!)
    const uStamp = easeOutBack(t, strikeAt + 0.15, strikeAt + 0.55);
    if (uStamp > 0) {
      x.save();
      x.translate(CX, bodyY + 116);
      x.scale(0.85 + 0.15 * uStamp, 0.85 + 0.15 * uStamp);
      const sw = 540, sh = 104;
      x.fillStyle = 'rgba(24, 9, 13, 0.96)';
      x.fillRect(-sw / 2, -sh / 2, sw, sh);
      x.strokeStyle = RED;
      x.lineWidth = 3;
      x.strokeRect(-sw / 2, -sh / 2, sw, sh);
      f.tx(x, '✕  只会甩表格 · 念数字', 0, -14, { size: 39, weight: 900, font: SANS, color: '#ff7a80', ls: 2 });
      f.mono(x, 'BUYERS SWIPE AWAY IN 2 SECONDS', 0, 28, { size: 19, weight: 700, color: '#e6a8ac', align: 'center', ls: 1 });
      x.restore();
    }
  }
  x.restore();
}

// ============================================================================
// 0.5. OPENING 4-MOVES AGENDA STRIP (Strict speech-synced reveal, no spoilers)
// ============================================================================
export function fourMovesIntro(f, x, t, { at = 29.0, outAt = 36.1, top = 284, height = 430 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '4 VISUAL MOVES',
    title: '把枯燥参数变成买家信任的 4 招',
    sub: 'FROM DRY SPECS TO INSTANT BUYER TRUST',
    demo: '内容总览',
  });

  const items = [
    { num: '01', cn: '找参照物', en: 'ADD A BENCHMARK', t0: at + 0.35 },
    { num: '02', cn: '一图一句', en: 'ONE CHART, ONE POINT', t0: at + 0.85 },
    { num: '03', cn: '讲清变化', en: 'EXPLAIN THE WHY', t0: at + 1.35 },
    { num: '04', cn: '换个尺度', en: 'TANGIBLE SCALE', t0: at + 1.85 },
  ];

  const cardW = 426, cardH = 128, gapX = 24, gapY = 20;
  x.save();
  items.forEach((it, idx) => {
    const u = easeOut(t, it.t0, it.t0 + 0.45);
    if (u <= 0) return;
    const col = idx % 2, row = Math.floor(idx / 2);
    const px = X0 + 30 + col * (cardW + gapX);
    const py = bodyY + 14 + row * (cardH + gapY) + (1 - u) * 14;
    x.save();
    x.globalAlpha = a * u;
    x.fillStyle = 'rgba(13, 25, 42, 0.92)';
    x.fillRect(px, py, cardW, cardH);
    x.fillStyle = BLUE;
    x.fillRect(px, py, 5, cardH);
    x.strokeStyle = 'rgba(79, 179, 255, 0.4)';
    x.lineWidth = 1.2;
    x.strokeRect(px, py, cardW, cardH);

    f.mono(x, it.num, px + 32, py + 44, { size: 32, weight: 800, color: SKY });
    f.tx(x, it.cn, px + 96, py + 44, { size: 38, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 2 });
    f.mono(x, it.en, px + 32, py + 94, { size: 19, weight: 600, color: '#9ab6d1' });
    x.restore();
  });
  x.restore();
}

// ============================================================================
// 1. BULLET CHART — Industry Standard Line vs Measured Surge
// ============================================================================
export function bulletChart(f, x, t, { at = 45.0, lineAt = 49.0, surgeAt = 50.2, outAt = 54.6, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '01 · 找参照物',
    title: '目标线进度条 · 实测冲破行业标准',
    sub: 'BULLET CHART  ·  INDUSTRY STANDARD VS ACTUAL PERFORMANCE',
    demo: '示例数据 · DEMO',
  });

  const metrics = [
    { label: '准时交付率', en: 'On-Time Delivery', std: 0.78, stdTxt: '行业标准 85%', val: 0.96, valNum: 98.2, unit: '%', diff: '+13.2%' },
    { label: '结构耐压值', en: 'Pressure Rating', std: 0.68, stdTxt: '行业标准 80MPa', val: 0.94, valNum: 112, unit: ' MPa', diff: '+40%' },
    { label: '连续运行寿命', en: 'Service Lifespan', std: 0.62, stdTxt: '行业标准 6,000h', val: 0.92, valNum: 10000, unit: 'h', diff: '+67%' },
  ];

  const barX = X0 + 236;
  const barW = 500;
  const rowH = 122;
  const uLine = easeOut(t, lineAt, lineAt + 0.5);

  x.save();
  x.globalAlpha = a;

  metrics.forEach((m, i) => {
    const ry = bodyY + 14 + i * rowH;
    const uRow = easeOut(t, at + 0.15 + i * 0.2, at + 0.55 + i * 0.2);
    const uSurge = easeOut(t, surgeAt + i * 0.28, surgeAt + 0.95 + i * 0.28);

    x.save();
    x.globalAlpha = a * uRow;
    // Left label
    f.tx(x, m.label, X0 + 30, ry + 34, { size: 30, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, m.en, X0 + 30, ry + 70, { size: 18, weight: 500, color: GREY });

    // Track background
    const ty = ry + 32, th = 36;
    x.fillStyle = 'rgba(26, 40, 58, 0.92)';
    x.fillRect(barX, ty, barW, th);
    x.strokeStyle = 'rgba(79, 179, 255, 0.2)';
    x.lineWidth = 1;
    x.strokeRect(barX, ty, barW, th);

    // Subtle tick marks
    for (let k = 1; k <= 4; k++) {
      f.line(x, barX + barW * (k * 0.2), ty, barX + barW * (k * 0.2), ty + th, 'rgba(158, 178, 199, 0.12)', 1);
    }

    // Actual surging bar
    const curFill = m.val * uSurge;
    const stdPx = barX + barW * m.std;
    const curPx = barX + barW * curFill;

    if (curFill > 0) {
      // Segment up to standard (deep brand blue)
      const baseEnd = Math.min(curPx, stdPx);
      x.fillStyle = BLUE;
      x.fillRect(barX, ty + 4, Math.max(0, baseEnd - barX), th - 8);

      // Surging segment BEYOND standard (glowing sky/cyan)
      if (curPx > stdPx) {
        const sg = x.createLinearGradient(stdPx, ty, curPx, ty);
        sg.addColorStop(0, '#00a6ff');
        sg.addColorStop(1, CYAN);
        x.save();
        x.fillStyle = sg;
        x.shadowColor = 'rgba(56, 217, 245, 0.7)';
        x.shadowBlur = 16;
        x.fillRect(stdPx, ty + 2, curPx - stdPx, th - 4);
        x.restore();
      }
    }

    // Industry Standard Vertical Dashed Line
    if (uLine > 0) {
      x.save();
      x.strokeStyle = '#ffbf47';
      x.lineWidth = 3;
      x.setLineDash([6, 4]);
      x.beginPath();
      x.moveTo(stdPx, ty - 14);
      x.lineTo(stdPx, ty + th + 14 * uLine);
      x.stroke();
      x.setLineDash([]);
      // Top standard pill label
      f.mono(x, m.stdTxt, stdPx, ty - 24, { size: 17, weight: 700, color: '#ffcf6e', align: 'center', a: uLine });
      x.restore();
    }

    // Surge flash ring when crossing standard line
    if (curPx > stdPx && uSurge < 0.99) {
      const p = clamp01((curFill - m.std) / (m.val - m.std));
      x.save();
      x.strokeStyle = CYAN;
      x.lineWidth = 2.5;
      x.globalAlpha = (1 - p) * 0.9;
      x.beginPath();
      x.arc(stdPx, ty + th / 2, 14 + p * 36, 0, Math.PI * 2);
      x.stroke();
      x.restore();
    }

    // Right live readout + excess badge
    const shownVal = m.valNum >= 1000
      ? Math.round(m.valNum * uSurge).toLocaleString()
      : (m.valNum % 1 ? (m.valNum * uSurge).toFixed(1) : Math.round(m.valNum * uSurge));
    f.mono(x, `${shownVal}${m.unit}`, X0 + W_GRID - 28, ry + 38, {
      size: 28, weight: 800, color: curPx > stdPx ? WHITE : GREY, align: 'right',
    });
    if (curPx > stdPx) {
      f.mono(x, `超标 ${m.diff}`, X0 + W_GRID - 28, ry + 72, {
        size: 19, weight: 700, color: CYAN, align: 'right', a: clamp01((curFill - m.std) / 0.12),
      });
    }
    x.restore();
  });

  x.restore();
}

// ============================================================================
// 2. DUMBBELL CHART — Before vs After Gap Spotlight
// ============================================================================
export function dumbbellChart(f, x, t, { at = 54.6, pullAt = 56.5, outAt = 61.1, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.42);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '01 · 找参照物',
    title: '哑铃图 · 改前改后拉一根杆，只看差距',
    sub: 'DUMBBELL CHART  ·  PROCESS UPGRADE & LEAD TIME DELTA',
    demo: '示例数据 · DEMO',
  });

  // Legend row
  x.save();
  x.globalAlpha = a;
  x.fillStyle = '#7c8fa6';
  x.beginPath(); x.arc(X0 + 42, bodyY + 14, 7, 0, Math.PI * 2); x.fill();
  f.mono(x, '改前 BEFORE', X0 + 58, bodyY + 14, { size: 18, weight: 600, color: GREY });
  x.fillStyle = SKY;
  x.beginPath(); x.arc(X0 + 230, bodyY + 14, 7, 0, Math.PI * 2); x.fill();
  f.mono(x, '工艺升级后 AFTER', X0 + 246, bodyY + 14, { size: 18, weight: 700, color: SKY });

  const items = [
    { name: '大货交付周期', en: 'Lead Time', x1: 0.86, x2: 0.42, t1: '45天', t2: '27天', delta: '缩短 -40%' },
    { name: '出货不良返修', en: 'Defect Rate', x1: 0.82, x2: 0.18, t1: '4.2%', t2: '0.8%', delta: '下降 -81%' },
    { name: '表面耐磨次数', en: 'Wear Cycles', x1: 0.24, x2: 0.90, t1: '3.0万次', t2: '6.5万次', delta: '提升 +117%' },
  ];

  const trackX = X0 + 230, trackW = 640;
  items.forEach((it, i) => {
    const ry = bodyY + 76 + i * 114;
    const uBefore = easeOut(t, at + 0.15 + i * 0.2, at + 0.5 + i * 0.2);
    const uPull = easeOut(t, pullAt + i * 0.25, pullAt + 0.95 + i * 0.25);
    const p1 = trackX + trackW * it.x1;
    const p2 = trackX + trackW * it.x2;
    const pCur = p1 + (p2 - p1) * uPull;

    x.save();
    x.globalAlpha = a * uBefore;
    f.tx(x, it.name, X0 + 30, ry - 8, { size: 28, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, it.en, X0 + 30, ry + 24, { size: 18, color: GREY });

    // Subtle full horizontal axis guide
    f.line(x, trackX, ry + 8, trackX + trackW, ry + 8, 'rgba(90, 118, 148, 0.24)', 2);

    // Connecting glowing barbell rod
    if (uPull > 0) {
      const lg = x.createLinearGradient(p1, ry + 8, pCur, ry + 8);
      lg.addColorStop(0, '#5d738a');
      lg.addColorStop(1, CYAN);
      x.save();
      x.strokeStyle = lg;
      x.lineWidth = 8;
      x.lineCap = 'round';
      x.shadowColor = 'rgba(0, 145, 255, 0.6)';
      x.shadowBlur = 12;
      x.beginPath();
      x.moveTo(p1, ry + 8);
      x.lineTo(pCur, ry + 8);
      x.stroke();
      x.restore();
    }

    // Before dot (grey)
    x.fillStyle = '#1b2636';
    x.beginPath(); x.arc(p1, ry + 8, 14, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#8fa3b8';
    x.lineWidth = 3.5;
    x.stroke();
    f.mono(x, it.t1, p1, ry + 38, { size: 19, weight: 600, color: '#9ab0c7', align: 'center' });

    // After dot (glowing brand blue)
    if (uPull > 0.05) {
      x.save();
      x.fillStyle = BLUE;
      x.shadowColor = SKY;
      x.shadowBlur = 16;
      x.beginPath(); x.arc(pCur, ry + 8, 15, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(pCur, ry + 8, 5, 0, Math.PI * 2); x.fill();
      x.restore();
      if (uPull > 0.65) {
        const da = clamp01((uPull - 0.65) / 0.35);
        f.mono(x, it.t2, p2, ry + 38, { size: 21, weight: 800, color: WHITE, align: 'center', a: da });
        // Delta highlight box right above midpoint of rod
        const mx = (p1 + p2) / 2;
        const bw = 154, bh = 32;
        x.fillStyle = `rgba(0, 145, 255, ${0.22 * da})`;
        x.fillRect(mx - bw / 2, ry - 44, bw, bh);
        x.strokeStyle = `rgba(79, 179, 255, ${0.85 * da})`;
        x.lineWidth = 1.4;
        x.strokeRect(mx - bw / 2, ry - 44, bw, bh);
        f.mono(x, it.delta, mx, ry - 28, { size: 19, weight: 800, color: CYAN, align: 'center', a: da });
      }
    }
    x.restore();
  });
  x.restore();
}

// ============================================================================
// 3. SPOTLIGHT DONUT CHART — Highlight One Slice at a Time
// ============================================================================
export function donutChart(f, x, t, { at = 69.2, focusTimes = [71.5, 73.1, 74.5], outAt = 76.2, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '02 · 一图一句',
    title: '环形图 · 讲到哪块就亮哪块',
    sub: 'SPOTLIGHT DONUT  ·  EXPORT MARKET SHARE BREAKDOWN',
    demo: '示例数据 · DEMO',
  });

  const slices = [
    { label: '欧美核心市场', en: 'EU & North America', pct: 46, color: BLUE },
    { label: '东南亚增量区', en: 'Southeast Asia', pct: 26, color: CYAN },
    { label: '中东及拉美', en: 'Middle East & LATAM', pct: 18, color: '#5c8cff' },
    { label: '其他新兴市场', en: 'Rest of World', pct: 10, color: '#3b5675' },
  ];

  // Determine currently focused slice smoothly
  let focusIdx = -1;
  focusTimes.forEach((ft, idx) => {
    if (t >= ft) focusIdx = idx;
  });
  const uSweep = easeOut(t, at + 0.15, at + 1.15);

  const dcx = X0 + 225, dcy = bodyY + 195;
  const rOut = 148, rIn = 92;

  x.save();
  x.globalAlpha = a;

  let startAng = -Math.PI / 2;
  const gap = 0.045;
  slices.forEach((s, idx) => {
    const span = (s.pct / 100) * Math.PI * 2 * uSweep;
    const endAng = startAng + Math.max(0, span - gap);
    const isFocused = focusIdx === idx;
    const isDimmed = focusIdx >= 0 && !isFocused;
    const ft = focusIdx === idx ? focusTimes[idx] : 0;
    const pop = isFocused ? 14 * easeOutBack(t, ft, ft + 0.38) : 0;
    const midAng = (startAng + endAng) / 2;
    const ox = Math.cos(midAng) * pop;
    const oy = Math.sin(midAng) * pop;

    if (endAng > startAng) {
      x.save();
      x.translate(dcx + ox, dcy + oy);
      x.beginPath();
      x.arc(0, 0, rOut + (isFocused ? 5 : 0), startAng, endAng);
      x.arc(0, 0, rIn, endAng, startAng, true);
      x.closePath();
      if (isFocused) {
        x.fillStyle = BLUE;
        x.shadowColor = 'rgba(0, 145, 255, 0.72)';
        x.shadowBlur = 22;
      } else if (isDimmed) {
        x.fillStyle = 'rgba(62, 82, 106, 0.34)';
      } else {
        x.fillStyle = s.color;
      }
      x.fill();
      if (isFocused) {
        x.strokeStyle = CYAN;
        x.lineWidth = 2.5;
        x.stroke();
      }
      x.restore();
    }
    startAng += (s.pct / 100) * Math.PI * 2 * uSweep;
  });

  // Center dynamic KPI readout
  const active = focusIdx >= 0 ? slices[focusIdx] : { label: '出口结构', pct: 100, en: 'TOTAL' };
  f.mono(x, `${active.pct}%`, dcx, dcy - 10, { size: 54, weight: 800, color: focusIdx >= 0 ? CYAN : WHITE, align: 'center' });
  f.tx(x, active.label, dcx, dcy + 34, { size: 22, weight: 700, font: SANS, color: GREY, align: 'center' });

  // Right legend list with spotlight bar
  const lx = X0 + 448;
  slices.forEach((s, idx) => {
    const ly = bodyY + 34 + idx * 86;
    const isFocused = focusIdx === idx;
    const isDimmed = focusIdx >= 0 && !isFocused;
    x.save();
    x.globalAlpha = a * (isDimmed ? 0.36 : 1);
    x.fillStyle = isFocused ? 'rgba(0, 145, 255, 0.16)' : 'rgba(18, 28, 42, 0.65)';
    x.fillRect(lx, ly, 456, 70);
    x.fillStyle = isFocused ? CYAN : s.color;
    x.fillRect(lx, ly, isFocused ? 7 : 4, 70);
    if (isFocused) {
      x.strokeStyle = 'rgba(79, 179, 255, 0.65)';
      x.lineWidth = 1.5;
      x.strokeRect(lx, ly, 456, 70);
    }
    f.tx(x, s.label, lx + 24, ly + 25, { size: 26, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, s.en, lx + 24, ly + 52, { size: 17, color: GREY });
    f.mono(x, `${s.pct}%`, lx + 432, ly + 36, { size: 32, weight: 800, color: isFocused ? CYAN : WHITE, align: 'right' });
    x.restore();
  });

  x.restore();
}

// ============================================================================
// 4. RADAR CHART — 5-Axis Product Performance Overlay
// ============================================================================
export function radarChart(f, x, t, { at = 76.2, overlayAt = 80.5, outAt = 85.0, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '02 · 一图一句',
    title: '五维雷达图 · 长板短板一秒看清',
    sub: '5-AXIS RADAR  ·  PRODUCT A (OURS) VS STANDARD MODEL',
    demo: '示例数据 · DEMO',
  });

  const axes = [
    { name: '耐候寿命', en: 'Durability', ours: 0.94, std: 0.62 },
    { name: '抗拉耐压', en: 'Strength', ours: 0.90, std: 0.68 },
    { name: '准交保障', en: 'On-Time', ours: 0.96, std: 0.60 },
    { name: '定制灵活', en: 'Custom', ours: 0.88, std: 0.48 },
    { name: '全周期成本', en: 'Total Cost', ours: 0.82, std: 0.72 },
  ];

  const rcx = X0 + 340, rcy = bodyY + 206, R = 148;
  const N = axes.length;
  const pt = (idx, frac) => {
    const ang = -Math.PI / 2 + (idx * Math.PI * 2) / N;
    return [rcx + Math.cos(ang) * R * frac, rcy + Math.sin(ang) * R * frac];
  };

  const uBase = easeOut(t, at + 0.3, at + 1.05);
  const uOurs = easeOut(t, overlayAt, overlayAt + 0.95);

  x.save();
  x.globalAlpha = a;

  // Concentric pentagons
  [0.25, 0.5, 0.75, 1.0].forEach((lv) => {
    x.beginPath();
    for (let i = 0; i < N; i++) {
      const [px, py] = pt(i, lv);
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.closePath();
    x.strokeStyle = lv === 1 ? 'rgba(110, 145, 180, 0.42)' : 'rgba(90, 120, 152, 0.22)';
    x.lineWidth = 1.2;
    x.stroke();
  });

  // Radial spokes + axis labels
  axes.forEach((ax, i) => {
    const [px, py] = pt(i, 1);
    f.line(x, rcx, rcy, px, py, 'rgba(100, 132, 165, 0.28)', 1.2);
    const [lx, ly] = pt(i, 1.24);
    f.tx(x, ax.name, lx, ly - 6, { size: 22, weight: 700, font: SANS, color: WHITE, align: 'center' });
    f.mono(x, ax.en, lx, ly + 18, { size: 15, color: GREY, align: 'center' });
  });

  // Polygon 1: Standard model (dashed grey)
  if (uBase > 0) {
    x.save();
    x.beginPath();
    axes.forEach((ax, i) => {
      const [px, py] = pt(i, ax.std * uBase);
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    });
    x.closePath();
    x.fillStyle = 'rgba(130, 150, 174, 0.16)';
    x.fill();
    x.strokeStyle = '#9bb0c6';
    x.lineWidth = 2.5;
    x.setLineDash([7, 5]);
    x.stroke();
    x.setLineDash([]);
    x.restore();
  }

  // Polygon 2: Our model (glowing brand blue overlay)
  if (uOurs > 0) {
    x.save();
    x.beginPath();
    axes.forEach((ax, i) => {
      const [px, py] = pt(i, ax.ours * uOurs);
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    });
    x.closePath();
    x.fillStyle = 'rgba(0, 145, 255, 0.30)';
    x.fill();
    x.strokeStyle = CYAN;
    x.lineWidth = 3.5;
    x.shadowColor = 'rgba(0, 145, 255, 0.75)';
    x.shadowBlur = 16;
    x.stroke();
    x.restore();

    // Glowing vertices
    axes.forEach((ax, i) => {
      const [px, py] = pt(i, ax.ours * uOurs);
      x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(px, py, 5.5, 0, Math.PI * 2); x.fill();
      x.strokeStyle = BLUE;
      x.lineWidth = 2.5;
      x.stroke();
    });
  }

  // Right side compact comparison legend + key advantages
  const rx = X0 + 628, rw = 278;
  x.fillStyle = 'rgba(14, 24, 38, 0.85)';
  x.fillRect(rx, bodyY + 24, rw, 344);
  x.strokeStyle = 'rgba(79, 179, 255, 0.3)';
  x.lineWidth = 1.2;
  x.strokeRect(rx, bodyY + 24, rw, 344);

  // Legend badges
  x.fillStyle = BLUE; x.fillRect(rx + 20, bodyY + 48, 22, 12);
  f.tx(x, '我方升级款', rx + 54, bodyY + 54, { size: 22, weight: 800, font: SANS, color: CYAN, align: 'left' });
  x.strokeStyle = '#9bb0c6'; x.lineWidth = 2.5; x.setLineDash([5, 4]);
  x.beginPath(); x.moveTo(rx + 20, bodyY + 90); x.lineTo(rx + 42, bodyY + 90); x.stroke(); x.setLineDash([]);
  f.tx(x, '行业常规款', rx + 54, bodyY + 90, { size: 21, weight: 600, font: SANS, color: GREY, align: 'left' });

  f.line(x, rx + 20, bodyY + 116, rx + rw - 20, bodyY + 116, 'rgba(90, 120, 152, 0.35)', 1);
  f.mono(x, 'KEY STRENGTHS', rx + 20, bodyY + 142, { size: 17, weight: 700, color: SKY });

  const highlights = [
    ['准交保障', '96 vs 60'],
    ['耐候寿命', '94 vs 62'],
    ['定制灵活', '88 vs 48'],
  ];
  highlights.forEach(([k, v], i) => {
    const hy = bodyY + 184 + i * 58;
    const hu = easeOut(t, overlayAt + 0.35 + i * 0.22, overlayAt + 0.75 + i * 0.22);
    f.tx(x, k, rx + 20, hy, { size: 23, weight: 700, font: SANS, color: WHITE, align: 'left', a: hu });
    f.mono(x, v, rx + rw - 20, hy, { size: 22, weight: 800, color: CYAN, align: 'right', a: hu });
  });

  x.restore();
}

// ============================================================================
// 5. WATERFALL CHART — Breaking Down Why You Cost +10%
// ============================================================================
export function waterfallChart(f, x, t, { at = 94.5, stepTimes = [97.4, 98.8, 100.0, 101.6], outAt = 104.6, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '03 · 讲清变化',
    title: '报价拆解瀑布图 · 为什么比同行贵 10%？',
    sub: 'WATERFALL CHART  ·  TRANSPARENT +10% VALUE BREAKDOWN (USD)',
    demo: '示例数据 · DEMO',
  });

  // Map price 88..113 to plot area so the +4.5 / +3.2 / +2.3 steps look dramatic and razor-clear
  const plotLeft = X0 + 56, plotRight = X0 + W_GRID - 34;
  const plotTop = bodyY + 34, plotBot = bodyY + 312;
  const vMin = 88, vMax = 113;
  const yOf = (v) => plotBot - ((v - vMin) / (vMax - vMin)) * (plotBot - plotTop);

  const bars = [
    { label: '同行基价', en: 'Base', from: 88, to: 100, valTxt: '$100', kind: 'base', t0: at + 0.2 },
    { label: '核心材料', en: 'Material', from: 100, to: 104.5, valTxt: '+$4.5', kind: 'add', t0: stepTimes[0] },
    { label: '检测工序', en: 'QC Test', from: 104.5, to: 107.7, valTxt: '+$3.2', kind: 'add', t0: stepTimes[1] },
    { label: '包装保护', en: 'Packing', from: 107.7, to: 110.0, valTxt: '+$2.3', kind: 'add', t0: stepTimes[2] },
    { label: '最终报价', en: 'Total', from: 88, to: 110.0, valTxt: '$110', kind: 'total', t0: stepTimes[3] },
  ];

  x.save();
  x.globalAlpha = a;

  // Horizontal grid lines
  [90, 95, 100, 105, 110].forEach((v) => {
    const yy = yOf(v);
    f.line(x, plotLeft, yy, plotRight, yy, v === 100 ? 'rgba(158, 178, 199, 0.35)' : 'rgba(90, 120, 152, 0.16)', 1);
    f.mono(x, `$${v}`, plotLeft - 10, yy, { size: 17, color: MUTED, align: 'right' });
  });

  const colSpan = (plotRight - plotLeft) / bars.length;
  const bw = 112;

  bars.forEach((b, i) => {
    const cx = plotLeft + colSpan * (i + 0.5);
    const bx = cx - bw / 2;
    const u = easeOut(t, b.t0, b.t0 + 0.55);
    if (u <= 0) return;

    const yStart = yOf(b.from);
    const yEnd = yOf(b.to);
    const curY = yStart + (yEnd - yStart) * u;
    const h = Math.abs(yStart - curY);

    // Connector dashed line from previous bar top
    if (i > 0) {
      const prevCx = plotLeft + colSpan * (i - 0.5);
      const yConn = yOf(bars[i - 1].to);
      x.save();
      x.strokeStyle = 'rgba(79, 179, 255, 0.5)';
      x.lineWidth = 1.5;
      x.setLineDash([5, 4]);
      x.beginPath();
      x.moveTo(prevCx + bw / 2, yConn);
      x.lineTo(bx, yConn);
      x.stroke();
      x.setLineDash([]);
      x.restore();
    }

    // Bar body
    x.save();
    if (b.kind === 'base') {
      x.fillStyle = 'rgba(92, 114, 140, 0.72)';
      x.fillRect(bx, curY, bw, h);
      x.strokeStyle = '#9bb0c6';
    } else if (b.kind === 'add') {
      const g = x.createLinearGradient(bx, curY, bx, yStart);
      g.addColorStop(0, CYAN);
      g.addColorStop(1, BLUE);
      x.fillStyle = g;
      x.shadowColor = 'rgba(0, 145, 255, 0.55)';
      x.shadowBlur = 14;
      x.fillRect(bx, curY, bw, h);
      x.strokeStyle = '#a3e8ff';
    } else {
      const g = x.createLinearGradient(bx, curY, bx, yStart);
      g.addColorStop(0, '#0091ff');
      g.addColorStop(1, '#083a70');
      x.fillStyle = g;
      x.fillRect(bx, curY, bw, h);
      x.strokeStyle = CYAN;
    }
    x.lineWidth = 1.8;
    x.strokeRect(bx, curY, bw, h);
    x.restore();

    // Value callout on top
    f.mono(x, b.valTxt, cx, curY - 18, {
      size: 24, weight: 800, color: b.kind === 'add' ? CYAN : WHITE, align: 'center', a: u,
    });
    // Bottom axis labels
    f.tx(x, b.label, cx, plotBot + 28, { size: 22, weight: 800, font: SANS, color: WHITE, align: 'center' });
    f.mono(x, b.en, cx, plotBot + 54, { size: 16, color: GREY, align: 'center' });
  });

  // Final value tag
  const uFin = easeOut(t, stepTimes[3] + 0.3, stepTimes[3] + 0.7);
  if (uFin > 0) {
    const cx = plotLeft + colSpan * 4.5;
    x.fillStyle = `rgba(56, 217, 245, ${0.18 * uFin})`;
    x.fillRect(cx - 64, yOf(110) - 66, 128, 30);
    x.strokeStyle = `rgba(56, 217, 245, ${0.85 * uFin})`;
    x.lineWidth = 1.2;
    x.strokeRect(cx - 64, yOf(110) - 66, 128, 30);
    f.mono(x, '+10% 透明', cx, yOf(110) - 51, { size: 17, weight: 800, color: CYAN, align: 'center', a: uFin });
  }
  x.restore();
}

// ============================================================================
// 6. EVENT LINE CHART — Turning Points with Animated Event Callouts
// ============================================================================
export function eventLineChart(f, x, t, { at = 104.6, drawEnd = 109.8, outAt = 111.7, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '03 · 讲清变化',
    title: '事件折线图 · 拐点直接弹出当年干了什么',
    sub: 'EVENT LINE CHART  ·  FACTORY UPGRADE & MARGIN TRAJECTORY',
    demo: '示例数据 · DEMO',
  });

  const pts = [
    { yr: '2021', v: 24 },
    { yr: '2022', v: 28 },
    { yr: '2023', v: 36, evTitle: '2023 拐点', evSub: '上线英文参数可视化' },
    { yr: '2024', v: 61 },
    { yr: '2025', v: 78, evTitle: '2025 跃升', evSub: '切入欧美高溢价定制单' },
    { yr: '2026', v: 94 },
  ];

  const left = X0 + 58, right = X0 + W_GRID - 44;
  const topY = bodyY + 56, botY = bodyY + 324;
  const xOf = (i) => left + (i / (pts.length - 1)) * (right - left);
  const yOf = (v) => botY - (v / 100) * (botY - topY);

  const prog = easeInOut(t, at + 0.4, drawEnd);

  x.save();
  x.globalAlpha = a;

  // Grid lines & labels
  [25, 50, 75, 100].forEach((v) => {
    const yy = yOf(v);
    f.line(x, left, yy, right, yy, 'rgba(90, 120, 152, 0.18)', 1);
    f.mono(x, `${v}`, left - 12, yy, { size: 17, color: MUTED, align: 'right' });
  });
  pts.forEach((p, i) => {
    f.mono(x, p.yr, xOf(i), botY + 26, { size: 19, weight: 600, color: GREY, align: 'center' });
  });

  // Compute interpolated polyline up to `prog`
  const maxSeg = prog * (pts.length - 1);
  const coords = [];
  for (let i = 0; i < pts.length; i++) {
    if (i <= maxSeg) {
      coords.push([xOf(i), yOf(pts[i].v)]);
    } else {
      const prev = i - 1;
      const frac = clamp01(maxSeg - prev);
      if (frac > 0 && prev >= 0) {
        coords.push([
          xOf(prev) + (xOf(i) - xOf(prev)) * frac,
          yOf(pts[prev].v) + (yOf(pts[i].v) - yOf(pts[prev].v)) * frac,
        ]);
      }
      break;
    }
  }

  if (coords.length >= 2) {
    // Area gradient under curve
    x.save();
    x.beginPath();
    x.moveTo(coords[0][0], botY);
    coords.forEach(([px, py]) => x.lineTo(px, py));
    x.lineTo(coords[coords.length - 1][0], botY);
    x.closePath();
    const ag = x.createLinearGradient(0, topY, 0, botY);
    ag.addColorStop(0, 'rgba(0, 145, 255, 0.34)');
    ag.addColorStop(1, 'rgba(0, 145, 255, 0.01)');
    x.fillStyle = ag;
    x.fill();

    // Glowing line
    x.beginPath();
    coords.forEach(([px, py], idx) => (idx === 0 ? x.moveTo(px, py) : x.lineTo(px, py)));
    x.strokeStyle = CYAN;
    x.lineWidth = 4.5;
    x.shadowColor = BLUE;
    x.shadowBlur = 16;
    x.stroke();
    x.restore();
  }

  // Turning point callout cards when curve reaches them
  pts.forEach((p, i) => {
    if (!p.evTitle) return;
    const hitFrac = i / (pts.length - 1);
    const uCard = easeOutBack(prog, hitFrac - 0.02, hitFrac + 0.14);
    if (uCard <= 0) return;

    const px = xOf(i), py = yOf(p.v);
    // Double ring on node
    x.save();
    x.strokeStyle = CYAN;
    x.lineWidth = 2.5;
    x.beginPath(); x.arc(px, py, 12, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#ffffff';
    x.beginPath(); x.arc(px, py, 5, 0, Math.PI * 2); x.fill();

    // Vertical callout leader + card
    const cardW = 248, cardH = 74;
    const cardY = i === 2 ? py - 122 : py - 104;
    const cardX = Math.max(left + 6, Math.min(right - cardW - 6, px - cardW / 2));
    f.line(x, px, py - 12, px, cardY + cardH, SKY, 2, clamp01(uCard));

    x.globalAlpha = a * clamp01(uCard);
    x.fillStyle = 'rgba(8, 22, 42, 0.96)';
    x.fillRect(cardX, cardY, cardW, cardH);
    x.fillStyle = CYAN;
    x.fillRect(cardX, cardY, 4, cardH);
    x.strokeStyle = 'rgba(79, 179, 255, 0.72)';
    x.lineWidth = 1.4;
    x.strokeRect(cardX, cardY, cardW, cardH);
    f.mono(x, p.evTitle, cardX + 16, cardY + 24, { size: 18, weight: 800, color: CYAN });
    f.tx(x, p.evSub, cardX + 16, cardY + 52, { size: 20, weight: 700, font: SANS, color: WHITE, align: 'left' });
    x.restore();
  });

  x.restore();
}

// ============================================================================
// 7. WAFFLE CHART (10x10 Grid) — Turning Abstract 38% Into 38 / 100 Cells
// ============================================================================
export function waffleChart(f, x, t, { at = 117.0, lightAt = 122.4, outAt = 127.6, target = 38, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '04 · 换个尺度',
    title: '10×10 百格图 · 把抽象比例变直观画面',
    sub: 'WAFFLE MATRIX  ·  38% TURNED INTO 38 OUT OF 100 CELLS',
    demo: '示例数据 · DEMO',
  });

  const uLight = easeOut(t, lightAt, lightAt + 1.55);
  const litFloat = target * uLight;
  const litCount = Math.round(litFloat);

  const cell = 29, gap = 7;
  const gx0 = X0 + 44, gy0 = bodyY + 22;

  x.save();
  x.globalAlpha = a;

  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10);
    const c = i % 10;
    const cx = gx0 + c * (cell + gap);
    const cy = gy0 + r * (cell + gap);
    const cellProg = clamp01(litFloat - i);

    if (cellProg > 0) {
      x.save();
      const sc = 0.72 + 0.28 * cellProg;
      x.translate(cx + cell / 2, cy + cell / 2);
      x.scale(sc, sc);
      x.fillStyle = i % 10 === 9 || i === target - 1 ? CYAN : BLUE;
      x.shadowColor = 'rgba(0, 145, 255, 0.55)';
      x.shadowBlur = 10;
      x.fillRect(-cell / 2, -cell / 2, cell, cell);
      x.restore();
    } else {
      x.fillStyle = 'rgba(34, 49, 68, 0.85)';
      x.fillRect(cx, cy, cell, cell);
      x.strokeStyle = 'rgba(100, 130, 165, 0.2)';
      x.lineWidth = 1;
      x.strokeRect(cx, cy, cell, cell);
    }
  }

  // Right side dramatic numeric scale contrast
  const rx = X0 + 448, rw = 456;
  x.fillStyle = 'rgba(11, 20, 34, 0.85)';
  x.fillRect(rx, gy0, rw, 353);
  x.strokeStyle = 'rgba(79, 179, 255, 0.34)';
  x.lineWidth = 1.4;
  x.strokeRect(rx, gy0, rw, 353);

  f.mono(x, 'ABSTRACT NUMBER  vs  TANGIBLE SCALE', rx + rw / 2, gy0 + 34, { size: 17, weight: 700, color: GREY, align: 'center' });

  // Top struck abstract "38%" once cells light up
  const uAbs = clamp01(uLight * 2);
  f.mono(x, '抽象说法：38%', rx + rw / 2, gy0 + 82, { size: 26, weight: 700, color: uAbs > 0.2 ? '#7b8fa6' : WHITE, align: 'center' });
  if (uAbs > 0.15) {
    f.line(x, rx + 112, gy0 + 82, rx + 112 + 232 * uAbs, gy0 + 82, RED, 3.5);
  }

  f.line(x, rx + 34, gy0 + 120, rx + rw - 34, gy0 + 120, 'rgba(79, 179, 255, 0.3)', 1.2);

  // Big counter
  f.mono(x, `${String(litCount).padStart(2, '0')}`, rx + rw / 2 - 58, gy0 + 206, {
    size: 98, weight: 800, color: CYAN, align: 'center', shadow: 'rgba(0,145,255,0.55)', blur: 20,
  });
  f.mono(x, '/ 100', rx + rw / 2 + 86, gy0 + 224, { size: 40, weight: 700, color: '#8ca5be', align: 'center' });
  f.tx(x, '100 个格子里点亮 38 个', rx + rw / 2, gy0 + 298, { size: 28, weight: 800, font: SANS, color: WHITE, align: 'center' });
  f.mono(x, 'VISUAL IMPACT IN 1 SECOND', rx + rw / 2, gy0 + 330, { size: 17, weight: 600, color: SKY, align: 'center' });

  x.restore();
}

// ============================================================================
// 8. BUBBLE AREA CHART — True-Area Scale Contrast (8,000 vs 38,000)
// ============================================================================
export function bubbleChart(f, x, t, { at = 127.6, bigAt = 131.6, outAt = 138.0, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '04 · 换个尺度',
    title: '气泡面积对比图 · 悬殊体量一眼就懂',
    sub: 'TRUE-AREA BUBBLE · RADIUS ∝ √N (1:4.75)',
    demo: '示例数据 · DEMO',
  });

  // Area ratio 8,000 : 38,000 -> radius ratio 1 : sqrt(4.75) = 1 : 2.18
  const rSmall = 68;
  const rBig = Math.round(rSmall * Math.sqrt(38000 / 8000)); // 148px
  const cx1 = X0 + 215, cy1 = bodyY + 188;
  const cx2 = X0 + 640, cy2 = bodyY + 188;

  const uS = easeOutBack(t, at + 0.55, at + 1.35);
  const uB = easeOutBack(t, bigAt, bigAt + 1.05);
  const uRatio = easeOut(t, bigAt + 0.9, bigAt + 1.45);

  x.save();
  x.globalAlpha = a;

  // Baseline measurement grid
  f.line(x, X0 + 36, cy1, X0 + W_GRID - 36, cy1, 'rgba(90, 120, 152, 0.22)', 1);

  // Small Bubble: 8,000 Factories
  if (uS > 0) {
    const r = Math.max(1, rSmall * uS);
    x.save();
    const g1 = x.createRadialGradient(cx1 - r * 0.25, cy1 - r * 0.25, 4, cx1, cy1, r);
    g1.addColorStop(0, '#5a88b8');
    g1.addColorStop(1, 'rgba(30, 56, 86, 0.88)');
    x.fillStyle = g1;
    x.beginPath(); x.arc(cx1, cy1, r, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#8ec5f8';
    x.lineWidth = 2.5;
    x.stroke();
    x.restore();

    f.mono(x, '8,000', cx1, cy1 - 10, { size: 30, weight: 800, color: WHITE, align: 'center', a: clamp01(uS) });
    f.tx(x, '源头工厂', cx1, cy1 + 24, { size: 21, weight: 700, font: SANS, color: '#cce2f7', align: 'center', a: clamp01(uS) });
    f.mono(x, 'FACTORIES', cx1, cy1 + rSmall + 28, { size: 17, weight: 600, color: GREY, align: 'center', a: clamp01(uS) });
  }

  // Big Bubble: 38,000 Traders
  if (uB > 0) {
    const r = Math.max(1, rBig * uB);
    x.save();
    const g2 = x.createRadialGradient(cx2 - r * 0.25, cy2 - r * 0.25, 8, cx2, cy2, r);
    g2.addColorStop(0, 'rgba(56, 217, 245, 0.92)');
    g2.addColorStop(0.55, 'rgba(0, 145, 255, 0.82)');
    g2.addColorStop(1, 'rgba(6, 48, 98, 0.92)');
    x.fillStyle = g2;
    x.shadowColor = 'rgba(0, 145, 255, 0.65)';
    x.shadowBlur = 28;
    x.beginPath(); x.arc(cx2, cy2, r, 0, Math.PI * 2); x.fill();
    x.strokeStyle = CYAN;
    x.lineWidth = 3;
    x.stroke();
    x.restore();

    f.mono(x, '38,000', cx2, cy2 - 14, { size: 52, weight: 800, color: WHITE, align: 'center', a: clamp01(uB) });
    f.tx(x, '贸易商群体', cx2, cy2 + 34, { size: 28, weight: 800, font: SANS, color: '#e6f6ff', align: 'center', a: clamp01(uB) });
    f.mono(x, 'TRADING COMPANIES', cx2, cy2 + 66, { size: 17, weight: 600, color: '#b4e7ff', align: 'center', a: clamp01(uB) });
  }

  // Connecting ratio callout between bubbles
  if (uRatio > 0) {
    const mx = (cx1 + rSmall + cx2 - rBig) / 2;
    f.line(x, cx1 + rSmall + 8, cy1, cx2 - rBig - 8, cy1, CYAN, 2, uRatio);
    const bw = 152, bh = 54;
    x.fillStyle = `rgba(6, 24, 46, ${0.95 * uRatio})`;
    x.fillRect(mx - bw / 2, cy1 - bh / 2, bw, bh);
    x.strokeStyle = `rgba(56, 217, 245, ${0.9 * uRatio})`;
    x.lineWidth = 1.6;
    x.strokeRect(mx - bw / 2, cy1 - bh / 2, bw, bh);
    f.mono(x, '4.75 ×', mx, cy1 - 8, { size: 26, weight: 800, color: CYAN, align: 'center', a: uRatio });
    f.mono(x, 'AREA RATIO', mx, cy1 + 15, { size: 14, weight: 600, color: GREY, align: 'center', a: uRatio });
  }

  x.restore();
}

// ============================================================================
// 9. CODE-DRIVEN MOTION WORKBENCH — Live Code Console + 4x2 Animated Chart Grid
// ============================================================================
export function motionWorkbench(f, x, t, { at = 143.0, outAt = 160.2, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.5);
  const uOut = 1 - easeInOut(t, outAt - 0.4, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: 'EVENBETTER ENGINE',
    title: 'AI 代码剪辑系统 · 8 图模块库',
    sub: 'CODE-DRIVEN MOTION SYSTEM  ·  8 REUSABLE DATA MODULES LIVE',
    demo: '系统实运行 · LIVE',
  });

  const dt = Math.max(0, t - at);
  const cyc = (dt * 0.45) % 1;
  const activeTile = Math.floor((dt * 0.85) % 8);

  x.save();
  x.globalAlpha = a;

  // --- LEFT: Live Code Console (w=318) ---
  const lx = X0 + 24, ly = bodyY + 10, lw = 316, lh = 382;
  x.fillStyle = 'rgba(4, 8, 14, 0.96)';
  x.fillRect(lx, ly, lw, lh);
  x.strokeStyle = 'rgba(79, 179, 255, 0.38)';
  x.lineWidth = 1.3;
  x.strokeRect(lx, ly, lw, lh);

  // Console top bar
  x.fillStyle = 'rgba(18, 30, 48, 0.92)';
  x.fillRect(lx, ly, lw, 30);
  f.mono(x, 'engine/charts.js', lx + 14, ly + 15, { size: 15, weight: 700, color: SKY });
  f.mono(x, 'LIVE', lx + lw - 14, ly + 15, { size: 14, weight: 800, color: '#39e58c', align: 'right' });

  const codeLines = [
    'import * as C from "./charts";',
    '',
    'C.bullet({ std:85, val:98.2 });',
    'C.dumbbell({ d:"-40% Lead" });',
    'C.donut({ focus: "EU 46%" });',
    'C.radar({ axes: 5, ours:94 });',
    'C.waterfall({ add:"+10%" });',
    'C.eventLine({ peaks:[23,25] });',
    'C.waffle({ lit:38, n:100 });',
    'C.bubble({ r: "1 : 4.75x" });',
    '',
    '// render: 1080x1920 @30fps',
    'engine.export({ sync:"ASR" });',
  ];

  codeLines.forEach((ln, idx) => {
    const yy = ly + 50 + idx * 24;
    const isHL = idx === activeTile + 2;
    if (isHL) {
      x.fillStyle = 'rgba(0, 145, 255, 0.22)';
      x.fillRect(lx + 4, yy - 11, lw - 8, 22);
      x.fillStyle = CYAN;
      x.fillRect(lx + 4, yy - 11, 3, 22);
    }
    const color = isHL ? '#ffffff' : ln.startsWith('//') ? '#57738f' : ln.startsWith('import') ? '#6aa6e8' : '#96b4d2';
    f.mono(x, ln, lx + 14, yy, { size: 14.5, weight: isHL ? 700 : 500, color });
  });

  // Footer status in console
  x.fillStyle = 'rgba(0, 145, 255, 0.14)';
  x.fillRect(lx + 10, ly + lh - 34, lw - 20, 24);
  f.mono(x, '8 MODULES ACTIVE · 30FPS', lx + lw / 2, ly + lh - 22, { size: 14, weight: 700, color: CYAN, align: 'center' });

  // --- RIGHT: 4x2 Synchronized Live Mini-Charts Wall (w=560) ---
  const rx = lx + lw + 16, ry = ly;
  const cols = 4, rows = 2, gapX = 10, gapY = 12;
  const tw = (560 - gapX * 3) / 4; // 132.5
  const th = (lh - gapY) / 2;      // 185

  const tiles = [
    { name: '01 目标线', type: 'bullet' },
    { name: '02 哑铃图', type: 'dumbbell' },
    { name: '03 环形图', type: 'donut' },
    { name: '04 雷达图', type: 'radar' },
    { name: '05 瀑布图', type: 'waterfall' },
    { name: '06 折线图', type: 'line' },
    { name: '07 百格图', type: 'waffle' },
    { name: '08 气泡图', type: 'bubble' },
  ];

  tiles.forEach((tl, idx) => {
    const col = idx % cols, row = Math.floor(idx / cols);
    const tx = rx + col * (tw + gapX);
    const ty = ry + row * (th + gapY);
    const uTile = easeOut(t, at + 0.25 + idx * 0.1, at + 0.65 + idx * 0.1);
    const isAct = idx === activeTile;

    x.save();
    x.globalAlpha = a * uTile;
    x.fillStyle = isAct ? 'rgba(10, 28, 52, 0.96)' : 'rgba(10, 17, 28, 0.92)';
    x.fillRect(tx, ty, tw, th);
    x.strokeStyle = isAct ? CYAN : 'rgba(79, 179, 255, 0.3)';
    x.lineWidth = isAct ? 2 : 1;
    x.strokeRect(tx, ty, tw, th);

    // Draw live animated mini-chart inside (tx+12..tx+tw-12, ty+18..ty+th-40)
    const mx = tx + 14, my = ty + 20, mw = tw - 28, mh = th - 64;
    const wave = 0.55 + 0.45 * Math.sin(dt * 2.2 + idx * 0.8);

    if (tl.type === 'bullet') {
      [0.72, 0.92, 0.84].forEach((v, k) => {
        const yk = my + 18 + k * 34;
        x.fillStyle = '#1b2d42'; x.fillRect(mx, yk, mw, 14);
        x.fillStyle = k === 1 ? CYAN : BLUE; x.fillRect(mx, yk + 2, mw * v * (0.7 + 0.3 * wave), 10);
      });
      f.line(x, mx + mw * 0.65, my + 8, mx + mw * 0.65, my + mh - 6, '#ffcf6e', 2);
    } else if (tl.type === 'dumbbell') {
      [[0.2, 0.82], [0.78, 0.24], [0.3, 0.9]].forEach(([a1, a2], k) => {
        const yk = my + 24 + k * 34;
        const p1 = mx + mw * a1, p2 = mx + mw * (a1 + (a2 - a1) * (0.65 + 0.35 * wave));
        f.line(x, p1, yk, p2, yk, SKY, 4);
        x.fillStyle = '#8fa3b8'; x.beginPath(); x.arc(p1, yk, 5, 0, Math.PI * 2); x.fill();
        x.fillStyle = CYAN; x.beginPath(); x.arc(p2, yk, 6, 0, Math.PI * 2); x.fill();
      });
    } else if (tl.type === 'donut') {
      const dcx = mx + mw / 2, dcy = my + mh / 2, r = 36;
      const rot = dt * 0.6;
      [[0, 2.7, BLUE], [2.85, 4.4, CYAN], [4.55, 6.1, '#4b6b8e']].forEach(([s0, s1, colr]) => {
        x.strokeStyle = colr; x.lineWidth = 13;
        x.beginPath(); x.arc(dcx, dcy, r, s0 + rot, s1 + rot); x.stroke();
      });
    } else if (tl.type === 'radar') {
      const rcx = mx + mw / 2, rcy = my + mh / 2, r = 40;
      x.strokeStyle = 'rgba(110,145,180,0.35)'; x.lineWidth = 1;
      x.beginPath();
      for (let k = 0; k < 5; k++) {
        const ang = -Math.PI / 2 + (k * Math.PI * 2) / 5;
        const px = rcx + Math.cos(ang) * r, py = rcy + Math.sin(ang) * r;
        k === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
      }
      x.closePath(); x.stroke();
      x.fillStyle = 'rgba(0,145,255,0.38)'; x.strokeStyle = CYAN; x.lineWidth = 2;
      x.beginPath();
      [0.92, 0.85, 0.95, 0.8, 0.78].forEach((v, k) => {
        const ang = -Math.PI / 2 + (k * Math.PI * 2) / 5;
        const sc = v * (0.75 + 0.25 * wave);
        const px = rcx + Math.cos(ang) * r * sc, py = rcy + Math.sin(ang) * r * sc;
        k === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
      });
      x.closePath(); x.fill(); x.stroke();
    } else if (tl.type === 'waterfall') {
      const vals = [[0, 0.5, '#667e99'], [0.5, 0.7, BLUE], [0.7, 0.86, CYAN], [0.86, 1, CYAN]];
      vals.forEach(([f0, f1, colr], k) => {
        const bx = mx + k * (mw / 4) + 3, bw = mw / 4 - 6;
        const y0 = my + mh - f0 * mh, y1 = my + mh - f1 * mh * (0.75 + 0.25 * wave);
        x.fillStyle = colr; x.fillRect(bx, y1, bw, Math.max(4, y0 - y1));
      });
    } else if (tl.type === 'line') {
      const ys = [0.82, 0.76, 0.62, 0.36, 0.14];
      x.strokeStyle = CYAN; x.lineWidth = 2.5;
      x.beginPath();
      ys.forEach((yv, k) => {
        const px = mx + (k / 4) * mw, py = my + yv * mh;
        k === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
      });
      x.stroke();
      [2, 4].forEach((k) => {
        const px = mx + (k / 4) * mw, py = my + ys[k] * mh;
        x.fillStyle = '#fff'; x.beginPath(); x.arc(px, py, 4, 0, Math.PI * 2); x.fill();
      });
    } else if (tl.type === 'waffle') {
      const lit = Math.floor(24 + 18 * wave);
      for (let k = 0; k < 64; k++) {
        const r = Math.floor(k / 8), c = k % 8;
        x.fillStyle = k < lit ? (k === lit - 1 ? CYAN : BLUE) : '#1d2f45';
        x.fillRect(mx + 6 + c * 12, my + 12 + r * 12, 9, 9);
      }
    } else if (tl.type === 'bubble') {
      const r1 = 15 * (0.9 + 0.1 * wave), r2 = 34 * (0.9 + 0.1 * wave);
      x.fillStyle = '#476f99'; x.beginPath(); x.arc(mx + 22, my + mh / 2, r1, 0, Math.PI * 2); x.fill();
      x.fillStyle = BLUE; x.beginPath(); x.arc(mx + 70, my + mh / 2, r2, 0, Math.PI * 2); x.fill();
      x.strokeStyle = CYAN; x.lineWidth = 1.8; x.stroke();
    }

    // Tile footer title
    f.tx(x, tl.name, tx + tw / 2, ty + th - 20, {
      size: 19, weight: 700, font: SANS, color: isAct ? CYAN : '#cde0f2', align: 'center',
    });
    x.restore();
  });

  x.restore();
}
