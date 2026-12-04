/**
 * Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal
 * Centralized, 100% factual ecosystem data store.
 */

export const PORTAL_META = {
  brandName: 'ARITHMO-EDGE · ROADMAP & RELEASES',
  shortBrand: 'Arithmo-Edge',
  portalTitle: 'Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal',
  poweredBy: 'Olympiad Edge',
  liveBaseUrl: 'https://arithmo-edge.github.io/Ecosystem-Roadmap/',
  repoUrl: 'https://github.com/Arithmo-Edge/Ecosystem-Roadmap',
  repoSlug: 'Arithmo-Edge/Ecosystem-Roadmap',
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
      'Series 2 rated warm-up contest for the Bangladesh Mathematical Olympiad cycle and first Early-Bird cohort solve checkpoint.',
    route: 'rollout/#series-2',
  },
  {
    id: 'com-cutover',
    title: 'Custom .com Cutover & Top 128 World Cup (V10.3)',
    targetIso: '2027-03-31T00:00:00+06:00',
    dateLabel: 'March 31, 2027 · 00:00 BST',
    accent: 'violet',
    summary:
      'Permanent production DNS migration from GitHub Pages staging to the canonical .com domain alongside the Top 128 World Cup Finals.',
    route: 'genesis/#domain-cutover',
  },
];

export const SERIES_OVERVIEW = [
  {
    id: 'phase-0',
    code: 'Phase 0 · V0.0–V0.9',
    title: 'Foundational Staging & Portal Spine',
    window: 'Dec 4–15, 2026',
    accent: 'cyan',
    status: 'Active Foundation',
    summary:
      'Establishes the Arithmo-Edge static-first architecture, public roadmap governance, rulebook publication, and First 500 pre-registration integrity checks.',
    highlights: [
      'Subfolder-index canonical routing & JSON-LD schema verification',
      'First 500 cohort ledger preparation & anti-duplication guardrails',
      'Core problem bank QA and LaTeX rendering standards freeze',
    ],
  },
  {
    id: 'series-1',
    code: 'Series 1 · V1.0–V1.3',
    title: 'Core Arena Ignition & Rating Ladder',
    window: 'Dec 16–20, 2026',
    accent: 'emerald',
    status: 'Scheduled Launch',
    summary:
      'Brings live account onboarding, practice vault problem sets, baseline ELO rating engine, and pre-contest leaderboard freeze testing online.',
    highlights: [
      'V1.0 Public Arena & Identity Ignition (Dec 16)',
      'V1.1 Practice Vault & LaTeX Proof Engine (Dec 17)',
      'V1.2–V1.3 ELO Rating Ladder & Stress Verification (Dec 18–20)',
    ],
  },
  {
    id: 'series-2',
    code: 'Series 2 · V2.0–V2.2',
    title: 'BdMO Warm-Up & Editorial Pipeline',
    window: 'Dec 21–31, 2026',
    accent: 'cyan',
    status: 'Scheduled Launch',
    summary:
      'Delivers the inaugural Bangladesh Mathematical Olympiad Warm-Up rated round, full editorial proof releases, and year-end rating snapshots.',
    highlights: [
      'V2.0 BdMO Warm-Up Rated Contest Launch (Dec 21)',
      'V2.1 Official Editorial & Solution Audit (Dec 26)',
      'V2.2 2026 Year-End Rating Archive (Dec 31)',
    ],
  },
  {
    id: 'series-3',
    code: 'Series 3 · V3.0–V3.2',
    title: 'Automated Contests, Guilds & Referrals',
    window: 'Jan 2027',
    accent: 'violet',
    status: 'Planned Milestone',
    summary:
      'Scales competitive cadence with multi-division brackets, institutional coach dashboards, and verified Early-Bird referral ledgers.',
    highlights: [
      'V3.0 Automated Multi-Division Contest Engine',
      'V3.1 Institutional Guilds & School Club Dashboards',
      'V3.2 Cross-Portal Identity Sync & Referral Ledger',
    ],
  },
  {
    id: 'series-4',
    code: 'Series 4 · V4.0–V7.0',
    title: '42-Engine AI, PAYG Store & Mega #01',
    window: 'Feb 2027',
    accent: 'amber',
    status: 'Planned Milestone',
    summary:
      'Introduces 42 specialized mathematical AI engines, transparent Pay-As-You-Go module access, the 20th Academy ELO tier system, and Sunday Mega #01.',
    highlights: [
      'V4.0 42-Engine AI Orchestration Layer',
      'V5.0 PAYG Store & V6.0 20th Academy ELO Framework',
      'V7.0 Sunday Mega #01: The Infinite Gauntlet',
    ],
  },
  {
    id: 'series-5',
    code: 'Series 5 · V8.0–V10.3',
    title: 'Arithmo Database, PWA, Mistake Deck & .com Cutover',
    window: 'March 2027',
    accent: 'emerald',
    status: 'Cutover Horizon',
    summary:
      'Completes the Year-1 platform suite with Portal #13 Arithmo Database, Offline PWA, Smart Mistake Deck, Top 128 World Cup, and the March 31 .com migration.',
    highlights: [
      'V8.0 Portal #13 Arithmo Database & V9.0 Offline PWA',
      'V10.0 Smart Mistake Deck & V10.2 Top 128 World Cup Seedings',
      'V10.3 March 31 Custom .com Cutover & World Cup Finals',
    ],
  },
];

export const RELEASES = [
  {
    version: 'V0.0–V0.9',
    series: 'Phase 0',
    seriesId: 'phase-0',
    title: 'Foundational Architecture & Portal Spine',
    window: 'Dec 4–15, 2026',
    status: 'In Progress',
    accent: 'cyan',
    summary:
      'Public release governance portal, extensionless subfolder routing, canonical SEO metadata, CI audit workflows, and rulebook baseline publication.',
    deliverables: [
      'Arithmo-Edge/Ecosystem-Roadmap canonical documentation portal',
      'Early-Bird cohort eligibility specification & anti-abuse audit rules',
      'Seed olympiad problem taxonomy verification across Algebra, Combinatorics, Geometry, Number Theory',
    ],
  },
  {
    version: 'V1.0',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Core Arena & Auth Ignition',
    window: 'Dec 16, 2026',
    status: 'Scheduled',
    accent: 'emerald',
    summary:
      'Public opening of competitor registration, verified profile handles, and live enrollment counters for the First 500 cohorts.',
    deliverables: [
      'Verified competitor onboarding & cohort timestamping',
      'Founding Singularity 50 / Founding Pro 100 / Genesis Wave 500 slot lock-in',
      'Public profile telemetry baseline',
    ],
  },
  {
    version: 'V1.1',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Practice Vault & LaTeX Engine',
    window: 'Dec 17, 2026',
    status: 'Scheduled',
    accent: 'emerald',
    summary:
      'Deterministic mathematical typesetting, domain-tagged practice sets, and difficulty-calibrated training queues.',
    deliverables: [
      'Topic-indexed Practice Vault with instant answer validation',
      'Structured LaTeX proof preview & symbol palette',
      'Difficulty calibration markers aligned with national olympiad tiers',
    ],
  },
  {
    version: 'V1.2',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'ELO Rating & Contest Queue',
    window: 'Dec 18, 2026',
    status: 'Scheduled',
    accent: 'emerald',
    summary:
      'Initial Elo-based competitive rating ladder, pre-contest check-in queues, and submission rate-limiting safeguards.',
    deliverables: [
      'Zero-sum calibrated ELO rating formula for rated rounds',
      'Contest lobby check-in & timing synchronization',
      'Automated duplicate-account & timing integrity flags',
    ],
  },
  {
    version: 'V1.3',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Pre-Contest Telemetry & Leaderboard Freeze',
    window: 'Dec 20, 2026',
    status: 'Scheduled',
    accent: 'emerald',
    summary:
      'Final readiness dry-run and frozen-standings rehearsal 24 hours prior to the Dec 21 BdMO Warm-Up.',
    deliverables: [
      'Load verification across live leaderboard snapshots',
      'Tie-breaker timestamp precision verification',
      'Emergency appeal queue activation',
    ],
  },
  {
    version: 'V2.0',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'BdMO Warm-Up Rated Contest',
    window: 'Dec 21, 2026',
    status: 'Milestone',
    accent: 'cyan',
    summary:
      'Inaugural rated competition targeting the Bangladesh Mathematical Olympiad warm-up cycle; counts as Rated Contest #1 toward Early-Bird activation.',
    deliverables: [
      'Official BdMO Warm-Up rated problem set & live standings',
      'Automated solve tracking for First 500 cohort qualification (2+ solves checkpoint)',
      'Post-round provisional rating deltas',
    ],
  },
  {
    version: 'V2.1',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'Editorial & Proof Publication Pipeline',
    window: 'Dec 26, 2026',
    status: 'Scheduled',
    accent: 'cyan',
    summary:
      'Release of step-by-step official editorials, alternate proof methods, and initial cohort solve-audit summaries.',
    deliverables: [
      'Official solution writeups for every BdMO Warm-Up problem',
      'Common pitfall notes & time-split benchmarks',
      'Participant cohort progress ledger update',
    ],
  },
  {
    version: 'V2.2',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'Year-End Rating Recalibration & Archive',
    window: 'Dec 31, 2026',
    status: 'Scheduled',
    accent: 'cyan',
    summary:
      'Finalizes 2026 season standings, locks December contest archives, and stages January multi-division infrastructure.',
    deliverables: [
      'Immutable 2026 year-end leaderboard snapshot',
      'Problem archive unlock in Practice Vault',
      'January multi-division schema prep',
    ],
  },
  {
    version: 'V3.0',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Automated Contest Engine & Multi-Division Brackets',
    window: 'Jan 2027',
    status: 'Planned',
    accent: 'violet',
    summary:
      'Weekly and bi-weekly automated contest scheduling split across rating divisions for fair progression.',
    deliverables: [
      'Automated round provisioning & division gating',
      'Rated Contest #2+ opportunities for Early-Bird cohort completion',
      'Division promotion/relegation thresholds',
    ],
  },
  {
    version: 'V3.1',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Team Duels, Guilds & Institutional Dashboards',
    window: 'Jan 2027',
    status: 'Planned',
    accent: 'violet',
    summary:
      'Collaborative school/club guilds, head-to-head team duels, and coach cohort telemetry views.',
    deliverables: [
      'School & academy guild leaderboards',
      'Timed team relay & duel brackets',
      'Mentor analytics for student progression',
    ],
  },
  {
    version: 'V3.2',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Cross-Portal Identity Sync & Referral Ledger',
    window: 'Jan 2027',
    status: 'Planned',
    accent: 'violet',
    summary:
      'Unified authentication tokens across Olympiad Edge portals and transparent verification of Early-Bird referrals.',
    deliverables: [
      'Single identity across training, contest, and notice portals',
      'Verified referral attribution ledger',
      'Anti-self-referral validation checks',
    ],
  },
  {
    version: 'V4.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: '42-Engine AI Orchestration',
    window: 'Feb 2027',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Deployment of 42 specialized mathematical engines covering step-by-step scaffolding, lemma retrieval, error taxonomy, and proof diagnostics.',
    deliverables: [
      '42 domain-scoped diagnostic & tutoring micro-engines',
      'Socratic hint ladder without spoiling full proofs',
      'Automated algebraic equivalence & step verification',
    ],
  },
  {
    version: 'V5.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'PAYG Store (Pay-As-You-Go Micro-Modules)',
    window: 'Feb 2027',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Bootstrapped micro-commerce layer allowing learners to unlock targeted mock packs and AI diagnostic credits on demand without forced subscriptions.',
    deliverables: [
      'Granular Pay-As-You-Go credit ledger',
      'Free tier reward redemption for qualified First 500 cohorts',
      'Transparent unit pricing & instant receipt archive',
    ],
  },
  {
    version: 'V6.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: '20th Academy ELO Progression Framework',
    window: 'Feb 2027',
    status: 'Major Release',
    accent: 'amber',
    summary:
      '20-tier competitive and mastery ELO hierarchy uniting school fundamentals through international olympiad-grade ratings.',
    deliverables: [
      '20 calibrated ELO tiers from Foundation I to Sovereign XX',
      'Cross-domain radar calibration (Algebra, Geometry, Number Theory, Combinatorics)',
      'Academy title badges tied to verified rated thresholds',
    ],
  },
  {
    version: 'V7.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'Sunday Mega #01: The Infinite Gauntlet',
    window: 'Feb 2027',
    status: 'Flagship Event',
    accent: 'amber',
    summary:
      'First flagship multi-stage endurance marathon testing rapid computation, olympiad insight, and sustained accuracy under time pressure.',
    deliverables: [
      'Multi-wave gauntlet bracket with escalating difficulty stages',
      'Live global leaderboard broadcast & post-event breakdown',
      'Top-tier qualifier points toward Top 128 World Cup seeding',
    ],
  },
  {
    version: 'V8.0',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'Portal #13: Arithmo Database',
    window: 'March 2027',
    status: 'Major Release',
    accent: 'emerald',
    summary:
      'Permanent structured knowledge base indexing olympiad problems, classical theorems, lemma dependencies, and verified community proofs.',
    deliverables: [
      'Portal #13 full-text & symbolic math search index',
      'Theorem-to-problem cross-reference graph',
      'Canonical citation permalinks for study plans',
    ],
  },
  {
    version: 'V9.0',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'Offline PWA & Local Sync Engine',
    window: 'March 2027',
    status: 'Major Release',
    accent: 'emerald',
    summary:
      'Installable Progressive Web App enabling offline problem set caching, scratchpad work, and queued synchronization upon reconnection.',
    deliverables: [
      'Service-worker asset & problem pack caching',
      'Zero-connectivity practice mode for low-bandwidth regions',
      'Conflict-free local progress reconciliation',
    ],
  },
  {
    version: 'V10.0',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'Smart Mistake Deck (Spaced Repetition)',
    window: 'March 2027',
    status: 'Major Release',
    accent: 'emerald',
    summary:
      'Automated spaced-repetition review deck capturing missed contest/practice problems and tagging underlying conceptual gaps.',
    deliverables: [
      'Auto-harvested mistake cards from rated & practice sessions',
      'Adaptive review intervals calibrated by solve confidence',
      'Error-type clustering (calculation slip vs. theorem gap)',
    ],
  },
  {
    version: 'V10.1',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'Global Edge Mirror & Cutover Rehearsal',
    window: 'March 2027',
    status: 'Cutover Prep',
    accent: 'emerald',
    summary:
      'Edge caching, TLS pre-warming, and zero-downtime redirect validation ahead of the March 31 production cutover.',
    deliverables: [
      'Sub-50ms edge cache configuration across static & API routes',
      '301/canonical redirect dry-run from .github.io staging',
      'Top 128 World Cup bracket verification',
    ],
  },
  {
    version: 'V10.2',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'Top 128 World Cup Qualifiers',
    window: 'March 2027',
    status: 'Championship',
    accent: 'emerald',
    summary:
      'Global qualification and single-elimination seeding for the top 128 ELO-ranked competitors across all divisions.',
    deliverables: [
      'Official Top 128 international seeding bracket',
      'Knockout match verification & live proctored rounds',
      'Regional representation & academy leaderboard honors',
    ],
  },
  {
    version: 'V10.3',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'March 31 Custom .com Cutover & World Cup Finals',
    window: 'March 31, 2027',
    status: 'Grand Cutover',
    accent: 'cyan',
    summary:
      'Permanent transition to the canonical custom .com production domain alongside the Top 128 World Cup Championship Finals.',
    deliverables: [
      'Canonical DNS & SSL cutover to custom .com domain',
      'Top 128 World Cup Grand Finals & inaugural season trophy',
      'Year-1 full ecosystem sign-off & V11.0 holding transition',
    ],
  },
  {
    version: 'V11.0+',
    series: 'Horizon',
    seriesId: 'horizon',
    title: '8 Spin-Off Companies & 20-Year Holding Group',
    window: 'Post-March 2027',
    status: 'Long-Term Horizon',
    accent: 'violet',
    summary:
      'Expansion of Olympiad Edge / Arithmo-Edge into an integrated 14-portal ecosystem and 8 specialized spin-off operating companies.',
    deliverables: [
      'Spin-off incorporation roadmap across AI, Publishing, Testing, and Enterprise EdTech',
      '14-portal unified ecosystem governance',
      '20-year self-sustaining bootstrapped holding architecture',
    ],
  },
];

export const EARLY_BIRD_RULE = {
  headline: 'Mandatory Cohort Activation Rule',
  requirement:
    'All members across the First 500 cohorts (Founding Singularity 50, Founding Pro 100, and Genesis Wave 500) must participate in at least 2 Rated contests with at least 2 successful solves in each contest to unlock their permanent founding badge and free tier reward.',
  minContests: 2,
  minSolvesPerContest: 2,
  eligibleStartingWith: 'V2.0 BdMO Warm-Up (Dec 21, 2026)',
  deadlineWindow: 'Prior to Series 5 Cutover (March 31, 2027)',
};

export const EARLY_BIRD_COHORTS = [
  {
    id: 'singularity-50',
    name: 'Founding Singularity 50',
    ranks: 'Slots #001 – #050',
    capacity: 50,
    accent: 'cyan',
    activationRule: '2 Rated Contests · >= 2 Solves Each',
    reward:
      'Permanent Singularity 50 profile badge, highest priority Founding Pro free-tier grant, and immutable genesis ledger entry.',
  },
  {
    id: 'founding-pro-100',
    name: 'Founding Pro 100',
    ranks: 'Slots #051 – #150',
    capacity: 100,
    accent: 'violet',
    activationRule: '2 Rated Contests · >= 2 Solves Each',
    reward:
      'Founding Pro 100 verification badge, extended PAYG starter credits upon V5.0 launch, and early beta access.',
  },
  {
    id: 'genesis-wave-500',
    name: 'Genesis Wave 500',
    ranks: 'Slots #151 – #500',
    capacity: 350,
    accent: 'emerald',
    activationRule: '2 Rated Contests · >= 2 Solves Each',
    reward:
      'Genesis Wave 500 pioneer badge, unlocked free-tier reward bundle, and verified referral multiplier eligibility.',
  },
  {
    id: 'referral-protocol',
    name: 'Verified Referral Protocol',
    ranks: 'V3.2 Ledger Sync',
    capacity: 500,
    accent: 'amber',
    activationRule: 'Referrer & Referee Must Both Complete Qualification',
    reward:
      'Referral credits vest only after the referred competitor completes their first rated solve checkpoint, preventing empty-account farming.',
  },
];

export const RELEASE_NOTICES = [
  {
    id: 'notice-2026-12-04',
    code: 'RN-2026-001',
    date: 'December 4, 2026',
    category: 'Foundational Bulletin',
    signoff: 'Rayaan Tasnim (@rayaantasnim) & Jalees Habib (@jaleeshabib)',
    title: 'Phase 0 Portal Commissioning & Official V0–V11 Roadmap Publication',
    summary:
      'Officially commissions the Arithmo-Edge Ecosystem Roadmap & Release Notice Portal on GitHub Pages staging ahead of the Dec 16 Series 1 Arena ignition.',
    details: [
      'Locks extensionless subfolder routing across 5 canonical portal sections.',
      'Publishes full decimal release schedule from V0.0 through V10.3 (.com cutover) and V11.0+.',
      'Establishes this portal as the single source of truth for release dates and rulebook amendments.',
    ],
  },
  {
    id: 'notice-2026-12-05',
    code: 'RN-2026-002',
    date: 'December 5, 2026',
    category: 'Rulebook Amendment',
    signoff: 'Prime Sovereign Governance · Olympiad Edge',
    title: 'First 500 Cohort Anti-Idle Activation Requirement Ratified',
    summary:
      'Ratifies the mandatory 2×2 qualification rule for Founding Singularity 50, Founding Pro 100, and Genesis Wave 500 cohorts.',
    details: [
      'Cohort slots reserve a spot in the queue, not an automatic passive grant.',
      'Unlocking the founding badge and free tier reward strictly requires >= 2 Rated contests with >= 2 valid solves in each.',
      'Rated contest eligibility begins with V2.0 BdMO Warm-Up on December 21, 2026.',
    ],
  },
  {
    id: 'notice-2026-12-10',
    code: 'RN-2026-003',
    date: 'December 10, 2026',
    category: 'Technical Advisory',
    signoff: 'Jalees Habib (@jaleeshabib)',
    title: 'Series 1–2 Staging Freeze & March 31, 2027 .com Cutover Protocol',
    summary:
      'Defines the dual-phase domain strategy operating on arithmo-edge.github.io during Q4 2026–Q1 2027 before transitioning to the canonical .com domain.',
    details: [
      'All user ratings, solve records, and cohort badges earned during Series 1–5 persist intact across the March 31, 2027 cutover.',
      'Canonical HTTP 301 redirects and Schema.org URL updates will execute simultaneously at 00:00 BST on March 31, 2027.',
      'V10.3 cutover coincides directly with the Top 128 World Cup Finals.',
    ],
  },
  {
    id: 'notice-2026-12-12',
    code: 'RN-2026-004',
    date: 'December 12, 2026',
    category: 'Prime Sovereign Sign-Off',
    signoff: 'Rayaan Tasnim (@rayaantasnim)',
    title: 'Series 4–5 Architecture Commitment: 42-Engine AI, PAYG Store & Portal #13',
    summary:
      'Confirms architectural scope and bootstrapped unit-economics guardrails for February–March 2027 releases.',
    details: [
      'V4.0 42-Engine AI routes deterministic math verification separately from heuristic hint generation.',
      'V5.0 PAYG Store guarantees zero mandatory recurring paywalls for core rated competition.',
      'V8.0 Portal #13 Arithmo Database and V9.0 Offline PWA remain permanently accessible post-cutover.',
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
