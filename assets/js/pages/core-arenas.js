import { initLayout } from '../core/layout.js';
import {
  TWENTY_ELO_TRACKS,
  SHADOW_BOTS,
  DYNAMIC_EXPECTATION_MODELS,
  computeArenaAverage,
  computeExpectedScore,
} from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  const coreTracks = TWENTY_ELO_TRACKS.filter((t) => t.id <= 15);

  app.innerHTML = `
    <div class="ae-container">
      <section class="ae-section ae-section-cyan">
        <div class="ae-kicker">ROUTE 02 · CORE 15 ARENA ELOS</div>
        <h1 class="ae-h1">Core 15 Arena ELOs &amp; 12 Shadow Bots</h1>
        <p class="ae-lead">
          Tracks #01–#05 (General, seeded at 200), Tracks #06–#10 (Expert, seeded at 0), and Tracks #11–#15 (Arena Averages = 0.5 × General + 0.5 × Expert, seeded at 100) across Algebra, Combinatorics, Geometry, Number Theory, and Mixed Arena.
        </p>
        <div class="ae-btn-row">
          <a href="../" class="ae-btn ae-btn-ghost">← Back to Hub</a>
          <a href="../all-rounder/" class="ae-btn ae-btn-primary">All-Rounder Composite →</a>
        </div>
      </section>

      <section id="arena-avg-lab" class="ae-section ae-section-violet">
        <h2 class="ae-h2">
          Arena Average &amp; Dynamic Expectation Calculator
          <a href="#arena-avg-lab" class="ae-h2-anchor" aria-label="Anchor to Arena Calculator">#</a>
        </h2>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ca-gen">General Track ELO (Seed 200)</label>
                <span id="ca-gen-val" class="font-mono text-cyan tabular-nums">320</span>
              </div>
              <input id="ca-gen" type="range" min="0" max="1500" step="10" value="320" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ca-exp">Expert Track ELO (Seed 0)</label>
                <span id="ca-exp-val" class="font-mono text-violet tabular-nums">180</span>
              </div>
              <input id="ca-exp" type="range" min="0" max="1500" step="10" value="180" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ca-opp">Opponent / Shadow Bot Target ELO</label>
                <span id="ca-opp-val" class="font-mono text-amber tabular-nums">450</span>
              </div>
              <input id="ca-opp" type="range" min="100" max="3200" step="10" value="450" class="ae-range" />
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">COMPUTED ARENA AVERAGE (TRACK #11–#15)</div>
            <div class="ae-stat-value" id="ca-avg-out">250.0</div>
            <p class="ae-card-body">Formula: 0.5 × General + 0.5 × Expert</p>
            <div class="ae-meta-line font-mono" style="border-top:1px solid rgba(148,163,184,0.16); padding-top:12px;">
              <span>Win Expectancy E_A vs Bot: <strong id="ca-ea-out" class="text-emerald">24.0%</strong></span>
            </div>
            <p class="ae-card-body" style="font-size:0.82rem; color:#94a3b8;">
              ${DYNAMIC_EXPECTATION_MODELS[0].formula}
            </p>
          </div>
        </div>
      </section>

      <section id="core-15-table" class="ae-section ae-section-emerald">
        <h2 class="ae-h2">
          Tracks #01–#15 Specification Ledger
          <a href="#core-15-table" class="ae-h2-anchor" aria-label="Anchor to Core 15 Table">#</a>
        </h2>
        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Category</th>
                <th>Track Name</th>
                <th>Domain</th>
                <th class="ae-num">Seed</th>
                <th>Formula</th>
              </tr>
            </thead>
            <tbody>
              ${coreTracks
                .map(
                  (t) => `
                <tr>
                  <td class="font-mono text-cyan">${t.code}</td>
                  <td>${t.category}</td>
                  <td><strong style="color:#fff;">${t.name}</strong></td>
                  <td>${t.domain}</td>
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

      <section id="shadow-bots" class="ae-section ae-section-amber">
        <h2 class="ae-h2">
          12 Calibration Shadow Bot Personas
          <a href="#shadow-bots" class="ae-h2-anchor" aria-label="Anchor to Shadow Bots">#</a>
        </h2>
        <div class="ae-filter-bar" id="bot-filter">
          <button type="button" class="ae-filter-tab active" data-domain="All">All 12 Bots</button>
          <button type="button" class="ae-filter-tab" data-domain="Algebra">Algebra</button>
          <button type="button" class="ae-filter-tab" data-domain="Combinatorics">Combinatorics</button>
          <button type="button" class="ae-filter-tab" data-domain="Geometry">Geometry</button>
          <button type="button" class="ae-filter-tab" data-domain="Number Theory">Number Theory</button>
          <button type="button" class="ae-filter-tab" data-domain="Mixed Arena">Mixed Arena</button>
        </div>
        <div class="ae-grid-2x2" id="bot-grid"></div>
      </section>
    </div>
  `;

  const genEl = document.getElementById('ca-gen');
  const expEl = document.getElementById('ca-exp');
  const oppEl = document.getElementById('ca-opp');

  function updateArenaCalc() {
    const gen = Number(genEl?.value || 320);
    const exp = Number(expEl?.value || 180);
    const opp = Number(oppEl?.value || 450);
    const avg = computeArenaAverage(gen, exp);
    const ea = computeExpectedScore(avg, opp);
    document.getElementById('ca-gen-val').textContent = String(gen);
    document.getElementById('ca-exp-val').textContent = String(exp);
    document.getElementById('ca-opp-val').textContent = String(opp);
    document.getElementById('ca-avg-out').textContent = avg.toFixed(1);
    document.getElementById('ca-ea-out').textContent = `${(ea * 100).toFixed(1)}%`;
  }

  genEl?.addEventListener('input', updateArenaCalc);
  expEl?.addEventListener('input', updateArenaCalc);
  oppEl?.addEventListener('input', updateArenaCalc);
  updateArenaCalc();

  const botGrid = document.getElementById('bot-grid');
  function renderBots(domain) {
    if (!botGrid) return;
    const items = domain === 'All' ? SHADOW_BOTS : SHADOW_BOTS.filter((b) => b.domain === domain);
    botGrid.innerHTML = items
      .map(
        (b) => `
      <div class="ae-card">
        <div class="ae-meta-line font-mono">
          <span class="text-amber">BOT #${String(b.id).padStart(2, '0')}</span>
          <span>·</span>
          <span>${b.domain}</span>
          <span>·</span>
          <span>σ=${b.volatility}</span>
        </div>
        <h3 class="ae-card-title">${b.handle} — ${b.archetype}</h3>
        <div class="ae-stat-value text-cyan" style="font-size:1.35rem;">${b.targetElo} ELO</div>
        <p class="ae-card-body">${b.purpose}</p>
      </div>
    `,
      )
      .join('');
  }

  renderBots('All');
  document.querySelectorAll('#bot-filter .ae-filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#bot-filter .ae-filter-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderBots(btn.getAttribute('data-domain') || 'All');
    });
  });
}
