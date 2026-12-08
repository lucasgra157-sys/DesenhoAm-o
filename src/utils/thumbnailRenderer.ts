import { DrawingProject } from '../types/drawing';
import { CANVAS_FONT, CompiledDrawing, compileDrawing } from './canvasRenderer';

export type ThumbnailLayout = 'destaque' | 'antes_depois' | 'passos';

export interface ThumbnailThemePreset {
  id: string;
  name: string;
  bgCenter: string;
  bgEdge: string;
  rayColor: string;
  headlineFill: string;
  headlineStroke: string;
  badgeBg: string;
  badgeText: string;
  accentColor: string;
}

export const THUMBNAIL_THEMES: ThumbnailThemePreset[] = [
  {
    id: 'sol',
    name: 'Sol Explosivo',
    bgCenter: '#fef08a',
    bgEdge: '#f97316',
    rayColor: 'rgba(255, 255, 255, 0.28)',
    headlineFill: '#ffffff',
    headlineStroke: '#1e293b',
    badgeBg: '#ef4444',
    badgeText: '#ffffff',
    accentColor: '#38bdf8',
  },
  {
    id: 'oceano',
    name: 'Oceano Pop',
    bgCenter: '#7dd3fc',
    bgEdge: '#0284c7',
    rayColor: 'rgba(255, 255, 255, 0.24)',
    headlineFill: '#fde047',
    headlineStroke: '#0f172a',
    badgeBg: '#f97316',
    badgeText: '#ffffff',
    accentColor: '#ffffff',
  },
  {
    id: 'morango',
    name: 'Morango Doce',
    bgCenter: '#fbcfe8',
    bgEdge: '#e11d48',
    rayColor: 'rgba(255, 255, 255, 0.26)',
    headlineFill: '#fef08a',
    headlineStroke: '#4c0519',
    badgeBg: '#0ea5e9',
    badgeText: '#ffffff',
    accentColor: '#ffffff',
  },
  {
    id: 'floresta',
    name: 'Verde Alegre',
    bgCenter: '#bbf7d0',
    bgEdge: '#16a34a',
    rayColor: 'rgba(255, 255, 255, 0.25)',
    headlineFill: '#fef08a',
    headlineStroke: '#052e16',
    badgeBg: '#f97316',
    badgeText: '#ffffff',
    accentColor: '#ffffff',
  },
  {
    id: 'espaco',
    name: 'Galáxia Kids',
    bgCenter: '#a5b4fc',
    bgEdge: '#4338ca',
    rayColor: 'rgba(255, 255, 255, 0.2)',
    headlineFill: '#fde047',
    headlineStroke: '#1e1b4b',
    badgeBg: '#ec4899',
    badgeText: '#ffffff',
    accentColor: '#38bdf8',
  },
  {
    id: 'arcoiris',
    name: 'Doce Pastel',
    bgCenter: '#fef9c3',
    bgEdge: '#ec4899',
    rayColor: 'rgba(255, 255, 255, 0.3)',
    headlineFill: '#ffffff',
    headlineStroke: '#500724',
    badgeBg: '#7c3aed',
    badgeText: '#ffffff',
    accentColor: '#fde047',
  },
];

export interface ThumbnailConfig {
  layout: ThumbnailLayout;
  themeId: string;
  headline: string;
  badgeText: string;
  channelHandle: string;
  showRays: boolean;
  showStickerBorder: boolean;
  showSparkles: boolean;
  showHandle: boolean;
}

function roundRectPath(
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

function drawSunburst(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  rayCount: number,
  color: string
): void {
  ctx.save();
  ctx.fillStyle = color;
  const step = (Math.PI * 2) / rayCount;
  for (let i = 0; i < rayCount; i += 2) {
    const a0 = i * step;
    const a1 = a0 + step;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a0) * radius, cy + Math.sin(a0) * radius);
    ctx.lineTo(cx + Math.cos(a1) * radius, cy + Math.sin(a1) * radius);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = Math.max(2, size * 0.12);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(0, 0, size, 0);
  ctx.quadraticCurveTo(0, 0, 0, size);
  ctx.quadraticCurveTo(0, 0, -size, 0);
  ctx.quadraticCurveTo(0, 0, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCharacter(
  ctx: CanvasRenderingContext2D,
  compiled: CompiledDrawing,
  x: number,
  y: number,
  scale: number,
  options: {
    maxStep?: number;
    sketchOnly?: boolean;
    stickerBorder?: boolean;
  } = {}
): void {
  const { project, elements } = compiled;
  const [cx, cy] = project.center ?? [210, 258];
  const maxStep = options.maxStep ?? 6;
  const sketchOnly = options.sketchOnly ?? false;
  const stickerBorder = options.stickerBorder ?? false;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);

  // White die-cut sticker outline behind character
  if (stickerBorder && !sketchOnly) {
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.36)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 22;
    elements.forEach((el) => {
      if (el.step > maxStep) return;
      ctx.stroke(el.path2d);
      if (el.kind === 'fill') {
        ctx.fill(el.path2d);
      }
    });
    ctx.restore();
  }

  // Actual artwork
  elements.forEach((el) => {
    if (el.step > maxStep) return;
    if (sketchOnly && el.kind === 'fill') return;

    ctx.save();
    if (el.kind === 'fill') {
      ctx.fillStyle = project.colorMap[el.styleKey] || '#111111';
      ctx.fill(el.path2d);
    } else {
      const st = project.strokeMap[el.styleKey] || { color: '#111111', width: 4.5, alpha: 1 };
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = sketchOnly ? '#64748b' : st.color;
      ctx.globalAlpha = sketchOnly ? 0.85 : st.alpha;
      ctx.lineWidth = st.width;
      if (sketchOnly) {
        ctx.setLineDash([8, 6]);
      }
      ctx.stroke(el.path2d);
    }
    ctx.restore();
  });

  ctx.restore();
}

function drawCurvedArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  fill: string,
  stroke: string
): void {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer stroke
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.lineWidth = 34;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  // Inner bright line
  ctx.lineWidth = 20;
  ctx.strokeStyle = fill;
  ctx.stroke();

  // Arrowhead angle
  const angle = Math.atan2(y2 - cy, x2 - cx);
  ctx.translate(x2, y2);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(24, 0);
  ctx.lineTo(-26, -28);
  ctx.lineTo(-16, 0);
  ctx.lineTo(-26, 28);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.lineWidth = 9;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.fill();
  ctx.restore();
}

function drawHeadlineBlock(
  ctx: CanvasRenderingContext2D,
  headline: string,
  badgeText: string,
  theme: ThumbnailThemePreset,
  x: number,
  y: number,
  maxWidth: number,
  align: CanvasTextAlign,
  tiltRad: number,
  fontSize: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tiltRad);
  ctx.textAlign = align;

  const text = headline.trim() || 'DESENHE FÁCIL!';
  ctx.font = `700 ${fontSize}px ${CANVAS_FONT}`;

  // Word wrap up to 3 lines
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  words.forEach((word) => {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  });
  if (current) lines.push(current);

  const lineHeight = fontSize * 1.1;

  lines.forEach((line, idx) => {
    const ly = idx * lineHeight;
    // Shadow layer
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillText(line, 6, ly + 10);
    ctx.restore();

    // Thick comic outline
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.round(fontSize * 0.24);
    ctx.strokeStyle = theme.headlineStroke;
    ctx.strokeText(line, 0, ly);

    // Bright fill
    ctx.fillStyle = theme.headlineFill;
    ctx.fillText(line, 0, ly);
  });

  // Badge Pill underneath headline
  if (badgeText.trim().length > 0) {
    const badge = badgeText.trim().toUpperCase();
    const badgeFontSize = Math.round(fontSize * 0.42);
    ctx.font = `700 ${badgeFontSize}px ${CANVAS_FONT}`;
    const bw = Math.min(maxWidth, ctx.measureText(badge).width + 64);
    const bh = badgeFontSize + 32;
    const bx = align === 'center' ? -bw / 2 : 0;
    const by = lines.length * lineHeight - fontSize * 0.35;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = theme.badgeBg;
    roundRectPath(ctx, bx, by, bw, bh, 22);
    ctx.fill();
    ctx.restore();

    ctx.lineWidth = 6;
    ctx.strokeStyle = '#ffffff';
    roundRectPath(ctx, bx, by, bw, bh, 22);
    ctx.stroke();

    ctx.fillStyle = theme.badgeText;
    ctx.textAlign = 'center';
    ctx.fillText(badge, bx + bw / 2, by + bh * 0.68, bw - 24);
  }

  ctx.restore();
}

export function renderThumbnailFrame(
  ctx: CanvasRenderingContext2D,
  project: DrawingProject,
  config: ThumbnailConfig
): void {
  const W = ctx.canvas.width; // Supports 1920x1080 or 1280x720 via scale
  const H = ctx.canvas.height;
  const scaleFactor = W / 1920;

  const theme =
    THUMBNAIL_THEMES.find((t) => t.id === config.themeId) || THUMBNAIL_THEMES[0];
  const compiled = compileDrawing(project);

  ctx.save();
  ctx.scale(scaleFactor, scaleFactor);

  // 1. Vibrant radial gradient background in virtual 1920x1080 space
  const rayCenterX = config.layout === 'destaque' ? 1320 : 960;
  const rayCenterY = 540;
  const grad = ctx.createRadialGradient(rayCenterX, rayCenterY, 80, rayCenterX, rayCenterY, 1300);
  grad.addColorStop(0, theme.bgCenter);
  grad.addColorStop(1, theme.bgEdge);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1920, 1080);

  // 2. Comic Sunburst Rays
  if (config.showRays) {
    drawSunburst(ctx, rayCenterX, rayCenterY, 2200, 24, theme.rayColor);
  }

  // Subtle white frame border for pop
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 1902, 1062);
  ctx.restore();

  // 3. Layout Rendering
  if (config.layout === 'destaque') {
    // Giant Sticker Character on the right
    drawCharacter(ctx, compiled, 1360, 560, 2.75, {
      stickerBorder: config.showStickerBorder,
    });

    // Huge Bold Headline + Badge on the left
    drawHeadlineBlock(
      ctx,
      config.headline,
      config.badgeText,
      theme,
      110,
      360,
      800,
      'left',
      -0.05,
      116
    );
  } else if (config.layout === 'antes_depois') {
    // Top Bold Headline
    drawHeadlineBlock(
      ctx,
      config.headline,
      config.badgeText,
      theme,
      960,
      155,
      1650,
      'center',
      -0.015,
      96
    );

    // Left Sketchpad Card (Uncolored Step 2/3)
    ctx.save();
    ctx.translate(470, 665);
    ctx.rotate(-0.045);
    ctx.shadowColor = 'rgba(0,0,0,0.32)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#ffffff';
    roundRectPath(ctx, -310, -250, 620, 500, 38);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(470, 665);
    ctx.rotate(-0.045);
    ctx.lineWidth = 10;
    ctx.strokeStyle = theme.headlineStroke;
    roundRectPath(ctx, -310, -250, 620, 500, 38);
    ctx.stroke();

    // Small "PASSO 1" tag on sketchpad
    ctx.fillStyle = '#e2e8f0';
    roundRectPath(ctx, -270, -220, 175, 52, 16);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.font = `700 28px ${CANVAS_FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('RASCUNHO', -182, -184);

    drawCharacter(ctx, compiled, 0, 25, 1.55, {
      maxStep: 3,
      sketchOnly: true,
    });
    ctx.restore();

    // Right Finished Sticker Character
    drawCharacter(ctx, compiled, 1440, 650, 2.35, {
      stickerBorder: config.showStickerBorder,
    });

    // Big Curved Arrow between Sketchpad and Final Drawing
    drawCurvedArrow(
      ctx,
      800,
      680,
      960,
      540,
      1115,
      655,
      '#fde047',
      '#1e293b'
    );
  } else {
    // 'passos': Big Center-Right Character + Top Headline + 3 Progression Circles on Left
    drawHeadlineBlock(
      ctx,
      config.headline,
      config.badgeText,
      theme,
      960,
      150,
      1650,
      'center',
      0,
      96
    );

    const stepNums = [1, 3, 6];
    stepNums.forEach((stepN, idx) => {
      const cy = 445 + idx * 215;
      const cx = 330;

      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.28)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.lineWidth = 8;
      ctx.strokeStyle = theme.headlineStroke;
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.stroke();

      drawCharacter(ctx, compiled, cx, cy + 4, 0.48, { maxStep: stepN });

      // Step number bubble
      ctx.fillStyle = theme.badgeBg;
      ctx.beginPath();
      ctx.arc(cx - 72, cy - 66, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = `700 30px ${CANVAS_FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(String(stepN), cx - 72, cy - 55);
      ctx.restore();
    });

    drawCurvedArrow(ctx, 465, 660, 620, 560, 790, 650, '#fde047', '#1e293b');

    drawCharacter(ctx, compiled, 1340, 650, 2.45, {
      stickerBorder: config.showStickerBorder,
    });
  }

  // 4. Sparkles & Stars
  if (config.showSparkles) {
    const sparklePoints: Array<[number, number, number]> =
      config.layout === 'destaque'
        ? [
            [930, 180, 42],
            [1760, 200, 48],
            [1790, 860, 38],
            [860, 910, 34],
            [1020, 560, 28],
          ]
        : [
            [140, 170, 38],
            [1780, 180, 42],
            [1790, 920, 36],
            [130, 930, 34],
          ];
    sparklePoints.forEach(([sx, sy, sz], i) => {
      drawSparkle(ctx, sx, sy, sz, i % 2 === 0 ? '#ffffff' : '#fde047');
    });
  }

  // 5. Optional Channel Watermark Badge
  if (config.showHandle && config.channelHandle.trim().length > 0) {
    const handle = config.channelHandle.trim();
    ctx.save();
    ctx.font = `700 32px ${CANVAS_FONT}`;
    const tw = ctx.measureText(handle).width;
    const pw = Math.min(460, tw + 56);
    const px = 1860 - pw;
    const py = 975;

    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    roundRectPath(ctx, px, py, pw, 64, 32);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = theme.headlineStroke;
    ctx.stroke();

    ctx.fillStyle = theme.headlineStroke;
    ctx.textAlign = 'center';
    ctx.fillText(handle, px + pw / 2, py + 43, pw - 28);
    ctx.restore();
  }

  ctx.restore();
  // Ensure clean dimensions check is unused-free
  void H;
}
