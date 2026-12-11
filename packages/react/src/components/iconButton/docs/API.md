| Nom            | Type                                                                                      | Valeur par défaut | Déprécié | Description                                                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------- | ----------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| appearance     | "brand" \| "neutral"                                                                      | "brand"           | —        | Apparence du bouton : `brand` ou `neutral`. |
| hierarchy      | "primary" \| "secondary" \| "text" \| "transparent"                                       | -                 | —        | Hiérarchie visuelle du bouton. Défaut effectif : `primary`.                                                          |
| isCritical     | boolean                                                                                   | -                 | —        | Style critique/destructeur (`brand` + `primary`).                                                             |
| isReversed     | boolean                                                                                   | -                 | —        | Couleurs inversées (`brand` + `transparent`).                                                                 |
| iconAppearance | "filled" \| "outlined"                                                                    | -                 | —        | Style du glyphe (Figma `iconAppearance`). Défaut effectif : `outlined`.                                                                     |
| name           | RegularIconIdKey \| TogglableIconIdKey                                                    | —                 | —        | Nom de l’icône à afficher.                                                                                                                  |
| size           | "s" \| "m" \| "l"                                                                         | "m"               | —        | Taille du bouton.                                                                                                                           |
| compactSpacing | boolean                                                                                   | false             | —        | Espacement compact (Figma `isCompact`).                                                                                                     |
| disabled       | boolean                                                                                   | false             | —        | Désactive le bouton.                                                                                                                        |
| type           | "button" \| "submit" \| "reset"                                                           | "button"          | —        | Type natif du bouton HTML.                                                                                                                  |
| badgeContent   | "number" \| "icon" \| "empty"                                                             | -                 | —        | Type de contenu du badge.                                                                                                                   |
| badgeCount     | number                                                                                    | -                 | —        | Nombre affiché dans le badge lorsque `badgeContent` vaut `"number"` et que le nombre est positif.                                           |
| badgeIcon      | string                                                                                    | -                 | —        | Icône du badge.                                                                                                                             |
| badgeType      | "brand" \| "neutral" \| "indicator"                                                       | -                 | —        | Type visuel du badge.                                                                                                                       |
| onClick        | (e: React.MouseEvent\<HTMLButtonElement\>) => void                                        | -                 | —        | Callback au clic.                                                                                                                           |

Le composant hérite des propriétés HTML standard pour les boutons.

Sans props de style explicites, le rendu par défaut est : bouton `brand` + `primary`, glyphe `outlined`.

L’Icon Button n’expose pas `hierarchy="outlined"`. Le neutral à bordure correspond à `appearance="neutral"` + `hierarchy="secondary"`.

### Migration depuis `variant` (supprimé en v3.0.0)

| `variant` supprimé | Utiliser à la place |
| ------------------ | ------------------- |
| `primary` | `appearance="brand"` + `hierarchy="primary"` |
| `secondary` | `appearance="brand"` + `hierarchy="secondary"` |
| `text` | `appearance="brand"` + `hierarchy="text"` |
| `transparent` | `appearance="brand"` + `hierarchy="transparent"` |
| `danger` | `appearance="brand"` + `hierarchy="primary"` + `isCritical` |
| `reverse` | `appearance="brand"` + `hierarchy="transparent"` + `isReversed` |
| `neutral` | `appearance="neutral"` + `hierarchy="transparent"` |

### Migration depuis `appearance` (alias icône, supprimé en v3.0.0)

| `appearance` supprimé | Utiliser à la place |
| --------------------- | ------------------- |
| `"outlined"` | `iconAppearance="outlined"` |
| `"filled"` | `iconAppearance="filled"` |

Ces valeurs n’affectent que le glyphe, pas l’apparence du bouton.
