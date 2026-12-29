# DatePicker

## Overview

```tsx
import { DatePicker } from "@design-system-rte/react";

<DatePicker id="default-datepicker" label="Date" value={null} onChange={() => {}} />;
```

## API

Le composant `DatePicker` constitue l'API publique. Contrôlez la date sélectionnée via `value` / `defaultValue` et `onChange`, et configurez le champ, les contraintes et les actions du calendrier via les props.

| Nom                    | Type                                                    | Valeur par défaut | Description                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| calendarType | "date" \| "year" | "date" | En mode `"year"`, accepte les années entières de 1 à 275760. La saisie se valide à la sortie du champ ou avec Entrée. `onChange` reçoit le 1er janvier à minuit, heure locale, ou `null` si la saisie est invalide ou désactivée. |
| `id`                   | `string`                                                | — (requis)        | Identifiant unique de l'élément input.                                                                                                                                                      |
| `label`                | `string`                                                | — (requis)        | Texte du libellé visible.                                                                                                                                                                   |
| `required`             | `boolean`                                               | `false`           | Marque le champ comme requis sur le libellé.                                                                                                                                                |
| `showLabelRequirement` | `boolean`                                               | `false`           | Affiche l'indicateur de champ requis lorsque `required` est `true`.                                                                                                                         |
| `width`                | `string` \| `number`                                    | `"248px"`         | Largeur du conteneur du picker.                                                                                                                                                             |
| isCompact              | boolean                                                 | false             | Active l'espacement compact du champ de date. |
| placeholder            | string                                                  | "jj / mm / aaaa"   | Texte affiché tant que le champ est vide, y compris au focus. Masqué lorsque le champ est désactivé ou en lecture seule. Ne modifie pas le format de saisie. |
| showResetIcon          | boolean                                                 | false             | Affiche un bouton de réinitialisation dans le champ renseigné et modifiable. Il efface la date et appelle `onChange(null)`. |
| `value`                | `Date` \| `null`                                        | —                 | Date sélectionnée en mode contrôlé. Omettez pour un mode non contrôlé avec `defaultValue`.                                                                                                  |
| `defaultValue`         | `Date` \| `null`                                        | —                 | Date initiale en mode non contrôlé.                                                                                                                                                         |
| `onChange`             | `(newDate: Date \| null) => void`                       | —                 | Appelé lorsque la date validée change.                                                                                                                                                      |
| `disabled`             | `boolean`                                               | `false`           | Désactive le champ et empêche l'ouverture du calendrier.                                                                                                                                    |
| `readonly`             | `boolean`                                               | `false`           | Empêche la modification de la valeur et l'ouverture du calendrier.                                                                                                                          |
| `isError`              | `boolean`                                               | —                 | Applique l'état visuel d'erreur au champ.                                                                                                                                                   |
| `errorMessage`         | `string`                                                | —                 | Message d'erreur affiché comme texte d'aide lorsque `isError` est `true`. Il est prioritaire sur `assistiveTextLabel`.                                                                      |
| `assistiveTextLabel`   | `string`                                                | —                 | Texte d'aide sous le champ. Masqué pendant que le calendrier est ouvert.                                                                                                                    |
| `assistiveAppearance`  | `"description"` \| `"error"` \| `"success"` \| `"link"` | `"description"`   | Style du texte d'aide. Remplacé par `"error"` lorsque `isError` est `true`.                                                                                                                 |
| `showAssistiveIcon`    | `boolean`                                               | `false`           | Affiche une icône à côté du texte d'aide.                                                                                                                                                   |
| `assistiveTextLink`    | `string`                                                | —                 | URL optionnelle pour le texte d'aide avec l'apparence `"link"`.                                                                                                                             |
| `minDate`              | `Date`                                                  | —                 | Date sélectionnable la plus ancienne.                                                                                                                                                       |
| `maxDate`              | `Date`                                                  | —                 | Date sélectionnable la plus récente.                                                                                                                                                        |
| `disabledDates`        | `Date[]`                                                | —                 | Dates individuelles non sélectionnables.                                                                                                                                                    |
| `hasActions`           | `boolean`                                               | `true`            | Lorsque `true`, le calendrier affiche Annuler et Confirmer. La sélection reste en attente jusqu'à Confirmer. Lorsque `false`, la sélection d'un jour valide immédiatement et ferme le menu. |
| cancelText             | string                                                  | "Annuler"         | Libellé du bouton d’annulation lorsque `hasActions` vaut `true`. Exemple : `cancelText="Revenir"`. |
| confirmText            | string                                                  | "Confirmer"       | Libellé du bouton de confirmation lorsque `hasActions` vaut `true`. Exemple : `confirmText="Appliquer"`. |
| hasTodayButton         | boolean                                                 | false             | Affiche un bouton pour sélectionner la date du jour. Il est désactivé si cette date n'est pas sélectionnable.                                                                               |
| todayText              | string                                                  | "Aujourd'hui"     | Libellé du bouton de sélection de la date du jour.                                                                                                                                          |
| `onCancel`             | `() => void`                                            | —                 | Appelé lorsque l'utilisateur clique sur Annuler dans le calendrier.                                                                                                                         |
| `onValidate`           | `() => void`                                            | —                 | Appelé lorsque l'utilisateur clique sur Confirmer dans le calendrier.                                                                                                                       |

## Usage

### Sélection d'une année

```tsx
<DatePicker label="Année" calendarType="year" hasActions={false} hasTodayButton onChange={setDate} />
```

Le champ affiche `aaaa` par défaut, sauf si un `placeholder` est fourni. Le premier chiffre tapé remplace l'année affichée, les suivants s'ajoutent jusqu'au sixième. Le septième démarre une nouvelle saisie. Revenir dans le champ, cliquer dedans, appuyer sur Entrée ou utiliser les flèches haut et bas fait à nouveau remplacer toute l'année par le prochain chiffre. Retour arrière et Suppr effacent la saisie. La saisie est validée à la sortie du champ ou avec Entrée. Les zéros de tête disparaissent à la validation (`0099` devient `99`). Cliquer sur le bouton calendrier valide la saisie avant d'ouvrir le menu. Dans un formulaire contrôlé, lisez la valeur via `onChange`, appelé avant la soumission par Entrée.

Le bouton « Aujourd'hui » sélectionne l'année courante. Avec les actions, Confirmer valide la sélection et Annuler restaure la valeur précédente.

Une valeur entrante comme `new Date(2025, 5, 15)` affiche `2025` sans appeler `onChange`. `calendarType` se définit une fois : le modifier pendant que le composant est affiché n'est pas pris en charge.

Importez `DatePicker` depuis `@design-system-rte/react` et gérez la date sélectionnée dans l'état du composant. Passez `value` et `onChange` pour un usage contrôlé.

```tsx
import { useState } from "react";
import { DatePicker } from "@design-system-rte/react";

function Example() {
  const [date, setDate] = useState<Date | null>(null);

  return <DatePicker id="default-datepicker" label="Date" value={date} onChange={setDate} hasActions />;
}
```

Le calendrier est projeté dans `#overlay-root`. Vérifiez que la racine overlay est présente dans le shell applicatif.

#### Disabled

```tsx
<DatePicker id="disabled-datepicker" label="Date" value={date} onChange={setDate} disabled />
```

Désactive le champ segmenté et le déclencheur du calendrier.

#### Error

```tsx
<DatePicker id="error-datepicker" label="Date" value={date} onChange={setDate} isError />
```

Applique l'état visuel d'erreur au champ.

#### Uncontrolled default value

```tsx
<DatePicker id="uncontrolled-datepicker" label="Date" defaultValue={new Date(2026, 5, 15)} />
```

Initialise le picker avec une date sans contrôler `value` depuis l'état parent.

#### Controlled prop update

```tsx
const [date, setDate] = useState<Date | null>(new Date(2026, 5, 10));

return (
  <>
    <button type="button" onClick={() => setDate(new Date(2026, 5, 22))}>
      Set to 22/06/2026
    </button>
    <button type="button" onClick={() => setDate(null)}>
      Clear
    </button>
    <DatePicker id="controlled-datepicker" label="Date" value={date} onChange={setDate} />
  </>
);
```

La date affichée suit les mises à jour externes de `value` depuis l'état parent.

## Limitations

En mode `"year"`, le 1er janvier représente l'année sélectionnée et peut être hors des bornes `minDate` ou `maxDate`. `disabledDates` ne désactive pas l'année tant qu'au moins un jour reste sélectionnable après application de toutes les contraintes. À la validation, une saisie invalide est effacée et une année désactivée reste affichée. Dans les deux cas, la valeur validée devient `null` si elle ne l'était pas déjà. Une année reçue hors bornes reste affichée et validée tant que l'utilisateur ne la modifie pas : quitter le champ ou appuyer sur Entrée sans changer le texte n'émet rien. Le mode `"month"` n'est pas proposé.

### Format de date

L'input affiche les dates au format **JJ/MM/AAAA**. L'ordre des segments et les séparateurs sont fixes ; les noms de mois du calendrier suivent la locale du runtime mais le format saisi ne change pas.

### Sélection en attente vs validée

Lorsque `hasActions` est `true`, la sélection d'un jour met à jour une valeur en attente jusqu'au clic sur **Confirmer**. Avec `hasActions` à `false`, la sélection valide immédiatement et ferme le menu. Annuler et la fermeture de l'overlay restaurent la dernière valeur validée lorsque les actions sont activées.

### Visibilité du texte d'aide

Le texte d'aide est masqué pendant que le calendrier est ouvert (`assistiveTextLabel && !isDropdownOpen`). Ne comptez pas sur la visibilité du texte d'aide pendant l'interaction avec le calendrier.

### Portail overlay

Le menu calendrier est rendu dans `#overlay-root`. Sans la racine overlay dans le shell applicatif, le dropdown ne s'affichera pas correctement.
