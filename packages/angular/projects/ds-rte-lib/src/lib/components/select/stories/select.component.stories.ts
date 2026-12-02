import { Component, signal } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import type { SelectOption } from "@design-system-rte/core/components/select/select.interface";
import {
  TESTING_DOWN_KEY,
  TESTING_ENTER_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import type { Meta, StoryObj } from "@storybook/angular";
import { moduleMetadata } from "@storybook/angular";
import { fn, userEvent, waitFor, within, expect } from "@storybook/test";

import { focusElementBeforeComponent } from "../../../../../../../.storybook/testing/testing.utils";
import { SelectFooterDirective } from "../select-footer.directive";
import { SelectHeaderDirective } from "../select-header.directive";
import { SelectComponent } from "../select.component";

type CurveFamily = "load" | "generation" | "price";

const CURVE_FAMILY_OPTIONS = [
  { value: "load", label: "Charge" },
  { value: "generation", label: "Génération" },
  { value: "price", label: "Prix" },
] as const satisfies readonly SelectOption<CurveFamily>[];

@Component({
  selector: "select-typed-values-host",
  imports: [SelectComponent],
  standalone: true,
  template: `
    <div data-testid="typed-select-host" style="display: flex; flex-direction: column; gap: 24px;">
      <section>
        <rte-select
          id="typed-select-single"
          [label]="'Famille de courbe (simple)'"
          [options]="curveOptions"
          [value]="selectedCurve()"
          (valueChange)="onSingleChange($event)"
        />
        <p style="margin: 8px 0 0; font-family: Arial;" data-testid="typed-single-value">
          Valeur typée : <strong>{{ selectedCurve() }}</strong>
        </p>
      </section>
      <section>
        <rte-select
          id="typed-select-multiple"
          [label]="'Familles de courbe (multiple)'"
          [options]="curveOptions"
          [multiple]="true"
          [withSelectAll]="true"
          [value]="selectedCurves()"
          (valueChange)="onMultipleChange($event)"
        />
        <p style="margin: 8px 0 0; font-family: Arial;" data-testid="typed-multiple-value">
          Valeurs typées : <strong>{{ selectedCurvesLabel() }}</strong>
        </p>
      </section>
    </div>
  `,
})
class SelectTypedValuesHostComponent {
  readonly curveOptions: SelectOption<CurveFamily>[] = [...CURVE_FAMILY_OPTIONS];
  readonly selectedCurve = signal<CurveFamily>("load");
  readonly selectedCurves = signal<CurveFamily[]>(["load", "generation"]);

  readonly selectedCurvesLabel = () => this.selectedCurves().join(", ");

  onSingleChange(value: CurveFamily | CurveFamily[]): void {
    if (Array.isArray(value)) {
      return;
    }
    this.selectedCurve.set(value);
  }

  onMultipleChange(value: CurveFamily | CurveFamily[]): void {
    if (!Array.isArray(value)) {
      return;
    }
    this.selectedCurves.set(value);
  }
}

const meta: Meta<SelectComponent> = {
  title: "Composants/Select/Select",
  component: SelectComponent,
  tags: ["autodocs"],
  argTypes: {
    value: { control: "text" },
    label: { control: "text" },
    labelPosition: {
      control: "select",
      options: ["top", "side"],
      description: "Position of the label relative to the textarea",
    },
    disabled: { control: "boolean" },
    valueChange: { action: "changed" },
    assistiveTextAppearance: {
      control: "select",
      options: ["description", "error", "success", "link"],
      description: "Appearance of the assistive text",
    },
    assistiveTextLink: {
      control: "text",
      description: "Link for the assistive text when appearance is 'link'",
    },
    required: {
      control: "boolean",
      description: "Whether the textarea is required",
    },
    showLabelRequirement: {
      control: "boolean",
      description: "Whether to show the requirement indicator in the label",
    },
    readOnly: {
      control: "boolean",
      description: "Whether the textarea is read-only",
    },
    options: { control: "object" },
    isError: { control: "boolean" },
    showResetButton: { control: "boolean" },
    multiple: { control: "boolean" },
    withSelectAll: { control: "boolean" },
    optionToDisplay: {
      control: "select",
      options: ["first-selected", "last-selected", "highest-selected"],
      description: "Option to display when multiple options are selected",
    },
    maxHeight: { control: { type: "number" } },
  },
  decorators: [
    moduleMetadata({
      imports: [SelectHeaderDirective, SelectFooterDirective],
    }),
  ],
};

export default meta;

type Story = StoryObj<SelectComponent>;

const mockFn = fn();

export const Default: Story = {
  args: {
    id: "my-select",
    label: "Label",
    labelId: "LabelId",
    labelPosition: "top",
    assistiveTextLabel: "Assistive text label",
    assistiveTextLink: "https://example.com",
    assistiveTextAppearance: "description",
    required: false,
    value: "option-2",
    showLabelRequirement: false,
    valueChange: (value: string | string[]) => {
      mockFn(value);
    },
    options: [
      { value: "option-1", label: "Option 1" },
      { value: "option-2", label: "Option 2" },
      { value: "option-3", label: "Option 3" },
    ],
    isError: false,
    readOnly: false,
    disabled: false,
    showResetButton: false,
    showAssistiveIcon: false,
    multiple: false,
    withSelectAll: false,
    optionToDisplay: "first-selected",
    width: "350px",
    placeholder: "Select an option",
    compactSpacing: false,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [isError]="isError"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        [maxHeight]="maxHeight"
        />
    `,
  }),
};

export const States: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <rte-select
          [id]="id"
          [label]="label"
          [options]="options"
          [assistiveTextLabel]="assistiveTextLabel"
          [isError]="true"
          [value]=""
          [placeholder]="placeholder"
        />
        <rte-select
          [id]="id + '-readonly'"
          [label]="label"
          [options]="options"
          [assistiveTextLabel]="assistiveTextLabel"
          [readOnly]="true"
          [value]="value"
          [placeholder]="placeholder"
        />
        <rte-select
          [id]="id + '-disabled'"
          [label]="label"
          [options]="options"
          [assistiveTextLabel]="assistiveTextLabel"
          [disabled]="true"
          [placeholder]="placeholder"
        />
      </div>
    `,
  }),
};

export const LabelSide: Story = {
  args: {
    ...Default.args,
    labelPosition: "side",
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="'Choisir une option'"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="'
This is a description for the select component.'"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [isError]="isError"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        [maxHeight]="maxHeight"
      />
    `,
  }),
};

export const ResetButton: Story = {
  args: {
    ...Default.args,
    value: "option-2",
    showResetButton: true,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [isError]="isError"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        [maxHeight]="maxHeight"
      />
    `,
  }),
};

export const HeaderFooter: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [options]="options"
        [value]="value"
      >
        <div select-header>Filtres</div>
        <button type="button" select-footer>Confirmer</button>
      </rte-select>
    `,
  }),
};

export const Error: Story = {
  args: {
    ...Default.args,
    assistiveTextLabel: "Error message",
    assistiveTextAppearance: "error",
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        [isError]="isError"
        (valueChange)="valueChange($event)"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        />
    `,
  }),
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    readOnly: true,
    value: "This is a read-only textarea.",
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        />
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const select = canvas.getAllByRole("combobox")[1];
    await userEvent.tab();
    expect(select).not.toHaveFocus();
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        />
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const select = canvas.getAllByRole("combobox")[1];
    await userEvent.tab();
    expect(select).not.toHaveFocus();
  },
};

export const CompactSpacing: Story = {
  args: {
    ...Default.args,
    compactSpacing: true,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        />
    `,
  }),
};

export const VisiblySelected: Story = {
  args: {
    ...Default.args,
    variant: "visibly-selected",
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        />
    `,
  }),
};

export const Multiple: Story = {
  args: {
    ...Default.args,
    multiple: true,
    value: ["option-1", "option-2"],
    withSelectAll: true,
  },
  render: (args) => {
    const options = args.options;

    const displayedValues = signal(
      args.value
        ? Array.isArray(args.value)
          ? args.value.map((val) => options.find((option) => option.value === val)?.label).join(", ")
          : options.find((option) => option.value === args.value)?.label || ""
        : "",
    );

    function handleChange(value: string[]) {
      displayedValues.set(
        value
          ? options
              .filter((option) => value.includes(option.value))
              .map((option) => option.label)
              .join(", ")
          : "",
      );
    }

    return {
      props: {
        ...args,
        handleChange,
        displayedValues,
      },
      template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="handleChange($event)"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [multiple]="multiple"
        [withSelectAll]="withSelectAll"
        [optionToDisplay]="optionToDisplay"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        />
        <span style="font-family: Arial; color: var(--content-primary);">
          Selected values : {{ displayedValues() }}
        </span>
    `,
    };
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs", "skip-ci"],
  args: {
    ...Default.args,
    value: "",
    showResetButton: true,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <rte-select
        [id]="id"
        [label]="label"
        [labelId]="labelId"
        [labelPosition]="labelPosition"
        [assistiveTextLabel]="assistiveTextLabel"
        [assistiveTextLink]="assistiveTextLink"
        [assistiveTextAppearance]="assistiveTextAppearance"
        [required]="required"
        [showLabelRequirement]="showLabelRequirement"
        [readOnly]="readOnly"
        [value]="value"
        [disabled]="disabled"
        [options]="options"
        (valueChange)="valueChange($event)"
        [showResetButton]="showResetButton"
        [showAssistiveIcon]="showAssistiveIcon"
        [width]="width"
        [placeholder]="placeholder"
        [compactSpacing]="compactSpacing"
        [variant]="variant"
        />
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const select = canvas.getAllByRole("combobox")[1];
    focusElementBeforeComponent();
    await userEvent.tab();
    expect(select).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.tab();
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => expect(select).toHaveTextContent("Option 2"));

    const clearButton = select.querySelector("rte-icon-button.clear-icon button");
    const toggleIcon = select.querySelector("rte-icon.trigger-icon-down");

    await userEvent.click(clearButton!);
    await waitFor(() => expect(select).toHaveTextContent(args.placeholder!));

    await userEvent.click(toggleIcon!);

    await userEvent.tab();

    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => expect(select).toHaveTextContent("Option 3"));
  },
};

const REACTIVE_FORM_OPTIONS = [
  { value: "option-1", label: "Option 1" },
  { value: "option-2", label: "Option 2" },
  { value: "option-3", label: "Option 3" },
];

@Component({
  selector: "select-reactive-form-host",
  imports: [ReactiveFormsModule, SelectComponent],
  standalone: true,
  template: `
    <rte-select
      label="Role"
      id="select-reactive-form"
      [options]="options"
      [showResetButton]="true"
      [formControl]="control"
    />
    <button type="button" data-testid="set-from-model" (click)="control.setValue('option-3')">Set from model</button>
    <button type="button" data-testid="toggle-disabled" (click)="toggleDisabled()">Toggle disabled</button>
    <span data-testid="model-value">{{ control.value }}</span>
    <span data-testid="model-touched">{{ control.touched }}</span>
    <span data-testid="model-status">{{ control.status }}</span>
  `,
})
class SelectReactiveFormHostComponent {
  readonly options = REACTIVE_FORM_OPTIONS;
  readonly control = new FormControl<string | null>("");

  toggleDisabled(): void {
    if (this.control.disabled) {
      this.control.enable();
    } else {
      this.control.disable();
    }
  }
}

export const ReactiveForm: Story = {
  render: () => ({
    moduleMetadata: { imports: [SelectReactiveFormHostComponent] },
    template: `<select-reactive-form-host />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const select = canvas.getAllByRole("combobox")[1];
    const modelValue = canvas.getByTestId("model-value");
    const modelTouched = canvas.getByTestId("model-touched");
    const modelStatus = canvas.getByTestId("model-status");

    const getMenuItems = () =>
      document
        .querySelector("[data-menu-id='dropdown_select_select-reactive-form']")
        ?.querySelectorAll<HTMLElement>("li[role='menuitem']");

    focusElementBeforeComponent();
    await userEvent.tab();
    expect(select).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);

    await waitFor(() => expect(getMenuItems()?.length).toBeGreaterThan(0));
    await userEvent.click(getMenuItems()![1]);

    await waitFor(() => expect(select).toHaveTextContent("Option 2"));
    await waitFor(() => expect(modelValue).toHaveTextContent("option-2"));
    await waitFor(() => expect(modelTouched).toHaveTextContent("true"));

    await userEvent.click(canvas.getByTestId("set-from-model"));
    await waitFor(() => expect(select).toHaveTextContent("Option 3"));

    await userEvent.click(canvas.getByTestId("toggle-disabled"));
    await waitFor(() => expect(modelStatus).toHaveTextContent("DISABLED"));
    expect(select).toHaveAttribute("data-disabled", "true");
  },
};

@Component({
  selector: "select-multiple-reactive-form-host",
  imports: [ReactiveFormsModule, SelectComponent],
  standalone: true,
  template: `
    <rte-select
      label="Roles"
      id="select-multiple-reactive-form"
      [options]="options"
      [multiple]="true"
      [formControl]="control"
    />
    <span data-testid="model-value">{{ control.value }}</span>
  `,
})
class SelectMultipleReactiveFormHostComponent {
  readonly options = REACTIVE_FORM_OPTIONS;
  readonly control = new FormControl<string[]>([]);
}

export const TypedOptionValues: Story = {
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        story:
          "Uses `SelectOption<CurveFamily>` and `(valueChange)` with union handlers; consumer narrows with `Array.isArray`.",
      },
    },
  },
  render: () => ({
    moduleMetadata: { imports: [SelectTypedValuesHostComponent] },
    template: `<select-typed-values-host />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = within(canvas.getByTestId("typed-select-host"));
    const singleDisplay = canvas.getByTestId("typed-single-value");
    const multipleDisplay = canvas.getByTestId("typed-multiple-value");

    expect(singleDisplay).toHaveTextContent("load");
    expect(multipleDisplay).toHaveTextContent("load, generation");

    const [singleSelect, multipleSelect] = host.getAllByRole("combobox");

    const getSingleItems = () =>
      document
        .querySelector("[data-menu-id='dropdown_select_typed-select-single']")
        ?.querySelectorAll<HTMLElement>("li[role='menuitem']");

    focusElementBeforeComponent();
    await userEvent.click(singleSelect);
    await waitFor(() => expect(getSingleItems()?.length).toBe(3));
    await userEvent.click(getSingleItems()![2]);
    await waitFor(() => expect(singleDisplay).toHaveTextContent("price"));

    const getMultipleItems = () =>
      document
        .querySelector("[data-menu-id='dropdown_select_typed-select-multiple']")
        ?.querySelectorAll<HTMLElement>("li[role='menuitem']");

    await userEvent.click(multipleSelect);
    await waitFor(() => expect(getMultipleItems()?.length).toBe(4));
    await userEvent.click(getMultipleItems()![3]);
    await waitFor(() => expect(multipleDisplay).toHaveTextContent("load, generation, price"));
  },
};

export const ReactiveFormMultiple: Story = {
  render: () => ({
    moduleMetadata: { imports: [SelectMultipleReactiveFormHostComponent] },
    template: `<select-multiple-reactive-form-host />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const select = canvas.getAllByRole("combobox")[1];
    const modelValue = canvas.getByTestId("model-value");

    const getItems = () =>
      document
        .querySelector("[data-menu-id='dropdown_select_select-multiple-reactive-form']")
        ?.querySelectorAll<HTMLElement>("li[role='menuitem']");

    focusElementBeforeComponent();
    await userEvent.tab();
    expect(select).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);

    await waitFor(() => expect(getItems()?.length).toBeGreaterThan(0));

    await userEvent.click(getItems()![0]);
    await waitFor(() => expect(modelValue).toHaveTextContent("option-1"));

    await userEvent.click(getItems()![1]);
    await waitFor(() => {
      expect(modelValue).toHaveTextContent("option-1");
      expect(modelValue).toHaveTextContent("option-2");
    });
  },
};
