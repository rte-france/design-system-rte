import { SelectOption, SelectProps as coreSelectProps } from '../../../../core/components/select/select.interface';
interface SingleSelectProps<T extends string = string> extends Omit<coreSelectProps<T>, "value" | "onChange" | "multiple"> {
    multiple?: false;
    value?: T;
    options?: SelectOption<T>[];
    header?: React.ReactNode;
    footer?: React.ReactNode;
    onChange?: (value: T) => void;
    body?: React.ReactNode;
}
interface MultiSelectProps<T extends string = string> extends Omit<coreSelectProps<T>, "value" | "onChange" | "multiple"> {
    multiple: true;
    value?: T[];
    options?: SelectOption<T>[];
    header?: React.ReactNode;
    footer?: React.ReactNode;
    onChange?: (value: T[]) => void;
    body?: React.ReactNode;
}
export type SelectProps<T extends string = string> = SingleSelectProps<T> | MultiSelectProps<T>;
declare const Select: import('../../../../../node_modules/react').ForwardRefExoticComponent<SelectProps<string> & import('../../../../../node_modules/react').RefAttributes<HTMLDivElement>>;
export default Select;
