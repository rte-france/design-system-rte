import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from "@angular/core";

import { IconComponent } from "../icon/icon.component";

@Component({
  selector: "rte-checkbox",
  imports: [CommonModule, IconComponent],
  templateUrl: "./checkbox.component.html",
  styleUrl: "./checkbox.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxComponent {
  readonly id = input.required<string>();
  readonly labelText = input<string>();
  readonly value = input("");
  readonly indeterminate = input(false);
  readonly descriptionText = input<string>();
  readonly isDisabled = input<boolean>(false);
  readonly isError = input<boolean>(false);
  readonly errorText = input<string>();
  readonly isReadOnly = input<boolean>(false);
  readonly checked = input(false);
  readonly tabindex = input<string | number>();
  readonly ariaLabel = input<string>();

  readonly checkedChange = output<boolean>();

  readonly showVisibleLabel = computed(() => !!this.labelText());

  readonly internalChecked = signal<boolean>(false);

  constructor() {
    effect(() => {
      this.internalChecked.set(this.checked());
    });
  }

  onClick(event: MouseEvent) {
    if (this.isReadOnly()) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  onChange(event: Event) {
    if (this.isReadOnly() || this.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const inputElement = event.target as HTMLInputElement | null;
    const isChecked = !!inputElement?.checked;
    this.internalChecked.set(isChecked);
    this.checkedChange.emit(isChecked);
  }

  onKeydown(event: KeyboardEvent) {
    if (event.code === "Space") {
      if (this.isReadOnly()) {
        event.preventDefault();
      }
    }
  }
}
