The `IconButtonGroupComponent` (`<rte-icon-button-group>`) is the public API. Pass the buttons through `iconButtons`, set the selection rule with `selectionMode`, and listen to `(selectionChange)` to react to user selection.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| iconButtons | `IconButtonItem[]` | — (required) | Buttons displayed in the group. Must contain at least 2 items. |
| selectionMode | `"single" \| "single-strict" \| "multiple"` | — (required) | `"single"` allows zero or one selected button; `"single-strict"` always keeps one selected; `"multiple"` allows any number. |
| selectedId | `string \| null` | — | Id of the selected button in `"single"` and `"single-strict"` modes. Each new value replaces the current selection. |
| defaultSelectedId | `string \| null` | — | Id of the initially selected button in `"single"` and `"single-strict"` modes. Later changes do not update the selection. |
| selectedIds | `readonly string[]` | — | Ids of the selected buttons in `"multiple"` mode. Each new value replaces the current selection. |
| defaultSelectedIds | `readonly string[]` | — | Ids of the initially selected buttons in `"multiple"` mode. Later changes do not update the selection. |
| appearance | `"brand" \| "neutral"` | `"brand"` | Visual variant of the group. |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Layout direction of the buttons. |
| tooltipPosition | `"auto" \| "top" \| "bottom" \| "left" \| "right"` | `"top"` | Placement of the button tooltips. In vertical orientation, `"auto"` places them on the left. |
| isCompact | `boolean` | `false` | Reduces the size of the buttons. |
| isDisabled | `boolean` | `false` | Disables all buttons in the group, including those with `isDisabled: false`. |
| ariaLabel | `string` | — | Accessible name of the group. When it is missing or empty, the group still renders but logs a console warning. |

| Output | Type | Description |
|--------|------|-------------|
| selectionChange | `string \| string[] \| null` | Emitted when the user changes the selection. The value is an id or `null` in `"single"` and `"single-strict"` modes, and an array of ids, in button order, in `"multiple"` mode. |

Each entry in `iconButtons` accepts the following fields:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| id | `string` | Value of `name` | Unique identifier of the button. Set it when several buttons use the same icon, or to change the icon without losing the selection. |
| name | `string` | — (required) | Name of the icon (`RegularIconIdKey` or `TogglableIconIdKey`). |
| label | `string` | — (required) | Accessible name of the button, also displayed in its tooltip. |
| isDisabled | `boolean` | `false` | Disables this button only. The other buttons remain usable. |
