import { ChangeDetectionStrategy, Component, computed, input, output, signal } from "@angular/core";
import { ButtonType } from "@design-system-rte/core/components/button/button.interface";
import { ButtonAppearance, ButtonHierarchy } from "@design-system-rte/core/components/button/common/common-button";
import { ButtonIconSize } from "@design-system-rte/core/components/button/common/common-button.constants";
import { IconButtonSize } from "@design-system-rte/core/components/button/icon-button/icon-button.interface";

import { RegularIconIdKey, TogglableIconIdKey } from "../icon/icon-registry.service";
import { IconButtonComponent } from "../icon-button/icon-button.component";

@Component({
  selector: "rte-icon-button-toggle",
  imports: [IconButtonComponent],
  templateUrl: "./icon-button-toggle.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconButtonToggleComponent {
  readonly disabled = input<boolean>(false);
  readonly name = input.required<RegularIconIdKey | TogglableIconIdKey>();
  readonly size = input<IconButtonSize>("m");
  readonly appearance = input<ButtonAppearance | undefined>(undefined);
  readonly hierarchy = input<ButtonHierarchy | undefined>(undefined);
  readonly isCritical = input<boolean | undefined>(undefined);
  readonly isReversed = input<boolean | undefined>(undefined);
  readonly type = input<ButtonType>("button");
  readonly compactSpacing = input<boolean>(false);
  readonly ariaLabel = input<string | undefined>();
  readonly ariaLabelledBy = input<string | undefined>();

  readonly selected = input<boolean | undefined>();

  readonly internalSelected = signal(false);

  readonly defaultSelected = input<boolean>(false);

  readonly isControlled = computed(() => this.selected() !== undefined);

  readonly click = output<MouseEvent | KeyboardEvent>();

  readonly isSelected = computed(() => {
    return this.isControlled() ? this.selected() : this.internalSelected();
  });

  private toggleInternalSelectedState(): void {
    this.internalSelected.set(!this.internalSelected());
  }

  onClick(event: MouseEvent | KeyboardEvent): void {
    event.stopPropagation();
    this.click.emit(event);
    if (!this.isControlled()) {
      this.toggleInternalSelectedState();
    }
  }

  readonly buttonIconSize = computed(() => ButtonIconSize[this.size()]);
}
