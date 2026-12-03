// Code-driven HUD & local-base architecture graphics for M10 (evenbetter-motion).
// Grid: x=72..1008 (w=936), designed as crisp high-contrast dark glass HUD panels over walk-and-talk footage.

const X0 = 72;
const W_GRID = 936;
const CX = 540;
const WHITE = '#f3f5f8';
const SKY = '#4fb3ff';
const BLUE = '#0091ff';
const CYAN = '#38d9f5';
const GREEN = '#35e092';
const AMBER = '#f5a623';
const RED = '#e5484d';
const GREY = '#9eb2c7';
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

function drawHudPanel(f, x, {
  top = 284, height = 360, alpha = 1, bgAlpha = 0.88,
  badge = '', title = '', sub = '', demo = '', accent = BLUE,
}) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = `rgba(6, 11, 19, ${bgAlpha})`;
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 130);
  g.addColorStop(0, accent === AMBER ? 'rgba(245, 166, 35, 0.14)' : 'rgba(0, 145, 255, 0.15)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 130);

  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === AMBER ? 'rgba(245, 166, 35, 0.42)' : 'rgba(79, 179, 255, 0.38)';
  x.lineWidth = 1.5;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, accent === AMBER ? AMBER : SKY, 0.88, 18);

  let curX = X0 + 26;
  if (badge) {
    x.font = `700 18px ${MONO}`;
    const bw = x.measureText(badge).width + 24;
    x.fillStyle = accent === AMBER ? 'rgba(245, 166, 35, 0.20)' : 'rgba(0, 145, 255, 0.22)';
    x.fillRect(curX, top + 20, bw, 34);
    x.strokeStyle = accent;
    x.lineWidth = 1.2;
    x.strokeRect(curX, top + 20, bw, 34);
    f.mono(x, badge, curX + bw / 2, top + 37, {
      size: 18, weight: 700, color: accent === AMBER ? '#ffd07a' : SKY, align: 'center',
    });
    curX += bw + 14;
  }
  if (title) {
    f.tx(x, title, curX, top + 37, { size: 28, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 1 });
  }
  if (sub) {
    f.mono(x, sub, X0 + 26, top + 72, { size: 16.5, weight: 500, color: GREY, align: 'left' });
  }
  if (demo) {
    const dy = sub ? top + 72 : top + 37;
    f.mono(x, `[ ${demo} ]`, X0 + W_GRID - 24, dy, { size: 16, weight: 700, color: '#8ab0d0', align: 'right' });
  }
  f.line(x, X0 + 22, top + (sub ? 92 : 68), X0 + W_GRID - 22, top + (sub ? 92 : 68), 'rgba(90, 125, 160, 0.35)', 1);
  x.restore();
  return top + (sub ? 104 : 80);
}

function drawPacket(x, pts, prog, color = CYAN, r = 5.5) {
  const n = pts.length - 1;
  if (n <= 0) return;
  const segF = clamp01(prog) * n;
  const idx = Math.min(n - 1, Math.floor(segF));
  const local = segF - idx;
  const px = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * local;
  const py = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * local;
  x.save();
  x.fillStyle = color;
  x.shadowColor = color;
  x.shadowBlur = 14;
  x.beginPath();
  x.arc(px, py, r, 0, Math.PI * 2);
  x.fill();
  x.fillStyle = '#ffffff';
  x.beginPath();
  x.arc(px, py, r * 0.45, 0, Math.PI * 2);
  x.fill();
  x.restore();
}

function drawWire(x, pts, color = 'rgba(79, 179, 255, 0.42)', w = 2.2, dashed = false) {
  x.save();
  x.strokeStyle = color;
  x.lineWidth = w;
  if (dashed) x.setLineDash([6, 5]);
  x.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? x.moveTo(px, py) : x.lineTo(px, py)));
  x.stroke();
  x.setLineDash([]);
  x.restore();
}

// ============================================================================
// 1. ACT 1 (0:00-0:19.35): DeepSeek x Huawei Ascend 950 Open-Source Benchmark HUD
//    Compact restrained tech HUD; retracts cleanly at "心里反而更踏实了"
// ============================================================================
export function openSourceBenchmarkHud(f, x, t, {
  at = 0.55,
  ascendAt = 1.55,
  prodAt = 3.45,
  ctxAt = 4.85,
  ttftAt = 7.05,
  trafficAt = 9.85,
  outAt = 19.35,
  top = 284,
  height = 278,
} = {}) {
  const uIn = easeOut(t, at, at + 0.42);
  const uOut = 1 - easeInOut(t, outAt - 0.4, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const hasAscend = t >= ascendAt;
  const uProd = easeOut(t, prodAt, prodAt + 0.35);
  const uCtx = easeOut(t, ctxAt, ctxAt + 0.42);
  const uTtft = easeOut(t, ttftAt, ttftAt + 0.42);
  const uTrf = easeOut(t, trafficAt, trafficAt + 0.42);

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a, bgAlpha: 0.86,
    badge: '12月1日 DeepSeek 开源实测',
    title: hasAscend ? 'DeepSeek × 华为昇腾 950' : 'DeepSeek 开源进展',
    accent: BLUE,
  });

  x.save();
  x.globalAlpha = a;

  // Top-right production-grade code pill (revealed at 3.45s)
  if (uProd > 0) {
    const pw = 186, ph = 32, px = X0 + W_GRID - 24 - pw, py = top + 21;
    x.save();
    x.globalAlpha = a * uProd;
    x.fillStyle = 'rgba(56, 217, 245, 0.18)';
    x.fillRect(px, py, pw, ph);
    x.strokeStyle = CYAN;
    x.lineWidth = 1.2;
    x.strokeRect(px, py, pw, ph);
    f.mono(x, '生产级开源代码', px + pw / 2, py + ph / 2, {
      size: 17, weight: 800, color: CYAN, align: 'center',
    });
    x.restore();
  }

  const colW = 432, colH = 108, gap = 20;
  const lx = X0 + 26, rx = lx + colW + gap, cy = bodyY + 10;

  // Metric 1: ~100K chars long context (at 4.85s)
  if (uCtx > 0) {
    const slide = (1 - uCtx) * 14;
    x.save();
    x.globalAlpha = a * uCtx;
    x.fillStyle = 'rgba(10, 22, 38, 0.90)';
    x.fillRect(lx, cy + slide, colW, colH);
    x.fillStyle = CYAN;
    x.fillRect(lx, cy + slide, 5, colH);
    x.strokeStyle = 'rgba(56, 217, 245, 0.48)';
    x.lineWidth = 1.4;
    x.strokeRect(lx, cy + slide, colW, colH);

    f.mono(x, 'LONG CONTEXT INPUT', lx + 24, cy + slide + 24, { size: 15, weight: 700, color: GREY });
    f.tx(x, '近 10 万字', lx + 24, cy + slide + 62, { size: 40, weight: 900, font: SANS, color: CYAN, align: 'left' });
    f.tx(x, '长输入上下文', lx + 232, cy + slide + 66, { size: 22, weight: 700, font: SANS, color: '#cfe0f0', align: 'left' });
    x.restore();
  }

  // Metric 2: < 0.3s TTFT (at 7.05s)
  if (uTtft > 0) {
    const slide = (1 - uTtft) * 14;
    x.save();
    x.globalAlpha = a * uTtft;
    x.fillStyle = 'rgba(10, 28, 34, 0.90)';
    x.fillRect(rx, cy + slide, colW, colH);
    x.fillStyle = GREEN;
    x.fillRect(rx, cy + slide, 5, colH);
    x.strokeStyle = 'rgba(53, 224, 146, 0.52)';
    x.lineWidth = 1.4;
    x.strokeRect(rx, cy + slide, colW, colH);

    f.mono(x, 'TIME TO FIRST TOKEN', rx + 24, cy + slide + 24, { size: 15, weight: 700, color: GREY });
    f.tx(x, '< 0.3 秒', rx + 24, cy + slide + 62, { size: 40, weight: 900, font: SANS, color: GREEN, align: 'left' });
    f.tx(x, '首字响应速度', rx + 196, cy + slide + 66, { size: 22, weight: 700, font: SANS, color: '#d2f0e3', align: 'left' });
    x.restore();
  }

  // Bottom production traffic status strip (at 9.85s)
  if (uTrf > 0) {
    const sy = cy + colH + 14;
    x.save();
    x.globalAlpha = a * uTrf;
    x.fillStyle = 'rgba(0, 145, 255, 0.18)';
    x.fillRect(lx, sy, W_GRID - 52, 46);
    x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
    x.lineWidth = 1.2;
    x.strokeRect(lx, sy, W_GRID - 52, 46);

    x.fillStyle = GREEN;
    x.beginPath(); x.arc(lx + 24, sy + 23, 5.5, 0, Math.PI * 2); x.fill();
    f.tx(x, '可直接扛住真实大流量', lx + 42, sy + 23, { size: 24, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'PRODUCTION-READY WORKLOADS', X0 + W_GRID - 44, sy + 23, {
      size: 16, weight: 700, color: SKY, align: 'right',
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 2. ACT 2 (0:28.2-0:48.95): Two Boss Concerns -> Local Deployment Trend Flip
//    Strict speech order:
//    31.95s Concern 1 (Data) -> 33.80s Concern 2 (Cost)
//    40.70s Trend 2 (Cost drops) -> 44.50s Trend 1 (Data safer in-house)
// ============================================================================
export function twoConcernsHud(f, x, t, {
  at = 28.2,
  c1At = 31.95,
  c2At = 33.80,
  trend2At = 40.70,
  trend1At = 44.50,
  outAt = 48.95,
  top = 284,
  height = 398,
} = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.35, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uC1 = easeOut(t, c1At, c1At + 0.42);
  const uC2 = easeOut(t, c2At, c2At + 0.42);
  const uT2 = easeOut(t, trend2At, trend2At + 0.5);
  const uT1 = easeOut(t, trend1At, trend1At + 0.5);

  const anyResolved = uT2 > 0.1 || uT1 > 0.1;
  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a, bgAlpha: 0.90,
    badge: anyResolved ? 'TREND SHIFT · 趋势反转' : 'BOSS CONCERNS · 两大顾虑',
    title: anyResolved ? '国产模型越跑越顺 · 两大顾虑正在消解' : '外贸老板用 AI · 心里一直悬着两件事',
    sub: 'DATA SECURITY & DEPLOYMENT COST  ·  THE REAL SHIFT FOR EXPORT TEAMS',
    accent: anyResolved ? BLUE : AMBER,
  });

  const colW = 432, colH = 264, gap = 20;
  const lx = X0 + 26, rx = lx + colW + gap, cy = bodyY + 14;

  const drawCard = (cx, uCard, uTrend, cfg) => {
    if (uCard <= 0) return;
    const slide = (1 - uCard) * 14;
    const resolved = uTrend > 0.15;
    x.save();
    x.globalAlpha = a * uCard;

    x.fillStyle = resolved ? 'rgba(9, 28, 38, 0.94)' : 'rgba(24, 16, 16, 0.90)';
    x.fillRect(cx, cy + slide, colW, colH);
    x.fillStyle = resolved ? cfg.resCol : AMBER;
    x.fillRect(cx, cy + slide, 6, colH);
    x.strokeStyle = resolved ? cfg.resCol : 'rgba(245, 166, 35, 0.45)';
    x.lineWidth = resolved ? 1.8 : 1.4;
    x.strokeRect(cx, cy + slide, colW, colH);

    // Concern label & title
    f.mono(x, cfg.tag, cx + 24, cy + slide + 30, {
      size: 17, weight: 800, color: resolved ? '#92b4cc' : '#ffc266',
    });
    f.tx(x, cfg.qTitle, cx + 24, cy + slide + 76, {
      size: 33, weight: 900, font: SERIF, color: resolved ? '#c8d8e6' : WHITE, align: 'left', ls: 1,
    });
    f.mono(x, cfg.qEn, cx + 24, cy + slide + 114, { size: 15, weight: 600, color: GREY });

    f.line(x, cx + 24, cy + slide + 138, cx + colW - 24, cy + slide + 138,
      resolved ? 'rgba(56, 217, 245, 0.35)' : 'rgba(245, 166, 35, 0.25)', 1.2);

    // Resolution trend box (strictly revealed on speech cue!)
    if (uTrend > 0) {
      const ty = cy + slide + 154;
      x.save();
      x.globalAlpha = a * uTrend;
      x.fillStyle = cfg.resCol === GREEN ? 'rgba(53, 224, 146, 0.16)' : 'rgba(56, 217, 245, 0.16)';
      x.fillRect(cx + 20, ty, colW - 40, 90);
      x.strokeStyle = cfg.resCol;
      x.lineWidth = 1.6;
      x.strokeRect(cx + 20, ty, colW - 40, 90);

      f.mono(x, cfg.trendBadge, cx + 36, ty + 24, { size: 15, weight: 800, color: cfg.resCol });
      f.tx(x, cfg.trendCn, cx + 36, ty + 58, {
        size: 27, weight: 900, font: SANS, color: WHITE, align: 'left',
      });
      x.restore();
    } else {
      f.mono(x, 'WAITING FOR LOCAL SOLUTION ...', cx + 24, cy + slide + 196, {
        size: 15, weight: 600, color: 'rgba(158, 178, 199, 0.55)',
      });
    }
    x.restore();
  };

  drawCard(lx, uC1, uT1, {
    tag: 'CONCERN 01  ·  担忧一',
    qTitle: '数据安不安全？',
    qEn: 'CORE CLIENT & QUOTE DATA SAFETY',
    trendBadge: 'TREND  ·  数据趋势',
    trendCn: '留在本机更安全、更稳',
    resCol: GREEN,
  });

  drawCard(rx, uC2, uT2, {
    tag: 'CONCERN 02  ·  担忧二',
    qTitle: '成本会不会越来越高？',
    qEn: 'RISING LONG-TERM AI USAGE COST',
    trendBadge: 'TREND  ·  成本趋势',
    trendCn: '本地部署越来越便宜',
    resCol: CYAN,
  });
}

// ============================================================================
// 3. ACT 3 HERO (0:51.35-1:16.45): Pluggable Local Enterprise Architecture HUD
//    Bottom solid foundation loads first -> 3 core assets lock in ->
//    Top hot-swappable domestic compute slot slides in -> live flowing packets!
// ============================================================================
export function localBaseArchitecture(f, x, t, {
  at = 51.35,
  asset1At = 61.15,
  asset2At = 62.00,
  asset3At = 62.75,
  vaultAt = 64.00,
  slotAt = 66.90,
  cheapAt = 69.00,
  plugAt = 70.95,
  boostAt = 72.80,
  outAt = 76.45,
  top = 284,
  height = 450,
} = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.35, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a, bgAlpha: 0.91,
    badge: 'LOCAL BASE · 核心建议',
    title: t >= slotAt ? '先搭本地底座 · 国产模型随时热插拔' : '现在先把企业本地系统与数据底座搭好',
    sub: 'LOCAL WORKBENCH FIRST  ·  HOT-SWAP MODEL UPGRADES',
    demo: '架构示意 · DEMO',
    accent: BLUE,
  });

  const dt = Math.max(0, t - at);
  const sx = X0 + 26, sw = W_GRID - 52;
  const uA1 = easeOut(t, asset1At, asset1At + 0.38);
  const uA2 = easeOut(t, asset2At, asset2At + 0.38);
  const uA3 = easeOut(t, asset3At, asset3At + 0.38);
  const uVault = easeOut(t, vaultAt, vaultAt + 0.42);
  const uSlot = easeOut(t, slotAt, slotAt + 0.48);
  const uCheap = easeOut(t, cheapAt, cheapAt + 0.4);
  const uPlug = easeOut(t, plugAt, plugAt + 0.45);
  const uBoost = easeOut(t, boostAt, boostAt + 0.45);

  const slotY = bodyY + 6, slotH = 84;
  const baseY = slotY + slotH + 44, baseH = 144;
  const busCols = [X0 + 220, CX, X0 + W_GRID - 220];

  x.save();
  x.globalAlpha = a;

  // --- TOP LAYER: Hot-Swappable Domestic Model Compute Slot (appears at 66.90s) ---
  if (uSlot > 0) {
    const sy = slotY - (1 - uSlot) * 16;
    x.save();
    x.globalAlpha = a * uSlot;
    const gg = x.createLinearGradient(sx, sy, sx + sw, sy + slotH);
    gg.addColorStop(0, 'rgba(6, 30, 58, 0.95)');
    gg.addColorStop(0.5, 'rgba(0, 78, 152, 0.38)');
    gg.addColorStop(1, 'rgba(6, 30, 58, 0.95)');
    x.fillStyle = gg;
    x.fillRect(sx, sy, sw, slotH);
    x.fillStyle = CYAN;
    x.fillRect(sx, sy, sw, 3);
    x.strokeStyle = uPlug > 0.2 ? CYAN : 'rgba(79, 179, 255, 0.65)';
    x.lineWidth = uPlug > 0.2 ? 2.0 : 1.5;
    if (uPlug > 0.2) { x.shadowColor = 'rgba(56, 217, 245, 0.45)'; x.shadowBlur = 16; }
    x.strokeRect(sx, sy, sw, slotH);
    x.restore();

    f.mono(x, 'HOT-SWAP COMPUTE SLOT  ·  热插拔国产算力槽', sx + 20, sy + 24, {
      size: 16, weight: 800, color: CYAN, a: uSlot,
    });

    // Generational model upgrade chips
    const gens = ['本土模型 V1', 'V2 升级', 'V3+ 更强'];
    const activeGen = Math.floor((dt * 1.5) % 3);
    gens.forEach((gLabel, idx) => {
      const gx = sx + 20 + idx * 188;
      const gy = sy + 42;
      const isLit = idx === activeGen && uSlot > 0.8;
      x.save();
      x.globalAlpha = a * uSlot;
      x.fillStyle = isLit ? 'rgba(56, 217, 245, 0.25)' : 'rgba(13, 28, 48, 0.92)';
      x.fillRect(gx, gy, 156, 34);
      x.strokeStyle = isLit ? CYAN : 'rgba(79, 179, 255, 0.45)';
      x.lineWidth = isLit ? 1.8 : 1.1;
      x.strokeRect(gx, gy, 156, 34);
      f.tx(x, gLabel, gx + 78, gy + 17, { size: 18, weight: 800, font: SANS, color: WHITE });
      if (idx < 2) {
        f.mono(x, '→', gx + 172, gy + 17, { size: 20, weight: 800, color: SKY, align: 'center' });
      }
      x.restore();
    });

    // Cheaper deployment badge on right (appears at 69.00s)
    if (uCheap > 0) {
      const cx = sx + sw - 266, cy = sy + 40;
      x.save();
      x.globalAlpha = a * uCheap;
      x.fillStyle = 'rgba(53, 224, 146, 0.18)';
      x.fillRect(cx, cy, 248, 36);
      x.strokeStyle = GREEN;
      x.lineWidth = 1.4;
      x.strokeRect(cx, cy, 248, 36);
      f.mono(x, '↓ 本地部署每便宜一分', cx + 124, cy + 18, {
        size: 17, weight: 800, color: GREEN, align: 'center',
      });
      x.restore();
    }
  } else {
    // Subtle empty modular socket outline before 66.90s (zero spoiler!)
    x.save();
    x.globalAlpha = a * 0.45;
    x.setLineDash([7, 6]);
    x.strokeStyle = 'rgba(120, 160, 200, 0.45)';
    x.lineWidth = 1.4;
    x.strokeRect(sx, slotY, sw, slotH);
    x.setLineDash([]);
    f.mono(x, 'FUTURE MODEL INTERFACE  ·  预留标准算力接口（底座先行）', CX, slotY + slotH / 2, {
      size: 17, weight: 600, color: '#7e9cb8', align: 'center',
    });
    x.restore();
  }

  // --- PLUG-IN VERTICAL DATA BUS (wires + living glowing packets!) ---
  busCols.forEach((bx, idx) => {
    const wirePts = [[bx, slotY + slotH], [bx, baseY]];
    const isPlugged = uPlug > 0.15;
    drawWire(x, wirePts, isPlugged ? (idx === 1 ? GREEN : CYAN) : 'rgba(90, 125, 165, 0.35)', isPlugged ? 2.8 : 1.6, !isPlugged);
    if (isPlugged) {
      const prog = (dt * 0.85 + idx * 0.33) % 1;
      drawPacket(x, wirePts, prog, idx === 1 ? GREEN : CYAN, 5.5);
    }
  });

  if (uPlug > 0) {
    const pw = 250, ph = 28, px = CX - pw / 2, py = slotY + slotH + 8;
    x.save();
    x.globalAlpha = a * uPlug;
    x.fillStyle = 'rgba(6, 28, 42, 0.96)';
    x.fillRect(px, py, pw, ph);
    x.strokeStyle = GREEN;
    x.lineWidth = 1.4;
    x.strokeRect(px, py, pw, ph);
    f.mono(x, '▼ 直接接入 · HOT-PLUG', CX, py + ph / 2, {
      size: 16, weight: 800, color: GREEN, align: 'center',
    });
    x.restore();
  }

  // --- BOTTOM FOUNDATION: Solid Local Enterprise Workbench & Data Base ---
  x.save();
  x.fillStyle = uVault > 0.2 ? 'rgba(7, 26, 46, 0.95)' : 'rgba(11, 21, 36, 0.94)';
  x.fillRect(sx, baseY, sw, baseH);
  x.fillStyle = uVault > 0.2 ? GREEN : BLUE;
  x.fillRect(sx, baseY, 6, baseH);
  x.strokeStyle = uVault > 0.2 ? 'rgba(53, 224, 146, 0.65)' : 'rgba(79, 179, 255, 0.55)';
  x.lineWidth = 1.8;
  x.strokeRect(sx, baseY, sw, baseH);

  f.mono(x, 'FOUNDATION  ·  企业本地工作台 & 数据底座', sx + 22, baseY + 24, {
    size: 18, weight: 800, color: uVault > 0.2 ? GREEN : SKY,
  });

  if (uVault > 0) {
    const vx = sx + sw - 238, vy = baseY + 10;
    x.save();
    x.globalAlpha = a * uVault;
    x.fillStyle = 'rgba(53, 224, 146, 0.18)';
    x.fillRect(vx, vy, 218, 30);
    x.strokeStyle = GREEN;
    x.lineWidth = 1.2;
    x.strokeRect(vx, vy, 218, 30);
    f.mono(x, '稳稳装入自有工作台', vx + 109, vy + 15, { size: 16, weight: 800, color: GREEN, align: 'center' });
    x.restore();
  }

  // 3 Core Enterprise Data Bays inside Local Base
  const bays = [
    { num: '01', cn: '产品资料', en: 'PRODUCT SPECS', u: uA1 },
    { num: '02', cn: '客户记录', en: 'BUYER RECORDS', u: uA2 },
    { num: '03', cn: '业务流程', en: 'WORKFLOWS', u: uA3 },
  ];
  const bw = 266, bh = 78, bgap = 22;
  const bayY = baseY + 50;
  bays.forEach((b, i) => {
    const bx = sx + 22 + i * (bw + bgap);
    const active = b.u > 0.05;
    x.save();
    if (!active) {
      x.globalAlpha = a * 0.35;
      x.setLineDash([5, 5]);
      x.strokeStyle = 'rgba(110, 145, 180, 0.5)';
      x.lineWidth = 1.2;
      x.strokeRect(bx, bayY, bw, bh);
      x.setLineDash([]);
      f.mono(x, `SLOT ${b.num}`, bx + bw / 2, bayY + bh / 2, {
        size: 16, weight: 600, color: '#6b85a0', align: 'center',
      });
    } else {
      x.globalAlpha = a * b.u;
      x.fillStyle = uPlug > 0.3 ? 'rgba(0, 145, 255, 0.24)' : 'rgba(13, 28, 48, 0.96)';
      x.fillRect(bx, bayY, bw, bh);
      x.strokeStyle = uPlug > 0.3 ? CYAN : SKY;
      x.lineWidth = uPlug > 0.3 ? 1.8 : 1.4;
      x.strokeRect(bx, bayY, bw, bh);

      f.mono(x, b.num, bx + 16, bayY + 24, { size: 16, weight: 800, color: CYAN });
      f.tx(x, b.cn, bx + bw / 2 + 8, bayY + 34, { size: 30, weight: 900, font: SANS, color: WHITE });
      f.mono(x, b.en, bx + bw / 2, bayY + 64, { size: 14, weight: 600, color: '#a8c6e0', align: 'center' });
    }
    x.restore();
  });
  x.restore();

  // --- BOTTOM EFFICIENCY JUMP STRIP (at 72.80s) ---
  if (uBoost > 0) {
    const fy = baseY + baseH + 14;
    x.save();
    x.globalAlpha = a * uBoost;
    x.fillStyle = 'rgba(0, 145, 255, 0.24)';
    x.fillRect(sx, fy, sw, 42);
    x.strokeStyle = CYAN;
    x.lineWidth = 1.5;
    x.strokeRect(sx, fy, sw, 42);
    f.tx(x, '▲  整家公司效率同步跃升  ·  EFFICIENCY LEVELS UP TOGETHER', CX, fy + 21, {
      size: 22, weight: 800, font: SANS, color: WHITE,
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 4. ACT 4 PART A (1:18.6-1:38.35): Lightweight Twilight Coaching Principle Pills
//    Airy dark-glass bar at y=284..494 so twilight sky & red leaves breathe!
// ============================================================================
export function coachingPrinciplesHud(f, x, t, {
  at = 78.60,
  frontAt = 78.75,
  backAt = 80.65,
  princAt = 83.20,
  p1At = 85.95,
  p2At = 87.90,
  p3At = 93.85,
  outAt = 98.35,
  top = 284,
  height = 204,
} = {}) {
  const uIn = easeOut(t, at, at + 0.4);
  const uOut = 1 - easeInOut(t, outAt - 0.4, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uFront = easeOut(t, frontAt, frontAt + 0.38);
  const uBack = easeOut(t, backAt, backAt + 0.38);
  const uPrinc = easeOut(t, princAt, princAt + 0.38);
  const uP1 = easeOut(t, p1At, p1At + 0.38);
  const uP2 = easeOut(t, p2At, p2At + 0.38);
  const uP3 = easeOut(t, p3At, p3At + 0.4);

  x.save();
  x.globalAlpha = a;

  // Translucent floating glass container (lets twilight foliage & sky breathe)
  x.fillStyle = 'rgba(6, 12, 22, 0.78)';
  x.fillRect(X0, top, W_GRID, height);
  x.fillStyle = BLUE;
  x.fillRect(X0, top, W_GRID, 3);
  x.strokeStyle = 'rgba(79, 179, 255, 0.38)';
  x.lineWidth = 1.4;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, SKY, 0.85, 16);

  // Row 1: Frontend Growth Coaching + Backend FDE Workbench Coaching
  const r1Y = top + 18, r1H = 74, colW = 434, gap = 20;
  const lx = X0 + 24, rx = lx + colW + gap;

  if (uFront > 0) {
    x.save();
    x.globalAlpha = a * uFront;
    x.fillStyle = 'rgba(12, 26, 44, 0.90)';
    x.fillRect(lx, r1Y, colW, r1H);
    x.fillStyle = SKY;
    x.fillRect(lx, r1Y, 5, r1H);
    x.strokeStyle = 'rgba(79, 179, 255, 0.5)';
    x.lineWidth = 1.2;
    x.strokeRect(lx, r1Y, colW, r1H);
    f.mono(x, 'FRONTEND  ·  前端陪跑', lx + 20, r1Y + 22, { size: 15, weight: 700, color: SKY });
    f.tx(x, '看懂增长陪跑', lx + 20, r1Y + 51, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
    x.restore();
  }

  if (uBack > 0) {
    x.save();
    x.globalAlpha = a * uBack;
    x.fillStyle = 'rgba(10, 30, 48, 0.90)';
    x.fillRect(rx, r1Y, colW, r1H);
    x.fillStyle = CYAN;
    x.fillRect(rx, r1Y, 5, r1H);
    x.strokeStyle = 'rgba(56, 217, 245, 0.58)';
    x.lineWidth = 1.2;
    x.strokeRect(rx, r1Y, colW, r1H);
    f.mono(x, 'BACKEND  ·  后端陪跑', rx + 20, r1Y + 22, { size: 15, weight: 700, color: CYAN });
    f.tx(x, '企业工作台 FDE 陪跑', rx + 20, r1Y + 51, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
    x.restore();
  }

  // Row 2: Shared Principles strip
  const r2Y = r1Y + r1H + 16, r2H = 78;
  if (uPrinc > 0) {
    // Label box on left
    const lbW = 148;
    x.save();
    x.globalAlpha = a * uPrinc;
    x.fillStyle = 'rgba(0, 145, 255, 0.22)';
    x.fillRect(lx, r2Y, lbW, r2H);
    x.strokeStyle = SKY;
    x.lineWidth = 1.3;
    x.strokeRect(lx, r2Y, lbW, r2H);
    f.tx(x, '共同原则', lx + lbW / 2, r2Y + 30, { size: 24, weight: 900, font: SANS, color: WHITE });
    f.mono(x, 'CORE RULE', lx + lbW / 2, r2Y + 58, { size: 14, weight: 700, color: SKY, align: 'center' });
    x.restore();

    const tags = [
      { cn: '数据安全', en: 'DATA SAFETY', u: uP1, col: GREEN },
      { cn: '本地底座', en: 'LOCAL BASE', u: uP2, col: CYAN },
      { cn: '自主掌控', en: 'SYSTEM OWNED', u: uP3, col: SKY },
    ];
    const tw = 232, tgap = 16;
    tags.forEach((tg, i) => {
      if (tg.u <= 0) return;
      const tx = lx + lbW + 16 + i * (tw + tgap);
      const slide = (1 - tg.u) * 10;
      x.save();
      x.globalAlpha = a * tg.u;
      x.fillStyle = 'rgba(9, 24, 38, 0.92)';
      x.fillRect(tx, r2Y + slide, tw, r2H);
      x.fillStyle = tg.col;
      x.fillRect(tx, r2Y + slide, tw, 3);
      x.strokeStyle = tg.col;
      x.lineWidth = 1.4;
      x.strokeRect(tx, r2Y + slide, tw, r2H);

      f.tx(x, tg.cn, tx + tw / 2, r2Y + slide + 30, { size: 28, weight: 900, font: SANS, color: WHITE });
      f.mono(x, tg.en, tx + tw / 2, r2Y + slide + 58, { size: 14, weight: 700, color: tg.col, align: 'center' });
      x.restore();
    });
  }

  x.restore();
}

// ============================================================================
// 5. ACT 4 PART B (1:42.8-1:46.75): Gentle Twilight CTA Bar (Comments + Salon)
// ============================================================================
export function closingCtaPill(f, x, t, {
  at = 102.80,
  cmtAt = 102.85,
  salonAt = 104.55,
  outAt = 106.75,
  top = 284,
  height = 114,
} = {}) {
  const uIn = easeOut(t, at, at + 0.35);
  const uOut = 1 - easeInOut(t, outAt - 0.35, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uCmt = easeOut(t, cmtAt, cmtAt + 0.38);
  const uSal = easeOut(t, salonAt, salonAt + 0.38);

  x.save();
  x.globalAlpha = a;
  x.fillStyle = 'rgba(6, 12, 22, 0.78)';
  x.fillRect(X0, top, W_GRID, height);
  x.fillStyle = BLUE;
  x.fillRect(X0, top, W_GRID, 3);
  x.strokeStyle = 'rgba(79, 179, 255, 0.42)';
  x.lineWidth = 1.4;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, SKY, 0.85, 14);

  const colW = 434, colH = 78, gap = 20;
  const lx = X0 + 24, rx = lx + colW + gap, cy = top + 18;

  if (uCmt > 0) {
    x.save();
    x.globalAlpha = a * uCmt;
    x.fillStyle = 'rgba(12, 26, 44, 0.90)';
    x.fillRect(lx, cy, colW, colH);
    x.fillStyle = SKY;
    x.fillRect(lx, cy, 5, colH);
    x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
    x.lineWidth = 1.3;
    x.strokeRect(lx, cy, colW, colH);
    f.tx(x, '▸  评论区聊一聊', lx + 22, cy + 28, { size: 26, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, '本地部署 / 数据安全，你最关心什么？', lx + 22, cy + 57, { size: 16, weight: 600, color: '#b8d0e8' });
    x.restore();
  }

  if (uSal > 0) {
    x.save();
    x.globalAlpha = a * uSal;
    x.fillStyle = 'rgba(0, 145, 255, 0.22)';
    x.fillRect(rx, cy, colW, colH);
    x.fillStyle = CYAN;
    x.fillRect(rx, cy, 5, colH);
    x.strokeStyle = CYAN;
    x.lineWidth = 1.5;
    x.strokeRect(rx, cy, colW, colH);
    f.tx(x, '▸  出海新局沙龙', rx + 22, cy + 28, { size: 26, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'OFFLINE SALON  ·  当面拆解落地路径', rx + 22, cy + 57, { size: 16, weight: 700, color: CYAN });
    x.restore();
  }

  x.restore();
}
