# ADR Format

New local ADRs live in `.scratch/domain/adr/` and use sequential numbering: `0001-slug.md`, `0002-slug.md`, etc. For genuinely separate local contexts, use their agreed directory.

Create the directory lazily: only when the first ADR is needed and the user has agreed to recording it.

## Template

```markdown
# <Short title of the decision>

<1–3 sentences: what's the context, what did we decide, and why.>
```

That's it. An ADR can be a single paragraph. The value is in recording *that* a decision was made and *why*, not in filling out sections.

## Optional sections

Only include these when they add genuine value. Most ADRs won't need them.

- **Considered Options**: only when the rejected alternatives are worth remembering.
- **Consequences**: only when non-obvious downstream effects need to be called out.
- **Status / Supersedes**: when a proposal or replacement needs to be distinguished from an approved current decision.

## When a decision changes

The code says _what_ the app does, and stays the source of truth for it. An ADR adds _why_.

Record a genuinely new decision and link the old and new records, marking the old one superseded. Do not automatically delete the old ADR: these local files are ignored by Git, and the original author's reliance on Git history would lose the record here.

Changes to authoritative ADRs outside `.scratch/` require explicit permission. Local proposed changes must not be presented as already accepted project policy.

## Numbering

Scan the actual target directory for its highest existing number and increment by one. Do not renumber or overwrite existing records.

## When to offer an ADR

All three must be true:

1. **Hard to reverse**: the cost of changing your mind later is meaningful.
2. **Surprising without context**: a future reader will wonder why it was done this way.
3. **The result of a real trade-off**: there were genuine alternatives, chosen between for specific reasons.

Potential examples include architectural shape, integration patterns, technology choices with meaningful lock-in, non-obvious scope boundaries, deliberate deviations from the obvious approach, and important constraints not visible in code.

If a decision is easy to reverse, unsurprising, or had no real alternative, skip the ADR.

Source and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-domain-modeling).
