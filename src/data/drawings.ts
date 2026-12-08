import { DrawingProject, StepNumber } from '../types/drawing';

function oval(cx: number, cy: number, rx: number, ry: number): string {
  return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
}

function circle(cx: number, cy: number, r: number): string {
  return oval(cx, cy, r, r);
}

const DEFAULT_WINDOWS: Record<StepNumber, [number, number]> = {
  1: [5, 12],
  2: [12, 19],
  3: [19, 27],
  4: [27, 37],
  5: [37, 46],
  6: [46, 62],
};

// 1. PEIXINHO (Clássico original)
const PEIXINHO_PATHS = {
  BODY: 'M50 270a130 90 0 1 0 260 0a130 90 0 1 0 -260 0',
  TAIL: 'M300 235C330 215 350 190 372 175C362 210 358 235 345 270C358 305 362 330 372 365C350 350 330 325 300 305',
  TAILF: 'M300 235C330 215 350 190 372 175C362 210 358 235 345 270C358 305 362 330 372 365C350 350 330 325 300 305Z',
  TRIB: 'M318 240C335 235 348 215 360 192M322 270H343M318 300C335 305 348 325 360 348',
  TOP: 'M160 181C172 158 200 138 232 132C228 152 232 175 238 190',
  TOPF: 'M160 181C172 158 200 138 232 132C228 152 232 175 238 190Z',
  BOT: 'M170 359C185 372 210 382 232 385C226 372 226 362 230 353',
  BOTF: 'M170 359C185 372 210 382 232 385C226 372 226 362 230 353Z',
  EYE: 'M82 255a30 30 0 1 0 60 0a30 30 0 1 0 -60 0',
  PUP: 'M88 257a20 20 0 1 0 40 0a20 20 0 1 0 -40 0',
  HL: 'M94 248a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M112.5 268a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0',
  MOUTH: 'M54 288Q64 298 78 292',
  GILL: 'M148 215C165 240 165 295 148 322',
  SIDE: 'M178 285C200 262 236 262 258 282C238 305 205 308 178 292Z',
  SRIB: 'M196 286C215 280 235 282 250 284',
  SCALES: 'M176 212q9 9 0 18M200 212q9 9 0 18M224 212q9 9 0 18M248 212q9 9 0 18M188 234q9 9 0 18M212 234q9 9 0 18M236 234q9 9 0 18M260 234q9 9 0 18M284 234q9 9 0 18M272 256q9 9 0 18M284 278q9 9 0 18M272 300q9 9 0 18M188 322q9 9 0 18M212 322q9 9 0 18M236 322q9 9 0 18',
};

export const DRAWINGS: DrawingProject[] = [
  {
    id: 'peixinho',
    name: 'Peixinho',
    title: 'Vamos Desenhar um Peixinho!',
    category: 'Fundo do Mar',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'alegre',
    theme: {
      bgTop: '#e8f9ff',
      bgBottom: '#bfe8fb',
      bubbleColor: '#d9f1fc80',
      titleColor: '#f07a1a',
      boardFill: '#e8f9ff',
      cardBorderActive: '#8fd0ef',
      cardBorderIdle: '#cfe6f5',
      badgeFill: '#ffc9d9',
      inkColor: '#1d4e7a',
      captionFill: '#e3f6ff',
      captionBorder: '#9fd6f0',
    },
    colorMap: {
      fo: '#ff7b00',
      fb: '#ff9d1a',
      fs: '#ff8a00',
      wf: '#ffffff',
      nz: '#111111',
    },
    strokeMap: {
      l: { color: '#111111', width: 4.5, alpha: 1 },
      l3: { color: '#111111', width: 3, alpha: 1 },
      sc: { color: '#d9650a', width: 3, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Oval do', 'corpo'],
      ['Faça o', 'rabinho'],
      ['Nadadeiras', 'de cima e baixo'],
      ['Olhão', 'grande'],
      ['Boca, guelra', 'e nadadeira'],
      ['Escamas e', 'pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Olá, amiguinhos! Vamos desenhar um peixinho fofo?' },
      { start: 5, end: 12, text: 'Passo 1: Desenhe um oval grandão para o corpo.' },
      { start: 12, end: 19, text: 'Passo 2: Agora o rabinho, como um leque com um cantinho no meio.' },
      { start: 19, end: 27, text: 'Passo 3: Faça as nadadeiras de cima e de baixo.' },
      { start: 27, end: 37, text: 'Passo 4: Hora do olhão! Um círculo grande, com uma bolinha preta e um brilhinho.' },
      { start: 37, end: 46, text: 'Passo 5: A boquinha sorridente, a guelra e a nadadeirinha da lateral.' },
      { start: 46, end: 54, text: 'Passo 6: Vamos fazer as escaminhas, bem pequenininhas...' },
      { start: 54, end: 62, text: '...e pintar de laranja, bem coloridinho! Quase pronto!' },
      { start: 62, end: 70, text: 'Parabéns! Você desenhou um peixinho! ❤' },
    ],
    elements: [
      { step: 6, kind: 'fill', styleKey: 'fo', d: PEIXINHO_PATHS.TAILF, phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fo', d: PEIXINHO_PATHS.TOPF, phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fo', d: PEIXINHO_PATHS.BOTF, phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fb', d: PEIXINHO_PATHS.BODY, phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fs', d: PEIXINHO_PATHS.SIDE, phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'wf', d: PEIXINHO_PATHS.EYE, phase: 'paint' },
      { step: 1, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.BODY },
      { step: 2, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.TAIL },
      { step: 3, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.TOP },
      { step: 3, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.BOT },
      { step: 4, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.EYE },
      { step: 4, kind: 'fill', styleKey: 'nz', d: PEIXINHO_PATHS.PUP },
      { step: 4, kind: 'fill', styleKey: 'wf', d: PEIXINHO_PATHS.HL },
      { step: 5, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.MOUTH },
      { step: 5, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.GILL },
      { step: 5, kind: 'stroke', styleKey: 'l', d: PEIXINHO_PATHS.SIDE },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: PEIXINHO_PATHS.SRIB },
      { step: 6, kind: 'stroke', styleKey: 'sc', d: PEIXINHO_PATHS.SCALES, phase: 'detail' },
      { step: 6, kind: 'stroke', styleKey: 'sc', d: PEIXINHO_PATHS.TRIB, phase: 'detail' },
    ],
  },

  // 2. GATINHO FOFO
  {
    id: 'gatinho',
    name: 'Gatinho Fofo',
    title: 'Vamos Desenhar um Gatinho!',
    category: 'Animais',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'caixinha',
    center: [215, 245],
    stageScale: 2.35,
    theme: {
      bgTop: '#fff4f8',
      bgBottom: '#ffdbe8',
      bubbleColor: '#ffffff75',
      titleColor: '#e0487b',
      boardFill: '#fff8fb',
      cardBorderActive: '#f48fb1',
      cardBorderIdle: '#f7cad9',
      badgeFill: '#bae6fd',
      inkColor: '#6d2344',
      captionFill: '#fff0f5',
      captionBorder: '#f4a6c0',
    },
    colorMap: {
      fur: '#ffb76b',
      furDark: '#f59e42',
      belly: '#fff4e0',
      pink: '#ff7ca8',
      collar: '#38bdf8',
      bell: '#fbbf24',
      white: '#ffffff',
      dark: '#1f2937',
    },
    strokeMap: {
      l: { color: '#1f2937', width: 4.5, alpha: 1 },
      l3: { color: '#1f2937', width: 3.2, alpha: 1 },
      st: { color: '#d97706', width: 4, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Cabeça e', 'orelhinhas'],
      ['Corpinho', 'e patinhas'],
      ['Olhões', 'brilhantes'],
      ['Nariz, boca', 'e bigodes'],
      ['Rabinho e', 'coleira'],
      ['Listrinhas', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Oi, amiguinhos! Que tal desenhar um gatinho bem fofinho?' },
      { start: 5, end: 12, text: 'Passo 1: Comece com um círculo achatado para a cabeça e duas orelhas pontudinhas!' },
      { start: 12, end: 19, text: 'Passo 2: Desenhe o corpinho sentado, a barriguinha e duas patinhas redondas.' },
      { start: 19, end: 27, text: 'Passo 3: Faça dois olhões bem alegres com brilhinho branco.' },
      { start: 27, end: 37, text: 'Passo 4: Um narizinho de triângulo, a boquinha fofa e três bigodes de cada lado!' },
      { start: 37, end: 46, text: 'Passo 5: Agora o rabinho enrolado e uma coleira linda com sininho.' },
      { start: 46, end: 54, text: 'Passo 6: Coloque listrinhas fofas na testa do nosso gatinho...' },
      { start: 54, end: 62, text: '...e vamos pintar com laranja quentinho, rosa e azul!' },
      { start: 62, end: 70, text: 'Miau! Seu gatinho ficou lindo demais! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint phase, drawn beneath outlines)
      { step: 6, kind: 'fill', styleKey: 'furDark', d: 'M266 346 C314 344 334 298 314 274 C300 260 286 274 298 288 C310 302 298 326 268 328 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fur', d: 'M152 158 L142 106 L186 142 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fur', d: 'M268 158 L278 106 L234 142 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'pink', d: 'M157 151 L149 119 L177 142 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'pink', d: 'M263 151 L271 119 L243 142 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fur', d: 'M162 252 C142 288 138 352 158 370 H262 C282 352 278 288 258 252 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: oval(210, 322, 34, 40), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: oval(176, 364, 20, 13), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: oval(244, 364, 20, 13), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fur', d: oval(210, 198, 68, 58), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'collar', d: 'M160 250 Q210 264 260 250 L257 262 Q210 276 163 262 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'bell', d: circle(210, 272, 10), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'pink', d: 'M202 214 Q210 210 218 214 L210 223 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(178, 194, 16), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(242, 194, 16), phase: 'paint' },

      // Step 1: Head & Ears
      { step: 1, kind: 'stroke', styleKey: 'l', d: oval(210, 198, 68, 58) },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M152 158 L142 106 L186 142' },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M268 158 L278 106 L234 142' },
      { step: 1, kind: 'stroke', styleKey: 'l3', d: 'M157 151 L149 119 L177 142' },
      { step: 1, kind: 'stroke', styleKey: 'l3', d: 'M263 151 L271 119 L243 142' },

      // Step 2: Body, Belly & Paws
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M162 252 C142 288 138 352 158 370 H262 C282 352 278 288 258 252' },
      { step: 2, kind: 'stroke', styleKey: 'l3', d: oval(210, 322, 34, 40) },
      { step: 2, kind: 'stroke', styleKey: 'l', d: oval(176, 364, 20, 13) },
      { step: 2, kind: 'stroke', styleKey: 'l', d: oval(244, 364, 20, 13) },

      // Step 3: Eyes
      { step: 3, kind: 'stroke', styleKey: 'l', d: circle(178, 194, 16) },
      { step: 3, kind: 'stroke', styleKey: 'l', d: circle(242, 194, 16) },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(178, 195, 11) },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(242, 195, 11) },
      { step: 3, kind: 'fill', styleKey: 'white', d: circle(174, 190, 4) },
      { step: 3, kind: 'fill', styleKey: 'white', d: circle(238, 190, 4) },

      // Step 4: Nose, Mouth & Whiskers
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M202 214 Q210 210 218 214 L210 223 Z' },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M210 223 V230 M210 230 Q200 238 192 231 M210 230 Q220 238 228 231' },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M152 206 L112 200 M150 216 L110 216 M152 226 L114 232' },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M268 206 L308 200 M270 216 L310 216 M268 226 L306 232' },

      // Step 5: Tail, Collar & Bell
      { step: 5, kind: 'stroke', styleKey: 'l', d: 'M266 346 C314 344 334 298 314 274 C300 260 286 274 298 288 C310 302 298 326 268 328' },
      { step: 5, kind: 'stroke', styleKey: 'l', d: 'M160 250 Q210 264 260 250 L257 262 Q210 276 163 262 Z' },
      { step: 5, kind: 'stroke', styleKey: 'l', d: circle(210, 272, 10) },

      // Step 6: Tabby Stripes (Detail phase)
      { step: 6, kind: 'stroke', styleKey: 'st', d: 'M210 144 V162 M194 147 L198 162 M226 147 L222 162 M146 188 L158 192 M274 188 L262 192', phase: 'detail' },
    ],
  },

  // 3. CASINHA FELIZ
  {
    id: 'casinha',
    name: 'Casinha Feliz',
    title: 'Vamos Desenhar uma Casinha!',
    category: 'Cenários',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'alegre',
    center: [210, 250],
    stageScale: 2.35,
    theme: {
      bgTop: '#ecfdf5',
      bgBottom: '#bae6fd',
      bubbleColor: '#ffffff80',
      titleColor: '#16a34a',
      boardFill: '#f4fdf8',
      cardBorderActive: '#6ee7b7',
      cardBorderIdle: '#bbf7d0',
      badgeFill: '#fde68a',
      inkColor: '#14532d',
      captionFill: '#ecfdf5',
      captionBorder: '#86efac',
    },
    colorMap: {
      wall: '#fef08a',
      roof: '#f87171',
      chimney: '#fb923c',
      door: '#b45309',
      glass: '#bae6fd',
      grass: '#4ade80',
      sun: '#facc15',
      smoke: '#e2e8f0',
      gold: '#fbbf24',
    },
    strokeMap: {
      l: { color: '#1e293b', width: 4.5, alpha: 1 },
      l3: { color: '#1e293b', width: 3.2, alpha: 1 },
      sunRay: { color: '#eab308', width: 4, alpha: 1 },
      flower: { color: '#ec4899', width: 3.5, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Paredes e', 'graminha'],
      ['Telhado e', 'chaminé'],
      ['Portinha de', 'madeira'],
      ['Janelas bem', 'alegres'],
      ['Solzinho e', 'fumacinha'],
      ['Florzinhas', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Olá, artistas! Vamos construir uma casinha feliz no papel?' },
      { start: 5, end: 12, text: 'Passo 1: Desenhe um quadrado para as paredes e uma linha curva para o gramado.' },
      { start: 12, end: 19, text: 'Passo 2: Agora um triângulo grandão para o telhado e a chaminé no cantinho.' },
      { start: 19, end: 27, text: 'Passo 3: Faça uma portinha arredondada no meio com sua maçaneta!' },
      { start: 27, end: 37, text: 'Passo 4: Duas janelinhas quadradas e uma janela redonda lá no sótão.' },
      { start: 37, end: 46, text: 'Passo 5: Desenhe um sol brilhando no céu e nuvenzinhas saindo da chaminé!' },
      { start: 46, end: 54, text: 'Passo 6: Vamos colocar florzinhas no jardim...' },
      { start: 54, end: 62, text: '...e pintar tudo com cores lindas e quentinhas!' },
      { start: 62, end: 70, text: 'Uau! Sua casinha ficou super aconchegante! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'grass', d: 'M66 364 Q210 350 354 364 L354 388 L66 388 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'wall', d: 'M120 224 H300 V364 H120 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'chimney', d: 'M256 171 V136 H284 V194 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'roof', d: 'M98 224 L210 134 L322 224 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'door', d: 'M186 364 V302 A24 24 0 0 1 234 302 V364 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'gold', d: circle(225, 334, 4), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'glass', d: 'M136 254 H174 V292 H136 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'glass', d: 'M246 254 H284 V292 H246 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'glass', d: circle(210, 188, 16), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'sun', d: circle(100, 152, 22), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'smoke', d: circle(271, 118, 9), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'smoke', d: circle(287, 102, 11), phase: 'paint' },

      // Step 1: Walls & Grass
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M120 224 H300 V364 H120 Z' },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M66 364 Q210 350 354 364' },

      // Step 2: Roof & Chimney
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M98 224 L210 134 L322 224 Z' },
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M256 171 V136 H284 V194' },

      // Step 3: Door & Knob
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M186 364 V302 A24 24 0 0 1 234 302 V364' },
      { step: 3, kind: 'stroke', styleKey: 'l3', d: circle(225, 334, 4) },

      // Step 4: Windows
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M136 254 H174 V292 H136 Z' },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M155 254 V292 M136 273 H174' },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M246 254 H284 V292 H246 Z' },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M265 254 V292 M246 273 H284' },
      { step: 4, kind: 'stroke', styleKey: 'l', d: circle(210, 188, 16) },

      // Step 5: Sun & Smoke
      { step: 5, kind: 'stroke', styleKey: 'l', d: circle(100, 152, 22) },
      { step: 5, kind: 'stroke', styleKey: 'sunRay', d: 'M100 120 V112 M100 184 V192 M68 152 H60 M132 152 H140 M77 129 L71 123 M123 175 L129 181 M123 129 L129 123 M77 175 L71 181' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(271, 118, 9) },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(287, 102, 11) },

      // Step 6: Little Garden Flowers (Detail)
      { step: 6, kind: 'stroke', styleKey: 'l3', d: 'M90 362 V348 M330 362 V348', phase: 'detail' },
      { step: 6, kind: 'stroke', styleKey: 'flower', d: circle(90, 344, 5) + circle(330, 344, 5), phase: 'detail' },
    ],
  },

  // 4. FOGUETE ESPACIAL
  {
    id: 'foguete',
    name: 'Foguete Espacial',
    title: 'Vamos Desenhar um Foguete!',
    category: 'Espaço',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'aventura',
    center: [210, 256],
    stageScale: 2.35,
    theme: {
      bgTop: '#eef2ff',
      bgBottom: '#c7d2fe',
      bubbleColor: '#ffffff75',
      titleColor: '#4f46e5',
      boardFill: '#f5f7ff',
      cardBorderActive: '#818cf8',
      cardBorderIdle: '#c7d2fe',
      badgeFill: '#fde68a',
      inkColor: '#312e81',
      captionFill: '#eef2ff',
      captionBorder: '#a5b4fc',
    },
    colorMap: {
      body: '#ffffff',
      red: '#ef4444',
      thruster: '#64748b',
      ring: '#cbd5e1',
      glass: '#38bdf8',
      flameOut: '#f97316',
      flameIn: '#facc15',
      star: '#fbbf24',
      planet: '#a855f7',
    },
    strokeMap: {
      l: { color: '#1e1b4b', width: 4.5, alpha: 1 },
      l3: { color: '#1e1b4b', width: 3.2, alpha: 1 },
      shine: { color: '#ffffff', width: 3.5, alpha: 0.9 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Corpo do', 'foguete'],
      ['Asinhas e', 'motor'],
      ['Janelinha', 'redonda'],
      ['Fogo do', 'turbo'],
      ['Estrelas e', 'planeta'],
      ['Brilho e', 'pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Preparados para decolar? Vamos desenhar um foguete espacial!' },
      { start: 5, end: 12, text: 'Passo 1: Faça o corpo do foguete como um lápis bem redondinho com a ponta!' },
      { start: 12, end: 19, text: 'Passo 2: Desenhe as duas asinhas laterais e a base do motor embaixo.' },
      { start: 19, end: 27, text: 'Passo 3: Uma janela redonda no meio para o astronauta espiar as estrelas!' },
      { start: 27, end: 37, text: 'Passo 4: Hora do fogo super forte saindo lá de baixo! Vruuum!' },
      { start: 37, end: 46, text: 'Passo 5: Desenhe estrelinhas brilhantes e um planetinha com anel.' },
      { start: 46, end: 54, text: 'Passo 6: Vamos colocar um brilhinho no vidro da janela...' },
      { start: 54, end: 62, text: '...e pintar com vermelho, azul espacial e fogo dourado!' },
      { start: 62, end: 70, text: '3, 2, 1... Decolar! Seu foguete está pronto! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'red', d: 'M169 266 C140 282 132 316 142 342 L174 316 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'red', d: 'M251 266 C280 282 288 316 278 342 L246 316 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'thruster', d: 'M184 322 L178 340 H242 L236 322 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'body', d: 'M210 124 C248 168 258 232 246 322 H174 C162 232 172 168 210 124 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'red', d: 'M210 124 C230 148 242 166 245 184 Q210 194 175 184 C178 166 190 148 210 124 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'ring', d: circle(210, 232, 28), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'glass', d: circle(210, 232, 20), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'flameOut', d: 'M184 340 C178 364 195 382 210 394 C225 382 242 364 236 340 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'flameIn', d: 'M196 340 C194 358 202 368 210 376 C218 368 226 358 224 340 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'star', d: 'M108 156 L113 171 L128 176 L113 181 L108 196 L103 181 L88 176 L103 171 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'star', d: 'M312 148 L316 160 L328 164 L316 168 L312 180 L308 168 L296 164 L308 160 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'planet', d: circle(316, 246, 18), phase: 'paint' },

      // Step 1: Fuselage
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M210 124 C248 168 258 232 246 322 H174 C162 232 172 168 210 124 Z' },
      { step: 1, kind: 'stroke', styleKey: 'l3', d: 'M175 184 Q210 194 245 184' },

      // Step 2: Fins & Thruster
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M169 266 C140 282 132 316 142 342 L174 316' },
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M251 266 C280 282 288 316 278 342 L246 316' },
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M184 322 L178 340 H242 L236 322' },

      // Step 3: Window
      { step: 3, kind: 'stroke', styleKey: 'l', d: circle(210, 232, 28) },
      { step: 3, kind: 'stroke', styleKey: 'l3', d: circle(210, 232, 20) },

      // Step 4: Flames
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M184 340 C178 364 195 382 210 394 C225 382 242 364 236 340' },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M196 340 C194 358 202 368 210 376 C218 368 226 358 224 340' },

      // Step 5: Stars & Ringed Planet
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M108 156 L113 171 L128 176 L113 181 L108 196 L103 181 L88 176 L103 171 Z' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M312 148 L316 160 L328 164 L316 168 L312 180 L308 168 L296 164 L308 160 Z' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(316, 246, 18) },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M290 250 Q316 262 342 242' },

      // Step 6: Glass Shine & Stripes (Detail)
      { step: 6, kind: 'stroke', styleKey: 'shine', d: 'M198 223 Q204 218 212 220', phase: 'detail' },
      { step: 6, kind: 'stroke', styleKey: 'l3', d: 'M177 288 H243', phase: 'detail' },
    ],
  },

  // 5. BORBOLETA COLORIDA
  {
    id: 'borboleta',
    name: 'Borboleta Colorida',
    title: 'Vamos Desenhar uma Borboleta!',
    category: 'Natureza',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'caixinha',
    center: [210, 252],
    stageScale: 2.35,
    theme: {
      bgTop: '#fdf2f8',
      bgBottom: '#fce7f3',
      bubbleColor: '#ffffff80',
      titleColor: '#db2777',
      boardFill: '#fff9fc',
      cardBorderActive: '#f472b6',
      cardBorderIdle: '#fbcfe8',
      badgeFill: '#a7f3d0',
      inkColor: '#831843',
      captionFill: '#fdf2f8',
      captionBorder: '#f9a8d4',
    },
    colorMap: {
      wingTop: '#f472b6',
      wingBot: '#fbbf24',
      body: '#a855f7',
      dotTeal: '#2dd4bf',
      dotPink: '#fb7185',
      dark: '#1f2937',
    },
    strokeMap: {
      l: { color: '#1f2937', width: 4.5, alpha: 1 },
      l3: { color: '#1f2937', width: 3.2, alpha: 1 },
      dec: { color: '#7e22ce', width: 3, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Cabeça e', 'corpinho'],
      ['Asas de', 'cima'],
      ['Asas de', 'baixo'],
      ['Rostinho e', 'anteninhas'],
      ['Bolinhas', 'nas asas'],
      ['Detalhes', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Olá, amiguinhos! Vamos desenhar uma borboleta bem colorida?' },
      { start: 5, end: 12, text: 'Passo 1: Comece com um círculo para a cabecinha e um oval comprido para o corpo.' },
      { start: 12, end: 19, text: 'Passo 2: Agora faça duas asas bem grandonas em cima, uma de cada lado!' },
      { start: 19, end: 27, text: 'Passo 3: Desenhe duas asinhas mais redondinhas embaixo.' },
      { start: 27, end: 37, text: 'Passo 4: Coloque dois olhinhos felizes, um sorriso e as anteninhas enroladas!' },
      { start: 37, end: 46, text: 'Passo 5: Vamos enfeitar as quatro asas com bolinhas grandes e pequenas!' },
      { start: 46, end: 54, text: 'Passo 6: Faça listrinhas fofas na barriguinha dela...' },
      { start: 54, end: 62, text: '...e pinte com rosa, amarelo, roxo e turquesa! Que alegria!' },
      { start: 62, end: 70, text: 'Linda! Sua borboleta já pode voar pelo jardim! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'wingTop', d: 'M196 226 C150 148 74 148 76 208 C78 250 132 264 192 256 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'wingTop', d: 'M224 226 C270 148 346 148 344 208 C342 250 288 264 228 256 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'wingBot', d: 'M192 262 C136 270 92 312 114 352 C134 384 182 356 196 312 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'wingBot', d: 'M228 262 C284 270 328 312 306 352 C286 384 238 356 224 312 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'dotTeal', d: circle(126, 206, 18), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'dotTeal', d: circle(294, 206, 18), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'dotPink', d: circle(148, 316, 14), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'dotPink', d: circle(272, 316, 14), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'body', d: oval(210, 272, 18, 64), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'body', d: circle(210, 184, 24), phase: 'paint' },

      // Step 1: Head & Body
      { step: 1, kind: 'stroke', styleKey: 'l', d: circle(210, 184, 24) },
      { step: 1, kind: 'stroke', styleKey: 'l', d: oval(210, 272, 18, 64) },

      // Step 2: Upper Wings
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M196 226 C150 148 74 148 76 208 C78 250 132 264 192 256' },
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M224 226 C270 148 346 148 344 208 C342 250 288 264 228 256' },

      // Step 3: Lower Wings
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M192 262 C136 270 92 312 114 352 C134 384 182 356 196 312' },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M228 262 C284 270 328 312 306 352 C286 384 238 356 224 312' },

      // Step 4: Face & Antennae
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(201, 180, 4) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(219, 180, 4) },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M202 192 Q210 199 218 192' },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M200 162 C192 138 174 130 168 140' },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M220 162 C228 138 246 130 252 140' },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(168, 140, 5) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(252, 140, 5) },

      // Step 5: Wing Dots
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(126, 206, 18) },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(294, 206, 18) },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(148, 316, 14) },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(272, 316, 14) },

      // Step 6: Body Stripes (Detail)
      { step: 6, kind: 'stroke', styleKey: 'dec', d: 'M195 248 Q210 254 225 248 M194 272 Q210 278 226 272 M195 296 Q210 302 225 296', phase: 'detail' },
    ],
  },

  // 6. DINOSSAURO AMIGÃO
  {
    id: 'dinossauro',
    name: 'Dinossauro',
    title: 'Vamos Desenhar um Dinossauro!',
    category: 'Animais',
    difficulty: 'Fácil',
    duration: 70,
    musicMood: 'aventura',
    center: [215, 255],
    stageScale: 2.35,
    theme: {
      bgTop: '#ecfdf5',
      bgBottom: '#d1fae5',
      bubbleColor: '#ffffff75',
      titleColor: '#059669',
      boardFill: '#f4fdf8',
      cardBorderActive: '#34d399',
      cardBorderIdle: '#a7f3d0',
      badgeFill: '#fde68a',
      inkColor: '#064e3b',
      captionFill: '#ecfdf5',
      captionBorder: '#6ee7b7',
    },
    colorMap: {
      skin: '#34d399',
      belly: '#fef3c7',
      spike: '#fb923c',
      spot: '#059669',
      white: '#ffffff',
      dark: '#111827',
    },
    strokeMap: {
      l: { color: '#111827', width: 4.5, alpha: 1 },
      l3: { color: '#111827', width: 3.2, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Corpo e', 'rabão'],
      ['Pescoço e', 'cabecinha'],
      ['Patinhas', 'fofas'],
      ['Olhão e', 'sorriso'],
      ['Crista e', 'pintinhas'],
      ['Pintura', 'divertida'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Olá, exploradores! Vamos desenhar um dinossauro bem simpático?' },
      { start: 5, end: 12, text: 'Passo 1: Desenhe o barrigão redondo puxando um rabão comprido para a direita!' },
      { start: 12, end: 19, text: 'Passo 2: Agora suba o pescoço comprido e faça uma cabecinha arredondada.' },
      { start: 19, end: 27, text: 'Passo 3: Duas patinhas bem firmes embaixo e a curva da barriguinha!' },
      { start: 27, end: 37, text: 'Passo 4: Hora do olhão alegre, do buraquinho do nariz e de um grande sorriso.' },
      { start: 37, end: 46, text: 'Passo 5: Vamos colocar plaquinhas nas costas e pintinhas redondas!' },
      { start: 46, end: 54, text: 'Passo 6: Desenhe as unhinhas fofas nas patas...' },
      { start: 54, end: 62, text: '...e pinte o nosso amigo dino de verde e laranja!' },
      { start: 62, end: 70, text: 'Roaar! Que dinossauro mais fofo você fez! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'spike', d: 'M162 162 C178 152 184 168 166 178 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'spike', d: 'M163 198 C182 190 186 208 166 216 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'spike', d: 'M200 232 C212 212 230 216 226 236 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'spike', d: 'M242 242 C258 224 274 234 266 254 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M168 336 V368 Q168 378 182 378 Q196 378 196 368 V338 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M236 336 V368 Q236 378 250 378 Q264 378 264 368 V336 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M148 252 C134 294 148 342 196 342 H260 C298 342 338 320 356 286 C324 300 296 292 276 262 C250 226 184 224 148 252 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M140 264 C132 224 132 194 126 184 C112 186 92 180 92 162 C92 142 114 132 138 134 C162 136 172 154 166 180 C160 206 164 232 176 250 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: 'M166 294 C166 326 196 340 232 340 C218 310 196 292 166 294 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'spot', d: circle(258, 286, 12), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'spot', d: circle(282, 304, 8), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(126, 154, 11), phase: 'paint' },

      // Step 1: Body & Tail
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M148 252 C134 294 148 342 196 342 H260 C298 342 338 320 356 286 C324 300 296 292 276 262 C250 226 184 224 148 252' },

      // Step 2: Neck & Head
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M140 264 C132 224 132 194 126 184 C112 186 92 180 92 162 C92 142 114 132 138 134 C162 136 172 154 166 180 C160 206 164 232 176 250' },

      // Step 3: Legs & Belly Curve
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M168 336 V368 Q168 378 182 378 Q196 378 196 368 V338' },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M236 336 V368 Q236 378 250 378 Q264 378 264 368 V336' },
      { step: 3, kind: 'stroke', styleKey: 'l3', d: 'M166 294 C196 292 218 310 232 340' },

      // Step 4: Eye, Nostril & Smile
      { step: 4, kind: 'stroke', styleKey: 'l', d: circle(126, 154, 11) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(125, 155, 7) },
      { step: 4, kind: 'fill', styleKey: 'white', d: circle(122, 151, 2.8) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(101, 156, 2.8) },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M98 168 Q110 176 122 168' },

      // Step 5: Dorsal Plates & Spots
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M162 162 C178 152 184 168 166 178' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M163 198 C182 190 186 208 166 216' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M200 232 C212 212 230 216 226 236' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M242 242 C258 224 274 234 266 254' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(258, 286, 12) + circle(282, 304, 8) },

      // Step 6: Cute Toes (Detail)
      { step: 6, kind: 'stroke', styleKey: 'l3', d: 'M176 376 V369 M186 377 V370 M244 376 V369 M254 377 V370', phase: 'detail' },
    ],
  },

  // 7. TARTARUGA SORRIDENTE
  {
    id: 'tartaruga',
    name: 'Tartaruga',
    title: 'Vamos Desenhar uma Tartaruga!',
    category: 'Fundo do Mar',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'alegre',
    center: [195, 260],
    stageScale: 2.35,
    theme: {
      bgTop: '#f0fdfa',
      bgBottom: '#ccfbf1',
      bubbleColor: '#ffffff80',
      titleColor: '#0d9488',
      boardFill: '#f6fefe',
      cardBorderActive: '#2dd4bf',
      cardBorderIdle: '#99f6e4',
      badgeFill: '#fed7aa',
      inkColor: '#134e4a',
      captionFill: '#f0fdfa',
      captionBorder: '#5eead4',
    },
    colorMap: {
      shell: '#10b981',
      rim: '#fde047',
      skin: '#86efac',
      patch: '#047857',
      white: '#ffffff',
      dark: '#111827',
    },
    strokeMap: {
      l: { color: '#111827', width: 4.5, alpha: 1 },
      l3: { color: '#111827', width: 3.2, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Casco bem', 'redondinho'],
      ['Cabecinha', 'simpática'],
      ['Patinhas e', 'rabinho'],
      ['Olhão e', 'sorriso'],
      ['Desenhos', 'do casco'],
      ['Unhinhas', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Oi, turminha! Vamos desenhar uma tartaruga sorridente?' },
      { start: 5, end: 12, text: 'Passo 1: Faça uma montanha redonda para o casco e a borda embaixo dela!' },
      { start: 12, end: 19, text: 'Passo 2: Puxe o pescocinho e uma cabeça bem simpática no lado esquerdo.' },
      { start: 19, end: 27, text: 'Passo 3: Desenhe duas patinhas curtinhas embaixo e um rabinho pequeno!' },
      { start: 27, end: 37, text: 'Passo 4: Um olhão brilhante e um sorriso bem gostoso.' },
      { start: 37, end: 46, text: 'Passo 5: Enfeite o casco com formas geométricas bem legais!' },
      { start: 46, end: 54, text: 'Passo 6: Faça os tracinhos das patinhas...' },
      { start: 54, end: 62, text: '...e pinte tudo de verde esmeralda e amarelo sol!' },
      { start: 62, end: 70, text: 'Parabéns! Sua tartaruga ficou uma graça! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M134 302 V338 Q134 348 149 348 Q164 348 164 338 V304 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M234 304 V338 Q234 348 249 348 Q264 348 264 338 V302 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M284 288 L314 294 L284 302 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'skin', d: 'M120 282 C96 280 86 266 80 248 C72 226 94 210 116 220 C134 228 134 252 122 268 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'shell', d: 'M114 286 C114 180 284 180 284 286 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'patch', d: 'M176 232 L199 214 L222 232 L214 260 H184 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'patch', d: 'M136 244 L162 232 L170 264 L132 270 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'patch', d: 'M262 244 L236 232 L228 264 L266 270 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'rim', d: 'M104 286 Q199 298 294 286 Q294 304 280 306 Q199 318 118 306 Q104 304 104 286 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(100, 236, 11), phase: 'paint' },

      // Step 1: Shell & Rim
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M114 286 C114 180 284 180 284 286' },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M104 286 Q199 298 294 286 Q294 304 280 306 Q199 318 118 306 Q104 304 104 286 Z' },

      // Step 2: Head & Neck
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M120 282 C96 280 86 266 80 248 C72 226 94 210 116 220 C134 228 134 252 122 268' },

      // Step 3: Legs & Tail
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M134 302 V338 Q134 348 149 348 Q164 348 164 338 V304' },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M234 304 V338 Q234 348 249 348 Q264 348 264 338 V302' },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M284 288 L314 294 L284 302' },

      // Step 4: Eye & Smile
      { step: 4, kind: 'stroke', styleKey: 'l', d: circle(100, 236, 11) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(99, 237, 7) },
      { step: 4, kind: 'fill', styleKey: 'white', d: circle(96, 233, 2.8) },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M81 252 Q90 260 100 254' },

      // Step 5: Shell Mosaic
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M176 232 L199 214 L222 232 L214 260 H184 Z' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M136 244 L162 232 L170 264 L132 270 Z' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M262 244 L236 232 L228 264 L266 270 Z' },

      // Step 6: Cute Toes & Cheek (Detail)
      { step: 6, kind: 'stroke', styleKey: 'l3', d: 'M144 346 V339 M154 346 V339 M244 346 V339 M254 346 V339', phase: 'detail' },
    ],
  },

  // 8. JOANINHA NO JARDIM
  {
    id: 'joaninha',
    name: 'Joaninha',
    title: 'Vamos Desenhar uma Joaninha!',
    category: 'Natureza',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'caixinha',
    center: [210, 256],
    stageScale: 2.35,
    theme: {
      bgTop: '#fff1f2',
      bgBottom: '#ffe4e6',
      bubbleColor: '#ffffff80',
      titleColor: '#e11d48',
      boardFill: '#fff8f9',
      cardBorderActive: '#fb7185',
      cardBorderIdle: '#fecdd3',
      badgeFill: '#bbf7d0',
      inkColor: '#881337',
      captionFill: '#fff1f2',
      captionBorder: '#fda4af',
    },
    colorMap: {
      red: '#ef4444',
      head: '#1e293b',
      leaf: '#4ade80',
      white: '#ffffff',
      dark: '#0f172a',
    },
    strokeMap: {
      l: { color: '#0f172a', width: 4.5, alpha: 1 },
      l3: { color: '#0f172a', width: 3.2, alpha: 1 },
      vein: { color: '#15803d', width: 3, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Corpinho', 'redondo'],
      ['Cabeça e', 'linha do meio'],
      ['Olhinhos e', 'anteninhas'],
      ['Seis', 'patinhas'],
      ['Pintas e', 'folhinha'],
      ['Detalhes', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Oi, amiguinhos! Vamos desenhar uma joaninha bem fofa no jardim?' },
      { start: 5, end: 12, text: 'Passo 1: Comece com um círculo bem gordinho para as costas da joaninha!' },
      { start: 12, end: 19, text: 'Passo 2: Desenhe a cabecinha em cima e um risco bem no meio das asas.' },
      { start: 19, end: 27, text: 'Passo 3: Dois olhinhos brilhantes e as anteninhas curvas lá no alto!' },
      { start: 27, end: 37, text: 'Passo 4: Agora faça três patinhas de cada lado, bem fofinhas.' },
      { start: 37, end: 46, text: 'Passo 5: Encha as asas de pintas redondas e desenhe uma folha verde embaixo!' },
      { start: 46, end: 54, text: 'Passo 6: Faça os risquinhos da folha...' },
      { start: 54, end: 62, text: '...e pinte de vermelho vibrante, pretinho e verde folha!' },
      { start: 62, end: 70, text: 'Que graça! Sua joaninha ficou maravilhosa! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'leaf', d: 'M86 336 Q210 388 338 328 Q220 294 86 336 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'head', d: 'M168 202 C172 158 248 158 252 202 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'red', d: oval(210, 266, 82, 78), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'head', d: circle(168, 240, 13), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'head', d: circle(158, 282, 11), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'head', d: circle(182, 314, 10), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'head', d: circle(252, 240, 13), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'head', d: circle(262, 282, 11), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'head', d: circle(238, 314, 10), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(192, 182, 10), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(228, 182, 10), phase: 'paint' },

      // Step 1: Round Shell
      { step: 1, kind: 'stroke', styleKey: 'l', d: oval(210, 266, 82, 78) },

      // Step 2: Head & Center Divider
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M168 202 C172 158 248 158 252 202' },
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M210 188 V344' },

      // Step 3: Eyes & Antennae
      { step: 3, kind: 'stroke', styleKey: 'l3', d: circle(192, 182, 10) },
      { step: 3, kind: 'stroke', styleKey: 'l3', d: circle(228, 182, 10) },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(192, 182, 5.5) },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(228, 182, 5.5) },
      { step: 3, kind: 'fill', styleKey: 'white', d: circle(190, 179, 2.2) },
      { step: 3, kind: 'fill', styleKey: 'white', d: circle(226, 179, 2.2) },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M194 166 Q182 142 168 144' },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M226 166 Q238 142 252 144' },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(168, 144, 5) },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(252, 144, 5) },

      // Step 4: Six Little Legs
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M138 228 Q112 220 106 236 M128 266 Q100 264 96 282 M140 304 Q116 312 114 328' },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M282 228 Q308 220 314 236 M292 266 Q320 264 324 282 M280 304 Q304 312 306 328' },

      // Step 5: Spots & Leaf
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(168, 240, 13) + circle(158, 282, 11) + circle(182, 314, 10) },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(252, 240, 13) + circle(262, 282, 11) + circle(238, 314, 10) },
      { step: 5, kind: 'stroke', styleKey: 'l', d: 'M86 336 Q210 388 338 328 Q220 294 86 336 Z' },

      // Step 6: Leaf Veins (Detail)
      { step: 6, kind: 'stroke', styleKey: 'vein', d: 'M102 338 Q210 358 322 330 M162 348 L148 336 M256 346 L270 332', phase: 'detail' },
    ],
  },

  // 9. CACHORRINHO ALEGRE
  {
    id: 'cachorrinho',
    name: 'Cachorrinho',
    title: 'Vamos Desenhar um Cachorrinho!',
    category: 'Animais',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'alegre',
    center: [210, 250],
    stageScale: 2.35,
    theme: {
      bgTop: '#fffbeb',
      bgBottom: '#fde68a',
      bubbleColor: '#ffffff75',
      titleColor: '#d97706',
      boardFill: '#fffdf5',
      cardBorderActive: '#fbbf24',
      cardBorderIdle: '#fde68a',
      badgeFill: '#bae6fd',
      inkColor: '#78350f',
      captionFill: '#fffbeb',
      captionBorder: '#fcd34d',
    },
    colorMap: {
      fur: '#fcd34d',
      ear: '#d97706',
      belly: '#fef3c7',
      collar: '#ef4444',
      tag: '#fbbf24',
      tongue: '#fb7185',
      white: '#ffffff',
      dark: '#1f2937',
    },
    strokeMap: {
      l: { color: '#1f2937', width: 4.5, alpha: 1 },
      l3: { color: '#1f2937', width: 3.2, alpha: 1 },
      wag: { color: '#d97706', width: 3.2, alpha: 0.9 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Cabeça e', 'orelhinhas'],
      ['Corpinho', 'e patinhas'],
      ['Olhões e', 'manchinha'],
      ['Focinho e', 'linguinha'],
      ['Coleira e', 'rabinho'],
      ['Detalhes', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Au au! Oi, amiguinhos! Vamos desenhar um cachorrinho bem alegre?' },
      { start: 5, end: 12, text: 'Passo 1: Comece com um oval para a cabecinha e duas orelhas bem caidinhas!' },
      { start: 12, end: 19, text: 'Passo 2: Desenhe o corpinho sentado, a barriguinha e duas patinhas redondas.' },
      { start: 19, end: 27, text: 'Passo 3: Faça uma mancha fofa em volta de um olho e dois olhões brilhantes!' },
      { start: 27, end: 37, text: 'Passo 4: Agora o focinho redondo, o narizinho e a linguinha para fora!' },
      { start: 37, end: 46, text: 'Passo 5: Coloque uma coleira com medalhinha e um rabinho abanando!' },
      { start: 46, end: 54, text: 'Passo 6: Faça risquinhos nas patinhas e no movimento do rabo...' },
      { start: 54, end: 62, text: '...e pinte com dourado, caramelo e coleira vermelha!' },
      { start: 62, end: 70, text: 'Au au! Seu cachorrinho ficou muito fofo! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'ear', d: 'M268 338 C302 332 320 302 308 282 C300 272 288 282 294 294 C300 308 288 322 268 324 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'ear', d: 'M152 174 C122 178 112 226 126 248 C138 258 152 242 154 214 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'ear', d: 'M268 174 C298 178 308 226 294 248 C282 258 268 242 266 214 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fur', d: 'M164 244 C144 282 140 348 160 368 H260 C280 348 276 282 256 244 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: oval(210, 316, 32, 38), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: oval(176, 364, 20, 13), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: oval(244, 364, 20, 13), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'fur', d: oval(210, 194, 66, 54), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'ear', d: oval(178, 190, 23, 21), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(178, 190, 14), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'white', d: circle(242, 190, 14), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'belly', d: oval(210, 218, 28, 18), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'tongue', d: 'M203 227 V237 A7 7 0 0 0 217 237 V227 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'collar', d: 'M162 242 Q210 256 258 242 L255 254 Q210 268 165 254 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'tag', d: circle(210, 264, 9), phase: 'paint' },

      // Step 1: Head & Floppy Ears
      { step: 1, kind: 'stroke', styleKey: 'l', d: oval(210, 194, 66, 54) },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M152 174 C122 178 112 226 126 248 C138 258 152 242 154 214' },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M268 174 C298 178 308 226 294 248 C282 258 268 242 266 214' },

      // Step 2: Body, Belly & Paws
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M164 244 C144 282 140 348 160 368 H260 C280 348 276 282 256 244' },
      { step: 2, kind: 'stroke', styleKey: 'l3', d: oval(210, 316, 32, 38) },
      { step: 2, kind: 'stroke', styleKey: 'l', d: oval(176, 364, 20, 13) },
      { step: 2, kind: 'stroke', styleKey: 'l', d: oval(244, 364, 20, 13) },

      // Step 3: Eye Patch & Eyes
      { step: 3, kind: 'stroke', styleKey: 'l3', d: oval(178, 190, 23, 21) },
      { step: 3, kind: 'stroke', styleKey: 'l', d: circle(178, 190, 14) },
      { step: 3, kind: 'stroke', styleKey: 'l', d: circle(242, 190, 14) },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(178, 191, 9) },
      { step: 3, kind: 'fill', styleKey: 'dark', d: circle(242, 191, 9) },
      { step: 3, kind: 'fill', styleKey: 'white', d: circle(175, 187, 3.5) },
      { step: 3, kind: 'fill', styleKey: 'white', d: circle(239, 187, 3.5) },

      // Step 4: Muzzle, Nose & Tongue
      { step: 4, kind: 'stroke', styleKey: 'l3', d: oval(210, 218, 28, 18) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: oval(210, 210, 11, 8) },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M210 218 V224 M194 224 Q202 232 210 224 Q218 232 226 224' },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M203 227 V237 A7 7 0 0 0 217 237 V227' },

      // Step 5: Collar, Tag & Tail
      { step: 5, kind: 'stroke', styleKey: 'l', d: 'M162 242 Q210 256 258 242 L255 254 Q210 268 165 254 Z' },
      { step: 5, kind: 'stroke', styleKey: 'l', d: circle(210, 264, 9) },
      { step: 5, kind: 'stroke', styleKey: 'l', d: 'M268 338 C302 332 320 302 308 282 C300 272 288 282 294 294 C300 308 288 322 268 324' },

      // Step 6: Paw Lines & Wag Marks (Detail)
      { step: 6, kind: 'stroke', styleKey: 'l3', d: 'M170 374 V366 M182 374 V366 M238 374 V366 M250 374 V366', phase: 'detail' },
      { step: 6, kind: 'stroke', styleKey: 'wag', d: 'M322 278 Q332 294 324 310 M332 284 Q340 296 334 308', phase: 'detail' },
    ],
  },

  // 10. UNICÓRNIO MÁGICO
  {
    id: 'unicornio',
    name: 'Unicórnio',
    title: 'Vamos Desenhar um Unicórnio!',
    category: 'Fantasia',
    difficulty: 'Fácil',
    duration: 70,
    musicMood: 'caixinha',
    center: [215, 246],
    stageScale: 2.35,
    theme: {
      bgTop: '#faf5ff',
      bgBottom: '#f3e8ff',
      bubbleColor: '#ffffff80',
      titleColor: '#9333ea',
      boardFill: '#fdfaff',
      cardBorderActive: '#c084fc',
      cardBorderIdle: '#e9d5ff',
      badgeFill: '#fbcfe8',
      inkColor: '#581c87',
      captionFill: '#faf5ff',
      captionBorder: '#d8b4fe',
    },
    colorMap: {
      coat: '#ffffff',
      horn: '#fbbf24',
      mane: '#f472b6',
      tail: '#c084fc',
      hoof: '#38bdf8',
      blush: '#fda4af',
      star: '#facc15',
      dark: '#1f2937',
    },
    strokeMap: {
      l: { color: '#1f2937', width: 4.5, alpha: 1 },
      l3: { color: '#1f2937', width: 3.2, alpha: 1 },
      hornLine: { color: '#b45309', width: 3, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Cabeça e', 'corpinho'],
      ['Chifre mágico', 'e orelha'],
      ['Patinhas', 'e cascos'],
      ['Olhão e', 'sorrisinho'],
      ['Crina e', 'rabinho'],
      ['Estrelinha', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Olá, sonhadores! Vamos desenhar um unicórnio mágico e fofo?' },
      { start: 5, end: 12, text: 'Passo 1: Desenhe a cabecinha arredondada e o corpinho sentado logo abaixo!' },
      { start: 12, end: 19, text: 'Passo 2: Faça o chifre mágico pontudo lá na testa e uma orelhinha simpática.' },
      { start: 19, end: 27, text: 'Passo 3: Agora as patinhas fofas com os cascos marcados embaixo!' },
      { start: 27, end: 37, text: 'Passo 4: Um olhão brilhante com cílios, o narizinho e um sorriso doce.' },
      { start: 37, end: 46, text: 'Passo 5: Uma crina fofa parecendo nuvem e um rabinho bem comprido!' },
      { start: 46, end: 54, text: 'Passo 6: Desenhe uma estrelinha brilhante e as listrinhas do chifre...' },
      { start: 54, end: 62, text: '...e pinte com rosa, lilás, azul celeste e dourado!' },
      { start: 62, end: 70, text: 'Mágico! Seu unicórnio ficou encantador! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'tail', d: 'M274 294 C312 268 340 286 332 320 C324 344 296 348 276 326 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'mane', d: 'M216 150 C248 148 258 172 242 186 C264 196 262 224 238 230 C252 242 244 262 224 258 L212 232 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'coat', d: 'M172 324 V366 Q172 374 185 374 Q198 374 198 366 V328 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'coat', d: 'M240 326 V366 Q240 374 253 374 Q266 374 266 366 V324 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'hoof', d: 'M172 358 H198 V366 Q198 374 185 374 Q172 374 172 366 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'hoof', d: 'M240 358 H266 V366 Q266 374 253 374 Q240 374 240 366 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'coat', d: 'M176 234 C166 276 160 338 176 364 H268 C288 340 282 278 244 244 C232 234 212 230 176 234 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'coat', d: 'M194 146 L208 116 L216 150 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'coat', d: 'M126 198 C114 176 128 148 168 144 C208 140 232 162 230 198 C228 228 198 240 168 236 C142 234 132 218 126 198 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'horn', d: 'M162 146 L142 100 L182 142 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'blush', d: oval(152, 206, 9, 5), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'star', d: 'M246 280 L250 290 L260 294 L250 298 L246 308 L242 298 L232 294 L242 290 Z', phase: 'paint' },

      // Step 1: Head & Body
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M126 198 C114 176 128 148 168 144 C208 140 232 162 230 198 C228 228 198 240 168 236 C142 234 132 218 126 198 Z' },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M176 234 C166 276 160 338 176 364 H268 C288 340 282 278 244 244' },

      // Step 2: Horn & Ear
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M162 146 L142 100 L182 142' },
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M194 146 L208 116 L216 150' },

      // Step 3: Legs & Hooves
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M172 324 V366 Q172 374 185 374 Q198 374 198 366 V328' },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M240 326 V366 Q240 374 253 374 Q266 374 266 366 V324' },
      { step: 3, kind: 'stroke', styleKey: 'l3', d: 'M172 358 H198 M240 358 H266' },

      // Step 4: Face & Lashes
      { step: 4, kind: 'stroke', styleKey: 'l', d: circle(168, 184, 13) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(167, 185, 8.5) },
      { step: 4, kind: 'fill', styleKey: 'coat', d: circle(164, 181, 3) },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M178 176 L186 172 M180 182 L188 181' },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(134, 198, 2.5) },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M130 212 Q144 222 158 212' },

      // Step 5: Mane & Tail
      { step: 5, kind: 'stroke', styleKey: 'l', d: 'M216 150 C248 148 258 172 242 186 C264 196 262 224 238 230 C252 242 244 262 224 258' },
      { step: 5, kind: 'stroke', styleKey: 'l', d: 'M274 294 C312 268 340 286 332 320 C324 344 296 348 276 326' },

      // Step 6: Horn Stripes & Hip Star (Detail)
      { step: 6, kind: 'stroke', styleKey: 'hornLine', d: 'M152 128 L170 132 M148 116 L160 120', phase: 'detail' },
      { step: 6, kind: 'stroke', styleKey: 'l3', d: 'M246 280 L250 290 L260 294 L250 298 L246 308 L242 298 L232 294 L242 290 Z', phase: 'detail' },
    ],
  },

  // 11. CARRINHO FELIZ
  {
    id: 'carrinho',
    name: 'Carrinho Feliz',
    title: 'Vamos Desenhar um Carrinho!',
    category: 'Transportes',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'aventura',
    center: [210, 260],
    stageScale: 2.35,
    theme: {
      bgTop: '#eff6ff',
      bgBottom: '#dbeafe',
      bubbleColor: '#ffffff80',
      titleColor: '#dc2626',
      boardFill: '#f8fbff',
      cardBorderActive: '#60a5fa',
      cardBorderIdle: '#bfdbfe',
      badgeFill: '#fde68a',
      inkColor: '#1e3a8a',
      captionFill: '#eff6ff',
      captionBorder: '#93c5fd',
    },
    colorMap: {
      carRed: '#ef4444',
      stripe: '#facc15',
      glass: '#bae6fd',
      tire: '#1e293b',
      hub: '#e2e8f0',
      light: '#fde047',
      tail: '#fb7185',
      puff: '#e2e8f0',
      white: '#ffffff',
      dark: '#0f172a',
    },
    strokeMap: {
      l: { color: '#0f172a', width: 4.5, alpha: 1 },
      l3: { color: '#0f172a', width: 3.2, alpha: 1 },
      road: { color: '#64748b', width: 4, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Corpo do', 'carrinho'],
      ['Teto e', 'janelas'],
      ['Rodas', 'grandonas'],
      ['Faróis e', 'sorriso'],
      ['Estrada e', 'fumacinha'],
      ['Faixa e', 'pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Bi-bi! Olá, amiguinhos! Vamos desenhar um carrinho bem divertido?' },
      { start: 5, end: 12, text: 'Passo 1: Desenhe a base arredondada do carrinho, bem gordinha!' },
      { start: 12, end: 19, text: 'Passo 2: Agora faça o teto curvo em cima e duas janelinhas legais.' },
      { start: 19, end: 27, text: 'Passo 3: Duas rodas grandonas embaixo com calotas redondas no meio!' },
      { start: 27, end: 37, text: 'Passo 4: Coloque os faróis, olhinhos nas janelas e um sorriso na frente!' },
      { start: 37, end: 46, text: 'Passo 5: Faça a pista lá embaixo e uma nuvenzinha saindo do escapamento!' },
      { start: 46, end: 54, text: 'Passo 6: Vamos colocar uma faixa esportiva na porta...' },
      { start: 54, end: 62, text: '...e pintar de vermelho vibrante, amarelo e azul celeste!' },
      { start: 62, end: 70, text: 'Bi-bi! Seu carrinho ficou pronto para passear! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'puff', d: circle(68, 304, 10), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'carRed', d: 'M134 234 C144 176 172 164 210 164 C248 164 274 178 284 234 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'carRed', d: 'M82 292 C82 254 114 234 156 234 H268 C312 234 340 256 340 296 C340 318 326 328 308 328 H108 C90 328 82 316 82 292 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'stripe', d: 'M176 266 H254 V280 H176 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'glass', d: 'M148 228 C154 188 174 178 202 178 V228 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'glass', d: 'M214 178 C242 178 262 188 268 228 H214 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'light', d: oval(326, 274, 10, 13), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'tail', d: oval(94, 274, 9, 12), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'tire', d: circle(140, 326, 32), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'tire', d: circle(280, 326, 32), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'hub', d: circle(140, 326, 16), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'hub', d: circle(280, 326, 16), phase: 'paint' },

      // Step 1: Car Body
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M82 292 C82 254 114 234 156 234 H268 C312 234 340 256 340 296 C340 318 326 328 308 328 H108 C90 328 82 316 82 292 Z' },

      // Step 2: Roof & Windows
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M134 234 C144 176 172 164 210 164 C248 164 274 178 284 234' },
      { step: 2, kind: 'stroke', styleKey: 'l3', d: 'M148 228 C154 188 174 178 202 178 V228 Z' },
      { step: 2, kind: 'stroke', styleKey: 'l3', d: 'M214 178 C242 178 262 188 268 228 H214 Z' },

      // Step 3: Wheels & Hubcaps
      { step: 3, kind: 'stroke', styleKey: 'l', d: circle(140, 326, 32) },
      { step: 3, kind: 'stroke', styleKey: 'l3', d: circle(140, 326, 16) },
      { step: 3, kind: 'stroke', styleKey: 'l', d: circle(280, 326, 32) },
      { step: 3, kind: 'stroke', styleKey: 'l3', d: circle(280, 326, 16) },

      // Step 4: Headlights, Window Eyes & Smile
      { step: 4, kind: 'stroke', styleKey: 'l3', d: oval(326, 274, 10, 13) },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: oval(94, 274, 9, 12) },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(184, 206, 6) + circle(240, 206, 6) },
      { step: 4, kind: 'fill', styleKey: 'white', d: circle(182, 204, 2.2) + circle(238, 204, 2.2) },
      { step: 4, kind: 'stroke', styleKey: 'l', d: 'M292 298 Q310 310 326 298' },

      // Step 5: Road & Exhaust Puff
      { step: 5, kind: 'stroke', styleKey: 'road', d: 'M62 362 H358 M96 376 H134 M192 376 H230 M288 376 H326' },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: circle(68, 304, 10) },

      // Step 6: Door Stripe & Handle (Detail)
      { step: 6, kind: 'stroke', styleKey: 'l3', d: 'M176 266 H254 V280 H176 Z M206 250 H222', phase: 'detail' },
    ],
  },

  // 12. SORVETÃO COLORIDO
  {
    id: 'sorvete',
    name: 'Sorvetão',
    title: 'Vamos Desenhar um Sorvetão!',
    category: 'Comidinhas',
    difficulty: 'Bem fácil',
    duration: 70,
    musicMood: 'caixinha',
    center: [210, 232],
    stageScale: 2.25,
    theme: {
      bgTop: '#fff1f2',
      bgBottom: '#fce7f3',
      bubbleColor: '#ffffff80',
      titleColor: '#e11d48',
      boardFill: '#fff9fb',
      cardBorderActive: '#f472b6',
      cardBorderIdle: '#fbcfe8',
      badgeFill: '#fef08a',
      inkColor: '#881337',
      captionFill: '#fff1f2',
      captionBorder: '#f9a8d4',
    },
    colorMap: {
      cone: '#f59e0b',
      coneRim: '#fbbf24',
      pink: '#f472b6',
      mint: '#34d399',
      cream: '#fef3c7',
      cherry: '#ef4444',
      sprinkleA: '#38bdf8',
      sprinkleB: '#facc15',
      dark: '#1f2937',
    },
    strokeMap: {
      l: { color: '#1f2937', width: 4.5, alpha: 1 },
      l3: { color: '#1f2937', width: 3.2, alpha: 1 },
      waffle: { color: '#b45309', width: 2.8, alpha: 1 },
      sp: { color: '#ec4899', width: 4, alpha: 1 },
    },
    stepWindows: DEFAULT_WINDOWS,
    stepLabels: [
      ['Casquinha', 'crocante'],
      ['Bola de', 'baixo'],
      ['Mais duas', 'bolas'],
      ['Rostinhos', 'fofos'],
      ['Cereja e', 'quadradinhos'],
      ['Granulado', 'e pintura'],
    ],
    captions: [
      { start: 0, end: 5, text: 'Huuum! Oi, amiguinhos! Vamos desenhar um sorvetão gigante de 3 bolas?' },
      { start: 5, end: 12, text: 'Passo 1: Faça um triângulo comprido para baixo e a borda da casquinha!' },
      { start: 12, end: 19, text: 'Passo 2: Desenhe a primeira bola bem grandona e redonda em cima da casquinha.' },
      { start: 19, end: 27, text: 'Passo 3: Empilhe mais duas bolas fofinhas lá no alto!' },
      { start: 27, end: 37, text: 'Passo 4: Coloque olhinhos alegres e sorrisos fofos nas bolas de sorvete!' },
      { start: 37, end: 46, text: 'Passo 5: Uma cereja vermelha no topo e o xadrez da casquinha crocante!' },
      { start: 46, end: 54, text: 'Passo 6: Espalhe granuladinhos coloridos por cima...' },
      { start: 54, end: 62, text: '...e pinte com morango, menta, baunilha e casquinha dourada!' },
      { start: 62, end: 70, text: 'Delícia! Seu sorvetão ficou maravilhoso! ❤' },
    ],
    elements: [
      // Fills (Step 6 paint)
      { step: 6, kind: 'fill', styleKey: 'cone', d: 'M152 252 H268 L210 388 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'coneRim', d: 'M146 246 Q210 260 274 246 L268 264 Q210 276 152 264 Z', phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'pink', d: oval(210, 222, 64, 42), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'mint', d: oval(210, 174, 52, 36), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'cream', d: oval(210, 132, 40, 30), phase: 'paint' },
      { step: 6, kind: 'fill', styleKey: 'cherry', d: circle(210, 94, 14), phase: 'paint' },

      // Step 1: Cone & Rim
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M152 258 L210 388 L268 258' },
      { step: 1, kind: 'stroke', styleKey: 'l', d: 'M146 246 Q210 260 274 246 L268 264 Q210 276 152 264 Z' },

      // Step 2: Bottom Scoop
      { step: 2, kind: 'stroke', styleKey: 'l', d: 'M148 242 C142 204 172 180 210 180 C248 180 278 204 272 242' },

      // Step 3: Middle & Top Scoops
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M160 192 C154 158 180 138 210 138 C240 138 266 158 260 192' },
      { step: 3, kind: 'stroke', styleKey: 'l', d: 'M172 146 C168 118 188 102 210 102 C232 102 252 118 248 146' },

      // Step 4: Cute Kawaii Faces
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(192, 170, 4.5) + circle(228, 170, 4.5) },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M201 180 Q210 188 219 180' },
      { step: 4, kind: 'fill', styleKey: 'dark', d: circle(184, 218, 4.5) + circle(236, 218, 4.5) },
      { step: 4, kind: 'stroke', styleKey: 'l3', d: 'M199 226 Q210 235 221 226' },

      // Step 5: Cherry & Waffle Pattern
      { step: 5, kind: 'stroke', styleKey: 'l', d: circle(210, 94, 14) },
      { step: 5, kind: 'stroke', styleKey: 'l3', d: 'M210 80 Q218 66 232 68' },
      { step: 5, kind: 'stroke', styleKey: 'waffle', d: 'M166 280 L226 346 M184 272 L240 318 M254 280 L194 346 M236 272 L180 318' },

      // Step 6: Sprinkles (Detail)
      { step: 6, kind: 'stroke', styleKey: 'sp', d: 'M188 124 L196 128 M224 122 L232 128 M206 116 L214 114 M170 212 L176 206 M244 208 L252 214', phase: 'detail' },
    ],
  },
];
