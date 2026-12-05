# Arithmo-Edge: 20-ELO Rating Telemetry Hub

[![Canonical Hub](https://img.shields.io/badge/Canonical%20Hub-rayaantasnim.github.io%2FRating--Telemetry-00f0ff?style=flat-square)](https://rayaantasnim.github.io/Rating-Telemetry/)
[![Powered By](https://img.shields.io/badge/Powered%20By-Olympiad%20Edge-8b5cf6?style=flat-square)](https://github.com/rayaantasnim/Rating-Telemetry)
[![Standard](https://img.shields.io/badge/Integrity-Zero%20Pay--to--Win%2020--ELO-10b981?style=flat-square)](https://rayaantasnim.github.io/Rating-Telemetry/merit-elo/)

Official telemetry specification, interactive simulation suite, and canonical documentation hub for the **Arithmo-Edge 20-ELO Rating System**, powered by **Olympiad Edge** and co-founded by **Rayaan Tasnim (`@rayaantasnim`)** and **Jalees Habib (`@jaleeshabib`)**.

- **Live Canonical Hub:** [https://rayaantasnim.github.io/Rating-Telemetry/](https://rayaantasnim.github.io/Rating-Telemetry/)
- **Source Repository:** [https://github.com/rayaantasnim/Rating-Telemetry](https://github.com/rayaantasnim/Rating-Telemetry)
- **Sister Portals:** [Contest-Portal](https://rayaantasnim.github.io/Contest-Portal/) · [Arithmo-Version](https://rayaantasnim.github.io/Arithmo-Version/)

---

## Core Architectural Covenant: Zero Pay-to-Win Deterministic 20-ELO

No paid subscription (`Plus`, `Pro`, `Singularity`) or Pay-As-You-Go tokens can ever directly purchase, boost, or protect ELO ratings. Every competitor is tracked across **20 strictly isolated and cross-calibrated ELO tracks (`Tracks #01–#20`)** governed by deterministic rules, provisional volatility protection, and hard anti-farming locks.

---

## Complete 20-ELO Track Specification (`Tracks #01–#20`)

### 1. Core 15 Arena ELOs (`Tracks #01–#15` · 5 Arenas × 3 Tiers)
Strict **No-Mixed policy** isolates all 5 canonical Olympiad disciplines so cross-domain rating inflation cannot occur:

1. **#01 Number Theory** — Primes, Modular Arithmetic, *p*-adic Valuations, Diophantine Equations
2. **#02 Algebra** — Inequalities, Polynomials, Functional Equations
3. **#03 Geometry** — Synthetic, Projective, and Inversive Euclidean Geometry
4. **#04 Combinatorics & Permutation** — Graph Theory, Invariants, Monovariants, Game Theory
5. **#05 Mixed Mathematical Olympiad** — Full IMO & Putnam championship simulation

| Layer | Track IDs | Initial Seed | Rated Scope & Settlement Timeline |
| :--- | :--- | :---: | :--- |
| **Layer A: General ELO** | `#01 – #05` | `200` | Weekly General Mode (`TRK-05` Mixed live in V1.0 Dec 16–19; `#01–#04` unlock sequentially Mid-Jan – Mar 2027), Ranked Arena Duels (`1–120 mins`, `2–10 players`), 15-min URL Direct Rival Challenges, 12 Shadow Bots (`Bot ELO >= Solver Arena ELO`). Gradual settlement **`T+30m` to `T+3h`** (3-hour Answer-Key appeal window). |
| **Layer B: Expert ELO** | `#06 – #10` | `0` | Weekly Expert Mode (`TRK-10` Mixed Expert unlocks **Dec 20, 2026**; `#06–#09` unlock sequentially Mid-Jan – Mar 2027; `0–7` rubric grading, `2–5` submission decay, peer **"Find the Flaw"** hacking). Final settlement **`T+12h`** (`6h` room-based hacking + `6h` server & appeal arbitration). |
| **Layer C: Arena ELO** | `#11 – #15` | `60` | **`Arena ELO = (0.70 × Expert ELO) + (0.30 × General ELO)`** — Initialized as `(0.70 × 0) + (0.30 × 200) = 60` (`TRK-15` reaches full 70/30 on Dec 20 upon `TRK-10` unlock; `TRK-11–#14` follow Mid-Jan – Mar 2027). |

---

## Staged Rollout Architecture (`Dec 2026 – March 2027`)

1. **Dec 16 – Dec 19, 2026 (V1.0 Pure General + Mixed Olympiad `#05` Only):**
   - Launches **Core Portal (`#00`)** + **Flagship Mixed Mathematical Olympiad (`#05`)** running **General Mode only** (`TRK-05`, Seed `200`), alongside 2–10p Arena Duels (`1–120m`), **15-min URL Direct Rival**, **12 Shadow Bots (`380–3140`)**, and **Public Standings (`#07`)**.
2. **Dec 20, 2026 (Expert Mode + Arithmo Forge `#10` Launch):**
   - **Expert Mode (`TRK-10`, Seed `0`)** unlocks on Dec 20 (activating the full `0.70 × Expert + 0.30 × General` weighted Arena ELO), paired with **Arithmo Forge (`Portal #10`)** launching on Dec 20 for **5-pillar problem authoring** ahead of major contests.
3. **All of December 2026 (Mixed & Custom Seasonal Contests Only):**
   - Throughout December 2026 (including the **Dec 21–22 BdMO Special Warm-Up Championship**), only **Mixed Olympiad (`#05`)** and custom seasonal contests operate.
4. **Mid-January – March 2027 (2-Month Sequential Unlock of Arenas `#01–#04`):**
   - Starting **Mid-January 2027**, the remaining 4 single-domain arenas (**`#01 Number Theory`**, **`#02 Algebra`**, **`#03 Geometry`**, **`#04 Combinatorics & Permutation`**) unlock **one by one over a 2-month rollout window**.

#### Segment Rating Caps (Applied Independently to General Mode & Expert Mode)
Exceeding a segment ceiling automatically promotes a solver to the next higher segment starting from the next contest:
- **Initiate:** Up to `1199`
- **Contender:** Up to `1799`
- **Advanced:** Up to `2399`
- **Finalist:** `2400+` Unlimited

#### Dynamic System Expectation Engine
- **Single-Domain Arenas (`#01–#04`):** `Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)`
- **Mixed Arena (`#05`):** `Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)`
- **Provisional Calibration Volatility:** High provisional volatility applies during a solver's first `5–6` rated contests for rapid convergence to true skill.

---

### 2. Track `#16` · Overall All-Rounder ELO & Annual World Cup
- **Starting Value:** `300` (`5 × 60 + 0 + 0 = 300`)
- **Master Formula:**
  ```text
  Overall All-Rounder ELO = Σ (i=1 to 5) [Arena ELO_i] + (0.35 × Championship ELO) + (0.50 × Member Academy ELO)
  ```
- **Portal `#10` (Arithmo Forge) Authoring Gate:** Launches **Dec 20, 2026** for 5-pillar problem authoring ahead of major contests; unlocks at `1500+` Overall All-Rounder ELO combined with `6 consecutive clean matches`.
- **Annual World Cup Qualification:** Year-end **Top 128** solvers on the Overall All-Rounder ELO leaderboard qualify directly; every Annual World Cup round feeds ELO directly into `Track #16`.

---

### 3. Track `#17` · Championship ELO & 500-Seed Calibration
- **Flagship Scope:** Throughout December 2026, only **Mixed Olympiad (`#05`)** and custom seasonal contests operate—including Saturday National & Seasonal Championships (e.g., **`Dec 21–22 BdMO Special Warm-Up Championship`**) and periodic Sunday Mega Contests (e.g., `The Infinite Gauntlet`).
- **Dual-State Seed:** Public profile displays **`0`** pre-round while the backend calibrates the first **`6 championships`** against an invisible **`500 System Expectation Seed`**.
- **Consistent-Performer Calibration Curve:**
  `Pre-Round: 0 → Contest #1: 118 → Contest #2: 245 → Contest #3: 362 → Contest #4: 448 → Contest #5: 510 (interpolated) → Contest #6: 564 (Fully Calibrated)`
- **All-Rounder Feed:** Exactly **`35%` (`0.35 × Championship ELO`)** feeds directly into `Track #16`.

---

### 4. Track `#18` · Contribution ELO (Starts at `0`)
Measures academic and community contributions by non-HQ solvers:
- **Arithmo Socials (`Portal #11`) Blog-to-Lab:** `+5 Contribution ELO`
- **Official KaTeX Study Guidebook:** `+2 Contribution ELO`
- **Portal `#10` (Arithmo Forge — Launches Dec 20, 2026):** Dynamic ELO scaled by 5-pillar problem difficulty (with minor deduction if Gemini invalidates a submitted problem during the Sunday Mega `Total + 1` audit)
- **Academy Feed:** **`10%` (`0.10 × Member Academy ELO`)** feeds automatically into `Track #18`
- **Wallet Unlocks:** Free Arithmo Wallet credits unlock at **`+50`**, **`+100`**, **`+250`**, and **`+500`** Contribution ELO
- **HQ Induction Gate:** **`+200 Contribution ELO`** + **`6 consecutive clean matches`** + **Prime Sovereign approval**

---

### 5. Track `#19` · HQ ELO & 5-Tier Merit Ladder (Starts at `100` Post-Induction)
- **Strict Separation & Positional Chronology:** Upon HQ induction, `Track #18` Contribution ELO freezes permanently and `Track #19` HQ ELO starts at **`100`** with **zero backdated ELO**.
- **5-Tier HQ Merit Ladder:**
  - **Tier 01 · Core Sentinel (`100+ HQ ELO`):** Free Plus Subscription · Standard HQ problem authoring & blind test-solving
  - **Tier 02 · Problem Architect (`300+ HQ ELO`):** Free Pro Subscription · Contest problem curation & quality rubric review
  - **Tier 03 · Round Coordinator (`500+ HQ ELO`):** Free Pro+ Subscription · Round orchestration & Find the Flaw arbitration support
  - **Tier 04 · Chief Arbiter (`750+ HQ ELO`):** Free Singularity + HQ AI · Senior appeal adjudication & audit verification
  - **Tier 05 · Prime Sovereign (`1000+ HQ ELO · Top 3 Officers Only`):** All Unlimited · Final appeal & disciplinary authority

---

### 6. Track `#20` · Dual-Layer Academy ELO
- **Dual-Handle Isolation:** Institutional handle **`@username-academyname`** vs personal individual handle **`@username`**.
- **Layer 1 — Group Academy ELO Formula:**
  ```text
  Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Σ (k=1 to 3) [Top 3 Members' All-Rounder ELO]
  ```
  - **Division I · Rising Guild:** `<= 5,499` (`0 – 5,499`)
  - **Division II · Premier League:** `<= 8,999` (`5,500 – 8,999`)
  - **Division III · Sovereign Citadel:** `Unlimited` (`9,000+`)
- **Layer 2 — Member Academy ELO:** Earned in official Inter-Academy Clashes & internal Academy Contests; feeds **`50%` (`0.50×`)** into `Track #16` and **`10%` (`0.10×`)** into `Track #18`.

---

### 7. Anti-Farming Shield & Zero-Impact Modes
- **12 AI Shadow Bots (`Spark BOT 380` to `Apex BOT 3140`):**
  - If `Bot ELO < Solver's Live Domain Arena ELO` → **`LOCKED: UNRATED (Anti-Farm Active)`**
  - Only when `Bot ELO >= Solver's Live Domain Arena ELO` → **`UNLOCKED: 100% RATED`**
- **Zero ELO Impact Modes:** Virtual Practice (`Portal #13`), explicit Unrated Mode, Mega rounds outside eligible segment boundaries, and default URL Direct Rival Challenges (unless mutually toggled to Rated).

---

## Subfolder Route Map (6 Extensionless Endpoints)

| Route | Directory / Endpoint | Primary Scope |
| :--- | :--- | :--- |
| **01. Home** | `/` (`index.html`) | 20-Track Taxonomy Matrix, Master Composite Simulator, Dynamic Expectation Engine, 6-Portal Directory |
| **02. Core 15 Arena ELOs** | `/core-arenas/` | 5 Arenas × 3 Tiers (`#01–#15`), Interactive Arena ELO Calculator, Segment Auto-Promotion |
| **03. All-Rounder & World Cup** | `/all-rounder/` | `Track #16` Master Formula Calculator, `1500+` Forge Gate, Annual World Cup Top 128 |
| **04. Championship & 500-Seed** | `/championship-elo/` | `Track #17` Flagship Events, Dual-State `0`/`500` Seed, Interactive 6-Contest Calibration Curve |
| **05. 20th Academy ELO** | `/academy-elo/` | Dual-Handle Isolation (`@username-academyname` vs `@username`), Group & Member Academy Simulator |
| **06. Contribution, HQ & Anti-Farm** | `/merit-elo/` | `Track #18` Wallet, `Track #19` 5-Tier HQ Ladder, Portal `#10` Forge (Dec 20), Shadow Bot Anti-Farm Shield (`380–3140`) |
| **07. ELO Tiers and Ranks** | `/tiers-and-ranks/` | Complete 95+ Rank Matrix across Tracks `#01–#20` |

---

## Tech Stack, Local Development & Deployment

- **Architecture:** Extensionless static subfolder-index Vanilla ES Modules (`assets/js/core/*`, `assets/js/pages/*`), unified Obsidian & Electric Cyan design system (`assets/css/theme.css`), Schema.org JSON-LD `@graph`, `sitemap.xml`, and `robots.txt`.
- **Local Runtime:** Express static server (`server.js`) bound to `0.0.0.0:3000` with trailing-slash directory indexing.

### Local Commands
```bash
npm install        # Install Express runtime dependency
npm run dev        # Start local server on http://127.0.0.1:3000
npm run lint       # Syntax check all JS modules + validate HTML SEO/JSON-LD/sitemap/robots
npm run build      # Generate production static bundle in dist/
```

### GitHub Pages Deployment
GitHub Actions workflow (`.github/workflows/deploy.yml`) validates and builds `dist/` cleanly on pushes to `main` and publishes directly to `https://rayaantasnim.github.io/Rating-Telemetry/`.

---

## Co-Founders & Credits
- **Rayaan Tasnim (`@rayaantasnim`)** — Co-Founder & Core System Architect
- **Jalees Habib (`@jaleeshabib`)** — Co-Founder & Chief Mathematical Architect
- **Organization:** **Olympiad Edge**
