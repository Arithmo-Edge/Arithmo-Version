import {
  COUNTDOWNS,
  EARLY_BIRD_RULE,
  PORTAL_META,
  RELEASE_NOTICES,
  RELEASES,
  SERIES_OVERVIEW,
} from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
  renderSectionHeading,
  resolveRoute,
} from '../core/layout.js';

function pad2(num) {
  return String(Math.max(0, Math.floor(num))).padStart(2, '0');
}

function computeCountdownParts(targetIso) {
  const diffMs = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diffMs) || diffMs <= 0) {
    return {
      expired: true,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    expired: false,
    days: String(days).padStart(2, '0'),
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
  };
}

function renderReleaseDetailCard(release) {
  const accentCls = getAccentClass(release.accent);
  const deliverablesHtml = release.deliverables
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  return `
    <div class="ae-card ae-card--full">
      <div class="ae-card-meta">
        <span class="${accentCls}">${escapeHtml(release.version)}</span>
        <span aria-hidden="true">&middot;</span>
        <span>${escapeHtml(release.series)}</span>
        <span aria-hidden="true">&middot;</span>
        <span class="mono-tabular">${escapeHtml(release.window)}</span>
        <span aria-hidden="true">&middot;</span>
        <span>${escapeHtml(release.status)}</span>
      </div>
      <h3 class="ae-card-title">${escapeHtml(release.title)}</h3>
      <p class="ae-card-body">${escapeHtml(release.summary)}</p>
      <ul class="ae-card-list">
        ${deliverablesHtml}
      </ul>
      <div style="margin-top: 8px; display: flex; flex-wrap: wrap; gap: 12px;">
        <a class="ae-btn-secondary" href="${escapeHtml(resolveRoute(`rollout/#${release.id}`))}">
          Inspect ${escapeHtml(release.version)} Specification &rarr;
        </a>
      </div>
    </div>
  `;
}

function renderHomeContent() {
  const countdownCardsHtml = COUNTDOWNS.map((cd) => {
    const accentCls = getAccentClass(cd.accent);
    const parts = computeCountdownParts(cd.targetIso);
    return `
      <article class="ae-card" data-countdown-id="${escapeHtml(cd.id)}" data-target-iso="${escapeHtml(cd.targetIso)}">
        <div class="ae-card-meta">
          <span class="${accentCls}">Live Countdown</span>
          <span aria-hidden="true">&middot;</span>
          <span class="mono-tabular">${escapeHtml(cd.dateLabel)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(cd.title)}</h3>
        <p class="ae-card-body">${escapeHtml(cd.summary)}</p>
        <div class="ae-countdown-grid" aria-live="off">
          <div class="ae-countdown-unit">
            <span class="ae-countdown-val" data-unit="days">${parts.days}</span>
            <span class="ae-countdown-lbl">Days</span>
          </div>
          <div class="ae-countdown-unit">
            <span class="ae-countdown-val" data-unit="hours">${parts.hours}</span>
            <span class="ae-countdown-lbl">Hours</span>
          </div>
          <div class="ae-countdown-unit">
            <span class="ae-countdown-val" data-unit="minutes">${parts.minutes}</span>
            <span class="ae-countdown-lbl">Minutes</span>
          </div>
          <div class="ae-countdown-unit">
            <span class="ae-countdown-val" data-unit="seconds">${parts.seconds}</span>
            <span class="ae-countdown-lbl">Seconds</span>
          </div>
        </div>
        <div style="margin-top: 6px;">
          <a href="${escapeHtml(resolveRoute(cd.route))}" class="text-cyan" style="font-size: 0.88rem; font-weight: 600;">
            View milestone specifications &rarr;
          </a>
        </div>
      </article>
    `;
  }).join('');

  const seriesCardsHtml = SERIES_OVERVIEW.map((series) => {
    const accentCls = getAccentClass(series.accent);
    const listHtml = series.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    return `
      <article class="ae-card">
        <div class="ae-card-meta">
          <span class="${accentCls}">${escapeHtml(series.code)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="mono-tabular">${escapeHtml(series.window)}</span>
          <span aria-hidden="true">&middot;</span>
          <span>${escapeHtml(series.status)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(series.title)}</h3>
        <p class="ae-card-body">${escapeHtml(series.summary)}</p>
        <ul class="ae-card-list">
          ${listHtml}
        </ul>
        <div style="margin-top: 6px;">
          <a href="${escapeHtml(resolveRoute(`rollout/#${series.id}`))}" class="text-cyan" style="font-size: 0.88rem; font-weight: 600;">
            Open ${escapeHtml(series.code)} &rarr;
          </a>
        </div>
      </article>
    `;
  }).join('');

  const versionOptionsHtml = RELEASES.map((rel, idx) => {
    return `<option value="${idx}">${escapeHtml(rel.version)} &mdash; ${escapeHtml(rel.title)} (${escapeHtml(rel.window)})</option>`;
  }).join('');

  const latestNotice = RELEASE_NOTICES[0];

  return `
    <section class="ae-hero" aria-labelledby="hero-heading">
      <div class="ae-kicker">Arithmo-Edge &middot; Powered by ${escapeHtml(PORTAL_META.poweredBy)} &middot; Official Release Ledger</div>
      <h1 id="hero-heading" class="ae-hero-title">Ecosystem Roadmap &amp; Release Notice Portal</h1>
      <p class="ae-hero-lead">
        Canonical launch schedule from Phase 0 staging (Dec 4, 2026) through Series 1&ndash;5 decimal
        releases, Dual-Edge Custom .com + GitHub Pages availability live from Day 1 (Dec 2026),
        the Dec 21 BdMO Warm-Up, 42-Engine AI, PAYG Store, and the March 31, 2027 Top 128 Annual World Cup.
      </p>
      <div class="ae-hero-meta">
        <span>Co-Founders: ${escapeHtml(PORTAL_META.cofounders[0].name)} (${escapeHtml(PORTAL_META.cofounders[0].handle)}) &amp; ${escapeHtml(PORTAL_META.cofounders[1].name)} (${escapeHtml(PORTAL_META.cofounders[1].handle)})</span>
        <span aria-hidden="true">&middot;</span>
        <span>Dual-Edge Portal: Custom .com &amp; GitHub Pages Live Dec 2026</span>
      </div>
      <div class="ae-hero-actions">
        <a href="${escapeHtml(resolveRoute('rollout/'))}" class="ae-btn-primary">Explore V0&ndash;V11 Rollout</a>
        <a href="${escapeHtml(resolveRoute('genesis/'))}" class="ae-btn-secondary">Early-Bird &amp; Dual-Domain Rules</a>
      </div>
    </section>

    <section class="ae-section" aria-labelledby="live-countdowns">
      ${renderSectionHeading(
        'live-countdowns',
        'Live Launch Countdowns',
        'Synchronized countdowns to the December 21 BdMO Warm-Up (V2.0) and the March 31, 2027 Top 128 Annual World Cup & V10.3 Flagship Leap.'
      )}
      <div class="grid-2x2">
        ${countdownCardsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="macro-rollout">
      ${renderSectionHeading(
        'macro-rollout',
        '5-Series Macro Rollout Overview',
        'Every Phase and Series from December 2026 Day-1 Dual-Edge launch through the March 2027 V10.3 World Cup Championship Finale, structured in spacious 2x2 milestones.'
      )}
      <div class="grid-2x2">
        ${seriesCardsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="version-explorer">
      ${renderSectionHeading(
        'version-explorer',
        'Interactive Version Explorer (V0.0 to V11.0+)',
        'Select any decimal release milestone below to inspect its exact target window, series assignment, and committed deliverables.'
      )}
      <div class="ae-toolbar">
        <div class="ae-select-wrap">
          <label for="ae-version-select" class="ae-label">Release Version:</label>
          <select id="ae-version-select" class="ae-select">
            ${versionOptionsHtml}
          </select>
          <button type="button" id="ae-version-prev" class="ae-filter-btn" aria-label="Previous release version">&larr; Prev</button>
          <button type="button" id="ae-version-next" class="ae-filter-btn" aria-label="Next release version">Next &rarr;</button>
        </div>
      </div>
      <div class="grid-2x2" id="ae-version-detail">
        ${renderReleaseDetailCard(RELEASES[0])}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="portal-governance">
      ${renderSectionHeading(
        'portal-governance',
        'Portal Status & Early-Bird Governance',
        'Key operational commitments governing the First 500 cohorts and official release bulletins.'
      )}
      <div class="grid-2x2">
        <article class="ae-card">
          <div class="ae-card-meta">
            <span class="text-emerald">Early-Bird Activation Mandate</span>
            <span aria-hidden="true">&middot;</span>
            <span>First 500 Cohorts</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(EARLY_BIRD_RULE.headline)}</h3>
          <p class="ae-card-body">${escapeHtml(EARLY_BIRD_RULE.requirement)}</p>
          <p class="ae-card-meta">
            <span>Eligible From: ${escapeHtml(EARLY_BIRD_RULE.eligibleStartingWith)}</span>
          </p>
          <div>
            <a href="${escapeHtml(resolveRoute('genesis/'))}" class="text-cyan" style="font-size: 0.88rem; font-weight: 600;">
              Inspect cohort tiers &amp; referral ledger &rarr;
            </a>
          </div>
        </article>

        <article class="ae-card">
          <div class="ae-card-meta">
            <span class="text-cyan">${escapeHtml(latestNotice.code)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">${escapeHtml(latestNotice.date)}</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(latestNotice.title)}</h3>
          <p class="ae-card-body">${escapeHtml(latestNotice.summary)}</p>
          <p class="ae-card-meta">
            <span>Signed: ${escapeHtml(latestNotice.signoff)}</span>
          </p>
          <div>
            <a href="${escapeHtml(resolveRoute('notices/'))}" class="text-cyan" style="font-size: 0.88rem; font-weight: 600;">
              Read all official release notices &rarr;
            </a>
          </div>
        </article>
      </div>
    </section>
  `;
}

function wireHomeInteractions() {
  // Live dual countdown tick
  const countdownCards = Array.from(document.querySelectorAll('[data-countdown-id]'));
  const updateCountdowns = () => {
    for (const card of countdownCards) {
      const targetIso = card.getAttribute('data-target-iso');
      if (!targetIso) continue;
      const parts = computeCountdownParts(targetIso);
      const daysEl = card.querySelector('[data-unit="days"]');
      const hoursEl = card.querySelector('[data-unit="hours"]');
      const minEl = card.querySelector('[data-unit="minutes"]');
      const secEl = card.querySelector('[data-unit="seconds"]');
      if (daysEl) daysEl.textContent = parts.days;
      if (hoursEl) hoursEl.textContent = parts.hours;
      if (minEl) minEl.textContent = parts.minutes;
      if (secEl) secEl.textContent = parts.seconds;
    }
  };
  updateCountdowns();
  window.setInterval(updateCountdowns, 1000);

  // Interactive Version Explorer
  const selectEl = document.getElementById('ae-version-select');
  const detailEl = document.getElementById('ae-version-detail');
  const prevBtn = document.getElementById('ae-version-prev');
  const nextBtn = document.getElementById('ae-version-next');

  if (!selectEl || !detailEl || !prevBtn || !nextBtn) return;

  const setSelectedIndex = (index) => {
    const clamped = Math.max(0, Math.min(RELEASES.length - 1, index));
    selectEl.value = String(clamped);
    detailEl.innerHTML = renderReleaseDetailCard(RELEASES[clamped]);
    prevBtn.disabled = clamped === 0;
    nextBtn.disabled = clamped === RELEASES.length - 1;
  };

  selectEl.addEventListener('change', () => {
    setSelectedIndex(Number(selectEl.value) || 0);
  });

  prevBtn.addEventListener('click', () => {
    setSelectedIndex((Number(selectEl.value) || 0) - 1);
  });

  nextBtn.addEventListener('click', () => {
    setSelectedIndex((Number(selectEl.value) || 0) + 1);
  });

  setSelectedIndex(0);
}

mountPortalLayout({
  activeRouteId: 'home',
  pageTitle: 'Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal',
  renderMain: renderHomeContent,
});

wireHomeInteractions();
