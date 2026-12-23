import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import {
  createDatepickerYearDate,
  DATEPICKER_DEFAULT_PLACEHOLDER,
  DATEPICKER_DEFAULT_WIDTH,
  formatDate,
} from "@design-system-rte/core/components/datepicker";
import { argsToTemplate, type Meta, type StoryObj } from "@storybook/angular";
import { expect, fireEvent, fn, userEvent, waitFor, within } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../../../../.storybook/testing/testing.utils";
import { DatepickerComponent } from "../datepicker.component";

import {
  activeDayCellLabelText,
  arrowLeftUntilMonthHeaderMatches,
  arrowRightUntilMonthHeaderMatches,
  calendarTriggerAccessibleName,
  dayCellButtonJune2024,
  dayCellVisibleLabelText,
  dayGridMonthHeaderText,
  ensureDatepickerMenuClosed,
  expectCalendarGridStructure,
  expectCalendarWeekdayHeaders,
  findDayGridCellButton,
  getStoryOverlayRoot,
  normalizedSegmentedDateText,
  openDayGridAfterTyping,
  openDayPickerOverlay,
  openDayPickerOverlayIn,
  playMonthGridKeyboardScenario,
  playYearGridKeyboardScenario,
  typeJuneFifteen2024,
  typeJuneFifteenAndOpenDayGridOverlay,
  typeSegmentedDdMmYyyyDigits,
} from "./datepicker.component.stories.helpers";

const meta: Meta<DatepickerComponent> = {
  title: "Composants/Datepicker/Datepicker",
  component: DatepickerComponent,
  tags: ["autodocs"],
  argTypes: {
    calendarType: { control: "inline-radio", options: ["date", "year"] },
    labelPosition: { control: "select", options: ["top", "side"] },
    isCompact: { control: "boolean" },
    placeholder: { control: "text" },
    showResetIcon: { control: "boolean" },
    valueChange: { action: "value changed" },
    openedChange: { action: "opened changed" },
    confirmText: { control: "text" },
    cancelText: { control: "text" },
  },
  args: {
    calendarType: "date",
    id: "datepicker",
    hasLabel: true,
    labelText: "Label",
    labelPosition: "top",
    disabled: false,
    readOnly: false,
    error: false,
    required: false,
    showLabelRequirement: true,
    hasAssistiveText: false,
    assistiveTextLabel: "",
    assistiveTextAppearance: "description",
    showAssistiveIcon: false,
    locale: "fr-FR",
    disabledDates: [],
    hasActions: true,
    hasTodayButton: false,
    todayText: "Aujourd'hui",
    width: DATEPICKER_DEFAULT_WIDTH,
    isCompact: false,
    placeholder: undefined,
    showResetIcon: false,
    confirmText: undefined,
    cancelText: undefined,
  },
};

export default meta;
type Story = StoryObj<DatepickerComponent>;

const datepickerStoryFieldBindings = `
          [hasLabel]="hasLabel"
          [labelText]="labelText"
          [labelPosition]="labelPosition"
          [disabled]="disabled"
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
          [calendarType]="calendarType"
          [placeholder]="placeholder"
          [showResetIcon]="showResetIcon"
          (valueChange)="valueChange($event)"
          (openedChange)="openedChange($event)"`;

const datepickerStoryInnerTemplate = (actionBindings: string) => `
        <rte-datepicker
          [id]="id"
          ${datepickerStoryFieldBindings}
          [minDate]="minDate"
          [maxDate]="maxDate"
          [disabledDates]="disabledDates"
          [hasActions]="hasActions"
          ${actionBindings}
          [hasTodayButton]="hasTodayButton"
          [todayText]="todayText"
          [showLabelRequirement]="true"
        />`;

function rteDatepickerWithPickerId(pickerId: string, hasActionsBinding = `[hasActions]="hasActions"`): string {
  return `
        <rte-datepicker
          [id]="'${pickerId}'"
          ${datepickerStoryFieldBindings}
          [minDate]="minDate"
          [maxDate]="maxDate"
          [disabledDates]="disabledDates"
          ${hasActionsBinding}
        />`;
}

const segmentedFieldPhasesTemplate = `
      <div style="display:flex; flex-direction:column; gap:16px; width:500px">
        ${["seg-sf-1", "seg-sf-2", "seg-sf-3", "seg-sf-4", "seg-sf-5", "seg-sf-6", "seg-sf-7"]
          .map(
            (pickerId, index) => `
        <div data-story-segmented-phase="${index + 1}">
          ${rteDatepickerWithPickerId(pickerId)}
        </div>`,
          )
          .join("")}
      </div>`;

const openCalendarHeaderSyncTemplate = `
      <div style="display:flex; flex-direction:column; gap:24px; width:500px">
        <div data-story-open-header="partial">
          ${rteDatepickerWithPickerId("datepicker-open-partial")}
        </div>
        <div data-story-open-header="full">
          ${rteDatepickerWithPickerId("datepicker-open-full")}
        </div>
      </div>`;

const calendarConstraintsTemplate = `
      <div style="display:flex; flex-direction:column; gap:24px; width:500px">
        <section data-constraint-root="min">
          <rte-datepicker
            [id]="'constraint-min'"
            ${datepickerStoryFieldBindings}
            [minDate]="constraintStoryMinJune152024"
          [hasActions]="hasActions"
          />
        </section>
        <section data-constraint-root="max">
          <rte-datepicker
            [id]="'constraint-max'"
            ${datepickerStoryFieldBindings}
            [maxDate]="constraintStoryMaxJune252024"
            [hasActions]="hasActions"
          />
        </section>
        <section data-constraint-root="range">
          <rte-datepicker
            [id]="'constraint-range'"
            ${datepickerStoryFieldBindings}
            [minDate]="constraintStoryMinJune152024"
            [maxDate]="constraintStoryMaxJune252024"
            [hasActions]="hasActions"
          />
        </section>
        <section data-constraint-root="disabled">
          <rte-datepicker
            [id]="'constraint-disabled'"
            ${datepickerStoryFieldBindings}
            [disabledDates]="constraintStoryDisabledJune182024"
            [hasActions]="hasActions"
          />
        </section>
      </div>`;

const pendingVersusCommittedTemplate = `
      <div style="width: 500px; display: flex; flex-direction: column; gap: 24px">
        <div data-pending-root="immediate">
          ${rteDatepickerWithPickerId("pending-immediate", `[hasActions]="false"`)}
      </div>
        <div data-pending-root="restore">
          ${rteDatepickerWithPickerId("pending-restore")}
          <button type="button">Outside</button>
        </div>
      </div>`;

export const Default: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <div style="width: 500px">
        ${datepickerStoryInnerTemplate(argsToTemplate(args, { include: ["cancelText", "confirmText"] }))}
      </div>
    `,
  }),
};

export const YearOnly: Story = {
  args: { labelText: "Année", calendarType: "year", hasActions: false, valueChange: fn(), hasTodayButton: true },
  render: Default.render,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const field = await canvas.findByRole("group");
    const year = new Date().getFullYear();
    expect(normalizedSegmentedDateText(field)).toBe("aaaa");
    const menu = within(await openDayPickerOverlay(canvasElement));
    await waitFor(() => expect(menu.getByRole("dialog", { name: "Choisir une année" })).toBeVisible());
    const currentCell = menu.getByRole("gridcell", { name: String(year) });
    const cell = menu.getByRole("gridcell", { name: String(year + 1) });
    expect(menu.getAllByRole("gridcell")).toHaveLength(11);
    expect(menu.queryByRole("button", { name: /afficher les/i })).not.toBeInTheDocument();
    await waitFor(() => expect(currentCell).toHaveFocus());
    await userEvent.click(cell);
    const trigger = await canvas.findByRole("button", { name: `Changer l'année, ${year + 1}` });
    expect(normalizedSegmentedDateText(field)).toBe(String(year + 1));
    expect(args.valueChange).toHaveBeenCalledTimes(1);
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(year + 1, 0, 1));
    await waitFor(() => expect(trigger).toHaveFocus());
    const reopened = within(await openDayPickerOverlay(canvasElement));
    await userEvent.click(reopened.getByRole("button", { name: "Aujourd'hui" }));
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(year, 0, 1));
  },
};

export const YearOnlyWithActions: Story = {
  args: { labelText: "Année", calendarType: "year", valueChange: fn() },
  render: Default.render,
  play: async ({ canvasElement, args }) => {
    const field = await within(canvasElement).findByRole("group");
    await userEvent.click(field);
    await userEvent.keyboard("2024");
    await userEvent.keyboard("{Enter}");
    let menu = within(await openDayPickerOverlay(canvasElement));
    await userEvent.click(menu.getByRole("gridcell", { name: "2026" }));
    expect(normalizedSegmentedDateText(field)).toBe("2026");
    expect(args.valueChange).toHaveBeenCalledTimes(1);
    await userEvent.click(menu.getByRole("button", { name: "Annuler" }));
    expect(normalizedSegmentedDateText(field)).toBe("2024");
    menu = within(await openDayPickerOverlay(canvasElement));
    await userEvent.click(menu.getByRole("gridcell", { name: "2026" }));
    await userEvent.click(menu.getByRole("button", { name: "Confirmer" }));
    expect(args.valueChange).toHaveBeenCalledTimes(2);
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(2026, 0, 1));
  },
};

export const YearOnlyKeyboard: Story = {
  tags: ["!autodocs"],
  args: { labelText: "Année", calendarType: "year", hasActions: false, valueChange: fn() },
  render: Default.render,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const field = await canvas.findByRole("group");
    await userEvent.click(field);
    await userEvent.keyboard("{ArrowUp}");
    expect(normalizedSegmentedDateText(field)).toBe(String(new Date().getFullYear()));
    await userEvent.keyboard("2024{ArrowLeft}");
    expect(normalizedSegmentedDateText(field)).toBe("2024");
    expect(args.valueChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    expect(args.valueChange).toHaveBeenCalledTimes(1);
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(2024, 0, 1));

    await userEvent.keyboard("{ArrowUp}");
    expect(normalizedSegmentedDateText(field)).toBe("2025");
    await userEvent.keyboard("{ArrowDown}");
    expect(normalizedSegmentedDateText(field)).toBe("2024");
    await userEvent.keyboard("1999");
    expect(normalizedSegmentedDateText(field)).toBe("1999");
    expect(args.valueChange).toHaveBeenCalledTimes(1);
    await userEvent.tab();
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(1999, 0, 1));

    await userEvent.click(field);
    await userEvent.keyboard("0099{Enter}");
    expect(normalizedSegmentedDateText(field)).toBe("99");
    expect(args.valueChange).toHaveBeenLastCalledWith(createDatepickerYearDate(99));
    await userEvent.keyboard("275760{Enter}");
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(275760, 0, 1));
    await userEvent.keyboard("999999{Enter}");
    expect(normalizedSegmentedDateText(field)).toBe("aaaa");
    expect(args.valueChange).toHaveBeenLastCalledWith(null);

    await userEvent.keyboard("2024");
    const menu = within(await openDayPickerOverlay(canvasElement));
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(2024, 0, 1));
    await waitFor(() => expect(menu.getByRole("gridcell", { name: "2024" })).toHaveFocus());
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(menu.getByRole("gridcell", { name: "2025" })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(2025, 0, 1));
    expect(args.valueChange).toHaveBeenCalledTimes(7);
  },
};

export const YearOnlyConstraints: Story = {
  tags: ["!autodocs"],
  args: {
    labelText: "Année",
    calendarType: "year",
    minDate: new Date(2023, 11, 31),
    maxDate: new Date(2031, 0, 1),
    disabledDates: [new Date(2031, 0, 1)],
    valueChange: fn(),
  },
  render: Default.render,
  play: async ({ canvasElement, args }) => {
    const field = await within(canvasElement).findByRole("group");
    await userEvent.click(field);
    await userEvent.keyboard("2022{Enter}");
    expect(normalizedSegmentedDateText(field)).toBe("2022");
    expect(args.valueChange).not.toHaveBeenCalled();
    await userEvent.keyboard("2023{Enter}");
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(2023, 0, 1));

    const menu = within(await openDayPickerOverlay(canvasElement));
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
    await ensureDatepickerMenuClosed(canvasElement);

    await userEvent.click(field);
    await userEvent.keyboard("2022");
    await userEvent.tab();
    expect(normalizedSegmentedDateText(field)).toBe("2022");
    expect(args.valueChange).toHaveBeenLastCalledWith(null);
    expect(args.valueChange).toHaveBeenCalledTimes(2);
  },
};

export const YearOnlyOutOfBoundsValue: Story = {
  tags: ["!autodocs"],
  args: { minDate: new Date(2000, 0, 1), valueChange: fn() },
  render: (args) => ({
    moduleMetadata: { imports: [ReactiveFormsModule] },
    props: { ...args, control: new FormControl<Date | null>(new Date(1999, 0, 1)) },
    template: `
      <rte-datepicker
        labelText="Année"
        calendarType="year"
        [minDate]="minDate"
        [formControl]="control"
        (valueChange)="valueChange($event)"
      />
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const field = await within(canvasElement).findByRole("group");
    const menu = within(await openDayPickerOverlay(canvasElement));
    await userEvent.click(menu.getByRole("button", { name: "Annuler" }));
    expect(normalizedSegmentedDateText(field)).toBe("1999");

    await userEvent.click(field);
    await userEvent.tab();
    await userEvent.click(field);
    await userEvent.keyboard("01999{Enter}");
    expect(normalizedSegmentedDateText(field)).toBe("1999");
    expect(args.valueChange).not.toHaveBeenCalled();
  },
};

export const YearOnlyReset: Story = {
  tags: ["!autodocs"],
  args: { valueChange: fn() },
  render: (args) => ({
    moduleMetadata: { imports: [ReactiveFormsModule] },
    props: { ...args, control: new FormControl<Date | null>(null) },
    template: `
      <rte-datepicker
        labelText="Année"
        calendarType="year"
        [showResetIcon]="true"
        [formControl]="control"
        (valueChange)="valueChange($event)"
      />
      <output aria-label="État du contrôle">{{ control.touched ? "touched" : "untouched" }}</output>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const field = await canvas.findByRole("group");
    const status = canvas.getByRole("status", { name: "État du contrôle" });
    await userEvent.click(field);
    await userEvent.keyboard("2030");
    await userEvent.tab();
    expect(canvas.getByRole("button", { name: "Réinitialiser la valeur" })).toHaveFocus();
    expect(args.valueChange).not.toHaveBeenCalled();
    expect(status).toHaveTextContent(/^untouched$/);
    await userEvent.tab();
    expect(args.valueChange).toHaveBeenCalledTimes(1);
    expect(args.valueChange).toHaveBeenLastCalledWith(new Date(2030, 0, 1));
    expect(status).toHaveTextContent(/^touched$/);

    await userEvent.click(field);
    await userEvent.keyboard("2040");
    await userEvent.click(canvas.getByRole("button", { name: "Réinitialiser la valeur" }));
    expect(args.valueChange).toHaveBeenCalledTimes(2);
    expect(args.valueChange).toHaveBeenLastCalledWith(null);
    expect(normalizedSegmentedDateText(field)).toBe("aaaa");
  },
};

@Component({
  selector: "datepicker-year-form-host",
  imports: [DatepickerComponent, ReactiveFormsModule],
  template: `
    <rte-datepicker
      id="datepicker-year-form"
      labelText="Année"
      calendarType="year"
      [maxDate]="maxDate"
      [formControl]="control"
      (valueChange)="emissions = emissions + 1"
    />
    <button type="button" (click)="control.setValue(newDate)">Écrire la date</button>
    <button type="button" (click)="maxDate = newDate">Restreindre la période</button>
    <button type="button" (click)="control.disable()">Désactiver</button>
    <output aria-label="Émissions">{{ emissions }}</output>
  `,
})
class DatepickerYearFormHostComponent {
  readonly control = new FormControl<Date | null>(new Date(2025, 5, 15));
  readonly newDate = new Date(2024, 5, 15);
  maxDate?: Date;
  emissions = 0;
}

export const YearOnlyReactiveForm: Story = {
  render: () => ({
    moduleMetadata: { imports: [DatepickerYearFormHostComponent] },
    template: `<datepicker-year-form-host />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = await canvas.findByRole("group");
    const emissions = canvas.getByRole("status", { name: "Émissions" });
    expect(normalizedSegmentedDateText(field)).toBe("2025");
    await userEvent.click(canvas.getByRole("button", { name: "Écrire la date" }));
    expect(normalizedSegmentedDateText(field)).toBe("2024");
    expect(emissions).toHaveTextContent("0");
    const menu = within(await openDayPickerOverlay(canvasElement));
    await userEvent.click(menu.getByRole("gridcell", { name: "2026" }));
    fireEvent.click(canvas.getByRole("button", { name: "Restreindre la période" }));
    await waitFor(() => expect(menu.getByRole("gridcell", { name: "2026" })).toBeDisabled());
    await userEvent.click(menu.getByRole("button", { name: "Confirmer" }));
    await waitFor(() => {
      expect(normalizedSegmentedDateText(field)).toBe("2024");
      expect(menu.queryByRole("dialog", { name: "Choisir une année" })).not.toBeInTheDocument();
    });
    expect(emissions).toHaveTextContent("0");

    await userEvent.click(canvas.getByRole("button", { name: "Désactiver" }));
    expect(field).toHaveAttribute("aria-disabled", "true");
  },
};

export const ResetButton: Story = {
  tags: ["reset-icon"],
  args: { showResetIcon: true },
  render: Default.render,
  play: async ({ canvasElement }) => {
    await typeJuneFifteen2024(canvasElement);
    const canvas = within(canvasElement);
    const resetButton = canvas.getByRole("button", { name: "Réinitialiser la valeur" });
    await userEvent.click(resetButton);
    await waitFor(() => {
      expect(canvas.queryByRole("button", { name: "Réinitialiser la valeur" })).not.toBeInTheDocument();
    });
  },
};

export const ResetButtonDisabledByDefault: Story = {
  tags: ["reset-icon"],
  render: () => ({
    template: `<rte-datepicker id="datepicker-reset-default" labelText="Label" />`,
  }),
  play: async ({ canvasElement }) => {
    await typeJuneFifteen2024(canvasElement);
    expect(within(canvasElement).queryByRole("button", { name: "Réinitialiser la valeur" })).not.toBeInTheDocument();
  },
};

export const TodayButton: Story = {
  args: { hasTodayButton: true, todayText: "Date du jour" },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const overlay = await openDayPickerOverlay(canvasElement);
    const menu = within(overlay);
    expect(menu.getByRole("button", { name: "Annuler" })).toBeInTheDocument();
    const todayButton = menu.getByRole("button", { name: "Date du jour" });
    expect(todayButton).toBeEnabled();

    await userEvent.click(menu.getByRole("button", { name: "Mois précédent" }));
    await userEvent.click(menu.getByRole("button", { name: /afficher les mois/i }));
    await waitFor(() => expect(overlay.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({ shift: true });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(menu.getByRole("button", { name: "Année suivante" })).toHaveFocus();

    await userEvent.click(menu.getByRole("button", { name: /afficher les années/i }));
    await waitFor(() => expect(overlay.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus());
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
    await waitFor(() => expect(normalizedSegmentedDateText(canvasElement)).toContain(formatDate(new Date())));
  },
};

export const CustomActionTexts: Story = {
  args: { cancelText: "Revenir", confirmText: "Appliquer" },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const field = canvasElement.querySelector(".segmented-date-field");
    const initialValue = normalizedSegmentedDateText(field);

    const overlay = await openDayPickerOverlay(canvasElement);
    const menu = within(overlay);
    await userEvent.click(menu.getByRole("gridcell", { current: "date" }));
    await userEvent.click(menu.getByRole("button", { name: "Revenir" }));
    await waitFor(() => expect(overlay.querySelector("rte-datepicker-menu")).not.toBeInTheDocument());
    expect(normalizedSegmentedDateText(field)).toBe(initialValue);

    const reopenedMenu = within(await openDayPickerOverlay(canvasElement));
    await userEvent.click(reopenedMenu.getByRole("gridcell", { current: "date" }));
    await userEvent.click(reopenedMenu.getByRole("button", { name: "Appliquer" }));
    await waitFor(() => expect(normalizedSegmentedDateText(field)).toContain(formatDate(new Date())));
  },
};

export const EmptyActionTexts: Story = {
  args: { cancelText: "", confirmText: "   " },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const menu = within(await openDayPickerOverlay(canvasElement));
    expect(menu.getByRole("button", { name: "Annuler" })).toBeInTheDocument();
    expect(menu.getByRole("button", { name: "Confirmer" })).toBeInTheDocument();
  },
};

export const TodayButtonConstraints: Story = {
  tags: ["!autodocs"],
  render: (args) => {
    const today = new Date();
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    return {
      props: { ...args, today, tomorrow, yesterday },
      template: `
        <div>
          <section data-case="default"><rte-datepicker id="today-default" /></section>
          <section data-case="min"><rte-datepicker id="today-min" [hasTodayButton]="true" [minDate]="tomorrow" /></section>
          <section data-case="max"><rte-datepicker id="today-max" [hasTodayButton]="true" [maxDate]="yesterday" /></section>
          <section data-case="disabled"><rte-datepicker id="today-disabled" [hasTodayButton]="true" [disabledDates]="[today]" /></section>
        </div>
      `,
    };
  },
  play: async ({ canvasElement }) => {
    for (const testCase of ["default", "min", "max", "disabled"]) {
      const host = canvasElement.querySelector<HTMLElement>(`[data-case="${testCase}"]`)!;
      const overlay = await openDayPickerOverlayIn(host);
      const todayButton = within(overlay).queryByRole("button", { name: "Aujourd'hui" });
      if (testCase === "default") {
        expect(todayButton).not.toBeInTheDocument();
      } else {
        expect(todayButton).toBeDisabled();
        const activeCell = overlay.querySelector<HTMLElement>(
          ".day-cell[data-datepicker-active='true']:not([disabled])",
        );
        await waitFor(() => expect(activeCell).toHaveFocus());
        await userEvent.tab({ shift: true });
        expect(within(overlay).getByRole("button", { name: "Année suivante" })).toHaveFocus();
        await userEvent.tab();
        expect(activeCell).toHaveFocus();
      }
      await ensureDatepickerMenuClosed(host);
    }
  },
};

export const Compact: Story = {
  args: { isCompact: true },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole("group", { name: "Label" });
    expect(field.closest(".input-bar")?.getBoundingClientRect().height).toBe(24);
  },
};

export const Placeholder: Story = {
  args: { placeholder: "Choisir une date", showResetIcon: true },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole("group", { name: "Label" });
    const canvas = within(field);
    field.focus();
    expect(canvas.getByText("Choisir une date")).toBeVisible();
    await userEvent.keyboard("15");
    expect(canvas.queryByText("Choisir une date")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Réinitialiser la valeur" }));
    await waitFor(() => {
      expect(canvas.getByText("Choisir une date")).toBeVisible();
      expect(field).toHaveFocus();
    });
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
  args: { disabledDates: [new Date(2026, 2, 16)] },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "31032026",
      waitContains: ["31", "2026"],
    });
    const menu = within(overlay);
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

    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => {
      expect(menu.getByRole("gridcell", { name: "mercredi 1 avril 2026" })).toHaveFocus();
      expect(period).toHaveTextContent("Avril 2026");
    });
    expect(menu.getByRole("gridcell", { name: "mardi 31 mars 2026", selected: true })).toBeInTheDocument();
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => {
      expect(menu.getByRole("gridcell", { name: "mardi 31 mars 2026" })).toHaveFocus();
      expect(period).toHaveTextContent("Mars 2026");
    });

    await userEvent.click(menu.getByRole("button", { name: "Mois suivant" }));
    await waitFor(() => expect(period).toHaveTextContent(/^Avril 2026$/));
    expect(menu.getByRole("button", { name: "Mois suivant" })).toHaveFocus();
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
      await userEvent.keyboard("{ArrowLeft}");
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
    menu.getByRole("gridcell", { name: "2030" }).focus();
    for (let year = 2029; year >= 2019; year--) {
      await userEvent.keyboard("{ArrowLeft}");
      await waitFor(() => expect(menu.getByRole("gridcell", { name: String(year) })).toHaveFocus());
    }
    expect(period).toHaveTextContent("2010 – 2020");
    expect(overlay.querySelector('[aria-live="polite"]')).toBe(period);
    await userEvent.click(menu.getByRole("gridcell", { name: "2019" }));
    await userEvent.click(menu.getByRole("gridcell", { name: "mars" }));
    await waitFor(() => {
      const grid = menu.getByRole("grid", { name: "Calendrier" });
      expectCalendarGridStructure(grid, 7);
      expectCalendarWeekdayHeaders(grid, weekdayNames);
    });
  },
};

export const AccessibleDateLocale: Story = {
  tags: ["!autodocs"],
  args: { locale: "en-US" },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "15032026",
      waitContains: ["15", "2026"],
    });
    const selectedDay = within(overlay).getByRole("gridcell", { name: "Sunday, March 15, 2026" });
    expect(within(selectedDay).getByText("15")).toBeInTheDocument();
    await waitFor(() => expect(selectedDay).toHaveFocus());
    await waitFor(() => {
      expectCalendarWeekdayHeaders(within(overlay).getByRole("grid", { name: "Calendrier" }), [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ]);
    });
    expect(overlay.querySelector('[aria-live="polite"]')).toHaveTextContent("March 2026");
    await ensureDatepickerMenuClosed(canvasElement);
  },
};

export const SegmentedField: Story = {
  tags: ["!autodocs"],
  name: "Segmented field: typing, navigation, and a11y (7 phases)",
  render: (args) => ({
    props: { ...args },
    template: segmentedFieldPhasesTemplate,
  }),
  play: async ({ canvasElement }) => {
    const phaseRoot = (phaseIndex: number): HTMLElement => {
      const root = canvasElement.querySelector(`[data-story-segmented-phase="${phaseIndex}"]`);
      if (!root) {
        throw new globalThis.Error(`Missing segmented phase root ${phaseIndex}.`);
      }
      return root as HTMLElement;
    };

    const phase1 = phaseRoot(1);
    const field1 = within(phase1).getByRole("group");
    field1.focus();
    expect(within(field1).getByText(DATEPICKER_DEFAULT_PLACEHOLDER)).toBeVisible();
    expect(field1.querySelectorAll(".segment")).toHaveLength(0);
    expect(field1).not.toHaveAttribute("aria-description");
    expect(field1).not.toHaveAttribute("aria-activedescendant");

    const phase2 = phaseRoot(2);
    const canvas2 = within(phase2);
    const field2 = canvas2.getByRole("group") as HTMLElement;
    field2.focus();
    for (const digit of "07092019") {
      await userEvent.keyboard(digit);
    }
    await waitFor(
      () => {
        const segmented = phase2.querySelector(".segmented-date-field");
        expect(normalizedSegmentedDateText(segmented)).toContain("2019");
      },
      { timeout: 5000 },
    );
    field2.blur();
    field2.focus();
    await waitFor(() => {
      const description = field2.getAttribute("aria-description");
      expect(description).toBeTruthy();
      expect(description!.toLowerCase()).toMatch(/septembre|2019/);
    });
    expect(field2.getAttribute("aria-activedescendant")).toBeNull();
    const segmentsBeforeArrow = phase2.querySelectorAll(".segmented-date-field .segment");
    for (const segment of Array.from(segmentsBeforeArrow)) {
      expect(segment.getAttribute("aria-hidden")).toBe("true");
    }
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => {
      expect(field2.getAttribute("aria-description")).toBeNull();
      expect(field2.getAttribute("aria-activedescendant")).toBe("seg-sf-2-segment-month");
    });
    const monthSegment = phase2.querySelector("#seg-sf-2-segment-month");
    expect(monthSegment?.getAttribute("aria-hidden")).toBeNull();
    const phase3 = phaseRoot(3);
    const canvas3 = within(phase3);
    const field3 = canvas3.getByRole("group");
    field3.focus();
    expect(field3).toHaveFocus();
    await userEvent.keyboard("13");
    await waitFor(() => {
      const segmented = phase3.querySelector(".segmented-date-field");
      const compact = segmented?.textContent?.replace(/\s/g, "") ?? "";
      expect(compact.startsWith("13")).toBe(true);
    });
    expect(field3).toHaveFocus();
    const phase4 = phaseRoot(4);
    const canvas4 = within(phase4);
    const field4 = canvas4.getByRole("group");
    await userEvent.click(field4);
    field4.focus();
    await userEvent.keyboard("2");
    await waitFor(() => {
      const daySegment = phase4.querySelectorAll(".segment")[0];
      expect(normalizedSegmentedDateText(daySegment)).toMatch(/^02$/);
    });
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await waitFor(() => {
      const yearSegment = phase4.querySelectorAll(".segment")[2];
      expect(yearSegment?.classList.contains("segment--active")).toBe(true);
      expect(normalizedSegmentedDateText(yearSegment)).toMatch(/^a{4}$/);
    });
    await userEvent.keyboard("13");
    await waitFor(() => {
      const segments = phase4.querySelectorAll(".segment");
      expect(normalizedSegmentedDateText(segments[0])).toMatch(/^02$/);
      expect(normalizedSegmentedDateText(segments[1])).toMatch(/^mm$/);
      expect(normalizedSegmentedDateText(segments[2])).toContain("13");
    });
    await waitFor(() => {
      const segments = phase4.querySelectorAll(".segment");
      expect(segments[2]?.classList.contains("segment--active")).toBe(true);
    });
    expect(field4).toHaveFocus();
    const phase5 = phaseRoot(5);
    const canvas5 = within(phase5);
    const field5 = canvas5.getByRole("group");
    field5.focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(within(field5).getByText(DATEPICKER_DEFAULT_PLACEHOLDER)).toBeVisible();
    await userEvent.keyboard("1992");
    await waitFor(
      () => {
        const segments = phase5.querySelectorAll(".segment");
        expect(segments.length).toBe(3);
        expect(normalizedSegmentedDateText(segments[0])).toMatch(/^jj$/);
        expect(normalizedSegmentedDateText(segments[1])).toMatch(/^mm$/);
        expect(normalizedSegmentedDateText(segments[2])).toContain("1992");
      },
      { timeout: 5000 },
    );
    expect(field5).toHaveFocus();
    const phase6 = phaseRoot(6);
    const canvas6 = within(phase6);
    const field6 = canvas6.getByRole("group");
    field6.focus();
    await userEvent.keyboard("1");
    await waitFor(() => {
      expect(phase6.querySelector(".segment--active")?.textContent?.trim()).toBe("01");
    });
    await userEvent.keyboard("{Backspace}");
    await waitFor(() => {
      expect(within(field6).getByText(DATEPICKER_DEFAULT_PLACEHOLDER)).toBeVisible();
      expect(field6.querySelectorAll(".segment")).toHaveLength(0);
    });
    expect(field6).toHaveFocus();

    const phase7 = phaseRoot(7);
    const field7 = within(phase7).getByRole("group");
    field7.focus();
    await userEvent.keyboard("1");
    const activeSegment = () => field7.querySelector(".segment--active");
    await waitFor(() => expect(activeSegment()).toHaveTextContent(/^01$/));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(activeSegment()).toHaveTextContent(/^mm$/));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(activeSegment()).toHaveTextContent(/^aaaa$/));
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(activeSegment()).toHaveTextContent(/^mm$/));
    expect(field7).toHaveFocus();
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    error: true,
    hasAssistiveText: true,
    assistiveTextLabel: "Error message",
    assistiveTextAppearance: "error",
    showAssistiveIcon: true,
  },
  render: Default.render,
};

export const Disabled: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    disabled: true,
  },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvasElement.querySelector(".segmented-date-field") as HTMLElement | null;
    expect(field).toBeInTheDocument();
    expect(field).toHaveAttribute("tabindex", "-1");
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.tab();
    expect(canvas.queryByTestId("right-icon")).toBeInTheDocument();
  },
};

export const CalendarConstraints: Story = {
  name: "Calendar constraints: min, max, range, and disabledDates (4 instances)",
  tags: ["skip-ci", "!autodocs"],
  render: (args) => ({
    props: {
      ...args,
      constraintStoryMinJune152024: new Date(2024, 5, 15),
      constraintStoryMaxJune252024: new Date(2024, 5, 25),
      constraintStoryDisabledJune182024: [new Date(2024, 5, 18), new Date(2024, 5, 19)],
    },
    template: calendarConstraintsTemplate,
  }),
  play: async ({ canvasElement }) => {
    const constraintHost = (name: string): HTMLElement => {
      const root = canvasElement.querySelector(`[data-constraint-root="${name}"]`);
      if (!root) {
        throw new globalThis.Error(`Missing constraint root ${name}.`);
      }
      return root as HTMLElement;
    };

    const phaseMin = constraintHost("min");
    const overlayMin = await typeJuneFifteenAndOpenDayGridOverlay(phaseMin);
    const day10 = dayCellButtonJune2024(overlayMin, 10);
    const day15 = dayCellButtonJune2024(overlayMin, 15);
    expect(day10).toBeTruthy();
    expect(day10).toBeDisabled();
    expect(day15).toBeTruthy();
    expect(day15).not.toBeDisabled();
    await ensureDatepickerMenuClosed(canvasElement);

    const phaseMax = constraintHost("max");
    const overlayMax = await typeJuneFifteenAndOpenDayGridOverlay(phaseMax);
    const day25 = dayCellButtonJune2024(overlayMax, 25);
    const day30 = dayCellButtonJune2024(overlayMax, 30);
    expect(day25).toBeTruthy();
    expect(day25).not.toBeDisabled();
    expect(day30).toBeTruthy();
    expect(day30).toBeDisabled();
    await ensureDatepickerMenuClosed(canvasElement);

    const phaseRange = constraintHost("range");
    const overlayRange = await typeJuneFifteenAndOpenDayGridOverlay(phaseRange);
    const day10Range = dayCellButtonJune2024(overlayRange, 10);
    const day20Range = dayCellButtonJune2024(overlayRange, 20);
    const day30Range = dayCellButtonJune2024(overlayRange, 30);
    expect(day10Range).toBeTruthy();
    expect(day10Range).toBeDisabled();
    expect(day20Range).toBeTruthy();
    expect(day20Range).not.toBeDisabled();
    expect(day30Range).toBeTruthy();
    expect(day30Range).toBeDisabled();
    await ensureDatepickerMenuClosed(canvasElement);

    const phaseDisabled = constraintHost("disabled");
    const overlayDisabled = await typeJuneFifteenAndOpenDayGridOverlay(phaseDisabled);
    const day17 = dayCellButtonJune2024(overlayDisabled, 17);
    const day18 = dayCellButtonJune2024(overlayDisabled, 18);
    const day19 = dayCellButtonJune2024(overlayDisabled, 19);
    const day20Disabled = dayCellButtonJune2024(overlayDisabled, 20);
    expect(day17).toBeTruthy();
    expect(day17).not.toBeDisabled();
    expect(day18).toBeTruthy();
    expect(day18).toBeDisabled();
    expect(day19).toBeTruthy();
    expect(day19).toBeDisabled();
    expect(day20Disabled).toBeTruthy();
    expect(day20Disabled).not.toBeDisabled();
  },
};

export const SmokeOpenMenuFlows: Story = {
  tags: ["!autodocs"],
  name: "Smoke: open, confirm selection, then Esc closes",
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", { name: calendarTriggerAccessibleName });

    await userEvent.click(calendarButton);
    await waitFor(() => {
      const overlay = getStoryOverlayRoot(canvasElement);
      expect(overlay?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    let overlay = getStoryOverlayRoot(canvasElement) as HTMLElement;
    const dayButtons = overlay.querySelectorAll("rte-datepicker-menu .day-cell");
    expect(dayButtons.length).toBeGreaterThan(0);
    await userEvent.click(dayButtons[10] as HTMLElement);
    await userEvent.click(within(overlay).getByRole("button", { name: /confirmer/i }));
    await waitFor(() => {
      expect(overlay.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });

    calendarButton.focus();
    fireEvent.keyDown(calendarButton, { key: "Enter" });
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    overlay = getStoryOverlayRoot(canvasElement) as HTMLElement;
    await waitFor(() => {
      const activeDayButton = overlay.querySelector(
        'rte-datepicker-menu .day-cell[data-datepicker-active="true"]',
      ) as HTMLButtonElement | null;
      expect(activeDayButton).toBeInTheDocument();
      expect(activeDayButton).toHaveFocus();
    });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => {
      expect(overlay.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(calendarButton).toHaveFocus();
    });
  },
};

export const OverlayChromeAndTabOrder: Story = {
  name: "Overlay: view modes + Tab order (day and month views)",
  render: Default.render,
  tags: ["skip-ci", "!autodocs"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", { name: calendarTriggerAccessibleName });

    await userEvent.click(calendarButton);
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    let overlay = getStoryOverlayRoot(canvasElement) as HTMLElement;
    await waitFor(() => {
      const activeDayButton = overlay.querySelector(
        'rte-datepicker-menu .day-cell[data-datepicker-active="true"]',
      ) as HTMLButtonElement | null;
      expect(activeDayButton).toBeInTheDocument();
      expect(activeDayButton).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(overlay).getByRole("button", { name: /^annuler$/i })).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(overlay).getByRole("button", { name: /^confirmer$/i })).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(overlay).getByRole("button", { name: /année précédente/i })).toHaveFocus();
    });
    await ensureDatepickerMenuClosed(canvasElement);

    await userEvent.click(calendarButton);
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    overlay = getStoryOverlayRoot(canvasElement) as HTMLElement;
    const menuOverlay = within(overlay);
    expect(menuOverlay.getByRole("button", { name: /année précédente/i })).toBeInTheDocument();
    expect(menuOverlay.getByRole("button", { name: /mois précédent/i })).toBeInTheDocument();
    expect(menuOverlay.getByRole("button", { name: /mois suivant/i })).toBeInTheDocument();
    expect(menuOverlay.getByRole("button", { name: /année suivante/i })).toBeInTheDocument();
    expect(overlay.querySelector(".rte-datepicker-day-grid")).toBeInTheDocument();
    const dayHeaderLabel = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(dayHeaderLabel).toBeTruthy();
    await userEvent.click(dayHeaderLabel!);
    await waitFor(() => {
      expect(overlay.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });
    expect(overlay.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument();
    expect(menuOverlay.queryAllByRole("button", { name: /année précédente/i })).toHaveLength(1);
    expect(menuOverlay.queryAllByRole("button", { name: /année suivante/i })).toHaveLength(1);
    expect(menuOverlay.queryByRole("button", { name: /mois précédent/i })).not.toBeInTheDocument();
    expect(menuOverlay.queryByRole("button", { name: /mois suivant/i })).not.toBeInTheDocument();
    const yearHeaderLabel = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(yearHeaderLabel).toBeTruthy();
    await userEvent.click(yearHeaderLabel!);
    await waitFor(() => {
      expect(overlay.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument();
    });
    expect(overlay.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument();
    expect(menuOverlay.getByText("Sélectionner une année")).toBeInTheDocument();
    expect(menuOverlay.getByRole("button", { name: /décennie précédente/i })).toBeInTheDocument();
    expect(menuOverlay.getByRole("button", { name: /décennie suivante/i })).toBeInTheDocument();
    expect(overlay.querySelector(".month-label-static")).toBeInTheDocument();
    expect(overlay.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument();
    expect(overlay.querySelectorAll("rte-datepicker-menu .year-cell").length).toBe(11);
    await ensureDatepickerMenuClosed(canvasElement);

    await userEvent.click(calendarButton);
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    overlay = getStoryOverlayRoot(canvasElement) as HTMLElement;
    await waitFor(() => {
      const active = overlay.querySelector(
        'rte-datepicker-menu .day-cell[data-datepicker-active="true"]',
      ) as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const activeDayButton = overlay.querySelector(
      'rte-datepicker-menu .day-cell[data-datepicker-active="true"]',
    ) as HTMLButtonElement | null;
    await userEvent.tab();
    const cancelButton = within(overlay).getByRole("button", { name: /^annuler$/i });
    expect(cancelButton).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(cancelButton).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(activeDayButton).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => {
      const nextActive = overlay.querySelector(
        'rte-datepicker-menu .day-cell[data-datepicker-active="true"]',
      ) as HTMLButtonElement | null;
      expect(nextActive).toBeInTheDocument();
      expect(nextActive).toHaveFocus();
      expect(nextActive).not.toBe(activeDayButton);
    });
    await ensureDatepickerMenuClosed(canvasElement);

    await userEvent.click(calendarButton);
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    overlay = getStoryOverlayRoot(canvasElement) as HTMLElement;
    const monthHeaderButton = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(monthHeaderButton).toBeTruthy();
    await userEvent.click(monthHeaderButton!);
    await waitFor(() => {
      expect(overlay.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });
    const activeMonthCell = overlay.querySelector(
      "rte-datepicker-menu .month-cell[data-datepicker-active='true']:not([disabled])",
    ) as HTMLButtonElement | null;
    expect(activeMonthCell).toBeTruthy();
    await waitFor(() => {
      expect(activeMonthCell).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(overlay).getByRole("button", { name: /^annuler$/i })).toHaveFocus();
    });
    await userEvent.tab({ shift: true });
    expect(activeMonthCell).toHaveFocus();
    const nextYearNav = within(overlay).getByRole("button", { name: /année suivante/i });
    await userEvent.tab({ shift: true });
    expect(nextYearNav).toHaveFocus();
    await userEvent.tab();
    expect(activeMonthCell).toHaveFocus();
  },
};

export const OpenCalendarAndHeaderSync: Story = {
  name: "Open calendar: partial input vs full date header",
  tags: ["skip-ci", "!autodocs"],
  render: (args) => ({
    props: { ...args },
    template: openCalendarHeaderSyncTemplate,
  }),
  play: async ({ canvasElement }) => {
    const partialRoot = canvasElement.querySelector('[data-story-open-header="partial"]') as HTMLElement;
    const fullRoot = canvasElement.querySelector('[data-story-open-header="full"]') as HTMLElement;
    expect(partialRoot).toBeTruthy();
    expect(fullRoot).toBeTruthy();

    const partialCanvas = within(partialRoot);
    const partialField = partialCanvas.getByRole("group");
    partialField.focus();
    await userEvent.keyboard("12");
    await userEvent.click(partialCanvas.getByRole("button", { name: calendarTriggerAccessibleName }));
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    await ensureDatepickerMenuClosed(canvasElement);

    await typeSegmentedDdMmYyyyDigits(fullRoot, "13021992", ["13", "02", "1992"]);
    const overlay = await openDayPickerOverlay(fullRoot);
    const monthHeader = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
    expect(monthHeader).toBeTruthy();
    expect(monthHeader?.textContent ?? "").toMatch(/février/i);
    expect(monthHeader?.textContent ?? "").toContain("1992");
    await waitFor(() => {
      const activeDay = overlay.querySelector(
        'rte-datepicker-menu .day-cell[data-datepicker-active="true"]',
      ) as HTMLElement | null;
      expect(activeDay).toHaveAccessibleName("jeudi 13 février 1992");
    });
  },
};

export const MonthGridKeyboardNavigation: Story = {
  name: "Month grid: ArrowLeft, ArrowRight, ArrowUp (year boundaries)",
  render: Default.render,
  tags: ["skip-ci", "!autodocs"],
  play: async ({ canvasElement }) => {
    await playMonthGridKeyboardScenario(canvasElement, {
      typedDigits: "15012024",
      segmentedWaitContains: ["2024"],
      activeMonthBeforeKey: /janvier/i,
      key: "{ArrowLeft}",
      expectHeaderYear: "2023",
      expectActiveMonthAfter: /décembre/i,
      segmentedFinalContains: ["15", "01", "2024"],
    });
    await ensureDatepickerMenuClosed(canvasElement);
    await playMonthGridKeyboardScenario(canvasElement, {
      typedDigits: "15122024",
      segmentedWaitContains: ["2024"],
      activeMonthBeforeKey: /décembre/i,
      key: "{ArrowRight}",
      expectHeaderYear: "2025",
      expectActiveMonthAfter: /janvier/i,
      segmentedFinalContains: ["15", "12", "2024"],
    });
    await ensureDatepickerMenuClosed(canvasElement);
    await playMonthGridKeyboardScenario(canvasElement, {
      typedDigits: "15012024",
      segmentedWaitContains: ["2024"],
      activeMonthBeforeKey: /janvier/i,
      key: "{ArrowUp}",
      expectHeaderYear: "2023",
      expectActiveMonthAfter: /octobre/i,
      segmentedFinalContains: ["2024"],
    });
  },
};

export const YearGridKeyboardNavigation: Story = {
  tags: ["!autodocs"],
  name: "Year grid: ArrowLeft and ArrowRight (decade paging)",
  render: Default.render,
  play: async ({ canvasElement }) => {
    await playYearGridKeyboardScenario(canvasElement, {
      typedDigits: "15062024",
      segmentedWaitContains: ["2024"],
      initialDecadePattern: /2020\s*[–-]\s*2030/,
      targetYearLabel: /^2020$/,
      key: "{ArrowLeft}",
      expectDecadeAfterPattern: /2010\s*[–-]\s*2020/,
      expectActiveYearTrimmed: "2019",
    });
    await ensureDatepickerMenuClosed(canvasElement);
    await playYearGridKeyboardScenario(canvasElement, {
      typedDigits: "15062024",
      segmentedWaitContains: ["2024"],
      initialDecadePattern: /2020\s*[–-]\s*2030/,
      targetYearLabel: /^2030$/,
      key: "{ArrowRight}",
      expectDecadeAfterPattern: /2030\s*[–-]\s*2040/,
      expectActiveYearTrimmed: "2031",
    });
  },
};

export const DayGridAnchorAndMonthChevron: Story = {
  tags: ["!autodocs"],
  name: "Day grid: anchor month navigation + chevron cell count",
  render: Default.render,
  play: async ({ canvasElement }) => {
    let overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "31012025",
      waitContains: ["31", "2025"],
    });
    let nextMonthButton = within(overlay).getByRole("button", { name: /mois suivant/i });
    await userEvent.click(nextMonthButton);
    await waitFor(() => {
      const feb28 = findDayGridCellButton(overlay, 28, "current-month");
      expect(feb28).toBeTruthy();
      expect(feb28?.closest('[role="gridcell"]')?.getAttribute("aria-selected")).toBe("true");
    });
    await userEvent.click(nextMonthButton);
    await waitFor(() => {
      const mar31 = findDayGridCellButton(overlay, 31, "current-month");
      expect(mar31).toBeTruthy();
      expect(mar31?.closest('[role="gridcell"]')?.getAttribute("aria-selected")).toBe("true");
    });
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "31012024",
      waitContains: ["31", "2024"],
    });
    nextMonthButton = within(overlay).getByRole("button", { name: /mois suivant/i });
    await userEvent.click(nextMonthButton);
    await waitFor(() => {
      const feb29 = findDayGridCellButton(overlay, 29, "current-month");
      expect(feb29).toBeTruthy();
      expect(feb29?.closest('[role="gridcell"]')?.getAttribute("aria-selected")).toBe("true");
    });
    await userEvent.click(nextMonthButton);
    await waitFor(() => {
      const mar31Leap = findDayGridCellButton(overlay, 31, "current-month");
      expect(mar31Leap).toBeTruthy();
      expect(mar31Leap?.closest('[role="gridcell"]')?.getAttribute("aria-selected")).toBe("true");
    });
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "01022021",
      waitContains: ["2021"],
    });
    expect(overlay.querySelectorAll(".rte-datepicker-day-grid .day-cell").length).toBe(28);
    await userEvent.click(within(overlay).getByRole("button", { name: /mois suivant/i }));
    await waitFor(() => {
      const monthHeader = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
      expect(monthHeader?.textContent ?? "").toMatch(/mars/i);
      expect(monthHeader?.textContent ?? "").toContain("2021");
    });
    expect(overlay.querySelectorAll(".rte-datepicker-day-grid .day-cell").length).toBe(35);
  },
};

export const DayGridLayout: Story = {
  name: "Day grid: row counts (Feb 2021, March 2026, March with April pending)",
  render: Default.render,
  tags: ["skip-ci", "!autodocs"],
  play: async ({ canvasElement }) => {
    let overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "15022021",
      waitContains: ["2021"],
      assertHeader(overlayInner) {
        const monthHeader = overlayInner.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
        expect(monthHeader?.textContent ?? "").toMatch(/février/i);
        expect(monthHeader?.textContent ?? "").toContain("2021");
      },
    });
    expect(overlay.querySelectorAll(".rte-datepicker-day-grid .day-cell").length).toBe(28);
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "15032026",
      waitContains: ["2026"],
      assertHeader(overlayInner) {
        const monthHeader = overlayInner.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
        expect(monthHeader?.textContent ?? "").toMatch(/mars/i);
        expect(monthHeader?.textContent ?? "").toContain("2026");
      },
    });
    expect(overlay.querySelectorAll(".rte-datepicker-day-grid .day-cell").length).toBe(42);
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "10042026",
      waitContains: ["2026"],
      assertHeader(overlayInner) {
        expect(dayGridMonthHeaderText(overlayInner)).toMatch(/avril/i);
      },
    });
    await arrowLeftUntilMonthHeaderMatches(overlay, /mars/i);
    expect(dayGridMonthHeaderText(overlay)).toContain("2026");
    expect(overlay.querySelectorAll(".rte-datepicker-day-grid .day-cell").length).toBe(42);
  },
};

export const DayGridKeyboardAndBoundaries: Story = {
  tags: ["!autodocs"],
  name: "Day grid: keyboard navigation and month boundaries",
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    let overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "15052026",
      waitContains: ["2026"],
      assertHeader(overlayInner) {
        expect(dayGridMonthHeaderText(overlayInner)).toMatch(/mai/i);
      },
    });
    await arrowRightUntilMonthHeaderMatches(overlay, /juin/i);
    expect(dayGridMonthHeaderText(overlay)).toContain("2026");
    await waitFor(() => {
      expect(activeDayCellLabelText(overlay)).toBe("1");
    });
    await waitFor(() => {
      const activeButton = overlay.querySelector(
        '.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])',
      ) as HTMLButtonElement | null;
      expect(activeButton).toHaveFocus();
    });
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => {
      expect(dayGridMonthHeaderText(overlay)).toMatch(/juin/i);
      expect(activeDayCellLabelText(overlay)).toBe("2");
    });
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "01032025",
      waitContains: ["2025"],
    });
    const monthHeaderBefore = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
    expect(monthHeaderBefore?.textContent ?? "").toMatch(/mars/i);
    const february26Cell = findDayGridCellButton(overlay, 26, "leading-or-trailing");
    if (!february26Cell) {
      throw new globalThis.Error("Expected February 26 2025 to appear in the March 2025 grid.");
    }
    await userEvent.click(february26Cell);
    await waitFor(() => {
      const monthHeaderAfter = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
      expect(monthHeaderAfter?.textContent ?? "").toMatch(/février/i);
      expect(monthHeaderAfter?.textContent ?? "").toContain("2025");
    });
    await waitFor(() => {
      const selectedFeb26 = findDayGridCellButton(overlay, 26, "current-month");
      expect(selectedFeb26?.closest('[role="gridcell"]')?.getAttribute("aria-selected")).toBe("true");
    });
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "07092019",
      waitContains: ["2019"],
      assertHeader(overlayInner) {
        expect(
          (overlayInner.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null)?.textContent ?? "",
        ).toMatch(/septembre/i);
      },
    });
    const september7Cell = findDayGridCellButton(overlay, 7, "current-month");
    if (!september7Cell) {
      throw new globalThis.Error("Expected 7 September 2019 in the grid.");
    }
    expect(september7Cell.closest('[role="gridcell"]')).toHaveAttribute("aria-selected", "true");
    const august26Cell = findDayGridCellButton(overlay, 26, "leading-or-trailing");
    if (!august26Cell) {
      throw new globalThis.Error("Expected August 26 2019 in the September 2019 grid.");
    }
    august26Cell.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => {
      const monthHeader = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
      expect(monthHeader?.textContent ?? "").toMatch(/août/i);
      expect(monthHeader?.textContent ?? "").toContain("2019");
    });
    await waitFor(() => {
      const activeAugust25 = findDayGridCellButton(overlay, 25, "current-month");
      expect(activeAugust25?.getAttribute("data-datepicker-active")).toBe("true");
    });
    let segmentedField = canvasElement.querySelector(".segmented-date-field");
    let compactField = normalizedSegmentedDateText(segmentedField);
    expect(compactField).toContain("07");
    expect(compactField).toContain("09");
    expect(compactField).toContain("2019");
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "07092019",
      waitContains: ["2019"],
      assertHeader(overlayInner) {
        expect(
          (overlayInner.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null)?.textContent ?? "",
        ).toMatch(/septembre/i);
      },
    });
    const september7BeforeRight = findDayGridCellButton(overlay, 7, "current-month");
    if (!september7BeforeRight) {
      throw new globalThis.Error("Expected 7 September 2019 in the grid.");
    }
    expect(september7BeforeRight.closest('[role="gridcell"]')).toHaveAttribute("aria-selected", "true");
    const dayCellButtons = Array.from(
      overlay.querySelectorAll(".rte-datepicker-day-grid .day-cell"),
    ) as HTMLButtonElement[];
    const lastGridCell = dayCellButtons[dayCellButtons.length - 1];
    if (!lastGridCell || lastGridCell.disabled) {
      throw new globalThis.Error("Expected a focusable last grid cell.");
    }
    lastGridCell.focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => {
      const monthHeaderAfterRight = overlay.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
      expect(monthHeaderAfterRight?.textContent ?? "").toMatch(/octobre/i);
      expect(monthHeaderAfterRight?.textContent ?? "").toContain("2019");
    });
    await waitFor(() => {
      const activeAfterRight = overlay.querySelector(
        '.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]',
      ) as HTMLButtonElement | null;
      expect(activeAfterRight ? dayCellVisibleLabelText(activeAfterRight) : "").toBe("7");
      expect(activeAfterRight).toHaveAccessibleName("lundi 7 octobre 2019");
    });
    segmentedField = canvasElement.querySelector(".segmented-date-field");
    compactField = normalizedSegmentedDateText(segmentedField);
    expect(compactField).toContain("07");
    expect(compactField).toContain("09");
    expect(compactField).toContain("2019");
    await ensureDatepickerMenuClosed(canvasElement);

    overlay = await openDayGridAfterTyping(canvasElement, {
      digits: "07092019",
      waitContains: ["2019"],
    });
    const nextMonthButton = within(overlay).getByRole("button", { name: /mois suivant/i });
    await userEvent.click(nextMonthButton);
    await waitFor(() => {
      const monthHeaderAfterChevron = overlay.querySelector(
        '[data-datepicker-tab="month-label"]',
      ) as HTMLElement | null;
      expect(monthHeaderAfterChevron?.textContent ?? "").toMatch(/octobre/i);
    });
    const sept7AfterChevron = findDayGridCellButton(overlay, 7, "leading-or-trailing");
    expect(sept7AfterChevron?.closest('[role="gridcell"]')?.getAttribute("aria-selected")).not.toBe("true");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });
    await userEvent.click(canvas.getByRole("button", { name: calendarTriggerAccessibleName }));
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).toBeInTheDocument();
    });
    const overlayAgain = getStoryOverlayRoot(canvasElement) as HTMLElement;
    const sept7Open = findDayGridCellButton(overlayAgain, 7, "current-month");
    expect(sept7Open?.closest('[role="gridcell"]')?.getAttribute("aria-selected")).toBe("true");
    const august26Again = findDayGridCellButton(overlayAgain, 26, "leading-or-trailing");
    if (!august26Again) {
      throw new globalThis.Error("Expected August 26 2019 in the September 2019 grid.");
    }
    august26Again.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => {
      const monthHeader = overlayAgain.querySelector('[data-datepicker-tab="month-label"]') as HTMLElement | null;
      expect(monthHeader?.textContent ?? "").toMatch(/août/i);
    });
    segmentedField = canvasElement.querySelector(".segmented-date-field");
    compactField = normalizedSegmentedDateText(segmentedField);
    expect(compactField).toContain("07");
    expect(compactField).toContain("09");
    expect(compactField).toContain("2019");
    await ensureDatepickerMenuClosed(canvasElement);
  },
};

export const PendingVersusCommitted: Story = {
  tags: ["!autodocs"],
  name: "Pending vs committed: hasActions false + restore flows",
  render: (args) => ({
    props: { ...args },
    template: pendingVersusCommittedTemplate,
  }),
  play: async ({ canvasElement }) => {
    const immediateRoot = canvasElement.querySelector('[data-pending-root="immediate"]') as HTMLElement;
    const restoreRoot = canvasElement.querySelector('[data-pending-root="restore"]') as HTMLElement;
    expect(immediateRoot).toBeTruthy();
    expect(restoreRoot).toBeTruthy();

    const overlayImmediate = await typeJuneFifteenAndOpenDayGridOverlay(immediateRoot);
    expect(within(overlayImmediate).queryAllByRole("button", { name: /^(Annuler|Confirmer)$/ })).toHaveLength(0);
    const day20Immediate = dayCellButtonJune2024(overlayImmediate, 20);
    expect(day20Immediate).toBeTruthy();
    await userEvent.click(day20Immediate!);
    await waitFor(() => {
      expect(overlayImmediate.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });
    const compactImmediate = normalizedSegmentedDateText(immediateRoot.querySelector(".segmented-date-field"));
    expect(compactImmediate).toContain("20");
    expect(compactImmediate).toContain("06");
    expect(compactImmediate).toContain("2024");

    const restoreCanvas = within(restoreRoot);
    await typeJuneFifteen2024(restoreRoot);
    let overlay = await openDayPickerOverlay(restoreRoot);
    let day20 = dayCellButtonJune2024(overlay, 20);
    expect(day20).toBeTruthy();
    await userEvent.click(day20!);
    let segmentedBefore = restoreRoot.querySelector(".segmented-date-field");
    expect(normalizedSegmentedDateText(segmentedBefore)).toContain("20");
    await userEvent.click(restoreCanvas.getByRole("button", { name: /^outside$/i }));
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });
    let segmentedAfter = restoreRoot.querySelector(".segmented-date-field");
    let compactAfter = normalizedSegmentedDateText(segmentedAfter);
    expect(compactAfter).toContain("15");
    expect(compactAfter).toContain("06");
    expect(compactAfter).toContain("2024");

    overlay = await openDayPickerOverlay(restoreRoot);
    day20 = dayCellButtonJune2024(overlay, 20);
    expect(day20).toBeTruthy();
    await userEvent.click(day20!);
    segmentedBefore = restoreRoot.querySelector(".segmented-date-field");
    expect(normalizedSegmentedDateText(segmentedBefore)).toContain("20");
    day20!.focus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });
    segmentedAfter = restoreRoot.querySelector(".segmented-date-field");
    compactAfter = normalizedSegmentedDateText(segmentedAfter);
    expect(compactAfter).toContain("15");
    expect(compactAfter).toContain("06");
    expect(compactAfter).toContain("2024");

    overlay = await openDayPickerOverlay(restoreRoot);
    day20 = dayCellButtonJune2024(overlay, 20);
    expect(day20).toBeTruthy();
    await userEvent.click(day20!);
    await userEvent.click(within(overlay).getByRole("button", { name: /^annuler$/i }));
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });
    segmentedAfter = restoreRoot.querySelector(".segmented-date-field");
    compactAfter = normalizedSegmentedDateText(segmentedAfter);
    expect(compactAfter).toContain("15");
    expect(compactAfter).toContain("06");
    expect(compactAfter).toContain("2024");

    overlay = await openDayPickerOverlay(restoreRoot);
    day20 = dayCellButtonJune2024(overlay, 20);
    expect(day20).toBeTruthy();
    await userEvent.click(day20!);
    segmentedBefore = restoreRoot.querySelector(".segmented-date-field");
    expect(normalizedSegmentedDateText(segmentedBefore)).toContain("20");
    await userEvent.click(restoreCanvas.getByRole("group"));
    await waitFor(() => {
      expect(getStoryOverlayRoot(canvasElement)?.querySelector("rte-datepicker-menu")).not.toBeInTheDocument();
    });
    segmentedAfter = restoreRoot.querySelector(".segmented-date-field");
    compactAfter = normalizedSegmentedDateText(segmentedAfter);
    expect(compactAfter).toContain("15");
    expect(compactAfter).toContain("06");
    expect(compactAfter).toContain("2024");
  },
};
