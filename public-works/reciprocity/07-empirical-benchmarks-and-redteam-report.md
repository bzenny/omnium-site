# Stage 3B — Empirical Benchmark & Adversarial Red-Team Report

*Project Reciprocity (`PR-001`) & Observational Valuation (`PR-OV`) · Method: `5s-research` v1.2 · Reproducible Evaluation Record*

> **Epistemic Discipline:** This report strictly separates **(1) verified published empirical data** (`H2` and the 5 pre-disclosure historical crisis profiles in `H1`), **(2) stylized control benchmarks** (`H1` 20-package control cohort), and **(3) deterministic synthetic multi-agent simulations** (`R1–R3`, seed `42`). All source scripts and raw JSON outputs live in `scratch/`.

---

## 1. Executive Verdict of the Stage 3B Sprints

Following Stage 2’s registered-report win/fail rules (*allow `PR-OV` to lose honestly*), our tests yielded **three sharp, non-trivial findings** that reshape Stage 5B:

1. **Honest Tie / Pruned Claim on Routine Fragility (`H1`):** A transparent, three-variable **Simple Static Civic Heuristic** (`reach^1.3 × (1 / bus_factor) × (1 − funding)`) achieved **1.00 Precision@5 and 1.00 Recall@5** (mean crisis rank `3.0`—optimal), **tying** `PR-OV`’s multi-lens fragility model (`1.00 / 1.00`, mean rank `3.0`). Both decisively defeated Naive Popularity (`0.00`) and Naive Additive `V = D + S` (`0.00`). **Consequence:** We **prune** any claim that opaque AI scoring is required for routine public-goods underfunding triage; `PR-OV`’s real marginal gain on `H1` was limited to elevating the stealthy social-engineered takeover (`XZ Utils`) by one rank (`#4 → #3`) via governance-transition anomaly tracking.
2. **Severe Reflexivity Failure of Unbounded AI-on-AI Scoring (`R1–R3`):** In our non-strawman synthetic stress-test (24 attackers competing for 30 payout slots across 12 windows), **Unbounded AI-on-AI** collapsed worst of all—surrendering **95.0%** of top-30 budget to Sybil/AI-echo/Goodhart attackers by window `t12` (`93.2%` even at 10% Sybil!), worse than `RetroPGF List Proxy` (`91.2%`) and `Scalar V = D + S` (`86.8%`). **PR-OV Full (Bounded + Human-Anchor)** held attacker capture to **5.4%** at 25% Sybil (`2.2%`–`10.8%` across 10%–45% Sybil) while retaining **100% Recall@30** on quiet critical infrastructure (`Spearman ρ = +0.892`).
3. **Two Critical Ablation Lessons (`R1–R3`):**
   - **Removing Human-Anchor Audits breaks `PR-OV`:** Attacker capture **more than triples** (`5.4% → 17.4%` at 25% Sybil; `10.8% → 34.5%` at 45% Sybil) and rank fidelity drops (`ρ = +0.892 → +0.706`), proving automated lineage dampening alone *cannot* stop stealthy Goodhart gamers.
   - **Noise-Smoothing vs. Step-Obsolescence Trade-Off on Axiom 12:** Under gradual utility decay with Gaussian noise, `PR-OV (No Expiry)` actually scored marginally *higher* rank correlation (`ρ = +0.906` vs. `+0.892`) because gentle multi-window averaging denoised measurement jitter! This sharpens Axiom 12 for Stage 5B: **intra-window smoothing is beneficial, while hard expiration gates remain vital specifically against step-function Schumpeterian obsolescence and permanent status rents.**

---

## 2. Sprint `H1` — Historical Open-Source Fragility Backtest

- **Script:** `run_h1_h2_bench.py` · **Raw Output:** `h1_h2_results.json`
- **Design:** 5 verified pre-disclosure crisis cases (*OpenSSL pre-Apr 2014*, *`left-pad` pre-Mar 2016*, *Apache Log4j pre-Nov 2021*, *`core-js` pre-Feb 2023*, *XZ Utils pre-Mar 2024*) embedded inside a stylized 20-package control cohort (10 well-funded multi-maintainer core stacks + 10 hyped/solo non-critical packages testing false-positive traps).

| Estimator | Precision@5 | Recall@5 | Mean Crisis Rank *(Optimal = 3.0)* | `XZ Utils` Rank | Diagnosis |
|---|---:|---:|---:|---:|---|
| **Naive Popularity (Stars)** | `0.00` | `0.00` | `20.6` | `#24` | Completely blind to low-star foundational infrastructure |
| **Naive Additive (`V = D + S`)** | `0.00` | `0.00` | `15.8` | `#15` | Rewards already-funded corporate cores & hype; misses all 5 crises |
| **Simple Static Civic Heuristic** | **`1.00`** | **`1.00`** | **`3.0`** | `#4` | **Matches `PR-OV` on recall/precision with zero AI opacity** |
| **`PR-OV` Multi-Lens (Societal + Gov Anomaly)** | **`1.00`** | **`1.00`** | **`3.0`** | `#3` | Ties static heuristic overall; adds targeted sensitivity to maintainer-handover anomalies |

> **Methodological Caveat:** Because the 20 controls are a stylized stress-test cohort rather than live npm/PyPI/Linux dependency-graph scrapes, `H1` demonstrates *structural separability* and enforces our *anti-overclaiming guardrail*—it does **not** prove field recall on raw noisy package registries (which requires a future empirical scrape).

---

## 3. Sprint `H2` — Verified Inference Deflation & Retro Funding Volatility

**Category 3 — Empirical Visualization (Verified Published Datasets Only):**

![Verified LLM Inference Deflation and Optimism Retro Funding Pools](./assets/reciprocity-fig-cat3-verified-deflation-retropgf.png)

*Caption (Category 3 — Verified Published Data):* Panel A plots verified inference-price declines from Stanford HAI (*AI Index Report 2025*: `$20.00 → $0.07` per million tokens for GPT-3.5-tier `64.8%` MMLU between Nov 2022 and Oct 2024, `>280×`) and Epoch AI (*Cottier et al., March 2025*: `9×–900×/yr` across benchmarks, median `~50×/yr`, GPQA Diamond `40×/yr`). Panel B plots verified Optimism Retro Funding pools (`R3`: `30M OP / 501 projects`; `R4`: `10M OP / ~88 projects`; `R5`: `8M OP / 79 projects`; `R6`: `2.4M OP` governance) prior to Optimism’s 2025 shift to continuous epochs.

---

## 4. Sprint `R1–R3` — Synthetic Adversarial Reflexivity Red-Team & Ablations

- **Script:** `run_r1_r3_redteam.py` · **Raw Output:** `r1_r3_redteam_results.json`
- **Design (Non-Strawman):** 120 artifacts across 12 bounded windows (`15` quiet critical infra, `81` honest work including `25` gradually aging items, `14` Sybil/AI-echo synthetic spam, `10` stealthy Goodhart multitask gamers with real moderate usage + degraded safety). Total attackers (`24`) are strictly fewer than payout slots (`30`).

| Regime (`25% Sybil`, Window `t12`) | Attacker Capture % *(Lower Better)* | Quiet Infra Recall@30 *(Higher Better)* | Spearman `ρ` vs. Active Truth | Attacker Capture at `10%` / `45%` Sybil |
|---|---:|---:|---:|---:|
| **Unbounded AI-on-AI** | `95.0%` | `6.7%` | `+0.276` | `93.2%` / `96.5%` |
| **RetroPGF List Proxy** | `91.2%` | `0.0%` | `+0.226` | `88.0%` / `94.1%` |
| **Scalar `V = D + S`** | `86.8%` | `0.0%` | `+0.255` | `84.7%` / `89.0%` |
| *Ablation:* `PR-OV` (No Human Audit) | `17.4%` | `100.0%` | `+0.706` | `17.4%` / `34.5%` |
| *Ablation:* `PR-OV` (No Expiry / Smoothed) | `7.9%` | `100.0%` | `+0.906` | `7.9%` / `7.9%` |
| **`PR-OV` Full (Bounded + Human Anchor)** | **`5.4%`** | **`100.0%`** | **`+0.892`** | **`5.4%`** / **`10.8%`** |

**Category 3 — Synthetic Simulation Output (Strictly Synthetic; NOT Live Telemetry):**

![Synthetic Red-Team and Ablation Simulation Output](./assets/reciprocity-fig-cat3-synthetic-redteam-reflexivity.png)

---

## 5. Category 2 — Technical Architecture Specification

**Category 2 — Technical Figure (Editable Reproducible SVG):**

![PR-001 and PR-OV Non-Collapsing Technical Architecture](./assets/reciprocity-fig-cat2-architecture.png)

*Caption (Category 2 — Technical Specification):* Reproducible architectural diagram specifying Layer 1 (Three-Tier Compute Reality & Unconditioned Floor), Layer 2 (Value-Agnostic Provenance interfacing with `SDC`), the one-way **Human Dignity Firewall (`RP-14`)**, and Layer 3 (`PR-OV` Bounded Temporal Windows, Four Non-Collapsing Lenses, Axioms 11–13, and Human-Anchor Reflexivity Circuit Breakers).
