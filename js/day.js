/* The Late Arrival: shared phone by default, with optional device-local invite links. */
(() => {
  'use strict';

  const KEY = 'drinky_late_arrival_v1';
  const PROFILE_KEY = 'drinky_local_pins_v1';
  const INITIAL_SKIPS = 3;
  const SKIP_INTERVAL_MS = 2 * 60 * 60 * 1000;
  const SKIPS_PER_INTERVAL = 2;
  const VAR_WINDOW_MS = 60 * 60 * 1000;
  const MAX_VAR_PER_HOUR = 2;
  const DEFAULT_PLAYERS = ['Harry', 'Curt', 'Tom', 'Jack', 'Olli', 'George', 'Ryan'];

  const TIER_META = {
    1: { label: 'Tier 1 · Warm-Up', short: 'Warm-Up' },
    2: { label: 'Tier 2 · Getting Tricky', short: 'Getting Tricky' },
    3: { label: 'Tier 3 · Late Penalty', short: 'Late Penalty' },
    4: { label: 'Tier 4 · Properly Late', short: 'Properly Late' },
  };

  const FOOTBALL_HALVES = ['first', 'second'];
  const FOOTBALL_HALF_META = {
    first: {
      label: '1st half bonus',
      short: '1st half',
      whistle: 'half-time whistle',
      deadline: 'Before half-time',
      hint: 'Say it naturally after 3:00pm and before the half-time whistle.',
      pickHint: 'Draw a British football word to slip in before half-time.',
    },
    second: {
      label: '2nd half bonus',
      short: '2nd half',
      whistle: 'full-time whistle',
      deadline: 'Before full-time',
      hint: 'Say it naturally in the 2nd half before the full-time whistle.',
      pickHint: 'Draw a British football word to slip in before full-time.',
    },
  };

  const questions = [
    { key: 'spice', title: 'How spicy are you feeling?', options: [['mild', 'Keeping it chilled'], ['medium', 'A little spicy'], ['hot', 'Bring it on']] },
    { key: 'adventure', title: 'How adventurous?', options: [['quiet', 'Low-key, please'], ['upforit', 'Up for a laugh'], ['bold', "iPhone settings, watch out, I'm gonna be all up in you"]] },
    { key: 'gta', title: 'Who are you backing?', options: [['lucia', 'Lucia'], ['jason', 'Jason'], ['neither', 'Neither / no idea']] },
    { key: 'football', title: 'Spurs or United?', options: [['spurs', 'Spurs'], ['united', 'United'], ['neither', 'Neither / no idea']] },
    { key: 'office', title: 'Your management style today?', options: [['boss', 'Motivational boss'], ['mate', 'Everyone’s best mate'], ['observer', 'Quietly observing']] },
  ];

  // Curated 4-tier bank grounded in pub rounds, food, football & cold-weather banter.
  const bank = [
    // ── TIER 1: WARM-UP WORDS ──
    { id: 'w1_shenanigans', tier: 1, type: 'word', display: 'shenanigans', text: 'Work “shenanigans” naturally into conversation.', tags: ['mate', 'mild'] },
    { id: 'w1_sabotage', tier: 1, type: 'word', display: 'sabotage', text: 'Casually say “sabotage” about something minor.', tags: ['lucia', 'jason'] },
    { id: 'w1_plot_twist', tier: 1, type: 'word', display: 'plot twist', phrase: true, text: 'Casually mention a “plot twist” in conversation.', tags: ['observer'] },
    { id: 'w1_bamboozle', tier: 1, type: 'word', display: 'bamboozle', text: 'Slip “bamboozle” into a sentence without drawing attention to it.', tags: ['mate', 'quiet'] },
    { id: 'w1_kerfuffle', tier: 1, type: 'word', display: 'kerfuffle', text: 'Describe a small delay or bar queue as a “kerfuffle”.', tags: ['observer', 'mild'] },
    { id: 'w1_maverick', tier: 1, type: 'word', display: 'maverick', text: 'Call someone’s drink or food order a “maverick” choice.', tags: ['boss', 'spurs'] },
    { id: 'w1_alibi', tier: 1, type: 'word', display: 'alibi', text: 'Work the word “alibi” into a normal chat.', tags: ['lucia', 'jason'] },
    { id: 'w1_velcro', tier: 1, type: 'word', display: 'velcro', text: 'Slip “velcro” into conversation without anyone blinking.', tags: ['quiet'] },
    { id: 'w1_boomerang', tier: 1, type: 'word', display: 'boomerang', text: 'Use “boomerang” casually in conversation.', tags: ['mate'] },
    { id: 'w1_conspiracy', tier: 1, type: 'word', display: 'conspiracy', text: 'Mention a “conspiracy” about the food, weather, or football.', tags: ['united', 'spurs'] },
    { id: 'w1_decoy', tier: 1, type: 'word', display: 'decoy', text: 'Work the word “decoy” naturally into conversation.', tags: ['jason', 'lucia'] },
    { id: 'w1_masterstroke', tier: 1, type: 'word', display: 'masterstroke', text: 'Call an ordinary pub decision a “masterstroke”.', tags: ['boss', 'spurs', 'united'] },
    { id: 'w1_bedlam', tier: 1, type: 'word', display: 'bedlam', text: 'Describe a mild rush at the bar or a messy table as “bedlam”.', tags: ['united', 'mate'] },
    { id: 'w1_palaver', tier: 1, type: 'word', display: 'palaver', text: 'Casually call getting everyone sorted a “palaver”.', tags: ['observer', 'quiet'] },
    { id: 'w1_skedaddle', tier: 1, type: 'word', display: 'skedaddle', text: 'Slip “skedaddle” into a sentence about leaving or moving spots.', tags: ['mate', 'mild'] },
    { id: 'w1_blunder', tier: 1, type: 'word', display: 'blunder', text: 'Use the word “blunder” about food, drinks, or the match.', tags: ['spurs', 'united', 'boss'] },
    { id: 'w1_fiasco', tier: 1, type: 'word', display: 'fiasco', text: 'Call a minor delay, food mix-up, or walk here a “fiasco”.', tags: ['spurs', 'united'] },
    { id: 'w1_loophole', tier: 1, type: 'word', display: 'loophole', text: 'Work “loophole” naturally into pub or round-buying chat.', tags: ['boss', 'observer'] },
    { id: 'w1_whiplash', tier: 1, type: 'word', display: 'whiplash', text: 'Mention getting “whiplash” from the temperature change or a hot take.', tags: ['mate', 'upforit'] },
    { id: 'w1_jamboree', tier: 1, type: 'word', display: 'jamboree', text: 'Refer to tonight’s meet-up or the matchday crowd as a “jamboree”.', tags: ['mate', 'mild'] },
    { id: 'w1_stampede', tier: 1, type: 'word', display: 'stampede', text: 'Use “stampede” about people heading to the bar or leaving at full-time.', tags: ['spurs', 'united'] },
    { id: 'w1_dilemma', tier: 1, type: 'word', display: 'dilemma', text: 'Call choosing what to eat or drink a serious “dilemma”.', tags: ['quiet', 'observer'] },
    { id: 'w1_smuggle', tier: 1, type: 'word', display: 'smuggle', text: 'Casually say “smuggle” in an ordinary sentence.', tags: ['lucia', 'jason'] },
    { id: 'w1_carnage', tier: 1, type: 'word', display: 'carnage', text: 'Describe a messy tray of food or the bar queue as “carnage”.', tags: ['bold', 'mate'] },
    { id: 'w1_deja_vu', tier: 1, type: 'word', display: 'déjà vu', text: 'Claim you’re having “déjà vu” about something totally routine.', tags: ['observer', 'quiet'] },
    { id: 'w1_rigged', tier: 1, type: 'word', display: 'rigged', text: 'Casually say something small (the heating, prices, or a draw) is “rigged”.', tags: ['spurs', 'united', 'jason'] },
    { id: 'w1_rookie', tier: 1, type: 'word', display: 'rookie', text: 'Call a minor error at the table a “rookie” move.', tags: ['boss', 'mate'] },
    { id: 'w1_racket', tier: 1, type: 'word', display: 'racket', text: 'Work the word “racket” into conversation about noise or pub prices.', tags: ['observer', 'lucia'] },

    // ── TIER 1: WARM-UP MISSIONS ──
    { id: 'm1_coat_debate', tier: 1, type: 'mission', text: 'Get someone at the table to debate keeping their coat on indoors versus taking it off.', tags: ['quiet', 'observer'] },
    { id: 'm1_food_rec', tier: 1, type: 'mission', text: 'Get someone to recommend what to order to eat without asking what they’re having.', tags: ['mate', 'mild'] },
    { id: 'm1_cold_journey', tier: 1, type: 'mission', text: 'Find out who had the coldest or grimest journey getting here today.', tags: ['observer', 'quiet'] },
    { id: 'm1_tripadvisor', tier: 1, type: 'mission', text: 'Get someone to rate this pub or spot out of ten as if leaving a TripAdvisor review.', tags: ['boss', 'observer'] },
    { id: 'm1_score_check', tier: 1, type: 'mission', text: 'Get someone to check or bring up a football score without mentioning football first.', tags: ['spurs', 'united'] },
    { id: 'm1_film_drop', tier: 1, type: 'mission', text: 'Get someone to name a film or series they’ve watched recently without asking for recommendations.', tags: ['lucia', 'jason'] },
    { id: 'm1_condiment', tier: 1, type: 'mission', text: 'Get someone to settle a harmless pub-food debate (chips vs wedges, mayo vs ketchup, pint vs bottle).', tags: ['mate', 'quiet'] },
    { id: 'm1_coat_compliment', tier: 1, type: 'mission', text: 'Give someone a dead-sincere compliment on their coat or pint, then carry on like nothing happened.', tags: ['mate', 'mild'] },
    { id: 'm1_three_words', tier: 1, type: 'mission', text: 'Get someone to sum up how today’s going in exactly three words.', tags: ['boss', 'quiet'] },
    { id: 'm1_gta_survive', tier: 1, type: 'mission', text: 'Find out who at the table thinks they’d last longest in a GTA lobby.', tags: ['lucia', 'jason'] },
    { id: 'm1_crisp_opinion', tier: 1, type: 'mission', text: 'Get someone to defend an unpopular pub-snack or crisp flavour.', tags: ['mate', 'upforit'] },
    { id: 'm1_warmth_test', tier: 1, type: 'mission', text: 'Get two people to agree on whether this place passes the warmth test.', tags: ['observer', 'quiet'] },
    { id: 'm1_comfort_meal', tier: 1, type: 'mission', text: 'Find out someone’s ultimate freezing-weather comfort meal without asking directly for their favourite food.', tags: ['mate', 'quiet'] },
    { id: 'm1_scarf_debate', tier: 1, type: 'mission', text: 'Get two people to admit whether they own gloves or a scarf and actually brought them.', tags: ['observer', 'mild'] },
    { id: 'm1_screen_vs_rad', tier: 1, type: 'mission', text: 'Get someone to choose between sitting near the radiator or having the best view of the football screen.', tags: ['spurs', 'united'] },
    { id: 'm1_dec_away', tier: 1, type: 'mission', text: 'Find out which football ground the group reckons would be coldest for a December away day.', tags: ['spurs', 'united'] },
    { id: 'm1_meant_to_leave', tier: 1, type: 'mission', text: 'Get someone to confess what time they actually meant to leave the house today.', tags: ['mate', 'observer'] },
    { id: 'm1_menu_volunteer', tier: 1, type: 'mission', text: 'Without asking directly, get someone to pass you a menu, sauce, or napkin.', tags: ['quiet', 'mild'] },
    { id: 'm1_bar_walk_rank', tier: 1, type: 'mission', text: 'Get someone to point out whether the bar looks busy or quiet before anyone orders.', tags: ['boss', 'observer'] },
    { id: 'm1_pint_glass_check', tier: 1, type: 'mission', text: 'Get someone to defend whether glassware actually changes how a pint tastes.', tags: ['mate', 'upforit'] },
    { id: 'm1_warm_drink', tier: 1, type: 'mission', text: 'Find out who at the table would secretly rather be holding a hot mug right now.', tags: ['quiet', 'observer'] },
    { id: 'm1_halftime_snack', tier: 1, type: 'mission', text: 'Get someone to name their elite halftime snack or pie choice.', tags: ['spurs', 'united', 'mate'] },

    // ── TIER 2: GETTING TRICKY WORDS & PHRASES ──
    { id: 'w2_pelican', tier: 2, type: 'word', display: 'pelican', text: 'Work the word “pelican” naturally into conversation.', tags: ['mate', 'upforit'] },
    { id: 'w2_cul_de_sac', tier: 2, type: 'word', display: 'cul-de-sac', text: 'Slip “cul-de-sac” into chat without drawing attention to it.', tags: ['observer', 'quiet'] },
    { id: 'w2_skulduggery', tier: 2, type: 'word', display: 'skulduggery', text: 'Accuse a mate, a referee, or the bar queue of “skulduggery”.', tags: ['spurs', 'united', 'lucia'] },
    { id: 'w2_codswallop', tier: 2, type: 'word', display: 'codswallop', text: 'Dismiss an opinion at the table as complete “codswallop”.', tags: ['boss', 'mate'] },
    { id: 'w2_catapult', tier: 2, type: 'word', display: 'catapult', text: 'Work “catapult” naturally into conversation.', tags: ['jason', 'upforit'] },
    { id: 'w2_flabbergasted', tier: 2, type: 'word', display: 'flabbergasted', text: 'Say you’re “flabbergasted” about something completely ordinary.', tags: ['observer', 'mate'] },
    { id: 'w2_quicksand', tier: 2, type: 'word', display: 'quicksand', text: 'Slip “quicksand” into a normal conversation.', tags: ['lucia', 'jason'] },
    { id: 'w2_hullabaloo', tier: 2, type: 'word', display: 'hullabaloo', text: 'Refer to noise, celebrating fans, or ordering rounds as a “hullabaloo”.', tags: ['spurs', 'united'] },
    { id: 'w2_somersault', tier: 2, type: 'word', display: 'somersault', text: 'Work “somersault” naturally into conversation.', tags: ['upforit'] },
    { id: 'w2_labyrinth', tier: 2, type: 'word', display: 'labyrinth', text: 'Call the walk to the toilets, the menu, or the route here a “labyrinth”.', tags: ['observer', 'quiet'] },
    { id: 'w2_camouflage', tier: 2, type: 'word', display: 'camouflage', text: 'Slip “camouflage” into conversation without anyone noticing.', tags: ['jason', 'lucia'] },
    { id: 'w2_brouhaha', tier: 2, type: 'word', display: 'brouhaha', text: 'Describe a minor disagreement as a “brouhaha”.', tags: ['boss', 'spurs'] },
    { id: 'w2_mirage', tier: 2, type: 'word', display: 'mirage', text: 'Use “mirage” in a sentence about a pint, the food arriving, or a goal.', tags: ['united', 'mate'] },
    { id: 'w2_poppycock', tier: 2, type: 'word', display: 'poppycock', text: 'Casually call someone’s football or food take “poppycock”.', tags: ['spurs', 'united', 'boss'] },
    { id: 'w2_tomfoolery', tier: 2, type: 'word', display: 'tomfoolery', text: 'Work “tomfoolery” naturally into conversation.', tags: ['mate', 'upforit'] },
    { id: 'w2_ricochet', tier: 2, type: 'word', display: 'ricochet', text: 'Slip “ricochet” into a sentence cleanly.', tags: ['jason', 'spurs', 'united'] },
    { id: 'w2_croissant', tier: 2, type: 'word', display: 'croissant', text: 'Drop “croissant” into chat when there isn’t one in sight.', tags: ['mate', 'quiet'] },
    { id: 'w2_avalanche', tier: 2, type: 'word', display: 'avalanche', text: 'Use “avalanche” about food orders, messages, or weather.', tags: ['observer', 'upforit'] },
    { id: 'w2_bandwagon', tier: 2, type: 'word', display: 'bandwagon', text: 'Accuse someone at the table of jumping on a “bandwagon”.', tags: ['spurs', 'united', 'boss'] },
    { id: 'w2_gobsmacked', tier: 2, type: 'word', display: 'gobsmacked', text: 'Say you’re “gobsmacked” by a tiny pub detail or price.', tags: ['mate', 'observer'] },
    { id: 'w2_cahoots', tier: 2, type: 'word', display: 'cahoots', text: 'Claim two mates or the bartender and kitchen are “in cahoots”.', tags: ['lucia', 'jason'] },
    { id: 'w2_fandango', tier: 2, type: 'word', display: 'fandango', text: 'Call a minor faff or round order a complete “fandango”.', tags: ['upforit', 'mate'] },
    { id: 'w2_galavanting', tier: 2, type: 'word', display: 'galavanting', text: 'Accuse someone of “galavanting” before turning up.', tags: ['boss', 'mate'] },
    { id: 'w2_hornswoggle', tier: 2, type: 'word', display: 'hornswoggle', text: 'Drop “hornswoggle” into conversation without anyone pulling you up.', tags: ['bold', 'lucia'] },
    { id: 'w2_lollygag', tier: 2, type: 'word', display: 'lollygag', text: 'Tell the table not to “lollygag” over deciding on food or the next drink.', tags: ['boss', 'upforit'] },
    { id: 'w2_malarkey', tier: 2, type: 'word', display: 'malarkey', text: 'Dismiss a football excuse or cold complaint as “malarkey”.', tags: ['spurs', 'united'] },
    { id: 'w2_pandemonium', tier: 2, type: 'word', display: 'pandemonium', text: 'Describe a sudden goal celebration or spilled chips as “pandemonium”.', tags: ['spurs', 'united', 'upforit'] },
    { id: 'w2_rigmarole', tier: 2, type: 'word', display: 'rigmarole', text: 'Call paying the bill or getting a table a “rigmarole”.', tags: ['observer', 'quiet'] },
    { id: 'p2_park_the_bus', tier: 2, type: 'word', display: 'park the bus', phrase: true, text: 'Use “park the bus” about something completely non-football (a booth, food order, or bar queue).', tags: ['spurs', 'united'] },
    { id: 'p2_two_halves', tier: 2, type: 'word', display: 'a game of two halves', phrase: true, text: 'Drop “a game of two halves” into a chat about food, the weather, or the walk over.', tags: ['spurs', 'united'] },
    { id: 'p2_long_term', tier: 2, type: 'word', display: 'long-term strategy', phrase: true, text: 'Describe a tiny pub choice (like ordering another bowl of chips) as “long-term strategy”.', tags: ['boss', 'observer'] },
    { id: 'p2_getaway', tier: 2, type: 'word', display: 'getaway vehicle', phrase: true, text: 'Refer to someone’s lift, train, or Uber home as the “getaway vehicle”.', tags: ['lucia', 'jason'] },
    { id: 'p2_rainy_stoke', tier: 2, type: 'word', display: 'cold rainy night in Stoke', phrase: true, text: 'Compare today’s weather, the pub walk, or someone’s commitment to “a cold rainy night in Stoke”.', tags: ['spurs', 'united'] },
    { id: 'p2_circle_back', tier: 2, type: 'word', display: 'circle back', phrase: true, text: 'Tell someone you’ll “circle back” on their pint or food question like a middle manager.', tags: ['boss', 'observer'] },
    { id: 'p2_wanted_level', tier: 2, type: 'word', display: 'five-star wanted level', phrase: true, text: 'Describe a minor bit of chaos or late arrival as having a “five-star wanted level”.', tags: ['lucia', 'jason'] },
    { id: 'p2_squeaky_bum', tier: 2, type: 'word', display: 'squeaky bum time', phrase: true, text: 'Say it’s “squeaky bum time” over something mundane like food arrival or bar service.', tags: ['spurs', 'united', 'mate'] },

    // ── TIER 2: GETTING TRICKY MISSIONS ──
    { id: 'm2_cold_hands_food', tier: 2, type: 'mission', text: 'Start a serious debate on the worst possible food to eat outdoors when your hands are freezing.', tags: ['mate', 'quiet'] },
    { id: 'm2_heating_inspector', tier: 2, type: 'mission', text: 'Convince someone to inspect and rate the pub’s heating like a health-and-safety officer.', tags: ['boss', 'observer'] },
    { id: 'm2_blame_var', tier: 2, type: 'mission', text: 'Get someone to blame either the cold weather or VAR for a totally unrelated minor inconvenience.', tags: ['spurs', 'united'] },
    { id: 'm2_spurs_united_take', tier: 2, type: 'mission', text: 'Get someone to deliver a brutally honest hot take on Spurs or United right now.', tags: ['spurs', 'united'] },
    { id: 'm2_chips_meal', tier: 2, type: 'mission', text: 'Get two people to disagree on whether a shared bowl of chips counts as a proper meal.', tags: ['mate', 'upforit'] },
    { id: 'm2_boardroom_round', tier: 2, type: 'mission', text: 'Get someone to treat the next round of drinks like a high-stakes boardroom signing.', tags: ['boss', 'medium'] },
    { id: 'm2_table_mascot', tier: 2, type: 'mission', text: 'Persuade someone to nominate a menu item, pint glass, or radiator as today’s unofficial mascot.', tags: ['upforit', 'mate'] },
    { id: 'm2_vice_city', tier: 2, type: 'mission', text: 'Get someone to pitch today’s next move as if it’s a GTA mission briefing.', tags: ['lucia', 'jason'] },
    { id: 'm2_best_seat', tier: 2, type: 'mission', text: 'Get two people to agree on the exact best seat in the place for warmth and screen view.', tags: ['observer', 'quiet'] },
    { id: 'm2_snack_rename', tier: 2, type: 'mission', text: 'Get someone to give whatever food is on the table a dramatic new name.', tags: ['upforit', 'mate'] },
    { id: 'm2_echo_word', tier: 2, type: 'mission', text: 'Get two people to independently say the exact same unusual word within two minutes.', tags: ['quiet', 'observer'] },
    { id: 'm2_say_absolutely', tier: 2, type: 'mission', text: 'Get someone to reply “absolutely” to a completely trivial question.', tags: ['upforit', 'boss'] },
    { id: 'm2_gravy_on_chips', tier: 2, type: 'mission', text: 'Start an earnest table ruling on gravy versus curry sauce versus plain salt on chips.', tags: ['mate', 'quiet'] },
    { id: 'm2_british_cold', tier: 2, type: 'mission', text: 'Get someone to use classic British understatement about how freezing it is (“bit fresh”, “brisk”).', tags: ['observer', 'mate'] },
    { id: 'm2_goat_crisp', tier: 2, type: 'mission', text: 'Get three people to name their top pub crisp flavour without revealing you’re scoring it.', tags: ['mate', 'upforit'] },
    { id: 'm2_pint_price_guess', tier: 2, type: 'mission', text: 'Get someone to guess the exact price of a pint here to within 20p.', tags: ['observer', 'boss'] },
    { id: 'm2_coat_warmth_score', tier: 2, type: 'mission', text: 'Get someone to give their own jacket or coat a weather-proof rating out of ten.', tags: ['quiet', 'observer'] },
    { id: 'm2_pub_carpet_lore', tier: 2, type: 'mission', text: 'Get someone to comment on the pub’s decor, lighting, or furniture without looking at it yourself.', tags: ['observer', 'upforit'] },
    { id: 'm2_sub_off_mate', tier: 2, type: 'mission', text: 'Get someone to pick which mate would be first substituted off in a charity five-a-side.', tags: ['spurs', 'united'] },
    { id: 'm2_garlic_bread', tier: 2, type: 'mission', text: 'Get two people to argue over whether garlic bread is a starter or a side.', tags: ['mate', 'boss'] },

    // ── TIER 3: LATE PENALTY WORDS & PHRASES ──
    { id: 'w3_trebuchet', tier: 3, type: 'word', display: 'trebuchet', text: 'Work “trebuchet” into pub chat with complete composure.', tags: ['bold', 'hot'] },
    { id: 'w3_taxidermy', tier: 3, type: 'word', display: 'taxidermy', text: 'Slip “taxidermy” naturally into conversation without breaking stride.', tags: ['observer', 'upforit'] },
    { id: 'w3_platypus', tier: 3, type: 'word', display: 'platypus', text: 'Drop “platypus” into conversation like it happens every Saturday.', tags: ['mate', 'upforit'] },
    { id: 'w3_ventriloquist', tier: 3, type: 'word', display: 'ventriloquist', text: 'Use “ventriloquist” in a normal sentence at the table.', tags: ['bold', 'mate'] },
    { id: 'w3_gargoyle', tier: 3, type: 'word', display: 'gargoyle', text: 'Work “gargoyle” into chat about the weather, a building, or a mate.', tags: ['observer', 'lucia'] },
    { id: 'w3_chinchilla', tier: 3, type: 'word', display: 'chinchilla', text: 'Casually bring up a “chinchilla” without anyone suspecting a thing.', tags: ['mate', 'quiet'] },
    { id: 'w3_kaleidoscope', tier: 3, type: 'word', display: 'kaleidoscope', text: 'Use “kaleidoscope” in a sentence about drinks, lights, or football.', tags: ['observer', 'bold'] },
    { id: 'w3_discombobulated', tier: 3, type: 'word', display: 'discombobulated', text: 'Say you’re “discombobulated” by the cold, the menu, or the score.', tags: ['spurs', 'united', 'mate'] },
    { id: 'w3_gobbledygook', tier: 3, type: 'word', display: 'gobbledygook', text: 'Call a menu description, punditry, or excuse pure “gobbledygook”.', tags: ['boss', 'spurs', 'united'] },
    { id: 'w3_balaclava', tier: 3, type: 'word', display: 'balaclava', text: 'Mention needing a “balaclava” because of the cold without blowing cover.', tags: ['jason', 'lucia', 'upforit'] },
    { id: 'w3_pumpernickel', tier: 3, type: 'word', display: 'pumpernickel', text: 'Work “pumpernickel” into a conversation about food.', tags: ['mate', 'quiet'] },
    { id: 'w3_persnickety', tier: 3, type: 'word', display: 'persnickety', text: 'Call someone’s order or VAR decision “persnickety”.', tags: ['boss', 'observer'] },
    { id: 'w3_trampoline', tier: 3, type: 'word', display: 'trampoline', text: 'Slip “trampoline” into chat without anybody asking why.', tags: ['upforit', 'jason'] },
    { id: 'w3_ballyhoo', tier: 3, type: 'word', display: 'ballyhoo', text: 'Refer to the build-up or atmosphere as a lot of “ballyhoo”.', tags: ['spurs', 'united'] },
    { id: 'w3_accordion', tier: 3, type: 'word', display: 'accordion', text: 'Work the word “accordion” naturally into conversation.', tags: ['observer', 'mate'] },
    { id: 'w3_chandelier', tier: 3, type: 'word', display: 'chandelier', text: 'Drop “chandelier” into conversation in a completely ordinary pub.', tags: ['boss', 'lucia'] },
    { id: 'w3_armadillo', tier: 3, type: 'word', display: 'armadillo', text: 'Slip “armadillo” into pub chat with zero warning.', tags: ['bold', 'mate'] },
    { id: 'w3_banjo', tier: 3, type: 'word', display: 'banjo', text: 'Work the word “banjo” casually into conversation.', tags: ['mate', 'upforit'] },
    { id: 'w3_calamari', tier: 3, type: 'word', display: 'calamari', text: 'Bring up “calamari” when nobody’s ordered anything remotely near it.', tags: ['quiet', 'mate'] },
    { id: 'w3_flamingo', tier: 3, type: 'word', display: 'flamingo', text: 'Drop “flamingo” naturally into chat about football, coats, or standing outside.', tags: ['upforit', 'bold'] },
    { id: 'w3_gondola', tier: 3, type: 'word', display: 'gondola', text: 'Work “gondola” into conversation about getting home or the weather.', tags: ['lucia', 'jason'] },
    { id: 'w3_knickerbocker', tier: 3, type: 'word', display: 'knickerbocker', text: 'Slip “knickerbocker” into a dessert, drink, or nostalgic chat.', tags: ['mate', 'bold'] },
    { id: 'w3_narwhal', tier: 3, type: 'word', display: 'narwhal', text: 'Mention a “narwhal” without anyone blinking.', tags: ['observer', 'hot'] },
    { id: 'w3_origami', tier: 3, type: 'word', display: 'origami', text: 'Work “origami” into chat about napkins, menus, or defending.', tags: ['spurs', 'united', 'observer'] },
    { id: 'w3_tambourine', tier: 3, type: 'word', display: 'tambourine', text: 'Drop “tambourine” casually into pub banter.', tags: ['mate', 'upforit'] },
    { id: 'w3_wombat', tier: 3, type: 'word', display: 'wombat', text: 'Use the word “wombat” in a real sentence and move right on.', tags: ['bold', 'hot'] },
    { id: 'p3_transfer_window', tier: 3, type: 'word', display: 'the transfer window of our lives', phrase: true, text: 'Describe a group decision today as “the transfer window of our lives”.', tags: ['spurs', 'united'] },
    { id: 'p3_laminated', tier: 3, type: 'word', display: 'ambitious, achievable, and crucially, laminated', phrase: true, text: 'Describe a simple plan with a straight face as “ambitious, achievable, and crucially, laminated”.', tags: ['boss'] },
    { id: 'p3_manage_moments', tier: 3, type: 'word', display: 'I don’t manage people, I manage moments', phrase: true, text: 'Deliver “I don’t manage people, I manage moments” completely deadpan.', tags: ['boss', 'observer'] },
    { id: 'p3_getaway_plan', tier: 3, type: 'word', display: 'the getaway plan is coming together', phrase: true, text: 'Say “the getaway plan is coming together” about your next drink, table move, or food order.', tags: ['lucia', 'jason'] },
    { id: 'p3_top_four', tier: 3, type: 'word', display: 'top-four mentality', phrase: true, text: 'Praise a mate’s pub order, seat snag, or coat choice as “top-four mentality”.', tags: ['spurs', 'united', 'boss'] },
    { id: 'p3_outside_box', tier: 3, type: 'word', display: 'outside the box, literally and figuratively', phrase: true, text: 'Say “outside the box, literally and figuratively” about food, football, or tactics.', tags: ['boss', 'spurs', 'united'] },
    { id: 'p3_move_silence', tier: 3, type: 'word', display: 'we move in silence', phrase: true, text: 'Drop “we move in silence” completely straight-faced about grabbing drinks or snacks.', tags: ['lucia', 'jason'] },
    { id: 'p3_big_bucks', tier: 3, type: 'word', display: 'that’s why they pay him the big bucks', phrase: true, text: 'Say “that’s why they pay him the big bucks” about someone doing something completely trivial.', tags: ['boss', 'mate'] },

    // ── TIER 3: LATE PENALTY TIMED CUES ──
    { id: 't3_is_that_time', tier: 3, type: 'timed', timed: true, display: '“Is that the time?”', phrase: true, text: 'As close to {TIME} as possible, glance at your phone or watch and say “Is that the time?” with mild alarm.', tags: ['observer', 'quiet', 'mild'] },
    { id: 't3_balaclava_cold', tier: 3, type: 'timed', timed: true, display: 'balaclava', text: 'Around {TIME}, complain that it’s cold enough outside to warrant a balaclava.', tags: ['upforit', 'medium', 'jason'] },
    { id: 't3_winter_fixture', tier: 3, type: 'timed', timed: true, display: '“Proper winter fixture”', phrase: true, text: 'Within a minute or two of {TIME}, describe today’s conditions as a “proper winter fixture”.', tags: ['spurs', 'united'] },
    { id: 't3_pelican_hour', tier: 3, type: 'timed', timed: true, display: 'pelican', text: 'Work “pelican” into the conversation as close to {TIME} as you can.', tags: ['mate', 'upforit'] },
    { id: 't3_thermostat', tier: 3, type: 'timed', timed: true, display: '“Check the thermostat”', phrase: true, text: 'Around {TIME}, calmly announce that somebody needs to check the thermostat.', tags: ['boss', 'observer'] },
    { id: 't3_right_on_schedule', tier: 3, type: 'timed', timed: true, display: '“Right on schedule”', phrase: true, text: 'Check the clock around {TIME}, give one slow nod, and say “Right on schedule” about whatever’s happening.', tags: ['lucia', 'jason'] },
    { id: 't3_trebuchet_time', tier: 3, type: 'timed', timed: true, display: 'trebuchet', text: 'Drop the word “trebuchet” into the chat as close to {TIME} as possible.', tags: ['bold', 'hot'] },
    { id: 't3_second_half', tier: 3, type: 'timed', timed: true, display: '“To the second half”', phrase: true, text: 'At {TIME}, raise your glass quietly and say “To the second half” before taking a sip.', tags: ['spurs', 'united', 'mate'] },
    { id: 't3_thought_warmer', tier: 3, type: 'timed', timed: true, display: '“Thought it’d be warmer”', phrase: true, text: 'Within two minutes of {TIME}, shiver slightly and say “Honestly, thought it’d be warmer by now”.', tags: ['quiet', 'observer'] },
    { id: 't3_flamingo_time', tier: 3, type: 'timed', timed: true, display: 'flamingo', text: 'Slip the word “flamingo” into table chat as close to {TIME} as possible.', tags: ['mate', 'upforit'] },
    { id: 't3_thats_my_cue', tier: 3, type: 'timed', timed: true, display: '“That’s my cue”', phrase: true, text: 'Around {TIME}, look at the clock, say “Right, that’s my cue”, then sit completely still.', tags: ['lucia', 'jason', 'bold'] },
    { id: 't3_gargoyle_time', tier: 3, type: 'timed', timed: true, display: 'gargoyle', text: 'Drop “gargoyle” into conversation within a couple of minutes of {TIME}.', tags: ['observer', 'bold'] },
    { id: 't3_extra_time', tier: 3, type: 'timed', timed: true, display: '“Feels like extra time”', phrase: true, text: 'Around {TIME}, say “Feels like we’re into extra time here” about food, drinks, or someone’s story.', tags: ['spurs', 'united'] },
    { id: 't3_like_we_practised', tier: 3, type: 'timed', timed: true, display: '“Just like we practised”', phrase: true, text: 'At {TIME}, clink a glass or put a drink down and say “Just like we practised”.', tags: ['boss', 'mate'] },

    // ── TIER 3: LATE PENALTY MISSIONS ──
    { id: 'm3_pundit_food', tier: 3, type: 'mission', text: 'Get someone to give a 10-second Sky Sports halftime analysis of the food or pub so far.', tags: ['spurs', 'united', 'upforit'] },
    { id: 'm3_coat_rankings', tier: 3, type: 'mission', text: 'Start a dead-serious ranking of everyone’s coats or winter layers at the table.', tags: ['observer', 'mate'] },
    { id: 'm3_chip_critic', tier: 3, type: 'mission', text: 'Get someone to deliver an overly serious food-critic review of a single chip or crisp.', tags: ['observer', 'boss'] },
    { id: 'm3_bar_commentary', tier: 3, type: 'mission', text: 'Persuade someone to narrate a mate walking back from the bar or toilets like live commentary.', tags: ['spurs', 'united', 'bold'] },
    { id: 'm3_pub_heist', tier: 3, type: 'mission', text: 'Get two people to cast everyone at the table in a heist film set inside this exact pub.', tags: ['lucia', 'jason', 'upforit'] },
    { id: 'm3_group_slogan', tier: 3, type: 'mission', text: 'Get three people to agree on a completely unnecessary slogan for tonight.', tags: ['boss', 'mate', 'upforit'] },
    { id: 'm3_award_speech', tier: 3, type: 'mission', text: 'Get someone to give a 10-second acceptance speech for an imaginary Pub Regular Award.', tags: ['bold', 'boss'] },
    { id: 'm3_winter_meal', tier: 3, type: 'mission', text: 'Get two people to properly debate the greatest cold-weather pub meal of all time.', tags: ['mate', 'quiet'] },
    { id: 'm3_tactical_order', tier: 3, type: 'mission', text: 'Get someone to explain an ordinary bar-order decision as if it were a tactical formation change.', tags: ['spurs', 'united', 'boss'] },
    { id: 'm3_job_title', tier: 3, type: 'mission', text: 'Get two people to agree on an absurd but flattering job title for you.', tags: ['boss', 'mate', 'bold'] },
    { id: 'm3_post_match_excuse', tier: 3, type: 'mission', text: 'Interview whoever arrived before or after you like a manager defending a terrible away draw.', tags: ['spurs', 'united', 'bold'] },
    { id: 'm3_backup_pub_extract', tier: 3, type: 'mission', text: 'Get two people to agree on a backup pub or food spot if this one gets too cold or packed.', tags: ['lucia', 'jason', 'observer'] },
    { id: 'm3_coaster_critic', tier: 3, type: 'mission', text: 'Get someone to seriously examine a beer mat or menu and judge its design quality.', tags: ['observer', 'boss'] },
    { id: 'm3_shorts_in_winter', tier: 3, type: 'mission', text: 'Spark a heated debate on people who still wear shorts in freezing weather.', tags: ['mate', 'upforit'] },
    { id: 'm3_worst_pl_manager', tier: 3, type: 'mission', text: 'Get two people to vote on who at the table would get sacked quickest as a Premier League manager.', tags: ['spurs', 'united', 'mate'] },
    { id: 'm3_bar_queue_tactics', tier: 3, type: 'mission', text: 'Get someone to explain their personal tactics for getting served fastest at a crowded bar.', tags: ['boss', 'observer'] },

    // ── TIER 4: PROPERLY LATE (BOSS TIER) SINGLE WORDS ──
    { id: 'w4_haberdashery', tier: 4, type: 'word', display: 'haberdashery', gloss: 'A shop selling buttons, ribbons, and sewing gear.', text: 'Slip “haberdashery” cleanly into a pub conversation.', tags: ['observer', 'bold'] },
    { id: 'w4_dirigible', tier: 4, type: 'word', display: 'dirigible', gloss: 'A steerable airship or blimp.', text: 'Work “dirigible” naturally into chat without getting clocked.', tags: ['lucia', 'jason'] },
    { id: 'w4_defenestrate', tier: 4, type: 'word', display: 'defenestrate', gloss: 'To throw someone or something out of a window.', text: 'Drop “defenestrate” into conversation about food, football, or a mate.', tags: ['spurs', 'united', 'bold'] },
    { id: 'w4_onomatopoeia', tier: 4, type: 'word', display: 'onomatopoeia', gloss: 'A word that sounds like the noise it makes, like bang or fizz.', text: 'Use “onomatopoeia” naturally without anyone pulling a face.', tags: ['boss', 'observer'] },
    { id: 'w4_centrifuge', tier: 4, type: 'word', display: 'centrifuge', gloss: 'A spinning machine that separates liquids at high speed.', text: 'Mention a “centrifuge” in the middle of pub chat.', tags: ['hot', 'bold'] },
    { id: 'w4_hippopotamus', tier: 4, type: 'word', display: 'hippopotamus', text: 'Say “hippopotamus” casually in a real sentence and keep moving.', tags: ['mate', 'upforit'] },
    { id: 'w4_guillotine', tier: 4, type: 'word', display: 'guillotine', text: 'Work “guillotine” into chat about a match, bill, or cold breeze.', tags: ['spurs', 'united', 'jason'] },
    { id: 'w4_sesquipedalian', tier: 4, type: 'word', display: 'sesquipedalian', gloss: 'Given to using ridiculously long words.', text: 'Pull off “sesquipedalian” with complete confidence.', tags: ['boss', 'hot'] },
    { id: 'w4_lackadaisical', tier: 4, type: 'word', display: 'lackadaisical', gloss: 'Lacking enthusiasm or effort; lazily careless.', text: 'Call a team’s defending or the bar service “lackadaisical” without drawing attention.', tags: ['spurs', 'united', 'boss'] },
    { id: 'w4_kerplunk', tier: 4, type: 'word', display: 'kerplunk', text: 'Slip “kerplunk” naturally into a sentence at the table.', tags: ['mate', 'upforit'] },
    { id: 'w4_nincompoop', tier: 4, type: 'word', display: 'nincompoop', text: 'Call a referee, a weather forecaster, or a fictional villain a “nincompoop”.', tags: ['spurs', 'united', 'mate'] },
    { id: 'w4_pandiculation', tier: 4, type: 'word', display: 'pandiculation', gloss: 'That full-body stretch and yawn when you wake up or get stiff.', text: 'Drop “pandiculation” smoothly after someone stretches or yawns.', tags: ['observer', 'hot'] },
    { id: 'w4_phantasmagoria', tier: 4, type: 'word', display: 'phantasmagoria', gloss: 'A wild, dreamlike sequence of shifting sights.', text: 'Use “phantasmagoria” casually in pub chat.', tags: ['lucia', 'bold'] },
    { id: 'w4_snollygoster', tier: 4, type: 'word', display: 'snollygoster', gloss: 'A shrewd, unprincipled person (usually a politician or dodgy agent).', text: 'Work “snollygoster” into chat about football agents, pundits, or politics.', tags: ['boss', 'hot'] },

    // ── TIER 4: TWO-WORD COMBOS ──
    { id: 'c4_pelican_alibi', tier: 4, type: 'word', combo: ['pelican', 'alibi'], display: 'pelican + alibi', text: 'Slip BOTH “pelican” and “alibi” into the same conversation without getting caught.', tags: ['lucia', 'jason'] },
    { id: 'c4_trebuchet_gravy', tier: 4, type: 'word', combo: ['trebuchet', 'gravy'], display: 'trebuchet + gravy', text: 'Smuggle BOTH “trebuchet” and “gravy” into the same chat with a straight face.', tags: ['mate', 'bold'] },
    { id: 'c4_taxidermy_relegation', tier: 4, type: 'word', combo: ['taxidermy', 'relegation'], display: 'taxidermy + relegation', text: 'Land BOTH “taxidermy” and “relegation” in the same conversation.', tags: ['spurs', 'united'] },
    { id: 'c4_platypus_thermostat', tier: 4, type: 'word', combo: ['platypus', 'thermostat'], display: 'platypus + thermostat', text: 'Work BOTH “platypus” and “thermostat” into the same pub chat.', tags: ['observer', 'upforit'] },
    { id: 'c4_gargoyle_laminated', tier: 4, type: 'word', combo: ['gargoyle', 'laminated'], display: 'gargoyle + laminated', text: 'Slip BOTH “gargoyle” and “laminated” into one conversation.', tags: ['boss'] },
    { id: 'c4_chinchilla_offside', tier: 4, type: 'word', combo: ['chinchilla', 'offside'], display: 'chinchilla + offside', text: 'Drop BOTH “chinchilla” and “offside” into the same football or pub chat.', tags: ['spurs', 'united', 'mate'] },
    { id: 'c4_flamingo_var', tier: 4, type: 'word', combo: ['flamingo', 'VAR'], display: 'flamingo + VAR', text: 'Slip BOTH “flamingo” and “VAR” into the same conversation.', tags: ['spurs', 'united'] },
    { id: 'c4_wombat_pint', tier: 4, type: 'word', combo: ['wombat', 'pint'], display: 'wombat + pint', text: 'Work BOTH “wombat” and “pint” into one chat without getting clocked.', tags: ['mate', 'upforit'] },
    { id: 'c4_accordion_radiator', tier: 4, type: 'word', combo: ['accordion', 'radiator'], display: 'accordion + radiator', text: 'Land BOTH “accordion” and “radiator” in the same conversation.', tags: ['observer', 'bold'] },
    { id: 'c4_narwhal_chips', tier: 4, type: 'word', combo: ['narwhal', 'chips'], display: 'narwhal + chips', text: 'Drop BOTH “narwhal” and “chips” naturally into food chat.', tags: ['mate', 'quiet'] },
    { id: 'c4_chandelier_offside', tier: 4, type: 'word', combo: ['chandelier', 'offside'], display: 'chandelier + offside', text: 'Slip BOTH “chandelier” and “offside” into the same sentence or chat.', tags: ['spurs', 'united', 'boss'] },
    { id: 'c4_origami_balaclava', tier: 4, type: 'word', combo: ['origami', 'balaclava'], display: 'origami + balaclava', text: 'Smuggle BOTH “origami” and “balaclava” into the same conversation.', tags: ['lucia', 'jason'] },

    // ── TIER 4: SAY-IT-TWICE CHALLENGES ──
    { id: 'x4_ventriloquist', tier: 4, type: 'word', twice: true, display: 'ventriloquist', text: 'Say “ventriloquist” TWICE in separate sentences without anyone calling it out.', tags: ['bold', 'hot'] },
    { id: 'x4_balaclava', tier: 4, type: 'word', twice: true, display: 'balaclava', text: 'Work “balaclava” into conversation TWICE naturally—blame the cold if needed.', tags: ['jason', 'lucia', 'upforit'] },
    { id: 'x4_kaleidoscope', tier: 4, type: 'word', twice: true, display: 'kaleidoscope', text: 'Say “kaleidoscope” TWICE in two different chats without raising suspicion.', tags: ['observer', 'bold'] },
    { id: 'x4_pumpernickel', tier: 4, type: 'word', twice: true, display: 'pumpernickel', text: 'Drop “pumpernickel” TWICE into food or bar chat without getting clocked.', tags: ['mate', 'quiet'] },
    { id: 'x4_discombobulated', tier: 4, type: 'word', twice: true, display: 'discombobulated', text: 'Use “discombobulated” TWICE with complete sincerity.', tags: ['boss', 'spurs', 'united'] },
    { id: 'x4_trebuchet', tier: 4, type: 'word', twice: true, display: 'trebuchet', text: 'Land “trebuchet” TWICE in separate sentences without anyone clocking it.', tags: ['bold', 'hot'] },
    { id: 'x4_platypus', tier: 4, type: 'word', twice: true, display: 'platypus', text: 'Work “platypus” into pub chat TWICE without getting caught.', tags: ['mate', 'upforit'] },
    { id: 'x4_gargoyle', tier: 4, type: 'word', twice: true, display: 'gargoyle', text: 'Drop “gargoyle” TWICE in two separate conversations.', tags: ['observer', 'lucia'] },
    { id: 'x4_armadillo', tier: 4, type: 'word', twice: true, display: 'armadillo', text: 'Say “armadillo” TWICE with zero explanation and a straight face.', tags: ['jason', 'bold'] },

    // ── TIER 4: BOSS TIMED CUES ──
    { id: 't4_way_behind', tier: 4, type: 'timed', timed: true, display: '“Is that the time? We’re way behind”', phrase: true, text: 'As close to {TIME} as possible, check your phone and say “Is that the time? We’re way behind”—then refuse to say behind on what.', tags: ['lucia', 'jason', 'bold'] },
    { id: 't4_taxidermy_time', tier: 4, type: 'timed', timed: true, display: 'taxidermy', text: 'As close to {TIME} as possible, drop “taxidermy” into whatever the table is talking about.', tags: ['observer', 'hot'] },
    { id: 't4_brought_gloves', tier: 4, type: 'timed', timed: true, display: '“Honestly, should’ve brought gloves”', phrase: true, text: 'Within two minutes of {TIME}, sigh and say “Honestly, should’ve brought gloves”—even if you’re indoors by a radiator.', tags: ['mate', 'upforit'] },
    { id: 't4_platypus_time', tier: 4, type: 'timed', timed: true, display: 'platypus', text: 'As close to {TIME} as possible, slip “platypus” into the chat cleanly.', tags: ['upforit', 'hot'] },
    { id: 't4_full_time_whistle', tier: 4, type: 'timed', timed: true, display: '“Full-time whistle’s coming”', phrase: true, text: 'Around {TIME}, say “Careful now, full-time whistle’s coming” about food, drinks, or someone’s story.', tags: ['spurs', 'united', 'boss'] },
    { id: 't4_phase_two', tier: 4, type: 'timed', timed: true, display: '“Alright, phase two”', phrase: true, text: 'Around {TIME}, tap the table once and calmly say “Alright, phase two”.', tags: ['boss', 'lucia', 'jason'] },
    { id: 't4_change_formation', tier: 4, type: 'timed', timed: true, display: '“Right, change of formation”', phrase: true, text: 'Around {TIME}, stand or shift in your seat and say “Right, change of formation”.', tags: ['spurs', 'united', 'boss'] },
    { id: 't4_chinchilla_time', tier: 4, type: 'timed', timed: true, display: 'chinchilla', text: 'Within two minutes of {TIME}, work the word “chinchilla” naturally into chat.', tags: ['mate', 'quiet'] },
    { id: 't4_tell_me_joking', tier: 4, type: 'timed', timed: true, display: '“Tell me you’re joking”', phrase: true, text: 'At {TIME}, look at the time on your phone and mutter “No way—tell me you’re joking”.', tags: ['lucia', 'jason', 'bold'] },
    { id: 't4_kaleidoscope_time', tier: 4, type: 'timed', timed: true, display: 'kaleidoscope', text: 'As close to {TIME} as possible, work “kaleidoscope” into whatever the table is talking about.', tags: ['observer', 'hot'] },
    { id: 't4_lost_dressing_room', tier: 4, type: 'timed', timed: true, display: '“We’ve lost the dressing room”', phrase: true, text: 'Around {TIME}, shake your head once and say “Hate to say it, we’ve lost the dressing room”.', tags: ['spurs', 'united', 'boss'] },
    { id: 't4_freeze_never_mind', tier: 4, type: 'timed', timed: true, display: '“Actually, never mind”', phrase: true, text: 'At {TIME}, start with “Wait—did anybody else just...” then stop and say “Actually, never mind”.', tags: ['observer', 'bold'] },

    // ── TIER 4: BOSS PUB MISSIONS ──
    { id: 'm4_rainy_night', tier: 4, type: 'mission', text: 'Plant a bold matchday take (e.g. cold rainy nights separate real ballers) and get two mates to genuinely argue about it.', tags: ['spurs', 'united', 'bold'] },
    { id: 'm4_look_clock_tv', tier: 4, type: 'mission', text: 'Without pointing or explaining why, get at least three people at the table to look at the TV screen or wall clock together.', tags: ['observer', 'upforit'] },
    { id: 'm4_transfer_round', tier: 4, type: 'mission', text: 'Convince two mates to deliver competing 15-second transfer-deadline pitches for why someone else should get the next round.', tags: ['spurs', 'united', 'boss'] },
    { id: 'm4_thirty_point', tier: 4, type: 'mission', text: 'Get the table to score the pub’s pints, food, and heating out of 10 each, then insist on totalling a 30-point aggregate.', tags: ['boss', 'observer'] },
    { id: 'm4_food_escape', tier: 4, type: 'mission', text: 'Get two people to solemnly agree on your getaway plan if the food takes another twenty minutes.', tags: ['lucia', 'jason', 'bold'] },
    { id: 'm4_cold_mime', tier: 4, type: 'mission', text: 'Persuade someone to stand up and demonstrate just how cold it actually is outside in pure mime.', tags: ['bold', 'hot'] },
    { id: 'm4_dark_by_four', tier: 4, type: 'mission', text: 'Get someone to complain about it getting dark by 4pm without saying “dark”, “winter”, or “cold” yourself.', tags: ['observer', 'quiet'] },
    { id: 'm4_sunday_league_red', tier: 4, type: 'mission', text: 'Get two mates to seriously debate who at the table would collect a red card fastest in a Sunday League match.', tags: ['spurs', 'united', 'upforit'] },
    { id: 'm4_next_pub_forecast', tier: 4, type: 'mission', text: 'Persuade someone to deliver a 10-second weather forecast for the walk to the next pub.', tags: ['bold', 'mate'] },
    { id: 'm4_silent_tribute', tier: 4, type: 'mission', text: 'Get the whole table to hold a serious five-second silence for a completely made-up matchday tragedy (e.g. a dropped tray of chips).', tags: ['bold', 'hot'] },
  ];


  // Additional cards use new IDs; existing saved card IDs remain unchanged.
  const extraDeck = {"words":["aberration","accolade","acrimony","adjudicate","affable","allegiance","ambiguous","anecdotal","arbitrary","arduous","astute","audacious","auspicious","avarice","bellicose","benevolent","bewilderment","bilious","boisterous","brevity","broadsheet","bumbling","cacophony","candid","capricious","catastrophe","cavalier","charlatan","chicanery","clandestine","coincidental","colossal","commotion","composure","concoction","conspicuous","contentious","contraption","conundrum","convivial","credible","cumbersome","cynical","debonair","debacle","deference","delectable","deliberate","delirious","derivative","despondent","diabolical","diplomatic","disgruntled","dubious","eccentric","eclectic","effervescent","elusive","embellishment","emphatic","encumbered","endeavour","enigmatic","entourage","escalation","esteemed","exasperated","exuberant","facetious","farcical","fastidious","felicitous","fervent","flamboyant","flummoxed","formidable","fortuitous","frivolous","frugal","furtive","gallivant","gargantuan","genteel","grandiose","gregarious","grievance","haphazard","harbinger","hearsay","heinous","hyperbole","idiosyncratic","illicit","impartial","impromptu","inadvertent","incongruous","indignant","indisputable","inevitable","ingenious","insolent","insurmountable","intricate","irrefutable","jocular","judicious","juxtaposition","lamentable","languid","ludicrous","magnetism","magnanimous","malarkey","manoeuvre","marvellous","mediocre","melodramatic","meticulous","millinery","misconception","misdemeanour","momentous","monumental","nefarious","nonchalant","noteworthy","obfuscate","oblivious","ominous","opulent","ostentatious","outlandish","palatial","paradox","peculiar","pedantic","perplexed","persnickety","pertinent","phenomenal","plausible","ponderous","portentous","pragmatic","precarious","prominent","quandary","quintessential","rambunctious","rapscallion","rebellious","redoubtable","remarkable","resplendent","resourceful","ridiculous","riveting","salutations","scrupulous","serendipitous","shambolic","shenanigans","soliloquy","speculative","sporadic","stupendous","substantial","superfluous","surreptitious","swashbuckling","taciturn","tantalising","tenacious","tentative","tirade","tremendous","ubiquitous","unanimous","unconventional","unequivocal","unfathomable","unprecedented","unscrupulous","venerable","verbose","versatile","whimsical","zealous"],"missions":["Get someone to name a food they have changed their mind about.","Find out which seat another player would pick on a train.","Get someone to describe their perfect Sunday morning.","Ask someone to settle whether chips need vinegar.","Find out which player prefers an aisle seat.","Get a group member to recommend a breakfast item.","Discover who in the group likes the earliest bedtime.","Get someone to name a drink they have never tried.","Find out another player’s favourite crisp shape.","Get someone to share their ideal rainy-day film genre.","Get a player to choose between a beach and a forest.","Find out what someone puts on their toast.","Get someone to mention a childhood television programme.","Find out who would pack earliest for a holiday.","Get someone to name a food they dislike for its texture.","Find out if a player prefers the window open or closed.","Get someone to suggest a good name for a dog.","Ask someone to choose the best type of potato.","Find out who would rather arrive early for a film.","Get a player to recommend a place for a quiet walk.","Ask someone what their ideal sandwich looks like.","Get someone to reveal their favourite season without asking directly.","Get two players to agree on a completely unnecessary team mascot.","Get someone to rank three types of pub snack.","Start a discussion about the worst possible soundtrack for a quiet meal.","Persuade a player to rate today’s weather like a film critic.","Get someone to invent a name for a fictional five-a-side team.","Get two people to choose a title for today’s adventure.","Get someone to describe a sandwich like a luxury product.","Start a friendly debate about the best film interval snack.","Get a player to invent an award for an everyday achievement.","Ask two people to agree on a name for a fictional pub.","Get someone to rank three modes of transport for comfort.","Start a discussion about the best animal to have as a mascot.","Get someone to give the group an imaginary radio station name.","Persuade a player to name the most dramatic household appliance.","Get someone to describe the venue in the style of an estate agent.","Start a conversation about the ideal theme tune for a commute.","Get a player to compare a snack to a famous film.","Find two different opinions on the correct amount of butter on toast.","Get someone to choose an entrance song for a fictional manager.","Start a debate about the best fictional holiday destination.","Get three people to each contribute one word to a team motto.","Persuade two players to give competing ten-second pitches for a biscuit.","Get a willing player to deliver a mock weather forecast for the group.","Get three people to vote on a mascot made from an ordinary object.","Convince two people to invent an award category for this afternoon.","Get someone to narrate a mundane decision as a nature documentary.","Persuade two players to cast a fictional film about the group.","Get three people to choose a completely unnecessary team colour.","Get a player to announce a snack like a major transfer signing.","Persuade two people to compare the same item to different films.","Get three people to each suggest a name for an imaginary boat.","Start a harmless debate and get two players to argue opposite sides.","Get someone to introduce a willing player like an awards presenter.","Persuade two people to describe the next stop using only film titles.","Get three people to name a different ingredient for an imaginary pie.","Get two players to rank the atmosphere as though judging a competition.","Get three players to invent a dramatic slogan for an ordinary object.","Convince two willing players to deliver rival speeches about the best snack.","Get three people to create the plot of a fictional group heist in one sentence each.","Persuade two players to commentate on a mundane moment as a sporting final.","Get three people to agree on a deliberately overblown group job title.","Get two players to pitch a film sequel about the venue you are in.","Persuade three people to vote on an imaginary award and announce the winner.","Get two people to invent competing advertising slogans for a drink.","Get three people to provide different dramatic chapter titles for today.","Persuade two willing players to jointly present a brief fictional awards ceremony."],"timed":["At {TIME}, casually ask whether anyone knows what time the next train is.","At {TIME}, check your watch and mention that the afternoon is flying by.","At {TIME}, ask someone whether they prefer sweet or salty snacks.","At {TIME}, casually recommend a film genre to someone.","At {TIME}, suggest that the group should pick a mascot.","At {TIME}, ask someone to rate the weather out of ten.","At {TIME}, mention that you could murder a packet of crisps.","At {TIME}, ask someone whether they would rather sit indoors or outside.","At {TIME}, make a harmless prediction about the rest of today.","At {TIME}, give a sincere compliment to someone’s choice of snack.","At {TIME}, ask someone to settle a tea-versus-coffee debate.","At {TIME}, say that the atmosphere is developing nicely.","At {TIME}, mention a fictional place you would like to visit.","At {TIME}, ask someone to name their ideal breakfast.","At {TIME}, announce that the next five minutes are strategically important.","At {TIME}, ask the group to nominate an official mascot.","At {TIME}, make a short, serious toast to an ordinary object.","At {TIME}, describe a minor event like a breaking-news bulletin.","At {TIME}, ask two people to choose a team name for the group.","At {TIME}, describe the next destination as a bold tactical decision.","At {TIME}, ask someone to rate the day like a film review.","At {TIME}, announce that this is a landmark moment for the team.","At {TIME}, ask two people to agree on the best possible entrance music.","At {TIME}, describe an everyday snack as an unlikely hero.","At {TIME}, ask someone to give an imaginary award for best timing.","At {TIME}, suggest a one-sentence title for today’s film."]};
  const usedWordDisplays = new Set(bank.filter(c => c.type === 'word').flatMap(c => [c.display, ...(c.combo || [])]).filter(Boolean).map(v => String(v).toLocaleLowerCase()));
  const freshWords = extraDeck.words.filter(word => !usedWordDisplays.has(word.toLocaleLowerCase()));
  const wordCounts = [28, 36, 34, 35];
  let wordOffset = 0;
  wordCounts.forEach((count, index) => {
    freshWords.slice(wordOffset, wordOffset + count).forEach((word, n) => bank.push({ id: `extra_w${index + 1}_${n}`, tier: index + 1, type: 'word', display: word, text: `Work “${word}” naturally into conversation.`, tags: [] }));
    wordOffset += count;
  });
  const missionCounts = [22, 20, 16, 10];
  let missionOffset = 0;
  missionCounts.forEach((count, index) => {
    extraDeck.missions.slice(missionOffset, missionOffset + count).forEach((text, n) => bank.push({ id: `extra_m${index + 1}_${n}`, tier: index + 1, type: 'mission', text, tags: [] }));
    missionOffset += count;
  });
  extraDeck.timed.forEach((text, index) => bank.push({ id: `extra_t${index < 14 ? 3 : 4}_${index}`, tier: index < 14 ? 3 : 4, type: 'timed', timed: true, display: 'Timed challenge', text, tags: [] }));

  // Separate from the normal deck: one football bonus per player and game.
  const footballWords = ['touchline','nutmeg','sweeper','woodwork','handball','equaliser','hat-trick','clearance','striker','substitute','goalkeeper','captain','freekick','penalty','overhead','backheel','corner','throughball','header','kickoff','winger','scoreline','playmaker','pressing'];
  footballWords.forEach((word, index) => bank.push({ id: `football_bonus_${index}`, tier: 1, type: 'word', display: word, text: `Work “${word}” into conversation.`, tags: [], bonusOnly: true }));

  // New British matchday bonus deck. Original IDs remain for cards already drawn.
  const britishFootballWords = ['gaffer','away day','clean sheet','relegation scrap','six-pointer','top bins','the terraces','injury time','the dugout','park the bus','in the mixer','box-to-box','nil-nil','one-nil','the offside trap','the magic sponge','extra time','stoppage time','the away end','football league','jumpers for goalposts','last gasp winner','cup upset','the league table','squeaky bum time','route one','the touchline','the halfway line','a game of two halves','the dressing room','the floodlights','back of the net','the final whistle','a local derby','the relegation zone','the promotion race','a cup replay','the travelling fans','the club crest','the penalty spot'];
  britishFootballWords.forEach((word, index) => bank.push({ id: `uk_football_bonus_${index}`, tier: 1, type: 'word', display: word, text: `Work “${word}” into conversation.`, tags: [], bonusOnly: true, britishFootball: true }));

  const bankMap = new Map(bank.map(card => [card.id, card]));

  const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
  const normaliseTimeValue = value => {
    const str = typeof value === 'string' ? value.trim() : '';
    return TIME_RE.test(str) ? str : null;
  };
  const nowTimeValue = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  };
  function formatDelayFromFirst(arrivedAt, firstArrivedAt) {
    const current = normaliseTimeValue(arrivedAt);
    const first = normaliseTimeValue(firstArrivedAt);
    if (!current || !first) return '';
    const [ch, cm] = current.split(':').map(Number);
    const [fh, fm] = first.split(':').map(Number);
    let diff = ch * 60 + cm - (fh * 60 + fm);
    if (diff < -720) diff += 1440; // Handle late evening into post-midnight arrival.
    if (diff <= 0) return '';
    if (diff < 60) return `+${diff}m`;
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return mins ? `+${hours}h ${mins}m` : `+${hours}h`;
  }

  const root = document.getElementById('day-app');
  const backLink = document.getElementById('day-back');
  const params = new URLSearchParams(window.location.search);
  const inviteToken = params.get('invite');
  const invitePlace = Number(params.get('arrival'));
  const inviteNameParam = (params.get('name') || '').trim().slice(0, 20);
  const inviteTimeParam = normaliseTimeValue(params.get('time'));
  const guestMode =
    /^[a-f0-9]{32}$/.test(inviteToken || '') &&
    Number.isSafeInteger(invitePlace) &&
    invitePlace > 0 &&
    invitePlace <= 10000;
  const storageKey = guestMode ? KEY + '_invite_' + inviteToken : KEY;

  let data = { arrivals: [] };
  let profiles = { players: {}, admin: null, adminAccesses: [] };
  let active = null;
  let draft = {};
  let step = 0;
  let guestRevealed = false;
  let setupReveal = false;
  let justFinished = false;
  let justDrewBonusHalf = null;
  let lastUndo = null;
  const UNDO_WINDOW_MS = 30000;
  let cardChoiceMode = null;
  let storageAvailable = true;
  let transitionTimer = null;
  let pinFlow = null;
  let pinTimer = null;
  const confirmTimers = new WeakMap();

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.arrivals)) data = saved;
    const savedProfiles = JSON.parse(localStorage.getItem(PROFILE_KEY));
    if (savedProfiles && typeof savedProfiles === 'object') {
      profiles.players =
        savedProfiles.players && typeof savedProfiles.players === 'object' ? savedProfiles.players : {};
      profiles.admin = typeof savedProfiles.admin === 'string' ? savedProfiles.admin : null;
      profiles.adminAccesses = Array.isArray(savedProfiles.adminAccesses) ? savedProfiles.adminAccesses : [];
    }
  } catch (_) {
    storageAvailable = false;
  }

  function persist(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      storageAvailable = false;
      return false;
    }
  }

  const save = () => persist(storageKey, data);
  const saveProfiles = () => persist(PROFILE_KEY, profiles);
  const esc = value =>
    String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const keyFor = name => 'player:' + name.trim().toLocaleLowerCase();
  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
  // Keep stored indices and invitation links stable; sort only the presentation and rank.
  function sortedArrivals() {
    return data.arrivals.map((player, index) => ({ player, index, time: normaliseTimeValue(player.arrivedAt) }))
      .sort((a, b) => a.time && b.time ? a.time.localeCompare(b.time) || a.index - b.index : a.time ? -1 : b.time ? 1 : a.index - b.index);
  }
  function arrivalRank(index) {
    const rank = sortedArrivals().findIndex(item => item.index === index);
    return rank < 0 ? index + 1 : rank + 1;
  }
  const nextPosition = () => {
    if (guestMode) return invitePlace;
    const time = normaliseTimeValue(draft.arrivedAt);
    return time ? 1 + data.arrivals.filter(player => { const t = normaliseTimeValue(player.arrivedAt); return t && t <= time; }).length : data.arrivals.length + 1;
  };
  const currentPosition = () => (guestMode ? invitePlace : arrivalRank(active));

  function setBackButtonVisible(visible) {
    if (backLink) backLink.hidden = !visible;
  }

  function scrollTop() {
    window.scrollTo(0, 0);
    const screen = document.getElementById('screen-day');
    if (screen) screen.scrollTop = 0;
  }

  const warnStorage = () =>
    storageAvailable
      ? ''
      : '<p class="form-message" role="status">This browser can’t save the game. Keep this page open.</p>';

  function generateTargetTime(nowMs = Date.now()) {
    const offset = 12 + Math.floor(Math.random() * 23); // 12..34 minutes ahead
    const target = new Date(nowMs + offset * 60000);
    if (target.getMinutes() % 5 === 0) {
      target.setMinutes(target.getMinutes() + (Math.random() < 0.5 ? 1 : 2));
    }
    const h24 = target.getHours();
    const h12 = h24 % 12 || 12;
    const mm = String(target.getMinutes()).padStart(2, '0');
    return { targetTime: `${h12}:${mm}`, targetTs: target.getTime() };
  }

  function formatCardText(text, targetTime) {
    return String(text).replace(/\{TIME\}/g, targetTime || 'an odd minute');
  }

  function cardTitle(card, targetTime) {
    if (!card) return 'Secret mission';
    if (card.combo) return card.combo.join(' + ');
    if (card.twice) return `${card.display} (×2)`;
    if (card.timed) {
      const label = card.display || 'Timed cue';
      return targetTime ? `${label} · ${targetTime}` : label;
    }
    return card.display || formatCardText(card.text, targetTime);
  }

  function getBaseTier(position) {
    if (position <= 1) return 1;
    if (position <= 3) return 2;
    if (position <= 5) return 3;
    return 4;
  }

  function getFootballBonuses(player) {
    const raw = player && player.footballBonuses && typeof player.footballBonuses === 'object' ? player.footballBonuses : {};
    return { first: raw.first || null, second: raw.second || null };
  }

  function allFootballBonuses(player) {
    const bonuses = getFootballBonuses(player);
    return FOOTBALL_HALVES.map(half => (bonuses[half] ? { half, ...bonuses[half] } : null)).filter(Boolean);
  }

  function footballBonusSummary(player) {
    const list = allFootballBonuses(player);
    const activeCount = list.filter(b => b.status === 'active').length;
    const done = list.filter(b => b.status === 'done').length;
    const caught = list.filter(b => b.status === 'caught').length;
    return { active: activeCount, done, caught, drawn: list.length, remaining: FOOTBALL_HALVES.length - list.length };
  }

  function isFootballOver(now = new Date()) {
    return now.getHours() * 60 + now.getMinutes() >= 17 * 60 + 15;
  }

  function formatMinutesLeft(mins) {
    if (mins <= 0) return 'under a minute';
    if (mins === 1) return '1 min';
    return `${mins} min`;
  }

  function bonusTimingHint(player, now = new Date()) {
    const minutes = now.getHours() * 60 + now.getMinutes();
    const b = getFootballBonuses(player);
    const s = footballBonusSummary(player);
    const finished = s.done + s.caught;

    if (minutes >= 17 * 60 + 15) {
      return {
        headline: 'Full time · Football bonuses closed',
        detail:
          s.active > 0
            ? 'Matchday bonuses closed at 5:15pm — mark your active bonus below to finish it off.'
            : 'Matchday football bonuses wrap up at 5:15pm. Keep going with your regular cards.',
        compact: '',
      };
    }

    if (finished === 2) {
      return {
        headline: 'Both half bonuses finished',
        detail: 'That’s full time on football bonuses — keep going with your regular cards.',
        compact: '',
      };
    }

    if (b.first && b.first.status !== 'active' && !b.second) {
      if (minutes < 15 * 60) {
        return {
          headline: '2nd half bonus ready · 2nd half starts ~4:00pm',
          detail: 'You’ve done your 1st half bonus. Draw your 2nd half bonus now to peek early, or wait for the 2nd half.',
          compact: '2nd half bonus ready (~4:00pm restart)',
        };
      }
      if (minutes < 16 * 60) {
        const toSecond = 16 * 60 - minutes;
        return {
          headline: `2nd half kicks off in ~${formatMinutesLeft(toSecond)} (~4:00pm)`,
          detail:
            minutes >= 15 * 60 + 45
              ? 'Half-time! Great moment to draw your 2nd half bonus ready for the restart.'
              : '1st half bonus done! Draw your 2nd half bonus now to peek early, or wait until ~4:00pm.',
          compact: `2nd half kicks off in ~${formatMinutesLeft(toSecond)} — draw now or at ~4:00pm`,
        };
      }
      if (minutes < 16 * 60 + 45) {
        const toFull = 16 * 60 + 45 - minutes;
        return {
          headline: `2nd half underway · ~${formatMinutesLeft(toFull)} to full-time`,
          detail: 'Pick your 2nd half bonus now and slip it in before the final whistle (~4:45pm).',
          compact: `2nd half underway (~${formatMinutesLeft(toFull)} left) — pick your 2nd half bonus`,
        };
      }
      return {
        headline: 'Final stretch — pick your 2nd half bonus now',
        detail: 'Draw your 2nd half bonus before the full-time whistle goes.',
        compact: 'Draw your 2nd half bonus before full-time',
      };
    }

    if (!b.first && !b.second) {
      if (minutes < 15 * 60) {
        const toKick = 15 * 60 - minutes;
        return {
          headline: `Kick-off in ~${formatMinutesLeft(toKick)} (3:00pm)`,
          detail: 'Draw your 1st half bonus early now, then play it after kick-off. You get another bonus for the 2nd half.',
          compact: `Kick-off in ~${formatMinutesLeft(toKick)} — draw early now`,
        };
      }
      if (minutes < 15 * 60 + 45) {
        const toHalf = 15 * 60 + 45 - minutes;
        return {
          headline: `1st half underway · ~${formatMinutesLeft(toHalf)} to half-time`,
          detail: 'Draw your 1st half bonus now (before half-time). You’ll get a fresh bonus for the 2nd half.',
          compact: `1st half (~${formatMinutesLeft(toHalf)} to half-time) — 2 bonuses to draw`,
        };
      }
      if (minutes < 16 * 60) {
        const toSecond = 16 * 60 - minutes;
        return {
          headline: `Half-time · 2nd half in ~${formatMinutesLeft(toSecond)} (~4:00pm)`,
          detail: 'Draw your 2nd half bonus below ready for the 4:00pm restart.',
          compact: `Half-time · 2nd half in ~${formatMinutesLeft(toSecond)}`,
        };
      }
      if (minutes < 16 * 60 + 45) {
        const toFull = 16 * 60 + 45 - minutes;
        return {
          headline: `2nd half underway · ~${formatMinutesLeft(toFull)} to full-time`,
          detail: 'Draw your 2nd half bonus below and slip it in before the final whistle.',
          compact: `2nd half (~${formatMinutesLeft(toFull)} left) — bonus ready`,
        };
      }
      return {
        headline: 'Matchday bonus · 1 per half',
        detail: 'Draw a bonus word below and use the actual match whistle as your deadline.',
        compact: 'Draw your bonus before the final whistle',
      };
    }

    if (b.first?.status === 'active' && !b.second) {
      if (minutes < 15 * 60) {
        const toKick = 15 * 60 - minutes;
        return {
          headline: `Kick-off in ~${formatMinutesLeft(toKick)} (3:00pm)`,
          detail: 'Use your 1st half word after 3:00pm. Your 2nd half bonus opens for ~4:00pm.',
          compact: `1st half active · kick-off in ~${formatMinutesLeft(toKick)}`,
        };
      }
      if (minutes < 15 * 60 + 45) {
        const toHalf = 15 * 60 + 45 - minutes;
        return {
          headline: `Half-time in ~${formatMinutesLeft(toHalf)} (~3:45pm)`,
          detail: 'Mark your 1st half bonus once nailed, then pick your 2nd half bonus for ~4:00pm.',
          compact: `1st half active · ~${formatMinutesLeft(toHalf)} to half-time`,
        };
      }
      if (minutes < 16 * 60) {
        const toSecond = 16 * 60 - minutes;
        return {
          headline: `Half-time · 2nd half in ~${formatMinutesLeft(toSecond)} (~4:00pm)`,
          detail: 'Mark your 1st half bonus if the whistle’s gone, then draw your 2nd half bonus!',
          compact: `Half-time! Mark 1st half & draw 2nd half (~${formatMinutesLeft(toSecond)})`,
        };
      }
      return {
        headline: '2nd half underway',
        detail: 'Mark your 1st half bonus, and draw your 2nd half bonus below.',
        compact: '2nd half underway — mark 1st half & draw 2nd half',
      };
    }

    if (minutes < 16 * 60) {
      const toSecond = 16 * 60 - minutes;
      return {
        headline: `2nd half kicks off in ~${formatMinutesLeft(toSecond)} (~4:00pm)`,
        detail: 'Play your 2nd half word after the restart and before full-time (~4:45pm).',
        compact: `2nd half in ~${formatMinutesLeft(toSecond)} (~4:00pm)`,
      };
    }
    if (minutes < 16 * 60 + 45) {
      const toFull = 16 * 60 + 45 - minutes;
      return {
        headline: `Full-time in ~${formatMinutesLeft(toFull)} (~4:45pm)`,
        detail: 'Slip your active bonus word in before the actual final whistle.',
        compact: `Active bonus · ~${formatMinutesLeft(toFull)} to full-time`,
      };
    }
    return {
      headline: 'Full-time window · Use the actual whistle',
      detail: 'Mark your bonus once the whistle goes or you pull it off.',
      compact: 'Use the actual whistle to mark your bonus',
    };
  }

  function updateBonusTimer(element, player, mode = 'banner') {
    if (!element || !element.isConnected || !player) return;
    const hint = bonusTimingHint(player, new Date(Date.now()));
    if (mode === 'banner') {
      element.innerHTML = `<div class="bonus-countdown-head">⏱ ${esc(hint.headline)}</div>
        <p class="bonus-countdown-detail">${esc(hint.detail)}</p>
        <small class="bonus-countdown-foot">Estimate for a 3:00pm kick-off — always follow the actual match whistle.</small>`;
    } else if (!hint.compact) {
      element.hidden = true;
    } else {
      element.hidden = false;
      element.textContent = '⏱ ' + hint.compact;
    }
    setTimeout(() => updateBonusTimer(element, player, mode), 30000);
  }

  function getNailedCount(player) {
    if (!player || !Array.isArray(player.completed)) return 0;
    return player.completed.filter(c => c.outcome === 'done').length + allFootballBonuses(player).filter(b => b.status === 'done').length;
  }

  function getCaughtCount(player) {
    if (!player || !Array.isArray(player.completed)) return 0;
    return player.completed.filter(c => c.outcome === 'caught').length + allFootballBonuses(player).filter(b => b.status === 'caught').length;
  }

  function skipStartFromArrival(arrivedAt, fallback = Date.now()) {
    const time = normaliseTimeValue(arrivedAt);
    if (!time) return fallback;
    const [hours, minutes] = time.split(':').map(Number);
    const arrival = new Date(Date.now());
    arrival.setHours(hours, minutes, 0, 0);
    if (arrival.getTime() > Date.now()) arrival.setDate(arrival.getDate() - 1);
    return arrival.getTime();
  }

  function getSkipsUsed(player) {
    return Number.isInteger(player.skipsUsed) ? Math.max(0, player.skipsUsed) : 0;
  }

  function skipAllowance(player, now = Date.now()) {
    const start = Number.isFinite(player.skipStartedAt) ? player.skipStartedAt : skipStartFromArrival(player.arrivedAt, now);
    return INITIAL_SKIPS + SKIPS_PER_INTERVAL * Math.floor(Math.max(0, now - start) / SKIP_INTERVAL_MS);
  }

  function varStatus(player, now = Date.now()) {
    const calls = Array.isArray(player.varCalls) ? player.varCalls : [];
    const recent = calls.filter(time => Number.isFinite(time) && time > now - VAR_WINDOW_MS && time <= now).sort((a, b) => a - b);
    return { total: calls.length, recent: recent.length, nextAt: recent.length >= MAX_VAR_PER_HOUR ? recent[0] + VAR_WINDOW_MS : null };
  }

  function varHint(player) {
    const status = varStatus(player);
    const available = status.nextAt ? ` · next at ${new Date(status.nextAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` : '';
    return `${status.total} VAR ${status.total === 1 ? 'call' : 'calls'} · ${status.recent}/${MAX_VAR_PER_HOUR} in the last hour${available}`;
  }

  function setUndo(player, label, apply) {
    lastUndo = { player, label, apply, expires: Date.now() + UNDO_WINDOW_MS };
  }
  function undoHtml(player, admin = false, scope = 'card') {
    if (!lastUndo || Date.now() >= lastUndo.expires || (!admin && lastUndo.player !== player)) return '';
    if (admin && lastUndo.label !== 'VAR call') return '';
    const action = admin ? 'undo-admin' : scope === 'football' ? 'undo-football' : 'undo-last';
    return `<button type="button" class="btn btn-ghost btn-lg day-cancel undo-action" data-action="${action}">Undo ${esc(lastUndo.label)} · 30 sec</button>`;
  }
  function undoLast(player, admin = false) {
    const item = lastUndo;
    if (!item || Date.now() >= item.expires || (!admin && item.player !== player) || (admin && item.label !== 'VAR call')) { lastUndo = null; return false; }
    const before = JSON.parse(JSON.stringify(item.player));
    if (!item.apply()) { lastUndo = null; return false; }
    if (!save()) { Object.assign(item.player, before); lastUndo = null; return false; }
    lastUndo = null;
    return true;
  }
  function expireUndoButton() {
    const button = root.querySelector('.undo-action');
    if (!button || !lastUndo) return;
    setTimeout(() => { if (button.isConnected && (!lastUndo || Date.now() >= lastUndo.expires)) button.remove(); }, Math.max(0, lastUndo.expires - Date.now()) + 50);
  }

  function recordVar(player) {
    if (!player || varStatus(player).recent >= MAX_VAR_PER_HOUR) return 'limit';
    if (!Array.isArray(player.varCalls)) player.varCalls = [];
    player.varCalls.push(Date.now());
    if (!save()) { player.varCalls.pop(); return 'storage'; }
    const timestamp = player.varCalls[player.varCalls.length - 1], count = player.varCalls.length;
    setUndo(player, 'VAR call', () => {
      if (player.varCalls.length !== count || player.varCalls[count - 1] !== timestamp) return false;
      player.varCalls.pop(); return true;
    });
    return 'ok';
  }

  function getEffectiveTier(position, nailedCount) {
    return Math.min(4, getBaseTier(position) + Math.max(0, nailedCount));
  }

  function getMissionComfortCap(answers) {
    const spiceCap = { mild: 2, medium: 3, hot: 4 }[answers && answers.spice] || 2;
    const adventureCap = { quiet: 2, upforit: 3, bold: 4 }[answers && answers.adventure] || 2;
    return Math.min(spiceCap, adventureCap);
  }

  function pickWeighted(candidates, preferences) {
    const weights = candidates.map(card => {
      const matches = (card.tags || []).filter(tag => preferences.includes(tag)).length;
      return 1 + matches * 3;
    });
    const total = weights.reduce((sum, w) => sum + w, 0);
    let r = Math.random() * total;
    for (let i = 0; i < candidates.length; i++) {
      r -= weights[i];
      if (r <= 0) return candidates[i];
    }
    return candidates[candidates.length - 1];
  }

  function choose(answers, position, excludeIds = [], nailedCount = 0, lastCardId = null, kind = 'wildcard') {
    const safeAnswers = answers || {};
    const targetTier = getEffectiveTier(position, nailedCount);
    const comfortCap = getMissionComfortCap(safeAnswers);
    const missionTier = Math.min(targetTier, comfortCap);

    // Words & timed cues stay at full arrival+streak difficulty; missions stay inside comfort cap.
    const tierWords = bank.filter(m => m.tier === targetTier && m.type === 'word' && !m.bonusOnly);
    const tierTimed = bank.filter(m => m.tier === targetTier && m.type === 'timed');
    const tierMissions = bank.filter(m => m.tier === missionTier && m.type === 'mission');

    const bonusDisplays = new Set(
      data.arrivals.flatMap(player =>
        allFootballBonuses(player).map(b => bankMap.get(b.id)?.display?.toLocaleLowerCase())
      ).filter(Boolean)
    );
    const filterFresh = list => list.filter(m => !excludeIds.includes(m.id) && !bonusDisplays.has(m.display?.toLocaleLowerCase()) && !(m.combo || []).some(word => bonusDisplays.has(word.toLocaleLowerCase())));

    const missionBias = targetTier > comfortCap ? 0.15 : targetTier >= 3 ? 0.28 : 0.45;
    const timedShare = tierTimed.length ? 0.3 : 0;
    const roll = Math.random();

    let bucket;
    if (kind === 'word') {
      bucket = filterFresh(tierWords);
    } else if (kind === 'mission') {
      bucket = filterFresh(tierMissions);
    } else if (roll < timedShare) {
      bucket = filterFresh(tierTimed);
    } else if (roll < timedShare + missionBias) {
      bucket = filterFresh(tierMissions);
    } else {
      bucket = filterFresh(tierWords);
    }

    if (!bucket.length) {
      const combined = kind === 'word' ? tierWords : kind === 'mission' ? tierMissions : [...tierWords, ...tierTimed, ...tierMissions];
      bucket = filterFresh(combined);
    }
    // Broaden to lower tiers before declaring the unused deck exhausted.
    if (!bucket.length) {
      bucket = filterFresh(bank.filter(card => !card.bonusOnly && (kind === 'wildcard' || card.type === kind) && (card.type === 'mission'
        ? card.tier <= missionTier : card.tier <= targetTier)));
    }
    if (!bucket.length) return null;

    const preferences = [
      safeAnswers.spice,
      safeAnswers.adventure,
      safeAnswers.gta,
      safeAnswers.football,
      safeAnswers.office,
    ].filter(Boolean);

    return pickWeighted(bucket, preferences);
  }

  function makeCardInstance(card) {
    if (!card) return null;
    const instance = { id: card.id, drawnAt: Date.now() };
    if (card.timed) {
      const { targetTime, targetTs } = generateTargetTime(instance.drawnAt);
      instance.targetTime = targetTime;
      instance.targetTs = targetTs;
    }
    return instance;
  }

  function normaliseArrivals() {
    let dirty = false;
    const normaliseBonus = entry =>
      entry && typeof entry === 'object' && bankMap.get(entry.id)?.bonusOnly && ['active', 'done', 'caught'].includes(entry.status)
        ? { id: entry.id, status: entry.status }
        : null;
    data.arrivals = (Array.isArray(data.arrivals) ? data.arrivals : [])
      .filter(p => p && typeof p === 'object' && typeof p.name === 'string' && p.name.trim())
      .map((p, index) => {
        const arrivedAt = normaliseTimeValue(p.arrivedAt);
        if (p.invited) {
          return {
            name: p.name.trim().slice(0, 20),
            invited: true,
            token: typeof p.token === 'string' ? p.token : makeToken(),
            varCalls: Array.isArray(p.varCalls) ? p.varCalls.filter(t => Number.isFinite(t) && t > 0) : [],
            ...(arrivedAt ? { arrivedAt } : {}),
          };
        }

        const answers = p.answers && typeof p.answers === 'object' ? { ...p.answers } : {};
        // Existing games have no skip/VAR history. Preserve every recorded value on reload.
        const skipsUsed = Number.isInteger(p.skipsUsed) ? Math.max(0, p.skipsUsed) : 0;
        const skipStartedAt = Number.isFinite(p.skipStartedAt) ? p.skipStartedAt : skipStartFromArrival(arrivedAt, p.current?.drawnAt || Date.now());
        if (!Number.isFinite(p.skipStartedAt)) dirty = true;
        const varCalls = Array.isArray(p.varCalls) ? p.varCalls.filter(t => Number.isFinite(t) && t > 0) : [];
        const completed = Array.isArray(p.completed)
          ? p.completed
              .filter(c => c && typeof c === 'object' && bankMap.has(c.id))
              .map(c => ({
                id: c.id,
                outcome: c.outcome === 'caught' ? 'caught' : 'done',
                targetTime: typeof c.targetTime === 'string' ? c.targetTime : undefined,
                completedAt: Number.isFinite(c.completedAt) ? c.completedAt : Date.now(),
                tier: Number.isInteger(c.tier) ? c.tier : (bankMap.get(c.id)?.tier || 1),
              }))
          : [];
        const seenIds = Array.isArray(p.seenIds) ? [...new Set(p.seenIds.filter(id => typeof id === 'string'))] : [];

        const footballBonuses = { first: null, second: null };
        if (p.footballBonuses && typeof p.footballBonuses === 'object') {
          footballBonuses.first = normaliseBonus(p.footballBonuses.first);
          footballBonuses.second = normaliseBonus(p.footballBonuses.second);
          if (
            !footballBonuses.first &&
            footballBonuses.second &&
            footballBonuses.second.status !== 'active' &&
            new Date(Date.now()).getHours() < 16
          ) {
            footballBonuses.first = footballBonuses.second;
            footballBonuses.second = null;
            dirty = true;
          }
        } else if (
          p.footballBonus &&
          bankMap.get(p.footballBonus.id)?.bonusOnly &&
          ['half', 'full'].includes(p.footballBonus.target) &&
          ['active', 'done', 'caught'].includes(p.footballBonus.status)
        ) {
          const targetSlot = p.footballBonus.target === 'half' || p.footballBonus.status !== 'active' ? 'first' : 'second';
          footballBonuses[targetSlot] = {
            id: p.footballBonus.id,
            status: p.footballBonus.status,
          };
          dirty = true;
        }

        let current = null;
        if (p.current && typeof p.current === 'object' && bankMap.has(p.current.id)) {
          current = {
            id: p.current.id,
            drawnAt: Number.isFinite(p.current.drawnAt) ? p.current.drawnAt : Date.now(),
            ...(typeof p.current.targetTime === 'string' ? { targetTime: p.current.targetTime } : {}),
            ...(Number.isFinite(p.current.targetTs) ? { targetTs: p.current.targetTs } : {}),
          };
        } else if (p.current === undefined && p.missionId !== undefined && p.missionId !== null && !p.done) {
          // Migrate legacy v1 entry cleanly.
          dirty = true;
          if (typeof p.missionId === 'string' && bankMap.has(p.missionId)) {
            current = makeCardInstance(bankMap.get(p.missionId));
          } else {
            const pos = guestMode ? invitePlace : index + 1;
            current = makeCardInstance(choose(answers, pos, seenIds, completed.filter(c => c.outcome === 'done').length));
          }
          if (current && !seenIds.includes(current.id)) seenIds.push(current.id);
        }

        if (current && !seenIds.includes(current.id)) {
          seenIds.push(current.id);
          dirty = true;
        }

        return {
          name: p.name.trim().slice(0, 20),
          ...(arrivedAt ? { arrivedAt } : {}),
          answers,
          current,
          completed,
          skipsUsed,
          footballBonuses,
          skipStartedAt,
          varCalls,
          seenIds,
          lastOutcome: p.lastOutcome === 'caught' || p.lastOutcome === 'done' ? p.lastOutcome : null,
          missionId: current ? current.id : null,
          done: Boolean(!current && completed.length > 0),
        };
      });

    if (dirty) save();
  }

  normaliseArrivals();

  function updateAdminStatus() {
    const count = profiles.adminAccesses.length;
    const last = count
      ? new Date(profiles.adminAccesses[count - 1]).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
      : '';
    const message = count
      ? `Admin viewed missions ${count} ${count === 1 ? 'time' : 'times'}. Last opened ${last}.`
      : 'Admin has not viewed missions on this phone.';
    const status = document.getElementById('admin-access-status');
    if (status) status.textContent = message;
    return message;
  }

  function makeToken() {
    const bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function inviteUrl(invite, index) {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    url.searchParams.set('invite', invite.token);
    url.searchParams.set('arrival', String(index + 1));
    if (invite.name) url.searchParams.set('name', invite.name);
    if (invite.arrivedAt) url.searchParams.set('time', invite.arrivedAt);
    return url.href;
  }

  function activeIdsOtherThan(playerIndex) {
    return [...new Set(data.arrivals.flatMap((player, index) => {
      if (index === playerIndex || player.invited) return [];
      return [player.current?.id, ...(player.seenIds || []), ...(player.completed || []).map(card => card.id)].filter(Boolean);
    }))];
  }

  function formatActiveDuration(drawnAt, now = Date.now()) {
    if (!Number.isFinite(drawnAt)) return '';
    const mins = Math.max(0, Math.floor((now - drawnAt) / 60000));
    if (mins < 1) return 'Active <1m';
    if (mins < 60) return `Active ${mins}m`;
    const hours = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem ? `Active ${hours}h ${rem}m` : `Active ${hours}h`;
  }

  function renderArrivalBadge(p) {
    if (p.invited) return `<div class="arrival-meta"><span>Own phone · tallies not synced</span><span class="arrival-stat">VAR ${varStatus(p).total} (here)</span></div>`;
    const completed = getNailedCount(p);
    const caught = getCaughtCount(p);
    const parts = [`<span class="arrival-score${completed ? '' : ' is-neutral'}">${completed ? '✓ ' : ''}${completed} completed</span>`];
    if (caught > 0) parts.push(`<span class="arrival-score is-busted">✕ ${caught} caught</span>`);
    const stats = [`<span class="arrival-skip" aria-label="${getSkipsUsed(p)} of ${skipAllowance(p)} skips used"><span aria-hidden="true">↪</span> ${getSkipsUsed(p)}/${skipAllowance(p)} skips</span>`, `<span class="arrival-var" aria-label="${varStatus(p).total} VAR calls"><span class="arrival-var-icon" aria-hidden="true">▣</span> VAR <strong>${varStatus(p).total}</strong></span>`];
    const b = getFootballBonuses(p);
    const s = footballBonusSummary(p);
    if (isFootballOver()) {
      if (s.drawn > 0) stats.push(`<span class="arrival-stat">⚽ Bonuses ${s.done}/${s.drawn}</span>`);
    } else if (s.done + s.caught === 2) {
      stats.push(`<span class="arrival-stat">⚽ Bonuses ${s.done}/2</span>`);
    } else if (s.active === 2) {
      stats.push('<span class="arrival-stat">⚽ 2 bonuses active</span>');
    } else if (b.first?.status === 'active') {
      stats.push('<span class="arrival-stat">⚽ 1st half active</span>');
    } else if (b.second?.status === 'active') {
      stats.push('<span class="arrival-stat">⚽ 2nd half active</span>');
    } else if (s.drawn === 1) {
      stats.push(`<span class="arrival-stat">⚽ ${b.first ? '2nd half to draw' : '1st half to draw'}</span>`);
    } else {
      stats.push('<span class="arrival-stat">⚽ Bonus to draw</span>');
    }
    if (!p.current) {
      stats.push('<span>Ready to draw</span>');
    } else {
      const activeFor = formatActiveDuration(p.current.drawnAt);
      if (activeFor) stats.push(`<span class="arrival-stat">${esc(activeFor)}</span>`);
    }
    return `<div class="arrival-meta arrival-meta-stacked"><div class="arrival-meta-row">${parts.join('')}</div><div class="arrival-meta-row">${stats.join('')}</div></div>`;
  }

  function resetPinFlow() {
    clearTimeout(pinTimer);
    pinTimer = null;
    pinFlow = null;
  }

  function stageLabelForPinFlow(flow) {
    if (!flow) return 'Tap your 4-digit PIN';
    if (flow.stage === 'verify') return 'Tap your 4-digit PIN';
    if (flow.stage === 'current') return 'Tap your current PIN';
    if (flow.stage === 'create') return flow.mode === 'change-admin' ? 'Tap a new 4-digit PIN' : 'Choose a 4-digit PIN';
    if (flow.stage === 'confirm') return 'Confirm your 4-digit PIN';
    return 'Tap your 4-digit PIN';
  }

  function renderPinPadHtml(flow) {
    const stageLabel = stageLabelForPinFlow(flow);
    const entryLength = flow.entry.length;
    const dots = Array.from({ length: 4 }, (_, i) =>
      `<span class="pin-dot${i < entryLength ? ' filled' : ''}"></span>`
    ).join('');
    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9]
      .map(d => `<button type="button" class="pin-key" data-pin-digit="${d}">${d}</button>`)
      .join('');
    return `<div class="pin-pad" id="day-pin-pad">
      <span class="pin-stage-label" id="day-pin-stage">${esc(stageLabel)}</span>
      <div class="pin-dots" id="day-pin-dots" role="status" aria-live="polite" aria-label="${entryLength} of 4 digits entered">${dots}</div>
      <div class="pin-keypad" role="group" aria-label="PIN keypad">
        ${digits}
        <button type="button" class="pin-key is-util" data-pin-action="clear">Clear</button>
        <button type="button" class="pin-key" data-pin-digit="0">0</button>
        <button type="button" class="pin-key is-util" data-pin-action="back" aria-label="Backspace">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z"/><path d="m18 9-6 6M12 9l6 6"/>
          </svg>
        </button>
      </div>
      <div class="pin-pad-actions" id="day-pin-actions"${flow.stage === 'confirm' ? '' : ' hidden'}>
        <button type="button" class="text-button" data-action="pin-restart">Start over</button>
      </div>
      <p id="day-pin-error" class="form-message" role="status" hidden></p>
    </div>`;
  }

  function refreshDayPinUi() {
    if (!pinFlow) return;
    const stageEl = document.getElementById('day-pin-stage');
    const dotsEl = document.getElementById('day-pin-dots');
    const actionsEl = document.getElementById('day-pin-actions');
    if (stageEl) stageEl.textContent = stageLabelForPinFlow(pinFlow);
    if (dotsEl) {
      dotsEl.setAttribute('aria-label', `${pinFlow.entry.length} of 4 digits entered`);
      dotsEl.querySelectorAll('.pin-dot').forEach((dot, i) => {
        dot.classList.toggle('filled', i < pinFlow.entry.length);
      });
    }
    if (actionsEl) actionsEl.hidden = pinFlow.stage !== 'confirm';
  }

  function failDayPin(message) {
    if (!pinFlow) return;
    pinFlow.entry = '';
    pinFlow.busy = false;
    refreshDayPinUi();
    const errorEl = document.getElementById('day-pin-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
    const dotsEl = document.getElementById('day-pin-dots');
    if (dotsEl) {
      dotsEl.classList.remove('is-error', 'shake');
      void dotsEl.offsetWidth;
      dotsEl.classList.add('is-error', 'shake');
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => dotsEl.classList.remove('is-error', 'shake'), reduced ? 0 : 380);
    }
  }

  function completePinFlow() {
    if (!pinFlow) return;
    const mode = pinFlow.mode;
    const person = pinFlow.person;

    if (mode === 'quiz') {
      resetPinFlow();
      draft.pinVerifiedFor = keyFor(person);
      step = 2;
      renderQuiz();
      return;
    }
    if (mode === 'unlock') {
      resetPinFlow();
      reveal();
      return;
    }
    if (mode === 'admin') {
      profiles.adminAccesses.push(new Date().toISOString());
      if (!saveProfiles()) {
        profiles.adminAccesses.pop();
        failDayPin('Cannot record admin access on this phone.');
        return;
      }
      resetPinFlow();
      updateAdminStatus();
      adminView();
      return;
    }
    if (mode === 'change-admin') {
      resetPinFlow();
      adminView();
    }
  }

  function submitPinStage() {
    if (!pinFlow) return;
    const code = pinFlow.entry;
    if (!/^\d{4}$/.test(code)) {
      failDayPin('Tap four digits.');
      return;
    }

    if (pinFlow.stage === 'current') {
      if (code !== profiles.admin) {
        failDayPin('That current PIN doesn’t match.');
        return;
      }
      pinFlow.stage = 'create';
      pinFlow.firstPin = '';
      pinFlow.entry = '';
      pinFlow.busy = false;
      refreshDayPinUi();
      return;
    }

    if (pinFlow.stage === 'verify') {
      const expected = pinFlow.person === 'admin' ? profiles.admin : profiles.players[keyFor(pinFlow.person)];
      if (code !== expected) {
        failDayPin('That PIN doesn’t match.');
        return;
      }
      completePinFlow();
      return;
    }

    if (pinFlow.stage === 'create') {
      pinFlow.firstPin = code;
      pinFlow.stage = 'confirm';
      pinFlow.entry = '';
      pinFlow.busy = false;
      refreshDayPinUi();
      return;
    }

    if (pinFlow.stage === 'confirm') {
      if (code !== pinFlow.firstPin) {
        failDayPin('Those PINs don’t match — tap again to confirm.');
        return;
      }
      const isAdmin = pinFlow.person === 'admin';
      const prevAdmin = profiles.admin;
      if (isAdmin) profiles.admin = code;
      else profiles.players[keyFor(pinFlow.person)] = code;
      if (!saveProfiles()) {
        if (isAdmin) profiles.admin = prevAdmin;
        else delete profiles.players[keyFor(pinFlow.person)];
        failDayPin('PIN could not be saved on this phone.');
        return;
      }
      completePinFlow();
    }
  }

  function handlePinDigit(digit) {
    if (!pinFlow || pinFlow.busy || !/^\d$/.test(digit) || pinFlow.entry.length >= 4) return;
    const errorEl = document.getElementById('day-pin-error');
    if (errorEl) errorEl.hidden = true;
    pinFlow.entry += digit;
    refreshDayPinUi();
    if (pinFlow.entry.length === 4) {
      pinFlow.busy = true;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      pinTimer = setTimeout(submitPinStage, reduced ? 0 : 120);
    }
  }

  function handlePinAction(action) {
    if (!pinFlow || pinFlow.busy) return;
    const errorEl = document.getElementById('day-pin-error');
    if (errorEl) errorEl.hidden = true;
    if (action === 'back') {
      pinFlow.entry = pinFlow.entry.slice(0, -1);
      refreshDayPinUi();
    } else if (action === 'clear') {
      pinFlow.entry = '';
      refreshDayPinUi();
    }
  }

  function updateHalftimeReminder(element) {
    if (!element || !element.isConnected) return;
    const now = new Date(Date.now()), minutes = now.getHours() * 60 + now.getMinutes();
    const half = 15 * 60 + 45, restart = 16 * 60;
    if (minutes >= half && minutes < restart) {
      element.hidden = false;
      element.textContent = '⚽ Half-time check: mark your 1st half bonus and draw your 2nd half bonus.';
    } else { element.hidden = true; }
    const nextMinutes = minutes < half ? half : minutes < restart ? restart : null;
    if (nextMinutes !== null) {
      const next = new Date(now.getTime()); next.setHours(Math.floor(nextMinutes / 60), nextMinutes % 60, 0, 0);
      setTimeout(() => updateHalftimeReminder(element), Math.max(0, next.getTime() - now.getTime()) + 50);
    }
  }

  function home() {
    clearTimeout(transitionTimer);
    resetPinFlow();
    active = null;
    draft = {};
    step = 0;
    guestRevealed = false;
    setupReveal = false;
    justFinished = false;
    justDrewBonusHalf = null;
    if (guestMode) return guestHome();

    setBackButtonVisible(true);
    const status = updateAdminStatus();
    const ordered = sortedArrivals();
    const firstTime = ordered[0]?.time;
    const hasArrivals = data.arrivals.length > 0;
    const headerBlock = hasArrivals
      ? `<div class="day-heading is-ongoing">
          <span class="eyebrow">Game in progress</span>
          <h1>The Late Arrival</h1>
        </div>`
      : `<div class="day-heading">
          <span class="eyebrow">For the whole day</span>
          <h1>The Late Arrival</h1>
          <p>Pass the phone as each person arrives, or send private phone links. Nail your card to draw an even harder one.</p>
        </div>`;
    const actionsBlock = hasArrivals
      ? `<div class="day-actions-row">
          <button type="button" class="btn btn-primary" data-action="new">Next arrival →</button>
          <button type="button" class="btn btn-ghost" data-action="invite-form">Invite phone</button>
        </div>`
      : `<p class="day-note">Five questions. Early birds start gentle; later arrivals get weirder secret words and timed cues.</p>
        <div class="day-actions-stack">
          <button type="button" class="btn btn-primary btn-lg" data-action="new">First arrival →</button>
          <button type="button" class="btn btn-ghost btn-lg" data-action="invite-form">Invite to their own phone</button>
        </div>`;

    root.innerHTML = `${headerBlock}
      ${warnStorage()}
      <div id="halftime-reminder" class="halftime-reminder" role="status" hidden></div>
      ${actionsBlock}
      <div class="arrivals-head${hasArrivals ? ' is-ongoing' : ''}"><h2>Today’s arrivals</h2><span>${data.arrivals.length}</span></div>
      ${
        data.arrivals.length
          ? `<div class="arrivals">${ordered
              .map(({ player: p, index: i }, rank) => {
                const timeHtml = p.arrivedAt ? `<span class="arrival-clock">${esc(p.arrivedAt)}</span>` : '';
                const delta = rank > 0 ? formatDelayFromFirst(p.arrivedAt, firstTime) : '';
                const deltaHtml = delta ? `<span class="arrival-delta">${esc(delta)}</span>` : '';
                return `<button type="button" class="arrival" data-action="${p.invited ? 'invite-view' : 'view'}" data-index="${i}">
                  <span class="arrival-number">${ord(rank + 1)}</span>
                  <div class="arrival-main">
                    <div class="arrival-name-row">
                      <span class="arrival-name">${esc(p.name)}</span>
                      ${timeHtml}
                      ${deltaHtml}
                    </div>
                    ${renderArrivalBadge(p)}
                  </div>
                  <span class="arrival-action">${p.invited ? 'Link →' : 'Unlock →'}</span>
                </button>`;
              })
              .join('')}</div>
              <button type="button" class="text-button reset-day" data-action="reset">Start a new day</button>`
          : '<p class="day-small">No arrivals yet.</p>'
      }
      <div class="admin-footer">
        <button type="button" class="text-button" data-action="admin">Host admin</button>
        <p class="day-small">${esc(status)}</p>
      </div>`;
    updateHalftimeReminder(document.getElementById('halftime-reminder'));
    scrollTop();
  }

  function guestHome() {
    setBackButtonVisible(false);
    const player = data.arrivals[0];
    if (!player) {
      const nameIntro = inviteNameParam ? `Welcome, ${esc(inviteNameParam)}. ` : '';
      root.innerHTML = `<div class="day-heading">
          <span class="eyebrow">Your invitation · ${ord(invitePlace)} arrival${
            inviteTimeParam ? ' · Arrived ' + esc(inviteTimeParam) : ''
          }</span>
          <h1>The Late Arrival</h1>
          <p>${nameIntro}Answer five quick questions to draw your secret card.</p>
        </div>
        ${warnStorage()}
        <button type="button" class="btn btn-primary btn-lg" data-action="new">Get started →</button>
        <p class="day-note">Everything stays privately on your phone. Keep this link handy to return to your card and draw your next one.</p>`;
      scrollTop();
      return;
    }

    if (guestRevealed) {
      active = 0;
      return reveal();
    }

    const nailed = getNailedCount(player);
    const caught = getCaughtCount(player);
    const statusLine = player.current
      ? 'Your secret card is tucked away below. Make sure nobody is looking over your shoulder.'
      : 'You’re ready to draw your next card.';

    root.innerHTML = `<div class="day-heading">
        <span class="eyebrow">${ord(invitePlace)} arrival · ${esc(player.name)}${
          player.arrivedAt ? ' · ' + esc(player.arrivedAt) : ''
        }</span>
        <h1>Keep it quiet</h1>
      </div>
      ${warnStorage()}
      <div class="surface guest-veil-card">
        <span class="eyebrow">${nailed + caught > 0 ? `${nailed} nailed · ${caught} caught` : 'Private on this phone'}</span>
        <h2>${player.current ? 'Card hidden' : 'Ready for the next one'}</h2>
        <p>${statusLine}</p>
        <button type="button" class="btn btn-primary btn-lg" data-action="guest-reveal">${
          player.current ? 'Tap to reveal my card →' : 'Open my log & draw next →'
        }</button>
      </div>`;
    scrollTop();
  }

  function inviteForm() {
    resetPinFlow();
    setBackButtonVisible(false);
    const names = DEFAULT_PLAYERS.filter(name => !data.arrivals.some(p => keyFor(p.name) === keyFor(name)));
    root.innerHTML = `<div class="day-heading">
        <span class="eyebrow">${ord(nextPosition())} arrival</span>
        <h1>Invite their phone</h1>
        <p>Create a private link when they turn up to lock in their arrival spot.</p>
      </div>
      ${
        names.length
          ? `<div class="default-players" aria-label="Suggested players">${names
              .map(n => `<button type="button" class="default-player" data-action="pick-invite-name" data-name="${esc(n)}">${esc(n)}</button>`)
              .join('')}</div>`
          : ''
      }
      <form id="invite-form">
        <div class="arrival-time-picker">
          <div class="arrival-time-picker-copy">
            <label class="field-label" for="invite-time">Arrival time</label>
            <span class="arrival-time-hint">Edit if they turned up earlier</span>
          </div>
          <input id="invite-time" name="arrivedAt" type="time" value="${esc(nowTimeValue())}" required>
        </div>
        <label class="field-label" for="invite-name">Who’s arriving?</label>
        <input id="invite-name" name="name" type="text" maxlength="20" required autocomplete="off" placeholder="Player name">
        <p class="day-note">Their answers and cards stay strictly on their own browser.</p>
        <p id="invite-error" class="form-message" role="status" hidden></p>
        <button class="btn btn-primary btn-lg" type="submit">Create their link →</button>
        <button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="home">Cancel</button>
      </form>`;
    scrollTop();
  }

  function showInvite(index) {
    resetPinFlow();
    setBackButtonVisible(false);
    const invitation = data.arrivals[index];
    if (!invitation || !invitation.invited) return home();
    root.innerHTML = `<div class="day-heading">
        <span class="eyebrow">${ord(index + 1)} arrival${invitation.arrivedAt ? ' · ' + esc(invitation.arrivedAt) : ''}</span>
        <h1>Send to ${esc(invitation.name)}</h1>
        <p>Send this private link just to them.</p>
      </div>
      ${warnStorage()}
      <label class="field-label" for="invite-link">Their invitation link</label>
      <input id="invite-link" type="text" readonly value="${esc(inviteUrl(invitation, index))}">
      <p class="day-note">Their missions stay on their phone—you won’t see them here. Don’t reuse one link for two people.</p>
      <p id="share-message" class="form-message" role="status" hidden></p>
      <button class="btn btn-primary btn-lg" type="button" data-action="share-invite">Share link →</button>
      <button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="copy-invite">Copy link</button>
      <button type="button" class="text-button close-mission" data-action="home">Back to arrivals →</button>`;
    scrollTop();
  }

  function renderQuiz() {
    clearTimeout(transitionTimer);
    setBackButtonVisible(false);
    let content;
    if (step === 0) {
      resetPinFlow();
      const names = DEFAULT_PLAYERS.filter(name => guestMode || !data.arrivals.some(p => keyFor(p.name) === keyFor(name)));
      const prefill = draft.name || inviteNameParam || '';
      const arrivedAt = normaliseTimeValue(draft.arrivedAt) || inviteTimeParam || nowTimeValue();
      draft.arrivedAt = arrivedAt;
      content = `<div class="quiz-card">
        <h1>Who’s arrived?</h1>
        <p>Choose your name or type another.</p>
        <div class="arrival-time-picker">
          <div class="arrival-time-picker-copy">
            <label class="field-label" for="arrival-time">Arrival time</label>
            <span class="arrival-time-hint">Logged on the arrivals table</span>
          </div>
          <input id="arrival-time" name="arrivedAt" type="time" value="${esc(arrivedAt)}">
        </div>
        ${
          !guestMode && names.length
            ? `<div class="name-grid">${names
                .map(name => `<button class="choice" type="button" data-action="choose-name" data-name="${esc(name)}">${esc(name)}</button>`)
                .join('')}</div>`
            : ''
        }
        <form id="name-form">
          <label class="field-label" for="other-name">${!guestMode && names.length ? 'Someone else?' : 'Your name'}</label>
          <div class="other-name">
            <input id="other-name" name="name" type="text" maxlength="20" autocomplete="off" placeholder="Your name" value="${esc(prefill)}">
            <button class="btn btn-primary" type="submit">Continue</button>
          </div>
          <p id="name-error" class="form-message" role="status" hidden></p>
        </form>
      </div>`;
    } else if (step === 1) {
      const exists = Boolean(profiles.players[keyFor(draft.name)]);
      resetPinFlow();
      pinFlow = {
        mode: 'quiz',
        person: draft.name,
        stage: exists ? 'verify' : 'create',
        firstPin: '',
        entry: '',
        busy: false,
      };
      content = `<div class="quiz-card">
        <h1>${esc(draft.name)}, ${exists ? 'enter your PIN' : 'choose a PIN'}</h1>
        <p>${exists ? 'Tap the 4-digit PIN you set on this phone.' : 'Tap four digits so nobody else can peek at your card later.'}</p>
        ${renderPinPadHtml(pinFlow)}
      </div>`;
    } else {
      resetPinFlow();
      const qIndex = step - 2;
      const q = questions[qIndex];
      const bars = questions
        .map((_, idx) => `<span class="quiz-bar ${idx < qIndex ? 'filled' : idx === qIndex ? 'current' : ''}"></span>`)
        .join('');
      const selectedVal = draft[q.key];
      content = `<div class="quiz-card question-card">
        <div class="quiz-bars" aria-hidden="true">${bars}</div>
        <div class="quiz-progress-label" aria-live="polite">Question ${qIndex + 1} of ${questions.length}</div>
        <h1>${esc(q.title)}</h1>
        <div class="quiz-options">${q.options
          .map(
            ([value, label]) =>
              `<button class="choice ${selectedVal === value ? 'selected' : ''}" type="button" data-action="answer" data-value="${esc(value)}">${esc(label)}</button>`
          )
          .join('')}</div>
      </div>`;
    }

    root.innerHTML = `<div class="day-heading compact"><span class="eyebrow">${ord(nextPosition())} arrival${
      draft.name ? ' · ' + esc(draft.name) : ''
    }${draft.arrivedAt ? ' · ' + esc(draft.arrivedAt) : ''}</span></div>
      ${content}
      <button type="button" class="text-button quiz-back" data-action="${step ? 'quiz-back' : 'home'}">← ${step ? 'Back' : 'Cancel'}</button>`;
    scrollTop();
    const heading = root.querySelector('.quiz-card h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function startName(name) {
    const timeEl = document.getElementById('arrival-time');
    const enteredTime = timeEl ? normaliseTimeValue(timeEl.value) : null;
    if (enteredTime) draft.arrivedAt = enteredTime;
    else if (!draft.arrivedAt) draft.arrivedAt = inviteTimeParam || nowTimeValue();

    name = name.trim().slice(0, 20);
    const error = document.getElementById('name-error');
    if (!name || (!guestMode && data.arrivals.some(p => keyFor(p.name) === keyFor(name)))) {
      if (error) {
        error.textContent = name ? 'That name is already in today’s list.' : 'Enter your name.';
        error.hidden = false;
      }
      return;
    }
    draft.name = name;
    if (guestMode || draft.pinVerifiedFor === keyFor(name)) {
      step = 2;
    } else {
      step = 1;
    }
    renderQuiz();
  }

  function finishQuiz(kind = 'wildcard') {
    const pos = nextPosition();
    const exclude = activeIdsOtherThan(-1);
    const card = choose(draft, pos, exclude, 0, null, kind);
    if (!card) { showCardChoice('first'); root.insertAdjacentHTML('beforeend', '<p class="form-message" role="status">No unused cards of that type are available. Try another.</p>'); return; }
    const current = makeCardInstance(card);
    const seenIds = current ? [current.id] : [];
    const answers = {
      spice: draft.spice,
      adventure: draft.adventure,
      gta: draft.gta,
      football: draft.football,
      office: draft.office,
    };
    const arrivedAt = normaliseTimeValue(draft.arrivedAt) || nowTimeValue();

    data.arrivals.push({
      name: draft.name,
      arrivedAt,
      skipStartedAt: skipStartFromArrival(arrivedAt),
      answers,
      current,
      completed: [],
      footballBonuses: { first: null, second: null },
      seenIds,
      lastOutcome: null,
      missionId: current ? current.id : null,
      done: false,
    });
    active = data.arrivals.length - 1;
    guestRevealed = true;
    setupReveal = true;
    justFinished = false;
    save();
    showCardExplainer();
  }

  function showCardChoice(mode) {
    cardChoiceMode = mode;
    setBackButtonVisible(false);
    const p = active !== null ? data.arrivals[active] : null;
    const skipsLeft = p ? Math.max(0, skipAllowance(p) - getSkipsUsed(p)) : 0;
    const eyebrow = mode === 'swap' ? (p ? `Use 1 skip · ${skipsLeft} left` : 'Use one skip') : 'Your next card';
    const title = mode === 'swap' ? 'Pick your replacement card' : 'Pick your card';
    const intro =
      mode === 'swap'
        ? 'Switch freely — choose a secret word, secret mission, or wildcard. No skip is used if you go back.'
        : 'Choose a type, or leave it to chance.';
    const backLabel = mode === 'swap' ? '← Cancel &amp; keep current card' : '← Back';

    root.innerHTML = `<div class="day-heading compact"><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1><p>${esc(intro)}</p></div>
      <div class="choice-stack">
        <button type="button" class="card-choice" data-action="pick-card" data-kind="word"><strong>Secret word</strong><span>Work a word into conversation</span></button>
        <button type="button" class="card-choice" data-action="pick-card" data-kind="mission"><strong>Secret mission</strong><span>A task to complete during the day</span></button>
        <button type="button" class="card-choice" data-action="pick-card" data-kind="wildcard"><strong>Wildcard ✨</strong><span>A surprise, including timed challenges</span></button>
      </div>
      <button type="button" class="text-button quiz-back" data-action="cancel-choice">${backLabel}</button>`;
    scrollTop();
    const heading = root.querySelector('h1');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
  }

  function closeModal() {
    const modal = document.getElementById('day-modal');
    if (modal) modal.remove();
  }

  function openSkipConfirmModal(player) {
    closeModal();
    const rem = Math.max(0, skipAllowance(player) - getSkipsUsed(player));
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div id="day-modal" class="day-modal-backdrop" role="presentation">
        <div class="surface day-modal" role="dialog" aria-modal="true" aria-labelledby="skip-modal-title" data-modal-dialog>
          <span class="eyebrow">Confirm skip</span>
          <h2 id="skip-modal-title" tabindex="-1">Skip this card?</h2>
          <p>Uses 1 of your ${rem} remaining ${rem === 1 ? 'skip' : 'skips'}. Next, you’ll choose whether your replacement is a word, mission, or wildcard.</p>
          <div class="day-actions-stack">
            <button type="button" class="btn btn-primary btn-lg" data-action="confirm-skip">Yes, skip &amp; pick next →</button>
            <button type="button" class="btn btn-ghost btn-lg" data-action="close-modal">Keep this card</button>
          </div>
        </div>
      </div>`
    );
    const modal = document.getElementById('day-modal');
    if (modal) {
      modal.addEventListener('click', e => {
        if (e.target === modal || e.target.closest('[data-action="close-modal"]')) {
          closeModal();
          return;
        }
        if (e.target.closest('[data-action="confirm-skip"]')) {
          closeModal();
          const p = data.arrivals[active];
          if (!p || !p.current || getSkipsUsed(p) >= skipAllowance(p)) return;
          showCardChoice('swap');
        }
      });
    }
    const title = document.getElementById('skip-modal-title');
    if (title) title.focus({ preventScroll: true });
  }

  function confirmWildcard() {
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">Wildcard</span><h1>Are you sure?</h1><p>It’s gonna get spicy 🌶️ You could get a word, a mission or a timed challenge.</p></div><div class="day-actions-stack"><button type="button" class="btn btn-primary btn-lg" data-action="confirm-wildcard">Go on then →</button><button type="button" class="btn btn-ghost btn-lg" data-action="cancel-wildcard">Go back</button></div>`;
    scrollTop();
  }

  function footballBonusScreen() {
    const p = data.arrivals[active];
    if (!p || p.invited) return home();
    setBackButtonVisible(false);
    const bonuses = getFootballBonuses(p);

    if (justDrewBonusHalf && bonuses[justDrewBonusHalf]?.status === 'active') {
      const half = justDrewBonusHalf;
      const meta = FOOTBALL_HALF_META[half];
      const card = bankMap.get(bonuses[half].id);
      const wordText = card ? card.display : 'Bonus word';
      const hideBtnLabel = guestMode ? 'Got it — hide my screen' : 'Got it — hide &amp; pass phone →';
      root.innerHTML = `<button type="button" class="text-button player-back" data-action="football-overview">← Back to football bonuses</button>
        <div class="day-heading compact">
          <span class="eyebrow">⚽ ${esc(meta.label)} · ${esc(meta.deadline)}</span>
          <h1>Your ${esc(meta.label.toLowerCase())}</h1>
          <p>${
            guestMode
              ? `Memorise this word, then hide your screen. Say it before the ${esc(meta.whistle)} and reopen later to mark it off.`
              : `Memorise this word, then pass the phone. Say it before the ${esc(meta.whistle)} and unlock your name later to mark it off.`
          }</p>
        </div>
        ${warnStorage()}
        <div class="surface mission-card">
          <div class="mission-card-head">
            <span class="mission-label">⚽ ${esc(meta.label.toUpperCase())}</span>
            <span class="tier-pill">${esc(meta.deadline)}</span>
          </div>
          <div class="card-hero-word">${esc(wordText)}</div>
          <p class="mission-help">${esc(meta.hint)} Use the actual whistle.</p>
          <div class="card-privacy">Don’t read this aloud. Keep a straight face.</div>
        </div>
        <div class="day-actions-stack">
          <button type="button" class="btn btn-primary btn-lg" data-action="home">${hideBtnLabel}</button>
          <button type="button" class="btn btn-ghost btn-lg" data-action="football-overview">View both halves</button>
        </div>`;
      scrollTop();
      return;
    }

    const summary = footballBonusSummary(p);
    const finishedCount = summary.done + summary.caught;
    const footballClosed = isFootballOver();

    let bonusSubtitle = 'Draw one British football word per half alongside your normal card.';
    if (footballClosed) {
      bonusSubtitle = summary.active > 0
        ? 'Football bonuses closed at 5:15pm. Mark your active bonus below.'
        : 'Full time — football bonuses closed after 5:15pm.';
    } else if (finishedCount === 2) bonusSubtitle = 'Both half bonuses are complete. Pass the phone back or return to your card.';
    else if (summary.active > 0) bonusSubtitle = 'Say your active bonus word before the whistle. Your normal card stays active too.';

    const strip = `<div class="football-half-grid" aria-label="Football bonus halves">${FOOTBALL_HALVES.map(half => {
      const meta = FOOTBALL_HALF_META[half];
      const b = bonuses[half];
      let statusText = footballClosed ? 'Closed' : 'Ready to draw';
      let statusClass = 'is-available';
      if (b?.status === 'done') { statusText = '✓ Nailed'; statusClass = 'is-done'; }
      else if (b?.status === 'caught') { statusText = '✕ Caught'; statusClass = 'is-caught'; }
      else if (b?.status === 'active') { statusText = footballClosed ? 'Full time' : 'Active'; statusClass = 'is-active'; }
      return `<div class="slot-chip ${statusClass}">
        <span class="slot-chip-label">${esc(meta.short)}</span>
        <span class="slot-chip-status">${statusText}</span>
      </div>`;
    }).join('')}</div>`;

    const orderedHalves =
      bonuses.first && bonuses.first.status !== 'active' && !bonuses.second ? ['second', 'first'] : FOOTBALL_HALVES;

    const slotCards = `<div class="bonus-slot-stack">${orderedHalves.map(half => {
      const meta = FOOTBALL_HALF_META[half];
      const b = bonuses[half];
      if (!b) {
        if (footballClosed) {
          return `<div class="surface bonus-result-card">
            <span class="bonus-result-badge">Closed · ${esc(meta.short)}</span>
            <div class="bonus-result-word">Full time</div>
            <p class="bonus-result-sub">Football bonuses closed after 5:15pm.</p>
          </div>`;
        }
        const otherHalf = half === 'first' ? 'second' : 'first';
        const otherFinished = Boolean(bonuses[otherHalf] && bonuses[otherHalf].status !== 'active');
        const btnClass = otherFinished ? 'bonus-slot-btn is-next' : 'bonus-slot-btn';
        const ctaLabel = otherFinished ? `Draw ${meta.short} →` : 'Draw →';
        return `<button type="button" class="${btnClass}" data-action="football-pick" data-half="${half}">
          <div class="bonus-slot-copy">
            <span class="bonus-slot-title">${esc(meta.label)}</span>
            <span class="bonus-slot-meta">${esc(meta.pickHint)}</span>
          </div>
          <span class="bonus-slot-cta">${esc(ctaLabel)}</span>
        </button>`;
      }
      const card = bankMap.get(b.id);
      const wordText = card ? card.display : 'Bonus word';
      if (b.status === 'active') {
        return `<div class="bonus-slot-item">
          <div class="surface mission-card bonus-active-card">
            <div class="mission-card-head">
              <span class="mission-label">⚽ ${esc(meta.label.toUpperCase())}</span>
              <span class="tier-pill">${esc(meta.deadline)}</span>
            </div>
            <div class="card-hero-word">${esc(wordText)}</div>
            <p class="mission-help">${esc(meta.hint)} Use the actual whistle.</p>
          </div>
          <div class="outcome-prompt">Done with this bonus?</div>
          <div class="outcome-row">
            <button type="button" class="btn btn-success" data-action="football-done" data-half="${half}">✓ Nailed it</button>
            <button type="button" class="btn btn-danger-soft" data-action="football-caught" data-half="${half}">✕ Got caught</button>
          </div>
        </div>`;
      }
      const isDone = b.status === 'done';
      return `<div class="surface bonus-result-card ${isDone ? '' : 'caught'}">
        <span class="bonus-result-badge">${isDone ? '✓ Nailed' : '✕ Caught'} · ${esc(meta.short)}</span>
        <div class="bonus-result-word">${esc(wordText)}</div>
        <p class="bonus-result-sub">${isDone ? 'Added to your tally.' : 'Marked as caught.'}</p>
      </div>`;
    }).join('')}</div>`;

    const footerActions = !p.current
      ? `<div class="day-actions-stack bonus-footer-actions">
          <button type="button" class="btn btn-primary btn-lg" data-action="draw-next">Draw next card →</button>
          <button type="button" class="btn btn-ghost btn-lg" data-action="home">${guestMode ? 'Hide my screen' : 'Hide &amp; pass phone →'}</button>
        </div>`
      : `<div class="day-actions-stack bonus-footer-actions">
          <button type="button" class="btn btn-primary btn-lg" data-action="home">${guestMode ? 'Done — hide my screen' : 'Done — hide &amp; pass phone →'}</button>
        </div>`;

    root.innerHTML = `<button type="button" class="text-button player-back" data-action="football-back">← Back to my card</button>
      <div class="day-heading compact">
        <span class="eyebrow">One bonus per half${finishedCount > 0 ? ` · ${finishedCount}/2 finished` : ''}</span>
        <h1>Football bonus ⚽</h1>
        <p>${esc(bonusSubtitle)}</p>
      </div>
      ${warnStorage()}
      ${strip}
      <div id="bonus-countdown" class="bonus-countdown" aria-live="polite"></div>
      ${slotCards}
      <p id="football-message" class="form-message" role="status" hidden></p>
      ${undoHtml(p, false, 'football')}
      ${footerActions}`;
    updateBonusTimer(document.getElementById('bonus-countdown'), p, 'banner');
    expireUndoButton();
    scrollTop();
  }

  function drawFootballBonus(half) {
    const p = data.arrivals[active];
    if (!p || p.invited || !FOOTBALL_HALVES.includes(half)) return;
    if (isFootballOver()) {
      const msg = document.getElementById('football-message');
      if (msg) {
        msg.textContent = 'Football bonuses closed after 5:15pm.';
        msg.hidden = false;
      }
      return;
    }
    const bonuses = getFootballBonuses(p);
    if (bonuses[half]) return;
    const used = new Set(data.arrivals.flatMap(player => allFootballBonuses(player).map(b => b.id)));
    const history = new Set(data.arrivals.flatMap(player => [player.current?.id, ...(player.seenIds || []), ...(player.completed || []).map(card => card.id)].filter(Boolean)).map(id => bankMap.get(id)?.display?.toLocaleLowerCase()).filter(Boolean));
    let options = bank.filter(card => card.bonusOnly && card.britishFootball && !used.has(card.id) && !history.has(card.display.toLocaleLowerCase()));
    if (!options.length) {
      options = bank.filter(card => card.bonusOnly && !used.has(card.id) && !history.has(card.display.toLocaleLowerCase()));
    }
    if (!options.length) {
      const msg = document.getElementById('football-message');
      if (msg) {
        msg.textContent = 'No unused football bonus words remain.';
        msg.hidden = false;
      }
      return;
    }
    const card = options[Math.floor(Math.random() * options.length)];
    p.footballBonuses = bonuses;
    p.footballBonuses[half] = { id: card.id, status: 'active' };
    if (!save()) {
      p.footballBonuses[half] = null;
      footballBonusScreen();
      return;
    }
    justDrewBonusHalf = half;
    footballBonusScreen();
  }

  function selectCard(kind) {
    if (!['word', 'mission', 'wildcard'].includes(kind)) return;
    if (cardChoiceMode === 'first') { cardChoiceMode = null; finishQuiz(kind); return; }
    const p = data.arrivals[active];
    if (!p || p.invited) return home();
    const swapping = cardChoiceMode === 'swap';
    if (swapping && (!p.current || getSkipsUsed(p) >= skipAllowance(p))) return reveal();
    if (!swapping && p.current) return reveal();
    const oldId = p.current?.id || null;
    const exclude = [...(p.seenIds || []), ...activeIdsOtherThan(active)];
    if (oldId) exclude.push(oldId);
    const nextCard = choose(p.answers, currentPosition(), exclude, getNailedCount(p), oldId, kind);
    if (!nextCard) {
      const note = document.getElementById('choice-message');
      if (note) note.textContent = 'No unused cards of that type are available. Try another.';
      else root.insertAdjacentHTML('beforeend', '<p id="choice-message" class="form-message" role="status">No unused cards of that type are available. Try another.</p>');
      return;
    }
    const previous = { current: p.current, seenIds: [...(p.seenIds || [])], missionId: p.missionId, skipsUsed: p.skipsUsed, done: p.done, lastOutcome: p.lastOutcome };
    p.current = makeCardInstance(nextCard);
    p.seenIds = p.seenIds || [];
    if (oldId && !p.seenIds.includes(oldId)) p.seenIds.push(oldId);
    if (p.current && !p.seenIds.includes(p.current.id)) p.seenIds.push(p.current.id);
    p.missionId = p.current ? p.current.id : null;
    if (swapping) p.skipsUsed = getSkipsUsed(p) + 1;
    else setupReveal = false;
    justFinished = false;
    p.lastOutcome = null; p.done = false;
    if (!save()) Object.assign(p, previous);
    else if (swapping) {
      const newId = p.current?.id, newCount = p.skipsUsed;
      setUndo(p, 'skip', () => {
        if (p.current?.id !== newId || p.skipsUsed !== newCount) return false;
        const seen = [...p.seenIds]; Object.assign(p, previous); p.seenIds = seen; return true;
      });
    } else lastUndo = null;
    cardChoiceMode = null;
    reveal();
  }

  function showNoCards() {
    setBackButtonVisible(false);
    root.innerHTML = `<div class="day-heading"><h1>No fresh cards left</h1><p>All suitable cards have been seen in this game. Your existing game is still here.</p></div><button type="button" class="btn btn-primary btn-lg" data-action="home">Back to arrivals →</button>`;
    scrollTop();
  }

  function showCardExplainer() {
    setBackButtonVisible(false);
    root.innerHTML = `<div class="day-heading compact">
        <span class="eyebrow">Before you start</span>
        <h1>How to play</h1>
        <p>Your cards are secret. Keep them to yourself.</p>
      </div>
      <div class="surface card-explainer">
        <p><strong>Secret word</strong><br>Work it into conversation at any point today.</p>
        <p><strong>Secret mission</strong><br>Complete it at any point today.</p>
        <p><strong>Timed cue</strong><br>Do it at the time shown on the card.</p>
      </div>
      <p class="day-note">Be quick. When you complete a card, come back, mark it as nailed and draw another.</p>
      <button type="button" class="btn btn-primary btn-lg" data-action="reveal-first">Show my first card →</button>`;
    scrollTop();
    const heading = root.querySelector('h1');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
  }

  function footballPhase(now = new Date()) {
    const minutes = now.getHours() * 60 + now.getMinutes();
    if (minutes < 15 * 60) return { title: 'Psst, new round at 3! ⚽', detail: 'Kick-off is at 3pm. Unlock your cards to draw a bonus for each half early.', next: 15 * 60 };
    if (minutes < 15 * 60 + 45) return { title: 'Psst, first half! ⚽', detail: 'One football bonus per half — play your 1st half bonus before half-time.', next: 15 * 60 + 45 };
    if (minutes < 16 * 60) return { title: 'Psst, half-time! ⚽', detail: 'Mark your 1st half bonus and get your 2nd half bonus ready.', next: 16 * 60 };
    if (minutes < 16 * 60 + 45) return { title: 'Psst, second half! ⚽', detail: 'The second half is underway. Check or mark your football bonuses.', next: 16 * 60 + 45 };
    if (minutes < 17 * 60 + 15) return { title: 'Psst, football time! ⚽', detail: 'Full time is expected around now. Use the actual whistle for your 2nd half bonus.', next: 17 * 60 + 15 };
    return { title: 'Football bonus ⚽', detail: 'One bonus per half — use the match whistle as your deadline.' };
  }

  function updateFootballNotice(element) {
    if (!element || !element.isConnected) return;
    const now = new Date(Date.now());
    const phase = footballPhase(now);
    element.innerHTML = `<strong>${esc(phase.title)}</strong><span>${esc(phase.detail)}</span><small>Based on a 3pm kick-off; match time may vary.</small>`;
    if (phase.next) {
      const next = new Date(now.getTime());
      next.setHours(Math.floor(phase.next / 60), phase.next % 60, 0, 0);
      setTimeout(() => updateFootballNotice(element), Math.max(0, next.getTime() - now.getTime()) + 50);
    }
  }

  function unlock(index) {
    setupReveal = false;
    justFinished = false;
    setBackButtonVisible(false);
    const p = data.arrivals[index];
    if (!p || p.invited) return home();
    active = index;
    const exists = Boolean(profiles.players[keyFor(p.name)]);
    resetPinFlow();
    pinFlow = {
      mode: 'unlock',
      person: p.name,
      stage: exists ? 'verify' : 'create',
      firstPin: '',
      entry: '',
      busy: false,
    };
    root.innerHTML = `<div class="day-heading">
        <span class="eyebrow">${ord(currentPosition())} arrival</span>
        <h1>${esc(p.name)}’s cards</h1>
        <p>${exists ? 'Tap your 4-digit PIN to check your secret card.' : 'Tap a 4-digit PIN to protect your saved card.'}</p>
      </div>
      <div class="football-notice" id="football-notice" aria-live="polite"></div>
      <div class="surface pin-panel">${renderPinPadHtml(pinFlow)}</div>
      <button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="home">Cancel</button>`;
    updateFootballNotice(document.getElementById('football-notice'));
    scrollTop();
  }

  function renderHeroBody(card, current) {
    const prompt = formatCardText(card.text, current.targetTime);
    if (card.type === 'mission') {
      return `<p class="card-prompt">${esc(prompt)}</p>`;
    }

    let heroHtml = '';
    if (card.combo) {
      heroHtml = `<div class="card-hero-word card-hero-combo">${card.combo
        .map(word => `<span>${esc(word)}</span>`)
        .join('<span class="card-hero-plus">+</span>')}</div>`;
    } else {
      const cls = card.phrase ? 'card-hero-word is-phrase' : 'card-hero-word';
      const twiceTag = card.twice ? '<span class="card-hero-twice">×2</span>' : '';
      heroHtml = `<div class="${cls}">${esc(card.display)}${twiceTag}</div>`;
    }

    const glossHtml = card.gloss ? `<p class="card-gloss">${esc(card.gloss)}</p>` : '';
    const promptHtml = `<p class="mission-help">${esc(prompt)}</p>`;
    return heroHtml + glossHtml + promptHtml;
  }

  function renderTimeCue(card, current) {
    if (!card.timed || !current.targetTime) return '';
    const isLate = Number.isFinite(current.targetTs) && Date.now() > current.targetTs + 5 * 60000;
    return `<div class="time-pill ${isLate ? 'is-late' : ''}">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
      </svg>
      <span>${isLate ? `Window passed (${esc(current.targetTime)}) · Drop it asap or swap` : `Target time: ${esc(current.targetTime)}`}</span>
    </div>`;
  }

  function renderTrophyLog(player) {
    const list = Array.isArray(player.completed) ? [...player.completed] : [];
    allFootballBonuses(player)
      .filter(b => b.status !== 'active')
      .forEach(b => list.push({ id: b.id, outcome: b.status, tier: 1, bonusHalf: b.half }));
    if (!list.length) return '';
    const nailed = getNailedCount(player);
    const caught = getCaughtCount(player);
    const items = [...list]
      .reverse()
      .map(entry => {
        const card = bankMap.get(entry.id);
        const title = card ? cardTitle(card, entry.targetTime) : 'Past card';
        const isDone = entry.outcome === 'done';
        const tierLabel = TIER_META[entry.tier] ? TIER_META[entry.tier].short : 'Warm-Up';
        const halfLabel = entry.bonusHalf && FOOTBALL_HALF_META[entry.bonusHalf] ? `Football bonus · ${FOOTBALL_HALF_META[entry.bonusHalf].short}` : '';
        return `<li class="history-item">
          <span class="history-badge ${isDone ? 'done' : 'caught'}" aria-label="${isDone ? 'Nailed' : 'Caught'}">${
          isDone ? '✓' : '✕'
        }</span>
          <div class="history-body">
            <div class="history-title">${esc(title)}</div>
            <div class="history-meta">${isDone ? 'Nailed it' : 'Got caught'} · ${halfLabel ? esc(halfLabel) : esc(tierLabel)}</div>
          </div>
        </li>`;
      })
      .join('');

    return `<section class="history-section" aria-label="Your cards today">
      <div class="history-head">
        <h2>Previous cards</h2>
        <span>${nailed} nailed${caught ? ` · ${caught} caught` : ''}</span>
      </div>
      <ul class="history-list">${items}</ul>
    </section>`;
  }

  function reveal() {
    resetPinFlow();
    setBackButtonVisible(false);
    const p = data.arrivals[active];
    if (!p || p.invited) return home();

    const pos = currentPosition();
    const nailed = getNailedCount(p);
    const cardNumber = (p.completed ? p.completed.length : 0) + (p.current ? 1 : 0);
    const isInitialSetup = Boolean(p.current && setupReveal);
    const hideLabel = guestMode
      ? isInitialSetup
        ? 'Got it, hide my card'
        : 'Hide my card'
      : 'Hide &amp; pass phone →';

    let headingText = 'Just for you';
    let subtitle = 'Keep this screen out of sight.';
    let mainBlock = '';
    if (p.current) {
      const card = bankMap.get(p.current.id);
      if (!card) {
        // Fallback if a stored ID doesn't exist.
        const fresh = choose(p.answers, pos, [...(p.seenIds || []), ...activeIdsOtherThan(active)], nailed);
        if (!fresh) { showNoCards(); return; }
        p.current = makeCardInstance(fresh);
        if (p.current && !p.seenIds.includes(p.current.id)) p.seenIds.push(p.current.id);
        p.missionId = p.current ? p.current.id : null;
        save();
        return reveal();
      }
      const tierInfo = TIER_META[card.tier] || TIER_META[1];
      const typeLabel = card.timed ? 'TIMED CUE' : card.combo ? 'WORD COMBO' : card.twice ? 'SAY IT TWICE' : card.type === 'word' ? 'SECRET WORD' : 'SECRET MISSION';

      subtitle = isInitialSetup
        ? guestMode
          ? 'Memorise it, then hide your screen. Reopen later to mark it off.'
          : 'Memorise it, then pass the phone. Unlock your name later to mark it off.'
        : 'Keep this screen out of sight.';

      mainBlock = `<div class="surface mission-card">
          <div class="mission-card-head">
            <span class="mission-label">${typeLabel}</span>
            <span class="tier-pill tier-${card.tier}">${esc(tierInfo.short)} · Card #${cardNumber}</span>
          </div>
          ${renderTimeCue(card, p.current)}
          ${renderHeroBody(card, p.current)}
          <div class="card-privacy">Don’t read this aloud. Keep a straight face.</div>
        </div>
        ${
          isInitialSetup
            ? ''
            : `<div class="outcome-prompt">Done with this card?</div>
              <div class="outcome-row">
                <button type="button" class="btn btn-success" data-action="mark-done">✓ Nailed it</button>
                <button type="button" class="btn btn-danger-soft" data-action="mark-caught">✕ Got caught</button>
              </div>`
        }
        <div class="day-actions-stack">
          <button type="button" class="btn btn-primary btn-lg" data-action="home">${hideLabel}</button>
          <button type="button" class="btn btn-ghost btn-lg" data-action="swap" ${getSkipsUsed(p) >= skipAllowance(p) ? 'disabled' : ''}>${getSkipsUsed(p) >= skipAllowance(p) ? 'No skips left yet' : `Skip card · ${skipAllowance(p) - getSkipsUsed(p)} left`}</button>
        </div>`;
    } else {
      const list = Array.isArray(p.completed) ? p.completed : [];
      const lastEntry = list.length ? list[list.length - 1] : null;
      const lastCard = lastEntry ? bankMap.get(lastEntry.id) : null;
      const busted = lastEntry ? lastEntry.outcome === 'caught' : p.lastOutcome === 'caught';

      if (justFinished && lastEntry) {
        headingText = busted ? 'Got caught' : 'Card nailed!';
        subtitle = 'What would you like to do next?';
      } else {
        headingText = 'Ready for a new card';
        subtitle = guestMode
          ? 'Draw your next card below, or hide your screen.'
          : 'Draw your next card below, or pass the phone.';
      }

      const banner =
        justFinished && lastEntry
          ? `<div class="surface done-banner ${busted ? 'caught' : ''}">
              <span class="done-banner-badge">${busted ? '✕ Caught' : '✓ Nailed'} · Card #${list.length}</span>
              <div class="done-banner-title">${esc(lastCard ? cardTitle(lastCard, lastEntry.targetTime) : 'Previous card')}</div>
              <p class="done-banner-sub">${
                busted
                  ? 'Logged as caught. Draw a fresh card when ready.'
                  : 'Added to your tally. Your next card steps up a tier.'
              }</p>
            </div>`
          : '';

      const doneHideLabel = guestMode ? 'Done — hide my screen' : 'Done — hide &amp; pass phone →';
      mainBlock = `${banner}
        <div class="day-actions-stack">
          <button type="button" class="btn btn-primary btn-lg" data-action="draw-next">Draw next card →</button>
          <button type="button" class="btn btn-ghost btn-lg" data-action="home">${doneHideLabel}</button>
        </div>`;
    }

    const bonuses = getFootballBonuses(p);
    const bonusSummary = footballBonusSummary(p);
    const footballClosed = isFootballOver();
    const showBonusBtn = !footballClosed || bonusSummary.drawn > 0;
    const nextDrawable =
      !footballClosed && bonusSummary.remaining === 1 && bonusSummary.active === 0
        ? bonuses.first
          ? 'second'
          : 'first'
        : null;
    let bonusBtnLabel = '⚽ Football bonus · 1 per half';
    let bonusBtnClass = '';
    if (footballClosed) bonusBtnLabel = bonusSummary.active > 0 ? `⚽ Football bonus · ${bonusSummary.active} to mark` : '⚽ Football bonus · full time';
    else if (bonusSummary.done + bonusSummary.caught === 2) bonusBtnLabel = '⚽ Football bonus · 2/2 done';
    else if (bonusSummary.active > 0) bonusBtnLabel = `⚽ Football bonus · ${bonusSummary.active} active`;
    else if (nextDrawable) {
      bonusBtnLabel = `⚽ Draw ${FOOTBALL_HALF_META[nextDrawable].short} bonus →`;
      bonusBtnClass = ' bonus-callout-btn';
    } else if (bonusSummary.remaining === 1) bonusBtnLabel = '⚽ Football bonus · 1 half left';

    root.innerHTML = `<button type="button" class="text-button player-back" data-action="home">← ${guestMode ? 'Back' : 'Back to arrivals'}</button>
      <div class="day-heading compact">
        <span class="eyebrow">${ord(pos)} arrival · ${esc(p.name)}${p.arrivedAt ? ' · ' + esc(p.arrivedAt) : ''}</span>
        <h1>${esc(headingText)}</h1>
        <p>${subtitle}</p>
      </div>
      ${warnStorage()}
      ${mainBlock}
      ${undoHtml(p)}
      <div class="extras-section">
        <div class="extras-head">Matchday extras</div>
        ${showBonusBtn ? `<button type="button" class="btn btn-ghost btn-lg day-cancel${bonusBtnClass}" data-action="football-bonus">${bonusBtnLabel}</button>` : ''}
        <p id="card-bonus-timer" class="bonus-inline-hint" aria-live="polite" hidden></p>
        <div class="var-panel">
          <p id="player-var-status" class="day-small" role="status">${esc(varHint(p))}</p>
          <button type="button" class="btn btn-ghost btn-lg" data-action="record-var">Record my VAR call</button>
        </div>
      </div>
      ${renderTrophyLog(p)}`;
    updateBonusTimer(document.getElementById('card-bonus-timer'), p, 'compact');
    expireUndoButton();
    scrollTop();
    const swapButton = root.querySelector('[data-action="swap"]');
    if (swapButton && swapButton.disabled) {
      const started = p.skipStartedAt || skipStartFromArrival(p.arrivedAt);
      const intervals = Math.floor(Math.max(0, Date.now() - started) / SKIP_INTERVAL_MS);
      const nextGrant = started + (intervals + 1) * SKIP_INTERVAL_MS;
      swapButton.textContent = `More skips at ${new Date(nextGrant).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
      setTimeout(() => {
        if (swapButton.isConnected && root.querySelector('[data-action="swap"]') === swapButton) reveal();
      }, Math.max(0, nextGrant - Date.now()) + 50);
    }
  }

  function adminGate() {
    setupReveal = false;
    justFinished = false;
    setBackButtonVisible(false);
    const exists = Boolean(profiles.admin);
    resetPinFlow();
    pinFlow = {
      mode: 'admin',
      person: 'admin',
      stage: exists ? 'verify' : 'create',
      firstPin: '',
      entry: '',
      busy: false,
    };
    root.innerHTML = `<div class="day-heading">
        <span class="eyebrow">Shared phone</span>
        <h1>Host admin</h1>
        <p>View cards and round-game tasks saved on this phone. Each visit is logged on the home screen.</p>
      </div>
      <div class="surface pin-panel">${renderPinPadHtml(pinFlow)}</div>
      <button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="home">Cancel</button>
      <p class="day-small">Invited players’ cards live on their own phones and cannot be viewed here. PINs deter casual peeking.</p>`;
    scrollTop();
  }

  function adminView() {
    setupReveal = false;
    justFinished = false;
    resetPinFlow();
    setBackButtonVisible(false);
    let classic = null;
    try {
      classic = JSON.parse(localStorage.getItem('drinky_state'));
    } catch (_) {
      /* No round game saved. */
    }

    const local = sortedArrivals()
      .map(({ player: p, index }, rank) => {
        const timePart = p.arrivedAt ? ` · ${esc(p.arrivedAt)}` : '';
        if (p.invited) {
          return `<li>
            <div class="admin-card-head"><strong>${ord(rank + 1)} · ${esc(p.name)}${timePart}</strong><span>Invited</span></div>
            <span>Playing on their own phone. Calls here do not sync with their phone.</span>
            <div class="admin-log-mini"><span id="admin-var-${index}" role="status">${esc(varHint(p))}</span></div>
            <div class="admin-card-actions">
              <button type="button" class="text-button" data-action="admin-record-var" data-index="${index}">Record VAR for ${esc(p.name)}</button>
              <button type="button" class="text-button danger" data-action="remove-arrival" data-index="${index}">Remove invite</button>
            </div>
          </li>`;
        }
        const curCard = p.current ? bankMap.get(p.current.id) : null;
        const curText = curCard
          ? `Active: ${cardTitle(curCard, p.current.targetTime)}`
          : 'Waiting to draw next card';
        const bonuses = getFootballBonuses(p);
        const bonusItems = FOOTBALL_HALVES.map(half => {
          const b = bonuses[half];
          if (!b) return '';
          const title = cardTitle(bankMap.get(b.id));
          const isDone = b.status === 'done';
          const btnHtml =
            b.status === 'active'
              ? ''
              : `<button type="button" class="text-button admin-amend-btn" data-action="admin-flip-bonus" data-index="${index}" data-half="${half}">${
                  isDone ? 'Flip to Caught' : 'Flip to Nailed'
                }</button>`;
          return `<div class="admin-amend-row">
            <span>${esc(FOOTBALL_HALF_META[half].short)}: ${b.status === 'active' ? 'Active' : isDone ? '✓' : '✕'} ${esc(title)}</span>
            ${btnHtml}
          </div>`;
        })
          .filter(Boolean)
          .join('');
        const logRows = (p.completed || []).length
          ? (p.completed || [])
              .map((c, ci) => {
                const mc = bankMap.get(c.id);
                const isDone = c.outcome === 'done';
                return `<div class="admin-amend-row">
                  <span>${isDone ? '✓' : '✕'} ${esc(mc ? cardTitle(mc, c.targetTime) : 'Card')}</span>
                  <button type="button" class="text-button admin-amend-btn" data-action="admin-flip-card" data-index="${index}" data-card-index="${ci}">${
                  isDone ? 'Flip to Caught' : 'Flip to Nailed'
                }</button>
                </div>`;
              })
              .join('')
          : '<div class="admin-log-mini">No completed cards yet</div>';
        return `<li>
          <div class="admin-card-head"><strong>${ord(rank + 1)} · ${esc(p.name)}${timePart}</strong><span>${getNailedCount(p)} nailed</span></div>
          <span>${esc(curText)}</span>
          ${bonusItems ? `<div class="admin-amend-list">${bonusItems}</div>` : '<div class="admin-log-mini">No football bonuses drawn</div>'}
          <div class="admin-amend-list">${logRows}</div>
          <div class="admin-log-mini">${getSkipsUsed(p)}/${skipAllowance(p)} skips · <span id="admin-var-${index}" role="status">${esc(varHint(p))}</span></div>
          <div class="admin-card-actions">
            <button type="button" class="text-button" data-action="admin-record-var" data-index="${index}">Record VAR for ${esc(p.name)}</button>
            <button type="button" class="text-button" data-action="reset-player-pin" data-name="${esc(p.name)}">Reset PIN</button>
            <button type="button" class="text-button danger" data-action="remove-arrival" data-index="${index}">Remove player</button>
          </div>
        </li>`;
      })
      .join('');

    const classicList = Array.isArray(classic?.players)
      ? classic.players
          .map((p, index) => {
            const tasks = Array.isArray(p.tasks) ? p.tasks.map(t => `${esc(t.text)} (${esc(t.status)})`) : [];
            const current =
              classic.phase === 'task' && classic.currentPlayerIndex === index ? classic.currentTask : null;
            if (current && !p.tasks?.some(t => t.text === current.text && t.status === 'pending')) {
              tasks.push(`${esc(current.text)} (current task)`);
            }
            return `<li><strong>${esc(p.name)}</strong><span>${tasks.length ? tasks.join('<br>') : 'No tasks yet'}</span></li>`;
          })
          .join('')
      : '';

    root.innerHTML = `<div class="day-heading">
        <span class="eyebrow">Access recorded</span>
        <h1>Admin view</h1>
        <p>Only cards and games stored on this phone are shown.</p>
      </div>
      ${undoHtml(null, true)}
      <h2 class="admin-title">Late Arrival</h2>
      <ul class="admin-list">${local || '<li>No arrivals yet.</li>'}</ul>
      <h2 class="admin-title">Rounds game</h2>
      <ul class="admin-list">${classicList || '<li>No round game saved.</li>'}</ul>
      <button type="button" class="btn btn-primary btn-lg" data-action="home">Lock and return →</button>
      <button type="button" class="text-button close-mission" data-action="change-admin-pin">Change admin PIN</button>`;
    expireUndoButton();
    scrollTop();
  }

  function changeAdminPin() {
    setBackButtonVisible(false);
    resetPinFlow();
    pinFlow = {
      mode: 'change-admin',
      person: 'admin',
      stage: profiles.admin ? 'current' : 'create',
      firstPin: '',
      entry: '',
      busy: false,
    };
    root.innerHTML = `<div class="day-heading">
        <h1>Change admin PIN</h1>
        <p>Tap your current PIN, then choose a new four-digit PIN.</p>
      </div>
      <div class="surface pin-panel">${renderPinPadHtml(pinFlow)}</div>
      <button type="button" class="btn btn-ghost btn-lg day-cancel" data-action="admin-return">Cancel</button>`;
    scrollTop();
  }

  function confirmTwice(button, promptLabel, onConfirm) {
    if (button.dataset.armed === '1') {
      clearTimeout(confirmTimers.get(button));
      delete button.dataset.armed;
      onConfirm();
      return;
    }
    button.dataset.armed = '1';
    const original = button.textContent;
    button.textContent = promptLabel;
    button.classList.add('danger');
    const timer = setTimeout(() => {
      if (!button.isConnected) return;
      delete button.dataset.armed;
      button.textContent = original;
    }, 4000);
    confirmTimers.set(button, timer);
  }

  root.addEventListener('change', e => {
    if (e.target && e.target.id === 'arrival-time') {
      const nextTime = normaliseTimeValue(e.target.value);
      if (nextTime) draft.arrivedAt = nextTime;
    }
  });

  root.addEventListener('submit', e => {
    const form = e.target;
    if (!['invite-form', 'name-form'].includes(form.id)) {
      return;
    }
    e.preventDefault();

    if (form.id === 'name-form') {
      startName(String(new FormData(form).get('name') || ''));
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim().slice(0, 20);
    const arrivedAt = normaliseTimeValue(String(formData.get('arrivedAt') || '')) || nowTimeValue();
    const error = document.getElementById('invite-error');
    if (!name || data.arrivals.some(p => keyFor(p.name) === keyFor(name))) {
      error.textContent = name ? 'That name is already in today’s list.' : 'Enter a name.';
      error.hidden = false;
      return;
    }
    data.arrivals.push({ name, invited: true, token: makeToken(), arrivedAt });
    save();
    showInvite(data.arrivals.length - 1);
  });

  root.addEventListener('click', e => {
    const digitBtn = e.target.closest('[data-pin-digit]');
    if (digitBtn) {
      handlePinDigit(digitBtn.dataset.pinDigit);
      return;
    }

    const padActionBtn = e.target.closest('[data-pin-action]');
    if (padActionBtn) {
      handlePinAction(padActionBtn.dataset.pinAction);
      return;
    }

    const button = e.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;

    if (action === 'pin-restart' && pinFlow) {
      pinFlow.stage = 'create';
      pinFlow.firstPin = '';
      pinFlow.entry = '';
      pinFlow.busy = false;
      const errorEl = document.getElementById('day-pin-error');
      if (errorEl) errorEl.hidden = true;
      refreshDayPinUi();
      return;
    }

    if (action === 'home') home();
    if (action === 'new') {
      draft = { arrivedAt: guestMode && inviteTimeParam ? inviteTimeParam : nowTimeValue() };
      if (guestMode && inviteNameParam) {
        draft.name = inviteNameParam;
        step = 2;
      } else {
        step = 0;
      }
      renderQuiz();
    }
    if (action === 'choose-name') startName(button.dataset.name);
    if (action === 'quiz-back') {
      if (step === 2) {
        step = 0; // Skip re-entering a just-confirmed PIN when stepping back from Q1.
      } else {
        step = Math.max(0, step - 1);
      }
      renderQuiz();
    }
    if (action === 'answer' && step >= 2 && step - 2 < questions.length) {
      draft[questions[step - 2].key] = button.dataset.value;
      root.querySelectorAll('[data-action="answer"]').forEach(b => {
        b.disabled = true;
        b.classList.remove('selected');
      });
      button.classList.add('selected');
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      transitionTimer = setTimeout(() => {
        if (step === questions.length + 1) showCardChoice('first');
        else {
          step++;
          renderQuiz();
        }
      }, reduced ? 0 : 160);
    }
    if (action === 'reveal-first' && data.arrivals[active]) reveal();
    if (action === 'view') unlock(Number(button.dataset.index));
    if (action === 'guest-reveal') {
      setupReveal = false;
      justFinished = false;
      guestRevealed = true;
      active = 0;
      reveal();
    }
    if (action === 'invite-form' && !guestMode) inviteForm();
    if (action === 'pick-invite-name' && !guestMode) {
      const input = document.getElementById('invite-name');
      if (input) {
        input.value = button.dataset.name || '';
        input.focus();
      }
    }
    if (action === 'invite-view' && !guestMode) showInvite(Number(button.dataset.index));
    if (action === 'admin' && !guestMode) adminGate();
    if (action === 'change-admin-pin' && !guestMode) changeAdminPin();
    if (action === 'admin-return' && !guestMode) adminView();

    if (action === 'reset-player-pin' && !guestMode) {
      const targetName = button.dataset.name;
      confirmTwice(button, `Tap again to reset ${targetName}’s PIN`, () => {
        delete profiles.players[keyFor(targetName)];
        saveProfiles();
        adminView();
      });
    }

    if (action === 'remove-arrival' && !guestMode) {
      const idx = Number(button.dataset.index);
      const target = data.arrivals[idx];
      if (!target) return;
      confirmTwice(button, `Tap again to remove ${target.name}`, () => {
        data.arrivals.splice(idx, 1);
        save();
        adminView();
      });
    }

    if (action === 'share-invite' || action === 'copy-invite') {
      const input = document.getElementById('invite-link');
      const message = document.getElementById('share-message');
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(input.value);
          message.textContent = 'Link copied.';
        } catch (_) {
          input.focus();
          input.select();
          message.textContent = 'Select and copy the link above.';
        }
        message.hidden = false;
      };
      if (action === 'share-invite' && navigator.share) {
        navigator
          .share({ title: 'The Late Arrival', text: 'Your secret card awaits.', url: input.value })
          .catch(error => {
            if (error.name !== 'AbortError') copy();
          });
      } else {
        copy();
      }
    }

    if ((action === 'mark-done' || action === 'mark-caught') && data.arrivals[active]) {
      const p = data.arrivals[active];
      if (!p.current) return;
      const card = bankMap.get(p.current.id);
      const outcome = action === 'mark-done' ? 'done' : 'caught';
      const previous = { current: p.current, missionId: p.missionId, lastOutcome: p.lastOutcome, done: p.done };
      p.completed = p.completed || [];
      p.completed.push({
        id: p.current.id,
        outcome,
        ...(p.current.targetTime ? { targetTime: p.current.targetTime } : {}),
        completedAt: Date.now(),
        tier: card ? card.tier : getEffectiveTier(currentPosition(), getNailedCount(p)),
      });
      p.seenIds = p.seenIds || [];
      if (!p.seenIds.includes(p.current.id)) p.seenIds.push(p.current.id);
      p.current = null;
      p.missionId = null;
      p.lastOutcome = outcome;
      p.done = true;
      justFinished = true;
      setupReveal = false;
      const entry = p.completed[p.completed.length - 1];
      if (save() && outcome === 'caught') setUndo(p, 'caught result', () => {
        if (p.current || p.completed[p.completed.length - 1] !== entry) return false;
        p.completed.pop(); Object.assign(p, previous); return true;
      });
      else if (outcome !== 'caught') lastUndo = null;
      reveal();
    }

    if (action === 'draw-next' && data.arrivals[active]) {
      justFinished = false;
      if (data.arrivals[active].current) reveal(); else showCardChoice('next');
    }

    if (action === 'pick-card') { if (button.dataset.kind === 'wildcard') confirmWildcard(); else selectCard(button.dataset.kind); }
    if (action === 'confirm-wildcard') selectCard('wildcard');
    if (action === 'cancel-wildcard') showCardChoice(cardChoiceMode);
    if (action === 'football-bonus') { justFinished = false; justDrewBonusHalf = null; footballBonusScreen(); }
    if (action === 'football-back') { justDrewBonusHalf = null; reveal(); }
    if (action === 'football-overview') { justDrewBonusHalf = null; footballBonusScreen(); }
    if (action === 'football-pick') drawFootballBonus(button.dataset.half);
    if ((action === 'football-done' || action === 'football-caught') && data.arrivals[active]) {
      const half = button.dataset.half;
      const p = data.arrivals[active];
      const bonuses = getFootballBonuses(p);
      const bonus = FOOTBALL_HALVES.includes(half) ? bonuses[half] : null;
      if (!bonus || bonus.status !== 'active') return;
      if (new Date(Date.now()).getHours() < 15) {
        const msg = document.getElementById('football-message');
        if (msg) {
          msg.textContent = 'The football bonus starts at 3:00pm.';
          msg.hidden = false;
        }
        return;
      }
      bonus.status = action === 'football-done' ? 'done' : 'caught';
      if (!save()) bonus.status = 'active';
      else if (bonus.status === 'caught') setUndo(p, 'caught result', () => {
        if (bonus.status !== 'caught') return false;
        bonus.status = 'active'; return true;
      });
      else lastUndo = null;
      footballBonusScreen();
    }
    if (action === 'cancel-choice') {
      const mode = cardChoiceMode; cardChoiceMode = null;
      if (mode === 'first') renderQuiz(); else reveal();
    }

    if (action === 'undo-last' && data.arrivals[active]) { justFinished = false; undoLast(data.arrivals[active]); reveal(); }
    if (action === 'undo-football' && data.arrivals[active]) { justFinished = false; undoLast(data.arrivals[active]); footballBonusScreen(); }
    if (action === 'undo-admin' && !guestMode) { undoLast(null, true); adminView(); }

    if (action === 'record-var' && data.arrivals[active]) {
      const p = data.arrivals[active];
      const result = recordVar(p);
      if (result !== 'ok') {
        const status = document.getElementById('player-var-status');
        if (status) status.textContent = result === 'storage' ? 'Could not save the VAR call on this phone.' : 'VAR limit reached. ' + varHint(p);
      } else {
        reveal();
      }
    }

    if (action === 'admin-flip-card' && !guestMode) {
      const p = data.arrivals[Number(button.dataset.index)];
      const ci = Number(button.dataset.cardIndex);
      const entry = p && Array.isArray(p.completed) ? p.completed[ci] : null;
      if (!entry) return;
      entry.outcome = entry.outcome === 'done' ? 'caught' : 'done';
      if (ci === p.completed.length - 1 && !p.current) p.lastOutcome = entry.outcome;
      save();
      adminView();
    }

    if (action === 'admin-flip-bonus' && !guestMode) {
      const p = data.arrivals[Number(button.dataset.index)];
      const half = button.dataset.half;
      const b = p && FOOTBALL_HALVES.includes(half) ? getFootballBonuses(p)[half] : null;
      if (!b || b.status === 'active') return;
      b.status = b.status === 'done' ? 'caught' : 'done';
      save();
      adminView();
    }

    if (action === 'admin-record-var' && !guestMode) {
      const index = Number(button.dataset.index), p = data.arrivals[index];
      const result = recordVar(p);
      if (result !== 'ok') {
        const status = document.getElementById('admin-var-' + index);
        if (status && p) status.textContent = result === 'storage' ? 'Could not save the VAR call on this phone.' : 'VAR limit reached. ' + varHint(p);
      } else {
        adminView();
      }
    }

    if (action === 'close-modal') {
      if (button.id === 'day-modal' && e.target !== button) return;
      closeModal();
      return;
    }

    if (action === 'swap' && data.arrivals[active]) {
      const p = data.arrivals[active];
      if (!p.current || getSkipsUsed(p) >= skipAllowance(p)) return;
      openSkipConfirmModal(p);
    }

    if (action === 'confirm-skip' && data.arrivals[active]) {
      closeModal();
      const p = data.arrivals[active];
      if (!p || !p.current || getSkipsUsed(p) >= skipAllowance(p)) return;
      showCardChoice('swap');
    }

    if (action === 'reset') {
      confirmTwice(button, 'Tap again to clear today’s arrivals', () => {
        data = { arrivals: [] };
        save();
        home();
      });
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('day-modal')) {
      e.preventDefault();
      closeModal();
      return;
    }
    const dayScreen = document.getElementById('screen-day');
    if (!pinFlow || !dayScreen || !dayScreen.classList.contains('active')) return;
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      handlePinDigit(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handlePinAction('back');
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handlePinAction('clear');
    }
  });

  document.getElementById('open-day').addEventListener('click', () => {
    window.dispatchEvent(new Event('drinky:day-open'));
    home();
  });
  document.getElementById('open-day-admin').addEventListener('click', () => {
    window.dispatchEvent(new Event('drinky:day-open'));
    adminGate();
  });
  document.getElementById('day-back').addEventListener('click', () => {
    clearTimeout(transitionTimer);
    setupReveal = false;
    justFinished = false;
    resetPinFlow();
    root.innerHTML = '';
    window.dispatchEvent(new Event('drinky:day-close'));
  });

  updateAdminStatus();
  if (guestMode) {
    window.dispatchEvent(new Event('drinky:day-open'));
    setBackButtonVisible(false);
    home();
  } else if (data.arrivals.length) {
    // Restore the public arrivals list, never an unlocked private card.
    window.dispatchEvent(new Event('drinky:day-open'));
    home();
  }
})();
