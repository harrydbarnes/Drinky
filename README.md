# Drinky

A mobile-first, static pub and matchday party game. Open `index.html` or serve the folder with `python3 -m http.server 8000`.

## The Late Arrival

Pass one phone around as mates arrive, or send someone a private phone link. Refreshing resumes an in-progress Late Arrival game on the arrivals list without revealing private cards. Pick a regular player or enter another name (and adjust the arrival time if someone rolled in earlier), set a four-digit PIN on the shared phone, answer five quick questions, and see a quick explanation before drawing a secret word, timed cue, or secret mission. The arrival list shows each shared-phone player’s completed cards, caught cards, skips used and VAR calls. Logged arrival times—and how far behind the first arrival each mate turned up—are shown on Today's Arrivals.

Cards scale across four tiers (`Warm-Up`, `Getting Tricky`, `Late Penalty`, and `Properly Late`):
- **1st arrival** starts at Tier 1; **2nd–3rd** at Tier 2; **4th–5th** at Tier 3; and **6th+** straight into Tier 4 (absurd words, two-word combos, say-it-twice challenges, and timed cues set to a weird minute like `3:41`).
- Comfort answers cap loud social missions without downgrading late-arrival secret words or timed cues.
- **Mark off & draw again:** Once you pull off a card, tap **Nailed it** (or **Got caught** if someone clocks you) to log it to your personal tally and draw a fresh card. Each nailed card steps your personal tier up by one.

Each player starts with three skips and earns two more for every two hours since their logged arrival. Unused skips carry over. The skip counter starts when this feature is introduced because earlier swaps were not recorded. Players or the host admin can record a VAR call when someone challenges another player; each caller can use at most two calls in any rolling 60-minute period. Records stay with the game on that device.

The host can invite a player to their own phone by creating an individual link (`?invite=...&arrival=...&name=...&time=...`) when that person arrives. Invited players keep everything privately on their own browser behind a tap-to-reveal privacy card instead of a PIN, and can mark off cards and draw new ones locally. Devices do not sync: the host cannot see guest cards, card totals, or check whether a link was opened.

## PINs and admin

PIN entry uses an on-screen button keypad rather than text/password inputs so mobile keyboards and password autofill never trigger. Late Arrival player PINs, the admin PIN, and the admin access log persist in browser storage on the shared phone, including after starting a new day. An admin can set a four-digit PIN to view Late Arrival cards/tallies and saved Rounds tasks, reset a player's PIN, or remove an arrival. Each admin visit is recorded and shown on the home and Late Arrival screens.

PINs deter casual peeking and are stored locally without encryption. Clearing browser data removes PINs, cards, and logs.

## Rounds game

Open **Set up a rounds game**, add at least two players with four-digit PINs via the on-screen keypad (saved three-digit PINs from earlier sessions still work in Task Hub), pick maximum difficulty and adventurousness, and pass the phone around the table. Read-aloud cards are shared with the table; fail-and-drink challenges let you mark **Passed** (0 sips) or **Took sips**; secret missions can be kept for later and completed from the PIN-protected Task Hub (tap your name, tap your PIN).

Players can skip anything and swap any sip for water. Keep challenges comfortable and respectful of other people and venues.

GitHub Actions checks the JavaScript syntax and deploys the static site to GitHub Pages on pushes to `main`.

The Late Arrival deck contains 454 cards. On a shared phone, cards seen by any player in the current game are excluded from new draws. If suitable cards run out, the game stops offering repeats. Older versions did not record every historical swap, so only history retained in the game can be excluded. Separate phones do not sync card history.

On each draw, choose a word, a mission or a wildcard. Wildcards can be words, missions or timed challenges. Skipping lets the player choose again and only consumes a skip when the new card is drawn.

Football bonuses are separate from the ordinary card. Each player can draw one word for the first half and one for the second. The first starts at 3pm; the second can be drawn from 3:45pm and starts at 4pm. Previously drawn full-time bonuses keep their original deadline. Players use the actual match whistle and mark the result themselves; there is no live match or whistle detection. A completed bonus adds one to the completed tally.

Accidental skips, VAR calls and caught results can be undone for 30 seconds on the same phone. This undo window is temporary and does not survive a refresh. The arrivals list indicates who has yet to draw their football bonus, and a clock-based half-time reminder appears around 3:45–4pm; use the actual match whistle.
