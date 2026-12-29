The `rte-datepicker` component is the public API. It implements `ControlValueAccessor` and exposes inputs and outputs for field configuration, date constraints, and calendar behaviour.

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| assistiveTextAppearance | "description" \| "error" | "description" | Assistive text style. Overridden to `"error"` when `error` is `true`. |
| assistiveTextLabel | string | "" | Assistive text content. Only shown when `hasAssistiveText` is `true`. |
| calendarType | "date" \| "year" | "date" | In `"year"` mode, accepts any integer year from 1 to 275760. Typed values commit on blur or Enter. Calendar selections commit immediately or on Confirm when actions are enabled. `valueChange` and Angular forms receive January 1 at local midnight, or `null` for invalid or disabled input. |
| cancelText | string | "Annuler" | Label of the cancel button when `hasActions` is `true`. Example: `cancelText="Revenir"`. |
| confirmText | string | "Confirmer" | Label of the confirm button when `hasActions` is `true`. Example: `confirmText="Appliquer"`. |
| disabled | boolean | false | Disables the field and prevents opening the calendar. |
| disabledDates | readonly Date[] | [] | Individual dates that cannot be selected. |
| error | boolean | false | Applies the error visual state to the field. |
| errorMessage | string | "" | Error message displayed as assistive text when `error` is `true`. It takes precedence over `assistiveTextLabel`. |
| fieldAriaLabel | string | "" | Accessible name for the segmented date field when no visible label is used. |
| fieldAriaLabelledby | string | "" | ID of an external element that labels the field. When empty and `hasLabel` is `true`, the internal label ID is used. |
| hasActions | boolean | true | When `true`, the calendar shows Cancel and Confirm actions and keeps selections pending until Confirm. When `false`, calendar selections commit immediately and close the menu. |
| hasAssistiveText | boolean | false | Whether assistive text is rendered below the field. |
| hasLabel | boolean | true | Whether the label is rendered. |
| hasTodayButton | boolean | false | Shows a button that selects today's date or the current year, depending on `calendarType`, and focuses its cell if the calendar stays open. The button is disabled if that value cannot be selected. |
| id | string | - | Unique identifier for the field and associated label. |
| isCompact | boolean | false | Enables compact spacing for the date input. |
| labelPosition | "top" \| "side" | "top" | Label placement relative to the field. |
| labelText | string | "Label" | Visible label text. |
| locale | string | "fr-FR" | Locale used for calendar labels and field formatting. |
| maxDate | Date \| undefined | - | Latest selectable date. Dates after this value are disabled in the calendar and rejected on commit. |
| minDate | Date \| undefined | - | Earliest selectable date. Dates before this value are disabled in the calendar and rejected on commit. |
| placeholder | string \| undefined | "jj / mm / aaaa" | Text shown while the field is empty, including on focus. Defaults to `"aaaa"` in `"year"` mode when omitted. Explicit values are preserved. Hidden when disabled or read-only. Does not change the input format. |
| readOnly | boolean | false | Prevents editing the value and opening the calendar. |
| required | boolean | false | Marks the field as required for the label and segmented control. |
| showAssistiveIcon | boolean | false | Shows an icon alongside assistive text. |
| showLabelRequirement | boolean | false | Shows the required indicator on the label when `required` is `true`. |
| showResetIcon | boolean | false | Shows the reset button when the field contains an editable date. |
| todayText | string | "Aujourd'hui" | Label of the button that selects today's date. |
| width | string | "248px" | Field width. Values without a unit are treated as pixels. |

| Output | Type | Description |
| --- | --- | --- |
| openedChange | boolean | Emits when the calendar overlay opens or closes. |
| valueChange | Date \| null | Emits when the committed value changes (typing, Confirm, reset, disabling, or immediate selection when `hasActions` is `false`). |

The component also supports Angular forms integration via `formControlName`, `formControl`, or `[(ngModel)]`. The form control value type is `Date | null`.

Disabling through `disabled` or Angular Forms clears the date, including when the control is initially disabled. A date written while disabled is also cleared. Re-enabling does not restore the old value.
