Import `IconButtonGroupComponent` and pass the buttons through `iconButtons`. Provide `ariaLabel` to name the group for assistive technologies.

```typescript
import { Component } from "@angular/core";
import { IconButtonGroupComponent } from "@design-system-rte/angular";
import { IconButtonItem } from "@design-system-rte/core";

@Component({
  selector: "app-example",
  imports: [IconButtonGroupComponent],
  template: `
    <rte-icon-button-group
      [iconButtons]="iconButtons"
      selectionMode="single"
      selectedId="visibility-show"
      ariaLabel="Icon selection"
      (selectionChange)="onSelectionChange($event)"
    />
  `,
})
export class ExampleComponent {
  iconButtons: IconButtonItem[] = [
    { name: "visibility-show", label: "Read only" },
    { name: "edit", label: "Edit" },
  ];

  onSelectionChange(selection: string | string[] | null): void {
    console.log("Selection changed", selection);
  }
}
```

The selection mode determines what happens when the user activates a button that is already selected:

| Mode | Allowed selection | Activating a selected button |
|------|-------------------|------------------------------|
| `"single"` | Zero or one button | Deselects the button. |
| `"single-strict"` | Exactly one button | Keeps the selection. `selectionChange` does not emit. |
| `"multiple"` | Any number of buttons | Deselects this button only. |

#### Single strict

```html
<rte-icon-button-group
  [iconButtons]="[
    { name: 'format-align-left', label: 'Align Left' },
    { name: 'format-align-center', label: 'Align Center' },
    { name: 'format-align-right', label: 'Align Right' },
    { name: 'format-align-justify', label: 'Align Justify' }
  ]"
  selectionMode="single-strict"
  selectedId="format-align-left"
  ariaLabel="Text alignment"
/>
```

Use `selectionMode="single-strict"` when one button must always stay selected.

(`"single" | "single-strict" | "multiple"`)

#### Multiple

```html
<rte-icon-button-group
  [iconButtons]="[
    { name: 'mic', label: 'Microphone' },
    { name: 'volume-up', label: 'Volume' },
    { name: 'video-camera', label: 'Video Camera' }
  ]"
  selectionMode="multiple"
  [selectedIds]="['mic']"
  ariaLabel="Active devices"
/>
```

Use `selectionMode="multiple"` with `selectedIds` to let users select several buttons.

#### Vertical

```html
<rte-icon-button-group
  [iconButtons]="iconButtons"
  selectionMode="single"
  selectedId="visibility-show"
  orientation="vertical"
  tooltipPosition="left"
  ariaLabel="Icon selection"
/>
```

Stack the buttons with `orientation="vertical"`. Place the tooltips on the side so they do not cover the other buttons.

(`"horizontal" | "vertical"`)

#### Neutral

```html
<rte-icon-button-group
  [iconButtons]="iconButtons"
  selectionMode="single"
  selectedId="visibility-show"
  appearance="neutral"
  ariaLabel="Icon selection"
/>
```

Switch between brand and neutral styling with `appearance`.

(`"brand" | "neutral"`)

#### Compact

```html
<rte-icon-button-group
  [iconButtons]="iconButtons"
  selectionMode="single"
  selectedId="visibility-show"
  [isCompact]="true"
  ariaLabel="Icon selection"
/>
```

Use `isCompact` for a denser layout in toolbars or tight containers.
