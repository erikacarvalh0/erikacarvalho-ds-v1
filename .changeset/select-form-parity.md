---
"@erikacarvalho/design-system": minor
---

Select reaches parity with native form selects: controlled `value`, `isDisabled`, `placeholder`, `id` and `ariaLabel` props; native required validation; form reset; options that load after mount; and combobox/listbox ARIA roles. The hidden identifier input now follows the label so the floating label style applies when option identifiers are used. Pointer selection keeps focus on the combobox, so an empty required Select no longer hides its options before the click lands, and reopening the list clears a required-field error.
