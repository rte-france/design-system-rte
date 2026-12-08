---
  "@design-system-rte/angular": patch
  ---
  
  ## Changes

- (Card) set correct appearances in all variants

  Angular CSS overrides targeting the Card's inner element must use the new selectors:

  | Previous selector | New selector |
  | --- | --- |
  | `.card` | `.rte-card` |
  | `.card.card-default` | `.rte-card[data-card-type="default"]` |
  | `.card.card-outlined` | `.rte-card[data-card-type="outlined"]` |
  | `.card.clickable` | `.rte-card[data-clickable="true"]` |
  | `.card[disabled="true"]` | `.rte-card[data-disabled="true"]` |
