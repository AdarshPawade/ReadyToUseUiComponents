/**
 * Forms & Inputs Component Generator
 * Generates 105+ unique inputs, floating labels, login cards,
 * toggle switches, OTP pins, password meters, and search bars.
 */

export function generateForms() {
  const forms = [];

  // 1. Floating Label Inputs & Neon Fieldsets (15 variations)
  const inputFields = [
    { name: 'Floating Label Email Input', label: 'Email Address', placeholder: 'developer@antigravity.dev', type: 'email', color: '#6366f1' },
    { name: 'Glowing Password Field with Toggle', label: 'Master Password', placeholder: '••••••••••••', type: 'password', color: '#06b6d4' },
    { name: 'Cyberpunk Username Input', label: 'Agent Codename', placeholder: 'cyber_neo_99', type: 'text', color: '#10b981' },
    { name: 'API Secret Key Masked Input', label: 'Secret API Key', placeholder: 'sk_live_51M...', type: 'password', color: '#f59e0b' },
    { name: 'Global Search Input with Slash', label: 'Search Components', placeholder: 'Type / to search...', type: 'text', color: '#a855f7' },
    { name: 'Currency Amount Input with Prefix', label: 'Pledge Amount (USD)', placeholder: '150.00', type: 'number', color: '#14b8a6' },
    { name: 'Cryptocurrency Wallet Address', label: 'ERC-20 Wallet Address', placeholder: '0x71C...3984', type: 'text', color: '#3b82f6' },
    { name: 'Phone Verification Input', label: 'Mobile Number', placeholder: '+1 (555) 000-0000', type: 'tel', color: '#ec4899' },
    { name: 'Custom Domain Hostname Input', label: 'Custom Domain', placeholder: 'app.yourdomain.com', type: 'url', color: '#84cc16' },
    { name: 'Git Repository URL Input', label: 'Remote Repo URI', placeholder: 'github.com/org/repo', type: 'text', color: '#eab308' },
    { name: 'Webhook Endpoint Input', label: 'Webhook URL', placeholder: 'https://api.site.com/hook', type: 'url', color: '#ef4444' },
    { name: 'Invitation Code Voucher Input', label: 'Beta Invitation Token', placeholder: 'AGY-BETA-2026', type: 'text', color: '#d946ef' },
    { name: 'Discord Webhook Channel Input', label: 'Discord Bot Channel', placeholder: '#alerts-prod', type: 'text', color: '#6366f1' },
    { name: 'Database Port Config Input', label: 'MongoDB Port', placeholder: '27017', type: 'number', color: '#0ea5e9' },
    { name: 'Workspace Subdomain Input', label: 'Workspace Slug', placeholder: 'team-alpha', type: 'text', color: '#f97316' },
  ];

  inputFields.forEach((f, i) => {
    const slug = `floating-input-${i + 1}`;
    forms.push({
      title: `${f.name}`,
      slug,
      category: 'inputs',
      tags: ['inputs', 'floating-label', 'glow', 'forms', 'validation'],
      description: `A responsive floating label input field with dynamic border illumination and smooth focus elevation.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React, { useState } from 'react';

export default function ${f.name.replace(/[^a-zA-Z]/g, '')}() {
  const [value, setValue] = useState('');

  return (
    <div className="relative w-72">
      <input
        type="${f.type}"
        id="input-${i}"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder=" "
        className="peer w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 pt-5 pb-2 text-sm text-white placeholder-transparent focus:border-[${f.color}] focus:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-[${f.color}] transition-all duration-200"
      />
      <label
        htmlFor="input-${i}"
        className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-[${f.color}]"
      >
        ${f.label}
      </label>
    </div>
  );
}`,
        htmlCss: `<style>
.float-group-${i} {
  position: relative;
  width: 270px;
}
.float-input-${i} {
  width: 100%;
  padding: 20px 14px 8px 14px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s;
}
.float-input-${i}:focus {
  border-color: ${f.color};
  box-shadow: 0 0 12px ${f.color}40;
}
.float-label-${i} {
  position: absolute;
  left: 14px;
  top: 6px;
  font-size: 11px;
  font-weight: 500;
  color: #94a3b8;
  pointer-events: none;
  transition: all 0.2s;
}
.float-input-${i}:placeholder-shown + .float-label-${i} {
  top: 14px;
  font-size: 13px;
  color: #64748b;
}
.float-input-${i}:focus + .float-label-${i} {
  top: 6px;
  font-size: 11px;
  color: ${f.color};
}
</style>

<div class="float-group-${i}">
  <input class="float-input-${i}" type="${f.type}" placeholder=" " />
  <label class="float-label-${i}">${f.label}</label>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 360) + 120,
    });
  });

  // 2. Glassmorphic Login & Auth Cards (15 variations)
  const loginTypes = [
    { name: 'Glassmorphic Minimal Auth Card', title: 'Welcome Back', subtitle: 'Enter your credentials to continue', color: '#6366f1' },
    { name: 'Biometric Security Access Card', title: 'Security Clearance', subtitle: 'Zero-trust cryptographic handshake', color: '#06b6d4' },
    { name: 'Web3 Wallet Connect Modal Card', title: 'Connect Wallet', subtitle: 'Authorize via MetaMask or Phantom', color: '#10b981' },
    { name: 'Enterprise SAML SSO Login', title: 'Enterprise Portal', subtitle: 'Sign in with your organization IdP', color: '#3b82f6' },
    { name: 'Magic Link Passwordless Signin', title: 'Passwordless Signin', subtitle: 'We will send a one-time secure link', color: '#a855f7' },
    { name: 'Two-Factor Authenticator Card', title: 'Two-Factor Auth', subtitle: 'Enter 6-digit TOTP from your app', color: '#f59e0b' },
    { name: 'Developer Terminal Auth Box', title: 'CLI Node Auth', subtitle: 'Execute agy login in your terminal', color: '#84cc16' },
    { name: 'Cyberpunk Red Sector Access', title: 'RESTRICTED DECK', subtitle: 'Requires Level 4 security badge', color: '#ef4444' },
    { name: 'Audio Studio Member Signin', title: 'Sound Lab Portal', subtitle: 'High-res audio engine authorization', color: '#ec4899' },
    { name: 'Cloud Database Vault Login', title: 'Database Console', subtitle: 'Connect to primary replica set', color: '#14b8a6' },
    { name: 'Dark Mode OAuth Social Sheet', title: 'Instant OAuth', subtitle: 'Continue with GitHub or Google', color: '#e2e8f0' },
    { name: 'Fintech Banking Auth Panel', title: 'Vault Access', subtitle: 'Encrypted end-to-end ledger session', color: '#eab308' },
    { name: 'Game Launcher Profile Signin', title: 'PlayStation Net', subtitle: 'Synced cross-play cloud saves', color: '#0ea5e9' },
    { name: 'Hacker Neon Terminal Prompt', title: 'ROOT TERMINAL', subtitle: 'Input root passphrase to unlock', color: '#d946ef' },
    { name: 'Space Station Habitat Gate', title: 'AIRLOCK ACCESS', subtitle: 'Pressure sealed bio-scan chamber', color: '#f97316' },
  ];

  loginTypes.forEach((l, i) => {
    const slug = `glass-login-card-${i + 1}`;
    forms.push({
      title: `${l.name}`,
      slug,
      category: 'forms',
      tags: ['forms', 'login', 'glassmorphism', 'auth', 'card'],
      description: `A production-ready glassmorphic authentication card featuring frosted glass backdrop blur, input fields, and action button.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${l.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="w-80 rounded-2xl bg-slate-900/80 p-6 border border-white/10 backdrop-blur-xl shadow-2xl">
      <div className="text-center mb-5">
        <h3 className="text-lg font-bold text-white">${l.title}</h3>
        <p className="text-xs text-slate-400 mt-1">${l.subtitle}</p>
      </div>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
        <div>
          <input
            type="email"
            placeholder="name@example.com"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[${l.color}] focus:outline-none"
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[${l.color}] focus:outline-none"
          />
        </div>
        <button className="w-full py-2.5 rounded-xl bg-[${l.color}] hover:opacity-90 font-semibold text-xs text-white shadow-lg shadow-[${l.color}]/30 transition-all">
          Authorize Session
        </button>
      </form>
    </div>
  );
}`,
        htmlCss: `<style>
.login-card-${i} {
  width: 280px;
  padding: 24px;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  color: #ffffff;
}
.login-title-${i} {
  font-size: 16px;
  font-weight: 700;
  text-align: center;
  margin: 0 0 4px 0;
}
.login-sub-${i} {
  font-size: 11px;
  color: #94a3b8;
  text-align: center;
  margin: 0 0 16px 0;
}
.login-field-${i} {
  width: 100%;
  padding: 10px 12px;
  background: #090a0f;
  border: 1px solid #334155;
  border-radius: 10px;
  color: #ffffff;
  font-size: 12px;
  box-sizing: border-box;
  margin-bottom: 10px;
  outline: none;
}
.login-btn-${i} {
  width: 100%;
  padding: 10px;
  background: ${l.color};
  border: none;
  border-radius: 10px;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px ${l.color}40;
}
</style>

<div class="login-card-${i}">
  <h4 class="login-title-${i}">${l.title}</h4>
  <p class="login-sub-${i}">${l.subtitle}</p>
  <input class="login-field-${i}" type="email" placeholder="email@domain.com" />
  <input class="login-field-${i}" type="password" placeholder="Password" />
  <button class="login-btn-${i}">Authorize Session</button>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 410) + 160,
    });
  });

  // 3. Animated Toggle Switches & Checkboxes (15 variations)
  const toggleThemes = [
    { name: 'iOS Smooth Spring Toggle', active: '#10b981' },
    { name: 'Cyberpunk Neon Blue Switch', active: '#06b6d4' },
    { name: 'Ultraviolet Glow Switch', active: '#8b5cf6' },
    { name: 'Solar Amber Power Switch', active: '#f59e0b' },
    { name: 'Crimson Hazard Toggle', active: '#ef4444' },
    { name: 'Electric Sky Wave Switch', active: '#0ea5e9' },
    { name: 'Toxic Lime Reactor Toggle', active: '#84cc16' },
    { name: 'Hot Pink Neon Slider', active: '#ec4899' },
    { name: 'Deep Cobalt Metric Switch', active: '#3b82f6' },
    { name: 'Golden Master Toggle', active: '#eab308' },
    { name: 'Teal Quantum Switch', active: '#14b8a6' },
    { name: 'Monochrome Silver Minimal Switch', active: '#cbd5e1' },
    { name: 'Fuchsia Synthwave Toggle', active: '#d946ef' },
    { name: 'Sunset Tangerine Switch', active: '#f97316' },
    { name: 'Dark Void Violet Toggle', active: '#6366f1' },
  ];

  toggleThemes.forEach((tg, i) => {
    const slug = `animated-toggle-switch-${i + 1}`;
    forms.push({
      title: `${tg.name}`,
      slug,
      category: 'inputs',
      tags: ['inputs', 'toggle', 'switch', 'checkbox', 'micro-interaction'],
      description: `A fluid animated toggle switch with spring thumb sliding, ambient glow state, and tactile feedback.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React, { useState } from 'react';

export default function ${tg.name.replace(/[^a-zA-Z]/g, '')}() {
  const [enabled, setEnabled] = useState(true);

  return (
    <button
      onClick={() => setEnabled(!enabled)}
      className={\`relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none \${
        enabled ? 'bg-[${tg.active}] shadow-[0_0_15px_${tg.active}60]' : 'bg-slate-800'
      }\`}
    >
      <span
        className={\`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out \${
          enabled ? 'translate-x-6' : 'translate-x-0'
        }\`}
      />
    </button>
  );
}`,
        htmlCss: `<style>
.toggle-wrap-${i} {
  position: relative;
  display: inline-block;
  width: 56px;
  height: 30px;
}
.toggle-wrap-${i} input {
  opacity: 0;
  width: 0;
  height: 0;
}
.toggle-slider-${i} {
  position: absolute;
  cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: #1e293b;
  border-radius: 30px;
  transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.toggle-slider-${i}::before {
  position: absolute;
  content: "";
  height: 22px;
  width: 22px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  border-radius: 50%;
  transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.toggle-wrap-${i} input:checked + .toggle-slider-${i} {
  background-color: ${tg.active};
  box-shadow: 0 0 15px ${tg.active}66;
}
.toggle-wrap-${i} input:checked + .toggle-slider-${i}::before {
  transform: translateX(26px);
}
</style>

<label class="toggle-wrap-${i}">
  <input type="checkbox" checked />
  <span class="toggle-slider-${i}"></span>
</label>`,
      },
      copyCount: Math.floor(Math.random() * 330) + 110,
    });
  });

  // 4. Password Strength Meters & Validation Checkers (15 variations)
  const meterThemes = [
    { name: '4-Segment Color Bar Meter', color: '#10b981', label: 'Strong', percent: 80 },
    { name: 'Cyberpunk Entropy Meter', color: '#06b6d4', label: '128-bit High', percent: 90 },
    { name: 'Security Shield Score Meter', color: '#6366f1', label: 'Optimal Shield', percent: 85 },
    { name: 'Crack Time Estimator Widget', color: '#84cc16', label: '12 Thousand Years', percent: 95 },
    { name: 'Biometric Confidence Bar', color: '#a855f7', label: '99.4% Match', percent: 99 },
    { name: 'Minimal Linear Strength Tracker', color: '#3b82f6', label: 'Very Strong', percent: 75 },
    { name: 'Firewall Defense Indicator', color: '#f59e0b', label: 'Guarded', percent: 70 },
    { name: 'Red Hazard Password Warning', color: '#ef4444', label: 'Vulnerable', percent: 35 },
    { name: 'Solar Thermal Score Bar', color: '#f97316', label: 'Medium Safety', percent: 60 },
    { name: 'Audio Decibel Strength Bar', color: '#ec4899', label: 'High Resonance', percent: 85 },
    { name: 'Teal Cryptographic Key Gauge', color: '#14b8a6', label: 'Secure', percent: 90 },
    { name: 'Monochrome Silver Bar Meter', color: '#e2e8f0', label: 'Validated', percent: 80 },
    { name: 'Synthwave Sunset Security Bar', color: '#d946ef', label: 'Neon Fortified', percent: 88 },
    { name: 'Gold Standard Vault Meter', color: '#eab308', label: 'Tier 1 Prime', percent: 92 },
    { name: 'Electric Sky Strength Track', color: '#0ea5e9', label: 'Peak Fortified', percent: 82 },
  ];

  meterThemes.forEach((m, i) => {
    const slug = `password-strength-meter-${i + 1}`;
    forms.push({
      title: `${m.name}`,
      slug,
      category: 'forms',
      tags: ['forms', 'password-meter', 'security', 'validation', 'progress'],
      description: `A dynamic password strength visualization widget with colored segment thresholds and evaluation labels.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${m.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="w-72 space-y-2 p-4 rounded-xl bg-slate-900 border border-slate-800">
      <div className="flex justify-between items-center text-xs">
        <span className="text-slate-400 font-medium">Password Strength:</span>
        <span className="font-bold text-[${m.color}]">${m.label}</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 h-1.5">
        <div className="rounded-full bg-[${m.color}] shadow-[0_0_6px_${m.color}]" />
        <div className="rounded-full bg-[${m.color}] shadow-[0_0_6px_${m.color}]" />
        <div className="rounded-full bg-[${m.color}] shadow-[0_0_6px_${m.color}]" />
        <div className="rounded-full bg-slate-800" />
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.meter-card-${i} {
  width: 260px;
  padding: 14px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 12px;
}
.meter-header-${i} {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  margin-bottom: 8px;
}
.meter-label-${i} { color: #94a3b8; }
.meter-val-${i} { color: ${m.color}; font-weight: 700; }
.meter-bars-${i} {
  display: flex;
  gap: 6px;
  height: 6px;
}
.meter-seg-${i} {
  flex: 1;
  border-radius: 4px;
  background: ${m.color};
  box-shadow: 0 0 6px ${m.color}66;
}
.meter-inactive-${i} {
  background: #1e293b;
  box-shadow: none;
}
</style>

<div class="meter-card-${i}">
  <div class="meter-header-${i}">
    <span class="meter-label-${i}">Password Strength</span>
    <span class="meter-val-${i}">${m.label}</span>
  </div>
  <div class="meter-bars-${i}">
    <div class="meter-seg-${i}"></div>
    <div class="meter-seg-${i}"></div>
    <div class="meter-seg-${i}"></div>
    <div class="meter-seg-${i} meter-inactive-${i}"></div>
  </div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 290) + 95,
    });
  });

  // 5. Search Bars with Keyboard Shortcuts (15 variations)
  const searchThemes = [
    { name: 'Command-K Omnibar Search', shortcut: '⌘K', color: '#6366f1' },
    { name: 'Cyberpunk Terminal Search', shortcut: 'Ctrl+F', color: '#06b6d4' },
    { name: 'Emerald Quick Actions Bar', shortcut: 'Alt+S', color: '#10b981' },
    { name: 'Solar Apex Command Palette', shortcut: '⌘P', color: '#f59e0b' },
    { name: 'Ultraviolet Universal Finder', shortcut: '⇧⌘F', color: '#a855f7' },
    { name: 'Minimalist Clean Search Bar', shortcut: '/', color: '#e2e8f0' },
    { name: 'Electric Sky Documentation Bar', shortcut: '⌘/', color: '#0ea5e9' },
    { name: 'Crimson Threat Scanner Search', shortcut: 'Ctrl+T', color: '#ef4444' },
    { name: 'Toxic Lime Debugger Search', shortcut: 'F12', color: '#84cc16' },
    { name: 'Hot Pink Neo-Search Bar', shortcut: '⌘J', color: '#ec4899' },
    { name: 'Teal Component Filter Bar', shortcut: 'Esc', color: '#14b8a6' },
    { name: 'Deep Cobalt Search Capsule', shortcut: '⌘B', color: '#3b82f6' },
    { name: 'Gold VIP Member Search', shortcut: '⌘G', color: '#eab308' },
    { name: 'Synthwave Retro Finder', shortcut: 'TAB', color: '#d946ef' },
    { name: 'Tangerine Fast Launcher', shortcut: 'SPACE', color: '#f97316' },
  ];

  searchThemes.forEach((s, i) => {
    const slug = `shortcut-search-bar-${i + 1}`;
    forms.push({
      title: `${s.name}`,
      slug,
      category: 'inputs',
      tags: ['inputs', 'search', 'command-k', 'shortcuts', 'omnibar'],
      description: `A spotlight command search input featuring an interactive keyboard badge shortcut and smooth border focus glow.`,
      previewBg: 'dark',
      dependencies: ['lucide-react'],
      code: {
        reactTailwind: `import React from 'react';

export default function ${s.name.replace(/[^a-zA-Z]/g, '')}() {
  return (
    <div className="relative w-72">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        placeholder="Type a command or search..."
        className="w-full rounded-xl border border-slate-700 bg-slate-900/90 pl-10 pr-12 py-2.5 text-xs text-white placeholder-slate-400 focus:border-[${s.color}] focus:outline-none focus:ring-1 focus:ring-[${s.color}]"
      />
      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
        <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-300">
          ${s.shortcut}
        </kbd>
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.search-box-${i} {
  position: relative;
  width: 270px;
}
.search-input-${i} {
  width: 100%;
  padding: 10px 40px 10px 32px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  color: #ffffff;
  font-family: inherit;
  font-size: 12px;
  box-sizing: border-box;
  outline: none;
  transition: all 0.2s;
}
.search-input-${i}:focus {
  border-color: ${s.color};
  box-shadow: 0 0 12px ${s.color}33;
}
.search-kbd-${i} {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  padding: 2px 6px;
  background: #1e293b;
  border: 1px solid #475569;
  border-radius: 4px;
  font-size: 10px;
  font-family: monospace;
  color: #94a3b8;
}
</style>

<div class="search-box-${i}">
  <input class="search-input-${i}" type="text" placeholder="Search..." />
  <kbd class="search-kbd-${i}">${s.shortcut}</kbd>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 370) + 130,
    });
  });

  // 6. OTP 4/6-Digit Verification Inputs (15 variations)
  const otpThemes = [
    { name: '4-Digit Neon Cyan OTP Input', digits: 4, color: '#06b6d4' },
    { name: '6-Digit Violet Security Code', digits: 6, color: '#8b5cf6' },
    { name: '4-Digit Emerald Safe Code', digits: 4, color: '#10b981' },
    { name: '6-Digit Solar Amber Verification', digits: 6, color: '#f59e0b' },
    { name: '4-Digit Crimson Override Key', digits: 4, color: '#ef4444' },
    { name: '6-Digit Electric Sky SMS Code', digits: 6, color: '#0ea5e9' },
    { name: '4-Digit Toxic Lime Matrix PIN', digits: 4, color: '#84cc16' },
    { name: '6-Digit Hot Pink TOTP PIN', digits: 6, color: '#ec4899' },
    { name: '4-Digit Deep Cobalt PIN', digits: 4, color: '#3b82f6' },
    { name: '6-Digit Golden Vault Code', digits: 6, color: '#eab308' },
    { name: '4-Digit Teal Crypto PIN', digits: 4, color: '#14b8a6' },
    { name: '6-Digit Monochrome Slate PIN', digits: 6, color: '#cbd5e1' },
    { name: '4-Digit Fuchsia Synth Code', digits: 4, color: '#d946ef' },
    { name: '6-Digit Sunset Tangerine Code', digits: 6, color: '#f97316' },
    { name: '4-Digit Void Obsidian PIN', digits: 4, color: '#6366f1' },
  ];

  otpThemes.forEach((o, i) => {
    const slug = `otp-verification-input-${i + 1}`;
    forms.push({
      title: `${o.name}`,
      slug,
      category: 'inputs',
      tags: ['inputs', 'otp', 'verification', 'pin', 'auth'],
      description: `A split multi-digit OTP pin input field with auto-jump focus, subtle scale pulse, and glow drop-shadow.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React, { useState } from 'react';

export default function ${o.name.replace(/[^a-zA-Z]/g, '')}() {
  const [pins, setPins] = useState(Array(${o.digits}).fill(''));

  const handleChange = (val, idx) => {
    const next = [...pins];
    next[idx] = val.slice(-1);
    setPins(next);
  };

  return (
    <div className="flex items-center gap-2">
      {pins.map((pin, idx) => (
        <input
          key={idx}
          type="text"
          maxLength={1}
          value={pin}
          onChange={(e) => handleChange(e.target.value, idx)}
          className="w-10 h-12 text-center text-lg font-bold font-mono rounded-xl border border-slate-700 bg-slate-900 text-white focus:border-[${o.color}] focus:shadow-[0_0_12px_${o.color}40] focus:scale-105 outline-none transition-all"
        />
      ))}
    </div>
  );
}`,
        htmlCss: `<style>
.otp-container-${i} {
  display: flex;
  gap: 8px;
}
.otp-box-${i} {
  width: 40px;
  height: 48px;
  text-align: center;
  font-family: monospace;
  font-size: 18px;
  font-weight: 700;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  color: #ffffff;
  outline: none;
  transition: all 0.2s;
}
.otp-box-${i}:focus {
  border-color: ${o.color};
  box-shadow: 0 0 12px ${o.color}66;
  transform: scale(1.05);
}
</style>

<div class="otp-container-${i}">
  ${Array(o.digits).fill(0).map(() => `<input class="otp-box-${i}" type="text" maxlength="1" placeholder="•" />`).join('')}
</div>`,
      },
      copyCount: Math.floor(Math.random() * 340) + 115,
    });
  });

  // 7. Multi-Step Form Steppers & Indicators (15 variations)
  const stepperThemes = [
    { name: 'Linear Connected Circle Stepper', steps: ['Account', 'Billing', 'Review'], color: '#6366f1' },
    { name: 'Cyberpunk Segmented Node Bar', steps: ['Scan', 'Decrypt', 'Authorize'], color: '#06b6d4' },
    { name: 'Emerald Checkpoint Progress', steps: ['Identity', 'Profile', 'Done'], color: '#10b981' },
    { name: 'Solar Apex Milestone Indicator', steps: ['Draft', 'Audit', 'Deploy'], color: '#f59e0b' },
    { name: 'Ultraviolet Staged Workflow', steps: ['Import', 'Transform', 'Export'], color: '#a855f7' },
    { name: 'Minimalist Dot Track Stepper', steps: ['Cart', 'Shipping', 'Payment'], color: '#e2e8f0' },
    { name: 'Electric Sky Launch Phases', steps: ['Ignite', 'Orbit', 'Landing'], color: '#0ea5e9' },
    { name: 'Crimson Mission Critical Stepper', steps: ['Alert', 'Triage', 'Resolve'], color: '#ef4444' },
    { name: 'Toxic Lime Diagnostic Track', steps: ['Init', 'Inspect', 'Pass'], color: '#84cc16' },
    { name: 'Hot Pink Creative Sequence', steps: ['Concept', 'Palette', 'Export'], color: '#ec4899' },
    { name: 'Teal Data Migration Stages', steps: ['Connect', 'Map', 'Sync'], color: '#14b8a6' },
    { name: 'Deep Cobalt Server Provisioning', steps: ['Cluster', 'DNS', 'Live'], color: '#3b82f6' },
    { name: 'Golden Tier Progression Bar', steps: ['Bronze', 'Silver', 'Gold'], color: '#eab308' },
    { name: 'Synthwave Arcade Level Track', steps: ['Stage 1', 'Stage 2', 'Boss'], color: '#d946ef' },
    { name: 'Tangerine Checkout Stepper', steps: ['Plan', 'Card', 'Confirm'], color: '#f97316' },
  ];

  stepperThemes.forEach((st, i) => {
    const slug = `multi-step-indicator-${i + 1}`;
    forms.push({
      title: `${st.name}`,
      slug,
      category: 'forms',
      tags: ['forms', 'stepper', 'multi-step', 'progress', 'indicator'],
      description: `A connected multi-step flow stepper featuring sequential numbered nodes and completed gradient track lines.`,
      previewBg: 'dark',
      dependencies: [],
      code: {
        reactTailwind: `import React from 'react';

export default function ${st.name.replace(/[^a-zA-Z]/g, '')}() {
  const steps = ${JSON.stringify(st.steps)};
  return (
    <div className="w-72">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 -z-0" />
        {steps.map((step, idx) => (
          <div key={idx} className="relative z-10 flex flex-col items-center">
            <div className={\`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold \${
              idx === 0 
                ? 'bg-[${st.color}] text-white shadow-[0_0_12px_${st.color}]' 
                : 'bg-slate-900 border border-slate-700 text-slate-400'
            }\`}>
              {idx + 1}
            </div>
            <span className="text-[10px] text-slate-400 mt-1 font-medium">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`,
        htmlCss: `<style>
.stepper-box-${i} {
  width: 270px;
  position: relative;
}
.stepper-line-${i} {
  position: absolute;
  top: 14px;
  left: 10%;
  right: 10%;
  height: 2px;
  background: #1e293b;
  z-index: 0;
}
.stepper-items-${i} {
  display: flex;
  justify-content: space-between;
  position: relative;
  z-index: 1;
}
.step-node-${i} {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.step-bubble-${i} {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  background: #0f172a;
  border: 1px solid #334155;
  color: #94a3b8;
}
.step-bubble-active-${i} {
  background: ${st.color};
  border-color: ${st.color};
  color: #ffffff;
  box-shadow: 0 0 12px ${st.color}88;
}
.step-title-${i} {
  font-size: 10px;
  color: #94a3b8;
  margin-top: 4px;
}
</style>

<div class="stepper-box-${i}">
  <div class="stepper-line-${i}"></div>
  <div class="stepper-items-${i}">
    ${st.steps
      .map(
        (s, idx) => `
      <div class="step-node-${i}">
        <div class="step-bubble-${i} ${idx === 0 ? `step-bubble-active-${i}` : ''}">${idx + 1}</div>
        <span class="step-title-${i}">${s}</span>
      </div>`
      )
      .join('')}
  </div>
</div>`,
      },
      copyCount: Math.floor(Math.random() * 280) + 95,
    });
  });

  return forms;
}
