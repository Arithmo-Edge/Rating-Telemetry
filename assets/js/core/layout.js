import {
  ROUTES,
  SITE_META,
  TWENTY_ELO_TRACKS,
  SHADOW_BOTS,
  DYNAMIC_EXPECTATION_MODELS,
  HQ_MERIT_LADDER,
  CHAMPIONSHIP_CALIBRATION_CURVE,
} from './data.js';

function getRootPath() {
  const meta = document.querySelector('meta[name="root-path"]');
  return meta ? meta.getAttribute('content') || './' : './';
}

function getActiveRouteId() {
  const meta = document.querySelector('meta[name="active-route"]');
  return meta ? meta.getAttribute('content') || 'home' : 'home';
}

let toastTimer = null;

export function showToast(message) {
  let toast = document.getElementById('ae-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ae-toast';
    toast.className = 'ae-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast?.classList.remove('visible');
  }, 2200);
}

export async function copyTextWithToast(text, label = 'Copied to clipboard') {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    showToast(label);
  } catch {
    showToast('Clipboard permission unavailable');
  }
}

let copyDelegationBound = false;

export function bindCopyButtons() {
  if (copyDelegationBound) return;
  copyDelegationBound = true;
  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target.closest('[data-copy-text]') : null;
    if (!target) return;
    const text = target.getAttribute('data-copy-text') || '';
    const label = target.getAttribute('data-copy-label') || 'Copied to clipboard';
    if (text) {
      copyTextWithToast(text, label);
    }
  });
}

export function initLayout() {
  const root = getRootPath();
  const activeId = getActiveRouteId();
  const activeRoute = ROUTES.find((r) => r.id === activeId) || ROUTES[0];

  // Sync dynamic document metadata if missing or navigating
  if (activeRoute && activeRoute.id !== 'home' && !document.title.includes('Arithmo-Edge')) {
    document.title = `${activeRoute.fullTitle} | Arithmo-Edge`;
  }

  // 1. Inject Fixed Minimalist Navbar
  const navbar = document.createElement('header');
  navbar.className = 'ae-navbar';
  navbar.innerHTML = `
    <a href="${root}" class="ae-brand" aria-label="Arithmo-Edge Home">
      <img src="${root}assets/img/favicon.ico" alt="Arithmo-Edge Echo Emblem" class="ae-brand-icon" width="36" height="36" />
      <span class="ae-brand-text">
        <span class="ae-brand-line1">ARITHMO-EDGE<span class="ae-brand-dot"> ·</span></span>
        <span class="ae-brand-line2">20-ELO RATING TELEMETRY</span>
      </span>
    </a>
    <div class="ae-nav-actions">
      <span class="ae-desktop-search font-mono" style="font-size:0.74rem; color:#94a3b8; white-space:nowrap;">
        Active: <strong class="text-cyan">${activeRoute.label}</strong>
      </span>
      <button type="button" id="ae-open-search-desktop" class="ae-nav-btn ae-desktop-search" aria-label="Search 20-ELO Tracks (Ctrl+K)">
        <span>Search</span>
        <span class="ae-kbd">(Ctrl+K)</span>
      </button>
      <button type="button" id="ae-open-drawer" class="ae-nav-btn ae-nav-btn-menu" aria-label="Open Navigation Menu" aria-expanded="false">
        <span aria-hidden="true">☰</span>
        <span>Menu</span>
      </button>
    </div>
  `;

  // 2. Inject Backdrop + Right-Side Slide-Over Overlay Drawer (340px, z-index 10000)
  const backdrop = document.createElement('div');
  backdrop.id = 'ae-drawer-backdrop';
  backdrop.className = 'ae-drawer-backdrop';

  const drawer = document.createElement('aside');
  drawer.id = 'ae-drawer';
  drawer.className = 'ae-drawer';
  drawer.setAttribute('aria-label', '20-ELO Telemetry Navigation Drawer');

  const routeLinksHtml = ROUTES.map((route) => {
    const href = `${root}${route.path}`;
    const isActive = route.id === activeId;
    return `
      <a href="${href}" class="ae-drawer-link ${isActive ? 'active' : ''}" ${isActive ? 'aria-current="page"' : ''}>
        <span>${route.label}</span>
        <span class="font-mono text-cyan" style="font-size:0.75rem;">${isActive ? 'Active' : 'Open →'}</span>
      </a>
    `;
  }).join('');

  drawer.innerHTML = `
    <div class="ae-drawer-header">
      <span class="ae-drawer-title">20-ELO Telemetry Routes</span>
      <button type="button" id="ae-close-drawer" class="ae-drawer-close" aria-label="Close Menu">✕</button>
    </div>
    <button type="button" id="ae-open-search-mobile" class="ae-drawer-mobile-search">
      Search 20-ELO Tracks
    </button>
    <nav class="ae-drawer-nav" aria-label="Subfolder Pages">
      ${routeLinksHtml}
    </nav>
    <div class="ae-drawer-meta">
      <div><strong>Powered by:</strong> ${SITE_META.poweredBy}</div>
      <div><strong>Co-Founders:</strong> Rayaan Tasnim (@rayaantasnim) &amp; Jalees Habib (@jaleeshabib)</div>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:4px;">
        <a href="${SITE_META.sourceRepo}" target="_blank" rel="noopener noreferrer" class="text-cyan">GitHub Repository ↗</a>
        <button type="button" class="ae-copy-btn" data-copy-text="${SITE_META.canonicalBase}${activeRoute.path}" data-copy-label="Copied canonical URL">Copy URL</button>
      </div>
    </div>
  `;

  // 3. Inject Global Search Modal (Ctrl+K)
  const searchModal = document.createElement('div');
  searchModal.id = 'ae-search-modal';
  searchModal.className = 'ae-search-modal';
  searchModal.setAttribute('role', 'dialog');
  searchModal.setAttribute('aria-modal', 'true');
  searchModal.setAttribute('aria-label', 'Search 20-ELO Tracks, Formulas, Rules, and Routes');
  searchModal.innerHTML = `
    <div class="ae-search-dialog">
      <div class="ae-search-input-wrap">
        <span class="font-mono text-cyan" style="font-size:0.8rem;">SEARCH</span>
        <input type="search" id="ae-search-input" class="ae-search-input" placeholder="Search 20 ELO tracks, formulas, Shadow Bots, HQ tiers, or rules..." />
        <button type="button" id="ae-close-search" class="ae-drawer-close" aria-label="Close Search">✕</button>
      </div>
      <div id="ae-search-results" class="ae-search-results"></div>
    </div>
  `;

  // 4. Inject Exact Canonical Global Footer
  const footerRouteNav = ROUTES.map((route) => {
    const href = `${root}${route.path}`;
    const isActive = route.id === activeId;
    return `<a href="${href}" class="${isActive ? 'ae-footer-route-active' : ''}" ${isActive ? 'aria-current="page"' : ''}>${route.label}</a>`;
  }).join('');

  const footer = document.createElement('footer');
  footer.className = 'ae-footer';
  footer.innerHTML = `
    <div class="ae-footer-inner">
      <div style="display:flex; flex-direction:column; gap:10px;">
        <div class="font-display" style="font-weight:700; color:#ffffff;">
          ${SITE_META.hubTitle}
        </div>
        <p style="margin:0; font-size:0.82rem; color:#cbd5e1; line-height:1.55;">
          Canonical Hub: <a href="${SITE_META.canonicalBase}" class="text-cyan" target="_blank" rel="noopener noreferrer">${SITE_META.canonicalBase}</a> · Powered by ${SITE_META.poweredBy} · Co-Founded by Rayaan Tasnim (@rayaantasnim) &amp; Jalees Habib (@jaleeshabib) · Zero Pay-to-Win Deterministic ELO Standard
        </p>
        <div class="ae-btn-row">
          <button type="button" class="ae-copy-btn" data-copy-text="${SITE_META.canonicalBase}${activeRoute.path}" data-copy-label="Copied to clipboard">
            Copy Canonical URL
          </button>
          <a href="${SITE_META.sourceRepo}" target="_blank" rel="noopener noreferrer" class="ae-copy-btn" style="border-color:rgba(139,92,246,0.35); background:rgba(139,92,246,0.1);">
            GitHub Source ↗
          </a>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        <div class="ae-footer-links" aria-label="Footer Route Navigation">
          ${footerRouteNav}
        </div>
        <div class="ae-footer-links" style="font-size:0.8rem; color:#94a3b8;">
          <a href="${SITE_META.sisterPortals[0].url}" target="_blank" rel="noopener noreferrer">Contest-Portal ↗</a>
          <a href="${SITE_META.sisterPortals[1].url}" target="_blank" rel="noopener noreferrer">Arithmo-Version ↗</a>
          <span class="font-mono">Active Route: <strong class="text-cyan">${activeRoute.label}</strong></span>
        </div>
      </div>
    </div>
  `;

  document.body.prepend(navbar);
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
  document.body.appendChild(searchModal);
  document.body.appendChild(footer);

  bindCopyButtons(document);

  // Drawer interactions
  const openDrawerBtn = document.getElementById('ae-open-drawer');
  const closeDrawerBtn = document.getElementById('ae-close-drawer');

  function openDrawer() {
    backdrop.classList.add('open');
    drawer.classList.add('open');
    openDrawerBtn?.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    openDrawerBtn?.setAttribute('aria-expanded', 'false');
  }

  openDrawerBtn?.addEventListener('click', openDrawer);
  closeDrawerBtn?.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Search interactions (Routes, 20 Tracks, Formulas, Rules, Shadow Bots, HQ Tiers)
  const searchInput = document.getElementById('ae-search-input');
  const searchResults = document.getElementById('ae-search-results');
  const closeSearchBtn = document.getElementById('ae-close-search');
  const openSearchDesktop = document.getElementById('ae-open-search-desktop');
  const openSearchMobile = document.getElementById('ae-open-search-mobile');

  const formulaAndRuleItems = [
    {
      kind: 'Formula',
      title: 'Domain Arena ELO = (General ELO + Expert ELO) / 2',
      subtitle: 'Tracks #11–#15 · Initial State: (200 + 0) / 2 = 100',
      href: `${root}core-arenas/#three-tier-breakdown`,
    },
    {
      kind: 'Formula',
      title: 'Overall All-Rounder ELO = Sum(5 Arenas) + (0.35 × Championship) + (0.50 × Member Academy)',
      subtitle: 'Track #16 · Starts at 500 · Portal #10 (1500+ & 6 clean matches) & Top 128 World Cup',
      href: `${root}all-rounder/#all-rounder-calculator`,
    },
    {
      kind: 'Formula',
      title: 'Group Academy ELO = Avg(Top 50% Roster) + Group Clash + Top 3 Members',
      subtitle: 'Track #20 · Rising Guild (<=5,499), Premier League (<=8,999), Sovereign Citadel (Unlimited)',
      href: `${root}academy-elo/#group-academy-layer`,
    },
    {
      kind: 'Rule',
      title: '500-Seed Championship Calibration Curve',
      subtitle: `Frontend 0 vs Invisible 500 Seed · ${CHAMPIONSHIP_CALIBRATION_CURVE.map((p) => `${p.label}: ${p.displayElo}`).join(' → ')}`,
      href: `${root}championship-elo/#calibration-curve`,
    },
    {
      kind: 'Rule',
      title: 'Anti-Farming Lock Rule (Bot ELO < Solver Arena ELO)',
      subtitle: '12 Shadow Bots (Spark BOT 380 to Apex BOT 3140) · Zero Pay-to-Win Guarantee',
      href: `${root}merit-elo/#anti-farm-tester`,
    },
    ...DYNAMIC_EXPECTATION_MODELS.map((m) => ({
      kind: 'Expectation',
      title: `${m.scope}: ${m.formula}`,
      subtitle: m.domains,
      href: `${root}core-arenas/#expectation-and-promotion`,
    })),
    ...HQ_MERIT_LADDER.map((t) => ({
      kind: 'HQ Tier',
      title: `${t.tier} (${t.threshold})`,
      subtitle: `${t.perk} · ${t.authority}`,
      href: `${root}merit-elo/#hq-merit-ladder`,
    })),
  ];

  const searchableItems = [
    ...ROUTES.map((r) => ({
      kind: 'Route',
      title: r.fullTitle,
      subtitle: `${SITE_META.canonicalBase}${r.path}`,
      href: `${root}${r.path}`,
    })),
    ...TWENTY_ELO_TRACKS.map((t) => ({
      kind: t.code,
      title: `${t.name} (${t.domain})`,
      subtitle: `Seed ${t.startSeed} · ${t.formula}`,
      href: `${root}${t.route}`,
    })),
    ...formulaAndRuleItems,
    ...SHADOW_BOTS.map((b) => ({
      kind: `Bot #${b.id}`,
      title: `${b.handle} (${b.targetElo} ELO)`,
      subtitle: `${b.domain} · ${b.purpose}`,
      href: `${root}merit-elo/#anti-farm-tester`,
    })),
  ];

  function renderSearch(query = '') {
    const q = query.trim().toLowerCase();
    const matched = q
      ? searchableItems.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.subtitle.toLowerCase().includes(q) ||
            item.kind.toLowerCase().includes(q),
        )
      : searchableItems.slice(0, 14);

    if (!searchResults) return;
    if (matched.length === 0) {
      searchResults.innerHTML = `
        <div style="padding:18px; text-align:center; color:#94a3b8; font-size:0.88rem;">
          No matching 20-ELO tracks, formulas, Shadow Bots, or routes found.
        </div>
      `;
      return;
    }

    searchResults.innerHTML = matched
      .slice(0, 16)
      .map(
        (item) => `
        <a href="${item.href}" class="ae-search-item">
          <div style="min-width:0;">
            <div style="font-weight:600; font-size:0.88rem; color:#f8fafc;">${item.title}</div>
            <div style="font-size:0.78rem; color:#94a3b8; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.subtitle}</div>
          </div>
          <span class="font-mono text-cyan" style="font-size:0.74rem; flex-shrink:0;">${item.kind} →</span>
        </a>
      `,
      )
      .join('');
  }

  function openSearch() {
    closeDrawer();
    searchModal.classList.add('open');
    renderSearch('');
    setTimeout(() => searchInput?.focus(), 30);
  }

  function closeSearch() {
    searchModal.classList.remove('open');
  }

  openSearchDesktop?.addEventListener('click', openSearch);
  openSearchMobile?.addEventListener('click', openSearch);
  closeSearchBtn?.addEventListener('click', closeSearch);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  searchInput?.addEventListener('input', (e) => {
    renderSearch(e.target.value);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.classList.contains('open')) {
        closeSearch();
      } else {
        openSearch();
      }
    } else if (e.key === 'Escape') {
      closeDrawer();
      closeSearch();
    }
  });
}
