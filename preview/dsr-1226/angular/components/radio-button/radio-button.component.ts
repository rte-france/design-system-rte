import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, effect, input, output } from "@angular/core";
import {
  generateId,
  logError,
  RADIO_BUTTON_DISABLED_AND_ERROR,
  RADIO_BUTTON_READ_ONLY_AND_ERROR,
} from "@design-system-rte/core";
import {
  labelSize,
  RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR,
} from "@design-system-rte/core/components/radio-button/radio-button.constants";
import { getRadioButtonAccessibleName } from "@design-system-rte/core/components/radio-button/radio-button.utils";

import { AssistiveTextComponent } from "../assistive-text/assistive-text.component";

@Component({
  selector: "rte-radio-button",
  imports: [CommonModule, AssistiveTextComponent],
  templateUrl: "./radio-button.component.html",
  styleUrl: "./radio-button.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadioButtonComponent {
  /** @deprecated Use `labelText` instead */
  readonly label = input("");
  readonly labelText = input("");
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly ariaLabelledBy = input<string | undefined>(undefined);
  readonly value = input("");
  readonly groupName = input("");
  /** @deprecated Use `isDisabled` instead */
  readonly disabled = input(false);
  readonly isDisabled = input(false);
  /** @deprecated Use `isError` instead */
  readonly error = input(false);
  readonly isError = input(false);
  /** @deprecated Use `isReadOnly` instead */
  readonly readOnly = input(false);
  readonly isReadOnly = input(false);
  labelSize = labelSize;
  readonly isChecked = input(false);
  readonly descriptionText = input("");
  readonly errorText = input("");

  readonly computedLabelText = computed(() => this.labelText() || this.label());
  readonly computedIsDisabled = computed(() => this.isDisabled() || this.disabled());
  readonly computedIsError = computed(() => this.isError() || this.error());
  readonly computedIsReadOnly = computed(() => this.isReadOnly() || this.readOnly());

  readonly descriptionTextId = generateId();
  readonly errorTextId = generateId();
  readonly visibleErrorText = computed(() => (this.computedIsError() ? this.errorText() : ""));
  readonly ariaDescribedBy = computed(
    () =>
      [this.descriptionText() && this.descriptionTextId, this.visibleErrorText() && this.errorTextId]
        .filter(Boolean)
        .join(" ") || null,
  );

  readonly accessibleLabel = computed(() =>
    getRadioButtonAccessibleName({
      label: this.computedLabelText(),
      ariaLabel: this.ariaLabel(),
    }),
  );
  private readonly hasAccessibleName = computed(() => this.accessibleLabel() !== null || !!this.ariaLabelledBy());
  private readonly isReadOnlyAndError = computed(() => this.computedIsError() && this.computedIsReadOnly());
  private readonly isDisabledAndError = computed(() => this.computedIsError() && this.computedIsDisabled());

  readonly isDisplayed = computed(() => {
    return this.hasAccessibleName() && !this.isReadOnlyAndError() && !this.isDisabledAndError();
  });

  readonly changeEvent = output<string>();

  constructor() {
    effect(() => {
      if (!this.hasAccessibleName()) {
        logError("Radio button", RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR);
      }
      if (this.isReadOnlyAndError()) {
        logError("Radio button", RADIO_BUTTON_READ_ONLY_AND_ERROR);
      }
      if (this.isDisabledAndError()) {
        logError("Radio button", RADIO_BUTTON_DISABLED_AND_ERROR);
      }
    });
  }

  onChange() {
    if (this.computedIsDisabled() || this.computedIsReadOnly()) {
      return;
    }
    this.changeEvent.emit(this.value());
  }
}
