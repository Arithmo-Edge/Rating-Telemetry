import { initLayout } from '../core/layout.js';
import {
  SITE_META,
  ROUTES,
  TWENTY_ELO_TRACKS,
  DYNAMIC_EXPECTATION_MODELS,
  computeArenaAverage,
  computeAllRounderComposite,
} from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

const ARENAS = [
  { key: 'alg', label: 'Algebra', genDefault: 200, expDefault: 0 },
  { key: 'cmb', label: 'Combinatorics', genDefault: 200, expDefault: 0 },
  { key: 'geo', label: 'Geometry', genDefault: 200, expDefault: 0 },
  { key: 'nt', label: 'Number Theory', genDefault: 200, expDefault: 0 },
  { key: 'mix', label: 'Mixed Arena', genDefault: 200, expDefault: 0 },
];

function render() {
  if (!app) return;

  app.innerHTML = `
    <div class="ae-container">
      <!-- Section 01: Hero + Unique Pexels Image #1 -->
      <section id="overview" class="ae-section ae-section-cyan">
        <div class="ae-split-hero">
          <div style="display:flex; flex-direction:column; gap:18px; justify-content:center;">
            <div class="ae-kicker">
              OLYMPIAD EDGE · RAYAANTASNIM/RATING-TELEMETRY · CANONICAL TELEMETRY HUB
            </div>
            <h1 class="ae-h1">
              Arithmo-Edge: 20-ELO Rating Telemetry Hub
            </h1>
            <p class="ae-lead">
              Enterprise rating architecture engineered for deterministic Olympiad competition. Tracks 20 synchronized ELO signals across 5 General tracks, 5 Expert tracks, 5 Arena Averages, Overall All-Rounder, 500-Seed Championship, Contribution Wallet, 5-Tier HQ Merit, and Dual-Layer Academy ELO.
            </p>
            <div class="ae-meta-line font-mono" style="color:#cbd5e1;">
              <span class="text-emerald">Zero Pay-to-Win Guarantee</span>
              <span aria-hidden="true">·</span>
              <span class="text-cyan">Anti-Farm Floor Shield</span>
              <span aria-hidden="true">·</span>
              <span class="text-violet">Co-Founded by @rayaantasnim &amp; @jaleeshabib</span>
            </div>
            <div class="ae-btn-row">
              <a href="#master-simulator" class="ae-btn ae-btn-primary">Launch 20-ELO Simulator</a>
              <a href="core-arenas/" class="ae-btn ae-btn-secondary">Explore Core 15 Arenas →</a>
              <button type="button" class="ae-copy-btn" style="min-height:42px; padding:10px 16px;" data-copy-text="${SITE_META.canonicalBase}" data-copy-label="Copied canonical URL">Copy Canonical URL</button>
              <a href="${SITE_META.sourceRepo}" target="_blank" rel="noopener noreferrer" class="ae-btn ae-btn-ghost">GitHub Source ↗</a>
            </div>
          </div>
          <div class="ae-media-frame">
            <img
              src="https://images.pexels.com/photos/7130560/pexels-photo-7130560.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Abstract luminous cosmic telemetry gradient representing Arithmo-Edge 20-ELO rating resonance"
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'"
            />
            <div class="ae-media-scrim">
              <div class="ae-media-caption">
                Canonical Hub · https://rayaantasnim.github.io/Rating-Telemetry/
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 02: Complete 20-Track Taxonomy Matrix + Unique Pexels Image #2 -->
      <section id="taxonomy-matrix" class="ae-section ae-section-violet">
        <div class="ae-split-hero">
          <div style="display:flex; flex-direction:column; gap:12px; justify-content:center;">
            <h2 class="ae-h2">
              02. Complete 20-Track Taxonomy Matrix
              <a href="#taxonomy-matrix" class="ae-h2-anchor" aria-label="Anchor to Taxonomy Matrix">#</a>
            </h2>
            <p class="ae-lead">
              Every competitor carries 20 independently calibrated ratings: Tracks #01–#05 General (seeded at 200), Tracks #06–#10 Expert (seeded at 0), Tracks #11–#15 Arena Averages (seeded at 100), Track #16 Overall All-Rounder, Track #17 Championship (500 seed), Track #18 Contribution Wallet, Track #19 HQ Merit (100 seed), and Track #20 Dual-Layer Academy ELO.
            </p>
            <div class="ae-filter-bar" id="taxonomy-filter-bar">
              <button type="button" class="ae-filter-tab active" data-cat="All">All 20 Tracks</button>
              <button type="button" class="ae-filter-tab" data-cat="General Arena">General (#01–#05)</button>
              <button type="button" class="ae-filter-tab" data-cat="Expert Arena">Expert (#06–#10)</button>
              <button type="button" class="ae-filter-tab" data-cat="Arena Average">Averages (#11–#15)</button>
              <button type="button" class="ae-filter-tab" data-cat="Macro">Macro &amp; Merit (#16–#20)</button>
            </div>
          </div>
          <div class="ae-media-frame">
            <img
              src="https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Structured optical network topology symbolizing 20 federated ELO rating tracks"
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'"
            />
            <div class="ae-media-scrim">
              <div class="ae-media-caption">
                20 Canonical Tracks · Deterministic Seed &amp; Composite Formulas
              </div>
            </div>
          </div>
        </div>

        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Category</th>
                <th>Track Name</th>
                <th>Domain / Scope</th>
                <th class="ae-num">Start Seed</th>
                <th>Telemetry Formula</th>
                <th>Endpoint</th>
              </tr>
            </thead>
            <tbody id="taxonomy-tbody"></tbody>
          </table>
        </div>
      </section>

      <!-- Section 03: Interactive Master 20-ELO Composite Simulator -->
      <section id="master-simulator" class="ae-section ae-section-emerald">
        <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:16px;">
          <div>
            <h2 class="ae-h2">
              03. Interactive Master 20-ELO Composite Simulator
              <a href="#master-simulator" class="ae-h2-anchor" aria-label="Anchor to Master Simulator">#</a>
            </h2>
            <p class="ae-lead" style="margin-top:8px;">
              Adjust all 5 General ELOs, 5 Expert ELOs, Championship ELO (35% weight), and Member Academy ELO (50% weight) to compute live Arena Averages, Overall All-Rounder ELO, 1500+ Forge eligibility, and Top 128 World Cup readiness.
            </p>
          </div>
          <div class="ae-btn-row">
            <button type="button" id="preset-baseline" class="ae-filter-tab">Seed Baseline</button>
            <button type="button" id="preset-forge" class="ae-filter-tab">1500+ Forge Preset</button>
            <button type="button" id="preset-worldcup" class="ae-filter-tab">Top 128 World Cup</button>
          </div>
        </div>

        <div class="ae-grid-2x2" id="sim-outputs">
          <div class="ae-card">
            <div class="ae-kicker">TRACK #16 COMPOSITE</div>
            <div class="ae-stat-value" id="out-allrounder">845.0</div>
            <div class="ae-math-box">
              <span class="ae-math-code">Overall All-Rounder = Σ(5 Arenas) + 0.35×Champ + 0.50×Academy</span>
              <button type="button" class="ae-copy-btn" data-copy-text="Overall All-Rounder ELO = Sum(i=1 to 5)[Arena ELO_i] + (0.35 * Championship ELO) + (0.50 * Member Academy ELO)" data-copy-label="Copied All-Rounder formula">Copy Formula</button>
            </div>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">TRACKS #11–#15 SUM</div>
            <div class="ae-stat-value text-violet" id="out-arenasum">500.0</div>
            <div class="ae-card-body">Combined sum of Algebra, Combinatorics, Geometry, Number Theory &amp; Mixed averages</div>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">FORGE GATE (1500+)</div>
            <div class="ae-stat-value text-emerald" id="out-forge">Pending</div>
            <div class="ae-card-body" id="out-forge-detail">Requires Overall All-Rounder ELO ≥ 1500.0</div>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">WORLD CUP READINESS</div>
            <div class="ae-stat-value text-amber" id="out-wc">Building</div>
            <div class="ae-card-body" id="out-wc-detail">Top 128 qualifier threshold calibrated at 2250.0+</div>
          </div>
        </div>

        <div class="ae-grid-2x2" id="sim-arena-sliders"></div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="sim-champ"><strong>Track #17 · Championship ELO (35% weight)</strong></label>
                <span class="font-mono text-amber tabular-nums" id="val-champ">500</span>
              </div>
              <input id="sim-champ" type="range" min="0" max="1500" step="10" value="500" class="ae-range" />
              <div class="ae-meta-line font-mono">
                <span>500-Seed Contests #1–#6</span>
                <span>·</span>
                <span>Contribution: <strong id="contrib-champ" class="text-amber">+175.0</strong></span>
              </div>
            </div>
          </div>
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="sim-academy"><strong>Track #20 · Member Academy ELO (50% weight)</strong></label>
                <span class="font-mono text-cyan tabular-nums" id="val-academy">340</span>
              </div>
              <input id="sim-academy" type="range" min="0" max="1500" step="10" value="340" class="ae-range" />
              <div class="ae-meta-line font-mono">
                <span>Dual-Layer Cohort Telemetry</span>
                <span>·</span>
                <span>Contribution: <strong id="contrib-academy" class="text-cyan">+170.0</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 04: Dynamic System Expectation Engine + Unique Pexels Image #3 -->
      <section id="expectation-engine" class="ae-section ae-section-amber">
        <div class="ae-split-hero">
          <div style="display:flex; flex-direction:column; gap:14px; justify-content:center;">
            <h2 class="ae-h2">
              04. Dynamic System Expectation Engine
              <a href="#expectation-engine" class="ae-h2-anchor" aria-label="Anchor to Dynamic Expectation Engine">#</a>
            </h2>
            <p class="ae-lead">
              Rating updates never rely on isolated single-track scores. Subject Arenas (#01–#04) blend Arena ELO, Overall All-Rounder, and Last 6 Form, whereas Mixed Arena (#05) anchors on Overall All-Rounder, Championship ELO, and Last 6 Form.
            </p>
          </div>
          <div class="ae-media-frame">
            <img
              src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Precision AI matrix visualization illustrating Dynamic System Expectation calibration"
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'"
            />
            <div class="ae-media-scrim">
              <div class="ae-media-caption">
                Multi-Signal Expectation Blending · Arenas #01–#04 vs Mixed #05
              </div>
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          ${DYNAMIC_EXPECTATION_MODELS.map(
            (m) => `
            <div class="ae-card">
              <div class="ae-kicker">${m.scope}</div>
              <h3 class="ae-card-title">${m.domains}</h3>
              <p class="ae-card-body">${m.inputs}</p>
              <div class="ae-math-box" style="border-color:rgba(245,158,11,0.28); color:#fcd34d;">
                <span class="ae-math-code">${m.formula}</span>
                <button type="button" class="ae-copy-btn" data-copy-text="${m.formula}" data-copy-label="Copied Expectation formula">Copy Formula</button>
              </div>
              <p class="ae-card-body" style="color:#94a3b8; font-size:0.84rem;">${m.rationale}</p>
            </div>
          `,
          ).join('')}
        </div>
      </section>

      <!-- Section 05: 6-Portal Directory & Cross-Ecosystem Links + Unique Pexels Image #4 -->
      <section id="portal-directory" class="ae-section ae-section-cyan">
        <div class="ae-split-hero">
          <div style="display:flex; flex-direction:column; gap:14px; justify-content:center;">
            <h2 class="ae-h2">
              05. 6-Portal Directory &amp; Cross-Ecosystem Links
              <a href="#portal-directory" class="ae-h2-anchor" aria-label="Anchor to Portal Directory">#</a>
            </h2>
            <p class="ae-lead">
              Navigate all 6 extensionless subfolder modules inside Rating-Telemetry or jump directly to sister Olympiad Edge federated portals including Contest-Portal and Arithmo-Version.
            </p>
          </div>
          <div class="ae-media-frame">
            <img
              src="https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Clean software engineering code matrix representing Arithmo-Edge federated ecosystem portals"
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'"
            />
            <div class="ae-media-scrim">
              <div class="ae-media-caption">
                Federated Portals · Contest-Portal &amp; Arithmo-Version
              </div>
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          ${ROUTES.filter((r) => r.id !== 'home')
            .map(
              (r) => `
            <a href="${r.path}" class="ae-card">
              <div class="ae-kicker">SUBFOLDER ROUTE · /${r.path}</div>
              <h3 class="ae-card-title">${r.label}</h3>
              <p class="ae-card-body">${r.fullTitle}</p>
              <span class="font-mono text-cyan" style="font-size:0.8rem;">Open Module →</span>
            </a>
          `,
            )
            .join('')}
          <div class="ae-card">
            <div class="ae-kicker">SISTER FEDERATED PORTALS</div>
            <h3 class="ae-card-title">Olympiad Edge Ecosystem</h3>
            <p class="ae-card-body">
              Synchronized across live contest matchmaking and SDK telemetry versioning.
            </p>
            <div class="ae-btn-row">
              ${SITE_META.sisterPortals
                .map(
                  (p) => `
                <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="ae-btn ae-btn-ghost">${p.name} ↗</a>
              `,
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  // Taxonomy Table filtering
  const tbody = document.getElementById('taxonomy-tbody');
  const filterBtns = document.querySelectorAll('#taxonomy-filter-bar .ae-filter-tab');

  function renderTable(category) {
    if (!tbody) return;
    const rows = TWENTY_ELO_TRACKS.filter((t) => {
      if (category === 'All') return true;
      if (category === 'Macro') {
        return ['Composite Macro', 'Championship', 'Ecosystem Merit', 'Academy Dual-Layer'].includes(t.category);
      }
      return t.category === category;
    });

    tbody.innerHTML = rows
      .map(
        (t) => `
      <tr>
        <td class="font-mono text-cyan">${t.code}</td>
        <td>${t.category}</td>
        <td><strong style="color:#f8fafc;">${t.name}</strong></td>
        <td>${t.domain}</td>
        <td class="ae-num">${t.startSeed}</td>
        <td class="font-mono" style="font-size:0.78rem;">${t.formula}</td>
        <td><a href="${t.route}" class="font-mono text-violet">/${t.route} →</a></td>
      </tr>
    `,
      )
      .join('');
  }

  renderTable('All');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderTable(btn.getAttribute('data-cat') || 'All');
    });
  });

  // Master 20-ELO Composite Simulator
  const sliderContainer = document.getElementById('sim-arena-sliders');
  const state = {
    arenas: ARENAS.map((a) => ({ ...a, gen: a.genDefault, exp: a.expDefault })),
    champ: 500,
    academy: 340,
  };

  function renderArenaControls() {
    if (!sliderContainer) return;
    sliderContainer.innerHTML = state.arenas
      .map(
        (a, idx) => `
      <div class="ae-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <h3 class="ae-card-title">${a.label} Arena</h3>
          <span class="font-mono text-cyan tabular-nums" id="avg-${a.key}" style="font-size:0.9rem;">
            Avg: ${computeArenaAverage(a.gen, a.exp).toFixed(1)}
          </span>
        </div>
        <div class="ae-control-row">
          <div class="ae-control-head">
            <label for="gen-${a.key}">Track #0${idx + 1} General (Seed 200)</label>
            <span class="font-mono tabular-nums" id="val-gen-${a.key}">${a.gen}</span>
          </div>
          <input id="gen-${a.key}" data-idx="${idx}" data-type="gen" type="range" min="0" max="1500" step="10" value="${a.gen}" class="ae-range" />
        </div>
        <div class="ae-control-row">
          <div class="ae-control-head">
            <label for="exp-${a.key}">Track #0${idx + 6 === 10 ? '10' : idx + 6} Expert (Seed 0)</label>
            <span class="font-mono tabular-nums" id="val-exp-${a.key}">${a.exp}</span>
          </div>
          <input id="exp-${a.key}" data-idx="${idx}" data-type="exp" type="range" min="0" max="1500" step="10" value="${a.exp}" class="ae-range" />
        </div>
      </div>
    `,
      )
      .join('');

    sliderContainer.querySelectorAll('input[type="range"]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const el = e.target;
        const idx = Number(el.getAttribute('data-idx'));
        const type = el.getAttribute('data-type');
        state.arenas[idx][type] = Number(el.value);
        updateSimulatorOutputs();
      });
    });
  }

  function updateSimulatorOutputs() {
    const averages = state.arenas.map((a) => {
      const avg = computeArenaAverage(a.gen, a.exp);
      const genEl = document.getElementById(`val-gen-${a.key}`);
      const expEl = document.getElementById(`val-exp-${a.key}`);
      const avgEl = document.getElementById(`avg-${a.key}`);
      if (genEl) genEl.textContent = String(a.gen);
      if (expEl) expEl.textContent = String(a.exp);
      if (avgEl) avgEl.textContent = `Avg: ${avg.toFixed(1)}`;
      return avg;
    });

    const result = computeAllRounderComposite({
      arenaAverages: averages,
      championshipElo: state.champ,
      memberAcademyElo: state.academy,
    });

    const outAll = document.getElementById('out-allrounder');
    const outSum = document.getElementById('out-arenasum');
    const outForge = document.getElementById('out-forge');
    const outForgeDetail = document.getElementById('out-forge-detail');
    const outWc = document.getElementById('out-wc');
    const outWcDetail = document.getElementById('out-wc-detail');
    const valChamp = document.getElementById('val-champ');
    const contribChamp = document.getElementById('contrib-champ');
    const valAcad = document.getElementById('val-academy');
    const contribAcad = document.getElementById('contrib-academy');

    if (outAll) outAll.textContent = result.overallAllRounder.toFixed(1);
    if (outSum) outSum.textContent = result.arenaSum.toFixed(1);
    if (valChamp) valChamp.textContent = String(state.champ);
    if (contribChamp) contribChamp.textContent = `+${result.champContrib.toFixed(1)}`;
    if (valAcad) valAcad.textContent = String(state.academy);
    if (contribAcad) contribAcad.textContent = `+${result.academyContrib.toFixed(1)}`;

    if (outForge && outForgeDetail) {
      outForge.textContent = result.forgeEligible ? 'Eligible (1500+)' : 'Pending';
      outForge.className = `ae-stat-value ${result.forgeEligible ? 'text-emerald' : 'text-amber'}`;
      outForgeDetail.textContent = result.forgeEligible
        ? `Cleared 1500+ Forge gate by +${(result.overallAllRounder - 1500).toFixed(1)} ELO`
        : `${(1500 - result.overallAllRounder).toFixed(1)} ELO remaining to unlock 1500+ Forge`;
    }

    if (outWc && outWcDetail) {
      outWc.textContent = result.forgeEligible ? 'Contending' : 'Top 128 Cut';
      outWc.className = `ae-stat-value ${result.forgeEligible ? 'text-cyan' : 'text-amber'}`;
      outWcDetail.textContent = 'Top 128 on the Overall All-Rounder ELO leaderboard qualify annually';
    }
  }

  renderArenaControls();
  updateSimulatorOutputs();

  const champSlider = document.getElementById('sim-champ');
  const acadSlider = document.getElementById('sim-academy');
  champSlider?.addEventListener('input', (e) => {
    state.champ = Number(e.target.value);
    updateSimulatorOutputs();
  });
  acadSlider?.addEventListener('input', (e) => {
    state.academy = Number(e.target.value);
    updateSimulatorOutputs();
  });

  function applyPreset(gen, exp, champ, academy) {
    state.arenas.forEach((a) => {
      a.gen = gen;
      a.exp = exp;
    });
    state.champ = champ;
    state.academy = academy;
    if (champSlider) champSlider.value = String(champ);
    if (acadSlider) acadSlider.value = String(academy);
    renderArenaControls();
    updateSimulatorOutputs();
  }

  document.getElementById('preset-baseline')?.addEventListener('click', () => applyPreset(200, 0, 500, 340));
  document.getElementById('preset-forge')?.addEventListener('click', () => applyPreset(360, 140, 620, 460));
  document.getElementById('preset-worldcup')?.addEventListener('click', () => applyPreset(520, 310, 880, 640));
}

render();
