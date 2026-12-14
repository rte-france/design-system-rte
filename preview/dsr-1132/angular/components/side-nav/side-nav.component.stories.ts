import { Component, computed, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router } from "@angular/router";
import { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import { NavMenuProps } from "@design-system-rte/core/components/side-nav/nav-menu/nav-menu.interface";
import { sideNavPanelSize } from "@design-system-rte/core/components/side-nav/side-nav.constants";
import {
  TESTING_ENTER_KEY,
  TESTING_SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard-test.constants";
import { componentWrapperDecorator, Meta, moduleMetadata, StoryObj } from "@storybook/angular";
import { filter, map, startWith } from "rxjs";
import { expect, userEvent, within } from "storybook/test";

import { focusElementBeforeComponent } from "../../../../../../.storybook/testing/testing.utils";

import { SideNavComponent, NavItem } from "./side-nav.component";
import { SideNavModule } from "./side-nav.module";
import {
  getFooterNavElement,
  getHeaderTitleContainer,
  getNavElement,
  getNavElementInCollapsedState,
  getCollapseButton,
} from "./stories/helpers/elementFinders";
import {
  expectElementNotToHaveFocus,
  expectElementToBeAccessible,
  expectElementToBeSkipped,
  expectElementToHaveFocus,
  expectNavItemNotToBeActive,
  expectNavItemToBeActive,
} from "./stories/helpers/expectations";
import { mapNavItemsWithActiveState } from "./stories/helpers/nav-items-active-state";
import { getCanvasAndSideNav, waitDelay } from "./stories/helpers/testHelpers";

const meta: Meta<SideNavComponent> = {
  title: "Composants/SideNav",
  component: SideNavComponent,
  tags: ["autodocs"],
  decorators: [
    componentWrapperDecorator((story) => `<div style="height: 600px; width: 100%; display: flex;">${story}</div>`),
  ],
  argTypes: {
    collapsible: { control: "boolean" },
    size: { control: "select", options: ["s", "m", "l"] },
    appearance: { control: "select", options: ["neutral", "brand"] },
    contrast: { control: "select", options: ["low", "high"] },
    isCollapsed: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<SideNavComponent>;

type StoryArgs = Story["args"];

const PageContent = `
  <div style="padding: 2rem;">
    <h1 style="margin: 0 0 1rem 0;">Dashboard</h1>
    <p style="line-height: 1.6; color: #555; margin-bottom: 1rem;">
      Welcome to the dashboard. Use the navigation on the left to explore different sections.
    </p>
    <p style="line-height: 1.6; color: #555; margin-bottom: 1rem;">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua.
    </p>
    <p style="line-height: 1.6; color: #555; margin-bottom: 1rem;">
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis
      aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
    </p>
    <p style="line-height: 1.6; color: #555; margin-bottom: 1rem;">
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed
      ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
    </p>
    <p style="line-height: 1.6; color: #555; margin-bottom: 1rem;">
      Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
      explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
    </p>
    <p style="line-height: 1.6; color: #555; margin-bottom: 1rem;">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua.
    </p>
  </div>
`;

const baseNavItem = {
  hasLeadingIcon: true,
};

const baseBadge = {
  size: "m" as const,
  content: "number" as const,
};

const baseNavItems = [
  { ...baseNavItem, id: "home", label: "Home", icon: "home" },
  { ...baseNavItem, id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { ...baseNavItem, id: "analytics", label: "Analytics", icon: "analytics" },
  { ...baseNavItem, id: "settings", label: "Settings", icon: "settings" },
  { ...baseNavItem, id: "profile", label: "Profile", icon: "user", routerLink: "/profile" },
];

const navigationItems = baseNavItems;

const navigationItemsWithNestedAndIds: NavItemProps[] = [
  baseNavItems[0],
  {
    ...baseNavItems[1],
    items: [
      { id: "overview", label: "Overview" },
      { id: "reports", label: "Reports" },
      { id: "analytics-nested", label: "Analytics", icon: "analytics" },
    ],
  },
  {
    ...baseNavItems[3],
    items: [
      { id: "general", label: "General" },
      { id: "privacy", label: "Privacy" },
      {
        id: "advanced",
        label: "Advanced",
        icon: "settings",
        items: [
          { id: "security", label: "Security" },
          { id: "api-keys", label: "API Keys" },
        ],
      },
    ],
  },
  baseNavItems[4],
];

const navigationItemsWithNestedNavMenuActivePreselected: NavItemProps[] = [
  baseNavItems[0],
  {
    ...baseNavItems[3],
    open: true,
    items: [
      { id: "general", label: "General" },
      { id: "privacy", label: "Privacy" },
      {
        id: "advanced",
        label: "Advanced",
        icon: "settings",
        open: true,
        items: [
          { id: "security", label: "Security", active: true },
          { id: "api-keys", label: "API Keys" },
        ],
      } as NavMenuProps,
    ],
  } as NavMenuProps,
  baseNavItems[4],
];

const navigationItemsWithNestedActivePreselected: NavItemProps[] = [
  baseNavItems[0],
  {
    ...baseNavItems[1],
    open: true,
    items: [
      { id: "overview", label: "Overview", active: true },
      { id: "reports", label: "Reports" },
      { id: "analytics-nested", label: "Analytics", icon: "analytics" },
    ],
  } as NavMenuProps,
  {
    ...baseNavItems[3],
    items: [
      { id: "general", label: "General" },
      { id: "privacy", label: "Privacy" },
      {
        id: "advanced",
        label: "Advanced",
        icon: "settings",
        items: [
          { id: "security", label: "Security" },
          { id: "api-keys", label: "API Keys" },
        ],
      },
    ],
  },
  baseNavItems[4],
];

const navigationItemsWithNested = navigationItemsWithNestedAndIds;

const navigationItemsWithNestedAndBadges: NavItemProps[] = [
  { ...baseNavItems[0], badge: { ...baseBadge, badgeType: "indicator", count: 5 } },
  {
    ...baseNavItems[1],
    badge: { ...baseBadge, badgeType: "indicator", count: 3 },
    items: [
      { id: "overview", label: "Overview", badge: { ...baseBadge, badgeType: "brand", count: 2 } },
      { id: "reports", label: "Reports" },
      {
        id: "analytics-nested",
        label: "Analytics",
        icon: "analytics",
        badge: { ...baseBadge, badgeType: "indicator", count: 12 },
      },
    ],
  },
  {
    ...baseNavItems[3],
    items: [
      { id: "general", label: "General" },
      { id: "privacy", label: "Privacy", icon: "privacy", badge: { ...baseBadge, badgeType: "brand", count: 1 } },
      {
        id: "advanced",
        label: "Advanced",
        icon: "settings",
        badge: { ...baseBadge, badgeType: "indicator", count: 7 },
        items: [
          {
            id: "security",
            label: "Security",
            icon: "security",
            badge: { ...baseBadge, badgeType: "indicator", count: 99 },
          },
          { id: "api-keys", label: "API Keys" },
        ],
      },
    ],
  },
  { ...baseNavItems[4], badge: { ...baseBadge, badgeType: "brand", count: 8 } },
];

const footerItems: NavItem[] = [
  {
    ...baseNavItem,
    id: "footer-settings",
    label: "Settings",
    icon: "settings",
  },
  { ...baseNavItem, id: "footer-help", label: "Help & Support", icon: "help", routerLink: "/help" },
  {
    ...baseNavItem,
    id: "footer-account",
    label: "Account",
    icon: "user",
    items: [
      { id: "footer-profile", label: "Profile", routerLink: "/profile", icon: "user" },
      { id: "footer-preferences", label: "Preferences" },
      { id: "footer-logout", label: "Logout", onClick: () => console.log("Logout clicked") },
    ],
  },
];

const navigationItemsWithDividers: NavItemProps[] = [
  baseNavItems[0],
  {
    ...baseNavItems[1],
    items: [
      { id: "overview", label: "Overview" },
      { id: "reports", label: "Reports", hasDivider: true },
      { id: "analytics-nested", label: "Analytics", icon: "analytics" },
    ],
  },
  { ...baseNavItems[2], hasDivider: true },
  { ...baseNavItem, id: "reports", label: "Reports", icon: "info" },
  {
    ...baseNavItems[3],
    hasDivider: true,
    items: [
      { id: "general", label: "General" },
      { id: "privacy", label: "Privacy", hasDivider: true },
      { id: "notifications", label: "Notifications" },
      {
        id: "advanced",
        label: "Advanced",
        icon: "settings",
        hasDivider: true,
        items: [
          { id: "security", label: "Security" },
          { id: "api-keys", label: "API Keys", hasDivider: true },
          { id: "integrations", label: "Integrations" },
        ],
      },
    ],
  },
  baseNavItems[4],
];

const defaultHeaderConfig = {
  identifier: "MA",
  title: "My Application",
  version: "V1.2.3",
  icon: "home",
  link: "/",
};

const longApplicationTitle =
  "My Application With An Extremely Long Name That Should Not Expand The Side Navigation Panel";

const headerConfigWithLink = { ...defaultHeaderConfig };

const headerConfigWithOnClick = {
  ...defaultHeaderConfig,
  onClick: () => {
    console.log("Header clicked");
  },
};

const defaultRender = (args: StoryArgs) => ({
  props: args,
  template: `
    <rte-side-nav
      [size]="size"
      [collapsible]="collapsible"
      [headerConfig]="headerConfig"
      [appearance]="appearance"
      [contrast]="contrast"
      [items]="items"
      [isCollapsed]="isCollapsed"
      [openCollapseText]="openCollapseText"
      [closeCollapseText]="closeCollapseText"
      [footerItems]="footerItems">
      <div content>${PageContent}</div>
    </rte-side-nav>
  `,
});

export const Default: Story = {
  args: {
    headerConfig: {
      title: "My Header",
      icon: "home",
      identifier: "MA",
    },
    appearance: "brand",
    size: "m",
    items: navigationItems,
    openCollapseText: "Ouvrir le menu",
    closeCollapseText: "Réduire le menu",
  },
  render: defaultRender,
};

export const Collapsible: Story = {
  args: {
    ...Default.args,
    collapsible: true,
  },
  render: defaultRender,
};

export const CustomCollapseButtonLabels: Story = {
  args: {
    ...Collapsible.args,
    openCollapseText: "Ouvrir la navigation",
    closeCollapseText: "Fermer la navigation",
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify the custom expanded label", async () => {
      const collapseButton = getCollapseButton(sideNav);
      expect(collapseButton).toHaveTextContent("Fermer la navigation");
      expect(within(sideNav).getByRole("button", { name: "Fermer la navigation" })).toBe(collapseButton);
    });

    await step("Verify the custom collapsed label", async () => {
      await userEvent.click(getCollapseButton(sideNav)!);
      const collapseButton = getCollapseButton(sideNav);
      expect(collapseButton).toHaveAttribute("aria-label", "Ouvrir la navigation");
      expect(within(sideNav).getByRole("button", { name: "Ouvrir la navigation" })).toBe(collapseButton);
    });
  },
};

const routerNavigationItems: NavItem[] = [
  { ...baseNavItem, id: "home", label: "Home", icon: "home", routerLink: "/home" },
  { ...baseNavItem, id: "dashboard", label: "Dashboard", icon: "dashboard", routerLink: "/dashboard" },
  {
    ...baseNavItem,
    id: "settings",
    label: "Settings",
    icon: "settings",
    items: [
      { id: "general", label: "General", routerLink: "/settings/general" },
      { id: "privacy", label: "Privacy", routerLink: "/settings/privacy" },
    ] as NavItem[],
  },
  {
    ...baseNavItem,
    id: "docs",
    label: "Angular docs",
    icon: "link",
    href: "https://angular.dev",
    externalLink: true,
  },
];

@Component({
  selector: "rte-side-nav-router-demo",
  imports: [SideNavComponent],
  standalone: true,
  template: `
    <rte-side-nav size="m" appearance="brand" [collapsible]="true" [headerConfig]="headerConfig" [items]="items">
      <div content style="padding: 2rem;">
        <h1 style="margin: 0 0 1rem 0;">Router navigation</h1>
        <p style="line-height: 1.6; color: #555; margin-bottom: 1rem;">
          Click items with <code>routerLink</code> to navigate in-app (hash URL updates, no reload). The external item
          uses <code>href</code> and opens in a new tab.
        </p>
        <p style="margin: 0; font-family: monospace; font-size: 12px;">Current route: {{ currentUrl() }}</p>
      </div>
    </rte-side-nav>
  `,
})
class SideNavRouterDemoComponent {
  private readonly router = inject(Router);

  readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  readonly headerConfig = { ...defaultHeaderConfig, link: "/home" };
  readonly items = routerNavigationItems;
}

export const WithRouterNavigation: Story = {
  render: () => ({
    template: `<rte-side-nav-router-demo />`,
    moduleMetadata: {
      imports: [SideNavRouterDemoComponent],
    },
  }),
};

export const HeaderWithVersion: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
  },
  render: defaultRender,
};

export const HeaderCompact: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: { ...defaultHeaderConfig, isCompact: true },
  },
  render: defaultRender,
};

export const HeaderWithLongTitle: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: { ...defaultHeaderConfig, title: longApplicationTitle, ariaLabel: "My Aria Label" },
    size: "m",
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Side nav keeps the fixed M panel width with a long application title", async () => {
      expect(sideNav.offsetWidth).toBe(sideNavPanelSize.m);
    });

    await step("Title is truncated with an ellipsis within the header area", async () => {
      const title = sideNav.querySelector(".side-nav-header h1") as HTMLElement;
      expect(title).not.toBeNull();
      expect(getComputedStyle(title).textOverflow).toBe("ellipsis");
      expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
    });
  },
};

const longNavItemLabel = "Supervision des processus et des opérations en temps réel";

export const WithLongItemLabel: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: [
      { ...baseNavItem, id: "supervision", label: longNavItemLabel, icon: "dashboard" },
      ...navigationItems.slice(1),
    ],
    size: "m",
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Side nav keeps the fixed M panel width with a long item label", async () => {
      expect(sideNav.offsetWidth).toBe(sideNavPanelSize.m);
    });

    await step("Nav item label is truncated with an ellipsis", async () => {
      const navItem = getNavElement(sideNav, longNavItemLabel);
      expect(navItem).not.toBeNull();

      const label = navItem?.querySelector(".nav-item-left span:last-child") as HTMLElement;
      expect(label).not.toBeNull();
      expect(getComputedStyle(label).textOverflow).toBe("ellipsis");
      expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
    });
  },
};

export const WithNestedMenus: Story = {
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNested,
    collapsible: true,
  },
  render: defaultRender,
};

function deepCloneNavItems(items: NavItemProps[]): NavItemProps[] {
  return JSON.parse(JSON.stringify(items));
}

const keyboardNavigationRender = (args: StoryArgs) => ({
  props: {
    ...args,
    items: deepCloneNavItems(navigationItemsWithNested),
  },
  template: `
    <rte-side-nav
      [size]="size"
      [collapsible]="collapsible"
      [headerConfig]="headerConfig"
      [appearance]="appearance"
      [contrast]="contrast"
      [items]="items"
      [isCollapsed]="isCollapsed">
      <div content>${PageContent}</div>
    </rte-side-nav>
  `,
});

export const KeyboardNavigation: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    collapsible: true,
  },
  render: keyboardNavigationRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Navigate through navigation when all menus are closed", async () => {
      expectElementToBeSkipped(sideNav, "Overview");
      expectElementToBeSkipped(sideNav, "Reports");
      expectElementToBeSkipped(sideNav, "Analytics");
      expectElementToBeSkipped(sideNav, "General");
      expectElementToBeSkipped(sideNav, "Privacy");
      expectElementToBeSkipped(sideNav, "Advanced");

      const homeElement = getNavElement(sideNav, "Home");
      homeElement?.focus();
      expectElementToHaveFocus(homeElement);

      await userEvent.tab();
      const dashboardMenu = getNavElement(sideNav, "Dashboard");
      expectElementToHaveFocus(dashboardMenu);
      await expect(dashboardMenu).toHaveAttribute("role", "button");
      await expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");
      await expect(dashboardMenu?.getAttribute("aria-controls")).toBeTruthy();
      expectElementNotToHaveFocus(sideNav, "Overview");
      expectElementNotToHaveFocus(sideNav, "Reports");
      expectElementNotToHaveFocus(sideNav, "Analytics");

      await userEvent.tab();
      const settingsMenu = getNavElement(sideNav, "Settings");
      expectElementToHaveFocus(settingsMenu);
      await expect(settingsMenu).toHaveAttribute("role", "button");
      await expect(settingsMenu).toHaveAttribute("aria-expanded", "false");
      expectElementNotToHaveFocus(sideNav, "General");
      expectElementNotToHaveFocus(sideNav, "Privacy");
      expectElementNotToHaveFocus(sideNav, "Advanced");

      await userEvent.tab();
      const profileElement = getNavElement(sideNav, "Profile");
      expectElementToHaveFocus(profileElement);
    });

    await step("Open Dashboard menu and verify nested items are accessible", async () => {
      const dashboardMenu = getNavElement(sideNav, "Dashboard");
      await userEvent.click(dashboardMenu!);

      await expect(dashboardMenu).toHaveAttribute("aria-expanded", "true");
      await expect(document.getElementById(dashboardMenu!.getAttribute("aria-controls")!)).not.toBeNull();

      expectElementToBeAccessible(sideNav, "Overview");
      expectElementToBeAccessible(sideNav, "Reports");
      expectElementToBeAccessible(sideNav, "Analytics");

      await userEvent.tab();
      const overviewElement = getNavElement(sideNav, "Overview");
      expectElementToHaveFocus(overviewElement);

      await userEvent.tab();
      const reportsElement = getNavElement(sideNav, "Reports");
      expectElementToHaveFocus(reportsElement);

      await userEvent.tab();
      const analyticsElement = getNavElement(sideNav, "Analytics");
      expectElementToHaveFocus(analyticsElement);
    });

    await step("Close Dashboard menu and verify nested items are skipped again", async () => {
      const dashboardMenu = getNavElement(sideNav, "Dashboard");
      await userEvent.click(dashboardMenu!);

      await expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");

      expectElementToBeSkipped(sideNav, "Overview");
      expectElementToBeSkipped(sideNav, "Reports");
      expectElementToBeSkipped(sideNav, "Analytics");

      await userEvent.tab();
      const settingsMenu = getNavElement(sideNav, "Settings");
      expectElementToHaveFocus(settingsMenu);
      expectElementNotToHaveFocus(sideNav, "Overview");
      expectElementNotToHaveFocus(sideNav, "Reports");
      expectElementNotToHaveFocus(sideNav, "Analytics");
    });

    await step("Open Settings menu and verify nested items are accessible", async () => {
      const settingsMenu = getNavElement(sideNav, "Settings");
      await userEvent.click(settingsMenu!);

      expectElementToBeAccessible(sideNav, "General");
      expectElementToBeAccessible(sideNav, "Privacy");
      expectElementToBeAccessible(sideNav, "Advanced");
      expectElementToBeSkipped(sideNav, "Security");
      expectElementToBeSkipped(sideNav, "API Keys");

      await userEvent.tab();
      const generalElement = getNavElement(sideNav, "General");
      expectElementToHaveFocus(generalElement);

      await userEvent.tab();
      const privacyElement = getNavElement(sideNav, "Privacy");
      expectElementToHaveFocus(privacyElement);

      await userEvent.tab();
      const advancedMenu = getNavElement(sideNav, "Advanced");
      expectElementToHaveFocus(advancedMenu);
      expectElementNotToHaveFocus(sideNav, "Security");
      expectElementNotToHaveFocus(sideNav, "API Keys");
    });

    await step("Open Advanced menu and verify deeply nested items are accessible", async () => {
      const advancedMenu = getNavElement(sideNav, "Advanced");
      await userEvent.click(advancedMenu!);

      expectElementToBeAccessible(sideNav, "Security");
      expectElementToBeAccessible(sideNav, "API Keys");

      await userEvent.tab();
      const securityElement = getNavElement(sideNav, "Security");
      expectElementToHaveFocus(securityElement);

      await userEvent.tab();
      const apiKeysElement = getNavElement(sideNav, "API Keys");
      expectElementToHaveFocus(apiKeysElement);
    });

    await step("Close Advanced menu and verify deeply nested items are skipped", async () => {
      const advancedMenu = getNavElement(sideNav, "Advanced");
      await userEvent.click(advancedMenu!);

      expectElementToBeSkipped(sideNav, "Security");
      expectElementToBeSkipped(sideNav, "API Keys");

      await userEvent.tab();
      const profileElement = getNavElement(sideNav, "Profile");
      expectElementToHaveFocus(profileElement);
      expectElementNotToHaveFocus(sideNav, "Security");
      expectElementNotToHaveFocus(sideNav, "API Keys");
    });
  },
};

export const CollapseButtonAccessibility: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    collapsible: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify collapse control is a native button with a single accessible name", async () => {
      const collapseButton = getCollapseButton(sideNav);
      expect(collapseButton).not.toBeNull();
      expect(collapseButton?.tagName).toBe("BUTTON");
      expect(collapseButton).toHaveAttribute("type", "button");
      expect(collapseButton).toHaveTextContent("Réduire le menu");
      expect(collapseButton).not.toHaveAttribute("aria-label");
      expect(within(sideNav).getByRole("button", { name: "Réduire le menu" })).toBe(collapseButton);
    });

    await step("Verify collapse button can be focused and activated with keyboard", async () => {
      const collapseButton = getCollapseButton(sideNav);
      collapseButton?.focus();
      expectElementToHaveFocus(collapseButton);

      await userEvent.keyboard("{Enter}");

      const collapsedButton = getCollapseButton(sideNav);
      expect(collapsedButton).toHaveAttribute("aria-label", "Ouvrir le menu");
      expect(collapsedButton).not.toHaveTextContent("Réduire le menu");
      expect(within(sideNav).getByRole("button", { name: "Ouvrir le menu" })).toBe(collapsedButton);
    });
  },
};

export const HeaderClickability: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: { ...defaultHeaderConfig, link: null },
    collapsible: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify header is not clickable when no link or onClick is provided", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      expect(headerTitleContainer?.tagName).toBe("DIV");
      expect(headerTitleContainer).not.toHaveAttribute("href");
      expect(headerTitleContainer).not.toHaveAttribute("role", "button");
      expect(headerTitleContainer).not.toHaveAttribute("tabindex");
    });
  },
};

export const HeaderWithLink: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: headerConfigWithLink,
    collapsible: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify header is a link when link prop is provided", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      expect(headerTitleContainer?.tagName).toBe("A");
      expect(headerTitleContainer).toHaveAttribute("href", "#/");
      expect(headerTitleContainer).toHaveStyle({ cursor: "pointer" });
    });

    await step("Verify header is keyboard navigable", async () => {
      const headerLink = getHeaderTitleContainer(sideNav);
      headerLink?.focus();
      expect(headerLink).toHaveFocus();
    });
  },
};

export const HeaderWithOnClick: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: { ...headerConfigWithOnClick, link: null },
    collapsible: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify header is clickable button when onClick is provided", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      expect(headerTitleContainer?.tagName).toBe("DIV");
      await userEvent.click(headerTitleContainer!);
      expect(headerTitleContainer).toHaveStyle({ cursor: "pointer" });
    });

    await step("Verify header is keyboard navigable and responds to Enter/Space", async () => {
      const headerButton = getHeaderTitleContainer(sideNav);
      headerButton?.focus();
      expect(headerButton).toHaveFocus();

      await userEvent.keyboard(TESTING_ENTER_KEY);
      await userEvent.keyboard(TESTING_SPACE_KEY);
    });
  },
};

export const CollapsedTooltip: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems,
    collapsible: true,
    isCollapsed: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify header tooltip falls back to title when collapsed", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();

      headerTitleContainer?.focus();
      await waitDelay();

      const headerTooltip = within(document.body).queryByRole("tooltip", { name: "My Application" });
      expect(headerTooltip).not.toBeNull();
      expect(headerTooltip).toHaveTextContent("My Application");
    });

    await step("Verify tooltips appear when tabbing to navigation items", async () => {
      const homeElement = getNavElementInCollapsedState(sideNav, 0);
      expect(homeElement).not.toBeNull();

      await userEvent.tab();

      homeElement?.focus();
      await waitDelay();

      const tooltip = within(document.body).queryByRole("tooltip", { name: "Home" });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Home");
    });

    await step("Verify tooltips appear when tabbing to next navigation item", async () => {
      await userEvent.tab();
      await waitDelay();

      const tooltip = within(document.body).queryByRole("tooltip", { name: "Dashboard" });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Dashboard");
    });

    await step("Verify tooltips appear for items with links when tabbing", async () => {
      await userEvent.tab();
      await userEvent.tab();
      await userEvent.tab();
      await waitDelay();

      const tooltip = within(document.body).queryByRole("tooltip", { name: "Profile" });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Profile");
    });
  },
};

export const CollapsedHeaderTooltipCustom: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: { ...defaultHeaderConfig, tooltip: "Custom header tooltip" },
    collapsible: true,
    isCollapsed: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify header tooltip uses custom tooltip value when collapsed", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();

      headerTitleContainer?.focus();
      await waitDelay();

      const headerTooltip = within(document.body).queryByRole("tooltip", { name: "Custom header tooltip" });
      expect(headerTooltip).not.toBeNull();
      expect(headerTooltip).toHaveTextContent("Custom header tooltip");
    });
  },
};

export const CollapsedTooltipWithNested: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNested,
    collapsible: true,
    isCollapsed: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify tooltips appear when tabbing to menu items", async () => {
      focusElementBeforeComponent();
      await waitDelay();
      const dashboardMenu = getNavElementInCollapsedState(sideNav, 1);
      expect(dashboardMenu).not.toBeNull();

      await userEvent.tab();
      await userEvent.tab();
      await userEvent.tab();
      await waitDelay();

      const tooltip = within(document.body).queryByRole("tooltip", { name: "Dashboard" });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Dashboard");
    });
  },
};

export const NestedItemActivePreselected: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedActivePreselected,
    collapsible: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <rte-side-nav
        [size]="size"
        [collapsible]="collapsible"
        [headerConfig]="headerConfig"
        [appearance]="appearance"
        [contrast]="contrast"
        [items]="items"
        [isCollapsed]="isCollapsed">
        <div content>${PageContent}</div>
      </rte-side-nav>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const { canvas } = getCanvasAndSideNav(canvasElement);

    await step("Verify Overview nested item is active", async () => {
      expectNavItemToBeActive(canvas, "overview");
      expectNavItemNotToBeActive(canvas, "reports");
    });
  },
};

export const NestedNavMenuActivePreselected: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedNavMenuActivePreselected,
    collapsible: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <rte-side-nav
        [size]="size"
        [collapsible]="collapsible"
        [headerConfig]="headerConfig"
        [appearance]="appearance"
        [contrast]="contrast"
        [items]="items"
        [isCollapsed]="isCollapsed">
        <div content>${PageContent}</div>
      </rte-side-nav>
    `,
  }),
  play: async ({ canvasElement, step }) => {
    const { canvas } = getCanvasAndSideNav(canvasElement);

    await step("Verify only the nested leaf is active, not parent NavMenus", async () => {
      expectNavItemToBeActive(canvas, "security");
      expectNavItemNotToBeActive(canvas, "advanced");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "api-keys");
    });
  },
};

export const NestedNavMenuActiveOnClick: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedAndIds,
    collapsible: true,
  },
  render: (args) => {
    const activeItemId = signal("security");

    const handleItemClick = (itemId: string): void => {
      activeItemId.set(itemId);
    };

    const itemsWithActiveState = computed(() => {
      return mapNavItemsWithActiveState(navigationItemsWithNestedAndIds, activeItemId());
    });

    return {
      props: {
        ...args,
        items: itemsWithActiveState,
        handleItemClick,
      },
      template: `
        <rte-side-nav
          [size]="size"
          [collapsible]="collapsible"
          [headerConfig]="headerConfig"
          [appearance]="appearance"
          [contrast]="contrast"
          [items]="items()"
          [isCollapsed]="isCollapsed"
          (itemClicked)="handleItemClick($event)">
          <div content>${PageContent}</div>
        </rte-side-nav>
      `,
    };
  },
  play: async ({ canvasElement, step }) => {
    const { canvas } = getCanvasAndSideNav(canvasElement);

    await step("Verify only Security is active, not parent NavMenus", async () => {
      expectNavItemToBeActive(canvas, "security");
      expectNavItemNotToBeActive(canvas, "advanced");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "api-keys");
    });

    await step("Click API Keys and verify only API Keys is active", async () => {
      const sideNav = canvas.getByRole("navigation");
      const apiKeysElement = getNavElement(sideNav, "API Keys");
      expect(apiKeysElement).not.toBeNull();
      await userEvent.click(apiKeysElement!);

      expectNavItemNotToBeActive(canvas, "security");
      expectNavItemToBeActive(canvas, "api-keys");
      expectNavItemNotToBeActive(canvas, "advanced");
      expectNavItemNotToBeActive(canvas, "settings");
    });
  },
};

export const NestedItemActiveOnClick: Story = {
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedAndIds,
    collapsible: true,
  },
  render: (args) => {
    const activeItemId = signal("overview");

    const handleItemClick = (itemId: string): void => {
      activeItemId.set(itemId);
    };

    const itemsWithActiveState = computed(() => {
      return mapNavItemsWithActiveState(navigationItemsWithNestedAndIds, activeItemId());
    });

    return {
      props: {
        ...args,
        items: itemsWithActiveState,
        handleItemClick,
      },
      template: `
        <rte-side-nav
          [size]="size"
          [collapsible]="collapsible"
          [headerConfig]="headerConfig"
          [appearance]="appearance"
          [contrast]="contrast"
          [items]="items()"
          [isCollapsed]="isCollapsed"
          (itemClicked)="handleItemClick($event)">
          <div content>${PageContent}</div>
        </rte-side-nav>
      `,
    };
  },
  play: async ({ canvasElement, step }) => {
    const { canvas } = getCanvasAndSideNav(canvasElement);

    await step("Verify Overview leaf is active initially", async () => {
      expectNavItemToBeActive(canvas, "overview");
      expectNavItemNotToBeActive(canvas, "reports");
      expectNavItemNotToBeActive(canvas, "advanced");
    });

    await step("Click Reports and verify only Reports is active", async () => {
      const sideNav = canvas.getByRole("navigation");
      const reportsElement = getNavElement(sideNav, "Reports");
      expect(reportsElement).not.toBeNull();
      await userEvent.click(reportsElement!);

      expectNavItemNotToBeActive(canvas, "overview");
      expectNavItemToBeActive(canvas, "reports");
      expectNavItemNotToBeActive(canvas, "advanced");
    });

    await step("Click Advanced NavMenu and verify only Advanced is active", async () => {
      const sideNav = canvas.getByRole("navigation");
      const settingsMenu = getNavElement(sideNav, "Settings");
      expect(settingsMenu).not.toBeNull();
      await userEvent.click(settingsMenu!);

      const advancedMenu = getNavElement(sideNav, "Advanced");
      expect(advancedMenu).not.toBeNull();
      await userEvent.click(advancedMenu!);

      expectNavItemNotToBeActive(canvas, "overview");
      expectNavItemNotToBeActive(canvas, "reports");
      expectNavItemNotToBeActive(canvas, "security");
      expectNavItemNotToBeActive(canvas, "api-keys");
      expectNavItemToBeActive(canvas, "advanced");
    });
  },
};

export const ActiveItemState: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems.map((item) => ({
      ...item,
      active: item.id === "home",
    })),
    collapsible: true,
  },
  render: (args) => {
    const activeItemId = signal("home");

    const handleItemClick = (itemId: string): void => {
      activeItemId.set(itemId);
    };

    const itemsWithActiveState = computed(() => {
      return args.items.map((item: NavItemProps) => ({
        ...item,
        active: item.id === activeItemId(),
        routerLink: undefined,
      }));
    });

    return {
      props: {
        ...args,
        items: itemsWithActiveState,
        handleItemClick,
      },
      template: `
        <rte-side-nav
          [size]="size"
          [collapsible]="collapsible"
          [headerConfig]="headerConfig"
          [appearance]="appearance"
          [contrast]="contrast"
          [items]="items()"
          [isCollapsed]="isCollapsed"
          (itemClicked)="handleItemClick($event)">
          <div content>${PageContent}</div>
        </rte-side-nav>
      `,
    };
  },
  play: async ({ canvasElement, step }) => {
    const { canvas } = getCanvasAndSideNav(canvasElement);

    await step("Verify Home has active class initially", async () => {
      expectNavItemToBeActive(canvas, "home");
      expectNavItemNotToBeActive(canvas, "dashboard");
      expectNavItemNotToBeActive(canvas, "analytics");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "profile");
    });

    await step("Change active item to Dashboard and verify active class", async () => {
      const sideNav = canvas.getByRole("navigation");
      const dashboardElement = getNavElement(sideNav, "Dashboard");
      expect(dashboardElement).not.toBeNull();
      await userEvent.click(dashboardElement!);

      expectNavItemNotToBeActive(canvas, "home");
      expectNavItemToBeActive(canvas, "dashboard");
      expectNavItemNotToBeActive(canvas, "analytics");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "profile");
    });
  },
};

export const WithFooterItems: Story = {
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems,
    footerItems: footerItems,
    collapsible: true,
  },
  render: defaultRender,
};

export const FooterItemsOnly: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems,
    footerItems: footerItems,
    collapsible: false,
  },
  render: defaultRender,
};

export const FooterItemsWithNested: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNested,
    footerItems: footerItems,
    collapsible: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Verify footer items are rendered", async () => {
      const footerSettings = getFooterNavElement(sideNav, "Settings");
      expect(footerSettings).not.toBeNull();

      const footerHelp = getFooterNavElement(sideNav, "Help & Support");
      expect(footerHelp).not.toBeNull();

      const footerAccount = getFooterNavElement(sideNav, "Account");
      expect(footerAccount).not.toBeNull();
    });

    await step("Open Account menu in footer and verify nested items", async () => {
      const footerAccount = getFooterNavElement(sideNav, "Account");
      await userEvent.click(footerAccount!);

      const footerPreferences = getFooterNavElement(sideNav, "Preferences");
      expect(footerPreferences).not.toBeNull();

      const footerLogout = getFooterNavElement(sideNav, "Logout");
      expect(footerLogout).not.toBeNull();
    });
  },
};

export const WithBadges: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedAndBadges,
    collapsible: true,
  },
  render: defaultRender,
};

export const CollapsedWithBadges: Story = {
  tags: ["!autodocs"],
  args: {
    ...WithBadges.args,
    isCollapsed: true,
  },
  render: defaultRender,
  play: async ({ canvasElement, step }) => {
    const { sideNav } = getCanvasAndSideNav(canvasElement);

    await step("Collapsed nav items show xs indicator dot on icon", async () => {
      const homeElement = getNavElementInCollapsedState(sideNav, 0);
      expect(homeElement).not.toBeNull();

      const collapsedBadge = homeElement?.querySelector(".badge.size-xs");
      expect(collapsedBadge).not.toBeNull();
      expect(collapsedBadge).toHaveClass("type-indicator");
      expect(collapsedBadge?.querySelector(".badge-text")).toBeNull();
    });

    await step("Collapsed nav items do not show numeric badge in right column", async () => {
      const homeElement = getNavElementInCollapsedState(sideNav, 0);
      const navItemRight = homeElement?.querySelector(".nav-item-right");
      expect(navItemRight?.querySelector(".badge")).toBeNull();
    });

    await step("Collapsed menu items show xs indicator dot on icon", async () => {
      const dashboardMenu = getNavElementInCollapsedState(sideNav, 1);
      expect(dashboardMenu).not.toBeNull();

      const collapsedBadge = dashboardMenu?.querySelector(".badge.size-xs");
      expect(collapsedBadge).not.toBeNull();
      expect(collapsedBadge).toHaveClass("type-indicator");
      expect(collapsedBadge?.querySelector(".badge-text")).toBeNull();
    });
  },
};

export const WithDividers: Story = {
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithDividers,
    collapsible: true,
  },
  render: defaultRender,
};

const customHeaderMarkup = `
  <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0 1rem; color: white; font-weight: 600;">
    <span style="font-size: 1.25rem;">⬡</span>
    <span>My App</span>
  </div>
`;

const customFooterMarkup = `
  <div style="padding: 1rem; color: white; font-size: 0.875rem;">Custom footer content</div>
`;

const customHeaderFooterSideNavBindings = `
  [size]="size"
  [appearance]="appearance"
  [contrast]="contrast"
  [items]="items"
`;

export const WithCustomHeader: Story = {
  decorators: [
    moduleMetadata({
      imports: [SideNavModule],
    }),
  ],
  args: {
    items: navigationItems,
    appearance: "brand",
  },
  render: (args) => ({
    props: args,
    template: `
      <rte-side-nav ${customHeaderFooterSideNavBindings}>
        <ng-template rteSideNavHeader>${customHeaderMarkup}</ng-template>
        <div content>${PageContent}</div>
      </rte-side-nav>
    `,
  }),
};

export const WithCustomFooter: Story = {
  decorators: [
    moduleMetadata({
      imports: [SideNavModule],
    }),
  ],
  args: {
    items: navigationItems,
    appearance: "brand",
  },
  render: (args) => ({
    props: args,
    template: `
      <rte-side-nav ${customHeaderFooterSideNavBindings}>
        <ng-template rteSideNavFooter>${customFooterMarkup}</ng-template>
        <div content>${PageContent}</div>
      </rte-side-nav>
    `,
  }),
};

export const WithCustomHeaderAndFooter: Story = {
  decorators: [
    moduleMetadata({
      imports: [SideNavModule],
    }),
  ],
  args: {
    items: navigationItems,
    appearance: "brand",
  },
  render: (args) => ({
    props: args,
    template: `
      <rte-side-nav ${customHeaderFooterSideNavBindings}>
        <ng-template rteSideNavHeader>${customHeaderMarkup}</ng-template>
        <ng-template rteSideNavFooter>${customFooterMarkup}</ng-template>
        <div content>${PageContent}</div>
      </rte-side-nav>
    `,
  }),
};

export const WithoutHeaderOrFooter: Story = {
  args: {
    items: navigationItems,
    appearance: "brand",
    collapsible: false,
    size: "m",
  },
  render: (args) => ({
    props: args,
    template: `
      <rte-side-nav ${customHeaderFooterSideNavBindings}>
        <div content>${PageContent}</div>
      </rte-side-nav>
    `,
  }),
};
