# Arithmo-Edge: 20-ELO Rating Telemetry Hub

[![Canonical Hub](https://img.shields.io/badge/Canonical%20Hub-arithmo--edge.github.io%2FRating--Telemetry-00f0ff?style=flat-square)](https://arithmo-edge.github.io/Rating-Telemetry/)
[![Powered By](https://img.shields.io/badge/Powered%20By-Olympiad%20Edge-8b5cf6?style=flat-square)](https://github.com/rayaantasnim/Rating-Telemetry)
[![Standard](https://img.shields.io/badge/Integrity-Zero%20Pay--to--Win%2020--ELO-10b981?style=flat-square)](https://arithmo-edge.github.io/Rating-Telemetry/merit-elo/)

Official telemetry specification, interactive simulation suite, and canonical documentation hub for the **Arithmo-Edge 20-ELO Rating System**, powered by **Olympiad Edge** and co-founded by **Rayaan Tasnim (`@rayaantasnim`)** and **Jalees Habib (`@jaleeshabib`)**.

- **Live Canonical Hub:** [https://arithmo-edge.github.io/Rating-Telemetry/](https://arithmo-edge.github.io/Rating-Telemetry/)
- **Source Repository:** [https://github.com/rayaantasnim/Rating-Telemetry](https://github.com/rayaantasnim/Rating-Telemetry)
- **Sister Portals (14 Federated Portals · 1 Core + 13 Subsites):** [Contest-Portal](https://arithmo-edge.github.io/Contest-Portal/) · [Arithmo-Version](https://arithmo-edge.github.io/Arithmo-Version/)

---

## Core Architectural Covenant: Global Non-Monotonic Policy & Zero Pay-to-Win

- **Zero Monotonic Ratings:** Every single track across **`TRK-01` to `TRK-20`** is **non-monotonic** and can both increase and decrease based on match performance, post-contest hack outcomes, or system audits.
- **Zero Pay-to-Win Guarantee:** No paid subscription (`Plus`, `Pro`, `Singularity`) or Pay-As-You-Go tokens can ever directly purchase, boost, or protect ELO ratings.
- **100 Canonical ELO Ranks & Divisions:** Across the 20-ELO rating ecosystem (`60 Arena Tiers` [`12 tiers × 5 core arenas`] + `40 Non-Arena Tiers`).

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
| **Layer A: General ELO** | `#01 – #05` | `200` | **Mon–Thu Daily Arena Rounds & Fri Flagship Rounds** (`TRK-05` Mixed live in V1.0 Dec 16–19; `#01–#04` unlock sequentially Mid-Jan – Mar 2027), Ranked Arena Duels (`1–120 mins`, `2–10 players`), 15-min URL Direct Rival Challenges, 12 Shadow Bots (`Bot ELO >= Solver Arena ELO`). Gradual settlement **`T+30m` to `T+3h`** (3-hour Answer-Key appeal window). |
| **Layer B: Expert ELO** | `#06 – #10` | `0` | Weekly Expert Mode (`TRK-10` Mixed Expert unlocks **Dec 20, 2026**; `#06–#09` unlock sequentially Mid-Jan – Mar 2027; `0–7` rubric grading, `2–5` submission decay, peer **"Find the Flaw"** hacking). Final settlement **`T+12h`** (`6h` room-based hacking + `6h` server & appeal arbitration). |
| **Layer C: Weighted (70/30) Arena ELO** | `#11 – #15` | `60` | **`Math.round((0.70 × Expert ELO) + (0.30 × General ELO))`** — Initialized as `round((0.70 × 0) + (0.30 × 200)) = 60` (`TRK-15` reaches full Weighted (70/30) on Dec 20 upon `TRK-10` unlock; `TRK-11–#14` follow Mid-Jan – Mar 2027). |

---

## Staged Rollout Architecture (`Dec 2026 – March 2027`)

1. **Dec 16 – Dec 19, 2026 (V1.0 Pure General + Mixed Olympiad `#05` Only):**
   - Launches **Core Portal (`#00`)** + **Flagship Mixed Mathematical Olympiad (`#05`)** running **General Mode only** (`TRK-05`, Seed `200`), alongside 2–10p Arena Duels (`1–120m`), **15-min URL Direct Rival**, **12 Shadow Bots (`380–3140`)**, and **Public Standings (`#07`)**.
2. **Dec 20, 2026 (Expert Mode + Arithmo Forge `#10` Launch):**
   - **Expert Mode (`TRK-10`, Seed `0`)** unlocks on Dec 20 (activating full Weighted (70/30) Arena ELO `Math.round(0.70 × Expert + 0.30 × General)`), paired with **Arithmo Forge (`Portal #10`)** launching on Dec 20 for **5-pillar problem authoring** ahead of major contests.
3. **All of December 2026 (Mixed & Custom Seasonal Contests Only):**
   - Throughout December 2026 (including the **Dec 21–22 BdMO Special Warm-Up Championship**), only **Mixed Olympiad (`#05`)** and custom seasonal contests operate.
4. **Mid-January – March 2027 (2-Month Sequential Unlock of Arenas `#01–#04`):**
   - Starting **Mid-January 2027**, the remaining 4 single-domain arenas (**`#01 Number Theory`**, **`#02 Algebra`**, **`#03 Geometry`**, **`#04 Combinatorics & Permutation`**) unlock **one by one over a 2-month rollout window**.

#### Contest Cadence, Contract Lock & Provisional Calibration
- **Cadence:** **Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows, and Periodic Sunday Mega Arena Contests**, secured by **T-30s Pre-Match Contract Lock** (and **5-Min Contract**).
- **Segment Rating Caps (Applied Independently to General & Expert):** `Initiate` (`≤ 1199`), `Contender` (`≤ 1799`), `Advanced` (`≤ 2399`), `Finalist` (`2400+` Unlimited).
- **Dynamic System Expectation Engine:**
  - **Single-Domain Arenas (`#01–#04`):** `Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)`
  - **Mixed Arena (`#05`):** `Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)`
  - **Provisional Calibration:** Arena ELOs feature a Codeforces-style **Provisional Boost during the first 3–4 contests** with strict **anti-smurfing protections**.

---

### 2. Track `#16` · Overall All-Rounder ELO & Annual World Cup
- **Starting Seed:** `240.00`
- **Master RMS Formula:**
  ```text
  TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2)
  ```
- **Portal `#10` (Arithmo Forge) Authoring Gate:** Unlocks at `1500+` Overall All-Rounder ELO combined with `6 consecutive clean matches`.
- **Annual World Cup Qualification:** Year-end **Top 128** solvers on the Overall All-Rounder ELO leaderboard qualify directly; every Annual World Cup round feeds ELO directly into `Track #16`.

---

### 3. Track `#17` · Championship ELO (Seed `0` · 500-Baseline Calibration)
- **Flagship Scope:** Governs **Sat Special Windows** & Seasonal Championships (e.g., `Dec 21–22 BdMO Special Warm-Up Championship`) and **Periodic Sunday Mega Arena Contests** (e.g., `The Infinite Gauntlet`).
- **Dual-State Seed:** Actual starting seed is **`0`**, while the backend applies a Codeforces-style **`500`-baseline provisional calibration for the first `6` contests** (reverting to standard rating deltas once the user crosses `500+` or completes `6` contests).
- **All-Rounder Feed:** **`0.075 × Championship ELO`** feeds directly into `Track #16`.

---

### 4. Track `#18` · Contribution ELO (General Members Only · Non-Monotonic)
Mutually exclusive with `Track #19`; measures academic and community contributions by general members:
- **Arithmo Socials (`Portal #11`) Blog-to-Lab:** `+5 Contribution ELO`
- **Official KaTeX Study Guidebook:** `+2 Contribution ELO`
- **Find the Flaw & Forge (`Portal #10`):** Dynamic Forge ELO; during contests/hack phases `'Find the Flaw'` hacks affect contest points, and post-contest outcomes increase `TRK-18` on valid hacks and decrease it on failed hacks without triggering Blackhole flags.
- **Academy Feed:** `10%` (`0.10 × Active Member Academy ELO`) feeds into `Track #18`
- **Wallet Unlocks:** Free Arithmo Wallet credits at **`+50`**, **`+100`**, **`+250`**, and **`+500`**
- **HQ Induction Gate:** `+200 Contribution ELO` + `6 consecutive clean matches` + **Prime Sovereign approval**

---

### 5. Track `#19` · HQ Merit ELO & 5-Tier Ladder (HQ Staff Only · Non-Monotonic)
- **Mutual Exclusion (`TRK-18` vs `TRK-19`):** HQ staff hold ONLY `TRK-19` (no `TRK-18`; HQ contributions credit `TRK-19` directly starting at **`100`** with zero backdated ELO).
- **Non-Monotonic Sovereign Governance:** The system can slash `TRK-19` for poor problem-setting or abuse of power, while **ONLY the Prime Sovereign** holds authority to promote, demote, or expel HQ members.
- **5-Tier HQ Merit Ladder:** Core Sentinel (`100+`), Problem Architect (`300+`), Round Coordinator (`500+`), Chief Arbiter (`750+`), Prime Sovereign (`1000+ · Top 3 Officers Only`).

---

### 6. Track `#20` · Dual-Layer Academy ELO (Non-Monotonic)
- **Dual-Handle Isolation:** Institutional handle **`@username-academyname`** vs personal individual handle **`@username`**.
- **Layer 1 — Group Academy ELO:** `Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Σ(k=1..3)[Top 3 Members' All-Rounder ELO]` across `Rising Guild` (`≤ 5,499`), `Premier League` (`≤ 8,999`), and `Sovereign Citadel` (`9,000+`).
- **Layer 2 — Member Academy ELO:** Contributes **`0.075×`** to `Track #16` **ONLY while academy membership is active** (freezes immediately upon leaving or removal), plus `0.10×` to `Track #18` (non-HQ general members).

---

### 7. Anti-Farming Shield & Zero-Impact Modes
- **12 AI Shadow Bots (`Spark BOT 380` to `Apex BOT 3140`):**
  - If `Bot ELO < Solver's Live Domain Arena ELO` → **`LOCKED: UNRATED (Anti-Farm Active)`**
  - Only when `Bot ELO >= Solver's Live Domain Arena ELO` → **`UNLOCKED: 100% RATED`**
- **Zero ELO Impact Modes:** Virtual Practice (`Portal #13`), explicit Unrated Mode, Mega rounds outside eligible segment boundaries, and default URL Direct Rival Challenges (unless mutually toggled to Rated).

---

## Subfolder Route Map (7 Extensionless Endpoints)

| Route | Directory / Endpoint | Primary Scope |
| :--- | :--- | :--- |
| **01. Home** | `/` (`index.html`) | 20-Track Taxonomy Matrix, Master Composite Simulator, Dynamic Expectation Engine, 14 Federated Portals |
| **02. Core 15 Arena ELOs** | `/core-arenas/` | 5 Arenas × 3 Tiers (`#01–#15`), Weighted (70/30) Arena ELO Calculator, Segment Auto-Promotion |
| **03. All-Rounder & World Cup** | `/all-rounder/` | `Track #16` RMS Formula Calculator (`Seed 240.00`), `1500+` Forge Gate, Annual World Cup Top 128 |
| **04. Championship & 500-Baseline** | `/championship-elo/` | `Track #17` Flagship Events, Actual `Seed 0` w/ 500-Baseline 6-Contest Calibration Curve |
| **05. 20th Academy ELO** | `/academy-elo/` | Dual-Handle Isolation (`@username-academyname` vs `@username`), Active `0.075×` Feed & Group Divisions |
| **06. Contribution, HQ & Anti-Farm** | `/merit-elo/` | `TRK-18` vs `TRK-19` Mutual Exclusion, Dynamic HQ Ladder, Shadow Bot Anti-Farm Shield (`380–3140`) |
| **07. ELO Tiers and Ranks** | `/tiers-and-ranks/` | Complete 100 Canonical Ranks (`60 Arena + 40 Non-Arena`) across Tracks `#01–#20` |

---

## Edge Infrastructure, Local Development & Deployment

- **Edge Stack (14 Federated Portals · 1 Core + 13 Subsites):** **GitHub Pages + Cloudflare Workers + Firebase** featuring **Zero GitHub Actions in Live Flow**, a **Cloudflare Worker Secret Vault**, and a **98% Firestore Read-Shield**.
- **Offline CI Only:** GitHub Actions is reserved strictly for offline CI/CD builds (`.github/workflows/deploy.yml`) and Zero-PII data lake archival, publishing static assets to `https://arithmo-edge.github.io/Rating-Telemetry/`.

### Local Commands
```bash
npm install        # Install dependencies
npm run dev        # Start local Next.js/Express server on port 3000
npm run lint       # Run ESLint validation
npm run build      # Generate production bundle
```

---

## Co-Founders & Credits
- **Rayaan Tasnim (`@rayaantasnim`)** — Co-Founder & Core System Architect
- **Jalees Habib (`@jaleeshabib`)** — Co-Founder & Chief Mathematical Architect
- **Organization:** **Olympiad Edge**

