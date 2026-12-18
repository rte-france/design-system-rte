import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
  BACKSPACE_KEY,
  DATEPICKER_DEFAULT_PLACEHOLDER,
  DATE_SEGMENT_MAX_FIRST_DIGIT,
  DATE_SEGMENT_MAX_VALUE,
  DATE_SEGMENTS_ORDER,
  DateSegmentEnum,
  DdMmYyyyDigitParts,
  DELETE_KEY,
  generateId,
  getDatepickerCalendarButtonAriaLabel,
  waitForNextFrame,
} from "@design-system-rte/core";
import { DatepickerProps as CoreDatePickerProps } from "@design-system-rte/core/components/datepicker/datepicker.interface";
import { forwardRef, useCallback, useEffect, useRef, useState } from "react";

import useGetOverlayLayerLevel from "../../../hooks/useGetOverlayLayerLevel";
import AssistiveText from "../../assistivetext/AssistiveText";
import Dropdown from "../../dropdown/Dropdown";
import Label from "../../label/Label";
import BaseInputPicker from "../baseInputPicker/BaseInputPicker";
import useDatePickerInternalValue from "../hooks/useDatePickerInternalValue";
import { useNavigateBetweenDateSegment } from "../hooks/useNavigateBetweenDateSegment";
import { areSameDate, computeDateSegmentRanges, formatNumberToParseSegmentValue } from "../picker.utils";

import styles from "./DatePicker.module.scss";
import DatePickerMenu from "./datePickerMenu/DatePickerMenu";

const numberRegex = /^\d*$/;

const isDateStateEmpty = (dateState: DdMmYyyyDigitParts): boolean => {
  return dateState.dayDigits === "" && dateState.monthDigits === "" && dateState.yearDigits === "";
};

interface DatepickerProps
  extends
    Omit<CoreDatePickerProps, "labelId">,
    Omit<React.HTMLAttributes<HTMLDivElement>, "id" | "onChange" | "defaultValue"> {}

const [DAY, MONTH, YEAR] = DATE_SEGMENTS_ORDER;

const DatePicker = forwardRef<HTMLDivElement, DatepickerProps>(
  (
    {
      id,
      label,
      required = false,
      showLabelRequirement = false,
      disabled = false,
      value,
      defaultValue,
      readonly = false,
      onChange,
      hasActions = true,
      cancelText = "Annuler",
      confirmText = "Confirmer",
      onCancel,
      onValidate,
      minDate,
      maxDate,
      disabledDates,
      isError,
      assistiveTextLabel,
      errorMessage,
      assistiveAppearance = "description",
      showAssistiveIcon = false,
      assistiveTextLink,
      width = "248px",
      hasTodayButton = false,
      todayText = "Aujourd'hui",
      isCompact = false,
      placeholder = DATEPICKER_DEFAULT_PLACEHOLDER,
      showResetIcon = false,
    }: DatepickerProps,
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const computedId = id ?? `datepicker-${generateId()}`;

    const computedAssistiveTextLabel = isError ? errorMessage || assistiveTextLabel : assistiveTextLabel;
    const shouldDisplayAssistiveText = computedAssistiveTextLabel && !isDropdownOpen;
    const assistiveTextId = `${computedId}-assistive-text`;

    const isControlled = value !== undefined;
    const initialValueRef = useRef<Date | null>(value ?? defaultValue ?? null);
    const currentValue = isControlled ? (value ?? null) : initialValueRef.current;

    const sanitizedCancelText = cancelText.trim().length > 0 ? cancelText : "Annuler";
    const sanitizedConfirmText = confirmText.trim().length > 0 ? confirmText : "Confirmer";

    const {
      increaseActiveSegmentValue,
      decreaseActiveSegmentValue,
      resetActiveSegmentValue,
      updateDateSegment,
      updateFullDate,
      internalValue,
      displayValue,
      dateState,
      updateDisplayedDate,
    } = useDatePickerInternalValue(disabled ? null : currentValue, {
      minDate,
      maxDate,
      disabledDates,
    });

    const { moveToNextSegment, moveToPreviousSegment, setActiveDateSegment, activeDateSegment } =
      useNavigateBetweenDateSegment();

    const onChangeRef = useRef(onChange);
    const lastEmittedValueRef = useRef<Date | null>(currentValue ?? null);

    useEffect(() => {
      onChangeRef.current = onChange;
    }, [onChange]);

    useEffect(() => {
      if (!disabled) {
        lastEmittedValueRef.current = currentValue ?? null;
      }
    }, [currentValue, disabled]);

    useEffect(() => {
      if (disabled) {
        initialValueRef.current = null;
        setIsFocused(false);
        setIsDropdownOpen(false);
        updateFullDate(null);
        if (lastEmittedValueRef.current !== null || !isDateStateEmpty(dateState)) {
          lastEmittedValueRef.current = null;
          onChangeRef.current?.(null);
        }
        return;
      }

      if (internalValue === null && !isDateStateEmpty(dateState)) {
        onChangeRef.current?.(internalValue);
        return;
      }

      if (areSameDate(lastEmittedValueRef.current, internalValue)) {
        return;
      }

      lastEmittedValueRef.current = internalValue;
      onChangeRef.current?.(internalValue);
    }, [internalValue, dateState, disabled, updateFullDate]);

    const dateInputRef = useRef<HTMLInputElement>(null);
    const pickerRef = useRef<HTMLDivElement>(null);
    const calendarButtonRef = useRef<HTMLButtonElement>(null);
    const overlayLayerLevel = useGetOverlayLayerLevel(dateInputRef.current);

    const handleOnFocus = () => {
      focusDatePicker();
      selectActiveSegment(activeDateSegment);
    };

    const handleOnBlur = (event: React.FocusEvent<HTMLInputElement>) => {
      if ((event.relatedTarget && pickerRef.current?.contains(event.relatedTarget as Node)) || isDropdownOpen) {
        return;
      }
      setIsFocused(false);
    };

    const handleOnClose = (restoreFocus = false) => {
      setIsFocused(restoreFocus);
      setIsDropdownOpen(false);
      if (restoreFocus) {
        calendarButtonRef.current?.focus({ preventScroll: true });
      }
    };

    const focusDatePicker = () => {
      if (!disabled) {
        setIsFocused(true);
      }
    };

    const handleOpenDatePicker = () => {
      if (!disabled) {
        setIsDropdownOpen(true);
      }
    };

    const handleOnKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      const key = e.key;

      e.stopPropagation();
      selectActiveSegment(activeDateSegment);
      if ([ARROW_UP_KEY, ARROW_DOWN_KEY, ARROW_LEFT_KEY, ARROW_RIGHT_KEY, BACKSPACE_KEY, DELETE_KEY].includes(key)) {
        e.preventDefault();
        handleFunctionKey(key);
      } else if (numberRegex.test(key)) {
        e.preventDefault();
        handleDigitInput(key);
      } else {
        return;
      }
    };

    const handleFunctionKey = (key: string) => {
      if (key === ARROW_RIGHT_KEY) {
        moveToNextSegment();
      } else if (key === ARROW_LEFT_KEY) {
        moveToPreviousSegment();
      } else {
        if (key === ARROW_UP_KEY) {
          increaseActiveSegmentValue(activeDateSegment);
        } else if (key === ARROW_DOWN_KEY) {
          decreaseActiveSegmentValue(activeDateSegment);
        } else {
          resetActiveSegmentValue(activeDateSegment);
        }
      }
    };

    const handleDigitInput = (key: string) => {
      const segmentName = activeDateSegment === DAY ? "day" : activeDateSegment === MONTH ? "month" : "year";
      const currentSegmentValue = dateState[`${segmentName}Digits`];

      if (activeDateSegment === YEAR && currentSegmentValue.length >= 4) {
        handleYearSegmentInput(currentSegmentValue, key);
      } else {
        handleDayAndMonthSegmentInput(currentSegmentValue, key);
      }
    };

    const handleYearSegmentInput = (currentSegmentValue: string, key: string) => {
      const numberOfLeadingZeros = Array.from(currentSegmentValue).findIndex((digit) => digit !== "0");
      if (numberOfLeadingZeros === 0) {
        const newVal = formatNumberToParseSegmentValue(Number(key), activeDateSegment);
        updateDateSegment(activeDateSegment, newVal);
      } else {
        const newValue = currentSegmentValue.slice(numberOfLeadingZeros) + key;
        const clamped = formatNumberToParseSegmentValue(
          Math.min(Number(newValue), DATE_SEGMENT_MAX_VALUE[activeDateSegment]),
          activeDateSegment,
        );
        updateDateSegment(activeDateSegment, clamped);
      }
    };

    const handleDayAndMonthSegmentInput = (currentSegmentValue: string, key: string) => {
      if (currentSegmentValue.length >= 2) {
        if (currentSegmentValue[0] === "0") {
          const newValue = Number(currentSegmentValue[1] + key);
          const newVal = formatNumberToParseSegmentValue(
            Math.min(newValue, DATE_SEGMENT_MAX_VALUE[activeDateSegment]),
            activeDateSegment,
          );
          updateDateSegment(activeDateSegment, newVal);
          moveToNextSegment();
        } else {
          const newVal = formatNumberToParseSegmentValue(Number(key), activeDateSegment);
          updateDateSegment(activeDateSegment, newVal);
        }
      } else {
        const next = `${currentSegmentValue}${key}`;
        const maxFirstDigit = DATE_SEGMENT_MAX_FIRST_DIGIT[activeDateSegment];

        if (currentSegmentValue.length === 0 && Number(key) > maxFirstDigit) {
          const newVal = formatNumberToParseSegmentValue(Number(key), activeDateSegment);
          updateDateSegment(activeDateSegment, newVal);
        } else if (next.length === 2) {
          const clamped = formatNumberToParseSegmentValue(
            Math.min(Number(next), DATE_SEGMENT_MAX_VALUE[activeDateSegment]),
            activeDateSegment,
          );
          updateDateSegment(activeDateSegment, clamped);
        } else {
          const newVal = formatNumberToParseSegmentValue(Number(key), activeDateSegment);
          updateDateSegment(activeDateSegment, newVal);
        }
      }
    };

    const handleOnMouseUp = () => {
      if (isDropdownOpen) {
        setIsDropdownOpen(false);
      }
      const currentCursorPosition = dateInputRef.current?.selectionStart ?? 0;
      const ranges = computeDateSegmentRanges();
      const endIndex = 1;
      if (currentCursorPosition <= ranges[DAY][endIndex] + 1) {
        selectActiveSegment(DAY);
      } else if (currentCursorPosition <= ranges[MONTH][endIndex] + 1) {
        selectActiveSegment(MONTH);
      } else {
        selectActiveSegment(YEAR);
      }
    };

    const selectActiveSegment = useCallback(
      (segment: DateSegmentEnum) => {
        setActiveDateSegment(segment);
        const dividerLength = 3;
        const rangeStart =
          segment === DAY ? 0 : segment === MONTH ? 0 + 2 + dividerLength : 0 + 2 * (2 + dividerLength);
        const rangeEnd = segment === YEAR ? rangeStart + 4 : rangeStart + 2;
        waitForNextFrame(() => {
          dateInputRef.current?.setSelectionRange(rangeStart, rangeEnd);
        });
      },
      [setActiveDateSegment],
    );

    const handleOnCancel = () => {
      onCancel?.();
      handleOnClose(true);
    };

    const handleOnValidate = () => {
      onValidate?.();
      handleOnClose(true);
    };

    const handleOnClickReset = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      initialValueRef.current = null;
      lastEmittedValueRef.current = null;
      updateFullDate(null);
      updateDisplayedDate(null);
      setActiveDateSegment(DAY);
      onChangeRef.current?.(null);
      handleOnClose(true);
    };

    useEffect(() => {
      selectActiveSegment(activeDateSegment);
    }, [activeDateSegment, selectActiveSegment]);

    const isEmpty = isDateStateEmpty(dateState) && !/\d/.test(displayValue);
    const shouldDisplayPlaceholder = !!placeholder && !disabled && !readonly && isEmpty;

    return (
      <div className={styles["rte-date-picker"]} style={{ minWidth: "248px", width }} ref={ref}>
        <Label htmlFor={computedId} label={label} required={required} showLabelRequirement={showLabelRequirement} />
        <Dropdown
          key={disabled ? "disabled" : "enabled"}
          style={{ width: pickerRef.current?.offsetWidth }}
          isList={false}
          isOpen={isDropdownOpen && !disabled}
          onClose={handleOnClose}
          offset={8}
          overlayLevel={overlayLayerLevel}
          trigger={
            <BaseInputPicker
              id={computedId}
              ariaDescribedBy={shouldDisplayAssistiveText ? assistiveTextId : undefined}
              icon="calendar-month"
              onFocus={handleOnFocus}
              onBlur={handleOnBlur}
              isFocused={isFocused}
              pickerInputRef={dateInputRef}
              onOpenPicker={handleOpenDatePicker}
              value={isEmpty || disabled ? "" : displayValue}
              placeholder={shouldDisplayPlaceholder ? placeholder : undefined}
              onKeyDown={handleOnKeyDown}
              onMouseUp={handleOnMouseUp}
              onChange={() => {}}
              fixedWidth={false}
              pickerRef={pickerRef}
              openButtonRef={calendarButtonRef}
              openButtonAriaLabel={getDatepickerCalendarButtonAriaLabel(internalValue)}
              isError={isError}
              disabled={disabled}
              readOnly={readonly}
              required={required}
              isCompact={isCompact}
              onClickReset={handleOnClickReset}
              showResetIcon={showResetIcon}
            />
          }
          position="bottom"
        >
          {!disabled && (
            <DatePickerMenu
              isOpen={isDropdownOpen}
              currentValue={internalValue}
              hasActions={hasActions}
              cancelText={sanitizedCancelText}
              confirmText={sanitizedConfirmText}
              onValidate={handleOnValidate}
              onCancel={handleOnCancel}
              updateDisplayedDate={updateDisplayedDate}
              updateFullDate={updateFullDate}
              displayValue={displayValue}
              minDate={minDate}
              maxDate={maxDate}
              disabledDates={disabledDates}
              hasTodayButton={hasTodayButton}
              todayText={todayText}
            />
          )}
        </Dropdown>
        {shouldDisplayAssistiveText && (
          <AssistiveText
            id={assistiveTextId}
            label={computedAssistiveTextLabel}
            appearance={isError ? "error" : assistiveAppearance}
            showIcon={showAssistiveIcon}
            href={assistiveTextLink}
          />
        )}
      </div>
    );
  },
);

export default DatePicker;
