> **Epistemic Status:** *Stage 4 Practitioner Field Guide & Verified Standards Crosswalk (`Working Edition`). Reconciles all regulatory references to verified final statutory texts (`EU AI Act Regulation (EU) 2024/1689`, `ISO/IEC 42001:2023`, `NIST AI RMF 1.0`, `NIST FIPS 203–205`) and operationalizes Gate G3's Proportional Gradient and Reformed ESRI.*

# Technological Covenant Theory — Practitioner Field Guide, Verified Standards Crosswalk & Proportional Implementation Playbook

*Author: Thomas James Hogan · Series: Technological Covenant Theory (TCT · `OG-016`) — `5s-research v1.2` Stage 4 Desk Reference*

---

## 1. Quick-Triage Card: Diagnosing Governance Pathology in Five Minutes

Use this diagnostic card whenever an AI or automated decision system triggers complaints, audit gaps, or public distrust. Identify which pillar of the **Insight–Integrity–Intention Triad** is missing—or whether the **Material Substrate** or **Layer 5 Telos** has fractured:

| Symptom Observed in Practice | Missing Component | Canonical Diagnosis | First Practical Repair Move |
|---|---|---|---|
| System works well on a narrow efficiency metric, logs are tidy, yet affected communities never authorized its goal and cannot contest it. | **Missing Intention** | **Benevolent Opacity** | Open Layer 2 participatory review; establish binding human appeal channel and publish objective-function trade-offs. |
| Board approved deployment in good faith, yet bias or harm complaints turn into unprovable narrative disputes ("we followed best practices"). | **Missing Integrity** | **Accountable Injustice** | Deploy Rung 1 salted append-only decision logs, disaggregated demographic evaluation cards, and independent Verifier access. |
| Rules were democratically voted and recorded immutably, yet vulnerable edge cases are systematically harmed with zero adaptive override. | **Missing Insight** *(or rigid automation)* | **Verified Incompetence** | Restore human-in-the-loop contextual override (Layer 5 Prudence) and adaptive feedback loops before enforcing hard rules. |
| Long-lived encrypted audit trails or identity roots rely solely on RSA/ECC; external auditors lack independent compute to test vendor models. | **Substrate Debt** | **Compute / PQC Fragility** | Start cryptographic inventory & hybrid `FIPS 203/204` migration; allocate independent sandbox audit compute. |
| All compliance checklists and composite scores are green, yet users report manipulation, dark patterns, regret, or eroded dignity. | **Missing Layer 5 / Scalar Collapse** | **Compliance Theater / Goodhart Drift** | Dismantle single-scalar release gates; enforce non-compensable Dignity & Safety floors; run external Layer 5 Value Audit. |

---

## 2. Three-Tier Proportional Implementation Gradient (Closing the SME Burden Gap)

Governance architecture must match system risk and institutional capacity. Small clinics, schools, and local nonprofits **do not** implement the full hyperscale stack; high-risk frontier systems **may not** hide behind minimal self-checks.

| Requirement Domain | **Tier 1: Minimum Viable Covenant (`MVC`)** *(Low-Risk / SME / Nonprofit)* | **Tier 2: Institutional Ethical Stack** *(Moderate-Risk Commercial / Municipal)* | **Tier 3: Frontier & High-Risk Covenant Stack** *(Healthcare, Justice, Critical Infra, Frontier AI)* |
|---|---|---|---|
| **Risk Profile** | Advisory/internal productivity tools; low reversible impact; no automated denial of essential rights. | Consequential consumer/civic allocation; reversible decisions affecting access, credit, or services. | High-risk EU Annex I/III systems; life, liberty, health, welfare, or frontier general-purpose models. |
| **Verifiability Ladder Rung** | **Rung 1 (Light):** Plain-language Model Card, version tag, basic salted decision log, annual PQC-readiness check. | **Rung 1 (Full):** Signed provenance manifests (C2PA/SLSA), disaggregated demographic audits, salted append-only logs, hybrid PQC roadmap. | **Rungs 1–3:** Full Rung 1 + **Rung 2** confidential CPU/GPU TEE remote attestation + **Rung 3** deterministic safety circuit breakers & PQ threshold sign-off. *(Rung 4 ZKML = research horizon only.)* |
| **Role Architecture** | **1–2 Combined Roles:** Named accountable **Steward** (with halt power) + peer/periodic external **Verifier** review. | **3 Distinct Roles:** Operational **Steward**, independent internal **Verifier** (reporting outside product), designated **Synthesist**. | **Full Multi-Level Triad:** Operational, Tactical & Strategic Stewards + accredited **External Verifier** + funded community **Synthesist** + binding Ethics Board. |
| **Layer 2 Empathy** | Plain-language user notice + working human email/phone appeal channel (≤14-day response). | Pre-deployment stakeholder workshop + formal grievance portal + quarterly user listening sessions. | Non-plutocratic binding community co-governance council + paid affected-party advisors + independent ombudsman appeal (≤30-day SLA). |
| **Layer 5 Rituals** | Semiannual 90-minute Value Check & blameless incident note. | Quarterly Retrospective + annual Value Audit + documented deployment sign-off. | Formal Deployment Review + Quarterly Retrospectives + Blameless Public Post-Mortems + Annual Public Covenant Renewal. |
| **Flourishing Profile** | Check **Non-Compensable Dignity & Safety Floor** checklist + user regret/comprehension spot-check. | Hard Dignity/Safety floor + 4 unmerged diagnostic indicators (`Agency, Growth, Belonging, Purpose`) + worst-off group check. | Full **Non-Compensable Partial-Order Profile** + disaggregated worst-off disparity floors + ecological energy/water disclosure (`kWh`, `gCO₂eq`) + external narrative audit. |

---

## 3. Verified Regulatory & Standards Crosswalk (`TCT-CNS` as Translation Layer)

`TCT-CNS` does **not** replace legal statutes or certifiable management standards; it translates their high-level clauses into concrete technical, operational, and cultural mechanisms using verified final statutory citations:

| Governance Obligation | **NIST AI RMF 1.0 (2023)** | **EU AI Act — Reg. (EU) 2024/1689** *(Verified Final Articles)* | **ISO/IEC 42001:2023** *(Verified Final Clauses)* | **TCT-CNS Compositional Mechanism** | **Verifiable Evidence Artifact** |
|---|---|---|---|---|---|
| **Transparency & System Documentation** | `MAP 1–3` (context, capabilities, benefits/costs); `GOVERN 1` | **Art. 13** (Transparency & instructions for deployers); **Art. 50** (Synthetic content transparency) | **Clause 7.4** (Communication); **Annex A.8** (Information for interested parties) | **Stack Layer 1** + Rung 1 signed provenance (`Model Cards`, `Datasheets`, plain-language summaries) | Version-pinned signed Model Card & Datasheet linked to deployed model hash |
| **Record-Keeping & Traceable Logs** | `MEASURE 2–4`; `MANAGE 4` | **Art. 12** (Automatic logging & record-keeping for high-risk systems) | **Clause 7.5** (Documented information); **Annex A.6.2.8** (Event logging) | **Verifiable Inference Logs** (Rung 1 salted append-only log; Rung 2 TEE attestation for Tier 3) | Tamper-evident salted log with decision ID, model version hash & PQ timestamp |
| **Risk & Fairness Assessment** | `MAP 4–5`; `MEASURE 2.6–2.11` (bias, validity, reliability) | **Art. 9** (Risk management system); **Art. 10** (Data governance); **Art. 15** (Accuracy, robustness, cybersecurity) | **Clause 6.1.2** (AI risk assessment); **Annex A.7** (Data for AI systems) | **Layer 3 Verifier** disaggregated worst-off demographic audits + **Non-Compensable Dignity Floor** | Disaggregated error/FNR disparity table across subgroups + proxy-bias audit report |
| **Human Oversight & Override** | `GOVERN 2, 4` (accountability & safety culture); `MANAGE 2` | **Art. 14** (Human oversight, intervention & stop capability) | **Clause 5.1–5.3** (Leadership & roles); **Annex A.9** (Use of AI systems) | **Steward–Verifier–Synthesist** authority split + Rung 3 deterministic circuit breakers + **Layer 5** halt power | Named Steward halt roster, threshold sign-off log & tested emergency rollback record |
| **Conformity & Independent Audit** | `MEASURE 1` (evaluation methods); `GOVERN 1.5` | **Art. 43** (Conformity assessment); **Art. 47** (EU declaration of conformity) | **Clause 9.2** (Internal audit); **Clause 9.3** (Management review) | Independent **Verifier** reporting outside product chain + Rung 1–2 cryptographic attestation | Signed independent audit report verifying live runtime hash against audited build |
| **Post-Market Monitoring & Incidents** | `MANAGE 3–4` (post-deployment monitoring & incident response) | **Art. 72** (Post-market monitoring); **Art. 73** (Reporting of serious incidents) | **Clause 10.1–10.2** (Nonconformity & corrective action) | **Layer 4 Three-Timescale Loops** (Operational <24h, Tactical ≤90d, Strategic annual) + blameless post-mortems | Timestamped incident log, drift alert history, root-cause disclosure & remediation record |
| **Post-Quantum & Compute Resilience** | *(Not covered in AI RMF 1.0)* | *(Not covered in Reg. 2024/1689)* | *(Not covered in 42001:2023)* | **P2 Five Pillars** (`FIPS 203/204/205` + `HQC` agility; audit compute equity; energy/water disclosure) | Cryptographic asset inventory, hybrid PQC migration schedule & compute lifecycle report |
| **Stakeholder Redress & Anti-Theater** | `GOVERN 5` (engaging relevant AI actors) | **Art. 85–86** (Right to lodge complaint & right to explanation of individual decision-making) | **Clause 4.2** (Needs of interested parties) | **Layer 2 Non-Plutocratic Empathy** + **Layer 5 Moral Calibration** (Value Audits & Covenant Renewal) | Appeal resolution SLA log, stakeholder listening transcripts & annual Value Audit revisions |

---

## 4. Reformed Ethical Stack Readiness Index (`ESRI-v2` Diagnostic)

Retaining `P3`'s crisp 12-dimension, 0–48 structure (**3 dimensions per technical Stack layer** × **0–4 maturity scale**: `0 Absent`, `1 Aware`, `2 Initial`, `3 Established`, `4 Exemplary`), **`ESRI-v2` applies three Gate G3 integrity fixes**:
1. **Non-Plutocratic Level 4 Empathy (Dim. 2.1):** Replaces *"token-based on-chain participation"* with **accessible, non-plutocratic binding co-governance** (deliberative councils, plain-language consultation portals, independent ombudsman rails).
2. **Realistic Level 4 Accountability (Dim. 3.1):** Replaces *"full ZK Proof-of-Training"* with **Rung 2 Hardware TEE Attestation + Rung 1 Salted PQ Transparency Logs + Independent External Verifier Access**.
3. **Hard Layer 5 & Dignity Floor Qualifier:** An organization's numerical `ESRI-v2` band (**0–12 Nascent · 13–24 Developing · 25–36 Established · 37–48 Mature**) is **non-certifiable** if any **Tier-1 Dignity or Safety Floor breach** is open OR if **Layer 5 annual Value Audits** have not been completed—preventing high paperwork scores from masking active harm.

### Compact `ESRI-v2` Scoring Checklist (0–4 per Dimension)
- **Layer 1 — Transparency (0–12):** `1.1` Technical Infrastructure *(Model Cards → automated versioned manifests → signed PQ provenance)* · `1.2` Process Maturity *(ad-hoc → Tier 2+ consistent, auditor access ≤48h → proactive public registries)* · `1.3` Cultural Adoption *(liability fear → open transparency norm)*.
- **Layer 2 — Empathy (0–12):** `2.1` Technical Infrastructure *(none → accessible feedback/grievance portal → non-plutocratic deliberative & ombudsman rails)* · `2.2` Process Maturity *(ad-hoc → pre-launch participatory design → binding affected-community co-governance)* · `2.3` Cultural Adoption *(ignored → community voice shapes product trade-offs)*.
- **Layer 3 — Accountability (0–12):** `3.1` Technical Infrastructure *(none → tamper-evident salted logs → Rung 2 TEE attestation + independent audit hooks)* · `3.2` Process Maturity *(internal self-check → independent Verifier + ≤30-day appeals → accredited external Tier 3 audit)* · `3.3` Cultural Adoption *(defensive → blameless root-cause accountability)*.
- **Layer 4 — Feedback (0–12):** `4.1` Technical Infrastructure *(none → drift dashboards → Rung 3 scoped deterministic circuit breakers & rollback)* · `4.2` Process Maturity *(reactive → Operational/Tactical/Strategic loops)* · `4.3` Cultural Adoption *(ship-and-forget → continuous adaptation tied to Layer 5 Value Audits)*.

---

## 5. First-90-Day Adoption Sequence (Without Waiting for Perfect Infrastructure)

1. **Days 1–30 (Map & Floor):** Classify every active AI system into Tier 1 (`MVC`), Tier 2, or Tier 3. Assign a named accountable **Steward** with explicit halt power to every Tier 2–3 system. Run a baseline **Non-Compensable Dignity & Safety Floor** check and cryptographic asset inventory (flagging long-lived RSA/ECC records for hybrid PQC migration).
2. **Days 31–60 (Verify & Listen):** Publish signed Rung 1 Model Cards and disaggregated subgroup error audits for all Tier 2–3 systems. Open one plain-language, accessible human appeal channel with a named decision-maker and published turnaround SLA. Separate internal Verifier reporting from product-launch incentives.
3. **Days 61–90 (Calibrate & Commit):** Conduct the first **Layer 5 Value Audit** comparing tracked metrics against actual lived stakeholder experience (asking explicitly: *which proxy is currently hiding harm?*). Schedule quarterly retrospectives and set the annual Covenant Renewal date on the leadership calendar.
