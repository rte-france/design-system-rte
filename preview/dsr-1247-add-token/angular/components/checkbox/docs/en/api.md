The `rte-checkbox` component is the public API. Import `CheckboxComponent` in the consuming component's `imports` array and bind inputs on the element.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| id | string | — (required) | Unique identifier linked to the label and native input. |
| labelText | string | `""` | Visible label text displayed next to the checkbox. Omit the value or pass an empty string to hide the label. |
| value | string | `""` | Value submitted with the native checkbox input. |
| indeterminate | boolean | `false` | Sets the indeterminate visual state on the native input. |
| descriptionText | string | `""` | Secondary text displayed below the label when non-empty. |
| isDisabled | boolean | `false` | Disables interaction and applies disabled styling. |
| isError | boolean | `false` | Applies error styling to the checkbox and label. |
| errorText | string | `""` | Error text displayed below the description when `isError` is `true` and non-empty. |
| isReadOnly | boolean | `false` | Displays the current state without allowing changes. |
| checked | boolean | `false` | Checked state of the checkbox. Use with `(checkedChange)` for controlled usage. |
| tabindex | string \| number | `undefined` | Tab order override passed to the native input. |
| ariaLabel | string | `undefined` | Accessible name applied as `aria-label` when no visible label is rendered. |

Migration — these inputs were removed in v5.0.0:

| Removed input | Use instead |
|----------|------|
| label | `labelText` |
| showLabel | `labelText` (non-empty shows the label) |
| description | `descriptionText` |
| disabled | `isDisabled` |
| error | `isError` |
| errorMessage | `errorText` |
| readOnly | `isReadOnly` |

| Output | Type | Description |
|--------|------|-------------|
| checkedChange | boolean | Emitted when the user toggles the checked state. |