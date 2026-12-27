# Receiving review feedback

Read when review comments have been supplied. Evaluating comments does not authorize changing code; use the user's actual assignment.

**Core principle:** Verify before implementing. Ask before assuming. Technical correctness over social comfort.

## Response pattern

1. READ: Complete feedback without reacting.
2. UNDERSTAND: Restate the requirement in your own words, or ask.
3. VERIFY: Check against codebase reality.
4. EVALUATE: Technically sound for THIS codebase?
5. RESPOND: Technical acknowledgment or reasoned pushback.
6. IMPLEMENT: Only when authorized, one item at a time, checking each.

Check whether the suggestion is correct for this codebase, breaks existing functionality, conflicts with compatibility requirements, or contradicts an agreed decision. Use code and evidence rather than automatic agreement.

If a material item is unclear, clarify it before implementing fixes that may depend on it. If you cannot verify a claim, state what evidence is missing. If feedback conflicts with the user's prior decision, discuss that conflict before changing it.

For proposed extra functionality, inspect actual usage. A reviewer's preference is not a requirement; avoid features or abstractions the task does not need.

For authorized fixes, handle blocking defects first, then the remaining agreed items. Verify each affected behavior and relevant regressions. Report mistaken or deferred findings with their reason.

Do not start repeated independent review automatically. If fixes repeat without progress, show the unresolved evidence and ask for direction. Keep Git and external publication under the user's control.

Source wording: Superpowers `receiving-code-review`; adaptation details and license in [SOURCES.md](../dk-ask/SOURCES.md#dk-code-review).
