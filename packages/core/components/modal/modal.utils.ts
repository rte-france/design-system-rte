import { logError } from "../../utils/log-handlers";

import type { ModalPrimaryActionType } from "./modal.interface";

export interface ModalFooterValidationInput {
  hasPrimaryActionLabel: boolean;
  primaryActionType: ModalPrimaryActionType;
  splitButtonOptionsCount: number;
  hasSplitButtonAriaLabelRight: boolean;
}

const CONFIGURATION_ISSUES = {
  MISSING_PRIMARY: "Modal: You must provide rteModalPrimaryActionLabel before opening.",
  SPLIT_MISSING_ARIA:
    "Modal: rteModalPrimarySplitButtonAriaLabelRight is required when rteModalPrimaryActionType is split-button.",
  SPLIT_MISSING_OPTIONS:
    "Modal: rteModalPrimarySplitButtonOptions must contain at least one item when rteModalPrimaryActionType is split-button.",
} as const;

interface ValidationRule {
  condition: (input: ModalFooterValidationInput) => boolean;
  issue: string;
}

const VALIDATION_RULES: ValidationRule[] = [
  {
    condition: (input) => !input.hasPrimaryActionLabel,
    issue: CONFIGURATION_ISSUES.MISSING_PRIMARY,
  },
  {
    condition: (input) =>
      input.hasPrimaryActionLabel && input.primaryActionType === "split-button" && !input.hasSplitButtonAriaLabelRight,
    issue: CONFIGURATION_ISSUES.SPLIT_MISSING_ARIA,
  },
  {
    condition: (input) =>
      input.hasPrimaryActionLabel && input.primaryActionType === "split-button" && input.splitButtonOptionsCount < 1,
    issue: CONFIGURATION_ISSUES.SPLIT_MISSING_OPTIONS,
  },
];

function normalizeModalConfigurationIssue(issue?: string): string | undefined {
  return issue?.startsWith("Modal: ") ? issue?.slice("Modal: ".length) : issue;
}

export function getModalConfigurationIssues(input: ModalFooterValidationInput): string | undefined {
  const issue = VALIDATION_RULES.find(({ condition }) => condition(input))?.issue;
  return normalizeModalConfigurationIssue(issue);
}

export function validateModalBeforeOpen(input: ModalFooterValidationInput): boolean {
  const issue = getModalConfigurationIssues(input);
  if (!issue) {
    return true;
  }
  logError("Modal", issue);
  return false;
}

export function hasConfiguredSplitPrimary(
  primaryActionType: ModalPrimaryActionType,
  primaryActionLabel?: string,
): boolean {
  return !!primaryActionLabel?.trim() && primaryActionType === "split-button";
}
