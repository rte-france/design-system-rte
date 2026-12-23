import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
} from "../../constants/keyboard/keyboard.constants";
import { getMondayBasedWeekdayIndex, isSameDay, isSameMonth, normalizeDate } from "../pickers";

import {
  DATEPICKER_ARIA_CHANGE_DATE_PREFIX,
  DATEPICKER_ARIA_CHANGE_YEAR_PREFIX,
  DATEPICKER_ARIA_MENU_LABEL_DATE,
  DATEPICKER_ARIA_MENU_LABEL_YEAR,
  DATEPICKER_ARIA_OPEN_CALENDAR,
  DATEPICKER_DEFAULT_LOCALE,
  DATEPICKER_MAX_YEAR,
  DATEPICKER_MIN_YEAR,
  DATEPICKER_MENU_REST_TAB_KEYS_COMPACT,
  DATEPICKER_MENU_REST_TAB_KEYS_DAY,
  DATEPICKER_YEAR_GRID_PAGE_SIZE,
  type DatepickerTabDataKey,
} from "./datepicker.constants";
import type {
  DatepickerCalendarType,
  DatepickerDayCell,
  DatepickerDayCellType,
  DatepickerDisabledConstraints,
  DatepickerMonthCell,
  DatepickerSelectionType,
  DatepickerTextInputApplyResult,
  DatepickerYearCell,
  NavigateViewDateParams,
} from "./datepicker.interface";

const DD_MM_YYYY_EMPTY_SLOT_MARKER = "\u200b";

export interface DdMmYyyyDigitParts {
  dayDigits: string;
  monthDigits: string;
  yearDigits: string;
}

function stripDdMmYyyySegmentPart(part: string): string {
  return part.split(DD_MM_YYYY_EMPTY_SLOT_MARKER).join("").replace(/\D/g, "");
}

function parseDdMmYyyyTwoSlashParts(dayPart: string, secondPart: string): DdMmYyyyDigitParts {
  const dayDigits = stripDdMmYyyySegmentPart(dayPart).slice(0, 2);
  const rest = stripDdMmYyyySegmentPart(secondPart).slice(0, 4);
  if (rest.length > 2) {
    return { dayDigits, monthDigits: "", yearDigits: rest };
  }
  if (rest.length === 1 || rest.length === 2) {
    const monthNum = Number.parseInt(rest, 10);
    if (!Number.isNaN(monthNum) && monthNum > 12) {
      return { dayDigits, monthDigits: "", yearDigits: rest };
    }
  }
  return { dayDigits, monthDigits: rest.slice(0, 2), yearDigits: "" };
}

function encodeDdMmYyyyDoubleSlashBoundaries(masked: string): string {
  let result = masked;
  while (result.includes("//")) {
    result = result.replace("//", `/${DD_MM_YYYY_EMPTY_SLOT_MARKER}/`);
  }
  return result;
}

export function parseDdMmYyyyMaskedString(value: string): DdMmYyyyDigitParts {
  const trimmed = value.trim();
  if (trimmed.includes("/")) {
    const rawParts = trimmed.split("/");
    if (rawParts.length === 2) {
      return parseDdMmYyyyTwoSlashParts(rawParts[0] ?? "", rawParts[1] ?? "");
    }
    return {
      dayDigits: stripDdMmYyyySegmentPart(rawParts[0] ?? "").slice(0, 2),
      monthDigits: stripDdMmYyyySegmentPart(rawParts[1] ?? "").slice(0, 2),
      yearDigits: stripDdMmYyyySegmentPart(rawParts[2] ?? "").slice(0, 4),
    };
  }
  const digitsOnly = trimmed.replace(/\D/g, "").slice(0, 8);
  return {
    dayDigits: digitsOnly.slice(0, 2),
    monthDigits: digitsOnly.slice(2, 4),
    yearDigits: digitsOnly.slice(4, 8),
  };
}

export function buildMaskedDdMmYyyyFromDigitParts(parts: DdMmYyyyDigitParts): string {
  const { dayDigits, monthDigits, yearDigits } = parts;
  const hasDay = dayDigits.length > 0;
  const hasMonth = monthDigits.length > 0;
  const hasYear = yearDigits.length > 0;

  if (!hasDay && !hasMonth && !hasYear) {
    return "";
  }
  if (hasDay && !hasMonth && !hasYear) {
    return dayDigits;
  }
  if (!hasDay && hasMonth && !hasYear) {
    return `/${monthDigits}`;
  }
  if (!hasDay && !hasMonth && hasYear) {
    return encodeDdMmYyyyDoubleSlashBoundaries(`//${yearDigits}`);
  }
  if (hasDay && hasMonth && !hasYear) {
    return `${dayDigits}/${monthDigits}`;
  }
  if (hasDay && !hasMonth && hasYear) {
    return encodeDdMmYyyyDoubleSlashBoundaries(`${dayDigits}//${yearDigits}`);
  }
  if (!hasDay && hasMonth && hasYear) {
    return `/${monthDigits}/${yearDigits}`;
  }
  return encodeDdMmYyyyDoubleSlashBoundaries(`${dayDigits}/${monthDigits}/${yearDigits}`);
}

export function getDatepickerMenuRestTabKeysInOrder(
  calendarType: DatepickerCalendarType,
): readonly DatepickerTabDataKey[] {
  if (calendarType === "day") {
    return DATEPICKER_MENU_REST_TAB_KEYS_DAY;
  }
  return DATEPICKER_MENU_REST_TAB_KEYS_COMPACT;
}

export function resolveDatepickerMenuFocusableElement(element: HTMLElement): HTMLElement {
  if (element.tagName === "BUTTON") {
    return element;
  }
  const innerButton = element.querySelector("button");
  if (innerButton instanceof HTMLElement) {
    return innerButton;
  }
  return element;
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function monthHasSelectableDay(params: {
  year: number;
  monthIndex: number;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
}): boolean {
  const { year, monthIndex, minDate, maxDate, disabledDates } = params;
  const lastDay = endOfMonth(new Date(year, monthIndex, 1)).getDate();
  for (let day = 1; day <= lastDay; day++) {
    const date = startOfDay(new Date(year, monthIndex, day));
    if (!isDateDisabled({ date, minDate, maxDate, disabledDates })) {
      return true;
    }
  }
  return false;
}

function yearHasSelectableDay(params: {
  year: number;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
}): boolean {
  const { year, minDate, maxDate, disabledDates } = params;
  for (let monthIndex = 0; monthIndex < 12; monthIndex++) {
    if (monthHasSelectableDay({ year, monthIndex, minDate, maxDate, disabledDates })) {
      return true;
    }
  }
  return false;
}

export function maskDateInput(value: string): string {
  const parts = parseDdMmYyyyMaskedString(value);
  return buildMaskedDdMmYyyyFromDigitParts(parts);
}

export function formatDate(date: Date): string {
  const day = `${date.getDate()}`.padStart(2, "0");
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const year = `${date.getFullYear()}`.padStart(4, "0");
  return `${day}/${month}/${year}`;
}

export function getDatepickerInitialView(selectionType: DatepickerSelectionType): DatepickerCalendarType {
  return selectionType === "year" ? "year" : "day";
}

export function normalizeDateToYear(date: Date): Date {
  return startOfYear(date.getFullYear());
}

function startOfYear(year: number): Date {
  const firstDay = new Date(2000, 0, 1);
  firstDay.setFullYear(year);
  return firstDay;
}

export function formatYear(date: Date): string {
  return String(date.getFullYear());
}

export function parseYear(value: string): Date | null {
  return /^\d+$/.test(value) ? createDatepickerYearDate(Number(value)) : null;
}

export function createDatepickerYearDate(year: number): Date | null {
  if (!Number.isSafeInteger(year) || year < DATEPICKER_MIN_YEAR || year > DATEPICKER_MAX_YEAR) {
    return null;
  }
  return startOfYear(year);
}

export function getDatepickerMenuAriaLabel(selectionType: DatepickerSelectionType = "date"): string {
  return selectionType === "year" ? DATEPICKER_ARIA_MENU_LABEL_YEAR : DATEPICKER_ARIA_MENU_LABEL_DATE;
}

export function isYearDisabled(params: { year: number } & DatepickerDisabledConstraints): boolean {
  const { year, minDate, maxDate, disabledDates } = params;
  if (
    !Number.isSafeInteger(year) ||
    year < DATEPICKER_MIN_YEAR ||
    year > DATEPICKER_MAX_YEAR ||
    (minDate && year < minDate.getFullYear()) ||
    (maxDate && year > maxDate.getFullYear())
  ) {
    return true;
  }
  for (let date = startOfYear(year); date.getFullYear() === year; date = addDays(date, 1)) {
    if (
      (!minDate || date >= minDate || isSameDay(date, minDate)) &&
      (!maxDate || date <= maxDate || isSameDay(date, maxDate)) &&
      !disabledDates?.some((disabled) => isSameDay(date, disabled))
    ) {
      return false;
    }
  }
  return true;
}

export function getNextSelectableDatepickerYear(
  year: number | null,
  delta: -1 | 1,
  constraints: DatepickerDisabledConstraints,
): Date | null {
  const minYear = Math.max(DATEPICKER_MIN_YEAR, constraints.minDate?.getFullYear() ?? DATEPICKER_MIN_YEAR);
  const maxYear = Math.min(DATEPICKER_MAX_YEAR, constraints.maxDate?.getFullYear() ?? DATEPICKER_MAX_YEAR);
  if (minYear > maxYear) {
    return null;
  }
  const start = year === null ? new Date().getFullYear() : year + delta;
  let next = delta === 1 ? Math.max(start, minYear) : Math.min(start, maxYear);
  for (; next >= minYear && next <= maxYear; next += delta) {
    if (!isYearDisabled({ year: next, ...constraints })) {
      return startOfYear(next);
    }
  }
  return null;
}

export function resolveYearAtSameDecadePosition(params: {
  activeYear: number;
  targetViewYear: number;
  constraints: DatepickerDisabledConstraints;
}): Date | null {
  const { activeYear, targetViewYear, constraints } = params;
  const targetYear = getDecadeStartYear(targetViewYear) + activeYear - getDecadeStartYear(activeYear);
  const enabledYears = buildYearGrid({
    viewDate: startOfYear(targetViewYear),
    selectedDate: null,
    selectionType: "year",
    ...constraints,
  })
    .filter((cell) => !cell.isDisabled)
    .map((cell) => cell.year);
  if (enabledYears.length === 0) {
    return null;
  }
  return startOfYear(
    enabledYears.reduce((closest, year) =>
      Math.abs(year - targetYear) < Math.abs(closest - targetYear) ? year : closest,
    ),
  );
}

export function formatDatepickerValue(date: Date, selectionType: DatepickerSelectionType): string {
  return selectionType === "year" ? formatYear(date) : formatDate(date);
}

export function getDatepickerCalendarButtonAriaLabel(
  selectedDate: Date | null,
  selectionType: DatepickerSelectionType = "date",
): string {
  if (selectedDate === null) {
    return DATEPICKER_ARIA_OPEN_CALENDAR;
  }
  const prefix = selectionType === "year" ? DATEPICKER_ARIA_CHANGE_YEAR_PREFIX : DATEPICKER_ARIA_CHANGE_DATE_PREFIX;
  return `${prefix}${formatDatepickerValue(selectedDate, selectionType)}`;
}

export function parseDate(value: string): Date | null {
  const trimmedValue = value.trim();
  if (trimmedValue.length === 0) {
    return null;
  }

  const datePartsMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmedValue);
  if (!datePartsMatch) {
    return null;
  }

  const day = Number(datePartsMatch[1]);
  const month = Number(datePartsMatch[2]);
  const year = Number(datePartsMatch[3]);

  if (month < 1 || month > 12) {
    return null;
  }

  const date = new Date(year, month - 1, day);
  const isValidParsedDate =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    !Number.isNaN(date.valueOf());
  return isValidParsedDate ? date : null;
}

export function isBeforeDay(first: Date, second: Date): boolean {
  return startOfDay(first).valueOf() < startOfDay(second).valueOf();
}

export function isAfterDay(first: Date, second: Date): boolean {
  return startOfDay(first).valueOf() > startOfDay(second).valueOf();
}

export function startOfDay(date: Date): Date {
  return normalizeDate(date);
}

export function getLastDayOfMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function projectDayToMonthAnchor(desiredDayOfMonth: number, year: number, monthIndex: number): Date {
  const lastDayInMonth = getLastDayOfMonth(year, monthIndex);
  const dayClampedToMonth = Math.min(Math.max(desiredDayOfMonth, 1), lastDayInMonth);
  const projectedDate = startOfDay(new Date(year, monthIndex, dayClampedToMonth));
  return projectedDate;
}

export function addDays(date: Date, amount: number): Date {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + amount);
  return nextDate;
}

export function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function addYears(date: Date, amount: number): Date {
  return new Date(date.getFullYear() + amount, date.getMonth(), 1);
}

export function getDecadeStartYear(year: number): number {
  return Math.floor(year / 10) * 10;
}

export function navigateViewDate(params: NavigateViewDateParams): Date {
  const { viewDate, calendarType } = params;
  if (calendarType === "day") {
    const action = params.dayAction;
    if (!action) {
      return viewDate;
    }
    if (["prevYear", "nextYear"].includes(action)) {
      return addMonths(viewDate, action === "prevYear" ? -12 : 12);
    }
    return addMonths(viewDate, action === "prevMonth" ? -1 : 1);
  }
  if (calendarType === "month") {
    const step = params.compactStep;
    if (!step) {
      return viewDate;
    }
    return addYears(viewDate, step === "previous" ? -1 : 1);
  }
  if (calendarType === "year") {
    const step = params.compactStep;
    if (!step) {
      return viewDate;
    }
    if (params.selectionType === "year") {
      const target = viewDate.getFullYear() + (step === "previous" ? -10 : 10);
      return startOfYear(Math.max(DATEPICKER_MIN_YEAR, Math.min(DATEPICKER_MAX_YEAR, target)));
    }
    const yearStep = DATEPICKER_YEAR_GRID_PAGE_SIZE;
    return addYears(viewDate, step === "previous" ? -yearStep : yearStep);
  }
  return viewDate;
}

function isCalendarDayInDisabledDates(currentDay: Date, disabledDates?: readonly Date[]): boolean {
  if (!disabledDates || disabledDates.length === 0) {
    return false;
  }
  return disabledDates.some((forbidden) => isSameDay(currentDay, startOfDay(forbidden)));
}

export function isDateDisabled(params: {
  date: Date;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
}): boolean {
  const { date, minDate, maxDate, disabledDates } = params;
  const currentDay = startOfDay(date);
  if (minDate && isBeforeDay(currentDay, minDate)) {
    return true;
  }
  if (maxDate && isAfterDay(currentDay, maxDate)) {
    return true;
  }
  return isCalendarDayInDisabledDates(currentDay, disabledDates);
}

export function getDayLabel(date: Date, locale: string = DATEPICKER_DEFAULT_LOCALE): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function getMonthLabel(date: Date, locale: string = DATEPICKER_DEFAULT_LOCALE): string {
  return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(date);
}

export function getYearLabel(date: Date, locale: string = DATEPICKER_DEFAULT_LOCALE): string {
  return new Intl.DateTimeFormat(locale, { year: "numeric" }).format(date);
}

export function getDecadeRangeLabel(date: Date): string {
  const decadeStart = getDecadeStartYear(date.getFullYear());
  const decadeEnd = decadeStart + DATEPICKER_YEAR_GRID_PAGE_SIZE - 1;
  return `${decadeStart} – ${decadeEnd}`;
}

export function getWeekdayShortLabels(locale: string = DATEPICKER_DEFAULT_LOCALE): string[] {
  const monday = new Date(2021, 0, 4);
  return Array.from({ length: 7 }).map((_, index) => {
    const day = addDays(monday, index);
    const label = new Intl.DateTimeFormat(locale, { weekday: "short" }).format(day);
    const firstLetter = label.trim().charAt(0);
    return firstLetter.toLocaleUpperCase(locale);
  });
}

export function getWeekdayLongLabels(locale: string = DATEPICKER_DEFAULT_LOCALE): string[] {
  const monday = new Date(2021, 0, 4);
  const formatter = new Intl.DateTimeFormat(locale, { weekday: "long" });
  return Array.from({ length: 7 }, (_, index) => formatter.format(addDays(monday, index)));
}

export function buildDatepickerGridRows<T>(cells: readonly T[], columnCount: 3 | 7): T[][] {
  return Array.from({ length: Math.ceil(cells.length / columnCount) }, (_, index) =>
    cells.slice(index * columnCount, (index + 1) * columnCount),
  );
}

export function resolveInitialCalendarDay(params: {
  pendingDate: Date | null;
  selectedDate: Date | null;
  dayCells: DatepickerDayCell[];
}): Date {
  const { pendingDate, selectedDate, dayCells } = params;
  const candidate = startOfDay(pendingDate ?? selectedDate ?? new Date());

  const fromCandidate = resolveEnabledDateForPreferredDay(dayCells, candidate);
  if (fromCandidate !== null) {
    return fromCandidate;
  }

  const today = startOfDay(new Date());
  const fromToday = resolveEnabledDateForPreferredDay(dayCells, today);
  if (fromToday !== null) {
    return fromToday;
  }

  const firstEnabled = dayCells.find((cell) => !cell.isDisabled);
  return firstEnabled ? firstEnabled.date : candidate;
}

function resolveEnabledDateForPreferredDay(dayCells: DatepickerDayCell[], day: Date): Date | null {
  const match = dayCells.find((cell) => isSameDay(cell.date, day));
  if (!match) {
    return null;
  }
  if (!match.isDisabled) {
    return match.date;
  }
  const resolved = findNextEnabledFromIndex(dayCells, dayCells.indexOf(match));
  return resolved ? resolved.date : null;
}

function findNextEnabledFromIndex(dayCells: DatepickerDayCell[], startIndex: number): DatepickerDayCell | undefined {
  for (let index = startIndex; index < dayCells.length; index++) {
    const cell = dayCells[index];
    if (!cell.isDisabled) {
      return cell;
    }
  }
  for (let index = 0; index < startIndex; index++) {
    const cell = dayCells[index];
    if (!cell.isDisabled) {
      return cell;
    }
  }
  return undefined;
}

export function getDayGridCellCountForViewMonth(viewDate: Date): number {
  const firstMonthDay = startOfMonth(viewDate);
  const leadingDaysFromPreviousMonth = getMondayBasedWeekdayIndex(firstMonthDay);
  const daysInMonth = getLastDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
  return Math.ceil((leadingDaysFromPreviousMonth + daysInMonth) / 7) * 7;
}

export function buildDayGrid(params: {
  viewDate: Date;
  selectedDate: Date | null;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
}): DatepickerDayCell[] {
  const { viewDate, selectedDate, minDate, maxDate, disabledDates } = params;

  const firstMonthDay = startOfMonth(viewDate);
  const leadingDaysFromPreviousMonth = getMondayBasedWeekdayIndex(firstMonthDay);
  const gridStart = addDays(firstMonthDay, -leadingDaysFromPreviousMonth);
  const cellCount = getDayGridCellCountForViewMonth(viewDate);

  const today = startOfDay(new Date());

  return Array.from({ length: cellCount }).map((_, index) => {
    const cellDate = addDays(gridStart, index);
    const isCurrentMonth = isSameMonth(cellDate, viewDate);
    const isSelected = !!selectedDate && isSameDay(cellDate, selectedDate);
    const isToday = isSameDay(cellDate, today);

    let cellType: DatepickerDayCellType = "default";
    if (!isCurrentMonth) {
      cellType = "prev/next";
    } else if (isSelected) {
      cellType = "selected";
    } else if (isToday) {
      cellType = "today";
    }

    return {
      date: cellDate,
      label: `${cellDate.getDate()}`,
      cellType,
      isCurrent: isToday,
      isDisabled: isDateDisabled({ date: cellDate, minDate, maxDate, disabledDates }),
    };
  });
}

export function buildMonthGrid(params: {
  viewDate: Date;
  selectedDate: Date | null;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
  locale?: string;
}): DatepickerMonthCell[] {
  const { viewDate, selectedDate, minDate, maxDate, disabledDates, locale = DATEPICKER_DEFAULT_LOCALE } = params;
  const selectedMonthDate = selectedDate ? startOfMonth(selectedDate) : null;
  const currentMonthDate = startOfMonth(new Date());

  const year = viewDate.getFullYear();
  return Array.from({ length: 12 }).map((_, monthIndex) => {
    const cellDate = new Date(year, monthIndex, 1);
    return {
      monthIndex,
      label: new Intl.DateTimeFormat(locale, { month: "long" }).format(cellDate),
      isDisabled: !monthHasSelectableDay({ year, monthIndex, minDate, maxDate, disabledDates }),
      isCurrent: cellDate.getTime() === currentMonthDate.getTime(),
      isSelected: !!selectedMonthDate && cellDate.getTime() === selectedMonthDate.getTime(),
    };
  });
}

export function buildYearGrid(params: {
  viewDate: Date;
  selectedDate: Date | null;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
  selectionType?: DatepickerSelectionType;
}): DatepickerYearCell[] {
  const { viewDate, selectedDate, minDate, maxDate, disabledDates } = params;
  const currentYear = new Date().getFullYear();
  const selectedYear = selectedDate?.getFullYear() ?? null;
  const startYear = getDecadeStartYear(viewDate.getFullYear());

  return Array.from({ length: DATEPICKER_YEAR_GRID_PAGE_SIZE }).map((_, index) => {
    const year = startYear + index;
    return {
      year,
      label: `${year}`,
      isDisabled:
        params.selectionType === "year"
          ? isYearDisabled({ year, minDate, maxDate, disabledDates })
          : !yearHasSelectableDay({ year, minDate, maxDate, disabledDates }),
      isCurrent: year === currentYear,
      isSelected: selectedYear === year,
    };
  });
}

export function getNextGridCellIndex(params: {
  currentIndex: number;
  key: string;
  columnCount: number;
  cellCount: number;
}): number | null {
  const { currentIndex, key, columnCount, cellCount } = params;
  if (key === ARROW_LEFT_KEY) {
    return currentIndex > 0 ? currentIndex - 1 : null;
  }
  if (key === ARROW_RIGHT_KEY) {
    return currentIndex < cellCount - 1 ? currentIndex + 1 : null;
  }
  if (key === ARROW_UP_KEY) {
    const nextIndex = currentIndex - columnCount;
    return nextIndex >= 0 ? nextIndex : null;
  }
  if (key === ARROW_DOWN_KEY) {
    const nextIndex = currentIndex + columnCount;
    return nextIndex < cellCount ? nextIndex : null;
  }
  return null;
}

export type DatepickerGridArrowLayout = "day" | "monthYear";

const ARROW_KEY_TO_COLUMN_DELTA: Record<string, number> = {
  [ARROW_LEFT_KEY]: -1,
  [ARROW_RIGHT_KEY]: 1,
};

const DATEPICKER_GRID_VERTICAL_STEP: Record<DatepickerGridArrowLayout, number> = {
  day: 7,
  monthYear: 3,
};

export function getDatepickerGridArrowDelta(key: string, layout: DatepickerGridArrowLayout): number {
  if (key === ARROW_UP_KEY) {
    return -DATEPICKER_GRID_VERTICAL_STEP[layout];
  }
  if (key === ARROW_DOWN_KEY) {
    return DATEPICKER_GRID_VERTICAL_STEP[layout];
  }
  return ARROW_KEY_TO_COLUMN_DELTA[key] ?? 0;
}

export function getDayOfMonthOrNull(date: Date | null): number | null {
  return date?.getDate() ?? null;
}

export function resolveDatepickerMenuOpenState(params: {
  textValue: string;
  constraints: DatepickerDisabledConstraints;
  pendingDate: Date | null;
  selectedDate: Date | null;
  fallbackViewDate?: Date;
  selectionType?: DatepickerSelectionType;
}): {
  viewDate: Date;
  pendingForMenu: Date | null;
  menuInitialActiveDate: Date;
  monthNavigationAnchorDay: number | null;
} {
  const { textValue, constraints, pendingDate, selectedDate, selectionType } = params;
  const fallbackViewDate = params.fallbackViewDate ?? new Date();
  const trimmedText = textValue.trim();
  if (selectionType === "year") {
    const parsed = parseYear(trimmedText);
    const preferred = parsed ?? selectedDate ?? fallbackViewDate;
    const viewDate = normalizeDateToYear(preferred);
    const cells = buildYearGrid({ viewDate, selectedDate, selectionType, ...constraints });
    const firstEnabled = cells.find((cell) => !cell.isDisabled);
    const menuInitialActiveDate = cells.some((cell) => cell.year === viewDate.getFullYear() && !cell.isDisabled)
      ? viewDate
      : firstEnabled
        ? startOfYear(firstEnabled.year)
        : viewDate;
    return { viewDate, pendingForMenu: null, menuInitialActiveDate, monthNavigationAnchorDay: null };
  }
  const parsedFromField = trimmedText.length > 0 ? parseDate(trimmedText) : null;
  const parsedNormalized = parsedFromField ? startOfDay(parsedFromField) : null;
  const isParsedUsable = parsedNormalized !== null && !isDateDisabled({ date: parsedNormalized, ...constraints });

  let viewDateForGrid: Date;
  let pendingForMenu: Date | null;

  if (isParsedUsable && parsedNormalized) {
    pendingForMenu = parsedNormalized;
    viewDateForGrid = startOfMonth(parsedNormalized);
  } else {
    pendingForMenu = null;
    viewDateForGrid = fallbackViewDate;
  }

  const dayCells = buildDayGrid({
    viewDate: viewDateForGrid,
    selectedDate: pendingForMenu,
    ...constraints,
  });
  const menuInitialActiveDate = resolveInitialCalendarDay({
    pendingDate: pendingForMenu,
    selectedDate: pendingForMenu,
    dayCells,
  });

  const monthNavigationAnchorDay = getDayOfMonthOrNull(pendingForMenu ?? pendingDate ?? selectedDate);

  return {
    viewDate: viewDateForGrid,
    pendingForMenu,
    menuInitialActiveDate,
    monthNavigationAnchorDay,
  };
}

export function applyDatepickerTextInputChange(params: {
  rawValue: string;
  constraints: DatepickerDisabledConstraints;
}): DatepickerTextInputApplyResult {
  const masked = maskDateInput(params.rawValue);
  const trimmed = masked.trim();
  const parsed = trimmed.length > 0 ? parseDate(trimmed) : null;

  if (parsed) {
    const normalized = startOfDay(parsed);
    if (isDateDisabled({ date: normalized, ...params.constraints })) {
      return { outcome: "partial", maskedValue: masked };
    }
    return {
      outcome: "committed",
      date: normalized,
      monthAnchorDay: normalized.getDate(),
      maskedValue: masked,
    };
  }

  if (masked.length === 0) {
    return { outcome: "cleared", maskedValue: masked };
  }

  return { outcome: "partial", maskedValue: masked };
}

export function tryProjectPendingDateToViewMonth(params: {
  anchorDay: number | null;
  viewDate: Date;
  constraints: DatepickerDisabledConstraints;
}): Date | null {
  const { anchorDay, viewDate, constraints } = params;
  if (anchorDay === null) {
    return null;
  }
  const projectedDate = projectDayToMonthAnchor(anchorDay, viewDate.getFullYear(), viewDate.getMonth());
  if (isDateDisabled({ date: projectedDate, ...constraints })) {
    return null;
  }
  return projectedDate;
}

export function normalizeDatepickerMenuSelectionDate(params: {
  date: Date;
  constraints: DatepickerDisabledConstraints;
  selectionType?: DatepickerSelectionType;
}): Date | null {
  if (params.selectionType === "year") {
    const { constraints, date } = params;
    const year = params.date.getFullYear();
    return isYearDisabled({ year, ...constraints }) ? null : normalizeDateToYear(date);
  }
  const normalized = startOfDay(params.date);
  if (isDateDisabled({ date: normalized, ...params.constraints })) {
    return null;
  }
  return normalized;
}

export function resolveDatepickerMenuKeyboardDayNavigation(params: {
  focusTargetDay: Date;
  constraints: DatepickerDisabledConstraints;
}): { viewDate: Date; menuInitialActiveDate: Date } | null {
  const normalized = startOfDay(params.focusTargetDay);
  if (isDateDisabled({ date: normalized, ...params.constraints })) {
    return null;
  }
  return {
    viewDate: startOfMonth(normalized),
    menuInitialActiveDate: normalized,
  };
}

export function resolveDatepickerMenuKeyboardMonthNavigation(params: {
  focusTargetMonthStart: Date;
  constraints: DatepickerDisabledConstraints;
}): { viewDate: Date; menuInitialActiveDate: Date } | null {
  const monthStart = startOfMonth(params.focusTargetMonthStart);
  if (
    !monthHasSelectableDay({
      year: monthStart.getFullYear(),
      monthIndex: monthStart.getMonth(),
      ...params.constraints,
    })
  ) {
    return null;
  }
  return {
    viewDate: monthStart,
    menuInitialActiveDate: monthStart,
  };
}

export function resolveDatepickerMenuKeyboardYearNavigation(params: {
  focusTargetYear: number;
  constraints: DatepickerDisabledConstraints;
  selectionType?: DatepickerSelectionType;
}): { viewDate: Date; menuInitialActiveDate: Date } | null {
  if (params.selectionType === "year") {
    const date = createDatepickerYearDate(params.focusTargetYear);
    return date && !isYearDisabled({ year: params.focusTargetYear, ...params.constraints })
      ? { viewDate: date, menuInitialActiveDate: date }
      : null;
  }
  if (
    !yearHasSelectableDay({
      year: params.focusTargetYear,
      ...params.constraints,
    })
  ) {
    return null;
  }
  const monthStart = new Date(params.focusTargetYear, 0, 1);
  return {
    viewDate: monthStart,
    menuInitialActiveDate: monthStart,
  };
}

export function buildRestoreCommittedDatepickerFieldState(params: {
  selectedDate: Date | null;
  selectionType?: DatepickerSelectionType;
}): {
  pendingDate: Date | null;
  textValue: string;
} {
  const { selectedDate, selectionType = "date" } = params;
  return {
    pendingDate: selectedDate,
    textValue: selectedDate ? formatDatepickerValue(selectedDate, selectionType) : "",
  };
}

export function alignViewDateToSelectedMonthIfNeeded(params: { viewDate: Date; selectedDate: Date }): Date {
  const viewMonthStart = startOfMonth(params.viewDate);
  const selectedMonthStart = startOfMonth(params.selectedDate);
  if (viewMonthStart.getTime() === selectedMonthStart.getTime()) {
    return params.viewDate;
  }
  return selectedMonthStart;
}

export function findClosestEnabledDate(initialDate: Date, constraints: DatepickerDisabledConstraints): Date | null {
  let newPotentialDate = addDays(initialDate, 1);
  while (isDateDisabled({ date: newPotentialDate, ...constraints })) {
    newPotentialDate = addDays(newPotentialDate, 1);
  }
  return newPotentialDate;
}
