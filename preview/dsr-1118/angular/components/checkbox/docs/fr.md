# Checkbox

## Overview

```html
<rte-checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
/>
```

## API

Le composant `rte-checkbox` constitue l'API publique. Importez `CheckboxComponent` dans le tableau `imports` du composant consommateur et liez les inputs sur l'élément.

| Nom | Type | Valeur par défaut | Description |
|-----|------|-------------------|-------------|
| id | string | — (requis) | Identifiant unique lié au libellé et à l'input natif. |
| labelText | string | `""` | Texte du libellé visible affiché à côté de la checkbox. Omettre la valeur ou passer une chaîne vide pour masquer le libellé. |
| value | string | `""` | Valeur soumise avec l'input checkbox natif. |
| indeterminate | boolean | `false` | Applique l'état visuel indéterminé sur l'input natif. |
| descriptionText | string | `""` | Texte secondaire affiché sous le libellé lorsqu'il est non vide. |
| isDisabled | boolean | `false` | Désactive les interactions et applique le style disabled. |
| isError | boolean | `false` | Applique le style d'erreur à la checkbox et au libellé. |
| errorText | string | `""` | Texte d'erreur affiché sous la description lorsque `isError` est `true` et non vide. |
| isReadOnly | boolean | `false` | Affiche l'état courant sans permettre de modification. |
| checked | boolean | `false` | État coché de la checkbox. À utiliser avec `(checkedChange)` en mode contrôlé. |
| tabindex | string \| number | `undefined` | Surcharge de l'ordre de tabulation passée à l'input natif. |
| ariaLabel | string | `undefined` | Nom accessible appliqué en `aria-label` lorsque le libellé visible est masqué. |

| Alias déprécié | Remplacer par |
|----------|------|
| label | `labelText` |
| showLabel | `labelText` (non vide affiche le libellé) |
| description | `descriptionText` |
| disabled | `isDisabled` |
| error | `isError` |
| errorMessage | `errorText` |
| readOnly | `isReadOnly` |

| Output | Type | Description |
|--------|------|-------------|
| checkedChange | boolean | Émis lorsque l'utilisateur bascule l'état coché. |

## Usage

Importez `CheckboxComponent` depuis la librairie du design system et ajoutez-le au tableau `imports` du composant standalone consommateur. Utilisez `<rte-checkbox>` dans le template avec un `id` unique et un `labelText`.

```typescript
import { Component } from "@angular/core";
import { CheckboxComponent } from "@design-system-rte/angular";

@Component({
  selector: "app-preferences",
  imports: [CheckboxComponent],
  template: `
    <rte-checkbox
      id="my-checkbox"
      labelText="Label"
      descriptionText="Description"
      [checked]="isChecked"
      (checkedChange)="isChecked = $event"
    />
  `,
})
export class PreferencesComponent {
  isChecked = false;
}
```

Pour plusieurs options liées, préférez `rte-checkbox-group` plutôt que de composer manuellement plusieurs checkboxes autonomes.

#### Indeterminate

```html
<rte-checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
  [indeterminate]="true"
/>
```

Utilisez `indeterminate` pour refléter un groupe ou un nœud d'arborescence partiellement sélectionné.

#### Error

```html
<rte-checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
  [isError]="true"
  errorText="Error message"
/>
```

Définissez `isError` et un `errorText` non vide pour afficher un retour de validation. Le style d'erreur seul est disponible avec `isError` et un `errorText` vide.

## Limitations

### État indéterminé

L'état indéterminé est contrôlé programmatiquement via l'input `indeterminate`. Il ne représente pas une troisième valeur soumise — l'input natif se résout toujours en coché ou non coché après une interaction utilisateur.

### Mode lecture seule

En mode lecture seule, les interactions clic et touche Espace ne modifient pas l'état coché. L'input natif reçoit également `pointer-events: none`, seule la case reçoit le focus — pas le libellé, la description ni le message d'erreur.

### État contrôlé

Liez `checked` et écoutez `(checkedChange)` pour synchroniser l'état parent. Le composant reflète l'input `checked` via un signal interne ; mettez à jour la propriété liée dans le parent lors du traitement de `checkedChange`.