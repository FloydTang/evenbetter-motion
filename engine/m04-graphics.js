// Reusable code-driven AI architecture & system topology graphics for M04 (evenbetter-motion quality-v2).
// Grid: x=72..1008 (w=936), designed as crisp high-contrast dark glass HUD panels over walk-and-talk night footage.

const X0 = 72;
const W_GRID = 936;
const CX = 540;
const WHITE = '#f3f5f8';
const SKY = '#4fb3ff';
const BLUE = '#0091ff';
const CYAN = '#38d9f5';
const GREEN = '#35e092';
const GREY = '#9eb2c7';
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

function drawHudPanel(f, x, { top = 284, height = 516, alpha = 1, badge = '', title = '', sub = '', demo = '', accent = BLUE }) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = 'rgba(6, 11, 19, 0.90)';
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
    x.font = `700 20px ${MONO}`;
    const bw = x.measureText(badge).width + 26;
    x.fillStyle = accent === RED ? 'rgba(229, 72, 77, 0.22)' : 'rgba(0, 145, 255, 0.22)';
    x.fillRect(curX, top + 20, bw, 34);
    x.strokeStyle = accent;
    x.lineWidth = 1.2;
    x.strokeRect(curX, top + 20, bw, 34);
    f.mono(x, badge, curX + bw / 2, top + 37, { size: 20, weight: 700, color: accent === RED ? '#ff8a8f' : SKY, align: 'center' });
    curX += bw + 14;
  }
  if (title) {
    f.tx(x, title, curX, top + 37, { size: 29, weight: 800, font: SANS, color: WHITE, align: 'left', ls: 1 });
  }
  if (sub) {
    f.mono(x, sub, X0 + 26, top + 72, { size: 17, weight: 500, color: GREY, align: 'left' });
  }
  if (demo) {
    const dy = sub ? top + 72 : top + 37;
    f.mono(x, `[ ${demo} ]`, X0 + W_GRID - 24, dy, { size: 16, weight: 700, color: '#829bb5', align: 'right' });
  }
  f.line(x, X0 + 22, top + (sub ? 92 : 68), X0 + W_GRID - 22, top + (sub ? 92 : 68), 'rgba(90, 125, 160, 0.35)', 1);
  x.restore();
  return top + (sub ? 104 : 80);
}

// Animated glowing packet traveling along a polyline path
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
// 1. OPENING 3-STAGE ROADMAP REVEAL (strict speech sync at 18.5..24.4s)
// ============================================================================
export function threeStageRoadmap(f, x, t, { at = 18.4, stepTimes = [21.4, 22.0, 22.7], outAt = 24.4, top = 284, height = 350 } = {}) {
  const uIn = easeOut(t, at, at + 0.4);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a,
    badge: '3-STAGE ROADMAP',
    title: '外贸企业选 AI · 按阶段走三步',
    sub: 'ADOPTION PATH  ·  STOP HUNTING ONE ALL-IN-ONE TOOL',
  });

  const stages = [
    { num: '01', cn: '入门组合', en: 'TASK MIX', sub: '轻量提效 · 拿正反馈' },
    { num: '02', cn: '统一中台', en: 'MIDDLEWARE', sub: '路由分流 · 统一标准' },
    { num: '03', cn: '专属定制', en: 'CUSTOM OS', sub: '沉淀数据 · 护城河' },
  ];

  const cw = 276, ch = 196, gap = 24;
  x.save();
  x.globalAlpha = a;
  stages.forEach((st, i) => {
    const u = easeOut(t, stepTimes[i], stepTimes[i] + 0.42);
    const sx = X0 + 30 + i * (cw + gap);
    const sy = bodyY + 20 + (1 - u) * 14;
    if (u <= 0) return;

    x.save();
    x.globalAlpha = a * u;
    x.fillStyle = i === 2 ? 'rgba(0, 145, 255, 0.2)' : 'rgba(13, 24, 40, 0.92)';
    x.fillRect(sx, sy, cw, ch);
    x.fillStyle = i === 2 ? CYAN : BLUE;
    x.fillRect(sx, sy, cw, 4);
    x.strokeStyle = i === 2 ? CYAN : 'rgba(79, 179, 255, 0.45)';
    x.lineWidth = 1.5;
    x.strokeRect(sx, sy, cw, ch);

    f.mono(x, `STAGE ${st.num}`, sx + cw / 2, sy + 36, { size: 19, weight: 800, color: SKY, align: 'center' });
    f.tx(x, st.cn, sx + cw / 2, sy + 88, { size: 40, weight: 900, font: SERIF, color: WHITE, ls: 2 });
    f.mono(x, st.en, sx + cw / 2, sy + 132, { size: 18, weight: 700, color: CYAN, align: 'center' });
    f.tx(x, st.sub, sx + cw / 2, sy + 168, { size: 20, weight: 600, font: SANS, color: '#c4d6e8' });
    x.restore();

    if (i < 2 && easeOut(t, stepTimes[i + 1], stepTimes[i + 1] + 0.3) > 0) {
      f.mono(x, '→', sx + cw + gap / 2, sy + ch / 2, { size: 28, weight: 800, color: CYAN, align: 'center' });
    }
  });
  x.restore();
}

// ============================================================================
// 2. STAGE 01 — ENTRY TASK-BASED MODEL MIX (24.5..58.2s)
// ============================================================================
export function stage1ModelMix(f, x, t, { at = 25.0, leftAt = 32.8, leftModelAt = 37.2, rightAt = 41.0, rightModelAt = 47.6, goalAt = 54.0, outAt = 58.3, top = 284, height = 516 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a,
    badge: 'STAGE 01 · 入门级',
    title: '按场景轻量组合 · 别买几万块大软件',
    sub: 'TASK-BASED MODEL MIX  ·  MATCH EACH MODEL TO ITS STRENGTH',
  });

  const colW = 432, colH = 294, gap = 20;
  const lx = X0 + 26, rx = lx + colW + gap, cy = bodyY + 14;
  const uL = easeOut(t, leftAt, leftAt + 0.45);
  const uLM = easeOut(t, leftModelAt, leftModelAt + 0.45);
  const uR = easeOut(t, rightAt, rightAt + 0.45);
  const uRM = easeOut(t, rightModelAt, rightModelAt + 0.45);
  const uG = easeOut(t, goalAt, goalAt + 0.45);

  x.save();
  x.globalAlpha = a;

  // Left Column: Daily Domestic Ops -> DeepSeek / Doubao
  if (uL > 0) {
    x.save();
    x.globalAlpha = a * uL;
    x.fillStyle = 'rgba(12, 22, 36, 0.92)';
    x.fillRect(lx, cy, colW, colH);
    x.fillStyle = BLUE;
    x.fillRect(lx, cy, 5, colH);
    x.strokeStyle = uLM > 0.2 ? 'rgba(79, 179, 255, 0.7)' : 'rgba(79, 179, 255, 0.3)';
    x.lineWidth = 1.5;
    x.strokeRect(lx, cy, colW, colH);

    f.mono(x, 'SCENE A  ·  国内日常高频', lx + 24, cy + 32, { size: 18, weight: 700, color: SKY });
    f.tx(x, '查资料 · 批量理产品参数', lx + 24, cy + 74, { size: 28, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'RESEARCH & BATCH SPEC CLEANUP', lx + 24, cy + 108, { size: 16, color: GREY });

    if (uLM > 0) {
      x.save();
      x.globalAlpha = a * uLM;
      x.fillStyle = 'rgba(0, 145, 255, 0.18)';
      x.fillRect(lx + 22, cy + 140, colW - 44, 88);
      x.strokeStyle = SKY;
      x.lineWidth = 1.6;
      x.strokeRect(lx + 22, cy + 140, colW - 44, 88);
      f.tx(x, 'DeepSeek  /  豆包', lx + colW / 2, cy + 174, { size: 34, weight: 900, font: SANS, color: CYAN });
      f.mono(x, '性价比高  ·  上手快', lx + colW / 2, cy + 208, { size: 19, weight: 700, color: WHITE, align: 'center' });
      x.restore();
    }
    f.mono(x, 'LOW COST · FAST ITERATION', lx + 24, cy + colH - 28, { size: 17, color: '#86a2be' });
    x.restore();
  }

  // Right Column: Overseas Buyer Facing -> Claude / GPT
  if (uR > 0) {
    x.save();
    x.globalAlpha = a * uR;
    x.fillStyle = 'rgba(12, 22, 36, 0.92)';
    x.fillRect(rx, cy, colW, colH);
    x.fillStyle = CYAN;
    x.fillRect(rx, cy, 5, colH);
    x.strokeStyle = uRM > 0.2 ? 'rgba(56, 217, 245, 0.75)' : 'rgba(79, 179, 255, 0.3)';
    x.lineWidth = 1.5;
    x.strokeRect(rx, cy, colW, colH);

    f.mono(x, 'SCENE B  ·  海外买家触达', rx + 24, cy + 32, { size: 18, weight: 700, color: CYAN });
    f.tx(x, '开发信 · 社媒 · 长英文合同', rx + 24, cy + 74, { size: 28, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, 'OUTREACH, SOCIAL & LONG CONTRACTS', rx + 24, cy + 108, { size: 16, color: GREY });

    if (uRM > 0) {
      x.save();
      x.globalAlpha = a * uRM;
      x.fillStyle = 'rgba(56, 217, 245, 0.16)';
      x.fillRect(rx + 22, cy + 140, colW - 44, 88);
      x.strokeStyle = CYAN;
      x.lineWidth = 1.6;
      x.strokeRect(rx + 22, cy + 140, colW - 44, 88);
      f.tx(x, 'Claude  /  GPT', rx + colW / 2, cy + 174, { size: 34, weight: 900, font: SANS, color: WHITE });
      f.mono(x, '语感像真人  ·  无重机翻味', rx + colW / 2, cy + 208, { size: 19, weight: 700, color: CYAN, align: 'center' });
      x.restore();
    }
    f.mono(x, 'NATIVE ENGLISH · HIGH TRUST', rx + 24, cy + colH - 28, { size: 17, color: '#86a2be' });
    x.restore();
  }

  // Bottom Stage-1 Goal Bar
  if (uG > 0) {
    const gy = cy + colH + 16;
    x.save();
    x.globalAlpha = a * uG;
    x.fillStyle = 'rgba(0, 145, 255, 0.2)';
    x.fillRect(lx, gy, W_GRID - 52, 66);
    x.strokeStyle = SKY;
    x.lineWidth = 1.5;
    x.strokeRect(lx, gy, W_GRID - 52, 66);
    f.tx(x, '入门唯一目标：让业务员先省出时间，拿到正反馈', CX, gy + 33, {
      size: 28, weight: 800, font: SANS, color: WHITE, ls: 1,
    });
    x.restore();
  }
  x.restore();
}

// ============================================================================
// 3. TEAM SCALING PAIN POINTS — 3 Crimson Risk Alerts (58.3..73.9s)
// ============================================================================
export function teamChaosRisks(f, x, t, { at = 58.5, riskTimes = [62.4, 67.2, 71.0], outAt = 74.0, top = 284, height = 456 } = {}) {
  const uIn = easeOut(t, at, at + 0.42);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a,
    badge: 'SCALING RISK · 团队失控',
    title: '用顺了、人一多，3 个问题马上爆发',
    sub: 'WHY SCATTERED PERSONAL TOOLS BREAK AT TEAM SCALE',
    accent: RED,
  });

  const risks = [
    { num: '01', cn: '各自买账号：容易封号、账单混乱', en: 'PERSONAL ACCOUNTS BANNED · MESSY BILLING' },
    { num: '02', cn: '同样的问题，每人问出结果五花八门', en: 'ZERO CONSISTENCY ACROSS SALES REPS' },
    { num: '03', cn: '员工一离职，所有提示词与经验全带走', en: 'ALL KNOW-HOW WALKS OUT THE DOOR' },
  ];

  x.save();
  risks.forEach((rk, i) => {
    const u = easeOut(t, riskTimes[i], riskTimes[i] + 0.42);
    if (u <= 0) return;
    const ry = bodyY + 14 + i * 106 + (1 - u) * 14;
    x.save();
    x.globalAlpha = a * u;
    x.fillStyle = 'rgba(28, 12, 16, 0.92)';
    x.fillRect(X0 + 26, ry, W_GRID - 52, 90);
    x.fillStyle = RED;
    x.fillRect(X0 + 26, ry, 6, 90);
    x.strokeStyle = 'rgba(229, 72, 77, 0.55)';
    x.lineWidth = 1.4;
    x.strokeRect(X0 + 26, ry, W_GRID - 52, 90);

    f.mono(x, `✕ ${rk.num}`, X0 + 54, ry + 45, { size: 28, weight: 800, color: '#ff6e75' });
    f.tx(x, rk.cn, X0 + 146, ry + 32, { size: 30, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, rk.en, X0 + 146, ry + 66, { size: 17, weight: 600, color: '#dfa1a6' });
    x.restore();
  });
  x.restore();
}

// ============================================================================
// 4. STAGE 02 HERO — LIVE CODE-DRIVEN AI MIDDLEWARE TOPOLOGY (74.0..99.6s)
//    "Main Circuit Breaker + Smart Model Router + Unified Standard Mount"
// ============================================================================
export function aiMiddlewareTopology(f, x, t, {
  at = 74.1,
  gatewayAt = 79.0,
  modelsAt = 81.8,
  routeAt = 83.6,
  authAt = 88.4,
  mountAt = 90.6,
  upgradeAt = 94.3,
  outAt = 99.6,
  top = 284,
  height = 562,
} = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.35, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a,
    badge: 'STAGE 02 · 统一中台',
    title: '企业 AI 中台 · 总电闸与智能分流器',
    sub: 'ENTERPRISE AI GATEWAY · SMART ROUTING & AUTH',
    demo: '架构示意 · DEMO',
  });

  const uGw = easeOut(t, gatewayAt, gatewayAt + 0.55);
  const uMod = easeOut(t, modelsAt, modelsAt + 0.5);
  const uRt = easeOut(t, routeAt, routeAt + 0.55);
  const uAuth = easeOut(t, authAt, authAt + 0.45);
  const uMnt = easeOut(t, mountAt, mountAt + 0.5);
  const uUpg = easeOut(t, upgradeAt, upgradeAt + 0.5);
  const dt = Math.max(0, t - at);

  x.save();
  x.globalAlpha = a;

  // --- TOP LAYER: Sales Team Endpoints (Left) + Enterprise Standards Mount (Right) ---
  const topRowY = bodyY + 12;
  // Team endpoints box
  x.fillStyle = 'rgba(13, 24, 38, 0.92)';
  x.fillRect(X0 + 26, topRowY, 396, 86);
  x.strokeStyle = 'rgba(79, 179, 255, 0.45)';
  x.lineWidth = 1.4;
  x.strokeRect(X0 + 26, topRowY, 396, 86);
  f.mono(x, 'TEAM WORKBENCH  ·  全体业务员统一入口', X0 + 44, topRowY + 24, { size: 16, weight: 700, color: SKY });
  ['业务 A', '业务 B', '业务 C', '运营/客服'].forEach((role, idx) => {
    const rx = X0 + 44 + idx * 92;
    x.fillStyle = 'rgba(0, 145, 255, 0.16)';
    x.fillRect(rx, topRowY + 42, 82, 32);
    x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
    x.lineWidth = 1;
    x.strokeRect(rx, topRowY + 42, 82, 32);
    f.tx(x, role, rx + 41, topRowY + 58, { size: 17, weight: 700, font: SANS, color: WHITE });
  });

  // Enterprise Standard Mount box (lights up on mountAt)
  if (uMnt > 0) {
    const mx = X0 + 442, mw = 468;
    x.save();
    x.globalAlpha = a * uMnt;
    x.fillStyle = 'rgba(8, 30, 56, 0.95)';
    x.fillRect(mx, topRowY, mw, 86);
    x.fillStyle = CYAN;
    x.fillRect(mx, topRowY, mw, 3);
    x.strokeStyle = CYAN;
    x.lineWidth = 1.6;
    x.strokeRect(mx, topRowY, mw, 86);
    f.mono(x, 'MOUNTED KNOWLEDGE  ·  上层统一挂载企业标准', mx + 18, topRowY + 24, { size: 16, weight: 800, color: CYAN });
    ['产品参数库', '常见问题 FAQ', '海外写作标准'].forEach((tag, idx) => {
      const tx = mx + 18 + idx * 148;
      x.fillStyle = 'rgba(56, 217, 245, 0.18)';
      x.fillRect(tx, topRowY + 42, 138, 32);
      x.strokeStyle = 'rgba(56, 217, 245, 0.7)';
      x.lineWidth = 1;
      x.strokeRect(tx, topRowY + 42, 138, 32);
      f.tx(x, tag, tx + 69, topRowY + 58, { size: 18, weight: 800, font: SANS, color: WHITE });
    });
    x.restore();
  }

  // --- MIDDLE LAYER: CENTRAL AI GATEWAY (Circuit Breaker & Smart Router) ---
  const gwX = X0 + 26, gwY = topRowY + 124, gwW = W_GRID - 52, gwH = 128;

  // Vertical bus wires from Top Layer -> Gateway
  drawWire(x, [[X0 + 224, topRowY + 86], [X0 + 224, gwY]], SKY, 2.5);
  if (uMnt > 0) drawWire(x, [[X0 + 676, topRowY + 86], [X0 + 676, gwY]], CYAN, 2.5);

  if (uGw > 0) {
    x.save();
    x.globalAlpha = a * uGw;
    // Glowing gateway chassis
    const gg = x.createLinearGradient(gwX, gwY, gwX + gwW, gwY + gwH);
    gg.addColorStop(0, 'rgba(6, 30, 62, 0.96)');
    gg.addColorStop(0.5, 'rgba(0, 72, 145, 0.42)');
    gg.addColorStop(1, 'rgba(6, 30, 62, 0.96)');
    x.fillStyle = gg;
    x.fillRect(gwX, gwY, gwW, gwH);
    x.strokeStyle = CYAN;
    x.lineWidth = 2.2;
    x.shadowColor = 'rgba(0, 145, 255, 0.55)';
    x.shadowBlur = 18;
    x.strokeRect(gwX, gwY, gwW, gwH);
    x.restore();

    // Gateway header
    f.mono(x, 'CORE GATEWAY  ·  公司级 AI 总电闸与分流器', CX, gwY + 24, {
      size: 19, weight: 800, color: CYAN, align: 'center', a: uGw, ls: 1.2,
    });

    // 3 internal engine modules inside gateway
    const mods = [
      { title: '智能任务分流器', en: 'AUTO MODEL ROUTER', active: uRt > 0.2, col: CYAN },
      { title: '公司统一发权限', en: 'UNIFIED KEY & AUTH', active: uAuth > 0.2, col: GREEN },
      { title: '实时额度控成本', en: 'QUOTA & AUDIT LOG', active: uAuth > 0.2, col: SKY },
    ];
    const mw = 272, mh = 66, mgap = 18;
    mods.forEach((m, i) => {
      const mx = gwX + 18 + i * (mw + mgap);
      const my = gwY + 46;
      x.save();
      x.globalAlpha = a * uGw;
      x.fillStyle = m.active ? 'rgba(0, 145, 255, 0.22)' : 'rgba(10, 20, 34, 0.85)';
      x.fillRect(mx, my, mw, mh);
      x.strokeStyle = m.active ? m.col : 'rgba(79, 179, 255, 0.3)';
      x.lineWidth = m.active ? 1.8 : 1;
      x.strokeRect(mx, my, mw, mh);

      // Pulsing status LED
      x.fillStyle = m.active ? m.col : '#4d6580';
      x.beginPath(); x.arc(mx + 18, my + 24, 5, 0, Math.PI * 2); x.fill();
      f.tx(x, m.title, mx + 34, my + 24, { size: 22, weight: 800, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, m.en, mx + 34, my + 48, { size: 14, weight: 600, color: m.active ? m.col : GREY });
      x.restore();
    });
  }

  // --- BOTTOM LAYER: Multi-Model Pool with Live Split Routing Packets ---
  const botY = gwY + gwH + 46;
  const bW = 426, bH = 96;
  const bLx = X0 + 26, bRx = X0 + W_GRID - 26 - bW;

  // Routing wires from Gateway bottom -> Cheap / Strong models
  const wireL = [[X0 + 239, gwY + gwH], [X0 + 239, botY]];
  const wireR = [[X0 + W_GRID - 239, gwY + gwH], [X0 + W_GRID - 239, botY]];
  if (uMod > 0) {
    drawWire(x, wireL, uRt > 0.2 ? GREEN : 'rgba(79,179,255,0.4)', 2.8);
    drawWire(x, wireR, uRt > 0.2 ? CYAN : 'rgba(79,179,255,0.4)', 2.8);

    // Route labels on wires
    if (uRt > 0.1) {
      f.mono(x, '简单活 → 低成本', X0 + 252, gwY + gwH + 22, { size: 16, weight: 700, color: GREEN, a: uRt });
      f.mono(x, '难活 → 强模型', X0 + W_GRID - 252, gwY + gwH + 22, { size: 16, weight: 700, color: CYAN, align: 'right', a: uRt });
    }

    // Animated live data packets flowing through gateway!
    const p1 = (dt * 0.75) % 1;
    const p2 = (dt * 0.75 + 0.5) % 1;
    drawPacket(x, [[X0 + 224, topRowY + 86], [X0 + 224, gwY]], p1, SKY, 5);
    if (uMnt > 0.5) drawPacket(x, [[X0 + 676, topRowY + 86], [X0 + 676, gwY]], p2, CYAN, 5);
    if (uRt > 0.2) {
      drawPacket(x, wireL, p1, GREEN, 6);
      drawPacket(x, wireR, p2, CYAN, 6);
    }

    // Left Model Pool: Economy / Fast
    x.save();
    x.globalAlpha = a * uMod;
    x.fillStyle = 'rgba(11, 28, 34, 0.92)';
    x.fillRect(bLx, botY, bW, bH);
    x.fillStyle = GREEN;
    x.fillRect(bLx, botY, 5, bH);
    x.strokeStyle = 'rgba(53, 224, 146, 0.55)';
    x.lineWidth = 1.4;
    x.strokeRect(bLx, botY, bW, bH);
    f.mono(x, 'FAST & COST-EFFECTIVE POOL', bLx + 22, botY + 24, { size: 15, weight: 700, color: GREEN });
    f.tx(x, 'DeepSeek  /  豆包  ·  轻量模型', bLx + 22, botY + 56, { size: 25, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, '日常查资料 · 批量整理参数', bLx + 22, botY + 81, { size: 16, color: '#a8d5c2' });

    // Right Model Pool: Frontier / Reasoning
    x.fillStyle = 'rgba(10, 22, 42, 0.92)';
    x.fillRect(bRx, botY, bW, bH);
    x.fillStyle = CYAN;
    x.fillRect(bRx, botY, 5, bH);
    x.strokeStyle = 'rgba(56, 217, 245, 0.65)';
    x.lineWidth = 1.4;
    x.strokeRect(bRx, botY, bW, bH);
    f.mono(x, 'FRONTIER REASONING POOL', bRx + 22, botY + 24, { size: 15, weight: 700, color: CYAN });
    f.tx(x, 'Claude  /  GPT  ·  顶级强模型', bRx + 22, botY + 56, { size: 25, weight: 800, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, '英文开发信 · 复杂合同与决策', bRx + 22, botY + 81, { size: 16, color: '#b4dcfa' });
    x.restore();
  }

  // Bottom upgrade footer strip
  if (uUpg > 0) {
    const fy = botY + bH + 14;
    x.save();
    x.globalAlpha = a * uUpg;
    x.fillStyle = 'rgba(0, 145, 255, 0.18)';
    x.fillRect(X0 + 26, fy, W_GRID - 52, 42);
    x.strokeStyle = SKY;
    x.lineWidth = 1.2;
    x.strokeRect(X0 + 26, fy, W_GRID - 52, 42);
    f.tx(x, '升级结果：从“各自买工具”  ──▶  “按同一套标准干活”', CX, fy + 21, {
      size: 23, weight: 800, font: SANS, color: WHITE,
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 5. STAGE 03 PART A — PUBLIC MODELS VS TEN-YEAR COMPANY DATA MOAT (99.6..123.5s)
// ============================================================================
export function publicVsMoat(f, x, t, { at = 100.0, publicAt = 111.0, moatAt = 117.2, outAt = 123.6, top = 284, height = 468 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a,
    badge: 'STAGE 03 · 终极逻辑',
    title: '中台不是终点 · 必须结合企业定制化系统',
    sub: 'WHY MODELS ALONE ARE NEVER A COMPETITIVE MOAT',
  });

  const uPub = easeOut(t, publicAt, publicAt + 0.5);
  const uMoat = easeOut(t, moatAt, moatAt + 0.55);
  const colW = 432, colH = 316, gap = 20;
  const lx = X0 + 26, rx = lx + colW + gap, cy = bodyY + 18;

  x.save();
  x.globalAlpha = a;

  if (uPub > 0) {
    x.save();
    x.globalAlpha = a * uPub;
    x.fillStyle = 'rgba(24, 14, 18, 0.90)';
    x.fillRect(lx, cy, colW, colH);
    x.fillStyle = '#7e93aa';
    x.fillRect(lx, cy, colW, 4);
    x.strokeStyle = 'rgba(158, 178, 199, 0.38)';
    x.lineWidth = 1.4;
    x.strokeRect(lx, cy, colW, colH);

    f.mono(x, 'PUBLIC UTILITY  ·  公共能力', lx + colW / 2, cy + 40, { size: 18, weight: 700, color: '#9eb2c7', align: 'center' });
    f.tx(x, '大模型能力', lx + colW / 2, cy + 106, { size: 46, weight: 900, font: SERIF, color: '#d0dde9' });
    f.line(x, lx + 48, cy + 150, lx + colW - 48, cy + 150, 'rgba(158, 178, 199, 0.3)', 1.2);
    f.tx(x, '你买得到', lx + colW / 2, cy + 194, { size: 32, weight: 800, font: SANS, color: '#c4d3e3' });
    f.tx(x, '你的同行也买得到', lx + colW / 2, cy + 242, { size: 32, weight: 800, font: SANS, color: '#ff8a8f' });
    f.mono(x, 'ZERO EXCLUSIVITY', lx + colW / 2, cy + 286, { size: 17, weight: 700, color: '#cf8f94', align: 'center' });
    x.restore();
  }

  if (uMoat > 0) {
    x.save();
    x.globalAlpha = a * uMoat;
    x.fillStyle = 'rgba(6, 26, 52, 0.95)';
    x.fillRect(rx, cy, colW, colH);
    x.fillStyle = CYAN;
    x.fillRect(rx, cy, colW, 4);
    x.strokeStyle = CYAN;
    x.lineWidth = 2;
    x.shadowColor = 'rgba(0, 145, 255, 0.5)';
    x.shadowBlur = 16;
    x.strokeRect(rx, cy, colW, colH);
    x.restore();

    f.mono(x, 'TRUE MOAT  ·  真正拉开差距', rx + colW / 2, cy + 40, { size: 18, weight: 800, color: CYAN, align: 'center', a: uMoat });
    f.tx(x, '十几年企业沉淀', rx + colW / 2, cy + 106, { size: 44, weight: 900, font: SERIF, color: WHITE, a: uMoat });
    f.line(x, rx + 48, cy + 150, rx + colW - 48, cy + 150, 'rgba(56, 217, 245, 0.45)', 1.2, uMoat);
    ['产品真实数据', '海外客户记录', '十年跟进经验'].forEach((item, idx) => {
      const iy = cy + 186 + idx * 42;
      f.tx(x, `▸  ${item}`, rx + 76, iy, { size: 28, weight: 800, font: SANS, color: idx === 0 ? CYAN : WHITE, align: 'left', a: uMoat });
    });
  }

  x.restore();
}

// ============================================================================
// 6. STAGE 03 HERO — 3-TIER CUSTOM ENTERPRISE SYSTEM STACK + LIVE WORKFLOW RING
//    (123.5..139.3s)
// ============================================================================
export function customSystemStack(f, x, t, {
  at = 123.6,
  modTimes = [126.8, 127.6, 128.4, 129.2],
  inHouseAt = 132.8,
  moatBannerAt = 135.5,
  outAt = 139.3,
  top = 284,
  height = 562,
} = {}) {
  const uIn = easeOut(t, at, at + 0.48);
  const uOut = 1 - easeInOut(t, outAt - 0.35, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a,
    badge: 'STAGE 03 · 专属系统',
    title: '中台之上 · 串起企业自己的专属系统',
    sub: '3-TIER ENTERPRISE AI OS · PRIVATE DATA FLYWHEEL',
    demo: '系统示意 · DEMO',
  });

  const dt = Math.max(0, t - at);
  const uL1 = easeOut(t, at + 0.15, at + 0.6);
  const uL2 = easeOut(t, at + 0.5, at + 1.0);
  const uInHouse = easeOut(t, inHouseAt, inHouseAt + 0.5);
  const uMoat = easeOut(t, moatBannerAt, moatBannerAt + 0.5);

  const sx = X0 + 26, sw = W_GRID - 52;

  x.save();
  x.globalAlpha = a;

  // --- TIER 3 (TOP): PROPRIETARY BUSINESS WORKFLOW OS (4 Live Connected Modules) ---
  const t3Y = bodyY + 12, t3H = 174;
  x.fillStyle = 'rgba(7, 26, 52, 0.94)';
  x.fillRect(sx, t3Y, sw, t3H);
  x.fillStyle = CYAN;
  x.fillRect(sx, t3Y, sw, 3);
  x.strokeStyle = 'rgba(56, 217, 245, 0.65)';
  x.lineWidth = 1.6;
  x.strokeRect(sx, t3Y, sw, t3H);

  f.mono(x, 'TIER 03  ·  行业流程专属业务系统（四模块实时串联）', sx + 20, t3Y + 26, {
    size: 17, weight: 800, color: CYAN,
  });

  const nodes = [
    { cn: '内容生产', en: 'CONTENT GEN', idx: 0 },
    { cn: '客户背调', en: 'BUYER INTEL', idx: 1 },
    { cn: '跟进台账', en: 'CRM LEDGER', idx: 2 },
    { cn: '数据权限', en: 'ACCESS GATE', idx: 3 },
  ];
  const nw = 196, nh = 86, ngap = 20;
  const nRowY = t3Y + 52;
  const activeLoop = Math.floor((dt * 1.4) % 4);

  // Connecting loop line behind nodes
  drawWire(x, [[sx + 20 + nw / 2, nRowY + nh / 2], [sx + sw - 20 - nw / 2, nRowY + nh / 2]], 'rgba(56, 217, 245, 0.5)', 3);

  nodes.forEach((nd, i) => {
    const uNode = easeOut(t, modTimes[i], modTimes[i] + 0.42);
    const nx = sx + 20 + i * (nw + ngap);
    const isPulse = uNode >= 0.9 && activeLoop === i;

    x.save();
    x.globalAlpha = a * Math.max(0.22, uNode);
    x.fillStyle = isPulse ? 'rgba(0, 145, 255, 0.34)' : 'rgba(11, 23, 40, 0.96)';
    x.fillRect(nx, nRowY, nw, nh);
    x.strokeStyle = uNode > 0.2 ? (isPulse ? CYAN : SKY) : 'rgba(90, 120, 152, 0.35)';
    x.lineWidth = isPulse ? 2.4 : 1.4;
    if (isPulse) { x.shadowColor = CYAN; x.shadowBlur = 16; }
    x.strokeRect(nx, nRowY, nw, nh);

    f.mono(x, `0${i + 1}`, nx + 14, nRowY + 22, { size: 15, weight: 800, color: isPulse ? CYAN : SKY });
    f.tx(x, nd.cn, nx + nw / 2, nRowY + 46, { size: 28, weight: 900, font: SANS, color: WHITE });
    f.mono(x, nd.en, nx + nw / 2, nRowY + 72, { size: 13.5, weight: 600, color: '#9fc0df', align: 'center' });
    x.restore();
  });

  // Live packet flying across the 4 business modules!
  if (t >= modTimes[0] + 0.4) {
    drawPacket(x, [[sx + 20 + nw / 2, nRowY + nh + 14], [sx + sw - 20 - nw / 2, nRowY + nh + 14]], (dt * 0.6) % 1, CYAN, 5.5);
    drawWire(x, [[sx + 20 + nw / 2, nRowY + nh + 14], [sx + sw - 20 - nw / 2, nRowY + nh + 14]], 'rgba(56, 217, 245, 0.3)', 1.5);
  }

  // --- VERTICAL DATA BACKBONE CONNECTING ALL 3 TIERS ---
  const t2Y = t3Y + t3H + 24, t2H = 104;
  const t1Y = t2Y + t2H + 24, t1H = 74;

  [X0 + 260, CX, X0 + W_GRID - 260].forEach((bx, idx) => {
    drawWire(x, [[bx, t1Y], [bx, t3Y + t3H]], 'rgba(79, 179, 255, 0.45)', 2.2);
    // Upward data energy packets feeding private data + models into business OS
    const prog = (dt * 0.65 + idx * 0.33) % 1;
    drawPacket(x, [[bx, t1Y], [bx, t3Y + t3H]], prog, idx === 1 ? CYAN : SKY, 5);
  });

  // --- TIER 2 (MIDDLE): PRIVATE ENTERPRISE ASSET & PERMISSION LAYER ---
  if (uL2 > 0) {
    x.save();
    x.globalAlpha = a * uL2;
    x.fillStyle = uInHouse > 0.2 ? 'rgba(9, 36, 46, 0.94)' : 'rgba(11, 22, 36, 0.94)';
    x.fillRect(sx, t2Y, sw, t2H);
    x.fillStyle = uInHouse > 0.2 ? GREEN : BLUE;
    x.fillRect(sx, t2Y, 6, t2H);
    x.strokeStyle = uInHouse > 0.2 ? GREEN : 'rgba(79, 179, 255, 0.48)';
    x.lineWidth = uInHouse > 0.2 ? 2 : 1.4;
    x.strokeRect(sx, t2Y, sw, t2H);

    f.mono(x, 'TIER 02  ·  企业私有资产与权限层', sx + 22, t2Y + 26, { size: 17, weight: 800, color: uInHouse > 0.2 ? GREEN : SKY });
    f.tx(x, '十年产品数据  ·  客户记录  ·  跟进经验  ·  分级权限锁', sx + 22, t2Y + 66, {
      size: 27, weight: 800, font: SANS, color: WHITE, align: 'left',
    });

    if (uInHouse > 0.1) {
      const bx = sx + sw - 210, by = t2Y + 18;
      x.fillStyle = 'rgba(53, 224, 146, 0.2)';
      x.fillRect(bx, by, 192, 34);
      x.strokeStyle = GREEN;
      x.lineWidth = 1.2;
      x.strokeRect(bx, by, 192, 34);
      f.mono(x, '🔒 资料留在公司', bx + 96, by + 17, { size: 17, weight: 800, color: GREEN, align: 'center', a: uInHouse });
    }
    x.restore();
  }

  // --- TIER 1 (BASE): MULTI-MODEL AI MIDDLEWARE ---
  if (uL1 > 0) {
    x.save();
    x.globalAlpha = a * uL1;
    x.fillStyle = 'rgba(13, 20, 32, 0.94)';
    x.fillRect(sx, t1Y, sw, t1H);
    x.fillStyle = BLUE;
    x.fillRect(sx, t1Y, 6, t1H);
    x.strokeStyle = 'rgba(79, 179, 255, 0.36)';
    x.lineWidth = 1.4;
    x.strokeRect(sx, t1Y, sw, t1H);
    f.mono(x, 'TIER 01  ·  底座', sx + 22, t1Y + 22, { size: 16, weight: 700, color: SKY });
    f.tx(x, '多模型统一中台（智能路由 · 统一权限 · 成本管控）', sx + 22, t1Y + 50, {
      size: 24, weight: 800, font: SANS, color: '#cfe0f0', align: 'left',
    });
    x.restore();
  }

  // --- BOTTOM MOAT BANNER ---
  if (uMoat > 0) {
    const fy = t1Y + t1H + 14;
    x.save();
    x.globalAlpha = a * uMoat;
    x.fillStyle = 'rgba(0, 145, 255, 0.22)';
    x.fillRect(sx, fy, sw, 42);
    x.strokeStyle = CYAN;
    x.lineWidth = 1.4;
    x.strokeRect(sx, fy, sw, 42);
    f.tx(x, '越用越懂你的生意  ·  这才是别人抄不走的护城河', CX, fy + 21, {
      size: 24, weight: 800, font: SANS, color: WHITE,
    });
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 7. CLOSING 1/2/3 STAGE POLL HUD (147.8..160.5s)
// ============================================================================
export function stagePollCard(f, x, t, { at = 148.0, pollAt = 150.4, salonAt = 156.2, outAt = 160.5, top = 284, height = 310 } = {}) {
  const uIn = easeOut(t, at, at + 0.45);
  const uOut = 1 - easeInOut(t, outAt - 0.3, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const bodyY = drawHudPanel(f, x, {
    top, height, alpha: a,
    badge: 'COMMENTS · 评论区互动',
    title: '你现在团队用 AI 走到第几步了？',
    sub: 'COMMENT 1, 2, OR 3 WITH YOUR INDUSTRY',
  });

  const opts = [
    { n: '1', cn: '入门组合', en: 'STAGE 01' },
    { n: '2', cn: '统一中台', en: 'STAGE 02' },
    { n: '3', cn: '专属定制', en: 'STAGE 03' },
  ];

  const cw = 276, ch = 114, gap = 24;
  x.save();
  x.globalAlpha = a;
  opts.forEach((o, i) => {
    const u = easeOut(t, pollAt + i * 0.45, pollAt + 0.4 + i * 0.45);
    if (u <= 0) return;
    const ox = X0 + 30 + i * (cw + gap);
    const oy = bodyY + 14 + (1 - u) * 12;
    x.save();
    x.globalAlpha = a * u;
    x.fillStyle = 'rgba(0, 145, 255, 0.16)';
    x.fillRect(ox, oy, cw, ch);
    x.strokeStyle = CYAN;
    x.lineWidth = 1.6;
    x.strokeRect(ox, oy, cw, ch);
    f.mono(x, o.n, ox + 46, oy + ch / 2, { size: 54, weight: 800, color: CYAN, align: 'center' });
    f.tx(x, o.cn, ox + 96, oy + 42, { size: 32, weight: 900, font: SANS, color: WHITE, align: 'left' });
    f.mono(x, o.en, ox + 96, oy + 80, { size: 17, weight: 600, color: '#a5c6e5' });
    x.restore();
  });

  const uSal = easeOut(t, salonAt, salonAt + 0.45);
  if (uSal > 0) {
    f.tx(x, '直播 & 出海新局沙龙 · 拿真实案例直接拆给你看', CX, bodyY + 162, {
      size: 25, weight: 800, font: SANS, color: SKY, a: uSal,
    });
  }
  x.restore();
}
