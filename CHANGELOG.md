# Design System RTE - Latest changes

# Angular

## 5.0.0

### Header & Dropdown

#### Major Changes

- replace link with routerLink/href in HeaderSubHeaderConfig items and DropdownItemConfig

### Breadcrumbs

#### Major Changes

- expose new BreadcrumbItem type
- use RouterLink properly instead of delegating to deprecated link property

### Side Navigation

#### Major Changes

- correct Navigation Item extra tabIndex due to legacy link property deletion

### Overlay

#### Major Changes

- correct lingering overlayRoot reference

### Angular

#### Major Changes

- replace builder for the updated one
- use new Angular 20 control flow instead of the deprecated one
- correct common imports no longer compatible with Angular20 bundler

### Storybook

#### Major Changes

- update to Storybook 9 to support Angular 20

### Datepicker

#### Minor Changes

- add placeholder + compactSpacing + handle disabled state

### Select & SegmentedControl

#### Minor Changes

- add optional generic to narrow type of selections

### Other

#### Major Changes

- delete deprecated symbols

#### Patch Changes

- Updated dependencies [83825a4]
- Updated dependencies [ec04880]
- Updated dependencies [94cf1f8]
- @design-system-rte/core@2.0.0

## 4.9.0

### Icons

#### Minor Changes

- add 12 icons auto hand notification_active sync cell_merge task card card_add customize gauge store controller

### Switch

#### Minor Changes

- correct attribute binding for label element
- reduce label font size

### Datepicker

#### Minor Changes

- add "Aujourd'hui" button to quickly select today's date

### Checkbox

#### Minor Changes

- correct hover styles from brand and error
- hide description when label is not provided
- add new properties naming and deprecate old ones
- priorise use of label instead of hasLabel
- change label size from L to M and tag deprecated properties in favor of isError and hasLabel

### Checkbox & Radio Groups

#### Minor Changes

- reduce font-size default sizing and correct gaps

### Overlay

#### Patch Changes

- migrate overlay component creation from viewContainer to environmentInjector to avoid issues when toastService is called without a view reference

### Tag

#### Patch Changes

- correct tokens used for status-warning and decorative tags

### Tokens

#### Patch Changes

- delete legacy content-status token

### Dynamic Tab

#### Patch Changes

- remove input to control hidden tabs label

### Other

#### Patch Changes

- Updated dependencies [603f25c]
- Updated dependencies [8587d3c]
- Updated dependencies [66b91bf]
- Updated dependencies [5937833]
- @design-system-rte/core@1.27.0

## 4.8.0

### Modal

#### Minor Changes

- avoid closing Modal immediatly when a Primary Action Split Button's menu is active
- add inputs to component to enforce compliance with footer elements instead of passing legacy porjected content
- add Split Button capacities for component primary action button

### Split Button

#### Minor Changes

- propagate dropdown menu events to be used for another parent components

### Other

#### Patch Changes

- Updated dependencies [0512ad1]
- @design-system-rte/core@1.26.0
# React

## 3.0.0

### Routing

#### Major Changes

- fix navigation after link legacy property deletion

### Storybook

#### Major Changes

- update to Storybook 9

### Datepicker

#### Minor Changes

- add placeholder + compactSpacing + handle disabled state

### Select & SegmentedControl

#### Minor Changes

- add optional generic to narrow type of selections

### Other

#### Major Changes

- delete deprecated symbols

#### Patch Changes

- Updated dependencies [83825a4]
- Updated dependencies [ec04880]
- Updated dependencies [94cf1f8]
- @design-system-rte/core@2.0.0

## 2.9.0

### Icons

#### Minor Changes

- add 12 icons auto hand notification_active sync cell_merge task card card_add customize gauge store controller

### Switch

#### Minor Changes

- reduce label font size

### Datepicker

#### Minor Changes

- add "Aujourd'hui" button to quickly select today's date

### Checkbox

#### Minor Changes

- correct hover styles from brand and error
- hide description when label is not provided
- add new properties naming and deprecate old ones
- priorise use of label instead of hasLabel
- change label size from L to M and tag deprecated properties in favor of isError and hasLabel

### Checkbox & Radio Groups

#### Minor Changes

- reduce font-size default sizing and correct gaps

### Tag

#### Patch Changes

- correct tokens used for status-warning and decorative tags

### Tokens

#### Patch Changes

- delete legacy content-status token

### Other

#### Patch Changes

- Updated dependencies [603f25c]
- Updated dependencies [8587d3c]
- Updated dependencies [66b91bf]
- Updated dependencies [5937833]
- @design-system-rte/core@1.27.0

## 2.8.0

### Modal

#### Minor Changes

- add Split Button capacities for component primary action button

### Dynamic Tab

#### Patch Changes

- add export to public api

### Other

#### Patch Changes

- Updated dependencies [0512ad1]
- @design-system-rte/core@1.26.0
# Core

## 2.0.0

### Breadcrumbs

#### Major Changes

- use RouterLink properly instead of delegating to deprecated link property

### Side Navigation

#### Major Changes

- correct Navigation Item extra tabIndex due to legacy link property deletion

### Datepicker

#### Minor Changes

- add placeholder + compactSpacing + handle disabled state

### Select & SegmentedControl

#### Minor Changes

- add optional generic to narrow type of selections

### Other

#### Major Changes

- delete deprecated symbols

## 1.27.0

### Icons

#### Minor Changes

- add 12 icons auto hand notification_active sync cell_merge task card card_add customize gauge store controller

### Datepicker

#### Minor Changes

- add "Aujourd'hui" button to quickly select today's date

### Checkbox

#### Minor Changes

- add new properties naming and deprecate old ones
- priorise use of label instead of hasLabel
- change label size from L to M and tag deprecated properties in favor of isError and hasLabel

### Tokens

#### Patch Changes

- delete legacy content-status token

### Other


## 1.26.0

### Modal

#### Minor Changes

- add inputs to component to enforce compliance with footer elements instead of passing legacy porjected content

### Other

