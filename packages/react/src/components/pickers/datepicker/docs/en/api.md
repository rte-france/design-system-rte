The `DatePicker` component is the public API. Control the selected date through `value` / `defaultValue` and `onChange`, and configure the field, constraints, and calendar actions via props.

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| assistiveAppearance | "description" \| "error" \| "success" \| "link" | "description" | Assistive text style. Overridden to `"error"` when `isError` is `true`. |
| assistiveTextLabel | string | - | Assistive text rendered below the field. Hidden while the calendar is open. |
| assistiveTextLink | string | - | Optional link URL for assistive text with `"link"` appearance. |
| calendarType | "date" \| "year" | "date" | In `"year"` mode, accepts any integer year from 1 to 275760. Typed values commit on blur or Enter. Calendar selections commit immediately or on Confirm when actions are enabled. `onChange` receives January 1 at local midnight, or `null` for invalid or disabled input. |
| cancelText | string | "Annuler" | Label of the cancel button when `hasActions` is `true`. Example: `cancelText="Revenir"`. |
| confirmText | string | "Confirmer" | Label of the confirm button when `hasActions` is `true`. Example: `confirmText="Appliquer"`. |
| defaultValue | Date \| null | - | Initial date when uncontrolled. |
| disabled | boolean | false | Disables the field and prevents opening the calendar. |
| disabledDates | readonly Date[] | - | Individual dates that cannot be selected. |
| errorMessage | string | - | Error message displayed as assistive text when `isError` is `true`. It takes precedence over `assistiveTextLabel`. |
| hasActions | boolean | true | When `true`, the calendar shows Cancel and Confirm actions. Selection stays pending until Confirm. When `false`, calendar selections commit immediately and close the menu. |
| hasTodayButton | boolean | false | Shows a button that selects today's date or the current year, depending on `calendarType`, and focuses its cell if the calendar stays open. The button is disabled if that value cannot be selected. |
| id | string | - (required) | Unique identifier for the input element. |
| isCompact | boolean | false | Enables compact spacing for the date input. |
| isError | boolean | - | Applies the error visual state to the field. |
| label | string | - (required) | Visible label text. |
| maxDate | Date | - | Latest selectable date. |
| minDate | Date | - | Earliest selectable date. |
| onCancel | () => void | - | Called when the user clicks Cancel in the calendar. |
| onChange | (newDate: Date \| null) => void | - | Called when the committed date changes. |
| onValidate | () => void | - | Called when the user clicks Confirm in the calendar. |
| placeholder | string | "jj / mm / aaaa" | Text shown while the field is empty, including on focus. Defaults to `"aaaa"` in `"year"` mode when omitted. Hidden when disabled or read-only. Does not change the input format. |
| readonly | boolean | false | Prevents editing the value and opening the calendar. |
| showResetIcon | boolean | false | Shows a reset button in the populated, editable field. It clears the date and calls `onChange(null)`. |
| required | boolean | false | Marks the field as required on the label. |
| showAssistiveIcon | boolean | false | Shows an icon alongside assistive text. |
| showLabelRequirement | boolean | false | Shows the required indicator on the label when `required` is `true`. |
| todayText | string | "Aujourd'hui" | Label of the button that selects today's date. |
| value | Date \| null | - | Controlled selected date. Omit to run in uncontrolled mode with `defaultValue`. |
| width | string \| number | "248px" | Width of the picker container. |
