---
name: dk-retro
description: Review an agent session's observable behavior and suggest improvements to its environment when the user explicitly requests a retrospective or an investigation.
disable-model-invocation: true
---

# Retrospective

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

The user has asked for a **retrospective**. You are suggesting improvements to the coding agent's **environment** to improve future runs.

Keep two things separate: **what happened and what proves it**, and **what might improve future work**. A plausible improvement is not proof of a defect in a skill.

## 1. Scope the question

Use the session and problem the user specified. If no session is named, default to the current one.

Establish the expected outcome, observable deviation, and requested focus: repeated work, ignored decisions, missing checks, context loss, navigation, time, or token cost. Ask only for a material missing part; do not make a precise request repeat an intake interview.

If investigating session files, read [SESSION-EVIDENCE.md](SESSION-EVIDENCE.md) before opening them. Use existing accessible records, not guessed harness paths. Never alter original logs.

## 2. Establish what happened

Read the relevant region and the actual instructions, artifacts, and code needed to understand it. Distinguish:

- the user's request from tool output, hooks, reminders, and parent-agent messages;
- what was requested from what was executed;
- confirmed facts from inference and missing evidence;
- symptoms from a demonstrated cause.

For transcript findings, cite the source path and line range. When only the visible conversation is available, identify the observable message or tool action and state the coverage limit instead of inventing a transcript citation.

Every reported metric must come from the transcript or a command you ran. Do not invent token counts, prices, durations, or savings. Unknown means unknown.

Start with targeted inspection. If independent analysts would help, recommend their scope and cost and ask before launching them. Do not dispatch seven dimensions automatically.

## 3. Find environment improvements

Look for candidates in these categories:

- **Navigation:** how easy was it to find the right files? Are there hidden dependencies? Would a **navigation pointer** help? Use when finding relevant information took avoidable effort.
- **Automated checks:** read the repo's own check commands and CI first. An existing check that is unwired or broken is the finding, not a reason to reinvent it. Missing coverage or guardrails may be a risk; propose additions rather than installing them.
- **Coding standards:** classify the problem first. A **mechanical** pattern is a candidate for a deterministic check; a genuine **judgement call** belongs in review guidance. Verify that the existing tools do not already enforce it.
- **Global AGENTS.md:** could material move to a relevant reference, review standard, or existing automatic check instead of growing always-loaded instructions?
- **Tool economy:** were expensive calls, repeated code discovery, duplicated context, or unnecessary agents avoidable? Support the claim with the actual sequence; do not promise unmeasured savings.
- **No-ops:** are there instructions that do not change behavior or conflict with other rules? Treat this as a hypothesis unless supported by observed runs.
- **Information access:** was a crucial source unavailable? Suggest a bounded way to expose it without broadening access automatically.

Look for existing documentation and checks before suggesting new ones. Do not assume a separate reviewer always exists or needs no contextual reading.

## 4. Report and stop

Save to the authorized `.scratch/<topic>/retro.md`. Keep it proportional to the question:

```markdown
# <Session / topic> Retrospective

## Scope and Evidence
<Session, problem, records examined, and coverage limits.>

## What Happened
<Findings with citations; facts distinguished from inference.>

## Proposed Improvements
<In severity order: evidence, proposed change, expected benefit,
trade-offs, and what permission would be needed.>

## Unknowns and Next Step
<Unresolved questions and the most useful next decision.>
```

Present candidates in order of severity. Keep a recommendation distinct from an agreed change.

Do not edit skills, AGENTS.md, CLAUDE.md, project standards, CI, hooks, or dependencies automatically. Do not publish issues, upload logs, build an export bundle, archive transcripts, or make Git changes. These are separate assignments.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-retro).
