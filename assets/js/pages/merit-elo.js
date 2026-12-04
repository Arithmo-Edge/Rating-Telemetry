import { initLayout } from '../core/layout.js';
import {
  CONTRIBUTION_MILESTONES,
  HQ_MERIT_LADDER,
  SHADOW_BOTS,
  computeAntiFarmLock,
} from '../core/data.js';

initLayout();

const app = document.getElementById('app-root');

if (app) {
  app.innerHTML = `
    <div class="ae-container">
      <!-- 1. HERO & TELEMETRY OVERVIEW -->
      <section id="merit-hero" class="ae-section ae-section-emerald">
        <div class="ae-kicker">ROUTE 06 · TRACK #18 · TRACK #19 · ANTI-FARM SHIELD</div>
        <h1 class="ae-h1">06. Contribution ELO, HQ Merit Ladder &amp; Anti-Farm Shield</h1>
        <p class="ae-lead">
          Academic merit governance, strict HQ separation protocol, and deterministic anti-farming protection.
        </p>
        <div class="ae-btn-row">
          <a href="#anti-farm-tester" class="ae-btn ae-btn-primary">Open Anti-Farm Lock Tester</a>
          <a href="../academy-elo/" class="ae-btn ae-btn-ghost">← 05. 20th Academy ELO</a>
          <a href="../" class="ae-btn ae-btn-secondary">01. Home</a>
        </div>
      </section>

      <!-- 2. TRACK #18 · CONTRIBUTION ELO (STARTS AT 0) -->
      <section id="contribution-elo" class="ae-section ae-section-cyan">
        <h2 class="ae-h2">
          Track #18 · Contribution ELO (Starts at 0)
          <a href="#contribution-elo" class="ae-h2-anchor" aria-label="Anchor to Track 18 Contribution ELO">#</a>
        </h2>
        <p class="ae-lead">
          Measures academic and community contributions by non-HQ solvers across blogging, study guide authoring, problem creation, and academy participation.
        </p>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">ARITHMO SOCIALS (PORTAL #11) · BLOG-TO-LAB</div>
            <div class="ae-stat-value text-cyan">+5 Contribution ELO</div>
            <h3 class="ae-card-title">High-Quality Blog Publishing</h3>
            <p class="ae-card-body">
              Publishing a high-quality blog on Arithmo Socials (Portal #11) via Blog-to-Lab awards <span class="font-mono text-cyan">+5 Contribution ELO</span>.
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">STUDY RESOURCES</div>
            <div class="ae-stat-value text-violet">+2 Contribution ELO</div>
            <h3 class="ae-card-title">Official KaTeX Study Guidebook</h3>
            <p class="ae-card-body">
              Creating an official KaTeX Study Guidebook awards <span class="font-mono text-violet">+2 Contribution ELO</span>.
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">PORTAL #10 (ARITHMO FORGE)</div>
            <div class="ae-stat-value text-emerald">Dynamic ELO</div>
            <h3 class="ae-card-title">Approved &amp; Audited Problems</h3>
            <p class="ae-card-body">
              Submitting approved &amp; audited problems to Portal #10 (Arithmo Forge) awards dynamic Contribution ELO scaled by problem difficulty. If Gemini invalidates a submitted problem during the Sunday Mega <span class="font-mono text-amber">Total + 1</span> audit, a minor Contribution ELO deduction is applied.
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">INSTITUTIONAL CROSS-FEED</div>
            <div class="ae-stat-value text-amber">10% (0.10×)</div>
            <h3 class="ae-card-title">Member Academy ELO Feed</h3>
            <p class="ae-card-body">
              Exactly <span class="font-mono text-amber">10% (0.10 × Member Academy ELO)</span> automatically feeds into Contribution ELO from <a href="../academy-elo/" class="text-cyan" style="text-decoration:underline;">Track #20</a>.
            </p>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">ARITHMO WALLET CREDIT UNLOCKS</div>
            <div class="ae-stat-value text-emerald">+50 · +100 · +250 · +500</div>
            <h3 class="ae-card-title">Progressive Wallet Credit Milestones</h3>
            <p class="ae-card-body">
              Free Arithmo Wallet credits unlock progressively at <span class="font-mono text-emerald">+50</span>, <span class="font-mono text-emerald">+100</span>, <span class="font-mono text-emerald">+250</span>, and <span class="font-mono text-emerald">+500</span> Contribution ELO milestones.
            </p>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">HEADQUARTERS (HQ) ENTRY THRESHOLD</div>
            <div class="ae-stat-value text-cyan">+200 + 6 Clean</div>
            <h3 class="ae-card-title">HQ Induction Gate</h3>
            <p class="ae-card-body">
              Reaching <span class="font-mono text-cyan">+200 Contribution ELO</span> combined with <span class="font-mono text-cyan">6 consecutive clean matches</span> and <span class="font-mono text-cyan">Prime Sovereign approval</span> unlocks eligibility to enter Headquarters (HQ).
            </p>
          </div>
        </div>

        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Milestone</th>
                <th class="ae-num">Contribution Threshold</th>
                <th>Reward / Gate</th>
                <th>Requirement</th>
              </tr>
            </thead>
            <tbody>
              ${CONTRIBUTION_MILESTONES.map(
                (m) => `
                <tr>
                  <td><strong style="color:#ffffff;">${m.tier}</strong></td>
                  <td class="ae-num text-emerald">${m.delta}</td>
                  <td>${m.label}</td>
                  <td>${m.requirement}</td>
                </tr>
              `,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 3. TRACK #19 · HQ ELO & THE 5-TIER MERIT LADDER (STARTS AT 100 POST-INDUCTION) -->
      <section id="hq-merit-ladder" class="ae-section ae-section-violet">
        <h2 class="ae-h2">
          Track #19 · HQ ELO &amp; The 5-Tier Merit Ladder (Starts at 100 Post-Induction)
          <a href="#hq-merit-ladder" class="ae-h2-anchor" aria-label="Anchor to Track 19 HQ Merit Ladder">#</a>
        </h2>
        <p class="ae-lead">
          Strict Separation &amp; Positional Chronology: Upon induction into HQ, a solver's Contribution ELO freezes permanently and a completely isolated HQ ELO starts at 100. Earned through problem authoring, blind test-solving, auditing, and appeal adjudication.
        </p>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">FREEZE &amp; ISOLATION PROTOCOL</div>
            <div class="ae-stat-value text-violet">Starts at 100</div>
            <h3 class="ae-card-title">Isolated Post-Induction Track</h3>
            <p class="ae-card-body">
              Upon HQ induction, Track #18 Contribution ELO freezes permanently and Track #19 HQ ELO initializes at <span class="font-mono text-violet">100</span>.
            </p>
          </div>
          <div class="ae-card">
            <div class="ae-kicker">STRICT POSITIONAL CHRONOLOGY</div>
            <div class="ae-stat-value text-amber">Zero Backdated ELO</div>
            <h3 class="ae-card-title">No Backdated ELO Rule</h3>
            <p class="ae-card-body">
              Zero backdated ELO is ever awarded for prior non-HQ contributions. All HQ progression begins strictly post-induction.
            </p>
          </div>
        </div>

        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Tier &amp; Rank</th>
                <th>HQ ELO Threshold</th>
                <th>Unlocked Benefit</th>
                <th>Responsibilities &amp; Authority</th>
              </tr>
            </thead>
            <tbody>
              ${HQ_MERIT_LADDER.map(
                (t) => `
                <tr>
                  <td><strong style="color:#ffffff;">${t.tier}</strong></td>
                  <td class="font-mono text-cyan">${t.threshold}</td>
                  <td class="font-mono text-emerald">${t.perk}</td>
                  <td>${t.authority}</td>
                </tr>
              `,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 4. ANTI-FARMING SHIELD & ZERO-IMPACT PROTECTION -->
      <section id="anti-farm-tester" class="ae-section ae-section-amber">
        <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:14px;">
          <div>
            <h2 class="ae-h2">
              Anti-Farming Shield &amp; Zero-Impact Protection
              <a href="#anti-farm-tester" class="ae-h2-anchor" aria-label="Anchor to Anti-Farm Shield">#</a>
            </h2>
            <p class="ae-lead" style="margin-top:8px;">
              Covers the 12 AI Shadow Bots spanning from Spark BOT (380) up to Apex BOT (3140). If Bot ELO &lt; Solver Arena ELO, the match is mandatorily locked as Unrated. The match becomes 100% Rated only when Bot ELO ≥ Solver Arena ELO.
            </p>
          </div>
          <div class="ae-btn-row">
            <button type="button" id="af-pick-spark" class="ae-filter-tab">Spark BOT (380)</button>
            <button type="button" id="af-pick-apex" class="ae-filter-tab">Apex BOT (3140)</button>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">INTERACTIVE ANTI-FARM LOCK TESTER</div>
            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="af-solver-num"><strong>Your Live Domain Arena ELO</strong></label>
                <span id="af-solver-val" class="font-mono text-cyan tabular-nums">1200</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="af-solver-range" type="range" min="0" max="3200" step="10" value="1200" class="ae-range" />
                <input id="af-solver-num" type="number" min="0" max="3500" step="1" value="1200" class="ae-input font-mono tabular-nums" aria-label="Your Live Arena ELO numeric input" />
              </div>
            </div>

            <div class="ae-control-row">
              <div class="ae-control-head">
                <label for="af-bot-num"><strong>Selected Shadow Bot ELO (380–3140)</strong></label>
                <span id="af-bot-label" class="font-mono text-amber tabular-nums">880</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 104px; gap:12px; align-items:center;">
                <input id="af-bot-range" type="range" min="380" max="3140" step="10" value="880" class="ae-range" />
                <input id="af-bot-num" type="number" min="380" max="3140" step="1" value="880" class="ae-input font-mono tabular-nums" aria-label="Selected Shadow Bot ELO numeric input" />
              </div>
            </div>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">HARD UNRATED LOCK VERDICT</div>
            <div id="af-verdict-badge" class="ae-stat-value text-amber" style="font-size:1.35rem;">
              LOCKED: UNRATED (Anti-Farm Active)
            </div>
            <p id="af-verdict-rule" class="ae-card-body"></p>
            <div class="ae-meta-line font-mono" id="af-verdict-diff" style="border-top:1px solid rgba(148,163,184,0.16); padding-top:10px;">
              Differential: -320 ELO
            </div>
          </div>
        </div>

        <div class="ae-grid-2x2">
          <div class="ae-card">
            <div class="ae-kicker">ZERO ELO IMPACT MODES</div>
            <h3 class="ae-card-title">Protected Unrated Environments</h3>
            <ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:6px; font-size:0.88rem; color:#cbd5e1;">
              <li>Virtual Practice (Portal #13)</li>
              <li>Contests played in explicit Unrated Mode</li>
              <li>Mega rounds outside a solver's eligible ELO segment boundary</li>
              <li>Default URL Direct Rival Challenges (unless mutually toggled to Rated)</li>
            </ul>
          </div>

          <div class="ae-card">
            <div class="ae-kicker">CORE INTEGRITY COVENANT</div>
            <div class="ae-stat-value text-emerald">Zero Pay-to-Win</div>
            <h3 class="ae-card-title">Zero Pay-to-Win Guarantee</h3>
            <p class="ae-card-body">
              No paid subscription (Plus, Pro, Singularity) or Pay-As-You-Go tokens can ever directly purchase, boost, or protect ELO ratings.
            </p>
          </div>
        </div>

        <div class="ae-table-wrap">
          <table class="ae-table">
            <thead>
              <tr>
                <th>Bot #</th>
                <th>Shadow Bot Persona</th>
                <th class="ae-num">Target ELO</th>
                <th>Calibration Scope</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${SHADOW_BOTS.map(
                (b) => `
                <tr>
                  <td class="font-mono text-amber">#${String(b.id).padStart(2, '0')}</td>
                  <td><strong style="color:#ffffff;">${b.handle}</strong></td>
                  <td class="ae-num text-cyan">${b.targetElo}</td>
                  <td>${b.purpose}</td>
                  <td>
                    <button type="button" class="ae-filter-tab af-bot-load" data-elo="${b.targetElo}" style="min-height:32px; padding:4px 10px; font-size:0.76rem;">
                      Test ${b.targetElo}
                    </button>
                  </td>
                </tr>
              `,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;

  const solverRange = document.getElementById('af-solver-range');
  const solverNum = document.getElementById('af-solver-num');
  const botRange = document.getElementById('af-bot-range');
  const botNum = document.getElementById('af-bot-num');

  function updateAntiFarmLock() {
    const solverElo = Math.max(0, Number(solverNum?.value ?? 1200));
    const botElo = Math.min(3140, Math.max(380, Number(botNum?.value ?? 880)));
    const result = computeAntiFarmLock({ solverArenaElo: solverElo, botElo });

    document.getElementById('af-solver-val').textContent = String(solverElo);
    document.getElementById('af-bot-label').textContent = String(botElo);

    const badgeEl = document.getElementById('af-verdict-badge');
    const ruleEl = document.getElementById('af-verdict-rule');
    const diffEl = document.getElementById('af-verdict-diff');

    if (badgeEl) {
      badgeEl.textContent = result.badge;
      badgeEl.className = `ae-stat-value ${result.locked ? 'text-amber' : 'text-emerald'}`;
      badgeEl.style.fontSize = '1.35rem';
    }
    if (ruleEl) ruleEl.textContent = result.ruleText;
    if (diffEl) {
      diffEl.textContent = `Bot vs Live Arena Differential: ${result.diff >= 0 ? '+' : ''}${result.diff} ELO`;
    }
  }

  solverRange?.addEventListener('input', () => {
    if (solverNum) solverNum.value = solverRange.value;
    updateAntiFarmLock();
  });
  solverNum?.addEventListener('input', () => {
    const v = Math.max(0, Number(solverNum.value || 0));
    if (solverRange) solverRange.value = String(Math.min(3200, v));
    updateAntiFarmLock();
  });

  botRange?.addEventListener('input', () => {
    if (botNum) botNum.value = botRange.value;
    updateAntiFarmLock();
  });
  botNum?.addEventListener('input', () => {
    const v = Math.min(3140, Math.max(380, Number(botNum.value || 380)));
    if (botRange) botRange.value = String(v);
    updateAntiFarmLock();
  });

  function setBotElo(elo) {
    if (botRange) botRange.value = String(elo);
    if (botNum) botNum.value = String(elo);
    updateAntiFarmLock();
  }

  document.getElementById('af-pick-spark')?.addEventListener('click', () => setBotElo(380));
  document.getElementById('af-pick-apex')?.addEventListener('click', () => setBotElo(3140));
  document.querySelectorAll('.af-bot-load').forEach((btn) => {
    btn.addEventListener('click', () => setBotElo(Number(btn.getAttribute('data-elo'))));
  });

  updateAntiFarmLock();
}
