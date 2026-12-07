import { logError } from "@design-system-rte/core";
import {
  labelSize,
  RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR,
  RADIO_BUTTON_READ_ONLY_AND_ERROR,
} from "@design-system-rte/core/components/radio-button/radio-button.constants";
import { RadioButtonProps as CoreRadioButtonProps } from "@design-system-rte/core/components/radio-button/radio-button.interface";
import { getRadioButtonAccessibleName } from "@design-system-rte/core/components/radio-button/radio-button.utils";
import React, { forwardRef, useId } from "react";

import AssistiveText from "../assistivetext/AssistiveText";
import { concatClassNames } from "../utils";

import style from "./RadioButton.module.scss";

interface RadioButtonProps extends CoreRadioButtonProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, "value"> {}

const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
  (
    {
      label,
      labelText,
      groupName,
      disabled = false,
      error = false,
      isError = false,
      readOnly = false,
      isReadOnly = false,
      className = "",
      onChange,
      value,
      isChecked,
      ["aria-label"]: ariaLabel,
      ["aria-labelledby"]: ariaLabelledBy,
      ["aria-describedby"]: ariaDescribedBy,
      errorText,
      descriptionText,
      ...props
    },
    ref,
  ) => {
    const computedLabelText = labelText || label;
    const computedIsError = isError || error;
    const computedIsReadOnly = isReadOnly || readOnly;

    const accessibleLabel = getRadioButtonAccessibleName({ label: computedLabelText, ariaLabel });

    const computedAssistiveAppearance = errorText ? "error" : "description";
    const computedAssistiveLabel = errorText || descriptionText;
    const assistiveTextId = useId();

    if (disabled && computedIsError) {
      console.warn("RadioButton cannot be both disabled and in an error state. Please choose one state or the other.");
      return null;
    }

    if (!accessibleLabel && !ariaLabelledBy) {
      logError("Radio button", RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR);
      return null;
    }

    if (computedIsReadOnly && computedIsError) {
      logError("Radio button", RADIO_BUTTON_READ_ONLY_AND_ERROR);
      return null;
    }

    const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled || computedIsReadOnly) {
        return;
      }

      if (onChange) {
        onChange(event);
      }
    };

    return (
      <>
        <div
          className={style["rte-radioButtonContainer"]}
          data-disabled={disabled}
          data-read-only={computedIsReadOnly}
          data-error={computedIsError}
        >
          <input
            ref={ref}
            type="radio"
            id={value}
            value={value}
            size={labelSize}
            name={groupName}
            className={concatClassNames(style["radioButton"], className)}
            disabled={disabled}
            data-error={computedIsError}
            data-read-only={computedIsReadOnly}
            onChange={handleOnChange}
            checked={isChecked}
            aria-label={accessibleLabel ?? undefined}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={
              computedAssistiveLabel ? [ariaDescribedBy, assistiveTextId].filter(Boolean).join(" ") : ariaDescribedBy
            }
            {...props}
          />
          <div
            className={style["radioButtonBackground"]}
            data-disabled={disabled}
            data-error={computedIsError}
            data-read-only={computedIsReadOnly}
          >
            <div className={style["radioButtonOuter"]}></div>
            <div className={style["radioButtonInner"]}></div>
          </div>
          {(computedLabelText || computedAssistiveLabel) && (
            <div style={{ display: "flex", flexDirection: "column" }}>
              {computedLabelText && (
                <label
                  htmlFor={value}
                  className={concatClassNames(style["radioButtonLabel"], className)}
                  data-disabled={disabled}
                  data-error={computedIsError}
                  data-read-only={computedIsReadOnly}
                >
                  {computedLabelText}
                </label>
              )}
              {computedAssistiveLabel && (
                <AssistiveText
                  id={assistiveTextId}
                  appearance={computedAssistiveAppearance}
                  label={computedAssistiveLabel}
                  isCompact
                />
              )}
            </div>
          )}
        </div>
      </>
    );
  },
);

export default RadioButton;
