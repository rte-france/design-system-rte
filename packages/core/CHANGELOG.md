# @design-system-rte/core

## 2.3.0

### Minor Changes

- 3155e03: ## Changes

  - (Tokens) update tokens add content/brand-disabled change chart/category-4 to vert-foret/500 rename decorative/rouge-indication to decorative/rouge-indications rename decorative/rouge-indication-bold to decorative/rouge-indications-bold add primitive vert-digital/750 reassign success tokens to vert-digital/750 in light mode

## 2.2.0

### Minor Changes

- 2c724e5: ## Changes

  - (Datepicker) enable customization of the cancel and confirm button text

- e8759d6: ## Changes

  - (Accordion) harmonize prop name and values with figma mockup.

## 2.1.0

### Minor Changes

- 3cebd83: ## Changes

  - (Daterange Picker) add reset functionality
  - (Daterange Picker) add compact + handle disabled + add placeholder

- 7d9dbb4: ## Changes

  - (Radio Button) replace deprecated 'disabled' prop with 'isDisabled' and update styles for disabled state
  - (Radio Button) add assitive text with error and description appearance

- e07e85e: ## Changes

  - (Daterange Picker) add "Aujourd'hui" button

- 8b2d1bf: ## Changes

  - (Card) add warning for disabled non-clickable cards

- 9438bd7: ## Changes

  - (Accordion) replace compactSpacing prop with isCompact + set correct padding

### Patch Changes

- c5d5c8b: ## Changes

  - (Icon Button Group) correct dividers size calculation

## 2.0.0

### Major Changes

- 94cf1f8: ## Changes

  - (Breadcrumbs) use RouterLink properly instead of delegating to deprecated link property
  - (Side Navigation) correct Navigation Item extra tabIndex due to legacy link property deletion
  - delete deprecated symbols

### Minor Changes

- 83825a4: ## Changes

  - (Datepicker) add placeholder + compactSpacing + handle disabled state

- ec04880: ## Changes

  - (Select & SegmentedControl) add optional generic to narrow type of selections

## 1.27.0

### Minor Changes

- 603f25c: ## Changes

  - (Icons) add 12 icons auto hand notification_active sync cell_merge task card card_add customize gauge store controller

- 8587d3c: ## Changes

  - (Datepicker) add "Aujourd'hui" button to quickly select today's date

- 66b91bf: ## Changes

  - (Checkbox) add new properties naming and deprecate old ones
  - (Checkbox) priorise use of label instead of hasLabel
  - (Checkbox) change label size from L to M and tag deprecated properties in favor of isError and hasLabel

### Patch Changes

- 5937833: ## Changes

  - (Tokens) delete legacy content-status token

## 1.26.0

### Minor Changes

- 0512ad1: ## Changes

  - (Modal) add inputs to component to enforce compliance with footer elements instead of passing legacy porjected content

## 1.25.0

### Minor Changes

- c7b5c64: ## Changes

  - use types from core package
  - (Icon Button Group) allow disabling individual icon button
  - (Icon Button Group) react - add component

- b36dac9: ## Changes

  - (Number Input) uplift common component logic to core

### Patch Changes

- 61b37c2: ## Changes

  - (Tab) compute accessible aria-label when using badge

- 15e21d0: ## Changes

  - (Stepper) explicit step information for accessibilty

- 347484f: ## Changes

  - (Stepper) add disabled state detection for keyboard navigation

- 9f53034: ## Changes

  - (Breadcrumbs) add aria label for more items button

## 1.24.0

### Minor Changes

- ea1d4c0: ## Changes

  - (Text Input) add support for placeholder + add compact spacing

- 4f74bda: ## Changes

  - (Timepicker) remove value for disabled + fix various style and appearance
  - (Timepicker) add support for placeholder + add compactSpacing + allow hiding seconds

### Patch Changes

- c2ffdc1: ## Changes

  - (Toast) add live announcements for toast messages with correct status

## 1.23.0

### Minor Changes

- 4a53d30: ## Changes

  - (Base Input) Remove showRightIcon property and update right icon logic

### Patch Changes

- e87911b: ## Changes

  - (Datepicker) improve accessibility structure with row and accessible column header
  - (Datepicker) add full date accessible value for day cells

- a1fa820: ## Changes

  - (Segmented Control) correct component roving system to comply with accessibility specifications

- 79fca5b: ## Changes

  - (Tab) add aria-label to tab items for improved accessibility

## 1.22.1

### Patch Changes

- 96f178e: ## Changes

  - (Datepicker) aria-current attribute for day cells

- 97f46b9: ## Changes

  - (Tab) add support for prefers-reduced-motion in scrolling behavior

- 326b97a: ## Changes

  - (Stepper) add missing ariaLabel default and input

## 1.22.0

### Minor Changes

- b3eda66: ## Changes

  - (Button) add hierarchy system and integrate variant and appearance systems

- d262fe6: ## Changes

  - (Icon Button) add hierarchy system in addition to appearance. Deprecate variant

### Patch Changes

- 13dd6ee: ## Changes

  - (Datepicker) harmonize header title button aria label

- 7855135: ## Changes

  - (Datepicker) react - fix props name hasActions and set default value as true

## 1.21.1

### Patch Changes

- 7f092e9: ## Changes

  - (Segmented Control) correct ariaLabel generation and provide default values

- d5987a1: ## Changes

  - (Toast) add missing aria label for close button

## 1.21.0

### Minor Changes

- 345026e: ## Changes

  - (Radio Button Group) rename props : - readOnly to isReadOnly - error to isError - errorMessage to errorText - groupTitle to groupTitleText
  - (Radio Button Group) remove boolean text display
  - (Radio Button Group) add required indication props

- 6f84e04: ## Changes

  - (Sidenav) add props to customize close/open collapsible button label

- 9c03756: ## Changes

  - (Segmented Control) rename props - compactSpacing > isCompact - label > labelText

- 32d9b54: ## Changes

  - (Dropdown) add critical variant to dropdown item

### Patch Changes

- 6ebeba7: ## Changes

  - (Treeview) correct item layers overlap

- fc945a9: ## Changes

  - (Drawer) correct validation system
  - (Drawer) avoid input validation infinite loop

## 1.20.0

### Minor Changes

- 441a083: ## Changes

  - (File Upload) add animation on adding and deleting files

### Patch Changes

- bbb07e5: ## Changes

  - (Switch) enforce accessibility

- f77718e: ## Changes

  - (Overlay) hide elements behind backdrop from TTS browse mode

- a17f77a: ## Changes

  - (Link) handle external link aria attributes for screen reader announcement

- 90a22ed: ## Changes

  - (File Upload) handle multiple error message on upload

- cae9b18: ## Changes

  - (Treeview) correct import statement

## 1.19.0

### Minor Changes

- d654a29: ## Changes

  - (Loader) remove showLabel prop

- 59cd691: ## Changes

  - (Drawer) add accessibility control in case the component can't resolve a valid aria label

- 0a94e7c: ## Changes

  - Enhance assistive text handling across input components

### Patch Changes

- ba96671: ## Changes

  - (File Upload) add accessible description and label

## 1.18.0

### Minor Changes

- 3580994: ## Changes

  - (Tag) enforce required label prop rule and return error otherwise

### Patch Changes

- c363231: ## Changes

  - (Divider) remove unused brand-navigation appearance

- ac2dcee: ## Changes

  - (Radio Button) add fallback case for missing aria-label and error handler for missing label and aria-label

- ebf4aa9: ## Changes

  - (Sidenav) add missing aria-label to main nav element

- 50628e5: ## Changes

  - (Divider) change appearance value to neutral instead of default

## 1.17.0

### Minor Changes

- fde18a4: ## Changes

  - (Treeview) react - deprecate onChange and add OnSelectionChange event handler prop

- 975ea4d: ## Changes

  - (Drawer) add showFooter to opt out the default or provided footer

- 15bf517: ## Changes

  - (Sidenav) add content projection for custom content in Sidenav header and footer

### Patch Changes

- 7628a6d: ## Changes

  - (Dropdown) show nested menus that were not showing

- a7cdb36: ## Changes

  - (Banner) translate close button aria label value

## 1.16.1

### Patch Changes

- e14dbf6: ## Changes

  - (Uuid) replace uuid undeclared dependency for native crypto.randomUUID for random id generation

## 1.16.0

### Minor Changes

- 9c2be7c: ## Changes

  - (Styles) add fallback support for missing or default Mode for Design Tokens. Theme still requires explicit definition

### Patch Changes

- 9e3af77: ## Changes

  - (Tooltip) correct auto placement algorithm

## 1.15.0

### Minor Changes

- 37ad849: ## Changes

  - (Banner) add compact version & correct inner elements position

- 9e88591: ## Changes

  - (Dynamic-tab) uplift common logic to core
  - (Dynamic-tab) add Angular component

### Patch Changes

- 610e235: ## Changes

  - (Tag) improve icon displaying mechanisme with iconName props

## 1.14.0

### Minor Changes

- c333cc2: ## Changes

  - (Sidenav) add support for router link component and update active item state

- 20f45ff: ## Changes

  - (Pagination) add Angular component

- 7eb542d: ## Changes

  - (Drawer) addd an option to hide component's Header

- da54bc8: ## Changes

  - (Header) add versionNumber property for left section

- 35b5e6b: ## Changes

  - (Card) add customizable height property

### Patch Changes

- e7b53d3: ## Changes

  - (Treeview) correct keyboard navigation & interaction

## 1.13.0

### Minor Changes

- 459a1d3: ## Changes

  - add Uncontrolled component optional capacities to Select, Switch, Datepicker, Timepicker & DateRangePicker

## 1.12.1

### Patch Changes

- 3907f5d: ## Changes

  - (Select) onChange return the full array empty or filled when clicking on selectAll

## 1.12.0

### Minor Changes

- d801d54: ## Changes

  - update to Angular@19

- 6984541: ## Changes

  - add Code Connect template files for Figma

### Patch Changes

- 83d7ea1: ## Changes

  - (Select) add maxheight props to allow scrolling behaviour

- 19d47a0: ## Changes

  - (Sidenav) remove legacy hasBadge property unused in SideNavItems

## 1.11.0

### Minor Changes

- 4854f8d: ## Changes
  - (Icon) add circuit_amperemetre_filled, circuit_amperemetre_outlined, circuit_bulb_filled, circuit_bulb_outlined, circuit_capacitor, circuit_cell, circuit_ground, circuit_inductor, circuit_motor_filled, circuit_motor_outlined, circuit_voltmetre_filled, circuit_voltmetre_outlined, journal_filled, journal_outlined, pylon, version_filled, version_outlined

- b44a590: ## Changes
  - (Select) add variant visibly-selected + add compactSpacing props

### Patch Changes

- b0ed7db: ## Changes
  - update z-index values across components and introduce get overlay layer utils for overlay management

## 1.10.0

### Minor Changes

- 6e839c8: ## Changes
  - (Toast) add top-center position

- e4dc52f: ## Changes
  - (Tag) add decorative color + align names with token value

- 7053ac6: ## Changes
  - (Chip) add neutral variant

- e7afe99: ## Changes
  - (Sidenav) add compact Badges to compact Sidenav
  - (Sidenav) add Tooltip for Sidenav Header
  - (Sidenav) add compact mode for standardization with Header
  - (Sidenav) add contrast capacities to component
  - (Sidenav) remove Drawer-Responsive logic from Sidenav & simplify template and rendering

- 39dee3c: ## Changes
  - (Searchbar) change border radius from 8px to 4px

### Patch Changes

- 65af3dd: ## Changes
  - (Input) add or configure width props to be used

- 77a7b3f: ## Changes
  - (Date Picker) create a two-layer system for Menu so range in menu can be displayed properly in any size

- 6be38db: ## Changes
  - (Radio-button) add support for external checked control

## 1.9.0

### Minor Changes

- b4e910a: ## Changes
  - (Date Range Picker) react - better handle acessibility label feature + improve code syntax
  - (Date Range Picker) react - handle all behavior
  - (Date Range Picker) extract common method and hooks into pickers folder

- 0687530: ## Changes
  - (Grid) add rte-\* prefix to css class

- 1964611: ## Changes
  - (Core) add new color tokens

- 319a507: ## Changes
  - (Header) correct nav items layering when items contains a badge
  - (Header) add header-mobile to support UI for small devices
  - (Dropdown) correct dropdown-item display when handling link elements
  - (Header) correct subheader rendering & display
  - (Header) add Header component

### Patch Changes

- b7d1755: ## Changes
  - (Drawer) add output events for primary & secondary buttons in footer

## 1.8.0

### Minor Changes

- ad4c602: ## Changes
  - (Datepicker) react - move component to picker folder
  - (Datepicker) react - add calendar picker
  - (Datepicker) react - add basic date input picker

- 5cb6e5d: ## Changes
  - (Dropdown) correct menu elevation in Angular implementation
  - (Timepicker) set base Angular implementation
  - (Timepicker) react - remove focus on readonly digit
  - (Timepicker) react - add missing space between time segment value
  - (Timepicker) improve general logic and fix typos
  - (Timepicker) add react component

## 1.7.0

### Minor Changes

- 6469a9e: ## Changes
  - (File-upload) allow hiding assistive text
  - (File-upload) add react component

- 3b5b20a: ## Changes
  - (Datepicker) add a11y support for segmented field and datepicker-menu
  - (Datepicker) add keyboard page switch navigation for month and year calendar views
  - (Dropdown) correct autofocus behavior
  - (Datepicker) add min, max and disable dates features
  - (Datepicker) add keyboard navigation and controls for segmented-date-field
  - (Datepicker) add segmented-date-field inner component
  - (Datepicker) handle different views (day/month/year) navigations

## 1.6.5

### Patch Changes

- f398154: ## Changes
  - (Core) correct exposition of inner export statements so Angular builder compiles correctly

## 1.6.0

### Minor Changes

- d7726a1: ## Changes
  - (Icon) add new icons - arrow_compare - company - contact (filled/outlined) - export_xls (filled/outlined) - handshake (filled/outlined) - swap_horiz - swap_vert

- ea178db: ## Changes
  - (Accordion) add react component

- 4fbabfe: ## Changes
  - (Treeview) add react component
  - (Treeview) correct item menu behavior
  - (Treeview) add keyboard navigation system
  - (Treeview) implement Badge
  - (Treeview) correct template for nested items & the connector border system
  - (Treeview) correct compact version rendering
  - (Treeview) add action button and dropdown menu interaction
  - (Treeview) correct cascading checkbox system behavior
  - (Treeview) add checkbox system
  - (Treeview) add selection system to define selection exclusively (as opposed to checkbox behavior)
  - (Treeview) stabilize border & connector system
  - (Treeview) add proper treeview-item styles
  - (Treeview) set base structure for Treeview in Angular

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

- a311cc5: ## Changes
  - (Treeview) remove dottedLine because of functionality deprecation
  - (Treeview) correct item menu behavior
  - (Treeview) add keyboard navigation system
  - (Treeview) implement Badge
  - (Treeview) correct template for nested items & the connector border system
  - (Treeview) correct compact version rendering
  - (Treeview) add action button and dropdown menu interaction
  - (Treeview) correct cascading checkbox system behavior
  - (Treeview) add checkbox system
  - (Treeview) add selection system to define selection exclusively (as opposed to checkbox behavior)
  - (Treeview) stabilize border & connector system
  - (Treeview) add proper treeview-item styles
  - (Treeview) set base structure for Treeview in Angular

- 5416f65: ## Changes
  - (Drawer) correct responsive Drawer behavior
  - (Drawer) add Angular component

- c9d4077: ## Changes
  - (Accordion) add Angular component

- e667319: ## Changes
  - (Tokens) update Design Tokens

## 1.5.0

### Minor Changes

- 39623c1: ## Changes
  - (Select) add support for multiple selection

### Patch Changes

- ed9f13e: ## Changes
  - (Core) correct core/utils integration with angular package

## 1.4.0

### Minor Changes

- c477d66: ## Changes
  - (Segmented-control) add compact spacing variant
  - (Segmented-control) add neutral appearance + modify height

### Patch Changes

- 0d80052: ## Changes
  - (Dropdown) correct keyboard back navigation
  - (Drodpown) correct hovering of nested items closing ancestors in angular implementation

## 1.3.1

### Patch Changes

- 3953387: ## Changes
  - (Stepper) add component to public api of Core

## 1.3.0

### Minor Changes

- c58b706: ## Changes
  - (Stepper) use utils function to determine clickable state of a step
  - (Stepper) remove log
  - (Stepper) export component to public api
  - (Stepper) add Angular component
  - (Stepper) Add React component

### Patch Changes

- d01f3a4: ## Changes
  - (Core) set valid path for icon constants import

- 40b7bf8: ## Changes
  - (Core) expose a public API for component interfaces and utils
  - (Core) repair missing and duplicated interfaces and constants

- a77bb52: ## Changes
  - (Loader) export loader component

## 1.2.1

### Patch Changes

- 1f8e40c: ## Changes
  - (Core) add valid alias path for badge utils import

## 1.2.0

### Minor Changes

- 8c512ea: ## Changes
  - (Select) add new documentation
  - (Assistive-text) add width props
  - (Select) improve style
  - (Assistive-text) add angular component
  - (Select) harmonise readonly and disable behavior + add stories scenario
  - (Select) Add angular component
  - extract common input props
  - (Dropdown) add selected state to simple dropdown item
  - extract required indicator in a component

- 921ffd7: ## Changes
  - (Design-tokens) update script to generate tokens with the new architecture
  - (Core) extract scripts out of design-tokens folder
  - (Core) change global architecture for design tokens

- f5946ce: ## Changes
  - (Breadcrumbs) Add Badge
  - add angular missing dependencies
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) add Badge

- 0dbb025: ## Changes
  - (Split-button) Add badge
  - (Core) use parameter object for shouldDisplayBadge utils
  - (Segmented Control) add badge
  - (Breadcrumbs) Add Badge
  - add angular missing dependencies
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) add Badge

- c6867f7: ## Changes
  - (Segmented Control) add badge
  - add angular missing dependencies
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) add Badge

- 251ae74: ## Changes
  - (Split-button) Add badge
  - (Badge) add utils function to check if it should display badge
  - (Core) add badge holder interface to use
  - (Dropdown) add Badge

- 38d9ec6: ## Changes
  - (Badge) use IconSize constant and add xs value

- 2cff3de: ## Changes
  - (Searchbar) add new documentation
  - (Searchbar) change component structure so input inner border reacts correctly to focus & assistive text takes all the width of its container
  - (Text Input) correct placeholder exposition and handling
  - (Searchbar) add searchbar base functionality

- 29e0462: ## Changes
  - (Design Docs) correct sub-storybook context detection
  - (Angular Storybook) correct font resolutions from assets retrieved from core during webpack build
  - (Storybook) add breadcrumbs - overview page

## 1.1.0

### Minor Changes

- aa4024c: ## Changes
  - (Core) add Nunito font to serve to react and angular package

- ddb8b02: ## Changes
  - (Core) add elevation mixins

## 1.0.0

### Major Changes

- adc4eb6: ## Changes
  - (Public Release) Public Release

### Minor Changes

- 90fd2b4: ## Changes
  - (Toast) extract getToastPriority logic to core + use computed to display actionButton + add custom icon to input
  - (Toast) add angular component
  - (Toast) add spacing from viewport + handle warning case in priority + add leftIcon and action button display boolean
  - (Toast) add priority queue management
  - (Toast) add basic react component

- 1b87a18: ## Changes
  - (Button) set correct position to badge
  - (Button) add badge

- f3d1179: ## Changes
  - (Banner) remove show icon props + remove top and left radius corner
  - (Banner) update design

## 0.21.0

### Minor Changes

- f22d3ee: ## Changes
  - (Docs) create subcomponent for pages

- 8bca3e1: ## Changes
  - (Card) mutualize testing common logic
  - (Card) add card component

- 4a444d4: ## Changes
  - (Side Navigation) add Divider support for navItems & navMenus
  - (Side Navigation) add Badge support
  - (Side Navigation) add footer items
  - (Side Navigation) add NavItem selection for SideNav
  - (Tooltip) add customizable gap
  - (Side Navigation) correct accesibility standards for ul and li items
  - (Side Navigation) add Nested Menus to SideNav
  - (Side Navigation) implement simple side nav from base side nav

## 0.20.0

### Minor Changes

- a7d75ed: ## Changes
  - (Modal) add support for filled / outlined appearance for title icon
  - (Modal) add react modal component
  - (Icon) add icon sizes constants

- cc64a7f: ## Changes
  - (Icon-button) add badge to component

## 0.19.0

### Minor Changes

- f246255: ## Changes
  - (Breadcrumbs) enable breadcrumbItem max width with ellipsis

- bb5af23: ## Changes
  - (Divider) add brand appearance

- 196aaab: ## Changes
  - (Split Button) enhance keyboard navigation
  - (Split Button) add dropdown to right button

- 97d3bea: ## Changes
  - (Link) add reverse variant

## 0.18.0

### Minor Changes

- 9e7b2cd: ## Changes
  - (Dropdown) correct dropdown keyboard navigation
  - (Breadcrumbs) integrate dropdown with breadcrumbs

## 0.17.0

### Minor Changes

- a901693: ## Changes
  - (Banner) use click output instead of input actionCallback
  - (Tokens) add zIndex tokens

- 00ec1aa: ## Changes
  - (Tab) extract scroll methods in utils
  - (Tab) add inverted case
  - (Tab) handle wrapped behavior
  - (Tab) add disabled state for tab items
  - (Tab) add angular component
  - (Tab) extract common props to core

- 0cb0e68: ## Changes
  - (Popover) add popover

### Patch Changes

- a3838c6: ## Changes
  - (Dropdown) correct angular integration between tab & dropdown

## 0.16.0

### Minor Changes

- 5e685f0: ## Changes
  - (Loader) add loader component for react and angular

- 191f1e9: ## Changes
  - (Segmented-control) added documentation for storybook
  - (Loader) add Loader component stories and documentation
  - (Textarea) add Storybook documentation and examples for Textarea component
  - add TextInput component documentation and stories with accessibility guidelines and various interaction states
  - (Switch) add Switch component stories and documentation
  - (Divider) add Divider component stories and documentation
  - (Chip) update story titles and add Chip documentation with images
  - (Tag) add Tag documentation and stories

- 21cab4b: ## Changes
  - (Breadcrumbs) add Breadcrumbs
  - (Breadcrumbs) set initial breacrumbs structure for React and Core

## 0.15.0

### Minor Changes

- 4dead3f: ## Changes
  - (Segmented Control) automatically toggle icon appearance on segment selection state
  - (Segmented Control) extract focus handling logic into utils file
  - (Segmented Control) add angular component
  - add storybook interactions tests
  - (Segmented Control) extract props types and constants to core
  - (Segmented Control) add react component

- f2f7349: ## Changes
  - (Switch) added switch component to Core with types and interface

- 7d41c21: ## Changes
  - (Divider) implement Divider component types with orientation, thickness, appearance, and endPoint

- cbd90b0: ## Changes
  - (Storybook-badge) add Badge component documentation

## 0.14.0

### Minor Changes

- db7edfd: ## Changes
  - add border-divider token color

## 0.13.0

### Minor Changes

- 89289e7: ## Changes
  - (textarea) simplify required and optional appearence
  - (textarea) set better props handling + handle resizing logic on angular comp
  - (textarea) add auto scroll to top on blur event
  - add angular textarea component
  - extract constants in core
  - add react textarea component

- f6bb90d: ## Changes
  - update Tag component to use computed properties for icon name and validation
  - correct casing of compactSpacing property in Tag component and stories
  - improve formatting and consistency in Tag component and interface
  - add Tag component with status and decorative types, including styles and stories

## 0.12.0

### Minor Changes

- b824254: ## Changes
  - enhance Badge component with improved class bindings and styling options
  - implement Badge component in Angular
  - add Badge interface

## 0.11.0

### Minor Changes

- ae703ee: ## Changes
  - add keyboard test constants file
  - add type to aria role mapping constant
  - add keyboard event handling for backspace and delete keys
  - add id property to text input component to get better accessibility
  - update keyboard event handling in stories to use correct syntax
  - extract chip props in interface

## 0.10.1

### Patch Changes

- 9fcc804: ## Changes
  - add correct behaviour on click

## 0.10.0

### Minor Changes

- 0c0177e: ## Changes
  - simplify aria attributes handling for TextInput
  - correct right-icon default behavior & positioning in InputText
  - correct content-success color
  - correct display & behavior of rightIcon & assistiveText for TextInput
  - add stories cases for TextInput
  - add textInput behavior for left & right Icons and error handling
  - add error and disabled props to TextInput component and update stories
  - enhance TextInput component with new props and styles for better usability
  - format TextInputProps for improved readability
  - add TextInput types and prepared file for component

## 0.9.0

### Minor Changes

- f51dfca: ## Changes
  - add cancel icon

## 0.8.0

### Minor Changes

- 7d6d633: ## Changes
  - add gradient mixins
  - add global themes variable to themes file

## 0.7.0

### Minor Changes

- 60c9c03: Update dependency from @design-system-rte/core
