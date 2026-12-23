### Date format

In `"date"` mode, the segmented field uses a fixed **DD/MM/YYYY** display format. The `locale` input affects calendar month names and accessibility labels, not the segment order or separator.

In `"year"` mode, the field accepts integers from 1 to 275760 and represents a selected year as January 1 at local midnight. That date can fall outside `minDate` or `maxDate` because it represents a year, not a selected day. A year is disabled only when no day is selectable after applying `minDate`, `maxDate` and `disabledDates`. On blur or Enter, invalid input is cleared and a disabled year stays visible. Both commit `null` if the committed value was not already empty. There is no `"month"` selection mode.

Pasting a full date is not supported in `"year"` mode. The field keeps the first six digits, so pasting `15/06/2024` produces the draft `150620`, not `2024`.

In `"year"` mode, a supplied year outside the configured bounds remains displayed and committed until the user changes it. Leaving the field or pressing Enter without changing the displayed year does not emit a value.

### Pending vs committed selection

When `hasActions` is `true` (default), calendar day selection updates a pending value only. The committed value changes when the user clicks **Confirm**, completes a valid typed date, or selects a day with `hasActions` set to `false`. Dismissal paths — outside click, Escape, Cancel, or clicking the segmented field while open — restore the last committed value.

### Overlay portal

The calendar menu is rendered in the application overlay layer (`#overlay-root`). Ensure the overlay root is present in the app shell; otherwise the menu will not appear or focus trapping will not activate.
