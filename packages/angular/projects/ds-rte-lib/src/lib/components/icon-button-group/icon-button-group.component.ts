import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from "@angular/core";
import {
  computeNextIconButtonSelection,
  computedDividerStyle,
  getIconButtonId,
  IconButtonGroupSelectionMode,
  IconButtonItem,
  normalizeIconButtonSelection,
  Position,
  validateIconButtonConfiguration,
} from "@design-system-rte/core";
import { logWarn } from "@design-system-rte/core/utils/log-handlers";

import { IconComponent } from "../icon/icon.component";
import { TooltipDirective } from "../tooltip/tooltip.directive";

@Component({
  selector: "rte-icon-button-group",
  imports: [CommonModule, IconComponent, TooltipDirective],
  templateUrl: "./icon-button-group.component.html",
  styleUrl: "./icon-button-group.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconButtonGroupComponent {
  readonly iconButtons = input.required<IconButtonItem[]>();
  readonly selectionMode = input.required<IconButtonGroupSelectionMode>();
  readonly selectedId = input<string | null>(null);
  readonly selectedIds = input<readonly string[]>([]);
  readonly isDisabled = input<boolean>(false);
  readonly isCompact = input<boolean>(false);
  readonly orientation = input<"horizontal" | "vertical">("horizontal");
  readonly tooltipPosition = input<Position>("top");
  readonly appearance = input<"brand" | "neutral">("brand");
  readonly ariaLabel = input<string>();

  readonly selectionChange = output<string | string[] | null>();

  private readonly internalSelectedIds = signal<readonly string[]>([]);

  private readonly iconButtonIds = computed(() => this.iconButtons().map(getIconButtonId));
  private readonly configurationIssue = computed(() => validateIconButtonConfiguration(this.iconButtonIds()));

  private readonly activeIds = computed(() =>
    normalizeIconButtonSelection({
      ids: this.iconButtonIds(),
      selectedIds: this.internalSelectedIds(),
      selectionMode: this.selectionMode(),
    }),
  );

  readonly isValid = computed(() => !this.configurationIssue());
  readonly iconSize = computed(() => (this.isCompact() ? 20 : 24));
  readonly computedTooltipPosition = computed(() =>
    this.orientation() === "vertical" && this.tooltipPosition() === "auto" ? "left" : this.tooltipPosition(),
  );

  readonly items = computed(() => {
    const ids = this.iconButtonIds();
    const activeIds = this.activeIds();

    return this.iconButtons().map(({ name, label, isDisabled }, index) => {
      const isActive = activeIds.includes(ids[index]);

      return {
        id: ids[index],
        name,
        label,
        isActive,
        isDisabled: this.isDisabled() || !!isDisabled,
        dividerStyle: computedDividerStyle({
          isCurrentAndLastActive: isActive && activeIds.includes(ids[index + 1]),
          isDisabled: this.isDisabled(),
          appearance: this.appearance(),
          isCompact: this.isCompact(),
          orientation: this.orientation(),
        }),
      };
    });
  });

  constructor() {
    effect(() => {
      const selectedId = this.selectedId();
      const singleSelection = selectedId === null ? [] : [selectedId];
      this.internalSelectedIds.set(this.selectionMode() === "multiple" ? this.selectedIds() : singleSelection);
    });

    effect(() => {
      const configurationIssue = this.configurationIssue();
      if (configurationIssue) {
        logWarn("IconButtonGroup", configurationIssue);
      } else if (!this.ariaLabel()?.trim()) {
        logWarn("IconButtonGroup", "Missing required aria-label for accessibility.");
      }
    });
  }

  onItemClick(clickedId: string): void {
    const selectionMode = this.selectionMode();
    const isAlreadySelected = this.activeIds().includes(clickedId);

    if (selectionMode === "single-strict" && isAlreadySelected) {
      return;
    }

    const nextIds = computeNextIconButtonSelection({
      ids: this.iconButtonIds(),
      selectedIds: this.activeIds(),
      clickedId,
      selectionMode,
    });

    this.internalSelectedIds.set(nextIds);
    this.selectionChange.emit(selectionMode === "multiple" ? nextIds : (nextIds[0] ?? null));
  }
}
