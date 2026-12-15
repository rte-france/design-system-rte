export interface RadioButtonProps {
  /** @deprecated Use `labelText` instead */
  label?: string;
  labelText?: string;
  ariaLabel?: string;
  value: string;
  groupName: string;
  /** @deprecated Use `isDisabled` instead */
  disabled?: boolean;
  isDisabled?: boolean;
  /** @deprecated Use `isError` instead */
  error?: boolean;
  isError?: boolean;
  errorMessage?: string;
  /** @deprecated Use `isReadOnly` instead */
  readOnly?: boolean;
  isReadOnly?: boolean;
  isChecked?: boolean;
  errorText?: string;
  descriptionText?: string;
}
