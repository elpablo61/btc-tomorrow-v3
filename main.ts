// BTC Tomorrow v3 — sharpest price call.
// Live price: $46,382.45 (Finnhub, Binance BTC/USDT, 2026-12-08 16:53:32 UTC
// = 23:53:32 WIB 8 Dec 2026). Day 8 Dec UTC: open $47,524.04, high
// $48,266.67, low $46,191.05, change -2.40%. Price sitting just above the
// day's low after a sharp intraday drop from ~$47,800.
// Thesis: bounce off today's $46,191 low — shorts cover and dip buyers defend
// the flush — reclaiming the day's open around $47,500. Invalidated just
// under today's low at $46,100.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Tomorrow BTC bounces off today's $46,191 low and reclaims $47,500 as late shorts cover and spot dip buyers defend the flush after the -2.4% drop. The call dies if BTC trades below $46,100.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
