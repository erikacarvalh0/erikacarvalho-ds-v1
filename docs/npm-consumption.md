# ECDS npm consumption

The v1 repository is the source of truth. The package is @erikacarvalho/design-system; the existing federation remote remains https://ds.erikacarvalho.dev/remoteEntry.js.

## Install after publication

```sh
npm install @erikacarvalho/design-system react@18.3.1 react-dom@18.3.1
```

```tsx
import { Button } from '@erikacarvalho/design-system';
import '@erikacarvalho/design-system/styles.css';
export function Example() { return <Button text="Continue" action={() => {}} />; }
```

For Next.js Pages Router import global CSS in pages/_app; for App Router use the root layout. Components using browser APIs need client boundaries and may need SSR disabled. React 18.3 and React 19 are supported by the peer range; CI covers React 18.3.1 and 19.1.0. Use client boundaries for interactive components. Button and Card also expose standalone subpaths. The Button action prop is required.

## Styles

`styles.css` is the complete stylesheet: global rules (reset, fonts, custom properties, keyframes) followed by every component's styles. Components **do not inject CSS at runtime**, so import `styles.css` once (root layout or `_app`). Loading it as a static stylesheet means server-rendered HTML is styled on first paint (no flash of unstyled content) and component JS stays small. `tokens.css` only carries the color/font custom properties.

Component Sass only receives `src/style/abstracts.scss` (variables, mixins, functions — no CSS output), so global rules are emitted once.

## Release checklist

- Confirm strict types, architecture, package, ESM, CSS and isolated consumer CI.
- Verify npm scope ownership and availability of the package name.
- Configure npm trusted publishing for this repository and npm-publish.yml.
- Configure npm-production environment approval where supported.
- Review Changesets version and changelog; confirm version is unpublished.
- Dispatch Publish npm package on main with the exact version.
- Verify the published tarball and install in each consumer separately.

First publication may require a manual authenticated bootstrap if trusted publishing cannot be configured for an unpublished package. Never commit npm tokens.

## Select in native forms

`Select` behaves like a native `<select>` inside a plain `<form>`:

```tsx
<Select
  name="categoryId"
  label="Categoria"
  options={[{ value: '', label: 'Sem categoria' }, ...categories.map(c => ({ value: c.id, label: c.name }))]}
  defaultValue=""          // uncontrolled; restored on form.reset()
  // value={categoryId}    // or controlled, together with onValueChange
  onValueChange={setCategoryId}
  isRequired               // blocks native submission until an option is chosen
  isDisabled={saving}
  placeholder="Escolha uma categoria"
/>
```

- With `{ value, label }` options the form submits `value` through a hidden input; with string options it submits the text.
- Labels must be unique: the typed text is matched to an option by its label.
- `onValueChange` fires only when the selected value changes (typing text that matches no option clears it to `''`), and never for updates made through `value`.
- Without a visible `label`, pass `ariaLabel` (or `id` plus an external `<label htmlFor>`).
