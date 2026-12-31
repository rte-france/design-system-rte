import { RouterLinkConfig, RouterLinkValue } from "./router-link-inputs";

export interface NavigationElement {
  routerLink?: RouterLinkValue;
  routerLinkConfig?: RouterLinkConfig;
  href?: string;
  externalLink?: boolean;
}

export interface ResolvedNavigation {
  href?: string;
  externalLink?: boolean;
  routerLink?: RouterLinkValue;
  routerLinkConfig?: RouterLinkConfig;
}

export function resolveNavigationHref(element: NavigationElement): string | undefined {
  return element.href?.trim();
}

export function resolveNavigationRouterLink(element: NavigationElement): RouterLinkValue | undefined {
  if (!resolveNavigationHref(element)) {
    return element.routerLink;
  }
}

export function resolveNavigation(element: NavigationElement, fallbackRouterLink: RouterLinkValue): ResolvedNavigation {
  const href = resolveNavigationHref(element);
  if (href) {
    return { href, externalLink: element.externalLink };
  }
  return {
    routerLink: resolveNavigationRouterLink(element) ?? fallbackRouterLink,
    routerLinkConfig: element.routerLinkConfig,
  };
}
