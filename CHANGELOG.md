# Design System RTE - Latest changes

# Angular

## 5.0.0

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

## 4.7.0

### Number Input

#### Minor Changes

- uplift common component logic to core
- add Angular component

### Tab

#### Minor Changes

- implement automatic first-tab selection and update documentation

#### Patch Changes

- compute accessible aria-label when using badge
- fix tab accesibility structure in dropdown mode

### Stepper

#### Patch Changes

- explicit step information for accessibilty
- add disabled state detection for keyboard navigation
- remove unused lifecycle hooks and clean up imports

### Modal

#### Patch Changes

- add valid close button aria label + set icon title color
- harmonise header title and close button style

### Dropdown-menu

#### Patch Changes

- align max-width

### Breadcrumbs

#### Patch Changes

- add aria label for more items button

### Toast

#### Patch Changes

- update padding with valid value

### Other

#### Patch Changes

- Updated dependencies [c7b5c64]
- Updated dependencies [b36dac9]
- Updated dependencies [61b37c2]
- Updated dependencies [15e21d0]
- Updated dependencies [347484f]
- Updated dependencies [9f53034]
- @design-system-rte/core@1.25.0
# React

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

## 2.7.0

### Icon Button Group Item

#### Minor Changes

- add filled appearance to active icon button

### Icon Button Group

#### Minor Changes

- allow disabling individual icon button
- react - add component

#### Patch Changes

- replace fragment with keyed Fragment for improved rendering

### Number Input

#### Minor Changes

- uplift common component logic to core
- add React component

### Tab

#### Minor Changes

- implement automatic first-tab selection and update documentation

#### Patch Changes

- compute accessible aria-label when using badge
- fix tab accesibility structure in dropdown mode

### Stepper

#### Patch Changes

- explicit step information for accessibilty
- add disabled state detection for keyboard navigation

### Modal

#### Patch Changes

- add valid close button aria label + set icon title color
- harmonise header title and close button style

### Breadcrumbs

#### Patch Changes

- update dropdown offset
- add aria label for more items button
- add missing use of aria-label prop

### Toast

#### Patch Changes

- update padding with valid value

### Other

#### Minor Changes

- use types from core package

#### Patch Changes

- Updated dependencies [c7b5c64]
- Updated dependencies [b36dac9]
- Updated dependencies [61b37c2]
- Updated dependencies [15e21d0]
- Updated dependencies [347484f]
- Updated dependencies [9f53034]
- @design-system-rte/core@1.25.0
# Core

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


## 1.25.0

### Icon Button Group

#### Minor Changes

- allow disabling individual icon button
- react - add component

### Number Input

#### Minor Changes

- uplift common component logic to core

### Tab

#### Patch Changes

- compute accessible aria-label when using badge

### Stepper

#### Patch Changes

- explicit step information for accessibilty
- add disabled state detection for keyboard navigation

### Breadcrumbs

#### Patch Changes

- add aria label for more items button

### Other

#### Minor Changes

- use types from core package
