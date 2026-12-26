# Idea Paper 3: Verification, Budgets, and the AI Frontier

**What Late-2026 Formal Proofs Teach Us About External Monitors, Galactic Limits, and Agentic Control**  
*Series: Null/Nox Core Idea Papers (3 of 4) · Status: Exploratory Idea Paper (Interpretive case study; mathematically & factually aligned with `NN-C01` & `REVIEW-NN-C01-001`)*

---

## 1. An Unexpected Real-World Laboratory

In the second half of 2026, artificial intelligence crossed a historic threshold in pure mathematics. In rapid succession, research teams and frontier models (notably Anthropic's internal Claude models alongside human mathematicians, and rival labs such as OpenAI) released formal proofs, refutations, and constructions across some of the hardest open problems in mathematics and theoretical computer science:

- Pushing the proven share of Riemann zeta zeros on the critical line past two-thirds (`zeta23/`, Aug 2026),
- Completing a 13-million-line machine-checked Lean 4 proof of Fermat's Last Theorem (Sep 2026),
- Refuting long-standing fine-grained complexity conjectures (`3sum-apsp/`, Oct 2026; tightened further in `arXiv:2610.17420`),
- Refuting the Exponential Time Hypothesis (`eth/`, Oct 2026) and proving $\text{VP} \neq \text{VNP}$ over every field (`vp-vnp/`, Nov 2026),
- Publishing quasi-polynomial quantum lattice algorithms (`lattices/`, Nov 2026),
- Certifying a massive Lean 4 formal proof of the classical Riemann Hypothesis and GRH for Dirichlet $L$-functions (Alpöge + Claude, Nov 2026),
- Constructing a bounded non-normal operator on $\ell^2$ claiming a negative answer to the Invariant Subspace Problem (`isp-hilbert-spaces/`, Dec 2026, walked through live by Terence Tao on Dec 5–6), and
- Dropping an unverified Dec 7 arithmetic-geometry announcement (41 Lean statement files ending in `sorry`, with proofs and core definitions withheld).

Look closely at what actually happened across those five months. Beneath the headlines, the entire 2026 AI-math wave ran straight into **the exact four structural questions that Apriori-Infinitude and the Null/Nox Calculus were built to organize**.

---

## 2. Insight 1: External Monitors Must Sit Outside the Agent—and Need Three Layers (`Stratum 0`)

Why did mathematicians take `zeta23/`, `3sum-apsp/`, and `isp-hilbert-spaces/` seriously while immediately flagging the Dec 7 `sorry`-stubbed announcement as unverified?

Because of **monitor/plant separation**—the exact principle anchoring **Stratum 0 ($A_\infty$)** in Null/Nox.

An autonomous AI agent exploring massive search trees (the *plant*) cannot be its own judge of truth. Anthropic's `formal-math` pipeline succeeded precisely because it placed a deterministic, out-of-band verifier *outside* the agent loop: **Lean 4 + Mathlib + `Comparator` + independent minimal kernels (`nanoda`, `lean4lean`)**, checking that every proof compiles with zero `sorry` placeholders under standard axioms only.

Yet 2026 also revealed something deeper—**a compiler alone is not enough for full admissibility.** Three distinct breakdowns surfaced across the year:

```mermaid
flowchart LR
    Agent["Agentic Plant<br/>(Autonomous Proof Search)"] --> Syn["Layer 1: G_syn<br/>Formal Compilation<br/>(Lean 4 + independent kernels:<br/>zero sorry, standard axioms)"]
    Syn --> Sem["Layer 2: G_sem<br/>Semantic Alignment<br/>(Does Statement.lean match<br/>the intended prose theorem?)"]
    Sem --> Int["Layer 3: G_int<br/>Human Intelligibility & Safety<br/>(Auditable structure +<br/>non-negotiable safety rules)"]
    Int --> Accept["Admitted into Accepted Record"]
```

1. **Syntactic soundness ($G_{\mathrm{syn}}$) $\neq$ Semantic alignment ($G_{\mathrm{sem}}$):** As `isp-hilbert-spaces/` §6 itself documents, subtle gaps can open between how a limit is framed in prose (norm limit) versus how zero-extended operators are formalized in Lean (strong limit). Likewise, `vp-vnp/` explicitly notes that while Lean verified the formal code, no human mathematician had yet manually checked the 70-page paper against the intended conjecture.
2. **Syntactic soundness $\neq$ Human intelligibility ($G_{\mathrm{int}}$):** Earlier in September 2026, 25 Fields Medalists signed a public letter protesting opaque, unvetted AI proof announcements (prompted by OpenAI's Millennium Prize claim), insisting that mathematics requires human understanding—not black-box declarations. Months later, 13-million-line FLT proofs and 17-million-line initial RH proofs underscored the same pressure: an unconstrained search agent can satisfy a machine compiler while blowing past every human comprehension budget.
3. **Claims without verification stay outside admissibility:** The Dec 7 drop of 41 `sorry`-stubbed statements cleanly showed why *announcing a theorem* and *passing an external monitor* are worlds apart.

**What this feeds back into Null/Nox:** Stratum 0 ($A_\infty$) is sharpest when factored explicitly into three non-circular external checks: **syntactic validity ($G_{\mathrm{syn}}$), semantic/prior-art alignment ($G_{\mathrm{sem}}$), and human auditability plus hard safety ($G_{\mathrm{int}}$)**.

---

## 3. Insight 2: "Possible at Infinity" Can Still Be Impossible Under Any Real Budget (`Stratum 2` vs. `Stratum 3`)

Two of Claude's late-2026 complexity results delivered a textbook lesson in why Null/Nox refuses to blur **asymptotic unboundedness ($\infty_\Omega$)** with **bounded operational feasibility ($B + C$)** :

- **`eth/` (Exponential Time Hypothesis refutation):** Proves a deterministic subexponential algorithm for `#k-SAT`, refuting ETH asymptotically—yet its crossover point over brute force sits at astronomical, "galactic" input sizes far beyond anything physically buildable.
- **`lattices/` (Quantum lattice algorithms):** Demonstrates a quasi-polynomial quantum algorithm for structured integral and module lattices (the mathematical family underlying NIST's post-quantum standards ML-KEM and ML-DSA)—yet at deployed parameters it requires more than $2^{1000}$ operations. Cybersecurity agencies (NSA, CISA) and industry reviewers confirmed that **no deployed encryption was broken**.

In Null/Nox terms, both breakthroughs live cleanly in **Stratum 3 ($\infty_\Omega$)** while remaining strictly **infeasible** ($a > B + C$) under every real-world compute budget $B$ and reserve $C$. Conflating "exists as $n \to \infty$" with "feasible inside our operating budget" leads directly to bad policy and bad engineering. Keeping those two strata separate keeps analysis sane.

---

## 4. Insight 3: Hard Safety Rules Cannot Be Priced as Slack (`Stratum 0` vs. `Stratum 2`)

One of the sharpest normative rules in Null/Nox (`NN-C01` §1.3 & §7) is simple and uncompromising:

> **Hard ethical, safety, and legal constraints must live outside the optimization loop in Stratum 0—never inside the priced deficit variable $\xi$, where enough task success could "buy" a violation.**

On **December 8, 2026**—immediately following the November lattice papers and coordinated vulnerability disclosures—Anthropic enacted a global Usage Policy update banning the use of Claude (across Opus 5.5, Fable 5.2, and Mythos 5.2, with no exceptions even for Cyber Verification Program participants) to develop novel or improved methods for breaking widely used cryptography.

Whatever one thinks of any specific corporate policy, the *architectural pattern* is unmistakable: when frontier capability crosses a real-world risk line, serious governance does not raise the "price" of dangerous queries—it enforces a **hard, non-negotiable Stratum 0 boundary** outside the system's internal trade-offs.

---

## 5. Insight 4: Taming Agentic Bloat with IAWA (A Falsifiable Testbed)

Perhaps the most practical implication of 2026's AI-math wave is how directly it points to a concrete testbed for **IAWA (Inquisitive Agentic Workload)**—Null/Nox's proposed control architecture for autonomous agents operating under tight compute and reliability budgets.

Consider what goes wrong in ordinary autonomous proof search or deep research agents:
- **Hard-budget agents ($C = 0$)** cut off promising deep branches the second a nominal token or tactic limit hits.
- **Unpriced exploratory agents** sprawl into 17-million-line proof monsters or endless sub-agent loops that pass syntax checks while burning runaway compute and destroying human readability.

**How an IAWA controller handles the same problem:**
1. **Baseline Suspension ($N$):** Hold a prior distribution $q$ across candidate proof strategies or research hypotheses instead of greedily collapsing onto the first branch.
2. **Cost & Adaptation (Regime II):** Measure branch cost $f_i$ (compute, proof length, or tactic complexity) against a nominal readability/compute budget $B$, smoothly tilting effort toward cleaner, cheaper paths via Gibbs weighting.
3. **Priced Exploration Reserve (Regime III — Nox):** When a truly hard lemma demands extra depth, unlock a **limited, progressively priced reserve** $0 < \xi < C$ ($\lambda + \kappa\xi$)—allowing bounded creative detours without letting bloat spiral unchecked.
4. **Saturation & Escalation (Regime IV $\to A_\infty$):** The moment the reserve saturates at $\xi = C$ and approaches the feasibility wall, stop guessing and **escalate** to refactoring or human review—while Lean 4 (`G_syn`), specification checks (`G_sem`), and safety rules sit locked out-of-band in Stratum 0.

**Keeping it honest (the 3-arm pilot):** Null/Nox does not claim IAWA works by analogy alone. Under `NN-C01`'s falsification rule, IAWA must be tested on a compact, pre-registered Lean 4 lemma/proof-compression suite against two matched-compute baselines—**(i) ordinary hard-budget search** and **(ii) a conventional soft-constraint optimizer**—measuring success rate, proof compactness, calibration, and hard-constraint violations separately. If IAWA merely ties the soft-constraint baseline, we drop any claim of special advantage.

That is how an idea stays bold *and* honest at the frontier.

---

*Next in the series — **Idea Paper 4: Putting Null/Nox to Work — Practical Decision Patterns, Worked Numbers, and Reserve Design.***
