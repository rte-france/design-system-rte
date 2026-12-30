export type LabelPosition = "top" | "side";
export type RightIconAction = "clean" | "visibilityOn" | "visibilityOff";
export type RightIconName = "cancel" | "visibility-show" | "visibility-hide";
export type AssistiveAppearance = "description" | "error" | "success" | "link";

export interface BaseTextInputProps {
  id: string;
  label?: string;
  labelPosition?: LabelPosition;
  showCounter?: boolean;
  value?: string;
  defaultValue?: string;
  leftIcon?: string;
  rightIconAction?: RightIconAction;
  rightIconSize?: import("../button/icon-button/icon-button.interface").IconButtonSize;
  showLabelRequirement?: boolean;
  assistiveAppearance?: AssistiveAppearance;
  showAssistiveIcon?: boolean;
  assistiveTextLabel?: string;
  error?: boolean;
  errorMessage?: string;
  compactSpacing?: boolean;
  placeholder?: string;
  highlighted?: boolean;
  onRightIconClick?: () => void;
}

export type TextInputProps = Omit<BaseTextInputProps, "highlighted">;
