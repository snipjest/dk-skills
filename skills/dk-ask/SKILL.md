---
name: dk-ask
description: Ask which personal skill or workflow fits the current situation and what the next step should be.
disable-model-invocation: true
---

# Ask

Read [the shared workflow](shared/workflow.md) first.

You don't remember every skill, so ask.

Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only.

A **flow** is a path through the skills. Recommend the path that fits the user's actual request and current artifacts, not every stage the system can perform.

## Find the current point

Use the request and existing authorized discussion, map, specification, or plan. Inspect relevant material before asking the user for facts already available.

Distinguish:

- a request for analysis from permission to change code;
- an unresolved outcome from a clear implementation task;
- multi-step execution from decisions that themselves span several sessions;
- current-context capacity from the durability of saved state.

When a material decision is missing, use the interactive question tool with a recommendation. Do not start a full interview just to recommend a route.

## Main flow

1. Clarify an unresolved idea with [dk-grilling](../dk-grilling/SKILL.md).
2. If a necessary fact is external, recommend [dk-research](../dk-research/SKILL.md). If a question needs a runnable answer, recommend [dk-prototype](../dk-prototype/SKILL.md).
3. If the decisions themselves will not fit one session, recommend [dk-wayfinder](../dk-wayfinder/SKILL.md), not an execution plan full of guesses.
4. For a multi-session build, recommend [dk-to-spec](../dk-to-spec/SKILL.md), then [dk-writing-plans](../dk-writing-plans/SKILL.md), each only on the user's command. Multi-step work may need a plan without a separate specification; a change shown whole may need neither.
5. Once the outcome and assigned scope are clear, recommend [dk-implement](../dk-implement/SKILL.md). For planned work, explain the execution-method choice and let the user select it.
6. Verification is part of implementation. Independent [dk-code-review](../dk-code-review/SKILL.md) is proposed for a substantial stage, not automatically launched per task.

No automatic commits, PRs, integration, or cleanup close this flow.

## Other entries

| Situation | Relevant skill |
|---|---|
| Something is broken or slow | [dk-diagnosing-bugs](../dk-diagnosing-bugs/SKILL.md) |
| Domain words or a significant decision need sharpening | [dk-domain-modeling](../dk-domain-modeling/SKILL.md) |
| A real module/interface design question | [dk-codebase-design](../dk-codebase-design/SKILL.md) |
| A session went poorly or agent-environment improvements are wanted | [dk-retro](../dk-retro/SKILL.md) |
| Instructions or skills need writing or revision | [dk-writing-for-agents](../dk-writing-for-agents/SKILL.md) |
| Work must be handed to another session, tool, or person | [dk-handoff](../dk-handoff/SKILL.md) |
| A backend implementation task must be handed off from completed frontend work | [dk-backend-notes](../dk-backend-notes/SKILL.md) |
| The user explicitly asks to group changes, stage them, or commit | [dk-git-commits](../dk-git-commits/SKILL.md) |
| A coding task needs the smallest complete, readable solution | [dk-ponytail](../dk-ponytail/SKILL.md), a cross-cutting approach, not a separate stage |
| The user asks to connect Figma MCP only to the selected project | [dk-figma-mcp](../dk-figma-mcp/SKILL.md), adapted to the active client with read-only use by default |
| Dependency compatibility or package updates need assessment or execution | [dk-package-updates](../dk-package-updates/SKILL.md), within the user's assessment-only or update scope |

These are optional entries and references, not extra gates for every task.

The instruction bodies of `dk-backend-notes`, `dk-git-commits`, and `dk-package-updates` are preserved; their technical names use the pack's `dk-` prefix. Apply the shared workflow's integration rules without treating a recommendation as permission to execute them.

## Context boundaries

Recommend the next context boundary using the shared continuity rules. Long discussion, specification, and planning need not stay in one window.

For substantial implementation or orchestration after a long discussion, recommend a fresh session with the saved artifacts. Do not move sessions, clear context, compact, or spawn workers on the user's behalf merely because this router recommended them.

## Output and stop

Give a concise answer:

1. Where the work is now.
2. The recommended next skill or action and why.
3. The minimal inputs it needs.
4. Any decision or permission still needed.

This router recommends; it does not invoke the next permission-gated stage. Do not turn a route recommendation into an automatic chain.

Source wording and personal changes: [SOURCES.md](SOURCES.md#dk-ask).
