**The Theory of Execution (3+7): Quantitative Standard for Non-Aggregated Feasibility, Multidimensional Readiness, and Staged Implementation**

**Author:** Dr. Thomas James Hogan — *Intelligence Ecology Research Collective (IERC)*

**Series:** Foundational Standard F05 (v0.3 — Hybrid Quantitative & Operational Standard; finalized per F05-RR-02, ar-ierc:D-022; governs operational application of 10\_ARCHITECTURE/GUIDANCE.md §3.3 and LEXICON-v0.8.3.md §2)

**Governance Alignment (D-021, D-022):** Commissioned under D-020 (G0 exception logged); uses standard-oriented section headings under the standing F02–F05 heading exception; Stage Classes A–D, dual-line Stage Class A reporting, Context-Indexed Maturity, and Table 1 Inspectable Artifacts are canonically codified in GUIDANCE.md §3.3.

**Maturity Disclosure (Stage Class A Reporting — §5.1):** **Methodological Plausibility: ToE-2 (3 Methodological Prerequisites Met)** · **Field Operational Readiness: ToE-1 (Unpiloted — empirical cohort validation pending, §10)**. Under IERC's Evidence Inheritance Prohibition, citing established aerospace, human-factors, or innovation readiness standards does not empirically validate F05's predictive claims.

**1\. Abstract & Standard Scope**

Technically mature hardware routinely fails upon real-world deployment—not because physics breaks, but because behavioral workflows, recurring economics, local institutional ownership, ecological durability, transition pathways, or operational maintenance were never validated before rollout. Conventional technical readiness scales—and composite indices that average multiple readiness dimensions into one number—conceal these fatal bottlenecks behind impressive laboratory scores.

This document specifies **IERC's Theory of Execution (3+7)**, completing the Foundational Collection (F00 Master Architecture, F01 Master Lexicon, F02 Ethical Admissibility, F03 Functional Classification, F04 Contextual Selection, and F05 Execution Readiness). Structured as a **Hybrid Quantitative Standard**—pairing a concise framing opening with formal equations, stage-gate rules, and inspectable artifact criteria—F05 establishes five enforceable rules:

1\. **Prior-Art Differentiation (§3):** Positions 3+7 explicitly against NASA's Technology Readiness Levels (Sadin, Povinelli, & Rosen, 1989; Mankins, 1995), the six-dimension **KTH Innovation Readiness Level (KTH IRL)**, and the nine-level **ANSI/HFES 400-2021 Human Readiness Level (HRL)** standard, identifying F05's four specific additions: an independent noncompensable Ethical Clearance gate (F02), dedicated Ecological and Institutional/Commons dimensions, a formal weakest-link deployment ceiling, and (Architecture × Context) indexing.

2\. **Mathematical Prohibition of Average-Score Laundering (§4):** Demonstrates quantitatively how weighted averaging masks ToE-1 collapse behind high technical maturity, replacing scalar averages with the full seven-dimension readiness vector and weakest-link operator.

3\. **Formal Definition of Load-Bearing Dimensions by Claim Stage (§5):** Eliminates headline-status contradictions and entry-gate circularity by defining explicit load-bearing sets (L\_A–L\_D) separating conceptual/plausible claims (ToE-1–ToE-2), protocol/modeling stages (ToE-3), non-circular controlled-pilot authorization (ToE-3 entry → ToE-4 pilot), and full seven-dimension field deployment (ToE-5–ToE-7).

4\. **Artifact-Anchored ToE-0–ToE-7 Rubric & Context-Indexed Profiles (§6–§7):** Pairs every maturity level with concrete inspectable evidence artifacts and reconciles multi-domain worked profiles strictly under the weakest-link rule.

5\. **Equivalence-Tested Cohort Validation (§10):** Specifies a pre-registerable study evaluating both late-stage failure detection and unwarranted obstruction of viable projects under **Supported / Contradicted / Inconclusive** equivalence criteria (Lakens, 2017; Nosek et al., 2018).

**2\. Framing Problem: The Storeroom of Working Machines *(Hypothetical Illustration)***

Consider a **hypothetical**—yet recurring—scene in a coastal district health clinic.

In an uncooled storeroom sit four cloud-connected diagnostic kiosks donated eighteen months earlier after an international innovation prize. Inside the university laboratory where they were built, every kiosk ran for ten thousand hours without a hardware fault. Grant reports proudly scored the device at the equivalent of **Technology Readiness Level 8**—proven and ready for rollout.

Within six months of installation, all four kiosks were unplugged. The sensors never broke and the algorithms never failed. One clinic ran out of proprietary single-use cartridges available only through foreign currency procurement. Another lost cellular data credit once the pilot grant expired. Nurses at a third clinic discovered that duplicate touchscreen data entry doubled intake time during afternoon surges and quietly returned to paper clipboards. Hardware maturity was high; **behavioral fit, recurring unit economics, spare-parts logistics, and local institutional ownership** were completely unbuilt.

Across town, a modest regional water-testing network—combining rugged chemical strips, locally serviceable solar colorimeters, a community-owned maintenance fund, and monthly nurse calibration—has operated continuously for four years. Its hardware was simpler, yet every load-bearing non-technical link was validated before scaling.

**Standard Objective:** *Provide an auditable, non-aggregated quantitative standard answering one binding question across every IERC division: even if an architecture is ethically admissible (F02), functionally verified (F03), and contextually sufficient (F04), can it actually be executed, maintained, and sustained in a named context—and exactly which bottlenecks remain unresolved?*

**3\. Prior-Art Crosswalk & Specific Additions of F05**

Readiness assessment has a rich engineering lineage. Readiness levels originated at NASA during the 1970s, were formally presented in a 1988 conference paper by **Stanley Sadin, Frederick Povinelli, and Robert Rosen** and published in *Acta Astronautica* (1989), and were later codified into the widely adopted nine-level **Technology Readiness Level (TRL 1–9)** white paper by **John Mankins (1995)**. Subsequent standards addressed non-hardware gaps directly—most notably the **KTH Innovation Readiness Level (KTH IRL)** (which scores six commercial innovation dimensions independently on 1–9 scales) and **ANSI/HFES 400-2021** (*Human Readiness Level Scale in the System Development Process*, a nine-level human-factors standard explicitly built to operate alongside NASA TRL). Socio-technical systems theory (Trist & Bamforth, 1951; Simon, 1996), institutional economics (North, 1993; Ostrom, 2009/2010), lifecycle assessment (ISO 14040:2006; ISO 14044:2006; Daly, 1996), appropriate-technology post-mortems (Schumacher, 1973; Pursell, 1993; Zelenika & Pearce, 2011; Meadows, 1999), and composite-index critiques (Ravallion, 2012\) supply the behavioral, ecological, institutional, and mathematical foundations.

| Prior Framework | Scale & Dimensions | Primary Focus | What F05 Retains vs. Adds |
| :---- | :---- | :---- | :---- |
| **NASA TRL** *(Sadin et al., 1989; Mankins, 1995\)* | 1–9 single hardware/technology scale | Component & mission hardware maturity | Retains evidence-gated progression inside the **Technical** dimension; rejects treating technical maturity as overall deployment readiness. |
| **ANSI/HFES 400-2021 (HRL)** *(HFES, 2021\)* | 1–9 human-readiness scale paired with TRL | Human-factors integration, usability, & human–system safety | Directly parallels F05's **Behavioral** & human-operational rigor; F05 adds ecological, institutional/commons, economic, and independent ethical gates. |
| **KTH Innovation Readiness Level (KTH IRL)** *(KTH Innovation)* | 6 separate 1–9 scales *(Technology, Customer, Business Model, IPR, Team, Funding)* | Venture commercialization & startup readiness | Shares strict non-aggregated profiling; F05 replaces startup/IPR venture axes with **Ecological**, **Institutional/Commons**, **Transition**, and **Operational** axes suited to public/civic infrastructure, plus formal weakest-link gating. |
| **IERC Theory of Execution (F05, 3+7)** | 3 entry prerequisites \+ 7 non-aggregated ToE-0–ToE-7 dimensions under independent F02 Ethics Gate | Cross-substrate socio-technical, ecological, & institutional execution | **Four specific additions:** *(1) independent noncompensable Ethical Clearance Gate (F02); (2) Ecological (ISO LCA) & Institutional/Commons columns; (3) formal stage-defined weakest-link gate rule; (4) explicit (Architecture × Context) indexing.* |

**4\. Quantitative Formulation: Average-Score Laundering vs. Weakest-Link Gating**

Let an architecture A evaluated inside a declared operating context K receive an integer readiness vector across the seven execution dimensions:

**R(A, K) \= (R\_Tech,  R\_Behav,  R\_Econ,  R\_Inst,  R\_Ecol,  R\_Trans,  R\_Oper) ∈ {0, 1, …, 7}^7.**

**4.1 Weighted-Average Laundering Operator (Prohibited by F05)**

Under any linear weighted readiness index with positive weights w\_d \> 0:

**R̄\_w(A, K) \= (Σ(d=1→7) w\_d R\_d) / (Σ(d=1→7) w\_d).**

Whenever one dimension is heavily weighted (typical in hardware-centric R\&D grants), high technical maturity R\_Tech can pull R̄\_w across an institutional rollout threshold τ even while critical non-technical dimensions sit at ToE-1. Specifically, holding all six non-technical weights equal (w\_d ≠ Tech \= 1\) with non-technical sum S\_other \= Σ(d ≠ Tech) R\_d, the weight on Technical required to lift R̄\_w to threshold τ (for R\_Tech \> τ) is:

**w\_Tech⋆ *\= (6τ − S\_other) / (R\_Tech − τ).***

**4.2 Synthetic Numerical Illustration *(Constructed Demonstration — Not Empirical Data)***

Compare **Candidate X** (cloud-connected automated kiosk) against **Candidate Y** (hybrid modular local-first kit) against a rollout threshold τ \= 4.00:

| Readiness Dimension (d) | Candidate X (R\_d) | Candidate Y (R\_d) |
| :---- | :---- | :---- |
| **Technical** (Tech) | 5 *(Demonstrated lab/benchtop performance)* | 4 *(Controlled prototype)* |
| **Behavioral** (Behav) | 2 *(Unverified nurse workflow)* | 4 *(Pilot-tested with local nurses)* |
| **Economic** (Econ) | 1 *(Proprietary cartridge subsidy expired)* | 4 *(Local fee-pool modeled & piloted)* |
| **Institutional** (Inst) | 1 *(No local repair authorization or parts)* | 4 *(District health board & steward signed)* |
| **Ecological** (Ecol) | 3 *(E-waste stream modeled)* | 4 *(Repairable modular casing piloted)* |
| **Transition** (Trans) | 2 *(Requires ripping out paper workflow)* | 4 *(Runs cleanly beside paper fallback)* |
| **Operational** (Oper) | 2 *(No blackout or remote-support SLA)* | 4 *(90-day controlled pilot uptime logged)* |
| **Equal-Weight Mean (R̄\_w=1)** | **2.29** *(16 / 7 \= 2.286)* | **4.00** |
| **Double-Weighted Technical (w\_Tech \= 2, others 1\)** | **2.63** *(21 / 8 \= 2.625)* | **4.00** |
| **Technical Weight Required to Launder X to 4.00** | **w\_Tech \= 13.0** *(68.4% of total weight: (13×5 \+ 11\) / 19 \= 4.00)* | — |
| **Mandatory 3+7 Non-Aggregated Deployment Ceiling (R\_min)** | **ToE-1 (Blocked — Limiting: Economic, Institutional)** | **ToE-4 (All 7 dimensions ≥ 4\)** |

**4.3 Mandatory Weakest-Link Operator (Enforced by GUIDANCE.md §3.3 & F05)**

For scored execution-readiness claims (Stage Classes B–D, §5.1) with numeric load-bearing dimension set L\_s ⊆ {1,…,7}, the **permissible headline readiness ceiling** is strictly non-compensatory:

**R\_headline(A, K, s) \= min\[d ∈ L\_s\] R\_d(A, K).**

For conceptual and methodological claims (Stage Class A, ToE-1–ToE-2), the three pre-readiness methodological prerequisites are **binary pass/fail checks rather than numeric scores**: passing all three authorizes Methodological Plausibility: ToE-2 paired transparently with Field Operational Readiness: ToE-1 (Unpiloted). Every report MUST publish **both** the complete seven-element vector R(A, K) and the limiting dimension(s)—never a single averaged scalar.

**5\. Formal Rules: Load-Bearing Sets by Claim Stage & Non-Circular Dual-Gate Matrix**

To resolve headline-status ambiguity and prevent circular pilot gating, F05 defines **exactly which dimensions are load-bearing at each claim stage**.

**Rule 5.1 — Load-Bearing Dimensions by Claim Stage (L\_s)**

1\. **Stage Class A — Conceptual / Plausible Methodology Claim (ToE-1–ToE-2):**

• *Pass/Fail Gate:* The **Three Pre-Readiness Methodological Prerequisites** (*Conceptual validity, Scientific feasibility, Validation criteria* — pass/fail checks, not numeric scores).

• *Mandatory Dual-Line Disclosure:* Papers clearing L\_A may carry headline **Methodological Plausibility: ToE-2** *if and only if* they simultaneously disclose **Field Operational Readiness: ToE-1 (Unpiloted)** (or current empirical stage) alongside their seven-dimension bottleneck profile. This resolves the apparent contradiction where a conceptual paper scores ToE-2 methodologically while honestly reporting Operational \= ToE-1.

2\. **Stage Class B — Modeled / Protocol-Locked Claim (ToE-3):**

• *Load-Bearing Set (L\_B):* L\_A **plus** the specific modeled dimension(s) claimed (e.g., validated aeroelastic/airflow simulation, ISO-aligned lifecycle inventory, or dated locked preregistration protocol).

3\. **Stage Class C — Controlled Pilot Entry Authorization (Entering ToE-4):**

• *Load-Bearing Entry Set (L\_C,entry):* Requires **F02 Ethical Clearance** PLUS **ToE-3 (Modeled / Protocol-Locked)** across the four pilot-critical canonical dimensions—**Technical, Behavioral, Ecological, and Operational** (specifically verifying pilot safety, reversibility, and human stop-authority protocols within those dimensions)—*not* ToE-4\! Requiring ToE-3 to enter a bounded ToE-4 pilot eliminates entry-gate circularity while preventing reckless live experimentation.

• *Exit from ToE-4:* Verified controlled prototype or pilot comparator data across the tested envelope.

4\. **Stage Class D — Field Deployment, Independent Replication, & Scaling (ToE-5–ToE-7):**

• *Load-Bearing Set (L\_D):* **All Seven Readiness Dimensions** (Tech, Behav, Econ, Inst, Ecol, Trans, Oper). No architecture may claim ToE-5, ToE-6, or ToE-7 deployment readiness unless *every single one* of the seven dimensions independently clears that stage's artifact criteria inside context K.

**Rule 5.2 — Non-Circular Dual-Gate Independence Matrix (F02 × F05)**

Ethical Clearance (F02) stands permanently above all ten 3+7 elements—never averaged or traded off:

| Ethical Admissibility (F02) | Verified Entry Readiness (F05) | Mandatory Disposition |
| :---- | :---- | :---- |
| **Cleared (F02 Pass)** | **Stage Class C Met** (ToE-3 across pilot-critical dimensions \+ reversible stop-authority) | **Authorized to Enter Controlled ToE-4 Pilot** (bounded exposure; named human monitor & halt authority). |
| **Cleared (F02 Pass)** | **Stage Class D Met** (ToE-4 verified across all 7 dimensions → enters ToE-5; ToE-5+ across all 7 → field operation/replication) | **Authorized for Staged Field Implementation / Replication** (subject to ongoing post-deployment audit). |
| **Cleared (F02 Pass)** | **Pre-Ready** (ToE-0–ToE-2 in load-bearing dimensions) | **Research & Modeling Only** — publish current vector ceiling honestly; bar deployment claims. |
| **Hold / Redesign (F02 Near-Miss)** | **Any ToE Level** | **Ethical Redesign Hold** — high technical or economic readiness never overrides consent, agency, or worst-off floor defects. |
| **Blocked (F02 Tier 1 Failure)** | **Any ToE Level** | **Prohibited from Endorsement or Deployment** — *responsible descriptive and critical study remains permitted* (Symmetrical Study Rule). |

**6\. Artifact-Anchored ToE-0–ToE-7 Stage-Progression Rubric**

Table 1 anchors every maturity level to concrete **Sample Inspectable Artifacts** so stage ratings are auditable against real records rather than self-reported opinions:

**Table 1\. Canonical ToE-0–ToE-7 Stage-Progression Rubric and Sample Inspectable Artifacts.**

| Level | Classification | Required Evidence Threshold | Sample Inspectable Artifacts *(Dimension-Specific)* | Permissible External Claim |
| :---- | :---- | :---- | :---- | :---- |
| **ToE-0** | **Speculative** | Identifiable proposition; prerequisites incomplete. | Problem sketch or initial hypothesis note. | Exploratory inquiry only. |
| **ToE-1** | **Conceptual** | Coherent definitions, boundaries, and declared failure conditions. | Formal taxonomy/framework draft; declared falsification or equivalence criteria. | Conceptual proposal; zero plausibility or performance claim. |
| **ToE-2** | **Plausible** | Relevant prior-art grounding, identified dependencies, and explicit 7-dimension bottleneck map. | Audited literature synthesis; explicit bottleneck register; unpiloted governance protocol. | Plausible standard/mechanism warranting modeling (Field Operational Readiness: ToE-1). |
| **ToE-3** | **Modeled** | Validated analytical/numerical model, ISO-aligned lifecycle model, or dated locked preregistration protocol. | Verified simulation code \+ sensitivity bounds; locked preregistration SHA-256 hash; draft pilot safety & halt plan. | Modeled candidate performance under declared assumptions (unlocks ToE-4 pilot entry). |
| **ToE-4** | **Experimental** | Controlled laboratory prototype or bounded reversible human/institutional pilot with matched comparator. | Benchtop raw dataset \+ calibrated uncertainty budget; 90-day controlled pilot uptime and usability log; comparator statistics. | Experimental proof-of-concept inside tested envelope (not field-proven deployment). |
| **ToE-5** | **Demonstrated** | Measurable real-world operation across realistic disturbances and local maintenance cycles. | **Signed local maintenance/governance agreement; 90-day field uptime and fault log; verified local spare-parts fulfillment record; lifecycle cost actuals.** | Demonstrated operation inside tested context K. |
| **ToE-6** | **Replicable** | Independent reproduction by external teams or across distinct communities without original inventors on site. | Independent external replication report; third-party audit confirming sustained uptime & local governance transfer. | Independently replicable architecture in comparable contexts. |
| **ToE-7** | **Scalable** | Longitudinal multi-site sustainability across economic, institutional, and ecological cycles. | Multi-year multi-site longitudinal audit; self-sustaining local financing/procurement record; end-of-life material recovery audit. | Broadly scalable implementation architecture for specified context class. |

**Context-Indexed Maturity Rule (Rule 6.1)**

Readiness is strictly a function of **(A, K) — Architecture paired with Context**, never of hardware in isolation. Moving a ToE-7 device from a grid-stable urban hospital to an off-grid rural clinic immediately resets its Economic, Institutional, Transition, and Operational ratings to reflect the new context's actual infrastructure.

**7\. Reconciled Context-Indexed Worked Profiles *(Illustrative)***

Table 2 applies Rule 5.1, Rule 6.1, and Table 1 strictly across four benchmark cases—ensuring zero contradiction between individual dimension scores and reported headlines:

**Table 2\. Illustrative Non-Aggregated 3+7 Readiness Profiles (Strict Weakest-Link Compliance).**

| Subject & Declared Context (A, K) | Claim Class | Tech | Behav | Econ | Inst | Ecol | Trans | Oper | Strict Reconciled Headline Status |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| **IERC Foundational Set (F00–F05)** *(Conceptual/methodological standards)* | Class A (ToE-1–2) | 2 | 1–2 | 2 | 1–2 | 2 | 2 | 1 | **Methodological Plausibility: ToE-2** *(3 prerequisites met)* · **Field Operational Readiness: ToE-1 (Unpiloted)** |
| **Candidate AEROMORPH Rotor** *(Indoor benchtop test, F03)* | Class A (ToE-1–2) | 1→2 | 2 | 2–3 | 2 | 1 | 1 | 1 | **ToE-1 (limited plausibility toward ToE-2)** · **Field Operational Readiness: ToE-1** *(draft protocol prepared for preregistration; zero drop data)* |
| **Hypothetical Tropical Hybrid Clinic** *(District outpatient setting, F04; WHO 2009\)* | Class A (ToE-2) | 2–3 | 2 | 1–2 | 1–2 | 2 | 2 | 1 | **Illustrative Candidate: ToE-2** · **Field Operational Readiness: ToE-1** *(awaits ToE-3 airflow/outage modeling)* |
| **Modern ICU Ventilator — Context A** *(Grid-stable tertiary urban hospital)* | Class D (Deploy) | 7 | 7 | 6 | 7 | **5** | 7 | 7 | **Strict Weakest-Link Ceiling: ToE-5 (Limiting: Ecological Lifecycle 5)**; Tech/Behav/Inst/Oper independently at ToE-7 |
| **Modern ICU Ventilator — Context B** *(Off-grid rural health post, no biomed tech)* | Class D (Deploy) | 4 | 2 | **1** | **1** | 2 | **1** | **1** | **Strict Weakest-Link Ceiling: ToE-1 (Unready for Deployment)**; Limiting: Economic, Institutional, Transition, Operational |

**8\. Completing the Foundational Collection (F00–F05)**

With F05, IERC's six-document Foundational Collection establishes **four strictly independent governing judgments**—ethical admissibility, functional classification, contextual selection, and execution readiness—paired with **Rule B (Intelligence Non-Equivalence)**: classifying a system's intelligence never establishes ethical legitimacy, contextual superiority, or execution readiness:

| Paper | Governing Function | Independent Question Answered | Current Reconciled Maturity |
| :---- | :---- | :---- | :---- |
| **F00** | **Master Research Architecture** | What is the overarching framework and division map? (v0.3-RC5.2 finalized in 50\_OUTPUTS/). | ToE-1 (Conceptual) |
| **F01** | **Master Lexicon & Crosswalk** | What do canonical terms mean and exclude? (LEXICON-v0.8.2). | ToE-1/2 (Working Candidate) |
| **F02** | **Ethical Admissibility** | May this architecture be endorsed or deployed? (v0.2). | Methodological ToE-2 · Field ToE-1 |
| **F03** | **Functional Classification** | What capability was actually transferred and verified? (v0.2). | Methodological ToE-2 · Field ToE-1 |
| **F04** | **Contextual Selection** | Which admissible architecture best justifies its lifecycle complexity? (v0.2). | Methodological ToE-2 · Field ToE-1 |
| **F05** | **Execution Readiness** | Can it actually be piloted, maintained, and sustained in context K? (v0.2). | Methodological ToE-2 · Field ToE-1 |

**9\. Theory of Execution: Reflexive 3+7 Self-Assessment of F05**

Applying Rule 5.1 strictly to this standard itself: **Methodological Plausibility: ToE-2 (3 Methodological Prerequisites Met)** · **Field Operational Readiness: ToE-1 (Unpiloted)**.

| Readiness Dimension | Score | Concrete Bottlenecks & Evidence Required to Advance |
| :---- | :---- | :---- |
| **Technical** | 2 | Vector scorecards and artifact tables require minimal software tooling; low engineering barrier. |
| **Behavioral** | **1–2** | **Optimism bias & self-grading inflation:** Project teams systematically overrate their own Behavioral and Institutional readiness; requires independent blind raters and Table 1 artifact verification. |
| **Economic** | 2 | Seven-dimension audits require more upfront staff time than single TRL checks; audit depth must scale proportionately with project stakes. |
| **Institutional** | **1–2** | Grantmakers and executives often prefer optimistic single-number scores over candid ToE-1 bottleneck disclosures; requires procurement/funder incentives rewarding honest reporting. |
| **Ecological** | 2 | Connects directly to ISO 14040/14044 lifecycle conventions in F04; empirical validation awaits built-system cohorts. |
| **Transition** | 2 | Organizations using NASA TRL or ANSI/HFES 400-2021 can adopt 3+7 incrementally by mapping TRL into Technical and HRL into Behavioral while adding the remaining five columns explicitly. |
| **Operational** | **1** | No multi-project cohort has yet completed a longitudinal trial under F05's 3+7 rubric; advances to ToE-4 only via Section 10's empirical cohort protocol. |

**10\. Counterarguments & Equivalence-Tested Validation Protocol**

**Five Steel-Manned Objections**

1\. **"Seven independent gates will paralyze early research under paperwork."**

*Response:* Prevented directly by **Rule 5.1 (Claim-Stage Load-Bearing Sets)**. Conceptual inquiry (ToE-1–ToE-2) requires only the 3 methodological prerequisites; entering a bounded ToE-4 pilot requires ToE-3 across pilot-critical dimensions, never ToE-7 scaling proof. F05 blocks premature *deployment claims*, not early discovery.

2\. **"KTH IRL and ANSI/HFES 400-2021 already solve multidimensional readiness beside TRL—what does F05 genuinely add?"**

*Response:* Both frameworks are vital prior art (§3). KTH IRL targets commercial startup commercialization (Customer, Business Model, IPR, Team, Funding) without a formal weakest-link deployment gate or independent ethical block; ANSI/HFES 400-2021 targets human-factors readiness beside TRL without Ecological lifecycle or Institutional/Commons governance columns. F05 adds **(a) the independent noncompensable Ethical Clearance Gate (F02), (b) dedicated Ecological and Institutional/Commons dimensions, (c) the formal stage-defined weakest-link ceiling, and (d) explicit (Architecture × Context) indexing.**

3\. **"Scoring Behavioral or Institutional readiness is subjective."**

*Response:* Addressed structurally by **Table 1's Inspectable Artifacts column** (requiring concrete records such as a signed local maintenance/governance agreement and 90-day field uptime log to claim ToE-5), independent review, and inter-rater reliability testing below.

4\. **"Teams will game their own 3+7 ratings."**

*Response:* Any self-reported scale can be gamed. F05 mandates **artifact-linked scoring** (no rating ToE-3+ without an inspectable record) and **independent verification** prior to public endorsement or deployment authorization (F02).

5\. **"You cannot always prove Behavioral or Institutional readiness before entering the field."**

*Response:* Exactly why Stage Class C authorizes bounded, reversible **ToE-4 Controlled Pilots** once ToE-3 modeling and F02 safety/halt plans are met—learning real-world behavioral and institutional dynamics safely before claiming ToE-5+.

**Equivalence-Tested Validation Protocol *(Pre-Registerable Cohort Study)***

Following preregistration (Nosek et al., 2018\) and equivalence-testing standards (Lakens, 2017)—ensuring underpowered null results are never mistaken for proof of absence—a dedicated subordinate protocol shall evaluate **non-aggregated 3+7 screening** against **conventional TRL \+ cost-benefit screening** across matched retrospective and prospective infrastructure cohorts:

• **Operational Definitions & Blinding:** A **late-stage failure** is defined operationally as abandonment, discontinuation, unsafe malfunction, or severe non-delivery of declared service occurring after formal rollout authorization (ToE-4/ToE-5 transition) due to an unflagged behavioral, economic, institutional, ecological, transition, or operational defect. For retrospective cohorts, project dossiers are stripped of post-rollout outcome records, dates, and identifying project names prior to independent rater scoring so evaluators remain strictly blinded to eventual deployment success or failure.

• **Dual Primary Endpoints:** (1) **Late-Stage Failure Detection Sensitivity** (identifying late-stage deployment failures prior to rollout) AND (2) **Unwarranted Obstruction Rate** (false-positive rejection of viable deployments), plus inter-rater reliability (Krippendorff's α) and evaluator time burden.

• **Three Mandatory Outcomes (Lakens, 2017):**

• **Supported:** 3+7 satisfies pre-registered minimum practically meaningful improvement in late-stage failure detection without exceeding pre-registered false-positive or administrative-burden ceilings.

• **Contradicted:** Adequately powered equivalence testing (e.g., TOST) or confidence intervals *exclude* the pre-registered minimum meaningful advantage over TRL \+ cost-benefit screening, triggering structural revision of F05.

• **Inconclusive:** Statistical precision is insufficient to distinguish meaningful advantage from negligible difference.

**11\. Implementation Handoff to Domain Divisions**

With Stage Classes A–D, dual-line Stage Class A reporting, Context-Indexed Maturity, and Table 1 Inspectable Artifacts canonically codified in 10\_ARCHITECTURE/GUIDANCE.md §3.3 and LEXICON-v0.8.3.md (ar-ierc:D-022), the complete Foundational Collection (F00–F05) now supports all six Domain Intelligence divisions (Human Systems, Ethical Governance, Energy & Compute, Economic Architectural Intelligence, Applied Domain Intelligences, and Civilizational Synthesis). Every future domain essay applies Table 1 and Rule 5.1 directly inside its mandatory Section 9 Theory of Execution.

**12\. References *(100% Reconciled With 20\_RESEARCH/CITATION-AUDIT-LOG.md AUD-001–AUD-011)***

*(Every verification tag below matches CITATION-AUDIT-LOG.md exactly: **Full-Text Verified** \= full source body inspected via IERC-00 / VER-002 v0.3 / AUD-011-SYNC; **Source-Verified / Unread Full Text** \= bibliographic identity verified in CITATION-AUDIT-LOG.md, full text unread.)*

1\. Daly, H. E. (1996). *Beyond Growth: The Economics of Sustainable Development*. Beacon Press. ISBN 9780807047088 *(Source-Verified / Unread Full Text)*.

2\. Human Factors and Ergonomics Society (HFES) / ANSI. (2021). *ANSI/HFES 400-2021 — Human Readiness Level Scale in the System Development Process*. HFES, Washington, DC *(Source-Verified / Unread Full Text)*.

3\. International Organization for Standardization (ISO). (2006a). *ISO 14040:2006 — Environmental management — Life cycle assessment — Principles and framework*. ISO, Geneva *(Source-Verified / Unread Full Text)*.

4\. International Organization for Standardization (ISO). (2006b). *ISO 14044:2006 — Environmental management — Life cycle assessment — Requirements and guidelines*. ISO, Geneva *(Source-Verified / Unread Full Text)*.

5\. KTH Innovation (KTH Royal Institute of Technology; Lygonis, D., Ericsson, L., et al.). (2008–present). *The KTH Innovation Readiness Level™ Model — User Guide*. KTH Royal Institute of Technology, Stockholm. [https\://www\.kth.se/en/innovation\`](https://www.kth.se/en/innovation\`) · [https\://kthinnovationreadinesslevel.com\`](https://kthinnovationreadinesslevel.com\`) *(Source-Verified / Unread Full Guide)*.

6\. Lakens, D. (2017). Equivalence Tests: A Practical Primer for *t* Tests, Correlations, and Meta-Analyses. *Social Psychological and Personality Science*, 8(4), 355–362. [https\://doi.org/10.1177/1948550617697177\`](https://doi.org/10.1177/1948550617697177\`) *(Full-Text Verified, PMC5502906)*.

7\. Mankins, J. C. (1995). *Technology Readiness Levels: A White Paper*. Advanced Concepts Office, Office of Space Access and Technology, NASA, April 6, 1995 *(Source-Verified / Unread Full Text)*.

8\. Meadows, D. H. (1999). *Leverage Points: Places to Intervene in a System*. Sustainability Institute. [https\://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/\`](https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/\`) *(Full-Text Verified, IERC-00 / AUD-011-SYNC)*.

9\. North, D. C. (1993). Economic Performance through Time. *Nobel Lecture* (Dec 9, 1993). [https\://www\.nobelprize.org/prizes/economic-sciences/1993/north/lecture/\`](https://www.nobelprize.org/prizes/economic-sciences/1993/north/lecture/\`) *(Full-Text Verified, IERC-00 / AUD-011-SYNC)*.

10\. Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. *Proceedings of the National Academy of Sciences*, 115(11), 2600–2606. [https\://doi.org/10.1073/pnas.1708274114\`](https://doi.org/10.1073/pnas.1708274114\`) *(Full-Text Verified, PMC5856500)*.

11\. Ostrom, E. (2009/2010). Beyond Markets and States: Polycentric Governance of Complex Economic Systems. *Nobel Lecture* / *American Economic Review*, 100(3), 641–672. [https\://www\.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/\`](https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/\`) *(Full-Text Verified, IERC-00 / AUD-011-SYNC)*.

12\. Pursell, C. (1993). The Rise and Fall of the Appropriate Technology Movement in the United States, 1965–1985. *Technology and Culture*, 34(3), 629–637. [https\://doi.org/10.1353/tech.1993.0048\`](https://doi.org/10.1353/tech.1993.0048\`) *(Source-Verified / Unread Full Text)*.

13\. Ravallion, M. (2012). Troubling Tradeoffs in the Human Development Index. *Journal of Development Economics*, 99(2), 201–210. [https\://doi.org/10.1016/j.jdeveco.2012.01.003\`](https://doi.org/10.1016/j.jdeveco.2012.01.003\`) *(Source-Verified / Unread Full Text)*.

14\. Sadin, S. R., Povinelli, F. P., & Rosen, R. (1989 \[1988 conference paper\]). The NASA technology push towards future space mission systems. *Acta Astronautica*, 20, 73–77. [https\://doi.org/10.1016/0094-5765(89](https://doi.org/10.1016/0094-5765\(89))90054-4 (Source-Verified / Unread Full Text).

15\. Schumacher, E. F. (1973). *Small Is Beautiful: A Study of Economics as if People Mattered*. Blond & Briggs. ISBN 978-0856340123 *(Source-Verified / Unread Full Text)*.

16\. Simon, H. A. (1996). *The Sciences of the Artificial* (3rd ed.). The MIT Press. ISBN 978-0-262-69191-8 *(Source-Verified / Unread Full Text)*.

17\. Trist, E. L., & Bamforth, K. W. (1951). Some Social and Psychological Consequences of the Longwall Method of Coal-Getting. *Human Relations*, 4(1), 3–38. [https\://doi.org/10.1177/001872675100400101\`](https://doi.org/10.1177/001872675100400101\`) *(Source-Verified / Unread Full Text)*.

18\. World Health Organization (WHO). (2009). *Natural Ventilation for Infection Control in Health-Care Settings* (J. Atkinson et al., Eds.). WHO, Geneva. ISBN 9789241547857 · [https\://www\.who.int/publications/i/9789241547857\`](https://www.who.int/publications/i/9789241547857\`) *(Full-Text Verified, Bookshelf\_NBK143284.pdf / AUD-011-SYNC)*.

19\. Zelenika, I., & Pearce, J. M. (2011). Barriers to Appropriate Technology Growth in Sustainable Development. *Journal of Sustainable Development*, 4(6), 12–22. [https\://doi.org/10.5539/jsd.v4n6p12\`](https://doi.org/10.5539/jsd.v4n6p12\`) *(Source-Verified / Unread Full Text)*.