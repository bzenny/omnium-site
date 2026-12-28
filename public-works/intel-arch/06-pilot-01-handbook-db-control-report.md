# 4-Case Handbook Correction Pilot — Deterministic Report

## Pre-Registered Input Hashes (SHA-256 Verified)

- `GROUND-TRUTH.json`: `8c6745fdf18071193cd1fe28dc4d9dfe7b031f22914087605831254d5f20dbbe`
- `CORPUS.json`: `8fa14f563bf3ab18c7eca4c67c5beb7dac48d43c5bebb326c653078f165eef17`

## Comparative Results Across Arms

| Metric | `ORD-DOC` (Memos) | `DB-CTRL-STRONG` (SQLite) | `LDR-ARCH` (Linked Records) |
|---|---:|---:|---:|
| Overall Recall (`TP/6`) | 3/6 (50.0%) | 3/6 (50.0%) | 5/6 (83.3%) |
| Clean Cases `C1–C3` Recall (`TP/3`) | 3/3 (100.0%) | 3/3 (100.0%) | 3/3 (100.0%) |
| Discontinuity `C4-DRIFT` Recall (`TP/3`) | 0/3 (0.0%) | 0/3 (0.0%) | 2/3 (66.7%) |
| False Positives (`FP/6`) | 5/6 (83.3%) | 0/6 (0.0%) | 0/6 (0.0%) |
| Precision | 37.5% | 100.0% | 100.0% |
| Retraction Cleared (`C2-RET`) | 0/2 | 2/2 | 2/2 |
| `P-03` Active Preserved / W-29 Cleared | True / False | True / True | True / True |
| Total Review Hours (`4h/flag`) | 32.0 h | 12.0 h | 20.0 h |
| Wasted False-Alert Review Hours | 20.0 h | 0.0 h | 0.0 h |
| Uncleared Retraction Cleanup Hours | 9.0 h | 0.0 h | 0.0 h |
| Schema & Link Maintenance Hours | 2.0 h | 8.0 h | 18.0 h |
| Missed Affected Permits (`FN`) | P-09, P-10, P-12 | P-09, P-10, P-12 | P-12 |
| False-Alert Permits (`FP`) | P-04, P-05, P-06, P-07, P-08 | None | None |

## Honest Interpretation & Disconfirmation Assessment

1. **Where the Database Control Ties or Wins (`C1–C3`):** On clean, centrally synchronized foreign-key records (`P-01`–`P-08`), a well-engineered SQLite relational database (`DB-CTRL-STRONG`) achieves **100% recall (3/3), 0% false alerts, and 2/2 clean retractions** at less than half the maintenance overhead of `LDR-ARCH` (`8.0 h` vs. `18.0 h`). **Narrowed claim confirmed:** on synchronized schemas without institutional drift, ordinary database indexing suffices—do *not* claim emergent organizational advantage there.
2. **Where Epistemic Systems-of-Systems Architecture Separates (`C4-DRIFT`):** Under realistic multi-authority discontinuity—publisher renumbering (`P-09`: `EQ-17` -> `EQ-22`) and omitted municipal edition metadata after CAD vendor bankruptcy (`P-10`)—`DB-CTRL-STRONG` collapses to **0/3 recall on `C4-DRIFT` (50.0% overall)**, whereas `LDR-ARCH` recovers **2/3 (`P-09`, `P-10`) with 0 false alerts (`P-11` cleanly excluded)**, raising overall recall to **83.3% (5/6)**.
3. **Where Even `LDR-ARCH` Honestly Loses (`P-12` — Right-to-Decline Boundary):** Neither `DB-CTRL-STRONG` nor `LDR-ARCH` catches `P-12` (subcontractor declined provenance conventions and copied `EQ-17` into unlinked `Final_v3.xlsx`). This empirically anchors Maier's managerial independence: no link architecture achieves 100% recall across non-participating actors without separate governance or auditing mechanisms.
4. **Cost-Benefit Tradeoff:** `LDR-ARCH` costs **+10.0 additional maintenance hours** over `DB-CTRL-STRONG` (`18.0 h` vs. `8.0 h`) in this single 12-permit cycle to recover **2 missed high-consequence structures** (`P-09`, `P-10`). That exact ratio (`+5.0` maintenance hours per recovered drift-case structure, amortizing sharply downward as permit volume and correction cycles grow) gives Paper 2 a concrete, non-rhetorical parameter for preregistered cost-accounting.
5. **Pilot Friction Resolved for Paper 2 (Model × Organization 2×2):** Because `DB-CTRL-STRONG` already solves `C1–C3` deterministically, Paper 2's 2×2 LLM experiment (`Lower/Higher capacity × Ordinary exchange/Linked records`) should **test whether frontier LLMs can bridge `C4-DRIFT` (and `P-12` partial-text clues!) without links**, and at what false-alert / review-burden cost compared to `LDR-ARCH`.
