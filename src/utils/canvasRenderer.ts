import { DrawingElement, DrawingProject, StepNumber } from '../types/drawing';

export const CANVAS_WIDTH = 1920;
export const CANVAS_HEIGHT = 1080;
export const CANVAS_FONT = 'Fredoka, "Plus Jakarta Sans", sans-serif';

export interface CompiledElement extends DrawingElement {
  path2d: Path2D;
  length: number;
  startTime: number;
  animDuration: number;
}

export interface CompiledDrawing {
  project: DrawingProject;
  elements: CompiledElement[];
}

export interface RenderOptions {
  channelHandle?: string;
  customTitle?: string;
  showCelebration?: boolean;
}

const compiledCache = new Map<string, CompiledDrawing>();

const CONFETTI: Array<[number, number, number, string, boolean]> = Array.from(
  { length: 46 },
  (_, i) => [
    (i * 137) % 1020,
    (i * 53) % 700,
    0.6 + (i % 5) * 0.15,
    ['#ff7a9a', '#ffd23f', '#5ec8e5', '#8bd96b', '#c78bff'][i % 5],
    i % 2 === 1,
  ]
);

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function compileDrawing(project: DrawingProject): CompiledDrawing {
  const cached = compiledCache.get(project.id);
  if (cached) return cached;

  const svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');

  const stepCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  const phaseCounts = { detail: 0, paint: 0 };

  project.elements.forEach((el) => {
    if (el.step === 6 && el.phase) {
      phaseCounts[el.phase]++;
    } else {
      stepCounts[el.step]++;
    }
  });

  const stepIndex: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  const phaseIndex = { detail: 0, paint: 0 };

  const compiledElements: CompiledElement[] = project.elements.map((el) => {
    const path2d = new Path2D(el.d);
    svgPath.setAttribute('d', el.d);
    const length = svgPath.getTotalLength() || 1;

    let startTime = 0;
    let animDuration = 1.2;

    if (el.step === 6 && el.phase) {
      const [wStart, wEnd] = project.stepWindows[6];
      const mid = (wStart + wEnd) / 2; // 46..54 details, 54..62 paint
      const subStart = el.phase === 'detail' ? wStart : mid;
      const subEnd = el.phase === 'detail' ? mid : wEnd;
      const total = Math.max(1, phaseCounts[el.phase]);
      const idx = phaseIndex[el.phase]++;
      const slot = Math.max(0.4, (subEnd - subStart - 1.2) / total);
      startTime = subStart + 0.4 + idx * slot;
      animDuration = Math.min(Math.max(1.1, slot * 1.4), subEnd - startTime);
    } else {
      const [wStart, wEnd] = project.stepWindows[el.step];
      const total = Math.max(1, stepCounts[el.step]);
      const idx = stepIndex[el.step]++;
      const slot = (wEnd - wStart - 2) / total;
      startTime = wStart + 0.6 + idx * slot;
      animDuration = Math.min(Math.max(1.2, slot * 1.6), wEnd - startTime);
    }

    return {
      ...el,
      path2d,
      length,
      startTime,
      animDuration: Math.max(0.3, animDuration),
    };
  });

  const result: CompiledDrawing = { project, elements: compiledElements };
  compiledCache.set(project.id, result);
  return result;
}

function drawElement(
  ctx: CanvasRenderingContext2D,
  project: DrawingProject,
  el: CompiledElement,
  progress: number,
  alpha: number,
  strokeScale: number
): void {
  ctx.save();
  if (el.kind === 'fill') {
    const fill = project.colorMap[el.styleKey] || '#111111';
    ctx.globalAlpha = alpha * progress;
    ctx.fillStyle = fill;
    ctx.fill(el.path2d);
  } else if (progress > 0) {
    const stroke = project.strokeMap[el.styleKey] || { color: '#111111', width: 4, alpha: 1 };
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke.color;
    if (progress < 1) {
      ctx.setLineDash([el.length * progress, el.length * 3]);
    }
    ctx.globalAlpha = alpha * stroke.alpha;
    ctx.lineWidth = stroke.width * strokeScale;
    ctx.stroke(el.path2d);
  }
  ctx.restore();
}

function drawMiniPreview(
  ctx: CanvasRenderingContext2D,
  compiled: CompiledDrawing,
  stepMax: number,
  centerX: number,
  centerY: number,
  scale: number,
  alpha: number
): void {
  const [cx, cy] = compiled.project.center ?? [210, 258];
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);
  ctx.globalAlpha = alpha;
  compiled.elements.forEach((el) => {
    if (el.step > stepMax || (el.hideAtStep && stepMax >= el.hideAtStep)) return;
    drawElement(ctx, compiled.project, el, 1, 1, 1.7);
  });
  ctx.restore();
}

export function renderKidsFrame(
  ctx: CanvasRenderingContext2D,
  compiled: CompiledDrawing,
  t: number,
  options: RenderOptions = {}
): void {
  const { project, elements } = compiled;
  const { theme, stepWindows, stepLabels, captions, duration } = project;
  const celebrationStart = stepWindows[6][1]; // 62s
  const showCelebration = options.showCelebration ?? true;

  // 1. Background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  grad.addColorStop(0, theme.bgTop);
  grad.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle ambient bubbles/polka backdrop
  ctx.fillStyle = theme.bubbleColor;
  for (let i = 0; i < 60; i++) {
    ctx.beginPath();
    ctx.arc((i * 331) % CANVAS_WIDTH, (i * 197) % CANVAS_HEIGHT, 10 + (i % 4) * 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Main Title
  const titleText = options.customTitle?.trim() || project.title;
  ctx.textAlign = 'center';
  ctx.font = `700 76px ${CANVAS_FONT}`;
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#ffffff';
  ctx.lineJoin = 'round';
  ctx.strokeText(titleText, 960, 118);
  ctx.fillStyle = theme.titleColor;
  ctx.fillText(titleText, 960, 118);

  // Optional channel handle watermark
  if (options.channelHandle && options.channelHandle.trim().length > 0) {
    const handle = options.channelHandle.trim();
    ctx.save();
    ctx.font = `700 26px ${CANVAS_FONT}`;
    const textW = ctx.measureText(handle).width;
    const pillW = Math.min(360, textW + 44);
    const pillX = 1840 - pillW;
    const pillY = 48;
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    roundRect(ctx, pillX, pillY, pillW, 52, 26);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = theme.cardBorderActive;
    ctx.stroke();
    ctx.fillStyle = theme.inkColor;
    ctx.textAlign = 'center';
    ctx.fillText(handle, pillX + pillW / 2, pillY + 35, pillW - 24);
    ctx.restore();
  }

  // Determine active step (0..6)
  let currentStep = 0;
  for (let q = 1 as StepNumber; q <= 6; q = (q + 1) as StepNumber) {
    if (t >= stepWindows[q][0]) currentStep = q;
  }

  // 3. Left Drawing Stage Card (80, 160, 1020x780)
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.16)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = theme.boardFill;
  roundRect(ctx, 80, 160, 1020, 780, 36);
  ctx.fill();
  ctx.restore();

  // Drawing inside stage
  ctx.save();
  roundRect(ctx, 80, 160, 1020, 780, 36);
  ctx.clip();

  const bounce =
    showCelebration && t > celebrationStart
      ? 1 + 0.03 * Math.sin((t - celebrationStart) * 6)
      : 1;
  const baseScale = project.stageScale ?? 2.4;
  const scale = baseScale * bounce;
  const [cx, cy] = project.center ?? [210, 258];

  ctx.translate(590, 555);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);

  elements.forEach((el) => {
    const p = clamp01((t - el.startTime) / el.animDuration);
    if (p <= 0) return;
    let alpha = 1;
    if (el.hideAtStep && stepWindows[el.hideAtStep as StepNumber]) {
      const hideTime = stepWindows[el.hideAtStep as StepNumber][0];
      if (t > hideTime) alpha = 1 - clamp01((t - hideTime) / 1);
    }
    if (alpha <= 0) return;
    drawElement(ctx, project, el, p, alpha, 1);
  });
  ctx.restore();

  // 4. Right 6 Step-by-Step Guide Cards (1160..1840)
  for (let k = 1 as StepNumber; k <= 6; k = (k + 1) as StepNumber) {
    const y = 160 + (k - 1) * 133;
    const reached = currentStep >= k;
    const isActive = currentStep === k;

    ctx.save();
    ctx.globalAlpha = reached ? 1 : 0.45;
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, 1160, y, 680, 125, 26);
    ctx.fill();

    ctx.lineWidth = isActive ? 8 : 4;
    ctx.strokeStyle = isActive ? theme.cardBorderActive : theme.cardBorderIdle;
    ctx.setLineDash([16, 10]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Step circle badge
    ctx.fillStyle = theme.badgeFill;
    ctx.beginPath();
    ctx.arc(1224, y + 62, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.inkColor;
    ctx.textAlign = 'center';
    ctx.font = `700 40px ${CANVAS_FONT}`;
    ctx.fillText(String(k), 1224, y + 76);

    ctx.textAlign = 'left';
    ctx.font = `500 34px ${CANVAS_FONT}`;
    const [line1, line2] = stepLabels[k - 1] ?? ['', ''];
    ctx.fillText(line1, 1276, y + 55);
    ctx.fillText(line2, 1276, y + 98);
    ctx.restore();

    const miniAlpha = clamp01((t - stepWindows[k][1]) / 1);
    if (miniAlpha > 0) {
      drawMiniPreview(ctx, compiled, k, 1762, y + 62, 0.36, miniAlpha);
    }
  }

  // 5. Bottom Caption Box (80, 960, 1020x100)
  let activeCaption = captions[captions.length - 1];
  for (let i = 0; i < captions.length; i++) {
    if (t >= captions[i].start && t < captions[i].end) {
      activeCaption = captions[i];
      break;
    }
  }

  ctx.save();
  ctx.fillStyle = theme.captionFill;
  roundRect(ctx, 80, 960, 1020, 100, 28);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = theme.captionBorder;
  ctx.stroke();

  ctx.fillStyle = theme.inkColor;
  ctx.textAlign = 'center';
  ctx.font = `500 36px ${CANVAS_FONT}`;

  const words = activeCaption.text.split(' ');
  const lines: string[] = [];
  let currentLine = '';
  words.forEach((word) => {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(candidate).width > 950 && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = candidate;
    }
  });
  lines.push(currentLine);

  lines.forEach((line, idx) => {
    ctx.fillText(line, 590, (lines.length > 1 ? 1000 : 1024) + idx * 42);
  });
  ctx.restore();

  // 6. Celebration Confetti (62s..70s)
  if (showCelebration && t > celebrationStart && t <= duration) {
    ctx.save();
    ctx.textAlign = 'center';
    CONFETTI.forEach((item) => {
      const yy = ((item[1] + (t - celebrationStart) * (150 + item[2] * 120)) % 900) + 120;
      ctx.fillStyle = item[3];
      ctx.font = `700 ${Math.round(34 * item[2])}px ${CANVAS_FONT}`;
      ctx.fillText(item[4] ? '❤' : '★', item[0] + 90, yy);
    });
    ctx.restore();
  }
}
