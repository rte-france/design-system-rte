import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  signal,
} from "@angular/core";
import { capitalize, getDayCellIndexForDate, isSameDay, isSameMonth } from "@design-system-rte/core";
import { waitForNextFrame } from "@design-system-rte/core/common/animation";
import {
  addDays,
  addMonths,
  buildDayGrid,
  buildDatepickerGridRows,
  buildMonthGrid,
  buildYearGrid,
  createDatepickerYearDate,
  type DatepickerCalendarType,
  type DatepickerCompactNavStep,
  type DatepickerDayNavAction,
  type DatepickerSelectionType,
  DATEPICKER_TAB_DATA,
  DATEPICKER_YEAR_GRID_PAGE_SIZE,
  formatDate,
  getDatepickerGridArrowDelta,
  getDatepickerMenuAriaLabel,
  getDayLabel,
  getDecadeRangeLabel,
  getDecadeStartYear,
  getMonthLabel,
  getNextGridCellIndex,
  getWeekdayShortLabels,
  getWeekdayLongLabels,
  getYearLabel,
  isDateDisabled,
  isYearDisabled,
  navigateViewDate,
  resolveYearAtSameDecadePosition,
  startOfDay,
} from "@design-system-rte/core/components/datepicker";
import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
  ESCAPE_KEY,
  ENTER_KEY,
  SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";

import { ButtonComponent } from "../../button/button.component";
import { DividerComponent } from "../../divider/divider.component";
import { IconButtonComponent } from "../../icon-button/icon-button.component";

@Component({
  selector: "rte-datepicker-menu",
  imports: [IconButtonComponent, ButtonComponent, DividerComponent],
  templateUrl: "./datepicker-menu.component.html",
  styleUrl: "./datepicker-menu.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatepickerMenuComponent {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly activeView = input<DatepickerCalendarType>("day");
  readonly selectionType = input<DatepickerSelectionType>("date");
  readonly menuAriaLabel = computed(() => getDatepickerMenuAriaLabel(this.selectionType()));
  readonly locale = input<string>("fr-FR");

  readonly viewDate = input<Date>(new Date());
  readonly selectedDate = input<Date | null>(null);
  readonly pendingDate = input<Date | null>(null);

  readonly minDate = input<Date | undefined>(undefined);
  readonly maxDate = input<Date | undefined>(undefined);
  readonly disabledDates = input<readonly Date[]>([]);

  readonly focusSessionId = input(0);
  readonly initialActiveDate = input<Date | null>(null);
  readonly hasActions = input(true);
  readonly cancelText = input.required<string>();
  readonly confirmText = input.required<string>();
  readonly hasTodayButton = input(false);
  readonly todayText = input("Aujourd'hui");

  readonly navigateViewFromHeaderControls = output<Date>();
  readonly navigateViewFromStructurePick = output<Date>();
  readonly dateSelected = output<Date>();
  readonly dateKeyboardNavigate = output<Date>();
  readonly activeViewChange = output<DatepickerCalendarType>();

  readonly cancel = output<void>();
  readonly confirm = output<void>();
  readonly dismiss = output<void>();

  readonly weekdayLabels = computed(() => getWeekdayShortLabels(this.locale()));
  readonly weekdayLongLabels = computed(() => getWeekdayLongLabels(this.locale()));

  readonly isTodayButtonDisabled = computed(() => {
    const today = new Date();
    const constraints = {
      minDate: this.minDate(),
      maxDate: this.maxDate(),
      disabledDates: this.disabledDates(),
    };
    return this.selectionType() === "year"
      ? isYearDisabled({ year: today.getFullYear(), ...constraints })
      : isDateDisabled({ date: today, ...constraints });
  });

  readonly headerTitle = computed(() => {
    const view = this.viewDate();
    const type = this.activeView();
    if (type === "day") {
      return capitalize(getMonthLabel(view, this.locale()));
    }
    if (type === "month") {
      return getYearLabel(view, this.locale());
    }
    return getDecadeRangeLabel(view);
  });

  readonly headerAriaLabel = computed(() => {
    const type = this.activeView();
    if (type === "day") {
      return `${this.headerTitle()}, afficher les mois`;
    } else {
      return `${this.headerTitle()}, afficher les années`;
    }
  });

  readonly dayCells = computed(() =>
    buildDayGrid({
      viewDate: this.viewDate(),
      selectedDate: this.pendingDate() ?? this.selectedDate(),
      minDate: this.minDate(),
      maxDate: this.maxDate(),
      disabledDates: this.disabledDates(),
    }),
  );

  readonly monthCells = computed(() =>
    buildMonthGrid({
      viewDate: this.viewDate(),
      selectedDate: this.pendingDate() ?? this.selectedDate(),
      minDate: this.minDate(),
      maxDate: this.maxDate(),
      disabledDates: this.disabledDates(),
      locale: this.locale(),
    }),
  );

  readonly yearCells = computed(() =>
    buildYearGrid({
      viewDate: this.viewDate(),
      selectedDate: this.pendingDate() ?? this.selectedDate(),
      minDate: this.minDate(),
      maxDate: this.maxDate(),
      disabledDates: this.disabledDates(),
      selectionType: this.selectionType(),
    }),
  );

  readonly dayRows = computed(() => buildDatepickerGridRows(this.dayCells(), 7));
  readonly monthRows = computed(() => buildDatepickerGridRows(this.monthCells(), 3));
  readonly yearRows = computed(() => buildDatepickerGridRows(this.yearCells(), 3));

  readonly activeDate = signal<Date>(this.pendingDate() ?? this.selectedDate() ?? this.viewDate());

  readonly activeDateLabel = computed(() => {
    const selectedDate = this.pendingDate() ?? this.selectedDate();
    return selectedDate ? formatDate(selectedDate) : "";
  });

  readonly tabIndexForKeyboardOrder = computed(() => -1);

  readonly datepickerTabData = DATEPICKER_TAB_DATA;

  constructor() {
    effect(() => {
      this.focusSessionId();
      const initial = this.initialActiveDate();
      if (initial != null) {
        this.activeDate.set(initial);
      }
    });

    effect(() => {
      const view = this.viewDate();
      if (this.activeView() !== "month") {
        return;
      }
      const monthIndex = this.activeDate().getMonth();
      const aligned = new Date(view.getFullYear(), monthIndex, 1);
      if (aligned.getTime() !== this.activeDate().getTime()) {
        this.activeDate.set(aligned);
      }
    });

    effect(() => {
      const view = this.viewDate();
      if (this.activeView() !== "year") {
        return;
      }
      if (this.selectionType() === "year") {
        const cells = this.yearCells();
        if (!cells.some((cell) => cell.year === this.activeDate().getFullYear() && !cell.isDisabled)) {
          const firstEnabled = cells.find((cell) => !cell.isDisabled);
          if (firstEnabled) {
            this.onYearCellFocused(firstEnabled.year);
          }
        }
        return;
      }
      const decadeStart = getDecadeStartYear(view.getFullYear());
      const year = this.activeDate().getFullYear();
      if (year < decadeStart || year > decadeStart + DATEPICKER_YEAR_GRID_PAGE_SIZE - 1) {
        this.activeDate.set(new Date(decadeStart, 0, 1));
      }
    });

    effect(() => {
      if (this.activeView() !== "day") {
        return;
      }
      this.dayCells();
      this.activeDate();
      this.initialActiveDate();
      this.synchronizeActiveDateWithDayGrid();
    });
  }

  private synchronizeActiveDateWithDayGrid(): void {
    if (this.activeView() !== "day") {
      return;
    }
    const cells = this.dayCells();
    const currentActive = this.activeDate();
    if (getDayCellIndexForDate(cells, currentActive) >= 0) {
      return;
    }
    const initial = this.initialActiveDate();
    if (initial != null) {
      const cellForInitial = cells.find((cell) => isSameDay(cell.date, initial));
      if (cellForInitial && !cellForInitial.isDisabled) {
        this.activeDate.set(cellForInitial.date);
        return;
      }
    }
    const firstEnabled = cells.find((cell) => !cell.isDisabled);
    if (firstEnabled) {
      this.activeDate.set(firstEnabled.date);
    }
  }

  goToDayNavigation(action: DatepickerDayNavAction): void {
    const nextDate = navigateViewDate({
      viewDate: this.viewDate(),
      calendarType: "day",
      dayAction: action,
    });
    this.navigateViewFromHeaderControls.emit(nextDate);
  }

  goToCompactNavigation(step: DatepickerCompactNavStep): void {
    const nextDate = navigateViewDate({
      viewDate: this.viewDate(),
      calendarType: this.activeView(),
      compactStep: step,
      selectionType: this.selectionType(),
    });
    if (this.selectionType() === "year") {
      const target = resolveYearAtSameDecadePosition({
        activeYear: this.activeDate().getFullYear(),
        targetViewYear: nextDate.getFullYear(),
        constraints: { minDate: this.minDate(), maxDate: this.maxDate(), disabledDates: this.disabledDates() },
      });
      if (target) {
        this.activeDate.set(target);
      }
    }
    this.navigateViewFromHeaderControls.emit(nextDate);
  }

  setActiveView(type: DatepickerCalendarType): void {
    this.activeViewChange.emit(type);
  }

  isDayCellSelected(date: Date): boolean {
    const selected = this.pendingDate() ?? this.selectedDate();
    return selected !== null && isSameDay(date, selected);
  }

  getDayAriaLabel(date: Date): string {
    return getDayLabel(date, this.locale());
  }

  onHeaderLabelClick(): void {
    const type = this.activeView();
    if (type === "day") {
      this.activeDate.set(new Date(this.viewDate().getFullYear(), this.viewDate().getMonth(), 1));
      this.setActiveView("month");
      return;
    }
    if (type === "month") {
      this.setActiveView("year");
      const view = this.viewDate();
      this.activeDate.set(new Date(getDecadeStartYear(view.getFullYear()), 0, 1));
    }
  }

  onClickDay(date: Date, isDisabled: boolean): void {
    if (isDisabled) {
      return;
    }
    this.activeDate.set(date);
    this.dateSelected.emit(date);
  }

  onTodayClick(): void {
    const today = new Date();
    if (this.selectionType() === "year") {
      this.onClickYear(today.getFullYear(), this.isTodayButtonDisabled());
      if (this.hasActions() && !this.isTodayButtonDisabled()) {
        this.queueFocusActiveYearCell();
      }
      return;
    }
    if (this.isDayDisabledInCalendar(today)) {
      return;
    }

    this.onClickDay(today, false);
    this.setActiveView("day");
    if (this.hasActions()) {
      this.queueFocusActiveDayCell();
    }
  }

  setActiveDate(date: Date): void {
    this.activeDate.set(date);
  }

  onMonthCellFocused(monthIndex: number): void {
    this.setActiveDate(new Date(this.viewDate().getFullYear(), monthIndex, 1));
  }

  onYearCellFocused(year: number): void {
    const date = this.yearCellDate(year);
    if (date && date.getTime() !== this.activeDate().getTime()) {
      this.setActiveDate(date);
    }
  }

  private yearCellDate(year: number): Date | null {
    return this.selectionType() === "year" ? createDatepickerYearDate(year) : new Date(year, 0, 1);
  }

  onClickMonth(monthIndex: number, isDisabled: boolean): void {
    if (isDisabled) {
      return;
    }
    const nextDate = new Date(this.viewDate().getFullYear(), monthIndex, 1);
    this.activeDate.set(nextDate);
    this.navigateViewFromStructurePick.emit(nextDate);
    this.setActiveView("day");
  }

  onClickYear(year: number, isDisabled: boolean): void {
    if (isDisabled) {
      return;
    }
    if (this.selectionType() === "year") {
      const date = this.yearCellDate(year);
      if (date) {
        this.activeDate.set(date);
        this.dateSelected.emit(date);
      }
      return;
    }
    const reference = this.pendingDate() ?? this.selectedDate() ?? this.viewDate();
    const nextDate = new Date(year, reference.getMonth(), 1);
    this.activeDate.set(nextDate);
    this.navigateViewFromStructurePick.emit(nextDate);
    this.setActiveView("month");
  }

  @HostListener("keydown", ["$event"])
  onHostKeyDown(event: KeyboardEvent): void {
    if (!event.key) {
      return;
    }

    if (event.key === ESCAPE_KEY) {
      event.preventDefault();
      event.stopPropagation();
      this.dismiss.emit();
      return;
    }

    const mode = this.activeView();
    if (mode === "day") {
      this.handleDayGridKeyDown(event);
      return;
    }
    if (mode === "month") {
      this.handleMonthGridKeyDown(event);
      return;
    }
    if (mode === "year") {
      this.handleYearGridKeyDown(event);
    }
  }

  private handleDayGridKeyDown(event: KeyboardEvent): void {
    if (!this.isEventTargetDayGridCell(event.target)) {
      return;
    }

    event.stopPropagation();

    if ([ENTER_KEY, SPACE_KEY].includes(event.key)) {
      event.preventDefault();
      this.synchronizeActiveDateWithDayGrid();
      const current = this.activeDate();
      const dayCell = this.dayCells().find((cell) => isSameDay(cell.date, current));
      if (dayCell && !dayCell.isDisabled) {
        this.onClickDay(current, false);
      }
      return;
    }

    const navigationKeys = [ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY];
    if (!navigationKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    this.moveActiveDayByArrowKey(event.key);
  }

  private handleMonthGridKeyDown(event: KeyboardEvent): void {
    if (!this.isEventTargetMonthGridCell(event.target)) {
      return;
    }

    event.stopPropagation();

    if ([ENTER_KEY, SPACE_KEY].includes(event.key)) {
      event.preventDefault();
      const monthIndex = this.activeDate().getMonth();
      const monthCell = this.monthCells().find((cell) => cell.monthIndex === monthIndex);
      if (monthCell && !monthCell.isDisabled) {
        this.onClickMonth(monthIndex, false);
      }
      return;
    }

    const navigationKeys = [ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY];
    if (!navigationKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    this.moveActiveMonthByArrowKey(event.key);
  }

  private handleYearGridKeyDown(event: KeyboardEvent): void {
    if (!this.isEventTargetYearGridCell(event.target)) {
      return;
    }

    event.stopPropagation();

    if ([ENTER_KEY, SPACE_KEY].includes(event.key)) {
      event.preventDefault();
      const year = this.activeDate().getFullYear();
      const yearCell = this.yearCells().find((cell) => cell.year === year);
      if (yearCell && !yearCell.isDisabled) {
        this.onClickYear(year, false);
      }
      return;
    }

    const navigationKeys = [ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY];
    if (!navigationKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    this.moveActiveYearByArrowKey(event.key);
  }

  private isEventTargetDayGridCell(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) {
      return false;
    }
    return target.matches("button.day-cell") && target.closest(".rte-datepicker-day-grid") !== null;
  }

  private isEventTargetMonthGridCell(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) {
      return false;
    }
    return target.matches("button.month-cell") && target.closest(".rte-datepicker-month-grid") !== null;
  }

  private isEventTargetYearGridCell(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) {
      return false;
    }
    return target.matches("button.year-cell") && target.closest(".rte-datepicker-year-grid") !== null;
  }

  private moveActiveDayByArrowKey(key: string): void {
    this.synchronizeActiveDateWithDayGrid();
    const cells = this.dayCells();
    const currentIndex = getDayCellIndexForDate(cells, this.activeDate());
    if (currentIndex < 0) {
      return;
    }

    const delta = getDatepickerGridArrowDelta(key, "day");
    const stride = Math.abs(delta) === 7 ? 7 : 1;
    const direction = delta > 0 ? 1 : -1;

    let nextIndex = currentIndex + delta;
    while (nextIndex >= 0 && nextIndex < cells.length && cells[nextIndex].isDisabled) {
      nextIndex += direction * stride;
    }

    if (nextIndex < 0 || nextIndex >= cells.length) {
      const targetDay = startOfDay(addDays(this.activeDate(), delta));
      if (this.isDayDisabledInCalendar(targetDay)) {
        return;
      }
      this.dateKeyboardNavigate.emit(targetDay);
      this.queueFocusActiveDayCell();
      return;
    }

    const nextActiveDate = cells[nextIndex].date;
    if (isSameMonth(nextActiveDate, this.viewDate())) {
      this.activeDate.set(nextActiveDate);
    } else {
      this.dateKeyboardNavigate.emit(nextActiveDate);
    }
    this.queueFocusActiveDayCell();
  }

  private isDayDisabledInCalendar(date: Date): boolean {
    return isDateDisabled({
      date,
      minDate: this.minDate(),
      maxDate: this.maxDate(),
      disabledDates: this.disabledDates(),
    });
  }

  private moveActiveMonthByArrowKey(key: string): void {
    const cells = this.monthCells();
    const currentMonthIndex = this.activeDate().getMonth();
    const currentIndex = cells.findIndex((cell) => cell.monthIndex === currentMonthIndex);
    if (currentIndex < 0) {
      return;
    }

    const deltaMonths = getDatepickerGridArrowDelta(key, "monthYear");
    const targetMonthStart = addMonths(this.activeDate(), deltaMonths);

    if (targetMonthStart.getFullYear() !== this.viewDate().getFullYear()) {
      this.dateKeyboardNavigate.emit(targetMonthStart);
      this.queueFocusActiveMonthCell();
      return;
    }

    const columnCount = 3;
    const cellCount = cells.length;

    let nextIndex = getNextGridCellIndex({
      currentIndex,
      key,
      columnCount,
      cellCount,
    });

    let guard = 0;
    while (nextIndex !== null && cells[nextIndex].isDisabled && guard < cellCount) {
      nextIndex = getNextGridCellIndex({
        currentIndex: nextIndex,
        key,
        columnCount,
        cellCount,
      });
      guard += 1;
    }

    if (nextIndex === null || cells[nextIndex].isDisabled) {
      return;
    }

    const nextMonthIndex = cells[nextIndex].monthIndex;
    this.activeDate.set(new Date(this.viewDate().getFullYear(), nextMonthIndex, 1));
    this.queueFocusActiveMonthCell();
  }

  private moveActiveYearByArrowKey(key: string): void {
    const cells = this.yearCells();
    const currentYear = this.activeDate().getFullYear();
    const currentIndex = cells.findIndex((cell) => cell.year === currentYear);
    if (currentIndex < 0) {
      return;
    }

    const deltaYears = getDatepickerGridArrowDelta(key, "monthYear");
    const targetYear = currentYear + deltaYears;

    const visibleYears = cells.map((cell) => cell.year);
    if (!visibleYears.includes(targetYear)) {
      const date = this.yearCellDate(targetYear);
      if (date) {
        this.dateKeyboardNavigate.emit(date);
        this.queueFocusActiveYearCell();
      }
      return;
    }

    const columnCount = 3;
    const cellCount = cells.length;

    let nextIndex = getNextGridCellIndex({
      currentIndex,
      key,
      columnCount,
      cellCount,
    });

    let guard = 0;
    while (nextIndex !== null && cells[nextIndex].isDisabled && guard < cellCount) {
      nextIndex = getNextGridCellIndex({
        currentIndex: nextIndex,
        key,
        columnCount,
        cellCount,
      });
      guard += 1;
    }

    if (nextIndex === null || cells[nextIndex].isDisabled) {
      return;
    }

    const nextYear = cells[nextIndex].year;
    this.onYearCellFocused(nextYear);
    this.queueFocusActiveYearCell();
  }

  private queueFocusActiveDayCell(): void {
    waitForNextFrame(() => {
      const root = this.elementRef.nativeElement;
      const button = root.querySelector(
        '.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])',
      ) as HTMLElement | null;
      button?.focus();
    });
  }

  private queueFocusActiveMonthCell(): void {
    waitForNextFrame(() => {
      const root = this.elementRef.nativeElement;
      const button = root.querySelector(
        '.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])',
      ) as HTMLElement | null;
      button?.focus();
    });
  }

  private queueFocusActiveYearCell(): void {
    waitForNextFrame(() => {
      const root = this.elementRef.nativeElement;
      const button = root.querySelector(
        '.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])',
      ) as HTMLElement | null;
      button?.focus();
    });
  }
}
