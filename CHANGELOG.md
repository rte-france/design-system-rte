# Design System RTE - Latest changes

# Angular

## 5.2.0

### Datepicker

#### Minor Changes

- enable customization of the cancel and confirm button text

### Accordion

#### Minor Changes

- harmonize prop name and values with figma mockup.
- remove unused css class

#### Patch Changes

- correct background layering for elevation

### Other

#### Patch Changes

- Updated dependencies [2c724e5]
- Updated dependencies [e8759d6]
- @design-system-rte/core@2.2.0

## 5.1.0

### Daterange Picker

#### Minor Changes

- add reset functionality
- add compact + handle disabled + add placeholder
- add "Aujourd'hui" button

### Radio Button

#### Minor Changes

- replace deprecated 'disabled' prop with 'isDisabled' and update styles for disabled state
- add assitive text with error and description appearance

#### Patch Changes

- apply correct background color depending on the state
- set correct hover color for selected default and error state

### Base Input

#### Minor Changes

- unify field styles and move calendar overrides to datepicker

#### Patch Changes

- remove default reveal icon on edge for input type password
- change font color from content-primary to content-secondary

### Datepicker

#### Minor Changes

- refactor structure with projected right icon

#### Patch Changes

- remove error left icon from date input
- enable showResetIcon prop and set it to false by default

### Icon Button Group

#### Minor Changes

- correct dividers size calculation
- add defaultSelectedId & defaultSelectedIds to opt-in for a data flow where changes should be updated from parent component
- add missing validations and logs for invalid selections
- correct disable styles in vertical mode & while hovering
- add Angular component

#### Patch Changes

- correct border width values for button group in tests

### Banner

#### Minor Changes

- replace deprecated 'click' event with 'actionClick' to prevent duplicate event emit

#### Patch Changes

- restore missing style on close button

### Card

#### Minor Changes

- add warning for disabled non-clickable cards

#### Patch Changes

- set correct appearances in all variants

### Accordion

#### Minor Changes

- replace compactSpacing prop with isCompact + set correct padding

#### Patch Changes

- add aria attributes for accessibility

### Number Input

#### Patch Changes

- add value type transform so component can handle string number seamessly

### Textarea

#### Patch Changes

- change input font color from content-primary to content-secondary

### Other

#### Patch Changes

- Updated dependencies [3cebd83]
- Updated dependencies [7d9dbb4]
- Updated dependencies [e07e85e]
- Updated dependencies [c5d5c8b]
- Updated dependencies [8b2d1bf]
- Updated dependencies [9438bd7]
- @design-system-rte/core@2.1.0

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
# React

## 3.2.0

### Datepicker

#### Minor Changes

- enable customization of the cancel and confirm button text

### Accordion

#### Minor Changes

- harmonize prop name and values with figma mockup.
- remove unused css class

#### Patch Changes

- correct background layering for elevation

### Other

#### Patch Changes

- Updated dependencies [2c724e5]
- Updated dependencies [e8759d6]
- @design-system-rte/core@2.2.0

## 3.1.0

### Daterange Picker

#### Minor Changes

- add reset functionality
- add compact + handle disabled + add placeholder
- add "Aujourd'hui" button

### Radio Button

#### Minor Changes

- replace deprecated 'disabled' prop with 'isDisabled' and update styles for disabled state
- add assitive text with error and description appearance

#### Patch Changes

- apply correct background color depending on the state
- set correct hover color for selected default and error state

### Base Input

#### Minor Changes

- unify field styles and move calendar overrides to datepicker

#### Patch Changes

- remove default reveal icon on edge for input type password

### Datepicker

#### Minor Changes

- improve focus / blur state

#### Patch Changes

- enable showResetIcon prop and set it to false by default

### Card

#### Minor Changes

- add warning for disabled non-clickable cards

#### Patch Changes

- prevent button click action to trigger active state
- set correct appearances in all variants

### Accordion

#### Minor Changes

- replace compactSpacing prop with isCompact + set correct padding

#### Patch Changes

- add aria attributes for accessibility

### Icon Button Group

#### Patch Changes

- correct dividers size calculation
- correct disable styles in vertical mode & while hovering

### Textarea

#### Patch Changes

- change input font color from content-primary to content-secondary

### Banner

#### Patch Changes

- restore missing style on close button

### Other

#### Patch Changes

- Updated dependencies [3cebd83]
- Updated dependencies [7d9dbb4]
- Updated dependencies [e07e85e]
- Updated dependencies [c5d5c8b]
- Updated dependencies [8b2d1bf]
- Updated dependencies [9438bd7]
- @design-system-rte/core@2.1.0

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
# Core

## 2.2.0

### Datepicker

#### Minor Changes

- enable customization of the cancel and confirm button text

### Accordion

#### Minor Changes

- harmonize prop name and values with figma mockup.

### Other


## 2.1.0

### Daterange Picker

#### Minor Changes

- add reset functionality
- add compact + handle disabled + add placeholder
- add "Aujourd'hui" button

### Radio Button

#### Minor Changes

- replace deprecated 'disabled' prop with 'isDisabled' and update styles for disabled state
- add assitive text with error and description appearance

### Card

#### Minor Changes

- add warning for disabled non-clickable cards

### Accordion

#### Minor Changes

- replace compactSpacing prop with isCompact + set correct padding

### Icon Button Group

#### Patch Changes

- correct dividers size calculation

### Other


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
