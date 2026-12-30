import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  contentChild,
  effect,
  input,
  output,
  signal,
  viewChild,
} from "@angular/core";
import { IconButtonSize } from "@design-system-rte/core";

import { RegularIconIdKey, TogglableIconIdKey } from "../../icon/icon-registry.service";
import { IconComponent } from "../../icon/icon.component";
import { IconButtonComponent } from "../../icon-button/icon-button.component";
import { LinkComponent } from "../../link/link.component";
import { RequiredIndicatorComponent } from "../required-indicator/required-indicator.component";
import { RteBaseInputControlDirective } from "../rte-base-input-control.directive";

@Component({
  selector: "rte-base-input",
  imports: [
    CommonModule,
    IconComponent,
    IconButtonComponent,
    LinkComponent,
    RteBaseInputControlDirective,
    RequiredIndicatorComponent,
  ],
  templateUrl: "./base-input.component.html",
  styleUrl: "./base-input.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BaseInputComponent<T extends string | number | null = string> {
  readonly id = input<string>("");
  readonly label = input<string>("");
  readonly labelPosition = input<"top" | "side">("top");
  readonly placeholder = input<string | undefined>("");
  readonly required = input<boolean>(false);
  readonly showCounter = input<boolean>(false);
  readonly value = input<string, T>("", {
    transform: (value: T) => String(value ?? ""),
  });
  readonly internalValue = signal<string>(this.value());
  readonly leftIcon = input<RegularIconIdKey | TogglableIconIdKey | null>(null);

  readonly rightIcon = input<RegularIconIdKey | TogglableIconIdKey | null>(null);
  readonly rightIconAriaLabel = input<string>("");
  readonly rightIconSize = input<Exclude<IconButtonSize, "l">>("s");

  readonly showLabelRequirement = input<boolean>(false);
  readonly assistiveAppearance = input<"description" | "error" | "success" | "link">("description");
  readonly showAssistiveIcon = input<boolean>(false);
  readonly assistiveTextLabel = input<string>("");
  readonly errorMessage = input<string>("");
  readonly assistiveTextId = input<string | null>(null);
  readonly error = input<boolean>(false);
  readonly showErrorLeftIcon = input<boolean>(true);
  readonly maxLength = input<number | undefined>(150);
  readonly disabled = input<boolean>(false);
  readonly readOnly = input<boolean>(false);
  readonly width = input<string>("300px");
  readonly ariaLabel = input<string>("");
  readonly ariaRequired = input<boolean>(false);
  readonly ariaLabelledby = input<string>("");
  readonly compactSpacing = input<boolean>(false);
  readonly customStyle = input<Record<string, string>>();
  readonly autocomplete = input<string>("");
  readonly highlighted = input<boolean>(false);
  readonly inputType = input<"text" | "password">("text");
  readonly useLabelForAttribute = input<boolean>(true);

  readonly valueChange = output<string | number | null>();
  readonly enterKeyDown = output<string>();
  readonly inputBlur = output<void>();
  readonly rightIconClick = output<MouseEvent | KeyboardEvent>();
  readonly rightIconKeydown = output<KeyboardEvent>();

  readonly characterCount = signal<number>(this.internalValue().length);
  readonly displayedInputValue = computed(() => (this.disabled() ? "" : this.internalValue()));
  readonly displayedLeftIcon = computed(() => {
    return this.error() && this.showErrorLeftIcon() ? "error" : this.leftIcon();
  });
  readonly displayCounter = computed(() => this.showCounter() && typeof this.maxLength() === "number");
  readonly computedAssistiveTextId = computed(() => {
    if (!this.computedAssistiveTextLabel()) {
      return null;
    }
    return this.assistiveTextId() ?? (this.id() ? `${this.id()}-assistive-text` : null);
  });
  readonly computedAssistiveTextLabel = computed(() =>
    this.error() ? this.errorMessage() || this.assistiveTextLabel() : this.assistiveTextLabel(),
  );
  readonly computedAssistiveAppearance = computed(() => (this.error() ? "error" : this.assistiveAppearance()));

  readonly shouldShowRightIcon = computed(() => this.computeShouldShowRightIcon());

  readonly computedInputType = computed(() => this.computeInputType());
  readonly computedRightIconName = computed(() => this.computeRightIconName());
  readonly computedRightIconAriaLabel = computed(() => this.computeRightIconAriaLabel());

  readonly inputRef = viewChild<ElementRef<HTMLInputElement>>("inputRef");

  readonly projectedControl = contentChild(RteBaseInputControlDirective);
  readonly projectedControlElementRef = contentChild(RteBaseInputControlDirective, { read: ElementRef<HTMLElement> });

  private readonly projectedControlLatch = signal(false);

  readonly showProjectedShell = computed(() => this.projectedControl() !== undefined || this.projectedControlLatch());

  readonly computedAriaLabelledby = computed(() => {
    const explicit = this.ariaLabelledby();
    if (explicit !== "") {
      return explicit;
    }
    if (this.label() && this.id()) {
      return `input-label-${this.id()}`;
    }
    return null;
  });

  private lastParentValue = this.value();

  readonly computedWidth = computed(() => {
    const width = this.width().toString();
    if (width.includes("px") || width.includes("%") || width.includes("em") || width.includes("rem")) {
      return width;
    }
    return `${this.width()}px`;
  });

  readonly computedPlaceholder = computed(() => {
    return !(this.disabled() || this.readOnly()) ? this.placeholder() : undefined;
  });

  constructor() {
    effect(() => {
      if (this.projectedControl()) {
        this.projectedControlLatch.set(true);
      }
    });

    effect(() => {
      const parentValue = this.value();
      if (parentValue !== this.lastParentValue) {
        this.lastParentValue = parentValue;
        this.internalValue.set(parentValue);
      }
    });
  }

  handleChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const newValue = inputElement.value;
    this.internalValue.set(newValue);
    if (this.maxLength()) {
      this.characterCount.set(newValue.length);
    }
    this.valueChange.emit(newValue);
  }

  onRightIconClickHandler(event: MouseEvent | KeyboardEvent): void {
    this.rightIconClick.emit(event);
    this.handleRightIconClick();
  }

  onRightIconKeyDownHandler(event: KeyboardEvent): void {
    this.rightIconKeydown.emit(event);
  }

  protected computeInputType(): "text" | "password" {
    return this.inputType();
  }

  protected computeRightIconName(): RegularIconIdKey | TogglableIconIdKey | null {
    return this.rightIcon();
  }

  protected computeRightIconAriaLabel(): string {
    return this.rightIconAriaLabel();
  }

  protected handleRightIconClick(): void {}

  protected computeShouldShowRightIcon(): boolean {
    return this.rightIcon() !== null;
  }

  handleKeyDown(event: KeyboardEvent): void {
    if (event.key === "Enter") {
      this.enterKeyDown.emit(this.internalValue());
    }
  }

  protected focusInputFromWrapper(event: MouseEvent): void {
    const { target, currentTarget } = event;
    if (
      this.disabled() ||
      event.defaultPrevented ||
      !(target instanceof Element) ||
      !(currentTarget instanceof Element)
    ) {
      return;
    }

    const interactiveTarget = target.closest(
      "input, button, a, label, select, textarea, [contenteditable], [tabindex]",
    );
    if (interactiveTarget && currentTarget.contains(interactiveTarget)) {
      return;
    }

    this.focusControl();
  }

  onLabelClick(event: MouseEvent): void {
    if (this.disabled()) {
      return;
    }

    const canUseNativeLabelFocus = this.useLabelForAttribute() && !!this.id();
    if (canUseNativeLabelFocus) {
      return;
    }

    event.preventDefault();

    this.focusControl();
  }

  private focusControl(): void {
    const input = this.inputRef()?.nativeElement;
    if (input) {
      input.focus();
      return;
    }

    const control = this.projectedControlElementRef()?.nativeElement;
    if (!(control instanceof HTMLElement)) {
      return;
    }

    if (control.matches("input, select, textarea, [tabindex], [contenteditable]")) {
      control.focus();
    } else {
      control.querySelector<HTMLElement>("input:enabled, select:enabled, textarea:enabled")?.focus();
    }
  }
}
