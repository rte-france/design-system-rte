Import `DatepickerComponent` and use `<rte-datepicker>` in templates. The component works with reactive forms, template-driven forms, or standalone two-way binding through `(valueChange)`.

#### Selecting a year

```html
<rte-datepicker labelText="Année" calendarType="year" [hasActions]="false" [hasTodayButton]="true"
  (valueChange)="onDateChange($event)" />
```

Type a year from 1 to 275760, then press Enter or leave the field to commit it. The first digit replaces the displayed year and the following digits append up to six characters. The seventh digit starts a new draft. Focusing or clicking the field, pressing Enter or using the up or down arrow makes the next digit replace the whole year again. Backspace and Delete clear the draft. On commit, `0099` displays as `99`. Moving focus to the calendar button commits the draft before opening the menu.

With `[hasActions]="false"`, selecting a year in the grid commits immediately. With actions enabled, Confirm commits the pending year and Cancel restores the previous value. The Today button selects the current year.

Writing a date such as `new Date(2025, 5, 15)` through a `FormControl` displays `2025` without emitting `valueChange`. Set `calendarType` once: changing it while the component is displayed is not supported.

#### Reactive forms

```typescript
import { Component } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { DatepickerComponent } from "@design-system-rte/angular";

@Component({
  selector: "app-example",
  imports: [ReactiveFormsModule, DatepickerComponent],
  template: `
    <form [formGroup]="form">
      <rte-datepicker
        formControlName="appointmentDate"
        id="appointment-date"
        labelText="Appointment date"
        [hasLabel]="true"
        locale="fr-FR"
        (valueChange)="onDateChange($event)"
        (openedChange)="onOpenedChange($event)"
      />
    </form>
  `,
})
export class ExampleComponent {
  readonly form = new FormGroup({
    appointmentDate: new FormControl<Date | null>(null, Validators.required),
  });

  onDateChange(date: Date | null): void {
    console.log(date);
  }

  onOpenedChange(open: boolean): void {
    console.log(open);
  }
}
```

Do not use `<rte-datepicker-menu>` or `<rte-datepicker-segmented-field>` in application templates. Those selectors are internal building blocks managed by `rte-datepicker`.

#### Error

```html
<rte-datepicker
  id="datepicker"
  labelText="Label"
  [hasLabel]="true"
  [error]="true"
  [hasAssistiveText]="true"
  assistiveTextLabel="Error message"
  assistiveTextAppearance="error"
  [showAssistiveIcon]="true"
/>
```

Shows the field in an error state with error-styled assistive text and icon.
