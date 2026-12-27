---
name: dk-domain-modeling
description: Build and sharpen a project's domain model when concepts are ambiguous or a glossary or significant decision needs to change. Reading existing terminology alone does not require this skill.
---

# Domain Modeling

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

Actively build and sharpen the project's domain model as you design. This is the *active* discipline: challenging terms, inventing edge-case scenarios, and writing the glossary and decisions down the moment they crystallise. Merely reading an existing glossary for vocabulary is not this skill: this skill is for when you're changing the model, not just consuming it.

## File structure and authority

First read any existing project glossary, glossary map, and relevant ADRs. They remain authoritative project documents; do not silently replace them with a competing local definition.

New working materials belong under `.scratch/domain/`:

```text
.scratch/domain/
├── GLOSSARY.md
└── adr/
    └── 0001-<decision>.md
```

Create files lazily: only when you have something to write. Create a glossary when the first term is resolved, and an ADR directory only when the first ADR is needed.

If authoritative project documents already exist outside `.scratch/`, read and respect them. Record proposed changes under `.scratch/domain/` as proposals with links to the originals; do not present them as replacements. Ask for explicit permission before editing the project documents.

For genuinely separate contexts, follow an existing glossary map. A new local map and per-context files are useful only when several contexts actually need distinct definitions; do not manufacture that structure ahead of need.

## During the session

### Challenge against the glossary

When the user uses a term that conflicts with the existing language in `GLOSSARY.md`, call it out immediately. "Your glossary defines 'cancellation' as X, but you seem to mean Y. Which is it?"

Use the interactive question tool for the decision where available.

### Sharpen fuzzy language

When the user uses vague or overloaded terms, propose a precise canonical term. "You're saying 'account': do you mean the Customer or the User? Those are different things."

### Qualify generic nouns

When a generic noun (action, event, status, type) would mean two things in one context, **qualify** it with the concept that owns it: **Message Action**, not **Action**. Across contexts, leave it bare: the context already **qualifies** it.

### Discuss concrete scenarios

When domain relationships are being discussed, stress-test them with specific scenarios. Invent scenarios that probe edge cases and force the user to be precise about the boundaries between concepts.

Keep the scenarios relevant to the requested outcome. Do not invent a larger product merely to populate a glossary.

### Cross-reference with code

When the user states how something works, check whether the code agrees. If you find a contradiction, surface it: "Your code cancels entire Orders, but you just said partial cancellation is possible. Which is right?"

Distinguish current behavior from desired behavior; the existence of one does not settle the other.

### Update definitions as they are agreed

When a term is resolved, update the authorized local glossary right there. Don't batch these up: capture them as they happen. Use [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md). A broad read-only request still requires permission to write notes.

`GLOSSARY.md` should be totally devoid of implementation details. Do not treat `GLOSSARY.md` as a spec, a scratch pad, or a repository for implementation decisions. It is a glossary and nothing else.

### Offer ADRs sparingly

Only offer to create an ADR when all three are true:

1. **Hard to reverse**: the cost of changing your mind later is meaningful.
2. **Surprising without context**: a future reader will wonder "why did they do it this way?"
3. **The result of a real trade-off**: there were genuine alternatives and you picked one for specific reasons.

If any of the three is missing, skip the ADR. Offer it to the user rather than recording an unapproved decision as final. Use [ADR-FORMAT.md](ADR-FORMAT.md).

Do not rename code, refactor modules, or create a specification merely because a term was clarified.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-domain-modeling).
