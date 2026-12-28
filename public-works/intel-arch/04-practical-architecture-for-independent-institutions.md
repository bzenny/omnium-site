# Practical Architecture for Independent Institutions: Provenance, Retraction Symmetry, and Honest Limits

*Status: Stage 1 Idea Paper 4 (Working Edition · Applied Systems Patterns) · Thomas James Hogan*

Philosophical essays about intelligence and ecology can easily drift into grand metaphors that help nobody on Monday morning. If *intelligence architecture* is a serious engineering discipline, it must answer a plain practical question: **what should real laboratories, standards bodies, engineering software teams, municipalities, and AI evaluators actually build differently—and when should they stop and just use an ordinary database?**

## First rule: do not build an architecture when a database already wins

Start with an empirical humility check. Before attributing a coordination failure to "missing intelligence," test what a clean, well-normalized relational database can already accomplish.

In our first manually auditable 12-permit handbook pilot, we ran a strong normalized SQLite database (`DB-CTRL-STRONG`—with foreign keys on equation and edition, exact temperature-envelope overlap filtering, and clean SQL retraction joins) head-to-head against unlinked document memos (`ORD-DOC`) and versioned linked decision records (`LDR-ARCH`).

On clean, centrally synchronized cases—valid revisions, clean retractions, and superficial lexical lookalikes—**the ordinary relational database tied our linked architecture at 100% recall, 0% false alerts, and 2/2 clean retractions, for less than half the maintenance overhead.**

That result is not an embarrassment; it is the first rule of practical architecture: **if your organization owns all the tables, controls the schema, and keeps edition numbers synchronized, you do not need a novel epistemic architecture. Build a clean relational database and stop there.**

## Where independent institutions break ordinary indexing

The trouble begins the moment you cross institutional boundaries where Mark Maier's operational and managerial independence take hold.[1] In real public and industrial ecosystems, four ordinary discontinuities happen all the time:

1. **Schema and numbering drift:** A standards association issues an errata bulletin renumbering `EQ-17` to `EQ-22` while keeping the underlying formula unchanged. Exact foreign-key SQL queries looking for `EQ-17` silently return zero matches on newer permits.
2. **Missing local metadata:** A municipal permit office records the approving engineer and year, but never had a business reason to mandate a `handbook_edition` column (`NULL` in SQL).
3. **Vendor disappearance:** The CAD software vendor that exported the calculation sheets goes out of business three years later. Only archived exports remain.
4. **Calibration reversals and alert fatigue:** An early laboratory warning turns out to be a faulty sensor. Meanwhile, one building relied on *both* the retracted equation and a separate genuinely defective equation—so clearing the retraction recklessly risks wiping out an active safety review.

In our pilot, the exact same SQLite database that scored 100% on synchronized records dropped to **0% recall on institutional discontinuity cases**, missing every renumbered and missing-edition structure.

## Five practical design patterns for Epistemic Systems-of-Systems

When multiple independent authorities cannot—and should not—hand over their records to one central owner, five lightweight architectural patterns bridge the gap without requiring centralized control (echoing Elinor Ostrom's polycentric governance principles[2]):

### 1. Bind records to durable concept identifiers, not mutable display numbers
Publishers should assign a permanent canonical concept ID (e.g., `CDSA:THERMAL-JOINT-LOAD-V4`) separate from human-facing chapter or equation numbers (`EQ-17`, later renumbered `EQ-22`). Display numbers can evolve freely while an explicit alias history keeps retroactive queries intact.

### 2. Preserve sensitivity-tested assumptions, not merely final numbers
Rather than copying bloated full transcripts into every downstream permit, exported calculation summaries should carry two compact fields: the **canonical concept pointer** and the **operating / sensitivity envelope** (e.g., the temperature range where the structure operates and which assumptions actually moved the result). In our pilot, carrying the operating envelope eliminated every coastal mild-zone false alert (`0%` false-positive rate) while allowing archived exports from a shuttered vendor to remain traceable even when municipal edition metadata was missing.

### 3. Engineer Retraction Symmetry into the schema on Day 1
Every alert edge must carry a first-class, edge-scoped retraction reference so an independent replication laboratory can withdraw warning `W-29` cleanly—clearing unaffected permits while leaving co-occurring active warnings (such as `F-01` on the same civic annex) completely untouched. Never deploy a fast alert broadcast channel without an equally fast, edge-scoped retraction channel.

### 4. Budget human review hours and cap false-alert ceilings explicitly
Measure organizational designs not by raw message speed, but by **affected decisions recovered under a fixed false-alert ceiling and human review budget**. In our pilot, naive keyword search across memos wasted 20 hours reviewing false alerts plus 9 hours cleaning up unretracted warnings—turning a safety alert into a classic alert-exhaustion trap.

### 5. Price maintenance honestly and plan for non-participation (`Right to Decline`)
Versioned provenance links are not free. In a single 12-permit cycle, maintaining linked records required roughly **+10 additional hours** over a plain SQL database—roughly `+5` hours per recovered drift-case structure, amortizing sharply downward only across larger registries and repeated correction cycles.

Equally important: **design assuming partial adoption.** In our pilot, one independent subcontractor declined the provenance convention altogether and copied the faulty equation into an unlinked local spreadsheet (`Final_v3.xlsx`). Both the relational database and the linked architecture missed it. Recognizing that honest boundary prevents false confidence—and tells municipalities exactly where targeted human spot-audits or long-context AI document triage are still needed to cover opt-out actors.

## An immediate audit for AI evaluators

Finally, these patterns translate directly into a 10-minute discipline for anyone building or evaluating AI systems in engineering, medicine, law, or operations. Before announcing that a new model improved performance by 20%, inventory the **Evaluator-Supplied Organization** hidden inside your benchmark:

- Who located the right document and edition?
- Who stripped out superficially similar lookalikes?
- Who resolved renumbered references or defunct vendor exports?
- Who verified the answer and absorbed the cost of false alarms or retractions?

If your benchmark harness performed all four jobs before the model ran, you have not yet measured whether a smarter model solves the institutional problem. You have only measured the calculator inside the spotlight.

## Reading notes

1. Mark W. Maier, "Architecting Principles for Systems-of-Systems," *Systems Engineering* 1(4): 267–284 (1998).
2. Elinor Ostrom, "Beyond Markets and States: Polycentric Governance of Complex Economic Systems," *American Economic Review* 100(3): 641–672 (2010).
3. Empirical pilot data cited in this essay come from the reproducible, SHA-256 pre-registered synthetic 12-permit handbook pilot documented in the project's Stage 3 Research Path and Stage 5B Peer Defense Paper.
