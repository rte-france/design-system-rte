import { BadgeHolderProps } from "../badge/badge.interface";

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentOptions<T>[];
  onChange: (id: T) => void;
  selectedSegment?: T;
  appearance?: "brand" | "neutral";
  isCompact?: boolean;
}

export interface SegmentOptions<T extends string = string> extends BadgeHolderProps {
  id: T;
  labelText?: string;
  icon?: string;
  ariaLabel?: string;
}

export interface SegmentProps extends BadgeHolderProps {
  id: string;
  position: "left" | "middle" | "right";
  labelText?: string;
  icon?: string;
  ariaLabel?: string;
  isSelected?: boolean;
  appearance?: "brand" | "neutral";
  isCompact?: boolean;
}

export interface GetSegmentTabIndexParams {
  segmentId: string;
  selectedSegmentId: string | undefined;
  focusedSegmentId: string | null;
  fallbackTabStopSegmentId?: string;
}
