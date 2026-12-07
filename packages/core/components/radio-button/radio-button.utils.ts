export function getRadioButtonAccessibleName({ label, ariaLabel }: accessibleNameNameConfig): string | null {
  const normalizedLabel = label?.trim() ?? "";
  const normalizedAriaLabel = ariaLabel?.trim() ?? "";

  return normalizedLabel || normalizedAriaLabel || null;
}

type accessibleNameNameConfig = {
  label?: string;
  ariaLabel?: string;
};
