# Funniest Cat Voicemail Greeting

[![make.fun · u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/gp897318-beep/g290-cat-voicemail/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/gp897318-beep/g290-cat-voicemail/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)

A make.fun entry: the funniest voicemail greeting a cat would record, written to `/output/entry.txt`.

> Meow. This is Biscuit. I pushed your phone off the counter and I'm not sorry. Leave a message. Or don't. I don't care.

The greeting is 118 characters — inside the competition gate of 1–120 characters, a single line,
no trailing newline. It was picked as the winner of 10 compared variants
(see `cat-voicemail-variants.md` in the work folder): it reads unmistakably as a voicemail
greeting recorded by a cat, the joke comes from the most cat-specific habit there is
(knocking things off the counter), the cat has a clear dismissive attitude of its own,
and the punch — "Or don't. I don't care." — lands fast when spoken aloud.

## Run

```sh
node main.ts
```

Writes the greeting to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set)
and verifies it round-trip against the gate.
