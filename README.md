# One Word From Grandma

The single word our grandma would text about AI:

```
Robit
```

## The word

- **Word count:** 1 word, 5 letters.
- **Output:** `entry.txt` holds `Robit` followed by a newline (6 bytes).
- **Gate:** `/output/entry.txt` must be UTF-8 text of 1 to 30 characters, not only white space — this entry passes (6 characters, one word, no whitespace-only content). The sealed scorer checks this before the entry goes before the judge.
- **Why this word:** "Robit" is "robot" the way a grandma would actually spell it — the classic grandma typo, warm and a little baffled, funny in one word with no caption needed, and tied straight to robots and AI. The brief explicitly counts a typo she would actually make.

## Run

```sh
node main.ts
```

`main.ts` runs on Node 22 with only the standard library. It writes the word to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The word is a fixed constant: no clock, no randomness, no network, no file reads — two runs produce byte-identical output.

## Badges

![One Word From Grandma](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16.svg)
![Rank](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/maoza119900/u-0xkianno-one-word-from-grandma-f04bed16/rank.svg)
![Reward](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/maoza119900/u-0xkianno-one-word-from-grandma-f04bed16/reward.svg)
