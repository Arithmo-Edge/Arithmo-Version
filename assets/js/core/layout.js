import {
  EARLY_BIRD_COHORTS,
  NAV_ROUTES,
  PORTAL_META,
  RELEASE_NOTICES,
  RELEASES,
  SPIN_OFF_COMPANIES,
} from './data.js';

/**
 * Escapes HTML special characters to ensure safe DOM rendering.
 */
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Resolves the root path from <meta name="root-path" content="./"> or "../".
 */
export function getRootPath() {
  const meta = document.querySelector('meta[name="root-path"]');
  const content = meta ? meta.getAttribute('content') : './';
  if (!content) return './';
  return content.endsWith('/') ? content : `${content}/`;
}

/**
 * Resolves a portal route relative to rootPath.
 */
export function resolveRoute(routePath) {
  const root = getRootPath();
  if (!routePath) return root;
  return `${root}${routePath}`;
}

/**
 * Renders an H2 section title with an inline # anchor badge.
 */
export function renderSectionHeading(id, title, subtitle = '') {
  const safeId = escapeHtml(id);
  const safeTitle = escapeHtml(title);
  const subHtml = subtitle
    ? `<p class="ae-section-sub">${escapeHtml(subtitle)}</p>`
    : '';

  return `
    <div class="ae-section-header">
      <h2 id="${safeId}" class="ae-section-title">
        ${safeTitle}<a class="ae-anchor-badge" href="#${safeId}" aria-label="Anchor link for ${safeTitle}">#</a>
      </h2>
      ${subHtml}
    </div>
  `;
}

/**
 * Accent color CSS class helper.
 */
export function getAccentClass(accent) {
  switch (accent) {
    case 'cyan':
      return 'text-cyan';
    case 'violet':
      return 'text-violet';
    case 'amber':
      return 'text-amber';
    case 'emerald':
      return 'text-emerald';
    default:
      return 'text-cyan';
  }
}

/**
 * Builds searchable index entries across all portal modules.
 */
function buildSearchIndex() {
  const items = [];

  for (const route of NAV_ROUTES) {
    items.push({
      type: 'Page',
      title: route.label,
      subtitle: route.description,
      href: resolveRoute(route.path),
      keywords: `${route.label} ${route.description} ${route.path}`.toLowerCase(),
    });
  }

  for (const rel of RELEASES) {
    items.push({
      type: rel.series,
      title: `${rel.version} · ${rel.title}`,
      subtitle: `${rel.window} — ${rel.summary}`,
      href: resolveRoute(`rollout/#${encodeURIComponent(rel.version.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`),
      keywords: `${rel.version} ${rel.series} ${rel.title} ${rel.window} ${rel.summary} ${rel.deliverables.join(' ')}`.toLowerCase(),
    });
  }

  for (const notice of RELEASE_NOTICES) {
    items.push({
      type: notice.code,
      title: notice.title,
      subtitle: `${notice.date} · ${notice.category}`,
      href: resolveRoute(`notices/#${notice.id}`),
      keywords: `${notice.code} ${notice.title} ${notice.category} ${notice.summary} ${notice.signoff}`.toLowerCase(),
    });
  }

  for (const cohort of EARLY_BIRD_COHORTS) {
    items.push({
      type: 'Cohort',
      title: `${cohort.name} (${cohort.ranks})`,
      subtitle: `${cohort.activationRule} — ${cohort.reward}`,
      href: resolveRoute(`genesis/#${cohort.id}`),
      keywords: `${cohort.name} ${cohort.ranks} ${cohort.activationRule} ${cohort.reward}`.toLowerCase(),
    });
  }

  for (const spinoff of SPIN_OFF_COMPANIES) {
    items.push({
      type: `Spin-Off ${spinoff.index}`,
      title: spinoff.name,
      subtitle: `${spinoff.horizon} — ${spinoff.focus}`,
      href: resolveRoute('vision/#spinoffs'),
      keywords: `${spinoff.name} ${spinoff.focus} ${spinoff.horizon}`.toLowerCase(),
    });
  }

  return items;
}

/**
 * Mounts the shared Enterprise Portal Layout:
 * - Scroll progress indicator
 * - Minimalist Brand + Search (Ctrl+K) + Toggler Dropdown Header
 * - Glassmorphic 5-Route Dropdown Panel (z-index: 10000)
 * - Global Command Search Modal
 * - Breadcrumbs, Main Content Slot, Back-to-Top, and Footer
 */
export function mountPortalLayout({ activeRouteId, pageTitle, renderMain }) {
  const root = document.getElementById('app-root');
  if (!root) return;

  const rootPath = getRootPath();
  const faviconHref = `${rootPath}assets/img/favicon.svg`;
  const activeRoute = NAV_ROUTES.find((r) => r.id === activeRouteId) || NAV_ROUTES[0];

  const drawerLinksHtml = NAV_ROUTES.map((route) => {
    const isActive = route.id === activeRouteId;
    const href = resolveRoute(route.path);
    const displayPath = route.path ? `/${route.path}` : '/';
    return `
      <li>
        <a href="${escapeHtml(href)}" class="ae-drawer-link ${isActive ? 'is-active' : ''}" ${isActive ? 'aria-current="page"' : ''}>
          <div class="ae-drawer-link-top">
            <span class="ae-drawer-route-name">${escapeHtml(route.label)}</span>
            <span class="ae-drawer-route-path">${escapeHtml(displayPath)}</span>
          </div>
          <span class="ae-drawer-route-desc">${escapeHtml(route.description)}</span>
        </a>
      </li>
    `;
  }).join('');

  const breadcrumbHtml =
    activeRouteId === 'home'
      ? `
        <nav class="ae-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><span>${escapeHtml(PORTAL_META.shortBrand)}</span></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page"><span>01. Home</span></li>
          </ol>
        </nav>
      `
      : `
        <nav class="ae-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="${escapeHtml(resolveRoute(''))}">01. Home</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page"><span>${escapeHtml(activeRoute.label)}</span></li>
          </ol>
        </nav>
      `;

  const footerLinksHtml = NAV_ROUTES.map((route) => {
    return `<li><a href="${escapeHtml(resolveRoute(route.path))}">${escapeHtml(route.label)}</a></li>`;
  }).join('');

  root.innerHTML = `
    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-fill" id="ae-scroll-progress"></div>
    </div>

    <header class="ae-header">
      <div class="ae-container ae-header-inner">
        <a href="${escapeHtml(resolveRoute(''))}" class="ae-brand" aria-label="${escapeHtml(PORTAL_META.portalTitle)}">
          <img class="ae-brand-mark" src="${escapeHtml(faviconHref)}" alt="" width="30" height="30" />
          <span class="ae-brand-text">${escapeHtml(PORTAL_META.brandName)}</span>
        </a>

        <div class="ae-header-actions">
          <button
            type="button"
            class="ae-search-trigger"
            id="ae-open-search"
            aria-label="Search roadmap and notices (Ctrl+K)"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>Search</span>
            <span class="ae-kbd">Ctrl+K</span>
          </button>

          <button
            type="button"
            class="ae-nav-toggler"
            id="ae-nav-toggler"
            aria-expanded="false"
            aria-controls="ae-nav-drawer"
            aria-label="Open portal navigation menu"
          >
            <span aria-hidden="true">&#9776;</span>
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>

    <div class="ae-nav-drawer-backdrop" id="ae-nav-backdrop" aria-hidden="true"></div>
    <nav
      class="ae-nav-drawer"
      id="ae-nav-drawer"
      aria-label="Primary portal navigation"
      aria-hidden="true"
    >
      <div class="ae-drawer-header">
        <span class="ae-drawer-title">Ecosystem Portal Directory (5 Routes)</span>
        <button type="button" class="ae-drawer-close" id="ae-nav-close" aria-label="Close navigation menu">
          &#10005;
        </button>
      </div>
      <ul class="ae-drawer-list">
        ${drawerLinksHtml}
      </ul>
    </nav>

    <div class="ae-modal-backdrop" id="ae-search-modal" role="dialog" aria-modal="true" aria-labelledby="ae-search-title">
      <div class="ae-modal-dialog">
        <div class="ae-modal-search-bar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <label for="ae-search-input" id="ae-search-title" class="sr-only">Search releases, notices, cohorts, and spin-offs</label>
          <input
            id="ae-search-input"
            class="ae-modal-input"
            type="search"
            placeholder="Search V0–V11 releases, BdMO Warm-Up, Early-Bird rules, notices..."
            autocomplete="off"
          />
          <button type="button" class="ae-drawer-close" id="ae-search-close" aria-label="Close search">Esc</button>
        </div>
        <div class="ae-modal-results" id="ae-search-results"></div>
      </div>
    </div>

    <div class="ae-container">
      ${breadcrumbHtml}
    </div>

    <main id="ae-main" class="ae-container" tabindex="-1">
      ${renderMain()}
    </main>

    <button type="button" class="ae-back-to-top" id="ae-back-to-top" aria-label="Back to top">
      Top &uarr;
    </button>

    <footer class="ae-footer">
      <div class="ae-container">
        <div class="ae-footer-grid">
          <div>
            <h2 class="ae-card-title" style="margin-bottom: 10px;">${escapeHtml(PORTAL_META.portalTitle)}</h2>
            <p class="ae-card-body" style="max-width: 54ch;">
              Canonical release schedule, decimal rollout ledger (V0–V11+), Early-Bird activation rules,
              and governance bulletins for Arithmo-Edge, powered by ${escapeHtml(PORTAL_META.poweredBy)}.
            </p>
            <p class="ae-card-meta" style="margin-top: 14px;">
              <span>Co-Founded by ${escapeHtml(PORTAL_META.cofounders[0].name)} (${escapeHtml(PORTAL_META.cofounders[0].handle)}) &amp; ${escapeHtml(PORTAL_META.cofounders[1].name)} (${escapeHtml(PORTAL_META.cofounders[1].handle)})</span>
            </p>
          </div>
          <div>
            <h3 class="ae-card-title" style="font-size: 1rem; margin-bottom: 12px;">Portal Routes &amp; Source</h3>
            <ul class="ae-footer-links">
              ${footerLinksHtml}
              <li>
                <a href="${escapeHtml(PORTAL_META.repoUrl)}" target="_blank" rel="noopener noreferrer">
                  GitHub Repository (${escapeHtml(PORTAL_META.repoSlug)})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="ae-footer-bottom">
          <span>&copy; 2026–2027 Arithmo-Edge · Powered by ${escapeHtml(PORTAL_META.poweredBy)}</span>
          <span class="mono-tabular">Staging: arithmo-edge.github.io/Ecosystem-Roadmap &middot; .com Cutover: March 31, 2027</span>
        </div>
      </div>
    </footer>
  `;

  if (pageTitle) {
    document.title = pageTitle;
  }

  wireDrawerNavigation();
  wireCommandSearch();
  wireScrollFeatures();
}

function wireDrawerNavigation() {
  const toggler = document.getElementById('ae-nav-toggler');
  const drawer = document.getElementById('ae-nav-drawer');
  const backdrop = document.getElementById('ae-nav-backdrop');
  const closeBtn = document.getElementById('ae-nav-close');

  if (!toggler || !drawer || !backdrop || !closeBtn) return;

  const setDrawerOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    toggler.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      closeBtn.focus();
    }
  };

  toggler.addEventListener('click', () => {
    const currentlyOpen = drawer.classList.contains('is-open');
    setDrawerOpen(!currentlyOpen);
  });

  closeBtn.addEventListener('click', () => {
    setDrawerOpen(false);
    toggler.focus();
  });

  backdrop.addEventListener('click', () => setDrawerOpen(false));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
      toggler.focus();
    }
  });
}

function wireCommandSearch() {
  const openBtn = document.getElementById('ae-open-search');
  const modal = document.getElementById('ae-search-modal');
  const closeBtn = document.getElementById('ae-search-close');
  const input = document.getElementById('ae-search-input');
  const resultsEl = document.getElementById('ae-search-results');

  if (!openBtn || !modal || !closeBtn || !input || !resultsEl) return;

  const searchIndex = buildSearchIndex();

  const renderResults = (query) => {
    const trimmed = query.trim().toLowerCase();
    const matches = trimmed
      ? searchIndex.filter((item) => item.keywords.includes(trimmed))
      : searchIndex.slice(0, 8);

    if (matches.length === 0) {
      resultsEl.innerHTML = `
        <div class="ae-card" style="padding: 16px;">
          <p class="ae-card-body">No matching roadmap milestones, notices, or cohorts found for "${escapeHtml(query)}".</p>
        </div>
      `;
      return;
    }

    resultsEl.innerHTML = matches
      .slice(0, 12)
      .map(
        (item) => `
          <a href="${escapeHtml(item.href)}" class="ae-search-item">
            <div class="ae-card-meta">
              <span class="text-cyan">${escapeHtml(item.type)}</span>
            </div>
            <strong style="font-family: var(--font-display); font-size: 0.96rem;">${escapeHtml(item.title)}</strong>
            <span style="font-size: 0.84rem; color: var(--text-muted);">${escapeHtml(item.subtitle)}</span>
          </a>
        `
      )
      .join('');
  };

  const setSearchOpen = (open) => {
    modal.classList.toggle('is-open', open);
    if (open) {
      renderResults(input.value);
      setTimeout(() => input.focus(), 10);
    }
  };

  openBtn.addEventListener('click', () => setSearchOpen(true));
  closeBtn.addEventListener('click', () => {
    setSearchOpen(false);
    openBtn.focus();
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      setSearchOpen(false);
    }
  });

  input.addEventListener('input', () => renderResults(input.value));

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      setSearchOpen(!modal.classList.contains('is-open'));
    } else if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      setSearchOpen(false);
      openBtn.focus();
    }
  });
}

function wireScrollFeatures() {
  const progressBar = document.getElementById('ae-scroll-progress');
  const backToTop = document.getElementById('ae-back-to-top');

  const updateScroll = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const ratio = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${ratio}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollTop > 360);
    }
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
