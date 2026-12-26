# What Survives When the Builder Leaves

**The Ethical Machine · Foundations of Machine-First Languaging · Paper 2 of 2** *Thomas James Hogan, DSL · Concept paper · December 2026*

Six months later, the shopkeeper's inventory application is part of her daily routine. Now two ordinary things happen.

First, she begins selling rice by weight alongside her boxed sachets. She asks for a change.

> *Let me sell rice in kilograms up to three decimal places, while keeping packaged items counted in whole units.*

Second, the platform that built and hosts her application raises its fee, changes its terms, or shuts down. She asks a harder question.

> *Can I take my tool and my records somewhere else without starting over?*

Paper 1 argued that a program must remember enough of the meaning behind a decision for a later change to respect the past. This paper proposes the matching second principle for machine-assisted development. **A system should separate what the owner needs the tool to do from where it runs and who built it, so she can change her rules—and leave her builder—without losing her work.**

## What has to stay separate

In 1972, David Parnas argued that a software system should be divided around the decisions most likely to change, hiding each changeable choice behind a clear boundary so modifying one does not force a rewrite of the rest (Parnas, 1972).

In machine-assisted creation, a second boundary matters just as much: the boundary between **the rules of the shop** and **the machinery currently executing them**. Three parts of the shopkeeper's application change on very different schedules.

| Part of the system | Example in the shop | What a change here should never break |
| :---- | :---- | :---- |
| The business rules | Packaged goods use whole counts; weighted rice allows three decimal places. | Prior sales, stock balances, and product histories. |
| The working environment | Today a browser on a phone; next year an offline counter terminal. | The counting rules, stock totals, and user permissions. |
| The builder or host | Today one AI assistant and cloud account; tomorrow another—or none. | The owner's ability to inspect, export, and keep operating. |

When these three layers are tangled together inside one vendor's codebase, an ordinary business change becomes fragile—and leaving the platform becomes practically impossible.

## Making change inspectable before it happens

Supporting fractional weights touches storage, entry screens, totals, low-stock alerts, and reports at the same time. A conventional editor working only on scattered text files must search for every place quantity is assumed to be a whole number and hope nothing is missed.

If the system maintains an explicit map linking each rule to the calculations, screens, and records that rely on it, a machine can inspect those links before editing a single line. It can check what must stay unchanged—existing product identities, past receipts, and non-negative stock—and show the shopkeeper a plain preview before she approves.

> *Packaged sachets will stay whole numbers. Bulk rice will allow weights like 0.250 kg. Your 142 past transactions will remain untouched, and your low-stock alerts will continue to work offline.*

If the change behaves unexpectedly, she should be able to undo it cleanly. Meaning-preserving modification, clear previews, and reliable reversal are how human authority stays real when machines do most of the editing.

## Owning the rules, not only the data

Martin Kleppmann and colleagues argued that local-first software should allow people to keep working offline and retain long-term ownership of their data even when a cloud service disappears (Kleppmann et al., 2019). Machine-assisted development extends that expectation one step further.

Exporting raw numbers into a spreadsheet is useful, yet a business does not run on numbers alone. It runs on the rules that tell the system what those numbers mean—which items are counted whole, which are weighed, who may approve adjustments, and what counts as low stock.

This is where plain files change jobs rather than disappear. A machine may rely on structured, addressable parts while checking dependencies and applying safe updates, yet the system must always be able to export a clean, readable, standard package—records, rules, and runnable source code—that another computer or another builder can reconstruct independently.

## The danger of a new trap

Moving beyond plain text files carries a serious risk of its own. Earlier generations of visual builders and model-driven tools promised to free people from hand-editing code, only to lock projects inside rigid formats that broke during upgrades, resisted collaboration, or became unreadable when the vendor moved on.

A machine-first representation that traps the shopkeeper inside a new proprietary editor would merely trade one form of dependency for another. Any structure added to help machines edit safely must therefore justify itself on two counts: it must stay open enough to inspect without special permission, and it must pass a blunt practical test when its own maker disappears.

## A second small experiment

Take the working inventory application from Paper 1 and ask independent editors to add fractional weighted goods while preserving whole-unit packaged goods and all historical records. Give one group conventional source files, tests, and documentation; give the other the same application backed by an explicit, addressable map of rules, dependencies, and portable export.

Then remove the original AI assistant, hosting provider, and authoring tool from both groups. Hand only the exported package to a fresh editor on a different machine and ask it to restore the application, confirm prior stock totals, and record one new sale of sachets and one of rice.

Measure errors introduced during the weighted-goods change, how much working behavior survives the move, and the ongoing effort required to maintain the structured map. If ordinary source files and standard data exports survive the handoff equally well at lower cost, the added structure has not earned its keep.

## Conclusion

Paper 1 asked what a program must remember so its owner does not have to re-explain her past. This paper asks what a system must keep separate and portable so its owner can change her tool—and leave her builder—without losing her work.

Together, those two questions give Machine-First Languaging a grounded research standard. The measure of a representation is not how clever or compact it looks on a screen, but whether an ordinary person can direct it, inspect it, and carry it with her when circumstances change.

## References

- Kleppmann, M., Wiggins, A., van Hardenberg, P., & McGranaghan, M. (2019). [Local-first software: You own your data, in spite of the cloud](https://doi.org/10.1145/3359591.3359737). *Proceedings of the 2019 ACM SIGPLAN International Symposium on New Ideas, New Paradigms, and Reflections on Programming and Software (Onward\! '19)*, 154–178. *(Verified 2026-12-19 `[EST]`)*  
- Parnas, D. L. (1972). [On the criteria to be used in decomposing systems into modules](https://doi.org/10.1145/361598.361623). *Communications of the ACM*, 15(12), 1053–1058. *(Verified 2026-12-19 `[EST]`)*
