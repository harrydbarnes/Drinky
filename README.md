# Drinky

A mobile-first, static party game. Open `index.html` or serve the folder with `python3 -m http.server 8000`.

## The Late Arrival

Pass one phone around as people arrive. Pick a suggested player or enter another name. Each player sets a four-digit PIN on that phone and answers five questions, one card at a time, then receives a secret mission or word. The first arrival gets a gentler task, arrivals two and three can get a medium task, and subsequent arrivals can get a harder task. Both comfort answers cap the difficulty. A player can swap their mission or hide it and pass the phone. Tap their name and enter their PIN to see it again.

The host can invite a player to use their own phone: enter their name and share the individually generated link. Creating the link reserves the next position in arrival order, so create each link as that person arrives. The guest's mission and PIN stay in their own browser, and they need the same link and browser to retrieve the mission. No account or backend is required. Devices do not sync: the host cannot view invited players' missions, see whether a link was used, revoke it, or prevent reuse. Separate phones may receive the same mission. Players need a connection to load the site and links.

## PINs and admin

Player PINs, the admin PIN and the admin access log persist in browser storage on the phone, including after starting a new day. An admin can set their own PIN and view the Late Arrival missions and rounds-game task records stored on that phone. Each admin access is recorded and displayed on the Games and Late Arrival home screens. Admin can also reset a player's PIN and change the admin PIN. Admin cannot view missions held on other phones.

PINs deter casual peeking. They are stored locally and do not encrypt data or protect against someone inspecting or clearing browser storage. Clearing browser data also removes PINs, missions and the access log. If storage is blocked, creating a PIN or opening the admin view is unavailable because the PIN or access record cannot be saved. Existing arrival missions from previous versions remain available and can be protected by choosing a PIN when opening them.

## Rounds game

Add at least two players with distinct three-digit PINs, choose the maximum difficulty and adventurousness, and pass the phone for each turn. Suggested player names are provided; other players can be added. A read-aloud task is shared with the group. A secret task can be kept for later and completed from the PIN-protected Task Hub. Round-game PINs are separate from the Late Arrival PINs and all game data is stored locally. Games are restored on the same device after a reload, with Games shown first and a button to resume.

Players can skip anything and use any drink, including water. Challenges should be kept comfortable and respectful of other people and venues.

GitHub Actions checks the JavaScript and deploys the static site to GitHub Pages on pushes to `main`.
