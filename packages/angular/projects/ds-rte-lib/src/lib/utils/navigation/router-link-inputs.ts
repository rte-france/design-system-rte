import { Params, QueryParamsHandling, UrlTree } from "@angular/router";

export type RouterLinkValue =
  string | UrlTree | Array<string | number | boolean | null | undefined | Record<string, unknown>>;

export interface RouterLinkConfig {
  queryParams?: Params;
  fragment?: string;
  queryParamsHandling?: QueryParamsHandling;
  preserveFragment?: boolean;
  replaceUrl?: boolean;
  state?: { [k: string]: unknown };
}

export function hasNavigation(routerLink?: RouterLinkValue, href?: string): boolean {
  return !!(routerLink || href);
}
