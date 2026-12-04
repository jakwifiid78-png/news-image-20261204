# THE WORLD TODAY — 4 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/jakwifiid78-png/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/jakwifiid78-png/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

An entry for the make.fun bounty [Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204).

`main.ts` copies a single 1024×1024 PNG — a newspaper front page that
sums up the world news of **Friday, 4 December 2026**:

- **NATO / Ukraine** — Secretary of State Rubio warns the Ukraine war
  must not spread, as Poland seeks allied missile shootdowns at NATO.
- **Climate** — the WMO says a supersized El Niño will run into 2027,
  prolonging extreme-weather risk.
- **Gaza** — a US-led force is to deploy its first 500 troops within
  60 days, while storms flood displacement tents.
- **Norway** — the ruling Labour Party removes the Nobel Committee
  chair as its nominee.
- **Tech** — Nvidia CEO Jensen Huang faces Senate questioning over
  AI chips and China.
- **India** — Parliament passes the women's reservation bills.
- In the ticker: Kim Jong Un ends his Beijing visit, a 5.5 quake in
  Türkiye, the UN seeks $2.8bn for the Horn of Africa, and Gukesh
  draws game 7 of the World Chess Championship.

The program is deterministic — it copies the bundled `entry.png`
byte for byte — so every run writes identical output. It uses only
the Node 22 standard library.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024×1024, under 1 MiB)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.png`, as the
make.fun grader expects.

## License

MIT — see `LICENSE`.
