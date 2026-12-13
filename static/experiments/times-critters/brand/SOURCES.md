# Artwork sources

The 172 critter SVGs in `critters/` are Microsoft's Fluent Emoji **Color** drawings, vendored from [microsoft/fluentui-emoji](https://github.com/microsoft/fluentui-emoji) at commit `1ffb34c752ecf5d402f04cfb4b392c77f57c54bc`. MIT licence: `FLUENT-LICENSE.txt`. `critters/catalog.json` records the exact upstream file for every drawing. The source drawings are unchanged. The build namespaces their SVG IDs and composes them into original Times Critters branding.

The collection preserves every released emoji identity in its original order. Version 1.6.0 appends T. rex, dragon, ram, ox, rooster, poodle, black cat, guide dog, service dog and microbe to the previous 100. It includes extinct and imaginary critters (including the original unicorn), birds, mammals, reptiles, marine animals, and insects. Version 1.8.0 adds three chick variants, a shell, two mushrooms, teddy bear, ghost, two aliens, robot, two snowmen and jack-o’-lantern. Version 1.9.0 appends 48 more: eleven alternate full-body or face drawings of animals already in the collection (walking dog, walking cat, scurrying mouse, hopping rabbit, dairy cow, farm pig, horse face, climbing monkey, prowling tiger, dragon face, spouting whale), nine expressive cat faces, three wise monkeys, thirteen humanoid fantasy characters, six spooky or silly faces, and six sun, moon and wind faces. Where upstream variants exist, humanoid characters use the gender-neutral person drawing in its Default skin tone. Base-only characters keep their original colours. Several of these are alternate drawings or expressions of the same animal, so the collection is 172 critters and playful companions, not 172 distinct animal species. See [remaining options](CRITTER-OPTIONS.md) for the related artwork still available.

Research: [Pinterest Gimme Gummy](https://business.pinterest.com/pinterest-predicts/2026/gimme-gummy/), [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), and [Noto 3D design](https://blog.google/products-and-platforms/platforms/android/world-emoji-day-noto-3d/). Pinterest's tactile trend is a design reference, not a factual prediction about this app's audience. Noto was researched but no Noto artwork is included.

`peek.svg` is the matching Fluent Emoji Color magnifying glass tilted left, from `assets/Magnifying glass tilted left/Color/magnifying_glass_tilted_left_color.svg` at the same pinned commit and under the same MIT licence. It marks studied facts, not captured critters.

## Habitat decorations

The 13 SVGs in `habitats/` are Fluent Emoji Color drawings from the same pinned commit `1ffb34c752ecf5d402f04cfb4b392c77f57c54bc`, under the same MIT licence. They are byte-for-byte the upstream files, checked by SHA-256 against the pinned commit on 2026-12-13. They decorate the landscape. They are not critters, are not in `catalog.json`, and cannot be caught.

| File | Upstream source |
| --- | --- |
| `cactus.svg` | `assets/Cactus/Color/cactus_color.svg` |
| `cherry-blossom.svg` | `assets/Cherry blossom/Color/cherry_blossom_color.svg` |
| `deciduous-tree.svg` | `assets/Deciduous tree/Color/deciduous_tree_color.svg` |
| `evergreen-tree.svg` | `assets/Evergreen tree/Color/evergreen_tree_color.svg` |
| `herb.svg` | `assets/Herb/Color/herb_color.svg` |
| `hibiscus.svg` | `assets/Hibiscus/Color/hibiscus_color.svg` |
| `lotus.svg` | `assets/Lotus/Color/lotus_color.svg` |
| `palm-tree.svg` | `assets/Palm tree/Color/palm_tree_color.svg` |
| `rock.svg` | `assets/Rock/Color/rock_color.svg` |
| `seedling.svg` | `assets/Seedling/Color/seedling_color.svg` |
| `snowflake.svg` | `assets/Snowflake/Color/snowflake_color.svg` |
| `sparkles.svg` | `assets/Sparkles/Color/sparkles_color.svg` |
| `sunflower.svg` | `assets/Sunflower/Color/sunflower_color.svg` |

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
| Collection reference | `critters-sheet.png`, all 172 critters |

The build publishes the sharing kit with the app. Content hashes on artwork, font, and manifest URLs prevent an updated page from reusing earlier artwork in browser caches. Portfolio integrations must copy the whole `dist/` directory, copy `poster.webp` to their preview location, and version their preview, stylesheet, and iframe URLs too.
