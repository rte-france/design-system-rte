import { RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR, RADIO_BUTTON_READ_ONLY_AND_ERROR } from "@design-system-rte/core";
import { Meta, StoryObj } from "@storybook/react";
import { userEvent, within, expect } from "@storybook/test";

import { acceptLogError } from "../../../.storybook/testing/testing.utils";

import RadioButton from "./RadioButton";

const meta = {
  title: "Composants/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  argTypes: {
    labelText: {
      control: "text",
      defaultValue: "Radio Button",
    },
    groupName: {
      control: "text",
      defaultValue: "radio-group",
    },
    disabled: {
      control: "boolean",
      defaultValue: false,
    },
    isError: {
      control: "boolean",
      defaultValue: false,
    },
    isReadOnly: {
      control: "boolean",
      defaultValue: false,
    },
    errorText: {
      control: "text",
      defaultValue: "",
    },
    descriptionText: {
      control: "text",
      defaultValue: "",
    },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    labelText: "Radio Button",
    value: "radio-button",
    groupName: "radio-group",
    disabled: false,
    isError: false,
    isReadOnly: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", { name: /radio button/i });
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
  },
};

export const WithAssistiveText: Story = {
  args: {
    ...Default.args,
    labelText: "Livraison standard",
    value: "standard-delivery",
    groupName: "assistive-text-radio-group",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    errorText: "",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible();
    await expect(canvas.getByRole("radio", { name: "Livraison standard" })).toHaveAccessibleDescription(
      "Livraison sous 3 à 5 jours ouvrés.",
    );
  },
};

export const States: Story = {
  args: {
    ...Default.args,
    groupName: "states-radio-group",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <RadioButton {...args} labelText="Disabled" value="disabled-radio-button" disabled />
      <RadioButton {...args} labelText="Error" value="error-radio-button" isError />
      <RadioButton {...args} labelText="Read Only" value="readonly-radio-button" isReadOnly />
      <RadioButton {...args} labelText="Initially Checked" value="initial-checked-radio-button" isChecked />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <RadioButton {...args} labelText="Disabled" value="disabled-radio-button" disabled={true} />
      </div>
    );
  },
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    groupName: "readonly-radio-group",
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <RadioButton {...args} labelText="Read Only" value="readonly-radio-button" isReadOnly={true} />
      </div>
    );
  },
};
export const Error: Story = {
  args: {
    ...WithAssistiveText.args,
    labelText: "Error",
    value: "error-radio-button",
    groupName: "error-radio-group",
    isError: true,
    errorText: "Sélectionnez une option valide.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    await expect(canvas.getByRole("radio", { name: "Error" })).toHaveAccessibleDescription(
      "Sélectionnez une option valide.",
    );
    await expect(canvas.queryByText("Livraison sous 3 à 5 jours ouvrés.")).not.toBeInTheDocument();
  },
};

export const ReadOnlyAndError: Story = {
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    isReadOnly: true,
  },
  beforeEach: acceptLogError(RADIO_BUTTON_READ_ONLY_AND_ERROR),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("radio")).not.toBeInTheDocument();
  },
};

export const InitialChecked: Story = {
  args: {
    ...Default.args,
    groupName: "initial-checked-radio-group",
    isChecked: true,
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <RadioButton {...args} labelText="Initially Checked" value="initial-checked-radio-button" />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", { name: "Initially Checked" });
    expect(radioButton).toBeChecked();
  },
};

export const HiddenLabel: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
    groupName: "hidden-label-radio-group",
  },
  beforeEach: acceptLogError(RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = await canvas.queryByRole("radio");
    expect(radioButton).not.toBeInTheDocument();
  },
};

export const HiddenLabelWithAriaLabelOnly: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
    "aria-label": "Radio Button",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    groupName: "hidden-label-aria-only-radio-group",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", { name: /radio button/i });
    await expect(radioButton).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  },
};
