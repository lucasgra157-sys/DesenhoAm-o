export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface StrokeStyle {
  color: string;
  width: number;
  alpha: number;
}

export interface DrawingElement {
  /** Which step (1..6) introduces this element */
  step: StepNumber;
  /** Optional step at which this element fades out (0 = never) */
  hideAtStep?: number;
  /** 'fill' fades in solid color; 'stroke' animates line dash progressively */
  kind: 'fill' | 'stroke';
  /** Key referencing colorMap or strokeMap */
  styleKey: string;
  /** SVG path `d` string in local ~420x440 coordinate space centered at (210, 258) */
  d: string;
  /** Optional sub-phase in Step 6: 'detail' plays in 46..54s, 'paint' plays in 54..62s */
  phase?: 'detail' | 'paint';
}

export interface StepCaption {
  start: number;
  end: number;
  text: string;
}

export interface CanvasTheme {
  bgTop: string;
  bgBottom: string;
  bubbleColor: string;
  titleColor: string;
  boardFill: string;
  cardBorderActive: string;
  cardBorderIdle: string;
  badgeFill: string;
  inkColor: string;
  captionFill: string;
  captionBorder: string;
}

export type MusicMood = 'alegre' | 'caixinha' | 'aventura';

export interface DrawingProject {
  id: string;
  name: string;
  title: string;
  category: string;
  difficulty: 'Bem fácil' | 'Fácil';
  duration: number;
  musicMood: MusicMood;
  theme: CanvasTheme;
  colorMap: Record<string, string>;
  strokeMap: Record<string, StrokeStyle>;
  stepWindows: Record<StepNumber, [number, number]>;
  stepLabels: [string, string][];
  captions: StepCaption[];
  elements: DrawingElement[];
  /** Center point in SVG space (defaults to 210, 258) */
  center?: [number, number];
  /** Scale multiplier for main stage (defaults to 2.4) */
  stageScale?: number;
}
