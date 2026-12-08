# BTC Tomorrow v3 — Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/elpablo61/btc-tomorrow-v3/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/elpablo61/btc-tomorrow-v3/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A small program for [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) on make.fun. It writes a one-to-two sentence BTC call for tomorrow — direction, price path, one key catalyst, and an exact invalidation level — to `/output/entry.txt`.

## The call

> Tomorrow BTC bounces off today's $46,191 low and reclaims $47,500 as shorts cover and dip buyers defend the flush after the -2.4% drop. The call dies if BTC trades below $46,100.

Thesis: after the sharp intraday drop to $46,191 (live $46,382.45 at 23:53 WIB 8 Dec 2026), shorts cover and dip buyers defend the low, lifting BTC back to the day's open around $47,500. Invalidated just under today's low at $46,100.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`).
