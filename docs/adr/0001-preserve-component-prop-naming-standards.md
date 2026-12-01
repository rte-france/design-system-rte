# ADR 0001 — Preserve component public API naming standards


|              |                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| **Status**   | Accepted                                                                                                      |
| **Date**     | 2025-11-26                                                                                                    |
| **Amended**  | 2026-12-01                                                                                                    |
| **Deciders** | Design System RTE engineering                                                                                 |
| **Related**  | [DSR-1118](https://gopro-tickets.rte-france.com/browse/DSR-1118) (Checkbox — label typography and API tweaks) |


## Context

Luciole (`@design-system-rte/angular`, `@design-system-rte/react`, `@design-system-rte/core`) exposes dozens of components consumed by multiple RTE applications. Each public prop name is a long-term contract: documentation, Storybook, Figma–code mapping, and consumer code all depend on stable, predictable naming.

Ticket DSR-1118 proposed several renames for Checkbox, including:


| Standard name (this ADR) | Previously used in parts of the catalogue                                    |
| ------------------------ | ---------------------------------------------------------------------------- |
| `isReadOnly`             | `readOnly`                                                                   |
| `isDisabled`             | `disabled`                                                                   |
| `descriptionText`        | `description`                                                                |
| `hasLabel` / `showLabel` | *(being retired — label visibility inferred from* `labelText`*)*             |
| `hasDescription`         | *(being retired — description visibility inferred from* `descriptionText`*)* |
| `errorText`              | `errorMessage`                                                               |
| `labelText`              | `label`                                                                      |
| `hasErrorMessage` (new)  | *(not used — visibility inferred from* `errorText`*)*                        |


DSR-1118 also proposed `hasErrorMessage` so a standalone Checkbox could show error styling without an inline message when validation copy lives on a parent **Checkbox group**. That flag duplicates information already carried by `errorText` and `isError`.

An earlier revision of this ADR (2025-11-27) chose HTML-aligned names (`readOnly`, `disabled`, `label`, `description`, `errorMessage`) to match platform attributes and most existing input components. After review with product/design and engineering, we **revert that direction for the props listed in [Decision](#decision)** and standardize on names that match Figma templates and Zeroheight documentation.

Today the catalogue is still mixed — for example `RadioButtonGroup` and Checkbox already expose `isReadOnly` and `errorText`, while Text Input, Number Input, and File Upload still use `readOnly`, `disabled`, `label`, `description`, and `errorMessage`. This ADR defines the target vocabulary and expects **progressive deprecation** of legacy names toward the standard below.

## Decision

We **keep and adopt** the following public naming standards for form and selection components. New components and evolutions should follow them. Existing props that use the legacy names should move toward these standards via deprecation (JSDoc, aliases, changelog) and coordinated releases — not silent dual names indefinitely.

### Canonical props


| Role                                    | Standard name                                                | Legacy / do not introduce as primary |
| --------------------------------------- | ------------------------------------------------------------ | ------------------------------------ |
| Primary visible caption                 | `labelText`                                                  | `label` (for standard field labels)  |
| Whether the label is shown              | *(inferred from* `labelText` *— non-empty means show)*       | `hasLabel`, `showLabel`              |
| Secondary help under the control        | `descriptionText`                                            | `description`                        |
| Whether the description is shown        | *(inferred from* `descriptionText` *— non-empty means show)* | `hasDescription`                     |
| Validation / error state (boolean)      | `isError`                                                    | `error` (deprecated alias only)      |
| User-facing validation message (string) | `errorText`                                                  | `errorMessage`, `hasErrorMessage`    |
| Non-editable display state              | `isReadOnly`                                                 | `readOnly`                           |
| Native non-interactive state            | `isDisabled`                                                 | `disabled`                           |


Boolean props use an `is*` or `has*` prefix when they describe component state or optional UI. **State props aligned with design documentation** (`isReadOnly`, `isDisabled`) use the `is`* form even though HTML attributes are `readonly` and `disabled`, so Figma property names and code share one vocabulary. Copy props use explicit `*Text` suffixes (`labelText`, `descriptionText`, `errorText`) so they are distinguishable from booleans and match design-system property naming in Figma and Zeroheight.

### Rationale

1. **Figma and product/design as implementation source**
  Developers can implement components using the Figma template as documentation, reading inputs and props directly from the template without a translation layer to HTML attribute names.
2. **Precedent in the ecosystem**
  Both HTML-aligned naming (`disabled`, `readOnly`) and explicit boolean/copy naming appear in widely used libraries (for example Angular Material, Material UI, PrimeNG versus patterns closer to React Aria). Neither approach is universally “correct”; we choose alignment with **our** design artefacts rather than only the most common HTML mirror.
3. **Less drift for consumers who follow DS docs**
  Teams that implement from Figma and Zeroheight see the same names in code. Drift mainly affects developers who assume native HTML prop names without reading the design-system contract.
4. **AI agents and LLMs**
  One-to-one mapping between Figma documentation and code props improves automated mapping, codegen, and review assistants.
5. **Shared vocabulary with product and design**
  Same terms in tickets, Figma, Zeroheight, and TypeScript interfaces reduce miscommunication during refinement and QA.
6. **Progressive deprecation**
  Legacy names can remain as deprecated aliases during migration, limiting integration breakage compared with a silent catalogue-wide rename.
7. **Control over spread props on React**
  Custom prop names (`isDisabled`, `labelText`, …) avoid colliding with DOM attributes when forwarding or spreading onto underlying elements; the component explicitly maps design props to the DOM.



### Rules unchanged from prior guidance

- `labelText` **content instead of** `hasLabel` **/** `showLabel` **for label visibility**  
A **non-empty** `labelText` means the caption is shown; **omit** `labelText` **or pass an empty string** to hide it. Consumers that need an accessible name without visible copy use platform props (`aria-label` / `ariaLabel`). Legacy `hasLabel` and `showLabel` may remain deprecated during migration; **do not** add them on new components.
- `descriptionText` **content instead of** `hasDescription` **for description visibility**  
A **non-empty** `descriptionText` means the help line is shown; **omit** `descriptionText` **or pass an empty string** to hide it. Same rule as optional copy for `labelText`, `errorText`, and legacy `description` / `errorMessage`: **presence of content drives optional UI**. Legacy `hasDescription` may remain deprecated during migration; **do not** add it on new components.
- `isError` **instead of** `error`  
`error` as a boolean reads like an object or slot name. `isError` is the standard; legacy `error` may remain as a deprecated alias during transition.
- **No** `hasErrorMessage` **— infer visibility from** `errorText`  
The error line under the control is shown when `isError` **is true and** `errorText` **is non-empty**. Error styling only: set `isError` and leave `errorText` empty. Optional UI is driven by **content presence**, not a parallel `has`* switch.



### Concerns

- **Distance from familiar HTML and “state of the art” form APIs**  
Developers accustomed to `disabled`, `readOnly`, `label`, and `errorMessage` may misimplement or feel friction if they skip Figma/Zeroheight and assume platform naming. Mitigation: clear docs, Storybook arg names matching Figma, deprecated aliases, and migration notes in CHANGELOG.



### Known inconsistencies (technical debt)

These components still use **legacy** names. **New work must not extend legacy naming**; align them when the component is next changed in a breaking or coordinated release:


| Component / area                                   | Legacy prop                                      | Target standard                                        |
| -------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------ |
| Text Input, Number Input, File Upload, etc.        | `readOnly`                                       | `isReadOnly`                                           |
| Same                                               | `disabled`                                       | `isDisabled`                                           |
| Same                                               | `label`                                          | `labelText`                                            |
| Same                                               | `description`                                    | `descriptionText`                                      |
| Same                                               | `errorMessage`                                   | `errorText`                                            |
| Checkbox (transition)                              | `showLabel`, deprecated `error` / `errorMessage` | `labelText`-driven visibility; `isError` / `errorText` |
| Same / specs using `hasDescription`                | `hasDescription`                                 | visibility from `descriptionText` only                 |
| File Upload, Time Picker, Text Input (group), etc. | `showLabel`                                      | visibility from `labelText` where applicable           |


`RadioButtonGroup` already uses `isReadOnly` and `errorText` in several places — treat it as an early aligner, not an exception to migrate *away* from.

Other outliers (`labelText` on Treeview items, Segmented Control, group titles such as `groupTitleText`) reflect domain-specific or group-level copy; they are consistent with the `*Text` suffix rule where Figma distinguishes group copy from item `labelText`.

## Consequences



### Positive

- One vocabulary across Figma, Zeroheight, Storybook, and `*.interface.d.ts` in core.
- Checkbox and DSR-1118 visual work can ship with API names that match design specs without reverse translation.
- Easier parity between Angular and React (shared types) when both use the same design-facing names.
- Clearer React implementations when mapping design props to DOM without accidental spread of `disabled` / `label` onto wrong nodes.



### Negative

- Consumers and libraries that expect HTML-like prop names must adopt deprecated aliases or update call sites.
- Until migration completes, the catalogue remains mixed; reviews must check this ADR.
- Teams that ignore design-system docs may implement the wrong prop names more often than under an HTML-first convention.



### Process

- When a ticket proposes prop renames, check this ADR and `packages/core/components/**/*.interface.d.ts` before merging.
- Prefer **deprecation** (`@deprecated` JSDoc + alias on the component) over silent dual names when retiring legacy props.
- Catalogue-wide renames require a **major** version bump and migration notes in component docs and CHANGELOG.
- **Removal** of deprecated public API happens on **major** releases per [ADR 0002](./0002-remove-deprecated-api-on-major-releases.md); do not delete deprecated symbols in minors without hotfix exception.
- Figma and Zeroheight property names should match the [Canonical props](#canonical-props) table; implementation should not invent a third spelling.



## References

- DSR-1118 — Checkbox label size and related adjustments (proposed renames discussed in ticket comments, 2025-11-25; `showLabel` deprecated in favour of `labelText`-driven visibility; `hasDescription` retired in favour of `descriptionText`-driven visibility).
- Core types: `packages/core/components/checkbox/checkbox.interface.d.ts`, `packages/core/components/common/input/input.interface.d.ts`.
- MDN (contrast only): [readonly](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/readonly), [disabled](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled).

