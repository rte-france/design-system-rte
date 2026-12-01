Import `Checkbox` from the design system library and render it with a unique `id` and a `labelText`. Standard native checkbox input attributes (such as `checked`, `onChange`, or `aria-label`) are forwarded to the underlying `<input type="checkbox">`. Use `isDisabled` and `isReadOnly` for component state instead of the native `disabled` and `readOnly` attribute names.

```tsx
import { useState } from "react";
import { Checkbox } from "@design-system-rte/react";

function Preferences() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <Checkbox
      id="my-checkbox"
      labelText="Label"
      descriptionText="Description"
      checked={isChecked}
      onChange={(event) => setIsChecked(event.target.checked)}
    />
  );
}
```

For multiple related options, prefer `CheckboxGroup` instead of composing several standalone checkboxes manually.

#### Indeterminate

```tsx
<Checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
  indeterminate
/>
```

Use `indeterminate` to reflect a partially selected group or tree node.

#### Error

```tsx
<Checkbox
  id="my-checkbox"
  labelText="Label"
  descriptionText="Description"
  isError
  errorText="Error message"
/>
```

Set `isError` and a non-empty `errorText` to display validation feedback. Error styling alone is available with `isError` and an empty `errorText`.