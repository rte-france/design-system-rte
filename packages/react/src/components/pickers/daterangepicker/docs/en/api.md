The `DateRangePicker` component is the public API. Its props configure the start/end segmented inputs, calendar dropdown, and optional confirm/cancel actions.

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| assistiveAppearance | "description" \| "error" | "description" | Assistive text appearance. Overridden by `"error"` when `isError` is `true`. |
| assistiveTextLabel | string | - | Assistive text shown below the field. |
| assistiveTextLink | string | - | Optional link URL rendered in the assistive text. |
| defaultValue | [Date \| null, Date \| null] \| null | - | Initial range for uncontrolled usage. |
| disabled | boolean | false | Disables both inputs and the calendar triggers. If a range was selected, clears it and calls `onChange(null)`. |
| disabledDates | Date[] | - | Individual dates that cannot be selected. |
| errorMessage | string | - | Error message displayed as assistive text when `isError` is `true`. It takes precedence over `assistiveTextLabel`. |
| hasAction | boolean | false | Shows Confirm and Cancel buttons. `onChange` still reports pending calendar changes before confirmation. |
| hasTodayButton | boolean | false | Shows the button that selects today's date in the calendar. |
| id | string | - | Required unique identifier for the field group and its sub-elements. |
| isCompact | boolean | false | Reduces the height of both fields. |
| isError | boolean | false | Applies error styling to the inputs. |
| label | string | - | Required visible label displayed above the inputs. |
| labelId | string | - | Custom ID for the group label. Defaults to `{id}-label`. |
| maxDate | Date | - | Latest selectable date (inclusive). |
| minDate | Date | - | Earliest selectable date (inclusive). |
| onCancel | () => void | - | Called when a pending calendar selection is canceled. |
| onChange | (value: [Date \| null, Date \| null] \| null) => void | - | Called when the range changes through typing or calendar selection, including pending changes. Also called when cancellation restores the previous range. |
| onValidate | () => void | - | Called on confirmation with `hasAction` or when a calendar selection completes the range without actions. |
| placeholder | string | "jj / mm / aaaa" | Shared placeholder for both empty, editable fields. |
| readonly | boolean | false | Prevents editing the segmented inputs and opening the calendar. |
| required | boolean | false | Marks the field as required in the label. |
| showAssistiveIcon | boolean | false | Shows an icon next to the assistive text. |
| showLabelRequirement | boolean | false | Shows the required indicator next to the label when `required` is `true`. |
| showResetIcon | boolean | false | Shows a reset button in each populated, editable field. The start field's button clears the entire range. The end field's button clears only the end date. |
| todayText | string | "Aujourd'hui" | Label of the button shown when `hasTodayButton` is `true`. |
| value | [Date \| null, Date \| null] \| null | - | Controlled range value as a tuple `[start, end]`. |
| width | string | "490px" | CSS width of the picker container. |
