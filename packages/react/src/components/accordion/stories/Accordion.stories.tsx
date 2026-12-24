import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { userEvent, waitFor, within, expect } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../.storybook/testing/testing.utils";
import Accordion from "../Accordion";

const meta = {
  title: "Composants/Accordion",
  component: Accordion,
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
    title: {
      control: { type: "text" },
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

const secondTitle = "Second accordion title";
const panelLinkLabel = "Link inside the panel";
const nextButtonLabel = "Button after the accordion";

export const Default: Story = {
  tags: ["!autodocs"],
  args: {
    alignment: "right",
    icon: "power-wind",
    disabled: false,
    isOpen: false,
    appearance: "brand",
    compactSpacing: false,
    size: "s",
    title: "Accordion title",
  },

  render: (args) => (
    <div style={{ width: "400px", background: "#C7DBF0", padding: "16px" }}>
      <Accordion {...args}>
        <p style={{ margin: 0, fontFamily: "Arial" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
          tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
        </p>
      </Accordion>
      <Accordion {...args} title={secondTitle}>
        <p style={{ margin: 0, fontFamily: "Arial" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
          tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
        </p>
      </Accordion>
    </div>
  ),

  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const titles = [args.title, secondTitle];
    const buttons = await Promise.all(titles.map((name) => canvas.findByRole("button", { name })));
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
    focusElementBeforeComponent();

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");

    for (const [index, name] of titles.entries()) {
      const button = buttons[index];
      const panel = canvas.getByRole("region", { name });
      await expect(button).toHaveAttribute("aria-expanded", "true");
      await expect(button).toHaveAttribute("aria-controls", panel.id);
      const label = panel.ownerDocument.getElementById(panel.getAttribute("aria-labelledby") ?? "");
      await expect(button).toContainElement(label);
    }
  },
};

export const Compatibility: Story = {
  tags: ["!autodocs"],
  args: { title: "Accordion title" },
  render: () => (
    <>
      <Accordion title="Legacy" alignement="left" compactSpacing size="large" />
      <Accordion title="Current" alignement="left" alignment="right" isCompact size="l" />
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const legacy = canvas.getByRole("button", { name: "Legacy" });
    const current = canvas.getByRole("button", { name: "Current" });

    await expect(legacy.firstElementChild?.firstElementChild).toHaveAttribute("width", "32");
    await expect(current.firstElementChild?.lastElementChild).toHaveAttribute("width", "32");
    await expect(legacy).toHaveAttribute("data-compact-spacing", "true");
    await expect(current).toHaveAttribute("data-compact-spacing", "true");
  },
};

export const Brand: Story = {
  args: {
    ...Default.args,
  },

  render: (args) => (
    <div style={{ background: "#C7DBF0", padding: "16px", display: "flex", flexDirection: "column" }}>
      <div style={{ width: "400px" }}>
        <Accordion {...args}>
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignment="left">
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
      <div style={{ width: "400px" }}>
        <Accordion {...args} alignment="left" size="l">
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignment="right" size="l">
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
    </div>
  ),
};
export const Neutral: Story = {
  args: {
    ...Default.args,
    appearance: "neutral",
  },

  render: (args) => (
    <div style={{ background: "#C7DBF0", padding: "16px", display: "flex", flexDirection: "column" }}>
      <div style={{ width: "400px" }}>
        <Accordion {...args}>
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignment="left">
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
      <div style={{ width: "400px" }}>
        <Accordion {...args} alignment="left" size="l">
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignment="right" size="l">
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
    </div>
  ),
};

export const Compact: Story = {
  args: {
    ...Default.args,
    isCompact: true,
  },

  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#C7DBF0", padding: "16px", display: "flex", flexDirection: "column" }}>
        <div style={{ width: "400px" }}>
          <Accordion {...args}>
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="left">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{ width: "400px" }}>
          <Accordion {...args} alignment="left" size="l">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
      <div style={{ background: "#C7DBF0", padding: "16px", display: "flex", flexDirection: "column" }}>
        <div style={{ width: "400px" }}>
          <Accordion {...args} appearance="neutral">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="left" appearance="neutral">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{ width: "400px" }}>
          <Accordion {...args} alignment="left" size="l" appearance="neutral">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l" appearance="neutral">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },

  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#C7DBF0", padding: "16px", display: "flex", flexDirection: "column" }}>
        <div style={{ width: "400px" }}>
          <Accordion {...args}>
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="left">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{ width: "400px" }}>
          <Accordion {...args} alignment="left" size="l">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l">
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
      <div style={{ background: "#C7DBF0", padding: "16px", display: "flex", flexDirection: "column" }}>
        <div style={{ width: "400px" }}>
          <Accordion {...args} compactSpacing>
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="left" compactSpacing>
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{ width: "400px" }}>
          <Accordion {...args} alignment="left" size="l" compactSpacing>
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l" compactSpacing>
            <p style={{ margin: 0, fontFamily: "Arial" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
    </div>
  ),
};

export const Exclusive: Story = {
  args: {
    ...Default.args,
  },

  render: (args) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
      <div style={{ width: "400px", background: "#C7DBF0", padding: "16px", overflow: "scroll", height: "200px" }}>
        <Accordion
          {...args}
          isOpen={openIndex === 0}
          onClick={() => setOpenIndex((prevIndex) => (prevIndex === 0 ? null : 0))}
        >
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion
          {...args}
          isOpen={openIndex === 1}
          onClick={() => setOpenIndex((prevIndex) => (prevIndex === 1 ? null : 1))}
        >
          <p style={{ margin: 0, fontFamily: "Arial" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nsl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
    );
  },
};

export const ClosedPanelKeyboardNavigation: Story = {
  tags: ["!autodocs"],
  args: { title: "Accordion title" },
  render: (args) => (
    <>
      <Accordion {...args}>
        <a href="#">{panelLinkLabel}</a>
      </Accordion>
      <button type="button">{nextButtonLabel}</button>
    </>
  ),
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
  ...ClosedPanelKeyboardNavigation,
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
