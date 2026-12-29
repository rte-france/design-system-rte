import type { InputProps } from "../common/input/input.interface";

export type DatepickerCalendarType = "day" | "month" | "year";
export type DatepickerSelectionType = "date" | "year";

export type DatepickerDayNavAction = "prevYear" | "prevMonth" | "nextMonth" | "nextYear";

export type DatepickerCompactNavStep = "previous" | "next";

export type DatepickerDayCellType = "default" | "today" | "selected" | "prev/next" | "empty";

export interface DatepickerDayCell {
  readonly date: Date;
  readonly label: string;
  readonly cellType: DatepickerDayCellType;
  readonly isDisabled: boolean;
  readonly isCurrent: boolean;
}

export interface DatepickerMonthCell {
  readonly monthIndex: number;
  readonly label: string;
  readonly isDisabled: boolean;
  readonly isCurrent: boolean;
  readonly isSelected: boolean;
}

export interface DatepickerYearCell {
  readonly year: number;
  readonly label: string;
  readonly isDisabled: boolean;
  readonly isCurrent: boolean;
  readonly isSelected: boolean;
}

export interface NavigateViewDateParams {
  viewDate: Date;
  calendarType: DatepickerCalendarType;
  dayAction?: DatepickerDayNavAction;
  compactStep?: DatepickerCompactNavStep;
  selectionType?: DatepickerSelectionType;
}

export interface DatepickerDisabledConstraints {
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: readonly Date[];
}

export type DatepickerTextInputApplyResult =
  | {
      outcome: "committed";
      date: Date;
      monthAnchorDay: number;
      maskedValue: string;
    }
  | {
      outcome: "cleared";
      maskedValue: string;
    }
  | {
      outcome: "partial";
      maskedValue: string;
    };

export interface DatepickerProps extends DatepickerDisabledConstraints, InputProps<Date | null> {
  value?: Date | null;
  onChange?: (newDate: Date | null) => void;
  onValidate?: () => void;
  onCancel?: () => void;
  isError?: boolean;
  hasActions?: boolean;
  cancelText?: string;
  confirmText?: string;
  width?: string | number;
  hasTodayButton?: boolean;
  todayText?: string;
  isCompact?: boolean;
  placeholder?: string;
  isDisabled?: boolean;
  calendarType?: DatepickerSelectionType;
}
