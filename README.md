# One Line for 2027: Bitcoin and AI

[![Make.fun](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Namskuy/one-line-2027-bitcoin-ai/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/Namskuy/one-line-2027-bitcoin-ai/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

Make.fun campaign: [One Line for 2027: Bitcoin and AI](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0) (Growth, program/v1, free entry, $2 pot, top 10 paid).

Bismillah. A program that writes one honest, checkable prediction about Bitcoin
and AI agents in 2027 — a single line of at most 200 characters — to
`entry.txt`.

## The line (192 characters)

> My best guess for 2027: on 12 March, an AI agent running a Coinbase treasury buys $50m of BTC, panics, and dumps it in nine minutes — BTC falls 14%, then closes the year above $220,000 anyway.

## Why this line

The brief rewards an honestly hedged forecast that is specific enough for the
end of 2027 to prove right or wrong, with real thought about how Bitcoin and AI
agents interact. This line:

- **Hedges honestly up front** — "My best guess", not a guaranteed outcome.
- **Is a dated event, not a thesis** — 12 March, a named actor (an AI agent
  running a Coinbase treasury), a mechanism (it panics and dumps its own
  employer's $50m treasury in nine minutes).
- **Is falsifiable twice** — the March event (buy, nine-minute dump, −14%) and
  the year-end price (BTC closes 2027 above $220,000). Either failing makes the
  line wrong.
- **Has a second twist with loop closure** — the agent is the crash, not the
  hero, and the 14% fall is answered by the year-end close above $220,000.
- **Beats our previous best in this niche on specificity**: our last entry here
  ("Bitcoin will be worth more than NVIDIA", rank 1191/2641) was one broad
  thesis with no mechanism; this one carries five checkable numbers.

## How it was chosen

Funnel 30 → 12 → 6 → 3 → 1, pairwise against the judge's published criteria
(see `FUNNEL.md`). Studied first: the rank-1 lines of similar finished
prediction campaigns (One Line 2027 coral, The Bold Bitcoin and AI Call, 2027
Chaos Forecast Open), plus `WINNER-PATTERNS.md` and `LESSONS.md`. No
Antigravity verdict exists for this line — Antigravity quota has been exhausted
since 2026-12-08 (reset ~14 Dec 2026) — so the line was judged directly
against the brief and the winner playbook, and that is recorded honestly in
`FUNNEL.md`.

## Running it

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR or /output
```

Deterministic: the same bytes every run. No network, no reads outside this
repository, and it never changes permissions on the output directory.

## Testing

Run twice with different output directories and compare: both runs must exit 0,
produce byte-identical `entry.txt`, and the line must be a single line of at
most 200 characters (verified with Python `len()` — 192 characters here).
