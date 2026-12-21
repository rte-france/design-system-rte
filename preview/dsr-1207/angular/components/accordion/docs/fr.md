# Accordion

## Overview

```typescript
import { AccordionComponent } from "@design-system-rte/angular";
```

```html
<rte-accordion title="Accordion title" icon="power-wind">
  <p>Panel content</p>
</rte-accordion>
```

## API

Le composant `<rte-accordion>` constitue l'API publique. Configurez-le avec les inputs et projetez le contenu du panneau entre les balises ouvrante et fermante.

| Nom            | Type                 | Valeur par défaut | Description                                                                              |
| -------------- | -------------------- | ----------------- | ---------------------------------------------------------------------------------------- |
| alignement     | left \| right        | "right"           | Position du chevron. Le nom de l'input est `alignement`.                                 |
| appearance     | brand \| neutral     | "brand"           | Variante visuelle de la ligne de résumé.                                                 |
| compactSpacing | boolean              | false             | Réduit l'espacement. Cet input est déprécié au profit de `isCompact`.                    |
| disabled       | boolean              | false             | Désactive le bouton et empêche le basculement.                                           |
| icon           | string \| undefined  | -                 | Nom d'icône transmis à `Icon` et affiché avant le titre.                                 |
| id             | string \| undefined  | -                 | Identifiant de base. S'il est absent, un identifiant est généré pour les relations ARIA. |
| isCompact      | boolean              | false             | Réduit l'espacement du composant.                                                        |
| isOpen         | boolean \| undefined | -                 | Valeur initiale et valeur synchronisée lorsque cet input change.                         |
| size           | small \| large       | "small"           | Taille de la typographie du titre et de la ligne de résumé.                              |
| title          | string \| undefined  | -                 | Texte affiché dans la ligne de résumé.                                                   |

| Sortie       | Charge utile | Description                                                                    |
| ------------ | ------------ | ------------------------------------------------------------------------------ |
| clicked      | MouseEvent   | Émis lors du clic sur le bouton de résumé, sauf si le composant est désactivé. |
| isOpenChange | boolean      | Émis lors du basculement avec le nouvel état ouvert.                           |

Le contenu du panneau est projeté via `<ng-content>`.

## Usage

Importez `AccordionComponent` et placez le contenu du panneau entre les balises. Chaque instance gère sa propre interaction d'expansion/réduction. Empilez plusieurs accordéons pour constituer une liste de sections.

```typescript
import { Component } from "@angular/core";
import { AccordionComponent } from "@design-system-rte/angular";

@Component({
  imports: [AccordionComponent],
  template: `
    <rte-accordion title="Accordion title" icon="power-wind">
      <p>First panel content</p>
    </rte-accordion>
    <rte-accordion title="Accordion title" icon="power-wind">
      <p>Second panel content</p>
    </rte-accordion>
  `,
})
export class ExampleComponent {}
```

Liez `[isOpen]` et gérez `(isOpenChange)` dans le composant parent lorsque vous devez contrôler quelle section est ouverte (par exemple un groupe d'accordéons exclusif).

#### Compact

```html
<rte-accordion title="Accordion title" icon="power-wind" [isCompact]="true">
  <p>Content</p>
</rte-accordion>
```

Réduisez l'espacement du composant avec `isCompact`.

#### Disabled

```html
<rte-accordion title="Accordion title" icon="power-wind" [disabled]="true">
  <p>Content</p>
</rte-accordion>
```

Empêchez le basculement et appliquez le style désactivé avec `disabled`.

#### Exclusive

```typescript
import { Component, signal } from "@angular/core";
import { AccordionComponent } from "@design-system-rte/angular";

@Component({
  imports: [AccordionComponent],
  template: `
    <rte-accordion
      title="Accordion title"
      icon="power-wind"
      [isOpen]="openIndex() === 0"
      (isOpenChange)="onFirstOpenChange($event)"
    >
      <p>First panel</p>
    </rte-accordion>
    <rte-accordion
      title="Accordion title"
      icon="power-wind"
      [isOpen]="openIndex() === 1"
      (isOpenChange)="onSecondOpenChange($event)"
    >
      <p>Second panel</p>
    </rte-accordion>
  `,
})
export class ExclusiveAccordionComponent {
  protected readonly openIndex = signal<number | null>(null);

  protected onFirstOpenChange(isOpen: boolean): void {
    this.openIndex.set(isOpen ? 0 : null);
  }

  protected onSecondOpenChange(isOpen: boolean): void {
    this.openIndex.set(isOpen ? 1 : null);
  }
}
```

Coordonnez l'état ouvert dans le composant parent pour qu'une seule section soit ouverte à la fois.
