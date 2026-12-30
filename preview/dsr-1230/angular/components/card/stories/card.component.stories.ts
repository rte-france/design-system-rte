import { CARD_DISABLED_WITHOUT_CLICKABLE_WARNING, CARD_MISSING_ACCESSIBLE_NAME_ERROR } from "@design-system-rte/core";
import {
  cardStoryArgTypes,
  widthExamples,
  cardTypeExamples,
  defaultStoryArgs,
  clickableStoryArgs,
  disabledStoryArgs,
} from "@design-system-rte/core/components/card/card.stories.shared";
import type { Meta, StoryObj } from "@storybook/angular";
import { moduleMetadata } from "@storybook/angular";
import { fn, userEvent, within, expect } from "storybook/test";

import { acceptLogError, expectLogWarn } from "../../../../../../../.storybook/testing/testing.utils";
import { ButtonComponent } from "../../button/button.component";
import { CardComponent } from "../card.component";

const meta: Meta<CardComponent> = {
  title: "Composants/Card",
  component: CardComponent,
  tags: ["autodocs"],
  argTypes: {
    ...cardStoryArgTypes,
    cardClicked: { action: "clicked" },
  },
  args: { cardClicked: fn() },
};

export default meta;
type Story = StoryObj<CardComponent>;

const defaultContent = `
  <div style="padding: 16px;">
    <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 600;">Card Title</h2>
    <p style="margin: 0 0 16px 0; color: #666; line-height: 1.5;">
      This is a sample card with some content. You can add any content you want here, including text, images, buttons,
      or other components.
    </p>
  </div>
`;

export const Default: Story = {
  args: defaultStoryArgs,
  render: (args) => ({
    props: args,
    template: `
      <rte-card
        [width]="width"
        [height]="height"
        [cardType]="cardType"
        [clickable]="clickable"
        [disabled]="disabled"
        (cardClicked)="cardClicked()"
      >
        ${defaultContent}
      </rte-card>
    `,
  }),
};

function generateWidthsTemplate(examples: typeof widthExamples): string {
  return examples
    .map(
      (example) => `
        <rte-card width="${example.width}" [cardType]="cardType" [clickable]="clickable" [disabled]="disabled">
          <div style="padding: 16px;">
            <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">${example.label}</h3>
            <p style="margin: 0; color: #666; font-size: 14px;">${example.width}</p>
          </div>
        </rte-card>`,
    )
    .join("");
}

export const Widths: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${generateWidthsTemplate(widthExamples)}
      </div>
    `,
  }),
};

function generateCardTypesTemplate(examples: typeof cardTypeExamples): string {
  return examples
    .map(
      (example) => `
        <rte-card width="480px" cardType="${example.cardType}" [clickable]="clickable" [disabled]="disabled">
          <div style="padding: 16px;">
            <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600;">${example.title}</h3>
            <p style="margin: 0; color: #666; line-height: 1.5;">
              ${example.description}
            </p>
          </div>
        </rte-card>`,
    )
    .join("");
}

export const CardTypes: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${generateCardTypesTemplate(cardTypeExamples)}
      </div>
    `,
  }),
};

export const OnNeutralBackground: Story = {
  render: (args) => ({
    props: { ...args, cardTypeExamples },
    template: `
      <div style="background: var(--background-neutral-regular-default); padding: 16px;
                  display: flex; flex-direction: column; gap: 16px;">
        @for (example of cardTypeExamples; track example.cardType) {
          <rte-card [cardType]="example.cardType">
            <div style="padding: 16px;">{{ example.title }} (static)</div>
          </rte-card>
          <rte-card [cardType]="example.cardType" [clickable]="true" (cardClicked)="cardClicked()">
            <div style="padding: 16px;">{{ example.title }} (clickable)</div>
          </rte-card>
        }
      </div>
    `,
  }),
};

export const Clickable: Story = {
  tags: ["!autodocs"],
  args: clickableStoryArgs,
  render: (args) => ({
    props: {
      ...args,
      onCardClick() {
        console.log("Card clicked!");
        args.cardClicked();
      },
    },
    template: `
      <rte-card
        [width]="width"
        [height]="height"
        [cardType]="cardType"
        [clickable]="clickable"
        [disabled]="disabled"
        (cardClicked)="onCardClick()"
      >
        <div style="padding: 16px;">
          <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 600;">Clickable Card</h2>
          <p style="margin: 0 0 16px 0; color: #666; line-height: 1.5;">
            This card is clickable. Click anywhere on the card to trigger an action.
          </p>
          <p style="margin: 0; color: #999; font-size: 14px;">
            Check the console or Actions panel to see the click event.
          </p>
        </div>
      </rte-card>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button", { name: /^Clickable Card/ });
    expect(card).toHaveClass("rte-card");
    await userEvent.click(card);
    expect(args.cardClicked).toHaveBeenCalled();
  },
};

export const ClickableWithoutAccessibleName: Story = {
  tags: ["!autodocs"],
  args: clickableStoryArgs,
  beforeEach: acceptLogError(`[Card] ${CARD_MISSING_ACCESSIBLE_NAME_ERROR}`),
  render: (args) => ({
    props: args,
    template: `
      <rte-card
        [clickable]="clickable"
        [disabled]="disabled"
        (cardClicked)="cardClicked()"
      ></rte-card>
    `,
  }),
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelector(".rte-card")).not.toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: disabledStoryArgs,
  render: (args) => ({
    props: {
      ...args,
      onCardClick() {
        console.log("This should not be called when disabled");
        args.cardClicked();
      },
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <rte-card
          width="480px"
          cardType="default"
          [clickable]="true"
          [disabled]="true"
          (cardClicked)="onCardClick()"
        >
          <div style="padding: 16px;">
            <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 600;">Disabled Default Card</h2>
            <p style="margin: 0; color: #666; line-height: 1.5;">
              This card is disabled and cannot be clicked.
            </p>
          </div>
        </rte-card>
        <rte-card
          width="480px"
          cardType="outlined"
          [clickable]="true"
          [disabled]="true"
          (cardClicked)="onCardClick()"
        >
          <div style="padding: 16px;">
            <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 600;">Disabled Outlined Card</h2>
            <p style="margin: 0; color: #666; line-height: 1.5;">
              This outlined card is also disabled.
            </p>
          </div>
        </rte-card>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll(".rte-card");
    expect(cards).toHaveLength(2);
    cards.forEach((card) => {
      expect(card).toHaveAttribute("data-disabled", "true");
      expect(card).toHaveAttribute("aria-disabled", "true");
      expect(card).toHaveAttribute("tabindex", "-1");
    });
  },
};

export const DisabledWithoutClickable: Story = {
  tags: ["!autodocs"],
  args: { ...defaultStoryArgs, disabled: true },
  beforeEach: expectLogWarn(`[Card] ${CARD_DISABLED_WITHOUT_CLICKABLE_WARNING}`),
  render: (args) => ({
    props: args,
    template: `
      <rte-card [disabled]="disabled">
        <div>Disabled non-clickable Card</div>
      </rte-card>
    `,
  }),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByText("Disabled non-clickable Card").closest(".rte-card");
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute("data-clickable", "false");
    expect(card).toHaveAttribute("data-disabled", "false");
  },
};

export const WithButtons: Story = {
  decorators: [
    moduleMetadata({
      imports: [ButtonComponent],
    }),
  ],
  args: defaultStoryArgs,
  render: (args) => ({
    props: {
      ...args,
      onPrimaryClick() {
        console.log("Primary button clicked");
      },
      onSecondaryClick() {
        console.log("Secondary button clicked");
      },
      onNeutralClick() {
        console.log("Neutral button clicked");
      },
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <rte-card [width]="width" [height]="height" [cardType]="cardType" [clickable]="clickable" [disabled]="disabled">
          <div style="padding: 16px;">
            <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600;">Primary Button</h3>
            <p style="margin: 0 0 16px 0; color: #666; line-height: 1.5;">
              Card with primary button variant
            </p>
            <button rteButton rteButtonHierarchy="primary" rteButtonSize="m" (click)="onPrimaryClick()">
              Primary Action
            </button>
          </div>
        </rte-card>
        <rte-card [width]="width" [height]="height" [cardType]="cardType" [clickable]="clickable" [disabled]="disabled">
          <div style="padding: 16px;">
            <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600;">Secondary Button</h3>
            <p style="margin: 0 0 16px 0; color: #666; line-height: 1.5;">
              Card with secondary button variant
            </p>
            <button rteButton rteButtonHierarchy="secondary" rteButtonSize="m" (click)="onSecondaryClick()">
              Secondary Action
            </button>
          </div>
        </rte-card>
        <rte-card [width]="width" [height]="height" [cardType]="cardType" [clickable]="clickable" [disabled]="disabled">
          <div style="padding: 16px;">
            <h3 style="margin: 0 0 12px 0; font-size: 18px; font-weight: 600;">Multiple Buttons</h3>
            <p style="margin: 0 0 16px 0; color: #666; line-height: 1.5;">
              Card with multiple button actions
            </p>
            <div style="display: flex; gap: 8px;">
              <button rteButton rteButtonHierarchy="primary" rteButtonSize="m" (click)="onPrimaryClick()">
                Save
              </button>
              <button rteButton rteButtonAppearance="neutral" rteButtonHierarchy="transparent" rteButtonSize="m" (click)="onNeutralClick()">
                Cancel
              </button>
            </div>
          </div>
        </rte-card>
      </div>
    `,
  }),
};

export const ClickableWithContent: Story = {
  decorators: [
    moduleMetadata({
      imports: [ButtonComponent],
    }),
  ],
  args: clickableStoryArgs,
  render: (args) => ({
    props: {
      ...args,
      onCardClick() {
        console.log("Card clicked!");
        args.cardClicked();
      },
      onButtonClick(event: Event) {
        event.stopPropagation();
        console.log("Button clicked inside card");
      },
    },
    template: `
      <rte-card
        [width]="width"
        [height]="height"
        [cardType]="cardType"
        [clickable]="clickable"
        [disabled]="disabled"
        (cardClicked)="onCardClick()"
      >
        <div style="padding: 16px;">
          <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 600;">Clickable Card with Button</h2>
          <p style="margin: 0 0 16px 0; color: #666; line-height: 1.5;">
            This card is clickable. Click anywhere on the card to trigger the card click event.
            The button inside will stop propagation, so clicking it won't trigger the card click.
          </p>
          <button rteButton rteButtonHierarchy="primary" rteButtonSize="m" (click)="onButtonClick($event)">
            Action Button
          </button>
        </div>
      </rte-card>
    `,
  }),
};
