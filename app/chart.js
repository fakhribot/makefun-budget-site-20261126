// The six-month trend chart, drawn on a canvas with no chart library: two
// bars per month, income beside spending, with value labels on top.

import { moneyShort } from './format.js';

const INCOME_COLOR = '#5b7a4a';
const SPENT_COLOR = '#c46a3d';

export function drawTrend(canvas, history) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const padL = 8;
  const padR = 8;
  const padT = 30;
  const padB = 28;
  ctx.clearRect(0, 0, W, H);

  const max = Math.max(...history.map((h) => Math.max(h.income, h.spent))) * 1.08;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const groupW = plotW / history.length;
  const barW = Math.min(34, (groupW - 26) / 2);

  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';

  history.forEach((h, i) => {
    const cx = padL + groupW * i + groupW / 2;
    const incomeH = (h.income / max) * plotH;
    const spentH = (h.spent / max) * plotH;
    const base = padT + plotH;

    ctx.fillStyle = INCOME_COLOR;
    ctx.fillRect(cx - barW - 3, base - incomeH, barW, incomeH);
    ctx.fillStyle = SPENT_COLOR;
    ctx.fillRect(cx + 3, base - spentH, barW, spentH);

    ctx.fillStyle = '#2e2a24';
    ctx.fillText(moneyShort(h.income), cx - barW / 2 - 3, base - incomeH - 7);
    ctx.fillText(moneyShort(h.spent), cx + barW / 2 + 3, base - spentH - 7);

    ctx.fillStyle = '#7a7264';
    ctx.fillText(h.month, cx, H - 8);
  });

  // Baseline.
  ctx.strokeStyle = '#e5dccb';
  ctx.beginPath();
  ctx.moveTo(padL, padT + plotH + 0.5);
  ctx.lineTo(W - padR, padT + plotH + 0.5);
  ctx.stroke();
}
