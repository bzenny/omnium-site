> **Epistemic Status:** *Stage 4 Practitioner Field Guide (`Working Edition` — Comparative Reference & Compositional Selection Map). Prior-art scores reflect documented specifications and observed operational literature; Sovereign Digital Continuity (SDC) targets remain unverified conceptual specifications.*

# Sovereign Digital Continuity: Prior-Art Failure-Mode Field Guide & Compositional Selection Map

*A concise architectural reference for protocol designers, AI-agent infrastructure engineers, and standards contributors evaluating decentralized identity systems and composing continuity-first architectures.*

---

![Visual Concept Plate 3: The Prior-Art Failure-Mode Topography — cartographic contour map depicting Key-Management Cliff, Host and Domain Tether, and Issuer and Standards Capture hazard basins below a visibly dashed, provisional SDC Design Horizon (Unverified)](./assets/sdc-plate-3-failure-mode-topography.jpg)

*Visual Concept Plate 3 (Category 1 — Conceptual): The Prior-Art Failure-Mode Topography — recurring structural failure basins observed across prior decentralized identity waves, framing the unverified design horizon Sovereign Digital Continuity seeks to navigate. Conceptual map; not an empirical scatter plot.*

![Visual Concept Plate 4: The Compositional SDC Stack — architectural elevation showing Modular Open Primitives piers supporting the unifying SDC Compositional Layer deck, rising via Bounded Agent Delegation valves to detachable Interchangeable Platforms and AI pavilions](./assets/sdc-plate-4-compositional-sdc-stack.jpg)

*Visual Concept Plate 4 (Category 1 — Conceptual · Operational): The Compositional SDC Stack — illustrating how human-centered continuity, compartmentalization, and bounded AI-agent delegation compose over modular open primitives rather than introducing a monolithic wire protocol.*

---

## 1. Why Previous Sovereignty Waves Stalled: Seven Recurring Failure Patterns

Over three decades of decentralized identity and data-ownership work, capable systems rarely failed because of flawed math. They stalled because solving one constraint repeatedly pulled them into an adjacent structural trap. Before designing or selecting components for a user-controlled architecture, audit every candidate against these seven documented failure patterns:

| # | Failure Pattern | Representative Systems | Core Mechanism of Breakdown | Architectural Lesson |
|---|---|---|---|---|
| **1** | **The Usability & Deliverability Wall** | Self-Hosted Email (SMTP RFC 5321, SPF RFC 7208, DKIM RFC 6376, DMARC RFC 7489/9989) & OpenPGP (RFC 4880/9580) | Human key management fails under everyday HCI constraints (*Why Johnny Can't Encrypt*, Whitten & Tygar, 1999), while incumbent mail providers enforce opaque IP-reputation filtering that silently drops compliant independent servers (Liu et al., ACM IMC 2021; Fenollosa). | Open protocols still centralize when human error carries a permanent "death penalty" or when dominant receivers control deliverability. |
| **2** | **The Key-Management Cliff** | Nostr (NIP-01, `npub`/`nsec`) | Binding identity directly to a raw cryptographic keypair without native protocol-level rotation turns any key leak or device loss into permanent identity death and social-graph orphaning. | Raw cryptographic keys are disposable signing instruments, never durable human identities. |
| **3** | **The Host & Domain Tether** | ActivityPub (W3C Rec. 2018) & IndieWeb (POSSE, IndieAuth) | Anchoring identity to server URLs or DNS domains ties long-term existence to instance administrators, fragile host redirects, domain renewals, or heavy personal sysadmin labor as external silos break syndication APIs. | Domains and server handles are convenient human aliases, never sovereign roots of continuity. |
| **4** | **The Standards Schism & Issuer Centralization** | W3C DID Core 1.0 (2022), SSI (Allen, 2016), EU eIDAS 2.0 / EUDI Wallet (Reg. (EU) 2024/1183) | Standardizing syntax without interoperable methods provoked formal browser-vendor objections (Google, Mozilla, Apple on DID 1.0); making wallets recoverable reintroduces custodians (Sedlmeir et al., 2021); high-value credentials remain anchored in centralized state/corporate issuers (risking state-monopolized digital ID under eIDAS 2.0). | Avoid ledger/method proliferation; plan explicitly against recapture by state or corporate credential monopolies. |
| **5** | **Developer Friction & Distributed Query Bottlenecks** | Solid Pods (Sambra, Berners-Lee et al., 2016) & Holochain (Brock & Harris-Braun) | Heavy Semantic Web/RDF modeling and slow cross-pod client queries stall developer adoption (Solid); sharded DHT peer-availability churn, Sybil pressures, and partition-forking complexity complicate bootstrapping (Holochain). | Elegant decentralized storage fails if developer ergonomics and baseline availability cannot rival familiar web stacks. |
| **6** | **Infrastructure Recentralization Under Pragmatic UX** | AT Protocol / Bluesky (Kleppmann et al., ACM CoNEXT 2024) | Layered service separation (PDS / Relay / AppView) achieves genuine *credible exit* and mainstream UX, yet economic gravity still concentrates most users onto default corporate-operated relays and directories, while public-social scoping leaves privacy compartmentalization and AI delegation unaddressed. | Usable decentralization requires layered service separation—plus deliberate resistance to directory/relay recapture and scope beyond public microblogging. |
| **7** | **Cryptographic Rigor Without Everyday Utility** | KERI & ACDC (Smith, 2019–present; GLEIF vLEI) | Ledger-less self-certifying identifiers with cryptographic pre-rotation and witness receipts solve active-key compromise rigorously, yet remain complex enterprise/organizational infrastructure lacking a consumer utility fabric and socio-contextual forgetting boundaries. | Do not reinvent key-event cryptography when pre-rotation already works; compose human-centered utility and privacy layers *above* it. |

---

## 2. Transparent Capability Scoring Matrix (Observed Prior Art vs. Proposed SDC Targets)

### Scoring Rubric (0–3 Scale)
- **0 — Absent / Structurally Incompatible:** Missing or contradicted by core architecture.
- **1 — Fragile / Partial:** Requires brittle workarounds, expert sysadmin maintenance, or creates severe secondary failure modes.
- **2 — Substantive with Known Trade-Offs:** Supported and demonstrated within documented scope, usability, or centralization boundaries.
- **3 — Strong / Native:** Resiliently realized at the protocol and operational layer without structural contradiction.

> **Observed vs. Proposed Boundary:** Columns 1–9 score **observed, documented capabilities** of existing implementations (maximum = 27). The rightmost column specifies **SDC's Proposed Compositional Target Profile `[PROPOSED — UNVERIFIED]`**—clearly marking open feasibility constraints rather than claiming empirical performance.

| Evaluation Dimension | Email / PGP | W3C DID/VC | Solid Pods | KERI / ACDC | Holochain | IndieWeb | AT Protocol | Nostr | ActivityPub | **SDC Compositional Target `[PROPOSED — UNVERIFIED]`** |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| **D1. Root Sovereignty** | 1 | 2 | 2 | 3 | 3 | 2 | 2 | 3 | 1 | **Target: 3 `[U]`** *(self-certifying root; zero corporate/state custody)* |
| **D2. Key Rotation & Recovery** | 1 | 1 | 1 | 3 | 1 | 2 | 2 | 0 | 1 | **Target: 2–3 `[U]`** *(pre-rotation + graded pluralistic human recovery)* |
| **D3. DNS / Host Decoupling** | 0 | 2 | 1 | 3 | 3 | 0 | 2 | 3 | 0 | **Target: 3 `[U]`** *(DNS/handles strictly optional aliases)* |
| **D4. Verifiable Participation** | 1 | 2 | 2 | 3 | 2 | 1 | 2 | 2 | 1 | **Target: 3 `[U]`** *(portable proofs; open friction: counterparty co-signing)* |
| **D5. Value-Agnosticism** | 3 | 2 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | **Target: 3 `[U]`** *(non-financialized; zero mandatory tokens)* |
| **D6. Exercised Utility / Exit** | 1 | 1 | 2 | 1 | 1 | 2 | 3 | 2 | 1 | **Target: 3 `[U]`** *(unilateral/agentic wedge; open friction: incumbent adoption)* |
| **D7. Compartmentalization & Discontinuity** | 1 | 2 | 2 | 2 | 1 | 1 | 0 | 1 | 1 | **Target: 3 `[U]`** *(pairwise unlinkability + expiry; cannot erase cached hostile copies)* |
| **D8. AI-Agent Delegation Readiness** | 0 | 1 | 1 | 2 | 1 | 0 | 1 | 0 | 0 | **Target: 3 `[U]`** *(scoped, revocable human→agent chains; open HCI/adapter seam)* |
| **D9. Everyday Usability & Viability** | 1 | 1 | 1 | 1 | 1 | 1 | 3 | 2 | 2 | **Target: 2–3 `[U]`** *(unverified until real-world UX validation)* |
| **Observed Total (Max 27)** | **9** | **14** | **15** | **21** | **16** | **12** | **18** | **16** | **10** | **Not Scored (Unverified Conceptual Target)** |

**Diagnostic Takeaway:** Two dimensions represent field-wide blind spots across *all* nine existing systems: **D8 (AI-Agent Delegation Readiness)**—where no consumer-ready sovereign anchor exists—and **D7 (Compartmentalization & Right to Discontinuity)**—where no system systematically bounds continuity against economic unraveling (Milgrom, 1981; Peppet, 2011) and coercive lifetime dossiers.

---

## 3. The Compositional Selection Map: Building Without Reinventing Wire Protocols

Sovereign Digital Continuity rejects building a tenth competing monolithic identity protocol. Instead, practitioners can map **existing modular primitives** to the lower technical strata while applying **SDC's Compositional Reference Interface** to close the missing human-agency, privacy, and agentic-delegation gaps:

| Architectural Layer | Recommended Modular Open Primitive(s) | What the Existing Primitive Solves | Missing Interface Supplied by SDC Compositional Standard |
|---|---|---|---|
| **1. Persistent Continuity Root** | **KERI** (Self-Certifying Identifiers, Key Event Logs, Cryptographic Pre-Rotation, Witness Receipts) | Ledger-less root sovereignty and survival of active signing-key compromise without DNS or blockchain lock-in. | **Graded Pluralistic Human Recovery** separating everyday hardware-bound signing keys from user-chosen threshold recovery channels (avoiding both raw-key cliffs and single-cloud custody). |
| **2. Verifiable Participation & Selective Proofs** | **W3C VC Data Model v2.0** (May 2025) + **Data Integrity BBS Cryptosuite (`bbs-2023`)** / **ACDC** DAG chains *(or carefully scoped IETF **SD-JWT**)* | Portable, standard, identifier-agnostic verifiable attestations with randomized unlinkable selective disclosure and chained custody proofs. | **Value-Agnostic Participation Return Loop** (capturing non-financialized receipts from work, authorship, and agent runs) + **Default Proof Expiration** honoring Mayer-Schönberger's virtue of forgetting. |
| **3. Contextual Privacy & Anti-Coercion** | **Pairwise Scoped Identifiers** + Blinded Derived Proofs | Prevents passive cross-site tracking and database correlation across unrelated services. | **Deniable Non-Existence** (no public index proving completeness of compartments) + explicit **Socio-Legal & Dignity Firewalls** distinguishing forward unlinkability from cached hostile copies and resisting economic unraveling. |
| **4. Bounded AI-Agent Delegation** | **OAuth 2.0 Token Exchange (RFC 8693)** (`subject_token`, `actor_token`, `act` claim, downscoping) + **Rich Authorization Requests / RAR (RFC 9396)** (JSON `authorization_details`) | Mainstream web-compatible runtime scoping, multi-hop downscoping, short-lived execution tokens, and structured intent authorization. | **Continuity-Anchored Authority Root**: placing the human continuity entity *above* interchangeable AI model vendors so users hire, bound, audit, switch, and instantly halt agents while keeping accumulated memory and receipts. |
| **5. Media & Artifact Lineage** *(Complementary)* | **C2PA v2.0** (2024) | Cryptographic manifest binding media artifacts to originating camera/model and edit history. | **Agency-to-Artifact Bridge**: connecting C2PA's *"how was this file made?"* to SDC's *"which persistent human principal authorized the agent or workflow behind it?"* |
| **6. Usable Service & Exit Topology** | **AT Protocol Service Separation Pattern** (decoupled personal data hosting, relays/indexers, and client views) | Demonstrates *credible exit* and consumer-grade latency without requiring end users to act as 24/7 server administrators. | **Portable Custody Without Public-Only Exposure**: extending credible-exit service separation from public microblogging to private, compartmentalized personal archives and multi-vendor agent workflows. |
| **7. Upward Commons & Valuation Seam** *(Optional Companion Interface)* | **W3C VC 2.0 / BBS+ Domain-Scoped Pseudonyms** / Blind Rate-Limiting Credentials | Allows a user opting into a Sybil-sensitive external commons or evaluation window to prove bounded uniqueness without exposing a global root ID. | **Strict One-Way Non-Write Firewall & Unscored Zones**: keeps pairwise unlinkability ON by default, emits only opt-in artifact pointers upward (never letting economic scores write downward into continuity/provenance), and leaves economic valuation strictly outside SDC's core (Joint Field Test `F3` with companion *Project Reciprocity*, `OG-022`). |

---

## 4. Five-Question Practitioner Audit Before Building

Before committing to any decentralized identity, personal-data, or AI-agent authorization architecture, run these five rapid structural checks:

1. **Key-Loss Survival Check:** *If a non-technical user drops their phone into a lake tomorrow, do they lose their continuity forever—or did your recovery workaround silently hand custody back to one cloud corporation?*
2. **Host-Exit Check:** *If the hosting provider, domain registrar, or AI model vendor triples prices or bans the user next week, can the user detach cleanly while keeping their unbroken identifier, history, and external authorizations?*
3. **Prompt-Injection Blast-Radius Check:** *If an autonomous agent acting for the user is hijacked mid-task, do cryptographic downscoping bounds (RFC 8693 / RFC 9396) mathematically block out-of-scope damage—and can the human halt it in seconds?*
4. **Unraveling & Silence Check:** *Does your design accidentally make it easy for an employer, lender, or state gatekeeper to demand a user's complete lifetime archive—and can a person live silently or retire a compartment without cryptographic betrayal?*
5. **Adoption Wedge Check:** *Does your first useful workflow require legacy platforms to voluntarily cooperate, or can individuals and open agentic ecosystems generate immediate value unilaterally?*

---

## Verified Key References

- Allen, C. (2016). *The Path to Self-Sovereign Identity*.
- Brock, A., & Harris-Braun, E. *Holochain Agent-Centric Architecture*.
- C2PA (2024). *Coalition for Content Provenance and Authenticity Specification v2.0*.
- Cameron, K. (2005). *The Laws of Identity*.
- Çelik, T., & Parecki, A. *IndieWeb, POSSE, RelMeAuth, and IndieAuth Specifications*.
- Chan, A., Ezell, C., Kaufmann, M., Wei, K., & Hammond, L. (2024). *Visibility into AI Agents*. GovAI.
- European Union (2016/2018). *Regulation (EU) 2016/679 (GDPR), Article 17 (Right to Erasure)*; European Union (2024). *Regulation (EU) 2024/1183 (eIDAS 2.0 / EUDI Wallet)*.
- Fenollosa, C. *After self-hosting my email for twenty-three years I have thrown in the towel. The oligopoly has won.*
- IETF Specifications: SMTP (**RFC 5321**), DKIM (**RFC 6376**), SPF (**RFC 7208**), DMARC (**RFC 7489**; **RFC 9989**, May 2026), OpenPGP (**RFC 4880**; **RFC 9580**, July 2024), OAuth 2.0 Token Exchange (**RFC 8693**), OAuth 2.0 Rich Authorization Requests (**RFC 9396**), IETF **SD-JWT**.
- Kleppmann, M., et al. (2024). *Bluesky and the AT Protocol: Usable Decentralized Social Media*. ACM CoNEXT (December 2024).
- Liu, E., Akiwate, G., Savage, S., & Voelker, G. M. (2021). *Who's Got Your Mail? Characterizing Mail Service Provider Usage*. ACM IMC '21.
- Mayer-Schönberger, V. (2009). *Delete: The Virtue of Forgetting in the Digital Age*.
- Milgrom, P. (1981). *Good News and Bad News: Representation Theorems and Applications*.
- Nissenbaum, H. (2004 / 2010). *Privacy in Context: Technology, Policy, and the Integrity of Social Life*.
- Peppet, S. (2011). Unraveling Privacy: The Personal Prospectus and the Threat of a Full-Disclosure Future. *Northwestern University Law Review*.
- Sambra, A. V., Berners-Lee, T., et al. (2016). *Solid: Social Linked Data* (MIT CSAIL & QCRI).
- Sedlmeir, J., Smethurst, R., Rieger, A., & Fridgen, G. (2021). Digital Identities and Verifiable Credentials. *Business & Information Systems Engineering*, 63(5), 603–613.
- Smith, S. M. (2019–present). *Key Event Receipt Infrastructure (KERI)* and *Authentic Chained Data Container (ACDC)* (IETF drafts / ToIP / GLEIF vLEI).
- South, T., Marro, S., Hardjono, T., Mahari, R., Whitney, C., Chan, A., & Pentland, A. (January 2025). *Authenticated Delegation and Authorized AI Agents*.
- W3C Recommendations: *ActivityPub* (Jan 2018); *Decentralized Identifiers (DIDs) v1.0* (July 2022); *Verifiable Credentials Data Model v2.0* (May 2025) & *Data Integrity BBS Cryptosuite (`bbs-2023`)*.
- Whitten, A., & Tygar, J. D. (1999). *Why Johnny Can't Encrypt: A Usability Evaluation of PGP 5.0*. USENIX Security Symposium.
