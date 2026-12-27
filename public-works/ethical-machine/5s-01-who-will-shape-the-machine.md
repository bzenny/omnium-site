# Who Will Shape the Machine?
## Capability, Concentration, and the Question Before Intelligence

**Thomas James Hogan, DSL** · *The Ethical Machine · Stage 1A Seed Paper 1 of 2*

> **Stage 1A Seed Idea Paper · Spark** — *An exploratory articulation of the founding intuition behind The Ethical Machine; primary-source audits, empirical tests, and formal peer-review defense follow in Stages 3 and 5B.*

---

Humanity has spent generations imagining the intelligent machine. We have debated whether a machine can think, learn, create, or exceed the capabilities of its makers. We have given far less collective attention to a prior question:

*Who will shape it?*

For seventy years, building with computation belonged mainly to specialists—people trained in formal languages, backed by budgets and teams. Now the distance between describing what you need and holding a working digital tool is shrinking. A child can build the tool through which she learns. A farmer can tailor software to the rainfall and soil of his land. A teacher can create an environment shaped around the students in front of her. A small community with modest resources can build systems once reserved for wealthy institutions.

There is deep hope in that shift—and deep cause for concern in how it is emerging. The computing power, foundational models, and delivery infrastructure behind this new creative power remain concentrated in comparatively few organizations. Their interests, however sincerely held, cannot be presumed to represent humanity in its full diversity. Before celebrating what the machine is learning to build, we have to ask what we believe about human beings before deciding what we expect of intelligence.

---

### 1. The Question We Did Not Ask

In October 1950, the journal *Mind* published Alan Turing's famous opening line: *"I propose to consider the question, 'Can machines think?'"* (Turing, 1950, p. 433). Finding ordinary definitions of "machine" and "think" too slippery, Turing replaced them with a practical test he called the imitation game. The move was brilliant, and it set a lasting pattern: the field organized itself around what a machine could be shown to *do*.

Five years later, that pattern became a research program. On August 31, 1955, John McCarthy of Dartmouth College, Marvin Minsky of Harvard University, Nathaniel Rochester of IBM, and Claude Shannon of Bell Telephone Laboratories proposed *"a 2 month, 10 man study of artificial intelligence,"* proceeding *"on the basis of the conjecture that every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it"* (McCarthy et al., 1955). Their opening aims—language, abstraction, problem solving, self-improvement—named a field. Notice also the four signatures: two from universities, two from corporate laboratories. From its birth, artificial intelligence joined academic ambition to industrial capacity.

Noting what a 1955 funding proposal left out is not an indictment; its authors were designing a summer workshop, not a constitution. Yet founding texts reveal which questions a discipline claims as its own.

The other question *was* asked early, and asked plainly. In the same year as Turing's paper, MIT mathematician Norbert Wiener published *The Human Use of Human Beings: Cybernetics and Society* (Wiener, 1950), noting in its preface that friends had urged him to translate his earlier work's *"rather forbidding mathematical core"* into its human and social meaning. His title marks the divide: Turing asked what machines could do; Wiener asked what automated machines would mean for how human beings treat and use one another.

Modern computing did not organize itself around Wiener's question. Capability remained the measure of progress, while ownership and control were left to firms, governments, and markets. When AI ethics entered public debate decades later, it arrived mainly as **behavior control**: keeping models accurate, polite, fair, or aligned with operator instructions.

Those concerns are necessary, yet insufficient. A machine can behave impeccably inside an unjust arrangement—accurate, polite, and still owned, priced, and governed by a few organizations whose decisions the people depending on it cannot contest, refuse, or leave. The narrower question asks whether the machine behaves well. The wider question asks whether the conditions under which it is made—and under which people make things with it—allow human beings to flourish.

---

### 2. What the Machine Is—and the Creation Fork

Before examining those conditions, we should define what kind of thing we are discussing. This series uses *machine intelligence* because readers know the phrase, grounding it in the Intelligence Ecology Research Collective (IERC) definition of *computational intelligence*: *"inference, learning, prediction, simulation, or optimization performed by engineered information-processing systems"*—a *"non-conscious instrument"* with *"zero moral agency"* (IERC Lexicon v0.8.3, §1.1).

The machine merits our concern not because it might be a person, but because persons will increasingly live, learn, and create through it. When we speak of a machine learning to build, we mean a technical capability, never a mind.

In 1960, J. C. R. Licklider described *"man-computer symbiosis"* as *"an expected development in cooperative interaction between men and electronic computers"* (Licklider, 1960)—imagining cooperation mainly with scientists and engineers. Today's shift widens that circle to anyone who can describe a local need in plain language. Whether machine-mediated creation becomes the dominant mode of everyday software production is an open empirical question to test rather than assume, yet the shift is already large enough to force a structural choice.

The IERC lexicon (§1.3) names three modes of machine contribution:

- **Augmentation**, where *"computation remains continuously active to extend human or institutional capability"*;
- **Transfer**, where *"discovered patterns, geometries, or rules are embodied into another substrate or domain so capability endures with reduced or zero ongoing computation"*;
- **Integration**, where *"computation coordinates previously disconnected domains, resources, and feedback loops."*

Most public talk centers on **augmentation**—an always-on remote assistant. For human independence, however, **transfer** is the hinge. When a machine helps a teacher build a classroom tool that then runs reliably on her own device without asking a remote server for permission, capability has been *transferred*. She holds something of her own.

Here is the **Creation Fork**. If creation defaults to permanent augmentation, people rent their own tools indefinitely from whoever runs the engine. If it can default to owned transfer, people keep what they build and carry it with them.

```
[ Visual Concept Plate 1 — Conceptual Illustration (Not Empirical Proof) ]
  Title: The Creation Fork — Transfer vs. Permanent Augmentation
  Brief: 30_DEVELOPMENT/01-plan/visual-plates/PLATE-BRIEFS.md (Plate 1)
  Human intent splits above an unbroken "Human Floor" bedrock into an upper
  loop ("Permanent Augmentation") tethered back through a "Control Gate,"
  and a lower proposed path ("Owned Transfer") stepping onto an independent
  workbench resting on honest material footings.
```

Paired with transfer is a rule of restraint IERC calls **intelligent sufficiency**: preferring *"architectures that avoid unnecessary complexity while safely, reliably, and equitably achieving an ethically cleared objective,"* while remembering that *"no universal minimum is presumed"* and *"human oversight and agency protections never count as removable complexity"* (IERC Lexicon v0.8.3, §2). Possibility is never a mandate to embed a frontier model in everything. A child's study tool or a shopkeeper's ledger that runs cleanly on modest hardware when the network drops often serves human life better than a flashier tool that stops working when a subscription lapses.

---

### 3. Concentration, Control, and Four Diagnostic Questions

Return to the child, the farmer, and the teacher. None owns the industrial stack—computing clusters, frontier models, and hosting infrastructure—that turns plain words into working software.

Building at the frontier has grown rapidly more expensive. In 2018, OpenAI's Dario Amodei and Danny Hernandez reported that training compute for the largest AI runs had doubled every 3.4 months since 2012, rising more than 300,000-fold (Amodei & Hernandez, 2018). Paired with independent tracking, Jaime Sevilla and colleagues found that since deep learning arrived in the early 2010s, training compute has doubled approximately every six months (Sevilla et al., 2022). The rates differ; the direction is clear.

Market analysts draw careful warnings from this trend. In September 2023, the UK Competition and Markets Authority listed compute, data, expertise, and *"significant amounts of capital"* as core inputs, cautioning conditionally that *"a concerning market outcome could emerge if access to inputs is restricted so only a handful of firms can create and maintain the leading models"* (CMA, 2023, ¶1.11, ¶1.21). Economists Jai Vipra and Anton Korinek argue further that *"the most capable models will have a tendency towards natural monopoly"*—even amid brisk competition behind the frontier—and warn against letting monopoly power spread *"vertically to downstream uses"* (Vipra & Korinek, 2023). Everyday tools built by ordinary people are precisely those downstream uses.

Concentration alone is not proof of wrong. Essential goods from power grids to medicines often come from few producers, and serious safety researchers advance strong arguments for frontier concentration: extreme-risk testing demands rare capacity, few identifiable actors are easier to regulate, and released open weights cannot be recalled. Responsible inquiry engages those arguments at full strength and looks to structural incentives rather than villains.

To distinguish legitimate scale from unhealthy power, this program adopts a precise definition from republican non-domination theory (Philip Pettit and Frank Lovett, formalized in the TECA framework): **domination** is meaningful dependence on an arrangement that gives another actor substantial capacity to interfere arbitrarily with one's agency, without effective constraints requiring that power to account for one's interests and standing.

That turns vague unease into four testable questions:

1. **Dependency:** Can the farmer avoid the service his tool relies on, or replace it?
2. **Arbitrary interference:** Can the provider change price, terms, model, or availability without accounting to him?
3. **Effective constraints:** Are there real limits, independent reviews, or channels to challenge a decision?
4. **Consequences of resistance:** Can he dissent, refuse an update, or leave without losing his tool and years of records?

Beware also the opposite shortcut. Running models locally does not erase dependency. IERC distinguishes **perceived**, **operational**, and **structural** layers of control, observing that *"decentralization reconfigures dependency across layers rather than eliminating it"* (IERC Lexicon v0.8.3, §2). A teacher running a local model gains operational control while remaining structurally dependent on chipmakers, base-model trainers, and runtime maintainers. The honest question is never whether dependency vanishes, but *where it moved*—and whether the person depending can still contest, refuse, and leave.

---

### 4. Humanity Before Intelligence

Market structure cannot settle what human beings are owed. This program deliberately puts the human question first: if we begin with machine capability, people become the variable technology adjusts; if we begin with what people are owed, technology becomes the variable that must adjust.

These commitments rest on *"common human understanding, philosophical grounds, and psychological and sociological ethical clearance"* (IERC Ethical Voice Charter v0.7.2). Readers with religious convictions may hear them echoed by faith; readers with none stand on the same common human ground.

#### Dignity is a pass/fail floor, never a score
We adopt IERC's first noncompensable gate verbatim:

> *Every human being possesses intrinsic value independent of intellectual, economic, social, or productive capability; technology serves people, and human beings shall never be reduced to economic, behavioral, or computational variables. Neither Human Dignity nor Human Safety may be traded off against efficiency, profitability, computational capability, or higher scores on any other metric.*

Dignity is checked first as pass or fail—never scored, averaged, or traded. A relief platform that denies emergency food vouchers to elderly or disabled residents because an algorithm scores their future "economic productivity" low fails before efficiency is ever measured.

#### Agency means the power to contest, refuse, and exit
Because *"scarcity and dependency can hollow out a checkbox"* (IERC Ethical Voice Charter v0.7.2), clicking "I agree" without an alternative is merely formal consent. Going one step stricter than IERC's protections model, this program treats agency as a hard floor defined by three exercisable rights:

- **Contest:** challenge a system's design or automated outcome through an accessible channel *"backed by a named accountable human decision-maker obligated to respond on the record."*
- **Refuse:** decline a non-essential system *"without facing punitive coercion, covert penalties, or denial of unrelated essential rights."*
- **Exit:** withdraw—ending data capture and operational dependency—through *"a low-friction, transparent off-ramp that preserves reasonable continuity of essential livelihood and dignity."*

#### Harm comes in kinds, not merely in totals
Following IERC's five-tier governance standard: (1) severe unmitigated harm is blocked outright; (2) avoidable harm requires mitigation and review before deployment; (3) residual risk is permissible only when justified, proportionate, minimized, transparently governed, and reviewed—never merely because it has become normal; (4) uncertain risk requires precaution, staged testing, and monitoring; and (5) emerging harm requires intervention and a named human with halt authority. One rule anchors all five: *"Foreseeable harm imposed on people who did not give informed, uncoerced consent is never offset by aggregate gains to others."*

#### Flourishing has nine dimensions—never added up
Floors forbid harm; flourishing names the goal. We evaluate outcomes across nine un-averaged dimensions: **Dignity, Agency, Knowledge, Relationships, Well-being, Opportunity, Resource Stewardship, Justice, and Meaning** (purpose, significance, transcendence). A classroom tool that speeds grading while isolating teachers and draining the meaning of their craft has gained on one dimension and lost on two; a composite score would hide the damage.

---

### 5. From Moral Floor to Constructive Question

If the Creation Fork is real and these floors are non-negotiable, critique is only half the task. The constructive question follows immediately: *what would everyday software look like if owned transfer, inspectable rules, and clean exit were built into the foundation—and would it survive fair testing against simpler alternatives?* That question is the subject of Seed Paper 2, *What Survives When the Machine Builds?*

The machine is learning to create. The question before us is whether the conditions of that creation will equip humanity to flourish.

---

### References

- Amodei, D., & Hernandez, D. (2018, May 16). *AI and compute*. OpenAI. https://openai.com/index/ai-and-compute/
- Competition and Markets Authority [CMA]. (2023, September 18). *AI Foundation Models: Initial Report (Short Version)*. UK Government.
- Intelligence Ecology Research Collective [IERC]. (2026). *IERC Ethical Voice Charter* (v0.7.2) and *IERC Lexicon* (v0.8.3). Shared Knowledge Corpus.
- Licklider, J. C. R. (1960). Man-computer symbiosis. *IRE Transactions on Human Factors in Electronics*, HFE-1(1), 4–11.
- McCarthy, J., Minsky, M. L., Rochester, N., & Shannon, C. E. (1955, August 31). *A proposal for the Dartmouth summer research project on artificial intelligence*.
- Sevilla, J., Heim, L., Ho, A., Besiroglu, T., Hobbhahn, M., & Villalobos, P. (2022). Compute trends across three eras of machine learning. *IJCNN 2022*. arXiv:2202.05924.
- Turing, A. M. (1950). Computing machinery and intelligence. *Mind*, 59(236), 433–460.
- Vipra, J., & Korinek, A. (2023). *Market concentration implications of foundation models*. Brookings Working Paper. arXiv:2311.01550.
- Wiener, N. (1950). *The human use of human beings: Cybernetics and society*. Houghton Mifflin.
