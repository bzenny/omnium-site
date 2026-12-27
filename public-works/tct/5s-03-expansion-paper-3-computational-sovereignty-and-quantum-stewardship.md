> **Epistemic Status:** *Stage 1B Expansion Paper (3 of 4 · `Developing` Conceptual Illumination). Distills and recalibrates Paper 2 of the Technological Covenant Theory canon (`tct-p2-computational-sovereignty.md`) under `5s-research v1.2` Gate G3—separating immediate, verified post-quantum migration imperatives from speculative near-term quantum computing claims.*

# Compute as Moral Terrain: Computational Sovereignty, Post-Quantum Hygiene, and the Five Pillars of Quantum Stewardship

*Author: Thomas James Hogan · Series: Technological Covenant Theory (TCT) — 5s Core Idea Suite*

---

## 1. Why Governance Cannot Float Above Hardware

When policymakers debate AI ethics, the conversation almost always hovers in software and law: training data, model cards, bias thresholds, statutory fines. Physical infrastructure rarely enters the room. Yet every act of algorithmic governance—every independent audit, every cryptographic signature, every tamper-evident log—runs on real silicon, draws real electricity and water, and rests on mathematical assumptions that hardware physics can overturn.

Consider a simple test of institutional independence. Suppose a public regulator or municipal hospital board is legally empowered to audit a frontier AI system. If the institution lacks access to independent compute sufficient to test the model, verify its runtime logs, or run disaggregated evaluations without asking the vendor to supply the testing cluster, what kind of oversight remains? **Narrative compliance.** Intention without physical capacity shrinks back into voluntary self-reporting.

Technological Covenant Theory (TCT) calls this foundational condition **Computational Sovereignty**: *the capacity of individuals, institutions, and societies to access, secure, govern, and sustain computational resources sufficient for autonomous agency.*

Crucially, sovereignty here does **not** mean isolationist autarky—no small nation, rural hospital, or public university needs to fabricate its own frontier silicon or build a private dilution refrigerator. Following Julia Pohle and Thorsten Thiel's (2020) relational framing of digital sovereignty, computational sovereignty means **bounded interdependence without unilateral subordination**: enough shared access, cryptographic resilience, and legal leverage that no single hyperscaler or geopolitical bloc can hold a society's governance capacity hostage.

The converse—extending Nick Couldry and Ulises Mejias's (2019) diagnosis of *data colonialism* to physical compute—is **compute colonialism**: structural dependency in which dependent communities surrender economic competitiveness, regulatory leverage, and security independence to external infrastructure landlords.

---

## 2. Four Core Dimensions of Computational Sovereignty

To move sovereignty from rhetoric to examinable architecture, TCT defines **four interdependent core dimensions**, bounded externally by ecological sustainability:

1. **Access:** Practical ability to obtain computation—classical inference, audit compute, and shared public-interest research capacity—without prohibitive tollbooths or single-vendor lock-in.
2. **Security:** Ability to protect data, audit logs, and verification roots against present and foreseeable cryptanalytic threats—above all, the post-quantum transition.
3. **Governance Autonomy:** Institutional capacity to establish domestic and community norms for algorithmic accountability without forfeiting essential computational infrastructure as retaliation.
4. **Resilience:** Redundancy and architectural agility capable of surviving supply-chain shocks, vendor lockouts, cyberattacks, or sudden cryptographic obsolescence.

![Plate 3 — Computational Sovereignty, Post-Quantum Hygiene & The Quantum Divide](./assets/tct-plate-3-substrate-and-quantum-horizon.jpg)

*Visual Concept Plate 3 (Category 1 — Conceptual Illustration, not empirical data).* Contrasting extreme compute concentration and harvested-data asymmetry (left) against resilient post-quantum cryptographic bridges (center) and distributed sovereign commons access framed within ecological and multilateral accord horizons (right).

---

## 3. Calibrating the Quantum Threat Honestly

Few domains tempt writers into overstatement more easily than quantum computing. Honest stewardship requires separating **verified present urgency** from **speculative hype**.

### What Is Verified and Urgent Right Now
- **Cryptographic Vulnerability Is Real (Shor, 1994):** A sufficiently large fault-tolerant Cryptographically Relevant Quantum Computer (CRQC) breaks RSA and elliptic-curve cryptography (ECC) in polynomial time—stripping nonrepudiation from digital signatures, TLS channels, and classical audit logs.
- **Mosca's Theorem & Harvest Now, Decrypt Later (Mosca, 2018):** Even with zero deployed CRQCs today, security breaks the moment $X + Y > Z$—where $X$ is how many years sensitive records must stay confidential, $Y$ is how many years infrastructure migration takes, and $Z$ is the arrival time of a CRQC. Adversaries collecting encrypted traffic today (*HNDL*) retroactively expose long-lived medical, civic, and governance records the day a CRQC matures.
- **Algorithmic Compression Accelerates the Floor:** In 2021, Craig Gidney and Martin Ekerå estimated roughly 20 million noisy physical qubits to factor RSA-2048 in eight hours. In May 2025, Gidney (`arXiv:2505.15917`) demonstrated that improved error-correction layouts (yoked surface codes, magic state cultivation, and approximate residue arithmetic) compress that requirement roughly twenty-fold—to **under one million noisy qubits** in under a week.
- **Global Migration Is Already Underway:** On August 13, 2024, NIST finalized its first three Post-Quantum Cryptography standards—**FIPS 203 (ML-KEM)** for key encapsulation, **FIPS 204 (ML-DSA)** for digital signatures, and **FIPS 205 (SLH-DSA)** as a hash-based signature fallback—followed in March 2025 by selecting **HQC** as a structurally independent code-based backup KEM. Meanwhile, NSA's **CNSA 2.0** sets binding procurement and phase-out gates spanning **2027 through 2035**.

### What Must Be Pruned to Stay Honest
Disciplined inquiry refuses to prop up an urgent PQC imperative with fragile claims:
- **Near-Term NISQ Commercial Advantage Is Unproven:** Noisy Intermediate-Scale Quantum (NISQ) processors (Preskill, 2018) have *not* demonstrated practical commercial advantage over classical solvers in live financial trading or mainstream machine learning. Claiming hedge funds already wield unmonitorable quantum trading monopolies overstates current hardware reality.
- **Remote Quantum Cloud Access Exists—The Real Barriers Are Governance and Cost:** Platforms like IBM Quantum, AWS Braket, and Azure Quantum already provide remote API access; physical proximity is not the primary barrier. The real asymmetries are capital concentration, fabrication supply chains, export restrictions, and specialized talent pipelines.
- **Ecological Footprint Precision Matters:** Hyperscale classical AI training clusters consume vast megawatts of electricity and millions of gallons of cooling water—demanding strict ecological accountability. By contrast, individual quantum dilution refrigerators draw roughly 10–25 kW; ecological compute stewardship must target classical AI datacenter intensity honestly rather than conflating the two.

Keeping that distinction crisp makes TCT's substrate thesis **stronger**, not weaker: you do not need alarmist 2028 sci-fi timelines to prove that building AI governance infrastructure on quantum-vulnerable elliptic curves is creating immediate **governance debt**.

---

## 4. The Five Pillars of Quantum & Compute Stewardship

To counter structural concentration without retreating into unrealistic national autarky, TCT organizes physical substrate governance into **Five Pillars of Quantum & Compute Stewardship**:

1. **Security (Post-Quantum Cryptographic Hygiene & Agility):** Mandate cryptographic asset inventories, immediate hybrid classical+PQC transitions (`ML-KEM` + `ML-DSA`), hash-based/code-based backup diversity (`SLH-DSA` / `HQC`), and **cryptographic agility** so Integrity logs can rotate algorithms cleanly if any lattice assumption weakens.
2. **Equity (Shared Public-Interest Compute Access):** Invest in regional public-interest compute consortia, shared research cloud credits for underserved universities and Global South institutions, and independent regulatory audit clusters—ensuring independent Verifiers possess the physical compute required to audit frontier models.
3. **Sustainability (Ecological Boundaries for Compute):** Require standardized energy (`kWh/unit`), carbon (`gCO₂eq`), cooling-water, and hardware lifecycle disclosures on large AI training runs, aligned with planetary-boundary ecological budgets (Rockström et al., 2009) and clean-energy procurement standards.
4. **Transparency (Compute & Capability Registries):** Maintain transparent reporting for frontier training runs and public-interest compute allocations, pairing honest technical disclosures with verification standards that prevent covert capability concentration without exposing private user data.
5. **Accord (Realistic Multilateral Coordination):** Pursue tiered international coordination—starting with high-incentive, mutually beneficial interoperability (shared PQC standards via NIST/ITU, cross-border incident reporting, CERN-style open scientific consortia) while honestly acknowledging that binding arms-control treaties over covert cryptanalytic capability face severe geopolitical defection pressures that purely voluntary pledges cannot wish away.

---

## 5. Substrate as the Floor, Never the Whole House

Physical compute sovereignty and post-quantum hygiene do not by themselves make technology compassionate or wise. They do something humbler and indispensable: they keep **Integrity** durable across decades and keep **Intention** materially independent of the very vendors it must govern.

With the physical bedrock honestly calibrated, our fourth expansion paper turns directly to the operational and teleological core: how organizations of every size—from rural clinics to frontier labs—can deploy the **Compositional Verifiability Ladder**, a proportional **Ethical Stack**, and a **Non-Compensable Partial-Order Flourishing Profile** without collapsing into compliance theater or Goodhart gaming.

*Continue in Expansion Paper 4: From Compliance Checklists to Living Covenants.*
