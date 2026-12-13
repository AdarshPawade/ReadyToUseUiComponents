/**
 * Button Component Generator
 * Generates 105+ unique, production-grade buttons with distinct visuals,
 * CSS animations, Tailwind classes, and HTML+CSS counterparts.
 */

export function generateButtons() {
  const buttons = [];

  // 1. Neon Glow Archetype (15 variations)
  const neonVariants = [
    { name: 'Cyan Cyber Pulse', color: 'cyan', glow: 'rgba(6,182,212,0.6)', border: '#06b6d4', text: '#22d3ee', shadow: '0 0 25px rgba(6,182,212,0.5)' },
    { name: 'Electric Violet Laser', color: 'purple', glow: 'rgba(168,85,247,0.6)', border: '#a855f7', text: '#c084fc', shadow: '0 0 25px rgba(168,85,247,0.5)' },
    { name: 'Toxic Emerald Matrix', color: 'emerald', glow: 'rgba(16,185,129,0.6)', border: '#10b981', text: '#34d399', shadow: '0 0 25px rgba(16,185,129,0.5)' },
    { name: 'Blazing Amber Flare', color: 'amber', glow: 'rgba(245,158,11,0.6)', border: '#f59e0b', text: '#fbbf24', shadow: '0 0 25px rgba(245,158,11,0.5)' },
    { name: 'Crimson Blood Neon', color: 'rose', glow: 'rgba(244,63,94,0.6)', border: '#f43f5e', text: '#fb7185', shadow: '0 0 25px rgba(244,63,94,0.5)' },
    { name: 'Ultra Fuchsia Synthwave', color: 'fuchsia', glow: 'rgba(217,70,239,0.6)', border: '#d946ef', text: '#e879f9', shadow: '0 0 25px rgba(217,70,239,0.5)' },
    { name: 'Deep Indigo Horizon', color: 'indigo', glow: 'rgba(99,102,241,0.6)', border: '#6366f1', text: '#818cf8', shadow: '0 0 25px rgba(99,102,241,0.5)' },
    { name: 'Solar Gold Radiance', color: 'yellow', glow: 'rgba(234,179,8,0.6)', border: '#eab308', text: '#fde047', shadow: '0 0 25px rgba(234,179,8,0.5)' },
    { name: 'Acid Lime Reactor', color: 'lime', glow: 'rgba(132,204,22,0.6)', border: '#84cc16', text: '#a3e635', shadow: '0 0 25px rgba(132,204,22,0.5)' },
    { name: 'Hot Magenta Overdrive', color: 'pink', glow: 'rgba(236,72,153,0.6)', border: '#ec4899', text: '#f472b6', shadow: '0 0 25px rgba(236,72,153,0.5)' },
    { name: 'Sky Aurora Shimmer', color: 'sky', glow: 'rgba(14,165,233,0.6)', border: '#0ea5e9', text: '#38bdf8', shadow: '0 0 25px rgba(14,165,233,0.5)' },
    { name: 'Cobalt Starlight', color: 'blue', glow: 'rgba(59,130,246,0.6)', border: '#3b82f6', text: '#60a5fa', shadow: '0 0 25px rgba(59,130,246,0.5)' },
    { name: 'Teal Quantum Burst', color: 'teal', glow: 'rgba(20,184,166,0.6)', border: '#14b8a6', text: '#2dd4bf', shadow: '0 0 25px rgba(20,184,166,0.5)' },
    { name: 'Orange Plasma Core', color: 'orange', glow: 'rgba(249,115,22,0.6)', border: '#f97316', text: '#fb923c', shadow: '0 0 25px rgba(249,115,22,0.5)' },
    { name: 'Ghost Silver Luminescence', color: 'slate', glow: 'rgba(226,232,240,0.5)', border: '#cbd5e1', text: '#f8fafc', shadow: '0 0 25px rgba(255,255,255,0.4)' },
  ];

  neonVariants.forEach((v, i) => {
    const slug = `neon-button-${v.color}-${i + 1}`;
    buttons.push({
      title: `${v.name} Button`,
      slug,
      category: 'buttons',
      tags: ['neon', 'glow', 'cyberpunk', v.color, 'interactive'],
      description: `A futuristic ${v.name.toLowerCase()} button featuring dynamic glow drop-shadow, smooth scale transformation, and ambient neon reflections.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${v.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <button className="relative group px-7 py-3.5 rounded-xl font-medium tracking-wide text-[${v.text}] bg-slate-950/80 border border-[${v.border}]/50 backdrop-blur-md shadow-[0_0_15px_${v.glow}] hover:shadow-[${v.shadow}] hover:border-[${v.border}] hover:scale-105 active:scale-95 transition-all duration-300">
      <span className="relative z-10 flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[${v.border}] animate-ping" />
        ${v.name}
      </span>
      <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[${v.border}]/10 via-[${v.border}]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
    </button>
  );
}`,
        htmlCss: `<style>
.neon-btn-${i} {
  position: relative;
  padding: 14px 28px;
  background: rgba(10, 12, 18, 0.85);
  color: ${v.text};
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.5px;
  border: 1px solid ${v.border};
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 0 15px ${v.glow};
  transition: all 0.3s ease;
  overflow: hidden;
}
.neon-btn-${i}:hover {
  box-shadow: ${v.shadow};
  transform: translateY(-2px) scale(1.03);
  color: #ffffff;
}
.neon-btn-${i}:active {
  transform: translateY(1px) scale(0.98);
}
.neon-btn-${i} .indicator {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${v.border};
  margin-right: 8px;
  box-shadow: 0 0 8px ${v.border};
}
</style>

<button class="neon-btn-${i}">
  <span class="indicator"></span>${v.name}
</button>`,
      },
      copyCount: Math.floor(Math.random() * 320) + 75,
    });
  });

  // 2. 3D Pushable & Brutalist Shadow Archetype (15 variations)
  const pushableThemes = [
    { name: 'Brutalist Acid Yellow', bg: '#facc15', shadow: '#ca8a04', text: '#000000', border: '#000000' },
    { name: 'Neo-Tokyo Cyber Red', bg: '#ef4444', shadow: '#991b1b', text: '#ffffff', border: '#450a0a' },
    { name: 'Mint Emerald Push', bg: '#10b981', shadow: '#065f46', text: '#ffffff', border: '#022c22' },
    { name: 'Deep Azure Tactile', bg: '#3b82f6', shadow: '#1e40af', text: '#ffffff', border: '#172554' },
    { name: 'Ultraviolet Arcade', bg: '#8b5cf6', shadow: '#5b21b6', text: '#ffffff', border: '#2e1065' },
    { name: 'Bubblegum Pop Pink', bg: '#ec4899', shadow: '#9d174d', text: '#ffffff', border: '#500724' },
    { name: 'Sunset Tangerine 3D', bg: '#f97316', shadow: '#9a3412', text: '#ffffff', border: '#431407' },
    { name: 'Monochrome Pitch Black', bg: '#27272a', shadow: '#09090b', text: '#ffffff', border: '#000000' },
    { name: 'Teal Lagoon Bevel', bg: '#14b8a6', shadow: '#0f766e', text: '#ffffff', border: '#042f2e' },
    { name: 'Paper White Brutalist', bg: '#f8fafc', shadow: '#0f172a', text: '#0f172a', border: '#0f172a' },
    { name: 'Cyber Lime Arcade', bg: '#84cc16', shadow: '#4d7c0f', text: '#000000', border: '#000000' },
    { name: 'Solar Amber Chunky', bg: '#f59e0b', shadow: '#b45309', text: '#000000', border: '#000000' },
    { name: 'Sky Blue Mechanical', bg: '#0ea5e9', shadow: '#0369a1', text: '#ffffff', border: '#082f49' },
    { name: 'Crimson Slab 3D', bg: '#e11d48', shadow: '#881337', text: '#ffffff', border: '#4c0519' },
    { name: 'Indigo Gameboy Push', bg: '#6366f1', shadow: '#3730a3', text: '#ffffff', border: '#1e1b4b' },
  ];

  pushableThemes.forEach((t, i) => {
    const slug = `brutalist-3d-button-${i + 1}`;
    buttons.push({
      title: `${t.name} Button`,
      slug,
      category: 'buttons',
      tags: ['3d', 'brutalist', 'pushable', 'tactile', 'retro'],
      description: `A responsive 3D pushable button with realistic isometric depth, mechanical spring downstate, and high tactile feedback.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${t.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <button className="relative inline-block cursor-pointer font-bold select-none group">
      <span className="block px-8 py-3.5 text-sm uppercase tracking-wider rounded-lg border-2 border-[${t.border}] bg-[${t.bg}] text-[${t.text}] transform -translate-y-1.5 transition-transform duration-100 ease-out group-hover:-translate-y-2 group-active:translate-y-0 shadow-[0_6px_0_0_${t.shadow}] group-active:shadow-none">
        ${t.name}
      </span>
    </button>
  );
}`,
        htmlCss: `<style>
.push-btn-${i} {
  position: relative;
  display: inline-block;
  padding: 14px 30px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: ${t.text};
  background-color: ${t.bg};
  border: 2px solid ${t.border};
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 6px 0 ${t.shadow};
  transition: all 0.1s ease;
  user-select: none;
}
.push-btn-${i}:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 0 ${t.shadow};
}
.push-btn-${i}:active {
  transform: translateY(6px);
  box-shadow: 0 0 0 ${t.shadow};
}
</style>

<button class="push-btn-${i}">${t.name}</button>`,
      },
      copyCount: Math.floor(Math.random() * 280) + 90,
    });
  });

  // 3. Border Beam & Rotating Conic Glow (15 variations)
  const beamPalettes = [
    { name: 'Aurora Conic Beam', gradient: 'from-indigo-500 via-purple-500 to-pink-500', speed: '3s', accent: '#6366f1' },
    { name: 'Cyberpunk Neon Beam', gradient: 'from-cyan-400 via-fuchsia-500 to-yellow-400', speed: '2.5s', accent: '#06b6d4' },
    { name: 'Emerald Quantum Loop', gradient: 'from-emerald-400 via-teal-500 to-cyan-400', speed: '4s', accent: '#10b981' },
    { name: 'Solar Flare Orbit', gradient: 'from-amber-400 via-orange-500 to-red-500', speed: '2.8s', accent: '#f59e0b' },
    { name: 'Bioluminescent Violet', gradient: 'from-violet-500 via-purple-500 to-blue-500', speed: '3.2s', accent: '#8b5cf6' },
    { name: 'Monochrome Silver Pulse', gradient: 'from-white via-slate-400 to-slate-800', speed: '3.5s', accent: '#e2e8f0' },
    { name: 'Hyperdrive Rose Laser', gradient: 'from-rose-500 via-pink-500 to-purple-600', speed: '2.2s', accent: '#f43f5e' },
    { name: 'Electric Cyan Orbit', gradient: 'from-sky-400 via-blue-500 to-indigo-600', speed: '3s', accent: '#38bdf8' },
    { name: 'Gold Alchemy Beam', gradient: 'from-yellow-300 via-amber-500 to-yellow-600', speed: '3.6s', accent: '#eab308' },
    { name: 'Matrix Toxic Stream', gradient: 'from-lime-400 via-emerald-500 to-green-600', speed: '2.7s', accent: '#84cc16' },
    { name: 'Deep Space Nebula', gradient: 'from-indigo-600 via-pink-600 to-blue-500', speed: '4.2s', accent: '#4f46e5' },
    { name: 'Prism Rainbow Ring', gradient: 'from-red-500 via-yellow-400 via-green-400 to-blue-500', speed: '3s', accent: '#a855f7' },
    { name: 'Molten Lava Beam', gradient: 'from-red-600 via-orange-500 to-yellow-500', speed: '2.6s', accent: '#ef4444' },
    { name: 'Glacier Crystal Edge', gradient: 'from-cyan-200 via-blue-400 to-indigo-400', speed: '3.8s', accent: '#22d3ee' },
    { name: 'Dark Matter Void', gradient: 'from-purple-900 via-fuchsia-600 to-slate-900', speed: '3.1s', accent: '#c084fc' },
  ];

  beamPalettes.forEach((b, i) => {
    const slug = `border-beam-button-${i + 1}`;
    buttons.push({
      title: `${b.name} Button`,
      slug,
      category: 'buttons',
      tags: ['border-beam', 'gradient', 'animated-border', 'framer-motion', 'shine'],
      description: `A sleek, high-tech action button with a continuous revolving gradient border beam and an inner frosted dark plate.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${b.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <div className="relative p-[1.5px] overflow-hidden rounded-xl group cursor-pointer inline-block">
      <div className="absolute inset-0 bg-gradient-to-r ${b.gradient} rounded-xl animate-[spin_${b.speed}_linear_infinite] [animation-duration:${b.speed}] opacity-80 group-hover:opacity-100 transition-opacity" />
      <button className="relative px-7 py-3 rounded-[10px] bg-slate-950 text-slate-100 text-sm font-semibold tracking-wide flex items-center gap-2 transition-all duration-200 group-hover:bg-slate-900">
        <span>${b.name}</span>
        <svg className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>
    </div>
  );
}`,
        htmlCss: `<style>
.beam-wrapper-${i} {
  position: relative;
  display: inline-block;
  padding: 2px;
  border-radius: 12px;
  overflow: hidden;
}
.beam-wrapper-${i}::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: conic-gradient(transparent, ${b.accent}, transparent 30%);
  animation: rotate-beam-${i} ${b.speed} linear infinite;
}
@keyframes rotate-beam-${i} {
  100% { transform: rotate(360deg); }
}
.beam-btn-${i} {
  position: relative;
  padding: 12px 26px;
  background: #090a0f;
  color: #f8fafc;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s;
}
.beam-btn-${i}:hover {
  background: #141724;
}
</style>

<div class="beam-wrapper-${i}">
  <button class="beam-btn-${i}">${b.name} &rarr;</button>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 410) + 120,
    });
  });

  // 4. Glassmorphic Frosted & Reflection Archetype (15 variations)
  const glassStyles = [
    { name: 'Frosted Crystal Glass', blur: 'backdrop-blur-xl', border: 'border-white/20', bg: 'bg-white/[0.08]', text: 'text-white' },
    { name: 'Dark Obsidian Glaze', blur: 'backdrop-blur-2xl', border: 'border-white/10', bg: 'bg-black/40', text: 'text-slate-200' },
    { name: 'Aurora Tint Glass', blur: 'backdrop-blur-lg', border: 'border-indigo-400/30', bg: 'bg-indigo-950/30', text: 'text-indigo-200' },
    { name: 'Rose Quartz Frosted', blur: 'backdrop-blur-md', border: 'border-rose-400/30', bg: 'bg-rose-950/20', text: 'text-rose-200' },
    { name: 'Emerald Prism Glass', blur: 'backdrop-blur-xl', border: 'border-emerald-400/30', bg: 'bg-emerald-950/25', text: 'text-emerald-200' },
    { name: 'Cyan Aerogel Floating', blur: 'backdrop-blur-2xl', border: 'border-cyan-400/40', bg: 'bg-cyan-950/20', text: 'text-cyan-200' },
    { name: 'Amber Smoked Topaz', blur: 'backdrop-blur-xl', border: 'border-amber-400/30', bg: 'bg-amber-950/30', text: 'text-amber-200' },
    { name: 'Violet Satin Glass', blur: 'backdrop-blur-lg', border: 'border-purple-400/35', bg: 'bg-purple-950/25', text: 'text-purple-200' },
    { name: 'Glacier Silver Mirror', blur: 'backdrop-blur-xl', border: 'border-slate-300/30', bg: 'bg-slate-400/[0.07]', text: 'text-slate-100' },
    { name: 'Prism Flare Acrylic', blur: 'backdrop-blur-2xl', border: 'border-white/25', bg: 'bg-white/[0.06]', text: 'text-white' },
    { name: 'Subzero Ice Glass', blur: 'backdrop-blur-lg', border: 'border-sky-300/40', bg: 'bg-sky-900/20', text: 'text-sky-100' },
    { name: 'Golden Champagne Glass', blur: 'backdrop-blur-xl', border: 'border-yellow-200/30', bg: 'bg-yellow-950/20', text: 'text-yellow-100' },
    { name: 'Titanium Smoked Shield', blur: 'backdrop-blur-md', border: 'border-slate-500/30', bg: 'bg-slate-900/50', text: 'text-slate-300' },
    { name: 'Neon Lime Glass', blur: 'backdrop-blur-lg', border: 'border-lime-400/30', bg: 'bg-lime-950/20', text: 'text-lime-200' },
    { name: 'Cosmic Magenta Vitreous', blur: 'backdrop-blur-xl', border: 'border-pink-400/30', bg: 'bg-pink-950/30', text: 'text-pink-100' },
  ];

  glassStyles.forEach((g, i) => {
    const slug = `glassmorphic-button-${i + 1}`;
    buttons.push({
      title: `${g.name} Button`,
      slug,
      category: 'buttons',
      tags: ['glassmorphism', 'frosted', 'blur', 'minimal', 'modern'],
      description: `A translucent frosted glass button featuring multi-layered backdrop blur, micro-bevel highlights, and ambient light reflections.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${g.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <button className="relative px-8 py-3.5 rounded-2xl ${g.bg} ${g.blur} ${g.text} border ${g.border} shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.4),0_12px_28px_rgba(0,0,0,0.4)] hover:bg-white/[0.14] hover:scale-105 active:scale-95 transition-all duration-300">
      <span className="font-medium tracking-wide flex items-center justify-center gap-2">
        ${g.name}
      </span>
    </button>
  );
}`,
        htmlCss: `<style>
.glass-btn-${i} {
  position: relative;
  padding: 14px 32px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.5px;
  cursor: pointer;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.3), 0 8px 24px rgba(0, 0, 0, 0.3);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.glass-btn-${i}:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.5), 0 12px 30px rgba(0, 0, 0, 0.4);
}
.glass-btn-${i}:active {
  transform: translateY(1px);
}
</style>

<button class="glass-btn-${i}">${g.name}</button>`,
      },
      copyCount: Math.floor(Math.random() * 350) + 80,
    });
  });

  // 5. Liquid Fill & Radial Inset Expansion Archetype (15 variations)
  const liquidPalettes = [
    { name: 'Midnight Cyan Wave', fillBg: '#06b6d4', textHover: '#000000' },
    { name: 'Ultraviolet Surge', fillBg: '#8b5cf6', textHover: '#ffffff' },
    { name: 'Neon Emerald Geyser', fillBg: '#10b981', textHover: '#000000' },
    { name: 'Solar Orange Blaze', fillBg: '#f97316', textHover: '#ffffff' },
    { name: 'Rose Red Passion', fillBg: '#f43f5e', textHover: '#ffffff' },
    { name: 'Hot Pink Splash', fillBg: '#ec4899', textHover: '#ffffff' },
    { name: 'Electric Sky Torrent', fillBg: '#0ea5e9', textHover: '#ffffff' },
    { name: 'Amber Gold Inflow', fillBg: '#f59e0b', textHover: '#000000' },
    { name: 'Toxic Lime Overflow', fillBg: '#84cc16', textHover: '#000000' },
    { name: 'Cobalt Deep Sea', fillBg: '#2563eb', textHover: '#ffffff' },
    { name: 'Magenta Fluid Core', fillBg: '#d946ef', textHover: '#ffffff' },
    { name: 'Teal Oasis Flood', fillBg: '#14b8a6', textHover: '#000000' },
    { name: 'Pure White Eclipse', fillBg: '#ffffff', textHover: '#090a0f' },
    { name: 'Pitch Obsidian Tide', fillBg: '#18181b', textHover: '#ffffff' },
    { name: 'Coral Sunrise Splash', fillBg: '#fb7185', textHover: '#ffffff' },
  ];

  liquidPalettes.forEach((l, i) => {
    const slug = `liquid-fill-button-${i + 1}`;
    buttons.push({
      title: `${l.name} Button`,
      slug,
      category: 'buttons',
      tags: ['liquid-fill', 'hover-effect', 'overflow-hidden', 'animation'],
      description: `A fluid fill-up button that expands a vibrant colored wave from bottom to top on hover with crisp color inversion.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${l.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <button className="relative px-8 py-3.5 rounded-xl font-semibold text-slate-100 border border-[${l.fillBg}]/60 overflow-hidden group transition-colors duration-300">
      <span className="relative z-10 group-hover:text-[${l.textHover}] transition-colors duration-300">
        ${l.name}
      </span>
      <div className="absolute inset-0 w-full h-full bg-[${l.fillBg}] -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out -z-0" />
    </button>
  );
}`,
        htmlCss: `<style>
.liquid-btn-${i} {
  position: relative;
  padding: 14px 32px;
  background: transparent;
  color: #f1f5f9;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid ${l.fillBg};
  border-radius: 12px;
  cursor: pointer;
  overflow: hidden;
  transition: color 0.3s ease;
  z-index: 1;
}
.liquid-btn-${i}::before {
  content: '';
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: ${l.fillBg};
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
.liquid-btn-${i}:hover {
  color: ${l.textHover};
}
.liquid-btn-${i}:hover::before {
  transform: translateY(-100%);
}
</style>

<button class="liquid-btn-${i}">${l.name}</button>`,
      },
      copyCount: Math.floor(Math.random() * 290) + 65,
    });
  });

  // 6. Sliding Icon & Expandable Action Archetype (15 variations)
  const slidingIcons = [
    { name: 'Arrow Right Warp', icon: 'M13 7l5 5m0 0l-5 5m5-5H6', color: '#6366f1' },
    { name: 'Download Stream Slide', icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4', color: '#06b6d4' },
    { name: 'Checkmark Verified Action', icon: 'M5 13l4 4L19 7', color: '#10b981' },
    { name: 'Sparkle Magic Expand', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z', color: '#a855f7' },
    { name: 'Flame Ignite Turbo', icon: 'M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z', color: '#f97316' },
    { name: 'External Link Jump', icon: 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14', color: '#3b82f6' },
    { name: 'Bookmark Save Pulse', icon: 'M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z', color: '#eab308' },
    { name: 'Play Video Launch', icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z', color: '#ec4899' },
    { name: 'Lock Unlock Toggle', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', color: '#14b8a6' },
    { name: 'Rocket Launch Thrust', icon: 'M19 14l-7 7m0 0l-7-7m7 7V3', color: '#f43f5e' },
    { name: 'Trash Bin Slide Out', icon: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16', color: '#ef4444' },
    { name: 'Paper Airplane Send', icon: 'M12 19l9 2-9-18-9 18 9-2zm0 0v-8', color: '#0ea5e9' },
    { name: 'Copy Clipboard Shift', icon: 'M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z', color: '#8b5cf6' },
    { name: 'Search Magnifier Peek', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', color: '#f59e0b' },
    { name: 'Refresh Reload Spinner', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', color: '#10b981' },
  ];

  slidingIcons.forEach((s, i) => {
    const slug = `sliding-icon-button-${i + 1}`;
    buttons.push({
      title: `${s.name} Button`,
      slug,
      category: 'buttons',
      tags: ['icon-slide', 'micro-interaction', 'expandable', 'hover', 'animated'],
      description: `An interactive action button where an embedded SVG icon expands and slides seamlessly on user hover.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${s.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <button className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-slate-900 border border-slate-700/80 text-white font-medium overflow-hidden shadow-lg hover:border-[${s.color}] hover:shadow-[0_0_20px_${s.color}40] transition-all duration-300">
      <span>${s.name}</span>
      <span className="w-7 h-7 rounded-full bg-[${s.color}]/20 text-[${s.color}] flex items-center justify-center transform group-hover:translate-x-1 transition-transform duration-300">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="${s.icon}" />
        </svg>
      </span>
    </button>
  );
}`,
        htmlCss: `<style>
.slide-icon-btn-${i} {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 26px;
  background-color: #0f172a;
  color: #f8fafc;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid #334155;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.3s ease;
}
.slide-icon-btn-${i}:hover {
  border-color: ${s.color};
  box-shadow: 0 0 15px ${s.color}66;
}
.slide-icon-btn-${i} .icon-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: ${s.color}33;
  color: ${s.color};
  transition: transform 0.3s ease;
}
.slide-icon-btn-${i}:hover .icon-circle {
  transform: translateX(4px);
}
</style>

<button class="slide-icon-btn-${i}">
  <span>${s.name}</span>
  <span class="icon-circle">&rarr;</span>
</button>`,
      },
      copyCount: Math.floor(Math.random() * 260) + 85,
    });
  });

  // 7. Shimmer Sweep & Light Reflection Archetype (15 variations)
  const shimmerVariants = [
    { name: 'Silver Streak Shimmer', bg: 'bg-zinc-900', shine: 'from-transparent via-white/30 to-transparent' },
    { name: 'Golden Sunbeam Sweep', bg: 'bg-amber-950', shine: 'from-transparent via-amber-300/40 to-transparent' },
    { name: 'Cyan Starlight Glint', bg: 'bg-cyan-950', shine: 'from-transparent via-cyan-300/40 to-transparent' },
    { name: 'Emerald Prism Glint', bg: 'bg-emerald-950', shine: 'from-transparent via-emerald-300/40 to-transparent' },
    { name: 'Violet Laser Sweep', bg: 'bg-purple-950', shine: 'from-transparent via-purple-300/40 to-transparent' },
    { name: 'Rose Hologram Flash', bg: 'bg-rose-950', shine: 'from-transparent via-rose-300/40 to-transparent' },
    { name: 'Indigo Warp Flash', bg: 'bg-indigo-950', shine: 'from-transparent via-indigo-300/40 to-transparent' },
    { name: 'Onyx Diamond Flare', bg: 'bg-neutral-900', shine: 'from-transparent via-white/50 to-transparent' },
    { name: 'Sky Aurora Sweep', bg: 'bg-sky-950', shine: 'from-transparent via-sky-300/40 to-transparent' },
    { name: 'Solar Crimson Glare', bg: 'bg-red-950', shine: 'from-transparent via-red-300/40 to-transparent' },
    { name: 'Lime Electric Flash', bg: 'bg-lime-950', shine: 'from-transparent via-lime-300/40 to-transparent' },
    { name: 'Fuchsia Synth Glint', bg: 'bg-fuchsia-950', shine: 'from-transparent via-fuchsia-300/40 to-transparent' },
    { name: 'Teal Mirage Shimmer', bg: 'bg-teal-950', shine: 'from-transparent via-teal-300/40 to-transparent' },
    { name: 'Bronze Copper Streak', bg: 'bg-orange-950', shine: 'from-transparent via-orange-300/40 to-transparent' },
    { name: 'Platinum White Beam', bg: 'bg-slate-900', shine: 'from-transparent via-slate-200/50 to-transparent' },
  ];

  shimmerVariants.forEach((sh, i) => {
    const slug = `shimmer-sweep-button-${i + 1}`;
    buttons.push({
      title: `${sh.name} Button`,
      slug,
      category: 'buttons',
      tags: ['shimmer', 'shine', 'light-reflection', 'metallic', 'modern'],
      description: `A luxury action button with an automated light streak reflection that sweeps across the surface continuously.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${sh.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <button className="relative px-8 py-3.5 rounded-xl font-semibold text-white ${sh.bg} border border-white/10 overflow-hidden group shadow-lg hover:border-white/30 hover:scale-[1.02] active:scale-[0.98] transition-all">
      <span className="relative z-10">${sh.name}</span>
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r ${sh.shine} skew-x-12" />
    </button>
  );
}`,
        htmlCss: `<style>
.shimmer-btn-${i} {
  position: relative;
  padding: 14px 32px;
  background: #18181b;
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.2s;
}
.shimmer-btn-${i}::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transform: skewX(-20deg);
  transition: all 0.5s;
}
.shimmer-btn-${i}:hover::after {
  animation: shine-sweep-${i} 1.2s infinite;
}
@keyframes shine-sweep-${i} {
  0% { left: -100%; }
  100% { left: 200%; }
}
</style>

<button class="shimmer-btn-${i}">${sh.name}</button>`,
      },
      copyCount: Math.floor(Math.random() * 310) + 95,
    });
  });

  // 8. Magnetic Pulse & Radar Archetype (15 variations)
  const pulseRings = [
    { name: 'Cyan Radar Ping', color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.4)' },
    { name: 'Emerald Beacon Pulse', color: '#10b981', glow: 'rgba(16, 185, 129, 0.4)' },
    { name: 'Violet Quantum Echo', color: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.4)' },
    { name: 'Amber Hazard Pulse', color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.4)' },
    { name: 'Crimson Distress Beacon', color: '#ef4444', glow: 'rgba(239, 68, 68, 0.4)' },
    { name: 'Sky Satellite Ping', color: '#0ea5e9', glow: 'rgba(14, 165, 233, 0.4)' },
    { name: 'Hot Pink Heartbeat', color: '#ec4899', glow: 'rgba(236, 72, 153, 0.4)' },
    { name: 'Lime Sonar Wave', color: '#84cc16', glow: 'rgba(132, 204, 22, 0.4)' },
    { name: 'Indigo Deep Space Beacon', color: '#6366f1', glow: 'rgba(99, 102, 241, 0.4)' },
    { name: 'Solar Core Radiator', color: '#eab308', glow: 'rgba(234, 179, 8, 0.4)' },
    { name: 'Teal Navigation Pulse', color: '#14b8a6', glow: 'rgba(20, 184, 166, 0.4)' },
    { name: 'Orange Reactor Beacon', color: '#f97316', glow: 'rgba(249, 115, 22, 0.4)' },
    { name: 'Ghost White Pulse', color: '#f8fafc', glow: 'rgba(255, 255, 255, 0.3)' },
    { name: 'Fuchsia Hyperspace Ping', color: '#d946ef', glow: 'rgba(217, 70, 239, 0.4)' },
    { name: 'Cobalt Sentry Beacon', color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.4)' },
  ];

  pulseRings.forEach((p, i) => {
    const slug = `magnetic-pulse-button-${i + 1}`;
    buttons.push({
      title: `${p.name} Button`,
      slug,
      category: 'buttons',
      tags: ['pulse', 'radar', 'sonar', 'framer-motion', 'ping'],
      description: `An alert-style beacon button surrounded by expanding concentric radar rings with dynamic status pulse.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${p.name.replace(/[^a-zA-Z]/g, '')}Button() {
  return (
    <div className="relative inline-flex">
      <span className="absolute -inset-1 rounded-full bg-[${p.color}] opacity-30 blur-sm animate-ping duration-1000" />
      <button className="relative px-7 py-3 rounded-full bg-slate-950 border border-[${p.color}] text-white font-medium text-sm flex items-center gap-2.5 shadow-[0_0_15px_${p.glow}] hover:scale-105 transition-transform duration-200">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[${p.color}] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[${p.color}]" />
        </span>
        ${p.name}
      </button>
    </div>
  );
}`,
        htmlCss: `<style>
.pulse-btn-wrap-${i} {
  position: relative;
  display: inline-flex;
}
.pulse-btn-${i} {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 26px;
  background: #090a0f;
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid ${p.color};
  border-radius: 9999px;
  cursor: pointer;
  box-shadow: 0 0 15px ${p.glow};
  transition: transform 0.2s;
}
.pulse-btn-${i}:hover {
  transform: scale(1.05);
}
.pulse-dot-${i} {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${p.color};
  box-shadow: 0 0 8px ${p.color};
}
</style>

<div class="pulse-btn-wrap-${i}">
  <button class="pulse-btn-${i}">
    <span class="pulse-dot-${i}"></span>
    ${p.name}
  </button>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 240) + 70,
    });
  });

  return buttons;
}
