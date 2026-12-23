import { Injectable } from "@angular/core";
import {
  collectDatepickerMenuTabOrder as collectDatepickerMenuTabOrderCore,
  getDatepickerMenuInitialFocusIndex,
  type DatepickerCalendarType,
} from "@design-system-rte/core/components/datepicker";

const DATEPICKER_MENU_GRID_SELECTORS = {
  dayGrid: ".rte-datepicker-day-grid",
  dayCell: ".day-cell",
  monthGrid: ".rte-datepicker-month-grid",
  monthCell: ".month-cell",
  yearGrid: ".rte-datepicker-year-grid",
  yearCell: ".year-cell",
  activeCell: '[data-datepicker-active="true"]',
  notDisabled: ":not([disabled])",
} as const;

function buildActiveDatepickerCellSelector(activeView: DatepickerCalendarType): string {
  const { dayGrid, dayCell, monthGrid, monthCell, yearGrid, yearCell, activeCell, notDisabled } =
    DATEPICKER_MENU_GRID_SELECTORS;
  if (activeView === "day") {
    return `${dayGrid} ${dayCell}${activeCell}${notDisabled}`;
  }
  if (activeView === "month") {
    return `${monthGrid} ${monthCell}${activeCell}${notDisabled}`;
  }
  return `${yearGrid} ${yearCell}${activeCell}${notDisabled}`;
}

@Injectable()
export class DatepickerMenuService {
  collectDatepickerMenuTabOrder(menuHost: HTMLElement, activeView: DatepickerCalendarType): HTMLElement[] {
    const activeCell = menuHost.querySelector(buildActiveDatepickerCellSelector(activeView)) as HTMLElement | null;
    return collectDatepickerMenuTabOrderCore(menuHost, activeView, activeCell);
  }

  getInitialFocusIndexForMenu(
    menuHost: HTMLElement,
    activeView: DatepickerCalendarType,
    orderedFocusables: HTMLElement[],
  ): number {
    const activeCell = menuHost.querySelector(buildActiveDatepickerCellSelector(activeView)) as HTMLElement | null;
    return getDatepickerMenuInitialFocusIndex(activeView, orderedFocusables, activeCell);
  }
}
