# Applied Casebook: Open-Source Maintenance, Care Work, and Creative Commons Under AI Deflation

*Stage 1B Expansion Essay · Focus 1 & Focus 2 · Comparative Domain Walkthrough (`Working Edition`; verified cases + explicitly labeled design analysis)*

---

## 1. Putting Theory Through Three Very Different Doors

Abstract economic frameworks always look tidy inside seminar slides. The real test is walking them through concrete human domains that behave nothing like one another.

This casebook applies Project Reciprocity’s two-layer separation and Observational Valuation’s four independent lenses (*Personal, Communal, Market, Societal*) across three starkly different arenas of modern life under AI disruption: **(1) critical open-source software infrastructure**, **(2) unpaid care work and neighborhood stewardship**, and **(3) creative and knowledge commons facing rapid AI deflation**. Equally important, each case identifies **where Observational Valuation genuinely helps, where simple human heuristics beat AI, and where automated measurement should stay completely turned off.**

---

## 2. Case One: Open-Source Infrastructure — Where Simple Heuristics Tie AI, Until Adversaries Arrive

Open-source software is the cleanest empirical laboratory for market blind spots. As Nadia Eghbal documented in *Roads and Bridges* (2016), global commerce runs atop zero-priced libraries maintained by tiny groups of unpaid or underpaid people. When Heartbleed struck OpenSSL in April 2014, co-founder Steve Marquess noted that the OpenSSL Software Foundation received roughly US$2,000 a year in outright donations, with Dr. Stephen Henson serving as its lone core developer without conventional full-time outside employment. The same structural fragility recurred in the 11-line `left-pad` outage (March 22, 2016), Log4Shell (`CVE-2021-44228`, November–December 2021), Denis Pushkarev’s February 2023 *core-js* burnout warning (*“So, what’s next?”*), and the *XZ Utils* backdoor (`CVE-2024-3094`), caught on March 29, 2024 only because Microsoft engineer Andres Freund chased an odd SSH CPU slowdown.

How do the Four Independent Lenses read an underfunded foundational library like pre-2014 OpenSSL or pre-2023 *core-js*?
- **Market Lens:** Near zero direct license revenue; massive indirect commercial dependency priced at zero.
- **Societal Lens:** Extreme structural blast radius paired with single-maintainer fragility (`bus_factor = 1`) and acute funding gap.
- **Communal Lens:** High peer reliance, rising maintainer fatigue, or—in the *XZ Utils* case—an abnormal, high-pressure governance handover to a sudden new co-maintainer (“Jia Tan”) committing opaque test files.
- **Personal Lens:** Private unless the maintainer chooses to signal burnout or request co-stewardship support.

**What our Stage 3B benchmark taught us honestly:** You do *not* need an opaque AI black box to catch plain bus-factor underfunding. In our pre-disclosure benchmark (`H1`), a completely transparent three-variable **Simple Static Civic Heuristic** (`transitive_reach × (1 / bus_factor) × funding_gap`) achieved `100%` top-5 precision and recall across all five historical crises—tying a multi-lens anomaly model while crushing star-count popularity (`0%`) and naive additive scoring `V = D + S` (`0%`).

Where multi-lens architecture *actually* earns its keep is **under active adversarial gaming**—the *XZ Utils* lesson. Commit volume *rose* during the multi-year *XZ Utils* infiltration, fooling activity-based formulas. In our synthetic red-team stress-test (`R1–R3`), unbounded AI-on-AI scoring collapsed (`95%` attacker capture), while **bounded windows + structural reach separation + mandatory random human-anchor audits** held attacker capture to `5.4%` (`100%` quiet-infrastructure recall). Remove human-anchor audits, however, and stealthy Goodhart capture more than tripled (`17.4%`–`34.5%`).

**Operational takeaway for OSS:** Use transparent static fragility indices for routine triage; reserve Observational Valuation’s bounded-window multi-lens reviews and **mandatory human security audits** for anomaly detection, retroactive maintenance endowments, and anti-gaming defense—never replacing human code review with automated AI trust.

---

## 3. Case Two: Unpaid Care Work and Local Stewardship — Knowing When to Turn Off the Sensors

Now walk into a completely different room: a daughter caring for an aging parent, a neighbor organizing flood relief, a volunteer youth coach, or a small community congregation checking on isolated elderly residents.

William Baumol’s (1967) **cost disease** predicts exactly what happens here as AI drives down the cost of digital output. Because genuine human presence, trust, and physical care cannot be accelerated 50-fold per year like token generation, care work becomes *relatively more valuable and harder to fund through conventional wage markets*—even as aggregate machine productivity booms. Traditional national accounts miss most of this labor entirely (Stiglitz, Sen, & Fitoussi, 2010).

Here, however, **automated observational valuation faces its sharpest ethical boundary.** Remember two core warnings from Focus 1 and Focus 2:
1. **Legibility Bias:** Care happens largely offline, in quiet kitchens and clinics—not in GitHub commits or onchain transactions. Any AI observer scanning digital exhaust systematically renders offline caregiving invisible.
2. **Motivational Crowding Out:** Following Titmuss (1970), Gneezy and Rustichini (2000), and Mellström and Johannesson (2008), installing digital sensors or point-tracking apps inside family care or neighborly aid would turn love and solidarity into performative metric-chasing—violating the **Human Dignity Firewall**.

How does Project Reciprocity handle care work *without* surveilling it?
- **Baseline survival comes from the Unconditioned Floor (Focus 1), not from care-points:** Caregivers hold equal unconditional access to baseline livelihood and computational utilities *without* having to prove hours logged to an algorithm.
- **Digital Observational Valuation stays strictly OFF inside intimate care:** No automated behavioral scoring, no personal-trace ingestion, no public ranking of “top caregivers.”
- **Communal Lens operates only as low-tech, human-governed local mutual aid:** Neighborhood councils, clinics, and civic associations—following Elinor Ostrom’s (1990) local polycentric governance—can allocate voluntary stipends, respite support, and shared local tools directly through human judgment, with **zero requirement** to translate neighborly kindness into global machine-readable scores.

**Operational takeaway for care work:** The highest sophistication of an Observational Valuation system is knowing **where not to observe.** Protecting unscored spaces is a design success, not a missing feature.

---

## 4. Case Three: Creative and Knowledge Commons Under AI Deflation — Bridging the Cold-Start Gap

Our third arena sits right in the blast zone of AI disruption: independent teachers, translators, musicians, researchers, technical writers, and open-curriculum creators whose work is endlessly copied, summarized, and absorbed into machine models while unit market prices for informational output plummet.

Erik Brynjolfsson, Avinash Collis, and Felix Eggers (2019) proved via incentive-compatible choice experiments (*GDP-B*) that free digital goods generate massive unrecorded consumer surplus—tens of billions of dollars annually in the U.S. for major platforms alone. Yochai Benkler (2006) showed how networked knowledge commons thrive on intrinsic craft and shared stewardship—*until* creators can no longer sustain basic living costs or see their foundational work extracted silently without reciprocity.

Meanwhile, Optimism’s real-world Retroactive Public Goods Funding experiments (`R3`: `30M OP` across `501` projects; `R4`: `10M OP` across `~88` onchain builders; `R5`: `8M OP` across `79` core projects; `R6`: `2.4M OP` governance) revealed a painful operational dilemma: **retroactive evaluation reduces upfront grant-proposal gaming, yet moving goalposts and multi-year payout delays leave independent creators unable to pay rent during Window `t₀`!**

Visual Concept Analysis (`VCP-03` Gap #5) flagged this exact **cold-start survival gap.** Because Observational Valuation quarantines speculative *Prospective* flags from direct payout logic (to prevent hype bubbles), how does an obscure researcher, minority-language educator, or open-textbook author survive long enough for *Retrospective* value to surface?

Project Reciprocity bridges the gap by combining Focus 1 and Focus 2 rather than forcing one mechanism to do everything:
1. **Window `t₀` (Survival & Exploration):** Guaranteed by Focus 1’s **unconditioned baseline floor** (capabilities + edge/commons compute access), supplemented by small, non-score-gated civic micro-stipends—removing existential desperation without forcing creators to pitch speculative metrics.
2. **Window `t₁` (Contemporary Recognition Across Four Lenses):** Opt-in, value-agnostic provenance records *who* authored, translated, or verified an open learning resource or dataset lineage. Communities can surface high-craft local resources via the **Communal Lens** even when **Market Lens** price equals zero.
3. **Window `t₂` (Retrospective Reciprocity + Mandatory Expiration):** When an open curriculum, translation corpus, or scientific dataset proves enduring utility across bounded windows, voluntary commons pools direct retrospective recognition to its stewards—and **Axiom 12 (Expiration)** ensures that once a work is superseded or enters broad textbook maturity, active scarcity weight rotates cleanly toward the next generation of overlooked builders rather than locking into perpetual royalties for old incumbents.

---

## 5. Cross-Case Synthesis: One Architecture, Three Calibration Modes

| Domain | Primary Failure of Pure Markets | Appropriate Role of `PR-OV` | Where Automation Must Stop |
|---|---|---|---|
| **Open-Source Infrastructure** | `$0` price despite global blast radius & single-maintainer risk | Static civic heuristic for triage; bounded multi-lens + **human-anchor audits** for governance anomalies & retroactive maintenance | Never automate trust on security-critical commits (`XZ Utils` lesson) |
| **Unpaid Care & Local Stewardship** | Baumol cost disease + zero GDP accounting | **Turned OFF** for personal behavioral scoring; human-only local Ostrom councils + unconditioned baseline floor | Zero sensor surveillance or care-point leaderboards (`RP-14` Dignity Firewall) |
| **Creative & Knowledge Commons** | AI deflation + unpriced absorption into training corpora + `t₀` cold-start | Unconditioned floor for `t₀` survival; provenance + bounded retrospective pools with Axiom 12 rotation | Quarantine speculative prospective forecasts from financialized speculation |

Across all three cases, a unifying discipline emerges: **restraint is what makes reciprocity trustworthy.** By letting markets price rival goods, static heuristics flag obvious structural fragility, human communities steward care offline, and bounded multi-lens observation target only genuine blind spots with explicit expiration and human anchors, Project Reciprocity avoids the fatal arrogance of trying to score every corner of human existence.

---

## Verified References

- Baumol, W. J. (1967). Macroeconomics of Unbalanced Growth: The Anatomy of Urban Crisis. *American Economic Review*, 57(3), 415–426.
- Benkler, Y. (2006). *The Wealth of Networks*. Yale University Press.
- Brynjolfsson, E., Collis, A., & Eggers, F. (2019). Using Massive Online Choice Experiments to Measure Changes in Well-Being. *PNAS*, 116(15), 7250–7255.
- Eghbal, N. (2016, July). *Roads and Bridges: The Unseen Labor Behind Our Digital Infrastructure*. Ford Foundation.
- Gneezy, U., & Rustichini, A. (2000). A Fine Is a Price. *Journal of Legal Studies*, 29(1), 1–17.
- Marquess, S. (2014, April 12). Of Money, Responsibility, and Pride. *Veridical Systems blog*.
- Mellström, C., & Johannesson, M. (2008). Crowding Out in Blood Donation: Was Titmuss Right? *Journal of the European Economic Association*, 6(4), 845–863.
- Ostrom, E. (1990). *Governing the Commons*. Cambridge University Press.
- Pushkarev, D. (2023, February). So, what’s next? *core-js GitHub repository*.
- Stiglitz, J. E., Sen, A., & Fitoussi, J.-P. (2010). *Mismeasuring Our Lives: Why GDP Doesn’t Add Up*. The New Press.
- Titmuss, R. M. (1970). *The Gift Relationship*. George Allen & Unwin.
