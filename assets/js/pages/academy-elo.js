import { initLayout } from '../core/layout.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <section class="ae-section ae-section-cyan">
        <div class="ae-kicker">ROUTE 05 · TRACK #20 DUAL-LAYER ACADEMY</div>
        <h1 class="ae-h1">20th Academy ELO (Group + Member)</h1>
        <p class="ae-lead">
          Track #20 separates collective cohort resilience (Group Academy ELO) from individual scholar mastery (Member Academy ELO). Member Academy ELO contributes a direct 50% weight into Track #16 Overall All-Rounder.
        </p>
        <div class="ae-btn-row">
          <a href="../" class="ae-btn ae-btn-ghost">← Back to Hub</a>
          <a href="../merit-elo/" class="ae-btn ae-btn-primary">Contribution, HQ &amp; Anti-Farm →</a>
        </div>
      </section>

      <section id="dual-layer-sim" class="ae-section ae-section-emerald">
        <h2 class="ae-h2">
          Dual-Layer Academy Telemetry Simulator
          <a href="#dual-layer-sim" class="ae-h2-anchor" aria-label="Anchor to Dual-Layer Simulator">#</a>
        </h2>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-group">Group Academy ELO (Cohort Standing)</label>
                <span id="ac-group-val" class="font-mono text-violet tabular-nums">640</span>
              </div>
              <input id="ac-group" type="range" min="0" max="1500" step="10" value="640" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-member">Member Academy ELO (Individual Track)</label>
                <span id="ac-member-val" class="font-mono text-cyan tabular-nums">480</span>
              </div>
              <input id="ac-member" type="range" min="0" max="1500" step="10" value="480" class="ae-range" />
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">ALL-ROUNDER CONTRIBUTION (50% MEMBER)</div>
            <div class="ae-stat-value text-emerald" id="ac-contrib-out">+240.0</div>
            <div class="ae-meta-line font-mono" id="ac-sync-ratio">
              Cohort Synergy Index: 0.75 · Combined Dual Score: 560.0
            </div>
            <p class="ae-card-body">
              Group Academy ELO benchmarks institutional curriculum velocity while Member Academy ELO rewards individual proof completion without passive free-riding.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;

  const groupEl = document.getElementById('ac-group');
  const memberEl = document.getElementById('ac-member');

  function updateAcademy() {
    const group = Number(groupEl?.value || 640);
    const member = Number(memberEl?.value || 480);
    const contrib = member * 0.5;
    const synergy = group > 0 ? member / group : 0;
    const combined = (group + member) / 2;
    document.getElementById('ac-group-val').textContent = String(group);
    document.getElementById('ac-member-val').textContent = String(member);
    document.getElementById('ac-contrib-out').textContent = `+${contrib.toFixed(1)}`;
    document.getElementById('ac-sync-ratio').textContent =
      `Cohort Synergy Index: ${synergy.toFixed(2)} · Combined Dual Score: ${combined.toFixed(1)}`;
  }

  groupEl?.addEventListener('input', updateAcademy);
  memberEl?.addEventListener('input', updateAcademy);
  updateAcademy();
}
