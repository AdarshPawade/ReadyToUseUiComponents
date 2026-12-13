import React from 'react';
import {
  Box,
  Compass,
  FileText,
  Hash,
  Layers,
  Loader2,
  MousePointerClick,
  Sparkles,
  ToggleLeft,
} from 'lucide-react';

export const CATEGORY_ITEMS = [
  { id: 'all', label: 'All Components', icon: Layers },
  { id: 'buttons', label: 'Buttons', icon: MousePointerClick },
  { id: 'loaders', label: 'Loaders & Spinners', icon: Loader2 },
  { id: 'animations', label: 'Animations & Micro-interactions', icon: Sparkles },
  { id: 'cards', label: 'Cards & Containers', icon: Box },
  { id: 'forms', label: 'Login & Signup Forms', icon: FileText },
  { id: 'inputs', label: 'Inputs & Toggles', icon: ToggleLeft },
  { id: 'navigation', label: 'Navbars & Modals', icon: Compass },
];

export default function CategorySidebar({
  selectedCategory,
  onSelectCategory,
  selectedTag,
  onSelectTag,
  stats,
  popularTags = [],
}) {
  const total = stats?.total || 0;
  const categoryCounts = stats?.categories || {};

  return (
    <aside className="w-full lg:w-64 shrink-0">
      {/* Mobile / Tablet horizontal category bar */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar">
        {CATEGORY_ITEMS.map((cat) => {
          const Icon = cat.icon;
          const active = selectedCategory === cat.id;
          const count =
            cat.id === 'all' ? total : categoryCounts[cat.id] ?? 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition-all ${active
                  ? 'bg-indigo-500/15 border-indigo-500/40 text-brand-fg shadow-sm'
                  : 'bg-card border-subtle text-muted hover:text-ink hover:border-strong'
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
              <span className="text-[10px] font-mono opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Mobile horizontal tags strip */}
      {popularTags.length > 0 && (
        <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto pb-3 no-scrollbar">
          {popularTags.slice(0, 16).map((item) => {
            const isSelected =
              selectedTag.toLowerCase() === item.tag.toLowerCase();
            return (
              <button
                key={item.tag}
                onClick={() => onSelectTag(isSelected ? '' : item.tag)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap border transition-all ${isSelected
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-brand-accentFg'
                    : 'bg-card border-subtle text-muted hover:text-ink'
                  }`}
              >
                <Hash className="w-2.5 h-2.5 opacity-60" />
                {item.tag}
              </button>
            );
          })}
        </div>
      )}

      {/* Desktop sticky sidebar */}
      <div className="hidden lg:block sticky top-20 space-y-6">
        <div>
          <h3 className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Categories
          </h3>
          <nav className="space-y-1">
            {CATEGORY_ITEMS.map((cat) => {
              const Icon = cat.icon;
              const active = selectedCategory === cat.id;
              const count =
                cat.id === 'all' ? total : categoryCounts[cat.id] ?? 0;

              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${active
                      ? 'bg-indigo-500/15 text-brand-fg border border-indigo-500/30 shadow-sm'
                      : 'text-muted border border-transparent hover:bg-elevated hover:text-ink'
                    }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${active
                          ? 'text-brand-fg'
                          : 'text-muted group-hover:text-ink'
                        }`}
                    />
                    <span className="truncate">{cat.label}</span>
                  </span>
                  <span
                    className={`ml-2 px-1.5 py-0.5 rounded-md text-[10px] font-mono ${active
                        ? 'bg-indigo-500/20 text-brand-fg'
                        : 'bg-elevated text-muted'
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Popular & Modern Tags */}
        {popularTags.length > 0 && (
          <div>
            <div className="px-3 mb-2.5 flex items-center justify-between">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                Browse by Tag
              </h3>
              {selectedTag && (
                <button
                  onClick={() => onSelectTag('')}
                  className="text-[11px] font-medium text-brand-fg hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 px-1 max-h-72 overflow-y-auto">
              {popularTags.map((item) => {
                const isSelected =
                  selectedTag.toLowerCase() === item.tag.toLowerCase();
                return (
                  <button
                    key={item.tag}
                    onClick={() =>
                      onSelectTag(isSelected ? '' : item.tag)
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${isSelected
                        ? 'bg-cyan-500/15 border-cyan-500/40 text-brand-accentFg shadow-sm'
                        : 'bg-card border-subtle text-muted hover:border-strong hover:text-ink'
                      }`}
                    title={`Filter by #${item.tag} (${item.count})`}
                  >
                    <Hash className="w-2.5 h-2.5 opacity-60" />
                    <span>{item.tag}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
