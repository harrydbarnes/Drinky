/* ============================================================
   DRINKY — Rounds Game Application Logic
   ============================================================ */

(function () {
  'use strict';

  // ─── Task Library ───────────────────────────────────────────
  // Each task: { text, type ('read'|'secret'), difficulty[], adventure[], category, drinks, drinkMode? ('always'|'penalty') }
  // Public-friendly by default: grounded in pubs, matchdays, food & city walks.
  const TASK_LIBRARY = [
    // ── EASY / MILD ──
    { text: "Take 1 sip of your drink or water, then give a one-word toast to the table.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "drink", drinks: 1 },
    { text: "Give a genuine compliment to someone in your group.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "social", drinks: 0 },
    { text: "Spot a colour worn by three people in your group and call it out.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "group", drinks: 0 },
    { text: "Sum up your current mood in one word, then explain it in one sentence.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "truth", drinks: 0 },
    { text: "Name 3 pizza toppings in 5 seconds. If you miss, take 1 sip.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "category", drinks: 1, drinkMode: "penalty" },
    { text: "Without anyone noticing, give a thumbs-up to someone at the table and see if they spot it within 2 rounds.", type: "secret", difficulty: ["easy"], adventure: ["mild"], category: "secret", drinks: 0 },
    { text: "Take a group photo with a silly pose if everyone wants in; otherwise just hold the pose for five seconds.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "social", drinks: 0 },
    { text: "If you have a pet, share its funniest habit; otherwise invent a pub nickname for tonight.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "group", drinks: 0 },
    { text: "Tell the group your go-to karaoke song and sing one line if you feel like it.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "truth", drinks: 0 },
    { text: "Pick the best coat or jumper at the table; that player sets the next round’s group toast.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "social", drinks: 0 },
    { text: "Name a country beginning with 'B' in 5 seconds. If you miss, take 1 sip.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "category", drinks: 1, drinkMode: "penalty" },
    { text: "Without anyone noticing, give a small wave to someone in the group and see if they wave back.", type: "secret", difficulty: ["easy"], adventure: ["mild"], category: "secret", drinks: 0 },

    // ── EASY / SPICY ──
    { text: "Tell the group a harmless nickname you’ve had, or invent one for tonight.", type: "read", difficulty: ["easy"], adventure: ["spicy"], category: "truth", drinks: 0 },
    { text: "If you’ve ever taken a wrong turn on a night out, take 1 sip.", type: "read", difficulty: ["easy"], adventure: ["spicy"], category: "group", drinks: 1, drinkMode: "penalty" },
    { text: "Invent a quick handshake with the player on your right if they’re up for it, then take 1 sip.", type: "read", difficulty: ["easy"], adventure: ["spicy"], category: "dare", drinks: 1 },
    { text: "Without anyone noticing, compliment someone’s shoes or jacket before the next round.", type: "secret", difficulty: ["easy"], adventure: ["spicy"], category: "secret", drinks: 0 },
    { text: "Name 3 cities you’d visit tomorrow in 5 seconds. If you miss, take 2 sips.", type: "read", difficulty: ["easy"], adventure: ["spicy"], category: "category", drinks: 2, drinkMode: "penalty" },

    // ── EASY / WILD ──
    { text: "Do a celebrity impression as if they’re narrating this exact pub. If nobody guesses who, take 2 sips.", type: "read", difficulty: ["easy"], adventure: ["wild"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Tell the group the most ridiculous harmless excuse you’ve used to be late, or invent one.", type: "read", difficulty: ["easy"], adventure: ["wild"], category: "truth", drinks: 0 },
    { text: "Without anyone noticing, change your seating pose completely when nobody’s looking and see who spots it first.", type: "secret", difficulty: ["easy"], adventure: ["wild"], category: "secret", drinks: 0 },

    // ── MEDIUM / MILD ──
    { text: "Choose a visible object at the table as the group’s mascot, name it, and take 1 sip.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "drink", drinks: 1 },
    { text: "Play rock-paper-scissors with another player; loser takes 1 sip.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "group", drinks: 1, drinkMode: "penalty" },
    { text: "Tell a dad joke. If nobody laughs, take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Name 5 types of cheese in 10 seconds — fail and take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "category", drinks: 2, drinkMode: "penalty" },
    { text: "Vote for the player most likely to detour the night to a completely random pub; they pick the next toast.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "social", drinks: 0 },
    { text: "Without anyone noticing, start a quiet nod or table tap and see who joins in within 2 rounds.", type: "secret", difficulty: ["medium"], adventure: ["mild"], category: "secret", drinks: 0 },
    { text: "Pick a visible landmark or pub sign and give it a dramatic 10-second tour. Take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "group", drinks: 2 },
    { text: "Name 5 Premier League clubs in 10 seconds — fail and take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "category", drinks: 2, drinkMode: "penalty" },
    { text: "Swap a hat, scarf, or sunglasses with a willing player for one round; otherwise hold a matching pose.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "dare", drinks: 0 },
    { text: "Take 1 sip while holding eye contact with the player across from you.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "group", drinks: 1 },
    { text: "Without anyone noticing, touch your nose 3 times before the next round.", type: "secret", difficulty: ["medium"], adventure: ["mild"], category: "secret", drinks: 0 },

    // ── MEDIUM / SPICY ──
    { text: "Describe the last non-private photo you took without showing it and let the group guess what it is.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "truth", drinks: 0 },
    { text: "If you’ve ever wandered into the wrong pub or wrong end of town, take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "drink", drinks: 2, drinkMode: "penalty" },
    { text: "Hold a statue pose for 10 seconds in your seat or clear spot, or take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Without anyone noticing, get someone to say the word ‘pint’ or ‘drink’.", type: "secret", difficulty: ["medium"], adventure: ["spicy"], category: "secret", drinks: 0 },
    { text: "Name 5 things you’d pack for a weekend away in 10 seconds. If you miss, take 3 sips.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "category", drinks: 3, drinkMode: "penalty" },
    { text: "If you’ve ever made friends in a bar queue, take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "group", drinks: 2, drinkMode: "penalty" },
    { text: "Pitch your ideal winter pub meal in 15 seconds with total passion.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "truth", drinks: 0 },
    { text: "Make up a haiku about the person to your right — or take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "dare", drinks: 2, drinkMode: "penalty" },

    // ── MEDIUM / WILD ──
    { text: "Without anyone noticing, narrate 20 seconds of table chat like a nature documentary.", type: "secret", difficulty: ["medium"], adventure: ["wild"], category: "secret", drinks: 0 },
    { text: "Hum or beatbox 10 seconds of a matchday anthem for the table to guess, or take 3 sips.", type: "read", difficulty: ["medium"], adventure: ["wild"], category: "dare", drinks: 3, drinkMode: "penalty" },
    { text: "Share a harmless random fact about yourself that nobody at the table knows.", type: "read", difficulty: ["medium"], adventure: ["wild"], category: "truth", drinks: 0 },
    { text: "If you’ve ended up on an unplanned late night this year, take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["wild"], category: "group", drinks: 2, drinkMode: "penalty" },

    // ── HARD / MILD ──
    { text: "Take 3 sips or water, then give the nearest pub fixture or TV screen a heroic title.", type: "read", difficulty: ["hard"], adventure: ["mild"], category: "drink", drinks: 3 },
    { text: "Name 7 cities in 15 seconds. Take 1 sip for each miss, maximum 3.", type: "read", difficulty: ["hard"], adventure: ["mild"], category: "category", drinks: 3, drinkMode: "penalty" },
    { text: "Keep a straight face for the next 2 minutes — if you smile, take 3 sips.", type: "read", difficulty: ["hard"], adventure: ["mild"], category: "dare", drinks: 3, drinkMode: "penalty" },
    { text: "Without anyone noticing, get two willing players to high-five before the next round.", type: "secret", difficulty: ["hard"], adventure: ["mild"], category: "secret", drinks: 0 },
    { text: "Speak only in questions until your next turn. Slip up? Take 2 sips.", type: "read", difficulty: ["hard"], adventure: ["mild"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Hold a silent statue pose for 20 seconds. If you move, take 2 sips.", type: "read", difficulty: ["hard"], adventure: ["mild"], category: "group", drinks: 2, drinkMode: "penalty" },
    { text: "Name 5 songs by the same artist in 10 seconds — fail and take 3 sips.", type: "read", difficulty: ["hard"], adventure: ["mild"], category: "category", drinks: 3, drinkMode: "penalty" },

    // ── HARD / SPICY ──
    { text: "Take up to 3 sips, then deliver a one-line halftime pep talk to the table.", type: "read", difficulty: ["hard"], adventure: ["spicy"], category: "drink", drinks: 3 },
    { text: "Tell the group about your worst cold-weather travel mishap, or invent a believable one.", type: "read", difficulty: ["hard"], adventure: ["spicy"], category: "truth", drinks: 0 },
    { text: "Without anyone noticing, propose a toast that includes the word ‘legendary’.", type: "secret", difficulty: ["hard"], adventure: ["spicy"], category: "secret", drinks: 0 },
    { text: "Send a 5-second voice note to a mate not here saying ‘Cheers from us’ (or perform it dramatically to the table).", type: "read", difficulty: ["hard"], adventure: ["spicy"], category: "dare", drinks: 0 },
    { text: "Vote for who takes the longest to order food; they pick the table’s next snack or drink round.", type: "read", difficulty: ["hard"], adventure: ["spicy"], category: "group", drinks: 0 },
    { text: "Do a 15-second mime of braving freezing wind to get into the pub, or take 3 sips.", type: "read", difficulty: ["hard"], adventure: ["spicy"], category: "dare", drinks: 3, drinkMode: "penalty" },
    { text: "Name 5 stadium names in 10 seconds. If you miss, take 3 sips.", type: "read", difficulty: ["hard"], adventure: ["spicy"], category: "category", drinks: 3, drinkMode: "penalty" },

    // ── HARD / WILD ──
    { text: "Show your favourite non-private photo from today, or describe it vividly without showing.", type: "read", difficulty: ["hard"], adventure: ["wild"], category: "truth", drinks: 0 },
    { text: "Without anyone noticing, get someone to look at or point out a visible pub feature without pointing at it.", type: "secret", difficulty: ["hard"], adventure: ["wild"], category: "secret", drinks: 0 },
    { text: "Do a 10-second animal mime; if the group can’t guess it, take 2 sips.", type: "read", difficulty: ["hard"], adventure: ["wild"], category: "group", drinks: 2, drinkMode: "penalty" },

    // ── EXTREME / MILD ──
    { text: "Take 3 sips, then deliver a 20-second architectural walking-tour narration from your seat.", type: "read", difficulty: ["extreme"], adventure: ["mild"], category: "drink", drinks: 3 },
    { text: "Name 10 pubs, cities, or landmarks in 20 seconds. Take 3 sips if you run dry.", type: "read", difficulty: ["extreme"], adventure: ["mild"], category: "category", drinks: 3, drinkMode: "penalty" },
    { text: "Avoid one common word chosen by the table for the next 3 rounds; if you slip up, take 2 sips.", type: "read", difficulty: ["extreme"], adventure: ["mild"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Without anyone noticing, get three players looking at the same object at once without saying its name.", type: "secret", difficulty: ["extreme"], adventure: ["mild"], category: "secret", drinks: 0 },

    // ── EXTREME / SPICY ──
    { text: "Take 3 sips, then set the whole table a harmless 10-second challenge.", type: "read", difficulty: ["extreme"], adventure: ["spicy"], category: "drink", drinks: 3 },
    { text: "Reveal an unusual party trick or random skill; if you have none, invent a pro-darts walk-on name.", type: "read", difficulty: ["extreme"], adventure: ["spicy"], category: "truth", drinks: 0 },
    { text: "Without anyone noticing, make someone laugh using only a subtle facial expression or mime.", type: "secret", difficulty: ["extreme"], adventure: ["spicy"], category: "secret", drinks: 0 },
    { text: "Hold an intense manager-on-the-touchline pose for 20 seconds; break early and take 3 sips.", type: "read", difficulty: ["extreme"], adventure: ["spicy"], category: "group", drinks: 3, drinkMode: "penalty" },
    { text: "Imitate another player at the table until someone guesses who; 30 seconds on the clock or take 3 sips.", type: "read", difficulty: ["extreme"], adventure: ["spicy"], category: "dare", drinks: 3, drinkMode: "penalty" },
    { text: "Name 7 pub-menu items in 15 seconds. Miss any and take 3 sips.", type: "read", difficulty: ["extreme"], adventure: ["spicy"], category: "category", drinks: 3, drinkMode: "penalty" },

    // ── EXTREME / WILD ──
    { text: "Lead a 20-second silent matchday victory celebration right from your chair.", type: "read", difficulty: ["extreme"], adventure: ["wild"], category: "dare", drinks: 0 },
    { text: "Sell an outrageously fake pub story as 100% true for 20 seconds without cracking.", type: "read", difficulty: ["extreme"], adventure: ["wild"], category: "truth", drinks: 0 },
    { text: "Without anyone noticing, invent a harmless table rule involving coasters or glasses and get everyone to copy it.", type: "secret", difficulty: ["extreme"], adventure: ["wild"], category: "secret", drinks: 0 },
    { text: "Direct a 10-second silent heist trailer with willing players at the table.", type: "read", difficulty: ["extreme"], adventure: ["wild"], category: "dare", drinks: 0 },
    { text: "Deliver a dead-serious 15-second pundit post-mortem on why it’s so cold outside, then take 3 sips.", type: "read", difficulty: ["extreme"], adventure: ["wild"], category: "group", drinks: 3 },

    // ── SHARED TIER MIX ──
    { text: "Follow-the-leader: each person adds a small table gesture; first to forget takes 1 sip.", type: "read", difficulty: ["medium", "hard"], adventure: ["mild", "spicy"], category: "group", drinks: 1, drinkMode: "penalty" },
    { text: "Categories: Name something you’d wear on a freezing matchday; first to hesitate takes 1 sip.", type: "read", difficulty: ["easy", "medium"], adventure: ["mild"], category: "category", drinks: 1, drinkMode: "penalty" },
    { text: "Categories: Name a film with a great journey or heist; first to stall takes 2 sips.", type: "read", difficulty: ["medium", "hard"], adventure: ["mild", "spicy"], category: "category", drinks: 2, drinkMode: "penalty" },
    { text: "Categories: Name a classic pub food; first to blank takes 1 sip.", type: "read", difficulty: ["easy", "medium"], adventure: ["mild", "spicy"], category: "category", drinks: 1, drinkMode: "penalty" },
    { text: "Invent a harmless rule for the next round (e.g. left-hand drinking). Break your own rule and take 2 sips.", type: "read", difficulty: ["medium", "hard"], adventure: ["spicy", "wild"], category: "social", drinks: 2, drinkMode: "penalty" },
    { text: "If you’ve visited a new town or stadium this year, take 2 sips.", type: "read", difficulty: ["easy", "medium"], adventure: ["spicy"], category: "group", drinks: 2, drinkMode: "penalty" },
    { text: "Take 1 sip, then pick a signature pose the whole table has to strike for three seconds.", type: "read", difficulty: ["easy", "medium"], adventure: ["mild"], category: "group", drinks: 1 },
    { text: "Vote for the best storyteller at the table; take 1 sip and demand a 10-second story from them.", type: "read", difficulty: ["medium", "hard"], adventure: ["spicy"], category: "social", drinks: 1 },
    { text: "Staring contest with the player to your left; first to blink takes 2 sips.", type: "read", difficulty: ["easy", "medium"], adventure: ["mild", "spicy"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Without anyone noticing, slip the word ‘balaclava’ into pub chat before the next round.", type: "secret", difficulty: ["easy", "medium"], adventure: ["mild", "spicy"], category: "secret", drinks: 0 },
    { text: "Without anyone noticing, make another player genuinely laugh within 2 rounds.", type: "secret", difficulty: ["easy", "medium"], adventure: ["mild"], category: "secret", drinks: 0 },
    { text: "Without anyone noticing, say ‘absolutely’ in every reply until your next turn.", type: "secret", difficulty: ["medium", "hard"], adventure: ["spicy", "wild"], category: "secret", drinks: 0 },
    { text: "Without anyone noticing, steer the table into picking between two food or drink options you planted.", type: "secret", difficulty: ["hard", "extreme"], adventure: ["spicy", "wild"], category: "secret", drinks: 0 },
    { text: "Best-of-three rock-paper-scissors against any challenger; loser takes 3 sips.", type: "read", difficulty: ["hard", "extreme"], adventure: ["spicy", "wild"], category: "dare", drinks: 3, drinkMode: "penalty" },
    { text: "Speak like a football co-commentator until the next round; break character and take 2 sips.", type: "read", difficulty: ["medium", "hard"], adventure: ["mild", "spicy"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Take 1 sip, then thank whoever organised tonight’s spot.", type: "read", difficulty: ["easy", "medium"], adventure: ["mild"], category: "group", drinks: 1 },
    { text: "Everyone raises a glass, says ‘cheers’, and takes 1 sip.", type: "read", difficulty: ["easy", "medium", "hard", "extreme"], adventure: ["mild", "spicy", "wild"], category: "drink", drinks: 1 },
    { text: "Take 1 sip for each vowel in your first name, maximum 3.", type: "read", difficulty: ["easy", "medium"], adventure: ["mild", "spicy"], category: "drink", drinks: 3 },
    { text: "Rhyme time: pick a pub word and go round the table; first to stumble takes 2 sips.", type: "read", difficulty: ["medium", "hard"], adventure: ["mild", "spicy"], category: "category", drinks: 2, drinkMode: "penalty" },
    { text: "Secret thumb signal: put your thumb on the table edge whenever you want; last to copy takes 2 sips.", type: "read", difficulty: ["medium", "hard"], adventure: ["mild"], category: "social", drinks: 2, drinkMode: "penalty" },
    { text: "Never have I ever turned up over 30 minutes late to meet mates; anyone who has takes 1 sip.", type: "read", difficulty: ["easy", "medium", "hard"], adventure: ["spicy", "wild"], category: "truth", drinks: 1, drinkMode: "penalty" },
    { text: "Two truths and a lie about pubs, nights out, or holidays; wrong guessers take 1 sip.", type: "read", difficulty: ["medium", "hard"], adventure: ["spicy", "wild"], category: "truth", drinks: 1, drinkMode: "penalty" },
    { text: "Tongue twister: ‘Red lorry, yellow lorry’ three times fast. Stumble and take 2 sips.", type: "read", difficulty: ["medium", "hard"], adventure: ["mild", "spicy"], category: "dare", drinks: 2, drinkMode: "penalty" },

    // ── PUB, MATCHDAY & COLD-WEATHER EXPANSION ──
    { text: "Hold both hands around your glass for 10 seconds as if thawing out from freezing drizzle, then take 1 sip.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "drink", drinks: 1 },
    { text: "Name 4 pub side dishes (chips, onion rings, etc.) in 6 seconds. Miss one and take 1 sip.", type: "read", difficulty: ["easy"], adventure: ["mild"], category: "category", drinks: 1, drinkMode: "penalty" },
    { text: "Pick the person dressed warmest for the weather; they nominate who takes 1 sip.", type: "read", difficulty: ["easy"], adventure: ["spicy"], category: "social", drinks: 1 },
    { text: "Without anyone noticing, ask someone if they’ve checked the live score or the weather.", type: "secret", difficulty: ["easy"], adventure: ["mild", "spicy"], category: "secret", drinks: 0 },
    { text: "Deliver a 10-second matchday transfer-deadline update about getting the next round in, or take 2 sips.", type: "read", difficulty: ["easy", "medium"], adventure: ["wild"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Name 5 hot drinks or winter warmers in 8 seconds. Stumble and take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["mild"], category: "category", drinks: 2, drinkMode: "penalty" },
    { text: "Rank your top 3 hangover or post-pub foods in 10 seconds without hesitating — hesitate and take 2 sips.", type: "read", difficulty: ["medium"], adventure: ["spicy"], category: "truth", drinks: 2, drinkMode: "penalty" },
    { text: "Do a slow-motion VAR check gesture and overturn or award the last joke at the table.", type: "read", difficulty: ["medium"], adventure: ["spicy", "wild"], category: "group", drinks: 0 },
    { text: "Without anyone noticing, adjust an empty coaster three separate times before the next round.", type: "secret", difficulty: ["medium"], adventure: ["mild", "spicy"], category: "secret", drinks: 0 },
    { text: "Everyone wearing boots or a winter coat takes 1 sip.", type: "read", difficulty: ["easy", "medium"], adventure: ["mild", "spicy"], category: "drink", drinks: 1 },
    { text: "Name 6 football managers past or present in 10 seconds. Run dry and take 3 sips.", type: "read", difficulty: ["hard"], adventure: ["mild"], category: "category", drinks: 3, drinkMode: "penalty" },
    { text: "Give a dramatic 15-second pitch on why garlic bread or loaded fries belong with every round, then take 2 sips.", type: "read", difficulty: ["medium", "hard"], adventure: ["mild", "spicy"], category: "drink", drinks: 2 },
    { text: "Without anyone noticing, get another player to agree that ‘it’s actually proper chilly out there’.", type: "secret", difficulty: ["hard"], adventure: ["mild", "spicy"], category: "secret", drinks: 0 },
    { text: "Commentate the next person taking a sip like it’s a 90th-minute winner; break early and take 2 sips.", type: "read", difficulty: ["hard"], adventure: ["spicy", "wild"], category: "dare", drinks: 2, drinkMode: "penalty" },
    { text: "Tell the table the pettiest reason you’d turn down a pub seat (draughty door, pillar view, sticky table, etc.).", type: "read", difficulty: ["hard"], adventure: ["mild", "spicy"], category: "truth", drinks: 0 },
    { text: "Hold an imaginary pint steady with outstretched arm for 20 seconds while telling a story; drop it and take 3 sips.", type: "read", difficulty: ["hard", "extreme"], adventure: ["spicy"], category: "dare", drinks: 3, drinkMode: "penalty" },
    { text: "Without anyone noticing, work both ‘stoppage time’ and ‘gravy’ into one natural sentence.", type: "secret", difficulty: ["extreme"], adventure: ["spicy", "wild"], category: "secret", drinks: 0 },
    { text: "Name 8 football clubs, cities, or pub chains starting with S or C in 15 seconds. Fail and take 3 sips.", type: "read", difficulty: ["extreme"], adventure: ["mild", "spicy"], category: "category", drinks: 3, drinkMode: "penalty" },
    { text: "Keep your coat zipped up to the chin or hold your scarf like a touchline boss until your next turn, or take 3 sips.", type: "read", difficulty: ["extreme"], adventure: ["wild"], category: "group", drinks: 3, drinkMode: "penalty" },
    { text: "Give a 20-second post-match pundit breakdown of tonight’s food order as if reviewing a Champions League tie, then take 3 sips.", type: "read", difficulty: ["extreme"], adventure: ["wild"], category: "drink", drinks: 3 },
  ];

  // ─── Celebration Particles (public/non-secret rounds only) ───
  const EMOJIS = ['🍻', '🥂', '⚽', '✨'];

  // ─── State ───────────────────────────────────────────────────
  const STATE_VERSION = 3;
  const VALID_DIFFICULTIES = ['easy', 'medium', 'hard', 'extreme'];
  const VALID_ADVENTURES = ['mild', 'spicy', 'wild'];
  const GAME_PHASES = ['pass', 'task', 'summary'];

  let state = {
    stateVersion: STATE_VERSION,
    players: [],            // { id, name, passcode, drinks, tasks: [{ text, type, status, category, drinks, drinkMode, round }] }
    settings: { difficulty: 'easy', adventure: 'mild' },
    currentPlayerIndex: 0,
    round: 1,
    gameStarted: false,
    phase: 'pass',
    currentTask: null,
    taskRevealed: false,
    usedTaskIndices: [],
    lastTaskIndex: null,
  };

  let selectedHubPlayerId = null;
  let setupPin = '';
  let hubPin = '';
  let hubBusy = false;
  let hubTimer = null;

  // ─── DOM References ─────────────────────────────────────────
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const dom = {
    screens: {
      setup: $('#screen-setup'),
      roundsSetup: $('#screen-rounds-setup'),
      day: $('#screen-day'),
      game: $('#screen-game'),
      taskhub: $('#screen-taskhub'),
      leaderboard: $('#screen-leaderboard'),
    },
    setup: {
      defaults: $('#classic-defaults'),
      nameInput: $('#player-name'),
      pinPad: $('#setup-pin-pad'),
      pinDots: $('#setup-pin-dots'),
      message: $('#setup-message'),
      addBtn: $('#btn-add-player'),
      playerList: $('#player-list'),
      startBtn: $('#btn-start-game'),
      difficultyPills: $('#difficulty-pills'),
      adventurePills: $('#adventure-pills'),
    },
    game: {
      passPhase: $('#game-pass'),
      taskPhase: $('#game-task'),
      roundPhase: $('#game-round-summary'),
      passPlayerName: $('#pass-player-name'),
      imPlayerBtn: $('#btn-im-player'),
      taskCard: $('#task-card'),
      taskBadge: $('#task-badge'),
      taskText: $('#task-text'),
      taskInstruction: $('#task-instruction'),
      taskMeta: $('#task-meta'),
      taskActions: $('#task-actions'),
      keepBtn: $('#btn-keep'),
      doneBtn: $('#btn-done'),
      tookSipsBtn: $('#btn-took-sips'),
      skipBtn: $('#btn-skip'),
      roundSummaryHeading: $('#round-summary-heading'),
      roundSummaryText: $('#round-summary-text'),
      nextRoundBtn: $('#btn-next-round'),
    },
    taskhub: {
      loginSection: $('#taskhub-login'),
      players: $('#taskhub-players'),
      pinPad: $('#taskhub-pin-pad'),
      pinLabel: $('#taskhub-pin-label'),
      pinDots: $('#taskhub-pin-dots'),
      message: $('#taskhub-message'),
      content: $('#taskhub-content'),
      playerName: $('#taskhub-player-name'),
      pendingList: $('#taskhub-pending-list'),
      doneList: $('#taskhub-done-list'),
      pendingEmpty: $('#pending-empty'),
      doneEmpty: $('#done-empty'),
      logoutBtn: $('#btn-taskhub-logout'),
    },
    leaderboard: {
      list: $('#leaderboard-list'),
    },
    nav: {
      bar: $('#bottom-nav'),
      buttons: $$('.nav-btn[data-screen]'),
    },
    emojiContainer: $('#emoji-container'),
    confettiContainer: $('#confetti-container'),
  };

  // ─── LocalStorage ───────────────────────────────────────────
  const STORAGE_KEY = 'drinky_state';

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save game state:', e.message);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;

      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return false;

      state = normaliseState(parsed);
      saveState();
      return true;
    } catch (e) {
      console.warn('Could not restore game state:', e.message);
    }
    return false;
  }

  function createPlayerId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'player-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }

  function normaliseTaskRecord(task) {
    if (!task || typeof task !== 'object' || typeof task.text !== 'string') return null;

    return {
      taskIndex: Number.isInteger(task.taskIndex) ? task.taskIndex : null,
      text: task.text.slice(0, 500),
      type: task.type === 'secret' ? 'secret' : 'read',
      status: ['pending', 'done', 'skipped'].includes(task.status) ? task.status : 'done',
      category: typeof task.category === 'string' ? task.category : 'other',
      drinks: Number.isFinite(task.drinks) ? Math.max(0, Math.floor(task.drinks)) : 0,
      drinkMode: task.drinkMode === 'penalty' ? 'penalty' : 'always',
      round: Number.isInteger(task.round) ? Math.max(1, task.round) : null,
    };
  }

  function normalisePlayer(player) {
    if (!player || typeof player !== 'object') return null;

    const name = typeof player.name === 'string' ? player.name.trim().slice(0, 20) : '';
    const passcode = typeof player.passcode === 'string' ? player.passcode.trim() : '';
    // Accept 3-digit PINs from saved legacy games as well as new 4-digit PINs.
    if (!name || !/^\d{3,4}$/.test(passcode)) return null;

    return {
      id: typeof player.id === 'string' && player.id ? player.id : createPlayerId(),
      name,
      passcode,
      drinks: Number.isFinite(player.drinks) ? Math.max(0, Math.floor(player.drinks)) : 0,
      tasks: Array.isArray(player.tasks) ? player.tasks.map(normaliseTaskRecord).filter(Boolean) : [],
    };
  }

  function normaliseCurrentTask(task) {
    if (!task || typeof task !== 'object' || !Number.isInteger(task._idx)) return null;

    const source = TASK_LIBRARY[task._idx];
    if (!source || task.text !== source.text) return null;
    return { ...source, _idx: task._idx };
  }

  function normaliseState(candidate) {
    const rawPlayers = Array.isArray(candidate.players) ? candidate.players : [];
    const players = rawPlayers.map(normalisePlayer).filter(Boolean);
    const rawSettings = candidate.settings && typeof candidate.settings === 'object' ? candidate.settings : {};
    const difficulty = VALID_DIFFICULTIES.includes(rawSettings.difficulty) ? rawSettings.difficulty : 'easy';
    const adventure = VALID_ADVENTURES.includes(rawSettings.adventure) ? rawSettings.adventure : 'mild';

    let phase = GAME_PHASES.includes(candidate.phase) ? candidate.phase : 'pass';
    const gameStarted = candidate.gameStarted === true && players.length >= 2;
    let currentPlayerIndex = Number.isInteger(candidate.currentPlayerIndex) ? candidate.currentPlayerIndex : 0;
    currentPlayerIndex = Math.max(0, Math.min(Math.max(0, players.length - 1), currentPlayerIndex));

    const usedTaskIndices = Array.isArray(candidate.usedTaskIndices)
      ? [...new Set(candidate.usedTaskIndices.filter(Number.isInteger).filter(index => index >= 0 && index < TASK_LIBRARY.length))]
      : [];
    const lastTaskIndex = Number.isInteger(candidate.lastTaskIndex) &&
      candidate.lastTaskIndex >= 0 &&
      candidate.lastTaskIndex < TASK_LIBRARY.length
      ? candidate.lastTaskIndex
      : null;

    let currentTask = normaliseCurrentTask(candidate.currentTask);
    // A reload must not expose a previously revealed private task.
    let taskRevealed = false;

    if (!gameStarted) {
      phase = 'pass';
      currentPlayerIndex = 0;
      currentTask = null;
      taskRevealed = false;
    } else if (phase === 'task' && !currentTask) {
      phase = 'pass';
      taskRevealed = false;
    } else if (phase !== 'task') {
      currentTask = null;
      taskRevealed = false;
    }

    if (phase === 'summary') currentPlayerIndex = 0;

    return {
      stateVersion: STATE_VERSION,
      players,
      settings: { difficulty, adventure },
      currentPlayerIndex,
      round: Number.isInteger(candidate.round) ? Math.max(1, candidate.round) : 1,
      gameStarted,
      phase,
      currentTask,
      taskRevealed,
      usedTaskIndices,
      lastTaskIndex,
    };
  }

  // ─── Effects ─────────────────────────────────────────────────
  function reducedMotionEnabled() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function spawnFloatingEmojis(count = 6) {
    if (reducedMotionEnabled() || !dom.emojiContainer) return;

    const container = dom.emojiContainer;
    for (let i = 0; i < Math.min(count, 10); i++) {
      const el = document.createElement('span');
      el.className = 'floating-emoji';
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      el.style.left = (12 + Math.random() * 76) + '%';
      el.style.bottom = '-32px';
      el.style.fontSize = (1.25 + Math.random() * 0.65) + 'rem';
      el.style.animationDelay = (Math.random() * 0.35) + 's';
      el.style.animationDuration = (1.8 + Math.random() * 1) + 's';
      container.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }
  }

  function spawnConfetti(count = 24) {
    if (reducedMotionEnabled() || !dom.confettiContainer) return;

    const container = dom.confettiContainer;
    const colors = ['#e09f3e', '#ebb055', '#4caf78', '#f6f1e9', '#e06350'];
    for (let i = 0; i < Math.min(count, 32); i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + '%';
      el.style.top = '-10px';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.width = (5 + Math.random() * 6) + 'px';
      el.style.height = (5 + Math.random() * 6) + 'px';
      el.style.animationDelay = (Math.random() * 0.6) + 's';
      el.style.animationDuration = (1.8 + Math.random() * 1.4) + 's';
      container.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }

  function addRipple(btn, e) {
    if (reducedMotionEnabled() || !btn || !e) return;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('.btn') : null;
    if (btn) addRipple(btn, e);
  });

  // ─── Navigation ─────────────────────────────────────────────
  function showScreen(screenId) {
    // Leaving a revealed task should not expose it when the phone is passed back.
    if (screenId !== 'game' && screenId !== 'screen-game' && state.phase === 'task' && state.taskRevealed) {
      state.taskRevealed = false;
      saveState();
    }
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = dom.screens[screenId] || document.getElementById(screenId) || document.getElementById('screen-' + screenId);
    if (target) target.classList.add('active');
    window.scrollTo(0, 0);

    dom.nav.buttons.forEach(b => {
      b.classList.toggle('active', b.dataset.screen === screenId || b.dataset.screen === 'screen-' + screenId);
    });
  }

  function refreshResumeButton() {
    const btn = $('#resume-classic');
    if (btn) btn.hidden = !(state.gameStarted && state.players.length >= 2);
  }

  dom.nav.buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const screenId = btn.dataset.screen;
      if (screenId !== 'screen-taskhub') lockTaskHub();
      showScreen(screenId);
      if (screenId === 'screen-taskhub') renderTaskHubPlayers();
      if (screenId === 'screen-leaderboard') renderLeaderboard();
      if (screenId === 'screen-game' && state.gameStarted) renderGamePhase();
    });
  });

  // ─── Setup Screen Logic ─────────────────────────────────────
  const AVATAR_COLORS = 8;
  const DEFAULT_NAMES = ['Harry', 'Curt', 'Tom', 'Jack', 'Olli', 'George', 'Ryan'];

  function updateSetupPinDots() {
    if (!dom.setup.pinDots) return;
    dom.setup.pinDots.setAttribute('aria-label', setupPin.length + ' of 4 digits entered');
    dom.setup.pinDots.querySelectorAll('.pin-dot').forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < setupPin.length);
    });
  }

  function renderDefaultPlayers() {
    const container = dom.setup.defaults;
    if (!container) return;
    container.innerHTML = '';
    DEFAULT_NAMES.forEach(name => {
      const added = state.players.some(p => p.name.toLowerCase() === name.toLowerCase());
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'default-player' + (added ? ' is-added' : '');
      button.textContent = name;
      button.addEventListener('click', () => {
        dom.setup.nameInput.value = name;
        setMessage(dom.setup.message, '');
      });
      container.appendChild(button);
    });
  }

  function renderPlayerList() {
    dom.setup.playerList.innerHTML = '';
    state.players.forEach((p, i) => {
      const li = document.createElement('li');
      const initial = escapeHtml(p.name.charAt(0).toUpperCase());
      li.innerHTML = `
        <div class="player-info">
          <div class="player-avatar avatar-${i % AVATAR_COLORS}">${initial}</div>
          <span class="player-name">${escapeHtml(p.name)}</span>
        </div>
        <button type="button" class="btn-remove" data-index="${i}" aria-label="Remove ${escapeHtml(p.name)}">✕</button>
      `;
      dom.setup.playerList.appendChild(li);
    });

    dom.setup.startBtn.disabled = state.players.length < 2;
    renderDefaultPlayers();

    // Bind remove buttons cleanly with safe game state adjustment.
    dom.setup.playerList.querySelectorAll('.btn-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const removeIdx = parseInt(btn.dataset.index, 10);
        if (Number.isNaN(removeIdx)) return;

        const wasCurrent = state.gameStarted && removeIdx === state.currentPlayerIndex;
        state.players.splice(removeIdx, 1);

        if (state.players.length < 2) {
          state.gameStarted = false;
          state.currentTask = null;
          state.taskRevealed = false;
          state.phase = 'pass';
          state.currentPlayerIndex = 0;
        } else if (state.gameStarted) {
          if (removeIdx < state.currentPlayerIndex) {
            state.currentPlayerIndex--;
          } else if (state.currentPlayerIndex >= state.players.length) {
            state.currentPlayerIndex = 0;
          }
          if (wasCurrent) {
            state.currentTask = null;
            state.taskRevealed = false;
            if (state.phase === 'task') state.phase = 'pass';
          }
        }

        selectedHubPlayerId = null;
        renderPlayerList();
        refreshResumeButton();
        saveState();
      });
    });
  }

  function addPlayer() {
    const name = dom.setup.nameInput.value.trim().slice(0, 20);
    const passcode = setupPin;

    setMessage(dom.setup.message, '');
    if (!name) {
      setMessage(dom.setup.message, 'Enter a player name.');
      shakeElement(dom.setup.nameInput);
      return;
    }
    if (!/^\d{4}$/.test(passcode)) {
      setMessage(dom.setup.message, 'Tap 4 digits for the player PIN.');
      if (dom.setup.pinDots) {
        dom.setup.pinDots.classList.add('is-error');
        shakeElement(dom.setup.pinDots);
        setTimeout(() => dom.setup.pinDots.classList.remove('is-error'), reducedMotionEnabled() ? 0 : 380);
      }
      return;
    }
    if (state.players.some(player => player.name.toLowerCase() === name.toLowerCase())) {
      setMessage(dom.setup.message, 'Each player needs a unique name.');
      shakeElement(dom.setup.nameInput);
      return;
    }

    state.players.push({ id: createPlayerId(), name, passcode, drinks: 0, tasks: [] });
    dom.setup.nameInput.value = '';
    setupPin = '';
    updateSetupPinDots();
    renderPlayerList();
    saveState();
  }

  if (dom.setup.pinPad) {
    dom.setup.pinPad.addEventListener('click', (e) => {
      const digitBtn = e.target.closest('[data-pin-digit]');
      if (digitBtn) {
        if (setupPin.length < 4) {
          setupPin += digitBtn.dataset.pinDigit;
          updateSetupPinDots();
          setMessage(dom.setup.message, '');
        }
        return;
      }
      const actionBtn = e.target.closest('[data-pin-action]');
      if (!actionBtn) return;
      if (actionBtn.dataset.pinAction === 'back') {
        setupPin = setupPin.slice(0, -1);
      } else if (actionBtn.dataset.pinAction === 'clear') {
        setupPin = '';
      }
      updateSetupPinDots();
    });
  }

  dom.setup.addBtn.addEventListener('click', addPlayer);
  dom.setup.nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      dom.setup.nameInput.blur();
    }
  });

  // Pill selectors
  function setupPills(container, settingKey) {
    container.querySelectorAll('.pill').forEach(pill => {
      pill.addEventListener('click', () => {
        container.querySelectorAll('.pill').forEach(item => {
          item.classList.remove('active');
          item.setAttribute('aria-pressed', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-pressed', 'true');
        state.settings[settingKey] = pill.dataset.value;
        saveState();
      });
    });
  }

  setupPills(dom.setup.difficultyPills, 'difficulty');
  setupPills(dom.setup.adventurePills, 'adventure');

  // Start game
  dom.setup.startBtn.addEventListener('click', () => {
    if (state.players.length < 2) return;
    state.gameStarted = true;
    state.currentPlayerIndex = 0;
    state.round = 1;
    state.phase = 'pass';
    state.currentTask = null;
    state.taskRevealed = false;
    state.usedTaskIndices = [];
    state.lastTaskIndex = null;
    saveState();
    startGame();
  });

  // ─── Game Logic ─────────────────────────────────────────────
  let currentTask = null;
  let revealTimer = null;
  let completingTask = false;

  function startGame() {
    if (!state.gameStarted || state.players.length < 2) {
      refreshResumeButton();
      showScreen('rounds-setup');
      return;
    }
    dom.nav.bar.style.display = 'flex';
    showScreen('game');
    renderGamePhase();
  }

  function getCurrentPlayer() {
    return state.players[state.currentPlayerIndex] || null;
  }

  function renderGamePhase() {
    if (!state.gameStarted || state.players.length < 2) return;

    if (state.phase === 'task' && state.currentTask) {
      renderTaskPhase();
    } else if (state.phase === 'summary') {
      showRoundSummary({ celebrate: false });
    } else {
      showPassPhase();
    }
  }

  function showPassPhase() {
    clearTimeout(revealTimer);
    revealTimer = null;
    currentTask = null;
    state.currentTask = null;
    state.taskRevealed = false;
    state.phase = 'pass';

    const player = getCurrentPlayer();
    if (!player) return;

    dom.game.passPhase.style.display = 'flex';
    dom.game.taskPhase.style.display = 'none';
    dom.game.roundPhase.style.display = 'none';
    dom.game.taskCard.classList.remove('flipped');
    dom.game.taskCard.setAttribute('aria-label', 'Reveal task');
    dom.game.taskActions.style.display = 'none';
    dom.game.passPlayerName.textContent = player.name;
    dom.game.imPlayerBtn.textContent = "I'm " + player.name + " →";
    saveState();
  }

  dom.game.imPlayerBtn.addEventListener('click', () => {
    showTaskPhase();
  });

  const DIFFICULTY_RANKS = { easy: 0, medium: 1, hard: 2, extreme: 3 };
  const ADVENTURE_RANKS = { mild: 0, spicy: 1, wild: 2 };

  function getFilteredTasks() {
    const selectedDifficulty = DIFFICULTY_RANKS[state.settings.difficulty] ?? 0;
    const selectedAdventure = ADVENTURE_RANKS[state.settings.adventure] ?? 0;

    return TASK_LIBRARY.map((task, idx) => ({ ...task, _idx: idx }))
      .filter(task =>
        task.difficulty.some(level => DIFFICULTY_RANKS[level] <= selectedDifficulty) &&
        task.adventure.some(level => ADVENTURE_RANKS[level] <= selectedAdventure)
      );
  }

  function pickTask() {
    const filtered = getFilteredTasks();
    if (!filtered.length) return null;

    const previousIndex = Number.isInteger(state.lastTaskIndex) ? state.lastTaskIndex : null;
    let available = filtered.filter(task => !state.usedTaskIndices.includes(task._idx));

    if (!available.length) {
      state.usedTaskIndices = [];
      available = filtered.filter(task => task._idx !== previousIndex);
      if (!available.length) available = filtered;
    }

    const selectedDifficulty = DIFFICULTY_RANKS[state.settings.difficulty] ?? 0;
    const weights = available.map(task => {
      const maxMatchingDiff = Math.max(
        ...task.difficulty
          .map(level => DIFFICULTY_RANKS[level] ?? 0)
          .filter(rank => rank <= selectedDifficulty)
      );
      const delta = selectedDifficulty - maxMatchingDiff;
      return delta === 0 ? 4 : delta === 1 ? 2 : 1;
    });

    const total = weights.reduce((sum, w) => sum + w, 0);
    let r = Math.random() * total;
    let task = available[available.length - 1];
    for (let i = 0; i < available.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        task = available[i];
        break;
      }
    }

    state.usedTaskIndices = [...new Set([...state.usedTaskIndices, task._idx])];
    state.lastTaskIndex = task._idx;
    return task;
  }

  function showTaskPhase() {
    const player = getCurrentPlayer();
    if (!player) return;

    currentTask = pickTask();
    if (!currentTask) {
      dom.nav.bar.style.display = 'none';
      showScreen('rounds-setup');
      setMessage(dom.setup.message, 'No tasks match those settings. Pick another difficulty or adventurousness level.');
      return;
    }

    state.currentTask = currentTask;
    state.phase = 'task';
    state.taskRevealed = false;
    if (currentTask.type === 'secret') ensurePendingTask(player, currentTask);
    renderTaskPhase();
    saveState();
  }

  function renderTaskPhase() {
    const task = state.currentTask;
    if (!task) {
      showPassPhase();
      return;
    }

    currentTask = task;
    dom.game.passPhase.style.display = 'none';
    dom.game.taskPhase.style.display = 'flex';
    dom.game.roundPhase.style.display = 'none';

    dom.game.taskCard.classList.toggle('flipped', state.taskRevealed);
    dom.game.taskCard.setAttribute('aria-label', state.taskRevealed ? 'Task revealed' : 'Reveal task');
    const backFace = dom.game.taskCard.querySelector('.task-card-back');
    if (backFace) backFace.setAttribute('aria-hidden', String(!state.taskRevealed));

    const isSecret = task.type === 'secret';
    const isPenalty = task.drinks > 0 && task.drinkMode === 'penalty';

    dom.game.taskBadge.textContent = isSecret ? 'Secret Mission' : 'Read Aloud';
    dom.game.taskBadge.className = 'task-badge ' + (isSecret ? 'secret-mission' : 'read-aloud');
    dom.game.taskText.textContent = task.text;
    dom.game.taskInstruction.textContent = isSecret
      ? 'Keep this to yourself. Pull it off later without giving the game away.'
      : 'Read this out to the table now.';

    dom.game.keepBtn.style.display = isSecret ? 'inline-flex' : 'none';
    dom.game.doneBtn.textContent = isPenalty ? 'Passed' : 'Done';
    dom.game.tookSipsBtn.style.display = isPenalty ? 'inline-flex' : 'none';
    if (isPenalty) {
      dom.game.tookSipsBtn.textContent = 'Took ' + task.drinks + ' sip' + (task.drinks > 1 ? 's' : '');
    }

    dom.game.taskMeta.textContent = task.drinks > 0
      ? (isPenalty ? 'Forfeit if missed: ' : 'Includes ') + task.drinks + ' sip' + (task.drinks > 1 ? 's' : '')
      : '';
    dom.game.taskActions.style.display = state.taskRevealed ? 'flex' : 'none';
  }

  function revealTask() {
    if (state.phase !== 'task' || !currentTask || state.taskRevealed) return;

    state.taskRevealed = true;
    dom.game.taskCard.classList.add('flipped');
    dom.game.taskCard.setAttribute('aria-label', 'Task revealed');
    const backFace = dom.game.taskCard.querySelector('.task-card-back');
    if (backFace) backFace.setAttribute('aria-hidden', 'false');
    // Keep secret tasks quiet so nothing draws eyes to the phone.
    if (currentTask.type !== 'secret') spawnFloatingEmojis(6);
    saveState();

    clearTimeout(revealTimer);
    revealTimer = setTimeout(() => {
      if (state.phase === 'task' && state.taskRevealed) {
        dom.game.taskActions.style.display = 'flex';
      }
    }, reducedMotionEnabled() ? 0 : 520);
  }

  dom.game.taskCard.addEventListener('click', revealTask);
  dom.game.taskCard.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      revealTask();
    }
  });

  function createTaskRecord(task, status) {
    return {
      taskIndex: Number.isInteger(task._idx) ? task._idx : null,
      text: task.text,
      type: task.type === 'secret' ? 'secret' : 'read',
      status,
      category: task.category || 'other',
      drinks: Number.isFinite(task.drinks) ? Math.max(0, Math.floor(task.drinks)) : 0,
      drinkMode: task.drinkMode === 'penalty' ? 'penalty' : 'always',
      round: state.round,
    };
  }

  function ensurePendingTask(player, task) {
    if (task.type !== 'secret') return;

    const alreadyPending = player.tasks.some(record =>
      record.status === 'pending' &&
      record.taskIndex === task._idx &&
      record.text === task.text
    );
    if (!alreadyPending) player.tasks.push(createTaskRecord(task, 'pending'));
  }

  function completeCurrentTask(status, { addDrinks = false } = {}) {
    if (!['done', 'skipped'].includes(status) ||
        state.phase !== 'task' ||
        !currentTask ||
        !state.taskRevealed ||
        completingTask) {
      return false;
    }

    const player = getCurrentPlayer();
    if (!player) return false;

    completingTask = true;
    const task = currentTask;
    const pendingRecord = task.type === 'secret'
      ? player.tasks.find(record =>
          record.status === 'pending' &&
          record.taskIndex === task._idx &&
          record.text === task.text
        )
      : null;

    if (pendingRecord) {
      pendingRecord.status = status;
      pendingRecord.round = state.round;
    } else {
      player.tasks.push(createTaskRecord(task, status));
    }

    if (status === 'done' && task.drinks > 0 && addDrinks) {
      player.drinks += task.drinks;
    }

    state.currentTask = null;
    currentTask = null;
    state.taskRevealed = false;
    advancePlayer();
    completingTask = false;
    return true;
  }

  dom.game.keepBtn.addEventListener('click', () => {
    if (state.phase !== 'task' || !currentTask || currentTask.type !== 'secret' || !state.taskRevealed) return;
    state.currentTask = null;
    currentTask = null;
    state.taskRevealed = false;
    advancePlayer();
  });

  dom.game.doneBtn.addEventListener('click', () => {
    if (!currentTask) return;
    const isPenalty = currentTask.drinks > 0 && currentTask.drinkMode === 'penalty';
    const wasSecret = currentTask.type === 'secret';
    if (!completeCurrentTask('done', { addDrinks: !isPenalty && currentTask.drinks > 0 })) return;
    if (!wasSecret) {
      spawnConfetti(22);
      spawnFloatingEmojis(5);
    }
  });

  dom.game.tookSipsBtn.addEventListener('click', () => {
    if (!currentTask) return;
    const wasSecret = currentTask.type === 'secret';
    if (!completeCurrentTask('done', { addDrinks: currentTask.drinks > 0 })) return;
    if (!wasSecret) spawnFloatingEmojis(4);
  });

  dom.game.skipBtn.addEventListener('click', () => {
    completeCurrentTask('skipped');
  });

  function advancePlayer() {
    state.currentPlayerIndex++;
    if (state.currentPlayerIndex >= state.players.length) {
      state.currentPlayerIndex = 0;
      showRoundSummary();
    } else {
      showPassPhase();
    }
  }

  function showRoundSummary({ celebrate = true } = {}) {
    clearTimeout(revealTimer);
    revealTimer = null;
    currentTask = null;
    state.currentTask = null;
    state.taskRevealed = false;
    state.phase = 'summary';
    state.currentPlayerIndex = 0;

    dom.game.passPhase.style.display = 'none';
    dom.game.taskPhase.style.display = 'none';
    dom.game.roundPhase.style.display = 'flex';
    dom.game.taskCard.classList.remove('flipped');
    dom.game.taskCard.setAttribute('aria-label', 'Reveal task');
    dom.game.taskActions.style.display = 'none';

    dom.game.roundSummaryHeading.textContent = 'Round ' + state.round + ' done';
    const topDrinker = [...state.players].sort((a, b) => b.drinks - a.drinks)[0];
    if (topDrinker) {
      dom.game.roundSummaryText.textContent =
        topDrinker.name + ' leads the sip tally with ' + topDrinker.drinks +
        ' sip' + (topDrinker.drinks !== 1 ? 's' : '') + '.';
    } else {
      dom.game.roundSummaryText.textContent = 'Ready for the next round.';
    }

    if (celebrate) {
      spawnConfetti(26);
      spawnFloatingEmojis(6);
    }
    saveState();
  }

  dom.game.nextRoundBtn.addEventListener('click', () => {
    if (state.phase !== 'summary') return;
    state.round++;
    state.currentPlayerIndex = 0;
    showPassPhase();
  });

  // ─── Task Hub ────────────────────────────────────────────────
  function getHubExpectedLength() {
    if (selectedHubPlayerId) {
      const selected = state.players.find(p => p.id === selectedHubPlayerId);
      if (selected) return selected.passcode.length;
    }
    if (state.players.length && state.players.every(p => p.passcode.length === 3)) {
      return 3;
    }
    return 4;
  }

  function renderHubPinDots() {
    const dotsEl = dom.taskhub.pinDots;
    if (!dotsEl) return;
    const len = getHubExpectedLength();
    if (dom.taskhub.pinLabel) {
      const selected = selectedHubPlayerId ? state.players.find(p => p.id === selectedHubPlayerId) : null;
      dom.taskhub.pinLabel.textContent = selected
        ? 'Tap ' + selected.name + '’s ' + len + '-digit PIN'
        : 'Tap your ' + len + '-digit PIN';
    }
    dotsEl.setAttribute('aria-label', hubPin.length + ' of ' + len + ' digits entered');
    dotsEl.innerHTML = Array.from({ length: len }, (_, i) =>
      '<span class="pin-dot' + (i < hubPin.length ? ' filled' : '') + '"></span>'
    ).join('');
  }

  function failHubPin(message) {
    hubPin = '';
    hubBusy = false;
    renderHubPinDots();
    setMessage(dom.taskhub.message, message);
    if (dom.taskhub.pinDots) {
      dom.taskhub.pinDots.classList.add('is-error');
      shakeElement(dom.taskhub.pinDots);
      setTimeout(() => dom.taskhub.pinDots.classList.remove('is-error'), reducedMotionEnabled() ? 0 : 380);
    }
  }

  function handleHubPinDigit(digit) {
    if (hubBusy || !/^\d$/.test(digit)) return;
    const expectedLen = getHubExpectedLength();
    if (hubPin.length >= expectedLen) return;
    setMessage(dom.taskhub.message, '');
    hubPin += digit;
    renderHubPinDots();
    if (hubPin.length === expectedLen) {
      hubBusy = true;
      hubTimer = setTimeout(taskhubLogin, reducedMotionEnabled() ? 0 : 120);
    }
  }

  function handleHubPinAction(action) {
    if (hubBusy) return;
    setMessage(dom.taskhub.message, '');
    if (action === 'back') {
      hubPin = hubPin.slice(0, -1);
      renderHubPinDots();
    } else if (action === 'clear') {
      hubPin = '';
      renderHubPinDots();
    }
  }

  if (dom.taskhub.pinPad) {
    dom.taskhub.pinPad.addEventListener('click', (e) => {
      const digitBtn = e.target.closest('[data-pin-digit]');
      if (digitBtn) {
        handleHubPinDigit(digitBtn.dataset.pinDigit);
        return;
      }
      const actionBtn = e.target.closest('[data-pin-action]');
      if (actionBtn) {
        handleHubPinAction(actionBtn.dataset.pinAction);
      }
    });
  }

  function renderTaskHubPlayers() {
    const container = dom.taskhub.players;
    if (!container) return;
    container.innerHTML = '';
    if (selectedHubPlayerId && !state.players.some(p => p.id === selectedHubPlayerId)) {
      selectedHubPlayerId = null;
    }
    state.players.forEach(player => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'default-player' + (selectedHubPlayerId === player.id ? ' is-selected' : '');
      btn.textContent = player.name;
      btn.addEventListener('click', () => {
        selectedHubPlayerId = player.id;
        hubPin = '';
        hubBusy = false;
        clearTimeout(hubTimer);
        setMessage(dom.taskhub.message, '');
        renderTaskHubPlayers();
      });
      container.appendChild(btn);
    });
    renderHubPinDots();
  }

  function getTaskHubTasks(player) {
    const tasks = [...player.tasks];
    const activePlayer = getCurrentPlayer();
    const activeTask = state.phase === 'task' ? state.currentTask : null;

    if (activePlayer && activePlayer.id === player.id && activeTask && activeTask.type === 'secret') {
      const hasActiveRecord = tasks.some(task =>
        task.status === 'pending' &&
        task.taskIndex === activeTask._idx &&
        task.text === activeTask.text
      );
      if (!hasActiveRecord) tasks.push(createTaskRecord(activeTask, 'pending'));
    }

    return tasks;
  }

  function renderUnlockedHub(player) {
    const tasks = getTaskHubTasks(player);
    const secrets = tasks.filter(task => task.type === 'secret' && task.status === 'pending');
    const allDone = tasks.filter(task => task.status === 'done');

    renderTaskList(dom.taskhub.pendingList, secrets, '•', player);
    dom.taskhub.pendingEmpty.style.display = secrets.length === 0 ? 'block' : 'none';
    renderTaskList(dom.taskhub.doneList, allDone, '✓', player);
    dom.taskhub.doneEmpty.style.display = allDone.length === 0 ? 'block' : 'none';
  }

  function taskhubLogin() {
    const pin = hubPin;
    let player = null;

    if (selectedHubPlayerId) {
      const selected = state.players.find(p => p.id === selectedHubPlayerId);
      if (selected && selected.passcode === pin) {
        player = selected;
      } else {
        failHubPin('That PIN does not match ' + (selected ? selected.name : 'the selected player') + '.');
        return;
      }
    } else {
      const matches = state.players.filter(p => p.passcode === pin);
      if (matches.length === 1) {
        player = matches[0];
        selectedHubPlayerId = player.id;
      } else if (matches.length > 1) {
        hubPin = '';
        hubBusy = false;
        renderHubPinDots();
        setMessage(dom.taskhub.message, 'Tap your name above first, then tap your PIN.');
        shakeElement(dom.taskhub.players);
        return;
      } else {
        failHubPin('PIN not recognised. Tap your name and try again.');
        return;
      }
    }

    hubPin = '';
    hubBusy = false;
    setMessage(dom.taskhub.message, '');
    dom.taskhub.loginSection.style.display = 'none';
    dom.taskhub.content.style.display = 'block';
    dom.taskhub.playerName.textContent = player.name + '’s Tasks';
    renderUnlockedHub(player);
  }

  function renderTaskList(ul, tasks, icon, player) {
    ul.innerHTML = '';

    tasks.forEach(task => {
      const li = document.createElement('li');
      const taskIcon = document.createElement('span');
      taskIcon.className = 'task-icon';
      taskIcon.textContent = icon;

      const taskText = document.createElement('span');
      taskText.className = 'task-item-text';
      taskText.textContent = task.text;

      li.append(taskIcon, taskText);

      if (task.status === 'pending') {
        const finish = document.createElement('button');
        finish.type = 'button';
        finish.className = 'btn btn-ghost task-finish';
        finish.textContent = 'Done';
        finish.setAttribute('aria-label', 'Mark mission done: ' + task.text);
        finish.addEventListener('click', () => {
          task.status = 'done';
          task.round = task.round || state.round;
          if (!player.tasks.includes(task)) player.tasks.push(task);
          if (task.drinks > 0 && task.drinkMode !== 'penalty') {
            player.drinks += task.drinks;
          }

          // Clear active turn if this was the live card so returning to Game cannot double-log it.
          const activePlayer = getCurrentPlayer();
          const activeTask = state.phase === 'task' ? state.currentTask : null;
          const matchesActive =
            activePlayer &&
            activePlayer.id === player.id &&
            activeTask &&
            activeTask.type === 'secret' &&
            activeTask._idx === task.taskIndex &&
            activeTask.text === task.text;

          if (matchesActive) {
            clearTimeout(revealTimer);
            revealTimer = null;
            currentTask = null;
            state.currentTask = null;
            state.taskRevealed = false;
            state.currentPlayerIndex++;
            if (state.currentPlayerIndex >= state.players.length) {
              state.currentPlayerIndex = 0;
              state.phase = 'summary';
            } else {
              state.phase = 'pass';
            }
          }

          saveState();
          renderUnlockedHub(player);
        });
        li.appendChild(finish);
      }
      ul.appendChild(li);
    });
  }

  function lockTaskHub() {
    clearTimeout(hubTimer);
    hubPin = '';
    hubBusy = false;
    dom.taskhub.loginSection.style.display = 'block';
    dom.taskhub.content.style.display = 'none';
    setMessage(dom.taskhub.message, '');
    renderHubPinDots();
  }

  dom.taskhub.logoutBtn.addEventListener('click', () => {
    lockTaskHub();
    renderTaskHubPlayers();
  });

  document.addEventListener('keydown', (e) => {
    if (!dom.screens.taskhub || !dom.screens.taskhub.classList.contains('active')) return;
    if (dom.taskhub.loginSection.style.display === 'none') return;
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      handleHubPinDigit(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handleHubPinAction('back');
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleHubPinAction('clear');
    }
  });

  // ─── Leaderboard ─────────────────────────────────────────────
  function renderLeaderboard() {
    const sorted = state.players
      .map((player, index) => ({
        player,
        index,
        doneCount: player.tasks.filter(task => task.status === 'done').length,
      }))
      .sort((a, b) => b.player.drinks - a.player.drinks || b.doneCount - a.doneCount || a.index - b.index);

    dom.leaderboard.list.innerHTML = '';

    sorted.forEach(({ player, doneCount }, position) => {
      const rankClass = position === 0 ? 'gold' : position === 1 ? 'silver' : position === 2 ? 'bronze' : '';

      const card = document.createElement('div');
      card.className = 'lb-card surface';

      const rank = document.createElement('div');
      rank.className = 'lb-rank ' + rankClass;
      rank.textContent = String(position + 1);

      const info = document.createElement('div');
      info.className = 'lb-info';

      const name = document.createElement('div');
      name.className = 'lb-name';
      name.textContent = player.name;

      const drinks = document.createElement('div');
      drinks.className = 'lb-drinks';
      drinks.textContent = player.drinks + ' sip' + (player.drinks !== 1 ? 's' : '') +
        ' · ' + doneCount + ' task' + (doneCount !== 1 ? 's' : '') + ' done';
      info.append(name, drinks);

      const controls = document.createElement('div');
      controls.className = 'lb-controls';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'btn-drink';
      minus.dataset.playerId = player.id;
      minus.dataset.action = 'minus';
      minus.setAttribute('aria-label', 'Remove a sip for ' + player.name);
      minus.textContent = '−';

      const count = document.createElement('span');
      count.className = 'lb-count';
      count.textContent = String(player.drinks);

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.className = 'btn-drink';
      plus.dataset.playerId = player.id;
      plus.dataset.action = 'plus';
      plus.setAttribute('aria-label', 'Add a sip for ' + player.name);
      plus.textContent = '+';

      controls.append(minus, count, plus);
      card.append(rank, info, controls);
      dom.leaderboard.list.appendChild(card);
    });

    dom.leaderboard.list.querySelectorAll('.btn-drink').forEach(btn => {
      btn.addEventListener('click', () => {
        const player = state.players.find(item => item.id === btn.dataset.playerId);
        if (!player) return;

        if (btn.dataset.action === 'plus') {
          player.drinks++;
        } else {
          player.drinks = Math.max(0, player.drinks - 1);
        }
        saveState();
        renderLeaderboard();
      });
    });
  }

  // ─── Utilities ───────────────────────────────────────────────
  function setMessage(element, message) {
    if (!element) return;
    element.textContent = message;
    element.hidden = !message;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function shakeElement(el) {
    if (!el) return;
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), reducedMotionEnabled() ? 0 : 380);
  }

  // ─── Launcher & Cross-Mode Events ────────────────────────────
  $('#open-rounds-setup').addEventListener('click', () => {
    dom.nav.bar.style.display = 'none';
    setupPin = '';
    updateSetupPinDots();
    renderPlayerList();
    showScreen('rounds-setup');
  });

  $('#rounds-setup-back').addEventListener('click', () => {
    setupPin = '';
    updateSetupPinDots();
    refreshResumeButton();
    showScreen('setup');
  });

  $('#classic-home').addEventListener('click', () => {
    lockTaskHub();
    dom.nav.bar.style.display = 'none';
    refreshResumeButton();
    showScreen('setup');
  });

  $('#resume-classic').addEventListener('click', startGame);

  window.addEventListener('drinky:day-open', () => {
    lockTaskHub();
    dom.nav.bar.style.display = 'none';
    showScreen('day');
  });

  window.addEventListener('drinky:day-close', () => {
    refreshResumeButton();
    showScreen('setup');
  });

  // ─── Init ────────────────────────────────────────────────────
  function restorePillStates() {
    [
      [dom.setup.difficultyPills, state.settings.difficulty],
      [dom.setup.adventurePills, state.settings.adventure],
    ].forEach(([container, selectedValue]) => {
      container.querySelectorAll('.pill').forEach(pill => {
        const active = pill.dataset.value === selectedValue;
        pill.classList.toggle('active', active);
        pill.setAttribute('aria-pressed', String(active));
      });
    });
  }

  function init() {
    const restored = loadState();
    renderPlayerList();
    restorePillStates();
    dom.nav.bar.style.display = 'none';
    $('#resume-classic').hidden = !(restored && state.gameStarted && state.players.length >= 2);
    showScreen('setup');
  }

  init();
})();
