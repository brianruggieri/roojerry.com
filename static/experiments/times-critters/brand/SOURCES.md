# Artwork sources

The 124 critter SVGs in `critters/` are Microsoft's Fluent Emoji **Color** drawings, vendored from [microsoft/fluentui-emoji](https://github.com/microsoft/fluentui-emoji) at commit `1ffb34c752ecf5d402f04cfb4b392c77f57c54bc`. MIT licence: `FLUENT-LICENSE.txt`. `critters/catalog.json` records the exact upstream file for every drawing. The source drawings are unchanged. The build namespaces their SVG IDs and composes them into original Times Critters branding.

The collection preserves every released emoji identity in its original order. Version 1.6.0 appends T. rex, dragon, ram, ox, rooster, poodle, black cat, guide dog, service dog and microbe to the previous 100. It includes extinct and imaginary critters (including the original unicorn), birds, mammals, reptiles, marine animals, and insects. Version 1.8.0 adds three chick variants, a shell, two mushrooms, teddy bear, ghost, two aliens, robot, two snowmen and jack-o’-lantern. These are critters and playful companions, not 124 distinct animal species. Duplicate adult face/body drawings remain optional. See [remaining options](CRITTER-OPTIONS.md) for the related artwork still available.

Research: [Pinterest Gimme Gummy](https://business.pinterest.com/pinterest-predicts/2026/gimme-gummy/), [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), and [Noto 3D design](https://blog.google/products-and-platforms/platforms/android/world-emoji-day-noto-3d/). Pinterest's tactile trend is a design reference, not a factual prediction about this app's audience. Noto was researched but no Noto artwork is included.

`peek.svg` is the matching Fluent Emoji Color magnifying glass tilted left, from `assets/Magnifying glass tilted left/Color/magnifying_glass_tilted_left_color.svg` at the same pinned commit and under the same MIT licence. It marks studied facts, not captured critters.

UI type: Lilita One and Nunito from Google Fonts, locally hosted under their SIL Open Font Licences in `fonts/`.

Brand lettering is rendered from those local font files by ImageMagick and embedded in the SVG compositions, so exported images do not depend on system-installed fonts. All other brand raster files are rendered from the composed SVGs by `brand/build.py`.

## Asset suite

| Surface | Source/export |
| --- | --- |
| Welcome illustration | `hero.svg` (static), `welcome/*.svg` (individual layers for web motion) |
| Loading screen and brand mark | `logo.svg`, `logo-1024.png` |
| Browser and installed app | `favicon.svg`, 32/48 px favicons, 180 px Apple icon, 192/512 px app icons, 512 px maskable icon |
| Portfolio preview | `poster.webp` / `poster.png`, 640 × 400 |
| Portfolio launch and close controls | `embed.css`, scoped to `data-ie-theme="critters"` |
| Link preview | `og-image.png`, 1200 × 630 |
| Square social post | `social-square.png`, 1080 × 1080 |
| Portrait social post | `social-portrait.png`, 1080 × 1350 |
| Story | `social-story.png`, 1080 × 1920; lettering clear of top/bottom controls |
| Wide banner | `header.png`, 1500 × 500 |
| Horizontal wordmark | `lockup.png`, 1400 × 400 |
| Collection reference | `critters-sheet.png`, all 124 critters |

The build publishes the sharing kit with the app. Content hashes on artwork, font, and manifest URLs prevent an updated page from reusing earlier artwork in browser caches. Portfolio integrations must copy the whole `dist/` directory, copy `poster.webp` to their preview location, and version their preview, stylesheet, and iframe URLs too.
