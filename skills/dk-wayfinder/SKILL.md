---
name: dk-wayfinder
description: Chart and resolve a large effort's open decisions across sessions when the route to the outcome is still unclear.
disable-model-invocation: true
---

# Wayfinder

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

A loose idea has arrived, too big for one agent session, and wrapped in fog: the way from here to the **destination** isn't visible yet. Wayfinding is about finding that way, not charging at the destination.

This skill charts a **shared map**, then works its **decision questions**: questions whose resolution is a decision, not slices of a build to execute.

## Plan, don't do

Wayfinder is **planning** by default: each question resolves uncertainty, and the map is done when the way is clear, with nothing left to decide before someone goes and does the thing.

The destination is finding the route, not automatically implementing it. A clear map does not authorize a specification, an implementation plan, or product changes. Task-type actions need their own applicable permission.

## One canonical map

Save to `.scratch/<topic>/map.md`. It is the discussion record for this effort; do not mirror the same decisions into a second `discussion.md`.

The top of the file is a low-resolution index. Each question's detailed section in the same file is the one authoritative location for its reasoning and answer. Use named section links rather than restating the full decision in the index.

Refer to questions by descriptive names in user-facing messages, not bare IDs. IDs may support dependencies and links.

```markdown
# <Effort> Decision Map

## Destination

<What a clear route to the outcome means; one or two lines.>

## Notes

<Domain, constraints, relevant skills, and standing preferences.>

## Decisions So Far

<Named links to resolved sections, each with a one-line gist.>

## Not Yet Specified

<In-scope uncertainties that cannot yet be phrased precisely.>

## Out of Scope

<Excluded work and reasons; not a backlog to implement.>

## Question Index

<For each question: ID, descriptive name, type, status, blockers,
and a link to its section.>

## Question <ID>: <Descriptive name>

**Type:** research / prototype / grilling / task
**Status:** open / active / resolved / out of scope
**Blocked by:** none / <question IDs>
**Question:** <the precise uncertainty to resolve>
**Findings / options:** <relevant evidence and alternatives>
**Resolution:** <answer, approval where required, and reasons>
**Assets:** <paths or URLs, not pasted artifacts>

## Continuation

**Updated:** <date and time>
**Current scope:** <assigned question or group>
**Next step:** <ready question or missing decision>
**Unverified / blocked:** <explicit limits>
```

Create only sections that carry useful information. If the map becomes unwieldy, propose splitting it; separate ticket files and a tracker are not prerequisites.

## Question types

- **Research:** gather facts a decision waits on. Use [dk-research](../dk-research/SKILL.md) for the selected research question, with its background researcher. Findings feed the relevant user decision; they do not substitute for the user's side of it.
- **Prototype:** a human-in-the-loop experiment. Use [dk-prototype](../dk-prototype/SKILL.md) to settle how something should behave or look. Link its assets and respect the separate permission for app integration.
- **Grilling:** conversation; the default for a user decision. Use [dk-grilling](../dk-grilling/SKILL.md), and [dk-domain-modeling](../dk-domain-modeling/SKILL.md) when the model or terminology changes.
- **Task:** an action needed before a decision can be made, not implementation of the destination. Give the user a precise checklist when they must act; perform an agent action only with its applicable authorization.

Human-in-the-loop questions resolve through the live exchange. The agent never stands in for the user's side of it.

## Fog of war

The map is deliberately incomplete: don't chart what you can't yet see. Beyond precise questions lies the **fog of war**: decisions you can tell are coming but cannot yet pin down because they depend on unresolved answers.

The map's **Not Yet Specified** section holds that view. Resolving a question may make new questions precise enough to add.

**Fog or question?** The test is whether you can state the question precisely now, not whether you can answer it now.

- Record a precise question even when it is blocked.
- Keep vague in-scope areas in Not Yet Specified; do not pre-slice them into artificial tickets.
- Do not duplicate an area already decided, already represented by a question, or excluded from scope.

## Out of scope

The destination fixes the scope. Work beyond it is **out of scope**, not fog to graduate into more tasks.

When an existing question turns out to be outside the destination, mark it out of scope, retain the reason, and link it from that section. Do not list it as a decision resolved on the route.

A larger destination is a scope change for the user to agree, not a reason to expand silently.

## Chart the map

When the user asks to chart an idea:

1. Name and agree the destination, using interactive questions.
2. Explore breadth-first: surface open decisions and the ones takeable now rather than going deep on the first branch.
3. If the route is already clear and fits ordinary discussion, explain that a map is unnecessary and stop at the requested boundary.
4. Create the local map with precise questions, actual blockers, in-scope fog, and exclusions.
5. Link it and stop. Merely adding research questions does not launch researchers, and charting does not resolve every question.

## Work through the map

When the user assigns a map or a question:

1. Read the map's low-resolution sections and the assigned question. Verify relevant saved state before acting.
2. If a question was named, use it. Otherwise recommend the next ready question and make the scope clear. A ready question is open, not being worked elsewhere, and has no unresolved blockers.
3. Mark the selected question active. Avoid concurrent unsynchronized edits to the same map.
4. Resolve it by type. Read related question details only as needed rather than loading every artifact.
5. Record the answer and evidence, obtain the user's material decision where required, and update the status and index.
6. Add newly precise questions, removing the corresponding fog. Mark invalidated or excluded questions honestly without deleting history.
7. Save the continuation point. After a substantial decision, recommend whether to continue or move to a fresh session; the user chooses.

There is no mandatory one-question-per-session limit. Respect the user's assigned portion, and do not let an open-ended map consume the session until context is lost.

Work on the selected research question through `dk-research`. Several background investigations require a separately agreed scope and concurrency; do not launch every ready research question automatically or wrap each in another delegator.

The map is complete when its relevant questions are resolved and no in-scope fog remains before planning or implementation. Show the resulting route and stop for the user's next instruction.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-wayfinder).
