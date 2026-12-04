import {
  PORTAL_MAP_14,
  SPIN_OFF_COMPANIES,
  VISION_ECONOMICS,
} from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
  renderSectionHeading,
} from '../core/layout.js';

function renderVisionMain() {
  const economicsHtml = VISION_ECONOMICS.map((item) => {
    const accentCls = getAccentClass(item.accent);
    return `
      <article class="ae-card">
        <div class="ae-card-meta">
          <span class="${accentCls}">${escapeHtml(item.metric)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(item.title)}</h3>
        <p class="ae-card-body">${escapeHtml(item.description)}</p>
      </article>
    `;
  }).join('');

  const spinoffsHtml = SPIN_OFF_COMPANIES.map((co) => {
    return `
      <article class="ae-card">
        <div class="ae-card-meta">
          <span class="text-violet">Spin-Off ${escapeHtml(co.index)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="mono-tabular">${escapeHtml(co.horizon)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(co.name)}</h3>
        <p class="ae-card-body">${escapeHtml(co.focus)}</p>
      </article>
    `;
  }).join('');

  const portalsHtml = PORTAL_MAP_14.map((portal) => {
    const isHighlight = portal.id === '13' || portal.id === '04';
    return `
      <article class="ae-card">
        <div class="ae-card-meta">
          <span class="${isHighlight ? 'text-cyan' : 'text-emerald'}">Portal #${escapeHtml(portal.id)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(portal.name)}</h3>
        <p class="ae-card-body">${escapeHtml(portal.role)}</p>
      </article>
    `;
  }).join('');

  return `
    <section class="ae-hero" aria-labelledby="vision-hero-title">
      <div class="ae-kicker">05. Vision &amp; 8 Spin-Offs &middot; V11.0+ Long-Term Architecture</div>
      <h1 id="vision-hero-title" class="ae-hero-title">Year-1 Bootstrapped Economics &amp; 20-Year Holding Group</h1>
      <p class="ae-hero-lead">
        Long-horizon blueprint for Olympiad Edge and Arithmo-Edge: disciplined Year-1 bootstrapped unit
        economics expanding into a 14-portal unified ecosystem and 8 specialized spin-off companies.
      </p>
    </section>

    <section class="ae-section" aria-labelledby="economics">
      ${renderSectionHeading(
        'economics',
        'Year-1 Bootstrapped Economics & Holding Thesis',
        'Built for durable compounding value without forced subscription paywalls or venture burn.'
      )}
      <div class="grid-2x2">
        ${economicsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="spinoffs">
      ${renderSectionHeading(
        'spinoffs',
        'The 8 Spin-Off Companies (V11.0+)',
        'Independent operating divisions emerging from Arithmo-Edge core infrastructure.'
      )}
      <div class="grid-2x2">
        ${spinoffsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="portal-map">
      ${renderSectionHeading(
        'portal-map',
        '14-Portal Ecosystem Architecture',
        'Complete map of specialized portals including Portal #04 (Roadmap) and Portal #13 (Arithmo Database).'
      )}
      <div class="grid-2x2">
        ${portalsHtml}
      </div>
    </section>
  `;
}

mountPortalLayout({
  activeRouteId: 'vision',
  pageTitle: 'Vision & 8 Spin-Offs · Arithmo-Edge Roadmap',
  renderMain: renderVisionMain,
});
