The `Card` component is the public API. Consumers pass props and render children inside the container. Standard HTML div attributes (for example `aria-label`, `className`, `id`) are forwarded to the root element.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| width | string | `480px` | Width of the card (any valid CSS value, for example `480px` or `50%`). |
| height | string | `auto` | Height of the card (any valid CSS value). |
| cardType | `"default" \| "outlined"` | `"default"` | Visual variant. `default` uses elevation shadow; `outlined` uses a border without shadow. |
| clickable | boolean | `false` | Deprecated. Still accepted, but has no effect. Use `onClick` instead. |
| disabled | boolean | `false` | Blocks activation and applies disabled styling only when `onClick` is provided. |
| onClick | `() => void` | — | Makes the card interactive. If `disabled` is `false`, clicking the card or activating it with Enter or Space calls this callback. |
| children | `ReactNode` | — | Content rendered inside the card. |

The component supports `ref` forwarding to the root `div` element.
