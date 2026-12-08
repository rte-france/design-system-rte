### Disabled state blocks all pointer events

When `onClick` is provided and `disabled` is `true`, the card applies `pointer-events: none`. By default, nested buttons and links do not receive clicks in this state.

### Clickable cards and nested interactives

On an interactive card, clicks on nested controls can also trigger the card's `onClick`. Stopping click propagation does not cover keyboard events: Enter or Space can still bubble to the card. If nested controls need independent keyboard interaction, prefer a card without `onClick`.
