import { initLayout } from '../core/layout.js';
import {
  CORE_FIVE_DOMAINS,
  TWENTY_ELO_TRACKS,
  SEGMENT_RATING_CAPS,
  resolveDivision,
  computeArenaAverage,
} from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  const coreTracks = TWENTY_ELO_TRACKS.filter((t) => t.id <= 15);

  app.innerHTML = `
    <div class="ae-container">
      <!-- 1. HERO & TELEMETRY OVERVIEW -->
      <section id="core-hero" class="ae-section ae-section-cyan">
        <div class="ae-split-hero">
          <div style="display:flex; flex-direction:column; gap:16px; justify-content:center;">
            <div class="ae-kicker">
              ROUTE 02 · TRACKS #01–#15 · STRICT NO-MIXED POLICY
            </div>
            <h1 class="ae-h1">
              02. Core 15 Arena ELOs (5 Arenas × 3 Tiers)
            </h1>
            <p class="ae-lead">
              Deterministic domain-isolated rating architecture across 5 core Olympiad disciplines. Strict No-Mixed policy prevents cross-domain rating inflation.
            </p>
            <div class="ae-meta-line font-mono" style="color:#cbd5e1;">
              <span class="text-cyan">General (#01–#05): 200</span>
              <span aria-hidden="true">·</span>
              <span class="text-violet">Expert (#06–#10): 0</span>
              <span aria-hidden="true">·</span>
              <span class="text-emerald">Arena Mean (#11–#15): 100</span>
            </div>
            <div class="ae-btn-row">
              <a href="#arena-simulator" class="ae-btn ae-btn-primary">Open Arena ELO Simulator</a>
              <a href="../" class="ae-btn ae-btn-ghost">← 01. Home</a>
              <a href="../all-rounder/" class="ae-btn ae-btn-secondary">03. All-Rounder &amp; World Cup →</a>
            </div>
          </div>
          <div class="ae-media-frame">
            <img
              src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Digital telemetry projection representing 5 core Olympiad arenas and 3 isolated ELO tiers"
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'"
            />
            <div class="ae-media-scrim">
              <div class="ae-media-caption">
                5 Canonical Arenas × 3 Isolated Tiers = Tracks #01–#15
              </div>
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          ${CORE_FIVE_DOMAINS.map(
            (d) => `
            <div class="ae-card">
              <div class="ae-meta-line font-mono">
                <span class="text-cyan">ARENA #${d.num}</span>
                <span>·</span>
                <span>General ${d.generalTrackNum}</span>
                <span>·</span>
                <span>Expert ${d.expertTrackNum}</span>
                <span>·</span>
                <span>Mean ${d.arenaTrackNum}</span>
              </div>
              <h3 class="ae-card-title">#${d.num} ${d.name}</h3>
              <p class="ae-card-body">${d.topics}</p>
            </div>
          `,
          ).join('')}
        </div>
      </section>

      <!-- 2. THE 3-TIER TRACK BREAKDOWN (TRACKS #01 TO #15) -->
      <section id="three-tier-breakdown" class="ae-section ae-section-violet">
        <div class="ae-split-hero">
          <div style="display:flex; flex-direction:column; gap:14px; justify-content:center;">
            <h2 class="ae-h2">
              The 3-Tier Track Breakdown (Tracks #01 to #15)
              <a href="#three-tier-breakdown" class="ae-h2-anchor" aria-label="Anchor to 3-Tier Track Breakdown">#</a>
            </h2>
            <p class="ae-lead">
              Every arena maintains three strictly separated rating layers so high-speed computation, deductive Olympiad proof writing, and overall domain strength remain transparent and verifiable.
            </p>
          </div>
          <div class="ae-media-frame">
            <img
              src="https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Classical mathematics volumes representing deductive Expert ELO proof rigor"
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'"
            />
            <div class="ae-media-scrim">
              <div class="ae-media-caption">
                Layer A (General 200) · Layer B (Expert 0) · Layer C (Arena Mean 100)
              </div>
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">LAYER A · TRACKS #01–#05</div>
            <div class="ae-stat-value text-cyan">General ELO · Starts at 200</div>
            <p class="ae-card-body">
              <strong style="color:#f8fafc;">Measures:</strong> High-speed calculation, estimation, and time management.
            </p>
            <p class="ae-card-body">
              <strong style="color:#f8fafc;">Rated Triggers:</strong> Weekly General Mode contests, Ranked Arena Duels (1–120 mins, 2–10 players), mutual URL Direct Rival Challenges, and Shadow Bot Gauntlet matches against bots with ELO ≥ solver's live Arena ELO.
            </p>
            <p class="ae-card-body">
              <strong style="color:#f8fafc;">Settlement Timeline:</strong> Gradual settlement between <span class="font-mono text-cyan">T+30m</span> and <span class="font-mono text-cyan">T+3h</span> post-contest (allowing a 3-hour Answer-Key appeal resolution window).
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">LAYER B · TRACKS #06–#10</div>
            <div class="ae-stat-value text-violet">Expert ELO · Starts at 0</div>
            <p class="ae-card-body">
              <strong style="color:#f8fafc;">Measures:</strong> Pure Olympiad-grade deductive proof writing, logical rigor, and peer flaw detection ("Find the Flaw").
            </p>
            <p class="ae-card-body">
              <strong style="color:#f8fafc;">Rated Triggers:</strong> Weekly Expert Mode contests (0–7 rubric grading, 2–5 submission decay, and peer hacking bonuses/penalties).
            </p>
            <p class="ae-card-body">
              <strong style="color:#f8fafc;">Settlement Timeline:</strong> Final settlement at <span class="font-mono text-violet">T+12h</span> (following a 6-hour room-based hacking phase + 6-hour server &amp; appeal arbitration).
            </p>
          </div>
        </div>

        <div class="ae-card" style="border-color:rgba(16, 185, 129, 0.3);">
          <div class="ae-kicker">LAYER C · TRACKS #11–#15 · DOMAIN ARENA ELO (STARTS AT 100)</div>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div class="ae-math-box" style="border-color:rgba(16,185,129,0.3); color:#6ee7b7;">
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:14px;">
                <span style="font-size:1rem; font-weight:700;">Arena ELO</span>
                <span style="font-size:1rem;">=</span>
                <span style="display:inline-flex; flex-direction:column; align-items:center; text-align:center; line-height:1.25;">
                  <span style="padding:0 8px 4px; border-bottom:1px solid rgba(110,231,183,0.55); font-size:0.9rem;">General ELO + Expert ELO</span>
                  <span style="padding-top:4px; font-size:0.9rem;">2</span>
                </span>
              </div>
              <button type="button" class="ae-copy-btn" data-copy-text="Arena ELO = (General ELO + Expert ELO) / 2" data-copy-label="Copied Arena ELO formula">Copy Formula</button>
            </div>
            <p class="ae-card-body">
              <strong style="color:#f8fafc;">Initial State:</strong> Since <span class="font-mono text-cyan">General ELO = 200</span> and <span class="font-mono text-violet">Expert ELO = 0</span> at initialization, every Domain Arena ELO starts at <span class="font-mono text-emerald">(200 + 0) / 2 = 100</span>.
            </p>
          </div>
        </div>
      </section>

      <!-- 3. INTERACTIVE 15-TRACK MATRIX & ARENA ELO SIMULATOR -->
      <section id="arena-simulator" class="ae-section ae-section-emerald">
        <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:14px;">
          <div>
            <h2 class="ae-h2">
              Interactive 15-Track Matrix &amp; Arena ELO Simulator
              <a href="#arena-simulator" class="ae-h2-anchor" aria-label="Anchor to Arena ELO Simulator">#</a>
            </h2>
            <p class="ae-lead" style="margin-top:8px;">
              Select any of the 5 Arenas (#01 to #05), enter or slide hypothetical General ELO (default 200) and Expert ELO (default 0), and compute live Domain Arena ELO using (General + Expert) / 2 alongside independent Segment Rating Caps.
            </p>
          </div>
          <button type="button" id="sim-reset-btn" class="ae-filter-tab">Reset Defaults (200 / 0)</button>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <label for="sim-arena-select"><strong>Select Canonical Arena (#01 to #05)</strong></label>
              <select id="sim-arena-select" class="ae-select">
                ${CORE_FIVE_DOMAINS.map(
                  (d) => `<option value="${d.key}">#${d.num} ${d.name} (General ${d.generalTrackNum} / Expert ${d.expertTrackNum} / Mean ${d.arenaTrackNum})</option>`,
                ).join('')}
              </select>
            </div>

            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="sim-gen-num"><strong id="sim-gen-label">General ELO (Track #01 · Default 200)</strong></label>
                <span id="sim-gen-badge" class="font-mono text-cyan tabular-nums">Initiate</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 110px; gap:12px; align-items:center;">
                <input id="sim-gen-range" type="range" min="0" max="3200" step="10" value="200" class="ae-range" />
                <input id="sim-gen-num" type="number" min="0" max="5000" step="1" value="200" class="ae-input font-mono tabular-nums" aria-label="General ELO numeric input" />
              </div>
            </div>

            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="sim-exp-num"><strong id="sim-exp-label">Expert ELO (Track #06 · Default 0)</strong></label>
                <span id="sim-exp-badge" class="font-mono text-violet tabular-nums">Initiate</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 110px; gap:12px; align-items:center;">
                <input id="sim-exp-range" type="range" min="0" max="3200" step="10" value="0" class="ae-range" />
                <input id="sim-exp-num" type="number" min="0" max="5000" step="1" value="0" class="ae-input font-mono tabular-nums" aria-label="Expert ELO numeric input" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker" id="sim-out-header">TRACK #11 · #01 NUMBER THEORY ARENA ELO</div>
            <div class="ae-stat-value text-emerald" id="sim-out-arena">100.0</div>
            <div class="font-mono" id="sim-out-equation" style="padding:10px 12px; border-radius:8px; background:rgba(5,8,20,0.85); border:1px solid rgba(16,185,129,0.28); font-size:0.86rem; color:#6ee7b7;">
              (200 + 0) / 2 = 100.0
            </div>

            <div style="display:flex; flex-direction:column; gap:8px; padding-top:8px; border-top:1px solid rgba(148,163,184,0.16); font-size:0.84rem;">
              <div class="ae-meta-line font-mono">
                <span style="color:#94a3b8;">Mapped Track IDs:</span>
                <strong id="sim-track-map" class="text-cyan">General #01 · Expert #06 · Arena #11</strong>
              </div>
              <div class="ae-meta-line font-mono">
                <span style="color:#94a3b8;">General Segment:</span>
                <strong id="sim-gen-segment" class="text-cyan">Initiate (Up to 1199)</strong>
              </div>
              <div class="ae-meta-line font-mono">
                <span style="color:#94a3b8;">Expert Segment:</span>
                <strong id="sim-exp-segment" class="text-violet">Initiate (Up to 1199)</strong>
              </div>
            </div>
          </div>
        </div>

        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Track ID</th>
                <th>Arena</th>
                <th>Tier Layer</th>
                <th class="ae-num">Starting ELO</th>
                <th>Canonical Formula / Trigger Specification</th>
              </tr>
            </thead>
            <tbody>
              ${coreTracks
                .map(
                  (t) => `
                <tr>
                  <td class="font-mono text-cyan">#${String(t.id).padStart(2, '0')} (${t.code})</td>
                  <td><strong style="color:#ffffff;">${t.domain}</strong></td>
                  <td>${t.category}</td>
                  <td class="ae-num">${t.startSeed}</td>
                  <td class="font-mono" style="font-size:0.78rem;">${t.formula}</td>
                </tr>
              `,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 4. DYNAMIC SYSTEM EXPECTATION & SEGMENT AUTO-PROMOTION -->
      <section id="expectation-and-promotion" class="ae-section ae-section-amber">
        <div class="ae-split-hero">
          <div style="display:flex; flex-direction:column; gap:14px; justify-content:center;">
            <h2 class="ae-h2">
              Dynamic System Expectation &amp; Segment Auto-Promotion
              <a href="#expectation-and-promotion" class="ae-h2-anchor" aria-label="Anchor to Dynamic System Expectation">#</a>
            </h2>
            <p class="ae-lead">
              Before every rated match, Arithmo-Edge evaluates a distinct Expectation Function tailored to single-domain vs mixed contests, paired with provisional volatility and automatic segment promotion.
            </p>
          </div>
          <div class="ae-media-frame">
            <img
              src="https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Tiered archive shelves representing Segment Rating Caps and auto-promotion architecture"
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'"
            />
            <div class="ae-media-scrim">
              <div class="ae-media-caption">
                Pre-Match Expectation Blending &amp; Independent General/Expert Segment Caps
              </div>
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">SINGLE-DOMAIN ARENAS (#01 NT, #02 ALGEBRA, #03 GEOMETRY, #04 COMBINATORICS)</div>
            <h3 class="ae-card-title">Single-Domain Expectation Function</h3>
            <div class="ae-math-box" style="font-size:0.84rem;">
              <span class="ae-math-code">Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)</span>
              <button type="button" class="ae-copy-btn" data-copy-text="Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)" data-copy-label="Copied Single-Domain formula">Copy Formula</button>
            </div>
            <p class="ae-card-body">
              Calculated before every single-domain rated contest, duel, or Shadow Bot match across #01 Number Theory, #02 Algebra, #03 Geometry, and #04 Combinatorics &amp; Permutation.
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">MIXED ARENA (#05 MIXED MATHEMATICAL OLYMPIAD)</div>
            <h3 class="ae-card-title">Mixed Olympiad Expectation Function</h3>
            <div class="ae-math-box" style="border-color:rgba(245,158,11,0.3); font-size:0.84rem; color:#fcd34d;">
              <span class="ae-math-code">Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)</span>
              <button type="button" class="ae-copy-btn" data-copy-text="Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)" data-copy-label="Copied Mixed Olympiad formula">Copy Formula</button>
            </div>
            <p class="ae-card-body">
              Calculated before every #05 Mixed Mathematical Olympiad simulation, incorporating Championship ELO alongside Overall All-Rounder ELO and Last 6 Contests Form.
            </p>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">PROVISIONAL CALIBRATION VOLATILITY</div>
            <div class="ae-stat-value text-amber">First 5–6 Contests</div>
            <h3 class="ae-card-title">Rapid Convergence to True Skill</h3>
            <p class="ae-card-body">
              High provisional calibration volatility applies during a solver's first 5–6 rated contests to rapidly converge to true skill.
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">SEGMENT RATING CAPS (GENERAL MODE &amp; EXPERT MODE INDEPENDENTLY)</div>
            <h3 class="ae-card-title">Automatic Segment Promotion</h3>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:0.86rem;">
              ${SEGMENT_RATING_CAPS.map(
                (s) => `
                <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(148,163,184,0.12); padding-bottom:6px;">
                  <strong style="color:#f8fafc;">${s.name}</strong>
                  <span class="font-mono text-cyan tabular-nums">${s.capLabel}</span>
                </div>
              `,
              ).join('')}
            </div>
            <p class="ae-card-body" style="margin-top:4px;">
              Applies independently to both General Mode and Expert Mode. Exceeding a segment's cap automatically promotes the solver to the next higher segment starting from the very next contest.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;

  const arenaSelect = document.getElementById('sim-arena-select');
  const genRange = document.getElementById('sim-gen-range');
  const genNum = document.getElementById('sim-gen-num');
  const expRange = document.getElementById('sim-exp-range');
  const expNum = document.getElementById('sim-exp-num');
  const resetBtn = document.getElementById('sim-reset-btn');

  function formatSegmentText(seg, elo) {
    if (!seg.nextSegment) {
      return `${seg.name} (${seg.capLabel})`;
    }
    const needed = seg.nextThreshold - elo;
    return `${seg.name} (${seg.capLabel}) · +${needed} to ${seg.nextSegment}`;
  }

  function updateSimulator() {
    const selectedKey = arenaSelect?.value || 'number-theory';
    const domain = CORE_FIVE_DOMAINS.find((d) => d.key === selectedKey) || CORE_FIVE_DOMAINS[0];

    const gen = Math.max(0, Number(genNum?.value ?? 200));
    const exp = Math.max(0, Number(expNum?.value ?? 0));
    const arenaAvg = computeArenaAverage(gen, exp);

    const genSeg = resolveDivision(gen, SEGMENT_RATING_CAPS);
    const expSeg = resolveDivision(exp, SEGMENT_RATING_CAPS);

    document.getElementById('sim-gen-label').textContent = `General ELO (Track ${domain.generalTrackNum} · Default 200)`;
    document.getElementById('sim-exp-label').textContent = `Expert ELO (Track ${domain.expertTrackNum} · Default 0)`;
    document.getElementById('sim-gen-badge').textContent = genSeg.name;
    document.getElementById('sim-exp-badge').textContent = expSeg.name;

    document.getElementById('sim-out-header').textContent =
      `TRACK ${domain.arenaTrackNum} · #${domain.num} ${domain.name.toUpperCase()} ARENA ELO`;
    document.getElementById('sim-out-arena').textContent = arenaAvg.toFixed(1);
    document.getElementById('sim-out-equation').textContent =
      `(${gen} + ${exp}) / 2 = ${arenaAvg.toFixed(1)}`;
    document.getElementById('sim-track-map').textContent =
      `General ${domain.generalTrackNum} · Expert ${domain.expertTrackNum} · Arena ${domain.arenaTrackNum}`;
    document.getElementById('sim-gen-segment').textContent = formatSegmentText(genSeg, gen);
    document.getElementById('sim-exp-segment').textContent = formatSegmentText(expSeg, exp);
  }

  genRange?.addEventListener('input', () => {
    if (genNum) genNum.value = genRange.value;
    updateSimulator();
  });

  genNum?.addEventListener('input', () => {
    const val = Math.max(0, Number(genNum.value || 0));
    if (genRange) genRange.value = String(Math.min(3200, val));
    updateSimulator();
  });

  expRange?.addEventListener('input', () => {
    if (expNum) expNum.value = expRange.value;
    updateSimulator();
  });

  expNum?.addEventListener('input', () => {
    const val = Math.max(0, Number(expNum.value || 0));
    if (expRange) expRange.value = String(Math.min(3200, val));
    updateSimulator();
  });

  arenaSelect?.addEventListener('change', updateSimulator);

  resetBtn?.addEventListener('click', () => {
    if (genRange) genRange.value = '200';
    if (genNum) genNum.value = '200';
    if (expRange) expRange.value = '0';
    if (expNum) expNum.value = '0';
    updateSimulator();
  });

  updateSimulator();
}
