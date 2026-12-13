/**
 * Modern Gen-Z Developer UI Component Generator
 * Generates 60+ trend-forward components: AI Prompt Bars, Bento Grid Cards,
 * Neo-Brutalist Pop Widgets, Aura Mesh Gradients, Kinetic Reaction Pills,
 * and CLI / DevTools Status Terminals.
 */

export function generateGenZComponents() {
  const items = [];

  // 1. AI Prompt & Copilots Input Bars (15 variations)
  const aiPrompts = [
    { name: 'Aura AI Copilot Prompt Bar', placeholder: 'Ask AI to refactor this hook...', badge: 'GPT-5', accent: '#6366f1', glow: '#22d3ee' },
    { name: 'Neon Synth Prompt Composer', placeholder: 'Generate Tailwind Bento grid...', badge: 'Claude', accent: '#a855f7', glow: '#ec4899' },
    { name: 'Emerald Code Agent Input', placeholder: 'Explain stack trace line 42...', badge: 'Agent', accent: '#10b981', glow: '#06b6d4' },
    { name: 'Solar Raycast AI Search', placeholder: 'Run natural language SQL...', badge: '⌘Space', accent: '#f59e0b', glow: '#ef4444' },
    { name: 'Vibe Coding Prompt Capsule', placeholder: 'Ship dark-mode SaaS landing...', badge: 'Vibe', accent: '#06b6d4', glow: '#6366f1' },
    { name: 'Minimal Linear AI Command', placeholder: 'Triage 14 open GitHub issues...', badge: 'Auto', accent: '#818cf8', glow: '#38bdf8' },
    { name: 'Cyberpunk Neural Prompt', placeholder: 'Synthesize shader GLSL code...', badge: 'Neural', accent: '#f43f5e', glow: '#a855f7' },
    { name: 'Lime DevOps Copilot Input', placeholder: 'Generate Kubernetes manifest...', badge: 'K8s AI', accent: '#84cc16', glow: '#10b981' },
    { name: 'Sky Vector DB Query Bar', placeholder: 'Semantic search embeddings...', badge: 'Vector', accent: '#0ea5e9', glow: '#6366f1' },
    { name: 'Fuchsia Design-to-Code Bar', placeholder: 'Convert Figma frame to JSX...', badge: 'Figma', accent: '#d946ef', glow: '#fb923c' },
    { name: 'Teal PR Reviewer Prompt', placeholder: 'Audit diff for XSS & SQLi...', badge: 'SecAI', accent: '#14b8a6', glow: '#22d3ee' },
    { name: 'Amber Latency Debugger Bar', placeholder: 'Profile slow React renders...', badge: 'Perf', accent: '#eab308', glow: '#f97316' },
    { name: 'Hot Pink Component Generator', placeholder: 'Build animated 3D pricing card...', badge: 'Magic', accent: '#ec4899', glow: '#8b5cf6' },
    { name: 'Cobalt Docs Assistant Bar', placeholder: 'Search Next.js App Router docs...', badge: 'Docs', accent: '#3b82f6', glow: '#06b6d4' },
    { name: 'Monochrome Vercel v0 Prompt', placeholder: 'Prompt a UI component...', badge: 'v0', accent: '#f8fafc', glow: '#94a3b8' },
  ];

  aiPrompts.forEach((p, i) => {
    const btnText = p.accent === '#f8fafc' ? '#090a0f' : '#ffffff';
    items.push({
      title: p.name,
      slug: `genz-ai-prompt-${i + 1}`,
      category: 'inputs',
      tags: ['gen-z', 'ai-ui', 'aura', 'developer-tools', 'inputs'],
      description: `Modern Gen-Z AI copilot prompt bar featuring ambient aura border glow, model pill badge, and instant submit state.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React, { useState } from 'react';
import { Sparkles, ArrowUp } from 'lucide-react';

export default function ${p.name.replace(/[^a-zA-Z]/g, '')}() {
  const [prompt, setPrompt] = useState('');

  return (
    <div className="relative w-80 p-[1.5px] rounded-2xl bg-gradient-to-r from-[${p.accent}] via-[${p.glow}] to-[${p.accent}] shadow-[0_0_24px_${p.accent}33]">
      <div className="flex items-center gap-2 rounded-[14px] bg-[#0d1017] px-3 py-2">
        <Sparkles className="w-4 h-4 text-[${p.accent}] shrink-0" />
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="${p.placeholder}"
          className="flex-1 bg-transparent text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
        />
        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-800 text-slate-300">
          ${p.badge}
        </span>
        <button className="p-1.5 rounded-lg bg-[${p.accent}] text-[${btnText}] hover:opacity-90 transition-opacity">
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.genz-ai-wrap-${i} {
  width: 280px;
  padding: 1.5px;
  border-radius: 16px;
  background: linear-gradient(90deg, ${p.accent}, ${p.glow}, ${p.accent});
  box-shadow: 0 0 22px ${p.accent}33;
}
.genz-ai-inner-${i} {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 14px;
  background: #0d1017;
}
.genz-ai-input-${i} {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  color: #f8fafc;
  font-size: 12px;
  outline: none;
}
.genz-ai-badge-${i} {
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 10px;
  font-family: monospace;
  background: #1e293b;
  color: #cbd5e1;
}
.genz-ai-send-${i} {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  border: none;
  background: ${p.accent};
  color: ${btnText};
  font-weight: 700;
  cursor: pointer;
}
</style>

<div class="genz-ai-wrap-${i}">
  <div class="genz-ai-inner-${i}">
    <span style="color:${p.accent};font-size:14px;">✦</span>
    <input class="genz-ai-input-${i}" type="text" placeholder="${p.placeholder}" />
    <span class="genz-ai-badge-${i}">${p.badge}</span>
    <button class="genz-ai-send-${i}">↑</button>
  </div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 420) + 180,
    });
  });

  // 2. Bento Grid Stat & Mesh Aura Cards (15 variations)
  const bentoThemes = [
    { name: 'Bento Edge Latency Tile', metric: '0.4ms', label: 'P99 Global Edge', trend: '-18%', c1: '#6366f1', c2: '#06b6d4' },
    { name: 'GitHub Streak Bento Tile', metric: '142d', label: 'Commit Streak', trend: '+12%', c1: '#10b981', c2: '#84cc16' },
    { name: 'AI Tokens Burn Bento Card', metric: '2.4M', label: 'Tokens / Sec', trend: '+44%', c1: '#a855f7', c2: '#ec4899' },
    { name: 'Zero-Downtime Uptime Bento', metric: '99.99%', label: 'Cluster SLA', trend: 'LIVE', c1: '#06b6d4', c2: '#3b82f6' },
    { name: 'Core Web Vitals Score Tile', metric: '100', label: 'Lighthouse Perf', trend: 'A+', c1: '#84cc16', c2: '#10b981' },
    { name: 'MRR Velocity Bento Widget', metric: '$48.2k', label: 'Monthly Recurring', trend: '+29%', c1: '#f59e0b', c2: '#eab308' },
    { name: 'Active WebSockets Bento', metric: '84.9k', label: 'Live Channels', trend: '+8%', c1: '#0ea5e9', c2: '#6366f1' },
    { name: 'Bundle Size Diet Tile', metric: '4.1kB', label: 'Gzipped Core', trend: '-32%', c1: '#14b8a6', c2: '#10b981' },
    { name: 'Blocked Threats Bento', metric: '19,402', label: 'WAF Mitigated', trend: 'SAFE', c1: '#ef4444', c2: '#f97316' },
    { name: 'GPU Utilization Mesh Card', metric: '94%', label: 'H100 Cluster', trend: 'PEAK', c1: '#d946ef', c2: '#8b5cf6' },
    { name: 'Cache Hit Ratio Bento', metric: '98.7%', label: 'Redis Edge', trend: '+3.1%', c1: '#3b82f6', c2: '#22d3ee' },
    { name: 'Deploy Frequency Bento', metric: '42/day', label: 'Main Branch', trend: 'FAST', c1: '#ec4899', c2: '#f43f5e' },
    { name: 'Open Source Stars Bento', metric: '31.4k', label: 'GitHub Stars', trend: '+620', c1: '#eab308', c2: '#f59e0b' },
    { name: 'API Error Budget Bento', metric: '0.01%', label: '5xx Rate', trend: 'OK', c1: '#22c55e', c2: '#14b8a6' },
    { name: 'Build Time Speedup Bento', metric: '1.8s', label: 'Turbopack Cold', trend: '-64%', c1: '#818cf8', c2: '#c084fc' },
  ];

  bentoThemes.forEach((b, i) => {
    items.push({
      title: b.name,
      slug: `genz-bento-card-${i + 1}`,
      category: 'cards',
      tags: ['gen-z', 'bento-grid', 'mesh-gradient', 'aura', 'developer-tools'],
      description: `A high-contrast Bento Grid telemetry card with subtle mesh aura gradient, crisp monospace KPI, and status pill.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${b.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="relative group w-64 rounded-2xl border border-white/10 bg-[#121520] p-5 overflow-hidden hover:border-[${b.c1}]/50 transition-all duration-300">
      <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-[${b.c1}]/25 to-[${b.c2}]/20 blur-2xl group-hover:scale-125 transition-transform duration-500" />
      <div className="relative z-10 flex items-center justify-between mb-3">
        <span className="text-[11px] font-medium text-slate-400">${b.label}</span>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[${b.c1}]/15 text-[${b.c1}] border border-[${b.c1}]/30">
          ${b.trend}
        </span>
      </div>
      <div className="relative z-10 text-3xl font-extrabold tracking-tight font-mono text-white">
        ${b.metric}
      </div>
      <div className="relative z-10 mt-3 h-1 w-full rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[${b.c1}] to-[${b.c2}]" />
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.bento-card-${i} {
  position: relative;
  width: 245px;
  padding: 18px;
  border-radius: 16px;
  background: #121520;
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  transition: border-color 0.25s, transform 0.25s;
}
.bento-card-${i}:hover {
  border-color: ${b.c1};
  transform: translateY(-2px);
}
.bento-aura-${i} {
  position: absolute;
  top: -32px;
  right: -32px;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: radial-gradient(circle, ${b.c1}44, ${b.c2}11, transparent 70%);
  filter: blur(16px);
}
.bento-top-${i} {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.bento-label-${i} { font-size: 11px; color: #94a3b8; }
.bento-pill-${i} {
  padding: 2px 7px;
  border-radius: 9999px;
  font-size: 10px;
  font-weight: 700;
  font-family: monospace;
  color: ${b.c1};
  background: ${b.c1}22;
  border: 1px solid ${b.c1}44;
}
.bento-val-${i} {
  position: relative;
  font-size: 28px;
  font-weight: 800;
  font-family: monospace;
  color: #f8fafc;
}
.bento-bar-${i} {
  margin-top: 12px;
  height: 4px;
  border-radius: 9999px;
  background: #1e293b;
  overflow: hidden;
}
.bento-fill-${i} {
  width: 76%;
  height: 100%;
  background: linear-gradient(90deg, ${b.c1}, ${b.c2});
}
</style>

<div class="bento-card-${i}">
  <div class="bento-aura-${i}"></div>
  <div class="bento-top-${i}">
    <span class="bento-label-${i}">${b.label}</span>
    <span class="bento-pill-${i}">${b.trend}</span>
  </div>
  <div class="bento-val-${i}">${b.metric}</div>
  <div class="bento-bar-${i}"><div class="bento-fill-${i}"></div></div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 390) + 160,
    });
  });

  // 3. Neo-Brutalism Gen-Z Pop Buttons & Badges (15 variations)
  const neoPopThemes = [
    { name: 'Neo-Brutal Acid Sticker Button', label: 'SHIP IT FAST', bg: '#bef264', shadow: '#4d7c0f' },
    { name: 'Cyber Pop Bubblegum CTA', label: 'CLONE REPO', bg: '#f472b6', shadow: '#9d174d' },
    { name: 'Electric Cyan Zine Button', label: 'JOIN DISCORD', bg: '#22d3ee', shadow: '#0e7490' },
    { name: 'Solar Yellow Indie Hacker', label: 'LAUNCH DAY', bg: '#fde047', shadow: '#a16207' },
    { name: 'Lavender Pixel Pop Action', label: 'TRY PLAYGROUND', bg: '#c084fc', shadow: '#6b21a8' },
    { name: 'Tangerine Retro Sticker', label: 'FORK SANDBOX', bg: '#fb923c', shadow: '#9a3412' },
    { name: 'Mint Gum Pop Trigger', label: 'NPM INSTALL', bg: '#34d399', shadow: '#065f46' },
    { name: 'Coral Punch Action Pill', label: 'STAR ON GITHUB', bg: '#fb7185', shadow: '#9f1239' },
    { name: 'Sky Blue Brutal CTA', label: 'READ DOCS', bg: '#38bdf8', shadow: '#0369a1' },
    { name: 'Cream Paper Brutalist Tag', label: 'ZERO CONFIG', bg: '#fef3c7', shadow: '#92400e' },
    { name: 'Hyper Violet Pop Pill', label: 'OPEN TERMINAL', bg: '#a78bfa', shadow: '#5b21b6' },
    { name: 'Neon Teal Arcade Trigger', label: 'DEPLOY EDGE', bg: '#2dd4bf', shadow: '#115e59' },
    { name: 'Fuchsia Indie Pop CTA', label: 'GET API KEY', bg: '#e879f9', shadow: '#86198f' },
    { name: 'Amber Gold Pop Stamp', label: 'PRO UNLOCKED', bg: '#fbbf24', shadow: '#92400e' },
    { name: 'Ice White Stark Brutal', label: 'COPY SNIPPET', bg: '#f1f5f9', shadow: '#475569' },
  ];

  neoPopThemes.forEach((n, i) => {
    items.push({
      title: n.name,
      slug: `genz-neo-brutal-${i + 1}`,
      category: 'buttons',
      tags: ['gen-z', 'neo-brutalism', 'kinetic', '3d', 'buttons'],
      description: `Bold Gen-Z neo-brutalist sticker button with crisp dark outline, hard offset shadow, and snappy press physics.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${n.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <button className="px-6 py-3 rounded-xl bg-[${n.bg}] text-slate-950 font-black text-xs tracking-wider uppercase border-2 border-slate-950 shadow-[4px_4px_0px_${n.shadow}] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_${n.shadow}] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150">
      ${n.label}
    </button>
  );
}`,
        htmlCss: `<style>
.neo-pop-${i} {
  padding: 12px 24px;
  border-radius: 12px;
  background: ${n.bg};
  color: #090a0f;
  font-weight: 900;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 2px solid #090a0f;
  box-shadow: 4px 4px 0px ${n.shadow};
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.neo-pop-${i}:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px ${n.shadow};
}
.neo-pop-${i}:active {
  transform: translate(3px, 3px);
  box-shadow: 0px 0px 0px ${n.shadow};
}
</style>

<button class="neo-pop-${i}">${n.label}</button>`,
      },
      copyCount: Math.floor(Math.random() * 360) + 140,
    });
  });

  // 4. Kinetic Micro-Interaction Pills & Dev Terminal Chips (15 variations)
  const kineticWidgets = [
    { name: 'Kinetic Deploy Ready Pill', cmd: 'npx readyui@latest init', status: 'READY', color: '#10b981' },
    { name: 'Live Dev Server Port Pill', cmd: 'localhost:5173', status: 'HMR ON', color: '#6366f1' },
    { name: 'Kinetic Docker Up Capsule', cmd: 'docker compose up -d', status: 'HEALTHY', color: '#06b6d4' },
    { name: 'Git Push Main Ticker', cmd: 'git push origin main', status: 'SYNCED', color: '#a855f7' },
    { name: 'Vitest Passing Badge', cmd: '42/42 tests passed', status: '100%', color: '#84cc16' },
    { name: 'Zero-Auth Session Pill', cmd: 'localStorage synced', status: 'LOCAL', color: '#f59e0b' },
    { name: 'Edge Cold Start Timer', cmd: 'region: iad1 • 11ms', status: 'FAST', color: '#0ea5e9' },
    { name: 'Kinetic Biome Lint Badge', cmd: '0 errors • 0 warnings', status: 'CLEAN', color: '#14b8a6' },
    { name: 'Tailwind JIT Watch Pill', cmd: 'rebuilt in 14ms', status: 'JIT', color: '#38bdf8' },
    { name: 'WebAssembly Worker Chip', cmd: 'wasm-simd active', status: '60FPS', color: '#ec4899' },
    { name: 'TypeScript Strict Mode Pill', cmd: 'tsc --noEmit pass', status: 'STRICT', color: '#3b82f6' },
    { name: 'Kinetic Rate Guard Chip', cmd: 'helmet + csp active', status: 'SHIELD', color: '#22c55e' },
    { name: 'Prisma Studio Tunnel Pill', cmd: 'schema pushed', status: 'MIGRATED', color: '#818cf8' },
    { name: 'OpenAI Stream Chunk Chip', cmd: 'ttft: 140ms', status: 'STREAM', color: '#d946ef' },
    { name: 'Bun Runtime Turbo Pill', cmd: 'bun install (0.3s)', status: 'TURBO', color: '#fbbf24' },
  ];

  kineticWidgets.forEach((k, i) => {
    items.push({
      title: k.name,
      slug: `genz-kinetic-pill-${i + 1}`,
      category: 'animations',
      tags: ['gen-z', 'kinetic', 'micro-interaction', 'developer-tools', 'animations'],
      description: `An animated developer telemetry capsule with live pulse dot, monospace CLI snippet, and hover kinetic lift.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${k.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="group inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#121520] border border-white/10 hover:border-[${k.color}]/60 hover:-translate-y-0.5 shadow-lg transition-all duration-200 cursor-pointer">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[${k.color}] opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[${k.color}]" />
      </span>
      <code className="text-xs font-mono text-slate-200">${k.cmd}</code>
      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[${k.color}]/15 text-[${k.color}]">
        ${k.status}
      </span>
    </div>
  );
}`,
        htmlCss: `<style>
.kinetic-pill-${i} {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 9999px;
  background: #121520;
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}
.kinetic-pill-${i}:hover {
  transform: translateY(-2px);
  border-color: ${k.color};
  box-shadow: 0 8px 24px ${k.color}25;
}
.kinetic-dot-${i} {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${k.color};
  box-shadow: 0 0 8px ${k.color};
  animation: kpulse-${i} 1.5s infinite;
}
@keyframes kpulse-${i} {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.25); }
}
.kinetic-cmd-${i} {
  font-family: monospace;
  font-size: 12px;
  color: #e2e8f0;
}
.kinetic-status-${i} {
  padding: 2px 8px;
  border-radius: 9999px;
  font-size: 10px;
  font-weight: 700;
  background: ${k.color}22;
  color: ${k.color};
}
</style>

<div class="kinetic-pill-${i}">
  <span class="kinetic-dot-${i}"></span>
  <code class="kinetic-cmd-${i}">${k.cmd}</code>
  <span class="kinetic-status-${i}">${k.status}</span>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 350) + 150,
    });
  });

  return items;
}
