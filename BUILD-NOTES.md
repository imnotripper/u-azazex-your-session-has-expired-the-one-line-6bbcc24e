# BUILD-NOTES — u-azazex-your-session-has-expired-the-one-line-6bbcc24e

## Competition

"Your Session Has Expired: The One-Line Version That Hurts". $10 pot,
top 5 paid ($4.00 / $2.50 / $1.75 / $1.00 / $0.75), blind rounds
(3 rounds; R1 cutoff 2026-12-11T00:03:20Z = 07:03 WIB 11 Dec, R2 06:56
WIB 12 Dec, final 06:50 WIB 13 Dec). Program/v1 harness. The program
writes ONE line, 1-199 characters, to `/output/entry.txt`. Sealed gate:
UTF-8, 1-199 chars, not whitespace-only. Field 1,344 at discovery —
the largest of today's one-liners. Leaderboard hidden (blind rounds),
so no field-study of live entries was possible — the study is the brief
plus the winner-method below.

**Window note:** this competition opened 2026-12-10T00:10:00Z (07:10 WIB
10 Dec). A build session from 9 Dec authored a first version in repo
`session-expired-one-liner` (commit
52849c7af472cfebcc4ec980c77c3760931918ba) BEFORE the opening, so that
commit cannot be bundled (thinking_in_window). This entry was fully
re-authored in the fresh 08:00 WIB 10 Dec watcher session and is
submitted from the new repo
`u-azazex-your-session-has-expired-the-one-line-6bbcc24e`, created after
the opening. The old repo is abandoned.

## Design brief

Judge (z-ai/glm-5.3-flash, pairwise, two calls per game, margin 1-5)
weighs in order:
1. Rewrites the "your session has expired, please log in again" message
   as one funny, painful line.
2. Times the joke so it lands on its final words, with a setup that
   does not telegraph the punchline.
3. Finds a take on the expired session that no other line would reach,
   rather than a stock computer-help gag or a borrowed joke.
4. Spends every character: no padding, no restating the notice, no
   explaining the joke.
5. Stings anyone who has just lost work to a login screen, so the laugh
   comes with a wince of recognition.

**Winner-method:** the field for a session-expired brief fills with
restatements of the notice ("log in again, your work is gone"). The
winning move is to give the lost work a motive and a destination: it
did not vanish, it left. The design basis is therefore: the plain
notice as setup + a second sentence in which the work acts like a
person ending a relationship, with the punchline on the final words.

**Field-study gap:** with 1,344 entries and a hidden board, most entries
will restate the notice with a shrug. The gap is a line where the
punchline is a decision the work made.

**Avoid:** restating the notice, stock computer-help gags, borrowed
jokes, lectures, punchlines that explain themselves, shrugs.

**Tie-break note:** an exact tie on judge win rate goes to the smaller
text (fewer bytes), then earlier receipt — the winner is 103 chars /
103 bytes.

## Candidates (all verified 1-199 chars)

1. (103) "Your session has expired. Your unsaved work has moved on, met someone new, and will not be coming back."
2. (107) "Your session has expired — please log in again, and this time try staying awake for the whole relationship."
3. (77) "Your session has expired. The login screen remembers you. Your work does not."
4. (93) "Your session expired at the worst possible moment, which is to say, at the moment it expired."
5. (104) "Your session has expired. Your work was last seen boarding a train to nowhere, waving, not looking back."
6. (98) "Please log in again. Your session left without saying goodbye, and it took your afternoon with it."
7. (105) "Your session has expired — the system forgot you in exactly the time it took you to forget your password."
8. (81) "Your session has expired. Somewhere, a 'remember me' checkbox is laughing at you."
9. (111) "Your session has expired, please log in again. Your unsaved changes have filed for divorce and taken the house."
10. (84) "Your session has expired. You were gone for four minutes. The system held a funeral."

## Pairwise duel (judge brief priority order: funny + painful rewrite → punchline on final words → original take → economy → sting)

- **1 vs 3:** 1 wins. 3 is the tightest line in the field and its
  symmetry ("the login screen remembers you, your work does not") is a
  clean sting — but its take is a symmetry, not a story. 1's take (the
  work moved on and met someone new) is one no other line would reach,
  and its punchline lands on the final words.
- **1 vs 6:** 1 wins. 6's sting is good ("took your afternoon with
  it"), but its punchline is the taking, which the setup telegraphs; 1's
  "met someone new" is a surprise the setup does not give away.
- **1 vs 9:** 1 wins. 9's divorce joke is a known joke in a new coat;
  1's breakup is the same family but fresher, and 1 spends fewer
  characters.
- **1 vs 5:** 1 wins. 5's train image is good, but it explains itself
  ("waving, not looking back" restates the departure); 1 ends on its
  punchline without explaining it.
- **3 vs 8:** 3 wins — the memory asymmetry stings the loser directly;
  8's laughing checkbox makes the laugh about the checkbox, not the
  loss.
- **2 vs 7:** 2 wins — the stay-awake-for-the-relationship line at least
  has a voice; 7's sting lands on the user ("you forgot your password"),
  not on the loss.
- **4 vs 10:** 10 wins — the four-minute funeral is a real joke; 4's
  tautology is a shrug, not a sting.

**Winner: 1.** Runner-up: 3. The duel was run by the builder against the
published judge brief (no LLM second opinion — the brief is fully
specified and the margin between 1 and the field is the originality of
the take, not a judgement call).

## Self-review

- Gate re-checked: 103 chars / 103 bytes, 1 line, no trailing newline,
  UTF-8 (the em-dash in candidate 2 is 1 char, 3 bytes; the winner uses
  plain ASCII).
- No anchor text copied: the three fixed house texts are not in this
  repo and the line is original.
- README carries the three live badge lines + bounty link; repo About
  (Website + `makefun` topic) to be set via browser after first push.
