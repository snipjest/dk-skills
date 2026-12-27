# Design It Twice

When the user wants to explore alternative interfaces for a chosen candidate, compare materially different designs. Your first idea is unlikely to be the best.

This is design work, not permission to implement. Parallel subagents are an option requiring explicit agreement, not the default.

## 1. Frame the problem space

Explain:

- the constraints any new interface must satisfy;
- the relevant callers and real usage;
- the dependencies and categories from [DEEPENING.md](DEEPENING.md);
- a rough illustrative sketch only if it makes the constraints clearer.

Ground the comparison in the current task. Do not add hypothetical future requirements to manufacture a more flexible design.

## 2. Agree the method and compare alternatives

Recommend whether the current agent can compare designs directly or fresh independent designers justify their context cost. If proposing delegation, agree scope, count, and concurrency first.

Use genuinely different applicable emphases, such as:

- minimizing the interface and maximizing leverage per entry point;
- supporting the actual agreed usage variations;
- making the most common caller trivial;
- placing a seam appropriately for a real external dependency.

Do not automatically launch the original three-or-more designers. Give any authorized designer a bounded brief with relevant code, constraints, dependency facts, and the architecture and domain terms needed for this task.

Each design should show:

1. The interface: types, methods, parameters, invariants, ordering, and error modes.
2. A concrete usage example.
3. What the implementation hides.
4. The dependency strategy, without speculative adapters.
5. Trade-offs: where leverage is high and where it is thin.

## 3. Present and compare

Present designs so the user can absorb each one, then compare them in prose. Contrast by **depth** (leverage at the interface), **locality** (where change concentrates), and **seam placement**.

After comparing, give your own recommendation: which design you think is strongest and why. If elements from different designs would combine well, propose a hybrid.

Record an agreed decision in the existing discussion or plan. Do not implement it, create a specification, or launch another review without the appropriate instruction.

Source and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-codebase-design).
