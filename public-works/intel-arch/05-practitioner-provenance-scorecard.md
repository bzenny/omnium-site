# Practitioner Scorecard: Evaluator-Supplied Organization, Provenance, and Retraction Readiness

*Status: Stage 4 Practitioner Field Tool (Working Edition) · `ar-intel-arch` · Thomas James Hogan*

Use this one-page scorecard before upgrading an AI model, designing an evaluation benchmark, or adopting a cross-organizational provenance schema.

---

## Part 1 — The 4-Question Evaluator-Supplied Organization (`ESO`) Audit
Before attributing a benchmark gain to **model capacity**, declare `(P, T, E, R, H)` and check who performed each step:

| # | Organizing Step | Done by Model (`P`)? | Done by Evaluator Harness (`ESO`)? | Operational Implication If Harness-Supplied |
|---|---|---|---|---|
| **1** | **Source & Edition Selection:** Located the right document, handbook edition, and errata bulletin across archives. | ☐ | ☐ | Model has not been tested against missing edition metadata or schema drift. |
| **2** | **Lookalike Filtering:** Stripped out superficially similar but unaffected records (`C3-SIM`). | ☐ | ☐ | Real-world deployment faces high false-alert rates and reviewer fatigue. |
| **3** | **Cross-Authority Routing:** Traced dependencies across independent organizations or defunct vendors. | ☐ | ☐ | Stronger local models will accelerate work without fixing cross-institution recall. |
| **4** | **Verification & Retraction:** Verified the finding and cleanly withdrew superseded or faulty alerts. | ☐ | ☐ | Speeding up detection without retraction symmetry risks Alert Exhaustion. |

*Boundary-Shift Rule:* If a tool compiles historical organizational labor into an individual user's workflow, record **both** the narrow capacity gain and the wide historical maintenance/obsolescence dependency.

---

## Part 2 — Do You Actually Need Linked Provenance, or Does a Relational Database Suffice?

| Condition | Recommended Architecture | Why |
|---|---|---|
| Single organization owns all schemas, foreign keys stay synchronized, no external renumbering or vendor exit. | **Ordinary Normalized Relational DB (`DB-CTRL`)** | Matches linked provenance at `100%` recall and `0%` false alerts for less than half the maintenance cost. Stop here. |
| Multiple independent authorities, asynchronous equation/code renumbering, missing optional metadata, defunct software vendors, or multi-year registries (`N ≥ 200`, `K ≥ 5` cycles). | **Linked Decision Records (`LDR-ARCH`)** | Recovers drift/discontinuity cases SQL misses while amortizing extra maintenance down to `< 1 h` per recovered record. |
| High share of independent contractors opting out into unlinked local files (`Final_v3.xlsx`). | **Hybrid (`LDR-ARCH` + Targeted Spot Audits / Triage)** | Provenance links cannot see actors who exercise their Right to Decline; budget explicit audit coverage for opt-outs. |

---

## Part 3 — Four Mandatory Operational Safeguards

1. **Canonical Concept ID ≠ Display Number:** Never bind historical records strictly to mutable section/equation numbers; separate durable concept identifiers from human-facing alias histories.
2. **Preserve Sensitivity-Tested Assumptions + Operating Envelope:** Store the narrow assumptions and operating range (e.g., temperature/load band) that actually move the decision—not bloated raw transcripts.
3. **Retraction Symmetry & Review-Burden Cap:** Every alert edge must support clean, edge-scoped withdrawal that clears unaffected items without erasing unrelated active warnings on the same record. Track **effective verified recall under a fixed human review budget**, never raw broadcast speed.
4. **Ecological Narrowing Early Warning:** Track two metrics annually alongside conventional review speed:
   - *Share of approved filings using non-legacy / novel methods.*
   - *Ratio of review latency for unlinked novel designs vs. pre-linked legacy designs.*  
   If novel share drops steadily while legacy review speed and legacy AI accuracy climb, institute a **ring-fenced Protected Inquiry Headroom lane** rather than letting inspection efficiency starve unconventional work.
