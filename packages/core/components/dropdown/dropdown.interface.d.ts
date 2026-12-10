import { BadgeHolderProps } from "../badge/badge.interface";

export interface DropdownProps {
  dropdownId?: string;
  hasParent?: boolean;
  disabled?: boolean;
  position?: import("../common/common-types").Position;
  alignment?: import("../common/common-types").Alignment;
  autoOpen?: boolean;
  autoClose?: boolean;
  onClose?: () => void;
  isOpen?: boolean;
  offset?: number;
  autofocus?: boolean;
}

export interface DropdownItemProps extends BadgeHolderProps {
  label?: string;
  leftIcon?: string;
  trailingText?: string;
  disabled?: boolean;
  hasSeparator?: boolean;
  hasIndent?: boolean;
  href?: string;
  externalLink?: boolean;
  onClick?: () => void;
  isSelected?: boolean;
  isIndeterminate?: boolean;
  hasCheckbox?: boolean;
  isCritical?: boolean;
}
