import { TAG_ERROR_NO_LABEL } from "@design-system-rte/core";
import { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";

import { acceptLogError } from "../../../../.storybook/testing/testing.utils";
import type { RegularIconIdKey, TogglableIconIdKey } from "../../icon/Icon";
import { RegularIcons, TogglableIcons } from "../../icon/IconMap";
import Tag from "../Tag";

import { tagThemingDecorativeRows, tagThemingStatusColumns } from "./tag-theming.constants";

const RegularIconIds = Object.keys(RegularIcons);
const TogglableIconIds = Object.keys(TogglableIcons);

const meta = {
  title: "Composants/Tag/Tag",
  component: Tag,
  tags: ["autodocs"],
  argTypes: {
    tagType: {
      control: "select",
      options: ["status", "decorative"],
    },
    status: {
      control: "select",
      options: ["success", "information", "warning", "alert"],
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
    },
    compactSpacing: {
      control: "boolean",
    },
    iconName: {
      control: "select",
      options: [undefined, ...RegularIconIds, ...TogglableIconIds],
      description: "Icon to display on the tag",
    },
  },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    tagType: "status",
    status: "success",
    color: "brand",
    compactSpacing: false,
    label: "Tag Label",
    iconName: undefined,
  },
};

export const WithoutLabel: Story = {
  args: {
    ...Default.args,
    label: "",
  },
  beforeEach: acceptLogError(TAG_ERROR_NO_LABEL),
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelector('[data-tag-type="status"]')).not.toBeInTheDocument();
  },
};

export const Decorative: Story = {
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    label: "Decorative Tag",
  },
  render: (args) => {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <Tag {...args} />
      </div>
    );
  },
};
export const WithIcon: Story = {
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    label: "Decorative Tag with Icon",
    iconName: "check",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Tag {...args} />
    </div>
  ),
};

export const Compact: Story = {
  args: {
    ...Default.args,
    tagType: "decorative",
    color: "jaune",
    compactSpacing: true,
    label: "Compact Tag",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Tag {...args} />
    </div>
  ),
};

export const Theming: Story = {
  args: {
    ...Default.args,
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Aligné sur la planche Figma « Examples ». Utilisez le sélecteur de thème et de mode Storybook : les tags héritent du `data-theme` et `data-mode` du document.",
      },
    },
  },
  render: () => (
    <div className="tag-theming">
      <section className="tag-theming__status" aria-label="Status tags">
        {tagThemingStatusColumns.map((column) => (
          <div key={column.key} className="tag-theming__status-column">
            {column.examples.map((example) => (
              <Tag
                key={`${column.key}-${example.label}`}
                tagType="status"
                status={example.status}
                label={example.label}
                compactSpacing={example.compactSpacing}
              />
            ))}
          </div>
        ))}
      </section>
      {tagThemingDecorativeRows.map((row, rowIndex) => (
        <section
          key={`decorative-row-${rowIndex}`}
          className="tag-theming__decorative"
          aria-label={`Decorative tags row ${rowIndex + 1}`}
        >
          {row.map((example) => (
            <Tag
              key={`${rowIndex}-${example.label}-${example.color}`}
              tagType="decorative"
              color={example.color}
              label={example.label}
              iconName={example.iconName as RegularIconIdKey | TogglableIconIdKey}
            />
          ))}
        </section>
      ))}
    </div>
  ),
};
