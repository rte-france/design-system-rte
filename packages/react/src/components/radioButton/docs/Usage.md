### États

```tsx
<RadioButton labelText="Disabled" value="disabled-radio-button" groupName="disabled-radio-group" disabled />
<RadioButton labelText="Read Only" value="readonly-radio-button" groupName="readonly-radio-group" isReadOnly />
<RadioButton
  labelText="Initially Checked"
  value="initial-checked-radio-button"
  groupName="initial-checked-radio-group"
  isChecked
/>
```

### Texte d'aide

Le texte est associé au bouton radio pour les technologies d'assistance. Un `errorText` non vide est prioritaire sur `descriptionText`.

```tsx
<RadioButton
  labelText="Livraison standard"
  value="standard-delivery"
  groupName="assistive-text-radio-group"
  descriptionText="Livraison sous 3 à 5 jours ouvrés."
/>
<RadioButton
  labelText="Error"
  value="error-radio-button"
  groupName="error-radio-group"
  isError
  errorText="Sélectionnez une option valide."
/>
```

### Libellé absent

Si `labelText` est vide et qu'aucun ancien `label` n'est fourni, utilisez `aria-label` ou `aria-labelledby` pour donner un nom accessible au bouton.

```tsx
<RadioButton
  labelText=""
  value="radio-button"
  groupName="hidden-label-radio-group"
/>
<RadioButton
  labelText=""
  value="radio-button"
  groupName="hidden-label-radio-group"
  aria-label="Radio Button"
/>
```

### Groupe de boutons radio

Pour regrouper plusieurs options, utilisez la même valeur `groupName` sur chaque RadioButton. Chaque option doit avoir une valeur value distincte. Le composant utilitaire RadioButtonGroup prend en charge ce fonctionnement en ajoutant la gestion d'un titre et d'un texte d'aide.

```tsx
<RadioButtonGroup
  groupName="group1"
  groupTitleText="Radio Button Group Title"
  items={[
    { labelText: "Option 1", value: "option1" },
    { labelText: "Option 2", value: "option2" },
    { labelText: "Option 3", value: "option3" },
  ]}
/>
```
