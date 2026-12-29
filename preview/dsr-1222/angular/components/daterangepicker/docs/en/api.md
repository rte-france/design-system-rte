The `rte-daterangepicker` component (`DaterangepickerComponent`) is the public API. Bind the range with `ngModel` or a reactive form control. Listen to `valueChange` to handle range updates directly.

The calendar includes a button that selects today's date. It is disabled when today is before `minDate`, after `maxDate`, or listed in `disabledDates`.

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| assistiveTextAppearance | "description" \| "error" | "description" | Assistive text appearance. Overridden by `"error"` when `error` is `true`. |
| assistiveTextLabel | string | "" | Assistive text content. |
| disabled | boolean | false | Disables both inputs and the calendar triggers. If a range was selected, clears it and emits `null` to the form and through `valueChange`. |
| disabledDates | readonly Date[] | [] | Individual dates that cannot be selected. |
| error | boolean | false | Applies error styling to the inputs. |
| errorMessage | string | "" | Error message displayed as assistive text when `error` is `true`. It takes precedence over `assistiveTextLabel`. |
| fieldAriaLabelledby | string | "" | Custom `aria-labelledby` for the input group. When empty, falls back to the label ID when `hasLabel` is `true`. |
| hasActions | boolean | true | Shows Confirm and Cancel buttons. Selections made in the calendar, including with the “Aujourd'hui” button, remain pending until confirmation. |
| hasAssistiveText | boolean | false | Enables assistive text below the field. |
| hasLabel | boolean | true | Shows or hides the label block. |
| hasTodayButton | boolean | false | Shows the button that selects today's date in the calendar. |
| id | string | - | Required unique identifier for the field group and its sub-elements. |
| isCompact | boolean | false | Reduces the height of both fields. |
| labelPosition | "top" \| "side" | "top" | Declared input. It does not change label placement in the current implementation. |
| labelText | string | "Label" | Visible label displayed above the inputs. |
| locale | string | "fr-FR" | Locale used for date formatting in the segmented fields. |
| maxDate | Date \| undefined | - | Latest selectable date (inclusive). |
| minDate | Date \| undefined | - | Earliest selectable date (inclusive). |
| placeholder | string | "jj / mm / aaaa" | Shared placeholder for both empty, editable fields before they receive focus. |
| openedChange | OutputEmitterRef\<boolean\> | - | Emits the initial open state and subsequent changes to it. |
| readOnly | boolean | false | Prevents editing the segmented inputs and opening the calendar. |
| required | boolean | false | Marks the field as required in the label. |
| showAssistiveIcon | boolean | false | Shows an icon next to the assistive text. |
| showLabelRequirement | boolean | false | Shows the required indicator next to the label when `required` is `true`. |
| showResetIcon | boolean | false | Enables reset buttons. The start field's button clears the entire range. The end field's button clears only the end date. |
| todayText | string | "Aujourd'hui" | Label of the button shown when `hasTodayButton` is `true`. |
| valueChange | OutputEmitterRef\<[Date \| null, Date \| null] \| null\> | - | Emits range updates from the segmented fields. For calendar selections, emits on confirmation with `hasActions` or as soon as the range changes without actions. |
| width | string | "490px" | CSS width of the picker container. |
