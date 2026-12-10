---
  "@design-system-rte/angular": major
  ---
  
  ## Changes

- (Header & Dropdown) replace link with routerLink/href in HeaderSubHeaderConfig items and DropdownItemConfig
- (Breadcrumbs) expose new BreadcrumbItem type
- (Breadcrumbs) use RouterLink properly instead of delegating to deprecated link property
- (Side Navigation) correct Navigation Item extra tabIndex due to legacy link property deletion
- delete deprecated symbols
- (Overlay) correct lingering overlayRoot reference
- (Angular) replace builder for the updated one
- (Angular) use new Angular 20 control flow instead of the deprecated one
- (Angular) correct common imports no longer compatible with Angular20 bundler
- (Storybook) update to Storybook 9 to support Angular 20
