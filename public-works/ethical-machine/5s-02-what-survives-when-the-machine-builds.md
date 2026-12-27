# What Survives When the Machine Builds?
## From Rented Software to Owned Creation

**Thomas James Hogan, DSL** · *The Ethical Machine · Stage 1A Seed Paper 2 of 2*

> **Stage 1A Seed Idea Paper · Spark** — *An exploratory articulation of the constructive architecture behind The Ethical Machine (Machine-Native Creation Modeling & Machine-First Languaging); comparative blind trials, prior-art boundaries, and formal verification follow in Stages 3 and 5B.*

---

Seed Paper 1 ended at a fork. As machine intelligence lowers the cost of creating software, capability can either remain locked inside permanent augmentation—rented indefinitely from concentrated platforms—or **transfer** into durable tools that ordinary people understand, govern, and carry with them.

That sounds clean in theory. In daily life, owning a machine-built tool breaks down in quiet, ordinary ways long before anyone mentions philosophy. To see why, leave frontier laboratories behind and step into a neighborhood shop.

---

### 1. Three Everyday Moments Where Ownership Breaks

#### Moment 1 — "From now on, there are ten in a box."
A shopkeeper receives a box of twelve sachets, sells five, and has seven left on the shelf. Her next delivery arrives in boxes of ten. She tells her machine-built inventory app: *"From now on, there are ten in a box."*

If the app stored the first delivery simply as "one box" and looks up the current box size whenever it calculates stock, updating the box size quietly erases two sachets from her history. Every total on screen still looks internally tidy. Yet the shopkeeper—who can count seven physical sachets on her shelf—must now explain the past of her own business to the tool she trusted to remember it.

#### Moment 2 — "Which ten do you mean?"
Suppose her app handles the first delivery properly, leaving seventeen sachets after receiving the new box of ten. Then her supplier calls: a sample had been pulled from that second box, and future full boxes will still contain twelve.

Now *two* tens live inside her application: the ten she actually counted on Tuesday's delivery, and the ten the app expects in tomorrow's box. If the software collapsed both meanings into a single stored variable, she cannot fix tomorrow's expectation without falsifying Tuesday's receipt.

A parallel failure appears in a school. A student scores 75 percent on a quiz when the passing mark is 70 percent. Later, the school raises the passing mark to 72 percent for future attempts. During a software move, the new app re-evaluates old scores under the latest rule. That student's record still says *Pass*—the right answer for the wrong reason—while a classmate who scored 71 percent quietly flips to *Fail*, and no one can point to which rule governed the original decision.

#### Moment 3 — "Can I leave without starting over?"
Six months later, the shopkeeper starts selling bulk rice by weight (kilograms to three decimal places) while keeping packaged goods in whole counts. Around the same time, the platform hosting her app raises fees, changes terms, or shuts down. She asks the bluntest test of ownership: *Can I take my tool, my rules, and my records somewhere else—and keep running tomorrow without the original AI builder?*

Exporting a CSV spreadsheet of raw numbers is not enough. A shop, school, or cooperative runs not on numbers alone, but on the **rules that give those numbers meaning**: which items are weighed versus counted whole, which grading or tax threshold applied on a given date, and who may approve an adjustment. If those rules stay buried across tangled vendor code, leaving means starting over.

---

### 2. Standing on Real Shoulders—and Naming What Is New

None of the engineering mechanisms behind these moments were invented here, and honest scholarship credits its lineage first:

- **Program understanding and modularity:** Peter Naur (1985) argued that programming is *theory building*—forming a living understanding of how a program maps to the world—explaining why raw code and prose docs leave successors poorly prepared to change a system safely. Earlier, David Parnas (1972) showed that resilient software isolates changeable decisions behind clear boundaries.
- **Bitemporal history and provenance:** Database designers already call the *"from now on"* distinction **bitemporal history**—separating *valid time* (when a fact was true in the world) from *system time* (when it was recorded) so late corrections never rewrite earlier reports (Fowler, n.d.; XTDB; Datomic). W3C **PROV-DM** (2013) and **RDF 1.1** (2014) supply global identifiers and revision lineage for tracing who produced or revised a record.
- **Local-first and malleable software:** Martin Kleppmann and colleagues (2019) articulated **local-first software** so people keep working offline and own their data *"in spite of the cloud."* Their colleagues at Ink & Switch extended this to **malleable software** that ordinary users can reshape for themselves (Litt et al., 2025) and **Cambria**, whose bidirectional schema *lenses* let data evolve without stranding old records (Litt, van Hardenberg, & Henry, 2021).
- **Post-file programming and agentic workflows:** Language researchers built **Unison** (addressing code by syntax-tree hash) and **Hazel** (keeping incomplete programs live through typed holes; Omar et al., 2019). Meanwhile, contemporary AI engineering is adopting **spec-driven development** (such as GitHub Spec Kit) and **symbol-level editing** (such as Serena).

So what does *The Ethical Machine* actually contribute? Neither a claim to have invented those mechanisms nor a claim that nobody builds for non-programmers. Our contribution is narrower and testable:

> **When non-experts depend on machines to build and keep their tools, continuity, portability, and the ability to inspect, contest, and reverse a tool's rules become questions of human agency and dignity, not only of engineering convenience. This program makes those questions architectural requirements—governed by explicit human floors—and tests them in comparisons the proposal is allowed to lose.**

Specifically, we test combining end-user malleability with **machine authorship** and **enforceable human floors**, including separating a *content address* (which changes when code is rewritten, as in Unison) from a **semantic address** (which names a standing meaning—like "the shop's expected count per box"—that persists across rewrites).

---

### 3. Separating Purpose, Meaning, and Machinery

To keep human authority real when machines write most of the code, our constructive architecture—**Machine-Native Creation Modeling (MNCM)**, paired with **Machine-First Languaging (MFL)**—uses a three-part **organizing design analogy**: **Spirit, Soul, and Body**.

To be completely plain: *Spirit, Soul, and Body* is an architectural metaphor, never a biological claim, a claim of machine consciousness, or a theological equivalence. It names three layers that change on different schedules and should not be tangled:

1. **Spirit — The Axiological Floor (What Must Never Break):** The human commitments from Seed Paper 1—Dignity pass/fail, Contest / Refuse / Exit, five-tier harm governance, and the owner's stated purpose—constraining what any generated tool may do.
2. **Soul — The Addressable Semantic Core (What the Tool Means):** A structured, plain-language-inspectable "genotype" holding standing rules, recorded historical events, effective dates, approval provenance, and dependency links. Every meaningful element carries a stable **semantic address** so a person—or a fresh AI assistant arriving six months later—can identify, retrieve, preview, and act on one decision without corrupting another. Before applying *"ten in a box from now on,"* the tool shows an ordinary-language preview: *"You have seven sachets now. Changing the usual box size leaves seven on hand; receiving one new box of ten brings the total to seventeen."* The shopkeeper judges the meaning, not a migration script.
3. **Body — The Interchangeable Runtime (Where It Runs Today):** Executable code, screens, storage adapters, and hosting—a phone browser today, an offline counter terminal next year. Plain source files do not vanish; they shift from being the fragile sole keeper of business history to being clean, readable, standard realizations and exports.

```
[ Visual Concept Plate 2 — Conceptual Illustration (Not Empirical Proof) ]
  Title: The Disappearance Test & The Three-Layer Split
  Brief: 30_DEVELOPMENT/01-plan/visual-plates/PLATE-BRIEFS.md (Plate 2)
  Three-part cutaway of Spirit (Floors), Soul (Meaning), and Body (Runtime).
  Across a vertical "Clean Exit" severance where Host/Builder A fades away,
  the Spirit + Soul core moves intact into a different Body runtime, with
  a thin upward rollback arc encoding empirical challenge and correction.
```

---

### 4. Six Dimensions of Sovereignty and the Disappearance Test

Constructively, this program unifies computational sovereignty across individual, community, organizational, and national scales into **six interdependent dimensions** that must operate together:

1. **Access** — usable computation, including baseline local operation;
2. **Security** — protection of data and processes from interference;
3. **Governance** — genuine authority over permissions, delegation, and terms;
4. **Resilience** — survival across the loss of any single provider, device, or link;
5. **Identity** — contextual identities and independent recovery without universal lock-in;
6. **Portability** — the practical power to leave with your working tool intact.

To keep Portability honest, every proposal faces **the Disappearance Test**: deliberately remove the original AI model, cloud host, and authoring tool, handing only a readable exported package (records, rules, history, and standard runnable exports) to an independent builder on another machine. Can the tool be reconstructed so essential observable behavior remains faithful, past records stay tied to the rules in force when they occurred, and the owner keeps operating tomorrow?

Honoring IERC's control-layer caution from Seed Paper 1, passing the Disappearance Test never pretends dependency disappeared—every test must report plainly *where dependency moved* across perceived, operational, and structural layers.

---

### 5. The Danger of a New Trap—and Allowing Our Proposal to Lose

History warns anyone proposing a semantic layer above plain source files. Earlier waves of visual builders, CASE tools, and model-driven architectures promised freedom from code and delivered brittle upgrades, painful merges, and deeper vendor lock-in. A "machine-first" format that traps the shopkeeper inside a new proprietary editor would trade one landlord for another and fail **intelligent sufficiency**.

Under our **Mutual Challenge** discipline, philosophy may reject flawed engineering, engineering may force revisions to unworkable philosophy, and empirical trials must be designed so our own architecture can cleanly **lose**.

In Stage 3, we test our proposal through blind, pre-registered multi-turn cold-handover trials where independent builders evolve a real community tool across four head-to-head arms:

1. **Conventional source files** with tests and ordinary documentation;
2. **Spec-driven development** (a living specification generating code);
3. **Symbol-level agent editing** (semantic navigation over ordinary files);
4. **An explicit semantic-core architecture** (addressable rules, bitemporal history, and independent reconstruction export).

We measure both historical/rule fidelity and maintenance cost. If a spec-driven or symbol-level workflow over plain files protects the owner's history, contestability, and clean exit equally well at lower complexity, our extra layer has not earned its keep—and we will narrow our claim and adopt the simpler mechanism openly.

---

### 6. Turning the Test on Ourselves

Every institutional critique in *The Ethical Machine* binds our own work. Honesty requires saying this plainly: this research program is drafted and stress-tested using AI assistants and cloud services from a handful of large providers (including Claude from Anthropic and NotebookLM and Drive from Google).

If those services disappeared tomorrow, what would survive? Our canonical plain-text Markdown manuscripts, JSON decision logs, primary-source records, and open benchmark code live locally in standard files and would survive intact. What would break is the high-speed drafting and synthesis layer around them—meaning our *operational* archive rests locally while part of our *structural* tooling still relies on concentrated providers. Stating that honestly is the baseline we require of any system we study.

Seed Paper 1 set the moral order: humanity before intelligence. This paper sets the architectural test: whether owned transfer, addressable meaning, and clean exit earn their keep in fair trials against simpler tools. Next, Stage 2 distills these ideas into a sharp testable proposal, and Stage 3 puts both our history and our architecture under the crucible.

---

### References

- Fowler, M. (n.d.). *Bitemporal history*. https://martinfowler.com/articles/bitemporal-history.html
- Intelligence Ecology Research Collective [IERC]. (2026). *IERC Lexicon* (v0.8.3) and *IERC Ethical Voice Charter* (v0.7.2). Shared Knowledge Corpus.
- Kleppmann, M., Wiggins, A., van Hardenberg, P., & McGranaghan, M. (2019). Local-first software: You own your data, in spite of the cloud. *Proceedings of Onward! '19*, 154–178. https://doi.org/10.1145/3359591.3359737
- Litt, G., Horowitz, J., van Hardenberg, P., & Matthews, T. (2025). *Malleable software: Restoring user agency in a world of locked-down apps*. Ink & Switch.
- Litt, G., van Hardenberg, P., & Henry, O. (2021). *Cambria: Schema evolution in distributed systems with lenses*. Ink & Switch.
- Naur, P. (1985). Programming as theory building. *Microprocessing and Microprogramming*, 15(5), 253–261. https://doi.org/10.1016/0165-6074(85)90032-8
- Omar, C., Voysey, I., Chugh, R., & Hammer, M. A. (2019). Live functional programming with typed holes. *Proceedings of the ACM on Programming Languages*, 3(POPL), Article 14.
- Parnas, D. L. (1972). On the criteria to be used in decomposing systems into modules. *Communications of the ACM*, 15(12), 1053–1058.
- World Wide Web Consortium [W3C]. (2013). *PROV-DM: The PROV Data Model*. W3C Recommendation. https://www.w3.org/TR/prov-dm/
- World Wide Web Consortium [W3C]. (2014). *RDF 1.1 Concepts and Abstract Syntax*. W3C Recommendation. https://www.w3.org/TR/rdf11-concepts/
