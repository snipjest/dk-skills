---
name: dk-to-spec
description: Turn the agreed discussion into a specification when the user explicitly asks for one.
disable-model-invocation: true
---

# To Spec

Read [the shared workflow](../dk-ask/shared/workflow.md) first. Use this skill only for the user's explicit specification request.

This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT restart the interview; synthesize what you already know.

## Process

1. Read the relevant discussion record if this is a fresh session. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary if a glossary exists, and respect any ADRs in the area you're touching. Do not require a glossary, tracker, or setup skill.

2. Identify agreed requirements and distinguish them from proposals. If an unresolved material decision prevents a truthful spec, ask about that decision interactively rather than inventing the answer. Do not repeat the whole discussion.

3. Describe how the outcome will be checked. Prefer existing checks and the highest practical observation point: external behavior rather than internal details. For visual constraints, include before/after appearance checks. Confirm an important verification choice if it has not already been agreed; do not require new seams, tests, or testing infrastructure.

4. Write the specification to the authorized `.scratch/<topic>/spec.md`, using the template below. An existing user-supplied path under the project's `.scratch/` takes precedence. Mark its approval state honestly.

5. Link the file for the user to review. Stop. Do not publish it to a tracker, create a plan, invoke implementation, or perform Git operations.

## Specification template

```markdown
# <Feature> Specification

**Status:** draft / approved by user
**Discussion:** <relative path, if present>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories and Acceptance Criteria

A numbered list covering the agreed behavior. Use stories where helpful:
"As an <actor>, I want a <feature>, so that <benefit>."
Make each outcome verifiable; use exact agreed values.

## Implementation Decisions

The implementation decisions that were made: modules, interfaces,
architectural decisions, schema changes, API contracts, specific
interactions, and technical clarifications.

## Verification Decisions

How to check the required behavior and constraints using existing
commands, browser scenarios, and visual comparisons where relevant.
State what these checks do not prove and any unavailable checks.

## Out of Scope

The things that are out of scope for this specification.

## Open Questions

Only genuinely unresolved decisions, clearly separated from requirements.
An unresolved blocker means the specification is not ready to implement.

## Further Notes

Further relevant notes and references.
```

In Implementation Decisions, do NOT include specific file paths or code snippets. They may end up being outdated very quickly. References to supporting artifacts elsewhere in the document are fine.

Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

Do not inflate the list with hypothetical user stories or record a proposed choice as approved.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-to-spec).
