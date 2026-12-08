import React, { useMemo, useState } from 'react';
import { DrawingProject } from '../types/drawing';

interface DrawingSelectorProps {
  drawings: DrawingProject[];
  selectedId: string;
  onSelect: (drawing: DrawingProject) => void;
}

export const DrawingSelector: React.FC<DrawingSelectorProps> = ({
  drawings,
  selectedId,
  onSelect,
}) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(drawings.map((d) => d.category)));
    return ['Todos', ...unique];
  }, [drawings]);

  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const filteredDrawings = useMemo(() => {
    if (activeCategory === 'Todos') return drawings;
    return drawings.filter((d) => d.category === activeCategory);
  }, [drawings, activeCategory]);

  return (
    <section id="galeria" className="mt-10 pt-8 border-t border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Galeria de Desenhos Passo a Passo
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Escolha um personagem para assistir, praticar ou gravar em Full HD 1920×1080 para o seu canal.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
          role="tablist"
          aria-label="Filtrar desenhos por categoria"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredDrawings.map((drawing) => {
          const isSelected = drawing.id === selectedId;
          const [cx, cy] = drawing.center ?? [210, 258];
          const viewBox = `${cx - 170} ${cy - 145} 340 290`;

          return (
            <button
              key={drawing.id}
              type="button"
              onClick={() => onSelect(drawing)}
              className={`group text-left rounded-2xl bg-white p-4 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isSelected
                  ? 'ring-2 ring-sky-500 shadow-md'
                  : 'border border-slate-200 hover:border-sky-300 hover:shadow-sm'
              }`}
            >
              <div
                className="w-full aspect-16/10 rounded-xl overflow-hidden flex items-center justify-center mb-3"
                style={{
                  background: `linear-gradient(180deg, ${drawing.theme.bgTop}, ${drawing.theme.bgBottom})`,
                }}
              >
                <svg
                  viewBox={viewBox}
                  className="w-full h-full p-2 transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                >
                  {drawing.elements.map((el, idx) => {
                    if (el.kind === 'fill') {
                      return (
                        <path
                          key={idx}
                          d={el.d}
                          fill={drawing.colorMap[el.styleKey] || '#111111'}
                        />
                      );
                    }
                    const st = drawing.strokeMap[el.styleKey] || {
                      color: '#111111',
                      width: 4,
                      alpha: 1,
                    };
                    return (
                      <path
                        key={idx}
                        d={el.d}
                        fill="none"
                        stroke={st.color}
                        strokeWidth={st.width}
                        strokeOpacity={st.alpha}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    );
                  })}
                </svg>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900 truncate">
                  {drawing.name}
                </h3>
                {isSelected && (
                  <span className="text-xs font-semibold text-sky-600 whitespace-nowrap shrink-0">
                    Em exibição
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <span>{drawing.category}</span>
                <span aria-hidden="true">·</span>
                <span>6 passos</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{drawing.duration}s</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
