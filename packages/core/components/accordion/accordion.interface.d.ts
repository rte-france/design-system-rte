type AccordionAppearance = "brand" | "neutral";
type AccordionAlignment = "left" | "right";
/** "small" and "large" are deprecated, use "s" and "l" instead */
export type AccordionSize = "small" | "large" | "s" | "l";

export interface AccordionProps {
  id?: string;
  title: string;
  appearance?: AccordionAppearance;
  /** @deprecated Use `alignment` instead */
  alignement?: AccordionAlignment;
  alignment?: AccordionAlignment;
  /** @deprecated Use `isCompact` instead */
  compactSpacing?: boolean;
  isCompact?: boolean;
  icon?: string;
  disabled?: boolean;
  isOpen?: boolean;
  /** "small" and "large" are deprecated, use "s" and "l" instead */
  size?: AccordionSize;
}
