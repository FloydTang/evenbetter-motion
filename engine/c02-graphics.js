// Reusable Canvas graphics for C02 (Boss Q&A #02: Handle a 15% Price Pushback with AI in 3 Mins).
// Grid: x=72..1008 (w=936), stage graphics zone y=264..796 cleanly above portrait hair top (y>=825).
// Strictly speech-synced ("speak-then-appear", zero spoilers) + real news.tang92.com dark UI integration.

const X0 = 72;
const W_GRID = 936;
const CX = 540;
const WHITE = '#f3f5f8';
const SKY = '#4fb3ff';
const BLUE = '#0091ff';
const CYAN = '#38d9f5';
const TEAL = '#22d3ee';
const GREEN = '#35e092';
const AMBER = '#ffbf47';
const RED = '#e5484d';
const GREY = '#9eb2c7';
const MUTED = '#6a8096';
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

function roundRectPath(x, rx, ry, rw, rh, r) {
  const rad = Math.min(r, rw / 2, rh / 2);
  x.beginPath();
  x.moveTo(rx + rad, ry);
  x.arcTo(rx + rw, ry, rx + rw, ry + rh, rad);
  x.arcTo(rx + rw, ry + rh, rx, ry + rh, rad);
  x.arcTo(rx, ry + rh, rx, ry, rad);
  x.arcTo(rx, ry, rx + rw, ry, rad);
  x.closePath();
}

function drawPanel(f, x, {
  top = 264, height = 528, alpha = 1,
  badge = '', title = '', sub = '',
  tag = '', accent = BLUE,
}) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = 'rgba(7, 12, 20, 0.94)';
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, accent === RED ? 'rgba(229, 72, 77, 0.16)' : 'rgba(0, 145, 255, 0.14)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === RED ? 'rgba(229, 72, 77, 0.48)' : 'rgba(79, 179, 255, 0.38)';
  x.lineWidth = 1.5;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, accent === RED ? RED : SKY, 0.88, 18);

  let curX = X0 + 26;
  if (badge) {
    x.font = `700 17px ${MONO}`;
    const bw = x.measureText(badge).width + 24;
    x.fillStyle = accent === RED ? 'rgba(229, 72, 77, 0.22)' : 'rgba(0, 145, 255, 0.20)';
    x.fillRect(curX, top + 18, bw, 32);
    x.strokeStyle = accent;
    x.lineWidth = 1.2;
    x.strokeRect(curX, top + 18, bw, 32);
    f.mono(x, badge, curX + bw / 2, top + 34, {
      size: 17, weight: 700, color: accent === RED ? '#ff8a8f' : SKY, align: 'center',
    });
    curX += bw + 14;
  }
  if (title) {
    f.tx(x, title, curX, top + 34, { size: 28, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 0.8 });
  }
  if (sub) {
    f.mono(x, sub, X0 + 26, top + 68, { size: 16.5, weight: 600, color: GREY, align: 'left' });
  }
  if (tag) {
    const ty = sub ? top + 68 : top + 34;
    f.mono(x, `[ ${tag} ]`, X0 + W_GRID - 24, ty, { size: 15.5, weight: 700, color: '#86a2be', align: 'right' });
  }
  f.line(x, X0 + 24, top + (sub ? 88 : 64), X0 + W_GRID - 24, top + (sub ? 88 : 64), 'rgba(90, 120, 152, 0.35)', 1);
  x.restore();
  return top + (sub ? 98 : 76);
}

// Expressive crimson hand-drawn double strike-through
function drawHandStrike(x, x0, x1, y, p, alpha = 1) {
  if (p <= 0 || alpha <= 0) return;
  x.save();
  x.globalAlpha = alpha;
  x.strokeStyle = RED;
  x.lineCap = 'round';
  x.lineJoin = 'round';
  x.shadowColor = 'rgba(229, 72, 77, 0.78)';
  x.shadowBlur = 14;

  const p1 = clamp01(p * 1.45);
  if (p1 > 0) {
    x.lineWidth = 8;
    x.beginPath();
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const f = (i / steps) * p1;
      const px = x0 + (x1 - x0) * f;
      const py = y + 7 - 14 * f + Math.sin(f * 13.5) * 2.8;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
  }
  const p2 = clamp01((p - 0.30) / 0.70);
  if (p2 > 0) {
    x.lineWidth = 5;
    x.strokeStyle = '#ff6b72';
    x.beginPath();
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const f = (i / steps) * p2;
      const px = x0 + 18 + (x1 - x0 - 36) * f;
      const py = y - 6 + 12 * f + Math.cos(f * 11.2) * 2.4;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
  }
  x.restore();
}

// ============================================================================
// 1. ACT 1 (0.00s..17.35s): Opening Pain Point + Dry Reply Strike-Through
//    0.71s: 东南亚同行低价报价单 -15%
//    5.65s / 6.73s: 干巴巴错回复 "We have better quality, cannot lower price."
//    9.55s / 10.61s: 划掉 -> 已读不回 · GHOSTED
//    13.29s: AI 3 分钟写出有底气、不卑不亢回复
// ============================================================================
export function openingPainCard(f, x, t, {
  at = 0.22,
  quoteAt = 0.70,
  pctAt = 3.25,
  replyAt = 5.65,
  quoteTextAt = 6.70,
  strikeAt = 9.55,
  ghostAt = 10.55,
  pivotAt = 13.25,
  outAt = 17.35,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uQuote = easeOut(t, quoteAt, quoteAt + 0.42);
  const uPct = easeOutBack(t, pctAt, pctAt + 0.45);
  const uReply = easeOut(t, replyAt, replyAt + 0.45);
  const uQText = easeOut(t, quoteTextAt, quoteTextAt + 0.42);
  const uStrike = easeOut(t, strikeAt, strikeAt + 0.45);
  const uGhost = easeOutBack(t, ghostAt, ghostAt + 0.45);
  const uPivot = easeOut(t, pivotAt, pivotAt + 0.48);

  const isRed = t >= strikeAt - 0.05 && t < pivotAt;
  const isCyan = t >= pivotAt;
  const curH = 228 + 186 * uReply + 108 * Math.max(uGhost, uPivot);

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: isCyan ? '3-MIN AI PLAYBOOK' : isRed ? 'GHOSTED RISK' : 'PAIN POINT',
    title: '客户拿东南亚同行低价压价 15%',
    sub: 'OVERSEAS BUYER PRICE PUSHBACK  ·  -15% COMPETITOR QUOTE',
    tag: isCyan ? '破局思路 · SOLUTION' : isRed ? '高危回复 · RED FLAG' : '外贸痛点 · SCENARIO',
    accent: isRed ? RED : BLUE,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  x.save();
  x.globalAlpha = a;

  // Row 1: Incoming Quote Alert Strip (0.70s -> -15% pop at 3.25s)
  if (uQuote > 0) {
    const r1Y = bodyY + 6, r1H = 104;
    x.save();
    x.globalAlpha = a * uQuote;
    x.fillStyle = 'rgba(13, 22, 36, 0.94)';
    x.fillRect(innerX, r1Y, innerW, r1H);
    x.fillStyle = AMBER;
    x.fillRect(innerX, r1Y, 6, r1H);
    x.strokeStyle = 'rgba(255, 191, 71, 0.42)';
    x.lineWidth = 1.4;
    x.strokeRect(innerX, r1Y, innerW, r1H);

    f.mono(x, 'INCOMING BUYER MESSAGE  ·  客户甩来比价单', innerX + 24, r1Y + 26, {
      size: 16, weight: 700, color: AMBER,
    });
    f.tx(x, '东南亚同行低价报价单来压价', innerX + 24, r1Y + 62, {
      size: 32, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1,
    });
    f.tx(x, 'Southeast Asian competitor quote undercutting your price', innerX + 24, r1Y + 90, {
      size: 16, weight: 600, font: EN_SANS, color: GREY, align: 'left',
    });

    // -15% Pill on right (3.25s)
    if (uPct > 0) {
      const bx = innerX + innerW - 196, by = r1Y + 14, bw = 178, bh = 76;
      const sc = 0.82 + 0.18 * Math.min(1.06, uPct);
      x.save();
      x.translate(bx + bw / 2, by + bh / 2);
      x.scale(sc, sc);
      x.globalAlpha = a * clamp01(uPct * 1.4);
      x.fillStyle = 'rgba(229, 72, 77, 0.22)';
      x.fillRect(-bw / 2, -bh / 2, bw, bh);
      x.strokeStyle = RED;
      x.lineWidth = 2;
      x.strokeRect(-bw / 2, -bh / 2, bw, bh);
      f.tx(x, '-15%', 0, -6, {
        size: 46, weight: 900, font: MONO, color: '#ff787e',
        shadow: 'rgba(229, 72, 77, 0.65)', blur: 16,
      });
      f.mono(x, 'PRICE CUT', 0, 24, { size: 14, weight: 700, color: '#ffb5b8', align: 'center', ls: 1.5 });
      x.restore();
    }
    x.restore();
  }

  // Row 2: Typical Dry Wrong Reply + Crimson Hand Strike (5.65s -> 6.70s -> 9.55s)
  if (uReply > 0) {
    const r2Y = bodyY + 126, r2H = 166;
    x.save();
    x.globalAlpha = a * uReply;
    x.fillStyle = uStrike > 0.1 ? 'rgba(34, 11, 16, 0.94)' : 'rgba(14, 21, 32, 0.94)';
    x.fillRect(innerX, r2Y, innerW, r2H);
    x.fillStyle = uStrike > 0.1 ? RED : '#6e839b';
    x.fillRect(innerX, r2Y, 6, r2H);
    x.strokeStyle = uStrike > 0.1 ? 'rgba(229, 72, 77, 0.62)' : 'rgba(130, 150, 174, 0.34)';
    x.lineWidth = 1.5;
    x.strokeRect(innerX, r2Y, innerW, r2H);

    f.mono(x, uStrike > 0.1 ? '✕  错误示范  ·  DRY REPLY THAT KILLS THE DEAL' : '业务员常见干巴巴回复  ·  TYPICAL DRY REPLY',
      innerX + 24, r2Y + 26, {
        size: 16.5, weight: 700, color: uStrike > 0.1 ? '#ff888d' : '#94aac0',
      });

    if (uQText > 0) {
      const dim = 1 - 0.34 * uStrike;
      x.save();
      x.globalAlpha = a * uReply * uQText * dim;
      f.tx(x, '「我们质量更好，不能降价。」', innerX + 24, r2Y + 76, {
        size: 36, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5,
      });
      f.tx(x, '✕  "We have better quality, cannot lower price."', innerX + 24, r2Y + 126, {
        size: 24, weight: 700, font: EN_SANS, color: uStrike > 0.1 ? '#e2a3a7' : '#b7cadc', align: 'left',
      });
      x.restore();
    }

    // Crimson Hand Strike cleanly crossing BOTH Chinese and English wrong-reply lines (9.55s)
    if (uStrike > 0) {
      drawHandStrike(x, innerX + 22, innerX + 495, r2Y + 76, uStrike, a);
      drawHandStrike(x, innerX + 22, innerX + 585, r2Y + 126, clamp01((uStrike - 0.12) / 0.88), a * 0.92);
    }

    // GHOSTED Crimson Stamp on right (10.55s)
    if (uGhost > 0) {
      const sc = 0.72 + 0.28 * Math.min(1.06, uGhost);
      x.save();
      x.translate(innerX + innerW - 134, r2Y + 94);
      x.rotate(-0.07);
      x.scale(sc, sc);
      x.globalAlpha = a * clamp01(uGhost * 1.3);
      x.fillStyle = 'rgba(229, 72, 77, 0.24)';
      x.fillRect(-108, -36, 216, 72);
      x.strokeStyle = RED;
      x.lineWidth = 2.6;
      x.strokeRect(-108, -36, 216, 72);
      f.tx(x, '✕ 已读不回', 0, -9, { size: 28, weight: 900, font: SANS, color: '#ff8a90', ls: 1 });
      f.mono(x, 'GHOSTED', 0, 20, { size: 17, weight: 800, color: '#ffc2c5', align: 'center', ls: 2.5 });
      x.restore();
    }
    x.restore();
  }

  // Row 3: Bottom Verdict Bar -> Pivots from GHOSTED (10.55s) to 3-MIN AI PLAYBOOK (13.25s)
  if (uGhost > 0 || uPivot > 0) {
    const r3Y = bodyY + 308, r3H = 92;
    // Red ghosted strip fades out as cyan pivot enters
    if (uPivot < 0.99 && uGhost > 0) {
      x.save();
      x.globalAlpha = a * clamp01(uGhost * 1.4) * (1 - uPivot);
      x.fillStyle = 'rgba(42, 9, 14, 0.96)';
      x.fillRect(innerX, r3Y, innerW, r3H);
      x.fillStyle = RED;
      x.fillRect(innerX, r3Y, 8, r3H);
      x.strokeStyle = RED;
      x.lineWidth = 1.8;
      x.setLineDash([8, 5]);
      x.strokeRect(innerX + 1, r3Y + 1, innerW - 2, r3H - 2);
      x.setLineDash([]);
      f.tx(x, '✕  结果：客户大概率直接已读不回', CX, r3Y + 34, {
        size: 34, weight: 900, font: SERIF, color: '#ff8a8f', ls: 1.5,
      });
      f.mono(x, 'READ, NO REPLY  ·  ZERO LEVERAGE, INSTANT DEAD END', CX, r3Y + 69, {
        size: 16, weight: 700, color: '#f2c0c2', align: 'center', ls: 1,
      });
      x.restore();
    }
    if (uPivot > 0) {
      x.save();
      x.globalAlpha = a * uPivot;
      x.fillStyle = 'rgba(6, 26, 46, 0.96)';
      x.fillRect(innerX, r3Y, innerW, r3H);
      x.fillStyle = CYAN;
      x.fillRect(innerX, r3Y, 8, r3H);
      x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
      x.lineWidth = 1.8;
      x.strokeRect(innerX + 0.9, r3Y + 0.9, innerW - 1.8, r3H - 1.8);
      f.tx(x, '★  AI 3 分钟写出：有底气、不卑不亢的回复', CX, r3Y + 34, {
        size: 34, weight: 900, font: SERIF, color: CYAN, ls: 1.5,
        shadow: 'rgba(56, 217, 245, 0.45)', blur: 16,
      });
      f.mono(x, '3-MINUTE AI METHOD  ·  CONFIDENT, POISED, HIGH-CONVERSION', CX, r3Y + 69, {
        size: 16, weight: 700, color: '#a8dcff', align: 'center', ls: 1,
      });
      x.restore();
    }
  }

  x.restore();
}

// ============================================================================
// 2. ACT 2 (17.35s..43.05s): Core Principle -> Real news.tang92.com Tool Demo
//    Phase 2A (17.35..24.05): 铁律（别让 AI 凭空写客套话 -> 喂给它真实底牌）
//    Phase 2B-1 (24.05..29.60): 真实全屏深色界面 c02_02_dark_reply_full.png + 高亮右侧 AI未来派助手
//    Phase 2B-2 (29.60..43.05): 左侧真实助手输入特写 c02_02_input_filled.png + 右侧逐条亮起 3 项真实底牌
// ============================================================================
export function realToolDemoCard(f, x, t, {
  at = 17.40,
  noFluffAt = 18.67,
  feedAt = 21.93,
  uiAt = 24.10,
  drawerAt = 25.83,
  splitAt = 29.60,
  c1At = 29.73,
  c2At = 31.75,
  c3At = 34.77,
  tag1At = 38.37,
  tag2At = 40.13,
  tag3At = 41.73,
  outAt = 43.05,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.38);
  const uOut = 1 - easeInOut(t, outAt - 0.24, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  // ---------- PHASE 2A: Core Principle (17.40s .. 24.05s) ----------
  const uP1Out = 1 - easeInOut(t, uiAt - 0.22, uiAt + 0.08);
  if (uP1Out > 0.01) {
    const uNoFluff = easeOut(t, noFluffAt, noFluffAt + 0.42);
    const uStrike = easeOut(t, noFluffAt + 0.35, noFluffAt + 0.85);
    const uFeed = easeOutBack(t, feedAt, feedAt + 0.48);
    const p1H = 260 + 160 * uFeed;

    const bodyY = drawPanel(f, x, {
      top, height: p1H, alpha: a * uP1Out,
      badge: 'CORE PRINCIPLE',
      title: '用 AI 写回复必须记住一条铁律',
      sub: 'ONE GOLDEN RULE BEFORE YOU PROMPT AI',
      tag: '核心原则 · RULE #1',
      accent: BLUE,
    });

    const innerX = X0 + 26, innerW = W_GRID - 52;
    x.save();
    x.globalAlpha = a * uP1Out;

    if (uNoFluff > 0) {
      const y1 = bodyY + 12, h1 = 122;
      x.save();
      x.globalAlpha = a * uP1Out * uNoFluff * (uFeed > 0.4 ? 0.62 : 1);
      x.fillStyle = 'rgba(38, 11, 16, 0.94)';
      x.fillRect(innerX, y1, innerW, h1);
      x.fillStyle = RED;
      x.fillRect(innerX, y1, 7, h1);
      x.strokeStyle = 'rgba(229, 72, 77, 0.62)';
      x.lineWidth = 1.6;
      x.strokeRect(innerX, y1, innerW, h1);

      f.mono(x, '✕  DON\'T  ·  千万别这么干', innerX + 26, y1 + 28, { size: 16, weight: 800, color: '#ff888d' });
      f.tx(x, '让 AI 凭空写客套话', innerX + 26, y1 + 72, {
        size: 40, weight: 900, font: SERIF, color: '#ffd5d8', align: 'left', ls: 2,
      });
      f.mono(x, 'GENERIC EMPTY POLITE FLUFF', innerX + innerW - 24, y1 + 72, {
        size: 17, weight: 700, color: '#d8999d', align: 'right',
      });
      if (uStrike > 0) {
        drawHandStrike(x, innerX + 24, innerX + 415, y1 + 72, uStrike, a * uP1Out * (uFeed > 0.4 ? 0.65 : 1));
      }
      x.restore();
    }

    if (uFeed > 0) {
      const y2 = bodyY + 150, h2 = 148;
      const sc = 0.94 + 0.06 * Math.min(1.03, uFeed);
      x.save();
      x.translate(CX, y2 + h2 / 2);
      x.scale(sc, sc);
      x.globalAlpha = a * uP1Out * clamp01(uFeed * 1.4);

      x.fillStyle = 'rgba(6, 26, 48, 0.96)';
      x.fillRect(-innerW / 2, -h2 / 2, innerW, h2);
      x.fillStyle = CYAN;
      x.fillRect(-innerW / 2, -h2 / 2, 8, h2);
      x.strokeStyle = 'rgba(56, 217, 245, 0.78)';
      x.lineWidth = 2;
      x.strokeRect(-innerW / 2, -h2 / 2, innerW, h2);

      f.mono(x, '✓  DO  ·  正确做法', -innerW / 2 + 28, -h2 / 2 + 28, { size: 17, weight: 800, color: CYAN });
      f.tx(x, '把你的「真实底牌」喂给 AI', 0, 4, {
        size: 46, weight: 900, font: SERIF, color: WHITE, ls: 2.5,
        shadow: 'rgba(56, 217, 245, 0.55)', blur: 20,
      });
      f.mono(x, 'FEED YOUR REAL LEVERAGE & FACTORY FACTS INTO AI', 0, 48, {
        size: 16.5, weight: 700, color: '#9edbff', align: 'center', ls: 1,
      });
      x.restore();
    }
    x.restore();
  }

  // ---------- PHASE 2B: Real news.tang92.com Tool UI Demo (24.10s .. 43.05s) ----------
  const uP2In = easeOut(t, uiAt - 0.05, uiAt + 0.35);
  if (uP2In <= 0.01) return;

  const uDrawer = easeOut(t, drawerAt, drawerAt + 0.45);
  const uSplit = easeInOut(t, splitAt - 0.25, splitAt + 0.25);

  const bodyY = drawPanel(f, x, {
    top, height: 530, alpha: a * uP2In,
    badge: '真实工具界面',
    title: '半斤九两 AI外贸通 · AI未来派助手',
    sub: 'REAL TOOL UI  ·  news.tang92.com',
    tag: uSplit > 0.5 ? '喂给 AI 3 项底牌 · 3 INPUTS' : '实景入口 · LIVE INTERFACE',
    accent: BLUE,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  const areaY = bodyY + 4, areaH = 416;

  // --- SUB-PHASE 2B-1 (24.10s..29.60s): Full Dark-Mode Screenshot + Right Drawer Spotlight ---
  if (uSplit < 0.99) {
    const op = a * uP2In * (1 - uSplit);
    const fullImg = f.uiFull?.tex?.image;
    // Exact 16:10 (2880x1800) aspect ratio -> w=640, h=400 (ZERO distortion!)
    const imgW = 640, imgH = 400;
    const imgX = innerX + (innerW - imgW) / 2;
    const imgY = areaY + (areaH - imgH) / 2;

    x.save();
    x.globalAlpha = op;

    // Subtle backdrop glow behind real UI browser window
    x.fillStyle = 'rgba(0, 145, 255, 0.10)';
    roundRectPath(x, imgX - 6, imgY - 6, imgW + 12, imgH + 12, 14);
    x.fill();

    // Draw authentic dark UI screenshot clipped with crisp rounded corners
    x.save();
    roundRectPath(x, imgX, imgY, imgW, imgH, 10);
    x.clip();
    if (fullImg) {
      x.imageSmoothingEnabled = true;
      x.imageSmoothingQuality = 'high';
      x.drawImage(fullImg, 0, 0, fullImg.width, fullImg.height, imgX, imgY, imgW, imgH);
    }

    // At 25.83s ("点开右侧的 AI未来派助手"), softly dim left 69% and highlight right drawer!
    const drawerX = imgX + imgW * 0.695;
    const drawerW = imgW * 0.298;
    const drawerY = imgY + imgH * 0.015;
    const drawerH = imgH * 0.970;
    if (uDrawer > 0) {
      x.fillStyle = `rgba(4, 8, 14, ${0.48 * uDrawer})`;
      x.fillRect(imgX, imgY, drawerX - imgX, imgH);
    }
    x.restore();

    // Crisp outer border around screenshot
    x.strokeStyle = 'rgba(79, 179, 255, 0.45)';
    x.lineWidth = 1.6;
    roundRectPath(x, imgX, imgY, imgW, imgH, 10);
    x.stroke();

    // Top-left authentic badge on screenshot
    x.fillStyle = 'rgba(5, 11, 19, 0.90)';
    x.fillRect(imgX + 12, imgY + 12, 242, 28);
    x.strokeStyle = 'rgba(56, 217, 245, 0.65)';
    x.lineWidth = 1.1;
    x.strokeRect(imgX + 12, imgY + 12, 242, 28);
    f.mono(x, '● 真实工具界面 · news.tang92.com', imgX + 22, imgY + 26, {
      size: 13.5, weight: 700, color: CYAN,
    });

    // Glowing Cyan Callout around Right AI Futurist Assistant Drawer (25.83s)
    if (uDrawer > 0) {
      const dx = imgX + imgW * 0.695;
      const dw = imgW * 0.298;
      const dy = imgY + imgH * 0.015;
      const dh = imgH * 0.970;
      x.save();
      x.globalAlpha = op * uDrawer;
      x.strokeStyle = TEAL;
      x.lineWidth = 3;
      x.shadowColor = 'rgba(34, 211, 238, 0.85)';
      x.shadowBlur = 16;
      roundRectPath(x, dx, dy, dw, dh, 8);
      x.stroke();
      x.shadowBlur = 0;

      // Clean floating callout pill pointing right into the drawer
      const px = imgX + 148, py = imgY + 154, pw = 278, ph = 86;
      x.fillStyle = 'rgba(5, 22, 38, 0.95)';
      x.fillRect(px, py, pw, ph);
      x.fillStyle = CYAN;
      x.fillRect(px, py, 5, ph);
      x.strokeStyle = CYAN;
      x.lineWidth = 1.6;
      x.strokeRect(px, py, pw, ph);
      f.mono(x, 'STEP 01 · 点开右侧抽屉', px + 18, py + 24, { size: 14, weight: 700, color: CYAN });
      f.tx(x, 'AI 未来派助手 →', px + 18, py + 58, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });

      // Connecting leader line to drawer edge
      f.line(x, px + pw, py + ph / 2, dx - 4, py + ph / 2, CYAN, 2.2, op * uDrawer);
      x.restore();
    }

    x.restore();
  }

  // --- SUB-PHASE 2B-2 (29.60s..43.05s): Real Assistant Input Close-Up (Left) + 3 Hard-Leverage Cards (Right) ---
  if (uSplit > 0.01) {
    const op = a * uP2In * uSplit;
    const leftW = 408;
    const gutter = 18;
    const rightX = innerX + leftW + gutter;
    const rightW = innerW - leftW - gutter; // 458

    x.save();
    x.globalAlpha = op;

    // LEFT COLUMN: Authentic news.tang92.com Assistant UI Frame (TRUE aspect ratio crops from c02_02_input_filled.png!)
    const inImg = f.uiInput?.tex?.image;
    const uiX = innerX, uiY = areaY + 2, uiW = leftW, uiH = areaH - 4; // 408 x 412

    x.fillStyle = '#111619';
    roundRectPath(x, uiX, uiY, uiW, uiH, 12);
    x.fill();

    x.save();
    roundRectPath(x, uiX, uiY, uiW, uiH, 12);
    x.clip();
    if (inImg) {
      x.imageSmoothingEnabled = true;
      x.imageSmoothingQuality = 'high';
      // 1) Authentic top header bar (1728x324 -> aspect 5.333 -> 408 x 76.5)
      const hdrH = Math.round(uiW * (324 / 1728)); // 77px
      x.drawImage(inImg, 0, 0, 1728, 324, uiX, uiY, uiW, hdrH);

      // 2) Authentic dark greeting section ("NEWS · IDEAS · NEXT STEPS / 新闻看到了，接下来呢？")
      //    source y=810..1380 (h=570), aspect 1728/570 -> 408 x 135
      const greetH = Math.round(uiW * (570 / 1728)); // 135px
      x.drawImage(inImg, 0, 810, 1728, 570, uiX, uiY + hdrH + 4, uiW, greetH);

      // Subtle dashed divider before the filled prompt box
      f.line(x, uiX + 20, uiY + hdrH + greetH + 10, uiX + uiW - 20, uiY + hdrH + greetH + 10, 'rgba(56, 217, 245, 0.22)', 1);

      // 3) Authentic cyan-bordered filled prompt box + footer (source y=2766..3476, h=710 -> 408 x 168!)
      //    The real screenshot already has a crisp native cyan focus border — zero overlay occlusion!
      const boxH = Math.round(uiW * (710 / 1728)); // 168px
      const boxY = uiY + uiH - boxH - 4;
      x.drawImage(inImg, 0, 2766, 1728, 710, uiX, boxY, uiW, boxH);
    }
    x.restore();

    // Outer frame border
    x.strokeStyle = 'rgba(56, 217, 245, 0.58)';
    x.lineWidth = 1.6;
    roundRectPath(x, uiX, uiY, uiW, uiH, 12);
    x.stroke();

    // RIGHT COLUMN: 3 Hard-Leverage Inputs (Strictly Speech-Synced!)
    f.mono(x, 'FEED 3 FACTS TO AI  ·  直接告诉它三件事', rightX + 4, areaY + 14, {
      size: 16, weight: 800, color: SKY,
    });

    const uC1 = easeOut(t, c1At, c1At + 0.38);
    const uC2 = easeOut(t, c2At, c2At + 0.38);
    const uC3 = easeOut(t, c3At, c3At + 0.40);
    const uTag1 = easeOutBack(t, tag1At, tag1At + 0.36);
    const uTag2 = easeOutBack(t, tag2At, tag2At + 0.36);
    const uTag3 = easeOutBack(t, tag3At, tag3At + 0.36);

    const cards = [
      {
        u: uC1, y: areaY + 34, h: 102, active: t >= c1At && t < c2At,
        num: '01', cn: '你的品类', en: 'Your Product Category',
        hint: '例：五金 / 电气出口（非通用话术）',
      },
      {
        u: uC2, y: areaY + 148, h: 102, active: t >= c2At && t < c3At,
        num: '02', cn: '对手压价来源', en: 'Competitor Price Source',
        hint: '例：东南亚同行低价报价单 -15%',
      },
    ];

    cards.forEach((c) => {
      if (c.u <= 0) return;
      const lift = (1 - c.u) * 14;
      x.save();
      x.globalAlpha = op * c.u;
      x.fillStyle = c.active ? 'rgba(0, 145, 255, 0.20)' : 'rgba(13, 22, 36, 0.92)';
      x.fillRect(rightX, c.y + lift, rightW, c.h);
      x.fillStyle = c.active ? CYAN : SKY;
      x.fillRect(rightX, c.y + lift, 5, c.h);
      x.strokeStyle = c.active ? 'rgba(56, 217, 245, 0.78)' : 'rgba(79, 179, 255, 0.34)';
      x.lineWidth = c.active ? 1.8 : 1.2;
      x.strokeRect(rightX, c.y + lift, rightW, c.h);

      f.mono(x, c.num, rightX + 22, c.y + lift + 30, { size: 22, weight: 800, color: c.active ? CYAN : SKY });
      f.tx(x, c.cn, rightX + 64, c.y + lift + 30, { size: 30, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.tx(x, c.en, rightX + 64, c.y + lift + 59, { size: 15.5, weight: 600, font: EN_SANS, color: '#9ed2f7', align: 'left' });
      f.tx(x, c.hint, rightX + 64, c.y + lift + 84, { size: 15.5, weight: 600, font: SANS, color: GREY, align: 'left' });
      x.restore();
    });

    // Card 03 (Taller card with 3 speech-synced sub-chips: 原材料标准 / 全检流程 / 交期更稳定!)
    if (uC3 > 0) {
      const y3 = areaY + 262, h3 = 150;
      const lift = (1 - uC3) * 14;
      x.save();
      x.globalAlpha = op * uC3;
      x.fillStyle = 'rgba(6, 28, 52, 0.96)';
      x.fillRect(rightX, y3 + lift, rightW, h3);
      x.fillStyle = CYAN;
      x.fillRect(rightX, y3 + lift, 6, h3);
      x.strokeStyle = 'rgba(56, 217, 245, 0.80)';
      x.lineWidth = 1.8;
      x.strokeRect(rightX, y3 + lift, rightW, h3);

      f.mono(x, '03', rightX + 22, y3 + lift + 30, { size: 22, weight: 800, color: CYAN });
      f.tx(x, '贵 15% 的硬底气', rightX + 64, y3 + lift + 30, { size: 30, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.tx(x, 'Why Your 15% Premium Is Worth It', rightX + 64, y3 + lift + 59, {
        size: 15.5, weight: 600, font: EN_SANS, color: '#a8e1ff', align: 'left',
      });

      // 3 sub-chips lighting up strictly on spoken words (38.37s / 40.13s / 41.73s)
      const chips = [
        { u: uTag1, zh: '原材料标准', en: 'Materials' },
        { u: uTag2, zh: '全检流程', en: 'Full QC' },
        { u: uTag3, zh: '交期稳定', en: 'Lead Time' },
      ];
      const chipGap = 8;
      const chipW = (rightW - 36 - chipGap * 2) / 3; // ~135
      chips.forEach((ch, idx) => {
        if (ch.u <= 0) return;
        const cx0 = rightX + 18 + idx * (chipW + chipGap);
        const cy0 = y3 + lift + 80;
        const chH = 56;
        const sc = 0.86 + 0.14 * Math.min(1.04, ch.u);
        x.save();
        x.translate(cx0 + chipW / 2, cy0 + chH / 2);
        x.scale(sc, sc);
        x.globalAlpha = op * uC3 * clamp01(ch.u * 1.4);
        x.fillStyle = 'rgba(0, 145, 255, 0.24)';
        x.fillRect(-chipW / 2, -chH / 2, chipW, chH);
        x.strokeStyle = CYAN;
        x.lineWidth = 1.3;
        x.strokeRect(-chipW / 2, -chH / 2, chipW, chH);
        f.tx(x, ch.zh, 0, -9, { size: 19, weight: 800, font: SANS, color: WHITE });
        f.mono(x, ch.en, 0, 15, { size: 12.5, weight: 700, color: '#a6e4ff', align: 'center' });
        x.restore();
      });
      x.restore();
    }

    x.restore();
  }
}

// ============================================================================
// 3. ACT 4 (46.25s..69.00s): 3-Part High-Confidence Reply Playbook
//    Strictly 1-by-1 reveal (ZERO spoilers! Previewed frame-only in paneShot at t=46.28)
//    Step 01 (46.33s): 共情拉近 — 肯定客户比价很正常
//    Step 02 (50.07s): 算隐性风险账 — 材料厚度 (55.29s) / 质检环节 (56.47s) / 返工成本 (57.51s)
//    Step 03 (61.11s): 给阶梯方案 — 包装 (65.79s) / 起订量 (66.39s) -> 拿回主动权 (67.09s)
// ============================================================================
export function threePartReplyCard(f, x, t, {
  at = 46.26,
  s1At = 46.33,
  s1SubAt = 46.91,
  s2At = 50.07,
  r1At = 55.29,
  r2At = 56.47,
  r3At = 57.51,
  s3At = 61.11,
  o1At = 65.79,
  o2At = 66.39,
  ctrlAt = 67.09,
  outAt = 69.00,
  top = 264,
  height = 532,
} = {}) {
  const uIn = easeOut(t, at, at + 0.34);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: '3-PART PLAYBOOK',
    title: 'AI 拆解的三段式高底气回复',
    sub: '3-STEP FRAMEWORK  ·  EMPATHY → RISKS → OPTIONS',
    tag: '回复框架示意 · PLAYBOOK',
    accent: BLUE,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  const uS1 = easeOut(t, s1At, s1At + 0.40);
  const uS1Sub = easeOut(t, s1SubAt, s1SubAt + 0.40);
  const uS2 = easeOut(t, s2At, s2At + 0.40);
  const uR1 = easeOutBack(t, r1At, r1At + 0.38);
  const uR2 = easeOutBack(t, r2At, r2At + 0.38);
  const uR3 = easeOutBack(t, r3At, r3At + 0.38);
  const uS3 = easeOut(t, s3At, s3At + 0.40);
  const uO1 = easeOutBack(t, o1At, o1At + 0.36);
  const uO2 = easeOutBack(t, o2At, o2At + 0.36);
  const uCtrl = easeOutBack(t, ctrlAt, ctrlAt + 0.42);

  // Clean subtle empty slot outlines before each step is spoken (gives structural beauty in paneShot with ZERO spoilers!)
  const slots = [
    { y: bodyY + 6, h: 112, label: 'PART 01  ·  WAITING', u: uS1 },
    { y: bodyY + 130, h: 142, label: 'PART 02  ·  WAITING', u: uS2 },
    { y: bodyY + 284, h: 134, label: 'PART 03  ·  WAITING', u: uS3 },
  ];
  slots.forEach((sl) => {
    if (sl.u > 0.95) return;
    x.save();
    x.globalAlpha = a * (1 - sl.u) * 0.45;
    x.fillStyle = 'rgba(12, 20, 32, 0.72)';
    x.fillRect(innerX, sl.y, innerW, sl.h);
    x.strokeStyle = 'rgba(79, 179, 255, 0.22)';
    x.lineWidth = 1.2;
    x.setLineDash([6, 6]);
    x.strokeRect(innerX, sl.y, innerW, sl.h);
    x.setLineDash([]);
    f.mono(x, sl.label, innerX + 24, sl.y + sl.h / 2, { size: 15, weight: 600, color: '#4d6580' });
    x.restore();
  });

  // ---------- STEP 01 (46.33s): 共情拉近 ----------
  if (uS1 > 0) {
    const sy = bodyY + 6, sh = 112;
    const active = t < s2At;
    const lift = (1 - uS1) * 14;
    x.save();
    x.globalAlpha = a * uS1 * (active ? 1.0 : 0.82);
    x.fillStyle = active ? 'rgba(6, 26, 48, 0.96)' : 'rgba(11, 20, 32, 0.92)';
    x.fillRect(innerX, sy + lift, innerW, sh);
    x.fillStyle = active ? CYAN : SKY;
    x.fillRect(innerX, sy + lift, 6, sh);
    x.strokeStyle = active ? 'rgba(56, 217, 245, 0.80)' : 'rgba(79, 179, 255, 0.34)';
    x.lineWidth = active ? 1.8 : 1.2;
    x.strokeRect(innerX, sy + lift, innerW, sh);

    f.mono(x, '01', innerX + 28, sy + lift + 34, { size: 28, weight: 900, color: active ? CYAN : SKY });
    f.tx(x, '共情拉近', innerX + 82, sy + lift + 34, { size: 32, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5 });
    f.mono(x, 'ACKNOWLEDGE & ALIGN', innerX + 236, sy + lift + 35, { size: 16, weight: 700, color: '#8ac6f2' });

    if (uS1Sub > 0) {
      x.save();
      x.globalAlpha = a * uS1 * uS1Sub * (active ? 1.0 : 0.85);
      f.tx(x, '先肯定客户比价很正常，消除对立感、拉近距离', innerX + 82, sy + lift + 78, {
        size: 24, weight: 700, font: SANS, color: '#dbe8f5', align: 'left',
      });
      x.restore();
    }
    if (!active) {
      f.mono(x, '✓ DONE', innerX + innerW - 22, sy + lift + 34, { size: 15, weight: 800, color: GREEN, align: 'right' });
    }
    x.restore();
  }

  // ---------- STEP 02 (50.07s): 温和算隐性风险账 ----------
  if (uS2 > 0) {
    const sy = bodyY + 130, sh = 142;
    const active = t >= s2At && t < s3At;
    const lift = (1 - uS2) * 14;
    x.save();
    x.globalAlpha = a * uS2 * (active ? 1.0 : 0.84);
    x.fillStyle = active ? 'rgba(6, 26, 48, 0.96)' : 'rgba(11, 20, 32, 0.92)';
    x.fillRect(innerX, sy + lift, innerW, sh);
    x.fillStyle = active ? AMBER : SKY;
    x.fillRect(innerX, sy + lift, 6, sh);
    x.strokeStyle = active ? 'rgba(255, 191, 71, 0.72)' : 'rgba(79, 179, 255, 0.34)';
    x.lineWidth = active ? 1.8 : 1.2;
    x.strokeRect(innerX, sy + lift, innerW, sh);

    f.mono(x, '02', innerX + 28, sy + lift + 32, { size: 28, weight: 900, color: active ? AMBER : SKY });
    f.tx(x, '算隐性风险账', innerX + 82, sy + lift + 32, { size: 32, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5 });
    f.mono(x, 'SURFACE HIDDEN RISKS  ·  温和拆解低价省掉的成本', innerX + 300, sy + lift + 33, {
      size: 15.5, weight: 700, color: active ? '#ffd480' : '#8ac6f2',
    });

    // 3 speech-synced risk chips (55.29s / 56.47s / 57.51s)
    const risks = [
      { u: uR1, zh: '材料厚度', en: 'Material Thickness' },
      { u: uR2, zh: '质检环节', en: 'QC Inspection Steps' },
      { u: uR3, zh: '返工成本', en: 'Hidden Rework Cost' },
    ];
    const rGap = 14;
    const rW = (innerW - 104 - rGap * 2) / 3; // ~250
    risks.forEach((rk, i) => {
      if (rk.u <= 0) return;
      const rx0 = innerX + 82 + i * (rW + rGap);
      const ry0 = sy + lift + 64;
      const rH = 62;
      const sc = 0.86 + 0.14 * Math.min(1.04, rk.u);
      x.save();
      x.translate(rx0 + rW / 2, ry0 + rH / 2);
      x.scale(sc, sc);
      x.globalAlpha = a * uS2 * clamp01(rk.u * 1.4) * (active ? 1.0 : 0.86);
      x.fillStyle = 'rgba(255, 191, 71, 0.14)';
      x.fillRect(-rW / 2, -rH / 2, rW, rH);
      x.fillStyle = AMBER;
      x.fillRect(-rW / 2, -rH / 2, 4, rH);
      x.strokeStyle = 'rgba(255, 191, 71, 0.52)';
      x.lineWidth = 1.2;
      x.strokeRect(-rW / 2, -rH / 2, rW, rH);
      f.tx(x, `⚠  ${rk.zh}`, 4, -10, { size: 22, weight: 800, font: SANS, color: '#ffe6ad' });
      f.tx(x, rk.en, 4, 16, { size: 14, weight: 600, font: EN_SANS, color: '#d8bc82' });
      x.restore();
    });
    if (t >= s3At) {
      f.mono(x, '✓ DONE', innerX + innerW - 22, sy + lift + 32, { size: 15, weight: 800, color: GREEN, align: 'right' });
    }
    x.restore();
  }

  // ---------- STEP 03 (61.11s): 给阶梯方案 · 拿回主动权 ----------
  if (uS3 > 0) {
    const sy = bodyY + 284, sh = 134;
    const lift = (1 - uS3) * 14;
    x.save();
    x.globalAlpha = a * uS3;
    x.fillStyle = 'rgba(6, 28, 52, 0.97)';
    x.fillRect(innerX, sy + lift, innerW, sh);
    x.fillStyle = CYAN;
    x.fillRect(innerX, sy + lift, 6, sh);
    x.strokeStyle = 'rgba(56, 217, 245, 0.86)';
    x.lineWidth = 2;
    x.strokeRect(innerX, sy + lift, innerW, sh);

    f.mono(x, '03', innerX + 28, sy + lift + 32, { size: 28, weight: 900, color: CYAN });
    f.tx(x, '给阶梯方案', innerX + 82, sy + lift + 32, { size: 32, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5 });
    f.mono(x, 'TIERED OPTION  ·  退一步不降质', innerX + 266, sy + lift + 33, {
      size: 16, weight: 700, color: '#9edfff',
    });

    // Two option pills (65.79s 包装 / 66.39s 起订量) + Keep Control Hero Pill (67.09s)
    const opts = [
      { u: uO1, x0: innerX + 82, w: 222, zh: '调整包装方式', en: 'Adjust Packaging' },
      { u: uO2, x0: innerX + 318, w: 222, zh: '调整起订量 MOQ', en: 'Adjust MOQ Tier' },
    ];
    opts.forEach((op) => {
      if (op.u <= 0) return;
      const oy = sy + lift + 62, oh = 56;
      const sc = 0.88 + 0.12 * Math.min(1.04, op.u);
      x.save();
      x.translate(op.x0 + op.w / 2, oy + oh / 2);
      x.scale(sc, sc);
      x.globalAlpha = a * uS3 * clamp01(op.u * 1.4);
      x.fillStyle = 'rgba(0, 145, 255, 0.20)';
      x.fillRect(-op.w / 2, -oh / 2, op.w, oh);
      x.strokeStyle = 'rgba(79, 179, 255, 0.65)';
      x.lineWidth = 1.3;
      x.strokeRect(-op.w / 2, -oh / 2, op.w, oh);
      f.tx(x, op.zh, 0, -9, { size: 21, weight: 800, font: SANS, color: WHITE });
      f.tx(x, op.en, 0, 15, { size: 13.5, weight: 600, font: EN_SANS, color: '#a8d8ff' });
      x.restore();
    });

    if (uCtrl > 0) {
      const cx0 = innerX + 558, cw = innerW - 580, cy0 = sy + lift + 60, ch = 60;
      const sc = 0.85 + 0.15 * Math.min(1.06, uCtrl);
      x.save();
      x.translate(cx0 + cw / 2, cy0 + ch / 2);
      x.scale(sc, sc);
      x.globalAlpha = a * uS3 * clamp01(uCtrl * 1.4);
      x.fillStyle = 'rgba(53, 224, 146, 0.22)';
      x.fillRect(-cw / 2, -ch / 2, cw, ch);
      x.strokeStyle = GREEN;
      x.lineWidth = 2;
      x.strokeRect(-cw / 2, -ch / 2, cw, ch);
      f.tx(x, '★ 把主动权拿回自己手里', 0, -9, { size: 22, weight: 900, font: SANS, color: '#8dffcb' });
      f.mono(x, 'TAKE BACK CONTROL', 0, 16, { size: 13.5, weight: 800, color: '#c4ffe4', align: 'center', ls: 1.5 });
      x.restore();
    }

    x.restore();
  }
}

// ============================================================================
// 4. ACT 5 (69.00s..90.15s): AI + Human Synergy -> Comment Q&A + Free Trial CTA
//    Phase 5A (69.00..78.05): AI 3 分钟搭地道英文框架 + 业务员核对参数 & 加真人温度
//    Phase 5B (78.05..90.15): 评论区征集难题 + 免费体验 news.tang92.com (带真实深色界面缩略图)
// ============================================================================
export function closingActionCard(f, x, t, {
  at = 69.05,
  aiAt = 69.15,
  repAt = 72.11,
  paramAt = 73.25,
  warmAt = 75.95,
  sendAt = 77.25,
  p2At = 78.08,
  nextAt = 82.15,
  urlAt = 84.49,
  outAt = 90.15,
  top = 264,
  height = 516,
} = {}) {
  const uIn = easeOut(t, at, at + 0.36);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uP1Out = 1 - easeInOut(t, p2At - 0.22, p2At + 0.06);
  const uP2In = easeOut(t, p2At, p2At + 0.36);

  // ---------- PHASE 5A (69.05s..78.08s): AI Framework + Human Warmth ----------
  if (uP1Out > 0.01) {
    const uAi = easeOut(t, aiAt, aiAt + 0.42);
    const uRep = easeOut(t, repAt, repAt + 0.42);
    const uParam = easeOutBack(t, paramAt, paramAt + 0.38);
    const uWarm = easeOutBack(t, warmAt, warmAt + 0.38);
    const uSend = easeOut(t, sendAt, sendAt + 0.38);

    const p1H = 398 + 94 * uSend;
    const bodyY = drawPanel(f, x, {
      top, height: p1H, alpha: a * uP1Out,
      badge: 'WORKFLOW',
      title: '人机协作：效率交给 AI，温度留给真人',
      sub: 'AI BUILDS THE ENGLISH FRAME  ·  HUMAN REP ADDS SPECS & WARMTH',
      tag: '实战闭环 · CO-PILOT',
      accent: BLUE,
    });

    const innerX = X0 + 26, innerW = W_GRID - 52;
    const gutter = 34;
    const colW = (innerW - gutter) / 2; // 425
    const colY = bodyY + 12, colH = 266;
    const rx = innerX + colW + gutter;

    x.save();
    x.globalAlpha = a * uP1Out;

    // Left Card: AI 3 Minutes
    if (uAi > 0) {
      x.save();
      x.globalAlpha = a * uP1Out * uAi;
      x.fillStyle = 'rgba(6, 24, 44, 0.95)';
      x.fillRect(innerX, colY, colW, colH);
      x.fillStyle = CYAN;
      x.fillRect(innerX, colY, colW, 5);
      x.strokeStyle = 'rgba(56, 217, 245, 0.65)';
      x.lineWidth = 1.6;
      x.strokeRect(innerX, colY, colW, colH);

      f.mono(x, 'AI 负责  ·  3 MINUTES', innerX + colW / 2, colY + 38, {
        size: 16.5, weight: 800, color: CYAN, align: 'center', ls: 1.5,
      });
      f.tx(x, '3 分钟', innerX + colW / 2, colY + 106, {
        size: 62, weight: 900, font: SERIF, color: CYAN,
        shadow: 'rgba(56, 217, 245, 0.55)', blur: 20,
      });
      f.tx(x, '搭好地道英文框架', innerX + colW / 2, colY + 174, {
        size: 33, weight: 900, font: SANS, color: WHITE, ls: 1,
      });
      f.mono(x, 'NATIVE ENGLISH STRUCTURE & LOGIC', innerX + colW / 2, colY + 224, {
        size: 14.5, weight: 700, color: '#9ed8ff', align: 'center',
      });
      x.restore();
    }

    // Center "+" connector (72.11s)
    if (uRep > 0) {
      x.save();
      x.globalAlpha = a * uP1Out * uRep;
      x.fillStyle = '#071426';
      x.beginPath(); x.arc(CX, colY + colH / 2, 22, 0, Math.PI * 2); x.fill();
      x.strokeStyle = CYAN;
      x.lineWidth = 2;
      x.stroke();
      f.tx(x, '+', CX, colY + colH / 2 + 1, { size: 32, weight: 900, font: SANS, color: CYAN });

      // Right Card: Human Sales Rep
      x.fillStyle = 'rgba(10, 28, 36, 0.95)';
      x.fillRect(rx, colY, colW, colH);
      x.fillStyle = GREEN;
      x.fillRect(rx, colY, colW, 5);
      x.strokeStyle = 'rgba(53, 224, 146, 0.62)';
      x.lineWidth = 1.6;
      x.strokeRect(rx, colY, colW, colH);

      f.mono(x, '业务员负责  ·  HUMAN TOUCH', rx + colW / 2, colY + 38, {
        size: 16.5, weight: 800, color: GREEN, align: 'center', ls: 1.5,
      });

      const items = [
        { u: uParam, y: colY + 72, zh: '✓  核对好具体参数', en: 'Verify exact specs & quotes' },
        { u: uWarm, y: colY + 166, zh: '✓  加上真人的温度', en: 'Add real human empathy & tone' },
      ];
      items.forEach((it) => {
        if (it.u <= 0) return;
        const ih = 78;
        x.save();
        x.globalAlpha = a * uP1Out * uRep * clamp01(it.u * 1.4);
        x.fillStyle = 'rgba(53, 224, 146, 0.14)';
        x.fillRect(rx + 22, it.y, colW - 44, ih);
        x.fillStyle = GREEN;
        x.fillRect(rx + 22, it.y, 4, ih);
        x.strokeStyle = 'rgba(53, 224, 146, 0.45)';
        x.lineWidth = 1.2;
        x.strokeRect(rx + 22, it.y, colW - 44, ih);
        f.tx(x, it.zh, rx + 42, it.y + 28, { size: 26, weight: 800, font: SANS, color: WHITE, align: 'left' });
        f.tx(x, it.en, rx + 42, it.y + 56, { size: 15, weight: 600, font: EN_SANS, color: '#9ee8c4', align: 'left' });
        x.restore();
      });
      x.restore();
    }

    // Bottom ready-to-send bar (77.25s)
    if (uSend > 0) {
      const sy = colY + colH + 18, sh = 74;
      x.save();
      x.globalAlpha = a * uP1Out * uSend;
      x.fillStyle = 'rgba(0, 145, 255, 0.18)';
      x.fillRect(innerX, sy, innerW, sh);
      x.fillStyle = CYAN;
      x.fillRect(innerX, sy, 7, sh);
      x.strokeStyle = 'rgba(56, 217, 245, 0.70)';
      x.lineWidth = 1.6;
      x.strokeRect(innerX, sy, innerW, sh);
      f.tx(x, '✓  专业、有底气、有温度 —— 直接发出去就好', CX, sy + 28, {
        size: 28, weight: 900, font: SANS, color: WHITE, ls: 1,
      });
      f.mono(x, 'READY TO SEND  ·  FAST, ACCURATE & HUMAN', CX, sy + 56, {
        size: 14.5, weight: 700, color: '#9edbff', align: 'center', ls: 1.2,
      });
      x.restore();
    }
    x.restore();
  }

  // ---------- PHASE 5B (78.08s..90.15s): Comment Q&A + Free Trial news.tang92.com ----------
  if (uP2In > 0.01) {
    const uNext = easeOut(t, nextAt, nextAt + 0.42);
    const uUrl = easeOutBack(t, urlAt, urlAt + 0.50);

    const bodyY = drawPanel(f, x, {
      top, height, alpha: a * uP2In,
      badge: 'TRY IT FREE',
      title: '下期帮你拆难题  ·  立即免费体验助手',
      sub: 'DROP YOUR QUESTION BELOW  ·  FREE ACCESS AT news.tang92.com',
      tag: '互动与体验 · CTA',
      accent: BLUE,
    });

    const innerX = X0 + 26, innerW = W_GRID - 52; // 884
    x.save();
    x.globalAlpha = a * uP2In;

    // Top Card: Comment Q&A Prompt (78.08s -> 82.15s)
    const qY = bodyY + 10, qH = 148;
    x.fillStyle = 'rgba(13, 22, 36, 0.94)';
    x.fillRect(innerX, qY, innerW, qH);
    x.fillStyle = SKY;
    x.fillRect(innerX, qY, 6, qH);
    x.strokeStyle = 'rgba(79, 179, 255, 0.45)';
    x.lineWidth = 1.5;
    x.strokeRect(innerX, qY, innerW, qH);

    f.mono(x, 'COMMENT Q&A  ·  评论区征集下期真问题', innerX + 24, qY + 28, {
      size: 16, weight: 800, color: SKY,
    });
    f.tx(x, '外贸跟进里还遇到什么棘手问题？', innerX + 24, qY + 72, {
      size: 35, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 1.5,
    });
    f.tx(x, '评论区打出来', innerX + 24, qY + 116, {
      size: 24, weight: 800, font: SANS, color: '#b7d4ee', align: 'left',
    });

    if (uNext > 0) {
      x.save();
      x.globalAlpha = a * uP2In * uNext;
      const bx = innerX + 206, by = qY + 98, bw = 420, bh = 36;
      x.fillStyle = 'rgba(0, 145, 255, 0.22)';
      x.fillRect(bx, by, bw, bh);
      x.strokeStyle = CYAN;
      x.lineWidth = 1.2;
      x.strokeRect(bx, by, bw, bh);
      f.tx(x, '→  下期直接帮你拆解 · NEXT EPISODE', bx + bw / 2, by + 18, {
        size: 18, weight: 800, font: SANS, color: CYAN,
      });
      x.restore();
    }

    // Bottom Hero Card: Free Trial news.tang92.com with Real Dark UI Thumbnail (84.49s)
    if (uUrl > 0) {
      const cY = qY + qH + 20, cH = 224;
      const sc = 0.95 + 0.05 * Math.min(1.03, uUrl);
      x.save();
      x.translate(CX, cY + cH / 2);
      x.scale(sc, sc);
      x.globalAlpha = a * uP2In * clamp01(uUrl * 1.4);

      x.fillStyle = 'rgba(5, 22, 42, 0.97)';
      x.fillRect(-innerW / 2, -cH / 2, innerW, cH);
      x.fillStyle = CYAN;
      x.fillRect(-innerW / 2, -cH / 2, 8, cH);
      x.strokeStyle = 'rgba(56, 217, 245, 0.85)';
      x.lineWidth = 2;
      x.strokeRect(-innerW / 2, -cH / 2, innerW, cH);

      // Left authentic dark UI preview thumbnail (288x180 -> exact 16:10 aspect ratio!)
      const thumbW = 288, thumbH = 180;
      const tx0 = -innerW / 2 + 24, ty0 = -thumbH / 2;
      const fullImg = f.uiFull?.tex?.image;
      x.save();
      roundRectPath(x, tx0, ty0, thumbW, thumbH, 8);
      x.clip();
      if (fullImg) {
        x.imageSmoothingEnabled = true;
        x.imageSmoothingQuality = 'high';
        x.drawImage(fullImg, 0, 0, fullImg.width, fullImg.height, tx0, ty0, thumbW, thumbH);
      }
      // Subtle highlight box on right AI assistant drawer inside thumbnail
      x.strokeStyle = TEAL;
      x.lineWidth = 2.4;
      x.strokeRect(tx0 + thumbW * 0.695, ty0 + 3, thumbW * 0.295, thumbH - 6);
      x.restore();
      x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
      x.lineWidth = 1.4;
      roundRectPath(x, tx0, ty0, thumbW, thumbH, 8);
      x.stroke();

      // Right CTA info
      const infoX = tx0 + thumbW + 28;
      f.mono(x, 'FREE ACCESS  ·  免费体验入口', infoX, -66, {
        size: 16.5, weight: 800, color: GREEN,
      });
      f.tx(x, 'news.tang92.com', infoX, -12, {
        size: 48, weight: 900, font: MONO, color: CYAN, align: 'left', ls: 0.5,
        shadow: 'rgba(56, 217, 245, 0.65)', blur: 22,
      });
      f.tx(x, '免费跟「AI 未来派助手」试一试', infoX, 42, {
        size: 27, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 0.8,
      });
      f.mono(x, 'EVEN BETTER TECH  ·  AI TRADE HUB', infoX, 76, {
        size: 14.5, weight: 700, color: '#96bee0', align: 'left', ls: 0.8,
      });
      x.restore();
    }

    x.restore();
  }
}
