### Button count and identifiers

`iconButtons` must contain at least **2** buttons, each with a unique, non-empty identifier (`id`, or `name` when `id` is omitted). Otherwise, the component logs a console warning and does not render.

### Initial selection in single-strict mode

When `selectedId` is omitted or does not match any button, the first button is selected. `selectionChange` does not emit for this automatic selection.

### Selection updates from the parent

The group updates as soon as the user activates a button. A new `selectedId` or `selectedIds` value replaces the current selection, but passing the same value again has no effect. Update the bound value in `(selectionChange)` to keep both in sync.

Identifiers that do not match any button are ignored. `selectionChange` only emits after a user action.

### Changes to the buttons or selection mode

When `iconButtons` changes, the remaining buttons keep their selection, even if their order changes. A selected button that is removed is selected again if it comes back before the user changes the selection.

When `selectionMode` changes, the selection is reset to the current value of `selectedId` or `selectedIds`.

### Type of the emitted selection

`selectionChange` has the same type in every selection mode. Check whether the emitted value is an array before assigning it to a `string` or `string[]` property.

### Keyboard navigation

Each enabled button is a separate Tab stop. Arrow keys do not move focus between buttons.
