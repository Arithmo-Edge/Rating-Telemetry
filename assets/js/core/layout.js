import { ROUTES, SITE_META, TWENTY_ELO_TRACKS, SHADOW_BOTS } from './data.js';

function getRootPath() {
  const meta = document.querySelector('meta[name="root-path"]');
  return meta ? meta.getAttribute('content') || './' : './';
}

function getActiveRouteId() {
  const meta = document.querySelector('meta[name="active-route"]');
  return meta ? meta.getAttribute('content') || 'home' : 'home';
}

export function initLayout() {
  const root = getRootPath();
  const activeId = getActiveRouteId();

  // 1. Inject Fixed Minimalist Navbar
  const navbar = document.createElement('header');
  navbar.className = 'ae-navbar';
  navbar.innerHTML = `
    <a href="${root}" class="ae-brand" aria-label="Arithmo-Edge Home">
      <img src="${root}assets/img/favicon.svg" alt="Arithmo-Edge Echo Emblem" class="ae-brand-icon" width="36" height="36" />
      <span class="ae-brand-text">
        <span class="ae-brand-line1">ARITHMO-EDGE<span class="ae-brand-dot"> ·</span></span>
        <span class="ae-brand-line2">20-ELO RATING TELEMETRY</span>
      </span>
    </a>
    <div class="ae-nav-actions">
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
      <a href="${href}" class="ae-drawer-link ${isActive ? 'active' : ''}">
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
      <div>
        <a href="${SITE_META.sourceRepo}" target="_blank" rel="noopener noreferrer" class="text-cyan">GitHub Repository ↗</a>
      </div>
    </div>
  `;

  // 3. Inject Global Search Modal (Ctrl+K)
  const searchModal = document.createElement('div');
  searchModal.id = 'ae-search-modal';
  searchModal.className = 'ae-search-modal';
  searchModal.setAttribute('role', 'dialog');
  searchModal.setAttribute('aria-modal', 'true');
  searchModal.setAttribute('aria-label', 'Search 20-ELO Tracks and Routes');
  searchModal.innerHTML = `
    <div class="ae-search-dialog">
      <div class="ae-search-input-wrap">
        <span class="font-mono text-cyan" style="font-size:0.8rem;">SEARCH</span>
        <input type="search" id="ae-search-input" class="ae-search-input" placeholder="Search 20 ELO tracks, routes, Shadow Bots, or formulas..." />
        <button type="button" id="ae-close-search" class="ae-drawer-close" aria-label="Close Search">✕</button>
      </div>
      <div id="ae-search-results" class="ae-search-results"></div>
    </div>
  `;

  // 4. Inject Global Footer
  const footer = document.createElement('footer');
  footer.className = 'ae-footer';
  footer.innerHTML = `
    <div class="ae-footer-inner">
      <div>
        <div class="font-display" style="font-weight:700; color:#ffffff; margin-bottom:6px;">
          ${SITE_META.hubTitle}
        </div>
        <p style="margin:0; font-size:0.84rem; color:#94a3b8;">
          Powered by ${SITE_META.poweredBy} · Co-founded by Rayaan Tasnim (@rayaantasnim) &amp; Jalees Habib (@jaleeshabib).
        </p>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        <div class="ae-footer-links">
          <a href="${SITE_META.canonicalBase}" target="_blank" rel="noopener noreferrer">Canonical Hub</a>
          <a href="${SITE_META.sourceRepo}" target="_blank" rel="noopener noreferrer">Source Repository</a>
          <a href="${SITE_META.sisterPortals[0].url}" target="_blank" rel="noopener noreferrer">Contest-Portal</a>
          <a href="${SITE_META.sisterPortals[1].url}" target="_blank" rel="noopener noreferrer">Arithmo-Version</a>
        </div>
        <div class="font-mono" style="font-size:0.75rem; color:#64748b;">
          rayaantasnim/Rating-Telemetry · Zero Pay-to-Win Deterministic ELO Standard
        </div>
      </div>
    </div>
  `;

  document.body.prepend(navbar);
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
  document.body.appendChild(searchModal);
  document.body.appendChild(footer);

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

  // Search interactions
  const searchInput = document.getElementById('ae-search-input');
  const searchResults = document.getElementById('ae-search-results');
  const closeSearchBtn = document.getElementById('ae-close-search');
  const openSearchDesktop = document.getElementById('ae-open-search-desktop');
  const openSearchMobile = document.getElementById('ae-open-search-mobile');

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
    ...SHADOW_BOTS.map((b) => ({
      kind: `Bot #${b.id}`,
      title: `${b.handle} — ${b.archetype}`,
      subtitle: `${b.targetElo} ELO · ${b.domain} · ${b.purpose}`,
      href: `${root}core-arenas/`,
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
      : searchableItems.slice(0, 12);

    if (!searchResults) return;
    if (matched.length === 0) {
      searchResults.innerHTML = `
        <div style="padding:18px; text-align:center; color:#94a3b8; font-size:0.88rem;">
          No matching 20-ELO tracks, routes, or Shadow Bots found.
        </div>
      `;
      return;
    }

    searchResults.innerHTML = matched
      .slice(0, 14)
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
