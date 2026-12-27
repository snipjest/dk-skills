# Skill mechanics

The skill-specific branch of [dk-writing-for-agents](SKILL.md): frontmatter, invocation choice, and router skills. The rest of the writing guide applies to other agent documents too.

## Invocation

Two choices trade context load against cognitive load:

- A **model-invoked** skill has a model-facing description carrying its trigger branches. The agent can discover it; the user can still call it explicitly.
- A **user-invoked** skill is a stage the human chooses. In runtimes supporting that flag, set `disable-model-invocation: true` and give it a concise human-facing description. Keep the explicit permission boundary in the instructions as well.

Metadata support and discovery costs depend on the actual runtime. Do not promise zero context load or enforcement of a flag without checking the environment.

Pick model invocation only when the agent must reach the skill on its own or another skill must. Otherwise let the user choose the stage.

Shared reference that two user-invoked skills both need should live in neither. Push it to a plain reference file reached by a clear pointer; do not make a permission-gated stage auto-invoke another.

## Frontmatter

Use `name` and `description`; make the directory and name match. Personal skill names use the agreed `dk-` prefix. Names use lowercase letters, digits, and single hyphens, with no leading or trailing hyphen, and at most 64 characters.

Describe when to reach the skill, with distinct trigger branches. Do not replace reading the instructions with a workflow summary in the description. Keep within the actual runtime's supported schema; do not invent configuration fields.

## Splitting by invocation

Split a separate model-invoked skill only when an independent trigger earns its always-visible description. Otherwise use a reference file or a conditional branch rather than multiplying skills.

## Router skills

When user-invoked skills multiply past what the user can remember, a router can name the appropriate skills and explain when to reach for each. It recommends; it does not bypass permission gates or automatically start the next stage.

Source and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-writing-for-agents).
