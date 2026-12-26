# Idea Paper 2: What Survives the Jump?

**Transfer Boundaries Across Time, Continuous Space, Quantum States, and Zoomed-Out Summaries**  
*Series: Null/Nox Core Idea Papers (2 of 4) · Status: Exploratory Idea Paper (Mathematically aligned with `NN-C01` & `REVIEW-NN-C01-001`)*

---

## 1. The Hidden Trap of Beautiful Models

Every clean theory faces the same temptation: once it works cleanly in a simple setting, people assume it works everywhere automatically.

In Idea Paper 1, the finite Null/Nox model behaved like clockwork. Given a finite list of options, a baseline $q$, a nominal budget $B$, and a priced reserve $\xi \in [0, C]$, you get a crisp feasibility line, one unique optimum, and four predictable regimes (*Baseline $\to$ Adaptation $\to$ Priced Deficit $\to$ Saturation*).

Now ask the question that separates serious thinking from wishful metaphor:

> **What happens when you take that exact engine and jump to harder terrain—time-evolving systems, continuous spaces, quantum states, or zoomed-out summaries?**

This is the true job of **Stratum 3 — Infinitum ($\infty$)**. Infinitum is not a vague nod to "everything being infinite." It is a **transfer lens** built around one discipline: *never assume a property survives a jump across scales or domains; test what carries over, and map the exact line where it snaps.*

---

## 2. Four Jumps—and What Breaks at Each Border

To test the Null/Nox architecture honestly, the program runs the same four-strata engine across four distinct jumps beyond the static finite model (**P1**):

![Visual Concept Plate 3: What Survives the Jump — central Finite Core pavilion connected by four amber-seamed causeways to Time, Continuity, Quantum, and Summaries](./assets/null-nox-plate-3-transfer-boundaries.jpg)

*Visual Concept Plate 3 (Conceptual): What Survives the Jump — moving from the Finite Core across Time (P2), Continuity (P3), Quantum States (P4), and Zoomed-Out Summaries (P5) requires explicit transfer conditions at each structural boundary. Conceptual architecture plate; formal boundaries are audited in `NN-C01` and the `P005` Transfer Matrix.*

```mermaid
flowchart TD
    P1["P1: Finite Static Core<br/>(Exact 4 Regimes · Unique Equilibrium)"]
    P1 -->|"Jump 1: Add Time"| P2["P2: Dynamical Phase Space<br/>Breaks: Naive clipping & simplex drift<br/>Survives via: Tangent-cone geometry & normalization"]
    P1 -->|"Jump 2: Infinite Domain"| P3["P3: Continuous Measurable Spaces<br/>Breaks: Exact boundary when q(M) = 0<br/>Survives when: Minimum set has positive prior mass"]
    P1 -->|"Jump 3: Non-Commuting States"| P4["P4: Quantum Density Operators<br/>Breaks: Ordinary conditioning & continuous spectrum<br/>Survives via: Compressed-log limit & eigenvalue gap"]
    P1 -->|"Jump 4: Zoom Out"| P5["P5: Coarse-Graining (Kernels)<br/>Survives: Total optimal cost drops (J*_Y ≤ J*_X)<br/>Breaks: Independently optimized KL ordering (CX-P5-001)"]
```

Each jump teaches a lesson that matters far outside pure mathematics.

---

### Jump 1: From a Snapshot to a Moving System (`P1` $\to$ `P2`)

Knowing *where* the best balance sits does not mean a live controller will actually reach it.

In a moving system—an AI agent updating branch weights in real time, or a team adjusting allocations week by week—the distribution $p(t)$, the deficit $\xi(t)$, and the pressure multiplier $\beta(t)$ all evolve together. Early drafts of Null/Nox used a natural, intuitive continuous-time update that clipped the deficit back into $[0, C]$ whenever a step overshot the wall.

**What snapped:** Under tight pressure in Regime III, that finite-step clipping rule actually broke the energy-like Lyapunov descent inequality—meaning the controller could temporarily push *away* from equilibrium even when aimed straight at it. Worse, tiny floating-point rounding errors in the probability update could quietly amplify until total probability drifted above $1.0$ (breaking mass conservation on the simplex!).

**What restored it:**
- Replacing brute clipping with **tangent-cone projection** (projecting the velocity vector onto the feasible tangent directions at the boundary, backed by Moreau's normal-cone geometry), and
- Normalizing the mean gradient by total probability (or evolving in logit coordinates) so total probability stays locked at $1$ identically.

**The practical lesson:** *A static optimum never guarantees a safe dynamic controller.* Even an airtight equilibrium model needs boundary-aware dynamics and drift-proof implementation—and continuous-time convergence, exponential speed, and discrete step-size stability remain three separate tests.

---

### Jump 2: From a Finite Menu to a Continuous World (`P1` $\to$ `P3`)

In a finite menu of five options, if your budget plus reserve equals the exact minimum cost ($B + C = a$), you can always survive by putting $100\%$ of your weight on the cheapest option. The relative entropy stays finite.

Now jump to a continuous world—say, choosing a number smoothly across the interval $[0, 1]$ with a flat baseline $q$ and cost $f(x) = x$. The cheapest possible cost is $a = 0$. What happens if your budget plus reserve hits $B + C = 0$?

**What snapped:** To achieve zero expected cost, your distribution has to pile $100\%$ of its mass onto the single point $x = 0$ (a Dirac delta spike). Relative to a smooth baseline on $[0, 1]$, a single point has **zero baseline probability**—which sends relative entropy $D_{\mathrm{KL}}(p \parallel q)$ straight to $+\infty$. Your exact-boundary solution evaporates!

**The exact border rule (`M1`):** On a general measurable space, a finite-KL solution exists at the exact boundary $B + C = a$ **if and only if** the minimum-cost set $M = \{f = a\}$ carries **strictly positive baseline mass** ($q(M) > 0$). Anytime you have even a sliver of headroom ($B + C > a$), finite-KL feasibility returns immediately by concentrating onto a narrow positive-mass band just above the minimum.

**The practical lesson:** *Continuous optimization has a razor's edge that discrete menus hide.* Operating with *zero* headroom above a continuous theoretical minimum costs infinite distortion relative to your baseline. Real systems need either positive baseline support on their best states or a sliver of breathing room above the theoretical floor.

---

### Jump 3: From Classical Probabilities to Quantum States (`P1` $\to$ `P4`)

In classical probability, your baseline $q$ and your cost $f$ can always be read at the same time—they commute. In quantum systems, probabilities become density matrices ($\rho, \sigma$) and cost becomes a Hermitian operator ($\hat{F}$). Often, the baseline state and the cost observable **do not commute** ($[\sigma, \hat{F}] \neq 0$).

**What snapped—and the surprise inside it:**
- When $\sigma$ and $\hat{F}$ do not commute, ordinary classical conditioning onto the minimum-cost subspace no longer matches the extreme-pressure ($\beta \to \infty$) Gibbs limit. Instead, the limit follows a **compressed-logarithm formula** on the ground subspace (established in prior quantum information work by Stephan Weis, `arXiv:1411.0015`).
- Intuition initially suggested that classical conditioning and the quantum limit agree *only* when $\sigma$ and $\hat{F}$ commute. Not quite! Commutation is **sufficient, not necessary**. A clean tensor-product state $\sigma = A \otimes D$ with cost acting only on the second factor ($F = I \otimes \mathrm{diag}(0, 1)$) produces exact agreement between classical compression and the large-$\beta$ Gibbs limit *even though $[\sigma, P] \neq 0$*—because the non-commuting factor reduces to a rank-one scalar shift that normalization cancels out.
- **And what snaps if you jump further to infinite-dimensional Hilbert spaces?** Because $\sigma$ and $\hat{F}$ are self-adjoint, the spectral theorem guarantees they always have spectral projections and closed invariant subspaces. (In contrast, Anthropic's late-2026 counterexample to the Invariant Subspace Problem on $\ell^2$ requires a *non-normal* operator—a striking general illustration of how finite-dimensional invariants can vanish at infinity, though not an obstruction to self-adjoint P4.) The real infinite-dimensional obstruction for self-adjoint P4 is the classic spectral one: the lowest possible cost $\inf \sigma(\hat{F})$ may sit inside a **continuous spectrum** rather than being an actual eigenvalue—meaning no ground-space projector $P$ exists at all, mirroring Jump 2's zero-mass breakdown on $[0, 1]$.

**The practical lesson:** *Non-commutativity changes how extreme pressure localizes a system, and moving from finite dimensions to infinite spectra can erase discrete "best states" altogether.*

---

### Jump 4: From Fine Detail to Zoomed-Out Summaries (`P1` $\to$ `P5`)

Almost every complex organization or AI pipeline relies on **coarse-graining**—collapsing messy ground-level details ($X$) into a higher-level summary ($Y$) via a stochastic map $K$. You naturally expect that if the summary preserves your baseline ($K_* q_X = q_Y$) and never overstates costs or tightens parameters, every metric should look cleaner after zooming out.

**What survived:** The **total optimal objective** is guaranteed to drop or stay the same ($J_Y^* \le J_X^*$). Every feasible strategy on the ground maps cleanly into a feasible strategy in the summary, and by the Data Processing Inequality, transporting that exact strategy never increases relative entropy.

**What snapped (`CX-P5-001`):** *Independently optimized distortion ($D_{\mathrm{KL}}$) does NOT have to decrease when you zoom out!*

A concrete verified counterexample (`CX-P5-001`) proves the reversal cleanly:
- On the fine space $X$, costs are flat across states, so reweighting choices cannot save anything; the optimal strategy stays right on the baseline (**source KL $= 0$**) and pays a deficit ($\xi_X^* = 0.5$).
- After coarse-graining to $Y$, cost structure opens up across the summary categories, so the target optimizer drops the deficit to zero ($\xi_Y^* = 0$) and achieves a strictly lower total cost $J_Y^*$ by actively shifting probability mass away from its baseline (**target KL $= 0.130812$**)!

**The practical lesson:** *Zooming out can make total performance look better precisely by trading deficit for heavier baseline distortion.* And the reverse symmetry also holds: a companion counterexample (`CX-P5-002`) proves that even with **identical parameters and exact cost equality ($f_X = K f_Y$)**, a coarse-graining kernel can lower total cost $J^*$ while **raising deficit $\xi^*$** ($0 \to 0.045966$) by trading away large baseline distortion ($1.436 \to 0.619$). Neither distortion nor deficit is individually guaranteed monotone under coarse-graining—only their coupled total objective $J^*$ is invariant-monotone. If a dashboard tracks only one component after zooming out, coarse-graining will fool you.

---

## 3. Why Mapping Failure Boundaries Is the Real Payoff

Weak theories hide their edge cases behind sweeping analogies. Strong frameworks build a **Transfer Matrix**: a clear table naming the source model, the destination model, the map between them, what survives intact, and the exact boundary where something breaks.

| Jump | What Survives | Exact Boundary Where Something Breaks |
|---|---|---|
| **Static $\to$ Dynamic (`P1` $\to$ `P2`)** | Equilibrium target $(p^*, \xi^*, \beta^*)$; tangent-cone Lyapunov inequality | Naive finite-displacement clipping fails descent; unnormalized simplex updates drift away from $\sum p_i = 1$. |
| **Finite $\to$ Continuous (`P1` $\to$ `P3`)** | Four regimes & finite-KL feasibility whenever $B + C > a$ | Exact boundary $B + C = a$ snaps to infinite KL whenever $q(\{f = a\}) = 0$. |
| **Classical $\to$ Quantum (`P1` $\to$ `P4`)** | Finite-dim Gibbs equilibrium & Weis compressed-log ground limit | Non-commuting states diverge from ordinary conditioning (except special factorized cases); infinite-dim $\inf \sigma(\hat{F})$ may lack an eigenvalue. |
| **Fine $\to$ Summary (`P1` $\to$ `P5`)** | Total optimal objective monotonicity ($J_Y^* \le J_X^*$) | Independently optimized KL divergence can reverse upward (`CX-P5-001`: $0 \to 0.130812$) as deficit trades into adaptation. |

That is what **Infinitum** actually contributes to the Null/Nox Calculus: not a claim that one equation rules the universe, but a disciplined map of **what survives the jump—and why**.

---

*Next in the series — **Idea Paper 3: Verification, Budgets, and the AI Frontier.***
