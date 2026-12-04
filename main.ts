// Bitcoin price forecast for make.fun's "Bitcoin Prediction Price Tomorrow"
// bounty (Node 22, standard library only). The program writes one short
// forecast — a specific Bitcoin price in US dollars for the close of Sunday
// 6 December 2026, the day after entries close, plus the reasoning behind
// that number — to /output/entry.txt, where the sealed scorer gates it on
// UTF-8 text of 1 to 280 characters, not only whitespace.
//
// The call, grounded in the market as of the morning of Friday 4 Dec 2026
// (all figures from live price pages checked that morning, ~01:47 UTC):
//   - Bitcoin traded around $53,000-53,500, bouncing after the 3 Dec crash.
//   - On 3 Dec BTC fell to about $50,855, its lowest since August 2024, a
//     drop of roughly 11-14% on the day, after US warnings that AI advances
//     could break current encryption, with Amazon, Anthropic and Google
//     urging an encryption overhaul. About $2.6-2.8B of long positions were
//     liquidated in the rout.
//   - The crash broke the $59,000 base (2 Dec close $58,935; 3 Dec close
//     about $51,956). First meaningful recovery resistance sits at
//     $55,000-55,700, with the next at $57,300.
//   - Spot ETF outflows ran to a 5-day net of -$1.39B as of 2 Dec, and the
//     Fear & Greed index read 6 (extreme fear). BTC also dipped below its
//     realised price of about $52,860 during the sell-off.
// The bounce stalls under $55,700 while the quantum-fear overhang and the
// ETF outflow streak are unresolved, so the $50,855 low gets retested
// before any real recovery, and the close lands just above that low at
// $51,400. A close above $55,700 would prove the call wrong: it would mean
// the market had absorbed the quantum shock and reclaimed resistance.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// One definite call for the close of Sunday 6 December 2026.
const FORECAST =
  'Bitcoin closes Sunday 6 Dec at $51,400. The 3 Dec crash to $50,855 on US quantum-encryption warnings broke the $59,000 base; the bounce to ~$53,500 stalls under $55,700 resistance while ETF outflows hit $1.39B in 5 days. The low gets retested. Wrong if BTC closes above $55,700.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// The gate: UTF-8 text, 1 to 280 characters, not only whitespace.
const chars = [...FORECAST].length;
if (chars < 1 || chars > 280 || FORECAST.trim().length === 0) {
  throw new Error(`forecast is ${chars} characters, outside the 1-280 gate`);
}
writeFileSync(`${out}/entry.txt`, FORECAST, 'utf8');
console.log(`wrote ${out}/entry.txt (${chars} characters): BTC $51,400 at the 6 Dec close`);
