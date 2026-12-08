import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { DrawingProject } from '../types/drawing';
import {
  renderThumbnailFrame,
  THUMBNAIL_THEMES,
  ThumbnailConfig,
  ThumbnailLayout,
} from '../utils/thumbnailRenderer';

interface ThumbnailCreatorProps {
  project: DrawingProject;
  channelHandle: string;
}

const LAYOUT_OPTIONS: Array<{ id: ThumbnailLayout; label: string }> = [
  { id: 'destaque', label: 'Destaque Gigante' },
  { id: 'antes_depois', label: 'Antes → Depois' },
  { id: 'passos', label: '3 Mini Passos' },
];

export const ThumbnailCreator: React.FC<ThumbnailCreatorProps> = ({
  project,
  channelHandle,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [resolution, setResolution] = useState<'1280x720' | '1920x1080'>('1280x720');
  const [layout, setLayout] = useState<ThumbnailLayout>('destaque');
  const [themeId, setThemeId] = useState<string>('sol');
  const [headline, setHeadline] = useState<string>(`DESENHE UM ${project.name.toUpperCase()}!`);
  const [badgeText, setBadgeText] = useState<string>('6 PASSOS FÁCEIS');
  const [showRays, setShowRays] = useState(true);
  const [showStickerBorder, setShowStickerBorder] = useState(true);
  const [showSparkles, setShowSparkles] = useState(true);
  const [showHandle, setShowHandle] = useState(true);

  // Sync default headline when user picks a different character
  useEffect(() => {
    setHeadline(`DESENHE UM ${project.name.toUpperCase()}!`);
  }, [project.id, project.name]);

  const dimensions = useMemo(() => {
    return resolution === '1920x1080'
      ? { width: 1920, height: 1080 }
      : { width: 1280, height: 720 };
  }, [resolution]);

  const config: ThumbnailConfig = useMemo(
    () => ({
      layout,
      themeId,
      headline,
      badgeText,
      channelHandle,
      showRays,
      showStickerBorder,
      showSparkles,
      showHandle,
    }),
    [
      layout,
      themeId,
      headline,
      badgeText,
      channelHandle,
      showRays,
      showStickerBorder,
      showSparkles,
      showHandle,
    ]
  );

  useEffect(() => {
    let cancelled = false;
    const ensureFont =
      document.fonts && document.fonts.load
        ? document.fonts.load('700 96px Fredoka').catch(() => {})
        : Promise.resolve();

    ensureFont.then(() => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!ctx) return;
      renderThumbnailFrame(ctx, project, config);
    });

    return () => {
      cancelled = true;
    };
  }, [project, config, dimensions]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `thumbnail-${project.id}-${resolution}.png`;
    a.click();
  };

  const headlinePresets = [
    `DESENHE UM ${project.name.toUpperCase()}!`,
    `${project.name.toUpperCase()} SUPER FÁCIL!`,
    'DESENHE EM 6 PASSOS!',
    'VAMOS DESENHAR JUNTOS!',
  ];

  const badgePresets = [
    '6 PASSOS FÁCEIS',
    'PARA CRIANÇAS',
    'PASSO A PASSO',
    'MUITO FÁCIL!',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-6 items-start">
      {/* Left: Live Thumbnail Preview Stage */}
      <div className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-100">
            <canvas
              ref={canvasRef}
              width={dimensions.width}
              height={dimensions.height}
              className="w-full h-full block"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Resolução:</span>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setResolution('1280x720')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                    resolution === '1280x720'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  1280×720 (YouTube)
                </button>
                <button
                  type="button"
                  onClick={() => setResolution('1920x1080')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                    resolution === '1920x1080'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  1920×1080 (Full HD)
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Baixar Thumbnail PNG
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-500 px-1">
          Dica de clique alto: thumbnails com contorno branco tipo adesivo, fundo em raios vibrantes e texto curto de até 4 palavras se destacam mesmo nas telas pequenas do YouTube Kids.
        </p>
      </div>

      {/* Right: Thumbnail Design Controls */}
      <aside className="bg-white border border-slate-200 rounded-2xl p-4 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Personalizar Thumbnail
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Ajuste o estilo visual e baixe a capa pronta para o YouTube.
          </p>
        </div>

        {/* Layout Selector */}
        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-1.5">
            Modelo de Composição
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {LAYOUT_OPTIONS.map((opt) => {
              const active = layout === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLayout(opt.id)}
                  className={`px-2 py-2 text-xs font-semibold rounded-lg border transition-colors text-center cursor-pointer ${
                    active
                      ? 'bg-sky-50 border-sky-400 text-sky-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme Colors */}
        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-1.5">
            Paleta Chamativa
          </span>
          <div className="grid grid-cols-3 gap-2">
            {THUMBNAIL_THEMES.map((t) => {
              const active = themeId === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full shrink-0 border border-black/10"
                    style={{
                      background: `linear-gradient(135deg, ${t.bgCenter}, ${t.bgEdge})`,
                    }}
                  />
                  <span className="text-xs font-medium text-slate-800 truncate">
                    {t.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Headline Text */}
        <div className="space-y-2">
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Chamada Principal
            </span>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              maxLength={36}
              placeholder="DESENHE FÁCIL!"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {headlinePresets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setHeadline(preset)}
                className="px-2 py-1 text-[11px] font-medium rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Badge Text */}
        <div className="space-y-2">
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Selo de Destaque
            </span>
            <input
              type="text"
              value={badgeText}
              onChange={(e) => setBadgeText(e.target.value)}
              maxLength={24}
              placeholder="6 PASSOS FÁCEIS"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {badgePresets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setBadgeText(preset)}
                className="px-2 py-1 text-[11px] font-medium rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Effects Toggles */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Efeitos Visuais
          </span>
          <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer py-1">
            <span>Raios solares no fundo</span>
            <input
              type="checkbox"
              checked={showRays}
              onChange={(e) => setShowRays(e.target.checked)}
              className="accent-sky-600 w-4 h-4 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer py-1">
            <span>Contorno adesivo branco</span>
            <input
              type="checkbox"
              checked={showStickerBorder}
              onChange={(e) => setShowStickerBorder(e.target.checked)}
              className="accent-sky-600 w-4 h-4 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer py-1">
            <span>Brilhos e estrelinhas</span>
            <input
              type="checkbox"
              checked={showSparkles}
              onChange={(e) => setShowSparkles(e.target.checked)}
              className="accent-sky-600 w-4 h-4 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer py-1">
            <span>Exibir @ do Canal</span>
            <input
              type="checkbox"
              checked={showHandle}
              onChange={(e) => setShowHandle(e.target.checked)}
              className="accent-sky-600 w-4 h-4 cursor-pointer"
            />
          </label>
        </div>
      </aside>
    </div>
  );
};
