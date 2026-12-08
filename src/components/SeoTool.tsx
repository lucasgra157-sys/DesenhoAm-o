import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Plus, RotateCcw } from 'lucide-react';
import { DrawingProject } from '../types/drawing';
import { generateKidsSeoPackage } from '../utils/seoGenerator';

interface SeoToolProps {
  project: DrawingProject;
  channelHandle: string;
}

const YOUTUBE_TAGS_LIMIT = 500;

export const SeoTool: React.FC<SeoToolProps> = ({ project, channelHandle }) => {
  const seo = useMemo(
    () => generateKidsSeoPackage(project, channelHandle),
    [project, channelHandle]
  );

  const [selectedTitle, setSelectedTitle] = useState<string>(seo.titleSuggestions[0]);
  const [description, setDescription] = useState<string>(seo.description);
  const [activeTags, setActiveTags] = useState<string[]>(seo.suggestedTags);
  const [customTagInput, setCustomTagInput] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'title' | 'desc' | 'tags' | null>(null);
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    kids: true,
    thumb: false,
    chapters: true,
    tags: true,
  });

  // Reset fields whenever selected drawing or channel handle changes
  useEffect(() => {
    setSelectedTitle(seo.titleSuggestions[0]);
    setDescription(seo.description);
    setActiveTags(seo.suggestedTags);
  }, [seo]);

  const tagsString = useMemo(() => activeTags.join(', '), [activeTags]);
  const tagsLength = tagsString.length;

  const copyToClipboard = (text: string, field: 'title' | 'desc' | 'tags') => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    });
  };

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddCustomTag = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customTagInput.trim().toLowerCase();
    if (!clean) return;
    if (!activeTags.includes(clean)) {
      setActiveTags((prev) => [...prev, clean]);
    }
    setCustomTagInput('');
  };

  const titleLen = selectedTitle.trim().length;
  const titleIdeal = titleLen >= 35 && titleLen <= 68;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-6 items-start">
      {/* Left: Titles + Description Editor */}
      <div className="space-y-5">
        {/* Title Builder */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Título Otimizado para YouTube Kids
              </h2>
              <p className="text-xs text-slate-500">
                Escolha uma variação ou edite mantendo a palavra-chave principal no início.
              </p>
            </div>
            <span
              className={`text-xs font-semibold tabular-nums ${
                titleIdeal ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {titleLen} caracteres {titleIdeal ? '· Ideal para celular' : '· Recomendado: 35–68'}
            </span>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={selectedTitle}
              onChange={(e) => setSelectedTitle(e.target.value)}
              maxLength={100}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => copyToClipboard(selectedTitle, 'title')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-sky-600 text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedField === 'title' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {copiedField === 'title' ? 'Copiado!' : 'Copiar Título'}
            </button>
          </div>

          <div className="space-y-1.5 pt-1">
            <span className="block text-xs font-semibold text-slate-600">
              Sugestões de alto clique para {project.name}:
            </span>
            <div className="grid grid-cols-1 gap-1.5">
              {seo.titleSuggestions.map((suggestion) => {
                const isSelected = selectedTitle === suggestion;
                return (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setSelectedTitle(suggestion)}
                    className={`text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-sky-50 border-sky-400 text-sky-900 font-semibold'
                        : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{suggestion}</span>
                    <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                      {suggestion.length} chars
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Description & Auto Chapters */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Descrição com Capítulos Automáticos
              </h2>
              <p className="text-xs text-slate-500">
                Inclui os horários exatos dos 6 passos do vídeo de {project.duration} segundos e hashtags.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDescription(seo.description)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restaurar
              </button>
              <button
                type="button"
                onClick={() => copyToClipboard(description, 'desc')}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedField === 'desc' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedField === 'desc' ? 'Copiada!' : 'Copiar Descrição'}
              </button>
            </div>
          </div>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={12}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed focus:bg-white focus:border-sky-500 focus:outline-none font-sans"
          />
        </section>
      </div>

      {/* Right: Tag Builder + YouTube Kids Checklist */}
      <aside className="space-y-5">
        <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Tags do Vídeo
            </h2>
            <span
              className={`text-xs font-semibold tabular-nums ${
                tagsLength > YOUTUBE_TAGS_LIMIT ? 'text-rose-600' : 'text-slate-500'
              }`}
            >
              {tagsLength} / {YOUTUBE_TAGS_LIMIT} caracteres
            </span>
          </div>

          {/* Add custom tag */}
          <form onSubmit={handleAddCustomTag} className="flex gap-1.5">
            <input
              type="text"
              value={customTagInput}
              onChange={(e) => setCustomTagInput(e.target.value)}
              placeholder="Adicionar palavra-chave..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-white hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Incluir
            </button>
          </form>

          {/* Interactive tag toggles */}
          <div className="flex flex-wrap gap-1.5">
            {Array.from(new Set([...seo.suggestedTags, ...activeTags])).map((tag) => {
              const included = activeTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                    included
                      ? 'bg-sky-50 border-sky-300 text-sky-900 font-medium'
                      : 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={activeTags.length === 0}
            onClick={() => copyToClipboard(tagsString, 'tags')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {copiedField === 'tags' ? (
              <Check className="w-4 h-4" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            {copiedField === 'tags'
              ? 'Tags copiadas!'
              : `Copiar ${activeTags.length} tags para YouTube`}
          </button>
        </section>

        {/* Publishing Checklist */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Checklist Canal Kids
          </h2>
          <div className="space-y-2 text-xs text-slate-700">
            {[
              {
                key: 'kids',
                label: 'Marcar "Sim, é conteúdo para crianças" no YouTube Studio',
              },
              {
                key: 'thumb',
                label: 'Subir Thumbnail com contorno adesivo e texto grande',
              },
              {
                key: 'chapters',
                label: 'Incluir capítulos 00:00 dos 6 passos na descrição',
              },
              {
                key: 'tags',
                label: 'Usar até 500 caracteres em tags de busca infantil',
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start gap-2.5 cursor-pointer py-1"
              >
                <input
                  type="checkbox"
                  checked={!!checklist[item.key]}
                  onChange={(e) =>
                    setChecklist((prev) => ({
                      ...prev,
                      [item.key]: e.target.checked,
                    }))
                  }
                  className="mt-0.5 accent-sky-600 w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="leading-relaxed">{item.label}</span>
              </label>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
};
