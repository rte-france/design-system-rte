import type { BaseInputProps } from "@design-system-rte/core/components/common/input/input.interface";

import Icon from "../../icon/Icon";
import IconButton from "../../iconButton/IconButton";

import styles from "./BaseInputPicker.module.scss";

export interface BaseInputPickerProps extends BaseInputProps<string> {
  onChange?: () => void;
  onClickReset?: React.MouseEventHandler<HTMLButtonElement>;
  icon?: string;
  isFocused?: boolean;
  pickerInputRef?: React.RefObject<HTMLInputElement> | ((element: HTMLInputElement) => void);
  pickerRef?: React.RefObject<HTMLDivElement>;
  openButtonRef?: React.RefObject<HTMLButtonElement>;
  onFocus?: () => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onMouseUp?: (event: React.MouseEvent<HTMLInputElement>) => void;
  onMouseDown?: () => void;
  onOpenPicker?: () => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  openButtonAriaLabel?: string;
  fixedWidth?: boolean;
  required?: boolean;
  isCompact?: boolean;
  placeholder?: string;
  showResetIcon?: boolean;
}

const BaseInputPicker = ({
  id,
  value,
  readOnly,
  icon = "clock",
  onChange,
  onFocus,
  onKeyDown,
  onMouseUp,
  onMouseDown,
  onOpenPicker,
  onClickReset,
  onBlur,
  isFocused,
  pickerInputRef,
  pickerRef,
  openButtonRef,
  ariaLabelledBy,
  ariaDescribedBy,
  isError,
  disabled,
  openButtonAriaLabel,
  fixedWidth = true,
  required,
  isCompact = false,
  placeholder,
  showResetIcon = false,
}: BaseInputPickerProps) => {
  const canInteractWithPicker = !disabled && !readOnly;
  const canBeFocused = canInteractWithPicker && isFocused;

  const shouldDisplayPlaceholder = placeholder && !(disabled || readOnly);

  const shouldDisplayResetIcon = showResetIcon && !!value && canInteractWithPicker;

  const handlePickerClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!event.defaultPrevented && event.target === event.currentTarget) {
      event.currentTarget.querySelector("input")?.focus();
    }
  };

  return (
    <>
      <div
        className={styles["rte-base-input-picker"]}
        ref={pickerRef}
        data-focused={canBeFocused ?? undefined}
        tabIndex={-1}
        onClick={canInteractWithPicker ? handlePickerClick : undefined}
        data-is-error={isError || undefined}
        data-is-disabled={disabled || undefined}
        data-is-read-only={readOnly || undefined}
        data-fixed-width={fixedWidth || undefined}
        data-is-compact={isCompact || undefined}
        onBlur={canInteractWithPicker ? onBlur : undefined}
        onFocus={canInteractWithPicker ? onFocus : undefined}
      >
        <input
          id={id}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          readOnly={readOnly}
          ref={pickerInputRef}
          className={styles["rte-base-input-picker-input"]}
          value={disabled ? "" : value}

          onKeyDown={canInteractWithPicker ? onKeyDown : undefined}
          onMouseUp={canInteractWithPicker ? onMouseUp : undefined}
          onMouseDown={canInteractWithPicker ? onMouseDown : undefined}

          onKeyUp={(e) => {
            e.preventDefault();
          }}
          disabled={disabled}
          onChange={onChange}
          aria-required={required || undefined}
          aria-invalid={isError || undefined}
          placeholder={shouldDisplayPlaceholder ? placeholder : undefined}
        />
        {shouldDisplayResetIcon && (
          <IconButton
            name="cancel"
            appearance="neutral"
            hierarchy="transparent"
            size="s"
            compactSpacing
            className={styles["rte-base-input-picker-reset"]}
            aria-label="Réinitialiser la valeur"
            onClick={onClickReset}
          />
        )}
        <button
          ref={openButtonRef}
          onClick={canInteractWithPicker ? onOpenPicker : undefined}
          className={styles["rte-base-input-picker-button"]}
          aria-label={openButtonAriaLabel ?? "Open picker"}
          disabled={disabled}
          tabIndex={canBeFocused ? 0 : -1}
          type="button"
        >
          <Icon
            name={icon}
            appearance="outlined"
            className={styles["rte-base-input-picker-icon"]}
            aria-hidden="true"
            data-is-focused={canBeFocused || undefined}
            data-is-error={isError || undefined}
            data-is-disabled={disabled || undefined}
          />
        </button>
      </div>
    </>
  );
};

export default BaseInputPicker;
