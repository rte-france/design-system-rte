import {
  DATE_SEGMENT_MAX_VALUE,
  DATE_SEGMENTS_ORDER,
  DATEPICKER_YEAR_PLACEHOLDER,
  DatepickerDisabledConstraints,
  DatepickerSelectionType,
  DateSegmentEnum,
  DdMmYyyyDigitParts,
  getLastDayOfMonth,
  getNextSelectableDatepickerYear,
  formatYear,
  isDateDisabled,
  isYearDisabled,
  normalizeDate,
  parseYear,
} from "@design-system-rte/core";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  formatNumberToParseSegmentValue,
  getDecreasedValueWithBounds,
  getIncreasedValueWithBounds,
} from "../picker.utils";

const [DAY, MONTH, YEAR] = DATE_SEGMENTS_ORDER;

const placeholderDisplayValue = "jj / mm / aaaa";

const buildDisplayValue = (dateState: DdMmYyyyDigitParts, selectionType: DatepickerSelectionType = "date"): string => {
  if (selectionType === "year") {
    return dateState.yearDigits || DATEPICKER_YEAR_PLACEHOLDER;
  }
  const day = dateState.dayDigits || "jj";
  const month = dateState.monthDigits || "mm";
  const year = dateState.yearDigits || "aaaa";
  return `${day} / ${month} / ${year}`;
};

const buildDateState = (date: Date | null, selectionType: DatepickerSelectionType): DdMmYyyyDigitParts => ({
  dayDigits: date && selectionType === "date" ? formatNumberToParseSegmentValue(date.getDate(), DAY) : "",
  monthDigits: date && selectionType === "date" ? formatNumberToParseSegmentValue(date.getMonth() + 1, MONTH) : "",
  yearDigits: date
    ? selectionType === "year"
      ? formatYear(date)
      : formatNumberToParseSegmentValue(date.getFullYear(), YEAR)
    : "",
});

const buildInternalValue = (
  dateState: DdMmYyyyDigitParts,
  minDate?: Date,
  maxDate?: Date,
  disabledDates?: readonly Date[],
  selectionType: DatepickerSelectionType = "date",
): Date | null => {
  if (selectionType === "year") {
    const date = parseYear(dateState.yearDigits);
    return date && !isYearDisabled({ year: date.getFullYear(), minDate, maxDate, disabledDates }) ? date : null;
  }
  const day = dateState.dayDigits === "" || isNaN(Number(dateState.dayDigits)) ? null : Number(dateState.dayDigits);
  const month =
    dateState.monthDigits === "" || isNaN(Number(dateState.monthDigits)) ? null : Number(dateState.monthDigits);
  const year = dateState.yearDigits === "" || isNaN(Number(dateState.yearDigits)) ? null : Number(dateState.yearDigits);
  if (day === null || month === null || year === null) {
    return null;
  } else {
    const date = new Date();
    date.setFullYear(year, month - 1, day);
    const isValidConstructedDate =
      date.getDate() === day && date.getMonth() + 1 === month && date.getFullYear() === year;

    if (!isValidConstructedDate) {
      return null;
    }
    if (!isDateDisabled({ date, minDate, maxDate, disabledDates })) {
      return normalizeDate(date);
    } else {
      return null;
    }
  }
};

const buildDateFromState = (dateState: DdMmYyyyDigitParts): Date | null => {
  const day = dateState.dayDigits === "" || isNaN(Number(dateState.dayDigits)) ? null : Number(dateState.dayDigits);
  const month =
    dateState.monthDigits === "" || isNaN(Number(dateState.monthDigits)) ? null : Number(dateState.monthDigits);
  const year = dateState.yearDigits === "" || isNaN(Number(dateState.yearDigits)) ? null : Number(dateState.yearDigits);
  if (day === null || month === null || year === null) {
    return null;
  } else {
    const date = new Date();
    date.setFullYear(year, month - 1, day);
    const isValidConstructedDate =
      date.getDate() === day && date.getMonth() + 1 === month && date.getFullYear() === year;
    if (!isValidConstructedDate) {
      return null;
    }
    return date;
  }
};

const useDatePickerInternalValue = (
  value: Date | null,
  {
    minDate,
    maxDate,
    disabledDates,
    selectionType = "date",
  }: DatepickerDisabledConstraints & {
    selectionType?: DatepickerSelectionType;
  },
) => {
  const [dateState, setDateState] = useState<DdMmYyyyDigitParts>(() => buildDateState(value, selectionType));

  const [displayValue, setDisplayValue] = useState<string>(() =>
    selectionType === "year"
      ? buildDisplayValue(buildDateState(value, selectionType), selectionType)
      : placeholderDisplayValue,
  );
  const preservedYearDraft = useRef<string | undefined>(undefined);

  useEffect(() => {
    const retainedDraft = selectionType === "year" && value === null ? preservedYearDraft.current : undefined;
    preservedYearDraft.current = undefined;
    setDateState((prev) => {
      if (retainedDraft !== undefined && prev.yearDigits === retainedDraft) {
        return prev;
      }
      const nextDateState = buildDateState(value, selectionType);

      const isSame =
        prev.dayDigits === nextDateState.dayDigits &&
        prev.monthDigits === nextDateState.monthDigits &&
        prev.yearDigits === nextDateState.yearDigits;

      return isSame ? prev : nextDateState;
    });
  }, [value, selectionType]);

  const internalDate = useMemo(
    () => buildInternalValue(dateState, minDate, maxDate, disabledDates, selectionType),
    [dateState, minDate, maxDate, disabledDates, selectionType],
  );

  const updateDateSegment = (segment: DateSegmentEnum, val: string) => {
    setDateState((prev) => {
      const segmentName = segment === DAY ? "day" : segment === MONTH ? "month" : "year";
      const newValues = { ...prev, [`${segmentName}Digits`]: val };
      return newValues;
    });
  };

  const modifyActiveSegmentValue = (segment: DateSegmentEnum, direction: "increase" | "decrease") => {
    if (selectionType === "year") {
      const year = parseYear(dateState.yearDigits)?.getFullYear() ?? null;
      const next = getNextSelectableDatepickerYear(year, direction === "increase" ? 1 : -1, {
        minDate,
        maxDate,
        disabledDates,
      });
      if (next) {
        updateDateSegment(YEAR, formatYear(next));
      }
      return;
    }
    const max = getMaxDayForSegment(segment);
    const segmentName = segment === DAY ? "day" : segment === MONTH ? "month" : "year";
    const initialValue = getInitialSegmentValue(segment);
    const modifiedValue =
      direction === "increase"
        ? getIncreasedValueWithBounds(initialValue, max)
        : getDecreasedValueWithBounds(initialValue, max);
    const formattedModifiedValue = formatNumberToParseSegmentValue(modifiedValue, segment);

    const newPotentialDateState = {
      ...dateState,
      [`${segmentName}Digits`]: formattedModifiedValue,
    } as DdMmYyyyDigitParts;
    const newPotentialDate = buildDateFromState(newPotentialDateState);
    if (!newPotentialDate) {
      updateDateSegment(segment, formattedModifiedValue);
      setDisplayValue(buildDisplayValue(newPotentialDateState));
    } else {
      if (!isDateDisabled({ date: newPotentialDate, minDate, maxDate, disabledDates })) {
        setDateState(newPotentialDateState);
      }
    }
  };

  const increaseActiveSegmentValue = (segment: DateSegmentEnum) => {
    modifyActiveSegmentValue(segment, "increase");
  };

  const decreaseActiveSegmentValue = (segment: DateSegmentEnum) => {
    modifyActiveSegmentValue(segment, "decrease");
  };

  const resetActiveSegmentValue = (segment: DateSegmentEnum) => {
    const segmentName = segment === DAY ? "day" : segment === MONTH ? "month" : "year";
    const newDateState = {
      ...dateState,
      [`${segmentName}Digits`]: "",
    } as DdMmYyyyDigitParts;
    setDateState(newDateState);
  };

  const updateFullDate = useCallback(
    (date: Date | null, retainedYearDigits?: string) => {
      // Keep rejected text when the consumer reflects the null emitted for this draft.
      preservedYearDraft.current = retainedYearDigits;
      if (retainedYearDigits !== undefined) {
        setDateState((prev) => ({ ...prev }));
        return;
      }
      if (date) {
        const nextDateState = buildDateState(date, selectionType);

        setDateState((prev) => {
          const isSameDateState =
            prev.dayDigits === nextDateState.dayDigits &&
            prev.monthDigits === nextDateState.monthDigits &&
            prev.yearDigits === nextDateState.yearDigits;

          return isSameDateState ? prev : nextDateState;
        });
      } else {
        setDateState((prev) => {
          const isAlreadyEmpty = prev.dayDigits === "" && prev.monthDigits === "" && prev.yearDigits === "";
          if (isAlreadyEmpty) {
            return prev;
          }
          return {
            dayDigits: "",
            monthDigits: "",
            yearDigits: "",
          };
        });
      }
    },
    [selectionType],
  );

  const updateDisplayedDate = (date: Date | null) => {
    setDisplayValue(buildDisplayValue(buildDateState(date, selectionType), selectionType));
  };

  const getMaxDayForSegment = (segment: DateSegmentEnum): number => {
    if (segment === YEAR) {
      return DATE_SEGMENT_MAX_VALUE[DateSegmentEnum.YEAR];
    } else {
      const yearNum = Number.parseInt(dateState.yearDigits, 10);
      const monthNum = Number.parseInt(dateState.monthDigits, 10);
      const lastDayOfMonth = getLastDayOfMonth(yearNum, monthNum - 1);

      if (!Number.isNaN(monthNum) && monthNum >= 1 && monthNum <= 12 && !Number.isNaN(yearNum)) {
        return Math.max(1, Math.min(lastDayOfMonth, DATE_SEGMENT_MAX_VALUE[segment]));
      }
    }
    return 31;
  };

  const getInitialSegmentValue = (segment: DateSegmentEnum): number => {
    const currentSegmentValue = displayValue.split("/")[DATE_SEGMENTS_ORDER.indexOf(segment)];
    if (segment === YEAR && dateState.yearDigits.length === 0) {
      return new Date().getFullYear();
    } else {
      return Number(currentSegmentValue);
    }
  };

  useEffect(() => {
    const newDisplayValue = buildDisplayValue(dateState, selectionType);
    setDisplayValue(newDisplayValue);
  }, [dateState, selectionType]);

  return {
    dateState,
    internalValue: internalDate,
    increaseActiveSegmentValue,
    decreaseActiveSegmentValue,
    resetActiveSegmentValue,
    updateDateSegment,
    updateFullDate,
    displayValue,
    updateDisplayedDate,
  };
};

export default useDatePickerInternalValue;
