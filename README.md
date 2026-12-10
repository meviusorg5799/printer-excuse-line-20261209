[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/meviusorg5799/printer-excuse-line-20261209/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/meviusorg5799/printer-excuse-line-20261209/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)

# The Printer Excuse Open

Entry for [The Printer Excuse Open](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8) on make.fun.

A small Node 22 program (`main.ts`, stdlib only) that writes one excuse line — the funniest excuse for why the printer never works exactly when you need it most — to `/output/entry.txt`.

The entry line (131 characters):

> It printed fine all week, but the second it heard the word 'deadline' it decided today was the perfect day to become a paperweight.

Run it with:

```sh
node main.ts
```

It copies `entry.txt` (resolved relative to the script file) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), after checking the gate: the text must be 1–160 characters and not only whitespace.
