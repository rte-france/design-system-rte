import {
  addDays,
  addMonths,
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
  buildDayGrid,
  buildDatepickerGridRows,
  buildMonthGrid,
  buildYearGrid,
  capitalize,
  createDatepickerYearDate,
  DATEPICKER_TAB_DATA,
  DatepickerCalendarType,
  DatepickerCompactNavStep,
  DatepickerDayNavAction,
  DatepickerDisabledConstraints,
  DatepickerSelectionType,
  DateSegmentEnum,
  ENTER_KEY,
  findClosestEnabledDate,
  getDatepickerGridArrowDelta,
  getDatepickerMenuAriaLabel,
  getDayCellIndexForDate,
  getDayLabel,
  getDecadeRangeLabel,
  getMonthLabel,
  getNextGridCellIndex,
  getWeekdayShortLabels,
  getWeekdayLongLabels,
  getYearLabel,
  isDateDisabled,
  isYearDisabled,
  isSameDay,
  isSameMonth,
  navigateViewDate,
  normalizeDatepickerMenuSelectionDate,
  resolveDatepickerMenuKeyboardDayNavigation,
  resolveDatepickerMenuKeyboardMonthNavigation,
  resolveDatepickerMenuKeyboardYearNavigation,
  resolveDatepickerMenuOpenState,
  resolveYearAtSameDecadePosition,
  SPACE_KEY,
  startOfDay,
  tryProjectPendingDateToViewMonth,
  waitForNextFrame,
} from "@design-system-rte/core";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Button from "../../../button/Button";
import Divider from "../../../divider/Divider";
import IconButton from "../../../iconButton/IconButton";
import { concatClassNames } from "../../../utils";
import useActiveDate from "../../hooks/useActiveDate";
import { useDatepickerMenuFocusTrap } from "../../hooks/useDatepickerMenuFocusTrap";

import styles from "./DatePickerMenu.module.scss";

interface DatePickerMenuProps {
  isOpen: boolean;
  currentValue: Date | null;
  updateFullDate: (date: Date | null) => void;
  updateDisplayedDate: (date: Date | null) => void;
  hasActions?: boolean;
  cancelText: string;
  confirmText: string;
  onValidate?: () => void;
  onCancel?: () => void;
  displayValue: string;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
  onChange?: (date: Date | null) => void;
  hasTodayButton?: boolean;
  todayText: string;
  selectionType?: DatepickerSelectionType;
}

const DatePickerMenu = ({
  isOpen,
  currentValue,
  hasActions,
  cancelText,
  confirmText,
  updateFullDate,
  updateDisplayedDate,
  onValidate,
  onCancel,
  displayValue,
  minDate,
  maxDate,
  disabledDates,
  onChange,
  hasTodayButton,
  todayText,
  selectionType = "date",
}: DatePickerMenuProps) => {
  const isYearMode = selectionType === "year";
  const [activeView, setActiveView] = useState<DateSegmentEnum>(
    isYearMode ? DateSegmentEnum.YEAR : DateSegmentEnum.DAY,
  );
  const datePickerMenuRef = useRef<HTMLDivElement>(null);
  const [validatedDate, setValidatedDate] = useState<Date | null>(null);
  const [monthNavigationAnchorDay, setMonthNavigationAnchorDay] = useState<number | null>(null);

  useDatepickerMenuFocusTrap(datePickerMenuRef, isOpen, activeView);
  const { viewDate, setViewDate, getNextDateForDayNavigation, getNextDateForCompactNavigation } =
    useActiveDate(currentValue);

  const [pendingDate, setPendingDate] = useState<Date | null>(null);
  const [activeDate, setActiveDate] = useState<Date>(currentValue ?? viewDate);
  const [initialDate] = useState<Date | null>(currentValue);
  const wasOpen = useRef(false);
  const weekdayLongLabels = useMemo(() => getWeekdayLongLabels(), []);

  const today = new Date();
  const isTodayButtonDisabled = isYearMode
    ? isYearDisabled({ year: today.getFullYear(), minDate, maxDate, disabledDates })
    : isDateDisabled({ date: today, minDate, maxDate, disabledDates });

  const pickerConstraints: DatepickerDisabledConstraints = useMemo(
    () => ({
      minDate: minDate,
      maxDate: maxDate,
      disabledDates: disabledDates,
    }),
    [minDate, maxDate, disabledDates],
  );

  const handleNavigateDay = (action: DatepickerDayNavAction) => {
    const newDate = getNextDateForDayNavigation(action);
    syncPendingDateToViewMonthProjection(newDate);
  };

  const handleNavigateCompact = (step: DatepickerCompactNavStep, activeView: DatepickerCalendarType) => {
    if (isYearMode) {
      const nextViewDate = navigateViewDate({ viewDate, calendarType: "year", compactStep: step, selectionType });
      const target = resolveYearAtSameDecadePosition({
        activeYear: activeDate.getFullYear(),
        targetViewYear: nextViewDate.getFullYear(),
        constraints: pickerConstraints,
      });
      setViewDate(nextViewDate);
      if (target) {
        setActiveDate(target);
      }
      return;
    }
    const newDate = getNextDateForCompactNavigation(step, activeView);
    syncPendingDateToViewMonthProjection(newDate);
  };

  const syncPendingDateToViewMonthProjection = (viewDate: Date): void => {
    const projectedDate = tryProjectPendingDateToViewMonth({
      anchorDay: monthNavigationAnchorDay,
      viewDate,
      constraints: pickerConstraints,
    });
    if (projectedDate === null) {
      return;
    }
    setPendingDate(projectedDate);
    setActiveDate(projectedDate);
    updateDisplayedDate(projectedDate);
  };

  const applyStateWhenMenuOpens = useCallback((): void => {
    const openState = resolveDatepickerMenuOpenState({
      textValue: displayValue.split(" ").join(""),
      constraints: pickerConstraints,
      pendingDate: pendingDate,
      selectedDate: currentValue,
      selectionType,
    });

    setViewDate(openState.viewDate);
    if (isYearMode) {
      setActiveDate(openState.menuInitialActiveDate);
    }
    setMonthNavigationAnchorDay(openState.monthNavigationAnchorDay);
  }, [displayValue, pendingDate, currentValue, pickerConstraints, setViewDate, selectionType, isYearMode]);

  const headerTitle = useMemo(() => {
    const currentViewedDate = viewDate ?? currentValue ?? new Date();

    if (activeView === DateSegmentEnum.DAY) {
      return capitalize(getMonthLabel(currentViewedDate));
    } else if (activeView === DateSegmentEnum.MONTH) {
      return getYearLabel(currentViewedDate);
    } else {
      return getDecadeRangeLabel(currentViewedDate);
    }
  }, [activeView, viewDate, currentValue]);

  const dayCells = useMemo(() => {
    if (isYearMode) {
      return [];
    }
    return buildDayGrid({
      viewDate: viewDate,
      selectedDate: pendingDate ?? currentValue,
      minDate: minDate,
      maxDate: maxDate,
      disabledDates: disabledDates,
    });
  }, [pendingDate, currentValue, viewDate, minDate, maxDate, disabledDates, isYearMode]);

  const monthCells = useMemo(() => {
    if (isYearMode) {
      return [];
    }
    return buildMonthGrid({
      viewDate: viewDate,
      selectedDate: pendingDate ?? currentValue,
      minDate: minDate,
      maxDate: maxDate,
      disabledDates: disabledDates,
    });
  }, [pendingDate, currentValue, viewDate, minDate, maxDate, disabledDates, isYearMode]);

  const yearCells = useMemo(() => {
    return buildYearGrid({
      viewDate: viewDate,
      selectedDate: pendingDate ?? currentValue,
      minDate: minDate,
      maxDate: maxDate,
      disabledDates: disabledDates,
      selectionType,
    });
  }, [pendingDate, currentValue, viewDate, minDate, maxDate, disabledDates, selectionType]);

  const getYearCellDate = useCallback(
    (year: number) => (isYearMode ? createDatepickerYearDate(year) : new Date(year, 0, 1)),
    [isYearMode],
  );

  const handleOnClickHeaderLabel = () => {
    if (activeView === DateSegmentEnum.DAY) {
      setActiveView(DateSegmentEnum.MONTH);
      queueFocusActiveMonthCell();
    } else if (activeView === DateSegmentEnum.MONTH) {
      setActiveView(DateSegmentEnum.YEAR);
      queueFocusActiveYearCell();
    } else {
      setActiveView(DateSegmentEnum.DAY);
      queueFocusActiveDayCell();
    }
  };

  const handleOnClickDayCell = (date: Date) => {
    const normalizedDate = normalizeDatepickerMenuSelectionDate({ date, constraints: pickerConstraints });
    if (normalizedDate === null) {
      return;
    }
    if (!hasActions) {
      updateFullDate(normalizedDate);
      setValidatedDate(normalizedDate);
      onChange?.(normalizedDate);
      onValidate?.();
      return;
    } else {
      updateDisplayedDate(normalizedDate);
      setPendingDate(normalizedDate);
      setViewDate(normalizedDate);
      setActiveDate(normalizedDate);
      setMonthNavigationAnchorDay(normalizedDate.getDate());
    }
  };

  const handleOnClickMonthCell = (monthIndex: number) => {
    const newDate = new Date(viewDate.getFullYear(), monthIndex, 1);
    setViewDate(newDate);
    setActiveDate(newDate);
    setActiveView(DateSegmentEnum.DAY);
    queueFocusActiveDayCell();
  };

  const handleOnClickYearCell = (year: number) => {
    if (isYearMode) {
      handleSelectYear(year);
      return;
    }
    const newDate = new Date(year, viewDate.getMonth(), 1);
    setViewDate(newDate);
    setActiveDate(newDate);
    setActiveView(DateSegmentEnum.MONTH);
    queueFocusActiveMonthCell();
  };

  const handleYearCellFocus = (year: number) => {
    const date = getYearCellDate(year);
    if (date && date.getFullYear() !== activeDate.getFullYear()) {
      setActiveDate(date);
    }
  };

  const handleSelectYear = (year: number) => {
    const date = getYearCellDate(year);
    const normalized =
      date && normalizeDatepickerMenuSelectionDate({ date, constraints: pickerConstraints, selectionType });
    if (!normalized) {
      return;
    }
    if (!hasActions) {
      setValidatedDate(normalized);
      updateFullDate(normalized);
      updateDisplayedDate(normalized);
      onChange?.(normalized);
      onValidate?.();
      return;
    }
    setPendingDate(normalized);
    setViewDate(normalized);
    setActiveDate(normalized);
    updateDisplayedDate(normalized);
  };

  const isDayCellSelected = (date: Date): boolean => {
    const selectedDate = pendingDate ?? currentValue;
    return selectedDate !== null && isSameDay(date, selectedDate);
  };

  const handleTodayButtonClick = () => {
    if (isYearMode) {
      if (!isTodayButtonDisabled) {
        handleSelectYear(today.getFullYear());
        if (hasActions) {
          queueFocusActiveYearCell();
        }
      }
      return;
    }
    if (isDayDisabledInCalendar(today)) {
      return;
    }

    handleOnClickDayCell(today);
    setActiveView(DateSegmentEnum.DAY);
    if (hasActions) {
      queueFocusActiveDayCell();
    }
  };

  const handleOnKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      onCancel?.();
      return;
    }

    const mode = activeView;

    if (mode === DateSegmentEnum.DAY) {
      handleDayGridKeyDown(event);
    } else if (mode === DateSegmentEnum.MONTH) {
      handleMonthGridKeyDown(event);
    } else {
      handleYearGridKeyDown(event);
    }
  };

  const handleDayGridKeyDown = (event: React.KeyboardEvent) => {
    if (!isEventTargetDayGridCell(event.target)) {
      return;
    }
    event.stopPropagation();

    if ([ENTER_KEY, SPACE_KEY].includes(event.key)) {
      event.preventDefault();
      const current = activeDate;
      const dayCell = dayCells.find((cell) => isSameDay(cell.date, current));
      if (dayCell && !dayCell.isDisabled) {
        handleOnClickDayCell(current);
      }
      return;
    }

    const navigationKeys = [ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY];
    if (!navigationKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    moveActiveDayByArrowKey(event.key);
  };

  const handleMonthGridKeyDown = (event: React.KeyboardEvent): void => {
    if (!isEventTargetMonthGridCell(event.target)) {
      return;
    }

    event.stopPropagation();

    if ([ENTER_KEY, SPACE_KEY].includes(event.key)) {
      event.preventDefault();
      const monthIndex = activeDate.getMonth();
      const monthCell = monthCells.find((cell) => cell.monthIndex === monthIndex);
      if (monthCell && !monthCell.isDisabled) {
        handleOnClickMonthCell(monthIndex);
      }
      return;
    }

    const navigationKeys = [ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY];
    if (!navigationKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    moveActiveMonthByArrowKey(event.key);
  };

  const handleYearGridKeyDown = (event: React.KeyboardEvent): void => {
    if (!isEventTargetYearGridCell(event.target)) {
      return;
    }

    event.stopPropagation();

    if ([ENTER_KEY, SPACE_KEY].includes(event.key)) {
      event.preventDefault();
      const year = activeDate.getFullYear();
      const yearCell = yearCells.find((cell) => cell.year === year);
      if (yearCell && !yearCell.isDisabled) {
        handleOnClickYearCell(year);
      }
      return;
    }

    const navigationKeys = [ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY];
    if (!navigationKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    moveActiveYearByArrowKey(event.key);
  };

  const isEventTargetDayGridCell = (target: EventTarget | null): boolean => {
    if (!(target instanceof HTMLElement)) {
      return false;
    }
    return target.matches("button.day-cell") && target.closest(".rte-datepicker-day-grid") !== null;
  };

  const isEventTargetMonthGridCell = (target: EventTarget | null): boolean => {
    if (!(target instanceof HTMLElement)) {
      return false;
    }
    return target.matches("button.month-cell") && target.closest(".rte-datepicker-month-grid") !== null;
  };

  const isEventTargetYearGridCell = (target: EventTarget | null): boolean => {
    if (!(target instanceof HTMLElement)) {
      return false;
    }
    return target.matches("button.year-cell") && target.closest(".rte-datepicker-year-grid") !== null;
  };

  const moveActiveDayByArrowKey = (key: string) => {
    const cells = dayCells;
    const currentIndex = getDayCellIndexForDate(cells, activeDate);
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
      const targetDay = startOfDay(addDays(activeDate, delta));
      if (isDayDisabledInCalendar(targetDay)) {
        return;
      }
      navigateToNewInvisibleTarget(targetDay);
      queueFocusActiveDayCell();
      return;
    }

    const nextActiveDate = cells[nextIndex].date;
    if (!isSameMonth(nextActiveDate, viewDate)) {
      navigateToNewInvisibleTarget(nextActiveDate);
    } else {
      setActiveDate(nextActiveDate);
    }
    queueFocusActiveDayCell();
  };

  const moveActiveMonthByArrowKey = (key: string): void => {
    const cells = monthCells;
    const currentMonthIndex = activeDate.getMonth();
    const currentIndex = cells.findIndex((cell) => cell.monthIndex === currentMonthIndex);
    if (currentIndex < 0) {
      return;
    }

    const deltaMonths = getDatepickerGridArrowDelta(key, "monthYear");
    const targetMonthStart = addMonths(activeDate, deltaMonths);

    if (targetMonthStart.getFullYear() !== viewDate.getFullYear()) {
      navigateToNewInvisibleTarget(targetMonthStart);
      queueFocusActiveMonthCell();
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
    setActiveDate(new Date(viewDate.getFullYear(), nextMonthIndex, 1));
    queueFocusActiveMonthCell();
  };

  const moveActiveYearByArrowKey = (key: string): void => {
    const cells = yearCells;
    const currentYear = activeDate.getFullYear();
    const currentIndex = cells.findIndex((cell) => cell.year === currentYear);
    if (currentIndex < 0) {
      return;
    }

    const deltaYears = getDatepickerGridArrowDelta(key, "monthYear");
    const targetYear = currentYear + deltaYears;

    const visibleYears = cells.map((cell) => cell.year);
    if (!visibleYears.includes(targetYear)) {
      const date = getYearCellDate(targetYear);
      if (date) {
        navigateToNewInvisibleTarget(date);
        queueFocusActiveYearCell();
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
    const date = getYearCellDate(nextYear);
    if (date) {
      setActiveDate(date);
      queueFocusActiveYearCell();
    }
  };

  const isDayDisabledInCalendar = (date: Date): boolean => {
    return isDateDisabled({
      date,
      ...pickerConstraints,
    });
  };

  const queueFocusActiveDayCell = (): void => {
    waitForNextFrame(() => {
      const root = datePickerMenuRef.current;
      const button = root?.querySelector(
        '.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])',
      ) as HTMLElement | null;
      button?.focus();
    });
  };

  const queueFocusActiveMonthCell = (): void => {
    waitForNextFrame(() => {
      const root = datePickerMenuRef.current;
      const button = root?.querySelector(
        '.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])',
      ) as HTMLElement | null;
      button?.focus();
    });
  };

  const queueFocusActiveYearCell = (): void => {
    waitForNextFrame(() => {
      const root = datePickerMenuRef.current;
      const button = root?.querySelector(
        '.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])',
      ) as HTMLElement | null;
      button?.focus();
    });
  };

  const handleOnClickValidate = () => {
    const date = pendingDate ?? currentValue;
    const nextValidatedDate =
      isYearMode && date
        ? normalizeDatepickerMenuSelectionDate({ date, constraints: pickerConstraints, selectionType })
        : date;
    if (date && !nextValidatedDate) {
      setPendingDate(null);
      setValidatedDate(currentValue);
      updateFullDate(currentValue);
      updateDisplayedDate(currentValue);
      onCancel?.();
      return;
    }
    if (!isYearMode) {
      onValidate?.();
    }
    setValidatedDate(nextValidatedDate);
    setPendingDate(null);
    updateFullDate(nextValidatedDate);
    onChange?.(nextValidatedDate);
    if (isYearMode) {
      onValidate?.();
    }
  };

  const tabIndexForDayCell = (cellDate: Date, activeDate: Date): number => {
    if (isSameDay(cellDate, activeDate)) {
      return 0;
    } else {
      return -1;
    }
  };

  const tabIndexForMonthCell = (monthIndex: number): number => {
    if (monthIndex === activeDate.getMonth()) {
      return 0;
    } else {
      return -1;
    }
  };

  const tabIndexForYearCell = (year: number): number => {
    if (year === activeDate.getFullYear()) {
      return 0;
    } else {
      return -1;
    }
  };

  const navigateToNewInvisibleTarget = (focusTarget: Date): void => {
    const constraints = pickerConstraints;
    let navigation: { viewDate: Date; menuInitialActiveDate: Date } | null = null;
    if (activeView === DateSegmentEnum.DAY) {
      navigation = resolveDatepickerMenuKeyboardDayNavigation({
        focusTargetDay: focusTarget,
        constraints,
      });
    } else if (activeView === DateSegmentEnum.MONTH) {
      navigation = resolveDatepickerMenuKeyboardMonthNavigation({
        focusTargetMonthStart: focusTarget,
        constraints,
      });
    } else {
      navigation = resolveDatepickerMenuKeyboardYearNavigation({
        focusTargetYear: focusTarget.getFullYear(),
        constraints,
        selectionType,
      });
    }
    if (navigation === null) {
      return;
    }
    setViewDate(navigation.viewDate);
    setActiveDate(navigation.menuInitialActiveDate);
  };

  useEffect(() => {
    if (isYearMode) {
      if (isOpen && !wasOpen.current) {
        applyStateWhenMenuOpens();
        queueFocusActiveYearCell();
      } else if (!isOpen && wasOpen.current) {
        if (!validatedDate) {
          updateFullDate(currentValue);
          updateDisplayedDate(currentValue);
        }
        setPendingDate(null);
        setValidatedDate(null);
      }
      wasOpen.current = isOpen;
      return;
    }
    if (isOpen) {
      applyStateWhenMenuOpens();
      queueFocusActiveDayCell();
    } else {
      if (validatedDate) {
        return;
      } else {
        if (initialDate === null) {
          updateFullDate(null);
        } else {
          if (!isDateDisabled({ date: initialDate, ...pickerConstraints })) {
            updateDisplayedDate(initialDate);
          } else {
            const newPotentialDate = findClosestEnabledDate(initialDate, pickerConstraints);
            if (newPotentialDate) {
              updateFullDate(newPotentialDate);
            }
          }
        }
      }
    }
  }, [
    isOpen,
    applyStateWhenMenuOpens,
    currentValue,
    updateDisplayedDate,
    initialDate,
    validatedDate,
    minDate,
    maxDate,
    disabledDates,
    updateFullDate,
    pickerConstraints,
    isYearMode,
  ]);

  useEffect(() => {
    const synchronizeActiveDateWithDayGrid = () => {
      if (activeView === DateSegmentEnum.DAY) {
        const cells = dayCells;
        const currentActive = activeDate;
        if (getDayCellIndexForDate(cells, currentActive) >= 0) {
          return;
        }
        const firstEnabled = cells.find((cell) => !cell.isDisabled);
        if (firstEnabled) {
          setActiveDate(firstEnabled.date);
        }
      } else if (activeView === DateSegmentEnum.MONTH) {
        const cells = monthCells;
        const currentActiveMonth = activeDate.getMonth();
        if (
          cells.some(
            (cell) =>
              cell.monthIndex === currentActiveMonth &&
              !cell.isDisabled &&
              viewDate.getFullYear() === activeDate.getFullYear(),
          )
        ) {
          return;
        }
        const firstEnabled = cells.find((cell) => !cell.isDisabled);
        if (firstEnabled) {
          setActiveDate(new Date(viewDate.getFullYear(), firstEnabled.monthIndex, 1));
        }
      } else {
        const cells = yearCells;
        const currentActiveYear = activeDate.getFullYear();
        if (cells.some((cell) => cell.year === currentActiveYear && !cell.isDisabled)) {
          return;
        }
        const firstEnabled = cells.find((cell) => !cell.isDisabled);
        if (firstEnabled) {
          const date = getYearCellDate(firstEnabled.year);
          if (date) {
            setActiveDate(date);
          }
        }
      }
    };
    synchronizeActiveDateWithDayGrid();
  }, [viewDate, activeDate, activeView, dayCells, monthCells, yearCells, getYearCellDate]);

  return (
    <>
      <div
        ref={datePickerMenuRef}
        className={styles["rte-datepicker-dropdown"]}
        role="dialog"
        aria-modal="true"
        aria-label={getDatepickerMenuAriaLabel(selectionType)}
        onKeyDown={handleOnKeyDown}
      >
        <div className={styles["rte-datepicker-dropdown-header"]}>
          <div className={styles["nav-left"]}>
            {activeView === DateSegmentEnum.DAY ? (
              <>
                <IconButton
                  name="arrow-double-left"
                  appearance="neutral"
                  hierarchy="transparent"
                  size="s"
                  aria-label="Année précédente"
                  data-datepicker-tab={DATEPICKER_TAB_DATA.navPrevYear}
                  onClick={() => handleNavigateDay("prevYear")}
                />
                <IconButton
                  name="arrow-chevron-left"
                  appearance="neutral"
                  hierarchy="transparent"
                  size="s"
                  aria-label="Mois précédent"
                  data-datepicker-tab={DATEPICKER_TAB_DATA.navPrevMonth}
                  onClick={() => handleNavigateDay("prevMonth")}
                />
              </>
            ) : activeView === DateSegmentEnum.MONTH ? (
              <IconButton
                name="arrow-chevron-left"
                appearance="neutral"
                hierarchy="transparent"
                size="s"
                aria-label="Année précédente"
                data-datepicker-tab={DATEPICKER_TAB_DATA.navPrevCompact}
                onClick={() => handleNavigateCompact("previous", "month")}
              />
            ) : (
              <IconButton
                name="arrow-chevron-left"
                appearance="neutral"
                hierarchy="transparent"
                size="s"
                aria-label="Décennie précédente"
                data-datepicker-tab={DATEPICKER_TAB_DATA.navPrevCompact}
                onClick={() => handleNavigateCompact("previous", "year")}
              />
            )}
          </div>

          {activeView === DateSegmentEnum.YEAR ? (
            <span className={concatClassNames(styles["month-label"], "month-label-static")}>{headerTitle}</span>
          ) : (
            <button
              className={styles["month-label"]}
              onClick={handleOnClickHeaderLabel}
              aria-label={`${headerTitle}, afficher les ${activeView === DateSegmentEnum.DAY ? "mois" : "années"}`}
              data-datepicker-tab={DATEPICKER_TAB_DATA.monthLabel}
            >
              {headerTitle}
            </button>
          )}
          <span className={styles["visually-hidden"]} role="status" aria-live="polite" aria-atomic="true">
            {headerTitle}
          </span>

          <div className={styles["nav-right"]}>
            {activeView === DateSegmentEnum.DAY ? (
              <>
                <IconButton
                  name="arrow-chevron-right"
                  appearance="neutral"
                  hierarchy="transparent"
                  size="s"
                  aria-label="Mois suivant"
                  data-datepicker-tab={DATEPICKER_TAB_DATA.navNextMonth}
                  onClick={() => handleNavigateDay("nextMonth")}
                />
                <IconButton
                  name="arrow-double-right"
                  appearance="neutral"
                  hierarchy="transparent"
                  size="s"
                  aria-label="Année suivante"
                  data-datepicker-tab={DATEPICKER_TAB_DATA.navNextYear}
                  onClick={() => handleNavigateDay("nextYear")}
                />
              </>
            ) : activeView === DateSegmentEnum.MONTH ? (
              <IconButton
                name="arrow-chevron-right"
                appearance="neutral"
                hierarchy="transparent"
                size="s"
                aria-label="Année suivante"
                data-datepicker-tab={DATEPICKER_TAB_DATA.navNextCompact}
                onClick={() => handleNavigateCompact("next", "month")}
              />
            ) : (
              <IconButton
                name="arrow-chevron-right"
                appearance="neutral"
                hierarchy="transparent"
                size="s"
                aria-label="Décennie suivante"
                data-datepicker-tab={DATEPICKER_TAB_DATA.navNextCompact}
                onClick={() => handleNavigateCompact("next", "year")}
              />
            )}
          </div>
        </div>
        {hasTodayButton && (
          <div className={styles["today-button-wrapper"]}>
            <Button
              appearance="brand"
              hierarchy="transparent"
              onClick={handleTodayButtonClick}
              data-datepicker-tab={DATEPICKER_TAB_DATA.today}
              disabled={isTodayButtonDisabled}
              label={todayText}
              size="s"
            />
          </div>
        )}
        {activeView === DateSegmentEnum.DAY ? (
          <div
            className={concatClassNames(styles["rte-datepicker-day-grid"], "rte-datepicker-day-grid")}
            role="grid"
            aria-label="Calendrier"
          >
            <div className={styles["rte-datepicker-weekdays"]} role="row">
              {getWeekdayShortLabels().map((weekdayLabel, index) => (
                <div
                  key={index}
                  className={styles["weekday"]}
                  role="columnheader"
                  aria-label={weekdayLongLabels[index]}
                >
                  {weekdayLabel}
                </div>
              ))}
            </div>
            <div className={styles["calendar-divider"]} aria-hidden="true">
              <Divider appearance="brand" />
            </div>
            {buildDatepickerGridRows(dayCells, 7).map((week, index) => (
              <div
                className={styles["day-row"]}
                role="row"
                key={week[0].date.toISOString() + index}
                aria-label={`${index}`}
              >
                {week.map((cell) => (
                  <button
                    type="button"
                    key={cell.date.toISOString()}
                    className={concatClassNames(styles["day-cell"], "day-cell")}
                    role="gridcell"
                    aria-selected={isDayCellSelected(cell.date)}
                    onClick={() => handleOnClickDayCell(cell.date)}
                    aria-current={cell.isCurrent ? "date" : undefined}
                    tabIndex={tabIndexForDayCell(cell.date, activeDate)}
                    disabled={cell.isDisabled}
                    data-cell-type={cell.cellType}
                    data-datepicker-active={activeDate?.toDateString() === cell.date.toDateString() || undefined}
                  >
                    <span className={styles["day-cell__surface"]} aria-hidden="true"></span>
                    <span id={`day-label-${cell.date.toISOString()}`} className={styles["visually-hidden"]}>
                      {getDayLabel(cell.date)}
                    </span>
                    <span className={styles["day-cell__label"]} aria-hidden="true">
                      {cell.label}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        ) : activeView === DateSegmentEnum.MONTH ? (
          <>
            <Divider appearance="brand" />
            <p className={styles["rte-datepicker-view-instruction"]} id="rte-datepicker-month-instruction">
              Sélectionner un mois
            </p>
            <div
              className={concatClassNames(styles["rte-datepicker-month-grid"], "rte-datepicker-month-grid")}
              role="grid"
              aria-label="Mois"
            >
              {buildDatepickerGridRows(monthCells, 3).map((row) => (
                <div className={styles["compact-row"]} role="row" key={row[0].monthIndex}>
                  {row.map((cell) => (
                    <button
                      type="button"
                      key={cell.monthIndex}
                      className={concatClassNames(styles["month-cell"], "month-cell")}
                      role="gridcell"
                      aria-selected={cell.isSelected}
                      tabIndex={tabIndexForMonthCell(cell.monthIndex)}
                      data-cell-month-index={cell.monthIndex}
                      data-active-date-month={viewDate.getMonth()}
                      data-active-date-year={activeDate.getFullYear()}
                      data-active-view-year={viewDate.getFullYear()}
                      data-datepicker-active={
                        cell.monthIndex === activeDate.getMonth() && viewDate.getFullYear() === activeDate.getFullYear()
                          ? true
                          : undefined
                      }
                      data-current={cell.isCurrent}
                      disabled={cell.isDisabled}
                      data-selected={cell.isSelected}
                      onClick={() => handleOnClickMonthCell(cell.monthIndex)}
                    >
                      <span className={styles["month-cell__label"]}>{cell.label}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <Divider appearance="brand" />
            <p className={styles["rte-datepicker-view-instruction"]} id="rte-datepicker-year-instruction">
              Sélectionner une année
            </p>

            <div
              className={concatClassNames(styles["rte-datepicker-year-grid"], "rte-datepicker-year-grid")}
              role="grid"
              aria-label="Années"
            >
              {buildDatepickerGridRows(yearCells, 3).map((row) => (
                <div className={styles["compact-row"]} role="row" key={row[0].year}>
                  {row.map((cell) => (
                    <button
                      type="button"
                      key={cell.year}
                      className={concatClassNames(styles["year-cell"], "year-cell")}
                      role="gridcell"
                      data-datepicker-active={activeDate?.getFullYear() === cell.year || null}
                      data-current={cell.isCurrent}
                      tabIndex={tabIndexForYearCell(cell.year)}
                      data-selected={cell.isSelected}
                      aria-selected={cell.isSelected}
                      disabled={cell.isDisabled}
                      onClick={() => handleOnClickYearCell(cell.year)}
                      onFocus={isYearMode ? () => handleYearCellFocus(cell.year) : undefined}
                    >
                      {cell.label}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}
        {hasActions && (
          <div className={styles["rte-datepicker-dropdown-actions"]}>
            <Button
              label={cancelText}
              size="s"
              hierarchy="transparent"
              onClick={onCancel}
              data-datepicker-tab={DATEPICKER_TAB_DATA.cancel}
            />
            <Button
              label={confirmText}
              size="s"
              hierarchy="transparent"
              onClick={handleOnClickValidate}
              data-datepicker-tab={DATEPICKER_TAB_DATA.confirm}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default DatePickerMenu;
