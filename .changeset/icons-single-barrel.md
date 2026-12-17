---
"@erikacarvalho/design-system": patch
---

Ship every icon from `@erikacarvalho/design-system/Icons`, with matching types. `src/atoms/Icons` had two barrels: the JavaScript build read `index.tsx` (no `Sad` or `Trash`) while the type declarations came from `index.ts` (none of the 11 navigation icons: `ArrowDown`, `ArrowUp`, `Calendar`, `ChartBar`, `CreditCard`, `Dashboard`, `Info`, `Logout`, `Target`, `User`, `Wallet`). They are now one `index.tsx` exporting all 33 icons, and the navigation icons declare their `title` prop.
