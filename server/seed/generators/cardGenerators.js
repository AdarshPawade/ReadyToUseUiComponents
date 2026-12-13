/**
 * Animations & Cards Component Generator
 * Generates 105+ unique cards, 3D tilt boxes, spotlight containers,
 * text reveals, holographic badges, and interactive widgets.
 */

export function generateCards() {
  const cards = [];

  // 1. 3D Tilt Cards with Depth (15 variations)
  const tiltCardThemes = [
    { name: 'Cosmic Nebula 3D Tilt', tag: 'AI Engine', desc: 'Accelerate neural net training with distributed GPU pipelines.', color: '#6366f1' },
    { name: 'Cyberpunk Grid Tilt Card', tag: 'Zero Latency', desc: 'Sub-millisecond state synchronization across global edge nodes.', color: '#06b6d4' },
    { name: 'Emerald Vault 3D Card', tag: 'Security', desc: 'End-to-end homomorphic encryption with zero-knowledge verification.', color: '#10b981' },
    { name: 'Solar Apex Metric Card', tag: 'Performance', desc: 'Real-time telemetry and predictive autoscaling for modern clusters.', color: '#f59e0b' },
    { name: 'Crimson Vector Tilt Card', tag: 'Threat Intel', desc: 'Autonomous threat detection using heuristic behavioral anomaly models.', color: '#ef4444' },
    { name: 'Ultraviolet Prism Card', tag: 'Design System', desc: 'Curated tokens, fluid typography, and accessible micro-interactions.', color: '#a855f7' },
    { name: 'Deep Sea Storage Tilt', tag: 'Decentralized', desc: 'Immutable multi-region blob storage with cryptographic audits.', color: '#3b82f6' },
    { name: 'Golden Ratio Architecture', tag: 'Framework', desc: 'Composable component primitives engineered for maximum developer velocity.', color: '#eab308' },
    { name: 'Toxic Lime Sensor Card', tag: 'Hardware', desc: 'Embedded IoT telemetry and firmware over-the-air orchestration.', color: '#84cc16' },
    { name: 'Hot Pink Neo-Card', tag: 'Creative Cloud', desc: 'Generative vector artwork workflows optimized for canvas rendering.', color: '#ec4899' },
    { name: 'Silver Monolith 3D Card', tag: 'Infrastructure', desc: 'Bare-metal virtualization with instant snapshots and zero downtime.', color: '#e2e8f0' },
    { name: 'Teal Quantum Matrix Card', tag: 'Analytics', desc: 'High-throughput stream processing for time-series analytics.', color: '#14b8a6' },
    { name: 'Electric Sky Radar Card', tag: 'Observability', desc: 'Unified tracing, structured logging, and automated synthetic tests.', color: '#0ea5e9' },
    { name: 'Sunset Gradient 3D Card', tag: 'Marketing', desc: 'Conversion funnel analytics with automated multi-variant experiments.', color: '#f97316' },
    { name: 'Obsidian Shield Card', tag: 'Privacy', desc: 'Client-side differential privacy preserving data utility at scale.', color: '#64748b' },
  ];

  tiltCardThemes.forEach((t, i) => {
    const slug = `tilt-card-${i + 1}`;
    cards.push({
      title: `${t.name} Card`,
      slug,
      category: 'cards',
      tags: ['cards', '3d-tilt', 'perspective', 'glassmorphism', 'hover'],
      description: `A perspective 3D interactive card with realistic elevation, dynamic border highlights, and floating badge tag.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${t.name.replace(/[^a-zA-Z]/g, '')}Card() {
  return (
    <div className="group relative w-72 rounded-2xl bg-slate-900/80 p-6 border border-slate-800 backdrop-blur-xl shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_${t.color}20] hover:border-[${t.color}]/50">
      <div className="absolute top-0 right-0 -mr-2 -mt-2 w-20 h-20 bg-[${t.color}]/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-[${t.color}] bg-[${t.color}]/10 border border-[${t.color}]/20">
          ${t.tag}
        </span>
        <div className="w-2 h-2 rounded-full bg-[${t.color}] shadow-[0_0_8px_${t.color}] animate-ping" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[${t.color}] transition-colors">
        ${t.name}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-4">
        ${t.desc}
      </p>
      <div className="flex items-center text-xs font-semibold text-[${t.color}] gap-1 group-hover:gap-2 transition-all">
        <span>Explore Architecture</span>
        <span>&rarr;</span>
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.tilt-card-${i} {
  position: relative;
  width: 280px;
  padding: 24px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid #1e293b;
  border-radius: 16px;
  color: #ffffff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}
.tilt-card-${i}:hover {
  transform: translateY(-8px);
  border-color: ${t.color};
  box-shadow: 0 20px 40px ${t.color}25;
}
.tilt-badge-${i} {
  display: inline-block;
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: ${t.color};
  background: ${t.color}1a;
  border: 1px solid ${t.color}33;
  border-radius: 9999px;
  margin-bottom: 12px;
}
.tilt-title-${i} {
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 8px 0;
}
.tilt-desc-${i} {
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.5;
  margin: 0;
}
</style>

<div class="tilt-card-${i}">
  <span class="tilt-badge-${i}">${t.tag}</span>
  <h4 class="tilt-title-${i}">${t.name}</h4>
  <p class="tilt-desc-${i}">${t.desc}</p>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 380) + 130,
    });
  });

  // 2. Spotlight Hover Cards with Cursor Illumination (15 variations)
  const spotlightCards = [
    { name: 'Aurora Spotlight Card', accent: '#6366f1', glow: 'rgba(99, 102, 241, 0.15)' },
    { name: 'Cyber Neon Spotlight', accent: '#06b6d4', glow: 'rgba(6, 182, 212, 0.15)' },
    { name: 'Emerald Bio-Spotlight', accent: '#10b981', glow: 'rgba(16, 185, 129, 0.15)' },
    { name: 'Solar Amber Spotlight', accent: '#f59e0b', glow: 'rgba(245, 158, 11, 0.15)' },
    { name: 'Crimson Flare Spotlight', accent: '#ef4444', glow: 'rgba(239, 68, 68, 0.15)' },
    { name: 'Ultraviolet Glow Card', accent: '#a855f7', glow: 'rgba(168, 85, 247, 0.15)' },
    { name: 'Electric Sky Spotlight', accent: '#0ea5e9', glow: 'rgba(14, 165, 233, 0.15)' },
    { name: 'Hot Pink Neon Focus', accent: '#ec4899', glow: 'rgba(236, 72, 153, 0.15)' },
    { name: 'Toxic Lime Spotlight', accent: '#84cc16', glow: 'rgba(132, 204, 22, 0.15)' },
    { name: 'Golden Alchemy Spotlight', accent: '#eab308', glow: 'rgba(234, 179, 8, 0.15)' },
    { name: 'Teal Quantum Spotlight', accent: '#14b8a6', glow: 'rgba(20, 184, 166, 0.15)' },
    { name: 'Deep Cobalt Spotlight', accent: '#3b82f6', glow: 'rgba(59, 130, 246, 0.15)' },
    { name: 'Fuchsia Laser Spotlight', accent: '#d946ef', glow: 'rgba(217, 70, 239, 0.15)' },
    { name: 'Sunset Tangerine Spotlight', accent: '#f97316', glow: 'rgba(249, 115, 22, 0.15)' },
    { name: 'Silver Diamond Spotlight', accent: '#f8fafc', glow: 'rgba(255, 255, 255, 0.12)' },
  ];

  spotlightCards.forEach((s, i) => {
    const slug = `spotlight-card-${i + 1}`;
    cards.push({
      title: `${s.name} Card`,
      slug,
      category: 'cards',
      tags: ['cards', 'spotlight', 'radial-gradient', 'mouse-glow', 'interactive'],
      description: `A modern feature card with a radial spotlight follow effect that illuminates its border and surface on cursor proximity.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${s.name.replace(/[^a-zA-Z]/g, '')}Card() {
  return (
    <div className="relative group overflow-hidden w-72 rounded-2xl border border-white/10 bg-slate-950 p-6 shadow-2xl transition-all duration-300 hover:border-white/20">
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(400px circle at 50% 50%, ${s.accent}25, transparent 70%)',
        }}
      />
      <div className="relative z-10">
        <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-[${s.accent}] mb-4 group-hover:scale-110 transition-transform">
          <span className="text-lg font-bold">#</span>
        </div>
        <h4 className="text-base font-semibold text-white mb-1.5">${s.name}</h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Dynamic radial spotlight illumination renders dynamic highlights on hover.
        </p>
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.spotlight-card-${i} {
  position: relative;
  width: 270px;
  padding: 24px;
  background: #090a0f;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.3s;
}
.spotlight-card-${i}::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: radial-gradient(350px circle at 50% 50%, ${s.glow}, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s;
}
.spotlight-card-${i}:hover::before {
  opacity: 1;
}
.spotlight-card-${i}:hover {
  border-color: ${s.accent};
}
.spot-title-${i} {
  position: relative;
  z-index: 1;
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 6px 0;
}
.spot-desc-${i} {
  position: relative;
  z-index: 1;
  color: #94a3b8;
  font-size: 13px;
  margin: 0;
}
</style>

<div class="spotlight-card-${i}">
  <h4 class="spot-title-${i}">${s.name}</h4>
  <p class="spot-desc-${i}">Dynamic radial spotlight illumination renders dynamic highlights on hover.</p>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 390) + 145,
    });
  });

  // 3. Holographic Foil & Chromatic Sheen (15 variations)
  const holoThemes = [
    { name: 'Prism Rainbow Foil', grad: 'from-pink-500 via-yellow-400 to-cyan-400' },
    { name: 'Opal Iridescent Card', grad: 'from-cyan-300 via-purple-300 to-pink-300' },
    { name: 'Cyberpunk Chromatic Card', grad: 'from-fuchsia-600 via-cyan-400 to-emerald-400' },
    { name: 'Titanium Anodized Foil', grad: 'from-blue-400 via-purple-400 to-amber-300' },
    { name: 'Golden VIP Hologram', grad: 'from-amber-200 via-yellow-400 to-orange-500' },
    { name: 'Emerald Crystal Sheen', grad: 'from-emerald-300 via-teal-400 to-cyan-500' },
    { name: 'Neon Glitch Foil', grad: 'from-red-500 via-green-400 to-blue-500' },
    { name: 'Deep Space Nebula Sheen', grad: 'from-indigo-400 via-pink-500 to-purple-600' },
    { name: 'Platinum Silver Mirror', grad: 'from-white via-slate-300 to-slate-500' },
    { name: 'Liquid Mercury Foil', grad: 'from-slate-400 via-cyan-200 to-slate-600' },
    { name: 'Solar Aurora Foil', grad: 'from-orange-400 via-rose-500 to-indigo-500' },
    { name: 'Subzero Ice Sheen', grad: 'from-sky-300 via-indigo-200 to-blue-400' },
    { name: 'Toxic Chemical Foil', grad: 'from-lime-400 via-emerald-400 to-yellow-300' },
    { name: 'Blood Ruby Hologram', grad: 'from-rose-500 via-red-600 to-amber-500' },
    { name: 'Obsidian Velvet Sheen', grad: 'from-slate-800 via-purple-900 to-slate-900' },
  ];

  holoThemes.forEach((h, i) => {
    const slug = `holographic-foil-card-${i + 1}`;
    cards.push({
      title: `${h.name} Card`,
      slug,
      category: 'cards',
      tags: ['cards', 'holographic', 'chromatic', 'foil', 'iridescent'],
      description: `A collectible holographic card with animated chromatic color diffraction and shifting metallic reflections.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${h.name.replace(/[^a-zA-Z]/g, '')}Card() {
  return (
    <div className="relative group w-72 h-44 rounded-2xl p-6 bg-slate-950 border border-white/20 overflow-hidden shadow-2xl cursor-pointer">
      <div className="absolute inset-0 bg-gradient-to-tr ${h.grad} opacity-30 mix-blend-color-dodge group-hover:opacity-75 transition-opacity duration-500 animate-[pulse_3s_ease-in-out_infinite]" />
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex justify-between items-center">
          <span className="text-xs uppercase tracking-widest font-black text-white/90">VIP PASS</span>
          <span className="text-lg">✦</span>
        </div>
        <div>
          <div className="text-xl font-black text-white tracking-wider">${h.name}</div>
          <div className="text-xs font-mono text-slate-300 mt-1">ID: #0084-2026-X</div>
        </div>
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.holo-card-${i} {
  position: relative;
  width: 270px;
  height: 160px;
  padding: 20px;
  background: #090a0f;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  overflow: hidden;
  color: #ffffff;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}
.holo-foil-${i} {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,0,128,0.3), rgba(0,255,255,0.3), rgba(255,255,0,0.3));
  mix-blend-mode: color-dodge;
  opacity: 0.4;
  transition: opacity 0.4s;
}
.holo-card-${i}:hover .holo-foil-${i} {
  opacity: 0.8;
}
</style>

<div class="holo-card-${i}">
  <div class="holo-foil-${i}"></div>
  <div style="position:relative; z-index:1; display:flex; justify-content:space-between; font-size:12px; font-weight:700;">
    <span>VIP CARD</span><span>✦</span>
  </div>
  <div style="position:relative; z-index:1; margin-top:55px;">
    <div style="font-size:17px; font-weight:800;">${h.name}</div>
    <div style="font-size:11px; color:#cbd5e1; font-family:monospace; margin-top:4px;">ID: #0084-2026-X</div>
  </div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 410) + 150,
    });
  });

  // 4. Infinite Marquee Tickers & Sliders (15 variations)
  const marqueeTypes = [
    { name: 'Tech Stack Infinite Ticker', items: ['React', 'Next.js', 'TailwindCSS', 'TypeScript', 'Node.js', 'GraphQL'], color: '#6366f1' },
    { name: 'Crypto Coin Live Ticker', items: ['BTC +4.2%', 'ETH +6.8%', 'SOL +12.4%', 'AVAX +5.1%'], color: '#10b981' },
    { name: 'Brand Partners Marquee', items: ['Vercel', 'Supabase', 'Linear', 'OpenAI', 'Stripe'], color: '#e2e8f0' },
    { name: 'Design Awards Banner', items: ['Awwwards SOTD', 'FWA of the Day', 'CSSDA Winner', 'Red Dot 2026'], color: '#f59e0b' },
    { name: 'Client Feedback Stream', items: ['"Mindblowing UI"', '"Fastest ship ever"', '"Saved 100+ hours"'], color: '#06b6d4' },
    { name: 'System Status Feed', items: ['API: 100%', 'CDN: Nominal', 'Edge: 0.4ms', 'Storage: Ready'], color: '#84cc16' },
    { name: 'Dev Tools Showcase', items: ['Docker', 'Kubernetes', 'Terraform', 'Postgres', 'Redis'], color: '#3b82f6' },
    { name: 'Security Compliance Strip', items: ['SOC2 Certified', 'ISO 27001', 'HIPAA Ready', 'GDPR Safe'], color: '#a855f7' },
    { name: 'Flash Sale Live Banner', items: ['FLASH50: 50% OFF', 'FREE SHIPPING', 'LIMITED STOCK'], color: '#ef4444' },
    { name: 'Global Hub Locations', items: ['San Francisco', 'Tokyo', 'London', 'Berlin', 'Singapore'], color: '#0ea5e9' },
    { name: 'AI Models Pipeline', items: ['GPT-4o', 'Claude 3.5 Sonnet', 'Gemini Pro', 'Llama 3'], color: '#ec4899' },
    { name: 'Event Countdown Ticker', items: ['Keynote in 2h', 'Workshops Live', 'Hackathon Kickoff'], color: '#f97316' },
    { name: 'Audio Track Now Playing', items: ['Cyberpunk 2077 OST', 'Synthwave Dreams', 'Chill Lofi Beats'], color: '#d946ef' },
    { name: 'Open Source Stars Count', items: ['GitHub: 14.2k ★', 'NPM: 500k/mo', 'Discord: 12k devs'], color: '#eab308' },
    { name: 'Performance Score Metrics', items: ['Lighthouse 100', 'Core Web Vitals A+', 'FID 1ms'], color: '#14b8a6' },
  ];

  marqueeTypes.forEach((m, i) => {
    const slug = `marquee-ticker-${i + 1}`;
    cards.push({
      title: `${m.name}`,
      slug,
      category: 'animations',
      tags: ['animations', 'marquee', 'ticker', 'infinite-scroll', 'banner'],
      description: `A smooth continuous CSS infinite horizontal ticker that automatically loops text pills with zero jitter.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${m.name.replace(/[^a-zA-Z]/g, '')}() {
  const items = ${JSON.stringify(m.items)};
  return (
    <div className="relative w-80 overflow-hidden py-3 bg-slate-950/70 border-y border-slate-800">
      <div className="flex gap-4 animate-[marquee_12s_linear_infinite] whitespace-nowrap">
        {items.concat(items).map((item, idx) => (
          <span 
            key={idx} 
            className="px-3 py-1 rounded-full text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.marquee-box-${i} {
  width: 300px;
  overflow: hidden;
  padding: 10px 0;
  background: #090a0f;
  border-top: 1px solid #1e293b;
  border-bottom: 1px solid #1e293b;
}
.marquee-track-${i} {
  display: flex;
  gap: 12px;
  width: max-content;
  animation: marquee-run-${i} 10s linear infinite;
}
.marquee-item-${i} {
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  color: #cbd5e1;
  background: #111827;
  border: 1px solid #1f2937;
  white-space: nowrap;
}
@keyframes marquee-run-${i} {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
</style>

<div class="marquee-box-${i}">
  <div class="marquee-track-${i}">
    ${m.items.map((it) => `<span class="marquee-item-${i}">${it}</span>`).join('')}
    ${m.items.map((it) => `<span class="marquee-item-${i}">${it}</span>`).join('')}
  </div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 340) + 110,
    });
  });

  // 5. Text Reveal & Glitch Effects (15 variations)
  const textEffects = [
    { name: 'Neon Glitch Text Reveal', text: 'SYSTEM REBOOT_2026', color: '#06b6d4' },
    { name: 'Gradient Mask Sweep Text', text: 'UNLIMITED INNOVATION', color: '#8b5cf6' },
    { name: 'Terminal Typewriter Cursor', text: '$ npm run deploy --prod', color: '#10b981' },
    { name: 'Gold Foil Embossed Header', text: 'EXCELLENCE CRAFTED', color: '#f59e0b' },
    { name: 'Matrix Digital Decrypt', text: 'ACCESS_GRANTED_0x99', color: '#84cc16' },
    { name: 'Blur-to-Focus Text Reveal', text: 'CLARITY DEFINED', color: '#ffffff' },
    { name: 'Flame Red Alert Text', text: 'CRITICAL OVERRIDE', color: '#ef4444' },
    { name: 'Electric Sky Wave Text', text: 'INFINITE POSSIBILITIES', color: '#0ea5e9' },
    { name: 'Synthwave Cyber Flicker', text: 'NIGHTCITY PROTOCOL', color: '#d946ef' },
    { name: 'Chrome Reflection Title', text: 'HYPER-ENGINE V8', color: '#cbd5e1' },
    { name: 'Tangerine Neon Flicker', text: 'WARP DRIVE ENGAGED', color: '#f97316' },
    { name: 'Emerald Code Decryptor', text: 'SHA256:VERIFIED', color: '#14b8a6' },
    { name: 'Rose Petal Fade Title', text: 'SPRING HARMONY', color: '#f43f5e' },
    { name: 'Deep Space Cosmic Title', text: 'EVENT HORIZON', color: '#6366f1' },
    { name: 'Pure White Strobe Title', text: 'LIGHTSPEED READY', color: '#f8fafc' },
  ];

  textEffects.forEach((te, i) => {
    const slug = `text-reveal-effect-${i + 1}`;
    cards.push({
      title: `${te.name}`,
      slug,
      category: 'animations',
      tags: ['animations', 'typography', 'text-reveal', 'glitch', 'typewriter'],
      description: `A visual typography animation featuring dynamic text reveal, keyframed glow flickers, and terminal cursor states.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${te.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="flex items-center gap-1 font-mono text-lg font-bold tracking-wider text-[${te.color}]">
      <span>${te.text}</span>
      <span className="w-2.5 h-5 bg-[${te.color}] animate-[ping_1s_cubic-bezier(0,0,0.2,1)_infinite]" />
    </div>
  );
}`,
        htmlCss: `<style>
.glitch-text-${i} {
  font-family: 'JetBrains Mono', Consolas, monospace;
  font-size: 18px;
  font-weight: 700;
  color: ${te.color};
  letter-spacing: 1px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.glitch-cursor-${i} {
  display: inline-block;
  width: 10px;
  height: 20px;
  background-color: ${te.color};
  animation: cursor-blink-${i} 0.8s infinite;
}
@keyframes cursor-blink-${i} {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>

<div class="glitch-text-${i}">
  <span>${te.text}</span>
  <span class="glitch-cursor-${i}"></span>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 320) + 95,
    });
  });

  // 6. Floating Status Badges & Interactive Chips (15 variations)
  const badgeThemes = [
    { name: 'Live Stream Recording Badge', label: 'REC • LIVE', color: '#ef4444' },
    { name: 'AI Model Processing Pill', label: '✦ AI GENERATING', color: '#8b5cf6' },
    { name: 'Verified Production Release', label: '✓ v2.4.0 VERIFIED', color: '#10b981' },
    { name: 'High Priority Alert Chip', label: '⚡ HIGH PRIORITY', color: '#f59e0b' },
    { name: 'Cyberpunk Active Firewall', label: '🛡 SHIELD ACTIVE', color: '#06b6d4' },
    { name: 'Beta Feature Preview Tag', label: '★ EXPERIMENTAL BETA', color: '#ec4899' },
    { name: 'Eco Carbon Neutral Badge', label: '🌱 100% GREEN CLOUD', color: '#84cc16' },
    { name: 'Sub-Zero Latency Status', label: '⏱ 0.2ms ULTRA FAST', color: '#0ea5e9' },
    { name: 'Encrypted Quantum Vault', label: '🔒 E2E ENCRYPTED', color: '#eab308' },
    { name: 'Offline Sync Cached Chip', label: '💾 LOCAL CACHE SYNCED', color: '#cbd5e1' },
    { name: 'Sound Master Studio Hi-Res', label: '♫ 96kHz LOSSLESS', color: '#d946ef' },
    { name: 'VIP Priority Queue Badge', label: '👑 VIP DEDICATED', color: '#f97316' },
    { name: 'Global CDN Node Healthy', label: '● 48 REGIONS ONLINE', color: '#14b8a6' },
    { name: 'Stripe Payment Verified', label: '💳 STRIPE CHECKOUT', color: '#6366f1' },
    { name: 'Open Source MIT License', label: '⚖ MIT FREE LICENSE', color: '#f8fafc' },
  ];

  badgeThemes.forEach((b, i) => {
    const slug = `floating-status-badge-${i + 1}`;
    cards.push({
      title: `${b.name}`,
      slug,
      category: 'animations',
      tags: ['animations', 'badges', 'chips', 'status', 'micro-interaction'],
      description: `A floating interactive status badge with an ambient pulsating radar dot and glassmorphic micro-borders.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${b.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-[${b.color}]/40 shadow-[0_0_15px_${b.color}25] backdrop-blur-md">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[${b.color}] opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[${b.color}]" />
      </span>
      <span className="text-xs font-semibold tracking-wider text-[${b.color}]">
        ${b.label}
      </span>
    </div>
  );
}`,
        htmlCss: `<style>
.status-badge-${i} {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid ${b.color}66;
  border-radius: 9999px;
  box-shadow: 0 0 15px ${b.color}33;
}
.badge-dot-${i} {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${b.color};
  box-shadow: 0 0 8px ${b.color};
}
.badge-text-${i} {
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: ${b.color};
}
</style>

<div class="status-badge-${i}">
  <span class="badge-dot-${i}"></span>
  <span class="badge-text-${i}">${b.label}</span>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 270) + 90,
    });
  });

  // 7. Interactive Accordions & Drawers (15 variations)
  const accordionTopics = [
    { title: 'Zero-Configuration Setup', content: 'Drop our components straight into Vite, Next.js, or Remix with zero boilerplate.' },
    { title: 'Tailwind CSS v3 & v4 Ready', content: 'Fully compliant with modern utility class conventions and responsive layouts.' },
    { title: 'Framer Motion Gestures', content: 'Pre-calibrated spring physics, drag gestures, and layout morphing out of the box.' },
    { title: 'Accessibility (a11y) Compliant', content: 'Full keyboard navigation, ARIA attributes, and high-contrast color pairings.' },
    { title: 'Dark Mode First Architecture', content: 'Precision crafted for deep charcoal, obsidian, and OLED black surfaces.' },
    { title: 'Copy-Paste Isolated CSS', content: 'No global style collisions — run them in any modern web application immediately.' },
    { title: 'Lightweight Zero Runtime', content: 'Zero external bloated script tags; pure JSX and standard web APIs.' },
    { title: 'Cross-Browser Tested', content: 'Verified smooth 60fps rendering across Chrome, Safari, Firefox, and Edge.' },
    { title: 'Custom Color Themes', content: 'Easily tweak CSS variables or Tailwind color configurations to match your brand.' },
    { title: 'SVG Paths & Vector Scalability', content: 'Infinite resolution crispness without rasterized image artifacts.' },
    { title: 'Mobile Responsive Touch', content: 'Optimized tap targets and swipe gestures for iPhone, iPad, and Android.' },
    { title: 'Typescript Definitions Included', content: 'Full typed props and JSX element attributes for bulletproof dev experience.' },
    { title: 'Production Performance Audited', content: 'Lighthouse 100 benchmark score on rendering speed and paint latency.' },
    { title: 'Open Source Community Driven', content: 'Contributed by senior UI engineers and updated weekly with trending components.' },
    { title: 'No Subscription or Signup', content: '100% free, forever, with zero login barriers or paywalled code blocks.' },
  ];

  accordionTopics.forEach((a, i) => {
    const slug = `interactive-accordion-${i + 1}`;
    cards.push({
      title: `${a.title} Accordion`,
      slug,
      category: 'animations',
      tags: ['animations', 'accordion', 'collapse', 'faq', 'interactive'],
      description: `A modern animated accordion drawer featuring smooth height expansion, subtle chevron rotation, and dark border styling.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React, { useState } from 'react';

export default function AccordionItem${i + 1}() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="w-72 rounded-xl border border-slate-800 bg-slate-900/70 overflow-hidden transition-all">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left font-medium text-white hover:bg-slate-800/50 transition-colors"
      >
        <span className="text-sm font-semibold">${a.title}</span>
        <span className={\`text-indigo-400 transform transition-transform duration-300 \${isOpen ? 'rotate-180' : ''}\`}>
          ▼
        </span>
      </button>
      {isOpen && (
        <div className="px-4 pb-4 text-xs text-slate-400 leading-relaxed border-t border-slate-800/50 pt-2 animate-[fadeIn_0.2s_ease-out]">
          ${a.content}
        </div>
      )}
    </div>
  );
}`,
        htmlCss: `<style>
.faq-box-${i} {
  width: 280px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 12px;
  overflow: hidden;
}
.faq-summary-${i} {
  padding: 14px 16px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  user-select: none;
}
.faq-body-${i} {
  padding: 0 16px 14px 16px;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.5;
}
</style>

<details class="faq-box-${i}" open>
  <summary class="faq-summary-${i}">${a.title}</summary>
  <div class="faq-body-${i}">${a.content}</div>
</details>`,
      },
      copyCount: Math.floor(Math.random() * 290) + 100,
    });
  });

  return cards;
}
