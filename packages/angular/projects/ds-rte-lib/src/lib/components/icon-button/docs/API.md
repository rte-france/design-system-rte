| Nom             | Type                                                                                      | Valeur par défaut | Déprécié | Description                                                                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------- | ----------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| appearance      | "brand" \| "neutral"                                                                      | "brand"           | —        | Apparence du bouton : `brand` ou `neutral`. |
| hierarchy       | "primary" \| "secondary" \| "text" \| "transparent"                                       | -                 | —        | Hiérarchie visuelle du bouton. Défaut effectif : `primary`.                                                          |
| isCritical      | boolean                                                                                   | -                 | —        | Style critique/destructeur (`brand` + `primary`).                                                             |
| isReversed      | boolean                                                                                   | -                 | —        | Couleurs inversées (`brand` + `transparent`).                                                                 |
| iconAppearance  | "filled" \| "outlined"                                                                    | -                 | —        | Style du glyphe (icônes togglables ; Figma `iconAppearance`). Défaut effectif : `outlined`.                                                 |
| name            | RegularIconIdKey \| TogglableIconIdKey                                                    | —                 | —        | Nom de l’icône à afficher.                                                                                                                  |
| size            | "s" \| "m" \| "l"                                                                         | "m"               | —        | Taille du bouton.                                                                                                                           |
| compactSpacing  | boolean                                                                                   | false             | —        | Espacement compact (Figma `isCompact`).                                                                                                     |
| disabled        | boolean                                                                                   | false             | —        | Désactive le bouton.                                                                                                                        |
| type            | "button" \| "submit" \| "reset"                                                           | "button"          | —        | Type natif du bouton HTML.                                                                                                                  |
| badgeContent    | "number" \| "icon" \| "empty"                                                             | -                 | —        | Type de contenu du badge.                                                                                                                   |
| badgeCount      | number                                                                                    | -                 | —        | Nombre affiché dans le badge lorsque `badgeContent` vaut `"number"` et que le nombre est positif.                                           |
| badgeIcon       | RegularIconIdKey \| TogglableIconIdKey                                                    | "settings"        | —        | Icône du badge.                                                                                                                             |
| badgeType       | "brand" \| "neutral" \| "indicator"                                                       | -                 | —        | Type visuel du badge.                                                                                                                       |
| ariaDescribedBy | string \| undefined                                                                       | -                 | —        | Valeur de l’attribut ARIA `aria-describedby`.                                                                                               |
| ariaExpanded    | boolean \| undefined                                                                      | -                 | —        | Valeur de l’attribut ARIA `aria-expanded`.                                                                                                  |
| ariaHaspopup    | string \| undefined                                                                       | -                 | —        | Valeur de l’attribut ARIA `aria-haspopup`.                                                                                                  |
| ariaLabel       | string \| undefined                                                                       | -                 | —        | Libellé accessible du bouton.                                                                                                               |
| ariaLabelledBy  | string \| undefined                                                                       | -                 | —        | Référence vers l’élément fournissant le libellé accessible.                                                                                 |
| tabIndex        | number \| undefined                                                                       | -                 | —        | Valeur de l’attribut `tabindex`.                                                                                                            |
| clickEvent      | output\<MouseEvent \| KeyboardEvent\>                                                     | -                 | —        | Émis au clic ou à l’activation clavier.                                                                                                     |

Sans props de style explicites, le rendu par défaut est : bouton `brand` + `primary`, glyphe `outlined`.

L’Icon Button n’expose pas `hierarchy="outlined"`. Le neutral à bordure correspond à `appearance="neutral"` + `hierarchy="secondary"`.

### Migration depuis `variant` (supprimé en v5.0.0)

| `variant` supprimé | Utiliser à la place |
| ------------------ | ------------------- |
| `primary` | `appearance="brand"` + `hierarchy="primary"` |
| `secondary` | `appearance="brand"` + `hierarchy="secondary"` |
| `text` | `appearance="brand"` + `hierarchy="text"` |
| `transparent` | `appearance="brand"` + `hierarchy="transparent"` |
| `danger` | `appearance="brand"` + `hierarchy="primary"` + `[isCritical]="true"` |
| `reverse` | `appearance="brand"` + `hierarchy="transparent"` + `[isReversed]="true"` |
| `neutral` | `appearance="neutral"` + `hierarchy="transparent"` |

### Migration depuis `appearance` (alias icône, supprimé en v5.0.0)

Ces valeurs n’affectent que le **glyphe**, pas l’apparence du bouton.

| `appearance` supprimé | Utiliser à la place |
| --------------------- | ------------------- |
| `"outlined"` | `iconAppearance="outlined"` |
| `"filled"` | `iconAppearance="filled"` |
