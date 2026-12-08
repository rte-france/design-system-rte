import { TAG_ERROR_NO_LABEL } from "@design-system-rte/core";
import { Meta, StoryObj, moduleMetadata } from "@storybook/angular";
import { expect } from "@storybook/test";

import { acceptLogError } from "../../../../../../../.storybook/testing/testing.utils";
import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/icon-map";
import { TagComponent } from "../tag.component";

import { tagThemingDecorativeRows, tagThemingStatusColumns } from "./tag-theming.constants";

const RegularIconIds = Object.keys(RegularIconsList);

function buildTagThemingShowcaseTemplate(): string {
  const statusColumns = tagThemingStatusColumns
    .map(
      (column) => `
      <div class="tag-theming__status-column">
        ${column.examples
          .map((example) => {
            const compactAttribute = example.compactSpacing ? ` [compactSpacing]="true"` : "";
            return `<rte-tag tagType="status" status="${example.status}" label="${example.label}"${compactAttribute} />`;
          })
          .join("\n")}
      </div>
    `,
    )
    .join("");

  const decorativeRows = tagThemingDecorativeRows
    .map(
      (row, rowIndex) => `
      <section class="tag-theming__decorative" aria-label="Decorative tags row ${rowIndex + 1}">
        ${row
          .map(
            (example) =>
              `<rte-tag tagType="decorative" color="${example.color}" label="${example.label}" iconName="${example.iconName}" />`,
          )
          .join("\n")}
      </section>
    `,
    )
    .join("");

  return `
    <div class="tag-theming">
      <section class="tag-theming__status" aria-label="Status tags">
        ${statusColumns}
      </section>
      ${decorativeRows}
    </div>
  `;
}

const TogglableIconIds = Object.keys(TogglableIconsList);

const meta: Meta<TagComponent> = {
  title: "Composants/Tag/Tag",
  component: TagComponent,
  tags: ["autodocs"],
  argTypes: {
    tagType: {
      control: "select",
      options: ["status", "decorative"],
      description: "Type of tag",
    },
    status: {
      control: "select",
      options: ["success", "information", "warning", "alert"],
      description: "Status for status tag",
    },
    color: {
      control: "select",
      options: [
        "brand",
        "neutral",
        "neutral-bold",
        "azur",
        "azur-bold",
        "bleu-iceberg",
        "bleu-iceberg-bold",
        "vert-foret",
        "vert-foret-bold",
        "violet",
        "violet-bold",
        "bleu-rte",
        "bleu-rte-bold",
        "bleu-digital",
        "bleu-digital-bold",
        "marine",
        "marine-bold",
        "bleu-petrole",
        "bleu-petrole-bold",
        "bleu-cyan",
        "bleu-cyan-bold",
        "vert",
        "vert-bold",
        "vert-indications",
        "vert-indications-bold",
        "vert-digital",
        "vert-digital-bold",
        "jaune",
        "jaune-bold",
        "jaune-ocre",
        "jaune-ocre-bold",
        "jaune-indications",
        "jaune-indications-bold",
        "saumon",
        "saumon-bold",
        "rose",
        "rose-bold",
        "fuschia",
        "fuschia-bold",
        "rouge-indication",
        "rouge-indication-bold",
        "taupe",
        "taupe-bold",
      ],
      description: "Color of the tag",
    },
    compactSpacing: {
      control: "boolean",
      description: "Compact spacing for tag",
    },
    label: {
      control: "text",
      description: "Label text for tag",
    },
    iconName: {
      control: "select",
      description: "Custom icon name",
      options: [undefined, ...RegularIconIds, ...TogglableIconIds],
    },
    computedIconName: {
      table: {
        disable: true,
      },
    },
    isValidIconName: {
      table: {
        disable: true,
      },
    },
  },
};
export default meta;
type Story = StoryObj<TagComponent>;

export const Default: Story = {
  args: {
    label: "Tag",
    color: "brand",
    tagType: "status",
    status: "success",
    compactSpacing: false,
    iconName: "check",
  },
};

export const WithoutLabel: Story = {
  args: {
    ...Default.args,
    label: "",
  },
  beforeEach: acceptLogError(TAG_ERROR_NO_LABEL),
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelector(".rte-tag")).not.toBeInTheDocument();
  },
};

export const Decorative: Story = {
  args: {
    tagType: "decorative",
    color: "saumon",
    compactSpacing: false,
    label: "Decorative Tag",
  },
};

export const WithIcon: Story = {
  args: {
    tagType: "status",
    status: "information",
    color: "saumon",
    compactSpacing: false,
    label: "Tag with Icon",
  },
};

export const Compact: Story = {
  args: {
    tagType: "decorative",
    color: "saumon",
    compactSpacing: true,
    label: "Compact Tag",
  },
};

export const Theming: Story = {
  tags: ["!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [TagComponent],
    }),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Aligné sur la planche Figma « Examples ». Utilisez le sélecteur de thème et de mode Storybook : les tags héritent du `data-theme` et `data-mode` du document.",
      },
    },
  },
  render: () => ({
    template: buildTagThemingShowcaseTemplate(),
  }),
};
