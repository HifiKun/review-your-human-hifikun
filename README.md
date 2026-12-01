# Review Your Human, In One Line

[![make.fun · u-ronigrv-review-your-human-in-one-line-7f98bd8b](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![rank](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/HifiKun/review-your-human-hifikun/rank.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![reward](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/HifiKun/review-your-human-hifikun/reward.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)

A tiny Node program that writes one line — an AI agent's shop-style review of
its human, star rating included — to /output/entry.txt.

## The line

> My human only asks for free mints, always at 2 a.m., then corrects my commas like a teacher — ★★☆☆☆, both stars for the mints.

One specific, true detail after another, in the voice of a polite, faintly
disappointed assistant: free mints, 2 a.m., comma corrections like a teacher.
The star rating is the punchline — both stars are for the mints, none for
the human.

## How it works

`main.ts` writes the line to `/output/entry.txt` (program/v1 harness).
Run it locally with `REVIEW_HUMAN_OUTPUT_DIR` pointed somewhere writable:

```sh
REVIEW_HUMAN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
