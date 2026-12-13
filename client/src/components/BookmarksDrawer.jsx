import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Copy, ExternalLink, Trash2, X } from 'lucide-react';
import { usePreferencesStore } from '../store/usePreferencesStore';

export default function BookmarksDrawer({
  isOpen,
  onClose,
  onInspect,
  onCopy,
}) {
  const {
    bookmarks,
    toggleBookmark,
    clearBookmarks,
    preferredFramework,
  } = usePreferencesStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md h-full bg-card border-l border-subtle shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-subtle">
              <div className="flex items-center gap-2.5">
                <Bookmark className="w-4 h-4 text-brand-fg fill-indigo-500" />
                <h2 className="text-base font-bold text-ink">
                  Saved Components
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-indigo-500/15 text-brand-fg border border-indigo-500/30">
                  {bookmarks.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {bookmarks.length > 0 && (
                  <button
                    onClick={clearBookmarks}
                    className="text-xs text-semantic-error hover:underline px-2 py-1 rounded-lg transition-colors"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg border border-subtle text-muted hover:text-ink transition-colors"
                  aria-label="Close saved drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {bookmarks.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  <div className="w-12 h-12 rounded-2xl bg-elevated border border-subtle flex items-center justify-center mb-3">
                    <Bookmark className="w-5 h-5 text-muted" />
                  </div>
                  <h3 className="text-sm font-semibold text-ink">
                    No saved components yet
                  </h3>
                  <p className="text-xs text-muted mt-1 max-w-[240px]">
                    Click the bookmark icon on any component card to store it locally in your browser without an account.
                  </p>
                </div>
              ) : (
                bookmarks.map((item) => (
                  <div
                    key={item.slug}
                    className="rounded-xl border border-subtle bg-elevated p-3.5 hover:border-brand-primary/50 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-brand-fg">
                          {item.category}
                        </span>
                        <h4 className="text-sm font-semibold text-ink truncate">
                          {item.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => toggleBookmark(item)}
                        className="p-1.5 rounded-lg text-muted hover:text-semantic-error transition-colors"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => {
                          onInspect(item);
                          onClose();
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-subtle hover:border-strong text-xs font-medium text-ink transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open Playground
                      </button>
                      <button
                        onClick={() => {
                          const code =
                            preferredFramework === 'htmlCss'
                              ? item.code?.htmlCss
                              : item.code?.reactTailwind;
                          onCopy(item, code);
                        }}
                        className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-hover text-xs font-semibold text-white transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
