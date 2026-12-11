import { CommonModule } from "@angular/common";
import {
  Component,
  input,
  computed,
  output,
  signal,
  viewChild,
  ElementRef,
  ChangeDetectionStrategy,
  AfterViewInit,
  contentChild,
  TemplateRef,
  effect,
} from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { IconSize } from "@design-system-rte/core";
import { ButtonAppearance } from "@design-system-rte/core/components/button/common/common-button";
import {
  SELECT_DROPDOWN_OFFSET,
  THRESHOLD_BOTTOM_POSITION,
} from "@design-system-rte/core/components/select/select.constants";
import { SelectOption, SelectProps } from "@design-system-rte/core/components/select/select.interface";
import { getSelectedOption } from "@design-system-rte/core/components/select/select.utils";
import { ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";

import { AssistiveTextComponent } from "../assistive-text/assistive-text.component";
import { BadgeComponent } from "../badge/badge.component";
import { ChipComponent } from "../chip/chip.component";
import { DropdownModule } from "../dropdown";
import { DropdownItemConfig } from "../dropdown/dropdown-item/dropdown-item.component";
import { IconComponent } from "../icon/icon.component";
import { IconButtonComponent } from "../icon-button/icon-button.component";
import { BaseValueAccessor } from "../input/base-value-accessor";
import { RequiredIndicatorComponent } from "../input/required-indicator/required-indicator.component";

import { SelectFooterDirective } from "./select-footer.directive";
import { SelectHeaderDirective } from "./select-header.directive";

@Component({
  selector: "rte-select",
  imports: [
    CommonModule,
    IconComponent,
    DropdownModule,
    IconButtonComponent,
    AssistiveTextComponent,
    ChipComponent,
    BadgeComponent,
    RequiredIndicatorComponent,
  ],
  templateUrl: "./select.component.html",
  styleUrl: "./select.component.scss",
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: SelectComponent,
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectComponent<T extends string = string> extends BaseValueAccessor<T | T[]> implements AfterViewInit {
  readonly id = input<string>();
  readonly name = input<string>();
  readonly ariaLabelledby = input<string>();
  readonly label = input<string>();
  readonly labelId = input<string>();
  readonly labelPosition = input<SelectProps["labelPosition"]>("top");
  readonly assistiveTextLabel = input<string>();
  readonly errorMessage = input<string>();
  readonly assistiveTextAppearance = input<SelectProps["assistiveAppearance"]>("description");
  readonly assistiveTextLink = input<string>();
  readonly required = input<boolean>(false);
  readonly showLabelRequirement = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly readOnly = input<boolean>(false);
  readonly options = input<SelectOption<T>[]>([]);
  readonly isError = input<boolean>(false);
  readonly showAssistiveIcon = input<boolean>(false);
  readonly showResetButton = input<boolean>(false);
  readonly multiple = input<boolean>(false);
  readonly value = input<T | T[]>();
  readonly withSelectAll = input<boolean>(false);
  readonly optionToDisplay = input<SelectProps["optionToDisplay"]>("first-selected");
  readonly width = input<number | string>("350px");
  readonly compactSpacing = input<boolean>(false);
  readonly placeholder = input<string>();
  readonly variant = input<SelectProps["variant"]>("default");
  readonly maxHeight = input<number>(200);

  readonly selectRef = viewChild<ElementRef<HTMLElement>>("selectRef");
  readonly buttonsContainerRef = viewChild<ElementRef<HTMLElement>>("buttonsContainerRef");
  readonly labelContainerRef = viewChild<ElementRef<HTMLElement>>("labelContainerRef");

  readonly labelContainerWidth = signal<number | undefined>(undefined);

  readonly selectDropdownOffset = SELECT_DROPDOWN_OFFSET;
  readonly assistiveTextId = computed(() => (this.id() ? `${this.id()}-assistive-text` : null));
  readonly computedAssistiveTextLabel = computed(() =>
    this.isError() ? this.errorMessage() || this.assistiveTextLabel() : this.assistiveTextLabel(),
  );

  readonly headerDirective = contentChild(SelectHeaderDirective);
  readonly footerDirective = contentChild(SelectFooterDirective);

  readonly headerTemplate = input<TemplateRef<HTMLElement> | undefined>(undefined);
  readonly footerTemplate = input<TemplateRef<HTMLElement> | undefined>(undefined);

  readonly headerContentRef = viewChild<ElementRef<HTMLElement>>("headerContent");
  readonly footerContentRef = viewChild<ElementRef<HTMLElement>>("footerContent");

  readonly hasHeaderContent = computed(() => {
    const hasTemplate = this.headerDirective()?.templateRef || !!this.headerTemplate();
    const hasProjectedContent = !!this.headerContentRef()?.nativeElement?.children.length;
    return hasTemplate || hasProjectedContent;
  });

  readonly hasFooterContent = computed(() => {
    const hasTemplate = this.footerDirective()?.templateRef || !!this.footerTemplate();
    const hasProjectedContent = !!this.footerContentRef()?.nativeElement?.children.length;
    return hasTemplate || hasProjectedContent;
  });

  readonly clearButton = computed(() => {
    return this.buttonsContainerRef()?.nativeElement.querySelector(
      ".rte-icon-button.clear-button",
    ) as HTMLElement | null;
  });

  readonly dropdownPosition = computed<"bottom" | "top">(() => {
    const selectElement = this.selectRef()?.nativeElement;
    if (selectElement) {
      const rect = selectElement.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      return spaceBelow >= THRESHOLD_BOTTOM_POSITION ? "bottom" : "top";
    }
    return "bottom";
  });

  readonly optionsFormatted = computed(() => {
    const options = this.options();

    if (this.withSelectAll()) {
      return [
        {
          id: "select-all",
          label: "Sélectionner tout",
          selected: this.areAllOptionsSelected(),
          hasCheckbox: true,
          hasSeparator: true,
          isIndeterminate: options.some((option) => this.isSelected(option.value)) && !this.areAllOptionsSelected(),
        },
        ...options.map((option) => this.mapOptionToDropdownItemConfig(option)),
      ];
    }

    return options.map((option) => ({ ...this.mapOptionToDropdownItemConfig(option), hasSeparator: false }));
  });

  readonly internalValue = signal<T | T[] | undefined>(this.value());

  readonly valueChange = output<T | T[]>();

  readonly currentDisplayedOption = computed(() =>
    getSelectedOption(this.optionToDisplay() || "first-selected", this.options(), this.internalValue()!),
  );

  readonly hasSelectedValue = computed(() => {
    const currentValue = this.internalValue();
    return this.multiple() ? Array.isArray(currentValue) && !!currentValue?.length : !!currentValue;
  });

  readonly shouldDisplayPlaceholder = computed(() => {
    return this.placeholder() && !(this.isDisabled() || this.readOnly());
  });

  readonly shouldDisplayClearButton = computed(() => {
    if (!this.showResetButton() || this.isDisabled()) {
      return false;
    }
    return this.hasSelectedValue();
  });

  readonly shouldDisplayErrorIcon = computed(() => this.isError() && !this.isDisabled() && !this.readOnly());

  readonly shouldDisplaySelectedIcon = computed(() => {
    return (
      this.variant() === "visibly-selected" &&
      !this.shouldDisplayErrorIcon() &&
      !this.isDisabled() &&
      !this.readOnly() &&
      this.hasSelectedValue()
    );
  });

  readonly isActive = signal(false);

  readonly isVisiblySelected = computed(() => this.variant() === "visibly-selected");
  readonly clearButtonAppearance = computed<ButtonAppearance>(() => (this.isVisiblySelected() ? "brand" : "neutral"));
  readonly isClearButtonReversed = computed(() => this.isVisiblySelected() && this.isActive());

  readonly selectWidth = computed(() => {
    const nativeElement = this.selectRef()?.nativeElement;
    if (nativeElement) {
      return nativeElement.getBoundingClientRect().width;
    }
    return null;
  });

  readonly computedWidth = computed(() => {
    const width = this.width().toString();
    if (width.includes("px") || width.includes("%") || width.includes("em") || width.includes("rem")) {
      return width;
    }
    return `${this.width()}px`;
  });

  readonly iconSize = computed(() => (this.compactSpacing() ? IconSize["s"] : IconSize["m"]));

  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  readonly dropdownWidth = computed(() => {
    const width = this.computedWidth();
    if (this.labelPosition() === "top") {
      return this.selectWidth();
    } else {
      const nativeElementWidth = this.labelContainerWidth();
      if (nativeElementWidth) {
        const numericWidth = typeof width === "number" ? width : parseFloat(width);
        return numericWidth - nativeElementWidth;
      }
    }
    return null;
  });

  constructor() {
    super();

    effect(() => {
      this.labelContainerWidth.set(this.labelContainerRef()?.nativeElement.clientWidth);
    });
  }

  ngAfterViewInit() {
    this.internalValue.set(this.value());
  }

  writeValue(value: T | T[]): void {
    if (Array.isArray(value)) {
      this.internalValue.set([...value]);
    } else {
      this.internalValue.set(value ?? ((this.multiple() ? [] : "") as T | T[]));
    }
  }

  private emitValueChange(): void {
    const emptyValue = (this.multiple() ? [] : "") as T | T[];
    const value = this.internalValue() ?? emptyValue;
    this.valueChange.emit(value);
    this.onChange(value);
  }

  areAllOptionsSelected(): boolean {
    return this.multiple() && this.options().every((option) => this.internalValue()?.includes(option.value));
  }

  handleOnClickTrigger() {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }
    this.toggleDropdown();
  }

  handleOnKeyDownTrigger(event: KeyboardEvent) {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }
    if (this.shouldDisplayClearButton()) {
      const clearButton = this.buttonsContainerRef()?.nativeElement.children[0].children[0];
      const isClearButtonFocused = document.activeElement === clearButton;
      if (isClearButtonFocused && (event.key === SPACE_KEY || event.key === ENTER_KEY)) {
        this.clearSelection();
        return;
      }
    }

    if (event.key === SPACE_KEY || event.key === ENTER_KEY) {
      this.toggleDropdown();
    }
  }

  handleOnCloseChip(event: Event, value: T) {
    event.stopPropagation();
    if (this.readOnly() || this.isDisabled()) {
      return;
    }

    if (this.multiple() && value) {
      const currentValue = this.internalValue();
      if (currentValue && Array.isArray(currentValue)) {
        const valueIndex = currentValue.indexOf(value);
        if (valueIndex > -1) {
          this.internalValue.set(currentValue.filter((currentItem) => currentItem !== value));
          this.emitValueChange();
        }
      }
    }
  }

  handleOnClickClearButton(event: Event): void {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }
    event.stopPropagation();
    this.clearSelection();
  }

  handleOnClickItem(itemId: string) {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }

    if (this.multiple()) {
      if (itemId === "select-all") {
        this.clickedSelectAll();
      } else {
        const option = this.options().find((entry) => entry.value === itemId);
        if (option) {
          this.clickedSelectItemMultiple(option.value);
        }
      }
    } else {
      const option = this.options().find((entry) => entry.value === itemId);
      if (option) {
        this.internalValue.set(option.value);
        this.isActive.set(!this.isActive());
      }
    }

    this.emitValueChange();
    this.selectRef()?.nativeElement.focus();
  }

  handleOnClosingDropdown() {
    this.isActive.set(false);
    this.onTouched();
  }

  handleOnClickOutside() {
    this.isActive.set(false);
    this.onTouched();
  }

  private toggleDropdown() {
    this.isActive.set(!this.isActive());
    if (this.isActive()) {
      this.selectRef()?.nativeElement.dispatchEvent(new Event("openDropdown"));
    } else {
      this.selectRef()?.nativeElement.dispatchEvent(new Event("closeDropdown"));
    }
  }

  private clearSelection() {
    this.internalValue.set((this.multiple() ? [] : "") as T | T[]);
    this.isActive.set(false);
    this.emitValueChange();
    this.selectRef()?.nativeElement.dispatchEvent(new Event("clearContent"));
  }

  private isSelected(value: T): boolean {
    if (this.multiple()) {
      const currentValue = this.internalValue();
      if (currentValue) {
        return currentValue.includes(value);
      }
    }
    return this.internalValue() === value;
  }

  private clickedSelectAll() {
    if (this.areAllOptionsSelected()) {
      this.internalValue.set([]);
    } else {
      this.internalValue.set(this.options().map((option) => option.value));
    }
  }

  private clickedSelectItemMultiple(value: T) {
    const currentValue = this.internalValue();
    if (!Array.isArray(currentValue)) {
      this.internalValue.set([value]);
      return;
    }
    const valueIndex = currentValue.indexOf(value);
    const valuesArray =
      valueIndex > -1 ? currentValue.filter((currentItem) => currentItem !== value) : [...currentValue, value];
    this.internalValue.set(valuesArray);
  }

  private mapOptionToDropdownItemConfig(option: SelectOption<T>): DropdownItemConfig {
    const { value, label } = option;
    return {
      id: value,
      label: label,
      selected: this.isSelected(value),
      hasCheckbox: this.multiple(),
    };
  }
}
