| Nom | Type | Valeur par défaut | Description |
| --- | ---- | ----------------- | ----------- |
| ariaLabel | string \| undefined | - | Nom accessible utilisé en l'absence de libellé visible. |
| ariaLabelledBy | string \| undefined | - | Identifiant ou liste d'identifiants des éléments fournissant le nom accessible via `aria-labelledby`. |
| changeEvent | OutputEmitterRef\<string\> | - | Émet la valeur du bouton lors d'un changement de sélection, sauf si `isDisabled` ou `isReadOnly` est actif. |
| descriptionText | string | "" | Texte d'aide associé au bouton lorsqu'il est renseigné. Il reste affiché au-dessus du message d'erreur. |
| disabled | boolean | false | Déprécié. Désactive le bouton radio. Utilisez `isDisabled`. |
| error | boolean | false | Déprécié. Utilisez `isError`. |
| errorText | string | "" | Message affiché et associé au bouton si `isError` ou l'alias déprécié `error` est vrai. |
| groupName | string | "" | Nom du groupe HTML auquel appartient le bouton radio. |
| isChecked | boolean | false | Définit l'état initialement sélectionné du bouton radio. |
| isDisabled | boolean | false | Désactive le bouton radio. |
| isError | boolean | false | Affiche l'état d'erreur. Le bouton n'est pas rendu si `disabled` ou `isReadOnly` est aussi actif. |
| isReadOnly | boolean | false | Empêche l'émission de `changeEvent` en lecture seule. |
| label | string | "" | Déprécié. Utilisez `labelText`. |
| labelText | string | "" | Libellé affiché et utilisé comme nom accessible. |
| readOnly | boolean | false | Déprécié. Utilisez `isReadOnly`. |
| value | string | "" | Valeur HTML du bouton radio et identifiant utilisé pour associer le label. |
