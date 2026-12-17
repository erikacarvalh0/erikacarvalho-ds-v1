---
"@erikacarvalho/design-system": patch
---

Load Josefin Sans and Nunito as variable WOFF2 fonts split by unicode-range instead of one TTF per weight. Pages download one file per style and subset (about 60 kB instead of ~170 kB on a typical page) and every face uses `font-display: swap`. Weight resolution is unchanged, including Nunito 700 rendering with Nunito Sans and Nunito 800 resolving to 900.
