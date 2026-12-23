import {
  createDatepickerYearDate,
  formatDate,
  DATEPICKER_DEFAULT_PLACEHOLDER,
  TESTING_ARROW_DOWN_KEY,
  TESTING_ARROW_LEFT_KEY,
  TESTING_ARROW_RIGHT_KEY,
  TESTING_ARROW_UP_KEY,
  TESTING_BACKSPACE_KEY,
  TESTING_ESCAPE_KEY,
} from "@design-system-rte/core";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { userEvent, expect, fireEvent, fn, within, waitFor } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../../.storybook/testing/testing.utils";
import DatePicker from "../DatePicker";

import {
  calendarTriggerAccessibleName,
  expectCalendarGridStructure,
  expectCalendarWeekdayHeaders,
  getDropdown,
  normalizedDateInputValue,
} from "./DatePicker.stories.util";

const meta = {
  title: "Composants/DatePicker/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  argTypes: {
    calendarType: { control: "inline-radio", options: ["date", "year"] },
    confirmText: {
      control: "text",
    },
    cancelText: {
      control: "text",
    },
  },
  args: { calendarType: "date" },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "default-datepicker",
    label: "Date",
    value: null,
    assistiveAppearance: "description",
    assistiveTextLabel: "Assistive text",
    showAssistiveIcon: true,
    readonly: false,
    hasActions: true,
    required: false,
    showLabelRequirement: false,
    hasTodayButton: false,
    isCompact: false,
    placeholder: undefined,
    showResetIcon: false,
    confirmText: undefined,
    cancelText: undefined,
  },

  render: (args) => {
    const [date, setDate] = useState<Date | null>(null);

    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };

    return (
      <>
        <p>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, { dateStyle: "long" }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>
    );
  },
};

export const TodayButton: Story = {
  args: { ...Default.args, hasTodayButton: true, todayText: "Date du jour" },
  render: Default.render,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: calendarTriggerAccessibleName }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    expect(menu.getByRole("button", { name: "Annuler" })).toBeInTheDocument();
    const todayButton = menu.getByRole("button", { name: "Date du jour" });
    expect(todayButton).toBeEnabled();

    await userEvent.click(menu.getByRole("button", { name: "Mois précédent" }));
    await userEvent.click(menu.getByRole("button", { name: /afficher les mois/i }));
    await waitFor(() => expect(dropdown.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(menu.getByRole("button", { name: "Année suivante" })).toHaveFocus();

    await userEvent.click(menu.getByRole("button", { name: /afficher les années/i }));
    await waitFor(() => expect(dropdown.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(menu.getByRole("button", { name: "Décennie suivante" })).toHaveFocus();
    await userEvent.tab();
    expect(todayButton).toHaveFocus();

    const expectTodayFocused = () =>
      waitFor(() => expect(menu.getByRole("gridcell", { current: "date", selected: true })).toHaveFocus());

    await userEvent.keyboard("{Enter}");
    await expectTodayFocused();

    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.keyboard(" ");
    await expectTodayFocused();

    await userEvent.click(todayButton);
    await expectTodayFocused();

    await userEvent.click(menu.getByRole("button", { name: "Confirmer" }));
    await waitFor(() =>
      expect(normalizedDateInputValue(canvasElement.querySelector("input"))).toBe(formatDate(new Date())),
    );
  },
};

export const CustomActionTexts: Story = {
  args: { ...Default.args, cancelText: "Revenir", confirmText: "Appliquer", onCancel: fn(), onValidate: fn() },
  render: Default.render,
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: calendarTriggerAccessibleName });
    const input = canvasElement.querySelector("input");

    await userEvent.click(trigger);
    const dropdown = await getDropdown();
    await userEvent.click(within(dropdown).getByRole("button", { name: "Revenir" }));
    await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    expect(args.onCancel).toHaveBeenCalledTimes(1);
    expect(args.onValidate).not.toHaveBeenCalled();

    await userEvent.click(trigger);
    const reopenedMenu = within(await getDropdown());
    await userEvent.click(reopenedMenu.getByRole("gridcell", { current: "date" }));
    await userEvent.click(reopenedMenu.getByRole("button", { name: "Appliquer" }));
    expect(args.onValidate).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe(formatDate(new Date())));
  },
};

export const EmptyActionTexts: Story = {
  args: { ...Default.args, cancelText: "", confirmText: "   " },
  render: Default.render,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: calendarTriggerAccessibleName }));
    const menu = within(await getDropdown());
    expect(menu.getByRole("button", { name: "Annuler" })).toBeInTheDocument();
    expect(menu.getByRole("button", { name: "Confirmer" })).toBeInTheDocument();
  },
};

export const HiddenActions: Story = {
  tags: ["!autodocs"],
  args: { ...CustomActionTexts.args, hasActions: false },
  render: Default.render,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: calendarTriggerAccessibleName }));
    const menu = within(await getDropdown());
    expect(menu.queryAllByRole("button", { name: /^(Revenir|Appliquer|Annuler|Confirmer)$/ })).toHaveLength(0);
  },
};

export const TodayButtonConstraints: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args },
  render: () => {
    const today = new Date();
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    return (
      <div>
        <section data-case="default">
          <DatePicker id="today-default" label="Date" />
        </section>
        <section data-case="min">
          <DatePicker id="today-min" label="Date" hasTodayButton minDate={tomorrow} defaultValue={tomorrow} />
        </section>
        <section data-case="max">
          <DatePicker id="today-max" label="Date" hasTodayButton maxDate={yesterday} defaultValue={yesterday} />
        </section>
        <section data-case="disabled">
          <DatePicker
            id="today-disabled"
            label="Date"
            hasTodayButton
            disabledDates={[today]}
            defaultValue={yesterday}
          />
        </section>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    for (const testCase of ["default", "min", "max", "disabled"]) {
      const host = canvasElement.querySelector<HTMLElement>(`[data-case="${testCase}"]`)!;
      await userEvent.click(within(host).getByRole("button", { name: calendarTriggerAccessibleName }));
      const dropdown = await getDropdown();
      const menu = within(dropdown);
      const todayButton = menu.queryByRole("button", { name: "Aujourd'hui" });
      await waitFor(() => {
        expect(dropdown.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus();
      });
      if (testCase === "default") {
        expect(todayButton).not.toBeInTheDocument();
      } else {
        expect(todayButton).toBeDisabled();
        const activeCell = dropdown.querySelector<HTMLElement>(
          ".day-cell[data-datepicker-active='true']:not([disabled])",
        );
        await waitFor(() => expect(activeCell).toHaveFocus());
        await userEvent.tab({ shift: true });
        expect(menu.getByRole("button", { name: "Année suivante" })).toHaveFocus();
        await userEvent.tab();
        expect(activeCell).toHaveFocus();
      }
      await userEvent.keyboard(TESTING_ESCAPE_KEY);
      await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    }
  },
};
export const Compact: Story = {
  args: { ...Default.args, isCompact: true },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole("textbox", { name: "Date" });
    expect(field).toHaveAttribute("placeholder", DATEPICKER_DEFAULT_PLACEHOLDER);
    expect(field.parentElement?.getBoundingClientRect().height).toBe(24);
  },
};

export const Placeholder: Story = {
  args: { ...Default.args, placeholder: "Choisir une date", showResetIcon: true },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole("textbox", { name: "Date" });
    await userEvent.click(field);
    expect(field).toHaveAttribute("placeholder", "Choisir une date");
    await userEvent.keyboard("15");
    expect(field).not.toHaveAttribute("placeholder");
    await userEvent.click(canvas.getByRole("button", { name: "Réinitialiser la valeur" }));
    expect(field).toHaveValue("");
    expect(field).toHaveAttribute("placeholder", "Choisir une date");
  },
};

export const AccessibleDateAnnouncements: Story = {
  tags: ["!autodocs"],
  parameters: {
    a11y: {
      test: "error",
      options: {
        runOnly: { type: "rule", values: ["aria-required-parent", "aria-required-children"] },
      },
    },
  },
  args: {
    ...Default.args,
    value: undefined,
    defaultValue: new Date(2026, 2, 31),
    disabledDates: [new Date(2026, 2, 16)],
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: calendarTriggerAccessibleName }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    expectCalendarGridStructure(menu.getByRole("grid", { name: "Calendrier" }), 7);
    const weekdayNames = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
    await waitFor(() => {
      expectCalendarWeekdayHeaders(menu.getByRole("grid", { name: "Calendrier" }), weekdayNames);
    });
    const period = menu.getByRole("status");
    expect(period).toHaveAttribute("aria-atomic", "true");
    expect(period).toHaveAttribute("aria-live", "polite");
    expect(period.childElementCount).toBe(0);
    expect(period.closest("button")).toBeNull();
    expect(menu.getByRole("button", { name: "Mars 2026, afficher les mois" }).closest("[aria-live]")).toBeNull();
    expect(period).toHaveTextContent(/^Mars 2026$/);
    const sundayCell = menu.getByRole("gridcell", { name: "dimanche 15 mars 2026" });
    expect(within(sundayCell).getByText("15")).toBeInTheDocument();
    expect(within(sundayCell).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden", "true");
    expect(menu.getByRole("gridcell", { name: "lundi 16 mars 2026" })).toBeDisabled();
    expect(within(menu.getByRole("gridcell", { name: "lundi 23 février 2026" })).getByText("23")).toBeInTheDocument();
    expect(within(menu.getByRole("gridcell", { name: "mercredi 1 avril 2026" })).getByText("1")).toBeInTheDocument();
    await waitFor(() => {
      for (const cell of menu.getAllByRole("gridcell")) {
        const dayNumber = within(cell).getByText(/^\d+$/);
        expect(dayNumber).toBeVisible();
        expect(dayNumber).toHaveAttribute("aria-hidden", "true");
        expect(cell).not.toHaveAttribute("aria-hidden", "true");
        expect(cell).not.toHaveAttribute("aria-label");
      }
    });
    await waitFor(() => {
      expect(menu.getByRole("gridcell", { name: "mardi 31 mars 2026", selected: true })).toHaveFocus();
    });

    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await waitFor(() => {
      expect(menu.getByRole("gridcell", { name: "mercredi 1 avril 2026" })).toHaveFocus();
      expect(period).toHaveTextContent("Avril 2026");
    });
    expect(menu.getByRole("gridcell", { name: "mardi 31 mars 2026", selected: true })).toBeInTheDocument();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await waitFor(() => {
      expect(menu.getByRole("gridcell", { name: "mardi 31 mars 2026" })).toHaveFocus();
      expect(period).toHaveTextContent("Mars 2026");
    });

    await userEvent.click(menu.getByRole("button", { name: "Mois suivant" }));
    await waitFor(() => expect(period).toHaveTextContent(/^Avril 2026$/));
    expect(menu.getByRole("button", { name: "Avril 2026, afficher les mois" }).closest("[aria-live]")).toBeNull();
    await userEvent.click(menu.getByRole("button", { name: "Année suivante" }));
    await waitFor(() => expect(period).toHaveTextContent("Avril 2027"));
    await userEvent.click(menu.getByRole("button", { name: "Année précédente" }));
    await waitFor(() => expect(period).toHaveTextContent("Avril 2026"));
    await userEvent.click(menu.getByRole("button", { name: "Mois précédent" }));
    await waitFor(() => expect(period).toHaveTextContent("Mars 2026"));

    await userEvent.click(menu.getByRole("button", { name: "Mars 2026, afficher les mois" }));
    await waitFor(() => expect(period).toHaveTextContent(/^2026$/));
    expectCalendarGridStructure(menu.getByRole("grid", { name: "Mois" }), 3);
    await userEvent.click(menu.getByRole("button", { name: "Année suivante" }));
    await waitFor(() => expect(period).toHaveTextContent(/^2027$/));
    await userEvent.click(menu.getByRole("button", { name: "Année précédente" }));
    await waitFor(() => expect(period).toHaveTextContent(/^2026$/));
    menu.getByRole("gridcell", { name: "mars" }).focus();
    expect(menu.getByRole("gridcell", { name: "mars" })).toHaveFocus();
    for (const month of ["février", "janvier", "décembre"]) {
      await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
      await waitFor(() => expect(menu.getByRole("gridcell", { name: month })).toHaveFocus());
    }
    expect(period).toHaveTextContent(/^2025$/);

    await userEvent.click(menu.getByRole("button", { name: "2025, afficher les années" }));
    await waitFor(() => expect(period).toHaveTextContent("2020 – 2030"));
    expectCalendarGridStructure(menu.getByRole("grid", { name: "Années" }), 3);
    await userEvent.click(menu.getByRole("button", { name: "Décennie suivante" }));
    await waitFor(() => expect(period).toHaveTextContent("2030 – 2040"));
    await userEvent.click(menu.getByRole("button", { name: "Décennie précédente" }));
    await waitFor(() => expect(period).toHaveTextContent("2020 – 2030"));
    menu.getByRole("gridcell", { name: "2025" }).focus();
    for (let year = 2024; year >= 2019; year--) {
      await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
      await waitFor(() => expect(menu.getByRole("gridcell", { name: String(year) })).toHaveFocus());
    }
    expect(period).toHaveTextContent("2010 – 2020");
    expect(dropdown.querySelector('[aria-live="polite"]')).toBe(period);
    await userEvent.click(menu.getByRole("gridcell", { name: "2019" }));
    await userEvent.click(menu.getByRole("gridcell", { name: "mars" }));
    await waitFor(() => {
      const grid = menu.getByRole("grid", { name: "Calendrier" });
      expectCalendarGridStructure(grid, 7);
      expectCalendarWeekdayHeaders(grid, weekdayNames);
    });
  },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};

export const Error: Story = {
  args: { ...Default.args, isError: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("textbox")).toHaveAttribute("aria-describedby", "default-datepicker-assistive-text");
  },
};

export const UncontrolledDefaultValue: Story = {
  args: {
    ...Default.args,
    value: undefined,
  },
  render: (args) => {
    const { value: _ignored, ...rest } = args;
    void _ignored;
    return <DatePicker {...rest} defaultValue={new Date(2026, 5, 15)} />;
  },
};

export const TypingDate: Story = {
  tags: ["!autodocs"],
  args: { ...Default.args, value: null },

  render: (args) => {
    const [date, setDate] = useState<Date | null>(null);

    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };

    return (
      <>
        <p style={{ fontFamily: "Arial, sans-serif" }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, { dateStyle: "long" }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>
    );
  },

  play: async ({ canvasElement }) => {
    focusElementBeforeComponent();
    await userEvent.tab();
    for (const digit of "15062023") {
      await userEvent.keyboard(digit);
    }

    const input = canvasElement.querySelector("input");

    expect(normalizedDateInputValue(input)).toBe("15/06/2023");

    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/06/2022");

    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/06/2023");

    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/07/2023");

    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("16/07/2023");

    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(normalizedDateInputValue(input)).toBe("16/05/2023");
  },
};

export const ControlledPropUpdate: Story = {
  args: { ...Default.args, value: null },
  render: (args) => {
    const [date, setDate] = useState<Date | null>(new Date(2026, 5, 10));

    return (
      <>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setDate(new Date(2026, 5, 22))}>Set to 22/06/2026</button>
          <button onClick={() => setDate(null)}>Clear</button>
        </div>
        <DatePicker {...args} value={date} onChange={setDate} />
      </>
    );
  },
};

export const WithAction: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasActions: true,
  },

  render: (args) => {
    const [date, setDate] = useState<Date | null>(null);

    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };

    return (
      <>
        <p style={{ fontFamily: "Arial, sans-serif" }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, { dateStyle: "long" }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>
    );
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", { name: calendarTriggerAccessibleName });
    await userEvent.click(calendarButton);

    let dropdown = await getDropdown();
    let datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();

    const dayButtons = dropdown.querySelectorAll(".day-cell");
    expect(dayButtons.length).toBeGreaterThan(0);

    await userEvent.click(dayButtons[10] as HTMLElement);
    await userEvent.click(within(dropdown).getByRole("button", { name: /confirmer/i }));

    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
    });

    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();

    const activeDayButton = dropdown.querySelector(".day-cell[data-datepicker-active='true']");
    expect(activeDayButton).toBeInTheDocument();
    expect(activeDayButton).toHaveFocus();
    await userEvent.keyboard("{Escape}");
  },
};

export const TabNavigationSkipsDisabled: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: new Date(new Date().getFullYear() + 1, 5, 15),
    minDate: new Date(new Date().getFullYear() + 1, 0, 1),
    hasTodayButton: true,
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: calendarTriggerAccessibleName }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    const activeCell = menu.getByRole("gridcell", { selected: true });
    const nextYear = menu.getByRole("button", { name: /^année suivante$/i });
    expect(menu.getByRole("button", { name: "Aujourd'hui" })).toBeDisabled();
    await waitFor(() => expect(activeCell).toHaveFocus());

    await userEvent.tab({ shift: true });
    await waitFor(() => expect(nextYear).toHaveFocus());
    await userEvent.tab();
    await waitFor(() => expect(activeCell).toHaveFocus());
  },
};

export const TabNavigation: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasActions: true,
  },

  render: (args) => {
    const [date, setDate] = useState<Date | null>(null);

    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };

    return (
      <>
        <p style={{ fontFamily: "Arial, sans-serif" }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, { dateStyle: "long" }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>
    );
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", { name: calendarTriggerAccessibleName });
    await userEvent.click(calendarButton);

    let dropdown = await getDropdown();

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

    const menuDropdown = within(dropdown);
    expect(menuDropdown.getByRole("button", { name: /année précédente/i })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", { name: /mois précédent/i })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", { name: /mois suivant/i })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", { name: /année suivante/i })).toBeInTheDocument();

    const dayHeaderLabel = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(dayHeaderLabel).toBeTruthy();
    await userEvent.click(dayHeaderLabel!);

    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });

    expect(dropdown.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument();
    expect(menuDropdown.queryAllByRole("button", { name: /année précédente/i })).toHaveLength(1);
    expect(menuDropdown.queryAllByRole("button", { name: /année suivante/i })).toHaveLength(1);
    expect(menuDropdown.queryByRole("button", { name: /mois précédent/i })).not.toBeInTheDocument();
    expect(menuDropdown.queryByRole("button", { name: /mois suivant/i })).not.toBeInTheDocument();
    const yearHeaderLabel = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(yearHeaderLabel).toBeTruthy();
    await userEvent.click(yearHeaderLabel!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument();
    });
    expect(dropdown.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument();
    expect(menuDropdown.getByText("Sélectionner une année")).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", { name: /décennie précédente/i })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", { name: /décennie suivante/i })).toBeInTheDocument();
    expect(dropdown.querySelector(".month-label-static")).toBeInTheDocument();
    expect(dropdown.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument();
    expect(dropdown.querySelectorAll(".year-cell").length).toBe(11);

    await userEvent.keyboard(TESTING_ESCAPE_KEY);

    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });

    await userEvent.click(calendarButton);

    dropdown = await getDropdown();

    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });

    const activeDayButton = dropdown.querySelector(
      '.day-cell[data-datepicker-active="true"]',
    ) as HTMLButtonElement | null;
    await userEvent.tab();
    const cancelButton = within(dropdown).getByRole("button", { name: /^annuler$/i });
    expect(cancelButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(cancelButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(activeDayButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await waitFor(() => {
      const nextActive = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(nextActive).toBeInTheDocument();
      expect(nextActive).toHaveFocus();
      expect(nextActive).not.toBe(activeDayButton);
    });

    await userEvent.keyboard(TESTING_ESCAPE_KEY);

    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });

    await userEvent.click(calendarButton);

    dropdown = await getDropdown();

    const monthHeaderButton = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(monthHeaderButton).toBeTruthy();
    await userEvent.click(monthHeaderButton!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });
    const activeMonthCell = dropdown.querySelector(
      ".month-cell[data-datepicker-active='true']:not([disabled])",
    ) as HTMLButtonElement | null;
    expect(activeMonthCell).toBeTruthy();
    await waitFor(() => {
      expect(activeMonthCell).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", { name: /^annuler$/i })).toHaveFocus();
    });
    await userEvent.tab({ shift: true });
    expect(activeMonthCell).toHaveFocus();
    const nextYearNav = within(dropdown).getByRole("button", { name: /année suivante/i });
    await userEvent.tab({ shift: true });
    expect(nextYearNav).toHaveFocus();
    await userEvent.tab();
    expect(activeMonthCell).toHaveFocus();
  },
};

export const WithMinMax: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    minDate: new Date(2020, 0, 1),
    maxDate: new Date(2024, 7, 25),
    hasActions: true,
  },

  render: (args) => {
    const [date, setDate] = useState<Date | null>(null);

    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };

    return (
      <>
        <p style={{ fontFamily: "Arial, sans-serif" }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, { dateStyle: "long" }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>
    );
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const calendarButton = canvas.getByRole("button", { name: calendarTriggerAccessibleName });
    calendarButton.focus();

    const input = canvasElement.querySelector("input");
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.keyboard("03012020");
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe("03/01/2020"));

    await userEvent.click(calendarButton);

    let dropdown = await getDropdown();
    let datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();

    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });

    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBe(2);

    await userEvent.keyboard(TESTING_ESCAPE_KEY);

    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });

    await userEvent.tab({ shift: true });
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    for (const digit of "20082024") {
      await userEvent.keyboard(digit);
    }
    await userEvent.click(calendarButton);

    dropdown = await getDropdown();
    datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();

    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });

    const disabledDayCellsEnd = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCellsEnd.length).toBe(7);

    await userEvent.keyboard(TESTING_ESCAPE_KEY);

    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
  },
};

export const DisabledDates: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    disabledDates: [new Date(2023, 5, 15), new Date(2023, 5, 20)],
    hasActions: true,
  },

  render: (args) => {
    const [date, setDate] = useState<Date | null>(null);

    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };

    return (
      <>
        <p style={{ fontFamily: "Arial, sans-serif" }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, { dateStyle: "long" }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>
    );
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const calendarButton = canvas.getByRole("button", { name: calendarTriggerAccessibleName });
    calendarButton.focus();
    const input = canvasElement.querySelector("input");
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.keyboard("14062023");
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe("14/06/2023"));
    await userEvent.click(calendarButton);

    const dropdown = await getDropdown();
    const datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();

    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });

    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBe(2);
  },
};

export const YearOnly: Story = {
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    hasActions: false,
    onChange: fn(),
    hasTodayButton: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const trigger = canvas.getByRole("button", { name: "Ouvrir le calendrier" });
    const year = new Date().getFullYear();
    expect(input).toHaveAttribute("placeholder", "aaaa");
    await userEvent.click(trigger);
    const menu = within(await getDropdown());
    await waitFor(() => expect(menu.getByRole("dialog", { name: "Choisir une année" })).toBeVisible());
    const currentCell = menu.getByRole("gridcell", { name: String(year) });
    const cell = menu.getByRole("gridcell", { name: String(year + 1) });
    expect(menu.getAllByRole("gridcell")).toHaveLength(11);
    expect(menu.queryByRole("button", { name: /afficher les/i })).not.toBeInTheDocument();
    await waitFor(() => expect(currentCell).toHaveFocus());
    await userEvent.click(cell);
    await waitFor(() => expect(input).toHaveValue(String(year + 1)));
    expect(args.onChange).toHaveBeenCalledTimes(1);
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(year + 1, 0, 1));
    expect(trigger).toHaveAccessibleName(`Changer l'année, ${year + 1}`);
    expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await userEvent.click(within(await getDropdown()).getByRole("button", { name: "Aujourd'hui" }));
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(year, 0, 1));
  },
};

export const YearOnlyWithActions: Story = {
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    defaultValue: new Date(2024, 5, 15),
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const trigger = canvas.getByRole("button", { name: /changer l'année/i });
    await userEvent.click(trigger);
    let menu = within(await getDropdown());
    await userEvent.click(menu.getByRole("gridcell", { name: "2026" }));
    expect(input).toHaveValue("2026");
    expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.click(menu.getByRole("button", { name: "Annuler" }));
    await waitFor(() => expect(input).toHaveValue("2024"));
    await userEvent.click(trigger);
    menu = within(await getDropdown());
    await userEvent.click(menu.getByRole("gridcell", { name: "2026" }));
    await userEvent.click(menu.getByRole("button", { name: "Confirmer" }));
    expect(args.onChange).toHaveBeenCalledTimes(1);
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2026, 0, 1));
  },
};

export const YearOnlyKeyboard: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    hasActions: false,
    onChange: fn(),
    showResetIcon: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowUp}");
    expect(input).toHaveValue(String(new Date().getFullYear()));
    await userEvent.keyboard("2024{ArrowLeft}");
    expect(input).toHaveValue("2024");
    expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    expect(args.onChange).toHaveBeenCalledTimes(1);
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2024, 0, 1));
    expect(canvas.getByRole("button", { name: "Changer l'année, 2024" })).toBeInTheDocument();

    await userEvent.keyboard("{ArrowUp}");
    expect(input).toHaveValue("2025");
    await userEvent.keyboard("{ArrowDown}");
    expect(input).toHaveValue("2024");
    await userEvent.keyboard("1999");
    expect(input).toHaveValue("1999");
    expect(args.onChange).toHaveBeenCalledTimes(1);
    await userEvent.tab();
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(1999, 0, 1));

    await userEvent.click(input);
    await userEvent.keyboard("0099{Enter}");
    expect(input).toHaveValue("99");
    expect(args.onChange).toHaveBeenLastCalledWith(createDatepickerYearDate(99));
    await userEvent.keyboard("275760{Enter}");
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(275760, 0, 1));
    await userEvent.keyboard("999999{Enter}");
    expect(input).toHaveValue("");
    expect(args.onChange).toHaveBeenLastCalledWith(null);

    await userEvent.keyboard("2024");
    await userEvent.click(canvas.getByRole("button", { name: "Ouvrir le calendrier" }));
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2024, 0, 1));
    const menu = within(await getDropdown());
    await waitFor(() => expect(menu.getByRole("gridcell", { name: "2024" })).toHaveFocus());
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(menu.getByRole("gridcell", { name: "2025" })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2025, 0, 1));

    await userEvent.click(canvas.getByRole("button", { name: "Réinitialiser la valeur" }));
    expect(input).toHaveValue("");
    expect(args.onChange).toHaveBeenLastCalledWith(null);
    expect(args.onChange).toHaveBeenCalledTimes(8);
  },
};

export const YearOnlyConstraints: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    minDate: new Date(2023, 11, 31),
    maxDate: new Date(2031, 0, 1),
    disabledDates: [new Date(2031, 0, 1)],
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.keyboard("2022{Enter}");
    expect(input).toHaveValue("2022");
    expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.keyboard("2023{Enter}");
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2023, 0, 1));

    await userEvent.click(canvas.getByRole("button", { name: "Changer l'année, 2023" }));
    const menu = within(await getDropdown());
    await waitFor(() => expect(menu.getByRole("gridcell", { name: "2023" })).toHaveFocus());
    expect(menu.getByRole("gridcell", { name: "2022" })).toBeDisabled();
    const nextDecade = menu.getByRole("button", { name: "Décennie suivante" });
    await userEvent.click(nextDecade);
    await waitFor(() =>
      expect(menu.getByRole("gridcell", { name: "2030" })).toHaveAttribute("data-datepicker-active", "true"),
    );
    expect(menu.getByRole("gridcell", { name: "2031" })).toBeDisabled();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(menu.getByRole("gridcell", { name: "2050" })).toBeDisabled());
    expect(nextDecade).toHaveFocus();
    await userEvent.keyboard("{Escape}");

    await userEvent.click(input);
    await userEvent.keyboard("2022");
    await userEvent.tab();
    expect(input).toHaveValue("2022");
    expect(args.onChange).toHaveBeenLastCalledWith(null);
    expect(args.onChange).toHaveBeenCalledTimes(2);
  },
};

export const YearOnlyOutOfBoundsValue: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    defaultValue: new Date(1999, 0, 1),
    minDate: new Date(2000, 0, 1),
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(canvas.getByRole("button", { name: "Changer l'année, 1999" }));
    const menu = await getDropdown();
    await userEvent.click(within(menu).getByRole("button", { name: "Annuler" }));
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    expect(input).toHaveValue("1999");

    await userEvent.click(input);
    await userEvent.tab();
    await userEvent.click(input);
    await userEvent.keyboard("01999{Enter}");
    expect(input).toHaveValue("1999");
    expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const YearOnlyControlled: Story = {
  args: { ...Default.args, label: "Date", calendarType: "year", value: new Date(2025, 5, 15), onChange: fn() },
  render: (args) => {
    const [maxDate, setMaxDate] = useState<Date>();
    const restrictYear = () => setMaxDate(new Date(2025, 11, 31));
    return (
      <>
        <button type="button" onClick={restrictYear}>
          Restreindre la période
        </button>
        <DatePicker {...args} maxDate={maxDate} />
      </>
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    expect(input).toHaveValue("2025");
    await userEvent.click(canvas.getByRole("button", { name: "Changer l'année, 2025" }));
    const menu = await getDropdown();
    await userEvent.click(within(menu).getByRole("gridcell", { name: "2026" }));
    fireEvent.click(canvas.getByRole("button", { name: "Restreindre la période" }));
    await waitFor(() => expect(within(menu).getByRole("gridcell", { name: "2026" })).toBeDisabled());
    await userEvent.click(within(menu).getByRole("button", { name: "Confirmer" }));
    await waitFor(() => {
      expect(menu).not.toBeInTheDocument();
      expect(input).toHaveValue("2025");
    });
    expect(args.onChange).not.toHaveBeenCalled();
  },
};
