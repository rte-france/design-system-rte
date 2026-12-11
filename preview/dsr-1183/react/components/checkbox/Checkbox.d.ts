import { CheckboxProps as CoreCheckboxProps } from '../../../../core/components/checkbox/checkbox.interface';
interface CheckboxProps extends CoreCheckboxProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, "id" | "disabled" | "readOnly"> {
}
declare const Checkbox: ({ id, labelText, label, showLabel, descriptionText, description, isDisabled, disabled, isError, error, errorText, errorMessage, isReadOnly, readOnly, indeterminate, ...props }: CheckboxProps) => import("react").JSX.Element;
export default Checkbox;
