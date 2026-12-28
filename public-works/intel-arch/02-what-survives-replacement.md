# What Survives Replacement? From Clever Workflows to Developmental Inheritance

*Status: Stage 1 Idea Paper 2 (Working Edition · Conceptual & Architectural Essay) · Thomas James Hogan*

A remarkable thing happens when a capable team builds an intricate AI workflow. For six months, productivity climbs. Prompts are tuned to the quirks of a particular model. Glue scripts bridge two internal tools. One senior engineer remembers why step four must never run before step three. Everyone agrees the organization has become smarter.

Then three ordinary events occur. The senior engineer takes another job. The model provider deprecates the version the prompts were tuned for. A sister division inherits the documentation and tries to apply the method to a neighboring problem nobody originally anticipated.

Within weeks, the clever workflow quietly collapses into dead scripts and unread transcripts.

This failure exposes a difference that almost every benchmark overlooks: the gap between **a local improvement** and **developmental inheritance**. Anyone can arrange people and models to score well on today's task while the original builders remain in the room. The harder, far more consequential question is what remains usable—and improvable—when the builders leave, the software changes hands, and the underlying model is replaced.

## Three orders of accomplishment

Return to the engineering handbook error from the first essay. A university laboratory discovers that equation 17 underestimates structural stress across a narrow band of subzero temperatures. Across the four independent institutions involved—laboratory, standards association, software vendor, and municipal building registry—there are at least three distinct orders of work:

1. **First-order work:** Finding the error and correcting the calculation for a single structure.
2. **Second-order improvement:** Establishing a method—such as carrying durable equation identifiers and sensitivity-tested assumptions from the handbook into exported calculation records and municipal references—so affected historical permits can actually be traced.
3. **Third-order improvement:** Getting systematically better at discovering, testing, and passing on better second-order methods.

Douglas Engelbart gave these three tiers a classic architecture in his **ABC Model** for bootstrapping Collective IQ.[1] **A-activity** is the core operational work an organization exists to perform. **B-activity** improves how A is done. **C-activity** improves how the organization undertakes B—improving how we improve.

For decades, Engelbart's C-activity was carried almost entirely by human improvement communities sharing conventions and Dynamic Knowledge Repositories. Generative intelligence opens a new experimental door inside C-activity: models can now inspect histories of stalled investigations, analyze where provenance broke down, and propose candidate organizational methods of their own.

Shengran Hu, Cong Lu, and Jeff Clune's *Automated Design of Agentic Systems* (Meta Agent Search) offers an early glimpse of this frontier.[2] By expressing agent workflows in code and letting a meta-agent search iteratively over an archive of prior attempts, their system discovered architectures that outperformed hand-crafted pipelines and transferred across tasks and foundation models.

That result matters. Yet notice what remained fixed inside the experiment: a single evaluator owned the benchmark, supplied the grading oracle, ran one unified runtime, and never had to ask an independent municipality to keep records for a vendor that went out of business three years later.

## Access is not inheritance

Suppose we retain the histories of a hundred engineering corrections. One model examines where past investigations stalled and proposes preserving the full rationale behind every design calculation. Another model proposes a leaner alternative: preserve only the assumptions that materially shifted the calculation during a sensitivity test.

How would we tell whether either proposal represents genuine progress?

We would not settle the question by asking the same model to grade its own proposal on the same hundred cases. Instead, we would hand the resulting artifacts—and nothing else—to an independently managed successor team facing a **new problem family** under an equivalent budget. We would retire the originating model and sever access to the originating team.

Then we would compare three inheritance regimes:

- **Final answers alone:** The successor receives the corrected handbook values and completed permits.
- **Answers plus methods and failed trials:** The successor also receives how corrections were verified, which assumptions mattered, and which dead ends failed.
- **Methods plus evaluated improvement proposals:** The successor receives testable C-level artifacts—documented rules for how to organize future dependency records, together with the evidence of where those rules succeeded and where they broke.

This experiment forces a sharp distinction that Karl Popper made in philosophy of science when he separated **World 2** (subjective mental states inside an active mind) from **World 3** (objective, externalized knowledge structures—theories, problem statements, proofs, and critical records that persist independently of their authors).[3]

A brilliant prompt session that lives only in an engineer's chat history behaves like transient World 2: powerful while the session is warm, inert once the author walks away. Leaving a successor ten million raw chat transcripts does not solve the problem either. **Access to an archive is not developmental inheritance.** Unstructured archives can easily become an epistemological landfill whose search and verification costs exceed the value of starting over.

Genuine developmental inheritance occurs only when an externalized artifact produces a **measurable improvement in a successor's capability after replacement**—faster verification, cleaner transfer to unfamiliar cases, easier falsification of inherited errors, and lower review burden—counted honestly *after* paying the cost of maintaining the artifact.

![Category 1 Conceptual Plate — The Four-Authority Cascade and Retraction Loop](./assets/intel-arch-plate-2-four-authority-cascade.jpg)
*Figure 1 (Category 1 — Visual Concept Plate): Four operationally and managerially independent authorities connected by durable provenance and retraction links—showing a shuttered software vendor whose archived record still anchors traceability, alongside an unlinked side-spreadsheet (`Final_v3`) representing the honest boundary of voluntary non-participation. Conceptual illustration of proposed mechanism; not empirical benchmark data.*

## The disappearance test across institutions

In a single company, a manager can decree that every department adopt one database schema. Across a genuine **System-of-Systems**—where Mark Maier's criteria of operational and managerial independence hold—no such decree exists.[4] Each participant has its own budget, legal liability, software lifecycle, and legitimate **right to decline** conventions whose future payoff is uncertain.

That changes what a durable inheritance artifact must look like. It cannot assume that the originating software vendor will still exist five years later, that the publisher will never renumber its equations, or that every municipal clerk will fill out every optional metadata field. Nor can it assume that every laboratory warning will turn out to be true.

Consider **retraction symmetry**. When a second independent laboratory discovers that an earlier structural warning resulted from one miscalibrated strain gauge rather than a genuine material flaw, the inherited architecture faces its toughest test. Issuing an urgent alert across four institutions is comparatively easy; withdrawing a faulty warning cleanly—without triggering phantom inspections or accidentally erasing an unrelated active warning on the very same building—is far harder.

If an architecture circulates warnings faster than it can verify or retract them, it quietly induces **alert exhaustion**. Reviewers buried under false alarms stop trusting the channel. A system that looked faster on paper leaves its successors *less* capable of acting on genuine danger.

## Letting the architecture lose

There is a tempting intellectual trap in writing about organizational architecture: assuming that richer links and more elaborate metadata must always beat simpler tools. They do not.

On clean, centrally synchronized records where every institution shares the same foreign keys and nobody renumbers an equation or goes out of business, an ordinary relational database already solves the lookup problem cleanly—at a fraction of the authoring and maintenance cost. Claiming "emergent intelligence" for a problem a basic SQL query already handles is another way of programmatically missing the point.

Developmental inheritance earns its keep only where naive synchronization breaks down: across renumbered editions, missing municipal fields, shuttered vendors, retired models, and retracted warnings. Even there, it carries an honest limit. Where an independent subcontractor opts out of the link convention entirely and copies a formula into an unlinked local file named `Final_v3`, no link architecture can magically see inside a file that refuses to participate.

That honesty is not a weakness in the framework; it is the exact foundation of scientific inquiry. It tells us precisely what we are trying to build for the engineer who arrives thirty years after us: not a fragile monument to today's cleverest model, and not a bureaucratic ledger that buries her in maintenance overhead, but a lean, inspectable, falsifiable inheritance that survives our disappearance—and makes it easier for her to prove us wrong.

## Reading notes

1. Douglas C. Engelbart, *Augmenting Human Intellect: A Conceptual Framework* (SRI Summary Report, 1962) and *An ABC Model for Bootstrapping Collective IQ* (Doug Engelbart Institute, 1992).
2. Shengran Hu, Cong Lu, and Jeff Clune, "Automated Design of Agentic Systems" (`arXiv:2408.08435`, 2024).
3. Karl R. Popper, *Objective Knowledge: An Evolutionary Approach* (Oxford University Press, 1972).
4. Mark W. Maier, "Architecting Principles for Systems-of-Systems," *Systems Engineering* 1(4): 267–284 (1998).
