**Two Black Boxes, One Discipline**

**Human Insight, Probabilistic AI, and Why "Explore Freely, Judge Strictly" Is the Work Ahead**

*Series:* simil-rarities *Core Idea Papers (Stage 1A · 2 of 2\) · Author: Thomas Hogan · Status: Exploratory Idea Paper (*Spark*)*

*Give the odd idea a hearing. Give it a hard question, too.*

Engineers use the phrase *black box* for a system you can watch from the outside without being able to trace everything happening inside. You see what goes in, and you see what comes out. The stretch in between stays partly hidden.

We talk as if artificial intelligence invented the black box. It did not. We have lived inside one our entire lives.

Your own mind is the first black box. Psychologists have known for decades that people often have far better access to *what* they concluded than to *how* they got there (Nisbett & Wilson, 1977). When an insight clicks after you step away from a problem, you feel its arrival with sudden clarity—and if someone asks how you found it, you assemble the cleanest story you can afterward. Sometimes that story matches what happened. Often it is a polished reconstruction.

Modern AI simply places a second black box directly beside our own. Engineers can inspect every parameter, weight, and activation inside a frontier model. Yet seeing billions of multiplications on disk is not the same as having a compact, human explanation of why a particular capability emerged or why a specific connection surfaced.

So here is the curiosity that drives this second paper:

**What happens when we stop demanding that either black box become transparent at the moment of discovery—and focus instead on how both of them explore, how both of them fool us, and how we can pair them wisely?**

**1\. Same Situation, Different Machinery**

Before going a step further, let's be plain about what we are *not* claiming.

Human minds and language models do not work the same way inside. A person thinks inside a living body, shaped by stakes, memory, love, fear, hunger, and a lifetime of real consequences. A language model computes statistical patterns across text and symbols. A person *feels* certainty; a model computes probability. A person lives with the aftermath of a bad decision; a frozen model does not even notice it was wrong unless someone feeds the correction back in.

Keeping that break in plain view is not a footnote—it is the anchor of honest comparison.

What the two systems *do* share is a functional rhythm across the **Three Planes** (Seed Paper 1):

**•**  On the **Infinite plane**, both reach their most surprising distant associations where rigid narrowing relaxes. In people, creative thought tends to happen when attention loosens—during incubation, wandering, or wide reading that connects distant memories outside conscious monitoring. In neural networks, knowledge is not locked in tidy filing cabinets; concepts overlap inside shared representational space (*superposition*), placing ideas from distant fields within direct mathematical reach of one another.

**•**  On the **Probable plane**, both rely on native filters that are remarkably fast—and dangerously easy to fool.

Look closely at that shared blind spot, because it is where most modern trouble with AI actually begins.

In people, genuine insight arrives with an unmistakable rush of certainty—the classic "Aha\!" feeling. Yet experiments show that **false insights feel identical to true ones** (Danek & Wiley, 2017). Your brain hands you the exact same emotional stamp of rightness for a brilliant dead end as for a real breakthrough.

In AI, the twin flaw is **fluency**. A language model is trained to produce coherent, confident, well-shaped prose. When it stumbles onto a real structural crossing across two distant fields, it delivers it smoothly. When it invents a plausible-sounding mirage that carries zero weight, it delivers that with the exact same smooth authority.

Neither black box is natively trustworthy on charm alone.

**2\. Holding Knowledge Is Not Connecting It**

If AI models already hold nearly every published discipline side by side, why aren't they effortlessly handing us breakthroughs every morning?

A striking 2026 study in *Nature Communications* gave an unusually sharp answer. Researchers R. Larraz and Avelino Corma ran a historical counterfactual using a single 7-billion-parameter open model (Qwen-2.5-7B), restricting it strictly to literature published before 1936 and asking it—across 250 trials—to work toward a major 1942 petroleum-chemistry breakthrough (fluid catalytic cracking).

Left to explore on its own, the model behaved remarkably like a cautious human specialist. It kept refining conventional chemistry close to home and succeeded only about **10% of the time**. When humans pointed its search across a boundary—toward grain silos and pneumatic transport—performance surged as high as **100%** on the exact same pre-1936 knowledge base.

It is one model of one size on one historical problem, so we should not overread the exact number. What it illuminates, though, is unmistakable: **holding distant knowledge is not the same as crossing the gap between them.** The missing ingredients sat inside the model the whole time, unvisited, until something nudged search across the fence.

And in the very same year, the other side of the coin appeared in mathematics—one of the few fields where strict checking can be automated line by line. Using **Lean** and its massive shared open library **Mathlib**—essentially an Infinite plane written down with an unforgiving logical referee standing at every door—AI models began making real cross-branch leaps. In May 2026, an internal OpenAI model disproved Paul Erdős's eighty-year-old unit-distance conjecture by bringing tools from algebraic number theory into discrete geometry, a crossing checked by outside mathematicians and then improved by human researchers within weeks. Later in 2026, formal-verification runs in Lean showed machines checking proofs millions of lines long—raising a brand-new human question when a result is machine-checked before any person fully understands *why* it holds.

Put those episodes side by side and the landscape of 2026 snaps into focus:

**•**  Leave an AI inside narrow defaults, and it stays near home—safe, polite, and blind to the bridge sitting one room over.

**•**  Turn it loose across distant fields without a filter, and it floods you with confident, lyrical nonsense.

**3\. Explore Freely, Judge Strictly**

Anyone who uses AI seriously has felt that squeeze: **creativity or reliability—pick one.**

Lock the system down to stop hallucinations, and you get *safe stagnation*: tidy repetitions of yesterday's consensus. Loosen the rails to invite fresh connections, and you get *reckless fluency*: endless surprising ideas, most of them smoothly wrong.

That trade-off is false. It happens only because we try to run two opposing jobs at the same dial setting.

![Plate 3 — Two Black Boxes: Explore Freely, Judge Strictly](./assets/simil-rarities-plate-3-two-black-boxes.png)

*Visual Concept Plate 3 — Conceptual illustration of the proposed "Explore freely, judge strictly" principle across human and AI systems (conceptual model, not empirical data).*

Look at how real discovery escapes the squeeze—in science, in engineering, and in human craft. First comes a wide, unhurried stretch of reaching far, entertaining odd pairings, and letting unfamiliar fields into the room without demanding premature justification. Then comes an unforgiving test at the door, where charm counts for nothing and most candidates die cheaply on paper.

That two-beat rhythm is the central working principle of simil-rarities:

**Explore freely, judge strictly.**

Give a system—human or artificial—wide latitude to roam across distant fields, even when the path stays partly opaque. Then refuse to trust or act on anything it brings back until it states a plain working relationship and a specific test that could prove it wrong.

Pulling those two jobs apart changes everything.

If you demand step-by-step transparency *while* exploring, only conventional answers survive—because familiar ideas are the easiest to justify on the spot. You choke the Infinite plane. Conversely, if you skip strict checking *after* exploring, persuasive noise walks straight into decisions. You break the Probable and Actual planes.

Decoupled, the two jobs stop fighting. **Simil-rarities work as both support and guardrail at once:**

**•**  As **support**, deliberately asking for distant fields breaks both human specialists and AI models out of local ruts.

**•**  As **guardrail**, demanding a stated working relationship and a falsifiable test exposes surface metaphors and bare coincidence before they cost anyone time, money, or safety.

And notice two crucial practical boundaries. First, **comparing a distant idea against the best local solution includes full permission to say no.** The goal is never to sound clever by forcing an exotic analogy onto an ordinary problem. Second, **the separation has to be real—different turns or different roles, not two opposing instructions crammed into a single prompt.** When you ask a person or an AI to invent wildly *and* reject conservatively in the same breath, two quiet traps appear: **premature rejection** (talking yourself out of a promising distant lead before it gets a fair build) and **asymmetric scrutiny** (spending all your critical energy tearing down the discarded stranger while letting the familiar winner walk through with its own flaws unhardened). True strictness puts the *chosen* solution under the exact same light as the rejected one.

**4\. Partnership First—and Four Questions You Can Use Tonight**

Right now, the strongest way to practice this discipline is neither human pride nor autonomous AI worship. It is a clean division of labor:

**AI widens the search across fields no single person could span. Independent tests verify what holds. Accountable people decide what enters the world.**

You do not need custom software or a laboratory to test this habit tonight. The next time you hit a stubborn problem—whether working alone, leading a team, or prompting an AI assistant—carry four plain questions into the room:

**1\.  Where else has this problem been encountered?** Look past your own field on purpose. Give an unfamiliar domain an honest hearing.

**2\.  What actually carries across?** Reject shared buzzwords and pretty metaphors. Name the working relationship—how parts interact and constrain one another in both places.

**3\.  What breaks our chosen fix—and what test would prove it wrong?** Compare the distant candidate against the best local solution under the same scrutiny, build a safeguard into the chosen design for its biggest practical limit (a test alone is not a safeguard), and state one concrete check that could make it fail.

**4\.  Who is responsible for what happens next?** Before acting on even a verified connection, name who answers to the people it touches, how reversible it is, and what you will watch for when reality starts talking back.

Notice how those four questions map directly onto the Three Planes—Question 1 opens the *Infinite* plane, Question 2 sharpens the *Probable* plane, Question 3 anchors the *Actual* plane, and Question 4 guards *Feedback* and human stewardship.

**5\. An Honest Edge**

There is one thing a principle like *explore freely, judge strictly* owes its readers: it has to submit to its own standard.

That distant fields have repeatedly handed each other breakthroughs is history. That the Three Planes and the three conditions sharpen how we recognize and filter them is an argument. Whether deliberately guiding an AI with this habit actually produces sounder solutions than ordinary structured prompting—without hurting everyday within-field problems—is an **open hypothesis**, and it deserves a real blind test rather than a confident sales pitch.

That is where our research path goes next—and our first round of blind AI-judge pilots already proved why submitting a principle to its own test matters. When we tested a single-turn version of cross-domain guided prompting against direct structured prompting on a frontier model, the single-turn prompt did *not* outperform direct prompting. Instead, it revealed two concrete failure modes: the model rejected the distant analogy almost every time—even on a problem where it surfaced the exact real-world crossing—and spent its critical attention critiquing the rejected analogy rather than hardening its chosen solution. That pilot finding (still awaiting future independent human scoring and a clean two-turn follow-up) sharpened the whole discipline: **decoupling exploration from strict, symmetrical judgment cannot be a slogan inside one prompt; it has to be built into separate turns and separate roles.** Examining where bridges collapse—including our own first prompting habit—is the only honest way to build one that holds.
