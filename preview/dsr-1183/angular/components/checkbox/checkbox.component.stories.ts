import { Meta, StoryObj } from "@storybook/angular";
import { expect, userEvent, within } from "@storybook/test";

import { focusElementBeforeComponent } from "../../../../../../.storybook/testing/testing.utils";

import { CheckboxComponent } from "./checkbox.component";

const meta: Meta<CheckboxComponent> = {
  title: "Composants/Checkbox/Checkbox",
  component: CheckboxComponent,
  tags: ["autodocs"],
  argTypes: {
    labelText: {
      control: "text",
      defaultValue: "Label",
    },
    descriptionText: {
      control: "text",
      defaultValue: "Description",
    },
    isError: {
      control: "boolean",
      defaultValue: false,
    },
    isDisabled: {
      control: "boolean",
      defaultValue: false,
    },
    indeterminate: {
      control: "boolean",
      defaultValue: false,
    },
    errorText: {
      control: "text",
      defaultValue: "",
    },
    isReadOnly: {
      control: "boolean",
      defaultValue: false,
    },
    checked: {
      control: "boolean",
      defaultValue: false,
    },
    ariaLabel: {
      control: "text",
      defaultValue: undefined,
    },
  },
};
export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
  args: {
    id: "my-checkbox",
    labelText: "Label",
    descriptionText: "Description",
    isDisabled: false,
    isReadOnly: false,
    indeterminate: false,
    errorText: "",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");
    const checkboxBounds = checkbox.getBoundingClientRect();
    expect(checkboxBounds.width).toBeGreaterThanOrEqual(24);
    expect(checkboxBounds.height).toBeGreaterThanOrEqual(24);
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  },
};

export const WithAriaLabel: Story = {
  args: {
    ...Default.args,
    labelText: "",
    descriptionText: "",
    ariaLabel: "Accessible checkbox label",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("checkbox", { name: "Accessible checkbox label" })).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    isDisabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeDisabled();
    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  },
};

export const Indeterminated: Story = {
  args: {
    ...Default.args,
    indeterminate: true,
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    isReadOnly: true,
    checked: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    focusElementBeforeComponent();
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.keyboard(`{Tab}`);
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(`{ }`);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    isError: true,
    errorText: "Error message",
  },
};

export const KeyboardInteractions: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    focusElementBeforeComponent();
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.keyboard(`{Tab}`);
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(`{ }`);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  },
};

export const CheckedChangeOutput: Story = {
  args: {
    ...Default.args,
    checked: false,
  },
  render: (args) => ({
    props: {
      ...args,
      lastCheckedChange: null as boolean | null,
      onCheckedChange: function onCheckedChange(isChecked: boolean) {
        this["lastCheckedChange"] = isChecked;
      },
    },
    template: `
      <div style="display: grid; gap: 12px;">
        <rte-checkbox
          [id]="id"
          [labelText]="labelText"
          [value]="value"
          [indeterminate]="indeterminate"
          [descriptionText]="descriptionText"
          [isDisabled]="isDisabled"
          [isError]="isError"
          [errorText]="errorText"
          [isReadOnly]="isReadOnly"
          [checked]="checked"
          [tabindex]="tabindex"
          [ariaLabel]="ariaLabel"
          (checkedChange)="onCheckedChange($event)"
        />
        <div data-testid="checked">lastCheckedChange={{ lastCheckedChange }}</div>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");
    const checked = canvas.getByTestId("checked");

    expect(checked).toHaveTextContent("lastCheckedChange=");
    await userEvent.click(checkbox);
    expect(checked).toHaveTextContent("lastCheckedChange=true");
  },
};
