import { CheckboxProps as CoreCheckboxProps } from "@design-system-rte/core/components/checkbox/checkbox.interface";
import { useEffect, useRef } from "react";

import Icon from "../icon/Icon";

import styles from "./Checkbox.module.scss";

interface CheckboxProps
  extends CoreCheckboxProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, "id" | "disabled" | "readOnly"> {}

const Checkbox = ({
  id,
  labelText,
  label,
  showLabel = true,
  descriptionText,
  description,
  isDisabled,
  disabled,
  isError,
  error,
  errorText,
  errorMessage,
  isReadOnly,
  readOnly,
  indeterminate,
  ...props
}: CheckboxProps) => {
  const effectiveLabelText = labelText ?? label ?? "";
  const effectiveDescriptionText = descriptionText ?? description ?? "";
  const effectiveErrorText = errorText ?? errorMessage ?? "";
  const effectiveIsDisabled = Boolean(isDisabled ?? disabled);
  const effectiveIsReadOnly = Boolean(isReadOnly ?? readOnly);
  const showVisibleLabel = Boolean(effectiveLabelText) && showLabel;
  const effectiveIsError = Boolean(isError ?? error);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = !!indeterminate;
    }
  }, [indeterminate]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.code === "Space") {
      if (effectiveIsReadOnly) {
        event.preventDefault();
      }
    }
  };

  return (
    <div
      className={styles["rte-checkbox-container"]}
      data-show-label={showVisibleLabel}
      data-disabled={effectiveIsDisabled}
      data-read-only={effectiveIsReadOnly}
      data-error={effectiveIsError}
    >
      <input
        type="checkbox"
        id={id}
        className={styles["rte-checkbox"]}
        disabled={effectiveIsDisabled}
        ref={inputRef}
        data-read-only={effectiveIsReadOnly}
        data-error={effectiveIsError}
        onKeyDown={handleKeyDown}
        {...props}
      />
      <div
        className={styles["rte-checkbox-background"]}
        data-disabled={effectiveIsDisabled}
        data-read-only={effectiveIsReadOnly}
        data-error={effectiveIsError}
      >
        <div className={styles["rte-checkbox-outer"]}></div>
        <div className={styles["rte-checkbox-inner"]}></div>
        <div className={`${styles["rte-checkbox-icon-selected"]} ${styles["rte-checkbox-icons"]}`}>
          <Icon name="check-small" size={16} />
        </div>
        <div className={`${styles["rte-checkbox-icon-indeterminated"]} ${styles["rte-checkbox-icons"]}`}>
          <Icon name="check-indeterminate" size={16} />
        </div>
      </div>
      {showVisibleLabel && (
        <div className={styles["rte-checkbox-text-container"]} data-disabled={effectiveIsDisabled}>
          <label htmlFor={id}>{effectiveLabelText}</label>
          {effectiveDescriptionText && <p className={styles["rte-checkbox-description"]}>{effectiveDescriptionText}</p>}
          {effectiveIsError && effectiveErrorText && (
            <p className={styles["rte-checkbox-error"]}>{effectiveErrorText}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Checkbox;
