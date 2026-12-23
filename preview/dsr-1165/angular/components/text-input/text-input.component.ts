import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { ButtonSize } from "@design-system-rte/core";
import {
  AssistiveAppearance,
  LabelPosition,
  RightIconAction,
} from "@design-system-rte/core/components/text-input/text-input.interface";

import { RegularIconIdKey, TogglableIconIdKey } from "../icon/icon-registry.service";
import { BaseValueAccessor } from "../input/base-value-accessor";

import { BaseTextInputComponent } from "./base-text-input/base-text-input.component";

@Component({
  selector: "rte-text-input",
  imports: [BaseTextInputComponent],
  templateUrl: "./text-input.component.html",
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: TextInputComponent,
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextInputComponent extends BaseValueAccessor<string> {
  readonly id = input<string>("");
  readonly label = input<string>("");
  readonly labelPosition = input<LabelPosition>("top");
  readonly placeholder = input<string | undefined>("");
  readonly required = input<boolean>(false);
  readonly showCounter = input<boolean>(false);
  readonly value = input<string>("");
  readonly leftIcon = input<RegularIconIdKey | TogglableIconIdKey | null>(null);
  readonly rightIconAction = input<RightIconAction>();
  readonly rightIconSize = input<Exclude<ButtonSize, "l">>("s");
  readonly showLabelRequirement = input<boolean>(false);
  readonly assistiveAppearance = input<AssistiveAppearance>("description");
  readonly showAssistiveIcon = input<boolean>(false);
  readonly assistiveTextLabel = input<string>("");
  readonly error = input<boolean>(false);
  readonly errorMessage = input<string>("");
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

  /** @deprecated Has no effect on TextInput: the input type is driven by `rightIconAction`. Will be removed in the next major version. */
  readonly inputType = input<"text" | "password">("text");
  /** @deprecated Has no effect on TextInput: the right icon is driven by `rightIconAction`. Will be removed in the next major version. */
  readonly rightIcon = input<RegularIconIdKey | TogglableIconIdKey | null>(null);
  /** @deprecated Has no effect on TextInput: the right icon label is driven by `rightIconAction`. Will be removed in the next major version. */
  readonly rightIconAriaLabel = input<string>("");
  /** @deprecated Has no effect on TextInput. Will be removed in the next major version. */
  readonly assistiveTextId = input<string | null>(null);
  /** @deprecated Has no effect on TextInput. Will be removed in the next major version. */
  readonly showErrorLeftIcon = input<boolean>(true);
  /** @deprecated Has no effect on TextInput. Will be removed in the next major version. */
  readonly highlighted = input<boolean>(false);
  /** @deprecated Has no effect on TextInput. Will be removed in the next major version. */
  readonly useLabelForAttribute = input<boolean>(true);

  readonly valueChange = output<string>();
  readonly enterKeyDown = output<string>();
  readonly inputBlur = output<void>();
  readonly rightIconClick = output<MouseEvent | KeyboardEvent>();
  /** @deprecated Never emitted by TextInput. Will be removed in the next major version. */
  readonly rightIconKeydown = output<KeyboardEvent>();

  readonly internalValue = signal<string>(this.value());

  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  readonly computedWidth = computed(() => {
    const width = this.width();
    if (width.includes("px") || width.includes("%") || width.includes("em") || width.includes("rem")) {
      return width;
    }
    return `${width}px`;
  });

  private lastParentValue = this.value();

  constructor() {
    super();
    effect(() => {
      const parentValue = this.value();
      if (parentValue !== this.lastParentValue) {
        this.lastParentValue = parentValue;
        this.internalValue.set(parentValue);
      }
    });
  }

  writeValue(value: string): void {
    this.internalValue.set(value ?? "");
  }

  handleValueChange(value: string): void {
    this.internalValue.set(value);
    this.onChange(value);
    this.valueChange.emit(value);
  }

  handleInputBlur(): void {
    this.onTouched();
    this.inputBlur.emit();
  }
}
