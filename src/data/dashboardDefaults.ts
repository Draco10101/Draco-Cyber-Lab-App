import { LocalNote, SoftwareProject, TechnicalSkill } from '../types/dashboard';

export const DEFAULT_PROJECTS: SoftwareProject[] = [
  {
    id: 'prj-draco-cyberlab',
    name: 'Draco10101 Cyber Lab & Public Portfolio',
    status: 'Active',
    platform: 'Web / Cross-Platform',
    mode: 'BUILDER',
    localPath: '~/Git/Draco10101-CyberLab',
    backupPath: 'C:\\DracoLab\\Backups\\Draco10101-CyberLab',
    summary:
      'Green cyber-and-dragon technical portfolio and offline documentation hub published at draco10101.github.io/Draco-Website/ and widahitdigital.ing.ng.',
    documentation:
      '## Public Footprint\n- Published Site: https://draco10101.github.io/Draco-Website/\n- Redirect Domain: https://widahitdigital.ing.ng\n- Repository: https://github.com/juanclauded1998100210/Draco10101-CyberLab\n\n## Design & Privacy Rules\n- Use the DRACO10101 logo emblem rather than a personal photo.\n- Exclude personal name and location from public-facing materials.\n- Keep assets lightweight so pages load reliably on Chrome, Firefox, and Mobicel P12.',
    updatedAt: '2026-11-28',
    deadline: '2026-12-10',
    progress: 82,
    milestones: [
      {
        id: 'ms-draco-1',
        title: 'Emblem branding & privacy audit',
        targetDate: '2026-11-20',
        completed: true,
      },
      {
        id: 'ms-draco-2',
        title: 'Offline dashboard & charts release',
        targetDate: '2026-11-28',
        completed: true,
      },
      {
        id: 'ms-draco-3',
        title: 'GitHub Pages static mirror verification',
        targetDate: '2026-12-10',
        completed: false,
      },
    ],
  },
  {
    id: 'prj-tecra-toolkit',
    name: 'Tecra A9 Windows 8.1 Reversible Toolkit',
    status: 'Active',
    platform: 'Windows 8.1 (Tecra A9)',
    mode: 'ENGINEER',
    localPath: 'C:\\DracoLab\\Win81-Toolkit',
    backupPath: 'D:\\DracoBackups\\Win81-Toolkit',
    summary:
      'Reversible service tuning, startup management, disk/USB diagnostics, and task profiles (Browsing, Coding, TikTok, YouTube, Normal) with Profile Restoration.',
    documentation:
      '## Target Hardware\n- Toshiba Tecra A9 · Core2 Duo T7500 · 2 GB RAM · 320 GB HDD\n- OS: Windows 8.1 Enterprise N 32-bit (Chrome primary, Firefox secondary)\n- Rescue ISO: antiX 26.1 x64 ISO on bootable media\n\n## Safety Workflow\n1. Export current service states before switching to Browsing, Coding, TikTok, or YouTube profiles.\n2. Run read-only disk and USB diagnostics first.\n3. Use Profile Restoration to revert back to the Normal baseline cleanly.',
    updatedAt: '2026-11-27',
    deadline: '2026-12-05',
    progress: 70,
    milestones: [
      {
        id: 'ms-tecra-1',
        title: 'Baseline service CSV snapshot script',
        targetDate: '2026-11-22',
        completed: true,
      },
      {
        id: 'ms-tecra-2',
        title: 'Browsing, Coding & Media profiles tested',
        targetDate: '2026-11-27',
        completed: true,
      },
      {
        id: 'ms-tecra-3',
        title: 'Read-only USB & SMART bundle finalized',
        targetDate: '2026-12-05',
        completed: false,
      },
    ],
  },
  {
    id: 'prj-termux-shizuku',
    name: 'Mobicel P12 Termux + Shizuku + draco-qwen',
    status: 'Active',
    platform: 'Android / Termux (Mobicel P12)',
    mode: 'RESEARCH',
    localPath: '~/Git/Shizuku-API',
    backupPath: '~/DracoBackups/termux-configs',
    summary:
      'Lightweight ARM32 Termux diagnostics, rish Shizuku shell integration, MacroDroid / Termux:API hooks, and local llama.cpp Qwen2.5-0.5B endpoint.',
    documentation:
      '## Target Device\n- Mobicel P12 · Android 14 · 32-bit ARM · 32 GB internal storage\n\n## Key Components\n- ~/Git/Shizuku-API & rish -c id verification\n- ~/llama.cpp serving Qwen2.5-0.5B-Instruct Q4_K_M at 127.0.0.1:8080\n- Alias: draco-qwen (context 512, 2 threads) to respect memory constraints\n- Shell rule: Never modify Zsh or Powerlevel10k configuration automatically.',
    updatedAt: '2026-11-26',
    deadline: '2026-12-18',
    progress: 58,
    milestones: [
      {
        id: 'ms-termux-1',
        title: 'Shizuku rish non-root verification',
        targetDate: '2026-11-21',
        completed: true,
      },
      {
        id: 'ms-termux-2',
        title: 'Qwen2.5-0.5B 2-thread tuning on ARM32',
        targetDate: '2026-11-26',
        completed: true,
      },
      {
        id: 'ms-termux-3',
        title: 'MacroDroid & Termux:API alert triggers',
        targetDate: '2026-12-18',
        completed: false,
      },
    ],
  },
  {
    id: 'prj-bianca-site',
    name: 'Bianca Design & Marketing Web Presence',
    status: 'Paused',
    platform: 'Web / Cross-Platform',
    mode: 'BUILDER',
    localPath: 'C:\\DracoLab\\Bianca-Design-Marketing',
    backupPath: 'D:\\DracoBackups\\Bianca-Site',
    summary:
      'Clean navy-and-gold visual design site paired with @bianca_ads_and_marketing social branding.',
    documentation:
      '## Visual Direction\n- Palette: Deep Navy canvas with refined Gold accents.\n- Instagram Reference: @bianca_ads_and_marketing\n- Focus: Clear service presentation, fast static HTML/CSS delivery, and mobile legibility.',
    updatedAt: '2026-11-22',
    deadline: '2026-12-28',
    progress: 40,
    milestones: [
      {
        id: 'ms-bianca-1',
        title: 'Navy & gold responsive grid layout',
        targetDate: '2026-11-18',
        completed: true,
      },
      {
        id: 'ms-bianca-2',
        title: 'Service catalog & inquiry copy review',
        targetDate: '2026-12-14',
        completed: false,
      },
      {
        id: 'ms-bianca-3',
        title: 'Static production bundle deployment',
        targetDate: '2026-12-28',
        completed: false,
      },
    ],
  },
];

export const DEFAULT_SKILLS: TechnicalSkill[] = [
  {
    id: 'skl-win-81',
    name: 'Windows 8.1 / Desktop Troubleshooting & Installs',
    category: 'Windows & Hardware',
    stage: 'Dependable',
    lastPracticed: '2026-11-28',
    notes: 'Reversible service management, startup audits, driver checks, and clean OS installs on 2 GB RAM hardware.',
  },
  {
    id: 'skl-pc-repair',
    name: 'PC Hardware Repair, Upgrades & antiX Rescue',
    category: 'Windows & Hardware',
    stage: 'Dependable',
    lastPracticed: '2026-11-25',
    notes: 'HDD/RAM diagnostics, USB recovery workflows, and antiX 26.1 x64 live troubleshooting.',
  },
  {
    id: 'skl-termux-shizuku',
    name: 'Termux, Shizuku (rish) & Termux:API Automation',
    category: 'Termux & Android',
    stage: 'Practicing',
    lastPracticed: '2026-11-27',
    notes: 'Shell diagnostics on Android 14 ARM32, MacroDroid triggers, and ~/llama.cpp draco-qwen local inference.',
  },
  {
    id: 'skl-net-triage',
    name: 'LAN, DNS & Low-Bandwidth Network Diagnostics',
    category: 'Networking',
    stage: 'Dependable',
    lastPracticed: '2026-11-26',
    notes: 'IPv4 CIDR subnet checks, bounded ICMP tests, and pre-change netsh snapshots.',
  },
  {
    id: 'skl-web-vanilla',
    name: 'HTML, CSS, Vanilla JS & Website Maintenance',
    category: 'Web & Automation',
    stage: 'Dependable',
    lastPracticed: '2026-11-28',
    notes: 'Static sites (GitHub Pages, custom domains), offline browser tools, and localStorage persistence.',
  },
  {
    id: 'skl-pwsh-bash',
    name: 'PowerShell (PC) & POSIX Shell Scripting',
    category: 'Web & Automation',
    stage: 'Practicing',
    lastPracticed: '2026-11-27',
    notes: 'Inspect-first scripts that back up existing files/services before applying reversible changes.',
  },
];

export const DEFAULT_NOTES: LocalNote[] = [
  {
    id: 'note-workflow-rules',
    title: 'DRACO10101 Inspect-First & Reversible Standard',
    topic: 'Operations',
    mode: 'ADMIN',
    pinned: true,
    updatedAt: '2026-11-28',
    body:
      '1. Assume Android on Termux unless working explicitly on PC (PowerShell / pwsh).\n' +
      '2. Inspect existing files and settings before changing anything.\n' +
      '3. Back up state (services CSV, registry export, or file copy) prior to edits.\n' +
      '4. Never alter Zsh or Powerlevel10k configs unless explicitly intended.\n' +
      '5. Verify outcome and keep rollback command ready.',
  },
  {
    id: 'note-draco-qwen',
    title: 'Mobicel P12 llama.cpp (draco-qwen) Launch Reference',
    topic: 'Termux & Shizuku',
    mode: 'RESEARCH',
    pinned: true,
    updatedAt: '2026-11-27',
    body:
      'Device: Mobicel P12 (Android 14, 32-bit ARM, 32 GB storage)\n' +
      'Model: Qwen2.5-0.5B-Instruct Q4_K_M\n' +
      'Endpoint: http://127.0.0.1:8080 (alias: draco-qwen)\n' +
      'Safe limits: context 512, 2 threads — avoids OOM on 32-bit ARM.\n' +
      'Shizuku check: rish -c id (ensure authorized app permissions are verified first).',
  },
  {
    id: 'note-tecra-profiles',
    title: 'Tecra A9 2 GB RAM Profile Switching Plan',
    topic: 'PowerShell & PC',
    mode: 'ENGINEER',
    pinned: false,
    updatedAt: '2026-11-26',
    body:
      'Profiles: Browsing · Coding · TikTok · YouTube · Normal · Profile Restoration\n' +
      'Primary browser: Chrome | Secondary: Firefox\n' +
      'Always snapshot running services to C:\\DracoLab\\services-baseline.csv before applying a lean profile, then use Profile Restoration to bring services back to Normal.',
  },
];
