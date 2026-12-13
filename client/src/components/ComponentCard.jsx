import React, { useState } from 'react';
import { Bookmark, Check, Code2, Copy, Maximize2 } from 'lucide-react';
import LivePreviewRenderer from './LivePreviewRenderer';
import { usePreferencesStore } from '../store/usePreferencesStore';

export default function ComponentCard({
  component,
  onInspect,
  onCopy,
  onTagClick,
}) {
  const [copied, setCopied] = useState(false);
  const { globalPreviewBg, preferredFramework, toggleBookmark, isBookmarked } =
    usePreferencesStore();

  const saved = isBookmarked(component.slug);

  const handleQuickCopy = async (e) => {
    e.stopPropagation();
    const codeToCopy =
      preferredFramework === 'htmlCss'
        ? component.code?.htmlCss
        : component.code?.reactTailwind;

    await onCopy(component, codeToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    toggleBookmark(component);
  };

  return (
    <div
      onClick={() => onInspect(component)}
      className="group relative flex flex-col rounded-2xl border border-subtle bg-card overflow-hidden hover:border-brand-primary/50 hover:shadow-[0_12px_36px_rgba(0,0,0,0.22),0_0_20px_rgba(99,102,241,0.12)] transition-all duration-300 cursor-pointer"
    >
      {/* Live Isolated Preview Area */}
      <div className="relative border-b border-subtle">
        <LivePreviewRenderer
          htmlCss={component.code?.htmlCss}
          bgMode={globalPreviewBg}
          heightClass="h-52"
          interactive={true}
        />

        {/* Floating Top-Right Quick Actions */}
        <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={handleBookmark}
            className={`p-2 rounded-lg backdrop-blur-md border transition-all ${
              saved
                ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-300'
                : 'bg-slate-950/80 border-white/10 text-slate-300 hover:text-white hover:border-white/25'
            }`}
            title={saved ? 'Remove from Saved' : 'Save Component'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-indigo-400' : ''}`} />
          </button>

          <button
            onClick={handleQuickCopy}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-950/85 hover:bg-brand-primary backdrop-blur-md border border-white/10 hover:border-indigo-400 text-[11px] font-semibold text-slate-100 hover:text-white transition-all"
            title={`Quick copy (${
              preferredFramework === 'htmlCss' ? 'HTML + CSS' : 'React + Tailwind'
            })`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Category Badge Bottom-Left */}
        <div className="absolute bottom-2.5 left-2.5 z-20 pointer-events-none">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider bg-slate-950/80 border border-white/10 text-slate-200 backdrop-blur-md">
            {component.category}
          </span>
        </div>

        {/* Inspect Trigger Bottom-Right */}
        <div className="absolute bottom-2.5 right-2.5 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-brand-primary text-white shadow-lg backdrop-blur-md">
            <Maximize2 className="w-3 h-3" />
            Playground
          </span>
        </div>
      </div>

      {/* Card Footer Metadata */}
      <div className="p-4 flex flex-col gap-2.5 flex-1 justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-ink group-hover:text-brand-fg transition-colors line-clamp-1">
              {component.title}
            </h3>
            <span className="shrink-0 flex items-center gap-1 text-[11px] font-mono text-muted">
              <Code2 className="w-3 h-3 text-muted" />
              {component.copyCount || 0}
            </span>
          </div>
          <p className="text-xs text-muted line-clamp-1 mt-1">
            {component.description}
          </p>
        </div>

        {/* Clickable Redirect Tags */}
        <div className="flex items-center gap-1.5 flex-wrap pt-1">
          {(component.tags || []).slice(0, 3).map((tag) => (
            <button
              key={tag}
              onClick={(e) => {
                e.stopPropagation();
                onTagClick(tag);
              }}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-elevated hover:bg-indigo-500/15 text-muted hover:text-brand-fg border border-subtle hover:border-brand-primary/35 transition-colors"
              title={`Filter all components tagged #${tag}`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
