import { DATERANGEPICKER_DEFAULT_WIDTH, DATERANGEPICKER_MIN_WIDTH, TESTING_ESCAPE_KEY } from "@design-system-rte/core";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { getDropdown, normalizedDateInputValue } from "../../datepicker/stories/DatePicker.stories.util";
import DateRangePicker from "../DateRangePicker";

const meta = {
  title: "Composants/DateRangePicker/DateRangePicker",
  component: DateRangePicker,
  tags: ["autodocs"],
  argTypes: {
    width: { control: "text" },
  },
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

type DateRangeValue = [Date | null, Date | null] | null;

const formatDate = (date: Date | null) => {
  if (!date) {
    return "aucune";
  }

  return new Intl.DateTimeFormat(navigator.language, { dateStyle: "long" }).format(date);
};

const formatRange = (dateRange: DateRangeValue) => {
  if (!dateRange) {
    return "aucune";
  }

  return `${dateRange[0] ? formatDate(dateRange[0]) : "Choisir une date début"} - ${dateRange[1] ? formatDate(dateRange[1]) : "Choisir une date fin"}`;
};

const buildRender = (
  initialRange: DateRangeValue,
  pickerProps?: Partial<React.ComponentProps<typeof DateRangePicker>>,
) => {
  return function DateRangePickerStoryRender(args: React.ComponentProps<typeof DateRangePicker>) {
    const [date, setDate] = useState<DateRangeValue>(initialRange);

    const handleOnChange = (value: DateRangeValue) => {
      setDate(value);
    };

    return (
      <>
        <p style={{ fontFamily: "Arial, sans-serif" }}>Date sélectionnée: {formatRange(date)}</p>
        <DateRangePicker {...args} {...pickerProps} onChange={handleOnChange} value={date} />
      </>
    );
  };
};

const today = new Date();
const defaultRange: DateRangeValue = [
  new Date(today.getFullYear(), today.getMonth(), today.getDate()),
  new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7),
];

const getRangeInputs = (canvasElement: HTMLElement) => {
  return canvasElement.querySelectorAll("input");
};

export const Default: Story = {
  args: {
    id: "date-range-picker",
    label: "Période",
    value: null,
    assistiveAppearance: "description",
    assistiveTextLabel: "Assistive text",
    showAssistiveIcon: true,
    readonly: false,
    hasAction: true,
    width: DATERANGEPICKER_DEFAULT_WIDTH,
    required: false,
    showLabelRequirement: false,
    todayText: "Aujourd'hui",
    isCompact: false,
    placeholder: "Choisir une date",
    showResetIcon: false,
  },

  render: buildRender(defaultRange),
};

export const UncontrolledDefaultValue: Story = {
  args: {
    ...Default.args,
    value: undefined,
  },
  render: (args) => {
    const { value: _ignored, ...rest } = args;
    void _ignored;
    return <DateRangePicker {...rest} defaultValue={defaultRange} onChange={() => {}} />;
  },
};

export const ControlledPropUpdate: Story = {
  args: {
    ...Default.args,
    value: null,
  },
  render: (args) => {
    const [date, setDate] = useState<DateRangeValue>(defaultRange);
    return (
      <>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setDate([new Date(2026, 5, 1), new Date(2026, 5, 10)])}>Set range</button>
          <button onClick={() => setDate(null)}>Clear</button>
        </div>
        <DateRangePicker {...args} value={date} onChange={setDate} />
      </>
    );
  },
};

export const ResetDates: Story = {
  args: {
    ...Default.args,
    showResetIcon: true,
  },
  render: buildRender(defaultRange),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [startInput, endInput] = getRangeInputs(canvasElement);
    const getResetButtons = () => canvas.getAllByRole("button", { name: "Réinitialiser la valeur" });
    const startValue = normalizedDateInputValue(startInput as HTMLInputElement);

    await userEvent.click(getResetButtons()[1]);
    await waitFor(() => expect(normalizedDateInputValue(endInput as HTMLInputElement)).toBe(""));
    expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe(startValue);
    expect(
      canvas.getByText(`Date sélectionnée: ${formatDate(defaultRange?.[0] ?? null)} - Choisir une date fin`),
    ).toBeVisible();
    expect(getResetButtons()).toHaveLength(1);

    await userEvent.click(getResetButtons()[0]);
    await waitFor(() => expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe(""));
    expect(canvas.getByText("Date sélectionnée: Choisir une date début - Choisir une date fin")).toBeVisible();
    expect(canvas.queryByRole("button", { name: "Réinitialiser la valeur" })).not.toBeInTheDocument();
  },
};

export const MinWidth: Story = {
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH,
  },
  render: buildRender(defaultRange),
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
  render: buildRender(defaultRange),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Date sélectionnée: aucune")).toBeInTheDocument();
  },
};

export const ClearsRangeOnDisable: Story = {
  args: Default.args,
  tags: ["!autodocs"],
  render: function Render(args) {
    const [disabled, setDisabled] = useState(false);
    const [value, setValue] = useState<DateRangeValue>(defaultRange);
    return (
      <>
        <button onClick={() => setDisabled(!disabled)}>Basculer la désactivation</button>
        <DateRangePicker {...args} disabled={disabled} value={value} onChange={setValue} />
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "Basculer la désactivation" });
    const fields = getRangeInputs(canvasElement);
    await expect(fields[0]).not.toHaveValue("");
    await userEvent.click(toggle);
    await expect(fields[0]).toBeDisabled();
    await userEvent.click(toggle);
    for (const field of fields) {
      await expect(field).toBeEnabled();
      await expect(field).toHaveValue("");
    }
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    isError: true,
    assistiveTextLabel: "Champ en erreur",
    assistiveAppearance: "error",
  },
  render: buildRender(defaultRange),
  play: async ({ canvasElement }) => {
    const [startInput, endInput] = getRangeInputs(canvasElement);
    expect(startInput).toHaveAttribute("aria-describedby", "date-range-picker-assistive-text");
    expect(endInput).toHaveAttribute("aria-describedby", "date-range-picker-assistive-text");
  },
};

export const EmptyValue: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
  },
  render: buildRender([null, null]),

  play: async ({ canvasElement }) => {
    const [startInput, endInput] = getRangeInputs(canvasElement);
    await expect(startInput).toHaveAttribute("placeholder", "Choisir une date");
    await expect(endInput).toHaveAttribute("placeholder", "Choisir une date");
    expect(startInput).toBeInTheDocument();
    expect(endInput).toBeInTheDocument();

    await userEvent.click(startInput as HTMLElement);
    for (const digit of "15062026") {
      await userEvent.keyboard(digit);
    }

    await userEvent.click(endInput as HTMLElement);
    for (const digit of "22062026") {
      await userEvent.keyboard(digit);
    }

    expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe("15/06/2026");
    expect(normalizedDateInputValue(endInput as HTMLInputElement)).toBe("22/06/2026");
  },
};

export const WithAction: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasAction: true,
  },

  render: buildRender([null, null]),

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", { name: /Ouvrir le sélecteur de date de début/i });
    await userEvent.click(openButtons[0]);

    const dropdown = await getDropdown();
    const datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    expect(within(dropdown).queryByRole("button", { name: "Aujourd'hui" })).not.toBeInTheDocument();

    const dayButtons = dropdown.querySelectorAll(".day-cell:not([disabled])");
    expect(dayButtons.length).toBeGreaterThan(1);

    await userEvent.click(dayButtons[0] as HTMLElement);
    await userEvent.click(dayButtons[1] as HTMLElement);
    await userEvent.click(within(dropdown).getByRole("button", { name: /confirmer/i }));

    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
    });
  },
};

export const TodayButton: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, value: null, hasTodayButton: true, todayText: "Date du jour" },
  render: buildRender([null, null]),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole("button", { name: /Ouvrir le sélecteur de date de début/i })[0]);

    const dropdown = await getDropdown();
    const menu = within(dropdown);
    const todayButton = menu.getByRole("button", { name: "Date du jour" });
    expect(todayButton).toBeEnabled();

    await userEvent.click(menu.getByRole("button", { name: "Mois précédent" }));
    await userEvent.click(menu.getByRole("button", { name: /appuyer pour voir les mois/i }));
    await waitFor(() => expect(dropdown.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(menu.getByRole("button", { name: "Année suivante" })).toHaveFocus();

    await userEvent.click(menu.getByRole("button", { name: /appuyer pour voir les années/i }));
    await waitFor(() => expect(dropdown.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(menu.getByRole("button", { name: "Décennie suivante" })).toHaveFocus();
    await userEvent.tab();
    expect(todayButton).toHaveFocus();

    const expectTodayCellFocused = () =>
      waitFor(() => {
        const activeCell = dropdown.querySelector(".day-cell[data-datepicker-active='true']");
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
  args: { ...Default.args, value: null, hasTodayButton: true, disabledDates: [new Date()] },
  render: buildRender([
    new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1),
    new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1),
  ]),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole("button", { name: /Ouvrir le sélecteur de date de début/i })[0]);

    const dropdown = await getDropdown();
    expect(within(dropdown).getByRole("button", { name: "Aujourd'hui" })).toBeDisabled();

    const activeCell = dropdown.querySelector<HTMLElement>(".day-cell[data-datepicker-active='true']:not([disabled])");
    await waitFor(() => expect(activeCell).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(within(dropdown).getByRole("button", { name: "Année suivante" })).toHaveFocus();
    await userEvent.tab();
    expect(activeCell).toHaveFocus();
  },
};

export const WithMinMax: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    minDate: new Date(2026, 4, 1),
    maxDate: new Date(2026, 5, 30),
    hasAction: true,
  },

  render: buildRender([new Date(2026, 4, 5), new Date(2026, 4, 12)]),

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", { name: /Ouvrir le sélecteur de date de début/i });
    await userEvent.click(openButtons[0]);

    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();

    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });

    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBeGreaterThan(0);
  },
};

export const DisabledDates: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    disabledDates: [new Date(2026, 4, 12), new Date(2026, 4, 15), new Date(2026, 4, 20)],
    hasAction: true,
  },

  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", { name: /Ouvrir le sélecteur de date de début/i });
    await userEvent.click(openButtons[0]);

    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();

    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBeGreaterThanOrEqual(3);
  },
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true,
  },

  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
};

export const TabNavigation: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasAction: true,
  },

  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", { name: /Ouvrir le sélecteur de date de début/i });
    const firstOpenButton = openButtons[0];
    await userEvent.click(firstOpenButton);

    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();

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
      expect(dropdown).not.toBeInTheDocument();
      expect(firstOpenButton).toHaveFocus();
    });
  },
};
