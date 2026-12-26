# Beyond Account-First Identity: Structural Failure Modes of Decentralized Identity Systems and the Architectural Boundaries of Sovereign Digital Continuity

*Stage 5B Flagship Peer / Defense Paper · Inquiry Mode: Systems / Conceptual (Primary) & Philosophical / Ontological (Secondary) · Maturity: `Anchor` Conceptual Defense*

> **Epistemic Scope Firewall:** This paper is a formal conceptual defense, comparative failure-mode taxonomy, and transfer-boundary specification for **Sovereign Digital Continuity (SDC)**. It claims **no software implementation, laboratory testbed, or empirical user benchmark**. Throughout this manuscript, **observed and documented capabilities** of existing standards and deployed systems are strictly segregated from **SDC's proposed, unverified compositional targets** (explicitly tagged `[PROPOSED — UNVERIFIED]`). All three embedded diagrams are **Category 2 Technical Figures (Structural/Conceptual Specifications; Non-Empirical)** illustrating architectural boundaries, state transitions, and threat surfaces rather than measured empirical outputs.

---

## Abstract

Thirty years of decentralized identity and personal-data architectures have repeatedly failed to displace account-first platform custody—not because of cryptographic impossibility, but because escaping one structural failure mode systematically exerts pull toward another. This paper presents a formal comparative analysis of nine prior and contemporary implementations (Self-Hosted Email/OpenPGP, W3C DIDs/VCs & SSI alongside EU eIDAS 2.0, Solid Pods, KERI/ACDC, Holochain, IndieWeb, AT Protocol, Nostr, and ActivityPub) across seven recurring structural failure-mode patterns and nine evaluation dimensions. The analysis identifies two system-wide blind spots across existing ecosystems: **(1)** consumer-ready, continuity-anchored **AI-agent delegation**, and **(2)** **contextual compartmentalization paired with a bounded Right to Discontinuity** resilient against economic unraveling. Rather than proposing a tenth competing monolithic identity protocol, we defend **Sovereign Digital Continuity (SDC)** strictly as a **Compositional Reference Architecture & Conceptual Standard (`SDC-CRA`)** specifying four interlocking chambers—Identity Continuity, Value-Agnostic Verifiable Participation, Exercised Utility, and Contextual Compartmentalization/Discontinuity—composed *over* proven modular primitives (KERI pre-rotation/ACDC, W3C VC Data Model 2.0 with BBS selective disclosure, OAuth 2.0 RFC 8693/RFC 9396 delegation, and credible-exit service separation). We formally bound seven structural gaps exposed by Visual Concept Protocol (VCP) audits, answer five steelmanned objections with explicit concessions where cryptography yields to law and human-computer interaction (HCI), embed three Category 2 Technical Figures, and establish six pre-registered analytical and future empirical disconfirmation criteria capable of falsifying the framework.

---

## 1. Formal Problem Statement & Compositional Reference Architecture Specification

### 1.1 The Account-First Dependency Failure
Modern networked services overwhelmingly implement an **account-first custody hierarchy**: an external service provider mints the user's primary identifier inside its proprietary directory, mediates all identity resolution, stores interaction history under platform-controlled schemas, and retains unilateral revocation power. Even open federated protocols such as SMTP email (RFC 5321) have experienced de facto recentralization because strict authentication policies—SPF (RFC 7208), DKIM (RFC 6376), and DMARC (RFC 7489; modernized in RFC 9989, May 2026)—paired with opaque institutional IP-reputation filtering exclude independent self-hosted operators from reliable delivery (Liu et al., ACM IMC 2021; Fenollosa).

This custody hierarchy creates three coupled structural failures:
1. **Non-Credible Exit:** Leaving a degrading platform (*enshittification*; Doctorow, 2022–2023) destroys accumulated identifiers, social graphs, and verifiable work history, defeating the *credible exit* condition required for competitive discipline (Kleppmann et al., ACM CoNEXT 2024).
2. **Static Identity Reductionism:** Existing credential frameworks predominantly model identity as a point-in-time administrative assertion ("who is the holder right now?") rather than a **long-horizon continuity trajectory** capable of surviving device loss, key compromise, hosting migration, and multi-decade institutional turnover.
3. **Agentic Capture Risk:** As AI shifts from passive generation to autonomous multi-step tool execution, emerging authenticated-delegation frameworks (Chan et al., GovAI 2024; South et al., January 2025) face an acute architectural fork: anchoring human→agent→action authority chains inside platform-owned cloud logins will lock personal memory, external authorizations, and model portability into agentic silos far tighter than legacy social media.

### 1.2 Formal Definition & The Four Chambers of `SDC-CRA`
**Sovereign Digital Continuity (SDC)** is formally defined as *a compositional reference architecture through which individuals maintain control over their digital identity, accumulate verifiable evidence of participation, and exercise the utility generated through their digital existence—bounded by contextual compartmentalization and a right to discontinuity.*

Following Gate `G3` architectural pruning, SDC **explicitly rejects** proposing a monolithic replacement wire protocol, standalone blockchain, or competing global registry. Instead, `SDC-CRA` specifies four interlocking conceptual chambers composed above existing modular open primitives:

- **Chamber I — Identity Continuity (Persistent Root):** A self-certifying, rotation-resilient logical entity decoupled from DNS registrars, hosting providers, and disposable active signing keys, backed by **Graded Pluralistic Human Recovery** (separating everyday hardware-backed keys from user-chosen heterogeneous threshold recovery channels).
- **Chamber II — Value-Agnostic Verifiable Participation:** Portable, cryptographically verifiable attestations, receipts, and provenance chains recording human and delegated-agent participation without mandatory financialization, speculative tokens, or centralized reputation scores.
- **Chamber III — Exercised Utility:** Outward, user-directed operational interfaces establishing revocable platform relationships, minimal selective-disclosure presentations, and **Continuity-Anchored Agentic Delegation** placing persistent human continuity above interchangeable AI model vendors.
- **Chamber IV — Contextual Compartmentalization & Right to Discontinuity:** Cryptographically unlinkable pairwise/context-scoped sub-identities, randomized selective proofs, default proof expiration, deniable non-existence, and an explicit socio-legal **Dignity Firewall** preventing unbounded continuity from hardening into a coerced lifetime dossier.

### 1.2.1 Formal Architectural Invariants of `SDC-CRA`
To make `SDC-CRA` formally testable by peer reviewers rather than an open-ended philosophy, any candidate realization claiming conformance to the reference architecture must preserve **six structural invariants**:
1. **Pre-Account Root Precedence ($I_1$):** Creation, verification, and rotation of the continuity root MUST NOT depend on any external platform account, DNS registrar, or single hosting provider.
2. **Active-Key / Logical-Entity Separation ($I_2$):** Compromise or loss of any active signing key or personal device MUST be survivable via pre-committed key rotation and graded pluralistic recovery without changing the logical continuity root.
3. **Value-Agnostic Representation & One-Way Non-Write Boundary ($I_3$):** Chamber II participation proofs MUST remain cryptographically verifiable independent of any mandatory speculative token, gas fee market, or single proprietary reputation scoring algorithm. Where a user voluntarily shares scoped artifact pointers upward to an external valuation, grant, or reciprocity layer (such as companion framework *Project Reciprocity*, `PR-001`/`PR-OV`, Omnium `OG-022`), the interface MUST remain strictly one-way: no external economic score, scalar rank, or dispute may ever write downward into the continuity root or overwrite historical provenance.
4. **Contextual Non-Correlation ($I_4$):** Presenting proofs from Compartment $A$ and Compartment $B$ to independent or colluding verifiers MUST NOT expose a shared root identifier or static signature link unless explicitly authorized by the human principal.
5. **Bounded Monotonic Downscoping ($I_5$):** Any authority token delegated from human principal $H$ to Agent $A$, or sub-delegated from Agent $A$ to Agent $B$, MUST satisfy strict monotonic narrowing ($\text{Scope}(B) \subseteq \text{Scope}(A) \subseteq \text{Scope}(H)$ and $\text{TTL}(B) \le \text{TTL}(A)$) with preserved audit lineage and unilateral human revocation.
6. **Deniable Non-Existence, Unscored Zones & Non-Penalization ($I_6$):** The continuity root MUST NOT publish a global compartment count or permit cryptographic proof of archive completeness, paired with an institutional non-endorsement boundary barring mandatory continuity disclosure for essential human livelihood or civic rights and explicitly protecting intentional non-recording ("unscored zones") in intimate care, family, pastoral, and relational domains where digital instrumentation erodes intrinsic reciprocity (Titmuss, 1970; Gneezy & Rustichini, 2000; Mauss, 1925/2016; Polanyi, 1944).

### 1.3 Technical Figure 1 — Compositional Interface Boundaries & Trust-Domain Stack

> **Category 2 — Technical Figure (Structural/Conceptual Specification; Non-Empirical):** Depicts the locked `SDC-CRA` compositional boundary separating interchangeable modular open primitives below from detachable platforms and AI agents above. No implemented runtime or empirical interoperability benchmark is implied.

```mermaid
flowchart TD
    subgraph T1["Trust Domain 1: External Interchangeable Consumers (Untrusted / Disposable)"]
        E1["Competing AI Model Vendors"]
        E2["External Web Platforms & APIs"]
        E3["Downstream Tool Servers & Sub-Agents"]
    end

    subgraph T2["Trust Domain 2: SDC Compositional Reference Interface (User-Controlled Policy Layer)"]
        S1["Chamber IV: Contextual Iris & Discontinuity Valve (Pairwise Contexts, Expiry, Deniability)"]
        S2["Chamber III: Exercised Utility & Bounded Agent Delegation (Intent-to-Scope Gate, Halt Switch)"]
        S3["Chamber II: Value-Agnostic Participation Store (Unilateral Logs + Mutual Receipts)"]
        S4["Chamber I: Identity Continuity Orchestrator (Key Lifecycle + Graded Pluralistic Recovery)"]
    end

    subgraph T3["Trust Domain 3: Compositional Adapter Seams (Known Engineering Frontier — Gap 6)"]
        A1["Root-to-OAuth / OIDC Bridge"]
        A2["Intent-to-RAR JSON Compiler (HCI Boundary — Gap 5)"]
        A3["VC Selective-Disclosure & Receipt Normalizer"]
    end

    subgraph T4["Trust Domain 4: Modular Open Primitives (Existing Standards Bedrock)"]
        P1["KERI Pre-Rotation & ACDC (Self-Certifying Root & DAG Lineage)"]
        P2["W3C VC 2.0 + BBS-2023 / SD-JWT (Selective Unlinkable Proofs)"]
        P3["OAuth RFC 8693 Token Exchange + RFC 9396 RAR (Scoped Runtime Execution)"]
        P4["Credible-Exit Encrypted Hosting / Relay Pattern (ATProto-Style Separation)"]
        P5["C2PA v2.0 (Complementary Media Artifact Lineage)"]
    end

    E1 <-->|"Scoped Grants / Portable Receipts"| S2
    E2 <-->|"Revocable Authorization / Selective Proofs"| S1
    E3 <-->|"Downscoped Sub-Tokens (act claim)"| S2
    S1 <--> S2
    S2 <--> S3
    S3 <--> S4
    S4 <--> S1
    S2 <--> A2
    S3 <--> A3
    S4 <--> A1
    A1 <--> P1
    A1 <--> P4
    A2 <--> P3
    A3 <--> P2
    A3 -.->|"Artifact-to-Agency Bridge"| P5
```

---

## 2. Formal Comparative Taxonomy, Prior-Art Attributions & Segregated Capability Matrix

### 2.1 Intellectual Lineage & Exact Prior-Art Attributions
To ensure rigorous attribution and prevent conceptual reinvention, SDC explicitly credits the foundational traditions it builds upon and diverges from:
- **User-Centric Identity Principles:** Kim Cameron's *The Laws of Identity* (2005) and Christopher Allen's ten principles in *The Path to Self-Sovereign Identity* (2016) established user control, minimal disclosure, persistence, and operator pluralism. SDC extends this lineage from static identity checks to temporal continuity, value-agnostic participation, and AI-agent delegation.
- **Cryptographic Autonomy & Data Separation:** Samuel M. Smith's **KERI** and **ACDC** (2019–present; deployed via GLEIF vLEIs) solved ledger-less self-certifying identifiers and cryptographic pre-rotation; Tim Berners-Lee, Andrei Vlad Sambra et al. (**Solid**, MIT CSAIL & QCRI, 2016) pioneered application-data decoupling; Arthur Brock and Eric Harris-Braun (**Holochain**) pioneered agent-centric local source chains; Tantek Çelik and Aaron Parecki (**IndieWeb**, POSSE, RelMeAuth, IndieAuth) pioneered web-native personal publishing; Martin Kleppmann et al. (**AT Protocol / Bluesky**, ACM CoNEXT 2024) formalized *credible exit* through layered service separation.
- **Data Economics & Anti-Capture:** Doc Searls (*The Intention Economy*, 2012 / ProjectVRM), Jaron Lanier (*Who Owns the Future?*, 2013), Cory Doctorow (*Adversarial Interoperability*, 2019; *Enshittification*, 2022–2023), and E. Glen Weyl, Puja Ohlhaver, & Vitalik Buterin (*Decentralized Society: Finding Web3's Soul*, 2022 — Soulbound Tokens). Unlike DeSoc/SBTs, SDC rejects public blockchain permanence as a default and embeds contextual discontinuity and off-chain value-agnosticism.
- **Privacy, Forgetting & Information Economics:** Helen Nissenbaum (*Privacy in Context*, 2004 / 2010 — Contextual Integrity), Viktor Mayer-Schönberger (*Delete: The Virtue of Forgetting in the Digital Age*, 2009), Paul Milgrom (1981 — disclosure unraveling theorem; alongside Grossman, 1981), and Scott Peppet (*"Unraveling Privacy: The Personal Prospectus and the Threat of a Full-Disclosure Future,"* *Northwestern University Law Review*, 2011).
- **AI-Agent Governance & Artifact Provenance:** **C2PA v2.0** (2024), Alan Chan, Carson Ezell, Max Kaufmann, Kevin Wei, & Lewis Hammond (*"Visibility into AI Agents,"* GovAI, June 2024), and Tobin South, Samuele Marro, Thomas Hardjono, Robert Mahari, Cedric Whitney, Alan Chan, & Alex Pentland (*"Authenticated Delegation and Authorized AI Agents,"* January 2025).

### 2.2 Seven Documented Structural Failure-Mode Patterns (F1–F7)
Cross-examining nine implemented ecosystems (plus EU eIDAS 2.0 as an institutional SSI benchmark) reveals seven recurring failure patterns:
- **F1 — Usability & Deliverability Wall:** HCI collapse in human key management (Whitten & Tygar, USENIX 1999) + incumbent receiver IP-reputation oligopoly blocking open protocols (Liu et al., ACM IMC 2021; Fenollosa). *(Observed in: Self-Hosted Email / OpenPGP.)*
- **F2 — Key-Management Cliff:** Binding identity permanently to raw keys without native protocol rotation causes catastrophic, irreversible identity abandonment upon compromise or loss. *(Observed in: Nostr.)*
- **F3 — Host & Domain Tether:** Binding identity to instance URLs or rented DNS domains shifts lock-in to instance admins (ActivityPub W3C Rec. 2018 missing standardized full migration) or DNS registrars and personal sysadmin fragility (IndieWeb). *(Observed in: ActivityPub, IndieWeb.)*
- **F4 — Standards Schism & Issuer Centralization:** Fragmented non-interoperable identifier methods provoked formal W3C DID 1.0 objections from Google, Mozilla, and Apple (July 2022; prompting W3C VC 2.0 in May 2025 to decouple mandatory DIDs), while key recovery reintroduces custodians and high-value credentials remain anchored in centralized issuers (Sedlmeir, Smethurst, Rieger, & Fridgen, *BISE*, 2021)—culminating in state-orchestrated compliance inversions under **Regulation (EU) 2024/1183 (eIDAS 2.0 / EUDI Wallet)** (Degen & Teubner, 2024; EDRi; epicenter.works). *(Observed in: W3C DID/VC SSI, eIDAS 2.0.)*
- **F5 — Developer Friction & Distributed Query Bottlenecks:** Semantic Web/RDF modeling complexity and slow cross-pod client queries (Solid); sharded DHT peer-availability churn, Sybil pressures, network-partition forking, and cold-start complexity (Holochain). *(Observed in: Solid Pods, Holochain.)*
- **F6 — Infrastructure Recentralization Under Pragmatic UX:** Economic gravity concentrates consumer deployments onto default corporate PDSs, relays, and registries despite cryptographic exit guarantees, while public-social scoping omits private compartmentalization and AI delegation. *(Observed in: AT Protocol / Bluesky.)*
- **F7 — Cryptographic Rigor Without Everyday Utility:** Enterprise-grade ledger-less pre-rotation and witness receipt logs remain far below consumer UX, everyday utility loops, and socio-contextual forgetting boundaries. *(Observed in: KERI / ACDC.)*

### 2.3 Segregated Capability Matrix (Observed Prior Art vs. Unverified SDC Targets)

**Rubric (0–3 Scale):** `0` = Absent / Structurally Incompatible; `1` = Fragile / Partial (brittle workaround or severe secondary failure); `2` = Substantive with Documented Trade-Offs; `3` = Strong / Native. **Observed totals (max = 27) apply strictly to documented implementations; SDC is never summed alongside observed scores.**

| Dimension | Email / PGP | W3C DID/VC | Solid Pods | KERI / ACDC | Holochain | IndieWeb | AT Protocol | Nostr | ActivityPub | **SDC-CRA Target `[PROPOSED — UNVERIFIED]`** |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| **D1. Root Sovereignty** | 1 | 2 | 2 | 3 | 3 | 2 | 2 | 3 | 1 | **Target: 3 `[U]`** *(via KERI-class self-certifying root)* |
| **D2. Key Rotation & Recovery** | 1 | 1 | 1 | 3 | 1 | 2 | 2 | 0 | 1 | **Target: 2–3 `[U]`** *(pre-rotation + graded pluralistic recovery)* |
| **D3. DNS / Host Decoupling** | 0 | 2 | 1 | 3 | 3 | 0 | 2 | 3 | 0 | **Target: 3 `[U]`** *(handles/domains optional aliases)* |
| **D4. Verifiable Participation** | 1 | 2 | 2 | 3 | 2 | 1 | 2 | 2 | 1 | **Target: 3 `[U]`** *(VC 2.0/ACDC receipts; Gap 1 & 7 bounded)* |
| **D5. Value-Agnosticism** | 3 | 2 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | **Target: 3 `[U]`** *(non-financialized by invariant)* |
| **D6. Exercised Utility / Exit** | 1 | 1 | 2 | 1 | 1 | 2 | 3 | 2 | 1 | **Target: 3 `[U]`** *(ATProto-style separation + agentic wedge)* |
| **D7. Compartmentalization & Discontinuity** | 1 | 2 | 2 | 2 | 1 | 1 | 0 | 1 | 1 | **Target: 3 `[U]`** *(pairwise + BBS + expiry; Gap 3 bounded)* |
| **D8. AI-Agent Delegation Readiness** | 0 | 1 | 1 | 2 | 1 | 0 | 1 | 0 | 0 | **Target: 3 `[U]`** *(RFC 8693/9396 + KERI/VC; Gap 5 & 6 bounded)* |
| **D9. Everyday Usability & Viability** | 1 | 1 | 1 | 1 | 1 | 1 | 3 | 2 | 2 | **Target: 2–3 `[U]`** *(unverified; requires future HCI proof)* |
| **Observed Total (Max 27)** | **9** | **14** | **15** | **21** | **16** | **12** | **18** | **16** | **10** | **Not Scored (Unverified Conceptual Target)** |
| **Primary Failure Pattern(s)** | F1, F3 | F4 | F5 | F7 | F5 | F3, F1 | F6 | F2 | F3 | **Bounded via Compositional Pivot + Gaps 1–7** |

**Analytical Proof of Non-Redundancy:** The highest-scoring cryptographic foundation (**KERI/ACDC, 21/27**) scores `1` on D6 (Exercised Utility) and D9 (Everyday Usability), while the highest-scoring usable decentralized stack (**AT Protocol, 18/27**) scores `0` on D7 (Compartmentalization/Discontinuity) and `1` on D8 (AI-Agent Delegation). No single existing system achieves $\ge 2$ simultaneously across D1, D2, D3, D6, D7, D8, and D9—demonstrating that `SDC-CRA` targets a genuine, verifiable compositional gap rather than duplicating an existing standard.

---

## 3. Formal Resolution & Transfer-Boundary Scoping of All 7 VCP-Exposed Structural Gaps

Visual Concept Protocol (VCP) 6-question audits across Plates 1–5 surfaced seven concrete structural gaps that prose alone risked obscuring, and post-completion cross-study auditing against companion framework *Project Reciprocity & Observational Valuation* (`OG-022`, synthetic red-team `R1–R3`) surfaced one additional cross-layer interface gap (**Gap 8**). Below, each gap receives an explicit formal status (**Architecturally Resolved**, **Socio-Legally Shared Boundary**, or **Open Engineering/HCI/Cryptographic Frontier**) and concrete specification constraint.

| Gap ID & Source | Structural Vulnerability Exposed | Formal Status | Architectural Resolution or Explicit Transfer Boundary |
|---|---|---|---|
| **Gap 1** *(Plate 1, Q5)* | **Verifier & Receipt Incentive Gap:** Why would incumbent platforms co-sign portable participation receipts that lower switching costs? | **Strategic Adoption Boundary** | `SDC-CRA` drops any assumption of voluntary Big Tech cooperation on day one. Entry relies on the **unilateral and agentic adoption wedge**: (1) self-signed & peer-signed authorship/commits needing zero incumbent permission; (2) fragmented AI tool-servers actively needing bounded delegation tokens to limit liability; (3) commoditizing AI model competitors winning users via portable context. Incumbent social portability is explicitly scoped to regulatory hooks or later competitive pressure. |
| **Gap 2** *(Plate 1, Q6; Plate 3, Q2)* | **Root Recovery vs. Single-Point Collapse:** Concentrating multi-decade continuity and AI-agent authority in one root makes root loss catastrophic. | **Architecturally Bounded (Residual Trust Accepted)** | `SDC-CRA` rejects raw-key absolutism and specifies **Graded Pluralistic Human Recovery**: disposable device-bound signing keys (passkeys/enclaves) execute daily operations via KERI-class pre-rotation, separated from a user-selected $m$-of-$n$ recovery threshold across heterogeneous, non-colluding channels (personal hardware backup, family/community guardian, civic/credit-union fiduciary, encrypted multi-cloud shard). Explicitly accepts *governed residual trust* over mythical zero-trust fragility. |
| **Gap 3** *(Plate 2, Q5–Q6; Plate 5, Q5–Q6)* | **Coercive Un-Compartmentalization & Hostile Cached Copies:** Cryptography stops passive correlation, not coercive institutional demands or offline copies already taken by verifiers. | **Socio-Legal Shared Boundary** | `SDC-CRA` specifies **deniable non-existence** (no public index proving compartment completeness), pairwise unlinkability, BBS randomized proofs, and default expiration—while formally bounding *Right to Discontinuity* to **forward unlinkability, live-grant revocation, expiration, and minimal initial exposure** (mirroring the realism of GDPR Article 17(2)'s *"reasonable steps"* limit). Stopping active economic/state coercion is explicitly handed off to statutory anti-unraveling law and the non-compensable IERC Dignity Firewall. |
| **Gap 4** *(Plate 3, Q6)* | **Monolithic Protocol Trap:** Launching SDC as a standalone new wire protocol immediately triggers W3C DID 1.0 fragmentation and cold-start failure. | **Architecturally Resolved (`G3` Locked Pivot)** | Resolved structurally by locking SDC strictly as a **Compositional Reference Architecture & Conceptual Standard (`SDC-CRA`)** composing over KERI/ACDC, W3C VC 2.0, and OAuth RFC 8693/9396 rather than minting a competing wire protocol or ledger. |
| **Gap 5** *(Plate 4, Q5–Q6)* | **Intent-to-Scope Translation Hazard:** Cryptographic tokens stop *out-of-scope* prompt injection, but if natural-language-to-RAR JSON translation over-grants scope, a hijacked agent causes harm *inside* a valid token. | **Open HCI / Compilation Frontier** | `SDC-CRA` mandates a deterministic **Human-Legible Intent Confirmation Gate** prior to minting any consequential RFC 9396 `authorization_details` token (explicit display of resource, monetary/action cap, counterparty allowlist, and short TTL) plus default least-privilege templates and instant human halt authority. Formally marks natural-language intent verification as an unresolved HCI security boundary requiring empirical testing prior to any future high-stakes deployment. |
| **Gap 6** *(Plate 4, Q5–Q6)* | **Inter-Primitive Glue Cost:** Eliminating a monolithic protocol shifts engineering complexity into the adapter seams linking KERI/ACDC verification to mainstream OAuth/OIDC relying parties. | **Open Engineering Frontier** | Explicitly acknowledged as SDC's primary implementation risk: if adapter middleware proves too heavy for average web developers, SDC could replicate Solid's developer-friction stall (F5). `SDC-CRA` constrains adapters to thin, standards-aligned profiles (W3C VC 2.0 JOSE/COSE + OAuth RFC 8693/9396) and establishes adapter complexity as an explicit falsification criterion (Section 6, Criterion C4). |
| **Gap 7** *(Plate 4, Q6; Plate 5, Q5)* | **Unilateral vs. Mutual Receipt Asymmetry:** An outbound log signed only by the user/agent carries strictly weaker evidentiary authority than a receipt co-signed by the counterparty. | **Architecturally Resolved (Evidentiary Tiering)** | `SDC-CRA` enforces explicit **Receipt Provenance Tiering** inside Chamber II: *(Tier A)* Unilateral Self/Agent-Signed Logs (proves personal intent/timeline continuity); *(Tier B)* Peer-Attested / Open-Repository Proofs (e.g., signed commits, peer reviews, collaborative workflows); *(Tier C)* Mutually Co-Signed Counterparty Receipts (highest bilateral evidentiary weight). Verifiers never confuse Tier A logs with Tier C attestations. |
| **Gap 8** *(Cross-Study Audit vs. `OG-022` Red-Team `R1–R3`)* | **Pairwise Unlinkability vs. Sybil/Lineage-Dampening Tension:** Strict Chamber IV pairwise unlinkability ($I_4$) prevents passive cross-site tracking, yet external public-goods or reciprocity layers require provenance-lineage dampening to resist Sybil rings (where unbounded AI-on-AI collapsed to 95.0% attacker capture in `OG-022` `R1–R3`, and removing human-anchor audits tripled capture; Douceur, 2002; Soros, 1987; Calvano et al., 2020; Shumailov et al., 2024). | **Open Cryptographic / Interface Frontier (Joint Field Test `F3`)** | `SDC-CRA` preserves default pairwise unlinkability globally—never weakening $I_4$—while specifying an **optional, opt-in, window-scoped anonymous nullifier or blind rate-limiting credential interface** (e.g., BBS+ domain-scoped pseudonyms) strictly when a user voluntarily enters a Sybil-sensitive commons window. Formally paired with companion study `OG-022` under **Joint Field Test F3** to test whether scoped nullifiers bound Sybil capture without reintroducing cross-window correlation, while reinforcing $I_5$'s human-anchored agentic authority mandate against recursive AI-on-AI failure. |

### 3.1 Technical Figure 2 — Human→Agent Delegation State-Transition, Intent-to-Scope Gate & Instant-Halt Protocol

> **Category 2 — Technical Figure (Structural/Conceptual Specification; Non-Empirical):** Formal state-transition specification for Continuity-Anchored Agentic Delegation, explicitly modeling the Gap 5 HCI Intent-to-Scope Gate, RFC 9396/8693 downscoping, prompt-injection containment, instant human halt authority, and Gap 7 tiered receipt return.

```mermaid
stateDiagram-v2
    [*] --> CompartmentSelected: Human selects isolated SDC Compartment
    CompartmentSelected --> IntentCompilation: Natural-language task compiled to RFC 9396 JSON bounds
    IntentCompilation --> HumanConfirmationGate: HCI Gate (Gap 5) displays cap, allowlist, TTL
    HumanConfirmationGate --> RejectedByHuman: Scope too broad or unclear
    RejectedByHuman --> [*]

    HumanConfirmationGate --> TokenIssued: Approved -> RFC 8693 Token Exchange (subject + actor -> act claim)
    TokenIssued --> ActiveExecution: Agent executes within short TTL & strict scope

    ActiveExecution --> SubDelegationCheck: Needs specialist Sub-Agent B?
    SubDelegationCheck --> ActiveExecution: Downscoped sub-token minted (strict subset of scope & TTL)

    ActiveExecution --> OutOfScopeBlocked: Prompt injection attempts action outside RAR JSON bounds
    OutOfScopeBlocked --> HaltAndAudit: Downstream API rejects cryptographically; alert sent to Human

    ActiveExecution --> HumanHalt: Human triggers Instant Halt Switch
    HumanHalt --> RevokedState: Short-lived token invalidated; Root & other compartments untouched

    ActiveExecution --> TaskCompleted: Action completes within bounds
    TaskCompleted --> ReceiptTiering: Receipt returned to Chamber II (Gap 7)
    ReceiptTiering --> MutualReceiptTierC: Counterparty co-signs VC 2.0 / ACDC receipt
    ReceiptTiering --> UnilateralLogTierA: Counterparty refuses -> User/Agent signs Tier A log
    MutualReceiptTierC --> TokenExpired: TTL closes automatically
    UnilateralLogTierA --> TokenExpired: TTL closes automatically
    HaltAndAudit --> RevokedState
    RevokedState --> [*]
    TokenExpired --> [*]
```

---

## 4. Formal Rebuttals & Explicit Concession Boundaries for All 5 Steelmanned Objections

Under symmetrical methodological scrutiny, each steelmanned objection is answered with three explicit parts: its strongest force, SDC's architectural response, and the **non-negotiable concession** where SDC refuses to overclaim.

### Objection 1: Centralization Gravity (The Moxie Marlinspike Critique, Jan 7, 2022)
- **Steelmanned Force:** Ordinary users do not want to run servers, and open protocols evolve slower than centralized services. Even decentralized systems rapidly reconcentrate around dominant convenience intermediaries (mailbox oligopolies, Web3 RPC gateways, Bluesky's default PDS/Relay). Therefore, SDC will simply recreate corporate wallet gatekeepers.
- **Architectural Rebuttal:** `SDC-CRA` never assumes end-user self-hosting. Borrowing Kleppmann et al.'s (2024) *credible exit* principle and KERI's cryptographic separation of key authority from witness/storage infrastructure, SDC treats storage hosts and relays as **verifiably untrusted, replaceable service vendors**. A user may hire a commercial provider for 99.99% uptime and UX polish without granting that provider signing authority over the root or custody over unencrypted compartments. Market concentration in convenience hosting ceases to equal captivity when switching costs collapse to exporting encrypted state and rotating a service pointer.
- **Explicit Concession:** If a handful of mobile operating-system vendors (e.g., Apple/Google) restrict hardware secure-enclave access or app-store distribution of independent SDC continuity clients, OS-level gatekeeping can still recreate a wallet oligopoly—requiring open browser/OS standards or regulatory interoperability outside SDC's purely architectural control.

### Objection 2: Key Recovery vs. Sovereignty Paradox (Whitten & Tygar, 1999; Sedlmeir et al., 2021)
- **Steelmanned Force:** Cryptographic self-custody imposes an irreconcilable dilemma: strict user-only keys cause catastrophic, irreversible identity loss on normal human error, whereas adding cloud or social guardians reintroduces surveillance, collusion, or coercion.
- **Architectural Rebuttal:** `SDC-CRA` dissolves the false binary between "zero-trust isolation" and "single-corporate custody" through **Graded Pluralistic Human Recovery** (Gap 2). Separating daily hardware-backed signing keys (passkeys/enclaves) from KERI-style pre-rotation commitments eliminates everyday exposure to raw seed phrases, while user-selected heterogeneous $m$-of-$n$ recovery thresholds ensure no single institution, cloud host, or social contact can unilaterally hijack or deanonymize the root.
- **Explicit Concession:** SDC explicitly concedes that **absolute zero-trust sovereignty is unattainable for general human populations**. Graded pluralistic recovery introduces bounded residual trust across the chosen recovery quorum and non-trivial UX friction during initial recovery setup—trade-offs that must be governed transparently rather than denied.

### Objection 3: Economic Unraveling & The Permanent Panopticon (Milgrom, 1981; Peppet, 2011)
- **Steelmanned Force:** Even if verifiable participation is formally "optional," Milgrom's unraveling theorem and Peppet's *personal prospectus* analysis prove that rational markets punish silence. Employers, lenders, insurers, and states will coerce applicants into revealing their full, uncompartmentalized continuity archives—turning SDC into the cleanest voluntary social-credit engine ever designed.
- **Architectural Rebuttal:** `SDC-CRA` embeds **Contextual Compartmentalization and the Right to Discontinuity** (Chamber IV) as a mandatory architectural firewall: pairwise sub-identifiers, BBS randomized unlinkable proofs (`bbs-2023`), default proof expiration, and **deniable non-existence** (preventing mathematical proof that no other compartments exist). This breaks passive tracking and removes cryptographic enforceability from "prove you showed me everything" demands.
- **Explicit Concession:** Cryptography **cannot defeat active institutional or physical coercion** (e.g., a border officer or dominant employer demanding live device inspection or penalizing sparse histories regardless of deniability), nor can it delete copies already cached by hostile verifiers (mirroring GDPR Article 17(2)'s limits). Companion research in *Project Reciprocity* (`OG-022`, citing Creemers, 2018; Zuboff, 2019) independently corroborates this exact boundary: preventing full-disclosure unraveling in essential life domains strictly requires **parallel statutory anti-coercion law**, **artifact-only (never person-level) external evaluation**, and enforcement of the non-compensable Dignity Firewall.

### Objection 4: The Incumbent Verifier & Receipt-Refusal Wall (Liu et al., 2021; Fenollosa)
- **Steelmanned Force:** SDC's own email genesis demonstrates that incumbents control the receiving gate. Dominant platforms profit from lock-in and have zero economic incentive to co-sign portable participation receipts or accept external SDC authorizations.
- **Architectural Rebuttal:** SDC avoids dependence on legacy social-media cooperation by targeting the **unilateral and agentic adoption wedge** (Gap 1). Independent creators, researchers, and engineers can sign Tier A/Tier B authorship and peer-attested work immediately; meanwhile, the fragmented AI-agent ecosystem faces urgent fraud and liability exposure that creates direct pull for cryptographically bounded RFC 8693/9396 delegation tokens anchored to persistent human accountability.
- **Explicit Concession:** Within entrenched consumer social monopolies and closed financial networks, Tier C mutually co-signed portability will remain absent unless driven by statutory data-portability mandates, adversarial interoperability (Doctorow, 2019), or long-term competitive displacement.

### Objection 5: The Standards Graveyard & Scope-Creep Critique (W3C DID 1.0, 2022; Solid)
- **Steelmanned Force:** Browser vendors formally objected to W3C DID 1.0 over method fragmentation, and Solid struggled for a decade against developer friction. Attempting to unify continuity, verifiable participation, compartmentalization, and AI delegation risks becoming an unbuildable architectural manifesto.
- **Architectural Rebuttal:** The locked Gate `G3` **Compositional Pivot** directly answers this critique: `SDC-CRA` refuses to create a new wire protocol, instead specifying slim behavioral invariants and interface boundaries across already-standardizing primitives (W3C VC 2.0's May 2025 identifier-agnostic model, KERI pre-rotation, and IETF OAuth RFC 8693/9396).
- **Explicit Concession:** If the compositional adapter seams (Gap 6) accumulate excessive cryptographic or developer-tooling overhead—or if mainstream OAuth/OIDC ecosystems standardize proprietary platform-custodied agent delegation before open continuity adapters mature—`SDC-CRA` could still stall at the developer adoption wall (explicitly tracked in Falsification Criteria C4 and C5).

### 4.1 Technical Figure 3 — Cryptographic Guarantee vs. Socio-Legal Transfer-Boundary Threat Surface

> **Category 2 — Technical Figure (Structural/Conceptual Specification; Non-Empirical):** Maps six adversarial threat vectors across SDC's dual defensive perimeter, clearly separating threats neutralized mathematically inside the Cryptographic Boundary from external threats requiring Socio-Legal and Dignity Firewalls.

```mermaid
flowchart LR
    subgraph THREATS["Adversarial & Systemic Threat Vectors"]
        V1["1. Passive Cross-Site Tracking"]
        V2["2. Active Signing-Key Compromise"]
        V3["3. Prompt-Injected Out-of-Scope Agent"]
        V4["4. Prompt-Injected In-Scope Misuse (Gap 5)"]
        V5["5. Economic Unraveling & Institutional Coercion"]
        V6["6. Hostile Verifier Cached Historical Copies"]
    end

    subgraph CRYPTO["Inner Perimeter: Cryptographic & Protocol Boundary"]
        C1["Pairwise Contexts + BBS Unlinkable Proofs"]
        C2["KERI Pre-Rotation + Graded Threshold Recovery"]
        C3["RFC 8693/9396 Bounds + Instant Halt"]
        C4["Deniable Non-Existence + Default Proof Expiry"]
    end

    subgraph HARD["Explicit Hard Transfer Boundary (Cryptography Stops Here)"]
        H1["Cannot verify ambiguous human intent alone"]
        H2["Cannot block legal/economic coercion alone"]
        H3["Cannot erase offline third-party copies"]
    end

    subgraph SOCIO["Outer Perimeter: HCI, Socio-Legal & IERC Dignity Firewall"]
        L1["Human-Legible Consent Gate & Appeal Channel"]
        L2["Anti-Unraveling Law & Right to Silence/Refusal"]
        L3["Minimal Initial Exposure + Statutory Erasure Duties"]
    end

    V1 --> C1
    V2 --> C2
    V3 --> C3
    V4 --> H1 --> L1
    V5 --> C4 --> H2 --> L2
    V6 --> C4 --> H3 --> L3
```

### 4.2 Explicit Transfer-Boundary Matrix (Where `SDC-CRA` Applies vs. Where It Does Not)
Peer review rightly penalizes conceptual frameworks that claim universal applicability. The table below locks `SDC-CRA`'s formal transfer boundaries across deployment regimes:

| Deployment Domain / Regime | `SDC-CRA` Transfer Validity | Governing Boundary Condition |
|---|---|---|
| **Independent Authorship, Open-Source & Research Provenance** | **High Fit** | Unilateral (Tier A) and peer-attested (Tier B) continuity work immediately without legacy incumbent permission. |
| **Multi-Vendor Consumer & Enterprise AI-Agent Delegation** | **High Fit (Primary Wedge)** | Fragmented agent ecosystems actively need RFC 8693/9396 bounded execution and human accountability chains; requires empirical validation of Gap 5 (HCI consent) and Gap 6 (adapter ergonomics). |
| **Civic, Professional & Voluntary Community Participation** | **Conditional Fit** | Requires explicit enforcement of Invariant $I_6$ (no penalty for silence or sparse history) and accessible recovery defaults. |
| **Statutory National Identity / Border & Tax Enforcement** | **Partial / Subordinate Transfer** | State legal authority overrides purely grassroots roots (as illustrated by EU eIDAS 2.0 / Reg. (EU) 2024/1183); SDC's role here is strictly limiting correlation and preserving selective disclosure—not replacing statutory legal identity. |
| **High-Coercion / Authoritarian Jurisdictions (Physical Device Seizure)** | **Non-Transferable Alone** | Cryptographic compartmentalization and deniability raise surveillance cost but cannot protect against physical coercion, rubber-hose extraction, or legal compulsion; outside purely architectural guarantees. |
| **Retroactive Deletion of Publicly Cached / Scraped Media** | **Explicitly Out of Scope** | No cryptographic architecture can erase offline third-party copies; bounded strictly to forward unlinkability, live revocation, expiration, and statutory notice duties (GDPR Art. 17(2)). |
| **Economic Valuation, Compute Redistribution & Public-Goods Pricing** | **Explicitly Out of Scope (Upward One-Way Interface Only)** | `SDC-CRA` is a standalone identity, provenance, and agent-delegation substrate—not an economic valuation or redistribution engine. Any upward interface to dynamic valuation or compute-commons architectures (such as companion `PR-001`/`PR-OV`, `OG-022`) operates strictly via opt-in, artifact-scoped one-way pointers ($I_3$) and optional window-scoped nullifiers (Gap 8 / Joint Field Test `F3`), keeping economic theory cleanly outside SDC's core. |

---

## 5. Ethical Grounding & Non-Compensable Constraint Verification

Consistent with the **IERC Ethical Voice Charter (v0.7.2)** (`KNOWLEDGE/ierc-ethical-voice/ETHICAL-VOICE-CHARTER-v0.7.2.md`), this defense applies **symmetrical methodological scrutiny**: centralized, decentralized, and hybrid architectures are evaluated under identical evidence standards without ideological favoritism or technological determinism. Two non-compensable Tier-1 constraints govern any endorsement or future adoption of `SDC-CRA`:

1. **Tier-1 Human Dignity Constraint:** Every human being possesses intrinsic worth independent of intellectual, economic, social, or productive capability, and may never be reduced to economic, behavioral, or computational variables. Consequently, any deployment of SDC that turns accumulated verifiable participation into a mandatory threshold for essential livelihood, healthcare, housing, or civic standing—penalizing silence, offline life, or fresh starts—constitutes an **automatic Tier-1 Dignity Violation** and is formally excluded from SDC's legitimate scope.
2. **Tier-1 Human Safety & Agency-Anchor Protections:** Under Five-Tier Risk-vs-Harm Governance, SDC formally blocks unmitigated severe harms (irreversible loss of livelihood via raw-key cliffs; involuntary lifelong deanonymization of vulnerable persons) and mandates verifiable reversibility and human halt authority across all delegated AI workflows. Informed consent must climb the full operational ladder (*Formal → Informed → Uncoerced → Practically exercisable refusal and exit*), preserving a named human-accountable **Right to Contest** whenever automated cryptographic proofs inform consequential institutional decisions.

---

## 6. Analytical Falsification & Non-Lab Disconfirmation Protocol

To maintain Registered-Report rigor within a strictly non-lab Systems/Conceptual Inquiry Mode, `SDC-CRA` specifies **six explicit disconfirmation criteria**. Any future analytical proof, standards outcome, or external empirical finding satisfying one or more of the following would falsify or require major structural abandonment of SDC's core thesis:

- **C1 — Redundancy Disconfirmation (Comparative):** Demonstration that a single existing deployed architecture (e.g., an extension of KERI, W3C VC 2.0, or AT Protocol) natively achieves observed scores $\ge 2$ across all nine dimensions (D1–D9)—specifically closing both **D7 (Compartmentalization/Discontinuity)** and **D8 (Consumer AI-Agent Delegation)**—without requiring SDC's compositional orchestration layer.
- **C2 — Recovery-Custody Impossibility (Formal/Empirical):** Formal proof or large-scale external HCI evidence demonstrating that *no* heterogeneous threshold recovery architecture can simultaneously keep non-technical human key-loss rates acceptably low and prevent reconcentration into a $\le 3$-vendor custodial oligopoly.
- **C3 — Unraveling Dominance & Unlinkability–Sybil Failure (Socio-Economic / Cryptographic):** Empirical evidence from credentialed markets (such as EU eIDAS 2.0 / EUDI Wallet rollouts) demonstrating that even with pairwise unlinkability and deniable non-existence, institutional gatekeepers routinely defeat compartmentalization via compulsory full-archive disclosure, proving SDC's Dignity Firewall socially unenforceable—or failure of **Joint Field Test F3** (`OG-021 ↔ OG-022`) to reconcile pairwise unlinkability ($I_4$) with window-scoped Sybil resistance via blind nullifiers without recreating cross-context tracking.
- **C4 — Adapter Friction Collapse (Engineering/Standards):** External interoperability audits showing that composing KERI-class pre-rotation, W3C VC 2.0 selective proofs, and OAuth RFC 8693/9396 delegation introduces latency, key-state synchronization, or developer-ergonomics costs comparable to Solid's RDF bottleneck (F5), preventing viable mainstream adoption.
- **C5 — Agentic Wedge Closure (Market/Protocol):** Standardization and lock-in of major AI-agent delegation protocols (e.g., enterprise OAuth/OIDC agent profiles) exclusively around federated corporate/OS identity roots that cryptographically or contractually reject self-certifying user-owned anchors—closing Gap 1's unilateral/agentic adoption wedge.
- **C6 — Intent-to-Scope Failure (HCI Security):** External security evaluations demonstrating that human users cannot reliably inspect or verify structured RFC 9396 authorization bounds in everyday agentic tasks (confirming a modern *"Why Johnny Still Can't Scope"* analog to Whitten & Tygar, 1999), rendering cryptographic downscoping ineffective against in-scope prompt-injection harms (Gap 5).

---

## 7. Complete Verified Reference List

- Allen, C. (2016). *The Path to Self-Sovereign Identity*.
- Brock, A., & Harris-Braun, E. *Holochain Agent-Centric Architecture* (Holochain Foundation specifications & architectural papers).
- C2PA (2024). *Coalition for Content Provenance and Authenticity Specification v2.0*.
- Calvano, E., Calzolari, G., Denicolò, V., & Pastorello, S. (2020). Artificial Intelligence, Algorithmic Pricing, and Collusion. *American Economic Review*, 110(10), 3267–3297.
- Cameron, K. (2005). *The Laws of Identity*.
- Çelik, T., & Parecki, A. *IndieWeb, POSSE, RelMeAuth, and IndieAuth Specifications*.
- Chan, A., Ezell, C., Kaufmann, M., Wei, K., & Hammond, L. (June 2024). *Visibility into AI Agents*. Centre for the Governance of AI (GovAI).
- Creemers, R. (2018). China's Social Credit System: An Evolving Practice of Control. *SSRN*.
- Degen & Teubner (2024). *eIDAS 2.0 / EUDI Wallet Ecosystem Governance Analysis* (orchestration tensions; alongside civil-society critiques by EDRi and epicenter.works).
- Doctorow, C. (2019). *Adversarial Interoperability*. Electronic Frontier Foundation (EFF).
- Doctorow, C. (2022–2023). *Enshittification* (Platform Decay Thesis).
- Douceur, J. R. (2002). The Sybil Attack. *International Workshop on Peer-to-Peer Systems (IPTPS '02)*.
- European Union (2016 / enforced May 25, 2018). *Regulation (EU) 2016/679 (General Data Protection Regulation — GDPR), Article 17 (Right to Erasure)*; building on CJEU *Google Spain v. AEPD and Mario Costeja González* (May 2014).
- European Union (2024). *Regulation (EU) 2024/1183* (eIDAS 2.0 / European Digital Identity Wallet Framework).
- Fenollosa, C. *After self-hosting my email for twenty-three years I have thrown in the towel. The oligopoly has won.*
- Gneezy, U., & Rustichini, A. (2000). A Fine Is a Price. *Journal of Legal Studies*, 29(1), 1–17.
- Grossman, S. J. (1981). The Informational Role of Warranties and Private Disclosure about Product Quality. *Journal of Law and Economics*, 24(3), 461–483 (disclosure unraveling result; alongside Grossman & Hart, 1980).
- IETF Specifications: SMTP (**RFC 5321**), DKIM (**RFC 6376**), SPF (**RFC 7208**), DMARC (**RFC 7489**; superseded by **RFC 9989**, May 2026), OpenPGP (**RFC 4880**; modernized by **RFC 9580**, July 2024), OAuth 2.0 Token Exchange (**RFC 8693**), OAuth 2.0 Rich Authorization Requests (**RFC 9396**), IETF **SD-JWT**.
- Kleppmann, M., et al. (2024). *Bluesky and the AT Protocol: Usable Decentralized Social Media*. ACM CoNEXT (December 2024).
- Lanier, J. (2013). *Who Owns the Future?*
- Liu, E., Akiwate, G., Savage, S., & Voelker, G. M. (2021). *Who's Got Your Mail? Characterizing Mail Service Provider Usage*. ACM Internet Measurement Conference (IMC '21).
- Marlinspike, M. (January 7, 2022). *My first impressions of web3*.
- Mauss, M. (1925 / 2016). *The Gift*.
- Mayer-Schönberger, V. (2009). *Delete: The Virtue of Forgetting in the Digital Age*.
- Milgrom, P. (1981). *Good News and Bad News: Representation Theorems and Applications*.
- Nissenbaum, H. (2004 / 2010). *Privacy in Context: Technology, Policy, and the Integrity of Social Life*.
- Nostr Protocol Specifications (NIP-01, NIP-04, NIP-44).
- Peppet, S. (2011). Unraveling Privacy: The Personal Prospectus and the Threat of a Full-Disclosure Future. *Northwestern University Law Review*.
- Polanyi, K. (1944). *The Great Transformation*.
- Sambra, A. V., Berners-Lee, T., et al. (2016). *Solid: Social Linked Data* (MIT CSAIL & QCRI).
- Searls, D. (2012). *The Intention Economy: When Customers Take Charge* (ProjectVRM).
- Sedlmeir, J., Smethurst, R., Rieger, A., & Fridgen, G. (2021). Digital Identities and Verifiable Credentials. *Business & Information Systems Engineering*, 63(5), 603–613.
- Shumailov, I., Shumaylov, Z., Zhao, Y., Papernot, N., Anderson, R., & Gal, Y. (2024). AI models collapse when trained on recursively generated data. *Nature*, 631, 755–759.
- Smith, S. M. (2019–present). *Key Event Receipt Infrastructure (KERI)* and *Authentic Chained Data Container (ACDC)* (IETF drafts / ToIP / GLEIF vLEI).
- Soros, G. (1987). *The Alchemy of Finance*.
- South, T., Marro, S., Hardjono, T., Mahari, R., Whitney, C., Chan, A., & Pentland, A. (January 2025). *Authenticated Delegation and Authorized AI Agents*.
- Titmuss, R. M. (1970). *The Gift Relationship: From Human Blood to Social Policy*.
- W3C Recommendations: *ActivityPub* (January 2018); *Decentralized Identifiers (DIDs) v1.0* (July 2022, with Formal Objections from Google, Mozilla, and Apple); *Verifiable Credentials Data Model v2.0* (May 2025) & *Data Integrity BBS Cryptosuite (`bbs-2023`)*.
- Weyl, E. G., Ohlhaver, P., & Buterin, V. (2022). *Decentralized Society: Finding Web3's Soul*.
- Whitten, A., & Tygar, J. D. (1999). *Why Johnny Can't Encrypt: A Usability Evaluation of PGP 5.0*. USENIX Security Symposium.
- Zuboff, S. (2019). *The Age of Surveillance Capitalism*.
