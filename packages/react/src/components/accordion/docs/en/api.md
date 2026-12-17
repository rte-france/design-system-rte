The `Accordion` component is the public API. Pass configuration via props and place panel content in `children`.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| alignement | left \| right | "right" | Chevron position in the summary row. The prop is named `alignement`. |
| appearance | brand \| neutral | "brand" | Visual variant of the summary row. |
| children | React.ReactNode \| React.ReactNode[] | - | Content displayed in the panel when it is open. |
| className | string | - | Additional CSS class applied to the summary button. |
| compactSpacing | boolean | false | Reduces spacing. Deprecated in favor of `isCompact`. |
| disabled | boolean | false | Disables the button and prevents toggling. |
| icon | string | - | Icon name passed to `Icon` and displayed before the title. |
| id | string | auto-generated | Base id for the `aria-controls` and `aria-labelledby` relationships. |
| isCompact | boolean | false | Reduces the component spacing. |
| isOpen | boolean | - | Initial value and value synchronized when this prop changes. |
| onClick | (event: React.MouseEvent\<HTMLButtonElement\>) => void | - | Summary button callback, called after the internal toggle is requested. |
| size | small \| large | "small" | Typography size for the title and summary row. |
| title | string | - | Required text displayed in the summary row. |

The summary is a `<button>` element. Standard button HTML attributes (except `title`) can be passed through and are spread onto the summary button.
