# @erikacarvalho/design-system

A React design system I build and maintain on my own: TypeScript components organized
by atomic design, distributed as a Module Federation remote and packaged for npm,
and guarded by 25 CI workflows.

## Why it exists

I kept rebuilding the same base components every time I started a side project.
This library is that base, built once and built carefully, so new projects can focus
on what they are about. It is also my lab for front-end architecture: packaging,
distribution, performance and release quality. My personal finance app,
ec-finance, consumes it in production.

## What's inside

- **Atoms:** Accordion, Breadcrumb, Button, Card, Chart, Icons, Img, Input, Link, List,
  MediaControls, NavItem, Pagination, Select, Tabs, TextArea, Tooltip
- **Molecules:** Audio, Carousel, Comments, Dialog, Form, InfiniteScroll, Notes, Search,
  Table, Tag
- **Organisms:** Header, Sidebar

## Key decisions

- **Two ways to consume it.** A Module Federation remote
  (`https://ds.erikacarvalho.dev/remoteEntry.js`) for apps that load it at runtime, and an
  npm package (ESM and CommonJS, with types and per-component entry points) for apps
  that install it.
- **Static CSS over CSS-in-JS.** Components do not inject CSS at runtime. Styles ship as
  one static stylesheet built from Sass, so server-rendered HTML is styled on first paint
  and component JavaScript stays small.
- **Variable WOFF2 fonts**, split by unicode range, to keep typography light.
- **Proven in real consumers.** CI checks the package in plain ESM projects, in Next.js,
  as a packed tarball and as a federated remote, on React 18.3 and React 19.

## Quality gates (25 GitHub Actions workflows)

- Visual regression against approved baselines
- React 19 compatibility and strict TypeScript types
- Consumer smoke tests: ESM, Next.js, packed tarball and federation host
- Hydration checks for server rendering
- Bundle size report on every PR
- Release candidates, Changesets and release integrity checks before publishing

## Use it

The npm package is being prepared for its first publication. Once published:

```sh
npm install @erikacarvalho/design-system
```

```tsx
import { Button } from '@erikacarvalho/design-system';
import '@erikacarvalho/design-system/styles.css';

export function Example() {
  return <Button text="Continue" action={() => {}} />;
}
```

See [docs/npm-consumption.md](docs/npm-consumption.md) for Next.js setup, styles and
the release checklist.

## Develop

```sh
yarn install
yarn start          # local playground
yarn build:library  # build the package
```

## Tech

React, TypeScript, Sass, Webpack 5 and Module Federation, SVGR for icons,
Changesets and GitHub Actions.
