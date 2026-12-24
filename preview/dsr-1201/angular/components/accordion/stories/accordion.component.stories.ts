import { Component, signal } from "@angular/core";
import type { Meta, StoryObj } from "@storybook/angular";
import { moduleMetadata } from "@storybook/angular";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../../../../.storybook/testing/testing.utils";
import { AccordionComponent } from "../accordion.component";

@Component({
  selector: "story-accordion-exclusive-demo",
  imports: [AccordionComponent],
  template: `
    <div style="width: 400px; background: #c7dbf0; padding: 16px; overflow: scroll; height: 200px;">
      <rte-accordion
        title="Accordion title"
        alignment="right"
        appearance="brand"
        [compactSpacing]="false"
        [disabled]="false"
        icon="power-wind"
        [isOpen]="openIndex() === 0"
        size="s"
        (isOpenChange)="onFirstOpenChange($event)"
      >
        <p style="margin: 0; font-family: Arial">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
          tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
        </p>
      </rte-accordion>
      <rte-accordion
        title="Accordion title"
        alignment="right"
        appearance="brand"
        [compactSpacing]="false"
        [disabled]="false"
        icon="power-wind"
        [isOpen]="openIndex() === 1"
        size="s"
        (isOpenChange)="onSecondOpenChange($event)"
      >
        <p style="margin: 0; font-family: Arial">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
          tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
        </p>
      </rte-accordion>
    </div>
  `,
})
class AccordionExclusiveDemoComponent {
  protected readonly openIndex = signal<number | null>(null);

  protected onFirstOpenChange(isOpen: boolean): void {
    this.openIndex.set(isOpen ? 0 : null);
  }

  protected onSecondOpenChange(isOpen: boolean): void {
    this.openIndex.set(isOpen ? 1 : null);
  }
}

const loremParagraph = `
  <p style="margin: 0; font-family: Arial">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
    tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
  </p>
`;
const secondTitle = "Second accordion title";
const panelLinkLabel = "Link inside the panel";
const nextButtonLabel = "Button after the accordion";

const meta: Meta<AccordionComponent> = {
  title: "Composants/Accordion",
  component: AccordionComponent,
  tags: ["autodocs"],
  decorators: [
    moduleMetadata({
      imports: [AccordionComponent],
    }),
  ],
  argTypes: {
    alignment: {
      options: ["left", "right"],
      control: { type: "radio" },
    },
    appearance: {
      options: ["brand", "neutral"],
      control: { type: "radio" },
    },
    compactSpacing: {
      control: { type: "boolean" },
    },
    disabled: {
      control: { type: "boolean" },
    },
    size: {
      options: ["s", "l"],
      control: { type: "radio" },
    },
  },
  args: {
    clicked: fn(),
    isOpenChange: fn(),
  },
};

export default meta;
type Story = StoryObj<AccordionComponent>;

export const Default: Story = {
  tags: ["!autodocs"],
  args: {
    alignment: "right",
    title: "Accordion title",
    icon: "power-wind",
    disabled: false,
    appearance: "brand",
    compactSpacing: false,
    size: "s",
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 400px; background: #c7dbf0; padding: 16px">
        <rte-accordion
          [alignment]="alignment"
          [title]="title"
          [appearance]="appearance"
          [compactSpacing]="compactSpacing"
          [disabled]="disabled"
          [icon]="icon"
          [size]="size"
          (clicked)="clicked($event)"
          (isOpenChange)="isOpenChange($event)"
        >
          ${loremParagraph}
        </rte-accordion>
        <rte-accordion
          [alignment]="alignment"
          [appearance]="appearance"
          [compactSpacing]="compactSpacing"
          [disabled]="disabled"
          [icon]="icon"
          title="${secondTitle}"
          [size]="size"
          (clicked)="clicked($event)"
          (isOpenChange)="isOpenChange($event)"
        >
          ${loremParagraph}
        </rte-accordion>
      </div>
    `,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const titles = [args.title, secondTitle];
    const buttons = titles.map((name) => canvas.getByRole("button", { name }));
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
    await focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    await expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
    for (const [index, name] of titles.entries()) {
      const button = buttons[index];
      const panel = canvas.getByRole("region", { name });
      await expect(button).toHaveAttribute("aria-controls", panel.id);
      const label = panel.ownerDocument.getElementById(panel.getAttribute("aria-labelledby") ?? "");
      await expect(button).toContainElement(label);
    }
  },
};

export const Compatibility: Story = {
  tags: ["!autodocs"],
  render: () => ({
    template: `
      <rte-accordion title="Legacy" alignement="left" [compactSpacing]="true" size="large" />
      <rte-accordion title="Current" alignement="left" alignment="right" [isCompact]="true" size="l" />
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const legacy = canvas.getByRole("button", { name: "Legacy" });
    const current = canvas.getByRole("button", { name: "Current" });

    await expect(legacy.firstElementChild?.firstElementChild).toHaveClass("rte-accordion-chevron");
    await expect(current.firstElementChild?.lastElementChild).toHaveClass("rte-accordion-chevron");
    await expect(legacy).toHaveAttribute("data-is-compact", "true");
    await expect(current).toHaveAttribute("data-is-compact", "true");
  },
};

export const Brand: Story = {
  args: {
    ...Default.args,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="background: #c7dbf0; padding: 16px; display: flex; flex-direction: column">
        <div style="width: 400px">
          <rte-accordion
            [alignment]="alignment"
            [appearance]="appearance"
            [title]="title"
            [compactSpacing]="compactSpacing"
            [disabled]="disabled"
            [icon]="icon"
            [size]="size"
            (clicked)="clicked($event)"
            (isOpenChange)="isOpenChange($event)"
          >
            ${loremParagraph}
          </rte-accordion>
          <rte-accordion
            alignment="left"
            [appearance]="appearance"
            [title]="title"
            [compactSpacing]="compactSpacing"
            [disabled]="disabled"
            [icon]="icon"
            [size]="size"
            (clicked)="clicked($event)"
            (isOpenChange)="isOpenChange($event)"
          >
            ${loremParagraph}
          </rte-accordion>
        </div>
        <div style="width: 400px">
          <rte-accordion
            alignment="left"
            [appearance]="appearance"
            [title]="title"
            [compactSpacing]="compactSpacing"
            [disabled]="disabled"
            [icon]="icon"
            size="l"
            (clicked)="clicked($event)"
            (isOpenChange)="isOpenChange($event)"
          >
            ${loremParagraph}
          </rte-accordion>
          <rte-accordion
            alignment="right"
            [appearance]="appearance"
            [title]="title"
            [compactSpacing]="compactSpacing"
            [disabled]="disabled"
            [icon]="icon"
            size="l"
            (clicked)="clicked($event)"
            (isOpenChange)="isOpenChange($event)"
          >
            ${loremParagraph}
          </rte-accordion>
        </div>
      </div>
    `,
  }),
};

export const Neutral: Story = {
  args: {
    ...Default.args,
    appearance: "neutral",
  },
  render: Brand.render,
};

export const Compact: Story = {
  args: {
    ...Default.args,
    isCompact: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column">
        <div style="background: #c7dbf0; padding: 16px; display: flex; flex-direction: column">
          <div style="width: 400px">
            <rte-accordion
              [alignment]="alignment"
              [appearance]="appearance"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="left"
              [appearance]="appearance"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
          <div style="width: 400px">
            <rte-accordion
              alignment="left"
              [appearance]="appearance"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="right"
              [appearance]="appearance"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
        </div>
        <div style="background: #c7dbf0; padding: 16px; display: flex; flex-direction: column">
          <div style="width: 400px">
            <rte-accordion
              appearance="neutral"
              [alignment]="alignment"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="left"
              appearance="neutral"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
          <div style="width: 400px">
            <rte-accordion
              alignment="left"
              appearance="neutral"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="right"
              appearance="neutral"
              [title]="title"
              [isCompact]="isCompact"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
        </div>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column">
        <div style="background: #c7dbf0; padding: 16px; display: flex; flex-direction: column">
          <div style="width: 400px">
            <rte-accordion
              [alignment]="alignment"
              [appearance]="appearance"
              [title]="title"
              [compactSpacing]="compactSpacing"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="left"
              [appearance]="appearance"
              [title]="title"
              [compactSpacing]="compactSpacing"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
          <div style="width: 400px">
            <rte-accordion
              alignment="left"
              [appearance]="appearance"
              [title]="title"
              [compactSpacing]="compactSpacing"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="right"
              [appearance]="appearance"
              [title]="title"
              [compactSpacing]="compactSpacing"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
        </div>
        <div style="background: #c7dbf0; padding: 16px; display: flex; flex-direction: column">
          <div style="width: 400px">
            <rte-accordion
              [title]="title"
              [compactSpacing]="true"
              [alignment]="alignment"
              [appearance]="appearance"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="left"
              [title]="title"
              [compactSpacing]="true"
              [appearance]="appearance"
              [disabled]="disabled"
              [icon]="icon"
              [size]="size"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
          <div style="width: 400px">
            <rte-accordion
              alignment="left"
              [title]="title"
              [compactSpacing]="true"
              [appearance]="appearance"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
            <rte-accordion
              alignment="right"
              [title]="title"
              [compactSpacing]="true"
              [appearance]="appearance"
              [disabled]="disabled"
              [icon]="icon"
              size="l"
              (clicked)="clicked($event)"
              (isOpenChange)="isOpenChange($event)"
            >
              ${loremParagraph}
            </rte-accordion>
          </div>
        </div>
      </div>
    `,
  }),
};

export const Exclusive: Story = {
  decorators: [
    moduleMetadata({
      imports: [AccordionExclusiveDemoComponent],
    }),
  ],
  render: () => ({
    template: `<story-accordion-exclusive-demo />`,
  }),
};

export const ClosedPanelKeyboardNavigation: Story = {
  tags: ["!autodocs"],
  render: () => ({
    template: `
      <rte-accordion title="Accordion title">
        <a href="#">${panelLinkLabel}</a>
      </rte-accordion>
      <button type="button">${nextButtonLabel}</button>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordionButton = canvas.getByRole("button", { name: "Accordion title" });
    const nextButton = canvas.getByRole("button", { name: nextButtonLabel });

    accordionButton.focus();
    await userEvent.tab();

    await expect(nextButton).toHaveFocus();
  },
};

export const ReclosedPanelKeyboardNavigation: Story = {
  tags: ["!autodocs"],
  render: ClosedPanelKeyboardNavigation.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordionButton = canvas.getByRole("button", { name: "Accordion title" });
    const nextButton = canvas.getByRole("button", { name: nextButtonLabel });
    const panelLink = canvas.getByText(panelLinkLabel);

    accordionButton.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(panelLink).toBeVisible());
    await userEvent.tab();
    await expect(panelLink).toHaveFocus();

    await userEvent.tab({ shift: true });
    await expect(accordionButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(panelLink).not.toBeVisible());
    await userEvent.tab();

    await expect(nextButton).toHaveFocus();
  },
};
