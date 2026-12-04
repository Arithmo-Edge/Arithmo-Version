import { RELEASE_NOTICES } from '../core/data.js';
import {
  escapeHtml,
  mountPortalLayout,
  renderSectionHeading,
} from '../core/layout.js';

let activeCategory = 'all';

function renderNoticeCards(category) {
  const list =
    category === 'all'
      ? RELEASE_NOTICES
      : RELEASE_NOTICES.filter((n) => n.category === category);

  return list
    .map((notice) => {
      const detailsHtml = notice.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
      return `
        <article id="${escapeHtml(notice.id)}" class="ae-card">
          <div class="ae-card-meta">
            <span class="text-cyan">${escapeHtml(notice.code)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">${escapeHtml(notice.date)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${escapeHtml(notice.category)}</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(notice.title)}</h3>
          <p class="ae-card-body">${escapeHtml(notice.summary)}</p>
          <ul class="ae-card-list">
            ${detailsHtml}
          </ul>
          <div class="ae-card-meta" style="margin-top: 8px;">
            <span class="text-emerald">Sign-Off: ${escapeHtml(notice.signoff)}</span>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderNoticesMain() {
  const categories = [
    'all',
    'Foundational Bulletin',
    'Rulebook Amendment',
    'Technical Advisory',
    'Prime Sovereign Sign-Off',
  ];

  const tabsHtml = categories
    .map(
      (cat) => `
      <button
        type="button"
        class="ae-filter-btn ${cat === activeCategory ? 'is-active' : ''}"
        data-notice-cat="${escapeHtml(cat)}"
      >
        ${escapeHtml(cat === 'all' ? 'All Notices' : cat)}
      </button>
    `
    )
    .join('');

  return `
    <section class="ae-hero" aria-labelledby="notices-hero-title">
      <div class="ae-kicker">03. Release Notices &amp; Changelog &middot; Governance Ledger</div>
      <h1 id="notices-hero-title" class="ae-hero-title">Official Bulletins, Rulebook Amendments &amp; Sign-Offs</h1>
      <p class="ae-hero-lead">
        Authoritative governance bulletins, Early-Bird anti-idle amendments, and Prime Sovereign
        architectural sign-offs issued by Co-Founders Rayaan Tasnim (@rayaantasnim) and Jalees Habib (@jaleeshabib).
      </p>
      <div class="ae-toolbar" style="margin-top: 26px; margin-bottom: 0;">
        <div class="ae-filter-tabs" role="tablist" aria-label="Filter notices by category">
          ${tabsHtml}
        </div>
      </div>
    </section>

    <section class="ae-section" aria-labelledby="official-bulletins">
      ${renderSectionHeading(
        'official-bulletins',
        'Published Release Notices',
        'Every official bulletin is archived with its date, category, and co-founder sign-off.'
      )}
      <div class="grid-2x2" id="ae-notices-grid">
        ${renderNoticeCards(activeCategory)}
      </div>
    </section>
  `;
}

function wireNoticeFilters() {
  const grid = document.getElementById('ae-notices-grid');
  const buttons = Array.from(document.querySelectorAll('[data-notice-cat]'));
  if (!grid) return;

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-notice-cat') || 'all';
      activeCategory = cat;
      for (const b of buttons) {
        b.classList.toggle('is-active', b === btn);
      }
      grid.innerHTML = renderNoticeCards(cat);
    });
  }
}

mountPortalLayout({
  activeRouteId: 'notices',
  pageTitle: 'Release Notices & Changelog · Arithmo-Edge Roadmap',
  renderMain: renderNoticesMain,
});

wireNoticeFilters();
