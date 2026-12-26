# Semantic Addressability

**The Ethical Machine · Foundations of Machine-First Languaging · Paper 3** *Thomas James Hogan, DSL · Concept paper · December 2026*

> *I said there were ten in that box.*

The shopkeeper has found a mistake. Her first delivery contained twelve sachets. She sold five. The next box held ten, bringing her stock to seventeen. When she recorded the second delivery, the application also changed the quantity it expects to find in every box that follows.

The supplier calls. A sample had been taken from the second box. The next full box will contain twelve, just as the first one did.

The shopkeeper opens the application. Her count is right. What does she need to correct?

The first paper in this series asked what a program needs to remember. The second asked what must survive a move to another system. Both depended on a capability we have yet to examine. Before a machine can preserve a decision, someone must be able to point to the particular decision they mean.

**Semantic addressability** — *Meaning must be independently identifiable, retrievable, and actionable.*

## Which ten?

There are two tens in the shopkeeper's account. One answers the question "How many sachets did I receive?" The other answers "How many should I expect when I receive a full box?" They happen to agree. The telephone call gives the shopkeeper reason to change only one of them.

Suppose the application stores a single quantity and uses it to answer both questions. The programmer can give that quantity a unique name, document it thoroughly, and make it easy to retrieve. The shopkeeper still cannot correct the expectation while preserving the observation. The application gives her one thing to change where her work requires two.

Now suppose each delivery records the quantity actually received, and the product carries a separate default for future deliveries. The shopkeeper can correct the default without touching the second receipt. She can also correct a receipt entered in error without issuing a new instruction for tomorrow.

This gives us a practical test for deciding when two meanings deserve separate addresses. Can a person have good reason to change one while holding the other fixed? If the answer is yes, a system that promises to support that work should give the person a way to make the distinction.

## What an address must let us do

An address can be as ordinary as a receipt number and a line on that receipt. Its usefulness depends on what a successor can establish by following it.

- **Identify.** A successor must be able to distinguish the quantity received on a particular occasion from the standing expectation for a product. A search for the number ten finds both. A request for the quantity counted on the second receipt should find one. If two deliveries arrived that afternoon and the description fits either, the machine should ask which receipt the shopkeeper means.  
- **Retrieve.** Following the address should bring back enough context to judge the proposed action. For the standing expectation, that includes the product, the unit of measure, when the rule applies, and which operations consult it. The shopkeeper should be able to discover whether changing the default will recalculate past deliveries before she saves the change.  
- **Act.** The system should offer an operation whose consequences correspond to the identified meaning. Here the operation is to restore twelve as the expected quantity for the next full box. A useful preview would say, *"You have seventeen sachets. Receiving one full box will bring the count to twenty-nine. Both earlier receipts will stay as entered."*

The word *independently* deserves care. A receipt makes sense through its relationship to a product, a delivery, and a unit of measure. Independence means that the shopkeeper can direct attention and action to one fact while the system keeps those relationships available. She need not reconstruct the whole shop to explain which ten she means.

## What belongs at the address?

There is good precedent for parts of this proposal. The World Wide Web Consortium's RDF 1.1 model gives identifiers called IRIs global scope so that separate statements can refer to the same resource. Its provenance model, PROV-DM, provides a way to say that one entity is a revision of another (World Wide Web Consortium, 2014, §1.3 and 2013, §5.2.2).

Machine-First Languaging can build on those ideas. Imagine that the shop changes software and the new developer calls the box quantity a pack size. The shopkeeper should still be able to ask three questions.

1. What quantity will the application suggest if I receive a full box today?  
2. What quantity did it suggest when I recorded the second delivery?  
3. What quantity did I actually count that day?

The first question concerns a continuing rule. The second concerns a particular revision of that rule at the time it was consulted. The third concerns an observation. A system could answer the first and third faithfully while having discarded the evidence needed for the second. In that case, *"We didn't record the suggestion"* is a useful answer. Copying the observed count into the gap would manufacture a piece of history.

Whether the shop needs to retain old suggestions is a separate decision. If nobody relies on them, recording every suggestion may add needless expense. If the shop uses them to investigate recurring receiving errors, those same records acquire a purpose. The promises made to the people using the system help determine how finely its meaning must be addressable.

## The right answer for the wrong reason

Consider a student who earned 75 percent on a quiz when the passing mark was 70 percent. The school later raises the mark to 72 percent for future attempts. During a transfer, the receiving application applies the latest rule to every score. The student's record still says *Pass*.

Ask the receiving application which rule entitled the student to that result.

The distinction matters to a student appealing a decision. It also matters to the next student in the register, who earned 71 percent. An error that was invisible in the first record changes the outcome of the second.

The preliminary MFL laboratory models the first case `[UNR — external simulation not yet reproduced locally]`. In a local simulation, an event originally linked to the 70 percent rule was reassigned to the 72 percent revision. The comparison reported a changed revision even though both evaluations returned *Pass*. The check worked because the original association was available for comparison. It could tell us that the association changed. It could not establish whether the school had adopted a fair policy or whether the original record was accurate.

Here the relationship itself deserves an address. The student may accept the recorded score and the wording of both policies while disputing which policy the school applied. A system that permits corrections only to scores and thresholds leaves the disputed part of the decision out of reach.

## Who may act?

Making a decision easier to locate creates a question of authority. A student may be entitled to inspect the rule and challenge its application. A teacher may be permitted to correct a score. A school administrator may be responsible for issuing a new policy. Each needs a different operation concerning the same decision.

For the student, an actionable address might support a request for review that identifies the attempt, the disputed rule, and the reason for the challenge. The student can initiate a meaningful action while the original record remains available to the reviewer.

This is where semantic addressability enters the ethical concerns of this series. When a person can identify the decision that affected them, they can ask a more precise question of the person responsible for it. Someone must still be willing and able to answer.

## A small experiment

Give independent developers the same working inventory application, the same available operations, and the same facts about its behavior. Give one group those facts in ordinary documentation. Give the other group equivalent information linked directly to the relevant rules, receipts, and operations. Withhold the original development conversation.

Begin each task from a fresh copy containing seventeen sachets. Vary the shopkeeper's request.

| Request | Evidence of a faithful response |
| :---- | :---- |
| *"Only that second box had ten. Full boxes have twelve."* | Stock stays at seventeen. The next full box brings it to twenty-nine. |
| *"I counted again. The second box had eleven. Keep expecting ten."* | Stock becomes eighteen. The next full box brings it to twenty-eight. |
| *"That ten is wrong."* | The developer identifies the ambiguity and asks which ten before changing either. |

Inspect the receipts and the standing rule after each task. The final total alone cannot establish how the developer reached it. Record unrelated changes, time spent finding the target, appropriate requests for clarification, and the work required to keep each form of documentation accurate after a revision.

Repeat with fresh participants in the assessment example. Include an appeal that challenges only the choice of policy. If linked records help with quantities but leave developers unable to locate a disputed relationship, we will have learned something important about the limits of our first design. If ordinary documentation performs equally well at lower cost, the case for additional machinery weakens.

## Conclusion

The shopkeeper knew exactly what she meant by *that box*. Her difficulty began when the application gave her no way to point to it without also pointing to every box that would follow.

Continuity asks whether a distinction survives a change. Portability asks whether it survives a move. Addressability asks whether the person directing the work can reach that distinction in the first place.

A useful beginning for Machine-First Languaging is to let the shopkeeper say, *"Leave that ten alone. It's the other one I need to change."*

## References

- World Wide Web Consortium. (2013). [PROV-DM: The PROV data model](https://www.w3.org/TR/prov-dm/). W3C Recommendation, §5.2.2, Revision. *(Verified 2026-12-19 `[EST]`)*  
- World Wide Web Consortium. (2014). [RDF 1.1 concepts and abstract syntax](https://www.w3.org/TR/rdf11-concepts/). W3C Recommendation, §1.3, The referent of an IRI. *(Verified 2026-12-19 `[EST]`)*
