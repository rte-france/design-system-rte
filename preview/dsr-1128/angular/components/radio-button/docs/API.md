| Nom | Type | Valeur par défaut | Description |
| --- | ---- | ----------------- | ----------- |
| ariaLabel | string \| undefined | - | Nom accessible utilisé en l'absence de libellé visible. |
| ariaLabelledBy | string \| undefined | - | Identifiant ou liste d'identifiants des éléments fournissant le nom accessible via `aria-labelledby`. |
| changeEvent | OutputEmitterRef\<string\> | - | Émet la valeur du bouton lors d'un changement de sélection, sauf si `disabled` ou `isReadOnly` est actif. |
| descriptionText | string | "" | Texte d'aide affiché et associé au bouton lorsqu'aucun `errorText` n'est fourni. |
| disabled | boolean | false | Désactive le bouton radio. |
| error | boolean | false | Déprécié. Utilisez `isError`. |
| errorText | string | "" | Message d'erreur prioritaire sur `descriptionText` s'il n'est pas vide. |
| groupName | string | "" | Nom du groupe HTML auquel appartient le bouton radio. |
| isChecked | boolean | false | Définit l'état initialement sélectionné du bouton radio. |
| isError | boolean | false | Affiche l'état d'erreur. Le bouton n'est pas rendu si `disabled` ou `isReadOnly` est aussi actif. |
| isReadOnly | boolean | false | Empêche l'émission de `changeEvent` en lecture seule. |
| label | string | "" | Déprécié. Utilisez `labelText`. |
| labelText | string | "" | Libellé affiché et utilisé comme nom accessible. |
| readOnly | boolean | false | Déprécié. Utilisez `isReadOnly`. |
| value | string | "" | Valeur HTML du bouton radio et identifiant utilisé pour associer le label. |
