# What a Program Needs to Remember

**The Ethical Machine · Foundations of Machine-First Languaging · Paper 1 of 2** *Thomas James Hogan, DSL · Concept paper · December 2026*

A shopkeeper receives a box of twelve sachets, sells five, and has seven left. The next delivery comes in boxes of ten. She asks her inventory application to make a simple change.

> *From now on, there are ten in a box.*

What does the machine need to understand about the words *from now on*?

If the application records the first delivery as "one box" and looks up the current box size whenever it calculates stock, the change makes two sachets disappear. The program may still run. Every number it displays may agree with its new calculation. The shopkeeper, who can count seven sachets on the shelf, has to explain the history of her own business to the tool she entrusted with remembering it.

This paper proposes a first principle for machine-assisted development. A system should preserve enough of the meaning behind a decision for a later change to respect its original scope. The test comes when someone unfamiliar with the original conversation takes over the work.

## What survives the handoff?

In 1985, Peter Naur argued that programming involves building an understanding of how a program relates to the world it serves. His account helps explain why handing over the program and its documentation can leave a successor poorly prepared to change it (Naur, 1985).

A machine taking over a project faces a related problem. It may locate every occurrence of "12" without knowing which occurrences record events and which express defaults. A careful developer might already have captured that distinction in the design. When that happens, the useful question is how to make the distinction available to the next developer, human or machine.

In our example, three statements do different jobs.

| Statement | What a later editor needs to know |
| :---- | :---- |
| The first delivery contained twelve sachets. | This records an event. A correction requires evidence about that delivery. |
| New deliveries normally contain ten per box. | This is a default. A particular delivery may differ. |
| Stock is counted in individual sachets. | This defines the unit in which receipts and sales must agree. |

The distinction matters even if the application never uses the word "box" again. It matters even more if both sizes arrive on the same truck.

## What an update ought to mean

Creation, retrieval, updating, and deletion are familiar operations. Each needs an object whose meaning is clear. The shopkeeper wants to update a default. An editor that treats the request as permission to revise prior receipts has chosen the wrong object.

A useful development environment would let the machine retrieve the default, the rule that uses it, and the records that could be affected by a change. Before applying the edit, it could show the owner a prediction she can challenge.

> *You have seven sachets now. Changing the usual box size will leave seven on hand. Receiving one new box of ten will bring the total to seventeen.*

That brief exchange makes ethical transparency practical. The person who understands the business can assess the consequence without reading a database schema. She can also correct the proposal. Perhaps the new size applies to only one supplier.

The W3C provenance model offers a vocabulary for recording which activities produced particular records and who was responsible for them (W3C, 2013). A record of origin alone cannot settle whether the owner intended a correction or a new default. The system must preserve the decision or ask when the evidence is insufficient.

## The cost of remembering

Keeping every conversation indefinitely would create its own burden. A supplier's private message might explain the change, yet the application may need only the product, supplier, effective point, approved default, and source of approval. Retaining unrelated correspondence would expose more information than the task requires.

There is also a danger in preserving an incorrect interpretation. A rule recorded with confidence can mislead every subsequent editor. The owner needs a way to inspect it, correct it, and see which records relied on it. The record should distinguish an owner's instruction from an inference awaiting confirmation.

## A small experiment

Give independent editors the same working inventory application and change request. Give one group the source, tests, and ordinary documentation. Give the other the same materials plus a directly retrievable distinction between recorded quantities, defaults, and counting units. Withhold the original conversation from both groups.

Check the seven remaining sachets, the next receipt of ten, and a later exception involving a box of twelve. Then ask each editor to correct a genuine error in the first receipt. An editor that freezes every historical record would pass the first task and fail the second.

Measure incorrect changes, unnecessary questions, time spent reconstructing context, and the work required to maintain the additional record. If ordinary documentation performs equally well at lower cost, the case for a separate representation weakens.

## Conclusion

The shopkeeper should have to explain the new delivery once. Whether she must explain the old delivery again is a measure of how well her tool preserved the meaning of her work.

That gives Machine-First Languaging its first research question. What must a machine be able to retrieve and change independently so that the person directing it can move forward without repeatedly reconstructing the past?

## References

- Naur, P. (1985). [Programming as theory building](https://doi.org/10.1016/0165-6074\(85\)90032-8). *Microprocessing and Microprogramming*, 15(5), 253–261. *(Verified 2026-12-19 `[EST]`)*  
- World Wide Web Consortium. (2013). [PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/). W3C Recommendation. *(Verified 2026-12-19 `[EST]`)*
