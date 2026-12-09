The `Checkbox` component is the public API. It renders a styled native checkbox input with an associated label, optional description, and optional error message.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| id | string | — (required) | Unique identifier linked to the label and native input. |
| labelText | string | `""` | Visible label text displayed next to the checkbox. Omit the value or pass an empty string to hide the label. |
| descriptionText | string | `""` | Secondary text displayed below the label when non-empty. |
| isError | boolean | `false` | Applies error styling to the checkbox and label. |
| isDisabled | boolean | `false` | Disables interaction and applies disabled styling. |
| errorText | string | `""` | Error text displayed below the description when `isError` is `true` and non-empty. |
| isReadOnly | boolean | `false` | Displays the current state without allowing changes. |
| indeterminate | boolean | `undefined` | Sets the indeterminate visual state on the native input. |

Migration — these props were removed in v3.0.0:

| Removed prop | Use instead |
|----------|------|
| label | `labelText` |
| showLabel | `labelText` (non-empty shows the label) |
| description | `descriptionText` |
| disabled | `isDisabled` |
| error | `isError` |
| errorMessage | `errorText` |
| readOnly | `isReadOnly` |

The component also accepts standard native checkbox input attributes from `React.InputHTMLAttributes<HTMLInputElement>` (except `id`, `disabled`, and `readOnly`), which are forwarded to the underlying `<input type="checkbox">`.