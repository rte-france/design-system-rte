import { signal } from "@angular/core";
import { IconButtonGroupSelectionMode, IconButtonItem } from "@design-system-rte/core";
import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import { Meta, StoryObj } from "@storybook/angular";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../../../../.storybook/testing/testing.utils";
import { IconButtonGroupComponent } from "../icon-button-group.component";

const meta: Meta<IconButtonGroupComponent> = {
  title: "Composants/IconButtonGroup/IconButtonGroup",
  component: IconButtonGroupComponent,
  tags: ["autodocs"],
  argTypes: {
    selectionChange: { action: "selectionChange" },
    selectedId: {
      description:
        'Selected button in "single" and "single-strict" modes. Each new value replaces the current selection. The group also updates on click, even if the parent does not update this value.',
    },
    defaultSelectedId: {
      description:
        'Initially selected button in "single" and "single-strict" modes. Later changes do not update the selection.',
    },
    selectedIds: {
      description:
        'Selected buttons in "multiple" mode. Each new value replaces the current selection. The group also updates on click, even if the parent does not update this value.',
    },
    defaultSelectedIds: {
      description: 'Initially selected buttons in "multiple" mode. Later changes do not update the selection.',
    },
    ariaLabel: {
      description:
        "Accessible name of the group. Equivalent of the React `aria-label` prop, in camelCase to follow the Angular input naming convention.",
    },
    selectionMode: {
      control: { type: "radio" },
      options: ["single", "single-strict", "multiple"],
    },
    orientation: {
      control: { type: "radio" },
      options: ["horizontal", "vertical"],
    },
    tooltipPosition: {
      control: { type: "select" },
      options: ["auto", "top", "bottom", "left", "right"],
    },
    appearance: {
      control: { type: "radio" },
      options: ["brand", "neutral"],
    },
    isDisabled: {
      control: { type: "boolean" },
    },
    isCompact: {
      control: { type: "boolean" },
    },
  },
};

export default meta;
type Story = StoryObj<IconButtonGroupComponent>;

const selectionModes: IconButtonGroupSelectionMode[] = ["single", "single-strict", "multiple"];

const iconButtonStrict: IconButtonItem[] = [
  { name: "format-align-left", label: "Align Left" },
  { name: "format-align-center", label: "Align Center" },
  { name: "format-align-right", label: "Align Right" },
  { name: "format-align-justify", label: "Align Justify" },
];

const iconButtonSingle: IconButtonItem[] = [
  { name: "visibility-show", label: "Read only" },
  { name: "edit", label: "Edit" },
];

const iconButtonMultiple: IconButtonItem[] = [
  { name: "mic", label: "Microphone" },
  { name: "volume-up", label: "Volume" },
  { name: "video-camera", label: "Video Camera" },
];

const getPressedLabels = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .queryAllByRole("button", { pressed: true })
    .map((button) => button.getAttribute("aria-label"));

const expectWarning = async (action: () => Promise<void>, message: string) => {
  const originalWarn = console.warn;
  const warning = fn();
  console.warn = warning;
  try {
    await action();
    await waitFor(() => expect(warning).toHaveBeenCalledWith(`[IconButtonGroup] ${message}`));
  } finally {
    console.warn = originalWarn;
  }
};

export const Default: Story = {
  args: {
    iconButtons: iconButtonSingle,
    selectionMode: "single",
    isDisabled: false,
    isCompact: false,
    appearance: "brand",
    ariaLabel: "Icon selection",
    selectedId: "visibility-show",
    selectionChange: fn(),
  },
};

export const SingleStrict: Story = {
  args: {
    ...Default.args,
    iconButtons: iconButtonStrict,
    selectionMode: "single-strict",
    selectedId: "format-align-left",
  },
};

export const Multiple: Story = {
  args: {
    ...Default.args,
    iconButtons: iconButtonMultiple,
    selectionMode: "multiple",
    selectedIds: ["mic"],
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    isDisabled: true,
    selectionChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    for (const button of within(canvasElement).getAllByRole("button")) {
      await expect(button).toBeDisabled();
      await userEvent.click(button);
      button.focus();
      await expect(button).not.toHaveFocus();
    }
    await expect(args.selectionChange).not.toHaveBeenCalled();
  },
};

export const PartiallyDisabled: Story = {
  args: {
    ...Default.args,
    iconButtons: iconButtonStrict.map((button, index) => ({ ...button, isDisabled: index === 1 || index === 3 })),
    selectedId: "format-align-left",
    selectionChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const disabledButton = canvas.getByRole("button", { name: "Align Center" });
    const nextButton = canvas.getByRole("button", { name: "Align Right" });

    await userEvent.click(disabledButton);
    await expect(disabledButton).toBeDisabled();
    await expect(disabledButton).toHaveAttribute("aria-pressed", "false");
    await expect(args.selectionChange).not.toHaveBeenCalled();

    canvas.getByRole("button", { name: "Align Left" }).focus();
    await userEvent.tab();
    await expect(nextButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(nextButton).toHaveAttribute("aria-pressed", "true");
    await expect(args.selectionChange).toHaveBeenCalledTimes(1);
    await expect(args.selectionChange).toHaveBeenLastCalledWith(
      args.selectionMode === "multiple" ? ["format-align-left", "format-align-right"] : "format-align-right",
    );
  },
};

export const PartiallyDisabledSingleStrict: Story = {
  ...PartiallyDisabled,
  args: {
    ...PartiallyDisabled.args,
    selectionMode: "single-strict",
    selectionChange: fn(),
  },
};

export const PartiallyDisabledMultiple: Story = {
  ...PartiallyDisabled,
  args: {
    ...PartiallyDisabled.args,
    selectionMode: "multiple",
    selectedIds: ["format-align-left"],
    selectionChange: fn(),
  },
};

export const Vertical: Story = {
  args: {
    ...Default.args,
    orientation: "vertical",
    tooltipPosition: "left",
  },
};

export const Neutral: Story = {
  args: {
    ...Default.args,
    appearance: "neutral",
  },
};

export const Compact: Story = {
  args: {
    ...Default.args,
    isCompact: true,
  },
};

const getDividers = (group: HTMLElement) =>
  Array.from(group.querySelectorAll<HTMLElement>(":scope > div:not(:has(button))"));

const expectOuterBorders = async (group: HTMLElement, orientation: string) => {
  const isVertical = orientation === "vertical";
  const buttons = within(group).getAllByRole("button");

  for (const [index, button] of buttons.entries()) {
    const startWidth = index === 0 ? "1px" : "0px";
    const endWidth = index === buttons.length - 1 ? "1px" : "0px";
    const { borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth } = getComputedStyle(button);

    await expect([borderLeftWidth, borderRightWidth]).toEqual(isVertical ? ["1px", "1px"] : [startWidth, endWidth]);
    await expect([borderTopWidth, borderBottomWidth]).toEqual(isVertical ? [startWidth, endWidth] : ["1px", "1px"]);
  }
};

export const LayoutVariants: Story = {
  render: () => ({
    props: {
      iconButtons: iconButtonStrict,
      variants: ["horizontal", "vertical"].flatMap((orientation) => [
        { orientation, isCompact: false, label: `${orientation} standard` },
        { orientation, isCompact: true, label: `${orientation} compact` },
      ]),
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 24px">
        @for (variant of variants; track variant.label) {
          <div style="display: flex; height: 240px">
            <rte-icon-button-group
              selectionMode="single-strict"
              selectedId="format-align-left"
              [iconButtons]="iconButtons"
              [orientation]="variant.orientation"
              [isCompact]="variant.isCompact"
              [ariaLabel]="variant.label"
            />
          </div>
        }
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const orientation of ["horizontal", "vertical"]) {
      for (const isCompact of [false, true]) {
        const group = canvas.getByRole("group", { name: `${orientation} ${isCompact ? "compact" : "standard"}` });
        const itemSize = isCompact ? 32 : 40;
        const groupLength = itemSize * 4 + 3;
        const bounds = group.getBoundingClientRect();
        await expect(bounds.width).toBe(orientation === "horizontal" ? groupLength : itemSize);
        await expect(bounds.height).toBe(orientation === "vertical" ? groupLength : itemSize);
        for (const button of within(group).getAllByRole("button")) {
          const buttonBounds = button.getBoundingClientRect();
          await expect(buttonBounds.width).toBe(itemSize);
          await expect(buttonBounds.height).toBe(itemSize);
          await expect(button.querySelector("svg")?.getBoundingClientRect().width).toBe(isCompact ? 20 : 24);
        }
        await expectOuterBorders(group, orientation);
        const innerSize = itemSize - 2;
        const dividers = getDividers(group);
        await expect(dividers).toHaveLength(3);
        for (const divider of dividers) {
          const dividerBounds = divider.getBoundingClientRect();
          await expect(dividerBounds.width).toBe(orientation === "horizontal" ? 1 : innerSize);
          await expect(dividerBounds.height).toBe(orientation === "vertical" ? 1 : innerSize);
        }
      }
    }
  },
};

export const SelectionBinding: Story = {
  render: () => ({
    props: { iconButtons: iconButtonSingle, selectedId: signal<string | null>("visibility-show") },
    template: `
      <rte-icon-button-group
        selectionMode="single"
        ariaLabel="Icon selection"
        [iconButtons]="iconButtons"
        [selectedId]="selectedId()"
        (selectionChange)="selectedId.set($event)"
      />
      <button type="button" (click)="selectedId.set('visibility-show')">Select read only</button>
      <span data-testid="selected-id">{{ selectedId() }}</span>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const editButton = canvas.getByRole("button", { name: "Edit" });
    await userEvent.click(editButton);
    await expect(getPressedLabels(canvasElement)).toEqual(["Edit"]);
    await expect(canvas.getByTestId("selected-id")).toHaveTextContent("edit");
    await userEvent.click(editButton);
    await expect(getPressedLabels(canvasElement)).toEqual([]);
    await expect(canvas.getByTestId("selected-id")).toHaveTextContent(/^$/);
    await userEvent.click(canvas.getByRole("button", { name: "Select read only" }));
    await waitFor(() => expect(getPressedLabels(canvasElement)).toEqual(["Read only"]));
  },
};

export const DefaultSelection: Story = {
  render: () => ({
    props: { iconButtons: iconButtonMultiple },
    template: `
      <div style="display: grid; gap: 8px; justify-items: start; font-family: sans-serif">
        <span>Single: defaultSelectedId="volume-up"</span>
        <rte-icon-button-group
          selectionMode="single"
          ariaLabel="Single devices"
          defaultSelectedId="volume-up"
          [iconButtons]="iconButtons"
        />
        <span style="margin-top: 16px">Multiple: [defaultSelectedIds]="['mic', 'volume-up']"</span>
        <rte-icon-button-group
          selectionMode="multiple"
          ariaLabel="Multiple devices"
          [defaultSelectedIds]="['mic', 'volume-up']"
          [iconButtons]="iconButtons"
        />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(getPressedLabels(canvas.getByRole("group", { name: "Single devices" }))).toEqual(["Volume"]);
    await expect(getPressedLabels(canvas.getByRole("group", { name: "Multiple devices" }))).toEqual([
      "Microphone",
      "Volume",
    ]);
  },
};

export const DefaultSelectionUpdates: Story = {
  tags: ["!autodocs"],
  render: () => ({
    props: {
      iconButtons: iconButtonMultiple,
      defaultSelectedId: signal("volume-up"),
      selectedId: signal<string | undefined>(undefined),
    },
    template: `
      <rte-icon-button-group
        selectionMode="single"
        ariaLabel="Devices"
        [iconButtons]="iconButtons"
        [defaultSelectedId]="defaultSelectedId()"
        [selectedId]="selectedId()"
      />
      <button type="button" (click)="defaultSelectedId.set('mic')">Set defaultSelectedId to mic</button>
      <button type="button" (click)="selectedId.set('mic')">Set selectedId to mic</button>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole("group", { name: "Devices" });

    await userEvent.click(within(group).getByRole("button", { name: "Video Camera" }));
    await userEvent.click(canvas.getByRole("button", { name: "Set defaultSelectedId to mic" }));
    await expect(getPressedLabels(group)).toEqual(["Video Camera"]);

    await userEvent.click(canvas.getByRole("button", { name: "Set selectedId to mic" }));
    await waitFor(() => expect(getPressedLabels(group)).toEqual(["Microphone"]));
  },
};

export const KeyboardInteraction: Story = {
  tags: ["!autodocs"],
  render: () => ({
    props: { selectionModes, iconButtons: iconButtonMultiple },
    template: `
      <div style="display: grid; gap: 16px; justify-items: start">
        @for (mode of selectionModes; track mode) {
          <rte-icon-button-group
            [selectionMode]="mode"
            [iconButtons]="iconButtons"
            [ariaLabel]="mode"
            selectedId="mic"
            [selectedIds]="['mic']"
          />
        }
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const getGroup = (name: string) => within(canvasElement).getByRole("group", { name });
    await focusElementBeforeComponent();

    for (const mode of selectionModes) {
      const group = getGroup(mode);
      const [firstButton, secondButton, thirdButton] = within(group).getAllByRole("button");

      await userEvent.tab();
      await expect(firstButton).toHaveFocus();
      await userEvent.keyboard(TESTING_ENTER_KEY);
      await expect(firstButton).toHaveAttribute("aria-pressed", String(mode === "single-strict"));
      await userEvent.keyboard(TESTING_SPACE_KEY);
      await expect(firstButton).toHaveAttribute("aria-pressed", "true");

      await userEvent.tab();
      await expect(secondButton).toHaveFocus();
      await userEvent.keyboard(TESTING_ENTER_KEY);
      await expect(getPressedLabels(group)).toEqual(mode === "multiple" ? ["Microphone", "Volume"] : ["Volume"]);

      await userEvent.tab();
      await expect(thirdButton).toHaveFocus();
    }
  },
};

export const Tooltip: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    iconButtons: [
      { name: "visibility-show", label: "Read only", isDisabled: true },
      { name: "edit", label: "Edit" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const overlay = within(document.body);
    canvas.getByRole("button", { name: "Read only" }).dispatchEvent(new MouseEvent("mouseenter"));
    await expect(overlay.queryByText("Read only")).not.toBeInTheDocument();
    await userEvent.hover(canvas.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(overlay.getByText("Edit")).toBeInTheDocument());
    await userEvent.unhover(canvas.getByRole("button", { name: "Edit" }));
  },
};

export const ConfigurationWarnings: Story = {
  tags: ["!autodocs"],
  render: () => ({
    props: {
      iconButtons: signal(iconButtonMultiple),
      ariaLabel: signal("Devices"),
      allIconButtons: iconButtonMultiple,
    },
    template: `
      <rte-icon-button-group
        selectionMode="single"
        selectedId="mic"
        [iconButtons]="iconButtons()"
        [ariaLabel]="ariaLabel()"
      />
      <button type="button" (click)="iconButtons.set([])">Clear items</button>
      <button type="button" (click)="iconButtons.set(allIconButtons)">Restore items</button>
      <button type="button" (click)="ariaLabel.set('')">Remove group label</button>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const clickButton = (name: string) => userEvent.click(canvas.getByRole("button", { name }));

    await expectWarning(() => clickButton("Clear items"), "The component requires at least 2 icon buttons.");
    await expect(canvas.queryByRole("group")).not.toBeInTheDocument();
    await clickButton("Restore items");
    await waitFor(() => expect(getPressedLabels(canvasElement)).toEqual(["Microphone"]));
    await expectWarning(() => clickButton("Remove group label"), "Missing required aria-label for accessibility.");
    await expect(canvas.getByRole("group")).toBeInTheDocument();
  },
};

export const SelectionWarnings: Story = {
  tags: ["!autodocs"],
  render: () => ({
    props: {
      iconButtons: iconButtonMultiple,
      selectedId: signal<string | null>("mic"),
      selectedIds: signal<readonly string[]>(["mic"]),
    },
    template: `
      <rte-icon-button-group
        selectionMode="single-strict"
        ariaLabel="Strict devices"
        [iconButtons]="iconButtons"
        [selectedId]="selectedId()"
      />
      <rte-icon-button-group
        selectionMode="multiple"
        ariaLabel="Multiple devices"
        [iconButtons]="iconButtons"
        [selectedIds]="selectedIds()"
      />
      <button type="button" (click)="selectedId.set(null)">Clear strict selection</button>
      <button type="button" (click)="selectedId.set('unknown')">Select unknown id</button>
      <button type="button" (click)="selectedId.set('mic')">Restore strict selection</button>
      <button type="button" (click)="selectedIds.set(['mic', 'mic'])">Select duplicate ids</button>
      <button type="button" (click)="selectedIds.set(['mic', 'unknown'])">Select partly unknown ids</button>
      <button type="button" (click)="selectedIds.set(['mic'])">Restore multiple selection</button>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const clickButton = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    const invalidSelections = [
      {
        group: "Strict devices",
        action: "Clear strict selection",
        restore: "Restore strict selection",
        message: "In single-strict mode, exactly one icon button must be selected.",
      },
      {
        group: "Strict devices",
        action: "Select unknown id",
        restore: "Restore strict selection",
        message: "Selected IDs must belong to the icon button group.",
      },
      {
        group: "Multiple devices",
        action: "Select duplicate ids",
        restore: "Restore multiple selection",
        message: "Selected IDs must be unique.",
      },
      {
        group: "Multiple devices",
        action: "Select partly unknown ids",
        restore: "Restore multiple selection",
        message: "Selected IDs must belong to the icon button group.",
      },
    ];

    for (const { group, action, restore, message } of invalidSelections) {
      await expectWarning(() => clickButton(action), message);
      await waitFor(() => expect(canvas.queryByRole("group", { name: group })).not.toBeInTheDocument());
      await clickButton(restore);
      await waitFor(() => expect(canvas.getByRole("group", { name: group })).toBeInTheDocument());
      await expect(getPressedLabels(canvas.getByRole("group", { name: group }))).toEqual(["Microphone"]);
    }
  },
};

export const SameIconDifferentIds: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    iconButtons: [
      { id: "first-edit", name: "edit", label: "Edit first" },
      { id: "second-edit", name: "edit", label: "Edit second" },
    ],
    selectionMode: "multiple",
    selectedIds: ["first-edit"],
    selectionChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Edit second" }));
    await expect(args.selectionChange).toHaveBeenLastCalledWith(["first-edit", "second-edit"]);
    await userEvent.click(canvas.getByRole("button", { name: "Edit first" }));
    await expect(args.selectionChange).toHaveBeenLastCalledWith(["second-edit"]);
  },
};

const getTokenColor = (token: string) => {
  const colorSample = document.createElement("span");
  colorSample.style.color = `var(${token})`;
  document.body.append(colorSample);
  const { color } = getComputedStyle(colorSample);
  colorSample.remove();
  return color;
};

const expectVerticalBorderColor = async (canvasElement: HTMLElement, token: string) => {
  const expectedColor = getTokenColor(token);
  const buttonStyles = within(canvasElement)
    .getAllByRole("button")
    .map((button) => getComputedStyle(button));
  for (const { borderLeftColor, borderRightColor } of buttonStyles) {
    await expect(borderLeftColor).toBe(expectedColor);
    await expect(borderRightColor).toBe(expectedColor);
  }
  await expect(buttonStyles[0].borderTopColor).toBe(expectedColor);
  await expect(buttonStyles[buttonStyles.length - 1].borderBottomColor).toBe(expectedColor);
};

export const NeutralDisabledSelected: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "neutral",
    isDisabled: true,
  },
  play: async ({ canvasElement }) => {
    const selectedButton = within(canvasElement).getByRole("button", { name: "Read only" });
    const { backgroundColor, color } = getComputedStyle(selectedButton);
    await expect(backgroundColor).toBe(getTokenColor("--background-disabled"));
    await expect(color).toBe(getTokenColor("--content-disabled"));
  },
};

export const VerticalNeutral: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "neutral",
    orientation: "vertical",
  },
  play: async ({ canvasElement }) => {
    await expectVerticalBorderColor(canvasElement, "--border-divider");
    const [divider] = getDividers(within(canvasElement).getByRole("group"));
    await expect(divider.style.backgroundColor).toBe("var(--border-divider)");
  },
};

export const VerticalDisabled: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    isDisabled: true,
    orientation: "vertical",
  },
  play: async ({ canvasElement }) => {
    await expectVerticalBorderColor(canvasElement, "--border-disabled");
  },
};
