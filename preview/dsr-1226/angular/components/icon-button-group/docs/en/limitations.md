### Button count and identifiers

`iconButtons` must contain at least **2** buttons, each with a unique, non-empty identifier (`id`, or `name` when `id` is omitted). Otherwise, the component logs a console warning and does not render.

### Valid selection

The component logs a console warning and does not render when the selection is invalid:

- An identifier does not match any button.
- `selectedIds` or `defaultSelectedIds` contains the same identifier more than once.
- No button is selected in `"single-strict"` mode. Provide `selectedId` or `defaultSelectedId`.

### Initial selection

Use `defaultSelectedId` or `defaultSelectedIds` to set only the initial selection. When `selectedId` or `selectedIds` is also provided, it takes precedence over the default value.

### Selection updates from the parent

The group updates as soon as the user activates a button, even if the parent does not update `selectedId` or `selectedIds`. A new `selectedId` or `selectedIds` value replaces the current selection, but passing the same value again has no effect. Update the bound value in `(selectionChange)` to keep both in sync.

`selectionChange` only emits after a user action.

### Changes to the buttons or selection mode

When `iconButtons` changes, the remaining buttons keep their selection, even if their order changes. If you remove a selected button, update `selectedId` or `selectedIds` at the same time. Otherwise, the selection becomes invalid and the group does not render. If you only use the default inputs, do not remove a selected button.

When `selectionMode` changes, the selection is reset to the current value of `selectedId` or `selectedIds`, or to the default value if none is provided.

### Type of the emitted selection

`selectionChange` has the same type in every selection mode. Check whether the emitted value is an array before assigning it to a `string` or `string[]` property.

### Keyboard navigation

Each enabled button is a separate Tab stop. Arrow keys do not move focus between buttons.
