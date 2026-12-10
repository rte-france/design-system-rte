import { BadgeProps } from "../../badge/badge.interface";
import { SideNavAppearance } from "../side-nav.interface";

export interface NavItemProps {
  id?: string;
  appearance?: SideNavAppearance;
  label: string;
  icon?: string;
  hasLeadingIcon?: boolean;
  isCollapsed?: boolean;
  href?: string;
  externalLink?: boolean;
  onClick?: () => void;
  items?: NavItemProps[];
  active?: boolean;
  isNested?: boolean;
  parentMenuOpen?: boolean;
  badge?: BadgeProps;
  hasDivider?: boolean;
}
