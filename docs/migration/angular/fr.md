# Migration Angular 4 → 5

## Overview

La version 5 de `@design-system-rte/angular` est une version majeure. Elle apporte deux types de changements cassants :

| Changement | Impact |
|------------|--------|
| Passage à Angular 20 | Votre application doit être en Angular 20 |
| Suppression de l'API dépréciée | Les entrées marquées `@deprecated` en v4 n'existent plus |

Toutes les entrées supprimées avaient un remplaçant documenté et publié en v4. Si votre application ne génère aucun avertissement de dépréciation avec la dernière v4, la migration se limite à la mise à jour d'Angular.

**Démarche recommandée :**

1. Mettez à jour vers la dernière version 4.x et corrigez les usages dépréciés signalés par votre IDE.
2. Mettez à jour Angular vers la version 20.
3. Installez `@design-system-rte/angular` et la version de `@design-system-rte/core` associée.

## Usage

### Dépendances

| Peer dependency | v4 | v5 |
|-----------------|----|----|
| `@angular/core`, `@angular/common`, `@angular/router` | `^19.2` | `^20.3` |
| `@angular/cdk` | `^19.2` | `^20.2` |

Suivez le guide officiel [Angular update](https://angular.dev/update-guide) de la version 19 à la version 20 avant de mettre à jour le Design System.

### Button

L'entrée `rteButtonVariant` est supprimée. Utilisez les entrées de style séparées :

| `rteButtonVariant` | Remplacer par |
|--------------------|---------------|
| `primary` | `rteButtonHierarchy="primary"` |
| `secondary` | `rteButtonHierarchy="secondary"` |
| `text` | `rteButtonHierarchy="text"` |
| `transparent` | `rteButtonHierarchy="transparent"` |
| `danger` | `rteButtonHierarchy="primary"` + `[rteButtonIsCritical]="true"` |
| `reverse` | `rteButtonHierarchy="transparent"` + `[rteButtonIsReversed]="true"` |
| `neutral` | `rteButtonAppearance="neutral"` + `rteButtonHierarchy="transparent"` |

```html
<!-- v4 -->
<button rteButton rteButtonVariant="neutral">Annuler</button>

<!-- v5 -->
<button rteButton rteButtonAppearance="neutral" rteButtonHierarchy="transparent">Annuler</button>
```

L'attribut hôte `data-variant` n'est plus rendu. Si vos tests ou vos styles le ciblent, utilisez `data-appearance`, `data-hierarchy`, `data-critical` ou `data-reversed`.

### Icon Button et Icon Button Toggle

L'entrée `variant` est supprimée. La correspondance est la même que pour le Button, sans le préfixe `rteButton` :

| `variant` | Remplacer par |
|-----------|---------------|
| `primary` | `hierarchy="primary"` |
| `secondary` | `hierarchy="secondary"` |
| `text` | `hierarchy="text"` |
| `transparent` | `hierarchy="transparent"` |
| `danger` | `hierarchy="primary"` + `[isCritical]="true"` |
| `reverse` | `hierarchy="transparent"` + `[isReversed]="true"` |
| `neutral` | `appearance="neutral"` + `hierarchy="transparent"` |

`rte-icon-button-toggle` expose désormais `appearance`, `hierarchy`, `isCritical` et `isReversed`, comme `rte-icon-button`.

L'entrée `appearance` n'accepte plus `"outlined"` ni `"filled"`. Ces valeurs contrôlaient le glyphe : utilisez `iconAppearance`.

```html
<!-- v4 -->
<rte-icon-button name="settings" appearance="outlined" variant="neutral" ariaLabel="Paramètres" />

<!-- v5 -->
<rte-icon-button
  name="settings"
  iconAppearance="outlined"
  appearance="neutral"
  hierarchy="transparent"
  ariaLabel="Paramètres"
/>
```

### Checkbox

| Entrée supprimée | Remplacer par |
|------------------|---------------|
| `label` | `labelText` |
| `showLabel` | `labelText` (un libellé non vide est affiché) |
| `description` | `descriptionText` |
| `disabled` | `isDisabled` |
| `error` | `isError` |
| `errorMessage` | `errorText` |
| `readOnly` | `isReadOnly` |

`isDisabled`, `isError` et `isReadOnly` valent désormais `false` par défaut.

```html
<!-- v4 -->
<rte-checkbox id="cgu" label="J'accepte les CGU" [error]="true" errorMessage="Champ requis" />

<!-- v5 -->
<rte-checkbox id="cgu" labelText="J'accepte les CGU" [isError]="true" errorText="Champ requis" />
```

### Modal

Les templates projetés `#primaryButton` et `#secondaryButton` sont supprimés. Le pied de page se configure uniquement par entrées et sorties :

```html
<!-- v4 -->
<div rteModal #modal="rteModal" rteModalTitle="Enregistrer">
  <button rteButton rteModalTrigger>Ouvrir</button>
  <ng-template #primaryButton>
    <button rteButton (click)="save(); modal.close()">Enregistrer</button>
  </ng-template>
  <ng-template #secondaryButton>
    <button rteButton (click)="modal.close()">Annuler</button>
  </ng-template>
</div>

<!-- v5 -->
<div
  rteModal
  #modal="rteModal"
  rteModalTitle="Enregistrer"
  rteModalPrimaryActionLabel="Enregistrer"
  rteModalSecondaryActionLabel="Annuler"
  (rteModalPrimaryActionClick)="save(); modal.close()"
  (rteModalSecondaryActionClick)="modal.close()"
>
  <button rteButton rteModalTrigger>Ouvrir</button>
</div>
```

`rteModalPrimaryActionLabel` est obligatoire : sans lui, la modale ne s'ouvre pas et une erreur est journalisée.

### Navigation

| Composant | Entrée supprimée | Remplacer par |
|-----------|------------------|---------------|
| `rte-link` | `link` | `routerLink` |
| `rte-header` | `homeLink` | `homeRouterLink` (défaut : `"/"`) |

Voir la page **Navigation Angular (liens et routage)** pour le choix entre `routerLink` et `href`.

### Données de navigation (SideNav, Header, Breadcrumbs, Dropdown)

La propriété `link` des objets de données est supprimée. Elle n'est plus lue : un élément qui n'a que `link` s'affiche, mais ne navigue plus.

| Propriété v4 | Remplacer par |
|--------------|---------------|
| `link` (route interne) | `routerLink`, avec `routerLinkConfig` pour `queryParams`, `fragment`, etc. |
| `link` (URL externe ou hors routeur) | `href`, avec `externalLink: true` si le lien ouvre un autre site |

Si `href` et `routerLink` sont renseignés tous les deux, `href` est prioritaire.

#### SideNav

Concerne `items`, `footerItems` et les `items` imbriqués des menus.

```ts
// v4
const items = [
  { id: "profile", label: "Profil", icon: "user", link: "/profile" },
];

// v5
const items: NavItem[] = [
  { id: "profile", label: "Profil", icon: "user", routerLink: "/profile" },
];
```

#### Breadcrumbs

Le type `BreadcrumbItem` n'accepte plus `link` : TypeScript signale les entrées à migrer.

```ts
// v4
const items = [
  { label: "Accueil", link: "/" },
  { label: "Produits", link: "/products" },
];

// v5
const items: BreadcrumbItem[] = [
  { label: "Accueil", routerLink: "/" },
  { label: "Produits", routerLink: "/products" },
];
```

#### Header

Le type `HeaderSubHeaderConfig` exporté par `@design-system-rte/angular` type désormais `items` en `BreadcrumbItem[]` : `link` n'est plus accepté dans `subHeaderConfig.items`. Importez ce type depuis `@design-system-rte/angular` plutôt que depuis `@design-system-rte/core`.

```ts
// v4
subHeaderConfig = { items: [{ label: "Accueil", link: "/" }] };

// v5
subHeaderConfig: HeaderSubHeaderConfig = { items: [{ label: "Accueil", routerLink: "/" }] };
```

#### Dropdown

Le type `DropdownItemConfig` n'accepte plus `link` : utilisez `routerLink` ou `href`.

```ts
// v4
const items = [{ label: "Messages", leftIcon: "mail", link: "/messages" }];

// v5
const items: DropdownItemConfig[] = [{ label: "Messages", leftIcon: "mail", routerLink: "/messages" }];
```

## FAQ

Q : Ma compilation échoue avec « Can't bind to 'variant' since it isn't a known property ».

R : L'entrée `variant` (ou `rteButtonVariant`) est supprimée. Remplacez-la selon les tableaux de correspondance ci-dessus.

Q : Ma modale ne s'ouvre plus après la mise à jour.

R : Elle utilisait probablement `#primaryButton`. Remplacez les templates par `rteModalPrimaryActionLabel` et les sorties associées.

Q : Puis-je rester en Angular 19 avec la v5 ?

R : Non. La v5 nécessite Angular 20. Restez sur la dernière v4 tant que votre application n'a pas migré.

Q : Mes éléments de SideNav, Breadcrumbs, Header ou Dropdown s'affichent mais ne naviguent plus.

R : Ils utilisent encore `link`. Remplacez-le par `routerLink` (route interne) ou `href` (URL externe).
