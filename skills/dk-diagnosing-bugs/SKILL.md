---
name: dk-diagnosing-bugs
description: Diagnose a reported bug, failed check, or performance regression through reproduction and falsifiable hypotheses. Use when something is broken, throwing, failing, or slow; respect diagnose-only requests.
---

# Diagnosing Bugs

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

A discipline for hard bugs. Skip phases only when explicitly justified. A request to diagnose authorizes investigation, not necessarily a fix. Apply an implementation request only to its assigned scope.

When exploring the codebase, read `GLOSSARY.md` if it exists and is relevant, and check existing ADRs in the area you're touching. Do not require creating either.

## Redact

This skill has you show commands, outputs and captured artifacts. **Redact every secret first**: write `<REDACTED>` in its place. Build loops against env vars, so the credential stays in the environment rather than in what you show. Captured artifacts carry auth headers: quote only the lines that carry the signal.

If the redacted output is not enough to diagnose the bug, say so and ask the user.

## Phase 1: Build a feedback loop

If you have a **tight** pass/fail signal for the bug (one that goes red on _this_ bug), you will find the cause; hypothesis-testing and instrumentation consume that signal.

Choose the smallest available way to observe the user's exact symptom:

1. An existing test at a seam that reaches the bug.
2. A curl / HTTP script against a running dev server.
3. A CLI invocation with a fixture input and an expected output.
4. Browser steps that check the specific DOM, console, network, or visual symptom.
5. A redacted captured trace or a focused throwaway harness.
6. A differential run of the same input through working and failing versions.

Prefer an agent-runnable check, but a concrete, observed manual browser reproduction is acceptable. A new automated test and new testing infrastructure are not prerequisites.

Save authorized diagnostic scripts and captured artifacts under the task's `.scratch/` directory. Do not run Git bisection, change branches, mutate production, install tools, or access new external systems without the necessary separate permission.

### Tighten the loop

- Can I make it faster? Narrow the scope and reuse setup.
- Can I make the signal sharper? Assert the specific symptom, not "didn't crash".
- Can I make it more deterministic? Control time, seeds, input, and environment where feasible.

For non-deterministic bugs, aim for a measurable, higher reproduction rate. Report the observed frequency rather than claiming determinism.

If you cannot reproduce the symptom, stop and say so explicitly. List what you tried and ask for the missing environment, a redacted captured artifact, or permission for targeted instrumentation. Collect evidence rather than implementing a speculative fix.

Phase 1 is done when a check or explicit scenario has actually been run and observed, reaches the real bug, and can distinguish the failing symptom from the corrected behavior. Record the invocation or steps and the result.

## Phase 2: Reproduce and minimise

Confirm:

- The failure is the one the user described, not a nearby different bug.
- It recurs reliably enough to investigate, with frequency stated when flaky.
- The exact symptom is captured for later verification.

Shrink the reproduction to the smallest scenario that still fails. Cut inputs, callers, configuration, data, and steps **one at a time**, re-running the loop after each cut. Keep a safe copy of original inputs; do not alter user data to minimise a reproduction.

Done when the remaining elements are necessary to expose the failure, or a further reduction is impractical and that limit is explicit.

## Phase 3: Hypothesise

Generate **3–5 ranked hypotheses** before testing any of them. Single-hypothesis generation anchors on the first plausible idea.

Each hypothesis must be **falsifiable**: state the prediction it makes.

> If <X> is the cause, then <changing Y> will make the bug disappear / <changing Z> will make it worse.

If you cannot state the prediction, the hypothesis is a vibe: discard or sharpen it.

Show the ranked list to the user. Their domain knowledge may change the ranking. Continue with safe investigation already authorized; wait when a decision or additional permission is needed.

## Phase 4: Instrument

Each probe must map to a specific prediction from Phase 3. **Change one variable at a time.**

Prefer debugger / REPL inspection where supported, then targeted logs at boundaries that distinguish hypotheses. Tag every temporary debug log with a unique prefix, e.g. `[DEBUG-a4f2]`, so your own instrumentation can be identified later.

**Performance branch:** establish a baseline measurement first: timing harness, profiler, query plan, or another relevant measurement. Measure first, fix second.

## Phase 5: Fix and verify

State the confirmed cause and the evidence. If the assignment is diagnosis-only, report the finding and proposed fix, then stop.

When a fix is authorized:

1. Preserve the observed failing case.
2. Apply the smallest root-cause fix through the relevant callers.
3. Re-run the reduced case.
4. Re-run the original, un-minimised scenario.
5. Run relevant existing regression checks.

A new regression test is optional, not an automatic TDD requirement. If useful, propose it at a seam that exercises the real call-site pattern. Do not use a shallow test as evidence for a behavior it cannot exercise.

If attempted fixes repeat without progress, stop, list the evidence and ruled-out hypotheses, and propose the next investigation. Do not endlessly replace workers or broaden the refactor.

## Phase 6: Close the investigation

- Re-run the original scenario and state the actual result.
- Remove only temporary code instrumentation you introduced, without disturbing user edits.
- Preserve diagnostic working artifacts under `.scratch/`; do not automatically delete files or prototypes.
- State the confirmed cause, checks, and remaining uncertainty in the report and existing plan or discussion record.
- Do not commit or create a PR.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-diagnosing-bugs).
