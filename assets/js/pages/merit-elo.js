import { initLayout } from '../core/layout.js';
import {
  CONTRIBUTION_MILESTONES,
  HQ_MERIT_LADDER,
  computeAntiFarmGuard,
} from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <section class="ae-section ae-section-emerald">
        <div class="ae-kicker">ROUTE 06 · TRACKS #18, #19 &amp; ANTI-FARM SHIELD</div>
        <h1 class="ae-h1">Contribution, HQ Merit &amp; Anti-Farm Guard</h1>
        <p class="ae-lead">
          Track #18 (Contribution ELO) awards +50, +100, +250, and +500 progressive wallet milestones. Track #19 (HQ ELO) starts at 100 across a 5-tier editorial merit ladder. Both are protected by the Anti-Farming Floor Shield.
        </p>
        <div class="ae-btn-row">
          <a href="../" class="ae-btn ae-btn-ghost">← Back to Hub</a>
          <a href="../core-arenas/" class="ae-btn ae-btn-primary">Core 15 Arenas →</a>
        </div>
      </section>

      <section id="contribution-wallet" class="ae-section ae-section-cyan">
        <h2 class="ae-h2">
          Track #18 · Contribution Progressive Wallet Milestones
          <a href="#contribution-wallet" class="ae-h2-anchor" aria-label="Anchor to Contribution Wallet">#</a>
        </h2>
        <div class="ae-grid-2x2">
          ${CONTRIBUTION_MILESTONES.map(
            (m) => `
            <div class="ae-card">
              <div class="ae-kicker">${m.tier}</div>
              <div class="ae-stat-value text-emerald">${m.delta} ELO</div>
              <h3 class="ae-card-title">${m.label}</h3>
              <p class="ae-card-body">${m.requirement}</p>
            </div>
          `,
          ).join('')}
        </div>
      </section>

      <section id="hq-ladder" class="ae-section ae-section-violet">
        <h2 class="ae-h2">
          Track #19 · HQ ELO 5-Tier Merit Ladder (Start: 100)
          <a href="#hq-ladder" class="ae-h2-anchor" aria-label="Anchor to HQ Ladder">#</a>
        </h2>
        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Tier</th>
                <th>Range</th>
                <th class="ae-num">Multiplier</th>
                <th>Verification Criteria</th>
              </tr>
            </thead>
            <tbody>
              ${HQ_MERIT_LADDER.map(
                (t) => `
                <tr>
                  <td><strong style="color:#fff;">${t.title}</strong></td>
                  <td class="font-mono text-cyan">${t.range}</td>
                  <td class="ae-num text-emerald">${t.multiplier}</td>
                  <td>${t.criteria}</td>
                </tr>
              `,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section id="anti-farm-shield" class="ae-section ae-section-amber">
        <h2 class="ae-h2">
          Live Anti-Farm Floor Verification Simulator
          <a href="#anti-farm-shield" class="ae-h2-anchor" aria-label="Anchor to Anti-Farm Shield">#</a>
        </h2>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="af-host">Host Live ELO</label>
                <span id="af-host-val" class="font-mono text-cyan tabular-nums">1850</span>
              </div>
              <input id="af-host" type="range" min="400" max="3200" step="20" value="1850" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="af-prob">Problem / Room ELO</label>
                <span id="af-prob-val" class="font-mono text-amber tabular-nums">1580</span>
              </div>
              <input id="af-prob" type="range" min="400" max="3200" step="20" value="1580" class="ae-range" />
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">FLOOR CHECK VERDICT</div>
            <div class="ae-stat-value text-amber" id="af-status">Anti-Farm Clamped</div>
            <div class="ae-meta-line font-mono" id="af-detail">
              Gap: -270 ELO (Floor -200) · Applied Δ: 0.00
            </div>
            <p class="ae-card-body">
              Prevents high-rated accounts from harvesting ELO on problems rated more than 200 points below their live host ELO.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;

  const hostEl = document.getElementById('af-host');
  const probEl = document.getElementById('af-prob');

  function updateAntiFarm() {
    const hostElo = Number(hostEl?.value || 1850);
    const problemElo = Number(probEl?.value || 1580);
    const check = computeAntiFarmGuard({ hostElo, problemElo, rawDelta: 14.5 });

    document.getElementById('af-host-val').textContent = String(hostElo);
    document.getElementById('af-prob-val').textContent = String(problemElo);
    const statusEl = document.getElementById('af-status');
    if (statusEl) {
      statusEl.textContent = check.status;
      statusEl.className = `ae-stat-value ${check.clamped ? 'text-amber' : 'text-emerald'}`;
    }
    document.getElementById('af-detail').textContent =
      `Gap: ${check.gap >= 0 ? '+' : ''}${check.gap} ELO (Floor ${check.minAllowedGap}) · Applied Δ: +${check.finalDelta.toFixed(2)}`;
  }

  hostEl?.addEventListener('input', updateAntiFarm);
  probEl?.addEventListener('input', updateAntiFarm);
  updateAntiFarm();
}
