import { RELEASE_NOTICES } from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
  renderSectionHeading,
} from '../core/layout.js';

const CATEGORY_OPTIONS = [
  'All Categories',
  'Rulebook & ELO Amendment',
  'Feature Release',
  'AI & Engine Calibration',
  'Security & Integrity Patch',
];

const WINDOW_OPTIONS = [
  'All Windows',
  'Dec 2026 Genesis & BdMO',
  'Dec 20 Forge & Jan–Mar Domains',
  'Feb 2027 AI, Academy & Mega',
  'March 2027 Database & World Cup',
];

let filterState = {
  category: 'All Categories',
  windowTag: 'All Windows',
  query: '',
};

let toastTimer = null;

function formatCitation(notice) {
  return `[Arithmo-Edge Official Notice · ${notice.code} · ${notice.versionTag} — ${notice.title} (${notice.date}) | ${notice.signoff}]`;
}

function getFilteredNotices() {
  const q = filterState.query.trim().toLowerCase();
  return RELEASE_NOTICES.filter((notice) => {
    const matchCategory =
      filterState.category === 'All Categories' || notice.category === filterState.category;
    const matchWindow =
      filterState.windowTag === 'All Windows' || notice.windowTag === filterState.windowTag;
    const matchQuery =
      !q ||
      `${notice.code} ${notice.versionTag} ${notice.title} ${notice.summary} ${notice.category} ${notice.windowTag} ${notice.details.join(' ')}`
        .toLowerCase()
        .includes(q);
    return matchCategory && matchWindow && matchQuery;
  });
}

function renderNoticeCards(notices) {
  if (!notices.length) {
    return `
      <article class="ae-card ae-card--full">
        <div class="ae-card-meta">
          <span class="text-amber">No Matching Bulletins</span>
        </div>
        <h3 class="ae-card-title">No release notices match your active filters</h3>
        <p class="ae-card-body">Reset the category, target window, or search query to inspect all 8 Sovereign Release Notices.</p>
        <div>
          <button type="button" class="ae-btn-compact ae-btn-compact--primary" id="ae-empty-reset">
            Reset All Filters
          </button>
        </div>
      </article>
    `;
  }

  return notices
    .map((notice) => {
      const accentCls = getAccentClass(notice.accent);
      const detailsHtml = notice.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
      const diffPanelId = `diff-${notice.id}`;

      return `
        <article id="${escapeHtml(notice.id)}" class="ae-card">
          <div class="ae-card-meta">
            <span class="${accentCls}">${escapeHtml(notice.code)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">${escapeHtml(notice.date)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">${escapeHtml(notice.versionTag)}</span>
          </div>

          <div class="ae-card-meta">
            <span>${escapeHtml(notice.category)}</span>
            <span aria-hidden="true">/</span>
            <span>${escapeHtml(notice.windowTag)}</span>
          </div>

          <h3 class="ae-card-title">${escapeHtml(notice.title)}</h3>
          <p class="ae-card-body">${escapeHtml(notice.summary)}</p>

          <div class="ae-notice-diff-panel" id="${escapeHtml(diffPanelId)}" hidden>
            <div class="ae-card-meta" style="margin-bottom: 8px;">
              <span class="${accentCls}">Technical Diff &amp; Operational Impact</span>
            </div>
            <ul class="ae-card-list">
              ${detailsHtml}
            </ul>
          </div>

          <div class="ae-signoff-line">
            ${escapeHtml(notice.signoff)}
          </div>

          <div class="ae-notice-actions">
            <button
              type="button"
              class="ae-btn-compact"
              data-toggle-diff="${escapeHtml(diffPanelId)}"
              aria-expanded="false"
              aria-controls="${escapeHtml(diffPanelId)}"
            >
              Expand Diff &amp; Impact
            </button>
            <button
              type="button"
              class="ae-btn-compact"
              data-open-bulletin="${escapeHtml(notice.id)}"
            >
              Open Bulletin Modal
            </button>
            <button
              type="button"
              class="ae-btn-compact ae-btn-compact--primary"
              data-copy-citation="${escapeHtml(notice.id)}"
            >
              Copy Sovereign Notice Citation
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderNoticesMain() {
  const categoryOptionsHtml = CATEGORY_OPTIONS.map(
    (cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`
  ).join('');

  const windowOptionsHtml = WINDOW_OPTIONS.map(
    (win) => `<option value="${escapeHtml(win)}">${escapeHtml(win)}</option>`
  ).join('');

  return `
    <section class="ae-hero" aria-labelledby="notices-hero-title">
      <div class="ae-kicker">03. Release Notices &amp; Sovereign Changelog &middot; Audited Governance Registry</div>
      <h1 id="notices-hero-title" class="ae-hero-title">Official Release Notices &amp; Sovereign Changelog</h1>
      <p class="ae-hero-lead">
        Canonical governance bulletins, rulebook &amp; ELO amendments, security integrity patches, and
        AI engine calibrations ratified by Co-Founders @rayaantasnim &amp; @jaleeshabib.
      </p>

      <div class="ae-notice-filter-grid" role="region" aria-label="Filter Sovereign Release Notices">
        <div class="ae-filter-field">
          <label for="ae-notice-category" class="ae-label">Filter by Category</label>
          <select id="ae-notice-category" class="ae-select" style="min-width: 0; width: 100%; flex: none;">
            ${categoryOptionsHtml}
          </select>
        </div>

        <div class="ae-filter-field">
          <label for="ae-notice-window" class="ae-label">Filter by Target Window</label>
          <select id="ae-notice-window" class="ae-select" style="min-width: 0; width: 100%; flex: none;">
            ${windowOptionsHtml}
          </select>
        </div>

        <div class="ae-filter-field">
          <label for="ae-notice-search" class="ae-label">Search Bulletins &amp; Version Tags</label>
          <input
            id="ae-notice-search"
            class="ae-input"
            type="search"
            placeholder="Search NOTICE-2026-05, BdMO, +30s, QPRT-4, Academy ELO..."
            autocomplete="off"
          />
        </div>

        <div class="ae-filter-field" style="justify-content: flex-end;">
          <span class="ae-label" id="ae-notice-count" aria-live="polite">Showing 8 of 8 Sovereign Bulletins</span>
          <button type="button" id="ae-notice-reset" class="ae-btn-compact" style="align-self: flex-start;">
            Reset Filters
          </button>
        </div>
      </div>
    </section>

    <section class="ae-section" aria-labelledby="official-bulletins">
      ${renderSectionHeading(
        'official-bulletins',
        'Canonical Sovereign Release Bulletins',
        'Expand any card to inspect the technical diff and impact, open the full bulletin modal, or copy an official Sovereign Notice citation.'
      )}
      <div class="grid-2x2" id="ae-notices-grid">
        ${renderNoticeCards(RELEASE_NOTICES)}
      </div>
    </section>

    <div
      class="ae-modal-backdrop"
      id="ae-bulletin-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ae-bulletin-modal-title"
    >
      <div class="ae-modal-dialog" style="padding: 24px; overflow-y: auto; gap: 14px;">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;">
          <div>
            <div class="ae-card-meta" id="ae-bulletin-modal-meta"></div>
            <h2 id="ae-bulletin-modal-title" class="ae-card-title" style="margin-top: 6px; font-size: 1.35rem;"></h2>
          </div>
          <button type="button" class="ae-drawer-close" id="ae-bulletin-modal-close" aria-label="Close bulletin modal">&#10005;</button>
        </div>
        <p class="ae-card-body" id="ae-bulletin-modal-summary"></p>
        <div>
          <h3 class="ae-sidebar-heading" style="margin-bottom: 8px;">Technical Diff &amp; Impact</h3>
          <ul class="ae-card-list" id="ae-bulletin-modal-details"></ul>
        </div>
        <div class="ae-signoff-line" id="ae-bulletin-modal-signoff"></div>
        <div>
          <span class="ae-label" style="font-size: 0.82rem;">Formatted Sovereign Citation</span>
          <div class="ae-citation-box" id="ae-bulletin-modal-citation"></div>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 4px;">
          <button type="button" class="ae-btn-primary" id="ae-bulletin-modal-copy">
            Copy Sovereign Notice Citation
          </button>
          <button type="button" class="ae-btn-secondary" id="ae-bulletin-modal-done">
            Close
          </button>
        </div>
      </div>
    </div>

    <div id="ae-toast" class="ae-toast" role="status" aria-live="polite"></div>
  `;
}

function showToast(message) {
  const toastEl = document.getElementById('ae-toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2800);
}

async function copyCitationToClipboard(notice) {
  const text = formatCitation(notice);
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast(`Copied citation for ${notice.code} (${notice.versionTag})`);
  } catch {
    showToast(`Citation ready in Bulletin Modal for ${notice.code}`);
  }
}

function wireNoticesInteractions() {
  const categorySelect = document.getElementById('ae-notice-category');
  const windowSelect = document.getElementById('ae-notice-window');
  const searchInput = document.getElementById('ae-notice-search');
  const resetBtn = document.getElementById('ae-notice-reset');
  const countEl = document.getElementById('ae-notice-count');
  const gridEl = document.getElementById('ae-notices-grid');

  const modalEl = document.getElementById('ae-bulletin-modal');
  const modalCloseBtn = document.getElementById('ae-bulletin-modal-close');
  const modalDoneBtn = document.getElementById('ae-bulletin-modal-done');
  const modalMetaEl = document.getElementById('ae-bulletin-modal-meta');
  const modalTitleEl = document.getElementById('ae-bulletin-modal-title');
  const modalSummaryEl = document.getElementById('ae-bulletin-modal-summary');
  const modalDetailsEl = document.getElementById('ae-bulletin-modal-details');
  const modalSignoffEl = document.getElementById('ae-bulletin-modal-signoff');
  const modalCitationEl = document.getElementById('ae-bulletin-modal-citation');
  const modalCopyBtn = document.getElementById('ae-bulletin-modal-copy');

  let activeModalNotice = null;

  const openBulletinModal = (noticeId) => {
    const notice = RELEASE_NOTICES.find((n) => n.id === noticeId);
    if (!notice || !modalEl) return;
    activeModalNotice = notice;
    const accentCls = getAccentClass(notice.accent);
    if (modalMetaEl) {
      modalMetaEl.innerHTML = `
        <span class="${accentCls}">${escapeHtml(notice.code)}</span>
        <span aria-hidden="true">&middot;</span>
        <span class="mono-tabular">${escapeHtml(notice.date)}</span>
        <span aria-hidden="true">&middot;</span>
        <span class="mono-tabular">${escapeHtml(notice.versionTag)}</span>
        <span aria-hidden="true">&middot;</span>
        <span>${escapeHtml(notice.category)}</span>
      `;
    }
    if (modalTitleEl) modalTitleEl.textContent = notice.title;
    if (modalSummaryEl) modalSummaryEl.textContent = notice.summary;
    if (modalDetailsEl) {
      modalDetailsEl.innerHTML = notice.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
    }
    if (modalSignoffEl) modalSignoffEl.textContent = notice.signoff;
    if (modalCitationEl) modalCitationEl.textContent = formatCitation(notice);
    modalEl.classList.add('is-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeBulletinModal = () => {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    activeModalNotice = null;
  };

  const refreshGrid = () => {
    const filtered = getFilteredNotices();
    if (gridEl) {
      gridEl.innerHTML = renderNoticeCards(filtered);
    }
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${RELEASE_NOTICES.length} Sovereign Bulletins`;
    }
    const emptyResetBtn = document.getElementById('ae-empty-reset');
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', resetAllFilters);
    }
  };

  const resetAllFilters = () => {
    filterState = {
      category: 'All Categories',
      windowTag: 'All Windows',
      query: '',
    };
    if (categorySelect) categorySelect.value = 'All Categories';
    if (windowSelect) windowSelect.value = 'All Windows';
    if (searchInput) searchInput.value = '';
    refreshGrid();
  };

  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      filterState.category = categorySelect.value || 'All Categories';
      refreshGrid();
    });
  }

  if (windowSelect) {
    windowSelect.addEventListener('change', () => {
      filterState.windowTag = windowSelect.value || 'All Windows';
      refreshGrid();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterState.query = searchInput.value || '';
      refreshGrid();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAllFilters);
  }

  if (gridEl) {
    gridEl.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const diffBtn = target.closest('[data-toggle-diff]');
      if (diffBtn) {
        const panelId = diffBtn.getAttribute('data-toggle-diff');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          const isHidden = panel.hasAttribute('hidden');
          if (isHidden) {
            panel.removeAttribute('hidden');
            diffBtn.setAttribute('aria-expanded', 'true');
            diffBtn.textContent = 'Hide Diff & Impact';
          } else {
            panel.setAttribute('hidden', '');
            diffBtn.setAttribute('aria-expanded', 'false');
            diffBtn.textContent = 'Expand Diff & Impact';
          }
        }
        return;
      }

      const openBtn = target.closest('[data-open-bulletin]');
      if (openBtn) {
        const noticeId = openBtn.getAttribute('data-open-bulletin');
        if (noticeId) openBulletinModal(noticeId);
        return;
      }

      const copyBtn = target.closest('[data-copy-citation]');
      if (copyBtn) {
        const noticeId = copyBtn.getAttribute('data-copy-citation');
        const notice = RELEASE_NOTICES.find((n) => n.id === noticeId);
        if (notice) copyCitationToClipboard(notice);
      }
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeBulletinModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeBulletinModal);
  if (modalEl) {
    modalEl.addEventListener('click', (event) => {
      if (event.target === modalEl) closeBulletinModal();
    });
  }
  if (modalCopyBtn) {
    modalCopyBtn.addEventListener('click', () => {
      if (activeModalNotice) copyCitationToClipboard(activeModalNotice);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalEl && modalEl.classList.contains('is-open')) {
      closeBulletinModal();
    }
  });

  // Auto-expand hash-targeted notice if navigated via deep link
  const hash = window.location.hash ? window.location.hash.slice(1) : '';
  if (hash) {
    const noticeEl = document.getElementById(hash);
    if (noticeEl) {
      const diffPanel = noticeEl.querySelector('.ae-notice-diff-panel');
      const toggleBtn = noticeEl.querySelector('[data-toggle-diff]');
      if (diffPanel && toggleBtn) {
        diffPanel.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.textContent = 'Hide Diff & Impact';
      }
      setTimeout(() => {
        noticeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }
}

mountPortalLayout({
  activeRouteId: 'notices',
  pageTitle: 'Official Release Notices & Sovereign Changelog | Arithmo-Edge',
  renderMain: renderNoticesMain,
});

wireNoticesInteractions();
