Import `DatePicker` from `@design-system-rte/react` and manage the selected date in component state. Pass `value` and `onChange` for controlled usage.

```tsx
import { useState } from "react";
import { DatePicker } from "@design-system-rte/react";

function Example() {
  const [date, setDate] = useState<Date | null>(null);

  return <DatePicker id="default-datepicker" label="Date" value={date} onChange={setDate} hasActions />;
}
```

The calendar overlay is portaled to `#overlay-root`. Ensure the overlay root exists in the application shell.

#### Selecting a year

```tsx
<DatePicker label="Année" calendarType="year" hasActions={false} hasTodayButton onChange={setDate} />
```

Type a year from 1 to 275760, then press Enter or leave the field to commit it. The first digit replaces the displayed year and the following digits append up to six characters. The seventh digit starts a new draft. Focusing or clicking the field, pressing Enter or using the up or down arrow makes the next digit replace the whole year again. Backspace and Delete clear the draft. On commit, `0099` displays as `99`. Moving focus to the calendar button commits the draft before opening the menu. In a controlled form, read the committed year through `onChange`, which runs before the native Enter submit.

With `hasActions={false}`, selecting a year in the grid commits immediately. With actions enabled, Confirm commits the pending year and Cancel restores the previous value. The Today button selects the current year.

An incoming date such as `new Date(2025, 5, 15)` displays `2025` without calling `onChange`. Set `calendarType` once: changing it while the component is displayed is not supported.

#### Disabled

```tsx
<DatePicker id="disabled-datepicker" label="Date" value={date} onChange={setDate} disabled />
```

Disables the segmented field and calendar trigger.

#### Error

```tsx
<DatePicker id="error-datepicker" label="Date" value={date} onChange={setDate} isError />
```

Applies the error visual state to the field.

#### Uncontrolled default value

```tsx
<DatePicker id="uncontrolled-datepicker" label="Date" defaultValue={new Date(2026, 5, 15)} />
```

Initialises the picker with a date without controlling `value` from parent state.

#### Controlled prop update

```tsx
const [date, setDate] = useState<Date | null>(new Date(2026, 5, 10));

return (
  <>
    <button type="button" onClick={() => setDate(new Date(2026, 5, 22))}>
      Set to 22/06/2026
    </button>
    <button type="button" onClick={() => setDate(null)}>
      Clear
    </button>
    <DatePicker id="controlled-datepicker" label="Date" value={date} onChange={setDate} />
  </>
);
```

The displayed date follows external `value` updates from parent state.
