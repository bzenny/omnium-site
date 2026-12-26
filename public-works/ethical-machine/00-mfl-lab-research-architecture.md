# MFL — The Machine-First Languaging Laboratory

*Candidate applied research lab spun out from `ar-ethical-machine`*

## Foundational Principles (The 3-Paper Trilogy)

1. **Semantic continuity** (`MFL-F1`) — Meaning must survive change.  
2. **Semantic portability** (`MFL-F2`) — Meaning must survive movement.  
3. **Semantic addressability** (`MFL-F3`) — Meaning must be independently identifiable, retrievable, and actionable.

---

## 1\. Three-Level Architecture

| Level | Function |
| :---- | :---- |
| **MFL** | Universal principles governing computational meaning and expression |
| **MLC Domains** | Specialized computational vocabularies, relationships, operations, and obligations *(expansion of `MLC` held open until intended terminology is fixed)* |
| **Implementations** | Executable expressions suited to particular environments |

**Feedback Loop:** `The Ethical Machine` → `MFL (Shared computational primitives)` → `MLC Domains (Information, Behavior, Governance, Expression)` → `Translation and execution` → `Verification and evidence` → *(continuous feedback back to MFL & The Ethical Machine)*.

---

## 2\. Ten Provisional Foundational MLC Domains

*(Provisional candidates; the Lab tests which domains are genuinely independent, which overlap, and which can be derived from others. Distinct from application domains such as inventory, education, publishing, healthcare, and logistics.)*

| ID | Domain | Responsibility |
| :---- | :---- | :---- |
| `MLC-01` | Identity | Existence, uniqueness, continuity |
| `MLC-02` | Structure | Composition and relationships |
| `MLC-03` | Information | Data, properties, types, and state |
| `MLC-04` | Behavior | Actions, events, and capabilities |
| `MLC-05` | Context | Meaning, rationale, and dependencies |
| `MLC-06` | Governance | Authority, permissions, and obligations |
| `MLC-07` | Evolution | Modification, versioning, and inheritance |
| `MLC-08` | Translation | Transformation and interoperability |
| `MLC-09` | Expression | Interfaces and environmental adaptation |
| `MLC-10` | Verification | Testing, evidence, and uncertainty |

---

## 3\. Illustrative MFL Representation (PinPro Sachet Counter)

Conventional code:

```js
const sachetsPerBox = 12;
function receiveBox() { inventory += sachetsPerBox; }
```

Illustrative machine-first representation (YAML used as an inspection syntax, not a fixed notation):

```
identity: inventory.pack.quantity
classification: mutable
meaning:
  purpose: Determine individual units per box
  unit: sachet
state:
  value: 12
  type: positive_integer
relationships:
  governs:
    - inventory.receive.box
  influences:
    - inventory.stock.calculation
evolution:
  scope: future_events
  preserve:
    - historical_receipts
    - existing_stock
authority:
  modify: owner
verification:
  obligations:
    - historical_stock_unchanged
    - future_receipts_use_new_quantity
```

Illustrative semantic revision:

```
operation: revise
target: inventory.pack.quantity
value: 10
reason: Supplier changed packaging
scope: future_events
require:
  - dependency_inspection
  - continuity_verification
  - owner_approval
```

---

## 4\. Spirit, Soul, and Body *(Organizing Analogy Only — Charter §2.3)*

| Dimension | Computational Equivalent | Governing Question |
| :---- | :---- | :---- |
| **Spirit** | Purpose, values, ethical obligations | Why should this exist? |
| **Soul** | Identity, meaning, relationships, behavioral definitions | What makes this creation itself? |
| **Body** | Implementation, environment, executable expression (`Browser`, `Native application`, `Cloud service`, `Embedded system`) | How is it manifested? |

---

## 5\. Preliminary Prototype (`MFL-Domains.html`) `[UNR — External Artifact]`

- **Preliminary external prototype:** `MFL-Domains.html` (awaiting independent local reproduction and verification).  
- **Two modeled domains:**

| Experiment | Inventory | Education |
| :---- | :---- | :---- |
| Original rule | 12 sachets per box | 70% passing grade |
| Proposed revision | 10 sachets per box | 80% passing grade |
| Historical observation | 7 sachets remaining | 75% passed |
| Expected future behavior | 17 after another box | 75% requires review |
| Essential invariant | Historical stock | Historical decision |

- **Reported Node tests (`[UNR]` until re-executed locally):** Inventory rule modification, Assessment rule modification, Preservation of historical outcomes, Rejection of unauthorized changes, Rejection of stale revisions, Detection of rewritten history, Detection of missing approval records, Detection of declared accessibility loss. *(Browser execution unverified; transfer tests simulated within one interpreter — independent reconstruction remains E06.)*  
- **Key conceptual finding (`[HYP]`):** *Two computational systems can produce identical observable answers while preserving different computational meanings* (e.g., 75% student passing under 70% rule vs. retroactively re-evaluated under 72% rule; detectable only when the event's rule revision link is addressable).

---

## 6\. Eight Initial Lab Experiments (`E01`–`E08`)

| ID | Experiment | Research Question |
| :---- | :---- | :---- |
| `E01` | Primitive decomposition | What is the smallest sufficient computational vocabulary? |
| `E02` | Executable semantic rules | Can changing a definition reliably change behavior? |
| `E03` | Selective context | Can a machine retrieve sufficient context without reconstructing the project? |
| `E04` | Semantic CRUD | Can modifications preserve unrelated obligations? |
| `E05` | Cross-domain composition | Can independently defined domains cooperate? |
| `E06` | Independent translation | Can another interpreter reconstruct equivalent behavior? |
| `E07` | Computational identity | What must survive for a creation to retain its identity? |
| `E08` | Machine interaction | Does MFL improve actual machine-directed development? |

---

## 7\. Controlled Benchmark Design (`E08` — Must Permit MFL to Lose)

Give independent development agents equivalent projects across four representations (without access to the originating conversation):

- **Group A:** Conventional source code and documentation  
- **Group B:** Structured JSON specifications  
- **Group C:** Explicit dependency graph  
- **Group D:** MFL definitions, operations, and obligations

**Metrics:** Successful modifications · Unintended behavioral changes · Missed dependencies · Historical integrity · Context consumption · Token consumption · Execution time · Clarification requests · Translation fidelity · Human maintenance effort.

---

## 8\. Five Research Milestones (`0.1`–`0.5`)

| Milestone | Deliverable | Status |
| :---- | :---- | :---- |
| `0.1` — Foundations | Definition graph, operations, introductory interpreter | External prototype `[UNR]` |
| `0.2` — Domains | Executable domain definitions and cross-domain experiments | Started (`MFL-Domains.html` `[UNR]`) |
| `0.3` — Kernel | Shared primitive vocabulary, domain registry, operation contracts, validation | **Recommended next build target** |
| `0.4` — Translation | Independent interpreters and reproducible portability tests | Planned |
| `0.5` — Evaluation | Controlled machine-development benchmarks (`A`–`D`) and published results | Planned |
