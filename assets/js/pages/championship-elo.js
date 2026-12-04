import { initLayout } from '../core/layout.js';
import { CHAMPIONSHIP_CALIBRATION_CURVE } from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <!-- 1. HERO & TELEMETRY OVERVIEW -->
      <section id="champ-hero" class="ae-section ae-section-amber">
        <div class="ae-kicker">ROUTE 04 · TRACK #17 · FLAGSHIP TOURNAMENT TELEMETRY</div>
        <h1 class="ae-h1">04. Championship ELO &amp; 500-Seed Calibration (Track #17)</h1>
        <p class="ae-lead">
          High-stakes flagship tournament telemetry for Saturday National/Seasonal Championships and periodic Sunday Mega Contests.
        </p>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">COVERED FLAGSHIP EVENTS</div>
            <h3 class="ae-card-title">National Championships &amp; Sunday Mega Contests</h3>
            <p class="ae-card-body">
              Governs Saturday National &amp; Seasonal Championships (such as the <strong style="color:#f8fafc;">21–22 December BdMO Warm-Up Championship</strong>) and periodic Sunday Mega Contests (such as <strong style="color:#f8fafc;">The Infinite Gauntlet</strong>).
            </p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">ALL-ROUNDER CROSS-FEED</div>
            <div class="ae-stat-value text-amber">35% Weight</div>
            <p class="ae-card-body">
              Exactly <span class="font-mono text-amber">35% (0.35 × Championship ELO)</span> feeds directly into <a href="../all-rounder/" class="text-cyan" style="text-decoration:underline;">Track #16 (Overall All-Rounder ELO)</a>.
            </p>
          </div>
        </div>

        <div class="ae-btn-row">
          <a href="#calibration-curve" class="ae-btn ae-btn-primary">Inspect 500-Seed Calibration Curve</a>
          <a href="../all-rounder/" class="ae-btn ae-btn-secondary">← 03. All-Rounder &amp; World Cup</a>
          <a href="../" class="ae-btn ae-btn-ghost">01. Home</a>
        </div>
      </section>

      <!-- 2. THE 500-SEED BACKEND CALIBRATION CURVE -->
      <section id="calibration-curve" class="ae-section ae-section-cyan">
        <h2 class="ae-h2">
          The 500-Seed Backend Calibration Curve
          <a href="#calibration-curve" class="ae-h2-anchor" aria-label="Anchor to Calibration Curve">#</a>
        </h2>
        <p class="ae-lead">
          Track #17 separates public display initialization from backend mathematical expectation across a solver's opening 6 flagship championships.
        </p>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">FRONTEND DISPLAY</div>
            <div class="ae-stat-value text-cyan">Starts at 0</div>
            <p class="ae-card-body">
              Starts visibly at <span class="font-mono text-cyan">0</span> on a solver's public profile before their first championship round.
            </p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">BACKEND CALIBRATION ENGINE</div>
            <div class="ae-stat-value text-violet">500 Invisible Seed</div>
            <p class="ae-card-body">
              Calibrates the solver across their first <span class="font-mono text-violet">6 championships</span> against an invisible <span class="font-mono text-violet">500 System Expectation Seed</span> to prevent artificial rating spikes while converging rapidly to true championship strength.
            </p>
          </div>
        </div>

        <div class="ae-card" style="border-color:rgba(0,240,255,0.28);">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <div>
              <div class="ae-kicker">CANONICAL RAMP-UP CURVE VISUALIZATION</div>
              <h3 class="ae-card-title">Consistent-Performer 6-Contest Calibration Window</h3>
            </div>
            <div class="ae-filter-bar" id="curve-step-buttons">
              ${CHAMPIONSHIP_CALIBRATION_CURVE.map(
                (pt) => `
                <button type="button" class="ae-filter-tab ${pt.step === 6 ? 'active' : ''}" data-step="${pt.step}">
                  ${pt.label}
                </button>
              `,
              ).join('')}
            </div>
          </div>

          <div id="curve-svg-host" style="width:100%; overflow:hidden;"></div>

          <div class="ae-grid-2x2" style="padding-top:10px; border-top:1px solid rgba(148,163,184,0.16);">
            <div>
              <div class="ae-kicker" id="insp-label">CONTEST #6 · FULLY CALIBRATED</div>
              <div class="ae-stat-value text-cyan" id="insp-elo">564</div>
              <p class="ae-card-body" id="insp-note"></p>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px; justify-content:center;">
              <div class="ae-meta-line font-mono">
                <span style="color:#94a3b8;">Backend Calibration Anchor:</span>
                <strong class="text-violet">500 System Expectation Seed</strong>
              </div>
              <div class="ae-meta-line font-mono">
                <span style="color:#94a3b8;">Track #16 Cross-Feed (0.35 × ELO):</span>
                <strong id="insp-feed" class="text-amber">+197.4 All-Rounder ELO</strong>
              </div>
              <div class="ae-meta-line font-mono">
                <span style="color:#94a3b8;">Calibration Phase:</span>
                <strong id="insp-phase" class="text-emerald">Fully Calibrated</strong>
              </div>
            </div>
          </div>

          <p class="ae-card-body font-mono" style="font-size:0.8rem; color:#94a3b8; border-top:1px solid rgba(148,163,184,0.12); padding-top:12px;">
            Canonical consistent-performer benchmark curve: Pre-Round: 0 → Contest #1: 118 → Contest #2: 245 → Contest #3: 362 → Contest #4: 448 → Contest #6: 564 (with Contest #5: 510 as the interpolated transition step toward full 500-seed calibration).
          </p>
        </div>

        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th class="ae-num">Frontend Display ELO</th>
                <th class="ae-num">Backend Seed</th>
                <th class="ae-num">0.35 × All-Rounder Feed</th>
                <th>Calibration Status</th>
              </tr>
            </thead>
            <tbody>
              ${CHAMPIONSHIP_CALIBRATION_CURVE.map(
                (pt) => `
                <tr>
                  <td><strong style="color:#ffffff;">${pt.label}</strong></td>
                  <td class="ae-num text-cyan">${pt.displayElo}</td>
                  <td class="ae-num text-violet">${pt.backendSeed}</td>
                  <td class="ae-num text-amber">+${(pt.displayElo * 0.35).toFixed(1)}</td>
                  <td>${pt.phase}</td>
                </tr>
              `,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;

  let selectedStep = 6;

  function renderCurveSvg() {
    const host = document.getElementById('curve-svg-host');
    if (!host) return;

    const w = 780;
    const h = 260;
    const padL = 56;
    const padR = 32;
    const padT = 26;
    const padB = 40;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxY = 640;

    const xAt = (i) => padL + (i / (CHAMPIONSHIP_CALIBRATION_CURVE.length - 1)) * plotW;
    const yAt = (val) => padT + plotH - (val / maxY) * plotH;

    const linePath = CHAMPIONSHIP_CALIBRATION_CURVE.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(pt.displayElo).toFixed(1)}`,
    ).join(' ');

    const areaPath = `${linePath} L ${xAt(CHAMPIONSHIP_CALIBRATION_CURVE.length - 1).toFixed(1)} ${yAt(0).toFixed(1)} L ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} Z`;

    const ySeed = yAt(500);
    const yGrid = [0, 150, 300, 450, 600];

    host.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; display:block;" role="img" aria-label="Canonical 500-Seed Championship Calibration Ramp-Up Curve">
        <defs>
          <linearGradient id="champCurveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#00f0ff" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#00f0ff" stop-opacity="0.0" />
          </linearGradient>
        </defs>

        ${yGrid
          .map((tick) => {
            const y = yAt(tick);
            return `
            <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
            <text x="${padL - 10}" y="${y + 4}" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">${tick}</text>
          `;
          })
          .join('')}

        <!-- Invisible 500 System Expectation Seed Reference -->
        <line x1="${padL}" y1="${ySeed}" x2="${w - padR}" y2="${ySeed}" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="6 4" />
        <text x="${w - padR}" y="${ySeed - 7}" text-anchor="end" fill="#a78bfa" font-family="JetBrains Mono, monospace" font-size="11">
          Invisible Backend Seed: 500
        </text>

        <path d="${areaPath}" fill="url(#champCurveFill)" />
        <path d="${linePath}" fill="none" stroke="#00f0ff" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" />

        ${CHAMPIONSHIP_CALIBRATION_CURVE.map((pt, i) => {
          const cx = xAt(i);
          const cy = yAt(pt.displayElo);
          const active = pt.step === selectedStep;
          return `
            <g class="curve-pt" data-step="${pt.step}" style="cursor:pointer;">
              <circle cx="${cx}" cy="${cy}" r="${active ? 6.5 : 4.5}" fill="${active ? '#f59e0b' : '#00f0ff'}" stroke="#050814" stroke-width="2" />
              <text x="${cx}" y="${cy - 12}" text-anchor="middle" fill="${active ? '#fcd34d' : '#e2e8f0'}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">
                ${pt.displayElo}
              </text>
              <text x="${cx}" y="${h - 12}" text-anchor="middle" fill="${active ? '#00f0ff' : '#94a3b8'}" font-family="JetBrains Mono, monospace" font-size="10.5">
                ${pt.label}
              </text>
            </g>
          `;
        }).join('')}
      </svg>
    `;

    host.querySelectorAll('.curve-pt').forEach((node) => {
      node.addEventListener('click', () => {
        selectedStep = Number(node.getAttribute('data-step'));
        syncInspection();
      });
      node.addEventListener('mouseenter', () => {
        selectedStep = Number(node.getAttribute('data-step'));
        syncInspection();
      });
    });
  }

  function syncInspection() {
    const pt =
      CHAMPIONSHIP_CALIBRATION_CURVE.find((p) => p.step === selectedStep) ||
      CHAMPIONSHIP_CALIBRATION_CURVE[CHAMPIONSHIP_CALIBRATION_CURVE.length - 1];

    document.querySelectorAll('#curve-step-buttons .ae-filter-tab').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-step')) === selectedStep);
    });

    document.getElementById('insp-label').textContent = `${pt.label.toUpperCase()} · ${pt.phase.toUpperCase()}`;
    document.getElementById('insp-elo').textContent = String(pt.displayElo);
    document.getElementById('insp-note').textContent = pt.note;
    document.getElementById('insp-feed').textContent =
      `+${(pt.displayElo * 0.35).toFixed(1)} All-Rounder ELO`;
    document.getElementById('insp-phase').textContent = pt.phase;

    renderCurveSvg();
  }

  document.querySelectorAll('#curve-step-buttons .ae-filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedStep = Number(btn.getAttribute('data-step'));
      syncInspection();
    });
  });

  syncInspection();
}
