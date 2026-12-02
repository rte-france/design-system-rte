import { InputProps } from "../common/input/input.interface";

export type OptionToDisplay = "first-selected" | "last-selected" | "highest-selected";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> extends InputProps<T | T[]> {
  onClear?: () => void;
  options?: SelectOption<T>[];
  showResetButton?: boolean;
  width?: number;
  multiple?: boolean;
  withSelectAll?: boolean;
  optionToDisplay?: OptionToDisplay;
  compactSpacing?: boolean;
  placeholder?: string;
  variant?: "default" | "visibly-selected";
  maxHeight?: number | string;
}
