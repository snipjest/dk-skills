# GLOSSARY.md Format

## Structure

```markdown
# <Context Name>

<One or two sentences describing this context and why it exists.>

## Language

**Order**:
<A one or two sentence description of the term>
_Avoid_: Purchase, transaction

**Invoice**:
A request for payment for an **Order**, sent to its **Customer** after delivery.
_Avoid_: Bill, payment request

**Customer**:
A person or organization that places an **Order**.
_Avoid_: Client, buyer, account
```

Use the project's own terms, not these illustrative commerce terms.

## Rules

- **Be opinionated.** When multiple words exist for the same concept, pick the best one and list the others under `_Avoid_`.
- **Keep definitions tight.** One or two sentences max. Define what it IS, not what it does.
- **Bold other glossary terms inside a definition.** When a definition mentions another term, write it as `**Order**`, and let the sentence around it say how the two relate.
- **Only include terms specific to this project's context.** General programming concepts (timeouts, error types, utility patterns) don't belong even if the project uses them extensively. Before adding a term, ask: is this a concept unique to this context, or a general programming concept? Only the former belongs.
- **Group terms under subheadings** when natural clusters emerge. If all terms belong to a single cohesive area, a flat list is fine.

## Single versus multiple contexts

Prefer one local `.scratch/domain/GLOSSARY.md` unless separate contexts actually exist.

If the project already has `GLOSSARY-MAP.md`, read it to locate authoritative definitions. Infer the context from the task; ask only when the distinction affects the meaning and remains unclear.

If several new local contexts genuinely need separate language, a `.scratch/domain/GLOSSARY-MAP.md` can link to `.scratch/domain/<context>/GLOSSARY.md` and state their relationships. Create it lazily, not as setup boilerplate.

If an authoritative glossary already exists, new proposed definitions must be labelled as proposals and linked to that source. Do not maintain two competing approved definitions.

Source and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-domain-modeling).
