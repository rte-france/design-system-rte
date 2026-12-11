import {
  BaseTextInputProps as CoreTextInputProps,
  RightIconAction,
  RightIconName,
} from "@design-system-rte/core/components/text-input/text-input.interface";
import {
  ChangeEvent,
  CSSProperties,
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import AssistiveText from "../../assistivetext/AssistiveText";
import Icon from "../../icon/Icon";
import IconButton from "../../iconButton/IconButton";
import Label from "../../label/Label";

import styles from "./BaseTextInput.module.scss";

interface BaseTextInputProps
  extends
    CoreTextInputProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "onChange" | "value" | "defaultValue" | "placeholder"> {
  onChange?: (value: string) => void;
  rightSlot?: ReactNode;
  inputStyle?: CSSProperties;
  highlighted?: boolean;
  onEnterKeyDown?: (value: string) => void;
}

const BaseTextInput = forwardRef<HTMLInputElement, BaseTextInputProps>(
  (
    {
      id,
      label,
      labelPosition = "top",
      required = false,
      showCounter,
      value,
      leftIcon,
      rightIconAction,
      showLabelRequirement = false,
      assistiveAppearance = "description",
      showAssistiveIcon = false,
      assistiveTextLabel = "",
      errorMessage,
      error = false,
      maxLength,
      disabled,
      readOnly,
      width,
      onChange,
      onRightIconClick,
      compactSpacing,
      placeholder,
      rightSlot,
      highlighted,
      onEnterKeyDown,
      ...props
    }: BaseTextInputProps,
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement | null>(null);

    const getRightIconName = (rightIconActionType: RightIconAction): RightIconName => {
      if (["visibilityOn", "visibilityOff"].includes(rightIconActionType)) {
        return isHiddenInput ? "visibility-show" : "visibility-hide";
      } else if (rightIconActionType === "clean") {
        return "cancel";
      }
      return "" as RightIconName;
    };

    const getRightIconAriaLabel = (rightIconActionType: RightIconAction): string => {
      if (["visibilityOn", "visibilityOff"].includes(rightIconActionType)) {
        return isHiddenInput ? "show text" : "hide text";
      } else if (rightIconActionType === "clean") {
        return "clear";
      }
      return "";
    };

    const [inputValue, setInputValue] = useState(value ?? "");
    const [characterCount, setCharacterCount] = useState(inputValue.length);
    const [isHiddenInput, setIsHiddenInput] = useState(rightIconAction === "visibilityOn");

    useEffect(() => {
      if (value !== undefined) {
        setInputValue(value);
        setCharacterCount(value.length);
      }
    }, [value]);

    useEffect(() => {
      setIsHiddenInput(rightIconAction === "visibilityOn");
    }, [rightIconAction]);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;
      setInputValue(newValue);
      setCharacterCount(newValue.length);
      if (onChange) {
        onChange(newValue);
      }
    };

    const triggerRightIconAction = () => {
      if (rightIconAction === "clean") {
        setInputValue("");
        setCharacterCount(0);
        if (onChange) {
          onChange("");
        }
      }
      if (rightIconAction && ["visibilityOn", "visibilityOff"].includes(rightIconAction)) {
        toggleInputVisibility();
      }
    };

    const onRightIconClickHandler = () => {
      if (onRightIconClick) {
        onRightIconClick();
      }
      triggerRightIconAction();
    };

    const toggleInputVisibility = () => {
      setIsHiddenInput(!isHiddenInput);
    };

    const computedLeftIcon = error ? "error" : leftIcon;

    const displayCounter = showCounter && typeof maxLength === "number";
    const rightIconName = rightIconAction ? getRightIconName(rightIconAction) : undefined;
    const rightIconAriaLabel = rightIconAction ? getRightIconAriaLabel(rightIconAction) : undefined;
    const assistiveTextId = `${id}-assistive-text`;
    const computedAssistiveTextLabel = error ? errorMessage || assistiveTextLabel : assistiveTextLabel;
    const describedBy = computedAssistiveTextLabel ? assistiveTextId : undefined;

    const shouldShowRightIcon = () => {
      if (readOnly || disabled) {
        return false;
      }
      if (rightIconAction === "clean") {
        return !!inputValue?.length;
      }
      return !!rightIconAction;
    };

    const handleOnKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter" && onEnterKeyDown) {
        onEnterKeyDown(inputValue);
      }
    };

    const handleOnClickInputBar = (event: React.MouseEvent<HTMLDivElement>) => {
      const { target, currentTarget } = event;
      if (disabled || event.defaultPrevented || !(target instanceof Element)) {
        return;
      }

      const interactiveTarget = target.closest("input, button");
      if (!interactiveTarget || !currentTarget.contains(interactiveTarget)) {
        inputRef.current?.focus();
      }
    };

    return (
      <div
        className={styles["container"]}
        data-label-position={labelPosition}
        data-disabled={disabled}
        data-error={error}
        style={{ width }}
      >
        {label && (
          <div className={styles["text"]}>
            <Label id={id} label={label} required={required} showLabelRequirement={showLabelRequirement} />
            {displayCounter && labelPosition === "top" && (
              <p className={styles["inputCounter"]} data-testid="input-counter">
                {" "}
                {characterCount}/{maxLength}
              </p>
            )}
          </div>
        )}
        <div className={styles["inputContainer"]}>
          <div
            className={styles["input"]}
            data-label-position={labelPosition}
            data-disabled={disabled}
            data-read-only={readOnly}
          >
            <div
              className={styles["inputBar"]}
              data-compact-spacing={compactSpacing}
              data-disabled={disabled}
              data-read-only={readOnly}
              data-error={error}
              data-highlighted={highlighted}
              onClick={handleOnClickInputBar}
            >
              {computedLeftIcon && (
                <Icon
                  name={computedLeftIcon}
                  appearance="outlined"
                  className={styles["leftIcon"]}
                  aria-hidden="true"
                  data-testid={`left-icon ${computedLeftIcon}`}
                />
              )}
              <input
                id={id}
                ref={(node) => {
                  inputRef.current = node;
                  if (typeof ref === "function") {
                    ref(node);
                  } else if (ref) {
                    ref.current = node;
                  }
                }}
                type={isHiddenInput ? "password" : "text"}
                className={styles["inputField"]}
                maxLength={maxLength}
                onChange={handleChange}
                disabled={disabled}
                readOnly={readOnly}
                value={disabled ? "" : inputValue}
                placeholder={placeholder}
                onKeyDown={handleOnKeyDown}
                aria-describedby={describedBy}
                data-with-right-icon={shouldShowRightIcon() && rightIconName ? true : undefined}
                data-with-left-icon={computedLeftIcon ? true : undefined}
                {...props}
              />

              {shouldShowRightIcon() && rightIconName && (
                <IconButton
                  name={rightIconName}
                  iconAppearance="outlined"
                  appearance="neutral"
                  hierarchy="transparent"
                  size="s"
                  compactSpacing={true}
                  className={styles["rightIcon"]}
                  aria-label={rightIconAriaLabel}
                  disabled={disabled}
                  onClick={onRightIconClickHandler}
                  data-testid="right-icon"
                />
              )}
            </div>
            {rightSlot && <div className={styles["rightSlot"]}>{rightSlot}</div>}
          </div>
          {computedAssistiveTextLabel && (
            <AssistiveText
              id={assistiveTextId}
              label={computedAssistiveTextLabel}
              appearance={error ? "error" : assistiveAppearance}
              showIcon={showAssistiveIcon}
            />
          )}
        </div>
        {displayCounter && labelPosition == "side" && (
          <p className={styles["inputCounter"]} data-testid="input-counter">
            {" "}
            {characterCount}/{maxLength}{" "}
          </p>
        )}
      </div>
    );
  },
);

export default BaseTextInput;
