import { initLayout } from '../core/layout.js';
import {
  ACADEMY_DIVISIONS,
  computeGroupAcademyElo,
} from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <!-- 1. HERO & DUAL-HANDLE ISOLATION PROTOCOL -->
      <section id="academy-hero" class="ae-section ae-section-cyan">
        <div class="ae-kicker">ROUTE 05 · TRACK #20 · DUAL-LAYER ACADEMY TELEMETRY</div>
        <h1 class="ae-h1">05. 20th Academy ELO: Dual-Layer Institutional Architecture (Track #20)</h1>
        <p class="ae-lead">
          Two-tier institutional and member rating telemetry governed by strict dual-handle isolation.
        </p>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">INSTITUTIONAL ACCOUNT HANDLE</div>
            <div class="ae-stat-value text-cyan" style="font-size:1.4rem;">@username-academyname</div>
            <p class="ae-card-body">
              Dedicated institutional identity bound strictly to Inter-Academy Clashes, academy rosters, and internal Academy Contests.
            </p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">PERSONAL INDIVIDUAL ACCOUNT HANDLE</div>
            <div class="ae-stat-value text-violet" style="font-size:1.4rem;">@username</div>
            <p class="ae-card-body">
              Personal solver identity remains strictly isolated in matchmaking and administrative telemetry so institutional roster shifts never corrupt individual personal history.
            </p>
          </div>
        </div>

        <div class="ae-btn-row">
          <a href="#institutional-simulator" class="ae-btn ae-btn-primary">Open Institutional Simulator</a>
          <a href="../championship-elo/" class="ae-btn ae-btn-ghost">← 04. Championship &amp; 500-Seed</a>
          <a href="../merit-elo/" class="ae-btn ae-btn-secondary">06. Contribution, HQ &amp; Anti-Farm →</a>
        </div>
      </section>

      <!-- 2. LAYER 1 — GROUP ACADEMY ELO (INSTITUTIONAL RATING & 3 DIVISIONS) -->
      <section id="group-academy-layer" class="ae-section ae-section-violet">
        <h2 class="ae-h2">
          Layer 1 — Group Academy ELO (Institutional Rating &amp; 3 Divisions)
          <a href="#group-academy-layer" class="ae-h2-anchor" aria-label="Anchor to Layer 1 Group Academy ELO">#</a>
        </h2>
        <p class="ae-lead">
          Institutional standing combines upper-half roster depth, live Group Clash outcomes, and top-three anchor strength into a single Group Academy ELO governed by three upper-capped divisions.
        </p>

        <div class="ae-math-box" style="border-color:rgba(139,92,246,0.34); color:#ddd6fe;">
          <span class="ae-math-code">Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Σ (k=1 to 3) [Top 3 Members' All-Rounder ELO]</span>
          <button type="button" class="ae-copy-btn" data-copy-text="Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Sum(k=1 to 3)[Top 3 Members' All-Rounder ELO]" data-copy-label="Copied Group Academy formula">Copy Formula</button>
        </div>

        <div class="ae-grid-2x2">
          ${ACADEMY_DIVISIONS.map(
            (d) => `
            <div class="ae-card">
              <div class="ae-kicker">${d.num.toUpperCase()}</div>
              <div class="ae-stat-value ${d.name === 'Rising Guild' ? 'text-cyan' : d.name === 'Premier League' ? 'text-violet' : 'text-emerald'}">
                ${d.capLabel}
              </div>
              <h3 class="ae-card-title">${d.num} · ${d.name}</h3>
              <p class="ae-card-body">
                Group Academy ELO Band: <span class="font-mono" style="color:#f8fafc;">${d.rangeLabel}</span>
              </p>
            </div>
          `,
          ).join('')}
        </div>
      </section>

      <!-- 3. LAYER 2 — MEMBER ACADEMY ELO (INDIVIDUAL INSTITUTIONAL MERIT) -->
      <section id="member-academy-layer" class="ae-section ae-section-emerald">
        <h2 class="ae-h2">
          Layer 2 — Member Academy ELO (Individual Institutional Merit)
          <a href="#member-academy-layer" class="ae-h2-anchor" aria-label="Anchor to Layer 2 Member Academy ELO">#</a>
        </h2>
        <p class="ae-lead">
          Earned through official Inter-Academy Clashes and internal Academy Contests, with automated cross-track telemetry feeds propagating to Track #16 and Track #18.
        </p>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">CROSS-TRACK FEED 01 · TRACK #16</div>
            <div class="ae-stat-value text-cyan">50% (0.50×)</div>
            <h3 class="ae-card-title">Direct Feed to Overall All-Rounder ELO</h3>
            <p class="ae-card-body">
              Exactly <span class="font-mono text-cyan">50% (0.50 × Member Academy ELO)</span> feeds directly into <a href="../all-rounder/" class="text-cyan" style="text-decoration:underline;">Track #16 (Overall All-Rounder ELO)</a>.
            </p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">CROSS-TRACK FEED 02 · TRACK #18</div>
            <div class="ae-stat-value text-emerald">10% (0.10×)</div>
            <h3 class="ae-card-title">Automated Feed to Contribution ELO</h3>
            <p class="ae-card-body">
              Exactly <span class="font-mono text-emerald">10% (0.10 × Member Academy ELO)</span> feeds automatically into <a href="../merit-elo/" class="text-emerald" style="text-decoration:underline;">Track #18 (Contribution ELO)</a>.
            </p>
          </div>
        </div>
      </section>

      <!-- 4. INTERACTIVE GROUP ACADEMY ELO & DIVISION SIMULATOR -->
      <section id="institutional-simulator" class="ae-section ae-section-amber">
        <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:14px;">
          <div>
            <h2 class="ae-h2">
              Interactive Institutional &amp; Member Academy Telemetry Simulator
              <a href="#institutional-simulator" class="ae-h2-anchor" aria-label="Anchor to Institutional Simulator">#</a>
            </h2>
            <p class="ae-lead" style="margin-top:8px;">
              Test a mock academy roster to compute exact Group Academy ELO and institutional division classification, plus simulate individual Member Academy ELO cross-track feeds.
            </p>
          </div>
          <div class="ae-btn-row">
            <button type="button" id="ac-preset-rising" class="ae-filter-tab">Rising Guild Preset</button>
            <button type="button" id="ac-preset-premier" class="ae-filter-tab">Premier League Preset</button>
            <button type="button" id="ac-preset-sovereign" class="ae-filter-tab">Sovereign Citadel Preset</button>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">GROUP ACADEMY ELO OUTPUT</div>
            <div class="ae-stat-value text-cyan" id="ac-group-out">4680.0</div>
            <div class="font-mono" id="ac-group-equation" style="padding:10px 12px; border-radius:8px; background:rgba(5,8,20,0.85); border:1px solid rgba(0,240,255,0.25); font-size:0.82rem; color:#cbd5e1;">
              850 + 680 + (1150 + 1040 + 960) = 4680.0
            </div>
            <div class="ae-meta-line font-mono" style="margin-top:4px;">
              <span>Classification:</span>
              <strong id="ac-div-badge" class="text-cyan">Division I · Rising Guild (&lt;= 5,499)</strong>
            </div>
            <p class="ae-card-body" id="ac-div-gap">
              820.0 ELO needed to reach Division II · Premier League (5,500).
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">LAYER 2 · MEMBER ACADEMY ELO QUICK-CALCULATOR</div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-member-num"><strong>Member Academy ELO</strong></label>
                <span id="ac-member-val" class="font-mono text-emerald tabular-nums">400</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ac-member-range" type="range" min="0" max="2000" step="10" value="400" class="ae-range" />
                <input id="ac-member-num" type="number" min="0" max="5000" step="1" value="400" class="ae-input font-mono tabular-nums" aria-label="Member Academy ELO numeric input" />
              </div>
            </div>

            <div class="ae-grid-2x2" style="margin-top:8px;">
              <div style="padding:12px; border-radius:8px; background:rgba(5,8,20,0.75); border:1px solid rgba(0,240,255,0.22);">
                <div style="font-size:0.74rem; color:#94a3b8;" class="font-mono">TRACK #16 (+50%)</div>
                <div id="ac-feed-allrounder" class="font-mono text-cyan tabular-nums" style="font-size:1.25rem; font-weight:700;">+200.0</div>
              </div>
              <div style="padding:12px; border-radius:8px; background:rgba(5,8,20,0.75); border:1px solid rgba(16,185,129,0.22);">
                <div style="font-size:0.74rem; color:#94a3b8;" class="font-mono">TRACK #18 (+10%)</div>
                <div id="ac-feed-contrib" class="font-mono text-emerald tabular-nums" style="font-size:1.25rem; font-weight:700;">+40.0</div>
              </div>
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-top50-num"><strong>Avg of Top 50% Roster All-Rounder ELO</strong></label>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ac-top50-range" type="range" min="0" max="3500" step="10" value="850" class="ae-range" />
                <input id="ac-top50-num" type="number" min="0" max="10000" step="1" value="850" class="ae-input font-mono tabular-nums" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-clash-num"><strong>Group Clash ELO</strong></label>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ac-clash-range" type="range" min="0" max="3500" step="10" value="680" class="ae-range" />
                <input id="ac-clash-num" type="number" min="0" max="10000" step="1" value="680" class="ae-input font-mono tabular-nums" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-m1-num"><strong>Top 1 Member's All-Rounder ELO</strong></label>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ac-m1-range" type="range" min="0" max="3500" step="10" value="1150" class="ae-range" />
                <input id="ac-m1-num" type="number" min="0" max="10000" step="1" value="1150" class="ae-input font-mono tabular-nums" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-m2-num"><strong>Top 2 Member's All-Rounder ELO</strong></label>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ac-m2-range" type="range" min="0" max="3500" step="10" value="1040" class="ae-range" />
                <input id="ac-m2-num" type="number" min="0" max="10000" step="1" value="1040" class="ae-input font-mono tabular-nums" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="ac-m3-num"><strong>Top 3 Member's All-Rounder ELO</strong></label>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="ac-m3-range" type="range" min="0" max="3500" step="10" value="960" class="ae-range" />
                <input id="ac-m3-num" type="number" min="0" max="10000" step="1" value="960" class="ae-input font-mono tabular-nums" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  function bindControl(prefix, onUpdate) {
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
  }

  function updateAcademySim() {
    const top50Avg = Math.max(0, Number(document.getElementById('ac-top50-num')?.value ?? 850));
    const groupClashElo = Math.max(0, Number(document.getElementById('ac-clash-num')?.value ?? 680));
    const top1Elo = Math.max(0, Number(document.getElementById('ac-m1-num')?.value ?? 1150));
    const top2Elo = Math.max(0, Number(document.getElementById('ac-m2-num')?.value ?? 1040));
    const top3Elo = Math.max(0, Number(document.getElementById('ac-m3-num')?.value ?? 960));
    const memberElo = Math.max(0, Number(document.getElementById('ac-member-num')?.value ?? 400));

    const res = computeGroupAcademyElo({
      top50Avg,
      groupClashElo,
      top1Elo,
      top2Elo,
      top3Elo,
    });

    document.getElementById('ac-group-out').textContent = res.groupAcademyElo.toFixed(1);
    document.getElementById('ac-group-equation').textContent =
      `${res.top50Avg} + ${res.groupClashElo} + (${top1Elo} + ${top2Elo} + ${top3Elo}) = ${res.groupAcademyElo.toFixed(1)}`;

    const div = res.division;
    const divBadge = document.getElementById('ac-div-badge');
    const divGap = document.getElementById('ac-div-gap');

    if (divBadge) {
      divBadge.textContent = `${div.num} · ${div.name} (${div.capLabel})`;
      divBadge.className =
        div.name === 'Rising Guild'
          ? 'text-cyan'
          : div.name === 'Premier League'
            ? 'text-violet'
            : 'text-emerald';
    }

    if (divGap) {
      divGap.textContent = div.nextDivision
        ? `${(div.nextThreshold - res.groupAcademyElo).toFixed(1)} ELO needed to reach ${div.nextDivision} (${div.nextThreshold.toLocaleString()}).`
        : 'Top Unlimited Institutional Division Reached (Division III · Sovereign Citadel, 9,000+).';
    }

    document.getElementById('ac-member-val').textContent = String(memberElo);
    document.getElementById('ac-feed-allrounder').textContent = `+${(memberElo * 0.5).toFixed(1)}`;
    document.getElementById('ac-feed-contrib').textContent = `+${(memberElo * 0.1).toFixed(1)}`;
  }

  ['ac-top50', 'ac-clash', 'ac-m1', 'ac-m2', 'ac-m3', 'ac-member'].forEach((p) =>
    bindControl(p, updateAcademySim),
  );

  function setAcademyPreset(top50, clash, m1, m2, m3, member) {
    const map = {
      'ac-top50': top50,
      'ac-clash': clash,
      'ac-m1': m1,
      'ac-m2': m2,
      'ac-m3': m3,
      'ac-member': member,
    };
    Object.entries(map).forEach(([prefix, val]) => {
      const r = document.getElementById(`${prefix}-range`);
      const n = document.getElementById(`${prefix}-num`);
      if (r) r.value = String(val);
      if (n) n.value = String(val);
    });
    updateAcademySim();
  }

  document.getElementById('ac-preset-rising')?.addEventListener('click', () =>
    setAcademyPreset(850, 680, 1150, 1040, 960, 400),
  );
  document.getElementById('ac-preset-premier')?.addEventListener('click', () =>
    setAcademyPreset(1320, 1180, 1720, 1580, 1460, 760),
  );
  document.getElementById('ac-preset-sovereign')?.addEventListener('click', () =>
    setAcademyPreset(1940, 1650, 2320, 2110, 1980, 1240),
  );

  updateAcademySim();
}
