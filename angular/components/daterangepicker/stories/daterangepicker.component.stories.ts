import { Component, effect, input, output, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {
  DATERANGEPICKER_DEFAULT_WIDTH,
  DATERANGEPICKER_MIN_WIDTH,
  TESTING_ESCAPE_KEY,
  type DateRangePickerValue,
} from "@design-system-rte/core";
import type { Meta, StoryObj } from "@storybook/angular";
import { expect, fireEvent, userEvent, waitFor, within } from "storybook/test";

import {
  getStoryOverlayRoot,
  normalizedSegmentedDateText,
} from "../../datepicker/stories/datepicker.component.stories.helpers";
import { DaterangepickerComponent } from "../daterangepicker.component";

type DateRangeBound = [Date | null, Date | null];

const getDropdown = async (canvasElement: HTMLElement): Promise<HTMLElement> => {
  let overlayRoot!: HTMLElement;

  await waitFor(
    () => {
      const root = getStoryOverlayRoot(canvasElement);
      const menu = root?.querySelector("rte-daterangepicker-menu");
      if (!root || !menu) {
        throw new globalThis.Error("Dropdown not found");
      }
      expect(menu).toBeInTheDocument();
      overlayRoot = root;
    },
    { timeout: 10000 },
  );

  return overlayRoot;
};

const openDaterangepickerOverlay = async (canvasElement: HTMLElement): Promise<HTMLElement> => {
  const canvas = within(canvasElement);
  const openButton = canvas.getByRole("button", { name: /Ouvrir le sélecteur de date de début/i });
  await userEvent.click(openButton);
  try {
    return await getDropdown(canvasElement);
  } catch {
    await userEvent.click(openButton);
    return getDropdown(canvasElement);
  }
};

const getPicker = (canvasElement: HTMLElement): HTMLElement => {
  const picker = canvasElement.querySelector("rte-daterangepicker");
  if (!(picker instanceof HTMLElement)) {
    throw new globalThis.Error("rte-daterangepicker not found");
  }
  return picker;
};

const getRangeField = (picker: HTMLElement, index: number): HTMLElement => {
  const field = picker.querySelectorAll("rte-datepicker-segmented-field")[index];
  if (!(field instanceof HTMLElement)) {
    throw new globalThis.Error(`range field at index ${index} not found`);
  }
  return field;
};

const typeRangeFieldDigits = async (field: HTMLElement, digits: string): Promise<void> => {
  const group = within(field).getByRole("group");
  const day = digits.slice(0, 2);
  const month = digits.slice(2, 4);
  const year = digits.slice(4);

  const user = userEvent.setup({ document: field.ownerDocument });
  group.focus();
  await expect(group).toHaveFocus();
  await user.paste(digits);

  await waitFor(() => {
    const compact = normalizedSegmentedDateText(field.querySelector(".segmented-date-field"));
    expect(compact).toContain(day);
    expect(compact).toContain(month);
    expect(compact).toContain(year);
  });
};

@Component({
  selector: "daterangepicker-story-host",
  imports: [FormsModule, DaterangepickerComponent],
  template: `
    <p>Date sélectionnée: {{ rangeSummary() }}</p>
    @if (canToggleDisabled()) {
      <button (click)="toggleDisabled.set(!toggleDisabled())">Basculer la désactivation</button>
    }
    <rte-daterangepicker
      [id]="pickerId()"
      [ngModel]="range()"
      (ngModelChange)="onRangeChange($event)"
      [hasLabel]="hasLabel()"
      [labelText]="labelText()"
      [labelPosition]="labelPosition()"
      [disabled]="disabled() || toggleDisabled()"
      [readOnly]="readOnly()"
      [error]="error()"
      [required]="required()"
      [showLabelRequirement]="showLabelRequirement()"
      [hasAssistiveText]="hasAssistiveText()"
      [assistiveTextLabel]="assistiveTextLabel()"
      [assistiveTextAppearance]="assistiveTextAppearance()"
      [showAssistiveIcon]="showAssistiveIcon()"
      [locale]="locale()"
      [width]="width()"
      [isCompact]="isCompact()"
      [showResetIcon]="showResetIcon()"
      [placeholder]="placeholder()"
      [minDate]="minDate()"
      [maxDate]="maxDate()"
      [disabledDates]="disabledDates()"
      [hasActions]="hasActions()"
      [hasTodayButton]="hasTodayButton()"
      [todayText]="todayText()"
      (valueChange)="valueChange.emit($event)"
      (openedChange)="openedChange.emit($event)"
    />
  `,
})
class DaterangepickerStoryHostComponent {
  readonly pickerId = input("date-range-picker");
  readonly initialRange = input<DateRangeBound>([null, null]);
  readonly hasLabel = input(true);
  readonly labelText = input("Période");
  readonly labelPosition = input<"top" | "side">("top");
  readonly disabled = input(false);
  readonly canToggleDisabled = input(false);
  readonly toggleDisabled = signal(false);
  readonly readOnly = input(false);
  readonly error = input(false);
  readonly required = input(false);
  readonly showLabelRequirement = input(false);
  readonly hasAssistiveText = input(true);
  readonly assistiveTextLabel = input("Assistive text");
  readonly assistiveTextAppearance = input<"description" | "error">("description");
  readonly showAssistiveIcon = input(true);
  readonly locale = input("fr-FR");
  readonly width = input(DATERANGEPICKER_DEFAULT_WIDTH);
  readonly isCompact = input(false);
  readonly showResetIcon = input(true);
  readonly placeholder = input("jj / mm / aaaa");
  readonly minDate = input<Date | undefined>(undefined);
  readonly maxDate = input<Date | undefined>(undefined);
  readonly disabledDates = input<readonly Date[]>([]);
  readonly hasActions = input(true);
  readonly hasTodayButton = input(false);
  readonly todayText = input("Aujourd'hui");
  readonly valueChange = output<DateRangePickerValue>();
  readonly openedChange = output<boolean>();
  readonly range = signal<DateRangeBound>([null, null]);

  constructor() {
    effect(() => {
      this.range.set(this.initialRange());
    });
  }

  onRangeChange(value: DateRangePickerValue): void {
    this.range.set(value === null ? [null, null] : value);
  }

  rangeSummary(): string {
    const [start, end] = this.range();
    const formatDate = (date: Date | null): string => {
      if (!date) {
        return "Choisir une date";
      }
      return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(date);
    };
    return `${formatDate(start)} - ${formatDate(end)}`;
  }
}

const today = new Date();
const defaultRange: DateRangeBound = [
  new Date(today.getFullYear(), today.getMonth(), today.getDate()),
  new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7),
];

const storyBindings = `
    [pickerId]="pickerId"
    [initialRange]="initialRange"
    [hasLabel]="hasLabel"
    [labelText]="labelText"
    [labelPosition]="labelPosition"
    [disabled]="disabled"
    [canToggleDisabled]="canToggleDisabled"
    [readOnly]="readOnly"
    [error]="error"
    [required]="required"
    [showLabelRequirement]="showLabelRequirement"
    [hasAssistiveText]="hasAssistiveText"
    [assistiveTextLabel]="assistiveTextLabel"
    [assistiveTextAppearance]="assistiveTextAppearance"
    [showAssistiveIcon]="showAssistiveIcon"
    [locale]="locale"
    [width]="width"
    [isCompact]="isCompact"
    [showResetIcon]="showResetIcon"
    [placeholder]="placeholder"
    [minDate]="minDate"
    [maxDate]="maxDate"
    [disabledDates]="disabledDates"
    [hasActions]="hasActions"
    [hasTodayButton]="hasTodayButton"
    [todayText]="todayText"
    (valueChange)="valueChange($event)"
    (openedChange)="openedChange($event)"`;

const buildRender =
  (initialRange: DateRangeBound): Story["render"] =>
  (args) => ({
    props: { ...args, initialRange },
    moduleMetadata: { imports: [DaterangepickerStoryHostComponent] },
    template: `<daterangepicker-story-host ${storyBindings} />`,
  });

const meta: Meta<DaterangepickerStoryHostComponent> = {
  title: "Composants/DateRangePicker/DateRangePicker",
  component: DaterangepickerStoryHostComponent,
  tags: ["autodocs"],
  argTypes: {
    labelPosition: { control: "select", options: ["top", "side"] },
    width: { control: "text" },
    valueChange: { action: "value changed" },
    openedChange: { action: "opened changed" },
  },
  args: {
    pickerId: "date-range-picker",
    initialRange: defaultRange,
    hasLabel: true,
    labelText: "Période",
    labelPosition: "top",
    disabled: false,
    canToggleDisabled: false,
    readOnly: false,
    error: false,
    required: false,
    showLabelRequirement: false,
    hasAssistiveText: true,
    assistiveTextLabel: "Assistive text",
    assistiveTextAppearance: "description",
    showAssistiveIcon: true,
    locale: "fr-FR",
    disabledDates: [],
    hasActions: true,
    hasTodayButton: false,
    todayText: "Aujourd'hui",
    width: DATERANGEPICKER_DEFAULT_WIDTH,
    isCompact: false,
    showResetIcon: true,
    placeholder: "jj / mm / aaaa",
  },
};

export default meta;
type Story = StoryObj<DaterangepickerStoryHostComponent>;

export const Default: Story = {
  render: buildRender(defaultRange),
};

export const ResetDates: Story = {
  render: buildRender(defaultRange),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const getResetButtons = () => canvas.getAllByRole("button", { name: "Réinitialiser la valeur" });
    const startLabel = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(defaultRange[0]!);

    await userEvent.click(getResetButtons()[1]);
    await expect(canvas.getByText(`Date sélectionnée: ${startLabel} - Choisir une date`)).toBeInTheDocument();
    await expect(getResetButtons()).toHaveLength(1);

    await userEvent.click(getResetButtons()[0]);
    await expect(canvas.getByText("Date sélectionnée: Choisir une date - Choisir une date")).toBeInTheDocument();
    await expect(canvas.queryByRole("button", { name: "Réinitialiser la valeur" })).not.toBeInTheDocument();
  },
};

export const WithoutResetIcon: Story = {
  args: { showResetIcon: false },
  render: buildRender(defaultRange),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button", { name: "Réinitialiser la valeur" })).not.toBeInTheDocument();
    await expect(canvas.getAllByRole("button", { name: /Ouvrir le sélecteur/i })).toHaveLength(2);
  },
};

export const MinWidth: Story = {
  args: {
    width: DATERANGEPICKER_MIN_WIDTH,
  },
  render: buildRender(defaultRange),
};

export const Disabled: Story = {
  render: buildRender(defaultRange),
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText("Date sélectionnée: Choisir une date - Choisir une date"),
    ).toBeInTheDocument();
    const picker = getPicker(canvasElement);
    for (const index of [0, 1]) {
      const field = within(getRangeField(picker, index)).getByRole("group");
      await expect(field).toHaveTextContent(/^$/);
      await expect(field).toHaveAttribute("aria-disabled", "true");
      await expect(fireEvent.mouseDown(field)).toBe(false);
    }
  },
};

export const ClearsRangeOnDisable: Story = {
  tags: ["!autodocs"],
  render: buildRender(defaultRange),
  args: { canToggleDisabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "Basculer la désactivation" });
    const picker = getPicker(canvasElement);
    await expect(within(getRangeField(picker, 0)).getByRole("group")).not.toHaveTextContent("jj / mm / aaaa");
    await userEvent.click(toggle);
    await expect(canvas.getByText("Date sélectionnée: Choisir une date - Choisir une date")).toBeInTheDocument();
    await userEvent.click(toggle);
    for (const index of [0, 1]) {
      await expect(within(getRangeField(picker, index)).getByRole("group")).toHaveTextContent("jj / mm / aaaa");
    }
  },
};

export const CompactWithPlaceholders: Story = {
  render: buildRender([null, null]),
  args: { isCompact: true, placeholder: "Choisir une date" },
  play: async ({ canvasElement }) => {
    const picker = getPicker(canvasElement);
    const start = within(getRangeField(picker, 0)).getByRole("group");
    const end = within(getRangeField(picker, 1)).getByRole("group");
    await expect(start).toHaveTextContent("Choisir une date");
    await expect(end).toHaveTextContent("Choisir une date");
    await typeRangeFieldDigits(getRangeField(picker, 0), "15062026");
    await expect(start).not.toHaveTextContent("Choisir une date");
  },
};

export const Error: Story = {
  render: buildRender(defaultRange),
  args: {
    error: true,
    assistiveTextLabel: "Champ en erreur",
    assistiveTextAppearance: "error",
  },
};

export const EmptyValue: Story = {
  tags: ["!autodocs"],
  render: buildRender([null, null]),
  play: async ({ canvasElement }) => {
    const picker = getPicker(canvasElement);
    await typeRangeFieldDigits(getRangeField(picker, 0), "15062026");
    await typeRangeFieldDigits(getRangeField(picker, 1), "22062026");
  },
};

export const WithAction: Story = {
  tags: ["!autodocs"],
  render: buildRender([null, null]),
  play: async ({ canvasElement }) => {
    const dropdown = await openDaterangepickerOverlay(canvasElement);
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();
    expect(within(dropdown).queryByRole("button", { name: "Aujourd'hui" })).not.toBeInTheDocument();

    const dayButtons = dropdown.querySelectorAll(".day-cell:not([disabled])");
    expect(dayButtons.length).toBeGreaterThan(1);

    await userEvent.click(dayButtons[0] as HTMLElement);
    await userEvent.click(dayButtons[1] as HTMLElement);
    await userEvent.click(within(dropdown).getByRole("button", { name: /confirmer/i }));

    await waitFor(() => {
      expect(dialog).not.toBeInTheDocument();
    });
  },
};

export const TodayButton: Story = {
  args: { hasTodayButton: true, todayText: "Date du jour" },
  render: buildRender([null, null]),
  play: async ({ canvasElement }) => {
    const overlay = await openDaterangepickerOverlay(canvasElement);
    const menu = within(overlay);
    const todayButton = menu.getByRole("button", { name: "Date du jour" });
    expect(todayButton).toBeEnabled();

    await userEvent.click(menu.getByRole("button", { name: "Mois précédent" }));
    await userEvent.click(overlay.querySelector<HTMLElement>("button.month-label")!);
    await waitFor(() => expect(overlay.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(menu.getByRole("button", { name: "Année suivante" })).toHaveFocus();

    await userEvent.click(overlay.querySelector<HTMLElement>("button.month-label")!);
    await waitFor(() => expect(overlay.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(menu.getByRole("button", { name: "Décennie suivante" })).toHaveFocus();
    await userEvent.tab();
    expect(todayButton).toHaveFocus();

    const expectTodayCellFocused = () =>
      waitFor(() => {
        const activeCell = overlay.querySelector(".day-cell[data-datepicker-active='true']");
        expect(activeCell).toHaveFocus();
        expect(activeCell).toHaveAttribute("aria-selected", "true");
        expect(activeCell).toHaveTextContent(String(new Date().getDate()));
      });

    await userEvent.keyboard("{Enter}");
    await expectTodayCellFocused();

    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.keyboard(" ");
    await expectTodayCellFocused();

    await userEvent.click(menu.getByRole("button", { name: "Mois précédent" }));
    await userEvent.click(todayButton);
    await expectTodayCellFocused();
  },
};

export const TodayButtonDisabled: Story = {
  tags: ["!autodocs"],
  args: { hasTodayButton: true, disabledDates: [new Date()] },
  render: buildRender([
    new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1),
    new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1),
  ]),
  play: async ({ canvasElement }) => {
    const overlay = await openDaterangepickerOverlay(canvasElement);
    expect(within(overlay).getByRole("button", { name: "Aujourd'hui" })).toBeDisabled();

    const activeCell = overlay.querySelector<HTMLElement>(".day-cell[data-datepicker-active='true']:not([disabled])");
    await waitFor(() => expect(activeCell).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(within(overlay).getByRole("button", { name: "Année suivante" })).toHaveFocus();
    await userEvent.tab();
    expect(activeCell).toHaveFocus();
  },
};

export const WithMinMax: Story = {
  tags: ["!autodocs"],
  render: buildRender([new Date(2026, 4, 5), new Date(2026, 4, 12)]),
  args: {
    minDate: new Date(2026, 4, 1),
    maxDate: new Date(2026, 5, 30),
  },
  play: async ({ canvasElement }) => {
    const dropdown = await openDaterangepickerOverlay(canvasElement);
    expect(dropdown.querySelector("[role='dialog']")).toBeInTheDocument();

    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });

    expect(dropdown.querySelectorAll(".day-cell[disabled]").length).toBeGreaterThan(0);
  },
};

export const DisabledDates: Story = {
  tags: ["!autodocs"],
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  args: {
    disabledDates: [new Date(2026, 4, 12), new Date(2026, 4, 15), new Date(2026, 4, 20)],
  },
  play: async ({ canvasElement }) => {
    const dropdown = await openDaterangepickerOverlay(canvasElement);
    expect(dropdown.querySelector("[role='dialog']")).toBeInTheDocument();
    expect(dropdown.querySelectorAll(".day-cell[disabled]").length).toBeGreaterThanOrEqual(3);
  },
};

export const Readonly: Story = {
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  args: { readOnly: true },
};

export const TabNavigation: Story = {
  tags: ["skip-ci", "!autodocs"],
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dropdown = await openDaterangepickerOverlay(canvasElement);
    expect(dropdown.querySelector("[role='dialog']")).toBeInTheDocument();

    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", { name: /^annuler$/i })).toHaveFocus();
    });

    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", { name: /^confirmer$/i })).toHaveFocus();
    });

    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", { name: /année précédente/i })).toHaveFocus();
    });

    await userEvent.keyboard(TESTING_ESCAPE_KEY);

    await waitFor(() => {
      expect(dropdown.querySelector("[role='dialog']")).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(canvas.getByRole("button", { name: /Ouvrir le sélecteur de date de début/i })).toHaveFocus();
    });
  },
};
