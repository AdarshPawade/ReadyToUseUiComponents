import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Bookmark,
  Check,
  Code2,
  Copy,
  Download,
  FileCode2,
  Grid,
  Hash,
  Monitor,
  Moon,
  Package,
  Palette,
  Smartphone,
  Sun,
  Tablet,
  Terminal,
  X,
} from 'lucide-react';
import LivePreviewRenderer from './LivePreviewRenderer';
import CodeBlock from './CodeBlock';
import { usePreferencesStore } from '../store/usePreferencesStore';

const VIEWPORT_WIDTHS = {
  mobile: '375px',
  tablet: '768px',
  desktop: '100%',
};

export default function CodePlaygroundModal({
  component,
  onClose,
  onCopy,
  onTagClick,
}) {
  const { preferredFramework, globalPreviewBg, toggleBookmark, isBookmarked } =
    usePreferencesStore();

  const [activeTab, setActiveTab] = useState(
    preferredFramework === 'htmlCss' ? 'htmlCss' : 'reactTailwind'
  );
  const [previewBg, setPreviewBg] = useState(
    component?.previewBg || globalPreviewBg || 'dark'
  );
  const [customHex, setCustomHex] = useState('#111827');
  const [viewport, setViewport] = useState('desktop');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!component) return;
    setActiveTab(preferredFramework === 'htmlCss' ? 'htmlCss' : 'reactTailwind');
    setPreviewBg(globalPreviewBg || component.previewBg || 'dark');
  }, [component, preferredFramework, globalPreviewBg]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!component) return null;

  const saved = isBookmarked(component.slug);
  const deps = component.dependencies || [];
  const installCommand =
    deps.length > 0
      ? `npm install ${deps.join(' ')}`
      : '# Zero external dependencies required — pure Tailwind / CSS!';

  const activeCode =
    activeTab === 'reactTailwind'
      ? component.code?.reactTailwind || ''
      : activeTab === 'htmlCss'
      ? component.code?.htmlCss || ''
      : installCommand;

  const handleCopyClick = async () => {
    await onCopy(component, activeCode);
    setCopied(true);
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { y: 0.7 },
      colors: ['#6366f1', '#06b6d4', '#10b981'],
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const isReact = activeTab === 'reactTailwind';
    const safeTitle = String(component.title || 'Component').replace(/[<>&"']/g, '');
    const content = isReact
      ? component.code?.reactTailwind || ''
      : `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #090b10;
      font-family: system-ui, sans-serif;
    }
  </style>
</head>
<body>
${component.code?.htmlCss || ''}
</body>
</html>`;

    const ext = isReact ? 'jsx' : 'html';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${component.slug}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl border border-subtle bg-card shadow-[0_24px_80px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-subtle bg-elevated">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-base sm:text-lg font-bold text-ink truncate">
                  {component.title}
                </h2>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider bg-indigo-500/15 border border-indigo-500/30 text-brand-fg">
                  {component.category}
                </span>
                <span className="text-xs font-mono text-muted">
                  {component.copyCount || 0} copies
                </span>
              </div>
              <p className="text-xs text-muted mt-0.5 truncate">
                {component.description}
              </p>
              {/* Clickable Tags inside Playground */}
              {Array.isArray(component.tags) && component.tags.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap mt-2">
                  {component.tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        if (onTagClick) {
                          onTagClick(tag);
                        }
                      }}
                      className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[10px] font-medium bg-card hover:bg-indigo-500/15 text-muted hover:text-brand-fg border border-subtle hover:border-brand-primary/40 transition-colors"
                      title={`Redirect to #${tag} components`}
                    >
                      <Hash className="w-2.5 h-2.5 opacity-60" />
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => toggleBookmark(component)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                  saved
                    ? 'bg-indigo-500/20 border-indigo-500/40 text-brand-fg'
                    : 'bg-card border-subtle text-ink hover:border-strong'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${saved ? 'fill-indigo-400' : ''}`}
                />
                <span className="hidden sm:inline">
                  {saved ? 'Saved' : 'Save'}
                </span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl border border-subtle bg-card text-muted hover:text-ink hover:border-strong transition-all"
                aria-label="Close playground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Split Body */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-y-auto lg:overflow-hidden">
            {/* Left: Interactive Live Preview & Controls */}
            <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-subtle bg-page">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-subtle bg-elevated">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-medium text-muted mr-1">
                    Canvas:
                  </span>
                  <button
                    onClick={() => setPreviewBg('dark')}
                    className={`p-1.5 rounded-lg text-xs transition-all ${
                      previewBg === 'dark'
                        ? 'bg-brand-primary text-white'
                        : 'bg-card text-muted hover:text-ink'
                    }`}
                    title="Dark canvas"
                  >
                    <Moon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setPreviewBg('light')}
                    className={`p-1.5 rounded-lg text-xs transition-all ${
                      previewBg === 'light'
                        ? 'bg-slate-200 text-slate-900'
                        : 'bg-card text-muted hover:text-ink'
                    }`}
                    title="Light canvas"
                  >
                    <Sun className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setPreviewBg('checkerboard')}
                    className={`p-1.5 rounded-lg text-xs transition-all ${
                      previewBg === 'checkerboard'
                        ? 'bg-cyan-600 text-white'
                        : 'bg-card text-muted hover:text-ink'
                    }`}
                    title="Checkerboard transparent canvas"
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>

                  <label
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-card border border-subtle cursor-pointer hover:border-strong transition-all"
                    title="Pick custom background hex color"
                  >
                    <Palette className="w-3 h-3 text-muted" />
                    <input
                      type="color"
                      value={customHex}
                      onChange={(e) => {
                        setCustomHex(e.target.value);
                        setPreviewBg(e.target.value);
                      }}
                      className="w-4 h-4 rounded cursor-pointer bg-transparent border-0 p-0"
                    />
                    <span className="text-[10px] font-mono text-muted uppercase">
                      {previewBg.startsWith('#') ? previewBg : 'Hex'}
                    </span>
                  </label>
                </div>

                {/* Viewport Resizer */}
                <div className="flex items-center gap-1 rounded-lg bg-card p-1 border border-subtle">
                  <button
                    onClick={() => setViewport('mobile')}
                    className={`p-1.5 rounded-md transition-all ${
                      viewport === 'mobile'
                        ? 'bg-brand-primary text-white'
                        : 'text-muted hover:text-ink'
                    }`}
                    title="Mobile viewport (375px)"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewport('tablet')}
                    className={`p-1.5 rounded-md transition-all ${
                      viewport === 'tablet'
                        ? 'bg-brand-primary text-white'
                        : 'text-muted hover:text-ink'
                    }`}
                    title="Tablet viewport (768px)"
                  >
                    <Tablet className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewport('desktop')}
                    className={`p-1.5 rounded-md transition-all ${
                      viewport === 'desktop'
                        ? 'bg-brand-primary text-white'
                        : 'text-muted hover:text-ink'
                    }`}
                    title="Desktop viewport (100%)"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 min-h-[280px] lg:min-h-[380px] flex items-center justify-center p-4 overflow-auto bg-page">
                <div
                  style={{ width: VIEWPORT_WIDTHS[viewport] }}
                  className="max-w-full h-full min-h-[260px] rounded-xl border border-subtle overflow-hidden shadow-xl transition-all duration-300"
                >
                  <LivePreviewRenderer
                    htmlCss={component.code?.htmlCss}
                    bgMode={previewBg}
                    heightClass="h-full min-h-[260px]"
                    interactive={true}
                  />
                </div>
              </div>
            </div>

            {/* Right: Multi-Format Code Tabs & Export Actions */}
            <div className="flex flex-col bg-card lg:overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-subtle bg-elevated">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setActiveTab('reactTailwind')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeTab === 'reactTailwind'
                        ? 'bg-brand-primary text-white shadow-sm'
                        : 'text-muted hover:text-ink hover:bg-card'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    React + Tailwind
                  </button>
                  <button
                    onClick={() => setActiveTab('htmlCss')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeTab === 'htmlCss'
                        ? 'bg-brand-primary text-white shadow-sm'
                        : 'text-muted hover:text-ink hover:bg-card'
                    }`}
                  >
                    <FileCode2 className="w-3.5 h-3.5" />
                    HTML + CSS
                  </button>
                  <button
                    onClick={() => setActiveTab('dependencies')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeTab === 'dependencies'
                        ? 'bg-brand-primary text-white shadow-sm'
                        : 'text-muted hover:text-ink hover:bg-card'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    Install
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {activeTab !== 'dependencies' && (
                    <button
                      onClick={handleDownloadFile}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-subtle bg-card hover:bg-elevated text-xs font-medium text-ink transition-all"
                      title={`Download as .${
                        activeTab === 'reactTailwind' ? 'jsx' : 'html'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>
                        .{activeTab === 'reactTailwind' ? 'jsx' : 'html'}
                      </span>
                    </button>
                  )}

                  <button
                    onClick={handleCopyClick}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      copied
                        ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                        : 'bg-brand-primary hover:bg-brand-hover text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {activeTab === 'dependencies' ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-subtle bg-elevated p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-ink mb-2">
                        <Terminal className="w-4 h-4 text-brand-fg" />
                        <span>NPM Installation Command</span>
                      </div>
                      <CodeBlock code={installCommand} language="bash" />
                    </div>

                    <div className="rounded-xl border border-subtle bg-elevated p-4 space-y-2 text-xs text-muted">
                      <p className="font-semibold text-ink">
                        Integration Notes:
                      </p>
                      <ul className="list-disc pl-4 space-y-1.5">
                        <li>
                          <strong className="text-ink">React + Tailwind:</strong>{' '}
                          Drop directly into any Vite, Next.js, or Remix project configured with Tailwind CSS v3+.
                        </li>
                        <li>
                          <strong className="text-ink">HTML + Pure CSS:</strong>{' '}
                          Zero framework dependencies — scoped class names prevent collisions in legacy or static sites.
                        </li>
                        {deps.length > 0 && (
                          <li>
                            <strong className="text-ink">Packages used:</strong>{' '}
                            {deps.join(', ')}
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <CodeBlock
                    code={activeCode}
                    language={activeTab === 'reactTailwind' ? 'jsx' : 'markup'}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
