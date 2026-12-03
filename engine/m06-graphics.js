// Reusable Canvas graphics for vertical 1080x1920 editorial layouts (quality-v2 grid: x=72..1008, w=936).
// Pass the Film helper, 2D canvas context, source time `t`, and text/timing options.
const GRID_X0 = 72;
const GRID_W = 936;
const CX = 540;
const GUTTER = 24;
const COL_W = (GRID_W - GUTTER) / 2; // 456

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t, a, b) => {
  const u = clamp01((t - a) / Math.max(0.001, b - a));
  return u * u * (3 - 2 * u);
};

// 1. Opening / callback reversal split card (red crossed-out "before" vs glowing blue "after").
export function reversal(
  f,
  x,
  t,
  {
    at = 0.3,
    leftAt = null,
    strikeAt = null,
    beamAt = null,
    rightAt = null,
    top = 284,
    height = 336,
    pulseAt = 4.2,
    instant = false,
    leftTag = '09 月  ·  SEP',
    leftTitle = '封 禁',
    leftStrike = '下单',
    leftEn = 'ORDERING BLOCKED',
    rightTag = '11 月  ·  NOV',
    rightTitle = '传出谈判',
    rightSub = '探讨解封 · 尚无定论',
    rightEn = 'TALKS REPORTED · UNDECIDED',
  } = {},
) {
  const tL = leftAt ?? at;
  const tS = strikeAt ?? (instant ? at + 0.15 : at + 0.35);
  const tB = beamAt ?? (instant ? at + 0.2 : at + 0.95);
  const tR = rightAt ?? (instant ? at + 0.25 : at + 1.25);
  const uLeft = ease(t, tL, tL + (instant ? 0.35 : 0.42));
  const uStrike = ease(t, tS, tS + 0.35);
  const uBeam = ease(t, tB, tB + 0.45);
  const uRight = ease(t, tR, tR + (instant ? 0.4 : 0.6));
  const pulse = pulseAt != null ? Math.sin(clamp01((t - pulseAt) / 0.8) * Math.PI) : 0;
  if (uLeft <= 0) return;

  const lx = GRID_X0;
  const rx = GRID_X0 + COL_W + GUTTER;
  const lcx = lx + COL_W / 2;
  const rcx = rx + COL_W / 2;
  const midY = top + height / 2;

  x.save();

  // --- Left Panel: September Blocked (crimson/slate) ---
  x.save();
  x.globalAlpha = uLeft;
  const lSlide = (1 - uLeft) * -18;
  x.translate(lSlide, 0);

  x.fillStyle = 'rgba(18, 10, 14, 0.91)';
  x.fillRect(lx, top, COL_W, height);
  // Subtle crimson wash from top
  const rg = x.createLinearGradient(lx, top, lx, top + height);
  rg.addColorStop(0, 'rgba(229, 72, 77, 0.16)');
  rg.addColorStop(1, 'rgba(229, 72, 77, 0.02)');
  x.fillStyle = rg;
  x.fillRect(lx, top, COL_W, height);

  // Top crimson bar + fine border
  x.fillStyle = '#e5484d';
  x.fillRect(lx, top, COL_W, 4);
  x.strokeStyle = 'rgba(229, 72, 77, 0.48)';
  x.lineWidth = 1.5;
  x.strokeRect(lx + 0.75, top + 0.75, COL_W - 1.5, height - 1.5);

  f.mono(x, leftTag, lcx, top + 40, { size: 24, weight: 700, color: '#ff8a8f', align: 'center', ls: 2 });
  f.tx(x, leftTitle, lcx, top + 114, { size: 70, color: '#f3f5f8', ls: 6 });

  // Struck-through stamp box (auto-widens for 3+ char labels like 卖概念 / 拼降价)
  const bw = Math.max(224, leftStrike.length * 52 + 104), bh = 66, bx = lcx - bw / 2, by = top + 178;
  x.fillStyle = 'rgba(229, 72, 77, 0.08)';
  x.fillRect(bx, by, bw, bh);
  x.strokeStyle = 'rgba(229, 72, 77, 0.55)';
  x.lineWidth = 1.5;
  x.strokeRect(bx, by, bw, bh);
  f.tx(x, leftStrike, lcx - 18, by + bh / 2 + 1, { size: 42, color: '#b4beca', ls: leftStrike.length >= 3 ? 3 : 6 });
  f.mono(x, '✕', bx + bw - 30, by + bh / 2 + 1, { size: 28, weight: 800, color: '#ff646b', align: 'center', a: uStrike });

  // Animated crimson strike-through slashing across stamp text
  if (uStrike > 0) {
    const sx0 = bx + 20, sx1 = bx + bw - 54;
    x.save();
    x.strokeStyle = '#e5484d';
    x.lineWidth = 7;
    x.lineCap = 'butt';
    x.shadowColor = 'rgba(229, 72, 77, 0.75)';
    x.shadowBlur = 14;
    x.beginPath();
    x.moveTo(sx0, by + bh / 2 + 10);
    x.lineTo(sx0 + (sx1 - sx0) * uStrike, by + bh / 2 + 10 - 20 * uStrike);
    x.stroke();
    x.restore();
  }

  f.mono(x, leftEn, lcx, top + height - 36, { size: 21, weight: 600, color: '#e6989c', align: 'center', ls: 1 });
  x.restore();

  // --- Right Panel: November Talks Reported (brand blue) ---
  if (uRight > 0) {
    x.save();
    x.globalAlpha = uRight;
    const rSlide = (1 - uRight) * 18;
    x.translate(rSlide, 0);

    x.fillStyle = 'rgba(6, 17, 32, 0.94)';
    x.fillRect(rx, top, COL_W, height);
    const bg = x.createLinearGradient(rx, top, rx, top + height);
    bg.addColorStop(0, `rgba(0, 145, 255, ${0.24 + pulse * 0.14})`);
    bg.addColorStop(1, 'rgba(0, 145, 255, 0.04)');
    x.fillStyle = bg;
    x.fillRect(rx, top, COL_W, height);

    // Top brand-blue bar + glowing border
    x.fillStyle = '#0091ff';
    x.fillRect(rx, top, COL_W, 4);
    x.strokeStyle = `rgba(79, 179, 255, ${0.72 + pulse * 0.25})`;
    x.lineWidth = 2;
    x.strokeRect(rx + 1, top + 1, COL_W - 2, height - 2);

    f.mono(x, rightTag, rcx, top + 40, { size: 24, weight: 700, color: '#7cc8ff', align: 'center', ls: 2 });
    f.tx(x, rightTitle, rcx, top + 114, {
      size: 68,
      color: '#4fb3ff',
      ls: 3,
      shadow: 'rgba(0, 145, 255, 0.55)',
      blur: 20 + pulse * 14,
    });

    // Crisp rectilinear status strip (fact-safe: no "已解封")
    const sw = 356, sh = 62, sx = rcx - sw / 2, sy = top + 180;
    x.fillStyle = `rgba(0, 145, 255, ${0.16 + pulse * 0.1})`;
    x.fillRect(sx, sy, sw, sh);
    x.strokeStyle = 'rgba(79, 179, 255, 0.65)';
    x.lineWidth = 1.5;
    x.strokeRect(sx, sy, sw, sh);
    f.tx(x, rightSub, rcx, sy + sh / 2 + 1, {
      font: '"Noto Sans SC"',
      weight: 700,
      size: 28,
      color: '#eef6ff',
      ls: 1,
    });

    f.mono(x, rightEn, rcx, top + height - 36, { size: 20, weight: 600, color: '#9cd2ff', align: 'center', ls: 0.6 });
    x.restore();
  }

  // --- Center Reversal Pivot ---
  if (uBeam > 0) {
    x.save();
    const beamY = midY - 12;
    const ps = 64;
    const sc = 0.8 + 0.2 * uBeam;
    x.globalAlpha = uBeam;
    x.translate(CX, beamY);
    x.scale(sc, sc);
    x.fillStyle = '#061120';
    x.shadowColor = 'rgba(0, 145, 255, 0.82)';
    x.shadowBlur = 20;
    x.fillRect(-ps / 2, -ps / 2, ps, ps);
    x.shadowBlur = 0;
    x.strokeStyle = '#4fb3ff';
    x.lineWidth = 2;
    x.strokeRect(-ps / 2, -ps / 2, ps, ps);
    f.tx(x, '→', 0, 1, { font: '"Noto Sans SC"', weight: 900, size: 40, color: '#4fb3ff' });
    x.restore();
  }

  x.restore();
}

// 2. Buying Path comparison (traditional marketplace ads vs AI shopping agent bypassing ads).
export function buyingPath(
  f,
  x,
  t,
  {
    at = 48.2,
    bypassAt = 55.16,
    warehouseAt = 69.28,
    top = 284,
    height = 516,
    tag = '[ 买家下单路径  ·  SHOPPING PATH  ·  示意 ]',
    rows = [
      ['买家', '逛商城', '广告位', '下单'],
      ['买家', 'AI 购物助手', '直接下单'],
    ],
    en = [
      ['Shopper', 'Browse', 'Ad slots', 'Buy'],
      ['Shopper', 'AI shopping agent', 'Direct buy'],
    ],
  } = {},
) {
  const uIn = ease(t, at, at + 0.4);
  const uBypass = ease(t, bypassAt, bypassAt + 0.55);
  const uWh = ease(t, warehouseAt, warehouseAt + 0.5);
  const bypass = uBypass > 0.05;
  const wh = uWh > 0.25;
  if (uIn <= 0) return;

  // Container expands cleanly when Track 2 enters, avoiding an empty lower box in Track 1
  const curH = 262 + (height + 24 - 262) * uBypass;

  x.save();
  x.globalAlpha = uIn;

  // Outer aligned container (x=72..1008)
  x.fillStyle = 'rgba(8, 13, 21, 0.86)';
  x.fillRect(GRID_X0, top, GRID_W, curH);
  x.strokeStyle = 'rgba(110, 136, 168, 0.26)';
  x.lineWidth = 1.5;
  x.strokeRect(GRID_X0 + 0.75, top + 0.75, GRID_W - 1.5, curH - 1.5);
  f.brackets(x, GRID_X0, top, GRID_W, curH, '#4fb3ff', 0.75, 22);

  // Header tag
  f.mono(x, tag, GRID_X0 + 24, top + 30, { size: 22, weight: 600, color: '#a8bdd4', ls: 1 });
  f.line(x, GRID_X0 + 24, top + 52, GRID_X0 + GRID_W - 24, top + 52, 'rgba(110,136,168,0.28)', 1.5);

  const drawNode = (zh, sub, cx, cy, w, h, { stroke, fill, textCol, subCol, glow = false, dashed = false }) => {
    x.save();
    if (fill) {
      x.fillStyle = fill;
      x.fillRect(cx - w / 2, cy - h / 2, w, h);
    }
    if (glow) {
      x.shadowColor = 'rgba(0, 145, 255, 0.55)';
      x.shadowBlur = 18;
    }
    if (dashed) x.setLineDash([7, 5]);
    x.strokeStyle = stroke;
    x.lineWidth = glow ? 2.5 : 2;
    x.strokeRect(cx - w / 2, cy - h / 2, w, h);
    x.restore();

    f.tx(x, zh, cx, cy + 1, { font: '"Noto Sans SC"', weight: 800, size: w >= 300 ? 38 : 34, color: textCol });
    f.mono(x, sub, cx, cy + h / 2 + 22, { size: 21, weight: 600, color: subCol, align: 'center', ls: 0.4 });
  };

  // --- Track 1: Traditional Marketplace Path ---
  const t1LabelY = top + 80;
  const t1Y = top + 148;
  f.mono(x, '01  传统商城路径  ·  TRADITIONAL PATH', GRID_X0 + 24, t1LabelY, {
    size: 21,
    weight: 600,
    color: bypass ? '#7e8e9f' : '#c6d5e6',
    ls: 1,
  });

  // 4 nodes strictly aligned inside x = 96 .. 984 (width = 888)
  // widths: [184, 200, 200, 184], 3 gaps of 40 -> 768 + 120 = 888
  const n1W = [184, 200, 200, 184];
  const n1X = [96 + 92, 96 + 184 + 40 + 100, 96 + 184 + 40 + 200 + 40 + 100, 984 - 92]; // [188, 420, 660, 892]

  n1X.forEach((cx, i) => {
    const isAd = i === 2;
    const isMall = i === 1;
    let zh = rows[0][i];
    let sub = en[0][i];
    let w = n1W[i];
    let h = 84;
    let style = {
      stroke: '#8ea2b8',
      fill: 'rgba(20, 29, 42, 0.72)',
      textCol: '#e4ecf4',
      subCol: '#9eb2c7',
      glow: false,
      dashed: false,
    };

    if (isAd && !bypass) {
      style = {
        stroke: '#4fb3ff',
        fill: 'rgba(0, 145, 255, 0.16)',
        textCol: '#4fb3ff',
        subCol: '#8fd0ff',
        glow: true,
      };
    } else if (isAd && bypass) {
      style = {
        stroke: 'rgba(229, 72, 77, 0.65)',
        fill: 'rgba(229, 72, 77, 0.08)',
        textCol: '#7b8796',
        subCol: '#7b8796',
        dashed: true,
      };
    } else if (isMall && wh) {
      zh = '后台仓库';
      sub = 'Warehouse';
      w = 186;
      h = 76;
      style = {
        stroke: 'rgba(229, 72, 77, 0.75)',
        fill: 'rgba(229, 72, 77, 0.10)',
        textCol: '#ff9fa3',
        subCol: '#e59296',
        dashed: true,
      };
    } else if (bypass) {
      style.stroke = '#566475';
      style.textCol = '#9aa8b8';
      style.subCol = '#758496';
    }

    drawNode(zh, sub, cx, t1Y, w, h, style);

    // Strikethrough X on bypassed Ad Slots
    if (isAd && bypass) {
      x.save();
      x.globalAlpha = uBypass;
      x.strokeStyle = '#e5484d';
      x.lineWidth = 5;
      x.beginPath();
      x.moveTo(cx - w / 2 + 16, t1Y + 25);
      x.lineTo(cx + w / 2 - 16, t1Y - 25);
      x.stroke();
      x.restore();
    }

    // Arrows between nodes
    if (i < 3) {
      const ax = cx + n1W[i] / 2 + 20;
      f.tx(x, '→', ax, t1Y, {
        font: '"Noto Sans SC"',
        weight: 700,
        size: 30,
        color: bypass ? '#566475' : '#9eb2c7',
      });
    }
  });

  // --- Center Divider / Bypass Banner ---
  if (bypass) {
    const divY = top + 258;
    x.save();
    x.globalAlpha = uBypass;
    f.line(x, GRID_X0 + 24, divY, GRID_X0 + GRID_W - 24, divY, 'rgba(110,136,168,0.22)', 1.5);
    const bw = 420, bh = 40;
    x.fillStyle = '#09121f';
    x.fillRect(CX - bw / 2, divY - bh / 2, bw, bh);
    x.strokeStyle = '#e5484d';
    x.lineWidth = 1.5;
    x.strokeRect(CX - bw / 2, divY - bh / 2, bw, bh);
    f.mono(x, '绕过广告位  ·  BYPASS AD SLOTS', CX, divY + 1, {
      size: 21,
      weight: 700,
      color: '#ff8a8f',
      align: 'center',
      ls: 1,
    });
    x.restore();
  }

  // --- Track 2: AI Shopping Agent Direct Path ---
  if (bypass) {
    x.save();
    x.globalAlpha = uBypass;
    const t2LabelY = top + 306;
    const t2Y = top + 378;
    f.mono(x, '02  AI 代理直连  ·  AI SHOPPING AGENT', GRID_X0 + 24, t2LabelY, {
      size: 21,
      weight: 700,
      color: '#4fb3ff',
      ls: 1,
    });

    // 3 nodes aligned to exact same x = 96 .. 984:
    const n2 = [
      { cx: 188, w: 184, h: 86, zh: rows[1][0], sub: en[1][0], glow: false },
      { cx: 540, w: 356, h: 90, zh: rows[1][1], sub: en[1][1], glow: true },
      { cx: 892, w: 184, h: 86, zh: rows[1][2], sub: en[1][2], glow: false },
    ];

    // Connecting glowing lines (thickened when warehouse state activates)
    const lw = wh ? 7 : 4;
    x.save();
    x.strokeStyle = '#0091ff';
    x.lineWidth = lw;
    x.shadowColor = 'rgba(0, 145, 255, 0.75)';
    x.shadowBlur = wh ? 18 : 10;
    x.beginPath();
    x.moveTo(280, t2Y);
    x.lineTo(362, t2Y);
    x.moveTo(718, t2Y);
    x.lineTo(800, t2Y);
    x.stroke();
    x.restore();

    // Arrowheads
    f.tx(x, '▶', 350, t2Y + 1, { font: '"Noto Sans SC"', size: 22, color: '#4fb3ff' });
    f.tx(x, '▶', 788, t2Y + 1, { font: '"Noto Sans SC"', size: 22, color: '#4fb3ff' });

    n2.forEach((nd) => {
      drawNode(nd.zh, nd.sub, nd.cx, t2Y, nd.w, nd.h, {
        stroke: '#4fb3ff',
        fill: nd.glow ? 'rgba(0, 145, 255, 0.22)' : 'rgba(9, 24, 44, 0.9)',
        textCol: '#f3f5f8',
        subCol: '#9ad2ff',
        glow: nd.glow || wh,
      });
    });

    // Bottom status bar with generous 48px clearance below "AI shopping agent"
    if (wh) {
      const sy = top + curH - 36;
      f.line(x, GRID_X0 + 24, sy - 22, GRID_X0 + GRID_W - 24, sy - 22, 'rgba(229,72,77,0.28)', 1.5);
      f.mono(x, '平台沦为后台发货仓库  ·  REDUCED TO WAREHOUSE', CX, sy, {
        size: 21,
        weight: 700,
        color: '#ff969b',
        align: 'center',
        a: uWh,
        ls: 0.8,
      });
    }
    x.restore();
  }

  x.restore();
}

// 3. Export factory two-column comparison (left grey platform-dependent vs right glowing brand-blue direct trust).
export function trustComparison(
  f,
  x,
  t,
  {
    at = 80.36,
    rightAt = 100.22,
    rowAt = [100.22, 101.72, 110.26],
    top = 284,
    height = 516,
    titles = ['只押 B2B 平台', '自己建信任'],
    titleEn = ['B2B PLATFORMS ONLY', 'BUILD DIRECT TRUST'],
    rows = [
      ['投广告', '等分流量', '规则一变就被动'],
      ['海外社媒', '创始人 IP', '精准开发接询盘'],
    ],
    en = [
      ['Pay for ads', 'Wait for traffic', 'Exposed to rule shifts'],
      ['Global social media', 'Founder brand', 'Targeted outreach'],
    ],
  } = {},
) {
  const uIn = ease(t, at, at + 0.4);
  const uRight = ease(t, rightAt, rightAt + 0.5);
  if (uIn <= 0) return;

  const lx = GRID_X0;
  const rx = GRID_X0 + COL_W + GUTTER;
  const cols = [
    { x0: lx, cx: lx + COL_W / 2, isRight: false },
    { x0: rx, cx: rx + COL_W / 2, isRight: true },
  ];

  x.save();
  x.globalAlpha = uIn;

  cols.forEach(({ x0, cx, isRight }, c) => {
    const active = !isRight || uRight > 0.05;
    const colAlpha = isRight ? 0.32 + 0.68 * uRight : 1;

    x.save();
    x.globalAlpha = uIn * colAlpha;

    // Column backing panel
    x.fillStyle = isRight ? 'rgba(6, 17, 32, 0.90)' : 'rgba(13, 17, 24, 0.88)';
    x.fillRect(x0, top, COL_W, height);

    // Top accent bar
    x.fillStyle = isRight ? (active ? '#0091ff' : '#2a3a4d') : '#617082';
    x.fillRect(x0, top, COL_W, 4);

    // Crisp outer border
    x.strokeStyle = isRight
      ? `rgba(79, 179, 255, ${0.22 + 0.5 * uRight})`
      : 'rgba(130, 146, 166, 0.34)';
    x.lineWidth = isRight && active ? 2 : 1.5;
    x.strokeRect(x0 + 0.75, top + 0.75, COL_W - 1.5, height - 1.5);

    // Column Header
    const titleCol = isRight ? (active ? '#4fb3ff' : '#506173') : '#cbd4df';
    const subCol = isRight ? (active ? '#9ad2ff' : '#4a5a6b') : '#8d9cad';
    f.tx(x, titles[c], cx, top + 50, { size: 44, color: titleCol, ls: 2 });
    f.mono(x, titleEn[c], cx, top + 96, { size: 21, weight: 600, color: subCol, align: 'center', ls: 1 });
    f.line(x, x0 + 22, top + 124, x0 + COL_W - 22, top + 124, isRight ? 'rgba(79,179,255,0.35)' : 'rgba(130,146,166,0.28)', 1.5);

    // 3 structured rows (each 116px tall, 10px gap -> starts y=140, ends y=506)
    const rowTop0 = top + 140;
    const rowH = 112;
    const rowGap = 12;

    rows[c].forEach((zh, i) => {
      const rAppear = isRight ? ease(t, rowAt[i], rowAt[i] + 0.35) : 1;
      if (rAppear <= 0) return;

      const ry = rowTop0 + i * (rowH + rowGap);
      const isRisk = !isRight && i === 2;
      const isFinalRight = isRight && i === 2;

      x.save();
      x.globalAlpha = uIn * colAlpha * rAppear;

      // Subtle row card fill
      x.fillStyle = isRight
        ? isFinalRight
          ? 'rgba(0, 145, 255, 0.16)'
          : 'rgba(0, 145, 255, 0.08)'
        : isRisk
          ? 'rgba(229, 72, 77, 0.10)'
          : 'rgba(255, 255, 255, 0.03)';
      x.fillRect(x0 + 20, ry, COL_W - 40, rowH);

      // Left thin vertical accent
      x.fillStyle = isRight ? '#4fb3ff' : isRisk ? '#e5484d' : '#637284';
      x.fillRect(x0 + 20, ry, 4, rowH);

      // Index badge + Main Chinese text + Legible 21px English sublabel
      const numCol = isRight ? '#4fb3ff' : isRisk ? '#ff8086' : '#7f8f9f';
      const mainCol = isRight ? (isFinalRight ? '#4fb3ff' : '#f3f5f8') : isRisk ? '#ff999e' : '#d8e0ea';
      const enCol = isRight ? '#9fd4ff' : isRisk ? '#d9989c' : '#93a3b5';

      f.mono(x, `0${i + 1}`, x0 + 44, ry + 38, { size: 22, weight: 700, color: numCol, align: 'left' });
      f.tx(x, zh, x0 + 92, ry + 38, {
        font: '"Noto Sans SC"',
        weight: 800,
        size: zh.length >= 6 ? 33 : 38,
        color: mainCol,
        align: 'left',
      });
      f.mono(x, en[c][i], x0 + 92, ry + 82, {
        size: 21,
        weight: 600,
        color: enCol,
        align: 'left',
        ls: 0.3,
      });

      x.restore();
    });

    x.restore();
  });

  x.restore();
}
