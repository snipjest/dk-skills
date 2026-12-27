# Deepening

How to deepen a cluster of shallow modules safely, given its dependencies. Use the vocabulary in [SKILL.md](SKILL.md).

This is a reference for an authorized design or implementation task. It does not independently authorize restructuring, installing test stand-ins, or replacing tests.

## Dependency categories

When assessing a candidate for deepening, classify its dependencies.

### 1. In-process

Pure computation, in-memory state, no I/O. Behavior can be checked directly through the proposed interface. No adapter is needed solely for indirection.

### 2. Local-substitutable

Dependencies that have local test stand-ins, such as a local database alternative or in-memory filesystem. Reuse an existing appropriate stand-in if available. The seam can stay internal; no need to expose it at the module's external interface.

Do not add a dependency or testing infrastructure automatically. If realistic verification requires one, propose it separately.

### 3. Remote but owned

Your own services across a network boundary. A port at the seam and transport adapters may let a deep module own the logic while transport varies. Explain the real variation and caller benefit before recommending this structure.

### 4. True external

Third-party services you do not control. An injected collaborator may allow behavior to be checked without production calls. A mock must reflect the actual contract, not invent successful behavior.

## Seam discipline

- **One adapter means a hypothetical seam. Two adapters means a real one.** Don't introduce a port unless at least two adapters are justified. A single-adapter seam is just indirection.
- **Internal seams vs external seams.** A deep module can have internal seams as well as the external seam at its interface. Don't expose internal seams through the interface just because tests use them.

## Verification

- Prefer observable outcomes through the interface over internal-state assertions.
- Tests should survive internal refactors, since they describe behaviour, not implementation.
- Use the project's available checks; TDD and new automated tests are not mandatory.
- If an authorized refactor replaces old tests, first account for the behavior they covered. Do not delete tests automatically or discard meaningful coverage.

Source and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-codebase-design).
