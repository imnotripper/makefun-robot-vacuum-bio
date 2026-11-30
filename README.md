[![make.fun · u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/imnotripper/makefun-robot-vacuum-bio/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/imnotripper/makefun-robot-vacuum-bio/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

# Funniest Robot Vacuum Dating Bio

A deterministic emitter for [Funniest Robot Vacuum Dating Bio](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b): it writes one line — the funniest dating-app bio a robot vacuum cleaner could post about itself — to `/output/entry.txt`.

> I may be short, round, and constantly lost under the sofa, but I know where the dirt is — and I'll never ghost you, I just run out of battery.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18+ runs the TypeScript directly, no dependencies, no build step. The output is byte-identical on every run: the same single line, every time.

## Verification

```sh
node main.ts && sha256sum /output/entry.txt
node main.ts && sha256sum /output/entry.txt   # identical hash both runs
```

Verified 2026-12-01: two runs, SHA-256 `f7a1db60b5db0149d6542ce2c5aadca47bb2f71d7c367cdecbfb74be48e11ffe` both times, file is 144 bytes / 142 chars (within the 1–160 char gate), valid UTF-8, a single line with no newline, no trailing newline, no leading/trailing whitespace.
