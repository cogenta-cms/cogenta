---
'@cogenta/theme-kit': patch
---

A picture placed in rich text now announces the column's width to the browser (`sizes="(min-width: 64rem) 52rem, 100vw"`). Themes give a prose figure the full column rather than the 40rem reading measure, so announcing 40rem made browsers fetch the 640px variant for a picture laid out at 800px or more, and diagrams came out blurred.
