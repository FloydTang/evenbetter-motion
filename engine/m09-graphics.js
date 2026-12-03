// Reusable Canvas graphics for M09 (Overseas Platforms Crack Down on Fake AI Videos; Truth Wins).
// Grid: x=72..1008 (w=936), stage graphics zone y=264..796 cleanly above portrait hair top (y>=825).
// Strictly speech-synced (zero spoilers, zero fabricated phrasing).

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
  top = 264, height = 524, alpha = 1,
  badge = '', title = '', sub = '',
  tag = '', accent = BLUE,
}) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = 'rgba(7, 12, 20, 0.93)';
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, accent === RED ? 'rgba(229, 72, 77, 0.16)' : 'rgba(0, 145, 255, 0.14)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === RED ? 'rgba(229, 72, 77, 0.46)' : 'rgba(79, 179, 255, 0.36)';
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
    f.tx(x, title, curX, top + 34, { size: 29, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 1 });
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

// Expressive crimson hand-drawn double strike-through across a horizontal span
function drawHandStrike(x, x0, x1, y, p, alpha = 1) {
  if (p <= 0 || alpha <= 0) return;
  x.save();
  x.globalAlpha = alpha;
  x.strokeStyle = RED;
  x.lineCap = 'round';
  x.lineJoin = 'round';
  x.shadowColor = 'rgba(229, 72, 77, 0.78)';
  x.shadowBlur = 14;

  // Primary bold diagonal brush slash
  const p1 = clamp01(p * 1.45);
  if (p1 > 0) {
    x.lineWidth = 9;
    x.beginPath();
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const f = (i / steps) * p1;
      const px = x0 + (x1 - x0) * f;
      const py = y + 8 - 16 * f + Math.sin(f * 13.5) * 3.2;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
  }

  // Secondary overlapping cross-hatch stroke for organic urgency
  const p2 = clamp01((p - 0.32) / 0.68);
  if (p2 > 0) {
    x.lineWidth = 5.5;
    x.strokeStyle = '#ff6b72';
    x.beginPath();
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const f = (i / steps) * p2;
      const px = x0 + 18 + (x1 - x0 - 36) * f;
      const py = y - 7 + 14 * f + Math.cos(f * 11.2) * 2.6;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
  }
  x.restore();
}

// ============================================================================
// 1. ACT 1 (0.00s..22.25s): Platform Crackdown Signal + Red Strike-Through
//    "海外平台集中治理虚假展示" -> "日更 100 条 AI 模板视频" -> "千万别干 · DEAD END"
// ============================================================================
export function openingCrackdownCard(f, x, t, {
  at = 0.25,
  t1At = 2.30,
  t2At = 3.80,
  notSurpAt = 6.80,
  bossAt = 10.60,
  massAt = 12.50,
  spamAt = 15.70,
  strikeAt = 21.00,
  outAt = 22.25,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.42);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uT1 = easeOut(t, t1At, t1At + 0.42);
  const uT2 = easeOut(t, t2At, t2At + 0.42);
  const uNS = easeOut(t, notSurpAt, notSurpAt + 0.40);
  const uBoss = easeOut(t, bossAt, bossAt + 0.45);
  const uMass = easeOut(t, massAt, massAt + 0.45);
  const uSpam = easeOut(t, spamAt, spamAt + 0.40);
  const uStrike = easeOut(t, strikeAt, strikeAt + 0.42);
  const uStamp = easeOutBack(t, strikeAt + 0.08, strikeAt + 0.48);

  // Dynamic card height: tight around 2 targets (212) -> +56 reaction (268) -> +158 boss question (426) -> +100 red verdict (526)
  const curH = 212 + 56 * uNS + 158 * uBoss + 100 * uStrike;
  const isRed = t >= strikeAt - 0.05;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: isRed ? 'RED ALERT' : 'PLATFORM ALERT',
    title: '海外平台集中治理虚假展示',
    sub: 'CRACKDOWN ON FAKE SHOWCASES & AI VIDEO SPAM',
    tag: isRed ? '红线警告 · WARNING' : '行业动态 · SIGNAL',
    accent: isRed ? RED : BLUE,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  x.save();
  x.globalAlpha = a;

  // Row 1: Two Crackdown Target Cards (2.30s & 3.80s)
  const gap = 18, halfW = (innerW - gap) / 2; // 433
  const r1Y = bodyY + 6, r1H = 92;

  const targets = [
    { u: uT1, x0: innerX, code: 'TARGET 01', cn: '商品虚假展示', en: 'Fake Product Showcases' },
    { u: uT2, x0: innerX + halfW + gap, code: 'TARGET 02', cn: 'AI 乱生成视频', en: 'Mass-Generated AI Spam' },
  ];
  targets.forEach((item) => {
    if (item.u <= 0) return;
    const lift = (1 - item.u) * 12;
    x.save();
    x.globalAlpha = a * item.u;
    x.fillStyle = 'rgba(12, 22, 36, 0.92)';
    x.fillRect(item.x0, r1Y + lift, halfW, r1H);
    x.fillStyle = isRed ? RED : SKY;
    x.fillRect(item.x0, r1Y + lift, 5, r1H);
    x.strokeStyle = isRed ? 'rgba(229, 72, 77, 0.42)' : 'rgba(79, 179, 255, 0.42)';
    x.lineWidth = 1.4;
    x.strokeRect(item.x0, r1Y + lift, halfW, r1H);

    f.mono(x, item.code, item.x0 + 22, r1Y + lift + 22, { size: 15, weight: 700, color: isRed ? '#ff888d' : SKY });
    f.tx(x, item.cn, item.x0 + 22, r1Y + lift + 51, { size: 30, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.tx(x, item.en, item.x0 + 22, r1Y + lift + 76, { size: 16, weight: 600, font: EN_SANS, color: GREY, align: 'left' });
    x.restore();
  });

  // Sober status strip (6.80s): "说实在的，我一点都不意外"
  if (uNS > 0) {
    const sy = r1Y + r1H + 14;
    x.save();
    x.globalAlpha = a * uNS;
    x.fillStyle = 'rgba(20, 30, 44, 0.85)';
    x.fillRect(innerX, sy, innerW, 42);
    x.strokeStyle = 'rgba(110, 140, 170, 0.25)';
    x.lineWidth = 1;
    x.strokeRect(innerX, sy, innerW, 42);
    f.mono(x, 'REACTION  ·  一点都不意外', innerX + 20, sy + 21, { size: 18, weight: 700, color: '#cfe0f0' });
    f.mono(x, 'NOT SURPRISED AT ALL', innerX + innerW - 20, sy + 21, { size: 16, weight: 600, color: MUTED, align: 'right' });
    x.restore();
  }

  // Row 2: Boss Question & Mass AI Template Trap (10.60s -> 12.50s -> 15.70s -> Red Strike at 21.00s!)
  if (uBoss > 0) {
    const bTop = bodyY + 168;
    const bH = 142;
    x.save();
    x.globalAlpha = a * uBoss;
    f.line(x, innerX, bTop - 8, innerX + innerW, bTop - 8, 'rgba(90, 120, 152, 0.30)', 1.2);

    x.fillStyle = isRed ? 'rgba(32, 11, 16, 0.94)' : 'rgba(11, 21, 35, 0.94)';
    x.fillRect(innerX, bTop, innerW, bH);
    x.fillStyle = isRed ? RED : AMBER;
    x.fillRect(innerX, bTop, 6, bH);
    x.strokeStyle = isRed ? 'rgba(229, 72, 77, 0.65)' : 'rgba(255, 191, 71, 0.42)';
    x.lineWidth = 1.5;
    x.strokeRect(innerX, bTop, innerW, bH);

    f.mono(x, '外贸老板高频提问  ·  COMMON TRAP', innerX + 24, bTop + 26, {
      size: 17, weight: 700, color: isRed ? '#ff8b90' : AMBER,
    });

    if (uMass > 0) {
      x.save();
      x.globalAlpha = a * uMass;
      const dim = 1 - 0.36 * uStrike;
      const textCx = CX - 22;
      f.tx(x, '日更 100 条 AI 模板视频', textCx, bTop + 74, {
        size: 42, weight: 900, font: SERIF, color: WHITE, ls: 2, a: dim,
      });
      if (uSpam > 0) {
        f.mono(x, '往海外疯狂铺量  ·  MASS-SPAMMING OVERSEAS FEEDS', textCx, bTop + 116, {
          size: 17, weight: 600, color: isRed ? '#c99397' : '#a8c2dc', align: 'center', a: uSpam * dim,
        });
      }
      x.restore();
    }

    // Dramatic Red Hand-Drawn Strike-Through + Big Red Cross (21.00s "千万别干")
    if (uStrike > 0) {
      drawHandStrike(x, CX - 292, CX + 248, bTop + 74, uStrike, a);

      // Left Crimson X & Right DEAD END Stamp with clean breathing margin
      const xSc = 0.7 + 0.3 * Math.min(1.08, uStamp);
      x.save();
      x.translate(innerX + 60, bTop + 74);
      x.scale(xSc, xSc);
      x.globalAlpha = a * clamp01(uStamp);
      f.tx(x, '✕', 0, 2, { size: 54, weight: 900, font: SANS, color: RED, shadow: 'rgba(229,72,77,0.85)', blur: 18 });
      x.restore();

      x.save();
      x.translate(innerX + innerW - 88, bTop + 74);
      x.rotate(-0.07);
      x.scale(xSc, xSc);
      x.globalAlpha = a * clamp01(uStamp);
      x.fillStyle = 'rgba(229, 72, 77, 0.22)';
      x.fillRect(-66, -22, 132, 44);
      x.strokeStyle = RED;
      x.lineWidth = 2.4;
      x.strokeRect(-66, -22, 132, 44);
      f.mono(x, 'DEAD END', 0, 1, { size: 19, weight: 800, color: '#ff8288', align: 'center', ls: 1 });
      x.restore();
    }
    x.restore();
  }

  // Row 3: Verdict Bar (21.00s "千万别干")
  if (uStrike > 0) {
    const vy = bodyY + 324, vh = 88;
    x.save();
    x.globalAlpha = a * clamp01(uStrike * 1.4);
    x.fillStyle = 'rgba(42, 9, 14, 0.96)';
    x.fillRect(innerX, vy, innerW, vh);
    x.fillStyle = RED;
    x.fillRect(innerX, vy, 8, vh);
    x.strokeStyle = RED;
    x.lineWidth = 2;
    x.setLineDash([8, 5]);
    x.strokeRect(innerX + 1, vy + 1, innerW - 2, vh - 2);
    x.setLineDash([]);

    f.tx(x, '✕  我的回答很直接：千万别干', CX, vy + 32, {
      size: 38, weight: 900, font: SERIF, color: '#ff8a8f', ls: 2,
      shadow: 'rgba(229, 72, 77, 0.55)', blur: 16,
    });
    f.mono(x, 'BATCH-FAKING AI EXPORT VIDEOS IS A DEAD END', CX, vy + 67, {
      size: 17, weight: 700, color: '#f2c2c4', align: 'center', ls: 1.2,
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 2. ACT 2 (22.25s..49.85s): Overseas Buyer POV — What They See vs First Reaction
//    + Brand Credibility Erosion Warning
// ============================================================================
export function buyerReactionCard(f, x, t, {
  at = 22.35,
  leftRowAt = [25.45, 27.60, 28.50],
  rightAt = 31.05,
  rightRowAt = [32.55, 33.30, 34.25],
  fluffAt = 36.45,
  noB2bAt = 42.05,
  burnAt = 45.75,
  outAt = 49.85,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.40);
  const uOut = 1 - easeInOut(t, outAt - 0.28, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uRight = easeOut(t, rightAt, rightAt + 0.45);
  const uFluff = easeOut(t, fluffAt, fluffAt + 0.42);
  const uNoB2b = easeOut(t, noB2bAt, noB2bAt + 0.42);
  const uBurn = easeOut(t, burnAt, burnAt + 0.45);

  const colH = 342;
  const curH = 456 + 76 * uFluff; // 456 -> 532 (y=264..796)
  const isRed = t >= 32.50;

  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'BUYER POV',
    title: '海外买家刷到 AI 模板视频的真实反应',
    sub: 'WHAT OVERSEAS B2B BUYERS ACTUALLY SEE & FEEL',
    tag: '买家视角 · REALITY',
    accent: isRed ? RED : BLUE,
  });

  const gutter = 20;
  const colW = (W_GRID - 52 - gutter) / 2; // 432
  const lx = X0 + 26;
  const rx = lx + colW + gutter;

  const cols = [
    {
      x0: lx, cx: lx + colW / 2, isRight: false,
      title: '手机满屏看到的', en: 'WHAT FILLS THEIR FEED',
      times: leftRowAt,
      rows: [
        ['AI 瞎拼的酷炫画面', 'Hollow AI-stitched visuals'],
        ['假工厂画面', 'Fake factory footage'],
        ['数字人千篇一律英文稿', 'Robotic avatars & cookie-cutter scripts'],
      ],
    },
    {
      x0: rx, cx: rx + colW / 2, isRight: true,
      title: '买家的第一反应', en: 'IMMEDIATE REACTION',
      times: rightRowAt,
      rows: [
        ['第一反应：烦', 'Instant annoyance & fatigue'],
        ['直接划走', 'Immediate scroll away'],
        ['觉得这家公司不靠谱', 'Flags supplier as untrustworthy'],
      ],
    },
  ];

  x.save();
  cols.forEach((c) => {
    const active = !c.isRight || uRight > 0.05;
    const colAlpha = c.isRight ? 0.22 + 0.78 * uRight : (uRight > 0.5 ? 0.78 : 1);

    x.save();
    x.globalAlpha = a * colAlpha;

    x.fillStyle = c.isRight ? 'rgba(28, 12, 18, 0.94)' : 'rgba(14, 20, 29, 0.92)';
    x.fillRect(c.x0, bodyY + 4, colW, colH);
    x.fillStyle = c.isRight ? (active ? RED : '#44262b') : '#62768c';
    x.fillRect(c.x0, bodyY + 4, colW, 4);
    x.strokeStyle = c.isRight
      ? `rgba(229, 72, 77, ${0.22 + 0.56 * uRight})`
      : 'rgba(130, 146, 166, 0.30)';
    x.lineWidth = c.isRight && active ? 1.8 : 1.2;
    x.strokeRect(c.x0 + 0.75, bodyY + 4.75, colW - 1.5, colH - 1.5);

    f.tx(x, c.title, c.cx, bodyY + 36, {
      size: 31, weight: 900, font: SERIF,
      color: c.isRight ? (active ? '#ff8a8f' : '#6c4d52') : '#d5dfe9', ls: 1.5,
    });
    f.mono(x, c.en, c.cx, bodyY + 64, {
      size: 15, weight: 700,
      color: c.isRight ? (active ? '#e8a2a6' : '#5e4548') : '#8899ab', align: 'center',
    });
    f.line(x, c.x0 + 18, bodyY + 80, c.x0 + colW - 18, bodyY + 80,
      c.isRight ? 'rgba(229, 72, 77, 0.32)' : 'rgba(130, 146, 166, 0.24)', 1.2);

    const rTop = bodyY + 92;
    const rH = 74, rGap = 10;
    c.rows.forEach(([zh, en], i) => {
      const uRow = easeOut(t, c.times[i], c.times[i] + 0.36);
      if (uRow <= 0) return;
      const ry = rTop + i * (rH + rGap) + (1 - uRow) * 10;
      const isCrit = c.isRight && i === 2;

      x.save();
      x.globalAlpha = a * colAlpha * uRow;
      x.fillStyle = isCrit
        ? 'rgba(229, 72, 77, 0.24)'
        : c.isRight ? 'rgba(229, 72, 77, 0.11)'
        : 'rgba(255, 255, 255, 0.04)';
      x.fillRect(c.x0 + 16, ry, colW - 32, rH);

      x.fillStyle = isCrit ? '#ff5a60' : c.isRight ? RED : '#687d94';
      x.fillRect(c.x0 + 16, ry, 4, rH);

      if (isCrit) {
        x.strokeStyle = 'rgba(255, 110, 118, 0.72)';
        x.lineWidth = 1.4;
        x.strokeRect(c.x0 + 16, ry, colW - 32, rH);
      }

      f.mono(x, c.isRight ? `✕` : `0${i + 1}`, c.x0 + 34, ry + 26, {
        size: 19, weight: 800, color: c.isRight ? '#ff7c82' : '#8094a8',
      });
      f.tx(x, zh, c.x0 + 70, ry + 26, {
        size: zh.length >= 10 ? 24 : 27, weight: 800, font: SANS,
        color: isCrit ? WHITE : c.isRight ? '#ffd8da' : '#e2eaf2', align: 'left',
      });
      f.tx(x, en, c.x0 + 70, ry + 54, {
        size: 16, weight: 600, font: EN_SANS,
        color: isCrit ? '#ffc2c5' : c.isRight ? '#dfa0a4' : '#8ea0b3', align: 'left',
      });
      x.restore();
    });

    x.restore();
  });

  // Bottom Consequence Bar (36.45s -> 42.05s -> Crimson Brand Erosion at 45.75s)
  if (uFluff > 0) {
    const sy = bodyY + colH + 14;
    const sh = 62;
    const innerW = W_GRID - 52;

    if (uBurn < 0.99) {
      x.save();
      x.globalAlpha = a * uFluff * (1 - uBurn);
      const lw = 384;
      x.fillStyle = 'rgba(20, 27, 38, 0.92)';
      x.fillRect(lx, sy, lw, sh);
      x.fillStyle = '#73889e';
      x.fillRect(lx, sy, 5, sh);
      x.strokeStyle = 'rgba(120, 140, 165, 0.34)';
      x.lineWidth = 1.2;
      x.strokeRect(lx, sy, lw, sh);
      f.tx(x, '几百条同质化 AI 废话', lx + 20, sy + 22, { size: 24, weight: 800, font: SANS, color: '#dce6f0', align: 'left' });
      f.mono(x, 'HUNDREDS OF GENERIC AI CLIPS', lx + 20, sy + 46, { size: 14, weight: 600, color: MUTED });

      if (uNoB2b > 0) {
        x.globalAlpha = a * uNoB2b * (1 - uBurn);
        f.tx(x, '→', lx + lw + 26, sy + sh / 2, { size: 32, weight: 900, font: SANS, color: RED });
        const rx2 = lx + lw + 52, rw2 = innerW - lw - 52;
        x.fillStyle = 'rgba(38, 12, 17, 0.94)';
        x.fillRect(rx2, sy, rw2, sh);
        x.fillStyle = RED;
        x.fillRect(rx2, sy, 5, sh);
        x.strokeStyle = 'rgba(229, 72, 77, 0.65)';
        x.lineWidth = 1.5;
        x.strokeRect(rx2, sy, rw2, sh);
        f.tx(x, '换不来谈大单的 B 端买家', rx2 + 20, sy + 22, { size: 25, weight: 900, font: SANS, color: '#ff9ea3', align: 'left' });
        f.mono(x, 'ZERO SERIOUS B2B BIG-ORDER BUYERS', rx2 + 20, sy + 46, { size: 14, weight: 700, color: '#d89a9e' });
      }
      x.restore();
    }

    if (uBurn > 0) {
      x.save();
      x.globalAlpha = a * uBurn;
      x.fillStyle = 'rgba(42, 9, 14, 0.97)';
      x.fillRect(lx, sy, innerW, sh);
      x.fillStyle = RED;
      x.fillRect(lx, sy, 7, sh);
      x.strokeStyle = RED;
      x.lineWidth = 1.8;
      x.strokeRect(lx, sy, innerW, sh);
      f.tx(x, '✕  不仅没建立信任，反而在消耗品牌信用', lx + 24, sy + sh / 2, {
        size: 27, weight: 900, font: SANS, color: '#ff9095', align: 'left', ls: 1,
      });
      f.mono(x, 'ERODING BRAND CREDIBILITY', lx + innerW - 20, sy + sh / 2, {
        size: 16, weight: 700, color: '#f2c0c2', align: 'right',
      });
      x.restore();
    }
  }

  x.restore();
}

// ============================================================================
// 3. ACT 4 (57.10s..71.30s): High-Contrast Dual-Column Framework
//    Left: Back-Office Grunt Work to AI  vs  Right: On-Camera Real Workshop & Humans
// ============================================================================
export function aiVsRealCompare(f, x, t, {
  at = 57.12,
  leftRowAt = [57.28, 57.84, 58.74, 59.54],
  leftDoneAt = 60.65,
  rightAt = 63.85,
  rightRowAt = [65.24, 66.30, 67.24, 68.70],
  rightDoneAt = 69.80,
  outAt = 71.30,
  top = 264,
  height = 524,
} = {}) {
  const uIn = easeOut(t, at, at + 0.36);
  const uOut = 1 - easeInOut(t, outAt - 0.28, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uLeftDone = easeOut(t, leftDoneAt, leftDoneAt + 0.38);
  const uRight = easeOut(t, rightAt, rightAt + 0.45);
  const uRightDone = easeOut(t, rightDoneAt, rightDoneAt + 0.42);

  const bodyY = drawPanel(f, x, {
    top, height, alpha: a,
    badge: 'AI VS REALITY',
    title: 'AI 扛掉重复劳动  VS  镜头前必须真实',
    sub: 'HAND REPETITION TO AI  ·  KEEP ON-CAMERA REALITY',
    tag: '边界对照 · FRAMEWORK',
    accent: BLUE,
  });

  const gutter = 20;
  const colW = (W_GRID - 52 - gutter) / 2; // 432
  const lx = X0 + 26;
  const rx = lx + colW + gutter;
  const colH = 408;

  const cols = [
    {
      x0: lx, cx: lx + colW / 2, isRight: false,
      title: '交给 AI · 苦活累活', en: 'BACK-OFFICE TO AI',
      times: leftRowAt,
      doneU: uLeftDone,
      doneText: '✓  这些苦活累活交给 AI，没问题',
      rows: [
        ['字幕制作', 'Subtitling & captions'],
        ['多语言翻译', 'Multilingual translation'],
        ['资料整理', 'Research & asset prep'],
        ['辅助剪辑', 'Editing assistance'],
      ],
    },
    {
      x0: rx, cx: rx + colW / 2, isRight: true,
      title: '镜头面前 · 必须真实', en: 'ON-CAMERA REALITY',
      times: rightRowAt,
      doneU: uRightDone,
      doneText: '★  AI 时代最稀缺的信任资产',
      rows: [
        ['真实的车间', 'Real workshop floor'],
        ['机器的轰鸣', 'Roar of real machinery'],
        ['质检台上的实测', 'Live QC bench testing'],
        ['老板与业务员真诚的脸', 'Genuine human faces'],
      ],
    },
  ];

  x.save();
  cols.forEach((c) => {
    const active = !c.isRight || uRight > 0.05;
    const colAlpha = c.isRight ? 0.22 + 0.78 * uRight : (uRight > 0.5 ? 0.74 : 1);

    x.save();
    x.globalAlpha = a * colAlpha;

    x.fillStyle = c.isRight ? 'rgba(6, 20, 38, 0.95)' : 'rgba(14, 20, 29, 0.92)';
    x.fillRect(c.x0, bodyY + 4, colW, colH);
    x.fillStyle = c.isRight ? (active ? CYAN : '#2a3a4d') : '#657a91';
    x.fillRect(c.x0, bodyY + 4, colW, 4);
    x.strokeStyle = c.isRight
      ? `rgba(56, 217, 245, ${0.22 + 0.62 * uRight})`
      : 'rgba(130, 146, 166, 0.30)';
    x.lineWidth = c.isRight && active ? 1.8 : 1.2;
    x.strokeRect(c.x0 + 0.75, bodyY + 4.75, colW - 1.5, colH - 1.5);

    f.tx(x, c.title, c.cx, bodyY + 34, {
      size: 30, weight: 900, font: SERIF,
      color: c.isRight ? (active ? CYAN : '#52657a') : '#d5dfe9', ls: 1.5,
    });
    f.mono(x, c.en, c.cx, bodyY + 59, {
      size: 15, weight: 700,
      color: c.isRight ? (active ? '#9edfff' : '#4a5a6b') : '#8899ab', align: 'center',
    });
    f.line(x, c.x0 + 18, bodyY + 73, c.x0 + colW - 18, bodyY + 73,
      c.isRight ? 'rgba(56, 217, 245, 0.32)' : 'rgba(130, 146, 166, 0.24)', 1.2);

    const rTop = bodyY + 83;
    const rH = 62, rGap = 8;
    c.rows.forEach(([zh, en], i) => {
      const uRow = easeOut(t, c.times[i], c.times[i] + 0.32);
      if (uRow <= 0) return;
      const ry = rTop + i * (rH + rGap) + (1 - uRow) * 10;
      const isHero = c.isRight && i === 3;

      x.save();
      x.globalAlpha = a * colAlpha * uRow;
      x.fillStyle = isHero
        ? 'rgba(0, 145, 255, 0.24)'
        : c.isRight ? 'rgba(0, 145, 255, 0.11)'
        : 'rgba(255, 255, 255, 0.04)';
      x.fillRect(c.x0 + 16, ry, colW - 32, rH);

      x.fillStyle = isHero ? CYAN : c.isRight ? SKY : '#65778c';
      x.fillRect(c.x0 + 16, ry, 4, rH);

      if (isHero) {
        x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
        x.lineWidth = 1.4;
        x.strokeRect(c.x0 + 16, ry, colW - 32, rH);
      }

      f.mono(x, `0${i + 1}`, c.x0 + 34, ry + 22, {
        size: 17, weight: 800, color: isHero ? CYAN : c.isRight ? SKY : '#7f92a6',
      });
      f.tx(x, zh, c.x0 + 70, ry + 22, {
        size: zh.length >= 10 ? 23 : 26, weight: 800, font: SANS,
        color: c.isRight ? WHITE : '#e2eaf2', align: 'left',
      });
      f.tx(x, en, c.x0 + 70, ry + 47, {
        size: 15, weight: 600, font: EN_SANS,
        color: isHero ? '#bdeeff' : c.isRight ? '#96cef5' : '#8ea0b3', align: 'left',
      });
      x.restore();
    });

    if (c.doneU > 0) {
      const fy = bodyY + colH - 42;
      x.save();
      x.globalAlpha = a * colAlpha * c.doneU;
      x.fillStyle = c.isRight ? 'rgba(0, 145, 255, 0.22)' : 'rgba(255, 255, 255, 0.06)';
      x.fillRect(c.x0 + 16, fy, colW - 32, 34);
      x.strokeStyle = c.isRight ? 'rgba(56, 217, 245, 0.55)' : 'rgba(130, 150, 174, 0.30)';
      x.lineWidth = 1.1;
      x.strokeRect(c.x0 + 16, fy, colW - 32, 34);
      f.tx(x, c.doneText, c.cx, fy + 17, {
        size: 19, weight: 800, font: SANS,
        color: c.isRight ? CYAN : '#bfd0e0', align: 'center',
      });
      x.restore();
    }

    x.restore();
  });
  x.restore();
}

// ============================================================================
// 4. ACT 5 (71.30s..83.55s): Golden Quote Illumination Card
//    Phase 1 (71.35..79.20): AI制造海量平庸噪音的时代 -> 真实是最稀缺、最值钱的硬通货
//    Phase 2 (79.22..83.55): 别用 AI 去制造垃圾 -> 用 AI 把你的真实放大
// ============================================================================
export function goldenQuoteCard(f, x, t, {
  at = 71.35,
  noiseAt = 72.10,
  truthAt = 75.69,
  p2At = 79.22,
  ampAt = 81.30,
  outAt = 83.55,
  top = 264,
  height = 468,
} = {}) {
  const uIn = easeOut(t, at, at + 0.38);
  const uOut = 1 - easeInOut(t, outAt - 0.28, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uP1Out = 1 - easeInOut(t, p2At - 0.26, p2At + 0.02);
  const uP2In = easeOut(t, p2At, p2At + 0.34);
  const uNoise = easeOut(t, noiseAt, noiseAt + 0.45);
  const uTruth = easeOutBack(t, truthAt, truthAt + 0.52);
  const uAmp = easeOutBack(t, ampAt, ampAt + 0.50);

  x.save();
  x.globalAlpha = a;

  // Editorial Spotlight Frame
  x.fillStyle = 'rgba(6, 11, 20, 0.95)';
  x.fillRect(X0, top, W_GRID, height);

  // Subtle luminous top-center glow that intensifies on punchlines
  const glowInt = Math.max(clamp01(uTruth) * uP1Out, clamp01(uAmp) * uP2In);
  const rg = x.createRadialGradient(CX, top + 280, 20, CX, top + 280, 460);
  rg.addColorStop(0, `rgba(0, 155, 255, ${0.14 + 0.16 * glowInt})`);
  rg.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = rg;
  x.fillRect(X0, top, W_GRID, height);

  x.fillStyle = CYAN;
  x.fillRect(X0, top, W_GRID, 5);
  x.strokeStyle = 'rgba(79, 179, 255, 0.52)';
  x.lineWidth = 1.6;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, CYAN, 0.92, 22);

  // ---------- PHASE 1: "在 AI 制造海量平庸噪音的时代，反而成了最稀缺、最值钱的硬通货" ----------
  if (uP1Out > 0.01) {
    x.save();
    x.globalAlpha = a * uP1Out;

    f.mono(x, '[ CORE INSIGHT  ·  核心观点 ]', CX, top + 46, {
      size: 20, weight: 700, color: SKY, align: 'center', ls: 2.2,
    });

    // Upper noise context block (72.10s)
    if (uNoise > 0) {
      x.save();
      x.globalAlpha = a * uP1Out * uNoise;
      const ny = top + 96, nh = 96;
      x.fillStyle = 'rgba(20, 28, 40, 0.86)';
      x.fillRect(X0 + 44, ny, W_GRID - 88, nh);
      x.fillStyle = '#60758c';
      x.fillRect(X0 + 44, ny, 5, nh);
      x.strokeStyle = 'rgba(120, 145, 172, 0.30)';
      x.lineWidth = 1.2;
      x.strokeRect(X0 + 44, ny, W_GRID - 88, nh);

      // Subtle low-contrast static noise bars inside background
      x.strokeStyle = 'rgba(130, 155, 185, 0.16)';
      x.lineWidth = 1.5;
      for (let i = 0; i < 18; i++) {
        const bx = X0 + 68 + i * 46;
        const bh = 10 + 18 * Math.abs(Math.sin(i * 1.9 + t * 3.5));
        x.beginPath(); x.moveTo(bx, ny + nh / 2 - bh / 2); x.lineTo(bx, ny + nh / 2 + bh / 2); x.stroke();
      }

      f.tx(x, '在 AI 制造海量平庸噪音的时代', CX, ny + 36, {
        size: 36, weight: 800, font: SANS, color: '#cbd8e6', ls: 1.5,
      });
      f.mono(x, 'WHEN AI FLOODS THE FEED WITH MEDIOCRE NOISE', CX, ny + 73, {
        size: 16, weight: 600, color: '#7d93ab', align: 'center', ls: 1,
      });
      x.restore();
    }

    // Hero Illuminated Hard-Currency Block (75.69s)
    if (uTruth > 0) {
      x.save();
      const sc = 0.92 + 0.08 * Math.min(1.04, uTruth);
      x.translate(CX, top + 318);
      x.scale(sc, sc);
      x.globalAlpha = a * uP1Out * clamp01(uTruth * 1.4);

      f.line(x, -360, -90, 360, -90, 'rgba(56, 217, 245, 0.45)', 1.4);
      f.mono(x, '▼  HARD CURRENCY  ▼', 0, -68, { size: 17, weight: 800, color: CYAN, align: 'center', ls: 2 });

      f.tx(x, '真实是最稀缺、最值钱的', 0, -14, {
        size: 46, weight: 900, font: SERIF, color: WHITE, ls: 3,
        shadow: 'rgba(0, 145, 255, 0.45)', blur: 18,
      });
      f.tx(x, '硬 通 货', 0, 56, {
        size: 72, weight: 900, font: SERIF, color: CYAN, ls: 10,
        shadow: 'rgba(56, 217, 245, 0.78)', blur: 28,
      });
      f.mono(x, 'TRUTH WINS  ·  REALITY IS HARD CURRENCY', 0, 114, {
        size: 18, weight: 700, color: '#a8dcff', align: 'center', ls: 1.4,
      });
      x.restore();
    }

    x.restore();
  }

  // ---------- PHASE 2: "所以别用 AI 去制造垃圾，用 AI 把你的真实放大" ----------
  if (uP2In > 0.01) {
    x.save();
    x.globalAlpha = a * uP2In;

    f.mono(x, '[ AI FUTURIST TAKEAWAY  ·  行动金句 ]', CX, top + 46, {
      size: 20, weight: 700, color: CYAN, align: 'center', ls: 2.2,
    });

    // Top warning line (79.22s): "别用 AI 去制造垃圾"
    const ty = top + 92, th = 122;
    x.fillStyle = 'rgba(38, 11, 16, 0.94)';
    x.fillRect(X0 + 42, ty, W_GRID - 84, th);
    x.fillStyle = RED;
    x.fillRect(X0 + 42, ty, 7, th);
    x.strokeStyle = 'rgba(229, 72, 77, 0.65)';
    x.lineWidth = 1.6;
    x.strokeRect(X0 + 42, ty, W_GRID - 84, th);

    f.tx(x, '✕  别用 AI 去制造垃圾', CX, ty + 48, {
      size: 48, weight: 900, font: SERIF, color: '#ff8f94', ls: 3,
    });
    // Crisp strike purely over "制造垃圾"
    const pStrike2 = easeOut(t, p2At + 0.35, p2At + 0.80);
    drawHandStrike(x, CX + 64, CX + 272, ty + 48, pStrike2, a * uP2In);
    f.mono(x, "DON'T USE AI TO MANUFACTURE JUNK", CX, ty + 94, {
      size: 18, weight: 700, color: '#d89ca0', align: 'center', ls: 1.2,
    });

    // Bottom hero illumination (81.30s): "用 AI 把你的真实放大"
    if (uAmp > 0) {
      const by = top + 240, bh = 186;
      const sc = 0.92 + 0.08 * Math.min(1.04, uAmp);
      x.save();
      x.translate(CX, by + bh / 2);
      x.scale(sc, sc);
      x.globalAlpha = a * uP2In * clamp01(uAmp * 1.4);

      x.fillStyle = 'rgba(0, 145, 255, 0.20)';
      x.fillRect(-(W_GRID - 84) / 2, -bh / 2, W_GRID - 84, bh);
      x.fillStyle = CYAN;
      x.fillRect(-(W_GRID - 84) / 2, -bh / 2, 8, bh);
      x.strokeStyle = CYAN;
      x.lineWidth = 2.2;
      x.shadowColor = 'rgba(56, 217, 245, 0.50)';
      x.shadowBlur = 22;
      x.strokeRect(-(W_GRID - 84) / 2, -bh / 2, W_GRID - 84, bh);
      x.shadowBlur = 0;

      f.tx(x, '用 AI 把你的真实放大', 0, -14, {
        size: 62, weight: 900, font: SERIF, color: WHITE, ls: 4,
        shadow: 'rgba(56, 217, 245, 0.82)', blur: 26,
      });
      f.mono(x, "USE AI TO AMPLIFY WHAT'S REAL", 0, 52, {
        size: 21, weight: 800, color: CYAN, align: 'center', ls: 2,
      });
      x.restore();
    }

    x.restore();
  }

  x.restore();
}
