---
name: dk-writing-plans
description: Write an implementation plan from agreed requirements when the user explicitly asks for a plan.
disable-model-invocation: true
---

# Writing Plans

Read [the shared workflow](../dk-ask/shared/workflow.md) first. Creating a plan does not authorize implementation.

## Overview

Write implementation plans for an engineer who has not seen this codebase or this spec. Document the decisions the implementer cannot make alone; leave routine implementation choices to them. DRY. YAGNI.

A plan is the set of decisions the implementer cannot make alone. A plan longer than the code it describes has written the code instead.

Work from whatever is already in the conversation context. Read the specification and discussion record when needed; inspect relevant current code if it has not already been studied. Do not repeat whole-repository research merely because this is a new stage.

## Scope and task boundaries

If the requirements cover independent projects, suggest separate plans and agree the scope. Each plan should produce working, verifiable software on its own.

Break the work into **tracer-bullet vertical slices**:

- Each slice cuts a narrow but COMPLETE path through the layers needed for its behavior, not a horizontal slice of one layer.
- A completed slice is demoable or verifiable on its own.
- Each slice is sized to fit in a single fresh context window.
- Fold setup, configuration, scaffolding, and documentation into the deliverable that needs them.
- Declare only the dependencies that actually block a task.

Wide mechanical migrations are the exception. Where a single change breaks many callers, consider **expand–contract**: add the new form beside the old, migrate callers in verifiable batches, then remove the old form once no caller remains. Do not create an integration branch automatically; if intermediate states cannot work independently, explain the integration constraint and agree how to handle it.

In existing codebases, follow established patterns. Do not add a prefactoring task unless it is needed for the requested outcome. Identify known files and interfaces; distinguish verified details from material the implementer still needs to locate.

For responsive UI, default to three representative viewport widths: mobile, tablet, and desktop, chosen from the project's layouts and design references. Add widths only for a specific risk. Check affected breakpoint transitions separately rather than repeating the full behavior suite at every width.

## Plan template

Save to the authorized `.scratch/<topic>/plan.md`. Once the plan exists, keep current status, progress, and the next step only in this file. `discussion.md` keeps decisions and reasons, not a second status log.

```markdown
# <Feature> Implementation Plan

**Status:** draft / approved by user
**Goal:** <one sentence>
**Spec / requirements:** <path or explicit request>
**Architecture:** <agreed approach>
**Tech Stack:** <relevant technologies>
**Execution method:** not selected / <user-selected method and scope>

## Global Constraints

The project's agreed constraints, with exact values from the requirements.
Reference authoritative material rather than copying it wholesale.

## Verification and Review

How the result will be checked, including visual preservation if required.
Independent review: not authorized / <agreed checkpoints>.
Important failure modes and the task responsible for checking each.

## Tasks

### Task 1: <independently verifiable result>

**Status:** pending / in progress / blocked / done
**Blocked by:** none / <task IDs and the reason>
**What it delivers:** <complete observable behavior>
**Known files / areas:** <verified paths or the relevant responsibility>
**Interfaces:** <agreed inputs, outputs, and neighboring task contracts>
**Acceptance criteria:**
- [ ] <observable result>
**Verification:** <existing command or concrete browser/manual scenario,
expected result, and limits>
**Implementation notes:** <only decisions needed to avoid guessing;
omit when no additional decision is needed>
**Result when done:** <concise verified outcome, checks, limits, and links
to needed evidence>

## Progress and Continuation

**Updated:** <date and time>
**Completed and verified:** <task IDs and brief outcomes>
**Open decisions / blockers:** <what prevents progress>
**Next step:** <task or decision>
**Relevant artifacts:** <links to documents and needed files in tmp/>
```

Omit irrelevant fields rather than filling the plan with boilerplate. Keep one concise result per completed task, not a chronicle of intermediate runs or command logs. Put auxiliary files in `.scratch/<topic>/tmp/` and link only those needed for comparison, continuation, or a failure. Keep the continuation summary current without copying details already in the task results. Do not turn each task into a fixed test/code/commit recipe. Precise paths and signatures belong here only when known and useful. A code block is justified for an agreed prototype-derived decision that prose would obscure, not for writing the future implementation.

Ask the user whether the granularity feels right, the blocking edges are correct, and any tasks should be merged or split. Iterate until the user approves the breakdown; do not dispatch a plan reviewer automatically.

## Self-review

This is a checklist you run yourself — not a subagent dispatch.

1. **Spec coverage:** Can you point to a task for each agreed requirement? Fix gaps.
2. **Task scan:** Does each task have a concrete deliverable and acceptance check, without unnecessary implementation recipes?
3. **Type consistency:** Do agreed types, signatures, and property names match across tasks?
4. **Failure modes:** Does each relevant risk have an owning task and a suitable check? Do not invent a fixed number of risks or require new tests for every one.
5. **Proportion:** Remove repetition and code transcripts; preserve decisions the executor needs.
6. **Fresh-context readiness:** Can a task be assigned with the global constraints and relevant references, without reconstructing the whole discussion?

## Execution handoff

Link the plan for the user to read. Recommend an execution method using this plan's actual dependencies and risks:

- **Current agent:** least coordination, shared context; suitable when the work fits.
- **Fresh sessions by portion:** the user assigns self-contained tasks with a clean context.
- **Orchestration:** delegated tasks with agreed concurrency; useful only when the context and coordination cost are justified.

If a method was already selected, preserve it. Otherwise ask the user to choose, using the interactive tool. Explain which method you recommend and why. Sequential or parallel execution and worker count are choices for this plan, not universal defaults.

Wait for plan approval and an execution instruction. Review or mode selection alone does not start implementation.
