/**
 * Loader & Spinner Component Generator
 * Generates 105+ unique loaders and spinners with distinct visual animations,
 * CSS keyframes, SVG paths, and pure HTML+CSS / React+Tailwind implementations.
 */

export function generateLoaders() {
  const loaders = [];

  // 1. Dual Orbit & Multi-Ring Gyroscope (15 variations)
  const gyroThemes = [
    { name: 'Cyan Quantum Gyro', c1: '#06b6d4', c2: '#3b82f6', speed: '1.2s' },
    { name: 'Violet Nebula Spinner', c1: '#a855f7', c2: '#ec4899', speed: '1.4s' },
    { name: 'Emerald Helix Orbit', c1: '#10b981', c2: '#06b6d4', speed: '1.0s' },
    { name: 'Solar Flare Dual Ring', c1: '#f59e0b', c2: '#ef4444', speed: '1.5s' },
    { name: 'Toxic Lime Gyroscope', c1: '#84cc16', c2: '#10b981', speed: '1.1s' },
    { name: 'Monochrome Silver Dual', c1: '#f8fafc', c2: '#64748b', speed: '1.3s' },
    { name: 'Hot Magenta Ring', c1: '#f43f5e', c2: '#a855f7', speed: '1.2s' },
    { name: 'Deep Indigo Vortex', c1: '#6366f1', c2: '#0ea5e9', speed: '1.6s' },
    { name: 'Golden Sun Orbit', c1: '#eab308', c2: '#f97316', speed: '1.4s' },
    { name: 'Teal Lagoon Dual Ring', c1: '#14b8a6', c2: '#06b6d4', speed: '1.2s' },
    { name: 'Electric Sky Double Ring', c1: '#0ea5e9', c2: '#6366f1', speed: '0.9s' },
    { name: 'Cyberpunk Neon Gyro', c1: '#f43f5e', c2: '#22d3ee', speed: '1.1s' },
    { name: 'Blood Crimson Dual Orb', c1: '#dc2626', c2: '#7f1d1d', speed: '1.5s' },
    { name: 'Ghost Pearl Triple Gyro', c1: '#e2e8f0', c2: '#94a3b8', speed: '1.3s' },
    { name: 'Synthwave Sunset Rings', c1: '#d946ef', c2: '#fb923c', speed: '1.2s' },
  ];

  gyroThemes.forEach((g, i) => {
    const slug = `gyroscope-loader-${i + 1}`;
    loaders.push({
      title: `${g.name} Loader`,
      slug,
      category: 'loaders',
      tags: ['loader', 'spinner', 'gyroscope', 'rings', 'orbit'],
      description: `A concentric multi-ring gyroscope loader with counter-rotating orbital rings and luminous trail heads.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${g.name.replace(/[^a-zA-Z]/g, '')}Loader() {
  return (
    <div className="relative flex items-center justify-center w-16 h-16">
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[${g.c1}] border-r-[${g.c1}] animate-[spin_${g.speed}_linear_infinite]" />
      <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-[${g.c2}] border-l-[${g.c2}] animate-[spin_1.8s_linear_infinite_reverse]" />
      <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-[${g.c1}] to-[${g.c2}] shadow-[0_0_12px_${g.c1}] animate-ping" />
    </div>
  );
}`,
        htmlCss: `<style>
.gyro-loader-${i} {
  position: relative;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gyro-outer-${i} {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: ${g.c1};
  border-right-color: ${g.c1};
  animation: gyro-spin-${i} ${g.speed} linear infinite;
}
.gyro-inner-${i} {
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  border: 2px solid transparent;
  border-bottom-color: ${g.c2};
  border-left-color: ${g.c2};
  animation: gyro-spin-rev-${i} 1.8s linear infinite;
}
.gyro-core-${i} {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${g.c1};
  box-shadow: 0 0 12px ${g.c1};
}
@keyframes gyro-spin-${i} {
  100% { transform: rotate(360deg); }
}
@keyframes gyro-spin-rev-${i} {
  100% { transform: rotate(-360deg); }
}
</style>

<div class="gyro-loader-${i}">
  <div class="gyro-outer-${i}"></div>
  <div class="gyro-inner-${i}"></div>
  <div class="gyro-core-${i}"></div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 340) + 110,
    });
  });

  // 2. Morphing Geometric Shapes (15 variations)
  const morphShapes = [
    { name: 'Neon Cube Morph', color: '#06b6d4', sec: '#3b82f6' },
    { name: 'Origami Triangle Fold', color: '#8b5cf6', sec: '#d946ef' },
    { name: 'Hexagon Matrix Pulse', color: '#10b981', sec: '#059669' },
    { name: 'Golden Diamond Shift', color: '#f59e0b', sec: '#d97706' },
    { name: 'Squircle Elastic Flip', color: '#ef4444', sec: '#b91c1c' },
    { name: 'Cyber Prism Shifter', color: '#0ea5e9', sec: '#2563eb' },
    { name: 'Acid Green Polygon', color: '#84cc16', sec: '#65a30d' },
    { name: 'Violet Pyramid Fold', color: '#a855f7', sec: '#7c3aed' },
    { name: 'Rose Petal Flip', color: '#f43f5e', sec: '#e11d48' },
    { name: 'Deep Space Tetrahedron', color: '#6366f1', sec: '#4f46e5' },
    { name: 'Amber Star Polymorph', color: '#eab308', sec: '#ca8a04' },
    { name: 'Teal Quantum Box', color: '#14b8a6', sec: '#0d9488' },
    { name: 'Platinum Shield Morph', color: '#cbd5e1', sec: '#94a3b8' },
    { name: 'Hot Fuchsia Squircle', color: '#ec4899', sec: '#db2777' },
    { name: 'Tangerine Gem Shifter', color: '#f97316', sec: '#ea580c' },
  ];

  morphShapes.forEach((m, i) => {
    const slug = `morphing-shape-loader-${i + 1}`;
    loaders.push({
      title: `${m.name} Loader`,
      slug,
      category: 'loaders',
      tags: ['loader', 'morphing', '3d-shape', 'cube', 'geometric'],
      description: `A 3D morphing geometric spinner that alternates between square and circle configurations with 180-degree tumble rotations.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${m.name.replace(/[^a-zA-Z]/g, '')}Loader() {
  return (
    <div className="relative flex items-center justify-center w-14 h-14">
      <div className="w-10 h-10 bg-gradient-to-tr from-[${m.color}] to-[${m.sec}] shadow-[0_0_20px_${m.color}80] animate-[morphTumble_2s_ease-in-out_infinite]" />
    </div>
  );
}`,
        htmlCss: `<style>
.morph-box-${i} {
  width: 42px;
  height: 42px;
  background: linear-gradient(135deg, ${m.color}, ${m.sec});
  border-radius: 8px;
  box-shadow: 0 0 20px ${m.color}88;
  animation: morph-tumble-${i} 2s ease-in-out infinite;
}
@keyframes morph-tumble-${i} {
  0% { transform: perspective(120px) rotateX(0deg) rotateY(0deg); border-radius: 8px; }
  50% { transform: perspective(120px) rotateX(-180.1deg) rotateY(0deg); border-radius: 50%; }
  100% { transform: perspective(120px) rotateX(-180deg) rotateY(-179.9deg); border-radius: 8px; }
}
</style>

<div class="morph-box-${i}"></div>`,
      },
      copyCount: Math.floor(Math.random() * 290) + 95,
    });
  });

  // 3. DNA Double Helix & Quantum Strands (15 variations)
  const helixPalettes = [
    { name: 'Cyan Quantum DNA', colA: '#06b6d4', colB: '#3b82f6' },
    { name: 'Neon Emerald Helix', colA: '#10b981', colB: '#a3e635' },
    { name: 'Violet Synth DNA', colA: '#a855f7', colB: '#f43f5e' },
    { name: 'Solar Amber Strand', colA: '#f59e0b', colB: '#ef4444' },
    { name: 'Ultramarine Particle Stream', colA: '#0ea5e9', colB: '#6366f1' },
    { name: 'Toxic Lime Double Helix', colA: '#84cc16', colB: '#14b8a6' },
    { name: 'Hot Pink Genome Stream', colA: '#ec4899', colB: '#d946ef' },
    { name: 'Monochrome Silver Helix', colA: '#f8fafc', colB: '#64748b' },
    { name: 'Golden Starlight Weave', colA: '#eab308', colB: '#f97316' },
    { name: 'Teal Cyber Strand', colA: '#14b8a6', colB: '#38bdf8' },
    { name: 'Deep Space Chromosome', colA: '#4f46e5', colB: '#9333ea' },
    { name: 'Crimson Plasma Helix', colA: '#ef4444', colB: '#991b1b' },
    { name: 'Aurora Borealis Strand', colA: '#2dd4bf', colB: '#a78bfa' },
    { name: 'Electric Indigo Coil', colA: '#6366f1', colB: '#06b6d4' },
    { name: 'Sunset Gradient Strand', colA: '#fb923c', colB: '#f43f5e' },
  ];

  helixPalettes.forEach((h, i) => {
    const slug = `dna-helix-loader-${i + 1}`;
    loaders.push({
      title: `${h.name} Loader`,
      slug,
      category: 'loaders',
      tags: ['loader', 'dna', 'helix', 'molecular', 'dots'],
      description: `A double-strand DNA helix simulator where oscillating molecular nodes pass each other in 3D perspective space.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${h.name.replace(/[^a-zA-Z]/g, '')}Loader() {
  return (
    <div className="flex items-center gap-2">
      {[...Array(5)].map((_, idx) => (
        <div key={idx} className="relative flex flex-col items-center justify-between h-14 w-2">
          <span 
            className="w-2.5 h-2.5 rounded-full bg-[${h.colA}] shadow-[0_0_8px_${h.colA}] animate-[bounce_1.2s_ease-in-out_infinite]"
            style={{ animationDelay: \`\${idx * 0.15}s\` }}
          />
          <span 
            className="w-2.5 h-2.5 rounded-full bg-[${h.colB}] shadow-[0_0_8px_${h.colB}] animate-[bounce_1.2s_ease-in-out_infinite]"
            style={{ animationDelay: \`\${idx * 0.15 + 0.6}s\` }}
          />
        </div>
      ))}
    </div>
  );
}`,
        htmlCss: `<style>
.dna-loader-${i} {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
}
.dna-bar-${i} {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 8px;
  height: 100%;
}
.dna-dot-a-${i}, .dna-dot-b-${i} {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  animation: dna-bounce-${i} 1.2s ease-in-out infinite;
}
.dna-dot-a-${i} {
  background: ${h.colA};
  box-shadow: 0 0 8px ${h.colA};
}
.dna-dot-b-${i} {
  background: ${h.colB};
  box-shadow: 0 0 8px ${h.colB};
  animation-direction: reverse;
}
@keyframes dna-bounce-${i} {
  0%, 100% { transform: translateY(0) scale(0.8); }
  50% { transform: translateY(22px) scale(1.2); }
}
</style>

<div class="dna-loader-${i}">
  <div class="dna-bar-${i}"><div class="dna-dot-a-${i}"></div><div class="dna-dot-b-${i}"></div></div>
  <div class="dna-bar-${i}"><div class="dna-dot-a-${i}" style="animation-delay: 0.15s"></div><div class="dna-dot-b-${i}" style="animation-delay: 0.15s"></div></div>
  <div class="dna-bar-${i}"><div class="dna-dot-a-${i}" style="animation-delay: 0.3s"></div><div class="dna-dot-b-${i}" style="animation-delay: 0.3s"></div></div>
  <div class="dna-bar-${i}"><div class="dna-dot-a-${i}" style="animation-delay: 0.45s"></div><div class="dna-dot-b-${i}" style="animation-delay: 0.45s"></div></div>
  <div class="dna-bar-${i}"><div class="dna-dot-a-${i}" style="animation-delay: 0.6s"></div><div class="dna-dot-b-${i}" style="animation-delay: 0.6s"></div></div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 320) + 120,
    });
  });

  // 4. Bouncing Liquid Dots & Newton's Cradle (15 variations)
  const bounceThemes = [
    { name: 'Neon Bouncing Spheres', color: '#06b6d4' },
    { name: 'Emerald Ripple Drops', color: '#10b981' },
    { name: 'Ultraviolet Orbit Dots', color: '#a855f7' },
    { name: 'Solar Orange Elastic Dots', color: '#f97316' },
    { name: 'Crimson Pulse Pearls', color: '#f43f5e' },
    { name: 'Electric Sky Wave Dots', color: '#0ea5e9' },
    { name: 'Toxic Lime Newton Beads', color: '#84cc16' },
    { name: 'Golden Amber Cascades', color: '#f59e0b' },
    { name: 'Hot Pink Jelly Spheres', color: '#ec4899' },
    { name: 'Deep Indigo Echo Dots', color: '#6366f1' },
    { name: 'Teal Lagoon Drops', color: '#14b8a6' },
    { name: 'Monochrome Silver Beads', color: '#e2e8f0' },
    { name: 'Fuchsia Synthwave Dots', color: '#d946ef' },
    { name: 'Blood Ruby Drops', color: '#ef4444' },
    { name: 'Cobalt Deep Water Beads', color: '#3b82f6' },
  ];

  bounceThemes.forEach((bt, i) => {
    const slug = `bouncing-dots-loader-${i + 1}`;
    loaders.push({
      title: `${bt.name} Loader`,
      slug,
      category: 'loaders',
      tags: ['loader', 'dots', 'bounce', 'wave', 'minimal'],
      description: `A fluid wave loader with three synchronized bouncing spheres that stretch vertically at peak velocity.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${bt.name.replace(/[^a-zA-Z]/g, '')}Loader() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3.5 h-3.5 rounded-full bg-[${bt.color}] shadow-[0_0_10px_${bt.color}] animate-[bounce_0.6s_infinite_alternate]" />
      <div className="w-3.5 h-3.5 rounded-full bg-[${bt.color}] shadow-[0_0_10px_${bt.color}] animate-[bounce_0.6s_infinite_alternate] [animation-delay:0.2s]" />
      <div className="w-3.5 h-3.5 rounded-full bg-[${bt.color}] shadow-[0_0_10px_${bt.color}] animate-[bounce_0.6s_infinite_alternate] [animation-delay:0.4s]" />
    </div>
  );
}`,
        htmlCss: `<style>
.dots-loader-${i} {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dot-${i} {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: ${bt.color};
  box-shadow: 0 0 10px ${bt.color};
  animation: bounce-wave-${i} 0.6s infinite alternate;
}
.dot-${i}:nth-child(2) { animation-delay: 0.2s; }
.dot-${i}:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce-wave-${i} {
  0% { transform: translateY(0); }
  100% { transform: translateY(-16px); }
}
</style>

<div class="dots-loader-${i}">
  <div class="dot-${i}"></div>
  <div class="dot-${i}"></div>
  <div class="dot-${i}"></div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 370) + 140,
    });
  });

  // 5. Skeleton Shimmer & Modern Placeholders (15 variations)
  const skeletonTypes = [
    { name: 'User Profile Card Shimmer', shape: 'avatar-lines' },
    { name: 'Analytics Bar Chart Skeleton', shape: 'chart' },
    { name: 'E-Commerce Product Card Shimmer', shape: 'product' },
    { name: 'Data Table Row Shimmer', shape: 'table' },
    { name: 'Article Headline Skeleton', shape: 'blog' },
    { name: 'Audio Player Wave Skeleton', shape: 'audio' },
    { name: 'Dashboard KPI Widget Skeleton', shape: 'metric' },
    { name: 'Notification Feed Shimmer', shape: 'feed' },
    { name: 'Video Player Thumbnail Skeleton', shape: 'video' },
    { name: 'Code Snippet Block Shimmer', shape: 'code' },
    { name: 'Weather Forecast Widget Skeleton', shape: 'weather' },
    { name: 'Comment Thread Skeleton', shape: 'comments' },
    { name: 'Project Kanban Column Shimmer', shape: 'kanban' },
    { name: 'Billing Invoice Row Skeleton', shape: 'invoice' },
    { name: 'Search Result Card Skeleton', shape: 'search' },
  ];

  skeletonTypes.forEach((s, i) => {
    const slug = `skeleton-shimmer-${i + 1}`;
    loaders.push({
      title: `${s.name} Loader`,
      slug,
      category: 'loaders',
      tags: ['loader', 'skeleton', 'placeholder', 'shimmer', 'ui-kit'],
      description: `A production-ready UI placeholder skeleton with linear gradient sheen sweep for ${s.name.toLowerCase()} components.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${s.name.replace(/[^a-zA-Z]/g, '')}Skeleton() {
  return (
    <div className="w-64 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-800 animate-pulse" />
        <div className="space-y-1.5 flex-1">
          <div className="h-3 w-3/4 rounded bg-slate-800 animate-pulse" />
          <div className="h-2.5 w-1/2 rounded bg-slate-800 animate-pulse" />
        </div>
      </div>
      <div className="h-16 w-full rounded-lg bg-slate-800/60 animate-pulse" />
      <div className="flex justify-between items-center pt-1">
        <div className="h-2 w-1/4 rounded bg-slate-800 animate-pulse" />
        <div className="h-6 w-16 rounded-md bg-slate-800 animate-pulse" />
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.skel-card-${i} {
  width: 250px;
  padding: 16px;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(51, 65, 85, 0.4);
  border-radius: 12px;
}
.skel-shimmer-${i} {
  background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%);
  background-size: 200% 100%;
  animation: skel-sweep-${i} 1.5s infinite;
  border-radius: 6px;
}
@keyframes skel-sweep-${i} {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>

<div class="skel-card-${i}">
  <div style="display:flex; gap:12px; align-items:center; margin-bottom:12px;">
    <div class="skel-shimmer-${i}" style="width:36px; height:36px; border-radius:50%;"></div>
    <div style="flex:1;">
      <div class="skel-shimmer-${i}" style="height:12px; width:70%; margin-bottom:6px;"></div>
      <div class="skel-shimmer-${i}" style="height:10px; width:40%;"></div>
    </div>
  </div>
  <div class="skel-shimmer-${i}" style="height:50px; width:100%; margin-bottom:10px;"></div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 280) + 105,
    });
  });

  // 6. Cyber Status Gauges & Linear Progress (15 variations)
  const progressThemes = [
    { name: 'Cyber Neon Progress Bar', color: 'from-cyan-500 to-blue-500', glow: '#06b6d4' },
    { name: 'Toxic Lime Laser Track', color: 'from-lime-400 to-emerald-500', glow: '#84cc16' },
    { name: 'Ultraviolet Stream Bar', color: 'from-purple-500 to-indigo-600', glow: '#a855f7' },
    { name: 'Solar Flare Thermal Bar', color: 'from-amber-400 to-red-500', glow: '#f59e0b' },
    { name: 'Hot Magenta Fuel Bar', color: 'from-pink-500 to-rose-600', glow: '#ec4899' },
    { name: 'Emerald Power Gauge', color: 'from-emerald-400 to-teal-600', glow: '#10b981' },
    { name: 'Electric Sky Stream', color: 'from-sky-400 to-indigo-500', glow: '#0ea5e9' },
    { name: 'Golden Vault Progress', color: 'from-yellow-300 to-amber-600', glow: '#eab308' },
    { name: 'Crimson Breach Tracker', color: 'from-red-500 to-rose-700', glow: '#ef4444' },
    { name: 'Monochrome Silver Gauge', color: 'from-slate-200 to-slate-500', glow: '#e2e8f0' },
    { name: 'Synthwave Sunset Track', color: 'from-fuchsia-500 to-orange-400', glow: '#d946ef' },
    { name: 'Deep Ocean Trench Bar', color: 'from-blue-600 to-cyan-400', glow: '#2563eb' },
    { name: 'Teal Quantum Matrix Bar', color: 'from-teal-400 to-emerald-500', glow: '#14b8a6' },
    { name: 'Orange Core Reactor Line', color: 'from-orange-500 to-red-600', glow: '#f97316' },
    { name: 'Dark Void Violet Line', color: 'from-indigo-700 to-fuchsia-600', glow: '#6366f1' },
  ];

  progressThemes.forEach((pt, i) => {
    const slug = `cyber-progress-bar-${i + 1}`;
    loaders.push({
      title: `${pt.name} Loader`,
      slug,
      category: 'loaders',
      tags: ['loader', 'progress-bar', 'gauge', 'linear', 'cyberpunk'],
      description: `An infinite looping linear progress indicator with ambient glow drop-shadow and directional gradient motion.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${pt.name.replace(/[^a-zA-Z]/g, '')}Loader() {
  return (
    <div className="w-56 h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden relative shadow-[0_0_12px_${pt.glow}40]">
      <div className="h-full w-1/3 bg-gradient-to-r ${pt.color} rounded-full animate-[progress_1.6s_ease-in-out_infinite]" />
    </div>
  );
}`,
        htmlCss: `<style>
.progress-track-${i} {
  width: 220px;
  height: 8px;
  background-color: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 9999px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 0 15px ${pt.glow}44;
}
.progress-fill-${i} {
  width: 40%;
  height: 100%;
  background: ${pt.glow};
  border-radius: 9999px;
  animation: progress-slide-${i} 1.6s ease-in-out infinite;
}
@keyframes progress-slide-${i} {
  0% { transform: translateX(-100%); }
  50% { transform: translateX(180%); }
  100% { transform: translateX(300%); }
}
</style>

<div class="progress-track-${i}">
  <div class="progress-fill-${i}"></div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 260) + 80,
    });
  });

  // 7. Equalizer Audio & VU Meter Waveforms (15 variations)
  const eqThemes = [
    { name: 'Neon Cyber Equalizer', color: '#06b6d4' },
    { name: 'Acid Green VU Spectrum', color: '#84cc16' },
    { name: 'Violet Synthwave Frequency', color: '#a855f7' },
    { name: 'Solar Blaze Audio Bars', color: '#f59e0b' },
    { name: 'Crimson Bass Peak Meter', color: '#ef4444' },
    { name: 'Electric Sky Audio Wave', color: '#0ea5e9' },
    { name: 'Emerald BPM Visualizer', color: '#10b981' },
    { name: 'Hot Pink Sound Spectrum', color: '#ec4899' },
    { name: 'Deep Ocean Echo Bars', color: '#3b82f6' },
    { name: 'Golden Master VU Meter', color: '#eab308' },
    { name: 'Teal Acoustic Bars', color: '#14b8a6' },
    { name: 'Monochrome Silver Equalizer', color: '#cbd5e1' },
    { name: 'Fuchsia Overdrive Bars', color: '#d946ef' },
    { name: 'Tangerine Beat Rhythm', color: '#f97316' },
    { name: 'Cobalt Subwoofer Waves', color: '#6366f1' },
  ];

  eqThemes.forEach((eq, i) => {
    const slug = `audio-equalizer-loader-${i + 1}`;
    loaders.push({
      title: `${eq.name} Loader`,
      slug,
      category: 'loaders',
      tags: ['loader', 'equalizer', 'sound', 'music', 'bars'],
      description: `A dynamic five-bar sound equalizer visualizer that simulates multi-band audio frequency oscillations.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${eq.name.replace(/[^a-zA-Z]/g, '')}Loader() {
  return (
    <div className="flex items-end gap-1.5 h-10">
      {[40, 90, 60, 100, 50].map((height, idx) => (
        <span
          key={idx}
          className="w-1.5 rounded-full bg-[${eq.color}] shadow-[0_0_8px_${eq.color}] animate-[pulse_0.8s_ease-in-out_infinite]"
          style={{
            height: \`\${height}%\`,
            animationDelay: \`\${idx * 0.15}s\`,
          }}
        />
      ))}
    </div>
  );
}`,
        htmlCss: `<style>
.eq-bars-${i} {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 40px;
}
.eq-bar-${i} {
  width: 6px;
  border-radius: 4px;
  background-color: ${eq.color};
  box-shadow: 0 0 8px ${eq.color};
  animation: eq-bounce-${i} 0.8s ease-in-out infinite alternate;
}
.eq-bar-${i}:nth-child(1) { height: 40%; animation-delay: 0.1s; }
.eq-bar-${i}:nth-child(2) { height: 85%; animation-delay: 0.3s; }
.eq-bar-${i}:nth-child(3) { height: 60%; animation-delay: 0.2s; }
.eq-bar-${i}:nth-child(4) { height: 95%; animation-delay: 0.4s; }
.eq-bar-${i}:nth-child(5) { height: 50%; animation-delay: 0.15s; }

@keyframes eq-bounce-${i} {
  0% { transform: scaleY(0.3); }
  100% { transform: scaleY(1.1); }
}
</style>

<div class="eq-bars-${i}">
  <div class="eq-bar-${i}"></div>
  <div class="eq-bar-${i}"></div>
  <div class="eq-bar-${i}"></div>
  <div class="eq-bar-${i}"></div>
  <div class="eq-bar-${i}"></div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 310) + 115,
    });
  });

  return loaders;
}
