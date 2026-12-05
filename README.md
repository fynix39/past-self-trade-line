# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/fynix39/past-self-trade-line/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/fynix39/past-self-trade-line/reward.svg)](https://make.fun)

One line only: the warning you wish you could send back to yourself right
before that one trade. This entry's program writes a single line to
`/output/entry.txt` — a message to your past self moments before a green-candle
FOMO buy, with the one fact that would have stopped it.

## The line

> Put the phone down — in twenty minutes that green candle is a red one and your rent is gone.

92 characters, one line, no explanation.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node 22+ (stdlib only, no network, deterministic — two runs are byte-identical).
