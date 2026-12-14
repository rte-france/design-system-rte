```typescript
import { Component } from "@angular/core";
import { BreadcrumbsComponent } from "@design-system-rte/angular";

@Component({
  imports: [BreadcrumbsComponent],
  template: `<rte-breadcrumbs [items]="items" />`,
})
export class MyPageComponent {
  items = [
    { label: "Home", routerLink: "/" },
    { label: "Products", routerLink: "/products" },
    { label: "Electronics", routerLink: "/products/electronics" },
    { label: "Smartphones", routerLink: "/products/electronics/smartphones" },
  ];
}
```
