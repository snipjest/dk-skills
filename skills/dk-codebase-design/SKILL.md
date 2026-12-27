---
name: dk-codebase-design
description: Use as a reference when designing or changing a module interface, considering a concrete deepening opportunity, or comparing alternative interfaces. It does not authorize refactoring or new abstractions.
---

# Codebase Design

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

Design **deep modules**: a lot of behaviour behind a small interface, placed at a clean seam, testable through that interface. The aim is leverage for callers, locality for maintainers, and testability for everyone.

Apply this reference to the current design question, not as a mandatory project-wide restructuring pass. Preserve established framework and project vocabulary: a Vue component can still be called a component. The definitions below clarify architectural reasoning; they are not a renaming rule.

## Glossary

**Module**: anything with an interface and an implementation. Deliberately scale-agnostic: a function, class, package, or tier-spanning slice.

**Interface**: everything a caller must know to use the module correctly: the type signature, but also invariants, ordering constraints, error modes, required configuration, and performance characteristics.

**Implementation**: what's inside a module, its body of code. Distinct from **Adapter**: a thing can be a small adapter with a large implementation (a Postgres repo) or a large adapter with a small implementation (an in-memory fake). Reach for "adapter" when the seam is the topic; "implementation" otherwise.

**Depth**: leverage at the interface. The amount of behaviour a caller (or test) can exercise per unit of interface they have to learn. A module is **deep** when a large amount of behaviour sits behind a small interface, **shallow** when the interface is nearly as complex as the implementation.

**Seam** _(Michael Feathers)_: a place where you can alter behaviour without editing in that place; the *location* at which a module's interface lives. Where to put the seam is its own design decision, distinct from what goes behind it.

**Adapter**: a concrete thing that satisfies an interface at a seam. Describes *role* (what slot it fills), not substance (what's inside).

**Leverage**: what callers get from depth. More capability per unit of interface they learn. One implementation pays back across N call sites and M tests.

**Locality**: what maintainers get from depth. Change, bugs, knowledge, and verification concentrate in one place rather than spreading across callers. Fix once, fixed everywhere.

## Deep versus shallow

A **deep module** hides substantial behavior behind a small interface. A **shallow module** exposes almost as much complexity as it implements.

When designing an interface, ask:

- Can I reduce the number of methods?
- Can I simplify the parameters?
- Can I hide more complexity inside?

Do not reduce the surface by hiding required information, swallowing errors, or combining unrelated responsibilities.

## Principles

- **Depth is a property of the interface, not the implementation.** A deep module can be internally composed of small, mockable, swappable parts; they just aren't part of the interface. A module can have **internal seams** (private to its implementation, used by its own tests) as well as the **external seam** at its interface.
- **The deletion test.** Imagine deleting the module. If complexity vanishes, it was a pass-through. If complexity reappears across N callers, it was earning its keep.
- **The interface is the test surface.** Callers and tests cross the same seam. If you want to test *past* the interface, the module is probably the wrong shape.
- **One adapter means a hypothetical seam. Two adapters means a real one.** Don't introduce a seam unless something actually varies across it.

These are design heuristics, not permission to add adapters, rewrite callers, or delete existing coverage. Prefer the smallest design that solves the agreed problem.

## Designing for testability

Good interfaces make testing natural:

1. **Accept dependencies, don't create them.** Where dependency ownership is the real design issue, make the required collaborator explicit instead of constructing a hard-coded external service inside the logic.
2. **Return results, don't produce side effects.** Prefer explicit results for calculations; keep necessary effects at an appropriate, understandable location.
3. **Small surface area.** Fewer methods = fewer tests needed. Fewer params = simpler test setup.

Follow the framework's established dependency patterns. Do not introduce dependency injection or mandatory tests into every function merely because this reference describes testability.

## Relationships

- A **Module** has exactly one **Interface** (the surface it presents to callers and tests).
- **Depth** is a property of a **Module**, measured against its **Interface**.
- A **Seam** is where a **Module**'s **Interface** lives.
- An **Adapter** sits at a **Seam** and satisfies the **Interface**.
- **Depth** produces **Leverage** for callers and **Locality** for maintainers.

## Rejected framings

- **Depth as ratio of implementation-lines to interface-lines**: rewards padding the implementation. Use depth-as-leverage instead.
- **"Interface" as the TypeScript `interface` keyword or a class's public methods**: too narrow: interface here includes every fact a caller must know.
- Confusing an architectural seam with a domain's bounded context. Explain the distinction when it matters rather than banning the project's normal vocabulary.

## Going deeper

- For a concrete deepening question with dependencies, read [DEEPENING.md](DEEPENING.md).
- When the user wants alternative interfaces, read [DESIGN-IT-TWICE.md](DESIGN-IT-TWICE.md). Agree the comparison and any delegated execution first.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-codebase-design).
