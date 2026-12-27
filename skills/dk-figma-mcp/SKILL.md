---
name: dk-figma-mcp
description: Connect the official Figma MCP server only to the selected project when the user requests setup. Adapt to the active MCP client, with design reading as the default use.
disable-model-invocation: true
---

# Project-scoped Figma MCP

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

The user needs Figma in some projects, not every project. Connect the official remote MCP server directly; do not install a full Figma plugin or extra skills as a side effect.

## Establish the client and scope

1. Identify the selected project root, the active MCP client, and its version from the environment and existing configuration. Ask only if the intended client or project is genuinely ambiguous.
2. Read the client's current official MCP documentation or CLI help. Verify support for Figma's remote server and project-scoped configuration; a generic MCP client is not automatically supported by Figma. Use [Figma's setup guide](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/) to check compatibility.
3. Inspect existing project settings and effective MCP registrations before adding anything. Reuse an equivalent project registration; report an inherited global registration or a conflicting endpoint instead of silently duplicating, deleting, or changing it.
4. Choose configuration that activates the server only for this project. A client-owned file outside the repository is acceptable only when its registration is explicitly keyed to this project. Never substitute global activation when project scope is unavailable; report the limitation.

For OpenCode, consult its [MCP guide](https://opencode.ai/docs/mcp-servers) and [configuration guide](https://opencode.ai/docs/config). For other clients, use their official documentation rather than copying another client's flags or JSON structure.

## Configure only the selected project

- Add the official Streamable HTTP endpoint: `https://mcp.figma.com/mcp`.
- Use the client's verified project-scoped command or configuration format. Preserve unrelated settings, comments, other servers, and existing permissions. Do not initialize a second competing configuration file.
- Configure the active client only, not every client installed on the machine. Do not change global MCP activation, global plugins, or other projects.
- Prefer the user's existing personal project scope. If the client supports only a repository configuration file, explain that it may be shared if committed; do not stage it, commit it, or change ignore rules automatically.
- Use the client's OAuth flow. Let the user complete browser sign-in; keep credentials in the client's credential store, never in the project or scratch notes. If authentication is pending, report it as pending.
- Follow that client's documented reload behavior. Do not universally require a restart or start an interactive authentication command whose sign-in instructions the user cannot see.

## Read-only use by default

The remote server has both read and write tools. Its URL alone does not enforce read-only access.

- Use documented project-local tool permissions where supported. Prefer an allowlist of the actual read tools needed by the task, based on the discovered tool catalog and [Figma's tool reference](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/). Keep unknown, mutating, upload, and mixed read/write tools outside that allowlist.
- Do not guess read-only OAuth scopes, permission fields, or tool capabilities from their names. Preserve stricter existing protections.
- Where technical filtering is unavailable, state that read-only use is an agent instruction, not a server-enforced guarantee. Keep the agent limited to verified read operations; Figma edits, uploads, comment changes, and Code Connect writes require a separate explicit request.
- Setup does not authorize implementation, edits to designs, or broad reading of unrelated files.

## Verify and report

1. Validate the changed configuration using the client's available checks, inspect the actual diff, and confirm the registration targets only the selected project.
2. Check the client's server status and tool discovery. A saved configuration is not proof of a working connection.
3. If the user provided a design link and access is available, make a minimal read-only request for that design. Otherwise report design access as unverified. Never test permissions by attempting a write.
4. Report the client and project, the changed configuration location, connection/authentication status, the read-only controls actually applied and their limits, and any remaining user action. Explain how to remove this project's registration without removing other projects' settings.
