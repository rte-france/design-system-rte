import {
  RADIO_BUTTON_DISABLED_AND_ERROR,
  RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR,
  RADIO_BUTTON_READ_ONLY_AND_ERROR,
} from "@design-system-rte/core";
import { Meta, StoryObj } from "@storybook/angular";
import { userEvent, within, expect } from "storybook/test";

import { acceptLogError } from "../../../../../../.storybook/testing/testing.utils";

import { RadioButtonComponent } from "./radio-button.component";

const meta: Meta<RadioButtonComponent> = {
  title: "Composants/RadioButton",
  component: RadioButtonComponent,
  tags: ["autodocs"],
  argTypes: {
    labelText: {
      control: "text",
      defaultValue: "",
    },
    value: {
      control: "text",
      defaultValue: "radio-value",
    },
    groupName: {
      control: "text",
      defaultValue: "radio-group",
    },
    ariaLabel: {
      control: "text",
      defaultValue: "",
    },
    disabled: {
      control: "boolean",
      description: "Déprécié. Utilisez isDisabled.",
      defaultValue: false,
    },
    isDisabled: {
      control: "boolean",
      defaultValue: false,
    },
    descriptionText: { control: "text" },
    errorText: { control: "text" },
    isError: {
      control: "boolean",
      defaultValue: false,
    },
    isReadOnly: {
      control: "boolean",
      defaultValue: false,
    },
    isChecked: {
      control: "boolean",
      defaultValue: false,
    },
  },
};
export default meta;
type Story = StoryObj<RadioButtonComponent>;

export const Default: Story = {
  args: {
    labelText: "Radio Button",
    value: "radio-value",
    groupName: "radio-group",
    isDisabled: false,
    isError: false,
    isReadOnly: false,
    isChecked: false,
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
    const description = canvas.getByText("Livraison sous 3 à 5 jours ouvrés.");
    await expect(description).toBeVisible();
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
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; gap: 8px">
        <rte-radio-button
          labelText="Disabled"
          value="disabled-radio-button"
          [groupName]="groupName"
          [isDisabled]="true"
        ></rte-radio-button>
        <rte-radio-button
          labelText="Error"
          value="error-radio-button"
          [groupName]="groupName"
          [isError]="true"
        ></rte-radio-button>
        <rte-radio-button
          labelText="Read Only"
          value="readonly-radio-button"
          [groupName]="groupName"
          [isReadOnly]="true"
        ></rte-radio-button>
        <rte-radio-button
          labelText="Initially Checked"
          value="initial-checked-radio-button"
          [groupName]="groupName"
          [isChecked]="true"
        ></rte-radio-button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Error")).toBeVisible();
    await expect(canvas.getByRole("radio", { name: "Error" })).toHaveClass("error");
    await expect(canvas.getByRole("radio", { name: "Read Only" })).toHaveClass("read-only");
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
    isDisabled: true,
  },
};

export const DisabledWithAssistiveText: Story = {
  args: {
    ...WithAssistiveText.args,
    isDisabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", { name: "Livraison standard" })).toBeDisabled();
    expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.").parentElement?.getAttribute("data-disabled")).toBe(
      "true",
    );
  },
};

export const DisabledAndError: Story = {
  tags: ["!autodocs"],
  args: {
    ...WithAssistiveText.args,
    labelText: "Error",
    value: "error-radio-button",
    groupName: "error-radio-group",
    isError: true,
    errorText: "Sélectionnez une option valide.",
    isDisabled: true,
  },
  beforeEach: acceptLogError(RADIO_BUTTON_DISABLED_AND_ERROR),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("radio")).not.toBeInTheDocument();
  },
};

export const LegacyDisabled: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("radio", { name: "Radio Button" })).toBeDisabled();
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
    await expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible();
    await expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    await expect(canvas.getByRole("radio", { name: "Error" })).toHaveAccessibleDescription(
      "Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.",
    );
  },
};

export const InactiveErrorText: Story = {
  tags: ["!autodocs"],
  args: {
    ...WithAssistiveText.args,
    errorText: "Sélectionnez une option valide.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText("Sélectionnez une option valide.")).not.toBeInTheDocument();
    await expect(canvas.getByRole("radio", { name: "Livraison standard" })).toHaveAccessibleDescription(
      "Livraison sous 3 à 5 jours ouvrés.",
    );
  },
};

export const LegacyError: Story = {
  tags: ["!autodocs"],
  args: {
    ...WithAssistiveText.args,
    error: true,
    errorText: "Sélectionnez une option valide.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    await expect(canvas.getByRole("radio", { name: "Livraison standard" })).toHaveAccessibleDescription(
      "Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.",
    );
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

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    groupName: "readonly-radio-group",
    isReadOnly: true,
  },
};

export const InitiallyChecked: Story = {
  args: {
    ...Default.args,
    groupName: "checked-radio-group",
    isChecked: true,
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", { name: /radio button/i });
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
    ariaLabel: "Radio Button",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    groupName: "hidden-label-aria-only-radio-group",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", { name: /radio button/i });
    await expect(radioButton).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  },
};
