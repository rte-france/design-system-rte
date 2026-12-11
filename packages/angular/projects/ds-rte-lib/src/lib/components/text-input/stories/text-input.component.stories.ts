import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { Meta, StoryObj } from "@storybook/angular";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";

import { focusElementBeforeComponent } from "../../../../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/icon-map";
import { TextInputComponent } from "../text-input.component";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const meta: Meta<TextInputComponent> = {
  title: "Composants/TextInput/TextInput",
  component: TextInputComponent,
  tags: ["autodocs"],
  argTypes: {
    value: { control: "text" },
    label: { control: "text", defaultValue: "Label" },
    labelPosition: { control: { type: "radio" }, options: ["top", "side"], defaultValue: "top" },
    required: { control: "boolean", defaultValue: false },
    showCounter: { control: "boolean", defaultValue: false },
    maxLength: { control: "number", defaultValue: 150 },
    leftIcon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((a, b) => a.localeCompare(b)),
      description: "Nom de l’icône à afficher",
      defaultValue: "check",
    },
    rightIconAction: {
      control: { type: "select" },
      options: ["", "clean", "visibilityOn", "visibilityOff"],
      defaultValue: "clean",
    },
    showLabelRequirement: { control: "boolean", defaultValue: false },
    assistiveAppearance: {
      control: { type: "select" },
      options: ["description", "error", "success", "link"],
      defaultValue: "description",
    },
    showAssistiveIcon: { control: "boolean" },
    assistiveTextLabel: { control: "text", defaultValue: "" },
    disabled: { control: "boolean" },
    error: { control: "boolean" },
    readOnly: { control: "boolean" },
    valueChange: { action: "value changed" },
    rightIconClick: { action: "right icon clicked" },
    placeholder: { control: "text", defaultValue: "Placeholder" },
    compactSpacing: { control: "boolean", defaultValue: false },
  },
};
export default meta;
type Story = StoryObj<TextInputComponent>;

export const Default: Story = {
  args: {
    label: "Label",
    labelPosition: "top",
    required: false,
    disabled: false,
    showCounter: false,
    showLabelRequirement: false,
    assistiveAppearance: "description",
    showAssistiveIcon: false,
    error: false,
    readOnly: false,
    maxLength: 150,
    value: "",
    placeholder: "Ajouter du texte",
    width: "300px",
    compactSpacing: false,
  },
};

export const CompactSpacing: Story = {
  args: {
    ...Default.args,
    compactSpacing: true,
  },
  render: (args) => ({
    props: args,
    template: `
        <rte-text-input [label]="'Label'" [width]="width" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
    `,
  }),
};

export const CharacterCount: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxLength: 15,
    showCounter: true,
    id: "text-input-add-chip",
  },
  render: (args) => ({
    props: args,
    template: `
      <div data-testid="input-container">
        <rte-text-input
          [id]="id"
          [label]="label"
          [labelPosition]="labelPosition"
          [required]="required"
          [showCounter]="showCounter"
          [maxLength]="maxLength"
          [value]="value"
          (valueChange)="valueChange($event)"
          [width]="width" 
          [placeholder]="placeholder"
          [compactSpacing]="compactSpacing"
        ></rte-text-input>
      </div>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const inputContainer = canvas.getByTestId("input-container");
    const textInput = inputContainer.querySelector("input");
    const counter = canvas.getByTestId("input-counter");
    await userEvent.type(
      textInput!,
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi vulputate libero et lorem iaculis ullamcorper. Duis dictum libero sed ultrices rutrum. Nullam hendrerit bibendum ornare. Donec consequat pellentesque lectus, quis gravida tortor luctus nec.",
    );
    await waitFor(() => expect(textInput!.value.length).toBe(args.maxLength));
    await waitFor(() => expect(counter).toHaveTextContent(`${args.maxLength}/${args.maxLength}`));
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    error: true,
    assistiveAppearance: "error",
    showAssistiveIcon: true,
    assistiveTextLabel: "Error message",
  },
};

export const InteractionStates: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; font-family: Nunito Sans">
        <rte-text-input [label]="'Enabled'" [value]="value" [width]="width" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        <rte-text-input [label]="'Disabled'" [disabled]="true" [width]="width" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        <rte-text-input [label]="'Read only'" [value]="'Read only text'" [readOnly]="true" [width]="width" data-testid="read-only" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        <rte-text-input [label]="'Error'" [assistiveTextLabel]="'Error message'" [assistiveAppearance]="'error'" [error]="true" [width]="width" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const readOnlyInput = canvas.getByTestId("read-only");
    const rightIcon = readOnlyInput.querySelector("rte-icon");
    expect(rightIcon).not.toBeInTheDocument();
  },
};

export const Sizes: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; font-family: Nunito Sans">
        <div>
          <h3>Default width (300px)</h3>
          <rte-text-input [label]="'Default'" [width]="width" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        </div>
        <div>
          <h3>20px width (truncated to min-width 48px)</h3>
          <rte-text-input [label]="'20px'" [width]="'20px'" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        </div>
        <div>
          <h3>100% width</h3>
          <rte-text-input [label]="'100%'" [width]="'100%'" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        </div>
      </div>
    `,
  }),
};

export const LabelPosition: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; font-family: Nunito Sans">
        <rte-text-input [label]="'Top'" [labelPosition]="'top'" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        <rte-text-input [label]="'Side'" [labelPosition]="'side'" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
      </div>
    `,
  }),
};

export const RequiredIndicator: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; font-family: Nunito Sans">
        <div>
          <h3>Required (show label requirement)</h3>
          <rte-text-input [width]="'400px'" [label]="'Label'" [required]="true" [showLabelRequirement]="true" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        </div>
        <div>
          <h3>Required (hide label requirement)</h3>
          <rte-text-input [width]="'400px'" [label]="'Label'" [required]="true" [assistiveAppearance]="'error'" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        </div>
        <div>
          <h3>Not required (show label requirement)</h3>
          <rte-text-input [width]="'400px'" [label]="'Label'" [showLabelRequirement]="true" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        </div>
        <div>
          <h3>Not required (hide label requirement)</h3>
          <rte-text-input [width]="'400px'" [label]="'Label'" [assistiveAppearance]="'error'" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        </div>
      </div>
    `,
  }),
};

export const AssistiveText: Story = {
  args: {
    ...Default.args,
    assistiveTextLabel: "Assistive text",
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; font-family: Nunito Sans">
        <rte-text-input [width]="width" [label]="'Description'" [placeholder]="placeholder" [compactSpacing]="compactSpacing" [assistiveAppearance]="'description'" [assistiveTextLabel]="assistiveTextLabel"></rte-text-input>
        <rte-text-input [width]="width" [label]="'Error'" [placeholder]="placeholder" [compactSpacing]="compactSpacing" [assistiveAppearance]="'error'" [error]="true" [assistiveTextLabel]="assistiveTextLabel"></rte-text-input>
        <rte-text-input [width]="width" [label]="'Success'" [placeholder]="placeholder" [compactSpacing]="compactSpacing" [assistiveAppearance]="'success'" [assistiveTextLabel]="assistiveTextLabel"></rte-text-input>
        <rte-text-input [width]="width" [label]="'Link'" [placeholder]="placeholder" [compactSpacing]="compactSpacing" [assistiveAppearance]="'link'" [assistiveTextLabel]="assistiveTextLabel"></rte-text-input>
        <rte-text-input [width]="width" [label]="'Error + icon'" [placeholder]="placeholder" [compactSpacing]="compactSpacing" [assistiveAppearance]="'error'" [showAssistiveIcon]="true" [error]="true" [assistiveTextLabel]="assistiveTextLabel"></rte-text-input>
        <rte-text-input [width]="width" [label]="'Success + icon'" [placeholder]="placeholder" [compactSpacing]="compactSpacing" [assistiveAppearance]="'success'" [showAssistiveIcon]="true" [assistiveTextLabel]="assistiveTextLabel"></rte-text-input>
      </div>
    `,
  }),
};

export const LeftIcon: Story = {
  args: {
    ...Default.args,
    leftIcon: "search",
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; font-family: Nunito Sans">
        <rte-text-input [width]="width" [label]="'Search icon'" [leftIcon]="'search'" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>
        <rte-text-input [width]="width" [label]="'Search icon + error'" [leftIcon]="'search'" [placeholder]="placeholder" [compactSpacing]="compactSpacing" [error]="true" data-testid="error"></rte-text-input>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const errorInput = canvas.getByTestId("error");
    const leftIcon = errorInput.querySelector("rte-icon");
    expect(leftIcon).toBeVisible();
    expect(leftIcon).toHaveAttribute("ng-reflect-name", "error");
  },
};

export const RightIconClean: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    rightIconAction: "clean",
    leftIcon: "search",
  },
  render: (args) => ({
    props: args,
    template: `<rte-text-input [leftIcon]="leftIcon" [width]="width" [label]="label" data-testid="input" [rightIconAction]="rightIconAction" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textInput = canvas.getByTestId("input").querySelector("input");
    let rightIcon = canvas.queryByTestId("right-icon");
    expect(rightIcon).not.toBeInTheDocument();
    await userEvent.type(textInput!, "Hello");
    rightIcon = canvas.getByTestId("right-icon");
    await userEvent.tab();
    expect(rightIcon).toBeInTheDocument();
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveValue("");
    expect(rightIcon).not.toBeInTheDocument();
  },
};

export const EnterKey: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    enterKeyDown: fn(),
  },
  render: (args) => ({
    props: args,
    template: `<rte-text-input [width]="width" [label]="label" data-testid="input" (enterKeyDown)="enterKeyDown($event)" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>`,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const textInput = canvas.getByTestId("input").querySelector("input");
    await userEvent.type(textInput!, "Hello");
    await userEvent.keyboard("{Enter}");
    await waitFor(() => {
      expect(args["enterKeyDown"]).toHaveBeenCalledWith("Hello");
    });
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: args,
    template: `<rte-text-input [width]="width" [label]="label" data-testid="input" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textInput = canvas.getByTestId("input").querySelector("input");
    focusElementBeforeComponent();
    await userEvent.tab();
    expect(textInput).toHaveFocus();
  },
};

export const KeyboardRightIconClean: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    rightIconAction: "clean",
  },
  render: (args) => ({
    props: args,
    template: `<rte-text-input [width]="width" [label]="label" data-testid="input" [rightIconAction]="rightIconAction" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textInput = canvas.getByTestId("input").querySelector("input");
    await userEvent.type(textInput!, "Hello");
    await userEvent.tab();
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveValue("");
  },
};

export const KeyboardRightIconVisibility: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    rightIconAction: "visibilityOff",
  },
  render: (args) => ({
    props: args,
    template: `<rte-text-input [width]="width" [label]="label" data-testid="input" [rightIconAction]="rightIconAction" [placeholder]="placeholder" [compactSpacing]="compactSpacing"></rte-text-input>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textInput = canvas.getByTestId("input").querySelector("input");
    await userEvent.type(textInput!, "Hello");
    await userEvent.tab();
    expect(textInput).toHaveAttribute("type", "text");
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveAttribute("type", "password");
    await userEvent.keyboard(SPACE_KEY);
    expect(textInput).toHaveAttribute("type", "text");
  },
};

@Component({
  selector: "text-input-reactive-form-host",
  imports: [ReactiveFormsModule, TextInputComponent],
  standalone: true,
  template: `
    <rte-text-input data-testid="input" label="Name" id="text-input-reactive-form" [formControl]="control" />
    <button type="button" data-testid="set-from-model" (click)="control.setValue('from model')">Set from model</button>
    <button type="button" data-testid="toggle-disabled" (click)="toggleDisabled()">Toggle disabled</button>
    <span data-testid="model-value">{{ control.value }}</span>
    <span data-testid="model-touched">{{ control.touched }}</span>
    <span data-testid="model-status">{{ control.status }}</span>
  `,
})
class TextInputReactiveFormHostComponent {
  readonly control = new FormControl("");

  toggleDisabled(): void {
    if (this.control.disabled) {
      this.control.enable();
    } else {
      this.control.disable();
    }
  }
}

export const ReactiveForm: Story = {
  tags: ["!autodocs"],
  render: () => ({
    moduleMetadata: { imports: [TextInputReactiveFormHostComponent] },
    template: `<text-input-reactive-form-host />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestId("input").querySelector("input") as HTMLInputElement;
    const modelValue = canvas.getByTestId("model-value");
    const modelTouched = canvas.getByTestId("model-touched");
    const modelStatus = canvas.getByTestId("model-status");

    await userEvent.type(input, "hello");
    await waitFor(() => expect(modelValue).toHaveTextContent("hello"));

    expect(modelTouched).toHaveTextContent("false");
    await userEvent.tab();
    await waitFor(() => expect(modelTouched).toHaveTextContent("true"));

    await userEvent.click(canvas.getByTestId("set-from-model"));
    await waitFor(() => expect(input).toHaveValue("from model"));

    await userEvent.click(canvas.getByTestId("toggle-disabled"));
    await waitFor(() => expect(modelStatus).toHaveTextContent("DISABLED"));
    expect(input).toBeDisabled();
    expect(input).toHaveValue("");
    expect(modelValue).toHaveTextContent("from model");

    await userEvent.click(canvas.getByTestId("toggle-disabled"));
    await waitFor(() => expect(input).toBeEnabled());
    expect(input).toHaveValue("from model");
    expect(modelValue).toHaveTextContent("from model");
  },
};
