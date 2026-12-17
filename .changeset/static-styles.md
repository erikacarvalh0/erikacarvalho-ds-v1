---
"@erikacarvalho/design-system": minor
---

Ship component styles as static CSS instead of injecting them at runtime. `styles.css` now contains the global rules followed by every component's styles; consumers must import it once (as the docs already require). Component stylesheets only receive Sass abstracts, so global rules (reset, fonts, custom properties) are no longer duplicated inside each module: library JS is ~77% smaller (e.g. Card.mjs 47 kB → 5 kB) and server-rendered markup is styled on first paint. The Module Federation build is unchanged.
