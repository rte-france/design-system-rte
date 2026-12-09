# Migration React 2 → 3

## Overview

La version 3 de `@design-system-rte/react` est une version majeure : les props marquées `@deprecated` en v2 sont supprimées. La version de React requise ne change pas (`react >= 18`).

Toutes les props supprimées avaient un remplaçant documenté et publié en v2. Si votre application ne génère aucun avertissement de dépréciation avec la dernière v2, la migration se résume à la mise à jour des paquets.

**Démarche recommandée :**

1. Mettez à jour vers la dernière version 2.x et corrigez les usages dépréciés signalés par votre IDE.
2. Installez `@design-system-rte/react@3` et la version de `@design-system-rte/core` associée.
3. Lancez `tsc` : TypeScript signale toute prop supprimée encore utilisée.

## Usage

### Button

La prop `variant` est supprimée. Utilisez les props de style séparées :

| `variant` | Remplacer par |
|-----------|---------------|
| `primary` | `hierarchy="primary"` |
| `secondary` | `hierarchy="secondary"` |
| `text` | `hierarchy="text"` |
| `transparent` | `hierarchy="transparent"` |
| `danger` | `hierarchy="primary"` + `isCritical` |
| `reverse` | `hierarchy="transparent"` + `isReversed` |
| `neutral` | `appearance="neutral"` + `hierarchy="transparent"` |

```tsx
// v2
<Button label="Annuler" variant="neutral" />

// v3
<Button label="Annuler" appearance="neutral" hierarchy="transparent" />
```

L'attribut `data-variant` n'est plus rendu. Si vos tests ou vos styles le ciblent, utilisez `data-appearance`, `data-hierarchy`, `data-critical` ou `data-reversed`.

### IconButton et IconButtonToggle

La prop `variant` est supprimée, avec la même correspondance que pour le Button.

La prop `appearance` n'accepte plus `"outlined"` ni `"filled"`. Ces valeurs contrôlaient le glyphe : utilisez `iconAppearance`.

```tsx
// v2
<IconButton name="settings" appearance="outlined" variant="neutral" aria-label="Paramètres" />

// v3
<IconButton
  name="settings"
  iconAppearance="outlined"
  appearance="neutral"
  hierarchy="transparent"
  aria-label="Paramètres"
/>
```

### Checkbox

| Prop supprimée | Remplacer par |
|----------------|---------------|
| `label` | `labelText` |
| `showLabel` | `labelText` (un libellé non vide est affiché) |
| `description` | `descriptionText` |
| `disabled` | `isDisabled` |
| `error` | `isError` |
| `errorMessage` | `errorText` |
| `readOnly` | `isReadOnly` |

```tsx
// v2
<Checkbox id="cgu" label="J'accepte les CGU" error errorMessage="Champ requis" />

// v3
<Checkbox id="cgu" labelText="J'accepte les CGU" isError errorText="Champ requis" />
```

## Limitations

### disabled et readOnly natifs ne sont pas transmis à la Checkbox

Les attributs HTML natifs `disabled` et `readOnly` restent exclus des props de la Checkbox. Utilisez `isDisabled` et `isReadOnly` : ils appliquent à la fois le comportement et le style.

### Pas d'outil de migration automatique

Aucun codemod n'est fourni. Le compilateur TypeScript liste les props supprimées encore utilisées.

## FAQ

Q : TypeScript indique « Property 'variant' does not exist on type 'ButtonProps' ».

R : La prop `variant` est supprimée. Remplacez-la selon le tableau de correspondance ci-dessus.

Q : Mon IconButton n'affiche plus le glyphe plein.

R : `appearance="filled"` n'est plus accepté. Utilisez `iconAppearance="filled"`.

Q : Dois-je mettre à jour React ?

R : Non. La v3 requiert toujours `react >= 18`.
