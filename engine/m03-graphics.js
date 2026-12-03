// Reusable Canvas graphics for M03 (and future 2027/factory strategy videos) on the unified quality-v2 grid (x=72..1008, w=936).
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

// 1. Two-track Search Shift Path (Opportunity 01: Invisible on old B2B-only vs Found by Buyers + AI via Multilingual Scale)
export function searchShiftPath(
  f,
  x,
  t,
  {
    at = 23.4,
    t1NodeAt = [28.8, 42.2, 46.8],
    missAt = 46.8,
    newAt = 52.0,
    t2NodeAt = [52.2, 55.8, 59.2],
    concludeAt = 59.3,
    top = 284,
    height = 516,
  } = {},
) {
  const uIn = ease(t, at, at + 0.4);
  const uT1Start = ease(t, t1NodeAt[0], t1NodeAt[0] + 0.35);
  const uMiss = ease(t, missAt, missAt + 0.45);
  const uNew = ease(t, newAt, newAt + 0.55);
  const uDone = ease(t, concludeAt, concludeAt + 0.45);
  if (uIn <= 0) return;

  const hasNew = uNew > 0.05;
  const curH = (uT1Start > 0.02 ? 264 : 186) + (uT1Start > 0.02 ? 0 : 78 * uT1Start) + (height + 24 - 264) * uNew;

  x.save();
  x.globalAlpha = uIn;

  // Outer aligned frame
  x.fillStyle = 'rgba(8, 13, 21, 0.88)';
  x.fillRect(GRID_X0, top, GRID_W, curH);
  x.strokeStyle = 'rgba(110, 136, 168, 0.28)';
  x.lineWidth = 1.5;
  x.strokeRect(GRID_X0 + 0.75, top + 0.75, GRID_W - 1.5, curH - 1.5);
  f.brackets(x, GRID_X0, top, GRID_W, curH, '#4fb3ff', 0.8, 22);

  f.mono(x, '[ 机会 01  ·  被海外买家与 AI 同时搜到  ·  示意 ]', GRID_X0 + 24, top + 30, {
    size: 22, weight: 600, color: '#a8bdd4', ls: 0.8,
  });
  f.line(x, GRID_X0 + 24, top + 52, GRID_X0 + GRID_W - 24, top + 52, 'rgba(110,136,168,0.28)', 1.5);

  // Brief title callout before he mentions B2B platforms at 28.8s (no spoilers!)
  if (uT1Start < 0.98) {
    x.save();
    x.globalAlpha = uIn * (1 - uT1Start);
    f.tx(x, '抢占“买家 + AI”双搜索红利', CX, top + 104, { size: 44, color: '#4fb3ff', ls: 1.5 });
    f.mono(x, 'GET DISCOVERED BY BOTH BUYERS & AI', CX, top + 150, { size: 21, weight: 600, color: '#9ad2ff', align: 'center', ls: 0.8 });
    x.restore();
  }

  const drawBox = (zh, sub, cx, cy, w, h, { stroke, fill, textCol, subCol, glow = false, dashed = false }) => {
    x.save();
    if (fill) { x.fillStyle = fill; x.fillRect(cx - w / 2, cy - h / 2, w, h); }
    if (glow) { x.shadowColor = 'rgba(0, 145, 255, 0.55)'; x.shadowBlur = 18; }
    if (dashed) x.setLineDash([7, 5]);
    x.strokeStyle = stroke;
    x.lineWidth = glow ? 2.5 : 2;
    x.strokeRect(cx - w / 2, cy - h / 2, w, h);
    x.restore();
    f.tx(x, zh, cx, cy + 1, { font: '"Noto Sans SC"', weight: 800, size: w >= 290 ? 35 : 33, color: textCol });
    f.mono(x, sub, cx, cy + h / 2 + 22, { size: 20, weight: 600, color: subCol, align: 'center', ls: 0.3 });
  };

  // --- Track 1: Old Way (nodes step in right when spoken!) ---
  if (uT1Start > 0.02) {
    const t1LabelY = top + 80;
    const t1Y = top + 148;
    f.mono(x, '01  旧做法  ·  B2B & WEBSITE ONLY', GRID_X0 + 24, t1LabelY, {
      size: 21, weight: 600, color: hasNew ? '#7b8a9b' : '#c6d5e6', ls: 1, a: uIn * uT1Start,
    });

    const t1Nodes = [
      { cx: 96 + 132, w: 264, zh: 'B2B 平台 / 官网', sub: 'Listing only' },
      { cx: 540, w: 272, zh: '缺参数与证据', sub: 'No specs or proof' },
      { cx: 984 - 132, w: 264, zh: '根本搜不到', sub: 'Invisible to AI' },
    ];

    t1Nodes.forEach((nd, i) => {
      const uNode = ease(t, t1NodeAt[i], t1NodeAt[i] + 0.35);
      if (uNode <= 0) return;
      const isMiss = i === 2 && uMiss > 0.05;
      const style = isMiss
        ? { stroke: 'rgba(229,72,77,0.78)', fill: 'rgba(229,72,77,0.12)', textCol: '#ff969b', subCol: '#e59296', dashed: true }
        : {
            stroke: hasNew ? '#546374' : '#8ea2b8',
            fill: 'rgba(20, 29, 42, 0.72)',
            textCol: hasNew ? '#95a3b3' : '#e4ecf4',
            subCol: hasNew ? '#728192' : '#9eb2c7',
          };
      x.save();
      x.globalAlpha = uIn * uNode;
      drawBox(nd.zh, nd.sub, nd.cx, t1Y, nd.w, 84, style);

      if (isMiss) {
        x.save();
        x.globalAlpha = uIn * uMiss;
        x.strokeStyle = '#e5484d';
        x.lineWidth = 5;
        x.beginPath();
        x.moveTo(nd.cx - nd.w / 2 + 24, t1Y + 24);
        x.lineTo(nd.cx + nd.w / 2 - 24, t1Y - 24);
        x.stroke();
        x.restore();
      }
      if (i > 0) {
        const ax = i === 1 ? 382 : 698;
        f.tx(x, '→', ax, t1Y, { font: '"Noto Sans SC"', weight: 700, size: 30, color: hasNew ? '#546374' : '#9eb2c7' });
      }
      x.restore();
    });
  }

  // --- Center Divider + Track 2: 2027 AI Multilingual Scale (stepped to speech!) ---
  if (hasNew) {
    const divY = top + 258;
    x.save();
    x.globalAlpha = uIn * uNew;
    f.line(x, GRID_X0 + 24, divY, GRID_X0 + GRID_W - 24, divY, 'rgba(79,179,255,0.28)', 1.5);
    const bw = 486, bh = 40;
    x.fillStyle = '#071426';
    x.fillRect(CX - bw / 2, divY - bh / 2, bw, bh);
    x.strokeStyle = '#4fb3ff';
    x.lineWidth = 1.5;
    x.strokeRect(CX - bw / 2, divY - bh / 2, bw, bh);
    f.mono(x, 'AI 批量多语言化  ·  MULTILINGUAL SCALE', CX, divY + 1, {
      size: 21, weight: 700, color: '#7cc8ff', align: 'center', ls: 0.8,
    });

    const t2LabelY = top + 306;
    const t2Y = top + 378;
    f.mono(x, '02  2027 增量路径  ·  GET FOUND BY BUYERS & AI', GRID_X0 + 24, t2LabelY, {
      size: 21, weight: 700, color: '#4fb3ff', ls: 0.8,
    });

    const t2Nodes = [
      { cx: 96 + 132, w: 264, zh: '资料 + 车间实拍', sub: 'Real factory facts', glow: false },
      { cx: 540, w: 272, zh: 'AI 多语言铺出', sub: 'AI content engine', glow: true },
      { cx: 984 - 132, w: 264, zh: '买家 & AI 搜到', sub: 'Found & understood', glow: uDone > 0.2 },
    ];

    t2Nodes.forEach((nd, i) => {
      const uNode = ease(t, t2NodeAt[i], t2NodeAt[i] + 0.35);
      if (uNode <= 0) return;
      x.save();
      x.globalAlpha = uIn * uNew * uNode;
      if (i > 0) {
        const lx0 = i === 1 ? 360 : 676;
        const lx1 = i === 1 ? 404 : 720;
        x.save();
        x.strokeStyle = '#0091ff';
        x.lineWidth = 4;
        x.shadowColor = 'rgba(0, 145, 255, 0.7)';
        x.shadowBlur = 12;
        x.beginPath();
        x.moveTo(lx0, t2Y); x.lineTo(lx1, t2Y);
        x.stroke();
        x.restore();
        f.tx(x, '▶', lx1 - 10, t2Y + 1, { font: '"Noto Sans SC"', size: 22, color: '#4fb3ff' });
      }
      drawBox(nd.zh, nd.sub, nd.cx, t2Y, nd.w, 88, {
        stroke: '#4fb3ff',
        fill: nd.glow ? 'rgba(0, 145, 255, 0.22)' : 'rgba(9, 24, 44, 0.90)',
        textCol: '#f3f5f8',
        subCol: '#9ad2ff',
        glow: nd.glow,
      });
      x.restore();
    });

    if (uDone > 0) {
      const sy = top + curH - 36;
      f.line(x, GRID_X0 + 24, sy - 22, GRID_X0 + GRID_W - 24, sy - 22, 'rgba(79,179,255,0.26)', 1.5);
      f.mono(x, '先让全网搜到你、看懂你  ·  FIRST REAL GROWTH', CX, sy, {
        size: 21, weight: 700, color: '#7cc8ff', align: 'center', a: uDone, ls: 0.8,
      });
    }
    x.restore();
  }

  x.restore();
}

// 2. Reusable 2-column architectural comparison / combo matrix (used for Opportunity 02 & Opportunity 03)
export function dualColumns(
  f,
  x,
  t,
  {
    at = 0,
    rightAt = 0,
    leftRowAt = [0, 0, 0],
    rightRowAt = [0, 0, 0],
    top = 284,
    height = 516,
    mode = 'contrast', // 'contrast' (grey/red vs blue) or 'synergy' (cool-blue vs bright-blue)
    titles = ['', ''],
    titleEn = ['', ''],
    rows = [[], []],
    en = [[], []],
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
    const leftIsBlue = mode === 'synergy';

    x.save();
    x.globalAlpha = uIn * colAlpha;

    x.fillStyle = isRight
      ? 'rgba(6, 17, 32, 0.92)'
      : leftIsBlue
        ? 'rgba(8, 16, 28, 0.90)'
        : 'rgba(13, 17, 24, 0.88)';
    x.fillRect(x0, top, COL_W, height);

    x.fillStyle = isRight
      ? active ? '#0091ff' : '#2a3a4d'
      : leftIsBlue ? '#3e7bb8' : '#617082';
    x.fillRect(x0, top, COL_W, 4);

    x.strokeStyle = isRight
      ? `rgba(79, 179, 255, ${0.24 + 0.52 * uRight})`
      : leftIsBlue ? 'rgba(79, 179, 255, 0.36)' : 'rgba(130, 146, 166, 0.34)';
    x.lineWidth = isRight && active ? 2 : 1.5;
    x.strokeRect(x0 + 0.75, top + 0.75, COL_W - 1.5, height - 1.5);

    const titleCol = isRight ? (active ? '#4fb3ff' : '#506173') : leftIsBlue ? '#cfe7ff' : '#cbd4df';
    const subCol = isRight ? (active ? '#9ad2ff' : '#4a5a6b') : leftIsBlue ? '#8cb8de' : '#8d9cad';
    f.tx(x, titles[c], cx, top + 50, { size: 42, color: titleCol, ls: 1.5 });
    f.mono(x, titleEn[c], cx, top + 96, { size: 20, weight: 600, color: subCol, align: 'center', ls: 0.8 });
    f.line(
      x, x0 + 22, top + 124, x0 + COL_W - 22, top + 124,
      isRight ? 'rgba(79,179,255,0.35)' : leftIsBlue ? 'rgba(79,179,255,0.24)' : 'rgba(130,146,166,0.28)',
      1.5,
    );

    const rowTop0 = top + 140;
    const rowH = 112;
    const rowGap = 12;

    rows[c].forEach((zh, i) => {
      const rAt = isRight ? rightRowAt[i] : leftRowAt[i];
      const rAppear = ease(t, rAt, rAt + 0.35);
      if (rAppear <= 0) return;

      const ry = rowTop0 + i * (rowH + rowGap);
      const isRisk = !isRight && !leftIsBlue && i === 2;
      const isFinalRight = isRight && i === 2;

      x.save();
      x.globalAlpha = uIn * colAlpha * rAppear;

      x.fillStyle = isRight
        ? isFinalRight ? 'rgba(0, 145, 255, 0.18)' : 'rgba(0, 145, 255, 0.09)'
        : isRisk
          ? 'rgba(229, 72, 77, 0.11)'
          : leftIsBlue ? 'rgba(79, 179, 255, 0.06)' : 'rgba(255, 255, 255, 0.03)';
      x.fillRect(x0 + 20, ry, COL_W - 40, rowH);

      x.fillStyle = isRight ? '#4fb3ff' : isRisk ? '#e5484d' : leftIsBlue ? '#5b96d0' : '#637284';
      x.fillRect(x0 + 20, ry, 4, rowH);

      const numCol = isRight ? '#4fb3ff' : isRisk ? '#ff8086' : leftIsBlue ? '#7cb2e6' : '#7f8f9f';
      const mainCol = isRight
        ? isFinalRight ? '#4fb3ff' : '#f3f5f8'
        : isRisk ? '#ff999e' : '#dce5ef';
      const enCol = isRight ? '#9fd4ff' : isRisk ? '#d9989c' : leftIsBlue ? '#90b6d9' : '#93a3b5';

      f.mono(x, `0${i + 1}`, x0 + 44, ry + 38, { size: 22, weight: 700, color: numCol, align: 'left' });
      f.tx(x, zh, x0 + 92, ry + 38, {
        font: '"Noto Sans SC"',
        weight: 800,
        size: zh.length >= 7 ? 31 : zh.length >= 6 ? 33 : 37,
        color: mainCol,
        align: 'left',
      });
      f.mono(x, en[c][i], x0 + 92, ry + 82, {
        size: 20, weight: 600, color: enCol, align: 'left', ls: 0.3,
      });

      x.restore();
    });

    x.restore();
  });

  x.restore();
}
