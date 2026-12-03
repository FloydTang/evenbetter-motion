// Reusable Canvas graphics for M07 (Black Friday AI Shopping Signal for B2B Exporters).
// Grid: x=72..1008 (w=936), stage graphics zone y=264..796 (max height 532) cleanly above portrait hair top (y>=820).
// Factual redline: NO unverified percentages or dollar figures; qualitative comparisons only + [ 示意对比 · ILLUSTRATIVE ].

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
  tag = '示意对比 · ILLUSTRATIVE', accent = BLUE,
}) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = 'rgba(7, 12, 20, 0.93)';
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, accent === RED ? 'rgba(229, 72, 77, 0.14)' : 'rgba(0, 145, 255, 0.14)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === RED ? 'rgba(229, 72, 77, 0.42)' : 'rgba(79, 179, 255, 0.36)';
  x.lineWidth = 1.5;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, accent === RED ? RED : SKY, 0.88, 18);

  let curX = X0 + 26;
  if (badge) {
    x.font = `700 18px ${MONO}`;
    const bw = x.measureText(badge).width + 24;
    x.fillStyle = accent === RED ? 'rgba(229, 72, 77, 0.20)' : 'rgba(0, 145, 255, 0.20)';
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

// ============================================================================
// 1. ACT 1 (0.0s..17.75s): Black Friday AI Traffic Conversion Signal
//    Qualitative comparison ONLY — zero unverified numbers!
// ============================================================================
export function openingSignalCard(f, x, t, {
  at = 0.25,
  chatAt = 2.65,
  volAt = 4.85,
  convAt = 7.00,
  b2cAt = 11.40,
  b2bAt = 14.10,
  outAt = 17.75,
  top = 264,
  height = 528,
} = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uChat = easeOut(t, chatAt, chatAt + 0.45);
  const uVol = easeOut(t, volAt, volAt + 0.70);
  const uConv = easeOut(t, convAt, convAt + 0.95);
  const uB2c = easeOut(t, b2cAt, b2cAt + 0.45);
  const uB2b = easeOut(t, b2bAt, b2bAt + 0.50);

  // Dynamically expand card height when B2C->B2B bridge enters at 11.40s (zero empty void before then!)
  const curH = 408 + (height - 408) * uB2c;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'BLACK FRIDAY · SIGNAL',
    title: '黑五 AI 购物数据信号',
    sub: 'HIGHER CONVERSION FROM AI TRAFFIC',
    tag: '示意对比 · ILLUSTRATIVE',
  });

  x.save();
  x.globalAlpha = a;

  // Background subtle atmospheric typography before bars fill
  if (uVol < 0.95) {
    x.save();
    x.globalAlpha = a * (0.12 * (1 - uVol * 0.65));
    f.tx(x, '黑五 AI 购物数据', CX, bodyY + 115, { size: 88, weight: 900, font: SERIF, color: SKY, ls: 6 });
    x.restore();
  }

  // Row 0: AI Chat Traffic Source + animated signal pulse wave (2.65s)
  const waveY = bodyY + 34;
  if (uChat > 0) {
    x.save();
    x.globalAlpha = a * uChat;
    const pillX = X0 + 28, pillW = 248, pillH = 54;
    x.fillStyle = 'rgba(0, 145, 255, 0.16)';
    x.fillRect(pillX, waveY - 27, pillW, pillH);
    x.fillStyle = BLUE;
    x.fillRect(pillX, waveY - 27, 5, pillH);
    x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
    x.lineWidth = 1.4;
    x.strokeRect(pillX, waveY - 27, pillW, pillH);
    f.tx(x, 'AI 聊天入口', pillX + 24, waveY - 6, { size: 26, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'AI CHAT DISCOVERY', pillX + 24, waveY + 17, { size: 14, weight: 600, color: '#9cd3ff' });

    // Minimalist live signal wave right of pill
    const wx0 = pillX + pillW + 24, wx1 = X0 + W_GRID - 28;
    const wlen = (wx1 - wx0) * uChat;
    x.strokeStyle = 'rgba(79, 179, 255, 0.25)';
    x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(wx0, waveY); x.lineTo(wx1, waveY); x.stroke();

    x.save();
    x.strokeStyle = CYAN;
    x.lineWidth = 2.6;
    x.shadowColor = 'rgba(56, 217, 245, 0.7)';
    x.shadowBlur = 10;
    x.beginPath();
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const px = wx0 + wlen * frac;
      const env = Math.sin(frac * Math.PI);
      const amp = 14 * env * (0.5 + 0.5 * uConv);
      const py = waveY + Math.sin(frac * 18 - t * 5.2) * amp;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
    x.restore();

    // Right status indicator
    f.mono(x, 'OVERSEAS BUYERS', wx1, waveY - 18, { size: 15, weight: 700, color: SKY, align: 'right' });
    x.restore();
  }

  // Qualitative Comparison Bars Zone
  const barX = X0 + 258, barW = 452;
  const baseFrac = 0.44;
  const basePx = barX + barW * baseFrac;

  // Row 1: Traffic Volume (4.85s) — modest volume
  const r1Y = bodyY + 112;
  if (uVol > 0) {
    x.save();
    x.globalAlpha = a * uVol;
    f.tx(x, '总访问人数', X0 + 28, r1Y + 12, { size: 28, weight: 800, font: SANS, color: '#d5e0ec', align: 'left' });
    f.mono(x, 'Traffic Volume', X0 + 28, r1Y + 42, { size: 17, weight: 500, color: GREY });

    // Track
    const ty = r1Y + 8, th = 36;
    x.fillStyle = 'rgba(24, 36, 52, 0.92)';
    x.fillRect(barX, ty, barW, th);
    x.strokeStyle = 'rgba(110, 140, 170, 0.24)';
    x.lineWidth = 1;
    x.strokeRect(barX, ty, barW, th);

    // Muted moderate fill (qualitative)
    const fillW = barW * 0.30 * uVol;
    x.fillStyle = '#5f7690';
    x.fillRect(barX, ty + 4, fillW, th - 8);

    // Qualitative badge on right
    f.tx(x, '占比尚小', X0 + W_GRID - 28, r1Y + 14, { size: 26, weight: 800, font: SANS, color: GREY, align: 'right' });
    f.mono(x, 'Modest Share', X0 + W_GRID - 28, r1Y + 42, { size: 16, weight: 600, color: MUTED, align: 'right' });
    x.restore();
  }

  // Row 2: Order Conversion Rate (7.00s) — surges well past traditional baseline
  const r2Y = bodyY + 214;
  if (uConv > 0) {
    x.save();
    x.globalAlpha = a * clamp01(uConv * 2.2);
    f.tx(x, '下单转化率', X0 + 28, r2Y + 12, { size: 28, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'Conversion Rate', X0 + 28, r2Y + 42, { size: 17, weight: 600, color: SKY });

    const ty = r2Y + 8, th = 40;
    x.fillStyle = 'rgba(24, 36, 52, 0.92)';
    x.fillRect(barX, ty, barW, th);
    x.strokeStyle = 'rgba(79, 179, 255, 0.30)';
    x.lineWidth = 1.2;
    x.strokeRect(barX, ty, barW, th);

    const curW = barW * 0.88 * uConv;
    const baseEnd = Math.min(curW, barW * baseFrac);
    x.fillStyle = BLUE;
    x.fillRect(barX, ty + 4, Math.max(0, baseEnd), th - 8);

    if (curW > barW * baseFrac) {
      const sg = x.createLinearGradient(basePx, ty, barX + curW, ty);
      sg.addColorStop(0, '#00a6ff');
      sg.addColorStop(1, CYAN);
      x.save();
      x.fillStyle = sg;
      x.shadowColor = 'rgba(56, 217, 245, 0.72)';
      x.shadowBlur = 16;
      x.fillRect(basePx, ty + 2, curW - barW * baseFrac, th - 4);
      x.restore();
    }

    // Dashed Traditional Baseline vertical marker
    const uBase = easeOut(t, convAt + 0.15, convAt + 0.55);
    x.save();
    x.strokeStyle = AMBER;
    x.lineWidth = 2.5;
    x.setLineDash([6, 4]);
    x.beginPath();
    x.moveTo(basePx, ty - 14);
    x.lineTo(basePx, ty + th + 12);
    x.stroke();
    x.setLineDash([]);
    f.mono(x, '传统流量基准', basePx, ty - 24, { size: 16, weight: 700, color: '#ffd175', align: 'center', a: uBase });
    x.restore();

    // Qualitative surge label (NO percentages!)
    const uTag = easeOut(t, convAt + 0.45, convAt + 0.90);
    f.tx(x, '明显高出一截', X0 + W_GRID - 28, r2Y + 14, { size: 26, weight: 900, font: SANS, color: CYAN, align: 'right', a: uTag });
    f.mono(x, 'Much Higher', X0 + W_GRID - 28, r2Y + 42, { size: 16, weight: 700, color: '#9ed8ff', align: 'right', a: uTag });
    x.restore();
  }

  // Bottom Bridge: B2C News -> B2B Export Alert (11.40s -> 14.10s)
  if (uB2c > 0) {
    const by = top + height - 102;
    f.line(x, X0 + 26, by - 14, X0 + W_GRID - 26, by - 14, 'rgba(90, 120, 152, 0.30)', 1.2, uB2c);

    // Left pill: Surface B2C news
    x.save();
    x.globalAlpha = a * uB2c;
    const lw = 382, bh = 72;
    x.fillStyle = 'rgba(22, 30, 42, 0.88)';
    x.fillRect(X0 + 28, by, lw, bh);
    x.fillStyle = '#687d94';
    x.fillRect(X0 + 28, by, 4, bh);
    x.strokeStyle = 'rgba(130, 150, 174, 0.32)';
    x.lineWidth = 1.2;
    x.strokeRect(X0 + 28, by, lw, bh);
    f.tx(x, '表象：C 端零售黑五新闻', X0 + 48, by + 25, { size: 25, weight: 700, font: SANS, color: '#c8d6e5', align: 'left' });
    f.mono(x, 'SURFACE: RETAIL BLACK FRIDAY', X0 + 48, by + 53, { size: 15, weight: 600, color: MUTED });
    x.restore();

    // Arrow + Right pill: B2B Exporter Signal
    if (uB2b > 0) {
      x.save();
      x.globalAlpha = a * uB2b;
      f.tx(x, '→', X0 + 28 + lw + 34, by + bh / 2, { size: 34, weight: 900, font: SANS, color: CYAN });

      const rx = X0 + 28 + lw + 68, rw = W_GRID - 56 - lw - 68;
      x.fillStyle = 'rgba(0, 145, 255, 0.18)';
      x.fillRect(rx, by, rw, bh);
      x.fillStyle = CYAN;
      x.fillRect(rx, by, 5, bh);
      x.strokeStyle = 'rgba(79, 179, 255, 0.72)';
      x.lineWidth = 1.6;
      x.strokeRect(rx, by, rw, bh);
      f.tx(x, '实质：给 B2B 外贸的提醒', rx + 20, by + 25, { size: 26, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, 'REALITY: B2B EXPORTER WAKE-UP', rx + 20, by + 53, { size: 15, weight: 700, color: '#9ad4ff' });
      x.restore();
    }
  }

  x.restore();
}

// ============================================================================
// 2. ACT 2 (22.35s..46.95s): Dual-Path Comparison
//    Left: Traditional Keyword Browsing  vs  Right: AI Pre-Screened Intent
// ============================================================================
export function dualPathCompare(f, x, t, {
  at = 22.40,
  leftRowAt = [26.05, 27.10, 30.30],
  rightAt = 32.97,
  rightRowAt = [34.90, 37.80, 40.90],
  concludeAt = 43.75,
  outAt = 46.95,
  top = 264,
  height = 532,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.28, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: 'PATH COMPARE',
    title: '买家找供应商：两条路径对比',
    sub: 'TRADITIONAL BROWSING VS AI-FILTERED INTENT',
    tag: '示意对比 · ILLUSTRATIVE',
  });

  const uRight = easeOut(t, rightAt, rightAt + 0.50);
  const uDone = easeOut(t, concludeAt, concludeAt + 0.45);
  const gutter = 20;
  const colW = (W_GRID - 52 - gutter) / 2; // (884 - 20) / 2 = 432
  const lx = X0 + 26;
  const rx = lx + colW + gutter;
  const colH = 350;

  const cols = [
    {
      x0: lx, cx: lx + colW / 2, isRight: false,
      title: '传统关键词瞎逛', en: 'TRADITIONAL SEARCH',
      times: leftRowAt,
      rows: [
        ['自己搜关键词', 'Manual keyword guessing'],
        ['翻几十页 · 广告堆', 'Endless pages & ad clutter'],
        ['疲劳流失 · 低转化', 'Fatigue → low conversion'],
      ],
    },
    {
      x0: rx, cx: rx + colW / 2, isRight: true,
      title: 'AI 预沟通初筛', en: 'AI-FILTERED INTENT',
      times: rightRowAt,
      rows: [
        ['先聊需求 · 预算 · 标准', 'Clarify needs & specs first'],
        ['AI 全网信息过一遍', 'AI scans & filters options'],
        ['精准筛出 3–5 家候选', 'Top 3–5 matched shortlist'],
      ],
    },
  ];

  x.save();
  cols.forEach((c) => {
    const active = !c.isRight || uRight > 0.05;
    const colAlpha = c.isRight ? 0.24 + 0.76 * uRight : (uRight > 0.5 ? 0.72 : 1);

    x.save();
    x.globalAlpha = a * colAlpha;

    x.fillStyle = c.isRight ? 'rgba(6, 19, 36, 0.94)' : 'rgba(15, 20, 28, 0.90)';
    x.fillRect(c.x0, bodyY + 4, colW, colH);
    x.fillStyle = c.isRight ? (active ? BLUE : '#2a3a4d') : '#617082';
    x.fillRect(c.x0, bodyY + 4, colW, 4);
    x.strokeStyle = c.isRight
      ? `rgba(79, 179, 255, ${0.22 + 0.56 * uRight})`
      : 'rgba(130, 146, 166, 0.30)';
    x.lineWidth = c.isRight && active ? 1.8 : 1.2;
    x.strokeRect(c.x0 + 0.75, bodyY + 4.75, colW - 1.5, colH - 1.5);

    f.tx(x, c.title, c.cx, bodyY + 38, {
      size: 32, weight: 900, font: SERIF,
      color: c.isRight ? (active ? SKY : '#52657a') : '#d2dce6', ls: 1.5,
    });
    f.mono(x, c.en, c.cx, bodyY + 68, {
      size: 16, weight: 700,
      color: c.isRight ? (active ? '#9ad2ff' : '#4a5a6b') : '#8899ab', align: 'center',
    });
    f.line(x, c.x0 + 18, bodyY + 86, c.x0 + colW - 18, bodyY + 86,
      c.isRight ? 'rgba(79, 179, 255, 0.30)' : 'rgba(130, 146, 166, 0.24)', 1.2);

    const rTop = bodyY + 98;
    const rH = 74, rGap = 10;
    c.rows.forEach(([zh, en], i) => {
      const uRow = easeOut(t, c.times[i], c.times[i] + 0.38);
      if (uRow <= 0) return;
      const ry = rTop + i * (rH + rGap) + (1 - uRow) * 10;
      const isRisk = !c.isRight && i === 2;
      const isWin = c.isRight && i === 2;

      x.save();
      x.globalAlpha = a * colAlpha * uRow;
      x.fillStyle = isWin
        ? 'rgba(0, 145, 255, 0.22)'
        : c.isRight ? 'rgba(0, 145, 255, 0.09)'
        : isRisk ? 'rgba(229, 72, 77, 0.14)' : 'rgba(255, 255, 255, 0.035)';
      x.fillRect(c.x0 + 16, ry, colW - 32, rH);

      x.fillStyle = isWin ? CYAN : c.isRight ? SKY : isRisk ? RED : '#65778c';
      x.fillRect(c.x0 + 16, ry, 4, rH);

      if (isWin) {
        x.strokeStyle = 'rgba(56, 217, 245, 0.65)';
        x.lineWidth = 1.4;
        x.strokeRect(c.x0 + 16, ry, colW - 32, rH);
      }

      f.mono(x, `0${i + 1}`, c.x0 + 34, ry + 26, {
        size: 19, weight: 800, color: isWin ? CYAN : c.isRight ? SKY : isRisk ? '#ff8086' : '#7f92a6',
      });
      f.tx(x, zh, c.x0 + 74, ry + 26, {
        size: zh.length >= 10 ? 25 : 27, weight: 800, font: SANS,
        color: isWin ? WHITE : c.isRight ? WHITE : isRisk ? '#ff999e' : '#e0e8f0', align: 'left',
      });
      f.tx(x, en, c.x0 + 74, ry + 54, {
        size: 17, weight: 600, font: EN_SANS,
        color: isWin ? '#b5e8ff' : c.isRight ? '#96c8f2' : isRisk ? '#dfa0a4' : '#8ea0b3', align: 'left',
      });
      x.restore();
    });

    x.restore();
  });

  // Bottom Pre-Qualified Conclusion Bar (43.75s)
  if (uDone > 0) {
    const sy = bodyY + colH + 16;
    const sh = 50;
    x.save();
    x.globalAlpha = a * uDone;
    x.fillStyle = 'rgba(0, 145, 255, 0.18)';
    x.fillRect(lx, sy, W_GRID - 52, sh);
    x.fillStyle = CYAN;
    x.fillRect(lx, sy, 6, sh);
    x.strokeStyle = 'rgba(79, 179, 255, 0.65)';
    x.lineWidth = 1.4;
    x.strokeRect(lx, sy, W_GRID - 52, sh);
    f.tx(x, '点进你页面时，买家已完成大半功课', lx + 26, sy + sh / 2, {
      size: 27, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1,
    });
    f.mono(x, 'PRE-QUALIFIED INTENT', lx + W_GRID - 52 - 22, sy + sh / 2, {
      size: 17, weight: 700, color: CYAN, align: 'right',
    });
    x.restore();
  }
  x.restore();
}

// ============================================================================
// 3. ACT 3 (46.95s..72.50s): B2B Procurement Funnel & 3 Hard-Evidence Gate
// ============================================================================
export function b2bFunnelCard(f, x, t, {
  at = 47.00,
  humanAt = 50.15,
  aiScreenAt = 54.00,
  diligenceAt = 59.10,
  gateIntroAt = 62.10,
  proofAt = [63.50, 64.90, 66.35],
  blockAt = 67.75,
  noQuoteAt = 70.25,
  outAt = 72.50,
  top = 264,
  height = 532,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.28, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uHuman = easeOut(t, humanAt, humanAt + 0.45);
  const uAi = easeOut(t, aiScreenAt, aiScreenAt + 0.50);
  const uDil = easeOut(t, diligenceAt, diligenceAt + 0.40);
  const uGate = easeOut(t, gateIntroAt, gateIntroAt + 0.40);
  const uBlock = easeOut(t, blockAt, blockAt + 0.45);
  const uNoQ = easeOutBack(t, noQuoteAt, noQuoteAt + 0.45);

  // Progressive dynamic height: tight around Stage 1 -> expands for 3 Proofs -> expands for Red Block!
  const curH = 224 + 188 * uGate + (height - 412) * uBlock;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'B2B REALITY',
    title: 'B2B 采购现实：AI 把关前期初筛',
    sub: 'AI PRE-SCREENING GATE & 3 MUST-HAVE PROOFS',
    tag: '示意流程 · ILLUSTRATIVE',
    accent: t >= blockAt ? RED : BLUE,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  x.save();

  // Stage 1: Reality Split (Human Payment vs AI Pre-Screening)
  const topRowY = bodyY + 8, topRowH = 96;
  const leftW = 352, rightW = innerW - leftW - 18;
  if (uHuman > 0) {
    x.save();
    x.globalAlpha = a * uHuman;
    x.fillStyle = 'rgba(20, 28, 40, 0.85)';
    x.fillRect(innerX, topRowY, leftW, topRowH);
    x.fillStyle = '#687d94';
    x.fillRect(innerX, topRowY, 4, topRowH);
    x.strokeStyle = 'rgba(130, 150, 174, 0.30)';
    x.lineWidth = 1.2;
    x.strokeRect(innerX, topRowY, leftW, topRowH);
    f.mono(x, 'FINAL PAYMENT · 少用 AI', innerX + 20, topRowY + 24, { size: 15, weight: 700, color: '#8fa5bc' });
    f.tx(x, '大单货款：真人决策', innerX + 20, topRowY + 56, { size: 28, weight: 800, font: SANS, color: '#d0dce8', align: 'left' });
    f.tx(x, 'Humans still approve large wire transfers', innerX + 20, topRowY + 81, { size: 15, weight: 600, font: EN_SANS, color: MUTED, align: 'left' });
    x.restore();
  }
  if (uAi > 0) {
    const rx = innerX + leftW + 18;
    x.save();
    x.globalAlpha = a * uAi;
    x.fillStyle = 'rgba(0, 145, 255, 0.16)';
    x.fillRect(rx, topRowY, rightW, topRowH);
    x.fillStyle = CYAN;
    x.fillRect(rx, topRowY, 5, topRowH);
    x.strokeStyle = 'rgba(79, 179, 255, 0.72)';
    x.lineWidth = 1.6;
    x.strokeRect(rx, topRowY, rightW, topRowH);
    f.mono(x, 'SHORTLIST & SPEC AUDIT · AI 接管', rx + 20, topRowY + 24, { size: 15, weight: 700, color: CYAN });
    f.tx(x, '前期初筛 & 参数对比：用 AI', rx + 20, topRowY + 56, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
    if (uDil > 0) {
      f.tx(x, '≡ 就像客户背调 · Automated Vendor Due Diligence', rx + 20, topRowY + 81, {
        size: 16, weight: 700, font: EN_SANS, color: '#a8dcff', align: 'left', a: uDil,
      });
    }
    x.restore();
  }

  // Funnel connector arrow into 3 Hard Proofs
  if (uGate > 0) {
    const gy = topRowY + topRowH + 26;
    f.line(x, innerX, gy, innerX + 220, gy, 'rgba(79, 179, 255, 0.35)', 1.2, a * uGate);
    f.line(x, innerX + innerW - 220, gy, innerX + innerW, gy, 'rgba(79, 179, 255, 0.35)', 1.2, a * uGate);
    f.mono(x, '▼  AI 初筛必查 3 项硬证据  ·  3 MUST-HAVE PROOFS  ▼', CX, gy, {
      size: 17, weight: 700, color: SKY, align: 'center', a: a * uGate,
    });
  }

  // Stage 2: 3 Hard-Evidence Cards (strictly speech-synced at 63.50, 64.90, 66.35)
  const proofs = [
    { num: '01', cn: '清晰产品参数', en: 'Clear Product Specs', note: '结构化指标可对比' },
    { num: '02', cn: '真实应用场景', en: 'Real Use Cases', note: '解决什么行业痛点' },
    { num: '03', cn: '靠谱信任证据', en: 'Verifiable Proof', note: '检测报告 · 车间实拍' },
  ];
  const cardGap = 16;
  const cardW = (innerW - cardGap * 2) / 3; // 284
  const cardY = bodyY + 148, cardH = 148;

  proofs.forEach((p, i) => {
    const uP = easeOut(t, proofAt[i], proofAt[i] + 0.42);
    if (uP <= 0) return;
    const cx0 = innerX + i * (cardW + cardGap);
    const cy = cardY + (1 - uP) * 14;
    const isWarn = uBlock > 0.1;

    x.save();
    x.globalAlpha = a * uP;
    x.fillStyle = isWarn ? 'rgba(26, 16, 22, 0.92)' : 'rgba(10, 24, 42, 0.92)';
    x.fillRect(cx0, cy, cardW, cardH);
    x.fillStyle = isWarn ? RED : BLUE;
    x.fillRect(cx0, cy, cardW, 4);
    x.strokeStyle = isWarn ? 'rgba(229, 72, 77, 0.60)' : 'rgba(79, 179, 255, 0.45)';
    x.lineWidth = 1.4;
    x.strokeRect(cx0, cy, cardW, cardH);

    f.mono(x, isWarn ? `MISSING ${p.num}` : `PROOF ${p.num}`, cx0 + 18, cy + 28, {
      size: 16, weight: 800, color: isWarn ? '#ff8489' : SKY,
    });
    f.tx(x, p.cn, cx0 + 18, cy + 68, { size: 30, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.tx(x, p.en, cx0 + 18, cy + 101, { size: 17, weight: 600, font: EN_SANS, color: isWarn ? '#e0a5a8' : '#9ad2ff', align: 'left' });
    f.tx(x, p.note, cx0 + 18, cy + 128, { size: 17, weight: 500, font: SANS, color: GREY, align: 'left' });
    x.restore();
  });

  // Stage 3: Blocked Before RFQ Warning Gate (67.75s -> 70.25s)
  if (uBlock > 0) {
    const by = bodyY + 314, bh = 104;
    x.save();
    x.globalAlpha = a * uBlock;
    x.fillStyle = 'rgba(34, 10, 15, 0.96)';
    x.fillRect(innerX, by, innerW, bh);
    x.fillStyle = RED;
    x.fillRect(innerX, by, 7, bh);
    x.strokeStyle = RED;
    x.lineWidth = 2;
    x.setLineDash([8, 5]);
    x.strokeRect(innerX + 1, by + 1, innerW - 2, bh - 2);
    x.setLineDash([]);

    f.tx(x, '✕  缺这 3 项 → 直接挡在 AI 初筛名单外', CX, by + 34, {
      size: 32, weight: 900, font: SANS, color: '#ff8288', ls: 1.2,
    });

    if (uNoQ > 0) {
      x.save();
      x.globalAlpha = a * clamp01(uNoQ);
      f.tx(x, '连后面报价的机会都没有  ·  NO RFQ OPPORTUNITY', CX, by + 76, {
        size: 25, weight: 800, font: SANS, color: WHITE, ls: 1,
      });
      x.restore();
    }
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 4. ACT 4A (72.50s..84.60s): 3 Public Asset Action Pillars
// ============================================================================
export function actionAssetsCard(f, x, t, {
  at = 72.60,
  pillarAt = [76.50, 79.05, 80.35],
  concludeAt = 82.05,
  outAt = 84.60,
  top = 264,
  height = 468,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.28, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: 'ACTION PLAN',
    title: '外贸工厂现在该做什么？',
    sub: 'TURN REAL CAPABILITY INTO AI-READABLE PUBLIC ASSETS',
    tag: '落地动作 · PLAYBOOK',
  });

  const innerX = X0 + 26, innerW = W_GRID - 52;
  const uDone = easeOut(t, concludeAt, concludeAt + 0.45);

  x.save();
  x.globalAlpha = a;

  // Intro line right when speaking 72.7s "别再觉得 AI 搜索离工厂很远"
  f.tx(x, '别再觉得 AI 搜索离工厂很远 — 立刻把真实能力搬上网', CX, bodyY + 26, {
    size: 26, weight: 700, font: SANS, color: '#c4d8ec', ls: 1,
  });

  const pillars = [
    { num: '01', cn: '公开资产', en: 'Public Assets', desc: '真实能力翻译上网' },
    { num: '02', cn: 'AI 搜得到', en: 'AI-Discoverable', desc: '参数证据结构清晰' },
    { num: '03', cn: '买家看得懂', en: 'Buyer-Readable', desc: '应用场景一目了然' },
  ];
  const gap = 18;
  const cw = (innerW - gap * 2) / 3; // 282
  const cy0 = bodyY + 62, ch = 204;

  pillars.forEach((p, i) => {
    const u = easeOutBack(t, pillarAt[i], pillarAt[i] + 0.48);
    if (u <= 0) return;
    const cx0 = innerX + i * (cw + gap);
    const lift = (1 - Math.min(1, u)) * 18;

    x.save();
    x.globalAlpha = a * clamp01(u * 1.4);
    x.fillStyle = 'rgba(8, 22, 42, 0.94)';
    x.fillRect(cx0, cy0 + lift, cw, ch);

    const g = x.createLinearGradient(cx0, cy0, cx0, cy0 + 90);
    g.addColorStop(0, 'rgba(0, 145, 255, 0.24)');
    g.addColorStop(1, 'rgba(0, 145, 255, 0)');
    x.fillStyle = g;
    x.fillRect(cx0, cy0 + lift, cw, 90);

    x.fillStyle = CYAN;
    x.fillRect(cx0, cy0 + lift, cw, 4);
    x.strokeStyle = 'rgba(79, 179, 255, 0.62)';
    x.lineWidth = 1.6;
    x.strokeRect(cx0, cy0 + lift, cw, ch);

    const mid = cx0 + cw / 2;
    f.mono(x, `STEP ${p.num}`, mid, cy0 + lift + 36, { size: 18, weight: 800, color: SKY, align: 'center', ls: 1.2 });
    f.tx(x, p.cn, mid, cy0 + lift + 92, {
      size: 42, weight: 900, font: SERIF, color: WHITE, ls: 2,
      shadow: 'rgba(0, 145, 255, 0.45)', blur: 16,
    });
    f.tx(x, p.en, mid, cy0 + lift + 136, { size: 19, weight: 700, font: EN_SANS, color: CYAN });
    f.tx(x, p.desc, mid, cy0 + lift + 174, { size: 20, weight: 600, font: SANS, color: '#b8cce0' });
    x.restore();
  });

  if (uDone > 0) {
    const sy = bodyY + 288, sh = 60;
    x.save();
    x.globalAlpha = a * uDone;
    x.fillStyle = 'rgba(0, 145, 255, 0.22)';
    x.fillRect(innerX, sy, innerW, sh);
    x.fillStyle = CYAN;
    x.fillRect(innerX, sy, 6, sh);
    x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
    x.lineWidth = 1.6;
    x.strokeRect(innerX, sy, innerW, sh);
    f.tx(x, '稳稳接住这一波高意向流量', innerX + 28, sy + sh / 2, {
      size: 30, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1.5,
    });
    f.mono(x, 'CAPTURE HIGH-INTENT DEMAND', innerX + innerW - 24, sy + sh / 2, {
      size: 17, weight: 700, color: CYAN, align: 'right',
    });
    x.restore();
  }
  x.restore();
}

// ============================================================================
// 5. ACT 4B (84.60s..92.15s): Comments CTA Card
// ============================================================================
export function closingCtaCard(f, x, t, {
  at = 84.65,
  docAt = 86.35,
  subAt = 89.75,
  outAt = 92.15,
  top = 264,
  height = 368,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uDoc = easeOut(t, docAt, docAt + 0.45);
  const uSub = easeOut(t, subAt, subAt + 0.45);

  x.save();
  x.globalAlpha = a;
  x.fillStyle = 'rgba(7, 14, 24, 0.94)';
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 160);
  g.addColorStop(0, 'rgba(0, 145, 255, 0.20)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 160);

  x.fillStyle = BLUE;
  x.fillRect(X0, top, W_GRID, 5);
  x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
  x.lineWidth = 1.6;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, CYAN, 0.9, 20);

  f.mono(x, 'COMMENTS CTA  ·  评论区免费领取', CX, top + 40, {
    size: 20, weight: 700, color: SKY, align: 'center', ls: 2,
  });

  // Glowing Blue Keyword Pill: 评论区打「自查」
  const uPill = easeOutBack(t, at + 0.08, at + 0.50);
  x.save();
  x.translate(CX, top + 118);
  const sc = 0.88 + 0.12 * Math.min(1.06, uPill);
  x.scale(sc, sc);
  const pw = 520, ph = 84;
  x.fillStyle = BLUE;
  x.shadowColor = 'rgba(0, 145, 255, 0.65)';
  x.shadowBlur = 24;
  x.fillRect(-pw / 2, -ph / 2, pw, ph);
  x.shadowBlur = 0;
  x.strokeStyle = '#8ad4ff';
  x.lineWidth = 2;
  x.strokeRect(-pw / 2, -ph / 2, pw, ph);
  f.tx(x, '评论区打「自查」', 0, 2, { size: 46, weight: 900, font: SERIF, color: WHITE, ls: 3 });
  x.restore();

  // Checklist Title (86.35s)
  if (uDoc > 0) {
    f.tx(x, '领《海外买家查厂自查表》', CX, top + 216, {
      size: 44, weight: 900, font: SANS, color: CYAN, ls: 2, a: uDoc,
    });
  }

  // Test Readiness Sub-line (89.75s)
  if (uSub > 0) {
    f.line(x, X0 + 96, top + 258, X0 + W_GRID - 96, top + 258, 'rgba(79, 179, 255, 0.35)', 1.2, uSub);
    f.tx(x, '先看看你的工厂，能不能过得了 AI 初筛', CX, top + 294, {
      size: 28, weight: 700, font: SANS, color: '#dbe8f5', ls: 1, a: uSub,
    });
    f.mono(x, 'COMMENT "自查" FOR THE OVERSEAS BUYER AUDIT CHECKLIST', CX, top + 334, {
      size: 17, weight: 600, color: '#90aec9', align: 'center', a: uSub,
    });
  }

  x.restore();
}
