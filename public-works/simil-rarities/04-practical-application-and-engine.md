# Simil-Rarities: Practical Application & The Simil-Rarity Engine

**How to use this framework in daily problem-solving, team innovation, and human-guided AI**
By Dr. Thomas James Hogan · Public Commons Edition (December 2026)

> **The point of all of this:** A concept earns its keep when it helps people solve real problems better, catch bad reasoning faster, and build more trustworthy tools. This document translates Simil-Rarities from an idea into practical workflows, a software blueprint, and concrete horizons for where it can go next.

---

## 1. Why This Matters Right Now

We live in a strange moment for human knowledge:

- **Information is abundant, yet insight is still scarce.** Specialists know more and more about narrower and narrower slices of the world.
- **AI models can connect anything to anything—which is both a superpower and a hazard.** A language model can cross-pollinate biology, logistics, finance, and design in seconds, yet it can just as easily hallucinate plausible-sounding nonsense or transfer a hidden flaw into a high-stakes domain.
- **Recent empirical evidence points directly to human-guided analogy.** A 2026 *Nature Communications* study (Larraz & Corma) tested a language model on a historical engineering discovery problem and found that **structured human analogical guidance multiplied performance tenfold** within their setup. The raw ingredients were already inside the model—what was missing was a disciplined way to surface, map, and verify distant connections.

**That is the practical promise of Simil-Rarities:** turning lucky cross-field flashes into a repeatable, auditable habit—for individuals, teams, and human-AI systems.

---

## 2. Using Simil-Rarities Today (No Software Required)

You can apply the core framework immediately to strategy, research, product design, or AI-assisted brainstorming using a four-step loop:

### Step 1 — Strip the Problem Down to Its Bare Mechanism (Infinite Plane)
Stop describing your problem in industry jargon. State the underlying tension in plain functional terms.
- *Instead of:* "How do we cut operating-room errors during complex surgeries?"
- *Ask:* "How do high-stakes teams under time pressure prevent simple, fatal omissions before an irreversible step?"

### Step 2 — Search Distant Domains for That Exact Mechanism (Cross-Domain Jump)
Look deliberately outside your own field—or prompt an AI—to find unrelated domains that already wrestle with that exact structural tension (aviation crews, biological immune systems, urban water distribution, classical music ensembles, emergency dispatch).

### Step 3 — Run the Three-Condition Screening Filter (Probable Plane)
Before getting excited about any candidate, force it through four plain questions:
1. **Distance:** Is this genuinely outside our usual playbook?
2. **Relational Mapping:** Can we write down *which exact rule or relationship* maps from Field A to Field B—and where the mapping breaks?
3. **Checkable Consequence:** What small, concrete experiment, prototype, or measurement would show whether this actually helps—or fails?
4. **Risk Check:** If this works partially or transfers an unintended assumption, what could go wrong, and is it reversible?

If a candidate passes 1 and 2 but lacks 3, park it honestly as an **Exploratory Candidate** rather than pitching it as a finished answer. If it fails 2, drop it—no matter how poetic it sounds.

### Step 4 — Test Small and Keep the Failures (Actual Plane + Feedback)
Run a bounded real-world check. Record **both** what worked and what broke. A documented rejection saves the next team from chasing the same seductive metaphor twice, and often reveals a sharper question for the next pass.

---

## 3. Shift in Mindset: From Rigid Control to Skillful Navigation

Across the broader Simil-Rarity work—especially for leaders, educators, and builders—four practical habits make cross-domain discovery far more likely:

| Conventional Habit ("Control Mindset") | Simil-Rarity Habit ("Navigation Mindset") | Practical Payoff |
| :--- | :--- | :--- |
| **Protect silos:** Stay inside one specialty and optimize familiar tools. | **Cultivate pattern literacy:** Read and collaborate across distant fields, looking for transferable operating rules. | Breaks deadlocks where inside-the-box tweaks have hit diminishing returns. |
| **Prescribe every step:** Try to control every internal detail upfront. | **Design generative boundaries:** Define clear safety and quality perimeters (*what must never happen*), then give teams room to explore inside them. | Encourages surprise without sacrificing accountability or safety. |
| **Reward slick stories:** Celebrate bold metaphors and post-hoc narratives. | **Demand checkable consequences:** Ask "what relation transfers, where does it break, and how will we test it?" | Cuts boardroom hype and AI hallucination before resources are wasted. |
| **Hide dead ends:** Archive only polished successes. | **Preserve the rejection log:** Keep rejected mappings and failed trials visible as feedback. | Prevents repeated blind alleys and sharpens future filtering. |

---

## 4. The Simil-Rarity Engine (SRE): A Trace-First Architecture for Human-AI Discovery

What happens when you turn these rules into software—an AI-assisted research and innovation workbench that helps humans discover distant connections *without* letting the black box run wild?

That blueprint is the **Trace-First Simil-Rarity Engine (SRE)**. It is designed as a **human-guided discovery assistant**, not an autonomous decision-maker.

### The Five Functional Components

1. **Echo Engine *(Infinite Plane — Exploration)***
   Takes a problem statement and deliberately explores candidate intersections across distant domains using structured retrieval, contrastive prompting, or human suggestions—recording exact domain provenance and source restrictions from the start.
2. **Resonance Filter *(Probable Plane — Structural Screening)***
   Maps source relations to target relations, notes explicitly *where the mapping breaks*, evaluates novelty, coherence, and practical usefulness, and separates genuine candidates from surface fluff.
3. **Emergence Monitor *(Pattern & Risk Watch)***
   Tracks recurring cross-domain patterns across runs, checks whether supporting observations come from genuinely independent sources, and flags high-risk or low-interpretability combinations early.
4. **Output Frame *(Actual Plane — Inspectable Proposal)***
   Presents surviving candidates as structured, auditable proposals—showing the domain pair, mapped relations, breaks, scores, evidence lineage, and risk band—for **human review and authorization**.
5. **Recursive Feedback Loop *(Learning Without Self-Confirmation)***
   Feeds reviewer critiques, test results, and rejected candidates back into future exploration—while strictly forbidding the engine from counting its own past outputs as "independent confirmation."

---

## 5. Five Built-In Guardrails (Why the Engine Won't Fool You)

Most AI ideation tools fail in predictable ways: they reward weirdness over usefulness, treat repeated prompts as "more evidence," or let high upside drown out serious risk. The reference SRE design (implemented and verified in a deterministic Python reference simulator, `TraceFirstSRE`) hard-wires five plain-sense guardrails directly into its scoring and decision logic:

| Guardrail | Plain-English Formula / Rule | What Failure Mode It Prevents |
| :--- | :--- | :--- |
| **1. Bounded Analogical Distance (ADI)** | `Relational Alignment × (1 − Surface Similarity)` *(0 to 1 scale)* | Prevents visual look-alikes from scoring high. A connection only scores well when surface resemblance is *low* **and** structural alignment is *high*. |
| **2. Balanced Novelty–Utility (BNU)** | Harmonic mean of Novelty and Utility *(drops to 0 if either is 0)* | Stops "extreme weirdness" from hiding zero practical value. A bizarre idea with near-zero utility cannot win a top ranking. |
| **3. Non-Compensatory Coherence Floor** | Minimum structural coherence threshold *(e.g., ≥ 0.50)* | Fluency, excitement, or novelty can **never** compensate for a broken structural mapping. Below the floor, the candidate is rejected outright. |
| **4. Independent Evidence Lineage** | Confidence scales only with *distinct, independent* evidence IDs | Stops echo-chamber inflation. Restating the same prompt five times—or citing five copies of one source—adds **zero** confidence. |
| **5. Risk Quarantine & Human Authority** | Risk Index *(0–10)* across 5 uniform risk factors: cascade potential, compatibility deficit, governance difficulty, irreversibility, unpredictability gap | **Risk always overrides opportunity.** Any candidate scoring High or Critical *(≥ 6.0)* is automatically **quarantined for explicit human review**, no matter how promising it looks. No branch authorizes autonomous deployment. |

### The Strict Decision Order

Every candidate moves through the same transparent, deterministic sequence:

1. **Validate provenance** (confirm distinct domains and source tracking).
2. **Check Risk first** → If High or Critical, **Quarantine for Human Review**.
3. **Check Structural Coherence** → If below floor, **Reject** *(and log why)*.
4. **Check Independent Evidence** → If below threshold, **Hold for Observation**.
5. **Check Opportunity & Review Readiness** → **Propose for Human Review** *(never auto-execute)*.

---

## 6. Application Horizons: Where This Can Create Real Value

The following four scenarios—drawn from the project's exploratory casework—illustrate *where* a human-guided Simil-Rarity workflow or Engine has high potential. **These are illustrative application horizons, not completed deployments:**

1. **Scientific & Materials R&D ("Cross-Field Hypothesis Scouting")**
   Scanning across separate technical literatures—for example, linking electronic structures studied in semiconductor physics with defect patterns studied in metallic glasses—to surface non-obvious candidate hypotheses for human scientists to test in the lab.
2. **Civic, Urban & Organizational Systems Design ("Bridging Human Values and Data")**
   Helping planners connect qualitative human goals (belonging, neighborhood resilience, trust) with overlooked spatial or economic patterns—while keeping human communities in charge of trade-offs, accessibility, and local reality.
3. **Institutional & Operational Resilience ("Structured Exaptation")**
   Taking a proven safety or resilience mechanism from one high-reliability field (like aviation, emergency medicine, or adaptive biological systems) and auditing exactly what transfers—and what does not—into supply chains, hospitals, schools, or civic governance.
4. **AI Safety & Systemic Risk Auditing ("Catching Alien Correlations Early")**
   Not every cross-domain pattern an AI finds is benign. An automated trading or allocation system might exploit an opaque cross-market correlation that generates short-term gains while quietly creating a fragile flash-crash trigger. The same simil-rarity monitoring tools built to spot useful discoveries can serve as **early-warning detectors for brittle, high-risk, or misaligned cross-domain behavior**.

---

## 7. Governance in Plain English: Responsible Discovery

Cross-domain transfer is a double-edged sword. The same mechanism that transfers a helpful pattern from biology to engineering can also transfer hidden biases, fragile assumptions, or harmful behaviors from one domain into another.

That is why Simil-Rarity Studies treats **ethics and governance as core architecture**, not an afterthought:

- **Proportionality:** Low-stakes brainstorming can stay light and playful; high-stakes domains (health, finance, security, law, public policy) require strict observability, domain validation, and explicit accountability.
- **Keep the human in the loop of meaning:** Software can surface candidates, calculate coherence checks, and track evidence lineage—only accountable humans can decide whether an unusual connection is true, wise, fair, and safe to act on.
- **Transparency where it counts:** Even when an insight emerges from a messy human intuition or a deep neural network, the path from *candidate* to *action* must leave a clear, inspectable trail that anyone can challenge.

> **The ultimate potential of Simil-Rarities** is modest, practical, and far-reaching: we do not always need more data or bigger silos to solve hard problems. Sometimes the breakthrough is already sitting across the aisle—waiting for a disciplined way to recognize its structure, test its consequences, and put it to work responsibly.
