// Reusable Canvas graphics for D06 (Overseas Buyers Ask ChatGPT for China Factories).
// Grid: x=72..1008 (w=936), stage graphics zone y=264..796 (max height 532) cleanly above portrait hair top (y>=825).
// Strictly speech-synced (zero spoilers, zero fabricated real company names, explicit [ AI 搜索示意 · DEMO ] tag).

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
const GREEN = '#34d399';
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
  top = 264, height = 532, alpha = 1,
  badge = '', title = '', sub = '',
  tag = '', accent = BLUE,
}) {
  x.save();
  x.globalAlpha = alpha;
  x.fillStyle = 'rgba(7, 12, 20, 0.94)';
  x.fillRect(X0, top, W_GRID, height);

  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, accent === RED ? 'rgba(229, 72, 77, 0.14)' : 'rgba(0, 145, 255, 0.14)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  x.fillStyle = accent;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = accent === RED ? 'rgba(229, 72, 77, 0.44)' : 'rgba(79, 179, 255, 0.36)';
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
    f.mono(x, sub, X0 + 26, top + 68, { size: 16, weight: 600, color: GREY, align: 'left' });
  }
  if (tag) {
    const ty = sub ? top + 68 : top + 34;
    f.mono(x, `[ ${tag} ]`, X0 + W_GRID - 24, ty, { size: 16, weight: 700, color: '#8ab0d4', align: 'right' });
  }
  f.line(x, X0 + 24, top + (sub ? 88 : 64), X0 + W_GRID - 24, top + (sub ? 88 : 64), 'rgba(90, 120, 152, 0.35)', 1);
  x.restore();
  return top + (sub ? 98 : 76);
}

function drawHandStrike(x, x0, x1, y, p, alpha = 1) {
  if (p <= 0 || alpha <= 0) return;
  x.save();
  x.globalAlpha = alpha * 0.86;
  x.strokeStyle = RED;
  x.lineCap = 'round';
  x.lineJoin = 'round';
  x.shadowColor = 'rgba(229, 72, 77, 0.72)';
  x.shadowBlur = 10;

  const p1 = clamp01(p * 1.45);
  if (p1 > 0) {
    x.lineWidth = 5.5;
    x.beginPath();
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const fr = (i / steps) * p1;
      const px = x0 + (x1 - x0) * fr;
      const py = y + 9 - 18 * fr + Math.sin(fr * 11) * 1.8;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
  }
  const p2 = clamp01((p - 0.35) / 0.65);
  if (p2 > 0) {
    x.lineWidth = 3.2;
    x.strokeStyle = '#ff7278';
    x.beginPath();
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const fr = (i / steps) * p2;
      const px = x0 + 18 + (x1 - x0 - 36) * fr;
      const py = y - 6 + 12 * fr + Math.cos(fr * 9) * 1.6;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
  }
  x.restore();
}

// ============================================================================
// 1. ACT 1 (src 0.00s..38.95s): AI Search Demo Window + Brutal Rule Contrast
//    Strictly speech-synced; cuts 24.30..25.80 cleanly.
// ============================================================================
export function aiSearchDemoCard(f, x, t, {
  at = 0.25,
  shiftAt = 5.20,
  winAt = 9.55,
  promptAt = 12.55,
  certAt = 16.70,
  oemAt = 18.30,
  openaiAt = 19.25,
  googleAt = 21.65,
  testAt = 25.95,
  badAt = 29.70,
  badStrikeAt = 31.65,
  goodAt = 34.40,
  outAt = 38.95,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.42);
  const uOut = 1 - easeInOut(t, outAt - 0.26, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uShift = easeOut(t, shiftAt, shiftAt + 0.45);
  const uWin = easeOut(t, winAt, winAt + 0.45);
  const uCert = easeOut(t, certAt, certAt + 0.35);
  const uOem = easeOut(t, oemAt, oemAt + 0.35);
  const uOpenAI = easeOut(t, openaiAt, openaiAt + 0.40);
  const uGoogle = easeOut(t, googleAt, googleAt + 0.40);
  const uTest = easeOut(t, testAt, testAt + 0.42);
  const uBad = easeOut(t, badAt, badAt + 0.42);
  const uBadStrike = easeOut(t, badStrikeAt, badStrikeAt + 0.42);
  const uGood = easeOut(t, goodAt, goodAt + 0.45);

  // Dynamic card height: tight around shift bar (206) -> expands for AI prompt (342) -> expands for platform chips (456) -> expands for verdict contrast (532)
  const curH = 206 + 136 * uWin + 114 * uOpenAI + 76 * uTest;
  const bodyY = drawPanel(f, x, {
    top, height: curH, alpha: a,
    badge: 'AI SEARCH',
    title: '海外买家正在直接问 AI 找工厂',
    sub: 'OVERSEAS BUYERS ASK AI FOR CHINA FACTORIES',
    tag: 'AI 搜索示意 · DEMO',
    accent: BLUE,
  });

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884
  x.save();
  x.globalAlpha = a;

  // Row 1: Legacy Search vs New Step 1 (0.25s -> 5.20s)
  const r1Y = bodyY + 6, r1H = 74;
  const lw = 394;
  x.save();
  x.globalAlpha = a * (uShift > 0.4 ? 0.62 : 1);
  x.fillStyle = 'rgba(20, 28, 40, 0.90)';
  x.fillRect(innerX, r1Y, lw, r1H);
  x.fillStyle = '#687d94';
  x.fillRect(innerX, r1Y, 4, r1H);
  x.strokeStyle = 'rgba(130, 150, 174, 0.30)';
  x.lineWidth = 1.2;
  x.strokeRect(innerX, r1Y, lw, r1H);
  f.tx(x, '旧路径：国际站排名 · 谷歌 SEO', innerX + 20, r1Y + 26, {
    size: 24, weight: 800, font: SANS, color: '#d0dce8', align: 'left',
  });
  f.mono(x, 'LEGACY: B2B DIRECTORIES & SEO', innerX + 20, r1Y + 54, {
    size: 14, weight: 600, color: MUTED,
  });
  x.restore();

  if (uShift > 0) {
    x.save();
    x.globalAlpha = a * uShift;
    f.tx(x, '→', innerX + lw + 26, r1Y + r1H / 2, { size: 32, weight: 900, font: SANS, color: CYAN });

    const rx = innerX + lw + 52, rw = innerW - lw - 52; // 438
    x.fillStyle = 'rgba(0, 145, 255, 0.18)';
    x.fillRect(rx, r1Y, rw, r1H);
    x.fillStyle = CYAN;
    x.fillRect(rx, r1Y, 5, r1H);
    x.strokeStyle = 'rgba(79, 179, 255, 0.72)';
    x.lineWidth = 1.6;
    x.strokeRect(rx, r1Y, rw, r1H);
    f.tx(x, '新第一步：直接问 AI 找工厂', rx + 20, r1Y + 26, {
      size: 25, weight: 900, font: SANS, color: WHITE, align: 'left',
    });
    f.mono(x, 'NEW STEP 1: ASK CHATGPT / GOOGLE AI', rx + 20, r1Y + 54, {
      size: 14, weight: 700, color: '#9cd8ff',
    });
    x.restore();
  }

  // Row 2: Simulated AI Search Prompt Window (9.55s)
  const wY = r1Y + r1H + 14, wH = 124;
  if (uWin > 0) {
    x.save();
    x.globalAlpha = a * uWin;
    x.fillStyle = 'rgba(6, 15, 28, 0.96)';
    x.fillRect(innerX, wY, innerW, wH);
    x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
    x.lineWidth = 1.5;
    x.strokeRect(innerX, wY, innerW, wH);

    // Mini window chrome header (h=34)
    x.fillStyle = 'rgba(14, 30, 52, 0.95)';
    x.fillRect(innerX + 1, wY + 1, innerW - 2, 33);
    f.line(x, innerX, wY + 34, innerX + innerW, wY + 34, 'rgba(79, 179, 255, 0.30)', 1);

    // Window dots
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, idx) => {
      x.fillStyle = c;
      x.beginPath();
      x.arc(innerX + 20 + idx * 18, wY + 17, 5, 0, Math.PI * 2);
      x.fill();
    });

    // Platform tabs inside chrome
    const drawTab = (tx, label, active) => {
      x.font = `700 15px ${MONO}`;
      const tw = x.measureText(label).width + 22;
      x.fillStyle = active ? 'rgba(0, 145, 255, 0.28)' : 'rgba(255, 255, 255, 0.05)';
      x.fillRect(tx, wY + 5, tw, 24);
      x.strokeStyle = active ? SKY : 'rgba(130, 150, 175, 0.25)';
      x.lineWidth = 1;
      x.strokeRect(tx, wY + 5, tw, 24);
      f.mono(x, label, tx + tw / 2, wY + 17, {
        size: 14, weight: 700, color: active ? WHITE : GREY, align: 'center',
      });
      return tx + tw + 10;
    };
    let tabX = innerX + 78;
    tabX = drawTab(tabX, 'ChatGPT', true);
    drawTab(tabX, 'Google AI Search', t >= 11.15);

    f.mono(x, 'BUYER QUERY · EN', innerX + innerW - 18, wY + 17, {
      size: 14, weight: 700, color: '#7ea8cf', align: 'right',
    });

    // Prompt input body
    const line1 = 'Recommend 3 reliable China manufacturers';
    const line2 = 'with ISO/CE & OEM support';
    const fullStr = line1 + '\n' + line2;
    const nChars = t >= promptAt ? Math.floor(clamp01((t - promptAt) / 5.2) * fullStr.length) : 0;
    const shown = fullStr.slice(0, nChars);
    const parts = shown.split('\n');
    const blink = (Math.floor(t * 2.6) % 2 === 0) && t < 24.0;

    f.mono(x, '›', innerX + 22, wY + 62, { size: 28, weight: 800, color: CYAN });

    if (nChars === 0) {
      f.mono(x, 'Waiting for overseas buyer prompt...', innerX + 48, wY + 64, {
        size: 20, weight: 500, color: '#5b728a',
      });
    } else {
      const s1 = parts[0] || '';
      const s2 = parts[1] || '';
      const cur1 = parts.length === 1 && blink ? ' ▌' : '';
      const cur2 = parts.length === 2 && blink ? ' ▌' : '';
      f.tx(x, `"${s1}${cur1}`, innerX + 48, wY + 60, {
        size: 23, weight: 700, font: EN_SANS, color: WHITE, align: 'left',
      });
      if (parts.length > 1) {
        f.tx(x, `${s2}${nChars >= fullStr.length ? '"' : ''}${cur2}`, innerX + 48, wY + 93, {
          size: 23, weight: 700, font: EN_SANS, color: '#b4e4ff', align: 'left',
        });
      }
    }

    // Requirement chips on bottom-right of prompt window (16.70s ISO/CE, 18.30s OEM)
    if (uCert > 0) {
      x.save();
      x.globalAlpha = a * uCert;
      const cx1 = innerX + innerW - 324, cy1 = wY + 76, cw1 = 152, ch1 = 34;
      x.fillStyle = 'rgba(0, 145, 255, 0.20)';
      x.fillRect(cx1, cy1, cw1, ch1);
      x.strokeStyle = SKY;
      x.lineWidth = 1.2;
      x.strokeRect(cx1, cy1, cw1, ch1);
      f.mono(x, '✓ ISO/CE 认证', cx1 + cw1 / 2, cy1 + ch1 / 2, {
        size: 15, weight: 700, color: CYAN, align: 'center',
      });
      x.restore();
    }
    if (uOem > 0) {
      x.save();
      x.globalAlpha = a * uOem;
      const cx2 = innerX + innerW - 162, cy2 = wY + 76, cw2 = 146, ch2 = 34;
      x.fillStyle = 'rgba(0, 145, 255, 0.20)';
      x.fillRect(cx2, cy2, cw2, ch2);
      x.strokeStyle = SKY;
      x.lineWidth = 1.2;
      x.strokeRect(cx2, cy2, cw2, ch2);
      f.mono(x, '✓ 支持 OEM', cx2 + cw2 / 2, cy2 + ch2 / 2, {
        size: 15, weight: 700, color: CYAN, align: 'center',
      });
      x.restore();
    }
    x.restore();
  }

  // Row 3A: OpenAI & Google platform updates (19.25s..25.80s, fades out cleanly when Test Verdict starts!)
  const uChipsVis = Math.max(uOpenAI, uGoogle) * (1 - uTest);
  if (uChipsVis > 0.01) {
    const cY = wY + wH + 14, cH = 92;
    const gap = 18, halfW = (innerW - gap) / 2;
    if (uOpenAI > 0) {
      x.save();
      x.globalAlpha = a * uOpenAI * (1 - uTest);
      x.fillStyle = 'rgba(11, 23, 38, 0.94)';
      x.fillRect(innerX, cY, halfW, cH);
      x.fillStyle = SKY;
      x.fillRect(innerX, cY, 5, cH);
      x.strokeStyle = 'rgba(79, 179, 255, 0.45)';
      x.lineWidth = 1.3;
      x.strokeRect(innerX, cY, halfW, cH);
      f.mono(x, 'PLATFORM SIGNAL 01 · OPENAI', innerX + 20, cY + 23, { size: 14, weight: 700, color: SKY });
      f.tx(x, 'OpenAI 推商家资料认领', innerX + 20, cY + 52, { size: 26, weight: 800, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, 'Merchant Profile Verification', innerX + 20, cY + 76, { size: 15, weight: 600, color: GREY });
      x.restore();
    }
    if (uGoogle > 0) {
      const gx = innerX + halfW + gap;
      x.save();
      x.globalAlpha = a * uGoogle * (1 - uTest);
      x.fillStyle = 'rgba(11, 23, 38, 0.94)';
      x.fillRect(gx, cY, halfW, cH);
      x.fillStyle = CYAN;
      x.fillRect(gx, cY, 5, cH);
      x.strokeStyle = 'rgba(56, 217, 245, 0.45)';
      x.lineWidth = 1.3;
      x.strokeRect(gx, cY, halfW, cH);
      f.mono(x, 'PLATFORM SIGNAL 02 · GOOGLE', gx + 20, cY + 23, { size: 14, weight: 700, color: CYAN });
      f.tx(x, '谷歌持续更新 AI 搜索规则', gx + 20, cY + 52, { size: 26, weight: 800, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, 'AI Search Ranking Rules', gx + 20, cY + 76, { size: 15, weight: 600, color: GREY });
      x.restore();
    }
  }

  // Row 3B: English Real-Test Filtering Verdict (25.95s..38.95s)
  if (uTest > 0) {
    const divY = wY + wH + 22;
    f.line(x, innerX, divY, innerX + 210, divY, 'rgba(79, 179, 255, 0.35)', 1.2, a * uTest);
    f.line(x, innerX + innerW - 210, divY, innerX + innerW, divY, 'rgba(79, 179, 255, 0.35)', 1.2, a * uTest);
    f.mono(x, '▼  英文实测规律  ·  AI FILTERING REALITY  ▼', CX, divY, {
      size: 16, weight: 700, color: SKY, align: 'center', a: a * uTest,
    });

    const vY = divY + 18, vH = 152;
    const gap = 18, halfW = (innerW - gap) / 2;

    // Left: Filtered Out (29.70s)
    if (uBad > 0) {
      x.save();
      x.globalAlpha = a * uBad;
      x.fillStyle = 'rgba(34, 11, 16, 0.94)';
      x.fillRect(innerX, vY, halfW, vH);
      x.fillStyle = RED;
      x.fillRect(innerX, vY, halfW, 4);
      x.strokeStyle = 'rgba(229, 72, 77, 0.65)';
      x.lineWidth = 1.6;
      x.strokeRect(innerX, vY, halfW, vH);

      f.mono(x, '✕  被过滤  ·  FILTERED OUT', innerX + 22, vY + 30, {
        size: 16, weight: 800, color: '#ff8086',
      });
      f.tx(x, '只喊「高质量、最低价」', innerX + halfW / 2, vY + 78, {
        size: 30, weight: 900, font: SANS, color: '#ffd8da', a: 1 - 0.25 * uBadStrike,
      });
      if (uBadStrike > 0) {
        drawHandStrike(x, innerX + 46, innerX + halfW - 46, vY + 78, uBadStrike, a * uBad);
      }
      f.tx(x, '空洞口号 · 缺乏可核验信息', innerX + halfW / 2, vY + 124, {
        size: 19, weight: 600, font: SANS, color: '#dfa4a8',
      });
      x.restore();
    }

    // Right: Recommended (34.40s)
    if (uGood > 0) {
      const gx = innerX + halfW + gap;
      x.save();
      x.globalAlpha = a * uGood;
      x.fillStyle = 'rgba(6, 24, 44, 0.96)';
      x.fillRect(gx, vY, halfW, vH);
      x.fillStyle = CYAN;
      x.fillRect(gx, vY, halfW, 4);
      x.strokeStyle = 'rgba(56, 217, 245, 0.78)';
      x.lineWidth = 1.8;
      x.strokeRect(gx, vY, halfW, vH);

      f.mono(x, '✓  进入推荐  ·  RECOMMENDED', gx + 22, vY + 30, {
        size: 16, weight: 800, color: CYAN,
      });
      f.tx(x, '公开资料最清楚、最具体', gx + halfW / 2, vY + 78, {
        size: 30, weight: 900, font: SANS, color: WHITE,
        shadow: 'rgba(0, 145, 255, 0.50)', blur: 14,
      });
      f.tx(x, '规格明确 · 证据公开 · 便于 AI 核验', gx + halfW / 2, vY + 124, {
        size: 19, weight: 600, font: SANS, color: '#9ed8ff',
      });
      x.restore();
    }
  }

  x.restore();
}

// ============================================================================
// 2. ACT 2 (src 46.65s..103.85s): Three-Step Transformation Roadmap
//    Top 3-Step Rail (ZERO SPOILERS: future steps stay locked until spoken!)
//    + Rich Speech-Synced Active Step Workspace
// ============================================================================
export function threeStepRoadmapCard(f, x, t, {
  at = 46.65,
  s1At = 46.87,
  s2At = 66.05,
  s3At = 87.05,
  outAt = 103.85,
  top = 264,
  height = 532,
} = {}) {
  const uIn = easeOut(t, at, at + 0.38);
  const uOut = 1 - easeInOut(t, outAt - 0.28, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const activeStep = t >= s3At - 0.05 ? 3 : t >= s2At - 0.05 ? 2 : 1;

  // Dynamic panel height per step so progressive reveals NEVER leave an empty black void!
  let curH = height;
  if (activeStep === 1) {
    const uNF = easeOut(t, 50.51, 50.90);
    const uSp = easeOut(t, 55.35, 55.75);
    const uSp2 = easeOut(t, 58.30, 58.70);
    const uPay = easeOut(t, 62.37, 62.80);
    curH = 172 + 82 * uNF + 112 * uSp + 104 * uSp2 + 62 * uPay;
  } else if (activeStep === 2) {
    const uLk = easeOut(t, 66.85, 67.30);
    const uPH = easeOut(t, 78.35, 78.75);
    const uRow2 = easeOut(t, 81.13, 81.50);
    const uWb = easeOut(t, 82.95, 83.40);
    curH = 172 + 106 * uLk + 118 * uPH + 82 * uRow2 + 54 * uWb;
  } else {
    const uPl = easeOut(t, 91.35, 91.75);
    const uFd = easeOut(t, 93.55, 93.90);
    const uVf = easeOut(t, 97.65, 98.10);
    curH = 172 + 102 * uPl + 126 * uFd + 132 * uVf;
  }

  x.save();
  x.globalAlpha = a;

  // Outer Stage Card Frame
  x.fillStyle = 'rgba(7, 12, 20, 0.94)';
  x.fillRect(X0, top, W_GRID, curH);
  const g = x.createLinearGradient(X0, top, X0, top + 140);
  g.addColorStop(0, 'rgba(0, 145, 255, 0.14)');
  g.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = g;
  x.fillRect(X0, top, W_GRID, 140);

  x.fillStyle = BLUE;
  x.fillRect(X0, top, W_GRID, 4);
  x.strokeStyle = 'rgba(79, 179, 255, 0.38)';
  x.lineWidth = 1.5;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, curH - 1.5);
  f.brackets(x, X0, top, W_GRID, curH, SKY, 0.90, 18);

  const innerX = X0 + 26, innerW = W_GRID - 52; // 884

  // ---------- TOP 3-STEP PROGRESS RAIL (y=280..356, ZERO SPOILERS!) ----------
  const railY = top + 16, railH = 74, railGap = 14;
  const segW = (innerW - railGap * 2) / 3; // 285.3
  const railSteps = [
    { num: 1, unlockAt: s1At, label: '规格与场景', en: 'SPECS & USE CASES' },
    { num: 2, unlockAt: s2At, label: '公开网页社媒', en: 'PUBLIC WEB & SOCIAL' },
    { num: 3, unlockAt: s3At, label: '全网口径一致', en: 'CONSISTENT IDENTITY' },
  ];

  railSteps.forEach((st, idx) => {
    const sx = innerX + idx * (segW + railGap);
    const unlocked = t >= st.unlockAt - 0.05;
    const isAct = activeStep === st.num;
    const isDone = activeStep > st.num;

    x.save();
    x.fillStyle = isAct
      ? 'rgba(0, 145, 255, 0.22)'
      : isDone ? 'rgba(10, 28, 46, 0.90)' : 'rgba(14, 20, 30, 0.72)';
    x.fillRect(sx, railY, segW, railH);

    x.fillStyle = isAct ? CYAN : isDone ? '#3a8fd4' : '#2a394b';
    x.fillRect(sx, railY, segW, isAct ? 4 : 3);

    x.strokeStyle = isAct
      ? 'rgba(56, 217, 245, 0.85)'
      : isDone ? 'rgba(79, 179, 255, 0.42)' : 'rgba(110, 130, 152, 0.22)';
    x.lineWidth = isAct ? 1.8 : 1.1;
    x.strokeRect(sx + 0.5, railY + 0.5, segW - 1, railH - 1);

    const statusTxt = isDone ? `✓ STEP 0${st.num}` : `STEP 0${st.num}`;
    f.mono(x, statusTxt, sx + 16, railY + 21, {
      size: 15, weight: 800, color: isAct ? CYAN : isDone ? SKY : '#52657a',
    });
    if (isAct) {
      f.mono(x, 'ACTIVE', sx + segW - 14, railY + 21, {
        size: 13, weight: 800, color: '#a8e8ff', align: 'right',
      });
    } else if (!unlocked) {
      f.mono(x, 'LOCKED', sx + segW - 14, railY + 21, {
        size: 13, weight: 700, color: '#47596d', align: 'right',
      });
    }

    if (unlocked) {
      f.tx(x, st.label, sx + 16, railY + 51, {
        size: 25, weight: isAct ? 900 : 700, font: SANS,
        color: isAct ? WHITE : '#b8d0e8', align: 'left',
      });
    } else {
      f.mono(x, '· · ·  待展开  · · ·', sx + segW / 2, railY + 51, {
        size: 16, weight: 600, color: '#4d6074', align: 'center',
      });
    }
    x.restore();
  });

  f.line(x, innerX, railY + railH + 12, innerX + innerW, railY + railH + 12, 'rgba(90, 120, 152, 0.35)', 1.2);
  const wsY = railY + railH + 22; // y = 376

  // ==========================================================================
  // STEP 01 WORKSPACE (src 46.65s..65.95s): 口号 -> 具体规格与场景
  // ==========================================================================
  if (activeStep === 1) {
    const uS1 = easeOut(t, s1At, s1At + 0.35) * (1 - easeInOut(t, s2At - 0.25, s2At - 0.04));
    const uNoFluff = easeOut(t, 50.51, 50.90);
    const uSlogan = easeOut(t, 52.19, 52.58);
    const uStrike = easeOut(t, 52.85, 53.35);
    const specAt = [55.35, 56.75, 58.30, 60.45];
    const uPayoff = easeOut(t, 62.37, 62.80);

    x.save();
    x.globalAlpha = a * uS1;

    // Step 01 Headline
    f.tx(x, '把口号换成：具体规格与应用场景', innerX, wsY + 18, {
      size: 31, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1,
    });
    f.mono(x, 'SLOGAN → SPECS & USE CASES', innerX + innerW, wsY + 18, {
      size: 15, weight: 700, color: SKY, align: 'right',
    });

    // Red Strike-Through Slogan Strip (50.51s -> 52.19s -> strike 52.85s)
    const stY = wsY + 46, stH = 72;
    if (uNoFluff > 0) {
      x.save();
      x.globalAlpha = a * uS1 * uNoFluff;
      x.fillStyle = uStrike > 0.1 ? 'rgba(38, 12, 17, 0.94)' : 'rgba(18, 26, 38, 0.92)';
      x.fillRect(innerX, stY, innerW, stH);
      x.fillStyle = RED;
      x.fillRect(innerX, stY, 6, stH);
      x.strokeStyle = uStrike > 0.1 ? 'rgba(229, 72, 77, 0.65)' : 'rgba(140, 160, 185, 0.32)';
      x.lineWidth = 1.4;
      x.strokeRect(innerX, stY, innerW, stH);

      // Left badge
      x.fillStyle = 'rgba(229, 72, 77, 0.22)';
      x.fillRect(innerX + 18, stY + 18, 176, 36);
      f.tx(x, 'AI 最不吃虚词', innerX + 106, stY + 36, {
        size: 20, weight: 800, font: SANS, color: '#ff8a8f',
      });

      if (uSlogan > 0) {
        f.tx(x, '「我们专注生产五金二十年」', CX + 28, stY + 36, {
          size: 30, weight: 800, font: SERIF, color: '#e6edf5', a: uSlogan * (1 - 0.30 * uStrike),
        });
        if (uStrike > 0) {
          drawHandStrike(x, CX - 166, CX + 224, stY + 36, uStrike, a * uS1);
          f.mono(x, '✕ 虚词口号', innerX + innerW - 18, stY + 36, {
            size: 16, weight: 800, color: '#ff7a80', align: 'right', a: uStrike,
          });
        }
      }
      x.restore();
    }

    // 2x2 Specific Spec Cards (strictly speech-synced: 55.35, 56.75, 58.30, 60.45)
    const specs = [
      { num: '01', cn: '具体材质', en: 'Materials', desc: '写清 304/316 不锈钢、铝合金等具体材质' },
      { num: '02', cn: '公差精度', en: 'Tolerance', desc: '公差能控到多少（如 ±0.02mm 实测能力）' },
      { num: '03', cn: '目标市场认证', en: 'Certifications', desc: '明确列出 ISO / CE / UL / RoHS 等认证' },
      { num: '04', cn: '适用客户场景', en: 'Use Cases', desc: '讲透最适合哪类行业、工况与采购场景' },
    ];
    const gTop = stY + stH + 14, gGapX = 16, gGapY = 12;
    const cW = (innerW - gGapX) / 2; // 434
    const cH = 92;

    specs.forEach((sp, idx) => {
      const u = easeOutBack(t, specAt[idx], specAt[idx] + 0.42);
      if (u <= 0) return;
      const col = idx % 2, row = Math.floor(idx / 2);
      const cx0 = innerX + col * (cW + gGapX);
      const cy0 = gTop + row * (cH + gGapY) + (1 - Math.min(1, u)) * 12;

      x.save();
      x.globalAlpha = a * uS1 * clamp01(u * 1.4);
      x.fillStyle = 'rgba(8, 22, 40, 0.95)';
      x.fillRect(cx0, cy0, cW, cH);
      x.fillStyle = CYAN;
      x.fillRect(cx0, cy0, 5, cH);
      x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
      x.lineWidth = 1.4;
      x.strokeRect(cx0, cy0, cW, cH);

      f.mono(x, sp.num, cx0 + 22, cy0 + 28, { size: 20, weight: 800, color: CYAN });
      f.tx(x, sp.cn, cx0 + 62, cy0 + 28, { size: 28, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.mono(x, sp.en, cx0 + cW - 16, cy0 + 28, { size: 14, weight: 600, color: '#8ac5f0', align: 'right' });
      f.tx(x, sp.desc, cx0 + 22, cy0 + 66, { size: 19, weight: 500, font: SANS, color: '#bdd0e3', align: 'left' });
      x.restore();
    });

    // Bottom Payoff Strip (62.37s)
    if (uPayoff > 0) {
      const py = top + height - 66, ph = 50;
      x.save();
      x.globalAlpha = a * uS1 * uPayoff;
      x.fillStyle = 'rgba(0, 145, 255, 0.20)';
      x.fillRect(innerX, py, innerW, ph);
      x.fillStyle = CYAN;
      x.fillRect(innerX, py, 6, ph);
      x.strokeStyle = 'rgba(56, 217, 245, 0.68)';
      x.lineWidth = 1.4;
      x.strokeRect(innerX, py, innerW, ph);
      f.tx(x, '写得越准，AI 匹配你的时候就越有把握', innerX + 24, py + ph / 2, {
        size: 25, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1,
      });
      f.mono(x, 'HIGHER AI MATCH CONFIDENCE', innerX + innerW - 20, py + ph / 2, {
        size: 15, weight: 700, color: CYAN, align: 'right',
      });
      x.restore();
    }
    x.restore();
  }

  // ==========================================================================
  // STEP 02 WORKSPACE (src 65.95s..87.00s): 本地 PDF / 微信 -> 公开可读网页与社媒
  // ==========================================================================
  if (activeStep === 2) {
    const uS2 = easeOut(t, s2At - 0.05, s2At + 0.35) * (1 - easeInOut(t, s3At - 0.25, s3At - 0.04));
    const uLock = easeOut(t, 66.85, 67.30);
    const uBlur = easeOut(t, 71.00, 71.45);
    const uCant = easeOutBack(t, 76.19, 76.62);
    const uPubHead = easeOut(t, 78.35, 78.75);
    const proofAt = [79.25, 80.05, 81.13, 82.10];
    const uWeb = easeOut(t, 82.95, 83.40);

    x.save();
    x.globalAlpha = a * uS2;

    f.tx(x, '本地 PDF / 微信 → 公开可读网页与社媒', innerX, wsY + 18, {
      size: 29, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 0.8,
    });
    f.mono(x, 'UNLOCK PUBLIC PROOF', innerX + innerW, wsY + 18, {
      size: 15, weight: 700, color: SKY, align: 'right',
    });

    // Row 1: Locked Local Drive vs Red AI Blind Spot (66.85s -> 76.19s)
    const r1Y = wsY + 46, r1H = 92;
    const lw = 486, rw = innerW - lw - 16;
    if (uLock > 0) {
      x.save();
      x.globalAlpha = a * uS2 * uLock;
      x.fillStyle = 'rgba(26, 18, 24, 0.92)';
      x.fillRect(innerX, r1Y, lw, r1H);
      x.fillStyle = AMBER;
      x.fillRect(innerX, r1Y, 5, r1H);
      x.strokeStyle = 'rgba(255, 191, 71, 0.45)';
      x.lineWidth = 1.4;
      x.strokeRect(innerX, r1Y, lw, r1H);

      f.mono(x, 'LOCKED OFFLINE · 资料被锁死', innerX + 20, r1Y + 21, { size: 14, weight: 700, color: AMBER });
      f.tx(x, '核心证据全锁在本地 PDF / 微信', innerX + 20, r1Y + 49, {
        size: 24, weight: 800, font: SANS, color: WHITE, align: 'left',
      });
      if (uBlur > 0) {
        f.tx(x, '好资料在业务员电脑 · 官网只有模糊厂房图', innerX + 20, r1Y + 75, {
          size: 17, weight: 600, font: SANS, color: '#d0b89a', align: 'left', a: uBlur,
        });
      }
      x.restore();
    }

    if (uCant > 0) {
      const rx = innerX + lw + 16;
      x.save();
      x.globalAlpha = a * uS2 * clamp01(uCant * 1.4);
      x.fillStyle = 'rgba(42, 10, 16, 0.96)';
      x.fillRect(rx, r1Y, rw, r1H);
      x.fillStyle = RED;
      x.fillRect(rx, r1Y, 6, r1H);
      x.strokeStyle = RED;
      x.lineWidth = 1.8;
      x.setLineDash([7, 4]);
      x.strokeRect(rx + 1, r1Y + 1, rw - 2, r1H - 2);
      x.setLineDash([]);

      f.mono(x, 'CRITICAL BLIND SPOT', rx + 20, r1Y + 22, { size: 14, weight: 800, color: '#ff8288' });
      f.tx(x, '✕ AI 读不到本地硬盘', rx + 20, r1Y + 52, {
        size: 26, weight: 900, font: SANS, color: '#ff969b', align: 'left',
      });
      f.mono(x, 'AI CANNOT READ LOCAL DRIVES', rx + 20, r1Y + 77, { size: 14, weight: 700, color: '#e6b2b5' });
      x.restore();
    }

    // Divider into 4 Public Proof Assets (78.35s)
    const divY = r1Y + r1H + 22;
    if (uPubHead > 0) {
      f.line(x, innerX, divY, innerX + 190, divY, 'rgba(79, 179, 255, 0.35)', 1.2, a * uS2 * uPubHead);
      f.line(x, innerX + innerW - 190, divY, innerX + innerW, divY, 'rgba(79, 179, 255, 0.35)', 1.2, a * uS2 * uPubHead);
      f.mono(x, '▼  把这 4 类证据搬上公开网页  ·  MAKE CRAWLABLE  ▼', CX, divY, {
        size: 16, weight: 700, color: SKY, align: 'center', a: a * uS2 * uPubHead,
      });
    }

    // 2x2 Public Asset Cards (79.25, 80.05, 81.13, 82.10)
    const assets = [
      { num: '01', cn: '常见问答 FAQ', en: 'Common Q&A' },
      { num: '02', cn: '产品选型逻辑', en: 'Product Selection Guide' },
      { num: '03', cn: '检测报告摘要', en: 'Test Report Summary' },
      { num: '04', cn: '真实客户案例', en: 'Real Case Studies' },
    ];
    const gTop = divY + 18, gGapX = 16, gGapY = 12;
    const cW = (innerW - gGapX) / 2; // 434
    const cH = 74;

    assets.forEach((as, idx) => {
      const u = easeOutBack(t, proofAt[idx], proofAt[idx] + 0.38);
      if (u <= 0) return;
      const col = idx % 2, row = Math.floor(idx / 2);
      const cx0 = innerX + col * (cW + gGapX);
      const cy0 = gTop + row * (cH + gGapY) + (1 - Math.min(1, u)) * 10;

      x.save();
      x.globalAlpha = a * uS2 * clamp01(u * 1.4);
      x.fillStyle = 'rgba(8, 24, 44, 0.95)';
      x.fillRect(cx0, cy0, cW, cH);
      x.fillStyle = CYAN;
      x.fillRect(cx0, cy0, 5, cH);
      x.strokeStyle = 'rgba(56, 217, 245, 0.56)';
      x.lineWidth = 1.4;
      x.strokeRect(cx0, cy0, cW, cH);

      f.mono(x, as.num, cx0 + 22, cy0 + cH / 2, { size: 22, weight: 800, color: CYAN });
      f.tx(x, as.cn, cx0 + 66, cy0 + 26, { size: 27, weight: 900, font: SANS, color: WHITE, align: 'left' });
      f.tx(x, as.en, cx0 + 66, cy0 + 54, { size: 16, weight: 600, font: EN_SANS, color: '#9ad4ff', align: 'left' });
      x.restore();
    });

    // Bottom Publish Bar (82.95s)
    if (uWeb > 0) {
      const py = top + height - 66, ph = 50;
      x.save();
      x.globalAlpha = a * uS2 * uWeb;
      x.fillStyle = 'rgba(0, 145, 255, 0.22)';
      x.fillRect(innerX, py, innerW, ph);
      x.fillStyle = CYAN;
      x.fillRect(innerX, py, 6, ph);
      x.strokeStyle = 'rgba(56, 217, 245, 0.72)';
      x.lineWidth = 1.5;
      x.strokeRect(innerX, py, innerW, ph);
      f.tx(x, '做成清晰可读的英文网页和社媒内容发出去', innerX + 24, py + ph / 2, {
        size: 25, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 0.8,
      });
      f.mono(x, 'PUBLIC ENGLISH WEB & SOCIAL', innerX + innerW - 20, py + ph / 2, {
        size: 14, weight: 700, color: CYAN, align: 'right',
      });
      x.restore();
    }
    x.restore();
  }

  // ==========================================================================
  // STEP 03 WORKSPACE (src 87.00s..103.85s): 全网身份口径保持一致
  // ==========================================================================
  if (activeStep === 3) {
    const uS3 = easeOut(t, s3At - 0.05, s3At + 0.35);
    const platAt = [91.35, 91.85, 92.37, 92.89];
    const fieldAt = [93.55, 94.71, 95.49, 95.95];
    const uAlign = easeOut(t, 96.45, 96.90);
    const uVerify = easeOut(t, 97.65, 98.10);
    const uReal = easeOutBack(t, 100.40, 100.85);
    const uShell = easeOut(t, 102.29, 102.70);

    x.save();
    x.globalAlpha = a * uS3;

    f.tx(x, '全网身份口径保持一致 · 多平台互证', innerX, wsY + 18, {
      size: 30, weight: 900, font: SANS, color: WHITE, align: 'left', ls: 1,
    });
    f.mono(x, 'CROSS-PLATFORM IDENTITY', innerX + innerW, wsY + 18, {
      size: 15, weight: 700, color: SKY, align: 'right',
    });

    // Row 1: 4 Platform Cards (91.35, 91.85, 92.37, 92.89)
    const plats = [
      { num: '01', name: '独立官网', en: 'Website' },
      { num: '02', name: 'LinkedIn', en: 'Company Page' },
      { num: '03', name: 'YouTube', en: 'Factory Video' },
      { num: '04', name: 'TikTok', en: 'Brand Feed' },
    ];
    const pY = wsY + 46, pH = 88, pGap = 14;
    const pW = (innerW - pGap * 3) / 4; // 210.5

    plats.forEach((pl, idx) => {
      const u = easeOutBack(t, platAt[idx], platAt[idx] + 0.36);
      if (u <= 0) return;
      const px0 = innerX + idx * (pW + pGap);
      const lift = (1 - Math.min(1, u)) * 10;

      x.save();
      x.globalAlpha = a * uS3 * clamp01(u * 1.4);
      x.fillStyle = 'rgba(8, 23, 42, 0.95)';
      x.fillRect(px0, pY + lift, pW, pH);
      x.fillStyle = CYAN;
      x.fillRect(px0, pY + lift, pW, 4);
      x.strokeStyle = 'rgba(79, 179, 255, 0.62)';
      x.lineWidth = 1.4;
      x.strokeRect(px0, pY + lift, pW, pH);

      f.mono(x, `CHANNEL ${pl.num}`, px0 + pW / 2, pY + lift + 22, { size: 13, weight: 700, color: SKY, align: 'center' });
      f.tx(x, pl.name, px0 + pW / 2, pY + lift + 50, { size: 26, weight: 900, font: SANS, color: WHITE });
      f.mono(x, pl.en, px0 + pW / 2, pY + lift + 73, { size: 14, weight: 600, color: '#90bfe6', align: 'center' });

      // Connector line down to alignment box
      if (t >= 93.55) {
        const cxMid = px0 + pW / 2;
        f.line(x, cxMid, pY + pH, cxMid, pY + pH + 20, 'rgba(56, 217, 245, 0.65)', 2, a * uS3 * easeOut(t, 93.55, 93.90));
      }
      x.restore();
    });

    // Row 2: 4 Unified Identity Fields (93.55, 94.71, 95.49, 95.95)
    const uAnyField = easeOut(t, fieldAt[0], fieldAt[0] + 0.35);
    const fY = pY + pH + 20, fH = 104;
    if (uAnyField > 0) {
      x.save();
      x.globalAlpha = a * uS3 * uAnyField;
      x.fillStyle = 'rgba(10, 20, 34, 0.94)';
      x.fillRect(innerX, fY, innerW, fH);
      x.strokeStyle = uAlign > 0.1 ? 'rgba(56, 217, 245, 0.72)' : 'rgba(79, 179, 255, 0.42)';
      x.lineWidth = 1.5;
      x.strokeRect(innerX, fY, innerW, fH);

      f.mono(x, '四端必须对得上号的 4 项核心信息  ·  4 CONSISTENT FIELDS', innerX + 20, fY + 24, {
        size: 15, weight: 700, color: '#9ed2ff',
      });
      if (uAlign > 0) {
        f.mono(x, '✓ 对得上号 · ALIGNED', innerX + innerW - 20, fY + 24, {
          size: 15, weight: 800, color: GREEN, align: 'right', a: uAlign,
        });
      }

      const fields = ['公司英文名', '主营产品', '品牌定位', '联系方式'];
      const chipGap = 14, chipW = (innerW - 40 - chipGap * 3) / 4; // 200.5
      fields.forEach((lbl, idx) => {
        const uF = easeOutBack(t, fieldAt[idx], fieldAt[idx] + 0.32);
        if (uF <= 0) return;
        const fx0 = innerX + 20 + idx * (chipW + chipGap);
        x.save();
        x.globalAlpha = a * uS3 * clamp01(uF * 1.4);
        x.fillStyle = 'rgba(0, 145, 255, 0.20)';
        x.fillRect(fx0, fY + 46, chipW, 44);
        x.strokeStyle = 'rgba(79, 179, 255, 0.68)';
        x.lineWidth = 1.3;
        x.strokeRect(fx0, fY + 46, chipW, 44);
        f.tx(x, `✓ ${lbl}`, fx0 + chipW / 2, fY + 68, {
          size: 23, weight: 800, font: SANS, color: WHITE,
        });
        x.restore();
      });
      x.restore();
    }

    // Row 3: Cross-Platform Proof Verdict (97.65s -> 100.40s -> 102.29s)
    const vY = fY + fH + 16, vH = 112;
    if (uVerify > 0) {
      const realW = 576, shellW = innerW - realW - 16;
      x.save();
      x.globalAlpha = a * uS3 * uVerify;
      x.fillStyle = 'rgba(6, 26, 48, 0.96)';
      x.fillRect(innerX, vY, realW, vH);
      x.fillStyle = CYAN;
      x.fillRect(innerX, vY, 6, vH);
      x.strokeStyle = 'rgba(56, 217, 245, 0.80)';
      x.lineWidth = 1.8;
      x.strokeRect(innerX, vY, realW, vH);

      f.mono(x, '多平台互相印证  ·  AI VERIFICATION RESULT', innerX + 22, vY + 25, {
        size: 15, weight: 700, color: SKY,
      });
      if (uReal > 0) {
        f.tx(x, '✓', innerX + 34, vY + 64, {
          size: 32, weight: 900, font: SANS, color: CYAN, a: clamp01(uReal * 1.4),
        });
        f.tx(x, '真实活跃的源头工厂', innerX + 64, vY + 64, {
          size: 36, weight: 900, font: SERIF, color: WHITE, align: 'left', ls: 2,
          shadow: 'rgba(0, 145, 255, 0.55)', blur: 16, a: clamp01(uReal * 1.4),
        });
        f.mono(x, 'VERIFIED ACTIVE OEM MANUFACTURER', innerX + 22, vY + 95, {
          size: 15, weight: 700, color: CYAN, a: clamp01(uReal * 1.4),
        });
      }
      x.restore();

      if (uShell > 0) {
        const sx = innerX + realW + 16;
        x.save();
        x.globalAlpha = a * uS3 * uShell;
        x.fillStyle = 'rgba(34, 11, 16, 0.94)';
        x.fillRect(sx, vY, shellW, vH);
        x.fillStyle = RED;
        x.fillRect(sx, vY, 5, vH);
        x.strokeStyle = 'rgba(229, 72, 77, 0.60)';
        x.lineWidth = 1.5;
        x.strokeRect(sx, vY, shellW, vH);

        f.mono(x, 'NOT FLAGGED AS', sx + shellW / 2, vY + 26, {
          size: 14, weight: 700, color: '#ff8a8f', align: 'center',
        });
        f.tx(x, '✕ 不是皮包公司', sx + shellW / 2, vY + 64, {
          size: 28, weight: 900, font: SANS, color: '#ff9ea3',
        });
        f.mono(x, 'NOT A SHELL COMPANY', sx + shellW / 2, vY + 95, {
          size: 14, weight: 600, color: '#d89fa2', align: 'center',
        });
        x.restore();
      }
    }
    x.restore();
  }

  x.restore();
}

// ============================================================================
// 3. ACT 3 (src 103.85s..119.65s): Golden Summary + Comments CTA Card
//    Phase 1 (103.85..112.15): 讨好 AI = 讨好海外买家 -> 把事实讲清楚，让人和机器一眼看懂你
//    Phase 2 (112.15..119.65): Summary reminder + 评论区打「自查」· 领《海外买家查厂自查表》
// ============================================================================
export function closingSummaryCtaCard(f, x, t, {
  at = 103.90,
  logicAt = 104.25,
  factAt = 107.57,
  glanceAt = 108.87,
  ctaAt = 112.15,
  docAt = 114.27,
  stepsAt = 117.29,
  outAt = 119.65,
  top = 264,
} = {}) {
  const uIn = easeOut(t, at, at + 0.38);
  const uOut = 1 - easeInOut(t, outAt - 0.25, outAt);
  const a = uIn * uOut;
  if (a <= 0) return;

  const uP1Out = 1 - easeInOut(t, ctaAt - 0.24, ctaAt + 0.04);
  const uP2In = easeOut(t, ctaAt, ctaAt + 0.36);

  const height = 456 + 14 * uP2In; // 456 -> 470 (y=264..734, plenty of headroom above portrait!)

  x.save();
  x.globalAlpha = a;

  x.fillStyle = 'rgba(6, 12, 22, 0.95)';
  x.fillRect(X0, top, W_GRID, height);

  const rg = x.createRadialGradient(CX, top + 240, 20, CX, top + 240, 440);
  rg.addColorStop(0, 'rgba(0, 150, 255, 0.20)');
  rg.addColorStop(1, 'rgba(0, 145, 255, 0)');
  x.fillStyle = rg;
  x.fillRect(X0, top, W_GRID, height);

  x.fillStyle = CYAN;
  x.fillRect(X0, top, W_GRID, 5);
  x.strokeStyle = 'rgba(79, 179, 255, 0.55)';
  x.lineWidth = 1.6;
  x.strokeRect(X0 + 0.75, top + 0.75, W_GRID - 1.5, height - 1.5);
  f.brackets(x, X0, top, W_GRID, height, CYAN, 0.92, 20);

  // ---------- PHASE 1: Core Takeaway Summary (103.90s..112.15s) ----------
  if (uP1Out > 0.01) {
    const uLogic = easeOut(t, logicAt, logicAt + 0.42);
    const uFact = easeOutBack(t, factAt, factAt + 0.46);
    const uGlance = easeOutBack(t, glanceAt, glanceAt + 0.48);

    x.save();
    x.globalAlpha = a * uP1Out;

    f.mono(x, '[ CORE TAKEAWAY  ·  底层逻辑 ]', CX, top + 44, {
      size: 20, weight: 700, color: SKY, align: 'center', ls: 2,
    });

    if (uLogic > 0) {
      x.save();
      x.globalAlpha = a * uP1Out * uLogic;
      const ly = top + 86, lh = 86;
      x.fillStyle = 'rgba(14, 28, 46, 0.92)';
      x.fillRect(X0 + 44, ly, W_GRID - 88, lh);
      x.fillStyle = SKY;
      x.fillRect(X0 + 44, ly, 5, lh);
      x.strokeStyle = 'rgba(79, 179, 255, 0.40)';
      x.lineWidth = 1.2;
      x.strokeRect(X0 + 44, ly, W_GRID - 88, lh);

      f.tx(x, '讨好 AI 的逻辑   ≡   讨好海外买家的逻辑', CX, ly + 31, {
        size: 31, weight: 800, font: SANS, color: '#dce8f5', ls: 1,
      });
      f.mono(x, 'WINNING AI RECOMMENDATIONS  =  WINNING OVERSEAS BUYERS', CX, ly + 64, {
        size: 15, weight: 600, color: '#8db4d8', align: 'center',
      });
      x.restore();
    }

    if (uFact > 0) {
      x.save();
      const sc = 0.92 + 0.08 * Math.min(1.04, uFact);
      x.translate(CX, top + 258);
      x.scale(sc, sc);
      x.globalAlpha = a * uP1Out * clamp01(uFact * 1.4);
      f.line(x, -340, -56, 340, -56, 'rgba(56, 217, 245, 0.42)', 1.3);
      f.tx(x, '把事实讲清楚', 0, -4, {
        size: 62, weight: 900, font: SERIF, color: WHITE, ls: 5,
        shadow: 'rgba(0, 145, 255, 0.45)', blur: 18,
      });
      x.restore();
    }

    if (uGlance > 0) {
      x.save();
      const sc = 0.92 + 0.08 * Math.min(1.04, uGlance);
      x.translate(CX, top + 344);
      x.scale(sc, sc);
      x.globalAlpha = a * uP1Out * clamp01(uGlance * 1.4);
      f.tx(x, '让人和机器一眼看懂你', 0, 0, {
        size: 54, weight: 900, font: SERIF, color: CYAN, ls: 3,
        shadow: 'rgba(56, 217, 245, 0.72)', blur: 24,
      });
      f.mono(x, 'CLEAR TO BOTH HUMANS AND MACHINES AT A GLANCE', 0, 56, {
        size: 17, weight: 700, color: '#a8dcff', align: 'center', ls: 1,
      });
      x.restore();
    }
    x.restore();
  }

  // ---------- PHASE 2: Summary Reminder + Comments CTA (112.15s..119.65s) ----------
  if (uP2In > 0.01) {
    const uPill = easeOutBack(t, ctaAt + 0.15, ctaAt + 0.58);
    const uDoc = easeOut(t, docAt, docAt + 0.42);
    const uSteps = easeOut(t, stepsAt, stepsAt + 0.45);

    x.save();
    x.globalAlpha = a * uP2In;

    // Top Core Principle Strip
    x.fillStyle = 'rgba(0, 145, 255, 0.14)';
    x.fillRect(X0 + 36, top + 24, W_GRID - 72, 48);
    x.strokeStyle = 'rgba(79, 179, 255, 0.36)';
    x.lineWidth = 1.2;
    x.strokeRect(X0 + 36, top + 24, W_GRID - 72, 48);
    f.tx(x, '把事实讲清楚 · 让人和机器一眼看懂你', CX, top + 48, {
      size: 25, weight: 800, font: SANS, color: '#cfe8ff', ls: 1.5,
    });

    f.mono(x, 'COMMENTS CTA  ·  评论区免费领取', CX, top + 102, {
      size: 18, weight: 700, color: SKY, align: 'center', ls: 2,
    });

    // Glowing Blue Pill: 评论区打「自查」
    x.save();
    x.translate(CX, top + 174);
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

    // Checklist Title (114.27s)
    if (uDoc > 0) {
      f.tx(x, '领《海外买家查厂自查表》', CX, top + 266, {
        size: 42, weight: 900, font: SANS, color: CYAN, ls: 2, a: uDoc,
      });
    }

    // 3-Step Checklist Reminder (117.29s)
    if (uSteps > 0) {
      f.line(x, X0 + 72, top + 306, X0 + W_GRID - 72, top + 306, 'rgba(79, 179, 255, 0.35)', 1.2, uSteps);
      f.tx(x, '对照改完这三步就 OK 了', CX, top + 340, {
        size: 26, weight: 800, font: SANS, color: WHITE, ls: 1.5, a: uSteps,
      });

      const tags = ['✓ 01 规格与场景', '✓ 02 公开网页社媒', '✓ 03 全网口径一致'];
      const tGap = 16, tW = (W_GRID - 104 - tGap * 2) / 3;
      tags.forEach((tg, i) => {
        const tx0 = X0 + 52 + i * (tW + tGap);
        x.save();
        x.globalAlpha = a * uP2In * uSteps;
        x.fillStyle = 'rgba(10, 26, 46, 0.92)';
        x.fillRect(tx0, top + 368, tW, 42);
        x.strokeStyle = 'rgba(56, 217, 245, 0.55)';
        x.lineWidth = 1.2;
        x.strokeRect(tx0, top + 368, tW, 42);
        f.tx(x, tg, tx0 + tW / 2, top + 389, { size: 20, weight: 700, font: SANS, color: '#bfe6ff' });
        x.restore();
      });

      f.mono(x, 'COMMENT "自查" FOR THE OVERSEAS BUYER AUDIT CHECKLIST', CX, top + 438, {
        size: 16, weight: 600, color: '#90aec9', align: 'center', a: uSteps,
      });
    }
    x.restore();
  }

  x.restore();
}
