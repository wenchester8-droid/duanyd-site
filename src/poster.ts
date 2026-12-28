import { COPY, getLangMeta, type Lang } from './content';

export function downloadProtestPoster(lang: Lang, clicks: number, roast: string): void {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const t = COPY[lang];
  const isRtl = getLangMeta(lang).dir === 'rtl';

  // Obsidian backdrop
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, width, height);

  // Subtle brutalist grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Top red bar
  ctx.fillStyle = '#ff3b30';
  ctx.fillRect(0, 0, width, 10);

  // Header metadata
  ctx.fillStyle = '#a1a1aa';
  ctx.font = '700 20px Menlo, Monaco, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('DUANYD.COM // GLOBAL PROTEST', 64, 72);

  ctx.fillStyle = '#ff3b30';
  ctx.textAlign = 'right';
  ctx.fillText(t.posterCountFmt(clicks.toLocaleString()), width - 64, 72);
  ctx.textAlign = 'left';

  // Divider line
  ctx.strokeStyle = '#27272a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 96);
  ctx.lineTo(width - 64, 96);
  ctx.stroke();

  // Giant display headline
  ctx.font = '900 102px "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = '#f5f5f4';
  ctx.fillText('FUCK ', 64, 224);
  const fuckW = ctx.measureText('FUCK ').width;
  ctx.fillStyle = '#d97757';
  ctx.fillText('ANTHROPIC.', 64 + fuckW, 224);

  ctx.fillStyle = '#f5f5f4';
  ctx.fillText('FUCK ', 64, 336);
  ctx.fillStyle = '#ff3b30';
  ctx.fillText('DARIO.', 64 + fuckW, 336);

  // Roast quote box
  ctx.fillStyle = '#141417';
  ctx.strokeStyle = '#3f2219';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(64, 388, width - 128, 128, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fca5a5';
  ctx.font = '600 25px "PingFang SC", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = isRtl ? 'right' : 'left';
  wrapCanvasText(ctx, roast, isRtl ? width - 92 : 92, 440, width - 184, 38);

  // Footer
  ctx.fillStyle = '#71717a';
  ctx.font = '600 19px "PingFang SC", "Helvetica Neue", Menlo, monospace';
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.fillText(t.posterFooter, isRtl ? width - 64 : 64, 574);

  const link = document.createElement('a');
  link.download = `fuck-anthropic-dario-${lang}-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): void {
  const hasSpaces = text.includes(' ');
  const tokens = hasSpaces ? text.split(/(\s+)/) : Array.from(text);
  let line = '';
  let currY = y;
  let lineCount = 0;

  for (const tok of tokens) {
    const testLine = line + tok;
    if (ctx.measureText(testLine).width > maxWidth && line.trim().length > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = tok.trimStart();
      currY += lineHeight;
      lineCount += 1;
      if (lineCount >= 2) break;
    } else {
      line = testLine;
    }
  }
  if (lineCount < 2 && line.trim()) {
    ctx.fillText(line.trim(), x, currY);
  }
}
