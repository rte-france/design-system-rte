import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from "@angular/core";
import {
  applySegmentLeaveWhenChangingActiveSegment,
  buildDigitsOnlyFromState,
  buildMaskedDdMmYyyyFromState,
  buildYearStringFromState,
  createEmptySegmentedDateFieldState,
  firstIncompleteSegmentForState,
  formatYear,
  getParsedDateFromState,
  getParsedYearFromState,
  getSegmentDisplayText,
  reduceSegmentedDateFieldKey,
  resetIncompleteSegmentsOnBlur,
  segmentedStateFromDdMmYyyyString,
  segmentedStateFromYearString,
  shouldPreventDefaultSegmentedKey,
  type DatepickerDisabledConstraints,
  type SegmentedDateActiveSegment,
  type SegmentedDateFieldFormat,
  type SegmentedDateFieldState,
} from "@design-system-rte/core/components/datepicker";
import {
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ENTER_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";

import { IconButtonComponent } from "../../icon-button/icon-button.component";
import { BaseInputComponent } from "../../input/base-input/base-input.component";
import { RteBaseInputControlDirective } from "../../input/rte-base-input-control.directive";

@Component({
  selector: "rte-datepicker-segmented-field",
  imports: [CommonModule, BaseInputComponent, RteBaseInputControlDirective, IconButtonComponent],
  templateUrl: "./datepicker-segmented-field.component.html",
  styleUrl: "./datepicker-segmented-field.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatepickerSegmentedFieldComponent {
  readonly id = input<string>();
  readonly label = input<string>("");
  readonly labelPosition = input<"top" | "side">("top");
  readonly required = input<boolean>(false);
  readonly showLabelRequirement = input<boolean>(false);
  readonly assistiveAppearance = input<"description" | "error" | "success" | "link">("description");
  readonly showAssistiveIcon = input<boolean>(false);
  readonly assistiveTextLabel = input<string>("");
  readonly error = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly readOnly = input<boolean>(false);
  readonly highlighted = input<boolean>(false);
  readonly ariaLabel = input<string>("");
  readonly ariaLabelledby = input<string | null>(null);
  readonly ariaRequired = input<boolean>(false);
  readonly hasLabel = input<boolean>(true);
  readonly showResetIcon = input<boolean>(true);
  readonly hasAssistiveText = input<boolean>(false);
  readonly width = input<string>("100%");
  readonly describedBy = input<string | null>(null);
  readonly isCompact = input<boolean>(false);
  readonly hideValueWhenDisabled = input(false);

  readonly value = input<string>("");
  readonly format = input<SegmentedDateFieldFormat>("date");
  readonly yearConstraints = input<DatepickerDisabledConstraints>({});
  readonly placeholder = input<string | undefined>("jj / mm / aaaa");
  readonly locale = input<string>("fr-FR");
  readonly rightIconAriaLabel = input<string>("");

  readonly valueChange = output<string>();
  readonly inputBlur = output<void>();
  readonly commitRequest = output<void>();
  readonly rightIconClick = output<MouseEvent | KeyboardEvent>();
  readonly rightIconKeydown = output<KeyboardEvent>();
  readonly segmentedControlClick = output<void>();
  readonly resetClick = output<void>();

  readonly segmentedState = signal<SegmentedDateFieldState>(createEmptySegmentedDateFieldState());

  private readonly controlHasFocus = signal(false);
  private readonly segmentA11yInteractionStarted = signal(false);
  private replaceOnNextDigit = true;

  readonly isEmpty = computed(() => buildDigitsOnlyFromState(this.segmentedState()).length === 0);

  readonly showSegments = computed(() => !(this.disabled() && this.hideValueWhenDisabled()) && !this.isEmpty());

  readonly showPlaceholder = computed(
    () => !!this.placeholder() && !this.disabled() && !this.readOnly() && this.isEmpty(),
  );
  readonly showResetButton = computed(
    () => this.showResetIcon() && !this.isEmpty() && !this.disabled() && !this.readOnly(),
  );

  readonly controlRef = viewChild<ElementRef<HTMLElement>>("controlRef");
  private readonly daySegmentRef = viewChild<ElementRef<HTMLElement>>("daySegment");
  private readonly monthSegmentRef = viewChild<ElementRef<HTMLElement>>("monthSegment");
  private readonly yearSegmentRef = viewChild<ElementRef<HTMLElement>>("yearSegment");

  readonly dayDisplay = computed(() => getSegmentDisplayText(this.segmentedState().dayDigits, "day", "jj"));
  readonly monthDisplay = computed(() => getSegmentDisplayText(this.segmentedState().monthDigits, "month", "mm"));
  readonly yearDisplay = computed(() =>
    this.format() === "year"
      ? this.segmentedState().yearDigits
      : getSegmentDisplayText(this.segmentedState().yearDigits, "year", "aaaa"),
  );

  readonly assistiveTextId = computed(() =>
    this.hasAssistiveText() && this.assistiveTextLabel() ? `assistive-${this.id() ?? "datepicker-field"}` : null,
  );

  private readonly fulfilledParsedDate = computed(() =>
    this.format() === "year"
      ? getParsedYearFromState(this.segmentedState())
      : getParsedDateFromState(this.segmentedState()),
  );

  readonly isFulfilledDate = computed(() => this.fulfilledParsedDate() !== null);

  readonly segmentA11yIntroFulfilled = computed(
    () => this.controlHasFocus() && !this.disabled() && this.isFulfilledDate() && !this.segmentA11yInteractionStarted(),
  );

  readonly ariaDescriptionForSegmentedGroup = computed(() => {
    if (!this.segmentA11yIntroFulfilled()) {
      return null;
    }
    const date = this.fulfilledParsedDate();
    if (!date) {
      return null;
    }
    return this.format() === "year"
      ? formatYear(date)
      : new Intl.DateTimeFormat(this.locale(), { dateStyle: "long" }).format(date);
  });

  readonly ariaActiveDescendantForSegmentedGroup = computed((): string | null => {
    if (
      !this.controlHasFocus() ||
      this.disabled() ||
      this.segmentA11yIntroFulfilled() ||
      !this.isFulfilledDate() ||
      !this.segmentA11yInteractionStarted() ||
      this.readOnly()
    ) {
      return null;
    }
    return this.segmentElementId(this.segmentedState().activeSegment);
  });

  constructor() {
    effect(() => {
      const externalValue = this.value();
      const format = this.format();
      untracked(() => {
        const previous = this.segmentedState();
        if (format === "year") {
          if (previous.yearDigits !== externalValue) {
            this.replaceOnNextDigit = true;
            this.segmentedState.set(segmentedStateFromYearString(externalValue));
            this.segmentA11yInteractionStarted.set(false);
          }
          return;
        }
        const fromState = buildMaskedDdMmYyyyFromState(previous);
        if (externalValue === fromState) {
          return;
        }
        const next = segmentedStateFromDdMmYyyyString(externalValue);
        const segmentsMatch =
          previous.dayDigits === next.dayDigits &&
          previous.monthDigits === next.monthDigits &&
          previous.yearDigits === next.yearDigits;
        if (segmentsMatch) {
          this.segmentedState.set({ ...next, activeSegment: previous.activeSegment });
          return;
        }
        this.segmentedState.set(next);
      });
    });

    effect(() => {
      this.segmentedState();
      if (!this.controlHasFocus() || this.disabled() || this.readOnly()) {
        return;
      }
      untracked(() => {
        this.scheduleNativeSelectionOfActiveSegment();
      });
    });
  }

  onSegmentedControlClick(): void {
    if (this.format() === "year" && !this.readOnly() && !this.disabled()) {
      this.replaceOnNextDigit = true;
      this.scheduleNativeSelectionOfActiveSegment();
    }
    this.segmentedControlClick.emit();
  }

  onControlFocus(): void {
    this.replaceOnNextDigit = true;
    this.controlHasFocus.set(true);
    this.segmentedState.update((current) => {
      if (buildDigitsOnlyFromState(current).length > 0) {
        return current;
      }
      return { ...current, activeSegment: firstIncompleteSegmentForState(current, this.format()) };
    });
  }

  onControlBlur(event: FocusEvent): void {
    const format = this.format();
    this.controlHasFocus.set(false);
    this.segmentA11yInteractionStarted.set(false);
    globalThis.getSelection()?.removeAllRanges();
    if (event.relatedTarget instanceof Node && this.controlRef()?.nativeElement.contains(event.relatedTarget)) {
      if (format === "date") {
        this.inputBlur.emit();
      }
      return;
    }
    this.finalizeFieldOnLeave();
  }

  onControlFocusOut(event: FocusEvent): void {
    const control = this.controlRef()?.nativeElement;
    const { target, relatedTarget } = event;
    if (this.format() !== "year" || !control || target === control) {
      return;
    }
    if (relatedTarget instanceof Node && control.contains(relatedTarget)) {
      return;
    }
    this.finalizeFieldOnLeave();
  }

  onResetClick(event: MouseEvent | KeyboardEvent): void {
    event.stopPropagation();
    if (!this.showResetButton()) {
      return;
    }
    this.replaceOnNextDigit = true;
    this.segmentedState.set(createEmptySegmentedDateFieldState(this.format()));
    this.segmentA11yInteractionStarted.set(false);
    this.resetClick.emit();
    this.controlRef()?.nativeElement.focus();
  }

  onControlKeydown(event: KeyboardEvent): void {
    if (this.readOnly() || this.disabled()) {
      return;
    }
    const state = this.segmentedState();
    const format = this.format();
    const { key, isComposing } = event;
    if (format === "year" && key === ENTER_KEY && !isComposing) {
      this.replaceOnNextDigit = true;
      this.scheduleNativeSelectionOfActiveSegment();
      this.commitRequest.emit();
      return;
    }
    const next = reduceSegmentedDateFieldKey({
      state,
      key,
      isComposing,
      format,
      constraints: this.yearConstraints(),
      replaceDigits: this.replaceOnNextDigit,
    });
    if (next === null) {
      return;
    }
    if (shouldPreventDefaultSegmentedKey(key)) {
      event.preventDefault();
    }
    event.stopPropagation();
    if (format === "year") {
      if (key !== ARROW_LEFT_KEY && key !== ARROW_RIGHT_KEY) {
        this.replaceOnNextDigit = !(key.length === 1 && /\d/.test(key));
      }
      if (next.yearDigits === state.yearDigits) {
        this.scheduleNativeSelectionOfActiveSegment();
        return;
      }
    }
    this.segmentA11yInteractionStarted.set(true);
    this.segmentedState.set(next);
    this.valueChange.emit(this.buildTextValue(next));
    this.scheduleFocusRestoreIfNeeded();
  }

  onPaste(event: ClipboardEvent): void {
    if (this.readOnly() || this.disabled()) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.replaceOnNextDigit = true;
    this.segmentA11yInteractionStarted.set(true);
    const pasted = event.clipboardData?.getData("text") ?? "";
    const format = this.format();
    const parsed =
      format === "year"
        ? segmentedStateFromYearString(pasted)
        : segmentedStateFromDdMmYyyyString(pasted.replace(/\D/g, "").slice(0, 8));
    const next: SegmentedDateFieldState = {
      ...parsed,
      activeSegment: firstIncompleteSegmentForState(parsed, format),
    };
    this.segmentedState.set(next);
    this.valueChange.emit(this.buildTextValue(next));
    this.scheduleFocusRestoreIfNeeded();
  }

  selectSegment(segment: SegmentedDateActiveSegment): void {
    if (this.readOnly() || this.disabled()) {
      return;
    }
    this.replaceOnNextDigit = true;
    this.segmentA11yInteractionStarted.set(true);
    const beforeMask = this.buildTextValue(this.segmentedState());
    this.segmentedState.update((current) => applySegmentLeaveWhenChangingActiveSegment(current, segment));
    const afterMask = this.buildTextValue(this.segmentedState());
    if (beforeMask !== afterMask) {
      this.valueChange.emit(afterMask);
    }
    this.controlRef()?.nativeElement.focus();
    this.scheduleNativeSelectionOfActiveSegment();
  }

  isSegmentActive(segment: SegmentedDateActiveSegment): boolean {
    return this.segmentedState().activeSegment === segment;
  }

  segmentElementId(segment: SegmentedDateActiveSegment): string {
    return `${this.id() ?? "datepicker-field"}-segment-${segment}`;
  }

  segmentAriaHidden(segment: SegmentedDateActiveSegment): boolean {
    if (!this.controlHasFocus() || this.disabled()) {
      return false;
    }
    if (this.segmentA11yIntroFulfilled()) {
      return true;
    }
    if (this.readOnly()) {
      return false;
    }
    if (!this.isFulfilledDate() && !this.segmentA11yInteractionStarted()) {
      return true;
    }
    return this.segmentedState().activeSegment !== segment;
  }

  onRightIconClickHandler(event: MouseEvent | KeyboardEvent): void {
    event.stopPropagation();
    this.rightIconClick.emit(event);
  }

  onRightIconKeyDownHandler(event: KeyboardEvent): void {
    event.stopPropagation();
    this.rightIconKeydown.emit(event);
  }

  private finalizeFieldOnLeave(): void {
    const beforeMask = this.buildTextValue(this.segmentedState());
    const afterBlur = resetIncompleteSegmentsOnBlur(this.segmentedState(), this.format());
    this.segmentedState.set(afterBlur);
    const afterMask = this.buildTextValue(afterBlur);
    if (beforeMask !== afterMask) {
      this.valueChange.emit(afterMask);
    }
    this.inputBlur.emit();
  }

  private scheduleFocusRestoreIfNeeded(): void {
    const host = this.controlRef()?.nativeElement;
    if (!host) {
      return;
    }
    queueMicrotask(() => {
      if (!this.controlHasFocus()) {
        return;
      }
      if (document.activeElement !== host) {
        host.focus();
      }
    });
  }

  private scheduleNativeSelectionOfActiveSegment(): void {
    queueMicrotask(() => {
      requestAnimationFrame(() => {
        this.applyNativeSelectionToActiveSegment();
      });
    });
  }

  private applyNativeSelectionToActiveSegment(): void {
    if (this.format() === "year" && !this.controlHasFocus()) {
      return;
    }
    const host = this.getActiveSegmentHostElement();
    if (!host) {
      return;
    }
    const selection = globalThis.getSelection();
    if (!selection) {
      return;
    }
    const range = document.createRange();
    range.selectNodeContents(host);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  private getActiveSegmentHostElement(): HTMLElement | null {
    if (this.format() === "year") {
      return this.yearSegmentRef()?.nativeElement ?? null;
    }
    const activeSegment = this.segmentedState().activeSegment;
    if (activeSegment === "day") {
      return this.daySegmentRef()?.nativeElement ?? null;
    }
    if (activeSegment === "month") {
      return this.monthSegmentRef()?.nativeElement ?? null;
    }
    return this.yearSegmentRef()?.nativeElement ?? null;
  }

  private buildTextValue(state: SegmentedDateFieldState): string {
    return this.format() === "year" ? buildYearStringFromState(state) : buildMaskedDdMmYyyyFromState(state);
  }
}
