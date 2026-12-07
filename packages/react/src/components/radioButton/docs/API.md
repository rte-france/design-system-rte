| Nom | Type | Valeur par défaut | Description |
| --- | ---- | ----------------- | ----------- |
| aria-describedby | string \| undefined | - | Identifiants de descriptions externes. Le texte d'aide intégré est ajouté lorsqu'il est affiché. |
| aria-label | string \| undefined | - | Nom accessible utilisé en l'absence de libellé visible. |
| aria-labelledby | string \| undefined | - | Identifiant ou liste d'identifiants des éléments fournissant le nom accessible. |
| className | string | "" | Classes CSS ajoutées à l'input et à son label. |
| descriptionText | string \| undefined | - | Texte d'aide affiché et associé au bouton lorsqu'aucun `errorText` n'est fourni. |
| disabled | boolean | false | Désactive le bouton radio. |
| error | boolean | false | Déprécié. Utilisez `isError`. |
| errorText | string \| undefined | - | Message d'erreur prioritaire sur `descriptionText` s'il n'est pas vide. |
| groupName | string | - | Nom du groupe HTML auquel appartient le bouton radio. |
| isChecked | boolean \| undefined | - | Contrôle l'état sélectionné du bouton radio. |
| isError | boolean | false | Affiche l'état d'erreur. Le bouton n'est pas rendu si `disabled` ou `isReadOnly` est aussi actif. |
| isReadOnly | boolean | false | Empêche l'appel de `onChange` en lecture seule. |
| label | string \| undefined | - | Déprécié. Utilisez `labelText`. |
| labelText | string \| undefined | - | Libellé affiché et utilisé comme nom accessible. |
| onChange | React.ChangeEventHandler\<HTMLInputElement\> \| undefined | - | Callback appelé lors d'un changement de sélection. Il n'est pas appelé lorsque le bouton est `disabled` ou `isReadOnly`. |
| readOnly | boolean | false | Déprécié. Utilisez `isReadOnly`. |
| value | string | - | Valeur HTML du bouton radio et identifiant utilisé pour associer le label. |
