import React, { useEffect, useMemo, useState } from 'react';
import { DRAWINGS } from './data/drawings';
import { DrawingProject, MusicMood, StepNumber } from './types/drawing';
import { DrawingStudioPlayer } from './components/DrawingStudioPlayer';
import { DrawingSelector } from './components/DrawingSelector';
import { ThumbnailCreator } from './components/ThumbnailCreator';
import { SeoTool } from './components/SeoTool';

type WorkspaceTab = 'studio' | 'thumbnail' | 'seo';

const MUSIC_LABELS: Array<{ id: MusicMood; label: string }> = [
  { id: 'alegre', label: 'Xilofone Alegre' },
  { id: 'caixinha', label: 'Caixinha de Música' },
  { id: 'aventura', label: 'Aventura Divertida' },
];

export default function App() {
  const [selectedDrawing, setSelectedDrawing] = useState<DrawingProject>(DRAWINGS[0]);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('studio');
  const [currentTime, setCurrentTime] = useState<number>(61.5);
  const [channelHandle, setChannelHandle] = useState<string>(() => {
    try {
      return localStorage.getItem('desenhaKids_channelHandle') || '@DesenhaKids';
    } catch {
      return '@DesenhaKids';
    }
  });
  const [customTitle, setCustomTitle] = useState<string>('');
  const [musicMood, setMusicMood] = useState<MusicMood>(DRAWINGS[0].musicMood);
  const [recordRequestNonce, setRecordRequestNonce] = useState<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem('desenhaKids_channelHandle', channelHandle);
    } catch {
      // Ignore storage failures
    }
  }, [channelHandle]);

  const handleSelectDrawing = (drawing: DrawingProject) => {
    setSelectedDrawing(drawing);
    setCustomTitle('');
    setMusicMood(drawing.musicMood);
    setCurrentTime(61.5);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeaderExport = () => {
    if (activeTab !== 'studio') {
      setActiveTab('studio');
      setTimeout(() => setRecordRequestNonce((n) => n + 1), 80);
    } else {
      setRecordRequestNonce((n) => n + 1);
    }
  };

  const activeStep = useMemo(() => {
    let step = 0;
    for (let k = 1 as StepNumber; k <= 6; k = (k + 1) as StepNumber) {
      if (currentTime >= selectedDrawing.stepWindows[k][0]) {
        step = k;
      }
    }
    return step;
  }, [currentTime, selectedDrawing.stepWindows]);

  const handleJumpToStep = (step: StepNumber) => {
    setCurrentTime(selectedDrawing.stepWindows[step][1] - 0.15);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f8fb] text-slate-900">
      {/* Top Bar: 3-Zone Contract */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-8">
          <a
            href="#estudio"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('studio');
            }}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Estúdio Desenha Kids
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#estudio"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('studio');
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'studio' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              Estúdio 1920×1080
            </a>
            <a
              href="#thumbnail"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('thumbnail');
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'thumbnail' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              Criador de Thumbnail
            </a>
            <a
              href="#seo"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('seo');
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'seo' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              SEO YouTube Kids
            </a>
            <a
              href="#galeria"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Galeria ({DRAWINGS.length})
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleHeaderExport}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Exportar Vídeo 1080p
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Studio Header & Workspace Switcher */}
        <div
          id="estudio"
          className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              {customTitle.trim() || selectedDrawing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mt-1">
              <span>{selectedDrawing.name}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedDrawing.category}</span>
              <span aria-hidden="true">·</span>
              <span>Nível: {selectedDrawing.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Layout 1920×1080 (16:9)</span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Ferramentas do estúdio"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-xl self-start md:self-auto"
          >
            {(
              [
                { id: 'studio', label: 'Estúdio Vídeo 1080p' },
                { id: 'thumbnail', label: 'Criador de Thumbnail' },
                { id: 'seo', label: 'SEO YouTube Kids' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Workspace Tool */}
        {activeTab === 'studio' && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
            {/* Left Zone: 1920x1080 Stage & Controls */}
            <DrawingStudioPlayer
              project={selectedDrawing}
              channelHandle={channelHandle}
              customTitle={customTitle}
              musicMood={musicMood}
              currentTime={currentTime}
              onTimeChange={setCurrentTime}
              recordRequestNonce={recordRequestNonce}
            />

          {/* Right Zone: Step Guide & Kids Channel Customization */}
          <aside className="space-y-5">
            {/* Step-by-step pedagogical list */}
            <section
              id="passos"
              className="bg-white border border-slate-200 rounded-2xl p-4"
            >
              <div className="flex items-baseline justify-between mb-3">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Guia Passo a Passo
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  6 etapas
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {([1, 2, 3, 4, 5, 6] as StepNumber[]).map((step) => {
                  const [l1, l2] = selectedDrawing.stepLabels[step - 1];
                  const caption = selectedDrawing.captions.find(
                    (c) =>
                      c.start >= selectedDrawing.stepWindows[step][0] &&
                      c.start < selectedDrawing.stepWindows[step][1]
                  );
                  const isCurrent = activeStep === step;

                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => handleJumpToStep(step)}
                      className={`w-full text-left py-2.5 px-2.5 rounded-xl transition-colors cursor-pointer ${
                        isCurrent ? 'bg-sky-50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-bold ${
                            isCurrent ? 'text-sky-800' : 'text-slate-800'
                          }`}
                        >
                          {step}. {l1} {l2}
                        </span>
                        <span className="text-xs text-slate-400 tabular-nums shrink-0">
                          {selectedDrawing.stepWindows[step][0]}s
                        </span>
                      </div>
                      {caption && (
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                          {caption.text}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Kids Channel Customization */}
            <section
              id="canal"
              className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4"
            >
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Personalizar Canal Kids
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Ajuste o título, a marca do seu canal e a trilha sonora do vídeo 1920×1080.
                </p>
              </div>

              <div className="space-y-3">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Título no vídeo
                  </span>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder={selectedDrawing.title}
                    maxLength={44}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Nome / @ do Canal (marca d&apos;água)
                  </span>
                  <input
                    type="text"
                    value={channelHandle}
                    onChange={(e) => setChannelHandle(e.target.value)}
                    placeholder="Ex: @CanalDesenhaKids"
                    maxLength={28}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
                  />
                </label>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Trilha Sonora Alegre
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {MUSIC_LABELS.map((item) => {
                      const active = musicMood === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMusicMood(item.id)}
                          className={`text-left px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-sky-50 border-sky-400 text-sky-900'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
        )}

        {activeTab === 'thumbnail' && (
          <ThumbnailCreator
            project={selectedDrawing}
            channelHandle={channelHandle}
          />
        )}

        {activeTab === 'seo' && (
          <SeoTool
            project={selectedDrawing}
            channelHandle={channelHandle}
          />
        )}

        {/* Full Gallery of Characters */}
        <DrawingSelector
          drawings={DRAWINGS}
          selectedId={selectedDrawing.id}
          onSelect={handleSelectDrawing}
        />
      </main>
    </div>
  );
}
