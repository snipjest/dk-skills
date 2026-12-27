---
name: dk-grilling
description: Analyze a request or stress-test a plan, decision, or idea through interactive questions. Use when the user asks to discuss, analyze, brainstorm, or grill an unresolved proposal, without starting implementation.
---

# Grilling

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

## Look before you ask

In an existing project, read what the user referred to and the relevant code or material it connects to. Never ask what the project or their context already answers, or reopen what they've already decided.

An analysis request may need findings rather than an interview. First establish how the relevant parts work today and what the proposed change would touch. Ask a question only when the answer changes the outcome and the available material does not answer it.

For example, when asked to analyze button styles without changes, identify variants, usage sites, the reference style, and the affected scope. Do not start normalizing buttons.

## Decision rounds

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: give each question a short title and your recommended answer. Then wait for the user's answers before the next round.

Use the interactive question tool when available. Put the recommendation and its reason in the question, and provide an easy confirmation option. Word each confirmation question so "yes" accepts your recommended answer. Keep free-form answers available; do not steer an open-ended decision into false choices.

If no interactive tool is available, format a round like so:

```text
❓ Q1 — <question title>: <question>
➡️ <recommended answer and reason>

❓ Q2 — <question title>: <question>
➡️ <recommended answer and reason>
```

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. Look them up using the current context and targeted inspection. Recommend a subagent only when its focused contribution justifies a fresh context, and obtain permission before launching it. The _decisions_ are the user's: put each to them and wait.

Only what they said goes in as theirs. Anything you filled in goes in as your proposal, with your reason.

## Preserve substantial discussion

Use the shared context-continuity rules. Once working notes are authorized, update the task's `discussion.md` after each round, keeping decisions, reasons, constraints, significant rejected alternatives, and the remaining frontier.

Do not wait for a final specification to preserve a long discussion. Recommend continuation in a fresh session before starting substantial implementation or orchestration.

## Completion

The discussion is done when the frontier is empty: every material branch of the design tree visited, every necessary fact looked up, nothing left silently assumed. Present the agreed outcome and remaining limits. Do not act on it until the user confirms you have reached a shared understanding.

If the request was only analysis, report the findings and unresolved decisions and stop; exhaustive product design is not required.

Recommend a specification or plan when the shared sizing rules call for one. Do not create either or start implementation without the user's next instruction.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-grilling).
