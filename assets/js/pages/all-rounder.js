import { initLayout } from '../core/layout.js';
import { computeAllRounderComposite } from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <section class="ae-section ae-section-cyan">
        <div class="ae-kicker">ROUTE 03 · TRACK #16 COMPOSITE</div>
        <h1 class="ae-h1">Overall All-Rounder &amp; Top 128 World Cup</h1>
        <p class="ae-lead">
          Track #16 aggregates the 5 Arena Averages (Tracks #11–#15) plus 35% of Championship ELO (Track #17) and 50% of Member Academy ELO (Track #20) to determine 1500+ Forge eligibility and Top 128 World Cup seeding.
        </p>
        <div class="ae-btn-row">
          <a href="../" class="ae-btn ae-btn-ghost">← Back to Hub</a>
          <a href="../championship-elo/" class="ae-btn ae-btn-primary">Championship 500-Seed →</a>
        </div>
      </section>

      <section id="composite-workbench" class="ae-section ae-section-violet">
        <h2 class="ae-h2">
          All-Rounder Weighting Workbench
          <a href="#composite-workbench" class="ae-h2-anchor" aria-label="Anchor to Workbench">#</a>
        </h2>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ar-sum">Sum of 5 Arena Averages (#11–#15)</label>
                <span id="ar-sum-val" class="font-mono text-cyan tabular-nums">1250</span>
              </div>
              <input id="ar-sum" type="range" min="500" max="5000" step="25" value="1250" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ar-champ">Championship ELO (#17 · 35% weight)</label>
                <span id="ar-champ-val" class="font-mono text-amber tabular-nums">620</span>
              </div>
              <input id="ar-champ" type="range" min="0" max="1500" step="10" value="620" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ar-acad">Member Academy ELO (#20 · 50% weight)</label>
                <span id="ar-acad-val" class="font-mono text-emerald tabular-nums">420</span>
              </div>
              <input id="ar-acad" type="range" min="0" max="1500" step="10" value="420" class="ae-range" />
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">OVERALL ALL-ROUNDER ELO</div>
            <div class="ae-stat-value" id="ar-total-out">1677.0</div>
            <div class="ae-meta-line font-mono" id="ar-breakdown">
              5 Arenas: 1250.0 · 35% Champ: +217.0 · 50% Academy: +210.0
            </div>
            <p class="ae-card-body" id="ar-status-text"></p>
          </div>
        </div>
      </section>

      <section id="world-cup-tiers" class="ae-section ae-section-emerald">
        <h2 class="ae-h2">
          World Cup &amp; Forge Qualification Thresholds
          <a href="#world-cup-tiers" class="ae-h2-anchor" aria-label="Anchor to Thresholds">#</a>
        </h2>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">GATE 01 · FORGE STUDIO ACCESS</div>
            <h3 class="ae-card-title">1500+ All-Rounder Threshold</h3>
            <p class="ae-card-body">Unlocks custom problem synthesis, peer proof verification queues, and SymPy adversarial testing sandboxes.</p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">GATE 02 · WORLD CUP BRACKET</div>
            <h3 class="ae-card-title">Top 128 Seed Cutoff (2250+)</h3>
            <p class="ae-card-body">Qualifies competitors into the seasonal Top 128 Olympiad Edge elimination bracket with seeded tiebreaks.</p>
          </div>
        </div>
      </section>
    </div>
  `;

  const sumEl = document.getElementById('ar-sum');
  const champEl = document.getElementById('ar-champ');
  const acadEl = document.getElementById('ar-acad');

  function update() {
    const sum = Number(sumEl?.value || 1250);
    const champ = Number(champEl?.value || 620);
    const acad = Number(acadEl?.value || 420);
    const res = computeAllRounderComposite({
      arenaAverages: [sum / 5, sum / 5, sum / 5, sum / 5, sum / 5],
      championshipElo: champ,
      memberAcademyElo: acad,
    });
    document.getElementById('ar-sum-val').textContent = String(sum);
    document.getElementById('ar-champ-val').textContent = String(champ);
    document.getElementById('ar-acad-val').textContent = String(acad);
    document.getElementById('ar-total-out').textContent = res.overallAllRounder.toFixed(1);
    document.getElementById('ar-breakdown').textContent =
      `5 Arenas: ${res.arenaSum.toFixed(1)} · 35% Champ: +${res.champContrib.toFixed(1)} · 50% Academy: +${res.academyContrib.toFixed(1)}`;
    document.getElementById('ar-status-text').textContent = res.worldCupReady
      ? 'Status: 1500+ Forge Unlocked & Top 128 World Cup Qualified.'
      : res.forgeEligible
        ? `Status: 1500+ Forge Unlocked (${(2250 - res.overallAllRounder).toFixed(1)} ELO to Top 128 World Cup).`
        : `Status: Building toward 1500+ Forge gate (${(1500 - res.overallAllRounder).toFixed(1)} ELO remaining).`;
  }

  sumEl?.addEventListener('input', update);
  champEl?.addEventListener('input', update);
  acadEl?.addEventListener('input', update);
  update();
}
