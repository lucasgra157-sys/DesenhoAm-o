import { DrawingProject, StepNumber } from '../types/drawing';

export interface SeoPackage {
  titleSuggestions: string[];
  description: string;
  suggestedTags: string[];
  hashtags: string[];
}

function formatTimestamp(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function normalizeTag(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function getIndefiniteArticle(name: string): string {
  const lower = name.toLowerCase().trim();
  const feminineIds = [
    'borboleta', 'tartaruga', 'joaninha', 'árvore', 'rena', 'abelhinha', 'bruxinha',
    'capivara', 'onça', 'galinha', 'ovelha', 'arara', 'bailarina', 'carinha',
    'sanfona', 'pipa', 'bolhas', 'maçã', 'banana', 'melancia', 'cenoura',
    'mochila', 'caneca', 'roda-gigante', 'baleia', 'sereia', 'escavadeira',
    'coxinha', 'peteca', 'estrela', 'páscoa', 'festa junina',
  ];
  if (feminineIds.some((prefix) => lower.startsWith(prefix))) {
    return 'uma';
  }
  return 'um';
}

export function generateKidsSeoPackage(
  project: DrawingProject,
  channelHandle: string
): SeoPackage {
  const name = project.name;
  const lowerName = name.toLowerCase();
  const article = getIndefiniteArticle(name);
  const cleanHandle = channelHandle.trim() || '@DesenhaKids';
  const categoryLower = project.category.toLowerCase();

  const titleSuggestions = [
    `Como Desenhar ${article} ${name} Passo a Passo | Desenho Fácil para Crianças`,
    `Desenhe ${article} ${name} em 6 Passos Simples! (Aula de Desenho Infantil)`,
    `Como Desenhar ${name} Bem Fácil e Fofo – Passo a Passo Completo`,
    `Aprenda a Desenhar ${article} ${name} Colorido | Canal Kids Passo a Passo`,
    `Desenho Fácil: Como Fazer ${article} ${name} para Crianças (Muito Fácil!)`,
  ];

  const stepChapters = ([1, 2, 3, 4, 5, 6] as StepNumber[])
    .map((step) => {
      const time = formatTimestamp(project.stepWindows[step][0]);
      const [l1, l2] = project.stepLabels[step - 1];
      return `${time} - Passo ${step}: ${l1} ${l2}`;
    })
    .join('\n');

  const finalTime = formatTimestamp(project.stepWindows[6][1]);

  const hashtags = [
    '#ComoDesenhar',
    '#DesenhoPassoAPasso',
    '#DesenhoInfantil',
    `#${name.replace(/\s+/g, '')}`,
    '#DesenhoFacil',
  ];

  const description = `Olá, amiguinhos! 🎨✨ No vídeo de hoje do ${cleanHandle}, vamos aprender juntos como desenhar ${article} ${lowerName} super legal, bem fácil e passo a passo!

Pegue seu papel, lápis, borracha e lápis de cor ou canetinhas para desenhar junto com a gente!

📌 Capítulos deste vídeo:
00:00 - Boas-vindas
${stepChapters}
${finalTime} - Desenho colorido e finalizado!

💡 Dica para papais, mamães e professores:
Este tutorial foi criado especialmente para crianças desenvolverem a coordenação motora, a criatividade e o gosto pelas artes em 6 passos simples e divertidos.

👍 Se você gostou do desenho de hoje, deixe seu joinha, inscreva-se no canal ${cleanHandle} e conte nos comentários qual desenho você quer aprender no próximo vídeo!

${hashtags.join(' ')}`;

  const rawTags = [
    `como desenhar ${lowerName}`,
    `desenhar ${lowerName} passo a passo`,
    `como desenhar ${lowerName} facil`,
    `${lowerName} desenho para criancas`,
    'como desenhar passo a passo',
    'desenho facil para criancas',
    'aula de desenho infantil',
    'desenhos simples para desenhar',
    'aprender a desenhar',
    'desenho kawaii facil',
    `desenho de ${categoryLower}`,
    'canal kids desenho',
    'desenho para colorir',
    'passo a passo infantil',
    normalizeTag(`desenhe ${lowerName}`),
  ];

  // Deduplicate tags cleanly
  const seen = new Set<string>();
  const suggestedTags: string[] = [];
  rawTags.forEach((tag) => {
    const clean = tag.trim();
    if (clean && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      suggestedTags.push(clean);
    }
  });

  return {
    titleSuggestions,
    description,
    suggestedTags,
    hashtags,
  };
}
