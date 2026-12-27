# Behavioral checks for instructions

Read when the user requests validation or a material instruction change warrants proposing it. This is testing agent behavior, not requiring product TDD.

## Agree a bounded experiment

Name the behavior, scenario, expected observable outcome, environment, and cost. Agree any fresh agents, concurrency, repetitions, and allowed writes before running them. Use a disposable authorized workspace; do not exercise destructive or external effects on real user data.

Drafting instructions is permitted before these checks. A draft is not evidence that the behavior works.

## Baseline, minimal change, comparison

1. Run or identify an appropriate **baseline without the new guidance**. Record observable choices and output, not private reasoning. If the failure is absent, do not claim the new wording fixes it.
2. Classify the actual problem and write the smallest relevant guidance.
3. Run the same scenario **with the guidance**, keeping other relevant conditions comparable.
4. Read the actual outputs. Do not treat a self-reported pass or an automated keyword count as sufficient evidence.
5. Record whether the expected behavior improved, stayed the same, or worsened, along with limits and remaining variance.
6. Propose another iteration only for a demonstrated remaining issue, within the agreed budget. Do not loop until an unsupported claim of being bulletproof.

## Match the form to the failure

The following distinctions come from Superpowers:

- A rule knowingly skipped under pressure may need an explicit guardrail and examples of the observed evasions.
- An output with the wrong shape needs a positive recipe or contract describing its parts in order.
- A missing required element may need a structural field in the template rather than a reminder elsewhere.
- Conditional behavior needs an observable condition, not a vague universal rule with negotiable exceptions.

Use prohibitions for real hard boundaries, not as the default way to shape every output.

## Choose useful scenarios

- **Discipline:** does the agent respect a boundary under realistic competing demands?
- **Technique:** can it apply the steps to a new case and recognize missing information?
- **Pattern:** does it recognize when the pattern applies and when it does not?
- **Reference:** can it find the relevant passage and apply it correctly?

A small wording comparison can precede expensive end-to-end scenarios. Repeated samples help assess variance when warranted, but there is no automatic five-samples-per-variant rule.

## Record and stop

Save necessary redacted scenarios and results under `.scratch/<topic>/skill-checks/`, or link evidence already saved elsewhere. State the actual number and coverage of runs; do not label structural validation as behavioral proof.

Untested does not mean delete. Never remove drafts, replace installed skills, publish, commit, or deploy as an automatic consequence of this check.

Source and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-writing-for-agents).
