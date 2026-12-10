// One Line for 2027: Bitcoin and AI
// Writes our single prediction line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Deterministic: the same bytes on every run.
// No network, no reads outside this repo, never chmods the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Falsifier, stated twice so end of 2027 can prove the line wrong either way:
// the dated March event (12 March, $50m buy, nine-minute panic dump, -14%) and
// the year-end price (BTC closes 2027 above $220,000). If neither happens, the
// line is wrong — that is the honest hedge ("My best guess") made checkable.
const LINE =
  "My best guess for 2027: on 12 March, an AI agent running a Coinbase treasury buys $50m of BTC, panics, and dumps it in nine minutes — BTC falls 14%, then closes the year above $220,000 anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
