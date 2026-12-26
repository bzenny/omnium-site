> **Epistemic Status:** *Stage 1B Expansion Idea Paper (`Developing` — Compositional Reference Architecture). This paper develops worked conceptual scenarios for continuity-anchored AI-agent delegation, adoption strategy, and human-survivable key recovery; no software prototype or empirical benchmark is claimed.*

# Continuity-Anchored Agentic Delegation

## 1. The Coming Lock-In: Agentic Silos Worse Than Social Media

For twenty years, platform lock-in meant losing your posts, contacts, or inbox when you left a tech giant. The shift from conversational chatbots to **autonomous AI agents** raises the stakes by an order of magnitude. Modern agents do not merely answer questions; they read documents, coordinate schedules, write and deploy code, negotiate purchases, query external APIs, and invoke other specialized agents on a user's behalf.

Look closely at how those agentic permissions are wired today. Almost universally, they are bolted onto **account-first cloud identities**. You sign into Model Vendor A using a corporate account, grant its hosted agent broad OAuth access to your email, calendar, repositories, and payment tools, and let Vendor A accumulate months of structured personal memory inside its proprietary database. Within a year, leaving Vendor A no longer means copying a few chat transcripts—it means severing every automated workflow, breaking every external service authorization, and starting from scratch with an amnesic assistant.

Meanwhile, external websites and service providers face the mirror-image crisis: an explosion of automated traffic with almost no trustworthy way to verify *which human principal* authorized an agent, *what exact boundaries* apply to its current task, and *who bears operational accountability* if the agent misbehaves or falls victim to prompt injection.

Recent governance and systems research has sharply diagnosed this gap. In *"Visibility into AI Agents"* (GovAI, June 2024), Alan Chan and colleagues argued that safe agentic deployment requires reliable agent identifiers, real-time monitoring, and auditable activity logging. Pushing into concrete protocol architecture, Tobin South, Samuele Marro, Thomas Hardjono, Alex Pentland, and co-authors argued in *"Authenticated Delegation and Authorized AI Agents"* (January 2025) that securing the agentic web demands cryptographically verifiable delegation chains linking human intent, agent credentials, and scoped permissions.

Notice, however, a quiet architectural fork in the road. Authenticated delegation can be built in two radically different ways:
- **Platform-Custodied Delegation:** A handful of cloud identity providers sit at the top of the chain, issuing agent tokens on your behalf while owning the underlying account, logs, and memory.
- **Continuity-Anchored Delegation:** Your **Sovereign Digital Continuity (SDC)** root sits above every model vendor and service provider. AI agents become interchangeable, bounded contractors—authorized directly by your continuity layer, auditable under your own participation archive, and instantly revocable without forfeiting your history.

---

## 2. Why Content Provenance Alone Cannot Govern Agents

A common misconception is that emerging media-provenance standards already solve AI accountability. Standards such as the **Coalition for Content Provenance and Authenticity (C2PA v2.0, 2024)** represent a crucial leap forward for digital media: by attaching cryptographic manifests to images, video, and audio files, C2PA proves *which model or camera* generated an artifact and *what edits* were applied downstream.

Yet C2PA operates on **artifacts**, not **agency**. Consider an autonomous agent that reads three confidential clinical summaries, drafts a procurement request, delegates price-checking to a second shopping agent, and submits an order to a supplier API. No media file manifest can tell the supplier:
1. Whether a real, persistent human principal authorized this specific transaction;
2. Whether the agent stayed within its approved dollar limit, counterparty list, and time window;
3. Whether the second agent received a legitimate downscoped sub-delegation from the first; or
4. Whether the human principal hit the halt switch thirty seconds ago.

Artifact provenance answers *"How was this file made?"* **Continuity-Anchored Agentic Delegation** answers *"Who authorized this chain of actions, under what exact boundaries, and where does the verifiable record return?"* Both layers are needed, and they are complementary rather than competing.

---

![Visual Concept Plate 4: The Compositional SDC Stack — architectural elevation showing Modular Open Primitives piers supporting the unifying SDC Compositional Layer deck, rising via Bounded Agent Delegation valves to detachable Interchangeable Platforms and AI pavilions](./assets/sdc-plate-4-compositional-sdc-stack.jpg)

*Visual Concept Plate 4 (Category 1 — Conceptual · Operational): The Compositional SDC Stack — illustrating how human-centered continuity, compartmentalization, and bounded AI-agent delegation compose over modular open primitives rather than introducing a monolithic wire protocol.*

## 3. Composing the Delegation Stack Over Proven Primitives

Honoring SDC's locked **Compositional Reference Architecture**, continuity-anchored delegation does not invent a fresh monolithic networking protocol. Instead, it defines how a sovereign human continuity root orchestrates three established modular primitives:

- **Layer 1 — Rotation-Resilient Human Root (`KERI` Pre-Rotation & `ACDC`):** Rather than rooting agent authority in a fragile raw keypair (like Nostr) or a corporate email login, the human principal holds a self-certifying, pre-rotation-capable root identifier (exemplified by Samuel M. Smith's KERI architecture). If a local device or active signing key is lost or compromised, the continuity root rotates cleanly without invalidating the human principal's long-term identity. Chained data containers (such as ACDC) or comparable DAG proofs record multi-hop authority lineage cleanly.
- **Layer 2 — Verifiable Capabilities & Receipts (`W3C VC 2.0`):** Context-scoped participation proofs and portable agent completion receipts follow open **W3C Verifiable Credentials Data Model v2.0** (May 2025) formats—supporting selective disclosure (e.g., BBS cryptosuites) so an agent proves *only* the authorization needed for a specific task without exposing unrelated compartments of its owner's life.
- **Layer 3 — Scoped Runtime Execution (`OAuth 2.0 Token Exchange RFC 8693` & `Rich Authorization Requests RFC 9396`):** At the moment an agent calls a downstream API or tool server, SDC's delegation layer bridges into mainstream web security. Using **Rich Authorization Requests (RFC 9396)**, human intent is compiled into structured JSON `authorization_details` (e.g., exact action type, resource target, spending cap, and expiration window) instead of vague blanket scopes like `files:write`. Using **OAuth 2.0 Token Exchange (RFC 8693)**, an orchestrator combines the principal's authorization (`subject_token`) with the agent's own verified identity (`actor_token`) to mint a short-lived, downscoped execution token carrying an explicit `act` (actor) delegation claim.

The result is a clean division of labor: existing standards handle wire transport, token exchange, and cryptographic math; **SDC specifies the sovereign human root, compartmentalized boundary, and portable receipt return loop** that keep the human—not the model vendor—in permanent command.

---

## 4. Three Worked Conceptual Scenarios

To test whether this compositional stack holds up in everyday life, consider three concrete conceptual scenarios.

### Scenario A: Bounded Procurement With Instant Halt Authority
Elena uses a personal AI assistant hosted by Model Vendor X to compare office-supply quotes and purchase up to $150 of materials from pre-approved local vendors before Friday at 5:00 PM.
- **How SDC Composes It:** From her *Work Operations* compartment (cryptographically isolated from her *Personal Health* and *Civic* compartments), Elena's continuity client signs a structured intent mandate (modeled on RFC 9396 RAR): `action: purchase`, `max_amount: 150 USD`, `allowed_merchants: [A, B, C]`, `expires: 2026-12-25T17:00Z`.
- **What Happens Under Failure (Prompt Injection):** Suppose Merchant B's website contains a hidden prompt-injection instruction telling the agent to wire $1,200 to an unknown account. Even if the LLM's reasoning is completely hijacked, the downstream payment gateway rejects the call cryptographically—the downscoped RFC 8693 execution token literally lacks authority for any amount above $150 or any merchant outside `[A, B, C]`. And if Elena spots anomalous behavior mid-run, revoking the short-lived delegation token halts the agent immediately without touching her underlying continuity root or other active workflows.

### Scenario B: Switching AI Model Vendors Without Context Amnesia
After two years with Model Vendor X, Vendor X raises prices and degrades privacy policies—a classic enshittification turn. Elena decides to move her workflow to an open-weights local assistant paired with Specialist Research Agent Y.
- **How SDC Composes It:** Because every completed task, peer review, research synthesis, and verified transaction receipt flowed back into Elena's *own* value-agnostic participation store (rather than living exclusively inside Vendor X's proprietary account), Elena revokes Vendor X's scoped authorization grants and issues fresh, time-bounded grants to Agent Y. External collaborators and APIs continue recognizing Elena's unbroken *Work Operations* continuity root. The AI models changed completely; her professional continuity, verifiable history, and authorized relationships remained intact.

### Scenario C: Multi-Agent Sub-Delegation With Preserved Accountability
Elena authorizes Research Orchestrator Agent A to compile an open-access literature bibliography across three academic repositories. Agent A recruits a specialized Citation-Checker Agent B from a third-party developer to verify DOIs.
- **How SDC Composes It:** Agent A cannot hand Elena's broad authority token directly to Agent B. Instead, following RFC 8693 downscoping and ACDC-style authority chaining, Agent A requests a strictly narrower sub-token for Agent B (`read-only`, `academic_index_only`, `TTL: 10 minutes`) embedding the full delegation chain (`Elena → Agent A → Agent B`). Downstream repositories can inspect the chain and audit exactly which agent executed the query under whose bounded authority—closing the multi-agent accountability blind spot that artifact-only standards like C2PA cannot touch.

---

## 5. Solving Cold Start: The Unilateral and Agentic Adoption Wedge

In Stage 3's steelmanned opposition, Objection 4 raised a lethal practical challenge: *why would incumbent Big Tech platforms ever issue portable participation receipts that make it easier for users to leave?*

If SDC depended on legacy social networks voluntarily surrendering lock-in on day one, it would fail just as surely as earlier identity manifestos. **Continuity-Anchored Agentic Delegation exposes a far more realistic entry path: the unilateral and agentic adoption wedge.**

Three dynamics make this wedge immediately viable without incumbent permission:
1. **Self-Signed and Peer-Signed Authorship:** Developers, researchers, journalists, and independent creators can sign commits, manuscripts, datasets, and peer reviews under a continuity root today—creating verifiable human authorship in an AI-saturated web with zero permission from legacy platforms.
2. **Mutual Need in the Agentic Web:** Unlike social media—where dominant incumbents already own the user graph and hate interoperability—the emerging AI-agent ecosystem is *fragmented and actively terrified of liability*. Service providers, tool-server developers, and enterprise APIs *want* cryptographically bounded, auditable delegation tokens so they can safely let external agents transact without risking runaway fraud or unattributed abuse.
3. **Model Commoditization Favors Portable Users:** As frontier and open-weights AI models rapidly commoditize, insurgent agent tools have a strong competitive incentive to support user-owned continuity and portable context—winning users who refuse to be trapped inside a single AI provider's memory silo.

In short, SDC does not need to conquer legacy walled gardens first; it enters where verifiable human authority and portable delegation solve an urgent, unfulfilled pain point right now.

---

## 6. Facing the Key-Recovery Paradox Honestly: Graded Pluralistic Recovery

One final structural debt from Stage 3 (Objection 2—the Sedlmeir et al. 2021 key-recovery paradox) must be confronted head-on. If an individual's sovereign continuity root anchors both long-horizon participation proofs and live AI-agent delegation, **losing that root cannot be a digital death sentence**—yet outsourcing it blindly to a single Big Tech cloud backup destroys sovereignty.

SDC therefore explicitly rejects both extremes: purist "write twelve words on steel and pray" fragility *and* single-custodian cloud captivity. Instead, as a conceptual standard, SDC specifies **Graded Pluralistic Human Recovery**:
- **Separation of Active Keys From Recovery Authority:** Everyday signing and agent delegation occur via disposable, device-bound hardware keys (e.g., secure enclaves / passkeys) that can be rotated effortlessly via pre-rotation commitments without touching the root recovery set.
- **User-Chosen Threshold Pluralism:** Recovery of the continuity root requires a user-defined threshold (for example, any 2-of-3 or 3-of-5 independent factors) drawn across *heterogeneous, non-colluding channels*—such as a personal hardware backup, a trusted family or community guardian, a credit-union or civic fiduciary, or an encrypted multi-cloud shard. No single corporation, friend, or institution holds enough material to hijack or read the user's compartments, yet an ordinary human surviving a lost phone, house fire, or illness can still recover their continuity.
- **Honest Residual Risk Disclosure:** Graded pluralistic recovery does not achieve mythical "zero-trust absolute sovereignty." It trades absolute isolation for **resilient, distributed trust**—minimizing catastrophic single points of failure while keeping coercion and collusion economically and socially expensive.

---

## 7. Reclaiming Human Agency Above the Machine Layer

The defining architectural choice of the next decade is whether autonomous AI agents become extensions of corporate platforms acting *upon* human beings, or bounded instruments acting *under* sovereign human continuity. Composing rotation-resilient identity roots, selective-disclosure verifiable proofs, and fine-grained OAuth delegation into a human-centered reference architecture gives individuals a credible way to hire, audit, switch, and fire AI agents—while keeping their identity, context, and earned proof of participation permanently their own.
