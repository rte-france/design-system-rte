# Icon Button Group

## Overview

```html
<rte-icon-button-group
  [iconButtons]="iconButtons"
  selectionMode="single"
  selectedId="visibility-show"
  ariaLabel="Icon selection"
/>
```

## API

`IconButtonGroupComponent` (`<rte-icon-button-group>`) constitue l'API publique. Passez les boutons via `iconButtons`, définissez la règle de sélection avec `selectionMode` et écoutez `(selectionChange)` pour réagir à la sélection de l'utilisateur.

| Nom | Type | Valeur par défaut | Description |
|-----|------|-------------------|-------------|
| iconButtons | `IconButtonItem[]` | — (requis) | Boutons affichés dans le groupe. Doit contenir au moins 2 éléments. |
| selectionMode | `"single" \| "single-strict" \| "multiple"` | — (requis) | `"single"` autorise zéro ou un bouton sélectionné ; `"single-strict"` en garde toujours un sélectionné ; `"multiple"` en autorise un nombre quelconque. |
| selectedId | `string \| null` | — | Identifiant du bouton sélectionné en modes `"single"` et `"single-strict"`. Chaque nouvelle valeur remplace la sélection en cours. |
| defaultSelectedId | `string \| null` | — | Identifiant du bouton sélectionné initialement en modes `"single"` et `"single-strict"`. Les modifications ultérieures ne mettent pas à jour la sélection. |
| selectedIds | `readonly string[]` | — | Identifiants des boutons sélectionnés en mode `"multiple"`. Chaque nouvelle valeur remplace la sélection en cours. |
| defaultSelectedIds | `readonly string[]` | — | Identifiants des boutons sélectionnés initialement en mode `"multiple"`. Les modifications ultérieures ne mettent pas à jour la sélection. |
| appearance | `"brand" \| "neutral"` | `"brand"` | Variante visuelle du groupe. |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Sens de disposition des boutons. |
| tooltipPosition | `"auto" \| "top" \| "bottom" \| "left" \| "right"` | `"top"` | Position des tooltips des boutons. En orientation verticale, `"auto"` les place à gauche. |
| isCompact | `boolean` | `false` | Réduit la taille des boutons. |
| isDisabled | `boolean` | `false` | Désactive tous les boutons du groupe, y compris ceux définis avec `isDisabled: false`. |
| ariaLabel | `string` | — | Nom accessible du groupe. Lorsqu'il est absent ou vide, le groupe s'affiche quand même, avec un avertissement dans la console. |

| Output | Type | Description |
|--------|------|-------------|
| selectionChange | `string \| string[] \| null` | Émis lorsque l'utilisateur modifie la sélection. La valeur est un identifiant ou `null` en modes `"single"` et `"single-strict"`, et un tableau d'identifiants, dans l'ordre des boutons, en mode `"multiple"`. |

Chaque entrée de `iconButtons` accepte les champs suivants :

| Nom | Type | Valeur par défaut | Description |
|-----|------|-------------------|-------------|
| id | `string` | Valeur de `name` | Identifiant unique du bouton. À définir lorsque plusieurs boutons utilisent la même icône, ou pour changer l'icône sans perdre la sélection. |
| name | `string` | — (requis) | Nom de l'icône (`RegularIconIdKey` ou `TogglableIconIdKey`). |
| label | `string` | — (requis) | Nom accessible du bouton, également affiché dans son tooltip. |
| isDisabled | `boolean` | `false` | Désactive uniquement ce bouton. Les autres boutons restent utilisables. |

## Usage

Importez `IconButtonGroupComponent` et passez les boutons via `iconButtons`. Fournissez `ariaLabel` pour nommer le groupe auprès des technologies d'assistance.

```typescript
import { Component } from "@angular/core";
import { IconButtonGroupComponent } from "@design-system-rte/angular";
import { IconButtonItem } from "@design-system-rte/core";

@Component({
  selector: "app-example",
  imports: [IconButtonGroupComponent],
  template: `
    <rte-icon-button-group
      [iconButtons]="iconButtons"
      selectionMode="single"
      selectedId="visibility-show"
      ariaLabel="Icon selection"
      (selectionChange)="onSelectionChange($event)"
    />
  `,
})
export class ExampleComponent {
  iconButtons: IconButtonItem[] = [
    { name: "visibility-show", label: "Read only" },
    { name: "edit", label: "Edit" },
  ];

  onSelectionChange(selection: string | string[] | null): void {
    console.log("Selection changed", selection);
  }
}
```

Le mode de sélection détermine l'effet d'une action sur un bouton déjà sélectionné :

| Mode | Sélection autorisée | Action sur un bouton sélectionné |
|------|---------------------|----------------------------------|
| `"single"` | Zéro ou un bouton | Désélectionne le bouton. |
| `"single-strict"` | Exactement un bouton | Conserve la sélection. `selectionChange` n'est pas émis. |
| `"multiple"` | Zéro à tous les boutons | Désélectionne uniquement ce bouton. |

#### Sélection unique obligatoire

```html
<rte-icon-button-group
  [iconButtons]="[
    { name: 'format-align-left', label: 'Align Left' },
    { name: 'format-align-center', label: 'Align Center' },
    { name: 'format-align-right', label: 'Align Right' },
    { name: 'format-align-justify', label: 'Align Justify' }
  ]"
  selectionMode="single-strict"
  selectedId="format-align-left"
  ariaLabel="Text alignment"
/>
```

Utilisez `selectionMode="single-strict"` lorsqu'un bouton doit toujours rester sélectionné.

(`"single" | "single-strict" | "multiple"`)

#### Sélection multiple

```html
<rte-icon-button-group
  [iconButtons]="[
    { name: 'mic', label: 'Microphone' },
    { name: 'volume-up', label: 'Volume' },
    { name: 'video-camera', label: 'Video Camera' }
  ]"
  selectionMode="multiple"
  [selectedIds]="['mic']"
  ariaLabel="Active devices"
/>
```

Utilisez `selectionMode="multiple"` avec `selectedIds` pour permettre la sélection de plusieurs boutons.

#### Orientation verticale

```html
<rte-icon-button-group
  [iconButtons]="iconButtons"
  selectionMode="single"
  selectedId="visibility-show"
  orientation="vertical"
  tooltipPosition="left"
  ariaLabel="Icon selection"
/>
```

Empilez les boutons avec `orientation="vertical"`. Placez les tooltips sur le côté pour qu'ils ne masquent pas les autres boutons.

(`"horizontal" | "vertical"`)

#### Apparence neutre

```html
<rte-icon-button-group
  [iconButtons]="iconButtons"
  selectionMode="single"
  selectedId="visibility-show"
  appearance="neutral"
  ariaLabel="Icon selection"
/>
```

Basculez entre les styles brand et neutral avec `appearance`.

(`"brand" | "neutral"`)

#### Format compact

```html
<rte-icon-button-group
  [iconButtons]="iconButtons"
  selectionMode="single"
  selectedId="visibility-show"
  [isCompact]="true"
  ariaLabel="Icon selection"
/>
```

Utilisez `isCompact` pour une mise en page plus dense dans les barres d'outils ou les conteneurs restreints.

## Limitations

### Nombre de boutons et identifiants

`iconButtons` doit contenir au moins **2** boutons, chacun avec un identifiant unique et non vide (`id`, ou `name` lorsque `id` est omis). Sinon, le composant affiche un avertissement dans la console et ne s'affiche pas.

### Validité de la sélection

Le composant affiche un avertissement dans la console et n'est pas rendu lorsque la sélection est invalide :

- Un identifiant ne correspond à aucun bouton.
- `selectedIds` ou `defaultSelectedIds` contient plusieurs fois le même identifiant.
- Aucun bouton n'est sélectionné en mode `"single-strict"`. Renseignez `selectedId` ou `defaultSelectedId`.

### Sélection initiale

Utilisez `defaultSelectedId` ou `defaultSelectedIds` pour définir uniquement la sélection initiale. Lorsque `selectedId` ou `selectedIds` est aussi renseigné, sa valeur est prioritaire sur la valeur par défaut.

### Mise à jour de la sélection par le parent

Le groupe se met à jour dès que l'utilisateur active un bouton, même si le parent ne met pas à jour `selectedId` ou `selectedIds`. Une nouvelle valeur de `selectedId` ou `selectedIds` remplace la sélection en cours, mais transmettre de nouveau la même valeur n'a aucun effet. Mettez à jour la valeur liée dans `(selectionChange)` pour garder les deux synchronisées.

`selectionChange` n'est émis qu'après une action de l'utilisateur.

### Modification des boutons ou du mode de sélection

Lorsque `iconButtons` change, les boutons restants conservent leur sélection, même si leur ordre change. Si vous retirez un bouton sélectionné, mettez à jour `selectedId` ou `selectedIds` en même temps. Sinon, la sélection devient invalide et le groupe n'est pas rendu. Si vous utilisez uniquement les valeurs par défaut, ne retirez pas un bouton sélectionné.

Lorsque `selectionMode` change, la sélection est réinitialisée à la valeur actuelle de `selectedId` ou `selectedIds`, ou à la valeur par défaut si aucune n'est renseignée.

### Type de la sélection émise

`selectionChange` a le même type dans tous les modes de sélection. Vérifiez si la valeur émise est un tableau avant de l'affecter à une propriété de type `string` ou `string[]`.

### Navigation au clavier

Chaque bouton non désactivé est atteint séparément avec la touche Tab. Les flèches du clavier ne déplacent pas le focus entre les boutons.
