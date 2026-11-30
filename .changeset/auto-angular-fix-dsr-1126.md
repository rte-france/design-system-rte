---
  "@design-system-rte/angular": patch
  ---
  
  ## Changes

- (Overlay) migrate overlay component creation from viewContainer to environmentInjector to avoid issues when toastService is called without a view reference
