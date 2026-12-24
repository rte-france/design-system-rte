The `<rte-accordion>` component is the public API. Configure it with inputs and project panel content between the opening and closing tags.

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| alignement | left \| right | - | Deprecated. Use `alignment` instead. |
| alignment | left \| right | "right" | Chevron position. Takes precedence over `alignement` when provided. |
| appearance | brand \| neutral | "brand" | Visual variant of the summary row. |
| compactSpacing | boolean | false | Deprecated. Use `isCompact` instead. Spacing is reduced when either input is `true`. |
| disabled | boolean | false | Disables the button and prevents toggling. |
| icon | string \| undefined | - | Icon name passed to `Icon` and displayed before the title. |
| id | string \| undefined | - | Base id. If omitted, an id is generated for the `aria-controls` relationship. |
| isCompact | boolean | false | Reduces the component spacing. |
| isOpen | boolean \| undefined | - | Initial value and value synchronized when this input changes. |
| size | s \| l \| small \| large | "s" | Title typography and summary row height. Use `s` and `l` instead of `small` and `large`, respectively. |
| title | string \| undefined | - | Text displayed in the summary row. |

| Output | Payload | Description |
|--------|---------|-------------|
| clicked | MouseEvent | Emitted when the summary button is clicked, unless the component is disabled. |
| isOpenChange | boolean | Emitted when toggled, with the new open state. |

Panel content is projected via `<ng-content>`.
