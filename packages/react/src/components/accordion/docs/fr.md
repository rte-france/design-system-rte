# Accordion

## Overview

```tsx
import { Accordion } from "@design-system-rte/react";

const App = () => (
  <Accordion title="Accordion title">
    <p>Contenu du panneau</p>
  </Accordion>
);
```

## API

Le composant `Accordion` constitue l'API publique. Passez la configuration via les props et placez le contenu du panneau dans `children`.

| Nom            | Type                                                   | Valeur par défaut      | Description                                                                   |
| -------------- | ------------------------------------------------------ | ---------------------- | ----------------------------------------------------------------------------- |
| alignement     | left \| right                                          | -                      | Prop dépréciée. Utiliser `alignment`.                                         |
| alignment      | left \| right                                          | "right"                | Position du chevron. Cette prop est prioritaire sur `alignement` lorsqu'elle est renseignée. |
| appearance     | brand \| neutral                                       | "brand"                | Variante visuelle de la ligne de résumé.                                      |
| children       | React.ReactNode \| React.ReactNode[]                   | -                      | Contenu affiché dans le panneau lorsqu'il est ouvert.                         |
| className      | string                                                 | -                      | Classe CSS additionnelle appliquée au bouton de résumé.                       |
| compactSpacing | boolean                                                | false                  | Prop dépréciée. Utiliser `isCompact`. L'espacement est réduit si l'une des deux vaut `true`. |
| disabled       | boolean                                                | false                  | Désactive le bouton et empêche le basculement.                                |
| icon           | string                                                 | -                      | Nom d'icône transmis à `Icon` et affiché avant le titre.                      |
| id             | string                                                 | généré automatiquement | Identifiant de base des relations `aria-controls` et `aria-labelledby`.       |
| isCompact      | boolean                                                | false                  | Réduit l'espacement du composant.                                             |
| isOpen         | boolean                                                | -                      | Valeur initiale et valeur synchronisée lorsque cette prop change.             |
| onClick        | (event: React.MouseEvent\<HTMLButtonElement\>) => void | -                      | Callback du bouton de résumé, appelé après la demande de basculement interne. |
| size           | s \| l \| small \| large                               | "s"                    | Typographie du titre et hauteur de la ligne de résumé. Utiliser `s` et `l` à la place de `small` et `large`, respectivement. |
| title          | string                                                 | -                      | Texte obligatoire affiché dans la ligne de résumé.                            |

Le résumé est un élément `<button>`. Les attributs HTML standard du bouton (sauf `title`) peuvent être passés et sont appliqués sur le bouton de résumé.

## Usage

Importez `Accordion` et placez le contenu du panneau en tant qu'enfants. Chaque instance gère sa propre interaction d'expansion/réduction. Empilez plusieurs accordéons pour constituer une liste de sections.

```tsx
import { Accordion } from "@design-system-rte/react";

function Example() {
  return (
    <>
      <Accordion title="Accordion title" icon="power-wind">
        <p>First panel content</p>
      </Accordion>
      <Accordion title="Accordion title" icon="power-wind">
        <p>Second panel content</p>
      </Accordion>
    </>
  );
}
```

Passez `isOpen` et gérez `onClick` dans le composant parent lorsque vous devez contrôler quelle section est ouverte (par exemple un groupe d'accordéons exclusif).

#### Compact

```tsx
<Accordion title="Accordion title" icon="power-wind" isCompact>
  <p>Content</p>
</Accordion>
```

#### Disabled

```tsx
<Accordion title="Accordion title" icon="power-wind" disabled>
  <p>Content</p>
</Accordion>
```

Empêchez le basculement et appliquez le style désactivé avec `disabled`.

#### Exclusive

```tsx
import { useState } from "react";
import { Accordion } from "@design-system-rte/react";

function ExclusiveAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <Accordion
        title="Accordion title"
        icon="power-wind"
        isOpen={openIndex === 0}
        onClick={() => setOpenIndex((prev) => (prev === 0 ? null : 0))}
      >
        <p>First panel</p>
      </Accordion>
      <Accordion
        title="Accordion title"
        icon="power-wind"
        isOpen={openIndex === 1}
        onClick={() => setOpenIndex((prev) => (prev === 1 ? null : 1))}
      >
        <p>Second panel</p>
      </Accordion>
    </>
  );
}
```

Coordonnez l'état ouvert dans le composant parent pour qu'une seule section soit ouverte à la fois.
