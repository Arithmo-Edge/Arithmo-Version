import { RELEASES, SERIES_OVERVIEW } from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
  renderSectionHeading,
} from '../core/layout.js';

let activeSeriesFilter = 'all';

function slugifyVersion(version) {
  return version.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function renderReleaseCards(seriesId) {
  const matching = RELEASES.filter((r) => r.seriesId === seriesId);
  return matching
    .map((rel) => {
      const accentCls = getAccentClass(rel.accent);
      const deliverablesHtml = rel.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
      const anchorId = slugifyVersion(rel.version);
      return `
        <article id="${escapeHtml(anchorId)}" class="ae-card">
          <div class="ae-card-meta">
            <span class="${accentCls}">${escapeHtml(rel.version)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">${escapeHtml(rel.window)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${escapeHtml(rel.status)}</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(rel.title)}</h3>
          <p class="ae-card-body">${escapeHtml(rel.summary)}</p>
          <ul class="ae-card-list">
            ${deliverablesHtml}
          </ul>
        </article>
      `;
    })
    .join('');
}

function renderRolloutSections(filterId) {
  const sections = [...SERIES_OVERVIEW];
  const showHorizon = filterId === 'all' || filterId === 'horizon';

  const seriesHtml = sections
    .filter((s) => filterId === 'all' || s.id === filterId)
    .map((series) => {
      return `
        <section class="ae-section" aria-labelledby="${escapeHtml(series.id)}">
          ${renderSectionHeading(
            series.id,
            `${series.code}: ${series.title}`,
            `${series.window} · ${series.summary}`
          )}
          <div class="grid-2x2">
            ${renderReleaseCards(series.id)}
          </div>
        </section>
      `;
    })
    .join('');

  const horizonHtml = showHorizon
    ? `
      <section class="ae-section" aria-labelledby="horizon">
        ${renderSectionHeading(
          'horizon',
          'V11.0+ Horizon: 8 Spin-Off Companies & 20-Year Holding Group',
          'Post-March 2027 ecosystem expansion following the custom .com production cutover.'
        )}
        <div class="grid-2x2">
          ${renderReleaseCards('horizon')}
        </div>
      </section>
    `
    : '';

  return seriesHtml + horizonHtml;
}

function renderRolloutMain() {
  const filterTabs = [
    { id: 'all', label: 'All Releases (V0–V11+)' },
    { id: 'phase-0', label: 'Phase 0 (Dec 4–15)' },
    { id: 'series-1', label: 'Series 1 (V1.0–V1.3)' },
    { id: 'series-2', label: 'Series 2 (V2.0–V2.2)' },
    { id: 'series-3', label: 'Series 3 (Jan 2027)' },
    { id: 'series-4', label: 'Series 4 (Feb 2027)' },
    { id: 'series-5', label: 'Series 5 (Mar 2027)' },
    { id: 'horizon', label: 'Horizon (V11.0+)' },
  ];

  const tabsHtml = filterTabs
    .map(
      (tab) => `
      <button
        type="button"
        class="ae-filter-btn ${tab.id === activeSeriesFilter ? 'is-active' : ''}"
        data-series-filter="${escapeHtml(tab.id)}"
      >
        ${escapeHtml(tab.label)}
      </button>
    `
    )
    .join('');

  return `
    <section class="ae-hero" aria-labelledby="rollout-hero-title">
      <div class="ae-kicker">02. Rollout Timeline &middot; Dec 2026 &ndash; March 2027 &amp; Beyond</div>
      <h1 id="rollout-hero-title" class="ae-hero-title">Section-by-Section Decimal Releases (V0&ndash;V11+)</h1>
      <p class="ae-hero-lead">
        Complete engineering and competition schedule spanning Phase 0 staging, December 21 BdMO Warm-Up,
        42-Engine AI, PAYG Store, 20th Academy ELO, Sunday Mega #01, Portal #13 Arithmo Database, Offline PWA,
        Smart Mistake Deck, and the March 31 .com Cutover &amp; Top 128 World Cup.
      </p>
      <div class="ae-toolbar" style="margin-top: 26px; margin-bottom: 0;">
        <div class="ae-filter-tabs" role="tablist" aria-label="Filter releases by series">
          ${tabsHtml}
        </div>
      </div>
    </section>

    <div id="ae-rollout-sections">
      ${renderRolloutSections(activeSeriesFilter)}
    </div>
  `;
}

function wireRolloutFilters() {
  const container = document.getElementById('ae-rollout-sections');
  const buttons = Array.from(document.querySelectorAll('[data-series-filter]'));
  if (!container) return;

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const filterId = btn.getAttribute('data-series-filter') || 'all';
      activeSeriesFilter = filterId;
      for (const b of buttons) {
        b.classList.toggle('is-active', b === btn);
      }
      container.innerHTML = renderRolloutSections(filterId);
    });
  }
}

mountPortalLayout({
  activeRouteId: 'rollout',
  pageTitle: 'Rollout Timeline (V0–V11+) · Arithmo-Edge Roadmap',
  renderMain: renderRolloutMain,
});

wireRolloutFilters();
