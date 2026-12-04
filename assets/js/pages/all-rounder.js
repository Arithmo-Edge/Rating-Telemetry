import { initLayout } from '../core/layout.js';
import { computeAllRounderComposite } from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

const ARENA_INPUTS = [
  { id: 'ar-nt', label: '#01 Number Theory Arena ELO', track: 'Track #11', defaultVal: 100 },
  { id: 'ar-alg', label: '#02 Algebra Arena ELO', track: 'Track #12', defaultVal: 100 },
  { id: 'ar-geo', label: '#03 Geometry Arena ELO', track: 'Track #13', defaultVal: 100 },
  { id: 'ar-cmb', label: '#04 Combinatorics Arena ELO', track: 'Track #14', defaultVal: 100 },
  { id: 'ar-mix', label: '#05 Mixed Olympiad Arena ELO', track: 'Track #15', defaultVal: 100 },
];

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <!-- 1. HERO & TELEMETRY OVERVIEW -->
      <section id="all-rounder-hero" class="ae-section ae-section-cyan">
        <div class="ae-kicker">ROUTE 03 · TRACK #16 · GLOBAL UNIFIED SOLVER INDEX</div>
        <h1 class="ae-h1">03. Overall All-Rounder ELO &amp; World Cup (Track #16)</h1>
        <p class="ae-lead">
          Global unified solver index aggregating all 5 Domain Arenas, Championship performance, and Academy merit.
        </p>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">INITIALIZATION VALUE</div>
            <div class="ae-stat-value text-cyan">500</div>
            <p class="ae-card-body">
              Computed at initialization as <span class="font-mono text-cyan">5 × 100 + 0 + 0 = 500</span> across the 5 starting Arena ELOs, initial Championship ELO (0), and Member Academy ELO (0).
            </p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">CROSS-TRACK WEIGHTS</div>
            <div class="ae-stat-value text-violet">0.35 · 0.50</div>
            <p class="ae-card-body">
              Combines 100% of all 5 Domain Arena ELOs with <span class="font-mono text-amber">0.35 × Championship ELO</span> (Track #17) and <span class="font-mono text-emerald">0.50 × Member Academy ELO</span> (Track #20).
            </p>
          </div>
        </div>
        <div class="ae-btn-row">
          <a href="#all-rounder-calculator" class="ae-btn ae-btn-primary">Open All-Rounder Calculator</a>
          <a href="../" class="ae-btn ae-btn-ghost">← 01. Home</a>
          <a href="../championship-elo/" class="ae-btn ae-btn-secondary">04. Championship &amp; 500-Seed →</a>
        </div>
      </section>

      <!-- 2. CANONICAL MASTER FORMULA & INTERACTIVE CALCULATOR -->
      <section id="all-rounder-calculator" class="ae-section ae-section-violet">
        <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:14px;">
          <div>
            <h2 class="ae-h2">
              Canonical Master Formula &amp; All-Rounder Telemetry Calculator
              <a href="#all-rounder-calculator" class="ae-h2-anchor" aria-label="Anchor to Master Formula">#</a>
            </h2>
            <p class="ae-lead" style="margin-top:8px;">
              Adjust the 5 Domain Arena ELOs, Championship ELO, Member Academy ELO, and consecutive clean match streak to evaluate live Overall All-Rounder ELO and Forge/World Cup status.
            </p>
          </div>
          <button type="button" id="ar-reset-btn" class="ae-filter-tab">Reset Initial State (500)</button>
        </div>

        <div class="ae-math-box">
          <span class="ae-math-code">Overall All-Rounder ELO = Σ (i=1 to 5) [Arena ELO<sub>i</sub>] + (0.35 × Championship ELO) + (0.50 × Member Academy ELO)</span>
          <button type="button" class="ae-copy-btn" data-copy-text="Overall All-Rounder ELO = Sum(i=1 to 5)[Arena ELO_i] + (0.35 * Championship ELO) + (0.50 * Member Academy ELO)" data-copy-label="Copied All-Rounder formula">Copy Formula</button>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">LIVE OUTPUT · TRACK #16</div>
            <div class="ae-stat-value text-cyan" id="ar-total-out">500.0</div>
            <div class="font-mono" id="ar-equation-out" style="padding:10px 12px; border-radius:8px; background:rgba(5,8,20,0.85); border:1px solid rgba(139,92,246,0.28); font-size:0.82rem; color:#cbd5e1;">
              500.0 + (0.35 × 0 = 0.0) + (0.50 × 0 = 0.0) = 500.0
            </div>
            <div class="ae-meta-line font-mono" id="ar-breakdown-out">
              5 Arenas Sum: 500.0 · 0.35 × Champ: +0.0 · 0.50 × Academy: +0.0
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">PORTAL #10 (ARITHMO FORGE) &amp; WORLD CUP STATUS</div>
            <div class="ae-stat-value text-amber" id="ar-forge-status">Locked</div>
            <p class="ae-card-body" id="ar-forge-detail">
              Requires 1500+ Overall All-Rounder ELO AND 6 consecutive clean matches.
            </p>
            <div class="ae-meta-line font-mono" id="ar-wc-status" style="border-top:1px solid rgba(148,163,184,0.16); padding-top:10px;">
              Annual World Cup: Top 128 on the Overall All-Rounder ELO leaderboard qualify directly.
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          ${ARENA_INPUTS.map(
            (item) => `
            <div class="ae-card">
              <div class="ae-control-row">
                <div class="ae-control-head">
                  <label for="${item.id}-num"><strong>${item.label}</strong></label>
                  <span class="font-mono text-cyan" style="font-size:0.78rem;">${item.track}</span>
                </div>
                <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                  <input id="${item.id}-range" type="range" min="0" max="2500" step="10" value="${item.defaultVal}" class="ae-range" />
                  <input id="${item.id}-num" type="number" min="0" max="5000" step="1" value="${item.defaultVal}" class="ae-input font-mono tabular-nums" aria-label="${item.label} numeric input" />
                </div>
              </div>
            </div>
          `,
          ).join('')}

          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ar-champ-num"><strong>Championship ELO (Track #17 · × 0.35)</strong></label>
                <span id="ar-champ-contrib" class="font-mono text-amber tabular-nums">+0.0</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ar-champ-range" type="range" min="0" max="2000" step="10" value="0" class="ae-range" />
                <input id="ar-champ-num" type="number" min="0" max="5000" step="1" value="0" class="ae-input font-mono tabular-nums" aria-label="Championship ELO numeric input" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ar-acad-num"><strong>Member Academy ELO (Track #20 · × 0.50)</strong></label>
                <span id="ar-acad-contrib" class="font-mono text-emerald tabular-nums">+0.0</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ar-acad-range" type="range" min="0" max="2000" step="10" value="0" class="ae-range" />
                <input id="ar-acad-num" type="number" min="0" max="5000" step="1" value="0" class="ae-input font-mono tabular-nums" aria-label="Member Academy ELO numeric input" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ar-clean-num"><strong>Consecutive Clean Matches (Forge Gate: 6)</strong></label>
                <span id="ar-clean-badge" class="font-mono text-amber tabular-nums">0 / 6</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ar-clean-range" type="range" min="0" max="12" step="1" value="0" class="ae-range" />
                <input id="ar-clean-num" type="number" min="0" max="100" step="1" value="0" class="ae-input font-mono tabular-nums" aria-label="Consecutive clean matches input" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. SYSTEM MILESTONES & ANNUAL WORLD CUP QUALIFICATION -->
      <section id="world-cup-milestones" class="ae-section ae-section-emerald">
        <h2 class="ae-h2">
          System Milestones &amp; Annual World Cup Qualification
          <a href="#world-cup-milestones" class="ae-h2-anchor" aria-label="Anchor to Milestones">#</a>
        </h2>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">PORTAL #10 (ARITHMO FORGE) AUTHORING GATE</div>
            <div class="ae-stat-value text-emerald">1500+ ELO · 6 Clean</div>
            <h3 class="ae-card-title">Original Problem Authoring Unlock</h3>
            <p class="ae-card-body">
              Reaching 1500+ Overall All-Rounder ELO combined with 6 consecutive clean matches unlocks the ability to submit original problems to Arithmo Forge (Portal #10).
            </p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">ANNUAL WORLD CUP QUALIFICATION</div>
            <div class="ae-stat-value text-cyan">Top 128 Solvers</div>
            <h3 class="ae-card-title">Direct Leaderboard Qualification &amp; Track #16 Feed</h3>
            <p class="ae-card-body">
              At the end of the competitive year, the Top 128 solvers on the Overall All-Rounder ELO leaderboard qualify directly for the Annual World Cup. Every round played in the Annual World Cup feeds ELO directly into Track #16 (Overall All-Rounder ELO).
            </p>
          </div>
        </div>
      </section>
    </div>
  `;

  function bindPair(prefix, onUpdate) {
    const range = document.getElementById(`${prefix}-range`);
    const num = document.getElementById(`${prefix}-num`);
    range?.addEventListener('input', () => {
      if (num) num.value = range.value;
      onUpdate();
    });
    num?.addEventListener('input', () => {
      const val = Math.max(0, Number(num.value || 0));
      if (range) range.value = String(Math.min(Number(range.max), val));
      onUpdate();
    });
    return { range, num };
  }

  function updateCalculator() {
    const arenaValues = ARENA_INPUTS.map((item) =>
      Math.max(0, Number(document.getElementById(`${item.id}-num`)?.value ?? item.defaultVal)),
    );
    const champ = Math.max(0, Number(document.getElementById('ar-champ-num')?.value ?? 0));
    const acad = Math.max(0, Number(document.getElementById('ar-acad-num')?.value ?? 0));
    const cleanMatches = Math.max(0, Number(document.getElementById('ar-clean-num')?.value ?? 0));

    const res = computeAllRounderComposite({
      arenaAverages: arenaValues,
      championshipElo: champ,
      memberAcademyElo: acad,
      cleanMatches,
    });

    document.getElementById('ar-total-out').textContent = res.overallAllRounder.toFixed(1);
    document.getElementById('ar-equation-out').textContent =
      `${res.arenaSum.toFixed(1)} + (0.35 × ${champ} = ${res.champContrib.toFixed(1)}) + (0.50 × ${acad} = ${res.academyContrib.toFixed(1)}) = ${res.overallAllRounder.toFixed(1)}`;
    document.getElementById('ar-breakdown-out').textContent =
      `5 Arenas Sum: ${res.arenaSum.toFixed(1)} · 0.35 × Champ: +${res.champContrib.toFixed(1)} · 0.50 × Academy: +${res.academyContrib.toFixed(1)}`;

    document.getElementById('ar-champ-contrib').textContent = `+${res.champContrib.toFixed(1)}`;
    document.getElementById('ar-acad-contrib').textContent = `+${res.academyContrib.toFixed(1)}`;
    document.getElementById('ar-clean-badge').textContent = `${cleanMatches} / 6`;

    const forgeStatus = document.getElementById('ar-forge-status');
    const forgeDetail = document.getElementById('ar-forge-detail');
    const wcStatus = document.getElementById('ar-wc-status');

    if (res.forgeEligible) {
      forgeStatus.textContent = 'Portal #10 Unlocked';
      forgeStatus.className = 'ae-stat-value text-emerald';
      forgeDetail.textContent =
        'Both gates satisfied: 1500+ Overall All-Rounder ELO and 6+ consecutive clean matches.';
    } else {
      forgeStatus.textContent = 'Locked';
      forgeStatus.className = 'ae-stat-value text-amber';
      const missingParts = [];
      if (!res.forgeEloMet) {
        missingParts.push(`${(1500 - res.overallAllRounder).toFixed(1)} ELO needed for 1500+`);
      }
      if (!res.forgeCleanMet) {
        missingParts.push(`${6 - cleanMatches} more consecutive clean matches needed`);
      }
      forgeDetail.textContent = `Requires: ${missingParts.join(' · ')}.`;
    }

    wcStatus.textContent =
      res.overallAllRounder >= 1500
        ? 'World Cup Status: Active contender — Top 128 on the year-end Overall All-Rounder ELO leaderboard qualify directly.'
        : 'World Cup Status: Accumulating Track #16 rating — Top 128 on the year-end Overall All-Rounder ELO leaderboard qualify directly.';
  }

  ARENA_INPUTS.forEach((item) => bindPair(item.id, updateCalculator));
  bindPair('ar-champ', updateCalculator);
  bindPair('ar-acad', updateCalculator);
  bindPair('ar-clean', updateCalculator);

  document.getElementById('ar-reset-btn')?.addEventListener('click', () => {
    ARENA_INPUTS.forEach((item) => {
      const r = document.getElementById(`${item.id}-range`);
      const n = document.getElementById(`${item.id}-num`);
      if (r) r.value = String(item.defaultVal);
      if (n) n.value = String(item.defaultVal);
    });
    ['ar-champ', 'ar-acad', 'ar-clean'].forEach((prefix) => {
      const r = document.getElementById(`${prefix}-range`);
      const n = document.getElementById(`${prefix}-num`);
      if (r) r.value = '0';
      if (n) n.value = '0';
    });
    updateCalculator();
  });

  updateCalculator();
}
