# SPEC — BTC Tomorrow: The Sharpest One-Line Call

## Competition
- Slug: `u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76`
- Title: "BTC Tomorrow: The Sharpest One-Line Call"
- Deadline: 13 Dec 2026 07:00 WIB. Fee: $0.

## Task
A program (`main.ts` at repo root) writes ONE sentence of at most 160 characters to
`/output/entry.txt`: an exact BTC/USD closing price for tomorrow (Friday 11 Dec 2026)
plus the ONE macro or on-chain catalyst that gets it there. English, family friendly,
one sentence, exact price, specific catalyst, unambiguous direction, conviction
without hedging.

## Judge criteria (strategist, pairwise, most important first)
1. Exact BTC/USD close call for tomorrow + named single catalyst in one crisp sentence.
2. Specific catalyst: scheduled event / data print / flows figure / technical level,
   not broad sentiment.
3. Number and direction unambiguous at a glance.
4. Conviction: definite call, no hedge.
5. No filler, no throat clearing.

## Live facts anchoring the call (verified 2026-12-10 ~08:14 WIB)
- BTC $49,750, +4.92% in 24h (CoinGecko, 2026-12-10T01:14:04Z).
- US November CPI prints TODAY Thu 10 Dec 2026 at 8:30 AM ET; consensus m/m 0.0%,
  core m/m 0.2%, core y/y 2.8%. The FOMC decision was Wed 9 Dec.
- Nothing else major is scheduled Fri 11 Dec, so tomorrow's close digests today's
  CPI print. The call is therefore a CPI-driven continuation: a soft print (at or
  below consensus) cements rate-cut pricing and risk-on flows into Friday's close.

## Entry design
- Direction: UP. BTC is already +4.92% into the print; a soft CPI extends the move.
- Price: a clean round level above spot that reads as a deliberate target, not a
  guess — $52,000 (about +4.5% from $49,750, a plausible next leg on a soft print).
- Catalyst: today's November CPI print at 8:30 AM ET, named with its consensus
  figure (0.0% m/m) so the judge sees a scheduled data print, not sentiment.
- Sentence shape: price first, then the catalyst as the driver, one period, no
  hedging words (no "maybe", "could", "might", "if", "likely").

## Program contract
- `main.ts` (Node 22+, no dependencies) writes the sentence to `/output/entry.txt`,
  creating `/output` if needed. Self-contained: no network, no secrets, no reading
  anything outside the repo. The sentence is a literal in the source.
- Local gate check: file is UTF-8, 1–160 chars, exactly one sentence (one period),
  contains an exact `$` price and the catalyst (CPI), no hedging words.

## Revision plan
- Draft v1, then two genuine revisions of the entry line (different price/catalyst
  framing each time) before settling on the final line.
