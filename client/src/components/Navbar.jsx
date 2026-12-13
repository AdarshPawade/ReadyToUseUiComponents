import React, { useEffect, useRef } from 'react';
import {
  Bookmark,
  Code2,
  Grid,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { usePreferencesStore } from '../store/usePreferencesStore';

export default function Navbar({
  searchQuery,
  onSearchChange,
  totalCount,
  onOpenBookmarks,
  onResetHome,
}) {
  const searchInputRef = useRef(null);
  const {
    appTheme,
    toggleAppTheme,
    preferredFramework,
    setPreferredFramework,
    globalPreviewBg,
    setGlobalPreviewBg,
    bookmarks,
  } = usePreferencesStore();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-subtle bg-page/85 backdrop-blur-xl transition-colors">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          onClick={onResetHome}
          className="flex items-center gap-3 shrink-0 text-left group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 p-[1px] shadow-[0_0_18px_rgba(99,102,241,0.35)]">
            <div className="w-full h-full rounded-[11px] bg-page flex items-center justify-center">
              <Zap className="w-4 h-4 text-brand-fg fill-indigo-400/30" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-ink group-hover:text-brand-fg transition-colors">
                ReadyUI
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/10 text-brand-fg border border-indigo-500/25">
                <Sparkles className="w-2.5 h-2.5" />
                {totalCount > 0 ? `${totalCount}+ Components` : 'Zero Auth'}
              </span>
            </div>
            <p className="hidden md:block text-[11px] text-muted">
              Copy-paste UI primitives • No login required
            </p>
          </div>
        </button>

        {/* Instant Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search buttons, gen-z, bento, ai-ui, 3d..."
            className="w-full rounded-xl border border-subtle bg-card pl-10 pr-16 py-2 text-sm text-ink placeholder-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all"
          />
          {searchQuery ? (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink p-0.5 rounded"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="hidden sm:flex items-center gap-1 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <kbd className="px-1.5 py-0.5 rounded border border-subtle bg-elevated text-[10px] font-mono text-muted">
                ⌘K
              </kbd>
            </div>
          )}
        </div>

        {/* Preferences, App Theme & Bookmarks */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Framework Switcher */}
          <div
            className="hidden xl:flex items-center rounded-xl border border-subtle bg-card p-1"
            title="Default copy & code format"
          >
            <button
              onClick={() => setPreferredFramework('reactTailwind')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                preferredFramework === 'reactTailwind'
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              React
            </button>
            <button
              onClick={() => setPreferredFramework('htmlCss')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                preferredFramework === 'htmlCss'
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              HTML/CSS
            </button>
          </div>

          {/* Global Preview Canvas Toggle */}
          <div
            className="hidden md:flex items-center rounded-xl border border-subtle bg-card p-1"
            title="Global preview canvas background"
          >
            <button
              onClick={() => setGlobalPreviewBg('dark')}
              className={`p-1.5 rounded-lg transition-all ${
                globalPreviewBg === 'dark'
                  ? 'bg-elevated text-brand-fg shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
              title="Dark preview canvas"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setGlobalPreviewBg('light')}
              className={`p-1.5 rounded-lg transition-all ${
                globalPreviewBg === 'light'
                  ? 'bg-slate-200 text-slate-900 shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
              title="Light preview canvas"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setGlobalPreviewBg('checkerboard')}
              className={`p-1.5 rounded-lg transition-all ${
                globalPreviewBg === 'checkerboard'
                  ? 'bg-elevated text-brand-accentFg shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
              title="Checkerboard transparent canvas"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* App UI Theme Toggle (Dark Primary / Light Secondary) */}
          <button
            onClick={toggleAppTheme}
            className="p-2 rounded-xl border border-subtle bg-card hover:bg-elevated text-muted hover:text-ink transition-all"
            title={`Switch to ${appTheme === 'dark' ? 'Light' : 'Dark'} UI theme`}
            aria-label="Toggle app theme"
          >
            {appTheme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>

          {/* Bookmarks Drawer Button */}
          <button
            onClick={onOpenBookmarks}
            className="relative flex items-center gap-2 px-3 py-2 rounded-xl border border-subtle bg-card hover:bg-elevated hover:border-brand-primary/40 text-xs font-medium text-ink transition-all"
          >
            <Bookmark
              className={`w-4 h-4 ${
                bookmarks.length > 0
                  ? 'text-brand-fg fill-indigo-500'
                  : 'text-muted'
              }`}
            />
            <span className="hidden md:inline">Saved</span>
            {bookmarks.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-primary text-white min-w-[18px] text-center">
                {bookmarks.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
