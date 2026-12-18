import { SegmentedControlProps as CoreSegmentedControlProps } from '../../../../core/components/segmented-control/segmented-control.interface';
export type SegmentedControlProps<T extends string = string> = CoreSegmentedControlProps<T> & Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">;
declare const SegmentedControl: import('../../../../../node_modules/react').ForwardRefExoticComponent<CoreSegmentedControlProps<string> & Omit<import('../../../../../node_modules/react').HTMLAttributes<HTMLDivElement>, "onChange"> & import('../../../../../node_modules/react').RefAttributes<HTMLDivElement>>;
export default SegmentedControl;
