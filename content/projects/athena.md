---
title: "Athena"
subtitle: "one van's manuals, searched on an iPhone"
description: "An iPhone app that holds the manuals, spec sheets, build notes and service history for one 2018 Ford Transit camper-van conversion and searches them on the phone. Private; the current build has run in the simulator only."
blurb: "Manuals, spec sheets and service history for one camper van, searched on the device. Private; the current build has run in the simulator only."
tags: ["Swift", "SwiftUI", "Core ML", "SQLite FTS5", "PDFKit", "Python"]
statusLabel: "In development, private, simulator only"
poster: "/img/projects/athena/poster.webp"
posterAlt: "Top of the Athena search screen for “tire pressure” in the iPhone 18 Pro simulator"
featured: true
year: "2026"
# Every statement and number on this page comes from the athena evidence pack,
# .codex/portfolio-2026-12/athena/ in the site checkout (facts.md rows F1-F45,
# images.md entries 1-7), read from athena main = 3dd66cf on 2026-12-21.
#   33 manuals and spec sheets plus two vehicle papers, about ten makers: F8
#   "35 manuals" on screen includes the two vehicle papers: F8, F10
#   5,204 chunks: F7. Two databases: F14. Append-only log, 131 lines: F27
#   31 parts, 6 build-note sections, 34 log entries: F29
#   12 services and 22 records: F30. Seven systems: F31
#   read-only, no editing, no sync, no telemetry: F3
#   no network code (a source search, not a runtime test): F4, F5
#   everything read from the app bundle: F6
#   hybrid search, three candidate lists, RRF k = 60, 25 per list, rerank top 16, show top 8: F12
#   PDF page numbers and the reader apply to manual results only: F12, F32 (corrected 2026-12-21)
#   Swift search checked against Python fixtures: F13
#   bge-small-en-v1.5, 384 dimensions; MiniLM-L-6 cross-encoder; fp16, CPU-only: F15, F16
#   63 MB and 43 MB Core ML packages: F17. Embed hash recorded in corpus.db: F18
#   coremltools 8.1, torch 2.4.1: F19. ONNX Runtime 404 and Core ML switch: F20
#   corpus re-embedded in 18 s on the Mac: F25. Bundled SQLite with FTS5: F26
#   iPhone 18 Pro harness results, 0.9999997, 20/20, negative controls: F21, F22, F23
#   5.6 to 7.3 ms per text: F24. PDF opens at the cited page (PDFKit): F32
#   light and dark follow the system setting: F33
#   367 Python tests, 18 Swift tests, no app-target tests, no CI: F39, F40a, F41
#   redesigned app simulator only; airplane-mode test never run: F5, F23, F45
#   editing, sync and OBD-II telemetry not built: facts.md "What is NOT true"
#   private repository: facts.md status table and privacy flags
compare:
  before: "/img/projects/athena/home-light.webp"
  after: "/img/projects/athena/home-dark.webp"
  beforeLabel: "Light"
  afterLabel: "Dark"
  beforeAlt: "Athena home screen in the iPhone 18 Pro simulator, light appearance, build 3dd66cf: search field, “35 manuals on this phone”, and four systems with part counts"
  afterAlt: "The same Athena home screen in dark appearance, iPhone 18 Pro simulator, build 3dd66cf"
  portrait: true
  caption: "The home screen in the iPhone 18 Pro simulator, build 3dd66cf of 2026-12-20, in light and dark appearance: search field, “35 manuals on this phone”, and four systems with part counts. The app follows the system setting; there is no in-app theme switch. The 35 are 33 manuals and spec sheets plus two papers about the van."
featureColumns: 3
features:
  - icon: "fas fa-layer-group"
    title: "Hybrid search on the device"
    desc: "One vector search over both databases and one SQLite FTS5 keyword search per database, merged by reciprocal rank fusion. A cross-encoder reranks the top 16 and the app shows the top eight."
  - icon: "fas fa-file-code"
    title: "Opens at the page"
    desc: "A result from the manuals carries its PDF page number. Tap it and the reader, built on Apple's PDFKit, opens the manual at that page."
  - icon: "fas fa-columns"
    title: "The van record"
    desc: "A hand-kept, append-only log of 131 lines builds the second database: 31 parts, six build-note sections and 34 log entries, shown by system and as a service history."
  - icon: "fas fa-brain"
    title: "Two small pinned models"
    desc: "An embedder (bge-small-en-v1.5, 384 dimensions) and a cross-encoder reranker (ms-marco MiniLM-L-6), both Core ML, fp16 and CPU-only: 63 MB and 43 MB."
  - icon: "fas fa-shield-alt"
    title: "Read-only, no network code"
    desc: "Databases, models and PDFs are read from the app bundle. The app's Swift source contains no networking code. That is a source search; the airplane-mode test has not been run."
  - icon: "fas fa-cogs"
    title: "Checked against Python"
    desc: "The Swift search is a port of the Python reference and is checked against fixtures the Python produces. 367 Python tests and 18 Swift tests pass. The app target has no tests and there is no CI."
figuresHeading: "Screens"
figures:
  - shape: "phone"
    figures:
      - src: "/img/projects/athena/search-tire-pressure.webp"
        caption: "Search results for “tire pressure” in the iPhone 18 Pro simulator, build 3dd66cf: two pages from the 2018 Transit owner's manual (PDF pp. 294 and 274) and one from the Ford tire warranty (PDF p. 63). Three of up to eight results are in view."
      - src: "/img/projects/athena/search-solar-charging.webp"
        caption: "Search results for “solar charging” in the iPhone 18 Pro simulator, build 3dd66cf: the Yeti PRO 4000 user guide (PDF pp. 3 and 8), the Goal Zero app help guide (PDF p. 72), and a fourth result partly in view."
      - src: "/img/projects/athena/van-systems.webp"
        caption: "The Van tab in the iPhone 18 Pro simulator, build 3dd66cf: seven systems (Chassis, Power, Climate, Galley & water, Interior, Diagnostics, Cab) with part counts."
      - src: "/img/projects/athena/system-power.webp"
        caption: "The Power system page in the iPhone 18 Pro simulator, build 3dd66cf: four parts (power station, solar array, shore power, interior lighting) with model names, two marked “Documentation incomplete”. The 3,993 Wh figure is the product's capacity from the record, not a reading."
      - src: "/img/projects/athena/manuals-list.webp"
        caption: "The Manuals tab in the iPhone 18 Pro simulator, build 3dd66cf: a title filter, “35 of 35 manuals”, and the first five titles with page counts. The 35 include two papers about the van."
---

A converted van comes with a stack of paper: 33 manuals and spec sheets from about ten makers, for one 2018 Ford Transit conversion. Athena puts all of them, with the van's build notes, equipment and service history, on an iPhone, and searches them on the phone. Type "tire pressure" and it returns the relevant pages from the manuals, each with its PDF page number, and opens the PDF at that page.

It comes in two parts. A Python pipeline on a Mac turns the PDFs into 5,204 searchable chunks in one SQLite database, and turns a hand-kept, append-only log of the van into a second. A read-only SwiftUI app carries both databases, the PDFs and two small Core ML models inside the app: an embedder and a cross-encoder reranker. Each search runs one vector search over both databases and a keyword search in each, merges the three lists and lets the reranker pick the order.

The first plan used ONNX Runtime. On the day it was needed, its Swift package repositories returned 404 on GitHub, so the models moved to Core ML and the corpus was re-embedded, which took 18 seconds on the Mac. An earlier Android build had shown that a phone's own SQLite can lack full-text search: the database opened, then every search failed. So the iPhone app bundles its own SQLite built with FTS5. Vectors computed on the phone have to match the ones the Mac stored, so both run CPU-only on pinned toolchains, and the corpus records the hash of the model that embedded it.

In November, a separate test harness on a physical iPhone 18 Pro checked that the phone's embeddings matched the Mac's, at a worst cosine of 0.9999997, and that keyword search returned the same top 25 results for 20 of 20 labelled queries. A deliberately broken run failed the same checks. Embedding one text took 5.6 to 7.3 ms on the phone's CPU. That ran on the corpus as it stood before the van's history was imported, and not in the app itself.

The redesigned app, history screen included, has run only in the simulator; the screens below are from it. Installing it on the phone and running the airplane-mode test come next. Editing the record on the phone, sync and OBD-II telemetry are not built. The repository is private because it holds the van's own records.
