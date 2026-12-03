// Reusable Canvas graphics for M08 (US/EU Tariffs, Parcel Tightening & Margin Protection).
// Grid: x=72..1008 (w=936), stage graphics zone y=264..796 (max height 532) cleanly above portrait hair top.
// Factual redline: NO unverified tariff % or effective dates; qualitative structures only + [ 成本结构示意 · ILLUSTRATIVE ].

const X0 = 72;
const W_GRID = 936;
const CX = 540;
const WHITE = '#f3f5f8';
const SKY = '#4fb3ff';
const BLUE = '#0091ff';
const CYAN = '#38d9f5';
const GREY = '#9eb2c7';
const MUTED = '#667b92';
const RED = '#e5484d';
const AMBER = '#ffbf47';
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
  const c1 = 1.4, c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
};

function drawPanel(f, x, {
  top = 264, height = 528, alpha = 1,
  badge = '', title = '', sub = '',
  tag = '成本结构示意 · ILLUSTRATIVE', accent = BLUE,
}) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = 'rgba(7, 12, 20, 0.93)';
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, accent === RED ? 'rgba(229, 72, 77, 0.14)' : accent === AMBER ? 'rgba(255, 191, 71, 0.13)' : 'rgba(0, 145, 255, 0.14)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === RED ? 'rgba(229, 72, 77, 0.44)' : accent === AMBER ? 'rgba(255, 191, 71, 0.38)' : 'rgba(79, 179, 255, 0.36)';
  x.lineWidth = 1.5;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, accent === RED ? RED : accent === AMBER ? AMBER : SKY, 0.88, 18);

  let curX = X0 + 26;
  if (badge) {
    x.font = `700 18px ${MONO}`;
    const bw = x.measureText(badge).width + 24;
    x.fillStyle = accent === RED ? 'rgba(229, 72, 77, 0.20)' : accent === AMBER ? 'rgba(255, 191, 71, 0.18)' : 'rgba(0, 145, 255, 0.20)';
    x.fillRect(curX, top + 18, bw, 32);
    x.strokeStyle = accent;
    x.lineWidth = 1.2;
    x.strokeRect(curX, top + 18, bw, 32);
    f.mono(x, badge, curX + bw / 2, top + 34, {
      size: 18, weight: 700, color: accent === RED ? '#ff8a8f' : accent === AMBER ? '#ffd37a' : SKY, align: 'center',
    });
    curX += bw + 14;
  }
  if (title) {
    f.tx(x, title, curX, top + 34, { size: 30, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 1 });
  }
  if (sub) {
    f.mono(x, sub, X0 + 26, top + 68, { size: 16, weight: 600, color: GREY, align: 'left' });
  }
  if (tag) {
    const ty = sub ? top + 68 : top + 34;
    f.mono(x, `[ ${tag} ]`, X0 + W_GRID - 24, ty, { size: 16, weight: 700, color: '#86a2be', align: 'right' });
  }
  f.line(x, X0 + 24, top + (sub ? 88 : 64), X0 + W_GRID - 24, top + (sub ? 88 : 64), 'rgba(90, 120, 152, 0.35)', 1);
  x.restore();
  return top + (sub ? 98 : 76);
}

// ============================================================================
// 1. ACT 1 (0.0s..23.05s): Three-Pronged Macro Squeeze Card
//    Strictly speech-synced: US Tariffs (4.90) + SEA (7.65) -> EU Parcel (10.67)
//    + Fee (14.11) + Code (15.15) -> FX Volatility (17.35) -> Margin Squeeze (19.80)
// ============================================================================
export function openingMacroCard(f, x, t, {
  at = 0.25,
  usAt = 4.90,
  seaAt = 7.65,
  euAt = 10.67,
  feeAt = 14.11,
  codeAt = 15.15,
  fxAt = 17.35,
  squeezeAt = 19.80,
  outAt = 23.05,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uUs = easeOut(t, usAt, usAt + 0.45);
  const uSea = easeOut(t, seaAt, seaAt + 0.42);
  const uEu = easeOut(t, euAt, euAt + 0.45);
  const uFee = easeOut(t, feeAt, feeAt + 0.38);
  const uCode = easeOut(t, codeAt, codeAt + 0.38);
  const uFx = easeOut(t, fxAt, fxAt + 0.42);
  const uSq = easeOut(t, squeezeAt, squeezeAt + 0.48);

  // Progressive dynamic height: tight intro -> expands smoothly per signal!
  const curH = 204 + 18 * uUs + 104 * uEu + 92 * uFx + 76 * uSq; // max 494 -> bottom 758 (<800)

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'MACRO ALERT',
    title: '外贸近期宏观压力信号',
    sub: 'MULTI-FRONT EXPORT MARGIN PRESSURE',
    tag: '宏观信号 · SIGNAL',
    accent: t >= squeezeAt ? RED : AMBER,
  });

  const ix = X0 + 26, iw = W_GRID - 52; // 884
  x.save();
  x.globalAlpha = a;

  // Before 4.90s: clean non-spoiler intro lead-in
  if (uUs < 0.92) {
    x.save();
    x.globalAlpha = a * (1 - uUs);
    f.tx(x, '最近半个月，外贸圈最让老板焦虑的几件事', CX, bodyY + 34, {
      size: 31, weight: 800, font: SANS, color: '#dce6f2', ls: 1,
    });
    f.mono(x, 'MULTIPLE EXPORT HEADWINDS CONVERGING AT ONCE', CX, bodyY + 72, {
      size: 17, weight: 600, color: '#ffd37a', align: 'center', ls: 0.8,
    });
    x.restore();
  }

  // Row 01: US Proposed Tariffs + SEA Investigation (4.90s / 7.65s)
  if (uUs > 0) {
    const ry = bodyY + 12 + (1 - uUs) * 12, rh = 90;
    x.save();
    x.globalAlpha = a * uUs;
    x.fillStyle = 'rgba(28, 18, 22, 0.90)';
    x.fillRect(ix, ry, iw, rh);
    x.fillStyle = RED;
    x.fillRect(ix, ry, 5, rh);
    x.strokeStyle = 'rgba(229, 72, 77, 0.42)';
    x.lineWidth = 1.4;
    x.strokeRect(ix, ry, iw, rh);

    f.mono(x, '01', ix + 24, ry + 32, { size: 22, weight: 800, color: '#ff8a8f' });
    f.tx(x, '美方拟议新关税方案', ix + 68, ry + 32, { size: 29, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'US PROPOSED TARIFF MEASURES', ix + 68, ry + 64, { size: 15, weight: 600, color: '#c9a0a4' });

    if (uSea > 0) {
      x.save();
      x.globalAlpha = a * uUs * uSea;
      const pw = 344, ph = 52, px = ix + iw - pw - 16, py = ry + (rh - ph) / 2;
      x.fillStyle = 'rgba(229, 72, 77, 0.20)';
      x.fillRect(px, py, pw, ph);
      x.strokeStyle = 'rgba(255, 138, 143, 0.72)';
      x.lineWidth = 1.4;
      x.strokeRect(px, py, pw, ph);
      f.tx(x, '含部分东南亚国家调查', px + pw / 2, py + ph / 2, {
        size: 22, weight: 800, font: SANS, color: '#ffd0d3', ls: 0.6,
      });
      x.restore();
    }
    x.restore();
  }

  // Row 02: EU Low-Value Parcel Tightening + Handling Fee + Product Code (10.67s / 14.11s / 15.15s)
  if (uEu > 0) {
    const ry = bodyY + 116 + (1 - uEu) * 12, rh = 90;
    x.save();
    x.globalAlpha = a * uEu;
    x.fillStyle = 'rgba(26, 22, 16, 0.90)';
    x.fillRect(ix, ry, iw, rh);
    x.fillStyle = AMBER;
    x.fillRect(ix, ry, 5, rh);
    x.strokeStyle = 'rgba(255, 191, 71, 0.42)';
    x.lineWidth = 1.4;
    x.strokeRect(ix, ry, iw, rh);

    f.mono(x, '02', ix + 24, ry + 32, { size: 22, weight: 800, color: AMBER });
    f.tx(x, '欧盟低货值小包收紧', ix + 68, ry + 32, { size: 29, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'EU DE MINIMIS EXEMPTION TIGHTENING', ix + 68, ry + 64, { size: 15, weight: 600, color: '#cbb997' });

    const pillH = 48, py = ry + (rh - pillH) / 2;
    if (uFee > 0) {
      x.save();
      x.globalAlpha = a * uEu * uFee;
      const pw1 = 152, px1 = ix + iw - 344 - 16;
      x.fillStyle = 'rgba(255, 191, 71, 0.16)';
      x.fillRect(px1, py, pw1, pillH);
      x.strokeStyle = 'rgba(255, 191, 71, 0.68)';
      x.lineWidth = 1.3;
      x.strokeRect(px1, py, pw1, pillH);
      f.tx(x, '加收处理费', px1 + pw1 / 2, py + pillH / 2, { size: 21, weight: 800, font: SANS, color: '#ffe19e' });
      x.restore();
    }
    if (uCode > 0) {
      x.save();
      x.globalAlpha = a * uEu * uCode;
      const pw2 = 180, px2 = ix + iw - pw2 - 16;
      x.fillStyle = 'rgba(255, 191, 71, 0.16)';
      x.fillRect(px2, py, pw2, pillH);
      x.strokeStyle = 'rgba(255, 191, 71, 0.68)';
      x.lineWidth = 1.3;
      x.strokeRect(px2, py, pw2, pillH);
      f.tx(x, '强制编码申报', px2 + pw2 / 2, py + pillH / 2, { size: 21, weight: 800, font: SANS, color: '#ffe19e' });
      x.restore();
    }
    x.restore();
  }

  // Row 03: FX Volatility (17.35s)
  if (uFx > 0) {
    const ry = bodyY + 220 + (1 - uFx) * 12, rh = 78;
    x.save();
    x.globalAlpha = a * uFx;
    x.fillStyle = 'rgba(14, 24, 38, 0.90)';
    x.fillRect(ix, ry, iw, rh);
    x.fillStyle = SKY;
    x.fillRect(ix, ry, 5, rh);
    x.strokeStyle = 'rgba(79, 179, 255, 0.44)';
    x.lineWidth = 1.4;
    x.strokeRect(ix, ry, iw, rh);

    f.mono(x, '03', ix + 24, ry + 28, { size: 22, weight: 800, color: SKY });
    f.tx(x, '汇率持续波动叠加', ix + 68, ry + 28, { size: 29, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'EXCHANGE RATE VOLATILITY', ix + 68, ry + 56, { size: 15, weight: 600, color: '#9ab6d1' });
    f.mono(x, 'EXTERNAL COST SHOCK', ix + iw - 20, ry + rh / 2, {
      size: 16, weight: 700, color: SKY, align: 'right',
    });
    x.restore();
  }

  // Bottom Margin Squeeze Conclusion (19.80s)
  if (uSq > 0) {
    const sy = bodyY + 314, sh = 62;
    x.save();
    x.globalAlpha = a * uSq;
    x.fillStyle = 'rgba(36, 12, 16, 0.95)';
    x.fillRect(ix, sy, iw, sh);
    x.fillStyle = RED;
    x.fillRect(ix, sy, 6, sh);
    x.strokeStyle = 'rgba(229, 72, 77, 0.78)';
    x.lineWidth = 1.6;
    x.strokeRect(ix, sy, iw, sh);
    f.tx(x, '老板算完账 → 利润空间又被挤压一层', ix + 26, sy + sh / 2, {
      size: 28, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1,
    });
    f.mono(x, 'MARGINS SQUEEZED', ix + iw - 22, sy + sh / 2, {
      size: 17, weight: 800, color: '#ff8a8f', align: 'right',
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 2. ACT 2A (23.05s..36.75s): Old Arbitrage Paths Visibly Narrowing
//    Low-Price Volume (28.55) + 3rd-Country Relabeling (30.91) -> Strike & Narrow (34.69)
// ============================================================================
export function arbitrageNarrowCard(f, x, t, {
  at = 23.15,
  lowPriceAt = 28.55,
  relabelAt = 30.91,
  narrowAt = 34.69,
  outAt = 36.75,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.42);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uLow = easeOut(t, lowPriceAt, lowPriceAt + 0.45);
  const uRel = easeOut(t, relabelAt, relabelAt + 0.45);
  const uNar = easeOut(t, narrowAt, narrowAt + 0.48);

  const curH = 212 + 120 * uLow + 106 * uNar; // max 438 -> bottom 702

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'CLEAR SIGNAL',
    title: '这一连串变化，传递同一个信号',
    sub: 'OLD ARBITRAGE SPACE IS VISIBLY NARROWING',
    tag: '趋势示意 · ILLUSTRATIVE',
    accent: t >= narrowAt ? RED : BLUE,
  });

  const ix = X0 + 26, iw = W_GRID - 52;
  x.save();
  x.globalAlpha = a;

  if (uLow < 0.90) {
    x.save();
    x.globalAlpha = a * (1 - uLow);
    f.tx(x, '所有变化背后，指向同一个清晰的行业信号', CX, bodyY + 38, {
      size: 31, weight: 800, font: SANS, color: '#dce6f2', ls: 1,
    });
    f.mono(x, 'ONE CRYSTAL-CLEAR SIGNAL FOR EXPORT FACTORIES', CX, bodyY + 76, {
      size: 17, weight: 600, color: SKY, align: 'center',
    });
    x.restore();
  }

  const gap = 20;
  const cw = (iw - gap) / 2; // 432
  const cy = bodyY + 14, ch = 192;

  const cards = [
    {
      x0: ix, u: uLow, strikeU: easeOut(t, narrowAt, narrowAt + 0.40),
      tag: 'OLD ARBITRAGE 01',
      title: '靠极低价格走量',
      en: 'Ultra-Low Price Volume',
      note: '薄利拼单量 · 毫无缓冲垫',
    },
    {
      x0: ix + cw + gap, u: uRel, strikeU: easeOut(t, narrowAt + 0.14, narrowAt + 0.54),
      tag: 'OLD ARBITRAGE 02',
      title: '第三国简单贴标绕道',
      en: 'Third-Country Relabeling',
      note: '原产地审查趋严 · 窗口收紧',
    },
  ];

  cards.forEach((c) => {
    if (c.u <= 0) return;
    const lift = (1 - c.u) * 14;
    const struck = c.strikeU > 0.05;
    x.save();
    x.globalAlpha = a * c.u;

    x.fillStyle = struck ? 'rgba(26, 13, 18, 0.92)' : 'rgba(14, 22, 34, 0.92)';
    x.fillRect(c.x0, cy + lift, cw, ch);
    x.fillStyle = struck ? RED : '#687e96';
    x.fillRect(c.x0, cy + lift, cw, 4);
    x.strokeStyle = struck ? 'rgba(229, 72, 77, 0.65)' : 'rgba(130, 150, 174, 0.36)';
    x.lineWidth = 1.5;
    x.strokeRect(c.x0, cy + lift, cw, ch);

    f.mono(x, c.tag, c.x0 + 24, cy + lift + 34, {
      size: 16, weight: 700, color: struck ? '#ff8a8f' : GREY,
    });
    f.tx(x, c.title, c.x0 + 24, cy + lift + 86, {
      size: 34, weight: 900, font: SERIF, color: struck ? '#c9b4b8' : WHITE, align: 'left', ls: 1,
    });
    f.tx(x, c.en, c.x0 + 24, cy + lift + 128, {
      size: 18, weight: 600, font: EN_SANS, color: struck ? '#a87d82' : '#96adc4', align: 'left',
    });
    f.tx(x, c.note, c.x0 + 24, cy + lift + 162, {
      size: 19, weight: 600, font: SANS, color: GREY, align: 'left',
    });

    // Clean crimson strike-through across the old arbitrage title
    if (c.strikeU > 0) {
      x.save();
      x.strokeStyle = RED;
      x.lineWidth = 6;
      x.shadowColor = 'rgba(229, 72, 77, 0.75)';
      x.shadowBlur = 12;
      x.beginPath();
      x.moveTo(c.x0 + 18, cy + lift + 86);
      x.lineTo(c.x0 + 18 + (cw - 36) * c.strikeU, cy + lift + 86);
      x.stroke();
      x.restore();

      const uBadge = clamp01((c.strikeU - 0.35) / 0.65);
      if (uBadge > 0) {
        const bw = 112, bh = 30, bx = c.x0 + cw - bw - 18, by = cy + lift + 19;
        x.fillStyle = 'rgba(229, 72, 77, 0.25)';
        x.fillRect(bx, by, bw, bh);
        x.strokeStyle = RED;
        x.lineWidth = 1.2;
        x.strokeRect(bx, by, bw, bh);
        f.mono(x, '✕ 收窄', bx + bw / 2, by + bh / 2, { size: 16, weight: 800, color: '#ff8a8f', align: 'center', a: uBadge });
      }
    }
    x.restore();
  });

  // Narrowing Corridor Alert Bar (34.69s)
  if (uNar > 0) {
    const sy = cy + ch + 18, sh = 82;
    x.save();
    x.globalAlpha = a * uNar;
    x.fillStyle = 'rgba(36, 10, 15, 0.96)';
    x.fillRect(ix, sy, iw, sh);
    x.strokeStyle = RED;
    x.lineWidth = 2;
    x.strokeRect(ix, sy, iw, sh);

    // Animated inward squeeze bars on left & right edges
    const squeezeW = 120 * uNar;
    x.fillStyle = 'rgba(229, 72, 77, 0.26)';
    x.fillRect(ix, sy, squeezeW, sh);
    x.fillRect(ix + iw - squeezeW, sy, squeezeW, sh);
    f.mono(x, '▶▶▶', ix + squeezeW - 22, sy + sh / 2, { size: 22, weight: 800, color: '#ff7d83', align: 'right' });
    f.mono(x, '◀◀◀', ix + iw - squeezeW + 22, sy + sh / 2, { size: 22, weight: 800, color: '#ff7d83', align: 'left' });

    f.tx(x, '套利空间 · 肉眼可见地变窄', CX, sy + 29, {
      size: 31, weight: 900, font: SANS, color: WHITE, ls: 1.5,
    });
    f.mono(x, 'ARBITRAGE CORRIDOR CLOSING FAST', CX, sy + 60, {
      size: 16, weight: 700, color: '#ff969b', align: 'center',
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 3. ACT 2B (36.75s..46.85s): HERO Profit Compression Waterfall Chart
//    Strictly qualitative structure + [ 成本结构示意 · ILLUSTRATIVE ]
//    Speech-synced bars: 3-5% Margin (38.00) -> -Tariff (41.20) -> -FX (42.20)
//    -> -Freight (43.25) -> Net Profit ≈ 0 (44.55)
// ============================================================================
export function marginWaterfallCard(f, x, t, {
  at = 36.80,
  baseAt = 38.00,
  tariffAt = 41.20,
  fxAt = 42.20,
  freightAt = 43.25,
  netAt = 44.55,
  outAt = 46.85,
  top = 264,
  height = 532,
} = {}) {
  const uIn = easeOut(t, at, at + 0.42);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: 'MARGIN WATERFALL',
    title: '利润压缩瀑布图 · 薄利扛不住波动',
    sub: 'FACTORY MARGIN COMPRESSION UNDER EXTERNAL SHOCKS',
    tag: '成本结构示意 · ILLUSTRATIVE',
    accent: t >= netAt ? RED : BLUE,
  });

  // Plot area inside panel: bodyY = 362, panel bottom = 796
  const plotLeft = X0 + 96, plotRight = X0 + W_GRID - 28; // 168 .. 980 (w=812)
  const plotTop = bodyY + 46, plotBot = bodyY + 266; // 408 .. 628 (h=220)
  const yOf = (v) => plotBot - v * (plotBot - plotTop); // v in [0, 1]

  const bars = [
    {
      label: '出厂毛利空间', en: 'Factory Margin',
      from: 0.0, to: 1.0, topTxt: '3–5% 加工费', kind: 'base', t0: baseAt,
    },
    {
      label: '关税/合规成本', en: 'Tariff Shock',
      from: 1.0, to: 0.56, topTxt: '− 关税变动', kind: 'drop', t0: tariffAt,
    },
    {
      label: '汇率波动', en: 'FX Swing',
      from: 0.56, to: 0.28, topTxt: '− 汇率晃动', kind: 'dropAmber', t0: fxAt,
    },
    {
      label: '运费上涨', en: 'Freight Hike',
      from: 0.28, to: 0.04, topTxt: '− 运费上涨', kind: 'drop', t0: freightAt,
    },
    {
      label: '工厂留存净利', en: 'Net Profit',
      from: 0.0, to: 0.04, topTxt: '几乎归零', kind: 'zero', t0: netAt,
    },
  ];

  x.save();
  x.globalAlpha = a;

  // Qualitative horizontal reference lines (NO unverified % or $ numbers!)
  [
    [1.0, '薄利空间'],
    [0.5, '利润腰斩'],
    [0.0, '盈亏线 0'],
  ].forEach(([v, lbl]) => {
    const yy = yOf(v);
    f.line(x, plotLeft, yy, plotRight, yy,
      v === 0 ? 'rgba(229, 72, 77, 0.58)' : 'rgba(100, 132, 165, 0.22)',
      v === 0 ? 1.8 : 1);
    f.mono(x, lbl, plotLeft - 12, yy, {
      size: 15, weight: v === 0 ? 700 : 500,
      color: v === 0 ? '#ff8a8f' : MUTED, align: 'right',
    });
  });

  const colSpan = (plotRight - plotLeft) / bars.length; // 162.4
  const bw = 108;

  bars.forEach((b, i) => {
    const cx = plotLeft + colSpan * (i + 0.5);
    const bx = cx - bw / 2;
    const u = easeOut(t, b.t0, b.t0 + 0.52);
    if (u <= 0) return;

    const yFrom = yOf(b.from);
    const yTo = yOf(b.to);
    const yCur = yFrom + (yTo - yFrom) * u;
    const yTop = Math.min(yFrom, yCur);
    const h = Math.max(4, Math.abs(yCur - yFrom));

    // Dashed step connector from previous bar's ending level
    if (i > 0) {
      const prevCx = plotLeft + colSpan * (i - 0.5);
      const yConn = yOf(bars[i - 1].to);
      x.save();
      x.strokeStyle = b.kind === 'zero' ? 'rgba(229, 72, 77, 0.72)' : 'rgba(255, 160, 122, 0.55)';
      x.lineWidth = 1.6;
      x.setLineDash([5, 4]);
      x.beginPath();
      x.moveTo(prevCx + bw / 2, yConn);
      x.lineTo(bx, yConn);
      x.stroke();
      x.setLineDash([]);
      x.restore();
    }

    x.save();
    if (b.kind === 'base') {
      const g = x.createLinearGradient(bx, yTop, bx, yTop + h);
      g.addColorStop(0, CYAN);
      g.addColorStop(1, BLUE);
      x.fillStyle = g;
      x.shadowColor = 'rgba(0, 145, 255, 0.45)';
      x.shadowBlur = 14;
      x.fillRect(bx, yTop, bw, h);
      x.strokeStyle = '#9ce4ff';
      x.lineWidth = 1.5;
      x.strokeRect(bx, yTop, bw, h);
    } else if (b.kind === 'drop') {
      const g = x.createLinearGradient(bx, yTop, bx, yTop + h);
      g.addColorStop(0, '#ff6469');
      g.addColorStop(1, '#c72c33');
      x.fillStyle = g;
      x.shadowColor = 'rgba(229, 72, 77, 0.48)';
      x.shadowBlur = 12;
      x.fillRect(bx, yTop, bw, h);
      x.strokeStyle = '#ff9aa0';
      x.lineWidth = 1.4;
      x.strokeRect(bx, yTop, bw, h);
    } else if (b.kind === 'dropAmber') {
      const g = x.createLinearGradient(bx, yTop, bx, yTop + h);
      g.addColorStop(0, '#ffd066');
      g.addColorStop(1, '#d97b29');
      x.fillStyle = g;
      x.shadowColor = 'rgba(255, 191, 71, 0.42)';
      x.shadowBlur = 12;
      x.fillRect(bx, yTop, bw, h);
      x.strokeStyle = '#ffe29c';
      x.lineWidth = 1.4;
      x.strokeRect(bx, yTop, bw, h);
    } else {
      // Final near-zero net profit sliver
      x.fillStyle = RED;
      x.shadowColor = 'rgba(229, 72, 77, 0.85)';
      x.shadowBlur = 16;
      x.fillRect(bx, plotBot - 10 * u, bw, 10 * u);
      x.strokeStyle = '#ff9ea3';
      x.lineWidth = 1.6;
      x.strokeRect(bx, plotBot - 10 * u, bw, 10 * u);
    }
    x.restore();

    // Value / step label cleanly ABOVE each bar
    const lblY = b.kind === 'zero' ? plotBot - 34 : yTop - 22;
    const lblColor = b.kind === 'base' ? CYAN : b.kind === 'dropAmber' ? '#ffd37a' : '#ff8a8f';
    f.tx(x, b.topTxt, cx, lblY, {
      size: b.kind === 'zero' ? 23 : 20, weight: 900, font: SANS, color: lblColor, a: u,
    });

    // Bottom axis category label
    f.tx(x, b.label, cx, plotBot + 28, {
      size: 20, weight: 800, font: SANS, color: b.kind === 'zero' ? '#ff969b' : WHITE, a: u,
    });
    f.mono(x, b.en, cx, plotBot + 52, {
      size: 13, weight: 600, color: GREY, align: 'center', a: u,
    });
  });

  // Final Wiped-Out Warning Strip (44.70s)
  const uWarn = easeOut(t, netAt + 0.15, netAt + 0.55);
  if (uWarn > 0) {
    const sy = bodyY + 344, sh = 66; // 706..772 inside panel bottom 796
    x.save();
    x.globalAlpha = a * uWarn;
    x.fillStyle = 'rgba(38, 10, 15, 0.96)';
    x.fillRect(X0 + 26, sy, W_GRID - 52, sh);
    x.fillStyle = RED;
    x.fillRect(X0 + 26, sy, 6, sh);
    x.strokeStyle = 'rgba(229, 72, 77, 0.82)';
    x.lineWidth = 1.8;
    x.strokeRect(X0 + 26, sy, W_GRID - 52, sh);
    f.tx(x, '仅靠 3–5% 加工费扛不住波动 → 一年辛苦钱直接归零', X0 + 50, sy + sh / 2, {
      size: 26, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 0.6,
    });
    f.mono(x, 'WIPED OUT', X0 + W_GRID - 44, sy + sh / 2, {
      size: 17, weight: 800, color: '#ff8a8f', align: 'right',
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 4. ACT 4 (54.45s..69.35s): Path 01 — Ditch Price War, Build Irreplaceability
//    Strike Lowest Price (56.60) -> 3 Pillars (59.25 / 59.90 / 60.50) -> Conclusion (66.45)
// ============================================================================
export function pathOneCard(f, x, t, {
  at = 54.50,
  strikeAt = 56.60,
  pillarAt = [59.25, 59.90, 60.50],
  concludeAt = 66.45,
  outAt = 69.35,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uStrike = easeOut(t, strikeAt, strikeAt + 0.45);
  const uP0 = easeOut(t, pillarAt[0], pillarAt[0] + 0.40);
  const uDone = easeOut(t, concludeAt, concludeAt + 0.45);

  // Dynamic height: 210 -> 418 (pillars) -> 514 (conclusion) -> bottom 778 (<800)
  const curH = 210 + 208 * uP0 + 96 * uDone;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'PATH 01 · 第一条路',
    title: '跳出平台低价战 · 建立不可替代性',
    sub: 'MOVE FROM ROCK-BOTTOM PRICE TO IRREPLACEABLE SUPPLIER',
    tag: '破局路径 · STRATEGY',
  });

  const ix = X0 + 26, iw = W_GRID - 52;
  x.save();
  x.globalAlpha = a;

  // Row 1: Ditch Platform Price War (struck through at 56.60s)
  const r1y = bodyY + 12, r1h = 74;
  x.fillStyle = uStrike > 0.1 ? 'rgba(30, 12, 17, 0.92)' : 'rgba(18, 26, 38, 0.88)';
  x.fillRect(ix, r1y, iw, r1h);
  x.fillStyle = uStrike > 0.1 ? RED : '#687e96';
  x.fillRect(ix, r1y, 5, r1h);
  x.strokeStyle = uStrike > 0.1 ? 'rgba(229, 72, 77, 0.60)' : 'rgba(130, 150, 174, 0.32)';
  x.lineWidth = 1.4;
  x.strokeRect(ix, r1y, iw, r1h);

  f.tx(x, '✕  跟同行在平台上死磕最低价', ix + 26, r1y + r1h / 2, {
    size: 30, weight: 800, font: SANS, color: uStrike > 0.1 ? '#b8969a' : '#dce6f2', align: 'left',
  });
  f.mono(x, 'DEAD-END PRICE WAR', ix + iw - 22, r1y + r1h / 2, {
    size: 16, weight: 700, color: uStrike > 0.1 ? '#ff8a8f' : MUTED, align: 'right',
  });
  if (uStrike > 0) {
    x.save();
    x.strokeStyle = RED;
    x.lineWidth = 5;
    x.shadowColor = 'rgba(229, 72, 77, 0.8)';
    x.shadowBlur = 12;
    x.beginPath();
    x.moveTo(ix + 22, r1y + r1h / 2);
    x.lineTo(ix + 22 + 440 * uStrike, r1y + r1h / 2);
    x.stroke();
    x.restore();
  }

  // Row 2: 3 Upgrade Pillars (59.25 专业 / 59.90 定制 / 60.50 靠谱交付)
  const pillars = [
    { num: '01', cn: '专业', en: 'Expertise', desc: '深耕行业工艺与标准' },
    { num: '02', cn: '定制', en: 'Customization', desc: '按海外客户需求适配' },
    { num: '03', cn: '靠谱交付', en: 'Reliable Delivery', desc: '稳定履约准时出货' },
  ];
  const gap = 18, cw = (iw - gap * 2) / 3; // 282
  const cy0 = bodyY + 104, ch = 192;

  pillars.forEach((p, i) => {
    const u = easeOutBack(t, pillarAt[i], pillarAt[i] + 0.45);
    if (u <= 0) return;
    const cx0 = ix + i * (cw + gap);
    const lift = (1 - Math.min(1, u)) * 16;

    x.save();
    x.globalAlpha = a * clamp01(u * 1.4);
    x.fillStyle = 'rgba(8, 22, 42, 0.94)';
    x.fillRect(cx0, cy0 + lift, cw, ch);
    const g = x.createLinearGradient(cx0, cy0, cx0, cy0 + 88);
    g.addColorStop(0, 'rgba(0, 145, 255, 0.24)');
    g.addColorStop(1, 'rgba(0, 145, 255, 0)');
    x.fillStyle = g;
    x.fillRect(cx0, cy0 + lift, cw, 88);

    x.fillStyle = CYAN;
    x.fillRect(cx0, cy0 + lift, cw, 4);
    x.strokeStyle = 'rgba(79, 179, 255, 0.62)';
    x.lineWidth = 1.6;
    x.strokeRect(cx0, cy0 + lift, cw, ch);

    const mid = cx0 + cw / 2;
    f.mono(x, `UPGRADE ${p.num}`, mid, cy0 + lift + 32, { size: 17, weight: 800, color: SKY, align: 'center', ls: 1 });
    f.tx(x, p.cn, mid, cy0 + lift + 86, {
      size: 44, weight: 900, font: SERIF, color: WHITE, ls: 2,
      shadow: 'rgba(0, 145, 255, 0.45)', blur: 16,
    });
    f.tx(x, p.en, mid, cy0 + lift + 130, { size: 18, weight: 700, font: EN_SANS, color: CYAN });
    f.tx(x, p.desc, mid, cy0 + lift + 164, { size: 19, weight: 600, font: SANS, color: '#b8cce0' });
    x.restore();
  });

  // Row 3: Irreplaceable Supplier Conclusion (66.45s)
  if (uDone > 0) {
    const sy = bodyY + 314, sh = 82;
    x.save();
    x.globalAlpha = a * uDone;
    x.fillStyle = 'rgba(0, 145, 255, 0.20)';
    x.fillRect(ix, sy, iw, sh);
    x.fillStyle = CYAN;
    x.fillRect(ix, sy, 6, sh);
    x.strokeStyle = 'rgba(56, 217, 245, 0.78)';
    x.lineWidth = 1.6;
    x.strokeRect(ix, sy, iw, sh);

    f.mono(x, 'NOT THE CHEAPEST GOODS  ·  真正能扛住关税和运费波动的', ix + 26, sy + 24, {
      size: 15, weight: 700, color: '#9ed8ff',
    });
    f.tx(x, '成为海外客户不敢轻易换掉的供应商', ix + 26, sy + 56, {
      size: 31, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1,
    });
    f.mono(x, 'IRREPLACEABLE', ix + iw - 22, sy + 56, {
      size: 17, weight: 800, color: CYAN, align: 'right',
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 5. ACT 5 (69.35s..94.85s): Path 02 — Trust Premium & Visible Strengths
//    Premise (70.15 -> 72.99) -> 4 Proof Assets (76.10/76.85/77.60/78.35)
//    -> Amplifier (79.85) -> Lower Risk & Smoother Comm (85.55/86.60/87.95) -> Moat (92.25)
// ============================================================================
export function pathTwoTrustCard(f, x, t, {
  at = 69.40,
  premAt = 70.15,
  keyAt = 72.99,
  proofAt = [76.10, 76.85, 77.60, 78.35],
  channelAt = 79.85,
  riskAt = 85.55,
  commAt = 86.60,
  noPressAt = 87.95,
  moatAt = 92.25,
  outAt = 94.85,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uPrem = easeOut(t, premAt, premAt + 0.42);
  const uKey = easeOut(t, keyAt, keyAt + 0.42);
  const uP0 = easeOut(t, proofAt[0], proofAt[0] + 0.40);
  const uChan = easeOut(t, channelAt, channelAt + 0.45);
  const uRisk = easeOut(t, riskAt, riskAt + 0.42);
  const uComm = easeOut(t, commAt, commAt + 0.42);
  const uNoP = easeOut(t, noPressAt, noPressAt + 0.45);
  const uMoat = easeOut(t, moatAt, moatAt + 0.45);

  // Dynamic height: 204 -> 378 (4 proofs) -> 446 (channel) -> 524 (outcome/moat) -> bottom 788 (<800)
  const curH = 204 + 174 * uP0 + 68 * uChan + 78 * uRisk;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'PATH 02 · 第二条路',
    title: '赚「信任溢价」· 让客户看懂你的好',
    sub: 'COMPETE ON TRUST PREMIUM, NOT ROCK-BOTTOM PRICE',
    tag: '信任资产 · PLAYBOOK',
  });

  const ix = X0 + 26, iw = W_GRID - 52;
  x.save();
  x.globalAlpha = a;

  // Row 1: Premise Bridge (70.15s -> 72.99s)
  const r1y = bodyY + 10, r1h = 70;
  const lw = 408, rw = iw - lw - 56;
  if (uPrem > 0) {
    x.save();
    x.globalAlpha = a * uPrem;
    x.fillStyle = 'rgba(18, 28, 42, 0.90)';
    x.fillRect(ix, r1y, lw, r1h);
    x.fillStyle = BLUE;
    x.fillRect(ix, r1y, 5, r1h);
    x.strokeStyle = 'rgba(79, 179, 255, 0.36)';
    x.lineWidth = 1.2;
    x.strokeRect(ix, r1y, lw, r1h);
    f.tx(x, '目标：客户愿意多付一点溢价', ix + 20, r1y + 24, { size: 25, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'GOAL: EARN A TRUST PREMIUM', ix + 20, r1y + 52, { size: 14, weight: 600, color: GREY });
    x.restore();
  }
  if (uKey > 0) {
    x.save();
    x.globalAlpha = a * uKey;
    f.tx(x, '→', ix + lw + 28, r1y + r1h / 2, { size: 32, weight: 900, font: SANS, color: CYAN });
    const rx = ix + lw + 56;
    x.fillStyle = 'rgba(0, 145, 255, 0.20)';
    x.fillRect(rx, r1y, rw, r1h);
    x.fillStyle = CYAN;
    x.fillRect(rx, r1y, 5, r1h);
    x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
    x.lineWidth = 1.6;
    x.strokeRect(rx, r1y, rw, r1h);
    f.tx(x, '前提：他得看得懂你的好', rx + 20, r1y + 24, { size: 26, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'PREMISE: MAKE YOUR VALUE VISIBLE', rx + 20, r1y + 52, { size: 14, weight: 700, color: '#a8dcff' });
    x.restore();
  }

  // Row 2: 4 Concrete Proof Assets (2x2 Grid, speech-synced at 76.10, 76.85, 77.60, 78.35)
  const proofs = [
    { num: '01', cn: '质检标准', en: 'QC Standards' },
    { num: '02', cn: '研发细节', en: 'R&D Details' },
    { num: '03', cn: '真实车间', en: 'Real Workshop' },
    { num: '04', cn: '过往解题案例', en: 'Solved Cases' },
  ];
  const gapX = 20, gapY = 12;
  const cw = (iw - gapX) / 2; // 432
  const ch = 72;
  const gTop = bodyY + 96;

  proofs.forEach((p, i) => {
    const u = easeOut(t, proofAt[i], proofAt[i] + 0.36);
    if (u <= 0) return;
    const col = i % 2, row = Math.floor(i / 2);
    const px = ix + col * (cw + gapX);
    const py = gTop + row * (ch + gapY) + (1 - u) * 10;

    x.save();
    x.globalAlpha = a * u;
    x.fillStyle = 'rgba(10, 24, 42, 0.92)';
    x.fillRect(px, py, cw, ch);
    x.fillStyle = SKY;
    x.fillRect(px, py, 4, ch);
    x.strokeStyle = 'rgba(79, 179, 255, 0.44)';
    x.lineWidth = 1.4;
    x.strokeRect(px, py, cw, ch);

    f.mono(x, p.num, px + 20, py + ch / 2, { size: 21, weight: 800, color: CYAN });
    f.tx(x, p.cn, px + 60, py + ch / 2, { size: 27, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, p.en, px + cw - 18, py + ch / 2, { size: 15, weight: 600, color: '#9ab6d1', align: 'right' });
    x.restore();
  });

  // Row 3: Delivery Channel Amplifier (79.85s)
  if (uChan > 0) {
    const cy = gTop + ch * 2 + gapY + 14, h3 = 54; // bodyY + 266
    x.save();
    x.globalAlpha = a * uChan;
    x.fillStyle = 'rgba(14, 30, 52, 0.92)';
    x.fillRect(ix, cy, iw, h3);
    x.fillStyle = BLUE;
    x.fillRect(ix, cy, 5, h3);
    x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
    x.lineWidth = 1.4;
    x.strokeRect(ix, cy, iw, h3);

    f.tx(x, '海外社媒  +  AI 多语言内容', ix + 24, cy + h3 / 2, {
      size: 26, weight: 900, font: SANS, color: SKY, align: 'left',
    });
    f.tx(x, '→  清清楚楚摆在台面上', ix + iw - 24, cy + h3 / 2, {
      size: 25, weight: 800, font: SANS, color: WHITE, align: 'right',
    });
    x.restore();
  }

  // Row 4: Buyer Perception (85.55 / 86.60 / 87.95) -> Deepen Moat (92.25)
  if (uRisk > 0) {
    const sy = bodyY + 334, sh = 72; // 696..768 inside panel bottom 788
    x.save();
    x.globalAlpha = a * uRisk;
    x.fillStyle = uMoat > 0.1 ? 'rgba(0, 145, 255, 0.24)' : 'rgba(8, 26, 46, 0.96)';
    x.fillRect(ix, sy, iw, sh);
    x.fillStyle = CYAN;
    x.fillRect(ix, sy, 6, sh);
    x.strokeStyle = 'rgba(56, 217, 245, 0.78)';
    x.lineWidth = 1.6;
    x.strokeRect(ix, sy, iw, sh);

    if (uMoat < 0.95) {
      x.save();
      x.globalAlpha = a * uRisk * (1 - uMoat);
      f.tx(x, '✓ 风险更低', ix + 24, sy + sh / 2, { size: 26, weight: 900, font: SANS, color: CYAN, align: 'left' });
      if (uComm > 0) {
        f.tx(x, '✓ 沟通更省心', ix + 198, sy + sh / 2, { size: 26, weight: 900, font: SANS, color: CYAN, align: 'left', a: uComm });
      }
      if (uNoP > 0) {
        f.tx(x, '→  不再只拿最低价压你', ix + iw - 22, sy + sh / 2, {
          size: 26, weight: 900, font: SANS, color: WHITE, align: 'right', a: uNoP,
        });
      }
      x.restore();
    }

    if (uMoat > 0) {
      x.save();
      x.globalAlpha = a * uMoat;
      f.tx(x, '大环境我们改不了  →  把自己的信任护城河挖深', ix + 26, sy + sh / 2, {
        size: 27, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 0.8,
      });
      f.mono(x, 'DEEPEN YOUR MOAT', ix + iw - 22, sy + sh / 2, {
        size: 16, weight: 800, color: CYAN, align: 'right',
      });
      x.restore();
    }
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 6. ACT 6 (94.85s..105.85s): Discussion & Light Salon CTA Card
//    Industry Comment Prompt (95.03/98.50) -> Global Expansion Salon (100.15/103.30)
// ============================================================================
export function salonCtaCard(f, x, t, {
  at = 94.90,
  pillAt = 98.45,
  salonAt = 100.15,
  topicAt = 103.25,
  outAt = 105.85,
  top = 264,
  height = 378,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uPill = easeOutBack(t, pillAt, pillAt + 0.42);
  const uSalon = easeOut(t, salonAt, salonAt + 0.45);
  const uTopic = easeOut(t, topicAt, topicAt + 0.45);

  const curH = 216 + (height - 216) * uSalon;

  x.save();
  x.globalAlpha = a;
  x.fillStyle = 'rgba(7, 14, 24, 0.94)';
  x.fillRect(X0, top, W_GRID, curH);

  const g = x.createLinearGradient(X0, top, X0, top + 160);
  g.addColorStop(0, 'rgba(0, 145, 255, 0.20)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 160);

  x.fillStyle = BLUE;
  x.fillRect(X0, top, W_GRID, 5);
  x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
  x.lineWidth = 1.6;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, curH - 1.5);
  f.brackets(x, X0, top, W_GRID, curH, CYAN, 0.9, 20);

  f.mono(x, 'DISCUSSION & SALON  ·  评论交流与线下共创', CX, top + 38, {
    size: 19, weight: 700, color: SKY, align: 'center', ls: 1.8,
  });

  // Top question (95.03s)
  f.tx(x, '你的产品最近受关税或汇率影响大吗？', CX, top + 84, {
    size: 31, weight: 800, font: SANS, color: '#e3edf8', ls: 1,
  });

  // Comment Pill (98.45s)
  if (uPill > 0) {
    x.save();
    x.translate(CX, top + 154);
    const sc = 0.88 + 0.12 * Math.min(1.06, uPill);
    x.scale(sc, sc);
    const pw = 500, ph = 72;
    x.fillStyle = BLUE;
    x.shadowColor = 'rgba(0, 145, 255, 0.60)';
    x.shadowBlur = 22;
    x.fillRect(-pw / 2, -ph / 2, pw, ph);
    x.shadowBlur = 0;
    x.strokeStyle = '#8ad4ff';
    x.lineWidth = 2;
    x.strokeRect(-pw / 2, -ph / 2, pw, ph);
    f.tx(x, '评论区聊聊你的行业', 0, 2, { size: 38, weight: 900, font: SERIF, color: WHITE, ls: 2.5 });
    x.restore();
  }

  // Light Salon Bridge (100.15s)
  if (uSalon > 0) {
    f.line(x, X0 + 72, top + 216, X0 + W_GRID - 72, top + 216, 'rgba(79, 179, 255, 0.35)', 1.2, uSalon);
    f.tx(x, '下场「出海新局沙龙」继续拆解', CX, top + 258, {
      size: 36, weight: 900, font: SANS, color: CYAN, ls: 1.8, a: uSalon,
    });
  }

  // Core Shift Topic (103.25s)
  if (uTopic > 0) {
    f.tx(x, '怎么从「拼低价」  →  转到「拼信任」', CX, top + 308, {
      size: 30, weight: 800, font: SANS, color: WHITE, ls: 1.2, a: uTopic,
    });
    f.mono(x, 'GLOBAL EXPANSION SALON  ·  FROM PRICE WAR TO TRUST PREMIUM', CX, top + 346, {
      size: 16, weight: 600, color: '#90aec9', align: 'center', a: uTopic,
    });
  }

  x.restore();
}
