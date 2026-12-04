import { initLayout } from '../core/layout.js';
import { CHAMPIONSHIP_CONTESTS, computeExpectedScore } from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <section class="ae-section ae-section-amber">
        <div class="ae-kicker">ROUTE 04 · TRACK #17 CHAMPIONSHIP</div>
        <h1 class="ae-h1">Championship ELO &amp; 500-Seed Calibration</h1>
        <p class="ae-lead">
          Track #17 initializes every competitor at a calibrated 500 seed and tracks performance across Contests #1–#6. Final Championship ELO feeds 35% weight directly into Track #16 Overall All-Rounder and Mixed Arena (#05) Expectation.
        </p>
        <div class="ae-btn-row">
          <a href="../" class="ae-btn ae-btn-ghost">← Back to Hub</a>
          <a href="../academy-elo/" class="ae-btn ae-btn-primary">20th Academy ELO →</a>
        </div>
      </section>

      <section id="seed-simulator" class="ae-section ae-section-cyan">
        <h2 class="ae-h2">
          Contests #1–#6 Calibration Simulator
          <a href="#seed-simulator" class="ae-h2-anchor" aria-label="Anchor to Seed Simulator">#</a>
        </h2>
        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ch-pre">Current Championship ELO (Seed 500)</label>
                <span id="ch-pre-val" class="font-mono text-cyan tabular-nums">500</span>
              </div>
              <input id="ch-pre" type="range" min="200" max="1500" step="10" value="500" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ch-field">Contest Field Median ELO</label>
                <span id="ch-field-val" class="font-mono text-violet tabular-nums">580</span>
              </div>
              <input id="ch-field" type="range" min="200" max="1500" step="10" value="580" class="ae-range" />
            </div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ch-score">Contest Normalized Score (0.0 – 1.0)</label>
                <span id="ch-score-val" class="font-mono text-emerald tabular-nums">0.75</span>
              </div>
              <input id="ch-score" type="range" min="0" max="1" step="0.05" value="0.75" class="ae-range" />
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">POST-CONTEST TELEMETRY</div>
            <div class="ae-stat-value" id="ch-post-out">512.8</div>
            <div class="ae-meta-line font-mono" id="ch-delta-out">Δ +12.8 ELO · All-Rounder (35%): +179.5</div>
            <p class="ae-card-body">
              Calibrated with Contest #1–#6 dynamic K-attenuation (K=36 opening down to K=22 finale).
            </p>
          </div>
        </div>
      </section>

      <section id="contest-schedule" class="ae-section ae-section-violet">
        <h2 class="ae-h2">
          6-Contest Calibration Schedule
          <a href="#contest-schedule" class="ae-h2-anchor" aria-label="Anchor to Schedule">#</a>
        </h2>
        <div class="ae-grid-2x2">
          ${CHAMPIONSHIP_CONTESTS.map(
            (c) => `
            <div class="ae-card">
              <div class="ae-meta-line font-mono">
                <span class="text-amber">${c.code}</span>
                <span>·</span>
                <span>Seed ${c.seedBase}</span>
                <span>·</span>
                <span>K=${c.kWeight}</span>
              </div>
              <h3 class="ae-card-title">${c.name}</h3>
              <p class="ae-card-body">${c.description}</p>
              <div class="font-mono" style="font-size:0.78rem; color:#94a3b8;">
                Minimum Floor Threshold: ${c.floorThreshold} ELO
              </div>
            </div>
          `,
          ).join('')}
        </div>
      </section>
    </div>
  `;

  const preEl = document.getElementById('ch-pre');
  const fieldEl = document.getElementById('ch-field');
  const scoreEl = document.getElementById('ch-score');

  function updateChamp() {
    const pre = Number(preEl?.value || 500);
    const field = Number(fieldEl?.value || 580);
    const score = Number(scoreEl?.value || 0.75);
    const expected = computeExpectedScore(pre, field);
    const delta = 32 * (score - expected);
    const post = pre + delta;
    document.getElementById('ch-pre-val').textContent = String(pre);
    document.getElementById('ch-field-val').textContent = String(field);
    document.getElementById('ch-score-val').textContent = score.toFixed(2);
    document.getElementById('ch-post-out').textContent = post.toFixed(1);
    document.getElementById('ch-delta-out').textContent =
      `Δ ${delta >= 0 ? '+' : ''}${delta.toFixed(1)} ELO · All-Rounder (35%): +${(post * 0.35).toFixed(1)}`;
  }

  preEl?.addEventListener('input', updateChamp);
  fieldEl?.addEventListener('input', updateChamp);
  scoreEl?.addEventListener('input', updateChamp);
  updateChamp();
}
