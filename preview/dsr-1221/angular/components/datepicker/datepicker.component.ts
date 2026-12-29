import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { waitForNextFrame } from "@design-system-rte/core/common/animation";
import {
  alignViewDateToSelectedMonthIfNeeded,
  applyDatepickerTextInputChange,
  buildRestoreCommittedDatepickerFieldState,
  DATEPICKER_DEFAULT_LOCALE,
  DATEPICKER_DEFAULT_PLACEHOLDER,
  DATEPICKER_DEFAULT_SELECTION_TYPE,
  DATEPICKER_DEFAULT_WIDTH,
  DATEPICKER_YEAR_PLACEHOLDER,
  formatDate,
  formatDatepickerValue,
  formatYear,
  getDatepickerCalendarButtonAriaLabel,
  getDayOfMonthOrNull,
  getDatepickerInitialView,
  normalizeDateToYear,
  parseYear,
  normalizeDatepickerMenuSelectionDate,
  resolveDatepickerMenuKeyboardDayNavigation,
  resolveDatepickerMenuKeyboardMonthNavigation,
  resolveDatepickerMenuKeyboardYearNavigation,
  resolveDatepickerMenuOpenState,
  isYearDisabled,
  startOfMonth,
  tryProjectPendingDateToViewMonth,
  type DatepickerCalendarType,
  type DatepickerDisabledConstraints,
  type DatepickerSelectionType,
} from "@design-system-rte/core/components/datepicker";
import { ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";

import { FocusTrapService } from "../../services/focus-trap.service";
import { DropdownModule } from "../dropdown";

import { DatepickerMenuComponent } from "./datepicker-menu/datepicker-menu.component";
import { DatepickerMenuService } from "./datepicker-menu.service";
import { DatepickerSegmentedFieldComponent } from "./datepicker-segmented-field/datepicker-segmented-field.component";

@Component({
  selector: "rte-datepicker",
  imports: [DropdownModule, DatepickerSegmentedFieldComponent, DatepickerMenuComponent],
  templateUrl: "./datepicker.component.html",
  styleUrl: "./datepicker.component.scss",
  providers: [
    DatepickerMenuService,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: DatepickerComponent,
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatepickerComponent implements ControlValueAccessor, AfterViewInit {
  readonly id = input<string>();
  readonly labelText = input<string>("Label");
  readonly hasLabel = input<boolean>(true);
  readonly labelPosition = input<"top" | "side">("top");
  readonly required = input<boolean>(false);
  readonly showLabelRequirement = input<boolean>(false);

  readonly width = input<string>(DATEPICKER_DEFAULT_WIDTH);
  readonly placeholder = input<string>();
  readonly showResetIcon = input<boolean>(false);

  readonly hasAssistiveText = input<boolean>(false);
  readonly assistiveTextLabel = input<string>("");
  readonly errorMessage = input<string>("");
  readonly assistiveTextAppearance = input<"description" | "error">("description");
  readonly showAssistiveIcon = input<boolean>(false);

  readonly fieldAriaLabel = input<string>("");
  readonly fieldAriaLabelledby = input<string>("");

  readonly disabled = input<boolean>(false);
  readonly readOnly = input<boolean>(false);
  readonly error = input<boolean>(false);

  readonly minDate = input<Date | undefined>(undefined);
  readonly maxDate = input<Date | undefined>(undefined);
  readonly disabledDates = input<readonly Date[]>([]);
  readonly locale = input<string>(DATEPICKER_DEFAULT_LOCALE);
  readonly hasActions = input(true);
  readonly cancelText = input("Annuler");
  readonly confirmText = input("Confirmer");
  readonly sanitizedCancelText = computed(() => {
    const text = this.cancelText();
    return text.trim().length > 0 ? text : "Annuler";
  });
  readonly sanitizedConfirmText = computed(() => {
    const text = this.confirmText();
    return text.trim().length > 0 ? text : "Confirmer";
  });
  readonly hasTodayButton = input(false);
  readonly todayText = input("Aujourd'hui");
  readonly isCompact = input<boolean>(false);
  readonly calendarType = input<DatepickerSelectionType>(DATEPICKER_DEFAULT_SELECTION_TYPE);
  readonly isYearMode = computed(() => this.calendarType() === "year");
  readonly initialView = computed(() => getDatepickerInitialView(this.calendarType()));
  readonly pickerConstraints = computed<DatepickerDisabledConstraints>(() => ({
    minDate: this.minDate(),
    maxDate: this.maxDate(),
    disabledDates: this.disabledDates(),
  }));
  readonly effectivePlaceholder = computed(
    () => this.placeholder() ?? (this.isYearMode() ? DATEPICKER_YEAR_PLACEHOLDER : DATEPICKER_DEFAULT_PLACEHOLDER),
  );

  readonly valueChange = output<Date | null>();
  readonly openedChange = output<boolean>();

  readonly dropdownWidth = signal<number | null>(null);

  readonly isOpen = signal(false);
  readonly activeView = signal<DatepickerCalendarType>(getDatepickerInitialView(DATEPICKER_DEFAULT_SELECTION_TYPE));

  readonly selectedDate = signal<Date | null>(null);
  readonly pendingDate = signal<Date | null>(null);
  readonly viewDate = signal<Date>(new Date());

  readonly textValue = signal<string>("");

  readonly menuInitialActiveDate = signal<Date | null>(null);
  readonly menuFocusSessionId = signal(0);

  private readonly monthNavigationAnchorDay = signal<number | null>(null);

  private wasDatepickerOpen = false;

  private readonly formDisabled = signal(false);

  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  readonly isError = computed(() => this.error());
  readonly computedAssistiveTextLabel = computed(() =>
    this.isError() ? this.errorMessage() || this.assistiveTextLabel() : this.assistiveTextLabel(),
  );

  readonly calendarButtonAriaLabel = computed(() =>
    getDatepickerCalendarButtonAriaLabel(this.selectedDate(), this.calendarType()),
  );

  readonly segmentedFieldAriaLabelledby = computed(() => {
    const explicit = this.fieldAriaLabelledby();
    if (explicit !== "") {
      return explicit;
    }
    return this.hasLabel() && this.id() ? `input-label-${this.id()}` : null;
  });

  readonly computedWidth = computed(() => {
    const width = this.width();
    if (width.includes("px") || width.includes("%") || width.includes("em") || width.includes("rem")) {
      return width;
    }
    return `${width}px`;
  });

  private onTouched: () => void = () => {};
  private onChange: (value: Date | null) => void = () => {};
  private readonly focusTrapService = inject(FocusTrapService);
  private readonly datepickerMenuService = inject(DatepickerMenuService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private resizeObserver: ResizeObserver | null = null;

  constructor() {
    effect(() => {
      this.activeView.set(this.initialView());
    });

    effect(() => {
      if (!this.isDisabled()) {
        return;
      }
      const hasValue = this.selectedDate() !== null || this.pendingDate() !== null || this.textValue() !== "";
      untracked(() => {
        this.isOpen.set(false);
        this.activeView.set(this.initialView());
        this.menuInitialActiveDate.set(null);
        if (hasValue) {
          this.writeValue(null);
          this.onChange(null);
          this.valueChange.emit(null);
        }
      });
    });

    effect(() => {
      this.openedChange.emit(this.isOpen());
    });

    effect(() => {
      const open = this.isOpen();
      if (open && !this.wasDatepickerOpen) {
        this.applyStateWhenMenuOpens();
      }
      this.wasDatepickerOpen = open;
    });

    effect(() => {
      const open = this.isOpen();
      const activeView = this.activeView();

      if (!open) {
        this.focusTrapService.deactivate();
        return;
      }
      waitForNextFrame(() => {
        if (!this.isOpen() || this.isDisabled()) {
          return;
        }
        const overlayRoot = document.getElementById("overlay-root");
        const menuHost = overlayRoot?.querySelector("rte-datepicker-menu") as HTMLElement | null;
        if (!menuHost) {
          return;
        }

        this.focusTrapService.deactivate();
        const orderedFocusables = this.datepickerMenuService.collectDatepickerMenuTabOrder(menuHost, activeView);
        const initialFocusIndex = this.datepickerMenuService.getInitialFocusIndexForMenu(
          menuHost,
          activeView,
          orderedFocusables,
        );
        this.focusTrapService.activate(menuHost, {
          getOrderedFocusables: () => this.datepickerMenuService.collectDatepickerMenuTabOrder(menuHost, activeView),
          initialFocusIndex,
        });
      });
    });

    effect(() => {
      if (!this.isOpen()) {
        return;
      }
      waitForNextFrame(() => {
        this.syncDropdownWidthFromInputBar();
      });
    });
  }

  ngAfterViewInit(): void {
    const inputBarElement = this.getInputBarElement();
    if (!inputBarElement) {
      return;
    }

    this.syncDropdownWidthFromInputBar();

    this.resizeObserver = new ResizeObserver(() => {
      this.syncDropdownWidthFromInputBar();
    });
    this.resizeObserver.observe(inputBarElement);

    this.destroyRef.onDestroy(() => {
      this.resizeObserver?.disconnect();
      this.resizeObserver = null;
    });
  }

  private getInputBarElement(): HTMLElement | null {
    return this.elementRef.nativeElement.querySelector(".rte-datepicker .input-bar");
  }

  private syncDropdownWidthFromInputBar(): void {
    const inputBarElement = this.getInputBarElement();
    if (!inputBarElement) {
      return;
    }
    this.dropdownWidth.set(Math.round(inputBarElement.getBoundingClientRect().width));
  }

  private restoreCommittedDateToFieldAndPending(): void {
    const fieldState = buildRestoreCommittedDatepickerFieldState({
      selectedDate: this.selectedDate(),
      selectionType: this.calendarType(),
    });
    this.pendingDate.set(fieldState.pendingDate);
    this.textValue.set(fieldState.textValue);
  }

  private applyStateWhenMenuOpens(): void {
    const openState = resolveDatepickerMenuOpenState({
      textValue: this.textValue(),
      constraints: this.pickerConstraints(),
      pendingDate: this.pendingDate(),
      selectedDate: this.selectedDate(),
      selectionType: this.calendarType(),
    });
    this.viewDate.set(openState.viewDate);
    this.menuInitialActiveDate.set(openState.menuInitialActiveDate);
    this.menuFocusSessionId.update((sessionId) => sessionId + 1);
    this.monthNavigationAnchorDay.set(openState.monthNavigationAnchorDay);
  }

  private syncPendingDateToViewMonthProjection(viewDate: Date): void {
    if (this.isYearMode()) {
      return;
    }
    const projectedDate = tryProjectPendingDateToViewMonth({
      anchorDay: this.monthNavigationAnchorDay(),
      viewDate,
      constraints: this.pickerConstraints(),
    });
    if (projectedDate === null) {
      return;
    }
    this.pendingDate.set(projectedDate);
    this.menuInitialActiveDate.set(projectedDate);
    this.menuFocusSessionId.update((sessionId) => sessionId + 1);
    if (this.hasActions()) {
      this.textValue.set(formatDate(projectedDate));
    }
  }

  writeValue(value: Date | null): void {
    this.selectedDate.set(value);
    this.pendingDate.set(value);
    const viewDate = value ?? new Date();
    this.viewDate.set(this.isYearMode() ? normalizeDateToYear(viewDate) : viewDate);
    this.textValue.set(value ? formatDatepickerValue(value, this.calendarType()) : "");
    this.monthNavigationAnchorDay.set(getDayOfMonthOrNull(value));
  }

  registerOnChange(fn: (value: Date | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
    if (isDisabled) {
      this.isOpen.set(false);
    }
  }

  onInputBlurred(): void {
    if (this.isYearMode()) {
      this.commitYearText();
    }
    this.onTouched();
  }

  commitYearText(): void {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }
    const typed = parseYear(this.textValue());
    const committed = this.selectedDate();
    this.textValue.set(typed ? formatYear(typed) : "");

    if (typed?.getFullYear() === committed?.getFullYear()) {
      return;
    }
    const date = typed && !isYearDisabled({ year: typed.getFullYear(), ...this.pickerConstraints() }) ? typed : null;
    if (!date && !committed) {
      return;
    }
    this.selectedDate.set(date);
    this.pendingDate.set(date);
    this.onChange(date);
    this.valueChange.emit(date);
  }

  onResetClicked(): void {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }
    this.writeValue(null);
    this.menuInitialActiveDate.set(null);
    this.onClosedDropdown();
    this.onChange(null);
    this.valueChange.emit(null);
    this.focusTrapService.deactivate();
  }

  onInputValueChange(value: string): void {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }

    if (this.isYearMode()) {
      this.textValue.set(value);
      return;
    }

    const result = applyDatepickerTextInputChange({
      rawValue: value,
      constraints: this.pickerConstraints(),
    });
    this.textValue.set(result.maskedValue);

    if (result.outcome === "committed") {
      this.pendingDate.set(result.date);
      this.selectedDate.set(result.date);
      this.viewDate.set(result.date);
      this.monthNavigationAnchorDay.set(result.monthAnchorDay);
      this.onChange(result.date);
      this.valueChange.emit(result.date);
      return;
    }

    if (result.outcome === "cleared") {
      this.pendingDate.set(null);
      this.selectedDate.set(null);
      this.monthNavigationAnchorDay.set(null);
      this.onChange(null);
      this.valueChange.emit(null);
    }
  }

  onCalendarIconTriggered(event: MouseEvent | KeyboardEvent): void {
    if (this.readOnly() || this.isDisabled()) {
      return;
    }

    if (event instanceof KeyboardEvent) {
      const isValidOpenKey = [ENTER_KEY, SPACE_KEY].includes(event.key);
      if (!isValidOpenKey) {
        return;
      }
      event.preventDefault();
    }

    this.syncDropdownWidthFromInputBar();
    this.isOpen.set(true);
  }

  onSegmentedControlClicked(): void {
    if (!this.isOpen()) {
      return;
    }
    this.restoreCommittedDateToFieldAndPending();
    this.activeView.set(this.initialView());
    this.isOpen.set(false);
  }

  onClickedOutside(): void {
    this.restoreCommittedDateToFieldAndPending();
    this.activeView.set(this.initialView());
    this.isOpen.set(false);
  }

  onClosedDropdown(): void {
    this.isOpen.set(false);
    this.activeView.set(this.initialView());
  }

  onDismiss(): void {
    this.restoreCommittedDateToFieldAndPending();
    this.activeView.set(this.initialView());
    this.isOpen.set(false);
  }

  onMenuDateSelected(date: Date): void {
    if (this.isDisabled()) {
      return;
    }
    const normalized = normalizeDatepickerMenuSelectionDate({
      date,
      constraints: this.pickerConstraints(),
      selectionType: this.calendarType(),
    });
    if (normalized === null) {
      return;
    }
    this.monthNavigationAnchorDay.set(normalized.getDate());
    this.viewDate.set(
      this.isYearMode()
        ? normalized
        : alignViewDateToSelectedMonthIfNeeded({ viewDate: this.viewDate(), selectedDate: normalized }),
    );

    if (!this.hasActions()) {
      this.pendingDate.set(normalized);
      this.selectedDate.set(normalized);
      this.textValue.set(formatDatepickerValue(normalized, this.calendarType()));
      this.onChange(normalized);
      this.valueChange.emit(normalized);
      this.activeView.set(this.initialView());
      this.isOpen.set(false);
      return;
    }

    this.pendingDate.set(normalized);
    this.textValue.set(formatDatepickerValue(normalized, this.calendarType()));
  }

  onMenuNavigateViewFromHeaderControls(date: Date): void {
    const monthStart = this.isYearMode() ? date : startOfMonth(date);
    this.viewDate.set(monthStart);
    this.syncPendingDateToViewMonthProjection(monthStart);
  }

  onMenuNavigateViewFromStructurePick(date: Date): void {
    this.viewDate.set(startOfMonth(date));
  }

  onMenuKeyboardNavigate(focusTarget: Date): void {
    const constraints = this.pickerConstraints();
    const activeView = this.activeView();
    let navigation: { viewDate: Date; menuInitialActiveDate: Date } | null = null;
    if (activeView === "day") {
      navigation = resolveDatepickerMenuKeyboardDayNavigation({
        focusTargetDay: focusTarget,
        constraints,
      });
    } else if (activeView === "month") {
      navigation = resolveDatepickerMenuKeyboardMonthNavigation({
        focusTargetMonthStart: focusTarget,
        constraints,
      });
    } else {
      navigation = resolveDatepickerMenuKeyboardYearNavigation({
        focusTargetYear: focusTarget.getFullYear(),
        constraints,
        selectionType: this.calendarType(),
      });
    }
    if (navigation === null) {
      return;
    }
    this.viewDate.set(navigation.viewDate);
    this.menuInitialActiveDate.set(navigation.menuInitialActiveDate);
    this.menuFocusSessionId.update((sessionId) => sessionId + 1);
  }

  onMenuActiveViewChange(type: DatepickerCalendarType): void {
    this.activeView.set(type);
  }

  onCancel(): void {
    this.restoreCommittedDateToFieldAndPending();
    this.activeView.set(this.initialView());
    this.isOpen.set(false);
  }

  onConfirm(): void {
    if (this.isDisabled()) {
      return;
    }
    const pending = this.pendingDate();
    const confirmedDate =
      this.isYearMode() && pending
        ? normalizeDatepickerMenuSelectionDate({
            date: pending,
            constraints: this.pickerConstraints(),
            selectionType: this.calendarType(),
          })
        : pending;
    if (pending && !confirmedDate) {
      this.onCancel();
      return;
    }
    this.pendingDate.set(confirmedDate);
    this.selectedDate.set(confirmedDate);
    this.textValue.set(confirmedDate ? formatDatepickerValue(confirmedDate, this.calendarType()) : "");
    this.monthNavigationAnchorDay.set(getDayOfMonthOrNull(confirmedDate));
    this.onChange(confirmedDate);
    this.valueChange.emit(confirmedDate);
    this.activeView.set(this.initialView());
    this.isOpen.set(false);
  }
}
