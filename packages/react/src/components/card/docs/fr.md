# Card

## Overview

```tsx
<Card>
  <div style={{ padding: "16px" }}>
    <h2 style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "600" }}>Card Title</h2>
    <p style={{ margin: "0", color: "#666", lineHeight: "1.5" }}>This is a sample card with some content.</p>
  </div>
</Card>
```

## API

Le composant `Card` constitue l'API publique. Les consommateurs passent des props et rendent des enfants à l'intérieur du conteneur. Les attributs HTML standard de `div` (par exemple `aria-label`, `className`, `id`) sont transmis à l'élément racine.

| Nom         | Type                      | Valeur par défaut | Description                                                                                                                |
| ----------- | ------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `width`     | `string`                  | `480px`           | Largeur de la card (toute valeur CSS valide, par exemple `480px` ou `50%`).                                                |
| `height`    | `string`                  | `auto`            | Hauteur de la card (toute valeur CSS valide).                                                                              |
| `cardType`  | `"default" \| "outlined"` | `"default"`       | Variante visuelle. `default` utilise une ombre d'élévation ; `outlined` utilise une bordure sans ombre.                    |
| `clickable` | `boolean`                 | `false`           | Dépréciée. Utilisez `onClick` à la place.                                                                                  |
| `disabled`  | `boolean`                 | `false`           | Désactive l'interaction et applique le style désactivé uniquement si onClick est fourni.                                   |
| `onClick`   | `() => void`              | —                 | Rend la card interactive. Si `disabled` vaut `false`, un clic ou une activation avec Entrée ou Espace appelle ce callback. |
| `children`  | `ReactNode`               | —                 | Contenu rendu à l'intérieur de la card.                                                                                    |

Le composant prend en charge le forwarding de `ref` vers l'élément racine `div`.

## Usage

Importez `Card` et rendez-le avec des enfants. La card est un conteneur de mise en page sans emplacements header, body ou footer intégrés.

```tsx
import Card from "@design-system-rte/react/components/card/Card";

function Example() {
  return (
    <Card>
      <div style={{ padding: "16px" }}>
        <h2 style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "600" }}>Card Title</h2>
        <p style={{ margin: "0", color: "#666", lineHeight: "1.5" }}>This is a sample card with some content.</p>
      </div>
    </Card>
  );
}
```

Passez `onClick` lorsque l'ensemble de la card doit agir comme une cible interactive unique. Donnez-lui un nom accessible avec son contenu textuel, `aria-label` ou `aria-labelledby`. Sans `onClick`, la card reste non interactive, même si `disabled` vaut `true`.

#### Widths

```tsx
<Card width="240px">
  <div style={{ padding: "16px" }}>Extra Small — 240px</div>
</Card>

<Card width="360px">
  <div style={{ padding: "16px" }}>Small — 360px</div>
</Card>

<Card width="480px">
  <div style={{ padding: "16px" }}>Medium — 480px</div>
</Card>

<Card width="600px">
  <div style={{ padding: "16px" }}>Large — 600px</div>
</Card>

<Card width="720px">
  <div style={{ padding: "16px" }}>Extra Large — 720px</div>
</Card>
```

Remplacez la largeur par défaut de `480px` par toute longueur ou pourcentage CSS.

#### Card types

(`"default" | "outlined"`)

```tsx
<Card cardType="default">
  <div style={{ padding: "16px" }}>
    <h3>Default Card</h3>
    <p>Uses elevation shadow.</p>
  </div>
</Card>

<Card cardType="outlined">
  <div style={{ padding: "16px" }}>
    <h3>Outlined Card</h3>
    <p>Uses a border instead of shadow.</p>
  </div>
</Card>
```

Basculez entre les deux variantes visuelles avec `cardType`.

#### With buttons

```tsx
import Button from "@design-system-rte/react/components/button/Button";

<Card>
  <div style={{ padding: "16px" }}>
    <h3>Primary Button</h3>
    <p>Card with primary button variant</p>
    <Button hierarchy="primary" label="Primary Action" onClick={() => console.log("Primary clicked")} />
  </div>
</Card>;
```

Placez des boutons ou d'autres composants à l'intérieur de la card. Ajoutez le padding interne dans vos enfants.

#### Clickable with content

```tsx
<Card onClick={() => console.log("Card clicked")}>
  <div style={{ padding: "16px" }}>
    <h2>Clickable Card with Button</h2>
    <p>Click the card surface to trigger the card action.</p>
    <Button
      hierarchy="primary"
      label="Action Button"
      onClick={(event) => {
        event.stopPropagation();
        console.log("Button clicked inside card");
      }}
    />
  </div>
</Card>
```

Lorsque la card est cliquable, arrêtez la propagation de l'événement sur les éléments interactifs imbriqués pour éviter de déclencher `onClick`.

## Limitations

### L'état désactivé bloque tous les événements pointeur

Lorsque `onClick` est fourni et que `disabled` vaut `true`, la card applique `pointer-events: none`. Par défaut, les boutons et liens imbriqués ne reçoivent pas les clics dans cet état.

### Cards cliquables et éléments interactifs imbriqués

Sur une card interactive, les clics sur les éléments interactifs imbriqués remontent à la card et déclenchent `onClick`. Appelez `stopPropagation()` sur les gestionnaires imbriqués lorsque le contrôle interne ne doit pas activer la card.
