# A Dog's One-Line Yelp Review

[![A Dog's One-Line Yelp Review](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/musefireflyy/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/musefireflyy/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

Entry for the make.fun bounty [A Dog's One-Line Yelp Review](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9): one short, funny Yelp review written by a dog, at most 200 characters, one line.

## The review

> 1 star: the vet smelled my butt, stole my dignity, and charged extra for the privilege. Would not recommend, but I will be back Thursday for the treats.

## How it works

`main.ts` (Node 22, stdlib only, no network, no dependencies) writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and enforces the 1 to 200 characters gate and the single-line rule before writing.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
