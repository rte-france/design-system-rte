import { Meta, StoryObj } from "@storybook/react";
import { userEvent, within, expect } from "@storybook/test";
import { useState } from "react";

import RadioButtonGroup from "./RadioButtonGroup";

const meta = {
  title: "Composants/RadioButtonGroup",
  component: RadioButtonGroup,
  tags: ["autodocs"],
  argTypes: {
    groupName: {
      control: "text",
      description: "The name of the radio button group.",
      defaultValue: "group1",
    },
    items: {
      control: "object",
      description: "The items in the radio button group.",
      defaultValue: ["Option 1", "Option 2", "Option 3"],
    },
    direction: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "The direction of the radio button group.",
      defaultValue: "horizontal",
    },
    showItemsLabel: {
      control: "boolean",
      description: "Whether to show the label for each item.",
      defaultValue: true,
    },
    groupTitleText: {
      control: "text",
      description: "The title of the radio button group.",
      defaultValue: "Radio Button Group Title",
    },
    groupHelpText: {
      control: "text",
      description: "The help text for the radio button group.",
      defaultValue: "This is a help text for the radio button group.",
    },
    isError: {
      control: "boolean",
      description: "Whether to show the error message. Use `errorText` prop to set the message.",
      defaultValue: false,
    },
    disabled: {
      control: "boolean",
      description: "Whether the radio button group is disabled. This will disable all radio buttons in the group.",
      defaultValue: false,
    },
    isReadOnly: {
      control: "boolean",
      description:
        "Whether the radio button group is read-only. This will make all radio buttons in the group read-only.",
      defaultValue: false,
    },
  },
} satisfies Meta<typeof RadioButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    groupName: "radio-group",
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
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", { name: "Option 1" });
    await expect(canvas.getByRole("radio", { name: "Option 2" })).toBeVisible();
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
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <RadioButtonGroup {...args} />
      </div>
    );
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    groupName: "error-radio-group",
    isError: true,
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <RadioButtonGroup {...args} />
      </div>
    );
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    groupName: "readonly-radio-group",
    isReadOnly: true,
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <RadioButtonGroup {...args} />
      </div>
    );
  },
};

export const Directions: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <RadioButtonGroup {...args} direction="horizontal" groupName="horizontal" />
        <RadioButtonGroup {...args} direction="vertical" groupName="vertical" />
      </div>
    );
  },
};

export const InitialValueSelected: Story = {
  args: {
    ...Default.args,
    selectedValue: "option2",
  },

  render: (args) => {
    const [selectedValue, setSelectedValue] = useState(args.selectedValue);
    const selectedItem = args.items.find((item) => item.value === selectedValue);
    const selectedLabel = selectedItem?.labelText || "";

    return (
      <>
        <div style={{ display: "flex", gap: 8 }}>
          <RadioButtonGroup
            {...args}
            onValueChange={(value) => setSelectedValue(value)}
            selectedValue={selectedValue}
          />
        </div>
        <p>Selected Value: {selectedLabel} </p>
      </>
    );
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", { name: "Option 2" });
    expect(radioButton).toBeChecked();
  },
};

export const VerticalLongLabel: Story = {
  args: {
    ...Default.args,
    direction: "vertical",
    items: [
      { labelText: "Option 1 with a very long label that should wrap to the next line", value: "option1" },
      { labelText: "Option 2 with a very long label that should wrap to the next line", value: "option2" },
      { labelText: "Option 3 with a very long label that should wrap to the next line", value: "option3" },
    ],
  },

  render: (args) => (
    <div style={{ width: "300px" }}>
      <RadioButtonGroup {...args} />
    </div>
  ),
};

export const WithRequired: Story = {
  args: {
    ...Default.args,
    groupName: "with-required-radio-group",
    required: true,
    showLabelRequirement: true,
  },
  render: (args) => {
    return <RadioButtonGroup {...args} />;
  },
};
