# Vibe Check — make.fun entry

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![repo](https://img.shields.io/badge/repo-makefun--vibe--check-blue)](https://github.com/1WEIpeng1/makefun-vibe-check)

Entry for the [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b) bounty on make.fun (sponsor u-pucuys, $2 prize pool).

## The line

> My codebase has the vibe of a hoarder's garage: forty half-finished bounties, a mountain of kit tarballs, and a file proudly named final-final-v2.

One sentence, 146 characters. See [STRATEGY.md](STRATEGY.md) for why this line.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), then reads it back and requires byte equality before exiting.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
