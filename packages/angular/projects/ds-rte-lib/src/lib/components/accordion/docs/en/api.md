The `<rte-accordion>` component is the public API. Configure it with inputs and project panel content between the opening and closing tags.

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| alignement | left \| right | "right" | Chevron position. The input is named `alignement`. |
| appearance | brand \| neutral | "brand" | Visual variant of the summary row. |
| compactSpacing | boolean | false | Reduces spacing. Deprecated in favor of `isCompact`. |
| disabled | boolean | false | Disables the button and prevents toggling. |
| icon | string \| undefined | - | Icon name passed to `Icon` and displayed before the title. |
| id | string \| undefined | - | Base id. If omitted, an id is generated for the `aria-controls` relationship. |
| isCompact | boolean | false | Reduces the component spacing. |
| isOpen | boolean \| undefined | - | Initial value and value synchronized when this input changes. |
| size | small \| large | "small" | Typography size for the title and summary row. |
| title | string \| undefined | - | Text displayed in the summary row. |

| Output | Payload | Description |
|--------|---------|-------------|
| clicked | MouseEvent | Emitted when the summary button is clicked, unless the component is disabled. |
| isOpenChange | boolean | Emitted when toggled, with the new open state. |

Panel content is projected via `<ng-content>`.
