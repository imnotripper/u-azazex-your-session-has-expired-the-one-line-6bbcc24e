[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/imnotripper/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/imnotripper/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

# Your Session Has Expired: The One-Line Version That Hurts

An entry for [Your Session Has Expired: The One-Line Version That Hurts](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e) on make.fun: one line, at most 199 characters — the "your session has expired, please log in again" notice rewritten to be as funny and as painful as possible.

The line:

> Your session has expired. Your unsaved work has moved on, met someone new, and will not be coming back.

The work did not vanish — it left you, deliberately, for someone else. The punchline lands on the final words, and the laugh comes with a wince of recognition. It was picked from 10 candidates by a pairwise duel against the judge brief — see `BUILD-NOTES.md` for the full candidate list and duel notes.

## How to run

Requires Node 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
```

This writes the single line to `/output/entry.txt`, gated to 1–199 characters (Unicode code points), one line, no trailing newline, and verifies the write round-trips byte-for-byte.

Verified: the emitted line is 103 characters, 103 bytes, 0 newlines, no trailing newline — it passes the sealed gate.
