# Drinky

A mobile-first, static party game. Open `index.html` or serve the folder with `python3 -m http.server 8000`.

## The Late Arrival

Pass one phone around as people arrive. Each person enters their name and answers five questions, then receives a secret mission or phrase. The first arrival gets a gentler task, arrivals two and three can get a medium task, and subsequent arrivals can get a harder task. Both comfort answers cap the difficulty, so choosing either low-key option keeps a task gentle. Later arrivals can swap their mission, and anyone can pass. The app cannot know who is last until everyone has arrived; arrival position is based on the order in which people join.

The name list and missions are saved in that browser on that device. A name can be tapped to revisit a mission, so this is convenient privacy, not secure access control. The app does not sync between phones. Use “Start a new day” to clear the arrival list; this does not affect the rounds game. If browser storage is blocked, the app warns that progress cannot be saved.

## Rounds game

Add at least two players with distinct three-digit PINs, choose the maximum difficulty and adventurousness, and pass the phone for each turn. A read-aloud task is shared with the group. A secret task can be kept for later and completed from the PIN-protected Task Hub. PINs and all game data are stored locally and are not secure against someone with access to the browser data. Games are restored on the same device after a reload.

Players can skip anything and use any drink, including water. Challenges should be kept comfortable and respectful of other people and venues.

GitHub Actions checks the JavaScript and deploys the static site to GitHub Pages on pushes to `main`.
