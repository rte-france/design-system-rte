import { CARD_DISABLED_WITHOUT_CLICKABLE_WARNING, CARD_MISSING_ACCESSIBLE_NAME_ERROR } from "@design-system-rte/core";
import {
  cardStoryArgTypes,
  widthExamples,
  cardTypeExamples,
  defaultStoryArgs,
  clickableStoryArgs,
  disabledStoryArgs,
} from "@design-system-rte/core/components/card/card.stories.shared";
import type { Meta, StoryObj } from "@storybook/react";
import { Fragment, type ComponentProps } from "react";
import { fn, userEvent, within, expect } from "storybook/test";

import { acceptLogError, expectLogWarn } from "../../../../.storybook/testing/testing.utils";
import Button from "../../button/Button";
import Card from "../Card";

const meta = {
  title: "Composants/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    ...cardStoryArgTypes,
    onClick: { action: "clicked" },
  },
  args: {
    onClick: fn().mockImplementation(() => console.log("Card clicked")) as ComponentProps<typeof Card>["onClick"],
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultContent = (
  <div style={{ padding: "16px" }}>
    <h2 style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "600" }}>Card Title</h2>
    <p style={{ margin: "0 0 16px 0", color: "#666", lineHeight: "1.5" }}>
      This is a sample card with some content. You can add any content you want here, including text, images, buttons,
      or other components.
    </p>
  </div>
);

export const Default: Story = {
  args: {
    ...defaultStoryArgs,
    onClick: undefined,
    children: defaultContent,
  },
};

export const Widths: Story = {
  args: defaultStoryArgs,
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {widthExamples.map((example) => (
        <Card key={example.width} {...args} width={example.width}>
          <div style={{ padding: "16px" }}>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: "600" }}>{example.label}</h3>
            <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>{example.width}</p>
          </div>
        </Card>
      ))}
    </div>
  ),
};

export const CardTypes: Story = {
  args: defaultStoryArgs,
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {cardTypeExamples.map((example) => (
        <Card key={example.cardType} {...args} cardType={example.cardType}>
          <div style={{ padding: "16px" }}>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "18px", fontWeight: "600" }}>{example.title}</h3>
            <p style={{ margin: "0", color: "#666", lineHeight: "1.5" }}>{example.description}</p>
          </div>
        </Card>
      ))}
    </div>
  ),
};

export const OnNeutralBackground: Story = {
  render: ({ onClick }) => (
    <div
      style={{
        background: "var(--background-neutral-regular-default)",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {cardTypeExamples.map(({ cardType, title }) => (
        <Fragment key={cardType}>
          <Card cardType={cardType}>
            <div style={{ padding: "16px" }}>{title} (static)</div>
          </Card>
          <Card cardType={cardType} onClick={onClick}>
            <div style={{ padding: "16px" }}>{title} (clickable)</div>
          </Card>
        </Fragment>
      ))}
    </div>
  ),
};

export const Clickable: Story = {
  tags: ["!autodocs"],
  args: clickableStoryArgs,
  render: (args) => (
    <Card {...args} onClick={args.onClick}>
      <div style={{ padding: "16px" }}>
        <h2 style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "600" }}>Clickable Card</h2>
        <p style={{ margin: "0 0 16px 0", color: "#666", lineHeight: "1.5" }}>
          This card is clickable. Click anywhere on the card to trigger an action.
        </p>
        <p style={{ margin: "0", color: "#999", fontSize: "14px" }}>
          Check the console or Actions panel to see the click event.
        </p>
      </div>
    </Card>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const cardText = canvas.getByText("Clickable Card");
    const card = cardText.closest("[data-clickable='true']") as HTMLElement;
    expect(card).toBeInTheDocument();
    await userEvent.click(card);
    expect(args.onClick).toHaveBeenCalled();
  },
};

export const ClickableWithoutAccessibleName: Story = {
  tags: ["!autodocs"],
  args: { ...clickableStoryArgs, children: undefined },
  beforeEach: acceptLogError(`[Card] ${CARD_MISSING_ACCESSIBLE_NAME_ERROR}`),
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelector("[data-clickable='true']")).not.toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: disabledStoryArgs,
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card {...args} cardType="default">
        <div style={{ padding: "16px" }}>
          <h2 style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "600" }}>Disabled Default Card</h2>
          <p style={{ margin: "0", color: "#666", lineHeight: "1.5" }}>This card is disabled and cannot be clicked.</p>
        </div>
      </Card>
      <Card {...args} cardType="outlined">
        <div style={{ padding: "16px" }}>
          <h2 style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "600" }}>Disabled Outlined Card</h2>
          <p style={{ margin: "0", color: "#666", lineHeight: "1.5" }}>This outlined card is also disabled.</p>
        </div>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll("[data-disabled='true']");
    expect(cards.length).toBeGreaterThan(0);
    cards.forEach((card) => {
      expect(card).toHaveAttribute("data-disabled", "true");
      expect(card).toHaveAttribute("aria-disabled", "true");
      expect(card).toHaveAttribute("tabindex", "-1");
    });
  },
};

export const DisabledWithoutClickable: Story = {
  tags: ["!autodocs"],
  args: { ...defaultStoryArgs, disabled: true, onClick: undefined },
  beforeEach: expectLogWarn(`[Card] ${CARD_DISABLED_WITHOUT_CLICKABLE_WARNING}`),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByText("Disabled non-clickable Card").closest("[data-clickable='false']");
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute("data-clickable", "false");
    expect(card).toHaveAttribute("data-disabled", "false");
  },
  render: (args) => (
    <Card {...args}>
      <div>Disabled non-clickable Card</div>
    </Card>
  ),
};

export const WithButtons: Story = {
  args: defaultStoryArgs,
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card {...args}>
        <div style={{ padding: "16px" }}>
          <h3 style={{ margin: "0 0 12px 0", fontSize: "18px", fontWeight: "600" }}>Primary Button</h3>
          <p style={{ margin: "0 0 16px 0", color: "#666", lineHeight: "1.5" }}>Card with primary button variant</p>
          <Button
            hierarchy="primary"
            label="Primary Action"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          />
        </div>
      </Card>
      <Card {...args}>
        <div style={{ padding: "16px" }}>
          <h3 style={{ margin: "0 0 12px 0", fontSize: "18px", fontWeight: "600" }}>Secondary Button</h3>
          <p style={{ margin: "0 0 16px 0", color: "#666", lineHeight: "1.5" }}>Card with secondary button variant</p>
          <Button hierarchy="secondary" label="Secondary Action" onClick={() => console.log("Secondary clicked")} />
        </div>
      </Card>
      <Card {...args}>
        <div style={{ padding: "16px" }}>
          <h3 style={{ margin: "0 0 12px 0", fontSize: "18px", fontWeight: "600" }}>Multiple Buttons</h3>
          <p style={{ margin: "0 0 16px 0", color: "#666", lineHeight: "1.5" }}>Card with multiple button actions</p>
          <div style={{ display: "flex", gap: "8px" }}>
            <Button
              hierarchy="primary"
              label="Save"
              onClick={(e) => {
                e.stopPropagation();
              }}
            />
            <Button
              appearance="neutral"
              hierarchy="transparent"
              label="Cancel"
              onClick={(e) => {
                e.stopPropagation();
              }}
            />
          </div>
        </div>
      </Card>
    </div>
  ),
};

export const ClickableWithContent: Story = {
  args: clickableStoryArgs,
  render: (args) => (
    <Card {...args}>
      <div style={{ padding: "16px" }}>
        <h2 style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "600" }}>Clickable Card with Button</h2>
        <p style={{ margin: "0 0 16px 0", color: "#666", lineHeight: "1.5" }}>
          This card is clickable. Click anywhere on the card to trigger the card click event. The button inside will
          stop propagation, so clicking it won't trigger the card click.
        </p>
        <Button
          hierarchy="primary"
          label="Action Button"
          onClick={(e) => {
            e.stopPropagation();
          }}
        />
      </div>
    </Card>
  ),
};
