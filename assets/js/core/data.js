/**
 * Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal
 * Centralized, 100% factual ecosystem data store.
 */

export const PORTAL_META = {
  brandName: 'ARITHMO-EDGE · ROADMAP & RELEASES',
  shortBrand: 'Arithmo-Edge',
  portalTitle: 'Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal',
  poweredBy: 'Olympiad Edge',
  liveBaseUrl: 'https://rayaantasnim.github.io/Arithmo-Version/',
  repoUrl: 'https://github.com/rayaantasnim/Arithmo-Version',
  repoSlug: 'rayaantasnim/Arithmo-Version',
  futureCanonicalDomain: 'arithmo-edge.com',
  cutoverDateIso: '2027-03-31T00:00:00+06:00',
  bdmoWarmupDateIso: '2026-12-21T18:00:00+06:00',
  cofounders: [
    {
      name: 'Rayaan Tasnim',
      handle: '@rayaantasnim',
      role: 'Co-Founder & Prime Sovereign Architect',
      github: 'https://github.com/rayaantasnim',
    },
    {
      name: 'Jalees Habib',
      handle: '@jaleeshabib',
      role: 'Co-Founder & Systems Architecture Lead',
      github: 'https://github.com/jaleeshabib',
    },
  ],
};

export const NAV_ROUTES = [
  {
    id: 'home',
    index: '01',
    label: '01. Home',
    path: '',
    description: 'Master Roadmap Overview, Live Launch Countdowns & Portal Status',
  },
  {
    id: 'rollout',
    index: '02',
    label: '02. Rollout Timeline (V0–V11)',
    path: 'rollout/',
    description: 'Dedicated Section-by-Section Decimal Releases (Dec 2026 – March 2027)',
  },
  {
    id: 'notices',
    index: '03',
    label: '03. Release Notices & Changelog',
    path: 'notices/',
    description: 'Official Bulletins, Rulebook Amendments & Prime Sovereign Sign-Offs',
  },
  {
    id: 'genesis',
    index: '04',
    label: '04. Early-Bird & .com Cutover',
    path: 'genesis/',
    description: 'First 500 Cohort Activation Rules, Referrals & Domain Cutover',
  },
  {
    id: 'vision',
    index: '05',
    label: '05. Vision & 8 Spin-Offs',
    path: 'vision/',
    description: 'Year-1 Bootstrapped Economics, 20-Year Holding Group & 14-Portal Map',
  },
];

export const COUNTDOWNS = [
  {
    id: 'bdmo-warmup',
    title: 'BdMO Warm-Up Rated Contest (V2.0)',
    targetIso: '2026-12-21T18:00:00+06:00',
    dateLabel: 'December 21, 2026 · 18:00 BST',
    accent: 'cyan',
    summary:
      'Series 2 inaugural BdMO Warm-Up Championship across 4 standalone academic divisions and hidden 500-seed Championship ELO calibration.',
    route: 'rollout/#v2-0',
  },
  {
    id: 'com-cutover',
    title: 'Custom .com Cutover & Top 128 World Cup (V10.3)',
    targetIso: '2027-03-31T00:00:00+06:00',
    dateLabel: 'March 31, 2027 · 00:00 BST',
    accent: 'violet',
    summary:
      'Seamless activation of the canonical custom .com production domain while preserving all 14 GitHub Pages URLs, alongside the Top 128 World Cup Finals.',
    route: 'rollout/#v10-0-to-v10-3',
  },
];

export const SERIES_OVERVIEW = [
  {
    id: 'phase-0',
    code: 'Phase 0 · V0.0–V0.9',
    title: 'Core SDK, Edge Workers & 5×4 Golden Vault Audit',
    window: 'Dec 4 – Dec 15, 2026',
    accent: 'cyan',
    status: 'Active Foundation',
    summary:
      'Arithmo-Core-SDK, Unified Firebase (Auth + Firestore), Cloudflare Workers edge automation, all 5 Core Arenas, and Co-Founders (@rayaantasnim & @jaleeshabib) 5×4 Golden Question Bank Vault audit.',
    highlights: [
      'Arithmo-Core-SDK & Unified Firebase (Auth + Firestore) spine',
      'Cloudflare Workers edge automation across all 5 Core Arenas',
      'Co-Founders 5×4 Golden Question Bank Vault audit',
    ],
  },
  {
    id: 'series-1',
    code: 'Series 1 · V1.0–V1.3',
    title: 'Genesis Public Core, Ranked Duels, Shadow Bots & Guidebooks',
    window: 'Dec 16 – Dec 20, 2026',
    accent: 'emerald',
    status: 'Scheduled Launch',
    summary:
      'Launches the 5 Core Olympiad Arenas (#01–#05), Early-Bird Cohorts, Multiplayer Ranked Duels & 15-min URL Rival Challenge, 12 Shadow Bots, Portal #07 Standings, KaTeX Guidebooks, and Notification Bell.',
    highlights: [
      'V1.0 Public Core & First 500 Early-Bird Cohorts (Dec 16)',
      'V1.1 Ranked Duels (1–120m, 2–10 players) & 15m URL Challenge (Dec 17)',
      'V1.2–V1.3 12 Shadow Bots, Portal #07 & KaTeX Guidebooks (Dec 18–20)',
    ],
  },
  {
    id: 'series-2',
    code: 'Series 2 · V2.0–V2.2',
    title: 'BdMO Warm-Up, General Mode Velocity & Expert Proof Arena',
    window: 'Dec 21 – Dec 31, 2026',
    accent: 'cyan',
    status: 'Scheduled Launch',
    summary:
      'Delivers the 4-division BdMO Warm-Up Championship, General Mode Velocity Engine & Rotational Calendar (Portal #06), and Expert Mode Deductive Proof Arena with T+12h Room Hacking.',
    highlights: [
      'V2.0 BdMO Warm-Up Championship & 500-seed ELO (Dec 21–22)',
      'V2.1 General Mode (+30s increment, Rotational Calendar) (Dec 26)',
      'V2.2 Expert Proof Arena, 5m Contract & Room Hacking (Dec 31)',
    ],
  },
  {
    id: 'series-3',
    code: 'Series 3 · V3.0–V3.2',
    title: 'Arithmo Socials, HQ Tier-5 Governance, Forge & QPRT-4',
    window: 'Jan 2027',
    accent: 'violet',
    status: 'Planned Milestone',
    summary:
      'Deploys Arithmo Socials (Portal #11), Headquarters Core (Portal #12) with Prime Sovereign Tier 5 oversight, Arithmo Forge (Portal #10) 5-Pillar Studio, and Rolling Last-6 Biometric & QPRT-4 telemetry.',
    highlights: [
      'V3.0 Portal #11 Socials & Portal #12 HQ Tier 5 Authority (Early Jan)',
      'V3.1 Portal #10 Arithmo Forge & PlagioGuard / SymPy Veritas (Mid Jan)',
      'V3.2 Rolling Last-6 Biometric & QPRT-4 Telemetry (Late Jan)',
    ],
  },
  {
    id: 'series-4',
    code: 'Series 4 · V4.0–V7.0',
    title: '42-Engine AI, PAYG Store, Academy 20th ELO & Mega #01',
    window: 'Feb 2027',
    accent: 'amber',
    status: 'Planned Milestone',
    summary:
      'Introduces the 42-Engine Hybrid AI Core (Portal #08), Subscriptions & Closed-Loop Wallet, Arithmo Academy (Portal #09) with the 20th ELO System, and Sunday Mega #01: The Infinite Gauntlet.',
    highlights: [
      'V4.0 42-Engine Hybrid AI (Gemini + Qwen-Math-72B + SymPy)',
      'V5.0 Subscriptions ($2.99/$5.99/$12.99), Wallet & PAYG Store',
      'V6.0–V7.0 Portal #09 Academy 20th ELO & Sunday Mega #01',
    ],
  },
  {
    id: 'series-5',
    code: 'Series 5 · V8.0–V10.3',
    title: 'Arithmo Database, Offline PWA, Smart Mistake Deck & .com Cutover',
    window: 'March 2027',
    accent: 'emerald',
    status: 'Cutover Horizon',
    summary:
      'Completes the 14-portal Year-1 suite with Portal #13 Arithmo Database, Offline-First PWA & Smart Mistake Deck, and the March 31 Custom .com Cutover + Top 128 Annual World Cup.',
    highlights: [
      'V8.0 Portal #13 Arithmo Database & Virtual Practice (Early Mar)',
      'V9.0 14-Portal Offline PWA & Smart Mistake Deck (Mid Mar)',
      'V10.0–V10.3 Custom .com Cutover & Top 128 World Cup (Mar 31)',
    ],
  },
];

export const RELEASES = [
  {
    id: 'phase-0',
    version: 'Phase 0',
    series: 'Phase 0',
    seriesId: 'phase-0',
    title: 'Core SDK, Edge Workers & 5×4 Golden Vault Audit',
    window: 'Dec 4 – Dec 15, 2026',
    shortDate: 'Dec 4–15',
    status: 'Active Foundation',
    accent: 'cyan',
    summary:
      'Foundational platform spine establishing Arithmo-Core-SDK, Unified Firebase (Auth + Firestore), Cloudflare Workers edge automation, all 5 Core Arenas, and Co-Founders’ (@rayaantasnim & @jaleeshabib) 5×4 Golden Question Bank Vault audit.',
    deliverables: [
      'Arithmo-Core-SDK shared runtime package & unified schema contracts',
      'Unified Firebase (Authentication + Firestore) multi-portal identity spine',
      'Cloudflare Workers edge automation for rate-limiting, caching & webhook dispatch',
      'Core infrastructure provisioning for all 5 Core Olympiad Arenas (#01–#05)',
      'Co-Founders’ (@rayaantasnim & @jaleeshabib) 5×4 Golden Question Bank Vault manual audit',
    ],
    checklist: [
      'Freeze canonical subfolder-index routing and JSON-LD governance baseline',
      'Verify 5×4 Golden Vault problem integrity across difficulty & olympiad domains',
      'Validate Cloudflare Workers edge routes against Firebase Auth custom claims',
      'Lock Early-Bird First 500 ledger schema ahead of Dec 16 ignition',
    ],
  },
  {
    id: 'v1-0',
    version: 'V1.0',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Genesis Public Core & Early-Bird Cohort Launch',
    window: 'Dec 16, 2026',
    shortDate: 'Dec 16',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Public launch of the Core Portal and 5 Core Olympiad Arenas (#01–#05) featuring a frictionless guest sandbox, custom @handle sign-up, and live enrollment for the First 500 Early-Bird Cohorts.',
    deliverables: [
      'Core Portal + 5 Core Olympiad Arenas (#01–#05) open for public competition',
      'Frictionless guest sandbox mode for instant zero-signup problem testing',
      'Custom @handle sign-up & immutable cohort slot timestamping',
      'Early-Bird Cohorts: Founding Singularity 50, Founding Pro 100, and Genesis Wave 500',
    ],
    checklist: [
      'Enforce strict anti-idle activation: at least 2 Rated contests with at least 2 successful solves in each',
      'Gate Founding badges and free-tier reward unlocks behind verified 2×2 solve completion',
      'Verify unique @handle collision checks across Unified Firebase Auth',
      'Confirm zero-friction sandbox-to-account progress handoff',
    ],
  },
  {
    id: 'v1-1',
    version: 'V1.1',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Multiplayer Ranked Arena Duel & 15-Min URL Direct Rival Challenge',
    window: 'Dec 17, 2026',
    shortDate: 'Dec 17',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Real-time global pool matchmaking across 1, 5, 15, 30, 60, or 120 minutes for 2 to 10 players with an infinite unseen/AI stream, paired with 15-minute shareable URL Direct Rival Challenges.',
    deliverables: [
      'Global pool matchmaking across 1, 5, 15, 30, 60, or 120 minutes for 2 to 10 players',
      'Infinite unseen/AI problem stream awarding +5 to +50 pts with zero negative marks and a 3-level tie-breaker',
      'Pre-paid launch allocation of 50 free duels/month per competitor',
      '15-minute URL Direct Rival Challenge with zero quota deduction on expiry (default Unrated + mutual-consent Rated)',
    ],
    checklist: [
      'Validate 3-level tie-breaker determinism under simultaneous solve submissions',
      'Enforce zero negative marks and dynamic +5 to +50 pts problem weighting',
      'Verify 15-minute challenge link TTL refunds quota cleanly when unaccepted',
      'Require explicit mutual consent before toggling Direct Rival Challenges to Rated',
    ],
  },
  {
    id: 'v1-2',
    version: 'V1.2',
    series: 'Series 1',
    seriesId: 'series-1',
    title: '12 Shadow Bot Gauntlet & Public Standings (Portal #07)',
    window: 'Dec 18, 2026',
    shortDate: 'Dec 18',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Introduces all 12 calibrated Shadow Bot personas spanning 380 to 3140 ELO with human-like solve cadences, a continuous 0–3200+ ELO slider, and live Public Standings on Portal #07.',
    deliverables: [
      'All 12 calibrated Shadow Bot personas from Spark BOT (380) to Apex BOT (3140) with human-like solve cadences',
      'Exact 0–3200+ ELO opponent slider separating Mandatory Unrated (below live ELO) from 100% Rated (at/above live ELO)',
      'Portal #07 Public Standings with real-time ELO deltas and match telemetry',
    ],
    checklist: [
      'Lock rating protection rule: matches below competitor live ELO stay Mandatory Unrated',
      'Confirm matches at or above competitor live ELO execute as 100% Rated',
      'Calibrate human-like solve cadence curves across all 12 Shadow Bot personas',
      'Publish Portal #07 Public Standings leaderboards with tabular numerals',
    ],
  },
  {
    id: 'v1-3',
    version: 'V1.3',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Free Printable KaTeX Guidebooks & Global Notification Bell',
    window: 'Dec 19 – Dec 20, 2026',
    shortDate: 'Dec 19–20',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Releases free printable KaTeX-typeset Olympiad study guidebooks awarding +2 Contribution ELO to authors, synchronized with the cross-portal real-time Global Notification Bell.',
    deliverables: [
      'Free printable KaTeX-typeset Olympiad study guidebooks with clean print CSS layouts',
      '+2 Contribution ELO incentive awarded to verified guidebook authors',
      'Cross-portal real-time Global Notification Bell for contest starts, appeals & rating updates',
    ],
    checklist: [
      'Verify crisp PDF/print pagination for KaTeX equations and proof boxes',
      'Wire +2 Contribution ELO ledger credit upon editorial approval',
      'Test real-time bell alert synchronization across Portal #01–#07',
    ],
  },
  {
    id: 'v2-0',
    version: 'V2.0',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'Inaugural BdMO Warm-Up Championship & Championship ELO Seed',
    window: 'Dec 21 – Dec 22, 2026',
    shortDate: 'Dec 21–22',
    status: 'Flagship Milestone',
    accent: 'cyan',
    summary:
      'Four standalone academic divisions modeled for the Bangladesh Mathematical Olympiad cycle, launching hidden 500-seed Championship ELO calibration (35% feeding Overall All-Rounder ELO) with Top-10 medals and printable digital certificates.',
    deliverables: [
      'Primary Division: 60m integer-answer format; Junior Division: 75m dual-mode (10/5 pts)',
      'Secondary Division: 100m hybrid checkpoints (5/3 pts) + proof + 2m upload grace; Higher Secondary: 120m hybrid checkpoints + proof + 2m grace',
      'Hidden 500-seed Championship ELO calibration with 35% feeding Overall All-Rounder ELO',
      'Top-10 profile medals + verified printable digital certificates per division',
    ],
    checklist: [
      'Enforce strict 2-minute proof photo upload grace timer on Secondary & Higher Secondary clocks',
      'Count valid BdMO Warm-Up participation (2+ solves) toward Early-Bird 2×2 qualification',
      'Verify hidden 500-seed Championship ELO weighting (35% into Overall All-Rounder ELO)',
      'Generate verifiable serial numbers on all Top-10 printable certificates',
    ],
  },
  {
    id: 'v2-1',
    version: 'V2.1',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'General Mode Velocity Engine & Rotational Calendar (Portal #06)',
    window: 'Dec 26, 2026',
    shortDate: 'Dec 26',
    status: 'Scheduled Launch',
    accent: 'cyan',
    summary:
      'Introduces 4 Codeforces-Div style upper-capped segments, conditional Wrong/Skip overtime loops, Chess-style +30s server increments, 3-Strike tab security, T+3h Answer-Key Appeals, and the weekly Rotational Calendar on Portal #06.',
    deliverables: [
      '4 Codeforces-Div style upper-capped segments (<=1199, <=1799, <=2399, Unlimited) with +10 numeric / +5 MCQ scoring',
      'Conditional overtime loop: Wrong triggers 1 overtime vs Skip triggers 2 overtimes, plus Chess-style +30s server increment',
      '3-Strike tab-focus security enforcement & T+3h Answer-Key Appeal window',
      'Portal #06 Rotational Calendar: Mon–Thu frequent domain rounds, Fri guaranteed Mixed Olympiad #05, Sat Rest/Special Window, Periodic Sunday Mega',
    ],
    checklist: [
      'Audit server-authoritative +30s increment timing and overtime queue routing',
      'Verify 3-Strike tab security auto-flagging and T+3h appeal lockouts',
      'Validate upper-capped division gating (<=1199, <=1799, <=2399, Unlimited)',
      'Populate Portal #06 Rotational Calendar through Q1 2027',
    ],
  },
  {
    id: 'v2-2',
    version: 'V2.2',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'Expert Mode Deductive Proof Arena & Room Hacking (T+12h)',
    window: 'Dec 31, 2026',
    shortDate: 'Dec 31',
    status: 'Scheduled Launch',
    accent: 'cyan',
    summary:
      'High-rigor proof competition across 4 segments (Apprentice to Apex) featuring a 5-Minute Pre-Contest Contract, attempt-decay scoring, 0–7 proof rubrics, photo upload clock pause, and 6h room-based Find the Flaw hacking before T+12h settlement.',
    deliverables: [
      '4 proof segments (Apprentice to Apex) with 5-Minute Pre-Contest Contract & mandatory 1-minute read lock for latecomers inside their active clock',
      '2–5 submissions with attempt decay (100%, 50%, 33.3%), 10–50 dynamic points, 0–7 rubric, +1m increment + photo upload clock pause',
      '5-level tie-breaker precision & 6h room-based Find the Flaw hacking (+5 to +20 pts successful hack vs -5/+5 pts penalty/defense)',
      'Deterministic T+12h post-contest proof & hack settlement',
    ],
    checklist: [
      'Enforce 1-minute read lock inside active clock for latecomers entering post-5m contract',
      'Verify attempt-decay curve (100%, 50%, 33.3%) and upload clock-pause state machine',
      'Test 6-hour room-based Find the Flaw hacking window (+5 to +20 pts vs -5/+5 pts)',
      'Automate T+12h final rating & rubric settlement pipeline',
    ],
  },
  {
    id: 'v3-0',
    version: 'V3.0',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Arithmo Socials (Portal #11) & Headquarters Core (Portal #12)',
    window: 'Early Jan 2027',
    shortDate: 'Early Jan',
    status: 'Planned Milestone',
    accent: 'violet',
    summary:
      'Launches community KaTeX blogging (Blog-to-Lab +5 ELO), 2000+ Q&A on Portal #11, and the 5-Tier HQ Merit Ladder on Portal #12 governed by Prime Sovereign (Tier 5) Supreme Appeal authority.',
    deliverables: [
      'Portal #11 Arithmo Socials: KaTeX mathematical blogs (Blog-to-Lab +5 ELO) & 2000+ Q&A forum',
      'Dual-Track Appeals workflow routing technical disputes & conduct reviews',
      'Portal #12 Headquarters Core: 5-Tier HQ Merit Ladder for problem setters & moderators',
      'Prime Sovereign (Tier 5) Supreme Appeal authority enforcing HQ ELO penalties, demotions, or expulsion on negligent officers',
    ],
    checklist: [
      'Connect Blog-to-Lab +5 ELO reward verification to published KaTeX notebooks',
      'Enforce 2000+ ELO threshold for authoritative Q&A endorsement privileges',
      'Implement immutable audit trail for Prime Sovereign (Tier 5) Supreme Appeal rulings',
    ],
  },
  {
    id: 'v3-1',
    version: 'V3.1',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Arithmo Forge (Portal #10) & 5-Pillar Validation Studio',
    window: 'Mid Jan 2027',
    shortDate: 'Mid Jan',
    status: 'Planned Milestone',
    accent: 'violet',
    summary:
      'Merit-unlocked problem authoring studio (1500+ Overall All-Rounder ELO + 6 clean matches) protected by PlagioGuard (>75% block), AdversarialRedTeam AI, SymPy Veritas, DifficultyCalibrator, and hardware-isolated COI locks.',
    deliverables: [
      'Portal #10 Arithmo Forge unlocked at 1500+ Overall All-Rounder ELO + 6 clean matches',
      '5-Pillar Validation Studio: PlagioGuard (>75% similarity auto-block), AdversarialRedTeam AI, SymPy Veritas, DifficultyCalibrator, and COI locks',
      'Hardware-isolated Conflict-of-Interest (COI) locks barring authors from contesting their own vaults',
    ],
    checklist: [
      'Gate Forge entry strictly at 1500+ Overall All-Rounder ELO and 6 clean matches',
      'Verify PlagioGuard >75% similarity rejection across historical olympiad corpora',
      'Run SymPy Veritas symbolic ground-truth checks on all numerical problem templates',
      'Enforce hardware-isolated COI locks prior to contest publication',
    ],
  },
  {
    id: 'v3-2',
    version: 'V3.2',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Adaptive Rolling Last-6 Biometric & QPRT-4 Telemetry',
    window: 'Late Jan 2027',
    shortDate: 'Late Jan',
    status: 'Planned Milestone',
    accent: 'violet',
    summary:
      'Deployments of computer-vision handwriting watermark verification matched against a competitor’s Rolling Last 6 Submissions/Contests, per-handle problem shuffling, and hidden P4A tracking tokens.',
    deliverables: [
      'Computer-vision handwriting watermark verification comparing against Rolling Last 6 Submissions/Contests',
      'Per-handle deterministic problem shuffling & parameter perturbation',
      'QPRT-4 behavioral telemetry and hidden P4A anti-leak tracking tokens',
    ],
    checklist: [
      'Calibrate Rolling Last-6 handwriting baseline embeddings to prevent false positives',
      'Embed unique per-handle P4A tokens in rendered problem assets',
      'Verify per-handle problem order shuffling without breaking tie-breaker fairness',
    ],
  },
  {
    id: 'v4-0',
    version: 'V4.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: '42-Engine Hybrid AI Core (Portal #08) & Zero-Copy Genome',
    window: 'Early Feb 2027',
    shortDate: 'Early Feb',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Unified Gemini + Qwen-Math-72B + SymPy 42-micro-engine pipeline on Portal #08 featuring an in-chat dual-model selector and Zero-Copy Mathematical Genome synthesis.',
    deliverables: [
      'Unified Gemini + Qwen-Math-72B + SymPy 42-micro-engine mathematical orchestration pipeline',
      'In-chat dual-model selector allowing instant comparison between heuristic & symbolic reasoning paths',
      'Zero-Copy Mathematical Genome synthesis profiling individual strength/weakness vectors across olympiad tags',
    ],
    checklist: [
      'Route algebraic equivalence & proof checking through deterministic SymPy verification',
      'Verify zero-copy genome updates immediately after rated & practice completions',
      'Stress-test dual-model selector latency across all 42 micro-engines',
    ],
  },
  {
    id: 'v5-0',
    version: 'V5.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'Paid Subscriptions, Closed-Loop Wallet & Multi-Arena PAYG Store',
    window: 'Mid Feb 2027',
    shortDate: 'Mid Feb',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Activates Plus ($2.99), Pro ($5.99), and Singularity ($12.99) tiers, the Closed-Loop Arithmo Wallet (+10% top-up bonus), zero-expiration PAYG packs across every arena, and $1.99 (Free for Pro) lifetime-once Custom Friend Badge gifts.',
    deliverables: [
      'Paid subscription tiers: Plus ($2.99), Pro ($5.99), and Singularity ($12.99)',
      'Closed-Loop Arithmo Wallet offering an automatic +10% top-up bonus',
      'Zero-expiration Pay-As-You-Go (PAYG) credit packs usable across every arena',
      '$1.99 (Free for Pro) lifetime-once Custom Friend Badge gift system',
    ],
    checklist: [
      'Honor Early-Bird First 500 free-tier reward redemptions for qualified 2×2 cohorts',
      'Verify zero-expiration persistence on all PAYG pack balances',
      'Enforce lifetime-once cap on Custom Friend Badge gifts ($1.99 / Free for Pro)',
    ],
  },
  {
    id: 'v6-0',
    version: 'V6.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'Arithmo Academy Arena (Portal #09) & 20th Academy ELO',
    window: 'Third Week Feb 2027',
    shortDate: 'Wk 3 Feb',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Institutional & academy guild arena featuring dual-handle isolation (@user-academy), Pop-Up KYB verification, the 20th ELO System, 3 upper-capped divisions, Fastest First-Solve Lockout clashes, and internal academy contests.',
    deliverables: [
      'Portal #09 Arithmo Academy Arena with dual-handle isolation (@user-academy) & Pop-Up KYB verification',
      '20th ELO System: Group + Member Academy ELO with 50% feeding Overall All-Rounder & 10% feeding Contribution ELO',
      '3 upper-capped divisions: Rising Guild (<=5499), Premier League (<=8999), Sovereign Citadel (Unlimited)',
      'Fastest First-Solve Lockout team clashes & private internal academy contests',
    ],
    checklist: [
      'Enforce strict dual-handle isolation between personal @handle and @user-academy profiles',
      'Verify 50% Overall All-Rounder & 10% Contribution ELO feed ratios from Academy ELO',
      'Test real-time Fastest First-Solve Lockout state synchronization across guild brackets',
    ],
  },
  {
    id: 'v7-0',
    version: 'V7.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'Inaugural Sunday Mega #01: The Infinite Gauntlet & Total + 1 Audit',
    window: 'Late Feb 2027',
    shortDate: 'Late Feb',
    status: 'Flagship Event',
    accent: 'amber',
    summary:
      'Flagship 60-minute zero-dashboard AI speed-run (max 3 tries, permanent skip, GitHub-style ×N stacking medals) backed by the 4-stage audit and Total + 1 backup problem auto-fix pipeline.',
    deliverables: [
      'Flagship 60-minute zero-dashboard AI speed-run: Sunday Mega #01 — The Infinite Gauntlet',
      'Max 3 submission tries per problem, permanent skip mechanic, and GitHub-style ×N stacking medals',
      '4-stage pre-contest audit & Total + 1 backup problem instant auto-fix pipeline',
    ],
    checklist: [
      'Pre-stage Total + 1 backup problem in sealed standby for instant swap on anomaly detection',
      'Enforce zero-dashboard isolation mode during the 60-minute Gauntlet window',
      'Render GitHub-style ×N stacking medals on qualifying competitor profiles',
    ],
  },
  {
    id: 'v8-0',
    version: 'V8.0',
    series: 'Series 5',
    seriesId: 'series-5',
    title: '14th Portal: Arithmo Database (Portal #13) & Virtual Practice',
    window: 'Early March 2027',
    shortDate: 'Early Mar',
    status: 'Major Release',
    accent: 'emerald',
    summary:
      'Complete post-embargo archive of all contests (including internal academy rounds) plus IMO/Putnam/RMM/BMO/BdMO sets, strict <3 quorum sealed-vault protection, 100% free problem viewing, and Codeforces-style Virtual Practice.',
    deliverables: [
      'Portal #13 Arithmo Database: post-embargo archive of all contests (including internal academy rounds) + IMO, Putnam, RMM, BMO & BdMO sets',
      'Strict <3 quorum sealed-vault protection preventing premature leaks of small-cohort sets',
      '100% free problem viewing & Codeforces-style timed Virtual Practice via quota or PAYG',
    ],
    checklist: [
      'Enforce strict <3 participant quorum lock on sealed-vault archival exposure',
      'Ensure 100% free read access to every post-embargo problem statement',
      'Support full Codeforces-style ghost leaderboard replay during Virtual Practice',
    ],
  },
  {
    id: 'v9-0',
    version: 'V9.0',
    series: 'Series 5',
    seriesId: 'series-5',
    title: '14-Portal Offline-First PWA & V10.3 AI Smart Mistake Deck',
    window: 'Mid March 2027',
    shortDate: 'Mid Mar',
    status: 'Major Release',
    accent: 'emerald',
    summary:
      'Unifies all 14 portals with Service Workers + IndexedDB ChronoVault blackout resilience, T-15m contest push alerts, and 7-day spaced-repetition flashcard synthesis from missed Olympiad tags.',
    deliverables: [
      '14-Portal Offline-First PWA powered by Service Workers & IndexedDB ChronoVault blackout resilience',
      'T-15m push notification alerts prior to registered rated & Mega rounds',
      'AI Smart Mistake Deck generating 7-day spaced-repetition flashcards from missed Olympiad tags',
    ],
    checklist: [
      'Verify zero-loss IndexedDB ChronoVault draft persistence during network blackouts',
      'Test T-15m web-push subscription permissions & scheduled delivery',
      'Tune 7-day spaced-repetition intervals against Zero-Copy Mathematical Genome tags',
    ],
  },
  {
    id: 'v10-0-to-v10-3',
    version: 'V10.0 – V10.3',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'Custom .com Domain & Top 128 Annual World Cup (Grand Cutover)',
    window: 'March 31, 2027',
    shortDate: 'Mar 31, 2027',
    status: 'Grand Cutover',
    accent: 'cyan',
    summary:
      'Seamless activation of the canonical custom .com production domain while keeping all 14 arithmo-edge.github.io URLs permanently active, paired with the 128 → 64 → 32 → 16 → 8 → Final 4 Annual World Cup.',
    deliverables: [
      'Seamless custom .com production domain cutover while keeping all 14 arithmo-edge.github.io URLs permanently active',
      'Top 128 Annual World Cup single-elimination bracket: 128 → 64 → 32 → 16 → 8 → Final 4',
      'Rotating Golden Crown champion distinction & Top-8 verified printable certificates',
    ],
    checklist: [
      'Maintain permanent dual-availability across custom .com and all 14 arithmo-edge.github.io paths',
      'Seed Top 128 World Cup qualifiers from Season-1 Overall & Championship ELO standings',
      'Issue Rotating Golden Crown & Top-8 printable certificates upon Final 4 completion',
    ],
  },
  {
    id: 'v11-0-plus',
    version: 'V11.0+',
    series: 'Horizon',
    seriesId: 'horizon',
    title: '20-Year Holding Horizon & 8 Autonomous Spin-Offs',
    window: 'Post-March 2027',
    shortDate: 'Post-Mar 2027',
    status: 'Long-Term Horizon',
    accent: 'violet',
    summary:
      'Long-horizon expansion across Olympiad Edge’s 8 specialized autonomous spin-off verticals on a 20-year bootstrapped holding trajectory while keeping core student arenas 100% Free Forever.',
    deliverables: [
      '8 autonomous spin-off verticals operating under the Olympiad Edge 20-Year Holding Group',
      'Permanent commitment keeping all core student Olympiad arenas 100% Free Forever',
      'Cross-border institutional licensing, symbolic AI R&D & olympiad publishing scale',
    ],
    checklist: [
      'Lock 100% Free Forever core student arena charter across all spin-off charters',
      'Establish independent governance & P&L autonomy for all 8 spin-off companies',
      'Continue compounding 14-portal infrastructure post-March 31 cutover',
    ],
  },
];

export const EARLY_BIRD_RULE = {
  headline: 'Strict Anti-Squatting Activation Gate (2×2 Rule)',
  requirement:
    'Simply registering an account does NOT lock in a scarce early-bird seat. To prevent bot squatting, every user in the First 500 Cohorts (Founding Singularity 50, Founding Pro 100, and Genesis Wave 500) must participate in at least 2 Rated contests AND achieve at least 2 successful solves in each of those 2 contests before their permanent profile badge and free subscription tier activate.',
  minContests: 2,
  minSolvesPerContest: 2,
  eligibleStartingWith: 'V1.0 / V2.0 Rated Rounds (Dec 16–21, 2026 onward)',
  deadlineWindow: 'Prior to March 31, 2027 Custom .com Cutover',
};

export const EARLY_BIRD_COHORTS = [
  {
    id: 'singularity-50',
    cohortLabel: 'Cohort 01',
    name: 'Founding Singularity 50',
    ranks: 'First 50 Qualifying @handles (#01–#50)',
    capacity: 50,
    accent: 'cyan',
    activationRule: '>= 2 Rated Contests & >= 2 Successful Solves Each',
    badgeName: 'Founding Singularity 50',
    tierReward: '3 Months FREE Singularity ($12.99/mo value)',
    reward:
      'Permanent Founding Singularity 50 legacy badge + 3 Months FREE Singularity ($12.99/mo value: unlimited 2x AI, 150/mo Shadow Bots, unlimited duels & private rooms).',
  },
  {
    id: 'founding-pro-100',
    cohortLabel: 'Cohort 02',
    name: 'Founding Pro 100',
    ranks: 'Next 100 Qualifying @handles (#51–#150)',
    capacity: 100,
    accent: 'violet',
    activationRule: '>= 2 Rated Contests & >= 2 Successful Solves Each',
    badgeName: 'Founding Pro 100',
    tierReward: '3 Months FREE Pro ($5.99/mo value)',
    reward:
      'Permanent Founding Pro 100 legacy badge + 3 Months FREE Pro ($5.99/mo value: 150 monthly AI queries, 50/mo unbounded Shadow Bots, 20 daily duels & V10.3 Smart Mistake Deck).',
  },
  {
    id: 'genesis-wave-500',
    cohortLabel: 'Cohort 03',
    name: 'Genesis Wave 500',
    ranks: 'Next 350 Qualifying @handles (#151–#500)',
    capacity: 350,
    accent: 'emerald',
    activationRule: '>= 2 Rated Contests & >= 2 Successful Solves Each',
    badgeName: 'Genesis Wave 500',
    tierReward: '1 Month FREE Plus ($2.99/mo value)',
    reward:
      'Permanent Genesis Wave 500 legacy badge + 1 Month FREE Plus ($2.99/mo value).',
  },
  {
    id: 'founding-academies-5',
    cohortLabel: 'Cohort 04',
    name: 'First 5 Founding Academies',
    ranks: 'First 5 KYB-Verified Academies',
    capacity: 5,
    accent: 'amber',
    activationRule: 'Pass Pop-Up KYB Institutional Verification',
    badgeName: 'Founding Academy Partner',
    tierReward: '25% OFF for 3 Months',
    reward:
      '25% OFF for 3 Months across Academy General ($29.99), Premium ($49.99), Supreme ($79.99), or Enterprise tiers after passing Pop-Up KYB verification.',
  },
];

export const LEGACY_MEDALS = [
  {
    id: 'pioneer-contestant',
    name: 'Pioneer Contestant',
    accent: 'cyan',
    category: 'Historic Event Medal · GitHub-Style ×N Stacking',
    criteria: 'Participating in Arithmo-Edge’s historic 1st rated contest.',
  },
  {
    id: 'harbinger-champion',
    name: 'Harbinger Champion',
    accent: 'amber',
    category: 'Podium Medal · Top 3',
    criteria: 'Top 3 finishers in Arithmo-Edge’s historic 1st rated contest.',
  },
  {
    id: 'bdmo-vanguard',
    name: 'BdMO Vanguard & BdMO Warm-Up Medalist',
    accent: 'cyan',
    category: 'Championship Medal · Dec 21–22, 2026',
    criteria: 'Competing and placing in the inaugural Dec 21–22, 2026 BdMO Warm-Up Championship across Primary, Junior, Secondary, or Higher Secondary divisions.',
  },
  {
    id: 'first-blood-bug-hunter',
    name: 'First Blood / Alpha Bug Hunter',
    accent: 'emerald',
    category: 'Security & Integrity Medal + $0.99 Token Pack',
    criteria: 'Reporting verified bugs within the first 15 days of launch, awarded alongside a $0.99 token pack.',
  },
  {
    id: 'gauntlet-pioneer',
    name: 'Gauntlet Pioneer',
    accent: 'amber',
    category: 'Mega Event Medal · Feb 2027',
    criteria: 'Competing in the inaugural Feb 2027 Sunday Mega #01: The Infinite Gauntlet (60-minute zero-dashboard AI speed-run).',
  },
  {
    id: 'genesis-patron',
    name: 'Genesis Patron',
    accent: 'violet',
    category: 'Early Supporter · First 100 Paid Subscribers',
    criteria: 'Awarded permanently to the first 100 paid subscribers across Plus ($2.99), Pro ($5.99), or Singularity ($12.99).',
  },
  {
    id: 'custom-friend-badge',
    name: 'Custom Friend Badge Gifts',
    accent: 'violet',
    category: '$1.99 (Free for Pro / Singularity)',
    criteria: 'Gift a custom profile badge to a peer ($1.99, or Free for Pro/Singularity members) — strictly capped at 1 lifetime custom badge per friend.',
  },
];

export const REFERRAL_PROTOCOL = {
  title: 'Verified Referral Milestone (+$2.00 Arithmo Wallet Credit)',
  summary:
    'Invite 3 friends — once all 3 verify Gmail SSO and complete at least 1 rated contest or guest duel, +$2.00 closed-loop Arithmo Wallet credit posts automatically.',
  steps: [
    'Share your verified @handle referral link across study groups or peer circles.',
    'Each of the 3 invited friends signs in via verified Gmail SSO.',
    'Each referred friend completes at least 1 rated contest or guest duel.',
    '+$2.00 closed-loop Arithmo Wallet credit posts automatically for PAYG packs or subscriptions.',
  ],
};

export const DOMAIN_CUTOVER = {
  cutoverDate: 'March 31, 2027 (V10.0 – V10.3)',
  githubPagesPromise:
    'All 14 arithmo-edge.github.io portals remain permanently live forever with zero broken bookmarks.',
  productionSync:
    'The canonical custom .com production domain activates on March 31, 2027, synchronizing all Firebase Auth sessions, ELO ledgers, and early-bird perks seamlessly via Arithmo-Core-SDK.',
};

export const RELEASE_NOTICES = [
  {
    id: 'notice-2026-01',
    code: 'NOTICE-2026-01',
    date: 'Dec 4, 2026',
    versionTag: 'Phase 0',
    category: 'Rulebook & ELO Amendment',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'cyan',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: '7-Day Rotational Calendar & <3 Quorum Vault Seal',
    summary:
      'Codifies Monday–Thursday frequent Codeforces-Div style domain rounds (#01–#04), Friday guaranteed Mixed Olympiad (#05), Saturday Rest & Special Event window, Periodic Sunday Mega Contests, and cryptographic <3 competitor quorum sealing.',
    details: [
      'Mon–Thu Schedule: Frequent single-domain Codeforces-Div style rounds across Arenas #01–#04.',
      'Friday Anchor: Guaranteed weekly Mixed Olympiad (#05) combining all core mathematical domains.',
      'Saturday & Sunday: Saturday dedicated to Rest & Special Events; Periodic Sunday Mega marathons.',
      'Vault Seal Rule: Any internal or niche round with <3 verified participants stays cryptographically sealed from public exposure.',
    ],
  },
  {
    id: 'notice-2026-02',
    code: 'NOTICE-2026-02',
    date: 'Dec 4, 2026',
    versionTag: 'V1.0',
    category: 'Security & Integrity Patch',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'emerald',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Early-Bird Cohort Anti-Squatting Activation Gate',
    summary:
      'Enforces that the first 500 sign-ups (Founding Singularity 50, Founding Pro 100, Genesis Wave 500) must complete at least 2 Rated contests with at least 2 successful solves in each to unlock their legacy badges and free subscription rewards.',
    details: [
      'Zero passive squatting: Cohort slots reserve queue position only until active competition is verified.',
      '2×2 Threshold: Requires >= 2 Rated contests with >= 2 valid solves in each contest.',
      'Reward Release: Legacy profile badges and Founding free-tier subscription grants unlock automatically upon checkpoint verification.',
    ],
  },
  {
    id: 'notice-2026-03',
    code: 'NOTICE-2026-03',
    date: 'Dec 4, 2026',
    versionTag: 'V1.1',
    category: 'Feature Release',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'emerald',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Multiplayer Ranked Arena Duel (1–120m) & 15-Min URL Rival Protocol',
    summary:
      'Expands pool duels to 2–10 players across 1, 5, 15, 30, 60, or 120 minutes with infinite unseen/AI problem streams (+5 to +50 pts, zero negative marks, 3-level tie-breaker) and extends URL Direct Rival invite links to 15 minutes (0 quota loss on expiry).',
    details: [
      'Matchmaking Matrix: Supports 1, 5, 15, 30, 60, or 120-minute durations for 2 to 10 simultaneous players.',
      'Infinite Unseen/AI Stream: +5 to +50 pts dynamic scoring with zero negative marks and deterministic 3-level tie-breaker.',
      'Pre-Paid Launch Allocation: 50 free duels/month included across active accounts.',
      '15-Min Direct Rival URL: Zero quota deduction if link expires unaccepted; defaults to Unrated with mutual-consent Rated option.',
    ],
  },
  {
    id: 'notice-2026-04',
    code: 'NOTICE-2026-04',
    date: 'Dec 4, 2026',
    versionTag: 'V2.0',
    category: 'Feature Release',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'cyan',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'BdMO Warm-Up Championship Standalone Divisions & 500-Seed ELO Calibration',
    summary:
      'Establishes separate academic divisions for Dec 21–22, 2026 (Primary 60m integer, Junior 75m dual-mode 10/5 pts, Secondary 100m hybrid checkpoints + proof + 2m upload grace, Higher Secondary 120m hybrid checkpoints + proof + 2m grace), 500-seed Championship ELO (35% feeding Overall All-Rounder ELO), and Top-10 printable digital certificates.',
    details: [
      '4 Standalone Divisions: Primary (60m integer), Junior (75m dual-mode 10/5 pts), Secondary (100m hybrid 5/3 pts + proof + 2m grace), Higher Secondary (120m hybrid + proof + 2m grace).',
      'Hidden 500-Seed Calibration: Establishes baseline Championship ELO with 35% feeding directly into Overall All-Rounder ELO.',
      'Recognition Artifacts: Top-10 profile medals plus cryptographically verifiable printable digital certificates.',
    ],
  },
  {
    id: 'notice-2026-05',
    code: 'NOTICE-2026-05',
    date: 'Dec 4, 2026',
    versionTag: 'V2.1 – V2.2',
    category: 'Rulebook & ELO Amendment',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'violet',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'General +30s Increment & Expert 5-Min Contract / T+12h Hacking Overhaul',
    summary:
      'Adds Chess-style +30s server increments, Wrong (1 overtime) vs Skip (2 overtimes), and 3-Strike tab security in General Mode; upgrades Expert Mode to a 5-Minute Pre-Contest Contract (mandatory 1-minute read lock for latecomers), 2–5 submissions with attempt decay, 10–50 dynamic points, +1m increment + upload clock pause, 6h room-based Find the Flaw (+5 to +20 vs -5/+5 pts), T+12h settlement, and Prime Sovereign (Tier 5) Supreme Appeal accountability.',
    details: [
      'General Mode (V2.1): +10 numeric / +5 MCQ scoring, Wrong (1 overtime) vs Skip (2 overtimes), +30s server increment, 3-Strike tab security, and T+3h Answer-Key Appeal window.',
      'Expert Mode (V2.2): 5-Minute Pre-Contest Contract (1-minute read lock for latecomers inside active clock), 2–5 submissions with attempt decay (100%, 50%, 33.3%), 10–50 dynamic pts, 0–7 rubric, +1m increment + upload clock pause, and 5-level tie-breaker.',
      'Room Hacking & Settlement: 6h room-based Find the Flaw (+5 to +20 pts successful hack vs -5/+5 pts penalty/defense) settling deterministically at T+12h.',
      'Prime Sovereign (Tier 5) Accountability: Enforces HQ ELO penalties, demotions, or expulsion on negligent adjudicators.',
    ],
  },
  {
    id: 'notice-2026-06',
    code: 'NOTICE-2026-06',
    date: 'Dec 4, 2026',
    versionTag: 'V3.1 – V3.2',
    category: 'AI & Engine Calibration',
    windowTag: 'Jan 2027 Forge & QPRT-4',
    accent: 'violet',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Portal #10 Forge 5-Pillar Validation & Adaptive Rolling Last-6 Watermark',
    summary:
      'Launches 1500+ Overall ELO + 6 clean match authoring, PlagioGuard (>75% block), AdversarialRedTeam AI, SymPy Veritas, and computer-vision verification of ink @handle watermarks against a competitor’s Rolling Last 6 Submissions/Contests.',
    details: [
      'Merit Authoring Gate: Portal #10 Arithmo Forge unlocks at 1500+ Overall All-Rounder ELO with 6 clean matches.',
      '5-Pillar Validation: PlagioGuard (>75% similarity auto-block), AdversarialRedTeam AI, SymPy Veritas, DifficultyCalibrator, and hardware-isolated COI locks.',
      'Adaptive Biometric Watermark: Computer-vision ink @handle verification matched against Rolling Last 6 Submissions/Contests, paired with per-handle shuffling and hidden P4A tokens.',
    ],
  },
  {
    id: 'notice-2026-07',
    code: 'NOTICE-2026-07',
    date: 'Dec 4, 2026',
    versionTag: 'V6.0 – V7.0',
    category: 'Rulebook & ELO Amendment',
    windowTag: 'Feb 2027 AI, Academy & Mega',
    accent: 'amber',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: '20th Academy ELO System & Sunday Mega Total + 1 Backup Audit Pipeline',
    summary:
      'Introduces Dual-Layer Academy ELO (Group + Member, 50% feeding Overall All-Rounder & 10% feeding Contribution ELO), 3 upper-capped divisions (Rising Guild, Premier League, Sovereign Citadel), Fastest First-Solve Lockout clashes, and Sunday Mega’s 4-stage audit with Total + 1 backup problem Gemini auto-fix logic.',
    details: [
      '20th ELO System (V6.0): Dual-layer Group + Member Academy ELO with @user-academy isolation and Pop-Up KYB verification.',
      'Academy Divisions: Rising Guild (<=5499), Premier League (<=8999), Sovereign Citadel (Unlimited) plus Fastest First-Solve Lockout clashes.',
      'Sunday Mega #01 (V7.0): 60-minute zero-dashboard AI speed-run (max 3 tries, permanent skip, GitHub-style ×N stacking medals).',
      'Total + 1 Auto-Fix Pipeline: 4-stage pre-contest audit holding 1 sealed backup problem per set for instant Gemini-assisted replacement.',
    ],
  },
  {
    id: 'notice-2026-08',
    code: 'NOTICE-2026-08',
    date: 'Dec 4, 2026',
    versionTag: 'V8.0 – V10.3',
    category: 'Feature Release',
    windowTag: 'March 2027 Database & .com Cutover',
    accent: 'emerald',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Portal #13 Universal Archive, March 31 .com Cutover & Top 128 World Cup',
    summary:
      'Announces March 2027 deployment of Arithmo Database (Portal #13), quota/PAYG Virtual Practice, Offline-First PWA (ChronoVault), and the March 31, 2027 Custom .com Domain Cutover alongside the 128 → 64 → 32 → 16 → 8 → Final 4 Annual World Cup.',
    details: [
      'Arithmo Database (Portal #13): Post-embargo archive of all contests (including internal academy rounds) plus IMO/Putnam/RMM/BMO/BdMO sets, 100% free viewing & Virtual Practice.',
      'Offline-First PWA & Smart Mistake Deck: IndexedDB ChronoVault blackout resilience, T-15m push alerts, and 7-day spaced-repetition flashcards.',
      'March 31, 2027 Grand Cutover: Seamless activation of custom .com domain while keeping all 14 arithmo-edge.github.io URLs permanently active.',
      'Top 128 Annual World Cup: 128 → 64 → 32 → 16 → 8 → Final 4 knockout bracket awarding the Rotating Golden Crown & Top-8 printable certificates.',
    ],
  },
];

export const VISION_ECONOMICS = [
  {
    title: 'Year-1 Bootstrapped Discipline',
    metric: 'Zero External Venture Dilution',
    accent: 'emerald',
    description:
      'Built lean from Dec 2026 through March 2027 on static-first edge architecture and low-overhead compute, ensuring sustainable unit margins from day one.',
  },
  {
    title: 'PAYG Access Over Forced Subscriptions',
    metric: 'V5.0 Granular Credits',
    accent: 'amber',
    description:
      'Core rated contests remain accessible while specialized mock exam packs, deep diagnostic runs, and advanced AI tutoring scale via transparent Pay-As-You-Go modules.',
  },
  {
    title: '14-Portal Unified Ecosystem',
    metric: 'Single Identity Spine',
    accent: 'cyan',
    description:
      'Every product module—from Competitive Arena and Arithmo Database (#13) to Institutional Guilds and Offline PWA—operates as a dedicated, interconnected portal.',
  },
  {
    title: '20-Year Holding Group Horizon',
    metric: '8 Independent Spin-Offs',
    accent: 'violet',
    description:
      'Long-term compounding architecture spawning 8 specialized operating companies under the Olympiad Edge / Arithmo-Edge holding umbrella.',
  },
];

export const SPIN_OFF_COMPANIES = [
  {
    index: '01',
    name: 'Arithmo Arena Labs',
    focus: 'Global Rated Competitions, ELO Calibration & World Cup Operations',
    horizon: 'V1.0 – V10.3 Core',
  },
  {
    index: '02',
    name: 'Olympiad Edge Publishing',
    focus: 'Structured Proof Editorials, Problem Compendiums & Curriculum Books',
    horizon: 'V2.1 – V8.0',
  },
  {
    index: '03',
    name: '42-Engine Symbolic AI',
    focus: 'Domain-Scoped Mathematical Verification, Step Grading & Hint Engines',
    horizon: 'V4.0 Onward',
  },
  {
    index: '04',
    name: 'Arithmo Knowledge Systems',
    focus: 'Portal #13 Theorem Graph, Lemma Search & Academic Citation Index',
    horizon: 'V8.0 Onward',
  },
  {
    index: '05',
    name: 'Edge Institutional Cloud',
    focus: 'School, University & National Olympiad Camp Management Suites',
    horizon: 'V3.1 – V11.0',
  },
  {
    index: '06',
    name: 'Adaptive Retention Tech',
    focus: 'Smart Mistake Deck, Spaced-Repetition Diagnostics & Offline PWA Tools',
    horizon: 'V9.0 – V10.0',
  },
  {
    index: '07',
    name: 'Arithmo Commerce & PAYG',
    focus: 'Micro-Module Billing, Scholarship Vouchers & Institutional Licensing',
    horizon: 'V5.0 Onward',
  },
  {
    index: '08',
    name: 'Olympiad Edge Ventures',
    focus: '20-Year Holding Governance, R&D Grants & STEM Talent Fellowships',
    horizon: 'V11.0+ Horizon',
  },
];

export const PORTAL_MAP_14 = [
  { id: '01', name: 'Competitive Arena', role: 'Live Rated Contests & Standings (V1.0 / V2.0)' },
  { id: '02', name: 'Practice Vault', role: 'Topic-Indexed LaTeX Training Sets (V1.1)' },
  { id: '03', name: 'ELO Rating Registry', role: '20th Academy ELO Ladder & History (V1.2 / V6.0)' },
  { id: '04', name: 'Ecosystem Roadmap & Notices', role: 'Canonical Release Portal (Phase 0)' },
  { id: '05', name: 'Editorial & Proof Press', role: 'Official Contest Solutions & Writeups (V2.1)' },
  { id: '06', name: 'Guilds & Team Duels', role: 'Institutional & Club Brackets (V3.1)' },
  { id: '07', name: 'Identity & Referral Ledger', role: 'Cross-Portal SSO & Cohort Tracking (V3.2)' },
  { id: '08', name: '42-Engine AI Studio', role: 'Diagnostic & Socratic Proof Engines (V4.0)' },
  { id: '09', name: 'PAYG Micro-Store', role: 'On-Demand Packs & Credit Wallet (V5.0)' },
  { id: '10', name: 'Mega Events Hub', role: 'Sunday Mega #01 & Seasonal Marathons (V7.0)' },
  { id: '11', name: 'Offline PWA Workspace', role: 'Low-Bandwidth Sync & Local Scratchpad (V9.0)' },
  { id: '12', name: 'Smart Mistake Deck', role: 'Spaced-Repetition Error Remediation (V10.0)' },
  { id: '13', name: 'Arithmo Database', role: 'Portal #13 Theorem & Problem Archive (V8.0)' },
  { id: '14', name: 'World Cup Championship', role: 'Top 128 Global Elimination Bracket (V10.2–V10.3)' },
];
