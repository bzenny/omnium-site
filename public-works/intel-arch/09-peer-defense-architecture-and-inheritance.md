# Where Capability Resides, When Organization Rivals Capacity, and What Successors Inherit: Formal Architecture, Prior-Art Boundaries, and Empirical Stress-Testing

*Status: Stage 5B Flagship Peer / Defense Paper (Working Edition v1.0) · Thomas James Hogan*

---

## Abstract

Contemporary AI evaluation predominantly measures intrinsic **participant capacity** inside closed, evaluator-managed test harnesses. We formalize why this practice conflates individual capability with **Evaluator-Supplied Organization (`ESO`)**, leaving multi-authority coordination, schema drift, alert retraction, and inter-generational inheritance outside the score. Grounded in a primary-source non-duplication audit of Hutchins (1995), Maier (1998), Engelbart (1962, 1992), Hu, Lu, and Clune (2024), and Takahashi (ALIGN), we introduce a boundary-indexed capability tuple $F = (P, T, E, R, H)$, a 19-term meso-layer architectural lexicon, and a five-case Classification Exit Test. We evaluate the core systems claim against two deterministic, reproducible testbeds designed explicitly to allow our architecture to lose: (1) **Pilot 01**, a SHA-256 pre-registered 12-permit multi-authority handbook benchmark pitting unlinked memos (`ORD-DOC`) and a competent normalized SQLite database (`DB-CTRL-STRONG`) against versioned canonical-concept provenance links (`LDR-ARCH`); and (2) **Pilot 02**, a deterministic synthetic stress suite modeling maintenance amortization, finite-budget alert exhaustion, and 10-round ecological narrowing. Pilot 01 proves that `DB-CTRL-STRONG` ties `LDR-ARCH` on clean synchronized schemas (`C1–C3`: `100%` recall, `0%` false alerts, `2/2` clean retractions) at less than half the maintenance overhead (`8.0 h` vs. `18.0 h`), collapsing to `0%` recall under realistic multi-authority discontinuity (`C4-DRIFT`), where `LDR-ARCH` recovers `66.7%` (`2/3`, `0` false alerts) while honestly missing non-participating opt-out records (`P-12`). We address four steelmanned objections, narrow our claims strictly to empirical bounds, and specify preregistered protocols for confirmatory live multi-LLM and longitudinal studies.

---

## 1. Research Question and Four-Way Originality Boundary

**Central Research Question.** *Under what conditions does changing the organization of intelligence improve what independently managed successors can discover, verify, and pass on—net of maintenance and verification costs, and relative to both model capacity scaling and ordinary database indexing?*

### 1.1 Primary-Source Non-Duplication Audit

To prevent claiming novelty for established scholarship, Table 1 fixes exact attribution boundaries across our five primary anchors (supplemented by Ashby 1956, Wiener 1961, Polanyi 1966, Popper 1972, Arthur 1989, Simon 1996, Clark & Chalmers 1998, Bowker & Star 1999, Odling-Smee et al. 2003, and Ostrom 2010):

| Anchor | Established Prior Art (Not Claimed as Ours) | Structural Boundary (Where Prior Art Stops) |
|---|---|---|
| **Hutchins (1995)** | Cognition propagates representational states across crew roles and artifacts (*Cognition in the Wild*). | Single-command naval hierarchy; zero managerial independence, commercial exit, retraction cascades, or model replacement. |
| **Maier (1998)** | Five SoS traits anchored on operational & managerial independence (*Systems Engineering* 1(4): 267–284). | Functional/physical systems interoperability; does not model epistemic error correction, retraction symmetry, or benchmark attribution. |
| **Engelbart (1962, 1992)** | H-LAM/T and ABC Model (A-work, B-improvement, C-meta-improvement via DKRs & Improvement Communities). | Voluntary human alignment; no generative models proposing B/C methods and no cross-replacement disappearance test net of DB/maintenance controls. |
| **Hu, Lu, & Clune (2024)** | Automated Design of Agentic Systems / Meta Agent Search (`arXiv:2408.08435`) discovers high-performing code-defined agents. | Single-owner closed benchmark harness; evaluator supplies boundaries & oracle; zero SoS independence, review-burden accounting, or DB control. |
| **Takahashi / ALIGN** | Programmatic research scope for *Intelligence Ecology* & *AI Ecology* (`aialign.net/en/research`). | High-level research agenda; does not operationalize our specific causal inheritance/narrowing mechanism or pre-registered DB-control benchmark. |

### 1.2 Four Original Claims & Explicit Falsification Criteria

1. **C1 — Evaluator-Supplied Organization (`ESO`) Thesis:** Observed benchmark performance $\mathrm{Perf}(P, \mathrm{Org} \mid F)$ jointly reflects participant capacity $\mathrm{Cap}(P \mid F)$ and uncredited harness organization $\mathrm{ESO}$. *Falsified if:* single-model benchmark scores predict multi-authority correction accuracy invariant to harness/interface changes.
2. **C2 — Epistemic Systems-of-Systems (`E-SoS`) Separation:** Under Maier operational/managerial independence with schema drift, defunct vendors, and calibration reversals, durable canonical-concept + assumption-envelope provenance links (`LDR-ARCH`) outperform both unlinked exchange (`ORD-DOC`) and strong relational indexing (`DB-CTRL-STRONG`) on drift recall and retraction symmetry, while remaining explicitly bounded by Right-to-Decline non-participation. *Falsified if:* ordinary SQL/ETL captures $\ge 95\%$ of drift cases at equal or lower total cost, or maintenance costs erase net gains across realistic registry scales.
3. **C3 — Cross-Replacement Developmental Inheritance:** B/C-level organizational improvements measurably improve independent successor performance on unseen problem families *after* retiring both originating model and originating team. *Falsified if:* gains vanish upon model/team replacement or induce net negative maintenance drag.
4. **C4 — Computational Remainder & Ecological Narrowing Paradox:** Temporarily unconstrained computation surfaces distinct epistemic services (e.g., cross-domain breakdown-profile indexing) testable under progressive constraint restoration; over multi-round operation, unprotected legibility-optimized review architectures recursively shrink unconventional engineering share while inflating conventional dashboard accuracy. *Falsified if:* abundance yields nothing distinct from scaled conventional search, or multi-round adaptive evidence produces no measurable narrowing of minority approaches.

---

## 2. Formal Relational Ontology and Boundary Framework

### 2.1 Non-Anthropomorphic Attribution Rule
This framework enforces strict non-reification: software, handbooks, registries, and institutional networks are never ascribed consciousness, personhood, or moral agency. Every capability statement is indexed to the **five-part Evaluation Frame**:

$$F = (P, T, E, R, H)$$

where $P$ is the bounded participant (human, model, human-tool pair, or multi-authority network), $T$ is the target task and validity criterion, $E$ is the institutional/informational environment (including disturbances and refusal rights), $R$ is the resource envelope (compute, latency, money, and finite human verification hours), and $H$ is the evaluation horizon.

### 2.2 Core Operational Definitions (Condensed From `FP2` §3)
- **Capacity** $\mathrm{Cap}(P \mid F)$: Reliable task accomplishment by $P$ holding organizing harness fixed.
- **Demonstrated Performance** $\mathrm{Perf}(P, \mathrm{Org} \mid F)$: Observed joint output of $P$ and $\mathrm{Org}$ (including $\mathrm{ESO}$).
- **Boundary Shift:** Moving the analytical boundary of $P$ outward (compilation: historical $\mathrm{Org} \to \mathrm{Cap}$) or inward (decomposition: individual $\mathrm{Cap} \to \mathrm{Org}$). **Mandatory Dual-Reporting Rule:** Whenever a Boundary Shift alters classification, both boundaries and the distinct engineering decisions they inform must be reported.
- **Epistemic System-of-Systems (`E-SoS`):** Multi-authority knowledge network satisfying Maier operational and managerial independence, including the **Right to Decline / Withdraw**.
- **Retraction Symmetry:** Capacity to propagate an edge-scoped withdrawal or calibration reversal with recall, latency, and safety comparable to initial alert propagation—without corrupting co-occurring valid alerts.
- **Alert Exhaustion:** Feedback degradation occurring when false-alert volume exceeds finite human verification capacity in $R$, depressing *effective verified recall* despite higher message speed.
- **Developmental Inheritance vs. Access:** Measurable successor gain post-replacement (model + team retired), distinct from raw archive availability.
- **Ecological Narrowing:** Multi-round feedback in which legibility-favored review speed skews subsequent institutional choice and training corpora away from unlinked/unconventional methods.

![Category 2 Technical Figure — Evaluation Boundary Decomposition and E-SoS Topology](./assets/intel-arch-fig-cat2-architecture.svg)
*Figure 1 (Category 2 — Technical Figure): Formal decomposition of Evaluator-Supplied Organization (`ESO`) alongside the four-authority Epistemic System-of-Systems (`E-SoS`) provenance, edge-scoped retraction, and Right-to-Decline topology. Reproducible SVG generated by `run_pilot02.py`.*

### 2.3 Classification Exit Test Summary (`FP2` §4)
Five benchmark interventions (`T1`–`T5`: model-only upgrade, cross-authority provenance schema, compiled linter Boundary Shift, unthrottled broadcast causing Alert Exhaustion, and 10-year legacy lock-in) confirm unambiguous classification once $F = (P, T, E, R, H)$ is declared. In `T3` (a 2-year team audit method compiled into an apprentice's linter), narrow-boundary reporting classifies an individual capacity increase (informing staffing), whereas wide-boundary reporting classifies compiled historical organization (informing obsolescence risk when standards change). Formal blinded multi-rater reliability ($\kappa$) across 10 anonymized cases is queued as Paper 1's confirmatory exit test.

---

## 3. Pilot 01: Pre-Registered 4-Case Handbook Benchmark & Strong Database Control

### 3.1 Experimental Design & Pre-Registration Integrity
To test **C2** without strawmanning relational databases, we constructed a manually auditable 12-permit synthetic corpus (`CORPUS.json`, SHA-256 `8fa14f563bf3ab18c7eca4c67c5beb7dac48d43c5bebb326c653078f165eef17`) and locked ground truth (`GROUND-TRUTH.json`, SHA-256 `8c6745fdf18071193cd1fe28dc4d9dfe7b031f22914087605831254d5f20dbbe`) across five independent simulated authorities (`uni-lab`, `indep-lab`, `standards-assoc`, defunct `cad-vendor`, `muni-registry`) prior to execution (`run_pilot.py`, Python stdlib + SQLite):

- **`C1-REV` (`P-01`–`P-03`, 3 affected):** Clean `EQ-17@Ed.4` subzero overlap `[-15, -5]°C`. `P-03` carries *both* active `F-01` and retracted `W-29`.
- **`C2-RET` (`P-04`–`P-05`, 2 unaffected):** Flagged under `W-29`, subsequently retracted by Lab B (`R-29`, strain-gauge calibration artifact).
- **`C3-SIM` (`P-06`–`P-08`, 3 unaffected):** Superficial lookalikes (mild coastal temperature band, fixed `Ed.5`, lexical lookalike `EQ-18`).
- **`C4-DRIFT` (`P-09`–`P-12`, 3 affected + 1 unaffected):** Publisher renumbering (`EQ-17 → EQ-22` on cold `P-09` and mild lookalike `P-11`), missing municipal `handbook_edition` (`NULL`) with defunct CAD vendor export (`P-10`), and an independent subcontractor opting out into unlinked `Final_v3.xlsx` (`P-12`).

Three arms ran on identical underlying facts: **`ORD-DOC`** (unlinked memo keyword lookup), **`DB-CTRL-STRONG`** (normalized SQLite schema with exact `(equation_id, edition)` foreign keys, SQL temperature-interval overlap, and SQL `LEFT JOIN` retraction exclusion), and **`LDR-ARCH`** (canonical concept IDs, alias history, sensitivity-envelope matching, edge-scoped retraction chain).

### 3.2 Verified Pilot 01 Results

| Metric | `ORD-DOC` (Memos) | `DB-CTRL-STRONG` (SQLite) | `LDR-ARCH` (Linked Records) |
|---|---:|---:|---:|
| Overall Recall (`TP/6`) | `3/6` (50.0%) | `3/6` (50.0%) | **`5/6` (83.3%)** |
| Clean `C1–C3` Recall (`TP/3`) | `3/3` (100.0%) | **`3/3` (100.0%)** | `3/3` (100.0%) |
| Drift `C4-DRIFT` Recall (`TP/3`) | `0/3` (0.0%) | `0/3` (0.0%) | **`2/3` (66.7%)** |
| False Positives (`FP/6`) | `5/6` (83.3%) | **`0/6` (0.0%)** | **`0/6` (0.0%)** |
| Precision | `37.5%` | **`100.0%`** | **`100.0%`** |
| Retractions Cleared (`C2-RET`) | `0/2` | **`2/2`** | **`2/2`** |
| `P-03` Active Kept / `W-29` Cleared | `True / False` | **`True / True`** | **`True / True`** |
| Total Review Hours (`4h/flag`) | `32.0 h` | `12.0 h` | `20.0 h` |
| Wasted False-Alert + Retraction Cleanup | `29.0 h` (`20h + 9h`) | **`0.0 h`** | **`0.0 h`** |
| Schema & Link Maintenance Hours | `2.0 h` | **`8.0 h`** | `18.0 h` (`+10.0 h`) |
| Missed Affected Permits (`FN`) | `P-09, P-10, P-12` | `P-09, P-10, P-12` | **`P-12`** |

![Category 3 Empirical Visualization — Pilot 01 Clean vs. Drift Recall and Effort](./assets/intel-arch-fig-cat3-pilot01-db-control.svg)
*Figure 2 (Category 3 — Empirical Visualization): Verified outputs plotted directly from `pilot-01-handbook-db-control/RESULTS.json` (SHA-256 locked synthetic pilot).*

**Strict Scope Interpretation:** Pilot 01 **falsifies** any broad claim that provenance architecture outperforms relational databases on clean synchronized schemas (`C1–C3`). Conversely, it demonstrates exact architectural separation under multi-authority drift (`C4-DRIFT`: `0%` → `66.7%` drift recall at `0%` FP) while honestly quantifying both the `+10.0 h` upfront maintenance delta and the unlinked opt-out ceiling (`P-12`).

---

## 4. Pilot 02: Synthetic Scaling, Alert Exhaustion, and Ecological Narrowing Models

> **Epistemic Boundary:** Pilot 02 (`pilot-02-scaling-and-ecology/run_pilot02.py`) is a **deterministic synthetic computational stress and feedback model** (Stage 3B). It establishes quantitative break-even curves and parameter hypotheses for Papers 2–3 and is **never** cited as live municipal field evidence.

### 4.1 Experiment 2A — Maintenance Amortization Across Scale (`N`) and Cycles (`K`)

| Scenario | `DB-CTRL` Maint | `LDR-ARCH` Maint | Delta (`+h`) | Extra Drift Recovered | Extra Maint / Recovered Permit | `ORD-DOC` Wasted FP |
|---|---:|---:|---:|---:|---:|---:|
| `N=12, K=1` (Pilot 01 scale) | `7.24 h` | `17.20 h` | `+9.96 h` | `2` | **`4.98 h`** | `3.6 h` |
| `N=50, K=4` (Small county, 2 yrs) | `11.00 h` | `27.00 h` | `+16.00 h` | `8` | **`2.00 h`** | `105.6 h` |
| `N=200, K=8` (Mid metro, 5 yrs) | `18.00 h` | `50.00 h` | `+32.00 h` | `40` | **`0.80 h`** | `883.2 h` |
| `N=1000, K=15` (Regional, 10 yrs) | `41.00 h` | `144.00 h` | `+103.00 h` | `405` | **`0.25 h`** | `8,280.0 h` |

*Finding:* Upfront provenance maintenance is uneconomical for tiny, one-off registries (`4.98 h/permit`) and amortizes by `~20×` (`0.25 h/permit`) at regional multi-year scale—confirming that architectural viability is strictly a function of $(N, K)$ and polycentric cost allocation.

### 4.2 Experiment 2B — Alert Exhaustion Under Finite Review Capacity (`40 h` / 10 Permits)
Holding true affected structures at `10` (`5` clean, `4` linked drift, `1` opt-out) under a `40`-hour review budget, increasing the unlinked false-alert multiplier from `0×` to `4×` (queue `5 → 45`) degrades `ORD-DOC`'s *effective verified recall* monotonically from **`50.0%` → `31.3%` (`1×`) → `16.4%` (`2×`) → `6.4%` (`4×`)**, whereas `DB-CTRL` holds `50.0%` and `LDR-ARCH` holds `90.0%` without overflowing the human review ceiling.

### 4.3 Experiment 2C — 10-Round Ecological Narrowing & Protected Inquiry Headroom
Starting from a `30.0%` baseline share of unconventional/novel engineering designs across 10 annual rounds:
- **Fixed Evidence (Control):** Remains `30.0%` through Year 10.
- **Unprotected Fast-Track (Adaptive Feedback, `1.38×` legibility/review-speed advantage for conventional linked methods):** Novel share drops `30.0% → 7.89%` (Yr 5) → **`1.68%` (Yr 10)**. Simultaneously, conventional model accuracy climbs `78.0% → 95.4%`, while model accuracy on novel designs degrades `72.0% → 49.3%`.
- **Protected Inquiry Headroom (`20%` ring-fenced research/review lane):** Novel share stabilizes at **`20.83%`** by Year 10 while leaving the main conventional inspection lane unchanged.

![Category 3 Synthetic Benchmark Visualization — Alert Exhaustion and 10-Round Ecological Narrowing](./assets/intel-arch-fig-cat3-pilot02-stress-ecology.svg)
*Figure 3 (Category 3 — Synthetic Benchmark Visualization): Deterministic model outputs plotted directly from `pilot-02-scaling-and-ecology/RESULTS.json`.*

---

## 5. Steelmanned Opposition and Explicit Scope Narrowing

1. **Database & ETL Skeptic (`O1`):** *Conceded on synchronized schemas (`C1–C3`).* Provenance architecture is justified strictly where Maier managerial independence prevents single-owner ETL (renumbering, defunct vendors, missing local columns).
2. **Frontier Long-Context LLM Skeptic (`O2`):** *Genuinely open and empirically untested here.* A frontier model reading raw errata bulletins and `P-12`'s narrative mention of `Final_v3` might outperform deterministic links on opt-out clues—or might trigger unacceptable false alerts on `C3-SIM`. This exact competition motivates Paper 2's preregistered live 2×2 experiment.
3. **Maintenance-Cost Skeptic (`O3`):** *Conceded for small single-cycle registries (`N=12, K=1`).* Practical adoption requires multi-year scale (`N ≥ 200`) and shifting schema-authoring burden upstream to standards bodies and software vendors rather than local permit offices.
4. **Scope-Inflation Skeptic (`O4`):** *Conceded on current empirical maturity.* Pilot 01–02 prove deterministic information-flow separation and synthetic feedback dynamics—not 10-year real-world civilizational ecology. All ecological claims remain explicitly bounded as longitudinal hypotheses pending Paper 3.

---

## 6. Preregistration Roadmap for Confirmatory Papers 1–3

- **Paper 1 Confirmatory Gate (*Where Does Capability Reside?*):** Blinded multi-rater classification of 10 real/worked interventions using `FP2` §3 (target inter-rater agreement $\kappa \ge 0.75$; explicit dual reporting on Boundary Shifts).
- **Paper 2 Confirmatory Gate (*When Does Organization Rival Model Capacity?*):** Preregistered 2×2 (`Lower` vs. `Higher` live foundation model capacity $\times$ `ORD-DOC` vs. `LDR-ARCH`, plus `DB-CTRL-STRONG` control) across reserved unseen multi-family synthetic cases (`C1–C4`, including opt-out partial-text clues). Primary estimands: $B - A$, $D - C$, $C - A$, $D - B$, and interaction $(D - C) - (B - A)$ under a fixed false-alert ceiling and review budget, reporting paired uncertainty intervals and net maintenance cost.
- **Paper 3 Confirmatory Gate (*What Does the Next System Inherit?*):** Multi-round replacement study retiring originating model and originating team across three inherited artifact regimes (*answers only*, *answers + methods + failed trials*, *+ evaluated improvement proposals*), paired with fixed- vs. adaptive-evidence rounds to test Ecological Narrowing and Computational Remainder vs. scaled conventional search.

---

## References

- Arthur, W. B. (1989). Competing technologies, increasing returns, and lock-in by historical events. *The Economic Journal*, 99(394), 116–131.
- Ashby, W. R. (1956). *An Introduction to Cybernetics*. Chapman & Hall.
- Bowker, G. C., & Star, S. L. (1999). *Sorting Things Out: Classification and Its Consequences*. MIT Press.
- Clark, A., & Chalmers, D. J. (1998). The extended mind. *Analysis*, 58(1), 7–19.
- Engelbart, D. C. (1962). *Augmenting Human Intellect: A Conceptual Framework* (AFOSR-3223). Stanford Research Institute.
- Engelbart, D. C. (1992). *An ABC Model for Bootstrapping Collective IQ*. Doug Engelbart Institute (`https://dougengelbart.org/content/view/230/`).
- Hu, S., Lu, C., & Clune, J. (2024). Automated design of agentic systems (`arXiv:2408.08435`).
- Hutchins, E. (1995). *Cognition in the Wild*. MIT Press.
- Maier, M. W. (1998). Architecting principles for systems-of-systems. *Systems Engineering*, 1(4), 267–284. `https://doi.org/10.1002/(SICI)1520-6858(1998)1:4<267::AID-SYS3>3.0.CO;2-D`
- Odling-Smee, F. J., Laland, K. N., & Feldman, M. W. (2003). *Niche Construction: The Neglected Process in Evolution*. Princeton University Press.
- Ostrom, E. (2010). Beyond markets and states: Polycentric governance of complex economic systems. *American Economic Review*, 100(3), 641–672.
- Polanyi, M. (1966). *The Tacit Dimension*. Doubleday / University of Chicago Press.
- Popper, K. R. (1972). *Objective Knowledge: An Evolutionary Approach*. Oxford University Press.
- Simon, H. A. (1996 [1969]). *The Sciences of the Artificial* (3rd ed.). MIT Press.
- Takahashi, K. / ALIGN. *Research — Intelligence Ecology & AI Ecology* (`https://www.aialign.net/en/research`).
- Wiener, N. (1961 [1948]). *Cybernetics* (2nd ed.). MIT Press.
