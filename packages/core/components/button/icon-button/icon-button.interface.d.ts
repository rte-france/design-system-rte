import { BadgeHolderProps } from "../../badge/badge.interface";
import type { ButtonIconAppearance } from "../button.interface";
import type { ButtonAppearance, ButtonHierarchy, ButtonSize } from "../common/common-button";

export type IconButtonSize = Exclude<ButtonSize, "xs">;

export interface IconButtonProps extends BadgeHolderProps {
  appearance?: ButtonAppearance;
  hierarchy?: ButtonHierarchy;
  isCritical?: boolean;
  isReversed?: boolean;
  iconAppearance?: ButtonIconAppearance;
  size?: IconButtonSize;
  compactSpacing?: boolean;
  disabled?: boolean;
  name: string;
}

export interface IconButtonToggleProps extends Omit<IconButtonProps, "iconAppearance"> {
  selected?: boolean;
  defaultSelected?: boolean;
}
