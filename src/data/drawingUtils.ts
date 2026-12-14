import { CanvasTheme, DrawingProject, MusicMood, StepNumber } from '../types/drawing';

export function oval(cx: number, cy: number, rx: number, ry: number): string {
  return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
}

export function circle(cx: number, cy: number, r: number): string {
  return oval(cx, cy, r, r);
}

export function rectPath(x: number, y: number, w: number, h: number): string {
  return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
}

export function roundedRectPath(x: number, y: number, w: number, h: number, r: number): string {
  const rr = Math.min(r, w / 2, h / 2);
  return (
    `M${x + rr} ${y}` +
    `H${x + w - rr}` +
    `Q${x + w} ${y} ${x + w} ${y + rr}` +
    `V${y + h - rr}` +
    `Q${x + w} ${y + h} ${x + w - rr} ${y + h}` +
    `H${x + rr}` +
    `Q${x} ${y + h} ${x} ${y + h - rr}` +
    `V${y + rr}` +
    `Q${x} ${y} ${x + rr} ${y}Z`
  );
}

export function starPath(cx: number, cy: number, outerR: number, innerR: number, points = 5): string {
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const px = +(cx + Math.cos(angle) * r).toFixed(1);
    const py = +(cy + Math.sin(angle) * r).toFixed(1);
    coords.push(`${i === 0 ? 'M' : 'L'}${px} ${py}`);
  }
  return coords.join('') + 'Z';
}

export const DEFAULT_WINDOWS: Record<StepNumber, [number, number]> = {
  1: [5, 12],
  2: [12, 19],
  3: [19, 27],
  4: [27, 37],
  5: [37, 46],
  6: [46, 62],
};

export type ThemePresetKey =
  | 'sunny'
  | 'nature'
  | 'sky'
  | 'warm'
  | 'berry'
  | 'mint'
  | 'space';

export const THEME_PRESETS: Record<ThemePresetKey, CanvasTheme> = {
  sunny: {
    bgTop: '#fffbeb',
    bgBottom: '#fde68a',
    bubbleColor: '#ffffff85',
    titleColor: '#d97706',
    boardFill: '#fffdf7',
    cardBorderActive: '#fbbf24',
    cardBorderIdle: '#fde68a',
    badgeFill: '#fed7aa',
    inkColor: '#78350f',
    captionFill: '#fffbeb',
    captionBorder: '#fcd34d',
  },
  nature: {
    bgTop: '#f0fdf4',
    bgBottom: '#bbf7d0',
    bubbleColor: '#ffffff80',
    titleColor: '#15803d',
    boardFill: '#f9fffb',
    cardBorderActive: '#4ade80',
    cardBorderIdle: '#bbf7d0',
    badgeFill: '#fde68a',
    inkColor: '#14532d',
    captionFill: '#f0fdf4',
    captionBorder: '#86efac',
  },
  sky: {
    bgTop: '#eff6ff',
    bgBottom: '#bfdbfe',
    bubbleColor: '#ffffff80',
    titleColor: '#2563eb',
    boardFill: '#f8fbff',
    cardBorderActive: '#60a5fa',
    cardBorderIdle: '#bfdbfe',
    badgeFill: '#fde68a',
    inkColor: '#1e3a8a',
    captionFill: '#eff6ff',
    captionBorder: '#93c5fd',
  },
  warm: {
    bgTop: '#fff7ed',
    bgBottom: '#fed7aa',
    bubbleColor: '#ffffff85',
    titleColor: '#ea580c',
    boardFill: '#fffaf5',
    cardBorderActive: '#fb923c',
    cardBorderIdle: '#fed7aa',
    badgeFill: '#fef08a',
    inkColor: '#7c2d12',
    captionFill: '#fff7ed',
    captionBorder: '#fdba74',
  },
  berry: {
    bgTop: '#fdf2f8',
    bgBottom: '#fbcfe8',
    bubbleColor: '#ffffff80',
    titleColor: '#db2777',
    boardFill: '#fff8fc',
    cardBorderActive: '#f472b6',
    cardBorderIdle: '#fbcfe8',
    badgeFill: '#fde68a',
    inkColor: '#831843',
    captionFill: '#fdf2f8',
    captionBorder: '#f9a8d4',
  },
  mint: {
    bgTop: '#ecfeff',
    bgBottom: '#a5f3fc',
    bubbleColor: '#ffffff80',
    titleColor: '#0891b2',
    boardFill: '#f5feff',
    cardBorderActive: '#22d3ee',
    cardBorderIdle: '#a5f3fc',
    badgeFill: '#fde68a',
    inkColor: '#164e63',
    captionFill: '#ecfeff',
    captionBorder: '#67e8f9',
  },
  space: {
    bgTop: '#eef2ff',
    bgBottom: '#c7d2fe',
    bubbleColor: '#ffffff75',
    titleColor: '#4f46e5',
    boardFill: '#f8faff',
    cardBorderActive: '#818cf8',
    cardBorderIdle: '#c7d2fe',
    badgeFill: '#fde047',
    inkColor: '#1e1b4b',
    captionFill: '#eef2ff',
    captionBorder: '#a5b4fc',
  },
};

export interface SimpleDrawingInput {
  id: string;
  name: string;
  title: string;
  category: string;
  difficulty?: 'Bem fácil' | 'Fácil';
  musicMood?: MusicMood;
  themeKey: ThemePresetKey;
  titleColor?: string;
  center?: [number, number];
  stageScale?: number;
  colorMap: Record<string, string>;
  strokeMap?: Record<string, { color: string; width: number; alpha: number }>;
  stepLabels: [string, string][];
  captions: {
    intro: string;
    s1: string;
    s2: string;
    s3: string;
    s4: string;
    s5: string;
    s6Detail: string;
    s6Paint: string;
    outro: string;
  };
  elements: DrawingProject['elements'];
}

export function buildDrawing(input: SimpleDrawingInput): DrawingProject {
  const baseTheme = THEME_PRESETS[input.themeKey];
  return {
    id: input.id,
    name: input.name,
    title: input.title,
    category: input.category,
    difficulty: input.difficulty ?? 'Bem fácil',
    duration: 70,
    musicMood: input.musicMood ?? 'alegre',
    center: input.center ?? [210, 250],
    stageScale: input.stageScale ?? 2.35,
    theme: input.titleColor ? { ...baseTheme, titleColor: input.titleColor } : baseTheme,
    colorMap: input.colorMap,
    strokeMap: input.strokeMap ?? {
      l: { color: '#111827', width: 4.5, alpha: 1 },
      l3: { color: '#111827', width: 3.2, alpha: 1 },
      thin: { color: '#334155', width: 2.5, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: input.stepLabels,
    captions: [
      { start: 0, end: 5, text: input.captions.intro },
      { start: 5, end: 12, text: input.captions.s1 },
      { start: 12, end: 19, text: input.captions.s2 },
      { start: 19, end: 27, text: input.captions.s3 },
      { start: 27, end: 37, text: input.captions.s4 },
      { start: 37, end: 46, text: input.captions.s5 },
      { start: 46, end: 54, text: input.captions.s6Detail },
      { start: 54, end: 62, text: input.captions.s6Paint },
      { start: 62, end: 70, text: input.captions.outro },
    ],
    elements: input.elements,
  };
}
