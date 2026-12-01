export interface CheckboxProps {
  id: string;
  labelText?: string;
  /** @deprecated Use `labelText` instead. */
  label?: string;
  /** @deprecated Element display should be controlled by `labelText` instead. */
  showLabel?: boolean;
  descriptionText?: string;
  /** @deprecated Use `descriptionText` instead. */
  description?: string;
  isError?: boolean;
  /** @deprecated Use `isError` instead. */
  error?: boolean;
  errorText?: string;
  /** @deprecated Use `errorText` instead. */
  errorMessage?: string;
  isReadOnly?: boolean;
  /** @deprecated Use `isReadOnly` instead. */
  readOnly?: boolean;
  isDisabled?: boolean;
  /** @deprecated Use `isDisabled` instead. */
  disabled?: boolean;
  indeterminate?: boolean;
}
