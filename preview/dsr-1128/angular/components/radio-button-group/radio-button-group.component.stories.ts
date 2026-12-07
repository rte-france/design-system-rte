import { computed, signal } from "@angular/core";
import { Meta, StoryObj } from "@storybook/angular";
import { userEvent, within, expect } from "@storybook/test";

import { RadioButtonGroupComponent } from "./radio-button-group.component";

const meta: Meta<RadioButtonGroupComponent> = {
  title: "Composants/RadioButtonGroup",
  component: RadioButtonGroupComponent,
  tags: ["autodocs"],
  argTypes: {
    groupName: {
      control: "text",
      defaultValue: "group1",
    },
    items: {
      control: "object",
      defaultValue: [
        { labelText: "Option 1", value: "option1" },
        { labelText: "Option 2", value: "option2" },
        { labelText: "Option 3", value: "option3" },
      ],
    },
    direction: {
      control: "select",
      options: ["horizontal", "vertical"],
      defaultValue: "horizontal",
    },
    showItemsLabel: {
      control: "boolean",
      defaultValue: true,
    },
    groupTitleText: {
      control: "text",
      defaultValue: "Radio Button Group Title",
    },
    groupHelpText: {
      control: "text",
      defaultValue: "This is a help text for the radio button group.",
    },
    errorText: {
      control: "text",
      defaultValue: "This is an error message. Please select an option.",
    },
    isError: {
      control: "boolean",
      defaultValue: false,
    },
    disabled: {
      control: "boolean",
      defaultValue: false,
    },
    isReadOnly: {
      control: "boolean",
      defaultValue: false,
    },
    required: {
      control: "boolean",
      defaultValue: false,
    },
    showLabelRequirement: {
      control: "boolean",
      defaultValue: false,
    },
  },
};
export default meta;
type Story = StoryObj<RadioButtonGroupComponent>;

export const Default: Story = {
  args: {
    groupName: "group1",
    items: [
      { labelText: "Option 1", value: "option1" },
      { labelText: "Option 2", value: "option2" },
      { labelText: "Option 3", value: "option3" },
    ],
    direction: "horizontal",
    showItemsLabel: true,
    groupTitleText: "Radio Button Group Title",
    groupHelpText: "This is a help text for the radio button group.",
    errorText: "This is an error message. Please select an option.",
    isError: false,
    disabled: false,
    isReadOnly: false,
    required: false,
    showLabelRequirement: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByLabelText("Option 1");
    const fieldset = canvasElement.querySelector("fieldset");
    const legend = fieldset?.querySelector("legend");

    expect(fieldset).not.toBeNull();
    expect(legend).toHaveTextContent("Radio Button Group Title");
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
    disabled: true,
    items: [
      { labelText: "Option 1", value: "option1" },
      { label: "Ancien libellé", labelText: "Option 2", value: "option2" },
      { label: "Option 3", value: "option3" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const name of ["Option 1", "Option 2", "Option 3"]) {
      await expect(canvas.getByRole("radio", { name })).toBeDisabled();
    }
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    groupName: "error-radio-group",
    isError: true,
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    groupName: "readonly-radio-group",
    isReadOnly: true,
  },
};

export const Vertical: Story = {
  args: {
    ...Default.args,
    groupName: "vertical-radio-group",
    direction: "vertical",
  },
};

export const Horizontal: Story = {
  args: {
    ...Default.args,
    groupName: "horizontal-radio-group",
    direction: "horizontal",
  },
};

export const InitialValueSelected: Story = {
  args: {
    ...Default.args,
    selectedValue: "option2",
  },

  render: (args) => {
    const selectedValue = signal(args.selectedValue);

    const valueChange = (value: string) => {
      selectedValue.set(value);
    };

    const selectedLabel = computed(() => {
      const item = args.items.find((item) => item.value === selectedValue());
      return item?.labelText || item?.label || "None";
    });

    return {
      props: {
        ...args,
        valueChange,
        selectedValue,
        selectedLabel,
      },
      template: `
      <div style="display: flex; gap: 8px;">
      <rte-radio-button-group
      [groupName]="groupName"
      [items]="items"
      [direction]="direction"
      [showItemsLabel]="showItemsLabel"
      [groupTitleText]="groupTitleText"
      [groupHelpText]="groupHelpText"
      [errorText]="errorText"
      [isError]="isError"
      [disabled]="disabled"
      [isReadOnly]="isReadOnly"
      [selectedValue]="selectedValue()"
      (changeEvent)="valueChange($event)"
      />
      </div>
      <p>Selected Value: {{ selectedLabel() }}</p>
      `,
    };
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByLabelText("Option 2");
    expect(radioButton).toBeChecked();
  },
};

export const VerticalLongLabel: Story = {
  args: {
    ...Default.args,
    groupName: "vertical-long-label-radio-group",
    direction: "vertical",
    items: [
      { label: "Option 1 with a very long label that should wrap to the next line", value: "option1" },
      { label: "Option 2 with a very long label that should wrap to the next line", value: "option2" },
      { label: "Option 3 with a very long label that should wrap to the next line", value: "option3" },
    ],
  },

  render: (args) => ({
    props: args,
    template: `
    <div style="width: 300px;">
      <rte-radio-button-group
        [groupName]="groupName"
        [items]="items"
        [direction]="direction"
        [showItemsLabel]="showItemsLabel"
        [groupTitleText]="groupTitleText"
        [groupHelpText]="groupHelpText"
        [errorText]="errorText"
        [isError]="isError"
        [disabled]="disabled"
        [isReadOnly]="isReadOnly"
        [selectedValue]="selectedValue"
        (changeEvent)="changeEvent($event)"
      />
    </div>
    `,
  }),
};

export const WithRequired: Story = {
  args: {
    ...Default.args,
    groupName: "with-required-radio-group",
    required: true,
    showLabelRequirement: true,
  },
  render: (args) => ({
    props: args,
    template: `
        <rte-radio-button-group
          [groupName]="groupName"
          [items]="items"
          [direction]="direction"
          [showItemsLabel]="showItemsLabel"
          [groupTitleText]="groupTitleText"
          [groupHelpText]="groupHelpText"
          [errorText]="errorText"
          [isError]="isError"
          [disabled]="disabled"
          [isReadOnly]="isReadOnly"
          [required]="required"
          [showLabelRequirement]="showLabelRequirement"
          [selectedValue]="selectedValue"
          (changeEvent)="changeEvent($event)"
        />
    `,
  }),
};
