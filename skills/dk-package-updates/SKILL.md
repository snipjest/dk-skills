---
name: dk-package-updates
description: "Use when updating project dependencies, planning package upgrades, checking package compatibility, or addressing dependency security advisories. Covers runtime, framework, and build-tool constraints without prescribing package versions."
---

# Package Updates

Update dependencies without silently migrating the project. Compatibility requires evidence from the dependency graph, upstream documentation, and project behavior; a successful install proves only that installation completed.

Use this workflow for any package ecosystem. For JavaScript/TypeScript projects, also read [the compatibility checklist](references/javascript-compatibility.md). Derive versions and commands from the current project and upstream sources, not a fixed version list.

## 1. Establish scope and a reversible starting point

- Distinguish **assessment** from **execution**. A request to check compatibility or propose updates stays read-only; a request to update authorizes in-scope manifest, lockfile, and necessary integration changes.
- Read project instructions, manifests, lockfiles, runtime/package-manager configuration, CI/deployment setup, overrides/resolutions, patches, and relevant build scripts.
- Inspect local changes before editing. Preserve the user's work and record the starting dependency state so each update group can be undone without resetting unrelated changes.
- Identify requested packages/targets and exclusions. If unspecified, prefer stable updates within the current release lines and stack; surface major upgrades, runtime changes, and architectural migrations for approval before applying them.
- Investigate intentional pins and compatibility workarounds. An old version is not, by itself, permission to remove them.

**Done when:** scope, allowed upgrade depth, package manager, runtime constraints, and a non-destructive rollback path are known. Ask only about ambiguity that blocks a safe choice.

## 2. Establish the baseline

- Identify the versions actually resolved by the lockfile and relevant installed dependency paths; a manifest range or stale installation is not an exact baseline.
- Record local, CI, and production runtime/package-manager requirements, supported browsers/platforms, and workspace boundaries. Resolve discrepancies before calling an update compatible.
- Inspect commands and lifecycle hooks before running them: installs can execute code, builds may clean output, and a script named `build` may watch indefinitely.
- Run the existing applicable dependency-graph, lint, type, test, and production-build checks before editing. Choose checks based on the affected packages; for toolchain-wide changes, use the full relevant suite.
- Capture existing failures and meaningful warnings. If the baseline cannot exercise an affected behavior, identify the missing environment/access or a bounded alternative; pause the affected update unless the user accepts that verification gap.

**Done when:** there is a repeatable before/after check set and known failures are distinguished from new regressions.

## 3. Check compatibility before choosing targets

Use package-registry metadata and official release notes, changelogs, support matrices, and migration guides for the actual candidate releases. Inspect installed source/types when needed to confirm how the project uses an affected API. Record links or exact metadata queries for important compatibility decisions.

For each package or coupled group, check:

- **Dependency graph:** direct and relevant transitive constraints, peer/optional peers, duplicate singletons, workspace consumers, overrides, and patches.
- **Environment:** runtime engines, package-manager support, OS/architecture, native modules/binaries, module format, and browser targets.
- **Integration:** breaking changes between current and candidate releases, including changed defaults, removed exports, configuration schemas, generated output, and APIs the project actually uses.
- **Maintenance/security:** supported release lines, deprecations, applicable advisories, and fixed releases. Audit output is input to target selection, not permission for a forced bulk upgrade.

Treat semver as a signal, not proof: minor/patch releases can still change behavior. A registry's `latest` tag is not necessarily the latest release compatible with this project.

Present a compact proposal:

| Package / coupled group | Current resolved → candidate | Compatibility evidence / blocker | Required changes and checks |
| --- | --- | --- | --- |

Group packages by actual coupling, not merely by publisher or the fact that they are outdated. List packages left unchanged and why. If a candidate requires an unapproved migration, select a supported compatible alternative or stop that group and explain the constraint.

**Done when:** every proposed group has a justified target, known constraints, and checks that cover its affected integrations. Unknown compatibility stays unknown; do not infer it from missing warnings.

## 4. Update one compatibility group at a time

- Use the project's existing package manager, lockfile, registry, and version-range conventions. Check command support for its installed version; keep package-manager or lockfile-format migrations separate.
- Make the targeted update and let the package manager regenerate the lockfile. Preserve reproducibility; do not delete the lockfile or hand-edit resolved entries to force a result.
- Apply only integration/config changes required by that group. Update or retire a patch/override only after verifying the upstream fix and all affected consumers.
- Inspect the resulting manifest, lockfile, and dependency graph. Explain unexpected transitive churn, duplicate runtimes, new peer/engine warnings, changed registry sources, and unrelated changes before continuing.
- Treat unsatisfied peers/engines as blockers. Do not mask them with force flags, legacy peer resolution, arbitrary overrides, disabled checks, or an automatic audit fix.
- Run the group's checks immediately. If it regresses, stop subsequent groups, diagnose the smallest cause, and fix within scope or undo only that group's own changes. If rollback overlaps user edits, ask instead of overwriting.

**Done when:** the group passes its checks and its dependency diff is understood, or it is explicitly blocked/rolled back. Starting installation or launching a watcher is not completion.

## 5. Verify the combined result

- Re-run the baseline check set against the final dependency graph and compare failures/warnings with the baseline.
- Verify a clean, locked/frozen install using the project's package-manager version and CI-relevant environment, preferably in a disposable copy that includes the proposed changes. Preserve local artifacts and inspect install hooks; an install with scripts disabled does not validate normal installation.
- Exercise the affected runtime behavior, not just compilation: select relevant user flows from actual package usage and include error paths, console/network failures, and server rendering/hydration where enabled.
- Verify development startup and production build/preview when build tooling changed. Use bounded checks and stop processes started for verification.
- If tests are missing, use a small regression check or reproducible smoke scenario with available tools. Do not introduce a testing framework solely for the update; mark manual or inaccessible checks explicitly.
- Review the final diff for unrelated code, generated artifacts, secrets, accidental range widening, and unexplained lockfile changes.

**Done when:** the clean install, combined checks, and affected smoke scenarios pass, or remaining failures/gaps are explicitly reported. Never promise that nothing can break; describe the evidence and its limits.

## Final report

Keep it concise:

- Updated packages/groups and before → after versions.
- Held/blocked packages with the specific constraint.
- Required code/config changes.
- Checks actually run, their results, and remaining verification gaps.

Do not install, commit, push, or deploy beyond the user's requested scope.
