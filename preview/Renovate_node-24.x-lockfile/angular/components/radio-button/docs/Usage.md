### États

```html
<rte-radio-button
  labelText="Disabled"
  value="radio-value"
  groupName="disabled-radio-group"
  [isDisabled]="true"
></rte-radio-button>
<rte-radio-button
  labelText="Read Only"
  value="radio-value"
  groupName="readonly-radio-group"
  [isReadOnly]="true"
></rte-radio-button>
<rte-radio-button
  labelText="Checked"
  value="radio-value"
  groupName="checked-radio-group"
  [isChecked]="true"
></rte-radio-button>
```

### Texte d'aide

Les textes affichés sont associés au bouton radio pour les technologies d'assistance. Si `isError` est vrai et que `errorText` est renseigné, le message d'erreur s'affiche sous la description sans la remplacer. L'alias déprécié `error` conserve le même comportement.

```html
<rte-radio-button
  labelText="Livraison standard"
  value="standard-delivery"
  groupName="assistive-text-radio-group"
  descriptionText="Livraison sous 3 à 5 jours ouvrés."
></rte-radio-button>
<rte-radio-button
  labelText="Error"
  value="error-radio-button"
  groupName="error-radio-group"
  descriptionText="Livraison sous 3 à 5 jours ouvrés."
  [isError]="true"
  errorText="Sélectionnez une option valide."
></rte-radio-button>
```

### Libellé absent

Si `labelText` est vide et qu'aucun ancien `label` n'est fourni, utilisez `ariaLabel` ou `ariaLabelledby` pour donner un nom accessible au bouton.

```html
<rte-radio-button
  labelText=""
  ariaLabel="Radio Button"
  value="radio-value"
  groupName="hidden-label-aria-only-radio-group"
  descriptionText="Livraison sous 3 à 5 jours ouvrés."
/>
<rte-radio-button
  labelText=""
  ariaLabel="Radio Button"
  value="radio-button"
  groupName="hidden-label-aria-only-radio-group"
/>
```

### Groupe de boutons radio

Pour regrouper plusieurs options, utilisez la même valeur `groupName` sur chaque `rte-radio-button`.
Chaque option doit avoir une valeur `value` distincte. Le composant utilitaire `rte-radio-button-group` prend en charge ce fonctionnement en ajoutant la gestion d'un titre, le texte d'aide, le message d'erreur ou la sélection centralisée.

```html
<rte-radio-button-group
  [items]="[
    { labelText: 'Option A', value: 'option-a', isChecked: true },
    { labelText: 'Option B', value: 'option-b' },
    { labelText: 'Option C', value: 'option-c' }
  ]"
  groupName="group1"
  direction="horizontal"
  [showItemsLabel]="true"
  groupTitleText="Radio Button Group Title"
  [showGroupTitle]="true"
  groupHelpText="This is a help text for the radio button group."
  [showHelpText]="true"
  errorText="This is an error message. Please select an option."
  [isError]="false"
  [disabled]="false"
  [isReadOnly]="false"
/>
```
