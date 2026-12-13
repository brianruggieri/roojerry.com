---
title: "Times Critters"
blurb: "Practice the times tables. Every correct product catches a critter for your farm."
src: "/experiments/times-critters/"
poster: "/img/experiments/times-critters.webp"
weight: 60
params:
  kind: "play"
  theme: "critters"
# The game's own index.html lives at this address in static/. Hugo must not
# render a page here too, or the two race and the listing page can win.
build:
  render: never
  list: always
---
