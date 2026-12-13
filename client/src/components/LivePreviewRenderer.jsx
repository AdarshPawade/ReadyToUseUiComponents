import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Strips any potentially unsafe executable tags, inline event handlers,
 * or javascript: URIs from component HTML before rendering inside srcDoc.
 */
function sanitizePreviewHtml(rawHtml = '') {
  return String(rawHtml)
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<(iframe|object|embed|meta|base|link)[^>]*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*["']?\s*(javascript|vbscript|data:text\/html):[^"'>\s]*/gi, '$1="#"');
}

function isSafeHex(val) {
  return typeof val === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(val);
}

/**
 * Isolated Live Preview Renderer
 * Renders component HTML + CSS inside a strictly sandboxed iframe (allow-scripts only,
 * no same-origin/top-navigation/popups) with CSP and IntersectionObserver pause control.
 */
export default function LivePreviewRenderer({
  htmlCss = '',
  bgMode = 'dark',
  heightClass = 'h-52',
  interactive = true,
  className = '',
}) {
  const containerRef = useRef(null);
  const iframeRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasLoadedOnce(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);
        if (visible) {
          setHasLoadedOnce(true);
        }
      },
      { rootMargin: '180px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: 'READYUI_SET_PAUSED', paused: !isVisible },
        '*'
      );
    }
  }, [isVisible]);

  useEffect(() => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: 'READYUI_SET_BG', bgMode },
        '*'
      );
    }
  }, [bgMode]);

  const sanitizedContent = useMemo(() => sanitizePreviewHtml(htmlCss), [htmlCss]);

  const srcDoc = useMemo(() => {
    const safeCustomHex = isSafeHex(bgMode) ? bgMode : null;
    const initialBgCss =
      bgMode === 'light'
        ? 'background-color: #f1f5f9; color: #0f172a;'
        : bgMode === 'checkerboard'
        ? `
          background-color: #0d0f17;
          background-image: linear-gradient(45deg, #1b1f2e 25%, transparent 25%),
                            linear-gradient(-45deg, #1b1f2e 25%, transparent 25%),
                            linear-gradient(45deg, transparent 75%, #1b1f2e 75%),
                            linear-gradient(-45deg, transparent 75%, #1b1f2e 75%);
          background-size: 20px 20px;
          background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
        `
        : safeCustomHex
        ? `background-color: ${safeCustomHex};`
        : 'background-color: #090b10;';

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:;" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  *, *::before, *::after {
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    ${initialBgCss}
    transition: background-color 0.2s ease;
  }
  body {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .preview-stage {
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: 100%;
    max-height: 100%;
  }
  body.is-paused *, body.is-paused *::before, body.is-paused *::after {
    animation-play-state: paused !important;
  }
  body.bg-dark {
    background-color: #090b10;
    background-image: radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.08), transparent 70%);
  }
  body.bg-light {
    background-color: #f1f5f9;
    background-image: radial-gradient(circle at 50% 0%, rgba(79, 70, 229, 0.06), transparent 70%);
  }
  body.bg-checkerboard {
    background-color: #0d0f17;
    background-image: linear-gradient(45deg, #1b1f2e 25%, transparent 25%),
                      linear-gradient(-45deg, #1b1f2e 25%, transparent 25%),
                      linear-gradient(45deg, transparent 75%, #1b1f2e 75%),
                      linear-gradient(-45deg, transparent 75%, #1b1f2e 75%);
    background-size: 20px 20px;
    background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
  }
</style>
</head>
<body class="${bgMode === 'light' ? 'bg-light' : bgMode === 'checkerboard' ? 'bg-checkerboard' : safeCustomHex ? '' : 'bg-dark'}">
  <div class="preview-stage">
    ${sanitizedContent}
  </div>
  <script>
    window.addEventListener('message', function(event) {
      if (!event.data || typeof event.data !== 'object') return;
      if (event.data.type === 'READYUI_SET_PAUSED') {
        document.body.classList.toggle('is-paused', Boolean(event.data.paused));
      }
      if (event.data.type === 'READYUI_SET_BG') {
        var mode = event.data.bgMode;
        document.body.classList.remove('bg-dark', 'bg-light', 'bg-checkerboard');
        document.body.style.backgroundColor = '';
        document.body.style.backgroundImage = '';
        if (mode === 'light') {
          document.body.classList.add('bg-light');
        } else if (mode === 'checkerboard') {
          document.body.classList.add('bg-checkerboard');
        } else if (typeof mode === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(mode)) {
          document.body.style.backgroundColor = mode;
        } else {
          document.body.classList.add('bg-dark');
        }
      }
    });

    document.addEventListener('submit', function(e) {
      e.preventDefault();
    });
    document.addEventListener('click', function(e) {
      var anchor = e.target && e.target.closest ? e.target.closest('a') : null;
      if (anchor) {
        e.preventDefault();
      }
    });
  </script>
</body>
</html>`;
  }, [sanitizedContent]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${heightClass} overflow-hidden select-none ${className}`}
    >
      {hasLoadedOnce ? (
        <iframe
          ref={iframeRef}
          title="Component Live Preview"
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          className={`w-full h-full border-0 ${interactive ? 'pointer-events-auto' : 'pointer-events-none'}`}
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#090b10]">
          <div className="w-6 h-6 rounded-full border-2 border-indigo-500/30 border-t-indigo-500 animate-spin" />
        </div>
      )}
    </div>
  );
}
