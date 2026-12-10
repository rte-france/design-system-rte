import { BadgeContent, BadgeSize, BadgeType } from "@design-system-rte/core/components/badge/badge.interface";
import { TESTING_DOWN_KEY, TESTING_UP_KEY } from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import { Meta, moduleMetadata, StoryObj } from "@storybook/angular";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { RegularIcons as RegularIconsList, TogglableIcons as TogglableIconsList } from "../../icon/icon-map";
import { DropdownDirective } from "../dropdown.directive";
import { DropdownModule } from "../dropdown.module";

const RegularIconIds = Object.keys(RegularIconsList);
const TogglableIconIds = Object.keys(TogglableIconsList);

const MOCKUP_ITEMS = [
  { label: "Messages", leftIcon: "mail", hasSeparator: true },
  { label: "Actions", leftIcon: "settings" },
  { label: "Help", leftIcon: "help" },
  {
    label: "More information",
    leftIcon: "info",
    hasSeparator: true,
    children: [{ label: "First option" }, { label: "Second option" }, { label: "Third option", hasSeparator: true }],
  },
  { label: "Username", leftIcon: "user-circle", disabled: true },
];

const meta: Meta<DropdownDirective> = {
  title: "Composants/Dropdown",
  id: "Dropdown",
  component: DropdownDirective,
  tags: ["autodocs"],
  argTypes: {
    rteDropdownPosition: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      defaultValue: "bottom",
    },
  },
  parameters: {
    layout: "centered",
  },
};
export default meta;
type Story = StoryObj<DropdownDirective>;

export const Default: Story = {
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => ({
    props: {
      ...args,
      items: MOCKUP_ITEMS,
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Menu principal ⬇</button>
      <rte-dropdown-menu [items]="items"/>
    </div>
    `,
  }),
};

export const WithBadge: StoryObj<{
  badgeContent?: BadgeContent;
  badgeType?: BadgeType;
  badgeIcon: string;
  showBadge: boolean;
  badgeCount: number;
  badgeSize?: BadgeSize;
}> = {
  args: {
    badgeContent: "empty" as BadgeContent,
    badgeType: "indicator" as BadgeType,
    badgeIcon: "settings",
    showBadge: true,
    badgeCount: 56,
    badgeSize: "m" as BadgeSize,
  },
  argTypes: {
    badgeContent: {
      control: "select",
      options: ["number", "icon", "empty"],
    },
    badgeType: {
      control: "select",
      options: ["brand", "neutral", "indicator"],
    },
    badgeIcon: {
      control: "select",
      options: ["", ...RegularIconIds, ...TogglableIconIds].sort((firstIconId, secondIconId) =>
        firstIconId.localeCompare(secondIconId),
      ),
    },
    showBadge: {
      control: "boolean",
    },
    badgeCount: {
      control: "number",
    },
    badgeSize: {
      control: "select",
      options: ["xs", "s", "m", "l"],
    },
  },
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  render: (args) => ({
    props: {
      ...args,
      items: [
        ...MOCKUP_ITEMS,
        {
          label: "Notifications",
          leftIcon: "notification",
          badgeCount: 4,
          badgeType: args.badgeType,
          showBadge: args.showBadge,
          badgeContent: args.badgeContent,
          badgeSize: args.badgeSize,
        },
      ],
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Menu principal ⬇</button>
      <rte-dropdown-menu [items]="items"/>
    </div>
    `,
  }),
};

export const WithCritical: Story = {
  tags: ["!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => ({
    props: {
      ...args,
      items: [
        { label: "Messages", leftIcon: "mail", hasSeparator: true },
        {
          label: "Actions",
          leftIcon: "settings",
          isCritical: true,
          children: [
            {
              label: "Edit",
              leftIcon: "edit",
              children: [
                { label: "Cut", leftIcon: "cut", trailingText: "⌘X" },
                { label: "Copy", leftIcon: "copy", trailingText: "⌘C" },
                { label: "Paste", leftIcon: "paste", trailingText: "⌘V" },
              ],
            },
            { label: "Archive", leftIcon: "archive" },
            { label: "Delete", leftIcon: "delete" },
          ],
        },
        { label: "Help", leftIcon: "help" },
        { label: "More information", leftIcon: "info", hasSeparator: true, isCritical: true },
        { label: "First option", hasIndent: true },
        { label: "Second option", hasIndent: true },
        { label: "Third option", hasSeparator: true, hasIndent: true },
        { label: "Username", leftIcon: "user-circle", disabled: true, isCritical: true },
      ],
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Click me!</button>
      <rte-dropdown-menu [items]="items"/>
    </div>
    `,
  }),
};

export const KeyboardNavigation: Story = {
  tags: ["!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => ({
    props: {
      ...args,
      items: MOCKUP_ITEMS,
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Click me!</button>
      <rte-dropdown-menu [items]="items"/>
    </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggerButton = await canvas.getByRole("button", {
      name: /click me!/i,
    });
    await userEvent.click(triggerButton);

    const overlay = document.getElementById("overlay-root");
    let menuItems: NodeListOf<Element> | undefined;

    await waitFor(
      () => {
        const dropdown = overlay?.querySelector("rte-dropdown-menu");
        expect(dropdown).toBeInTheDocument();
        if (!dropdown) throw new Error("Dropdown not found");
        menuItems = dropdown.querySelector("ul")?.querySelectorAll("li");
        expect(menuItems?.length).toBeGreaterThan(0);
        expect(menuItems?.[0]).toHaveFocus();
      },
      { timeout: 500 },
    );

    await userEvent.keyboard(TESTING_DOWN_KEY);
    expect(menuItems?.[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    expect(menuItems?.[0]).toHaveFocus();
  },
};

export const KeyboardNavigationWithLink: Story = {
  tags: ["!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => ({
    props: {
      ...args,
      items: [
        { label: "Messages", leftIcon: "mail", routerLink: "/messages" },
        { label: "Username", leftIcon: "user-circle", routerLink: "/username" },
      ],
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Click me!</button>
      <rte-dropdown-menu [items]="items"/>
    </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggerButton = await canvas.getByRole("button", {
      name: /click me!/i,
    });
    await userEvent.click(triggerButton);
    const overlay = document.getElementById("overlay-root");
    const dropdown = overlay?.querySelector("rte-dropdown-menu");
    const menuItems = dropdown?.querySelector("ul")?.querySelectorAll("li");

    await waitFor(() => {
      expect(dropdown).toBeInTheDocument();
      expect(menuItems?.[0]).toHaveFocus();
    });
    await userEvent.keyboard(TESTING_DOWN_KEY);
    expect(menuItems?.[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_UP_KEY);
    expect(menuItems?.[0]).toHaveFocus();
  },
};

export const WithProjectedHeaderAndFooter: Story = {
  tags: ["!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => ({
    props: {
      ...args,
      items: MOCKUP_ITEMS,
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Menu with Header/Footer ⬇</button>
      <rte-dropdown-menu [items]="items">
        <ng-template rteDropdownMenuHeader>
          <div style="padding: 8px 16px; font-weight: bold;">Dropdown Header</div>
        </ng-template>
        <ng-template rteDropdownMenuFooter>
          <div style="padding: 8px 16px; font-weight: bold;">Dropdown Footer</div>
        </ng-template>
      </rte-dropdown-menu>
    </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggerButton = await canvas.getByRole("button", { name: /menu with header\/footer/i });
    await userEvent.click(triggerButton);

    const overlay = document.getElementById("overlay-root");
    const dropdown = overlay?.querySelector("rte-dropdown-menu");

    await waitFor(() => {
      expect(dropdown).toBeInTheDocument();
    });

    const headerSection = dropdown?.querySelector(".rte-dropdown-menu-header");
    const footerSection = dropdown?.querySelector(".rte-dropdown-menu-footer");

    expect(headerSection).toBeInTheDocument();
    expect(footerSection).toBeInTheDocument();

    const headerContent = headerSection?.textContent?.trim();
    const footerContent = footerSection?.textContent?.trim();

    expect(headerContent).toContain("Dropdown Header");
    expect(footerContent).toContain("Dropdown Footer");
  },
};

export const WithCustomBody: Story = {
  tags: ["!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => ({
    props: {
      ...args,
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Menu with custom body ⬇</button>
      <rte-dropdown-menu>
        <ng-template rteDropdownMenuBody>
          <div style="padding: 12px 16px;">
            <div style="font-weight: 600;">Custom body</div>
            <div style="opacity: 0.8;">Any placeholder can go here.</div>
          </div>
        </ng-template>
      </rte-dropdown-menu>
    </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggerButton = await canvas.getByRole("button", { name: /menu with custom body/i });
    await userEvent.click(triggerButton);

    const overlay = document.getElementById("overlay-root");
    const dropdown = overlay?.querySelector("rte-dropdown-menu");

    await waitFor(() => {
      expect(dropdown).toBeInTheDocument();
    });

    const bodyContent = dropdown?.querySelector(".rte-dropdown-menu-content")?.textContent?.trim();
    expect(bodyContent).toContain("Custom body");
    expect(bodyContent).toContain("Any placeholder can go here.");
  },
};

const NESTED_ITEMS_MULTI_LEVEL = [
  { label: "Messages", leftIcon: "mail", hasSeparator: true },
  { label: "Actions", leftIcon: "settings" },
  {
    label: "Edit",
    leftIcon: "edit",
    children: [
      { label: "Cut" },
      { label: "Copy" },
      {
        label: "Paste",
        children: [{ label: "Paste as plain text" }, { label: "Paste with formatting" }],
      },
    ],
  },
  { label: "Help", leftIcon: "help" },
  { label: "Username", leftIcon: "user-circle", disabled: true },
];

export const WithNestedItems: Story = {
  tags: ["!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => ({
    props: {
      ...args,
      items: NESTED_ITEMS_MULTI_LEVEL,
      onItemClick: (event: { event: Event; id: string }) => {
        console.log("Item clicked:", event);
      },
    },
    template: `
    <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
      <button rteDropdownTrigger>Menu with nested items ⬇</button>
      <rte-dropdown-menu [items]="items"/>
    </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggerButton = await canvas.getByRole("button", { name: /menu with nested items/i });
    await userEvent.click(triggerButton);

    const overlay = document.getElementById("overlay-root");
    let dropdown!: Element;

    await waitFor(
      () => {
        const found = overlay?.querySelector("rte-dropdown-menu");
        expect(found).toBeInTheDocument();
        if (!found) {
          throw new Error("Dropdown not found");
        }
        dropdown = found;
        return found;
      },
      { timeout: 500 },
    );

    const topLevelItems = Array.from(dropdown.querySelectorAll("li"));
    const editItem = topLevelItems.find((item) => item.textContent?.trim().includes("Edit"));
    expect(editItem).toBeInTheDocument();
    if (!editItem) {
      throw new Error('Top-level menu item "Edit" not found');
    }
    await userEvent.click(editItem);

    let editSubmenu!: Element;
    await waitFor(
      () => {
        const submenu = overlay?.querySelector('[data-menu-id$="-Edit"]');
        expect(submenu).toBeInTheDocument();
        if (!submenu) {
          throw new Error("Edit submenu not found");
        }
        editSubmenu = submenu;
        return submenu;
      },
      { timeout: 500 },
    );

    const editSubmenuItems = Array.from(editSubmenu.querySelectorAll("li"));
    const pasteItem = editSubmenuItems.find((item) => item.textContent?.trim().includes("Paste"));
    expect(pasteItem).toBeInTheDocument();
    if (!pasteItem) {
      throw new Error('Nested menu item "Paste" not found');
    }

    await userEvent.hover(pasteItem);

    await waitFor(
      () => {
        const pasteSubmenu = overlay?.querySelector('[data-menu-id$="-Edit-Paste"]');
        expect(pasteSubmenu).toBeInTheDocument();
        if (!pasteSubmenu) {
          throw new Error("Paste submenu not found");
        }
        const secondLevelItems = Array.from(pasteSubmenu.querySelectorAll("li"));
        const pastePlain = secondLevelItems.find((item) => item.textContent?.trim().includes("Paste as plain text"));
        expect(pastePlain).toBeInTheDocument();
        return pastePlain;
      },
      { timeout: 500 },
    );

    await userEvent.keyboard("{Escape}");
    await waitFor(
      () => {
        const stillPresent = overlay?.querySelector("rte-dropdown-menu");
        expect(stillPresent).not.toBeInTheDocument();
      },
      { timeout: 500 },
    );
  },
};

export const WithFilterableHeader: Story = {
  tags: ["skip-ci", "!autodocs"],
  decorators: [
    moduleMetadata({
      imports: [DropdownModule],
    }),
  ],
  args: {
    rteDropdownPosition: "bottom",
  },
  render: (args) => {
    const allItems = [
      { label: "Messages", leftIcon: "mail", hasSeparator: true },
      { label: "Actions", leftIcon: "settings" },
      { label: "Help", leftIcon: "help" },
    ];

    return {
      props: {
        ...args,
        filterValue: "",
        allItems,
        filteredItems: [...allItems],
        onFilterChange(event: Event) {
          const target = event.target as HTMLInputElement;
          const filter = target.value.toLowerCase();
          this["filterValue"] = target.value;
          if (!filter) {
            this["filteredItems"] = [...this["allItems"]];
          } else {
            this["filteredItems"] = this["allItems"].filter((item: { label: string }) =>
              item.label.toLowerCase().includes(filter),
            );
          }
        },
        onItemClick: (event: { event: Event; id: string }) => {
          console.log("Item clicked:", event);
        },
      },
      template: `

      <div rteDropdown [rteDropdownPosition]="rteDropdownPosition" (menuEvent)="onItemClick($event)">
        <button rteDropdownTrigger>Filterable Menu ⬇</button>
        <rte-dropdown-menu [items]="filteredItems">
          <ng-template rteDropdownMenuHeader>
            <div style="padding: 8px 16px;">
              <input
                type="text"
                placeholder="Filter items..."
                [value]="filterValue"
                (input)="onFilterChange($event)"
                style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;"
              />
            </div>
          </ng-template>
        </rte-dropdown-menu>
      </div>
      `,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggerButton = await canvas.getByRole("button", { name: /filterable menu/i });
    await userEvent.click(triggerButton);

    const overlay = document.getElementById("overlay-root");
    let dropdown!: Element;

    await waitFor(
      () => {
        const found = overlay?.querySelector("rte-dropdown-menu");
        expect(found).toBeInTheDocument();
        if (!found) throw new Error("Dropdown not found");
        dropdown = found;
        return found;
      },
      { timeout: 500 },
    );

    const headerSection = dropdown?.querySelector(".rte-dropdown-menu-header");
    expect(headerSection).toBeInTheDocument();

    const filterInput = headerSection?.querySelector("input") as HTMLInputElement;
    expect(filterInput).toBeInTheDocument();

    await userEvent.type(filterInput, "Help");
    await waitFor(
      () => {
        const menuItems = dropdown?.querySelector("ul")?.querySelectorAll("li");
        expect(menuItems?.length).toBe(1);
      },
      { timeout: 500 },
    );
  },
};
