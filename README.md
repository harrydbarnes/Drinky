# Drinky

A mobile-first, static party game. Open `index.html` or serve the folder with `python3 -m http.server 8000`.

## The Late Arrival

Pass one phone around as people arrive. Each person enters their name and answers five questions, then receives a secret mission or phrase. The first arrival gets a gentler task, arrivals two and three can get a medium task, and subsequent arrivals can get a harder task. Both comfort answers cap the difficulty, so choosing either low-key option keeps a task gentle. Later arrivals can swap their mission, and anyone can pass. The app cannot know who is last until everyone has arrived; arrival position is based on the order in which people join.

The shared-phone option is the default. The host can also invite a player to use their own phone: enter their name and share the individually generated link. Creating the link reserves the next position in arrival order, so create each link as that person arrives. A player opens the link and answers the same quiz on their own phone. The link works on the deployed site without accounts or a backend.

The host's arrival list and shared-phone missions stay in the host's browser. An invited player's mission stays in their own browser; they must use the same link and browser to retrieve it. Their quiz, completion and swaps are not synced to the host. The host cannot tell whether an invite was used, revoke an old link, or prevent it being reused on another device. Separate phones may receive the same mission. Players need a connection to load the site and links. This is convenient privacy, not secure access control. Use “Start a new day” to clear the host’s arrival list; this does not affect the rounds game or previously sent links. If browser storage is blocked, the app warns that progress cannot be saved.

## Rounds game

Add at least two players with distinct three-digit PINs, choose the maximum difficulty and adventurousness, and pass the phone for each turn. A read-aloud task is shared with the group. A secret task can be kept for later and completed from the PIN-protected Task Hub. PINs and all game data are stored locally and are not secure against someone with access to the browser data. Games are restored on the same device after a reload.

Players can skip anything and use any drink, including water. Challenges should be kept comfortable and respectful of other people and venues.

GitHub Actions checks the JavaScript and deploys the static site to GitHub Pages on pushes to `main`.
