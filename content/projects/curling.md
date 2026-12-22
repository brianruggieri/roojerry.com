---
title: "Curling pipeline"
subtitle: "results books to physics, AI and two games"
description: "A pipeline across three private repositories: a Python parser turns curling results-book PDFs into per-shot rows, Rust libraries fit stone physics and build an AI shot index from them, and a Bevy game and an Unreal Engine game run on those libraries. There is no public build."
blurb: "Olympic and World Curling results books parsed into 738,055 shot rows, read by a physics calibrator and an AI shot index. Private, no public build. Image: a test render."
tags: ["Python", "PyMuPDF", "OpenCV", "Rust", "Bevy", "Unreal Engine 5", "C++"]
statusLabel: "In development, private, no public build"
poster: "/img/projects/curling/poster.webp"
posterAlt: "Bevy test render from July 2026: the house from overhead with an aiming panel built by the test"
featured: true
year: "2026"
# Every statement and number on this page comes from the curling evidence pack,
# .codex/portfolio-2026-12/curling/ in the site checkout (facts.md rows C1-C11,
# L1-L23, U1-U13 and its "not true yet" list; images.md entry 06), read from
# the parser, the Rust workspace and the Unreal project at the revisions the pack records.
#   tags: PyMuPDF, OpenCV and the parser stages are from the v0.1.0 changelog: C4 (stated)
#   results books draw each shot as a house diagram with thrower, type, rotation, score: C1, C9
#   one JSON row per shot, its fields: facts.md "What it is" item 1
#   738,055 rows in 128 JSONL files, contract 2.3.0, years 2004-2026: C6 (file count corrected 2026-12-21;
#   the folder also holds manifest.json)
#   185 events, 219 books with shot panels: C5
#   "Promotion Take-out" and "Hit and Roll" become TAKEOUT: C10
#   house-bottom pages, x mirrored on about half the corpus before 2.3.0: C7
#   five Bevy-free libraries, boundary check: L1, L6. Gate count measured 2026-12-21: scripts/check-libs.sh
#   at pub a4ac2bc7 in a temp clone, CARGO_JOBS=4, exit 0: 661 passed, 0 failed, 4 ignored (L5 corrected)
#   calibrator reads the curlit export: L8a
#   Bevy curl constant 0.022646 fit in May 2026 on 16,943 draws, 7,537 held out,
#     from the predecessor pipeline: L8
#   index of 129,895 entries from 19 events, 129,894/129,894 match, old index about half: L12
#   both curl constants fit with old labels; corrected Unreal fit 0.0251 is an open decision: L9, L9b
#   Bevy and Unreal use different physics settings: L10, L11
#   62.7% over 2,000 games; 65.3% vs 52.8% against Medium; AI v AI, native runner: L13
#   57 ms vs 17 ms median decision time on a loaded Mac: L14
#   retrieval index not in the Unreal game; the comparison was run to decide: L13a
#   Bevy modes and rulesets: L15. Sweeping off: L16. Last release May 2026 pre-release: L4
#   Unreal Engine 5.8, Rust static library, C ABI version 13, 66 functions: U1, U3
#   prebuilt libraries for Mac, iOS, Android, Win64: U4. Pinned physics revision: U6
#   gate suite contents: U7. Grader against the shot rows: U10
#   Windows shipping and Android untested, no releases: U11, facts.md "Not true yet"
#   an artist made the stone model and textures: U12. On 2026-12-21 the owner approved a visible
#   credit to Jef (GitHub @Fry-Dilly) and confirmed the Bevy stone is his work too
#   images 05, 07, 08, 09 and their captions: images.md entries 05, 07, 08, 09
#   repositories private, nothing to download or play: facts.md "Not true yet"
#
# Figure slots. Each group below is a stage. Still held for the owner's decision:
# the results-book crop and the curlit storyboard (pack images 03 and 04), which go
# in the first group; until then that group renders its text alone.
figuresHeading: "Stage by stage"
figures:
  - title: "Results books to shot rows"
    text: "The parser, curlit, is written in Python. It reads each game page of a results book and writes one row per shot: stone positions before and after the shot, shot type, curl direction, quality and thrower. Its manifest lists 185 events and 219 books with shot panels. The rows lose some of the book's wording: “Promotion Take-out” and “Hit and Roll” both become TAKEOUT."
  - title: "Rust libraries and the Bevy game"
    text: "Five shared libraries hold the physics, types, rules, AI and a shot lab, with no Bevy code in them; a check fails the build if Bevy, the game or a tooling crate enters their dependency tree. Their gate, run on 2026-12-21 at commit a4ac2bc7, passed 661 tests, with 4 ignored. The Bevy game on top has player against player, player against AI and AI against AI, three AI difficulty tiers, four-player and mixed doubles rules, and a puzzle mode. Both Bevy images here are test renders; a fresh capture of the game's own screens came back blank."
    shape: "wide"
    figures:
      - src: "/img/projects/curling/aiming-hud-test.webp"
        alt: "Bevy test render from July 2026: the house from overhead with a test-built aiming panel showing shot types Guard, Draw, Takeout and Peel, weight Top 8-foot and 3.5s split, curl IN-TURN and rotation 2.5 turns"
        caption: "Bevy game visual-regression baseline aiming_hud_standard, a test render committed in July 2026: the house from overhead with an aiming panel (shot types Guard, Draw, Takeout, Peel; a weight bar reading “Top 8-foot” and “3.5s split”; curl “IN-TURN”; rotation “2.5 turns”). The test rebuilds the panel from the game's theme colours; it is not the game's live HUD. The empty box between “Top 8-foot” and “3.5s split” is a missing glyph."
      - src: "/img/projects/curling/scoring-layout-test.webp"
        caption: "Bevy game visual-regression test scene scoring_layout, rendered 2026-12-21 at curling commit a4ac2bc7: seven stones placed around the tee, seen from overhead. A test render: the test places the stones by hand, with no physics, no UI and no game camera. It asks for red and yellow stones, but every stone renders red, because the test loads the same stone model for both teams."
  # The Unreal game's title is withheld until the owner clears it; it goes at the
  # start of this group's text.
  - title: "Unreal Engine front end"
    text: "The Unreal Engine 5.8 curling game, in development with an artist, does not reimplement the physics. It links the Rust libraries as a static library through a C interface (ABI version 13, 66 exported functions) pinned to one commit, with prebuilt libraries for Mac, iOS, Android and Windows. A gate suite checks that the packaged game runs the real library: determinism, the ABI, arm64 against x86_64 bit-exactness, linked symbols and packaged parity. A grader compares the game's physics against the real shot rows. Windows shipping and Android builds are untested, and there is no release."
    credit:
      text: "Curling stone model by"
      name: "Jef (@Fry-Dilly)"
      url: "https://github.com/Fry-Dilly"
      after: "The credit covers the stone in these Unreal frames and in the Bevy test scene above."
    shape: "wide"
    figures:
      - src: "/img/projects/curling/unreal-end-scored-cam5.webp"
        caption: "Unreal Engine 5.8.4, AI against AI, seed 42, end 1 scored, camera 5 (an elevated view of the house): stones in and around the house, with a pale streak on the ice above the house. Captured 2026-12-21 at commit 350784c, running the editor binary in game mode. No score or HUD is drawn in this capture mode."
      - src: "/img/projects/curling/unreal-end-scored-cam7.webp"
        caption: "Unreal Engine 5.8.4, AI against AI, seed 42, end 1 scored, camera 7 (a low view across the house toward the arena stands): three stones near the button (two red handles, one yellow) and a fourth red-handled stone cut off in the lower-left foreground. Five stones are in play; this camera shows four. The stands and the light panel are simple generated geometry. Captured 2026-12-21 at commit 350784c from the editor binary in game mode; no score or HUD is drawn."
      - src: "/img/projects/curling/unreal-shot-rest-3-cam7.webp"
        caption: "Unreal Engine 5.8.4, AI against AI, seed 42, end 1, after shot 3 came to rest, camera 7: one yellow-handled stone on the four-foot ring, in front of the button. Three stones are in play; this camera frames one. Captured 2026-12-21 at commit 350784c from the editor binary in game mode; no score or HUD is drawn."
---

The aim is a curling game whose stone physics are fitted to real draws and whose computer opponent draws on real shots. The record of how stones really behave is in the PDF results books that World Curling and the Olympics publish: every shot of a game is drawn as a small diagram of the house with the stones at rest, beside the thrower, the shot type, the rotation and a score.

The work is a pipeline across three private repositories. A Python parser reads those books and writes one JSON row per shot; its current export holds 738,055 rows from events dated 2004 to 2026. Rust libraries read the rows: a calibrator fits physics constants against them, and an AI shot-retrieval index of 129,895 entries is built from them. Two games sit on the libraries. A Bevy game in the same workspace uses them directly and is behind them: its last release was a May 2026 pre-release, and sweeping is switched off in it. An Unreal Engine game, made with an artist who built the curling stone model and textures, links the same physics through a C interface.

Results books draw the house at the top of a panel on some pages and at the bottom on others, and until December 2026 the export mirrored stone positions on about half the corpus. Curl directions were reversed in one reader, so only about half the entries in the old retrieval index were consistent; the rebuilt index matches on 129,894 of 129,894 labelled entries. Both curl constants in use were fit with the old labels, so neither is final, and the two games run different physics settings today.

In AI-against-AI games in the native tournament runner, the hard AI with the retrieval index beat the same AI without it in 62.7% of 2,000 games. Against a medium opponent, the hard AI won 65.3% with the index and 52.8% without. The index costs time: the median hard decision took 57 ms with it and 17 ms without, on a loaded Mac.

None of it is public: all three repositories are private, and there is no build to download or play. The retrieval index is not in the Unreal game yet; the 2,000-game comparison was run to decide whether it should be. The curl constants are waiting on a decision about a refit with corrected labels, and the Bevy game on a release with the current libraries and on sweeping coming back.
