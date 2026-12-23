# ADR 0003 — Angular public API surface: inheritance, member visibility and documentation


|              |                                                                                                                                                                                                             |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Status**   | Proposed                                                                                                                                                                                                    |
| **Date**     | 2026-12-23                                                                                                                                                                                                  |
| **Deciders** | Design System RTE engineering                                                                                                                                                                               |
| **Related**  | [ADR 0001](./0001-preserve-component-prop-naming-standards.md), [ADR 0002](./0002-remove-deprecated-api-on-major-releases.md), NAZA ticket *"Text input — Propriété inputType ignorée"* |


## Context

In `@design-system-rte/angular`, form components are built from **private** building blocks (`BaseInputComponent`, `BaseTextInputComponent`) and exposed through **public** components (`TextInputComponent`, `NumberInputComponent`, …). The intent is that consumers only see the public component's API.

The code didn't enforce that intent:

- **Inheritance leaked the private API.** A TypeScript subclass can't narrow a member's visibility, and Angular merges every inherited `input()` / `output()` into the subclass. `TextInputComponent` therefore exposed every input of `BaseInputComponent`.
- **The leaked inputs did nothing.** `inputType`, `rightIcon`, `highlighted` and others were bindable and documented on `TextInputComponent` but had no effect, because TextInput rendered `<rte-base-text-input>` and didn't forward them. `inputRef` was reachable on the instance but always `undefined`. A consumer (NAZA) had to read three classes to find out why `inputType="password"` was ignored.
- **The docs hid the leak instead of fixing it.** `NumberInputComponent` inherits the same base, and its stories hide 15 inherited members by hand (`table: { disable: true }`). Five more stay visible in the docs although NumberInput ignores them.
- **No convention said which members are public API.** Template-only members, helpers called by other library classes, and real public members all looked the same.

Angular Material and PrimeNG face the same constraints; see [Prior art](#prior-art).

## Decision

### 1. Inheritance is additive

A class may extend another class **only if everything the parent exposes** (inputs, outputs, public members) **is intended public API of the child**.

- Shared public inputs live in **abstract `@Directive()` base classes** that aren't rendered and aren't exported from `public-api.ts`.
- A public component **never extends a component it also renders**. Rendered building blocks (wrappers) are used through composition only.
- One private building block may extend another (for example `BaseTextInputComponent` extends `BaseInputComponent`), because nothing public inherits from either.
- Before adding an input to a base class, check that **every** subclass supports it. If one doesn't, the input belongs in the subclasses that do.

Target structure for the input components (`AbstractInputField` doesn't exist yet):

```
BaseValueAccessor<TValue>
 └─ AbstractInputField<TValue>   abstract @Directive(), not rendered, not exported: shared public inputs
      ├─ TextInputComponent      public, renders <rte-base-text-input>
      └─ NumberInputComponent    public, renders <rte-base-input> and projects its own control

BaseInputComponent               private wrapper, rendered only
 └─ BaseTextInputComponent       private wrapper, rendered only
```

Components that project their own control, such as `NumberInputComponent`, have to render the wrapper: `<ng-content>` is filled by the component's consumer, never by a subclass.

### 2. Member visibility

| The member is read by… | Use | Public API? |
| --- | --- | --- |
| Only its own class | `private` | No |
| Its own template or its subclasses | `protected` (templates can read `protected` since Angular 14) | No |
| Another class of the library | `_` prefix, for example `_focusControl()` | No: excluded from docs and semver |
| Consumers | No prefix, documented | **Yes** |

- **Inputs and outputs are always public API**, whatever their name. Never prefix an input or output with `_`: it stays bindable, so the prefix would only hide it from readers.
- **Internal state that wraps an input** must not take a name reserved for an input by [ADR 0001](./0001-preserve-component-prop-naming-standards.md). For example, the value combining the `disabled` input with the forms-set state is `isEffectivelyDisabled`, never `isDisabled`.

### 3. Documentation is opt-in

A component's Storybook docs list its public API **explicitly**, instead of showing everything Compodoc finds and hiding what shouldn't be there.

- A member that would have to be hidden is a leak. It's fixed in the code (rule 1 or 2), not in the stories.
- No new `table: { disable: true }` entries for inherited or internal members. Existing ones are removed when the leak behind them is fixed.

### 4. Leaked members follow the deprecation process

A leaked input or output is **published public API**, even if it never worked. Removing it follows [ADR 0002](./0002-remove-deprecated-api-on-major-releases.md):
- **Minor:** re-declare it on the public component as an inert `@deprecated` member whose JSDoc says it has no effect.
- **Major:** remove it.

Leaked public class members that aren't inputs or outputs (for example `inputRef`) are listed under Breaking changes in the major that removes them, without individual deprecation.

## Rationale

1. **The public API becomes what the code says.** A consumer reading the component class, or its Compodoc entry, sees exactly what works.
2. **It follows the platform.** TypeScript and Angular only let inheritance add members, so the hierarchy has to be built from the smallest shared set upward.
3. **It matches established libraries.** This ADR takes the stricter combination of what Angular Material and PrimeNG do: additive bases with no accepted leaks, and opt-in docs. See [Prior art](#prior-art).
4. **Consistency with ADR 0001 and 0002.** A shared base is the single place where the ADR 0001 renames and their deprecated aliases are implemented. Rule 4 applies ADR 0002 to leaks, which are the riskiest removals because consumers can't tell a leak from a supported input.

### Prior art

| | Angular Material | PrimeNG |
| --- | --- | --- |
| Base classes | Shared only between components with the same API | `@Directive()` bases layered by capability (`BaseModelHolder` → `BaseEditableHolder` → `BaseInput`). Some leaks are accepted: `p-password` inherits `min`, `max` and `step` |
| Internal members | `_` prefix, plus `@docs-private` when a member can't be renamed | `_` for internal state, `$` for derived values (`$disabled`) |
| Documentation | Opt-out: internal members are excluded | Opt-in: public members are tagged `@group Props` / `@group Emits` |
| Wrapper and control | `mat-form-field` reads the control's state through dependency injection (`MatFormFieldControl`), not through inputs | Thin wrappers such as `p-floatlabel`, with almost no inputs |
| Native `<input>` | Written by the consumer (`matInput`) | Written by the consumer (`pInputText`), or rendered by the component, which then re-declares native attributes one by one (`p-password`) |

The PrimeNG column comes from its `master` source, read on 2026-12-23. The Angular Material column describes its known conventions and wasn't checked against the source.

### Alternatives considered

- **Hide leaks from the docs only** (Compodoc `@ignore`, Storybook argTypes): cheap, but the inputs stay bindable and still do nothing. Rejected.
- **`$` prefix for derived state** (PrimeNG: `$disabled`, `$filled`): readable and collision-free, but a second naming system next to `protected` and `_`. Not adopted. It can be revisited if `protected` proves insufficient.
- **Inheritance with no wrapper** (the public component reuses the private template directly): least code, but the whole private API becomes public. Rejected by rule 1.
- **Dependency injection between wrapper and control** (Material's `MatFormFieldControl`): the wrapper's internal inputs would disappear, but every control would have to implement the contract. Not adopted for now. It can be revisited once the shared base exists.

## Consequences

### Positive

- Bugs like the NAZA ticket, where an input is documented but ignored, can't be introduced by inheritance anymore.
- Stories stop maintaining lists of members to hide.
- Code review has a rule to check against: *"is everything this class inherits meant to be public?"*

### Negative

- Composition costs one declaration and one binding per forwarded input, because Angular has no input spread. This is accepted as the explicit statement of the public contract.
- Existing leaks need a deprecation cycle before they disappear.

### Known leaks

None of these members has any effect on the component that exposes it.

| Component | Leaked inputs and outputs | State |
| --- | --- | --- |
| TextInput | `inputType`, `rightIcon`, `rightIconAriaLabel`, `assistiveTextId`, `showErrorLeftIcon`, `highlighted`, `useLabelForAttribute`, `(rightIconKeydown)` | No longer inherited. Re-declared as `@deprecated`, to be removed in the next major |
| NumberInput | `inputType`, `leftIcon`, `rightIcon`, `rightIconAriaLabel`, `rightIconSize`, `showCounter`, `maxLength`, `autocomplete`, `customStyle`, `ariaRequired`, `assistiveTextId`, `assistiveTextLabel`, `showAssistiveIcon`, `showErrorLeftIcon`, `highlighted`, `useLabelForAttribute`, `(enterKeyDown)`, `(rightIconClick)`, `(rightIconKeydown)` | Still inherited from `BaseInputComponent`. To be deprecated |

NumberInput's `value` is the opposite case: its stories hide it, but it works and is public API, so it must be documented.

## References

- PrimeNG source: [`baseinput`](https://github.com/primefaces/primeng/blob/master/packages/primeng/src/baseinput/baseinput.ts), [`baseeditableholder`](https://github.com/primefaces/primeng/blob/master/packages/primeng/src/baseeditableholder/baseeditableholder.ts), [`password`](https://github.com/primefaces/primeng/blob/master/packages/primeng/src/password/password.ts).
- TypeScript: a subclass can't redeclare a public member as `protected` or `private` (*"Class incorrectly extends base class"*).
- Angular: `protected` members accessible from component templates since v14.
