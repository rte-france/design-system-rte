# Checkbox

## Overview

```tsx
<Checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
/>
```

## API

Le composant `Checkbox` constitue l'API publique. Il rend un input checkbox natif stylisé avec un libellé associé, une description optionnelle et un message d'erreur optionnel.

| Nom | Type | Valeur par défaut | Description |
|-----|------|-------------------|-------------|
| id | string | — (requis) | Identifiant unique lié au libellé et à l'input natif. |
| labelText | string | `""` | Texte du libellé visible affiché à côté de la checkbox. Omettre la valeur ou passer une chaîne vide pour masquer le libellé. |
| descriptionText | string | `""` | Texte secondaire affiché sous le libellé lorsqu'il est non vide. |
| isError | boolean | `false` | Applique le style d'erreur à la checkbox et au libellé. |
| isDisabled | boolean | `false` | Désactive les interactions et applique le style disabled. |
| errorText | string | `""` | Texte d'erreur affiché sous la description lorsque `isError` est `true` et non vide. |
| isReadOnly | boolean | `false` | Affiche l'état courant sans permettre de modification. |
| indeterminate | boolean | `undefined` | Applique l'état visuel indéterminé sur l'input natif. |

Migration — ces props ont été supprimées en v3.0.0 :

| Prop supprimée | Remplacer par |
|----------|------|
| label | `labelText` |
| showLabel | `labelText` (non vide affiche le libellé) |
| description | `descriptionText` |
| disabled | `isDisabled` |
| error | `isError` |
| errorMessage | `errorText` |
| readOnly | `isReadOnly` |

Le composant accepte également les attributs natifs standard d'un input checkbox issus de `React.InputHTMLAttributes<HTMLInputElement>` (sauf `id`, `disabled` et `readOnly`), transmis à l'élément `<input type="checkbox">` sous-jacent.

## Usage

Importez `Checkbox` depuis la librairie du design system et rendez-le avec un `id` unique et un `labelText`. Les attributs natifs standard (comme `checked`, `onChange` ou `aria-label`) sont transmis à l'input sous-jacent. Utilisez `isDisabled` et `isReadOnly` pour l'état du composant plutôt que les noms d'attributs natifs `disabled` et `readOnly`.

```tsx
import { useState } from "react";
import { Checkbox } from "@design-system-rte/react";

function Preferences() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <Checkbox
      id="my-checkbox"
      labelText="Label"
      descriptionText="Description"
      checked={isChecked}
      onChange={(event) => setIsChecked(event.target.checked)}
    />
  );
}
```

Pour plusieurs options liées, préférez `CheckboxGroup` plutôt que de composer manuellement plusieurs checkboxes autonomes.

#### Indeterminate

```tsx
<Checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
  indeterminate
/>
```

Utilisez `indeterminate` pour refléter un groupe ou un nœud d'arborescence partiellement sélectionné.

#### Error

```tsx
<Checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
  isError
  errorText="Error message"
/>
```

Définissez `isError` et un `errorText` non vide pour afficher un retour de validation. Le style d'erreur seul est disponible avec `isError` et un `errorText` vide.

## Limitations

### État indéterminé

L'état indéterminé est contrôlé programmatiquement via la prop `indeterminate`, appliquée à l'input natif dans un `useEffect`. Il ne représente pas une troisième valeur soumise — l'input natif se résout toujours en coché ou non coché après une interaction utilisateur.

### Mode lecture seule

En mode lecture seule, les pressions sur la touche Espace sont empêchées de basculer l'état. L'input natif reçoit également `pointer-events: none`, seule la case reçoit le focus — pas le libellé, la description ni le message d'erreur.

### Usage contrôlé et non contrôlé

Utilisez `checked` avec `onChange` en mode contrôlé, ou `defaultChecked` en mode non contrôlé. Ne combinez pas les deux approches sur la même instance.