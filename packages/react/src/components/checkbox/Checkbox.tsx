import { CheckboxProps as CoreCheckboxProps } from "@design-system-rte/core/components/checkbox/checkbox.interface";
import { useEffect, useRef } from "react";

import Icon from "../icon/Icon";

import styles from "./Checkbox.module.scss";

interface CheckboxProps
  extends CoreCheckboxProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, "id" | "disabled" | "readOnly"> {}

const Checkbox = ({
  id,
  labelText,
  descriptionText,
  isDisabled = false,
  isError = false,
  errorText,
  isReadOnly = false,
  indeterminate,
  ...props
}: CheckboxProps) => {
  const showVisibleLabel = Boolean(labelText);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = !!indeterminate;
    }
  }, [indeterminate]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.code === "Space") {
      if (isReadOnly) {
        event.preventDefault();
      }
    }
  };

  return (
    <div
      className={styles["rte-checkbox-container"]}
      data-show-label={showVisibleLabel}
      data-disabled={isDisabled}
      data-read-only={isReadOnly}
      data-error={isError}
    >
      <input
        type="checkbox"
        id={id}
        className={styles["rte-checkbox"]}
        disabled={isDisabled}
        ref={inputRef}
        data-read-only={isReadOnly}
        data-error={isError}
        onKeyDown={handleKeyDown}
        {...props}
      />
      <div
        className={styles["rte-checkbox-background"]}
        data-disabled={isDisabled}
        data-read-only={isReadOnly}
        data-error={isError}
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
        <div className={styles["rte-checkbox-text-container"]} data-disabled={isDisabled}>
          <label htmlFor={id}>{labelText}</label>
          {descriptionText && <p className={styles["rte-checkbox-description"]}>{descriptionText}</p>}
          {isError && errorText && <p className={styles["rte-checkbox-error"]}>{errorText}</p>}
        </div>
      )}
    </div>
  );
};

export default Checkbox;
