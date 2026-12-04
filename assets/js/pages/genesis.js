import { EARLY_BIRD_COHORTS, EARLY_BIRD_RULE, PORTAL_META } from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
  renderSectionHeading,
} from '../core/layout.js';

function renderGenesisMain() {
  const cohortsHtml = EARLY_BIRD_COHORTS.map((cohort) => {
    const accentCls = getAccentClass(cohort.accent);
    return `
      <article id="${escapeHtml(cohort.id)}" class="ae-card">
        <div class="ae-card-meta">
          <span class="${accentCls}">${escapeHtml(cohort.ranks)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="mono-tabular">Capacity: ${cohort.capacity}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(cohort.name)}</h3>
        <p class="ae-card-body">${escapeHtml(cohort.reward)}</p>
        <p class="ae-card-meta" style="margin-top: 6px;">
          <span class="text-amber">Rule: ${escapeHtml(cohort.activationRule)}</span>
        </p>
      </article>
    `;
  }).join('');

  return `
    <section class="ae-hero" aria-labelledby="genesis-hero-title">
      <div class="ae-kicker">04. Early-Bird &amp; .com Cutover &middot; First 500 Governance</div>
      <h1 id="genesis-hero-title" class="ae-hero-title">First 500 Cohort Activation Rules &amp; Domain Cutover</h1>
      <p class="ae-hero-lead">
        Strict merit-verified rules governing the Founding Singularity 50, Founding Pro 100, and Genesis
        Wave 500 cohorts, alongside the March 31, 2027 migration from GitHub Pages staging to ${escapeHtml(PORTAL_META.futureCanonicalDomain)}.
      </p>
    </section>

    <section class="ae-section" aria-labelledby="activation-rule">
      ${renderSectionHeading(
        'activation-rule',
        'Mandatory 2x2 Cohort Activation Rule',
        'Reserving an Early-Bird slot requires active rated competition rather than passive account creation.'
      )}
      <div class="grid-2x2">
        <article class="ae-card ae-card--full">
          <div class="ae-card-meta">
            <span class="text-cyan">Zero-Idle Qualification</span>
            <span aria-hidden="true">&middot;</span>
            <span>Starts ${escapeHtml(EARLY_BIRD_RULE.eligibleStartingWith)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>Deadline: ${escapeHtml(EARLY_BIRD_RULE.deadlineWindow)}</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(EARLY_BIRD_RULE.headline)}</h3>
          <p class="ae-card-body">${escapeHtml(EARLY_BIRD_RULE.requirement)}</p>
        </article>
      </div>
    </section>

    <section class="ae-section" aria-labelledby="cohort-tiers">
      ${renderSectionHeading(
        'cohort-tiers',
        'First 500 Cohort Tiers & Referral Protocol',
        'Four structured tiers spanning the first 500 verified competitors and V3.2 referral attribution.'
      )}
      <div class="grid-2x2">
        ${cohortsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="eligibility-simulator">
      ${renderSectionHeading(
        'eligibility-simulator',
        'Cohort Activation Eligibility Checker',
        'Verify whether a competitor record meets the minimum 2 Rated Contests with 2 Successful Solves each.'
      )}
      <div class="grid-2x2">
        <form id="ae-eligibility-form" class="ae-card" novalidate>
          <div class="ae-card-meta">
            <span class="text-cyan">Interactive Verification</span>
          </div>
          <label for="ae-chk-contests" class="ae-label">Rated Contests Participated</label>
          <input
            id="ae-chk-contests"
            type="number"
            min="0"
            max="50"
            value="2"
            class="ae-select"
            style="flex: none; min-width: 0; width: 100%;"
          />

          <label for="ae-chk-solves1" class="ae-label" style="margin-top: 6px;">Solves in Rated Contest #1</label>
          <input
            id="ae-chk-solves1"
            type="number"
            min="0"
            max="20"
            value="2"
            class="ae-select"
            style="flex: none; min-width: 0; width: 100%;"
          />

          <label for="ae-chk-solves2" class="ae-label" style="margin-top: 6px;">Solves in Rated Contest #2</label>
          <input
            id="ae-chk-solves2"
            type="number"
            min="0"
            max="20"
            value="2"
            class="ae-select"
            style="flex: none; min-width: 0; width: 100%;"
          />

          <button type="submit" class="ae-btn-primary" style="margin-top: 10px;">
            Check Activation Status
          </button>
        </form>

        <div id="ae-eligibility-result" class="ae-card" aria-live="polite">
          <div class="ae-card-meta">
            <span class="text-emerald">Qualification Output</span>
          </div>
          <h3 class="ae-card-title" id="ae-elig-heading">Qualified for Badge &amp; Free Tier Reward</h3>
          <p class="ae-card-body" id="ae-elig-body">
            With 2 rated contests and at least 2 successful solves in each contest, the founding badge and free tier reward are unlocked.
          </p>
        </div>
      </div>
    </section>

    <section class="ae-section" aria-labelledby="domain-cutover">
      ${renderSectionHeading(
        'domain-cutover',
        'March 31, 2027 Custom .com Cutover & World Cup',
        'Zero-downtime transition from GitHub Pages staging to permanent canonical production.'
      )}
      <div class="grid-2x2">
        <article class="ae-card">
          <div class="ae-card-meta">
            <span class="text-cyan">Staging Phase</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">Dec 4, 2026 &ndash; Mar 30, 2027</span>
          </div>
          <h3 class="ae-card-title">arithmo-edge.github.io/Ecosystem-Roadmap</h3>
          <p class="ae-card-body">
            All Series 1&ndash;5 milestones, user ELO ratings, editorial archives, and cohort badges are persisted cleanly on the staging spine before cutover.
          </p>
        </article>

        <article class="ae-card">
          <div class="ae-card-meta">
            <span class="text-violet">V10.3 Production Cutover</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">March 31, 2027</span>
          </div>
          <h3 class="ae-card-title">Canonical .com Launch &amp; Top 128 World Cup</h3>
          <p class="ae-card-body">
            Permanent DNS transition with HTTP 301 preservation from staging URLs, launched alongside the Top 128 World Cup Championship Finals.
          </p>
        </article>
      </div>
    </section>
  `;
}

function wireEligibilityChecker() {
  const form = document.getElementById('ae-eligibility-form');
  const contestsEl = document.getElementById('ae-chk-contests');
  const solves1El = document.getElementById('ae-chk-solves1');
  const solves2El = document.getElementById('ae-chk-solves2');
  const headingEl = document.getElementById('ae-elig-heading');
  const bodyEl = document.getElementById('ae-elig-body');

  if (!form || !contestsEl || !solves1El || !solves2El || !headingEl || !bodyEl) return;

  const evaluate = () => {
    const contests = Number(contestsEl.value) || 0;
    const s1 = Number(solves1El.value) || 0;
    const s2 = Number(solves2El.value) || 0;

    const qualified = contests >= 2 && s1 >= 2 && s2 >= 2;
    if (qualified) {
      headingEl.textContent = 'Qualified for Badge & Free Tier Reward';
      headingEl.className = 'ae-card-title text-emerald';
      bodyEl.textContent = `Meets the mandatory 2x2 threshold (${contests} rated contests attended, ${s1} and ${s2} solves recorded). Founding badge and free tier reward unlock automatically.`;
    } else {
      headingEl.textContent = 'Pending Qualification';
      headingEl.className = 'ae-card-title text-amber';
      bodyEl.textContent = `Requires at least 2 rated contests with at least 2 successful solves in each (currently ${contests} contests, solves: ${s1} and ${s2}).`;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    evaluate();
  });

  [contestsEl, solves1El, solves2El].forEach((el) => {
    el.addEventListener('input', evaluate);
  });
}

mountPortalLayout({
  activeRouteId: 'genesis',
  pageTitle: 'Early-Bird & .com Cutover · Arithmo-Edge Roadmap',
  renderMain: renderGenesisMain,
});

wireEligibilityChecker();
