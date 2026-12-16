# Fastest Log Secret Redactor

[![Make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![Rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/silver-wren-74/log-secret-redactor-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![Reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/silver-wren-74/log-secret-redactor-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

`main.ts` (758 bytes, Node 22 stdlib only) masks API keys, emails, and card
numbers in a log file with the brief's three regex passes in exact order.
Revision pass: benchmarked utf8 vs latin1 round-trip on the 1.82 MB practice
log — latin1 with `_`/`@` guards was fastest (~95 ms avg in-process vs
~130-150 ms utf8) and byte-identical on all 4 kit examples.
