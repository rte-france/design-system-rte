### Date format

In `"date"` mode, the input displays dates in **DD/MM/YYYY** format. Segment order and separators are fixed. Calendar month names follow the runtime locale, but the typed format does not change.

In `"year"` mode, the input accepts integers from 1 to 275760 and represents a selected year as January 1 at local midnight. That date can fall outside `minDate` or `maxDate` because it represents a year, not a selected day. A year is disabled only when no day is selectable after applying `minDate`, `maxDate` and `disabledDates`. On blur or Enter, invalid input is cleared and a disabled year stays visible. Both commit `null` if the committed value was not already empty. There is no `"month"` selection mode.

In `"year"` mode, a supplied year outside the configured bounds remains displayed and committed until the user changes it. Leaving the field or pressing Enter without changing the displayed year does not emit a value.

### Pending vs committed selection

When `hasActions` is `true`, calendar day selection updates a pending value until the user clicks **Confirm**. With `hasActions` set to `false`, a day selection commits immediately and closes the menu. Cancel and overlay dismiss restore the last committed value when actions are enabled.

### Assistive text visibility

Assistive text is hidden while the calendar dropdown is open (`assistiveTextLabel && !isDropdownOpen`). Do not rely on assistive text being visible during calendar interaction.

### Overlay portal

The calendar menu renders inside `#overlay-root`. Without the overlay root in the app shell, the dropdown will not display correctly.
