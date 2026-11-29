# THE WORLD TODAY — Sunday, 29 November 2026

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/daviddika/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/daviddika/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

Entry for the make.fun competition **news-image-20261129** — "Sum up 29 November's world news in one image" ($100, program/v1, free entry).

## The image

A newspaper front page, 1024×1024, in newsprint colours (cream paper `#f4ecd8`, black ink, one red accent `#8b1a1a`), summing up **Sunday, 29 November 2026** in 50 real, sourced stories across 7 regions:

- **Lead:** Spain votes today in a snap general election (29N) — 38.7m voters, 350 seats, PP ~30% vs PSOE ~29%, Vox ~18% — with a ballot-box illustration drawn in inline SVG.
- **Four medium stories:** Taiwan local elections + nuclear referendum passes (62%); tanker struck by a mine in the Strait of Hormuz; magnitude 5.0 earthquake off Los Angeles; Black Friday online spend hits a record $13.1bn.
- **World in Brief:** the other 45 stories in a 3-column grid, each with a region tag, a one-line summary, its source, and a confidence marker (● HIGH = multiple wires / official source, ◐ MEDIUM = single wire or claim).

Every story comes from the research file's 50 sourced stories; nothing is invented. Claims are worded as claims where the source does (e.g. Russia's drone figures, Iran's mine claims).

## Design

- Single self-contained HTML page (`src/frontpage.html`), rendered to PNG with headless Chrome over the DevTools protocol. All graphics are drawn in code (inline SVG/CSS) — no photographs, no copied artwork, no external URLs.
- Body text is 10px or larger throughout; the masthead, lead headline and brief grid are all legible at full size and at ~300px across.

## Files

- `entry.png` — the submitted image (1024×1024, ≤1 MiB)
- `src/frontpage.html` — the front page source
- `main.ts` — Node 22 (stdlib only, no network): validates `entry.png` and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`
- `README.md` — this file
- `NOTES.md` — evidence trail: date check and all 50 stories with region, source and confidence
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the payout wallet

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program prints one OK line with dimensions and byte size. It is deterministic: two runs write byte-identical output.
