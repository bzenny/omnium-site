# Pilot 02 — Synthetic Scaling, Alert-Exhaustion & Ecological Narrowing Report

> **Epistemic Boundary:** Deterministic synthetic computational stress model (Stage 3B). Establishes quantitative break-even curves and parameter bounds prior to live multi-LLM and institutional field trials in Papers 2–3; never cited as field data.

## Experiment 2A — Maintenance Amortization Across Scale & Correction Cycles

| Scenario | DB Maint (h) | LDR Maint (h) | Delta (h) | Extra Drift Recovered | Extra Maint / Recovered Permit | ORD-DOC Wasted FP (h) |
|---|---:|---:|---:|---:|---:|---:|
| N=12, K=1 (Pilot 01 scale) | 7.24 | 17.2 | +9.96 | 2 | **4.98 h** | 3.6 |
| N=50, K=4 (Small county, 2 yrs) | 11.0 | 27.0 | +16.0 | 8 | **2.0 h** | 105.6 |
| N=200, K=8 (Mid metro, 5 yrs) | 18.0 | 50.0 | +32.0 | 40 | **0.8 h** | 883.2 |
| N=1000, K=15 (Regional network, 10 yrs) | 41.0 | 144.0 | +103.0 | 405 | **0.25 h** | 8280.0 |

## Experiment 2B — Alert Exhaustion Under Finite Review Budget (40 h / 10 Permits)

| False-Alert Multiplier | ORD-DOC Queue | ORD-DOC Effective Recall | DB-CTRL Effective Recall | LDR-ARCH Effective Recall |
|---:|---:|---:|---:|---:|
| 0.0x | 5 | **50.0%** | 50.0% | 90.0% |
| 0.25x | 7 | **50.0%** | 50.0% | 90.0% |
| 0.5x | 10 | **50.0%** | 50.0% | 90.0% |
| 1.0x | 15 | **31.3%** | 50.0% | 90.0% |
| 2.0x | 25 | **16.4%** | 50.0% | 90.0% |
| 4.0x | 45 | **6.4%** | 50.0% | 90.0% |

## Experiment 2C — 10-Round Ecological Narrowing (Unconventional Share Starting at 30.0%)

- **Fixed Evidence (Control):** Year 0 = `30.0%` → Year 5 = `30.0%` → Year 10 = `30.0%`.
- **Unprotected Fast-Track (Adaptive Feedback):** Year 0 = `30.0%` → Year 5 = `7.89%` → Year 10 = **`1.68%`** (while conventional model accuracy rises from `78.0%` to **`95.4%`** and novel-design accuracy drops to **`49.3%`**!).
- **Protected Inquiry Headroom (20% Ring-Fenced Lane):** Year 0 = `30.0%` → Year 5 = `22.89%` → Year 10 = **`20.83%`** (preserves minority inquiry headroom without slowing conventional inspection).

## Generated Visual Assets
- `tech_fig1_eso_and_esos_architecture.svg` (Category 2 — Technical Figure)
- `emp_fig1_pilot01_db_control.svg` (Category 3 — Empirical Plot of Pilot 01)
- `emp_fig2_pilot02_scaling_and_ecology.svg` (Category 3 — Synthetic Stress Plot of Pilot 02)
