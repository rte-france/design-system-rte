import { generateId, logError } from "@design-system-rte/core";
import {
  labelSize,
  RADIO_BUTTON_DISABLED_AND_ERROR,
  RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR,
  RADIO_BUTTON_READ_ONLY_AND_ERROR,
} from "@design-system-rte/core/components/radio-button/radio-button.constants";
import { RadioButtonProps as CoreRadioButtonProps } from "@design-system-rte/core/components/radio-button/radio-button.interface";
import { getRadioButtonAccessibleName } from "@design-system-rte/core/components/radio-button/radio-button.utils";
import React, { forwardRef, useState } from "react";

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
      isDisabled = false,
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

    const [descriptionTextId] = useState(generateId);
    const [errorTextId] = useState(generateId);
    const visibleErrorText = isError || error ? errorText : undefined;
    const describedBy = [ariaDescribedBy, descriptionText && descriptionTextId, visibleErrorText && errorTextId]
      .filter(Boolean)
      .join(" ");

    const computedIsDisabled = isDisabled || disabled;

    if (computedIsDisabled && computedIsError) {
      logError("Radio button", RADIO_BUTTON_DISABLED_AND_ERROR);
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
      if (computedIsDisabled || computedIsReadOnly) {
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
          data-disabled={computedIsDisabled}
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
            disabled={computedIsDisabled}
            data-error={computedIsError}
            data-read-only={computedIsReadOnly}
            onChange={handleOnChange}
            checked={isChecked}
            aria-label={accessibleLabel ?? undefined}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={describedBy || undefined}
            {...props}
          />
          <div
            className={style["radioButtonBackground"]}
            data-disabled={computedIsDisabled}
            data-error={computedIsError}
            data-read-only={computedIsReadOnly}
          >
            <div className={style["radioButtonOuter"]}></div>
            <div className={style["radioButtonInner"]}></div>
          </div>
          {(computedLabelText || descriptionText || visibleErrorText) && (
            <div className={style["radioButtonText"]}>
              {computedLabelText && (
                <label
                  htmlFor={value}
                  className={concatClassNames(style["radioButtonLabel"], className)}
                  data-disabled={computedIsDisabled}
                  data-error={computedIsError}
                  data-read-only={computedIsReadOnly}
                >
                  {computedLabelText}
                </label>
              )}
              {descriptionText && (
                <AssistiveText
                  id={descriptionTextId}
                  appearance="description"
                  label={descriptionText}
                  isCompact
                  isDisabled={computedIsDisabled}
                />
              )}
              {visibleErrorText && (
                <AssistiveText id={errorTextId} appearance="error" label={visibleErrorText} isCompact />
              )}
            </div>
          )}
        </div>
      </>
    );
  },
);

export default RadioButton;
