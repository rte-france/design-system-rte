import type { ButtonIconAppearance } from "../button.interface";

import { ButtonAppearance, ButtonHierarchy } from "./common-button";

export interface ResolvedButtonStyle {
  appearance: ButtonAppearance;
  hierarchy: ButtonHierarchy;
  isCritical: boolean;
  isReversed: boolean;
}

export interface ButtonStyleInput {
  appearance?: ButtonAppearance;
  hierarchy?: ButtonHierarchy;
  isCritical?: boolean;
  isReversed?: boolean;
}

const DEFAULT_BUTTON_STYLE: ResolvedButtonStyle = {
  appearance: "brand",
  hierarchy: "primary",
  isCritical: false,
  isReversed: false,
};

export function resolveButtonStyle(input: ButtonStyleInput): ResolvedButtonStyle {
  const { appearance, hierarchy, isCritical, isReversed } = input;

  return {
    appearance: appearance ?? DEFAULT_BUTTON_STYLE.appearance,
    hierarchy: hierarchy ?? DEFAULT_BUTTON_STYLE.hierarchy,
    isCritical: isCritical ?? DEFAULT_BUTTON_STYLE.isCritical,
    isReversed: isReversed ?? DEFAULT_BUTTON_STYLE.isReversed,
  };
}

export interface IconButtonStyleInput {
  appearance?: ButtonAppearance;
  hierarchy?: ButtonHierarchy;
  isCritical?: boolean;
  isReversed?: boolean;
  iconAppearance?: ButtonIconAppearance;
}

export interface ResolvedIconButtonStyle extends ResolvedButtonStyle {
  iconAppearance: ButtonIconAppearance;
}

const DEFAULT_ICON_APPEARANCE: ButtonIconAppearance = "outlined";

export function resolveIconButtonStyle(input: IconButtonStyleInput): ResolvedIconButtonStyle {
  const shell = resolveButtonStyle({
    appearance: input.appearance,
    hierarchy: input.hierarchy,
    isCritical: input.isCritical,
    isReversed: input.isReversed,
  });

  return {
    ...shell,
    iconAppearance: input.iconAppearance ?? DEFAULT_ICON_APPEARANCE,
  };
}
