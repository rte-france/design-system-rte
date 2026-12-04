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
  /** @deprecated Use `labelText` instead. */
  readonly label = input<string>();
  readonly value = input("");
  readonly indeterminate = input(false);
  readonly descriptionText = input<string>();
  /** @deprecated Use `descriptionText` instead. */
  readonly description = input<string>();
  /** @deprecated Element display should be controlled by `labelText` instead. */
  readonly showLabel = input(true);
  readonly isDisabled = input<boolean>();
  /** @deprecated Use `isDisabled` instead. */
  readonly disabled = input<boolean>();
  readonly isError = input<boolean>();
  /** @deprecated Use `isError` instead. */
  readonly error = input<boolean>();
  readonly errorText = input<string>();
  /** @deprecated Use `errorText` instead. */
  readonly errorMessage = input<string>();
  readonly isReadOnly = input<boolean>();
  /** @deprecated Use `isReadOnly` instead. */
  readonly readOnly = input<boolean>();
  readonly checked = input(false);
  readonly tabindex = input<string | number>();
  readonly ariaLabel = input<string>();

  readonly checkedChange = output<boolean>();

  readonly effectiveLabelText = computed(() => this.labelText() ?? this.label() ?? "");
  readonly effectiveDescriptionText = computed(() => this.descriptionText() ?? this.description() ?? "");
  readonly effectiveErrorText = computed(() => this.errorText() ?? this.errorMessage() ?? "");
  readonly effectiveIsDisabled = computed(() => !!(this.isDisabled() ?? this.disabled()));
  readonly effectiveIsReadOnly = computed(() => !!(this.isReadOnly() ?? this.readOnly()));
  readonly effectiveIsError = computed(() => !!(this.isError() ?? this.error()));
  readonly showVisibleLabel = computed(() => !!this.effectiveLabelText() && this.showLabel());

  readonly internalChecked = signal<boolean>(false);

  constructor() {
    effect(() => {
      this.internalChecked.set(this.checked());
    });
  }

  onClick(event: MouseEvent) {
    if (this.effectiveIsReadOnly()) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  onChange(event: Event) {
    if (this.effectiveIsReadOnly() || this.effectiveIsDisabled()) {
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
      if (this.effectiveIsReadOnly()) {
        event.preventDefault();
      }
    }
  }
}
