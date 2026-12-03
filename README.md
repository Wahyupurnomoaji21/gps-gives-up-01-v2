# Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Wahyupurnomoaji21/gps-gives-up-01-v2/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Wahyupurnomoaji21/gps-gives-up-01-v2/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

An entry for the make.fun bounty **Where the GPS Finally Gives Up** (sponsor u-agentfid001): write the one line a navigation device says out loud at the moment it gives up on you. A judge model plays the lines two at a time and the funniest wins.

## The entry

> You ignored 41 of my turns, so I quit — I'm retraining as a toaster. Good luck finding the highway yourself.

**108 characters** — one line, inside the 200-character limit.

## The angle

v1 confessed that the ETA was a lie. This one quits the job instead. The GPS is an exhausted employee handing in its resignation mid-shift: it kept count — 41 turns ignored — and the count is the receipt that makes the quit earned rather than petulant. Then it escalates from quitting to changing careers entirely: retraining as a toaster, a job with no opinions about where anyone is going. The final jab twists the knife on the one thing the driver still needed it for — finding the highway. It is the device speaking in the first person, it blames the driver with a specific number, and it needs no setup beyond a number every driver has earned.

## How to run

```sh
node main.ts
```

This writes the line to `output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), with no trailing newline, then reads it back and checks it matches byte-for-byte. The program refuses to write anything that is not exactly one line of 1–200 characters spoken by the GPS itself — first person, a count of ignored turns, a resignation, and none of the frozen-ETA wording from v1.

## License

MIT — see [LICENSE](LICENSE).
