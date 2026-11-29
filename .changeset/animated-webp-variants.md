---
'@cogenta/render': patch
---

An animated WebP now stays animated in its resized variants. The sharp tier read the first frame only, so every `srcset` width of an animated diagram was a still while the original kept moving; a plain resize into WebP now keeps every frame, and the variant reports one frame's height rather than the height of the whole strip. A turn, a mirror, a crop or a change to a format without frames still writes the first frame, as before. The WebAssembly tier is unchanged and keeps writing the first frame.
