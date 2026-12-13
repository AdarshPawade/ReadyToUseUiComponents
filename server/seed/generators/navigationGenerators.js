/**
 * Navbars & Modals Component Generator
 * Generates 30+ unique, production-ready navigation bars, floating docks,
 * pill tab switchers, and interactive modal / dialog cards.
 */

export function generateNavigation() {
  const navItems = [];

  // 1. Glassmorphic & Floating Pill Navbars (15 variations)
  const navbarThemes = [
    { name: 'Glassmorphic Floating Pill Navbar', brand: 'NexusUI', links: ['Components', 'Docs', 'Showcase'], cta: 'Get Started', color: '#6366f1' },
    { name: 'Cyberpunk Neon Command Navbar', brand: 'CYBER.OS', links: ['Nodes', 'Telemetry', 'Logs'], cta: 'Deploy', color: '#06b6d4' },
    { name: 'Emerald SaaS Header Bar', brand: 'MintCloud', links: ['Product', 'Pricing', 'Changelog'], cta: 'Launch', color: '#10b981' },
    { name: 'Minimal Linear Topbar', brand: 'LinearKit', links: ['Features', 'Method', 'Roadmap'], cta: 'Sign In', color: '#a855f7' },
    { name: 'Solar Amber Developer Dock', brand: 'ApexCLI', links: ['CLI', 'SDK', 'Plugins'], cta: 'Install', color: '#f59e0b' },
    { name: 'Crimson Studio Navigation', brand: 'PulseLab', links: ['Tracks', 'Mix', 'Export'], cta: 'Record', color: '#ef4444' },
    { name: 'Electric Sky Portfolio Header', brand: 'AeroDev', links: ['Work', 'About', 'Contact'], cta: 'Hire Me', color: '#0ea5e9' },
    { name: 'Hot Pink Creative Navbar', brand: 'PrismArt', links: ['Gallery', 'Assets', 'Pro'], cta: 'Create', color: '#ec4899' },
    { name: 'Toxic Lime Hacker Topbar', brand: 'RootShell', links: ['Exploits', 'Payloads', 'Docs'], cta: 'SSH', color: '#84cc16' },
    { name: 'Teal Fintech Floating Nav', brand: 'VaultPay', links: ['Treasury', 'Cards', 'API'], cta: 'Open App', color: '#14b8a6' },
    { name: 'Deep Cobalt Enterprise Bar', brand: 'CoreStack', links: ['Platform', 'Security', 'SLA'], cta: 'Demo', color: '#3b82f6' },
    { name: 'Golden Luxury Brand Header', brand: 'Aurum', links: ['Archive', 'Atelier', 'Journal'], cta: 'Reserve', color: '#eab308' },
    { name: 'Fuchsia Synthwave Pill Dock', brand: 'RetroFM', links: ['Stations', 'Charts', 'Live'], cta: 'Listen', color: '#d946ef' },
    { name: 'Tangerine Startup Nav Pill', brand: 'IgniteHQ', links: ['Templates', 'Blocks', 'Blog'], cta: 'Try Free', color: '#f97316' },
    { name: 'Monochrome Obsidian Header', brand: 'VercelKit', links: ['Overview', 'Analytics', 'Edge'], cta: 'Dashboard', color: '#f8fafc' },
  ];

  navbarThemes.forEach((n, i) => {
    const slug = `floating-navbar-${i + 1}`;
    const ctaTextCol = n.color === '#f8fafc' ? '#090a0f' : '#ffffff';
    navItems.push({
      title: `${n.name}`,
      slug,
      category: 'navigation',
      tags: ['navigation', 'navbar', 'glassmorphism', 'header', 'floating'],
      description: `A sleek floating pill navigation bar with frosted glass blur, crisp active link states, and an accent CTA button.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${n.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <nav className="flex items-center justify-between gap-6 px-4 py-2.5 rounded-full bg-slate-900/85 backdrop-blur-xl border border-white/10 shadow-2xl">
      <div className="flex items-center gap-2 pl-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[${n.color}] shadow-[0_0_8px_${n.color}]" />
        <span className="text-xs font-bold tracking-tight text-white">${n.brand}</span>
      </div>
      <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
        ${n.links.map((l) => `<a href="#${l.toLowerCase()}" className="hover:text-white transition-colors">${l}</a>`).join('\n        ')}
      </div>
      <button className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[${n.color}] text-[${ctaTextCol}] hover:opacity-90 transition-opacity">
        ${n.cta}
      </button>
    </nav>
  );
}`,
        htmlCss: `<style>
.pill-nav-${i} {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 10px 8px 16px;
  background: rgba(15, 23, 42, 0.88);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 9999px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
}
.pill-brand-${i} {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
}
.pill-dot-${i} {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${n.color};
  box-shadow: 0 0 8px ${n.color};
}
.pill-links-${i} {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: #94a3b8;
}
.pill-links-${i} a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s;
}
.pill-links-${i} a:hover {
  color: #ffffff;
}
.pill-cta-${i} {
  padding: 6px 12px;
  border-radius: 9999px;
  border: none;
  background: ${n.color};
  color: ${ctaTextCol};
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
</style>

<nav class="pill-nav-${i}">
  <div class="pill-brand-${i}">
    <span class="pill-dot-${i}"></span>
    <span>${n.brand}</span>
  </div>
  <div class="pill-links-${i}">
    ${n.links.map((l) => `<a href="#${l.toLowerCase()}" onclick="return false;">${l}</a>`).join('')}
  </div>
  <button class="pill-cta-${i}">${n.cta}</button>
</nav>`,
      },
      copyCount: Math.floor(Math.random() * 340) + 125,
    });
  });

  // 2. Interactive Modals & Confirmation Dialogs (15 variations)
  const modalThemes = [
    { name: 'Destructive Delete Confirmation Modal', title: 'Delete Production Cluster?', body: 'This action permanently erases all snapshots and volumes.', btn: 'Confirm Delete', color: '#ef4444' },
    { name: 'Command Palette Shortcut Modal', title: 'Quick Command Jump', body: 'Search files, symbols, or execute workspace actions.', btn: 'Run Action', color: '#6366f1' },
    { name: 'API Key Created Success Modal', title: 'Token Generated', body: 'Store this secret key safely. It will only be shown once.', btn: 'Copy & Close', color: '#10b981' },
    { name: 'Upgrade to Pro Plan Dialog', title: 'Unlock Team Workflows', body: 'Get unlimited edge deployments and priority audit logs.', btn: 'Upgrade Now', color: '#a855f7' },
    { name: 'Cookie & Privacy Consent Sheet', title: 'Telemetry Preferences', body: 'Zero third-party trackers. Essential session cookies only.', btn: 'Accept Settings', color: '#06b6d4' },
    { name: 'Rate Limit Warning Dialog', title: 'Approaching Quota', body: 'Your workspace has consumed 92% of monthly edge requests.', btn: 'Increase Limit', color: '#f59e0b' },
    { name: 'Invite Collaborators Modal', title: 'Invite Team Member', body: 'Grant scoped repository read/write access via email.', btn: 'Send Invite', color: '#3b82f6' },
    { name: 'Webhook Delivery Inspector Modal', title: 'Inspect Payload #904', body: 'HTTP 200 OK returned in 42ms from edge endpoint.', btn: 'Replay Hook', color: '#14b8a6' },
    { name: 'New Release Changelog Modal', title: 'What is New in v3.2', body: 'Added sub-millisecond cold starts and React 19 support.', btn: 'Explore Notes', color: '#0ea5e9' },
    { name: 'Keyboard Shortcuts Cheat Sheet', title: 'Power User Hotkeys', body: 'Press ⌘K to search, ⌘B for sidebar, Esc to close.', btn: 'Got It', color: '#ec4899' },
    { name: 'Two-Factor Recovery Codes Modal', title: 'Backup Recovery Keys', body: 'Download these 8 single-use codes before closing.', btn: 'Download .txt', color: '#eab308' },
    { name: 'Live Stream Disconnect Prompt', title: 'End Broadcast Session?', body: '1,420 active viewers are currently watching your feed.', btn: 'End Stream', color: '#f43f5e' },
    { name: 'System Maintenance Alert Modal', title: 'Scheduled Upgrade', body: 'Read-only window starts Sunday at 02:00 UTC for 10m.', btn: 'Acknowledge', color: '#84cc16' },
    { name: 'Export Dataset Format Dialog', title: 'Export Analytics CSV', body: 'Select UTF-8 CSV or compressed Parquet snapshot.', btn: 'Start Export', color: '#d946ef' },
    { name: 'SSH Public Key Verification Modal', title: 'Verify Key Fingerprint', body: 'SHA256:nThbg6kXUpJWGl7E1IGOCspRomTxdCARLviKw6E5SY8', btn: 'Trust Host', color: '#f97316' },
  ];

  modalThemes.forEach((m, i) => {
    const slug = `interactive-modal-${i + 1}`;
    navItems.push({
      title: `${m.name}`,
      slug,
      category: 'navigation',
      tags: ['navigation', 'modal', 'dialog', 'popup', 'glassmorphism'],
      description: `A high-contrast dark mode dialog modal card with crisp hierarchy, action buttons, and glassmorphic surface depth.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${m.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="w-72 rounded-2xl bg-slate-900/95 border border-white/10 p-5 shadow-[0_24px_48px_rgba(0,0,0,0.6)] backdrop-blur-xl">
      <div className="flex items-start justify-between mb-2">
        <div className="w-8 h-8 rounded-lg bg-[${m.color}]/15 border border-[${m.color}]/30 flex items-center justify-center text-[${m.color}] font-bold text-sm">
          !
        </div>
        <button className="text-slate-500 hover:text-white text-xs">✕</button>
      </div>
      <h4 className="text-sm font-bold text-white mb-1">${m.title}</h4>
      <p className="text-xs text-slate-400 leading-relaxed mb-4">${m.body}</p>
      <div className="flex items-center justify-end gap-2">
        <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors">
          Cancel
        </button>
        <button className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-[${m.color}] hover:opacity-90 shadow-lg shadow-[${m.color}]/25 transition-all">
          ${m.btn}
        </button>
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.modal-card-${i} {
  width: 270px;
  padding: 20px;
  background: rgba(15, 23, 42, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.6);
  color: #ffffff;
}
.modal-icon-${i} {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: ${m.color}22;
  border: 1px solid ${m.color}55;
  color: ${m.color};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 10px;
}
.modal-title-${i} {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 6px 0;
}
.modal-body-${i} {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.45;
  margin: 0 0 16px 0;
}
.modal-actions-${i} {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.modal-cancel-${i} {
  padding: 6px 12px;
  border-radius: 8px;
  border: none;
  background: #1e293b;
  color: #cbd5e1;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.modal-confirm-${i} {
  padding: 6px 12px;
  border-radius: 8px;
  border: none;
  background: ${m.color};
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px ${m.color}44;
}
</style>

<div class="modal-card-${i}">
  <div class="modal-icon-${i}">!</div>
  <h4 class="modal-title-${i}">${m.title}</h4>
  <p class="modal-body-${i}">${m.body}</p>
  <div class="modal-actions-${i}">
    <button class="modal-cancel-${i}">Cancel</button>
    <button class="modal-confirm-${i}">${m.btn}</button>
  </div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 320) + 100,
    });
  });

  return navItems;
}
