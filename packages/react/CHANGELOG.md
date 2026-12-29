# @design-system-rte/react

## 3.3.0

### Minor Changes

- 3155e03: ## Changes

  - (Tokens) update tokens add content/brand-disabled change chart/category-4 to vert-foret/500 rename decorative/rouge-indication to decorative/rouge-indications rename decorative/rouge-indication-bold to decorative/rouge-indications-bold add primitive vert-digital/750 reassign success tokens to vert-digital/750 in light mode

### Patch Changes

- Updated dependencies [3155e03]
  - @design-system-rte/core@2.3.0

## 3.2.0

### Minor Changes

- 2c724e5: ## Changes

  - (Datepicker) enable customization of the cancel and confirm button text

- e8759d6: ## Changes

  - (Accordion) harmonize prop name and values with figma mockup.
  - (Accordion) remove unused css class

### Patch Changes

- 32294a3: ## Changes

  - (Accordion) correct background layering for elevation (mostly noticeable in dark mode)

- Updated dependencies [2c724e5]
- Updated dependencies [e8759d6]
  - @design-system-rte/core@2.2.0

## 3.1.0

### Minor Changes

- 3cebd83: ## Changes

  - (Daterange Picker) add reset functionality
  - (Daterange Picker) add compact + handle disabled + add placeholder

- 7d9dbb4: ## Changes

  - (Radio Button) replace deprecated 'disabled' prop with 'isDisabled' and update styles for disabled state
  - (Radio Button) add assitive text with error and description appearance

- e07e85e: ## Changes

  - (Daterange Picker) add "Aujourd'hui" button

- 28615ab: ## Changes

  - (Base Input) unify field styles and move calendar overrides to datepicker
  - (Datepicker) improve focus / blur state

- 8b2d1bf: ## Changes

  - (Card) add warning for disabled non-clickable cards

- 9438bd7: ## Changes

  - (Accordion) replace compactSpacing prop with isCompact + set correct padding

### Patch Changes

- a08577f: ## Changes

  - (Icon Button Group) correct dividers size calculation
  - (Icon Button Group) correct disable styles in vertical mode & while hovering

- 0709264: ## Changes

  - (Card) prevent button click action to trigger active state
  - (Card) set correct appearances in all variants

- 7be5eba: ## Changes

  - (Base Input) remove default reveal icon on edge for input type password

- 6527bac: ## Changes

  - (Textarea) change input font color from content-primary to content-secondary

- 0b22a96: ## Changes

  - (Radio Button) apply correct background color depending on the state

- a26c524: ## Changes

  - (Radio Button) set correct hover color for selected default and error state

- a4d3d43: ## Changes

  - (Datepicker) enable showResetIcon prop and set it to false by default

- 6ff4110: ## Changes

  - (Accordion) add aria attributes for accessibility

- 1219815: ## Changes

  - (Banner) restore missing style on close button

- Updated dependencies [3cebd83]
- Updated dependencies [7d9dbb4]
- Updated dependencies [e07e85e]
- Updated dependencies [c5d5c8b]
- Updated dependencies [8b2d1bf]
- Updated dependencies [9438bd7]
  - @design-system-rte/core@2.1.0

## 3.0.0

### Major Changes

- 94cf1f8: ## Changes

  - (Routing) fix navigation after link legacy property deletion
  - delete deprecated symbols
  - (Storybook) update to Storybook 9

### Minor Changes

- 83825a4: ## Changes

  - (Datepicker) add placeholder + compactSpacing + handle disabled state

- ec04880: ## Changes

  - (Select & SegmentedControl) add optional generic to narrow type of selections

### Patch Changes

- Updated dependencies [83825a4]
- Updated dependencies [ec04880]
- Updated dependencies [94cf1f8]
  - @design-system-rte/core@2.0.0

## 2.9.0

### Minor Changes

- 603f25c: ## Changes

  - (Icons) add 12 icons auto hand notification_active sync cell_merge task card card_add customize gauge store controller

- 65b826f: ## Changes

  - (Switch) reduce label font size

- 8587d3c: ## Changes

  - (Datepicker) add "Aujourd'hui" button to quickly select today's date

- 66b91bf: ## Changes

  - (Checkbox) correct hover styles from brand and error
  - (Checkbox) hide description when label is not provided
  - (Checkbox) add new properties naming and deprecate old ones
  - (Checkbox) priorise use of label instead of hasLabel
  - (Checkbox) change label size from L to M and tag deprecated properties in favor of isError and hasLabel

- 2c68cd1: ## Changes

  - (Checkbox & Radio Groups) reduce font-size default sizing and correct gaps

### Patch Changes

- 5937833: ## Changes

  - (Tag) correct tokens used for status-warning and decorative tags
  - (Tokens) delete legacy content-status token

- Updated dependencies [603f25c]
- Updated dependencies [8587d3c]
- Updated dependencies [66b91bf]
- Updated dependencies [5937833]
  - @design-system-rte/core@1.27.0

## 2.8.0

### Minor Changes

- 0512ad1: ## Changes

  - (Modal) add Split Button capacities for component primary action button

### Patch Changes

- 250b641: ## Changes

  - (Dynamic Tab) add export to public api

- Updated dependencies [0512ad1]
  - @design-system-rte/core@1.26.0

## 2.7.0

### Minor Changes

- c7b5c64: ## Changes

  - (Icon Button Group Item) add filled appearance to active icon button
  - use types from core package
  - (Icon Button Group) allow disabling individual icon button
  - (Icon Button Group) react - add component

- b36dac9: ## Changes

  - (Number Input) uplift common component logic to core
  - (Number Input) add React component

- e5f588d: ## Changes

  - (Tab) implement automatic first-tab selection and update documentation

### Patch Changes

- 61b37c2: ## Changes

  - (Tab) compute accessible aria-label when using badge

- 805c457: ## Changes

  - (Tab) fix tab accesibility structure in dropdown mode

- 15e21d0: ## Changes

  - (Stepper) explicit step information for accessibilty

- 347484f: ## Changes

  - (Stepper) add disabled state detection for keyboard navigation

- 8c1c835: ## Changes

  - (Modal) add valid close button aria label + set icon title color
  - (Modal) harmonise header title and close button style

- 102dccf: ## Changes

  - (Breadcrumbs) update dropdown offset

- 9f53034: ## Changes

  - (Breadcrumbs) add aria label for more items button

- fe1d444: ## Changes

  - (Breadcrumbs) add missing use of aria-label prop

- 5ba60e9: ## Changes

  - (Toast) update padding with valid value

- 8d73e27: ## Changes

  - (Icon Button Group) replace fragment with keyed Fragment for improved rendering

- Updated dependencies [c7b5c64]
- Updated dependencies [b36dac9]
- Updated dependencies [61b37c2]
- Updated dependencies [15e21d0]
- Updated dependencies [347484f]
- Updated dependencies [9f53034]
  - @design-system-rte/core@1.25.0

## 2.6.0

### Minor Changes

- ea1d4c0: ## Changes

  - (Base Input) set valid text content color + use right border color token for readonly state
  - (Text Input) add support for placeholder + add compact spacing

- 4f74bda: ## Changes

  - (Timepicker) remove value for disabled + fix various style and appearance
  - (Timepicker) add support for placeholder + add compactSpacing + allow hiding seconds

### Patch Changes

- c2ffdc1: ## Changes

  - (Toast) add live announcements for toast messages with correct status
  - (Toast) replace deprecated variant props with appropriate props

- 879174a: ## Changes

  - (Toast) prevent event propagation when closing toast with Escape key
  - (Toast) implement keyboard interaction for closing toasts with Escape key

- 563d0f4: ## Changes

  - (Toast) restore focus on previous element when the toast is closed

- 719c91c: ## Changes

  - (Toast) force closing button with action button

- 5954956: ## Changes

  - (Toast) update ToastConfig properties and default values for better consistency

- 15ab98b: ## Changes

  - (Card) remove box-shadow on active state for clickable cards

- Updated dependencies [ea1d4c0]
- Updated dependencies [4f74bda]
- Updated dependencies [c2ffdc1]
  - @design-system-rte/core@1.24.0

## 2.5.0

### Minor Changes

- 4a53d30: ## Changes

  - (Base Input) Remove showRightIcon property and update right icon logic

### Patch Changes

- e87911b: ## Changes

  - (Datepicker) improve accessibility structure with row and accessible column header
  - (Datepicker) add full date accessible value for day cells

- 3a26773: ## Changes

  - (Datepicker) remove unused labelId prop and add correct accesibility link with the label using htmlFor

- a1fa820: ## Changes

  - (Segmented Control) correct component roving system to comply with accessibility specifications

- 5687f6f: ## Changes

  - (Switch) add unique id support

- 45a8b27: ## Changes

  - (Switch) improve readOnly handling and add missing aria-readonly attribute

- 79fca5b: ## Changes

  - (Tab) add aria-label to tab items for improved accessibility

- 342107a: ## Changes

  - (Tab) hide navigation arrown in overflow mode from keyboard navigation + translate buttons label

- 21d72d9: ## Changes

  - (Tab) update badge visibility logic + align default badge type value with react

- 733b338: ## Changes

  - (Tab) prevent click event when the tab is selected

- Updated dependencies [e87911b]
- Updated dependencies [a1fa820]
- Updated dependencies [4a53d30]
- Updated dependencies [79fca5b]
  - @design-system-rte/core@1.23.0

## 2.4.1

### Patch Changes

- dd5c6ac: ## Changes

  - (Datepicker) react - restore calendar trigger focus after closing

- 232336a: ## Changes

  - (Datepicker) add aria-invalid attribute and update required prop handling

- 96f178e: ## Changes

  - (Datepicker) aria-current attribute for day cells

- 5c55d17: ## Changes

  - (Switch) add support for prefers-reduced-motion

- fc0a1a2: ## Changes

  - (Switch) remove redondant aria-checked and aria-disabled + add name props for the native input + hide empty aria-label and aria-labelledBy

- 3395122: ## Changes

  - (Tab) add aria-orientation attribute based on tab direction

- 97f46b9: ## Changes

  - (Tab) add support for prefers-reduced-motion in scrolling behavior

- 21e1694: ## Changes

  - (Toast) add prefers-reduced-motion config for position transition

- 86fe038: ## Changes

  - (Stepper) move aria-current from li to the button that holds the focus

- 9a838ec: ## Changes

  - (Stepper) move separators inside list items and hide them from screen readers

- 326b97a: ## Changes

  - (Stepper) add missing ariaLabel default and input

- bfbad4d: ## Changes

  - (Radio Button) correct button target size

- 9283ca1: ## Changes

  - (Toast) handle autodismiss timer correctly with keyboard focus

- Updated dependencies [96f178e]
- Updated dependencies [97f46b9]
- Updated dependencies [326b97a]
  - @design-system-rte/core@1.22.1

## 2.4.0

### Minor Changes

- b3eda66: ## Changes

  - (Button) add hierarchy system and integrate variant and appearance systems

- aa17f48: ## Changes

  - (Select) harmonise placeholder display

- d262fe6: ## Changes

  - (Icon Button) add hierarchy system in addition to appearance. Deprecate variant

### Patch Changes

- 13dd6ee: ## Changes

  - (Datepicker) harmonize header title button aria label

- 7855135: ## Changes

  - (Datepicker) react - fix props name hasActions and set default value as true

- e2083ab: ## Changes

  - (Segmented Control) prevent selection of segments already selected

- Updated dependencies [b3eda66]
- Updated dependencies [d262fe6]
- Updated dependencies [13dd6ee]
- Updated dependencies [7855135]
  - @design-system-rte/core@1.22.0

## 2.3.0

### Minor Changes

- 2381f50: ## Changes

  - (Textarea) add support for placeholder

### Patch Changes

- 25c8bc8: ## Changes

  - (Pagination) prevent component rendering when totalPages is equal or less than 1

- 360719a: ## Changes

  - (Pagination) react - propagate aria-label props to nav element

- 017cd21: ## Changes

  - (Base Input) increase clickable icon area to 24px

- 7f092e9: ## Changes

  - (Segmented Control) correct ariaLabel generation and provide default values

- d5987a1: ## Changes

  - (Toast) add missing aria label for close button

- 85c982b: ## Changes

  - (Segmented Control) add missing prefers-reduced-motion for Selected Indicator animation

- Updated dependencies [7f092e9]
- Updated dependencies [d5987a1]
  - @design-system-rte/core@1.21.1

## 2.2.1

### Patch Changes

- 2e3b425: ## Changes

  - (Checkbox) correct check icon color in dark mode

## 2.2.0

### Minor Changes

- 345026e: ## Changes

  - (Radio Button Group) rename props : - readOnly to isReadOnly - error to isError - errorMessage to errorText - groupTitle to groupTitleText
  - (Radio Button Group) remove boolean text display
  - (Radio Button Group) add required indication props
  - (Required Indicator) set correct icon size and set baseline alignment for requirement text

- 6f84e04: ## Changes

  - (Sidenav) add props to customize close/open collapsible button label

- 9c03756: ## Changes

  - (Segmented Control) rename props - compactSpacing > isCompact - label > labelText
  - (Loader) remove duplicate labelText
  - (Segmented Control) modify layout and sizes

- 32d9b54: ## Changes

  - (Dropdown) add critical variant to dropdown item

### Patch Changes

- 131d77b: ## Changes

  - (File Upload) correct width and min-width behavior

- 6ebeba7: ## Changes

  - (Treeview) correct item layers overlap

- 5e0725e: ## Changes

  - (Tab) prevent tab label to overflow with other tabs

- fc945a9: ## Changes

  - (Drawer) correct validation system
  - (Drawer) avoid input validation infinite loop

- Updated dependencies [345026e]
- Updated dependencies [6f84e04]
- Updated dependencies [9c03756]
- Updated dependencies [32d9b54]
- Updated dependencies [6ebeba7]
- Updated dependencies [fc945a9]
  - @design-system-rte/core@1.21.0

## 2.1.0

### Minor Changes

- 1a5cb9f: ## Changes

  - (File Upload) add animation on adding and deleting files
  - (File Upload) allow screen reader to announce status changes

### Patch Changes

- bbb07e5: ## Changes

  - (Switch) add documentation
  - (Switch) enforce accessibility

- 2ed234b: ## Changes

  - (Time Picker) add documentation
  - (Time Picker) prevent deleting value from input when digit is readonly

- f77718e: ## Changes

  - (Overlay) hide elements behind backdrop from TTS browse mode

- a17f77a: ## Changes

  - (Link) handle external link aria attributes for screen reader announcement

- 2c99ac1: ## Changes

  - (Link) avoid unwanted ellipsis from maxWidth not handled correctly

- 90a22ed: ## Changes

  - (File Upload) handle multiple error message on upload
  - (File Upload) allow mutiple files to be added with already existing files

- Updated dependencies [bbb07e5]
- Updated dependencies [f77718e]
- Updated dependencies [a17f77a]
- Updated dependencies [441a083]
- Updated dependencies [90a22ed]
- Updated dependencies [cae9b18]
  - @design-system-rte/core@1.20.0

## 2.0.0

### Minor Changes

- d654a29: ## Changes

  - (Loader) add documentation
  - (Loader) remove showLabel prop

- 59cd691: ## Changes

  - (Drawer) add accessibility control in case the component can't resolve a valid aria label

- 97fbf6b: ## Changes

  - add focus back initial element after removing focus trap hook

- 0a94e7c: ## Changes

  - use computed prefix instead of effective
  - add missing aria describedBy
  - (Docs) update docs
  - Enhance assistive text handling across input components

### Patch Changes

- aed0129: ## Changes

  - (Header) add dcumentation
  - (Header) add default font family

- 6fab138: ## Changes

  - (Popover) add documentation
  - (Popover) enforce accesible name with title or aria label + use alignment value for angular
  - (Popover) reposition popover on scroll

- b094284: ## Changes

  - (Searchbar) add documentation
  - (Searchbar) allow assistive text to take space + correct focus appearance on searchbar input

- 9830d6d: ## Changes

  - (Select) add documentation
  - (Select) harmonise style when labelPosition equals side

- de17750: ## Changes

  - (Side Navigation) add aria attributes for Sidenav's menus

- 882d50e: ## Changes

  - (Side Navigation) enhance accessibility of footer's collapse button

- 58137a8: ## Changes

  - (Side Navigation) add missing prefers-reduced-motion for component transitions

- ec8bce6: ## Changes

  - (Card) enforce clickable card accessibility feature

- f46c141: ## Changes

  - (Card) enforce disabled accesibility state

- 653d0ae: ## Changes

  - (Drawer) trigger focus trap only for modal position instead of responsive position

- 2dffb9e: ## Changes

  - (Drawer) add prefers-reduced-motion for transitions

- 13263c2: ## Changes

  - (Icon) handle aria-hidden and aria-label when the component has a decorative function instead of a semantic one

- 1e2ab4b: ## Changes

  - (File Upload) add aria label for file item delete button

- ba96671: ## Changes

  - (File Upload) add accessible description and label

- 1d3a5a7: ## Changes

  - (File-item) add descriptive text for status icon

- 9c81c8e: ## Changes

  - (Button) add aria-hidden attribute to icons for improved accessibility

- Updated dependencies [d654a29]
- Updated dependencies [59cd691]
- Updated dependencies [ba96671]
- Updated dependencies [0a94e7c]
  - @design-system-rte/core@1.19.0

## 1.18.0

### Minor Changes

- 3580994: ## Changes

  - (Tag) allow intended error log on test to validate
  - (Tag) enforce required label prop rule and return error otherwise

- 7982ca5: ## Changes

  - (Checkbox) add fieldset / legend for checkbox group + set vertical as default layout + add missing aria-label

### Patch Changes

- c70fdaa: ## Changes

  - (Tag) set icon as decorative

- 2b6602c: ## Changes

  - (Segmented Control) disable initial selection animation

- 67ab084: ## Changes

  - (Banner) disable transitions for reduced motion preference

- a1ce533: ## Changes

  - (Accordion) add aria-hidden true to decorative icons

- daa4935: ## Changes

  - (Accordion) preserve accordion content in the DOM even while content is hidden

- 841590f: ## Changes

  - (Radio Button) add semantic html tags and correct screen reader behavior

- ac2dcee: ## Changes

  - (Radio Button) add fallback case for missing aria-label and error handler for missing label and aria-label

- de58c8a: ## Changes

  - (Chip) expand close icon clickable zone to 24px

- ebf4aa9: ## Changes

  - (Sidenav) add missing aria-label to main nav element

- 50628e5: ## Changes

  - (Divider) change appearance value to neutral instead of default

- 6f0ed61: ## Changes

  - (Card) add prefers-reduced-motion for transitions

- Updated dependencies [c363231]
- Updated dependencies [3580994]
- Updated dependencies [ac2dcee]
- Updated dependencies [ebf4aa9]
- Updated dependencies [50628e5]
  - @design-system-rte/core@1.18.0

## 1.17.0

### Minor Changes

- fde18a4: ## Changes

  - (Treeview) add documentation
  - (Treeview) react - deprecate onChange and add OnSelectionChange event handler prop

- 975ea4d: ## Changes

  - (Drawer) add showFooter to opt out the default or provided footer

- 15bf517: ## Changes

  - (Sidenav) add content projection for custom content in Sidenav header and footer

### Patch Changes

- 9a34c34: ## Changes

  - (Tab) add missing aria-label input/props and docs

- 02413a0: ## Changes

  - (Checkbox) add missing halo when interacting with component

- ab74e4f: ## Changes

  - (Radio-button) set correct position for focus indicator

- 7628a6d: ## Changes

  - (Dropdown) show nested menus that were not showing

- a7cdb36: ## Changes

  - (Banner) translate close button aria label value

- Updated dependencies [fde18a4]
- Updated dependencies [975ea4d]
- Updated dependencies [15bf517]
- Updated dependencies [7628a6d]
- Updated dependencies [a7cdb36]
  - @design-system-rte/core@1.17.0

## 1.16.1

### Patch Changes

- 5c0f510: ## Changes

  - (Sidenav) truncate nav-items text

- e14dbf6: ## Changes

  - (Uuid) replace uuid undeclared dependency for native crypto.randomUUID for random id generation

- Updated dependencies [e14dbf6]
  - @design-system-rte/core@1.16.1

## 1.16.0

### Minor Changes

- 9c2be7c: ## Changes

  - (Styles) add fallback support for missing or default Mode for Design Tokens. Theme still requires explicit definition

### Patch Changes

- 9e3af77: ## Changes

  - (Tooltip) correct auto placement algorithm

- Updated dependencies [9c2be7c]
- Updated dependencies [9e3af77]
  - @design-system-rte/core@1.16.0

## 1.15.0

### Minor Changes

- 8c6060f: ## Changes

  - (Dropdown) allow custom fully custom children on component

- a5ecd10: ## Changes

  - (Pagination) react - add component

- 37ad849: ## Changes

  - (Banner) correct close button size
  - (Banner) add compact version & correct inner elements position

- 9e88591: ## Changes

  - (Dynamic-tab) correct component selected behavior & forms integration
  - (Dynamic-tab) uplift common logic to core

- c5a93e2: ## Changes

  - (Github) add github releases notes in CI flow

### Patch Changes

- 87c57cf: ## Changes

  - (Tab) avoid forms unwanted submitting while interacting with component inner button elements

- 610e235: ## Changes

  - (Tag) improve icon displaying mechanisme with iconName props
  - (Tag) add default success value for status props

- Updated dependencies [37ad849]
- Updated dependencies [9e88591]
- Updated dependencies [610e235]
  - @design-system-rte/core@1.15.0

## 1.14.0

### Minor Changes

- c333cc2: ## Changes

  - (Link) add support for to props
  - (Sidenav) add support for router link component and update active item state
  - (Routing) add provider to support routing library link component

- 7eb542d: ## Changes

  - (Drawer) addd an option to hide component's Header

- da54bc8: ## Changes

  - (Header) add versionNumber property for left section

- 35b5e6b: ## Changes

  - (Card) add customizable height property

### Patch Changes

- e7b53d3: ## Changes

  - (Treeview) correct keyboard navigation & interaction

- 68db803: ## Changes

  - (Chip) correct compact height to be 20px instead of 24px

- Updated dependencies [c333cc2]
- Updated dependencies [20f45ff]
- Updated dependencies [7eb542d]
- Updated dependencies [da54bc8]
- Updated dependencies [35b5e6b]
- Updated dependencies [e7b53d3]
  - @design-system-rte/core@1.14.0

## 1.13.0

### Minor Changes

- 459a1d3: ## Changes

  - add Uncontrolled component optional capacities to Select, Switch, Datepicker, Timepicker & DateRangePicker

### Patch Changes

- d3332d9: ## Changes

  - (Dropdown) correct overlay position when projected from Datepicker, Daterangepicker or Timepicker

- Updated dependencies [459a1d3]
  - @design-system-rte/core@1.13.0

## 1.12.2

### Patch Changes

- 7db2573: ## Changes

  - (Select) correct clear button size. It was medium sized instead of small as Design expected

- 3907f5d: ## Changes

  - (Select) reset button send valid empty string or empty array value
  - (Select) angular - set initial value from value props
  - (Select) onChange return the full array empty or filled when clicking on selectAll

- 6095ec7: ## Changes

  - (Tooltip) correct overflow clipping

- fb7f7e2: ## Changes

  - (Datepicker) prevent blocking loop in value assignation
  - (Timepicker) prevent blocking loop in value assignation

- 13f81a0: ## Changes

  - (Sidenav) correct opening & closing behavior and transition

- 12681b1: ## Changes

  - (Tag) correct height & font-size for standard and compact mode

- Updated dependencies [3907f5d]
  - @design-system-rte/core@1.12.1

## 1.12.1

### Patch Changes

- 88872f1: ## Changes

  - harmonise required indicator style

- 83d7ea1: ## Changes

  - (Select) add maxheight props to allow scrolling behaviour

- b3f7f11: ## Changes

  - (Textarea) remove placeholder props insertion

- Updated dependencies [d801d54]
- Updated dependencies [6984541]
- Updated dependencies [83d7ea1]
- Updated dependencies [19d47a0]
  - @design-system-rte/core@1.12.0

## 1.12.0

### Minor Changes

- 4854f8d: ## Changes
  - (Icon) add circuit_amperemetre_filled, circuit_amperemetre_outlined, circuit_bulb_filled, circuit_bulb_outlined, circuit_capacitor, circuit_cell, circuit_ground, circuit_inductor, circuit_motor_filled, circuit_motor_outlined, circuit_voltmetre_filled, circuit_voltmetre_outlined, journal_filled, journal_outlined, pylon, version_filled, version_outlined

- b44a590: ## Changes
  - (Select) add variant visibly-selected + add compactSpacing props

### Patch Changes

- 6b5fb35: ## Changes
  - (Drawer) stretch content to component width when fixedHeader is disabled and width takes a no-default value

- 69708cb: ## Changes
  - (Radio Button) prevent radio button marker from shrinking with narrow container and label overflow
  - (Checkbox) prevent checkbox case from shrinking with narrow container and label overflow

- d69c832: ## Changes
  - harmonise disabled state appearance on textinput, textarea and select

- b0ed7db: ## Changes
  - (Toast) add pointer event auto
  - prevent scrolling on focus
  - (Drawer) simplify closing behavior on clicking on the backdrop
  - (Overlay) remove z-index
  - (Segmented-control) react - add relative position to prevent misplacement of selected indicator on resize or dom changes
  - update z-index values across components and introduce get overlay layer utils for overlay management
  - (Overlay) re add absolute and full width style + fix position for popover and drawer
  - (Overlay) reintroduce fixed position for overlay

- 127eb24: ## Changes
  - (Overlay) re add absolute and full width style + fix position for popover and drawer
  - (Overlay) reintroduce fixed position for overlay

- Updated dependencies [4854f8d]
- Updated dependencies [b44a590]
- Updated dependencies [b0ed7db]
  - @design-system-rte/core@1.11.0

## 1.11.0

### Minor Changes

- 220fb58: ## Changes
  - (Text-input) add enterKeyDown event

- 6e839c8: ## Changes
  - (Toast) add top-center position

- e4dc52f: ## Changes
  - (Tag) add decorative color + align names with token value

- 7053ac6: ## Changes
  - (Chip) add neutral variant

- dad03e5: ## Changes
  - (Header) react - export component
  - (Header) add missing padding on link
  - (Header) add missing padding on mobile
  - (Header) react - extract interface + fix review comments
  - (Header) react add interaction stories
  - (Header) react - add component

- e7afe99: ## Changes
  - (Sidenav) correct new Focus display for Items and Menus in new possible style combinations
  - (Sidenav) add compact Badges to compact Sidenav
  - (Sidenav) add Tooltip for Sidenav Header
  - (Sidenav) correct Header Identifier & Title display
  - (Sidenav) correct width of component and add ellipsis to its header
  - (Sidenav) correct import statements of new core imports
  - (Sidenav) correct active zone for nav items
  - (Sidenav) add compact mode for standardization with Header
  - (Sidenav) correct active state handling for sub-items
  - (Sidenav) add contrast capacities to component
  - (Sidenav) remove Drawer-Responsive logic from Sidenav & simplify template and rendering

- 39dee3c: ## Changes
  - (Searchbar) change border radius from 8px to 4px

### Patch Changes

- 65af3dd: ## Changes
  - (Input) add or configure width props to be used

- 77a7b3f: ## Changes
  - (Date Picker) create a two-layer system for Menu so range in menu can be displayed properly in any size

- 00c80a4: ## Changes
  - (Modal) react - add conditional rendering of description html element

- 6be38db: ## Changes
  - (Radio-button) add support for external checked control

- 07b55ba: ## Changes
  - (Select) add missing background color

- 2598109: ## Changes
  - (Treeview) set right color for chevron and icon

- 98a5f9b: ## Changes
  - (Dropdown) activate click event with on link

- 0cd5597: ## Changes
  - (Base-input-picker) react - set button type as button to prevent form sending

- 9fce4e2: ## Changes
  - (Card) remove shadow from outlined version

- Updated dependencies [6e839c8]
- Updated dependencies [e4dc52f]
- Updated dependencies [7053ac6]
- Updated dependencies [65af3dd]
- Updated dependencies [e7afe99]
- Updated dependencies [77a7b3f]
- Updated dependencies [39dee3c]
- Updated dependencies [6be38db]
  - @design-system-rte/core@1.10.0

## 1.10.0

### Minor Changes

- fe8d9af: ## Changes
  - (Datepicker) react - move component to picker folder
  - (Datepicker) react - add calendar picker
  - (Datepicker) react - add basic date input picker
  - improve story file generation with autodocs tag

- b4e910a: ## Changes
  - (Date Range Picker) react - handle ending date selection
  - (Date Range Picker) react - better handle acessibility label feature + improve code syntax
  - (Date Range Picker) react - handle all behavior
  - (Date Range Picker) extract common method and hooks into pickers folder
  - (Date Range Picker) add react component

- 873f0cd: ## Changes
  - (Searchbar) allow customized width

- 0687530: ## Changes
  - (Grid) add rte-\* prefix to css class

### Patch Changes

- 3fe2deb: ## Changes
  - (Overlay) add navigation freezing only on modal and prevent auto scroll

- b7d1755: ## Changes
  - (Drawer) add output events for primary & secondary buttons in footer

- 97305ae: ## Changes
  - (Dropdown) add missing export statements in index file

- Updated dependencies [b4e910a]
- Updated dependencies [0687530]
- Updated dependencies [1964611]
- Updated dependencies [319a507]
- Updated dependencies [b7d1755]
  - @design-system-rte/core@1.9.0

## 1.9.0

### Minor Changes

- ad4c602: ## Changes
  - (Datepicker) react - move component to picker folder
  - (Datepicker) react - add calendar picker
  - (Datepicker) react - add basic date input picker
  - improve story file generation with autodocs tag

- 5cb6e5d: ## Changes
  - (Input) correct display & colors in dark mode
  - (Timepicker) react - remove focus on readonly digit
  - (Timepicker) react - add missing space between time segment value
  - (Timepicker) improve general logic and fix typos
  - (Timepicker) add react component
  - (Dropdown) extract baseDropdown component to add flexibility

### Patch Changes

- Updated dependencies [ad4c602]
- Updated dependencies [5cb6e5d]
  - @design-system-rte/core@1.8.0

## 1.8.0

### Minor Changes

- 6469a9e: ## Changes
  - (File-upload) allow hiding assistive text
  - (File-upload) add missing autodocs tag to story
  - add id generation function
  - (Loader) remove gap when there is no label
  - (File-upload) add react component
  - (Tooltip) react - remove max width

- a6d573a: ## Changes
  - (File-upload) allow hiding assistive text
  - (File-upload) add missing autodocs tag to story
  - add id generation function
  - (Loader) remove gap when there is no label
  - (File-upload) add react component
  - (Tooltip) react - remove max width

### Patch Changes

- Updated dependencies [6469a9e]
- Updated dependencies [a6d573a]
- Updated dependencies [3b5b20a]
  - @design-system-rte/core@1.7.0

## 1.7.0

### Minor Changes

- d7726a1: ## Changes
  - (Icon) add new icons - arrow_compare - company - contact (filled/outlined) - export_xls (filled/outlined) - handshake (filled/outlined) - swap_horiz - swap_vert
  - (Icon) add support for dynamic color change

- ea178db: ## Changes
  - (Accordion) add react component

- 4fbabfe: ## Changes
  - (Treeview) add react component

- c855acb: ## Changes
  - (Avatar) add angular component
  - (Avatar) add react component
  - (Core) add company icon

- 16fed7b: ## Changes
  - (Drawer) add React component

- 94b9002: ## Changes
  - (Card) replace size prop with width prop

- b6fdcfd: ## Changes
  - (Button) add icon support

### Patch Changes

- Updated dependencies [d7726a1]
- Updated dependencies [ea178db]
- Updated dependencies [4fbabfe]
- Updated dependencies [c855acb]
- Updated dependencies [16fed7b]
- Updated dependencies [94b9002]
- Updated dependencies [b6fdcfd]
- Updated dependencies [a311cc5]
- Updated dependencies [5416f65]
- Updated dependencies [c9d4077]
- Updated dependencies [e667319]
  - @design-system-rte/core@1.6.0

## 1.6.0

### Minor Changes

- 39623c1: ## Changes
  - (Select) rewrite conditions + extract in sub function
  - (Select) add support for multiple selection
  - (Chip) remove focus for type input

### Patch Changes

- Updated dependencies [39623c1]
  - @design-system-rte/core@1.5.0

## 1.5.0

### Minor Changes

- c477d66: ## Changes
  - (Segmented-control) add compact spacing variant
  - (Segmented-control) add neutral appearance + modify height

### Patch Changes

- f44783f: ## Changes
  - (Tab) replace bold style on hovering and selected tab with different shade of color
  - (Stepper) add missing step name color on hover

- 0d80052: ## Changes
  - (Dropdown) add missing aria attributes for dropdown item (haspopup & expanded)

- 078428e: ## Changes
  - (Tag) use span to display label and allow aria-label attribute

- Updated dependencies [c477d66]
- Updated dependencies [0d80052]
  - @design-system-rte/core@1.4.0

## 1.4.0

### Minor Changes

- c58b706: ## Changes
  - (Stepper) make steps clickable inkeyboard interaction stories
  - (Stepper) use keydown event only
  - (Stepper) use utils function to determine clickable state of a step
  - (Stepper) export component to public api
  - (Stepper) Add React component

- 86e9f78: ## Changes
  - (Dropdown) focus back trigger on closing it with escape input

### Patch Changes

- 82f6ad2: ## Changes
  - (Radio-button) remove unnecessary cursor style
  - (Radio-button) rewrite radio button structure to prevent visual deformation on checked state

- add84d3: ## Changes
  - (Modal) set explicit margin auto to prevent overriding and keep it centered

- 7247510: ## Changes
  - (Sidenav) allow all clicking area for nav item

- 40b7bf8: ## Changes
  - (Core) expose a public API for component interfaces and utils

- a77bb52: ## Changes
  - (Loader) export loader component

- Updated dependencies [c58b706]
- Updated dependencies [d01f3a4]
- Updated dependencies [40b7bf8]
- Updated dependencies [a77bb52]
  - @design-system-rte/core@1.3.0

## 1.3.0

### Minor Changes

- f542e37: ## Changes
  - (Dropdown) add complex menu to react

- c35f153: ## Changes
  - (Toast) enable autodismiss functionality

- 1f8e40c: ## Changes
  - (Tab) export component to public api

### Patch Changes

- Updated dependencies [1f8e40c]
  - @design-system-rte/core@1.2.1

## 1.2.0

### Minor Changes

- 8c512ea: ## Changes
  - (Select) add new documentation
  - (Text Input) move AssistiveText & RequiredIndicator to base component of Text Input
  - (Assistive-text) add width props
  - (Select) improve style
  - (Assistive-text) add angular component
  - (Link) harmonise appearance
  - (Select) set positionning
  - (Select) harmonise readonly and disable behavior + add stories scenario
  - (Select) fix error variant on react component
  - (Select) Add angular component
  - extract common input props
  - (Select) add react component
  - (Dropdown) add selected state to simple dropdown item
  - extract required indicator in a component
  - (Text Input) extract assistive text in a component

- f5946ce: ## Changes
  - (Breadcrumbs) Add Badge
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) handle icon props in badge
  - (Dropdown) add Badge

- 0dbb025: ## Changes
  - (Split-button) Add badge
  - (Core) use parameter object for shouldDisplayBadge utils
  - (Segmented Control) add badge
  - (Breadcrumbs) Add Badge
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) handle icon props in badge
  - (Dropdown) add Badge

- c6867f7: ## Changes
  - (Segmented Control) add badge
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) handle icon props in badge
  - (Dropdown) add Badge

- 251ae74: ## Changes
  - (Split-button) Add badge
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) handle icon props in badge
  - (Dropdown) add Badge

- 2cff3de: ## Changes
  - (Searchbar) add new documentation
  - (Searchbar) add new placeholder text for disabled input
  - (Text Input) correct disabled display
  - (Searchbar) correct inner input not losing focus when clearing is value
  - (Text Input) hide input value when input is disabled
  - (Searchbar) change component structure so input inner border reacts correctly to focus & assistive text takes all the width of its container
  - (Text Input) correct placeholder exposition and handling
  - (Searchbar) add searchbar base functionality

- 29e0462: ## Changes
  - (Design Docs) correct sub-storybook context detection
  - (Design Docs) add guideline page
  - (Storybook) add breadcrumbs - overview page
  - (Storybook) add new tab of options, heading, availability and LastUpdate component

### Patch Changes

- 88a14d9: ## Changes
  - (Badge) set valid position value for xs badge

- Updated dependencies [8c512ea]
- Updated dependencies [921ffd7]
- Updated dependencies [f5946ce]
- Updated dependencies [0dbb025]
- Updated dependencies [c6867f7]
- Updated dependencies [251ae74]
- Updated dependencies [38d9ec6]
- Updated dependencies [2cff3de]
- Updated dependencies [29e0462]
  - @design-system-rte/core@1.2.0

## 1.1.0

### Minor Changes

- f39a6fb: ## Changes
  - better export of module to access style and component
  - (Docs) update test to take theme-selector component into account
  - (Docs) harmonise stories layout
  - (Docs) move theme and mode switcher to component page

- aa4024c: ## Changes
  - (Core) add Nunito font to serve to react and angular package

### Patch Changes

- ddb8b02: ## Changes
  - (Popover) update shadows
  - (Modal) update shadows
  - (Dropdown) update shadows
  - (Card) prevent click action on disabled or not clickable state
  - (Card) update shadows
  - (Banner) update shadows
  - upgrade @storybook/addon-essentials and @storybook/addon-interactions packages

- ddd932b: ## Changes
  - (Modal) increase border radius for size L and XL

- 0a36e15: ## Changes
  - (Docs) order toast stories

- Updated dependencies [aa4024c]
- Updated dependencies [ddb8b02]
  - @design-system-rte/core@1.1.0

## 1.0.0

### Major Changes

- adc4eb6: ## Changes
  - (Public Release) Public Release

### Minor Changes

- 90fd2b4: ## Changes
  - (Toast) set correct padding value
  - (Toast) extract getToastPriority logic to core + use computed to display actionButton + add custom icon to input
  - (Toast) restrict action button appearance using only label and callback props
  - (Toast) add spacing from viewport + handle warning case in priority + add leftIcon and action button display boolean
  - (Toast) add useCallback to prevent infinite rendering
  - (Toast) add component to react test app
  - (Toast) add priority queue management
  - (Toast) add basic react component

- 1b87a18: ## Changes
  - (Button) set correct position to badge
  - (Button) add badge

- f3d1179: ## Changes
  - (Banner) remove show icon props + remove top and left radius corner
  - (Banner) update design

### Patch Changes

- 3963635: ## Changes
  - (Tag) force icon for status tag type
  - (Tag) set right color for label and icon on success / information / alert variant

- Updated dependencies [90fd2b4]
- Updated dependencies [1b87a18]
- Updated dependencies [f3d1179]
- Updated dependencies [b779f76]
  - @design-system-rte/core@0.22.0

## 0.16.0

### Minor Changes

- 8bca3e1: ## Changes
  - (Card) add keyboard handling
  - (Card) add card to public api of packages and test in apps
  - (Card) mutualize testing common logic
  - (Card) add accesibility options
  - (Card) add active pseudo-state
  - (Card) add focus ring for keyboard selection
  - (Card) add card component

- 4a444d4: ## Changes
  - (Side Navigation): add missing props to useContentHeight detection
  - (Divider) correct horizontal display
  - (Side Navigation) add Divider support for navItems & navMenus
  - (Side Navigation) add Badge support
  - (Side Navigation) add footer items
  - (Tooltip) add customizable gap
  - (Side Navigation) add Tooltip to SideNav
  - (Side Navigation) correct accesibility standards for ul and li items
  - (Side Navigation) add Nested Menus to SideNav
  - (Side Navigation) implement simple side nav from base side nav

### Patch Changes

- 8a4e95e: ## Changes
  - (Tag) update text color + apply new background-color tokens

- 26bb12b: ## Changes
  - remove react and react dom from dependencies

- Updated dependencies [f22d3ee]
- Updated dependencies [8bca3e1]
- Updated dependencies [4a444d4]
  - @design-system-rte/core@0.21.0

## 0.15.0

### Minor Changes

- a7d75ed: ## Changes
  - (Modal) unset scroll behavior on unmount
  - (Modal) add support for filled / outlined appearance for title icon
  - (Modal) enhance general style on react component
  - (Modal) add react modal component
  - (Textarea) ensure full width for container
  - rename useKeydownEscape hook
  - (Overlay) add freezeNavigation prop to control body overflow and overlay styling

- cc64a7f: ## Changes
  - (Icon-button) add badge to component

### Patch Changes

- Updated dependencies [a7d75ed]
- Updated dependencies [cc64a7f]
  - @design-system-rte/core@0.20.0

## 0.14.0

### Minor Changes

- f246255: ## Changes
  - (Breadcrumbs) add tooltip on ellipsed item
  - (Breadcrumbs) enable breadcrumbItem max width with ellipsis

- bb5af23: ## Changes
  - (Divider) add brand appearance

- 196aaab: ## Changes
  - (Split Button) enhance keyboard navigation
  - (Split Button) remove unused selected props + change focus behavior type on focus-visible
  - (Split Button) add dropdown to right button

- 97d3bea: ## Changes
  - (Link) add reverse variant

### Patch Changes

- daf0f33: ## Changes
  - (Tag) remove vertical padding and change label font size for compact spacing variant

- Updated dependencies [f246255]
- Updated dependencies [bb5af23]
- Updated dependencies [196aaab]
- Updated dependencies [97d3bea]
  - @design-system-rte/core@0.19.0

## 0.13.0

### Minor Changes

- 9e7b2cd: ## Changes
  - (Breadcrumbs) change truncated breadcrumbs icon size from small to medium
  - (Dropdown) correct dropdown keyboard navigation
  - (Breadcrumbs) integrate dropdown with breadcrumbs
  - (Icon-button) set correct focus style
  - (Breadcrumbs) add dropdown to display truncated links

### Patch Changes

- Updated dependencies [9e7b2cd]
  - @design-system-rte/core@0.18.0

## 0.12.0

### Minor Changes

- a901693: ## Changes
  - (Banner) conditionally render message and title in banner component + set correct action button size
  - (Banner) add component to tests apps
  - (Banner) add internal state to handle banner visibility
  - (Banner) add angular component + add keyboard interaction tests
  - (Banner) add react component

- 00ec1aa: ## Changes
  - (Tab) add overflow type stories
  - (Tab) add overflow type and dropdown support for angular tab component
  - (Tab) extract scroll methods in utils
  - (Tab) add inverted case
  - (Tab) handle vertical up and down arrow key navigation
  - (Tab) handle wrapped behavior
  - (Tab) add disabled state for tab items
  - (Tab) add angular component
  - (Tab) extract common props to core
  - (Tab) add react component
  - (Badge) add react simple badge component
  - (Segmented-control) extract selected indicator position logic in common hook + set top position to remove relative position
  - add script to scaffold react component

- 0cb0e68: ## Changes
  - (Popover) add popover

### Patch Changes

- Updated dependencies [a901693]
- Updated dependencies [00ec1aa]
- Updated dependencies [a3838c6]
- Updated dependencies [0cb0e68]
  - @design-system-rte/core@0.17.0

## 0.11.0

### Minor Changes

- 5e685f0: ## Changes
  - (Loader) add Loader component for react

- 191f1e9: ## Changes
  - (Segmented-control) added Segmented-control documentation for storybook and stories
  - (Loader) added Loader documentation for storybook and stories
  - (Textarea) added Textarea documentation for storybook and stories
  - (Switch) added Switch documentation for storybook and stories
  - (Divider) added Divider documentation for storybook and stories
  - (Chip) added Chip documentation for storybook and stories
  - (Icon-title) refactor IconTitle component to use in stories
  - (Tag) added Tag documentation for storybook and stories

- 21cab4b: ## Changes
  - (Breadcrumbs) correct unadressed accessibility criteria
  - (Breadcrumbs) correct missing nav tag for Breadcrumbs
  - (Breadcrumbs) correct breadcrumbs-head styling
  - (Breadcrumbs) correct test cases
  - (Breadcrumbs) add Breadcrumbs

### Patch Changes

- d282e25: ## Changes
  - add missing default font colors for Checkbox, Icon & Radio Button

- Updated dependencies [5e685f0]
- Updated dependencies [191f1e9]
- Updated dependencies [21cab4b]
  - @design-system-rte/core@0.16.0

## 0.10.0

### Minor Changes

- 4dead3f: ## Changes
  - (Segmented Control) extract updateSlider function
  - (Segmented Control) add validation for options to ensure proper configuration
  - (Segmented-control) increase width to display full segment label
  - (Segmented Control) set default focus on selected segment
  - remove event.stopPropagation calls in key event handlers
  - (Segmented Control) force focus on first segment on tab keyboard navigation
  - (Segmented Control) automatically toggle icon appearance on segment selection state
  - (Segmented Control) set selected indicator style using signals
  - (Segmented Control) extract focus handling logic into utils file
  - (Segmented Control) use design token for outline width
  - (Segmented Control) improve focus handling by referencing parent element for segment queries
  - (Segmented Control) rename slider to selected indicator and harmonise related logic
  - (Segmented Control) harmonise style + keyboard interaction
  - (Segmented Control) improve keyboard interaction support
  - (Segmented Control) add angular component
  - add storybook interactions tests
  - (Segmented Control) extract props types and constants to core
  - (Segmented Control) add react component
  - (Icon) set name props as string type

- f2f7349: ## Changes
  - (Switch) added switch component to React with style and functionality

- bc8c22e: ## Changes
  - (Storybook) add dark theme background for stories

- 7d41c21: ## Changes
  - (Divider) implement Divider component with orientation, thickness, appearance, and endPoint

- cbd90b0: ## Changes
  - (Storybook-badge) add Badge component documentation

### Patch Changes

- Updated dependencies [4dead3f]
- Updated dependencies [f2f7349]
- Updated dependencies [7d41c21]
- Updated dependencies [cbd90b0]
  - @design-system-rte/core@0.15.0

## 0.9.1

### Patch Changes

- 7156472: ## Changes
  - correct TextInput cursor for React

- Updated dependencies [db7edfd]
  - @design-system-rte/core@0.14.0

## 0.9.0

### Minor Changes

- 89289e7: ## Changes
  - (textarea) update focus, error styles border and cursor on readonly and disabled
  - (textarea) add showCounter variable to display counter
  - (textarea) set correct style for label in side position
  - (textarea) prevent odd displaying on error state and disabled
  - (textarea) simplify required and optional appearence
  - add type to textarea ref to avoid casting
  - (textarea) improve assistive text handling
  - naming typo
  - (textarea) add public api export
  - (textarea) add tests on storybook
  - (textarea) set better props handling + handle resizing logic on angular comp
  - (Link) add rel noopener noreferrer on external link
  - (textarea) add auto scroll to top on blur event
  - harmonise border style on focus + remove showAssistiveTextIcon prop + add link component on angular textarea
  - add react textarea stories
  - extract constants in core
  - add react textarea component
  - update changeDetectionStrategy for angular components

- f6bb90d: ## Changes
  - add decorative brand example
  - set correct success icon
  - set correct color token name
  - improve formatting and consistency in Tag component and stories
  - update Tag component to use computed properties for icon name and validation
  - improve formatting and consistency in Decorative, WithIcon, and Compact story definitions
  - streamline args structure in Tag component stories
  - correct casing of compactSpacing property in Tag component and stories
  - improve formatting and consistency in Tag component and interface
  - add Tag component with status and decorative types, including styles and stories

### Patch Changes

- Updated dependencies [89289e7]
- Updated dependencies [f6bb90d]
  - @design-system-rte/core@0.13.0

## 0.8.0

### Minor Changes

- b824254: ## Changes
  - correct Badge display for icon & text
  - enhance Badge component with improved class bindings and styling options
  - add react component
  - add Badge interface

### Patch Changes

- Updated dependencies [b824254]
  - @design-system-rte/core@0.12.0

## 0.7.0

### Minor Changes

- ae703ee: ## Changes
  - set Arial font to stories
  - add keyboard test constants file
  - enrich useActiveKeyboard handler parameters with more keyboard event case and remove unused isActiveKeyboard state
  - add type to aria role mapping constant
  - simplify chip icon visibility logic and remove unused styles
  - add keyboard event handling for backspace and delete keys
  - add id property to text input component to get better accessibility
  - export chip component
  - add missing semicolon + pass className as plain string
  - update missing correct keyboard event handling syntaxe in stories
  - add angular storybook component
  - update keyboard event handling in stories to use correct syntax
  - add angular chip component
  - extract chip props in interface
  - add react input chip
  - add multi select type + add animation
  - add React single chip component
  - add useActiveKeyboard hook to centralise keyboard interaction

### Patch Changes

- Updated dependencies [ae703ee]
  - @design-system-rte/core@0.11.0

## 0.6.1

### Patch Changes

- 9fcc804: ## Changes
  - remove ongoing development marker
  - add correct behaviour on click

- Updated dependencies [9fcc804]
  - @design-system-rte/core@0.10.1

## 0.6.0

### Minor Changes

- 0c0177e: ## Changes
  - simplify aria attributes handling for TextInput
  - correct right-icon default behavior & positioning in InputText
  - correct leftIcon display for TextInput
  - correct display & behavior of rightIcon & assistiveText for TextInput
  - add stories cases for TextInput
  - add textInput behavior for left & right Icons and error handling
  - update input styles with gradient background and disabled state handling
  - add error and disabled props to TextInput component and update stories
  - enhance TextInput component with new props and styles for better usability
  - add TextInput types and prepared file for component

### Patch Changes

- Updated dependencies [0c0177e]
  - @design-system-rte/core@0.10.0

## 0.5.0

### Minor Changes

- 0684f1c: ## Changes
  - harmonise togglable variable name
  - update generate:icon command to add icon map generation
  - use capitalise variable name for Regular and Togglable icons
  - add script to generate icon maps
  - add cancel icon

### Patch Changes

- Updated dependencies [f51dfca]
  - @design-system-rte/core@0.9.0

## 0.4.3

### Patch Changes

- Updated dependencies [7d6d633]
  - @design-system-rte/core@0.8.0

## 0.4.2

### Patch Changes

- 3ae37a6: ## Changes
  - correct left-button styling for SplitButton
  - correct right-button sizing for SplitButton

## 0.4.1

### Patch Changes

- e07ebe6: ## Changes
  - repair react public API to include SplitButton & Tooltip

## 0.4.0

### Minor Changes

- 60c9c03: Update dependency from @design-system-rte/core

### Patch Changes

- Updated dependencies [60c9c03]
  - @design-system-rte/core@0.7.0
