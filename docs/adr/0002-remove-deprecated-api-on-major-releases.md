# ADR 0002 — Remove deprecated public API on major releases


|              |                                                                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| **Status**   | Accepted                                                                                                 |
| **Date**     | 2026-12-01                                                                                               |
| **Deciders** | Design System RTE engineering                                                                            |
| **Related**  | [ADR 0001](./0001-preserve-component-prop-naming-standards.md) (prop naming and progressive deprecation) |


## Context

Luciole (`@design-system-rte/core`, `@design-system-rte/angular`, `@design-system-rte/react`) uses **semantic versioning**. Breaking changes belong in **major** versions. Several ADRs and component tickets rely on **progressive deprecation**: legacy props, types, and exports stay available temporarily with `@deprecated` JSDoc (and often runtime aliases) so consumers can migrate without an immediate break.

Without a explicit rule, deprecated symbols tend to accumulate: dual prop names, compatibility shims, and obsolete types remain in the codebase long after documentation tells consumers to move on. That increases maintenance cost, confuses Storybook and Figma–code parity, and makes it harder for AI-assisted tooling to map a single canonical API.

Major releases are already the semver-approved moment to break consumers who have not migrated. They should also be the **default window for removing** symbols that were previously marked deprecated, so each major shrinks legacy surface instead of only adding new features.

Packages use **independent semver lines** (see [COMPATIBILITY.md](../COMPATIBILITY.md)); a major in one package does not force a major in another, but **each package’s major** must follow this ADR for that package’s public API.

## Decision

For every **intentional major version bump** of `@design-system-rte/core`, `@design-system-rte/angular`, or `@design-system-rte/react`, the release train **must include a deprecated-API removal pass** as part of release preparation—not an optional cleanup.

### What counts as in scope

Removals target **published public API** that is explicitly marked deprecated:


| Surface             | Examples                                                                           |
| ------------------- | ---------------------------------------------------------------------------------- |
| Core types          | `packages/core/**/*.interface.d.ts`, `*.d.ts` exports with `@deprecated`           |
| Angular             | `@Input()` / `@Output()` and public component members with `@deprecated` JSDoc     |
| React               | Props and exported types with `@deprecated` JSDoc or documented deprecated aliases |
| Package entrypoints | Re-exports, enums, and type aliases marked `@deprecated` in `index` barrels        |


Also remove **implementation-only artifacts** that exist solely to support those deprecated public symbols (compat getters, duplicate bindings, Storybook controls for retired props), when nothing else references them.

**Out of scope** for mandatory removal unless separately scheduled: `@deprecated` on **private** or internal modules, deprecated comments in docs only, and npm dist-tags or release-line mechanics (handled outside this ADR).

### Removal criteria

A deprecated symbol **should be removed** in the upcoming major if all of the following hold:

1. It is annotated with `@deprecated` (or equivalent documented deprecation in the package’s public types).
2. The replacement is documented (JSDoc `@deprecated` message, component docs, or ADR).
3. It has been available in at least **one published minor** (or patch on the same major line) since deprecation, so consumers had time to see CHANGELOG and docs—unless the release council agrees on an expedited removal with explicit migration notes.

Symbols that **do not yet** meet criterion (3) stay deprecated for that major; record them on the release checklist as **deferred** with a ticket reference.

### Major release checklist (required)

Before merging the changeset / version PR that bumps **major** for a package:

1. **Inventory** — Search the package for `@deprecated` on public API (for example `packages/core`, `packages/angular/projects/ds-rte-lib`, `packages/react`).
2. **Triage** — For each item: remove in this major, or defer with ticket + reason.
3. **Implement** — Delete deprecated props/types/exports and associated compat code; align Storybook, tests, and shared core types across Angular and React where applicable.
4. **Communicate** — List every removal under **Breaking changes** in that package’s CHANGELOG and in the root CHANGELOG when applicable; update Zeroheight / component docs and migration notes.
5. **Verify** — Typecheck and tests green; no new public API reintroduces the removed names without a deliberate ADR.

Minors and patches **must not** remove deprecated public API except when correcting an accidental publish (hotfix policy applies).

### Relationship to new deprecations

When a major **introduces** new deprecations (for example while aligning to [ADR 0001](./0001-preserve-component-prop-naming-standards.md)), those symbols remain until a **subsequent** major, following the criteria above. A single major may both **remove** previously deprecated API and **add** new deprecations for the next cycle—that is expected.

Prefer shipping deprecations in **minors** and removals in **majors**, not deprecating and removing in the same major unless the old symbol was never published or never usePd in the wild (document the exception in the CHANGELOG).

## Rationale

1. **Predictable consumer contract** — Teams know that staying on latest minors gives a deprecation window; planning a major upgrade includes expecting deleted legacy props.
2. **Major as deliberate leverage** — Semver already signals breakage; tying removal to majors avoids surprise drops in minors.
3. **Smaller codebase** — Fewer aliases and dual code paths improve consistency between frameworks and core.
4. **Alignment with ADR 0001** — Prop renames (`label` → `labelText`, `readOnly` → `isReadOnly`, etc.) need a repeatable end state; majors are when deprecated aliases come out.
5. **Release discipline** — The changeset-release PR becomes the natural place to audit `@deprecated` instead of ad hoc cleanup.



## Consequences



### Positive

- Legacy API does not linger indefinitely beside canonical names.
- Release notes and migration guides stay truthful (no “deprecated, will be removed” without a removal date tied to major bumps).
- Reviewers have a clear gate: major PR + leftover `@deprecated` public exports without a deferral note is incomplete.



### Negative

- Consumers who skip minors may jump to a major that removes several symbols at once; mitigated by CHANGELOG breaking sections and optional codemods.
- Coordinated removals across core + Angular + React may require aligned majors or temporary type mismatches; plan in the same epic when symbols are shared from core.
- Deferred items need tickets or the checklist becomes shelf-ware; owners should assign deferrals explicitly.



### Process

- Prop renames and API standards: [ADR 0001](./0001-preserve-component-prop-naming-standards.md).
- Versioning and release PRs: [CI strategies — changeset-release](../CI_STRATEGIES.md).
- When deprecating, always add `@deprecated` with **replace with X** in JSDoc and an entry in the package CHANGELOG under a visible heading (not only buried in component bullets).



## References

- [Semantic Versioning 2.0.0](https://semver.org/) — major version for incompatible API changes.
- [ADR 0001 — Preserve component public API naming standards](./0001-preserve-component-prop-naming-standards.md).
- Examples of current deprecations: `packages/core/components/checkbox/checkbox.interface.d.ts`, Button appearance types, navigation `link` → `routerLink`.

