The `Accordion` component is the public API. Pass configuration via props and place panel content in `children`.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| alignement | left \| right | - | Deprecated. Use `alignment` instead. |
| alignment | left \| right | "right" | Chevron position. Takes precedence over `alignement` when provided. |
| appearance | brand \| neutral | "brand" | Visual variant of the summary row. |
| children | React.ReactNode \| React.ReactNode[] | - | Content displayed in the panel when it is open. |
| className | string | - | Additional CSS class applied to the summary button. |
| compactSpacing | boolean | false | Deprecated. Use `isCompact` instead. Spacing is reduced when either prop is `true`. |
| disabled | boolean | false | Disables the button and prevents toggling. |
| icon | string | - | Icon name passed to `Icon` and displayed before the title. |
| id | string | auto-generated | Base id for the `aria-controls` and `aria-labelledby` relationships. |
| isCompact | boolean | false | Reduces the component spacing. |
| isOpen | boolean | - | Initial value and value synchronized when this prop changes. |
| onClick | (event: React.MouseEvent\<HTMLButtonElement\>) => void | - | Summary button callback, called after the internal toggle is requested. |
| size | s \| l \| small \| large | "s" | Title typography and summary row height. Use `s` and `l` instead of `small` and `large`, respectively. |
| title | string | - | Required text displayed in the summary row. |

The summary is a `<button>` element. Standard button HTML attributes (except `title`) can be passed through and are spread onto the summary button.
