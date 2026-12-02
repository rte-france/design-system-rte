import { OptionToDisplay, SelectOption } from "./select.interface";

export const getSelectedOption = <T extends string = string>(
  optionToDisplay: OptionToDisplay,
  options: SelectOption<T>[],
  selectedValues: T | T[],
): SelectOption<T> | undefined => {
  if (Array.isArray(selectedValues)) {
    if (optionToDisplay === "first-selected") {
      return options.find((option) => option.value === selectedValues[0]);
    }
    if (optionToDisplay === "last-selected") {
      return options.find((option) => option.value === selectedValues[selectedValues.length - 1]);
    }
    return options.find((option) =>
      Array.isArray(selectedValues) ? selectedValues.includes(option.value) : option.value === selectedValues,
    );
  }
  return options.find((option) => option.value === selectedValues);
};
