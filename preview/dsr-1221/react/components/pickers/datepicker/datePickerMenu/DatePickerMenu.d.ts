import { DatepickerSelectionType } from '../../../../../../core';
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
declare const DatePickerMenu: ({ isOpen, currentValue, hasActions, cancelText, confirmText, updateFullDate, updateDisplayedDate, onValidate, onCancel, displayValue, minDate, maxDate, disabledDates, onChange, hasTodayButton, todayText, selectionType, }: DatePickerMenuProps) => import("react").JSX.Element;
export default DatePickerMenu;
