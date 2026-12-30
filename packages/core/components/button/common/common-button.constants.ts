import { BadgeSize } from "../../badge/badge.interface";

import { ButtonSize } from "./common-button";

export const ButtonIconSize: Record<ButtonSize, number> = {
  xs: 16,
  s: 16,
  m: 20,
  l: 24,
};

export const ButtonBadgeSizeMapping: Record<ButtonSize, BadgeSize> = {
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
};
