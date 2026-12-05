/* The Late Arrival: shared phone by default, with optional device-local invite links. */
(() => {
  'use strict';
  const KEY = 'drinky_late_arrival_v1';
  const questions = [
    { key: 'spice', title: 'How spicy are you feeling?', options: [['mild', 'Keeping it chilled'], ['medium', 'A little spicy'], ['hot', 'Bring it on']] },
    { key: 'adventure', title: 'How adventurous?', options: [['quiet', 'Low-key, please'], ['upforit', 'Up for a laugh'], ['bold', "iPhone settings, watch out, I'm gonna be all up in you"]] },
    { key: 'gta', title: 'Who are you backing?', options: [['lucia', 'Lucia'], ['jason', 'Jason'], ['neither', 'Neither / no idea']] },
    { key: 'football', title: 'Spurs or United?', options: [['spurs', 'Spurs'], ['united', 'United'], ['neither', 'Neither / no idea']] },
    { key: 'office', title: 'Your management style today?', options: [['boss', 'Motivational boss'], ['mate', 'Everyone’s best mate'], ['observer', 'Quietly observing']] },
  ];
  // The tag matching is deliberately playful: preferences influence flavour, not personal data or scoring.
  const bank = [
    [1,'word','Work the word “masterpiece” into conversation naturally.',['lucia','boss']],
    [1,'word','Casually say the word “tactics” in conversation.',['spurs','united']],
    [1,'word','Slip “legendary” into a sentence without drawing attention to it.',['mate']],
    [1,'word','Use “mission” naturally in conversation.',['jason','lucia']],
    [1,'word','Work “teamwork” into a sentence.',['boss']],
    [1,'word','Casually mention a “plot twist”.',['observer']],
    [1,'mission','Get someone in the group to recommend a snack.',['quiet']],
    [1,'mission','Get someone to mention a film without asking them to name one.',['lucia','jason']],
    [1,'mission','Find out who in the group has travelled furthest today.',['observer']],
    [1,'mission','Get someone to describe today’s plans in three words.',['boss']],
    [1,'mission','Get someone in the group to give something a rating out of ten.',['quiet']],
    [1,'mission','Give a sincere compliment and carry on as if nothing happened.',['mate']],
    [2,'word','Use the phrase “strong opening performance” about something ordinary.',['united','spurs']],
    [2,'word','Say “that’s leadership” about a tiny decision.',['boss']],
    [2,'word','Work “undercover operation” into a normal conversation.',['lucia','jason']],
    [2,'word','Describe an everyday object as “a real statement piece”.',['observer']],
    [2,'word','Slip “long-term strategy” into a chat about the day.',['boss']],
    [2,'word','Use “unexpected transfer” about something that changes hands.',['spurs','united']],
    [2,'mission','Get two people to agree on a name for the group chat, without explaining why.',['mate']],
    [2,'mission','Get someone to say “absolutely” in response to a question.',['upforit']],
    [2,'mission','Convince someone to rate the group’s current location as if it were a hotel.',['observer']],
    [2,'mission','Get someone to offer an opinion on the best fictional getaway vehicle.',['lucia','jason']],
    [2,'mission','Start a discussion about the most overrated crisp flavour.',['mate']],
    [2,'mission','Get two people to independently use the same word in conversation.',['quiet']],
    [3,'word','Deliver “we’re a team, but I’m also a team” with complete confidence.',['boss']],
    [3,'word','Use “a landmark moment for the organisation” about an everyday event.',['boss','observer']],
    [3,'word','Describe a group decision as “the transfer window of our lives”.',['spurs','united']],
    [3,'word','Casually say “the getaway plan is coming together” about your next stop.',['lucia','jason']],
    [3,'word','Describe a mundane choice as “a bold creative direction” and keep a straight face.',['boss']],
    [3,'word','Use the phrase “the people’s champion of snacks” in conversation.',['mate']],
    [3,'mission','Get three people to agree on a completely unnecessary group slogan.',['boss','mate']],
    [3,'mission','Persuade two people to rate the day so far using football commentary.',['spurs','united']],
    [3,'mission','Get someone to give a 10-second acceptance speech for an imaginary award.',['bold']],
    [3,'mission','Start a conversation that gets two people debating the perfect fictional heist soundtrack.',['lucia','jason']],
    [3,'mission','Get three different people to say the same harmless word during the day.',['upforit']],
    [3,'mission','Get two people to agree on an absurd but positive job title for you.',['boss','mate']],
    [1,'word','Casually say “good start” about a small win.',['observer']],
    [1,'word','Use “solid choice” when someone makes an ordinary decision.',['mate']],
    [1,'word','Work “smooth operation” into a conversation.',['jason']],
    [1,'word','Use the word “classic” to describe a moment today.',['quiet']],
    [1,'word','Mention a “winning combination” of two things.',['spurs','united']],
    [1,'word','Say that something has “potential”.',['boss']],
    [1,'word','Work “scenic route” into a conversation.',['lucia']],
    [1,'word','Describe a snack as “dependable”.',['observer']],
    [1,'word','Use the word “excellent” in an unexpectedly formal way.',['boss']],
    [1,'word','Refer to someone’s choice as “inspired”.',['mate']],
    [1,'word','Casually mention a “home advantage”.',['spurs','united']],
    [1,'word','Use “good timing” in a sentence.',['jason']],
    [1,'mission','Get someone to tell you their preferred breakfast.',['quiet']],
    [1,'mission','Find out which person in the group would choose the window seat.',['observer']],
    [1,'mission','Get a group member to name a place they would like to visit.',['lucia']],
    [1,'mission','Find out someone’s favourite sandwich filling.',['mate']],
    [1,'mission','Get someone to mention a song they like.',['quiet']],
    [1,'mission','Ask someone to settle a harmless tea-versus-coffee debate.',['boss']],
    [1,'mission','Get someone to describe the weather in an unusual way.',['observer']],
    [1,'mission','Find out who in the group prefers an early start.',['quiet']],
    [1,'mission','Get a group member to recommend a film without asking for a film recommendation.',['jason']],
    [1,'mission','Find someone whose favourite season is different from yours.',['mate']],
    [1,'mission','Get someone to identify the best seat in your current spot.',['observer']],
    [1,'mission','Find out someone’s ideal comfort food.',['quiet']],
    [2,'word','Describe your next stop as “the main event”.',['spurs','united']],
    [2,'word','Use “a surprising development” when something small changes.',['observer']],
    [2,'word','Call an ordinary choice “a masterstroke”.',['boss']],
    [2,'word','Refer to a snack as “essential supplies”.',['lucia','jason']],
    [2,'word','Say “there’s a real buzz about the place” completely straight-faced.',['boss']],
    [2,'word','Work “a game of two halves” into a non-football conversation.',['spurs','united']],
    [2,'word','Call a group decision “a community initiative”.',['mate']],
    [2,'word','Describe a minor setback as “a tactical adjustment”.',['spurs','united']],
    [2,'word','Use “quality control” while discussing food or drink.',['boss']],
    [2,'word','Call your journey “an ambitious production”.',['lucia']],
    [2,'word','Use the phrase “strong supporting cast” about the group.',['jason']],
    [2,'word','Say “the atmosphere is building” about a quiet moment.',['observer']],
    [2,'mission','Get someone to give a snack a dramatic new name.',['mate']],
    [2,'mission','Get two people to agree on the best biscuit for a long journey.',['quiet']],
    [2,'mission','Ask someone to pitch the day as a film in one sentence.',['lucia','jason']],
    [2,'mission','Get someone to compare the current venue to a football stadium.',['spurs','united']],
    [2,'mission','Get a group member to invent an award for something that has already happened.',['boss']],
    [2,'mission','Get someone to propose an entrance song for the group.',['upforit']],
    [2,'mission','Get someone to choose a completely ordinary object as the day’s mascot.',['mate']],
    [2,'mission','Find two people with different opinions on the best film snack.',['lucia']],
    [2,'mission','Get someone to explain a simple decision as though it were a big tactical call.',['united','spurs']],
    [2,'mission','Get a group member to describe your journey so far in three film titles.',['jason']],
    [2,'mission','Get someone to give the day a harmless headline.',['observer']],
    [2,'mission','Get two people to choose the group’s official colour.',['upforit']],
    [3,'word','Announce “we’re building something special here” about a very small achievement.',['boss']],
    [3,'word','Describe a group snack as “the signing of the season”.',['spurs','united']],
    [3,'word','Say “this is what cinema was invented for” about an ordinary sight.',['lucia','jason']],
    [3,'word','Refer to the next destination as “phase two of the operation”.',['jason']],
    [3,'word','Describe a simple plan as “ambitious, achievable and, crucially, laminated”.',['boss']],
    [3,'word','Say “I don’t manage people, I manage moments” with a straight face.',['boss']],
    [3,'word','Call a routine purchase “a statement of intent”.',['spurs','united']],
    [3,'word','Say “the critics are calling it a triumph” about a mundane moment.',['lucia']],
    [3,'word','Refer to a minor delay as “a dramatic interval”.',['observer']],
    [3,'word','Describe the group’s seating choices as “a bold tactical formation”.',['spurs','united']],
    [3,'word','Use “I’m not saying I’m a visionary, but I did see this coming”.',['boss']],
    [3,'word','Describe the next stop as “the sequel nobody knew they needed”.',['lucia','jason']],
    [3,'mission','Get three people to agree on a theme tune for the day.',['mate']],
    [3,'mission','Get two group members to deliver competing pitches for the next snack.',['boss']],
    [3,'mission','Get someone to narrate an ordinary event like a sports commentator.',['spurs','united']],
    [3,'mission','Persuade two people to cast members of the group in a fictional heist film.',['lucia','jason']],
    [3,'mission','Get three people to contribute a word each to a group motto.',['mate']],
    [3,'mission','Get someone to introduce another willing player as if they are entering a stadium.',['spurs','united']],
    [3,'mission','Convince the group to hold a 30-second debate on the best fictional vehicle.',['jason']],
    [3,'mission','Get two people to make up competing slogans for the current venue.',['boss']],
    [3,'mission','Get three group members to each give a different rating to the same snack.',['bold']],
    [3,'mission','Get someone to deliver a short, serious review of a completely ordinary object.',['observer']],
    [3,'mission','Persuade two people to invent an unnecessarily dramatic title for the day.',['lucia']],
    [3,'mission','Get three people to nominate a fictional character as the group’s mascot.',['mate']],
  ].map(([tier, type, text, tags], id) => ({ id, tier, type, text, tags }));
  const harderWords = [
    ['serendipitous','whimsical','peculiar','impeccable','magnificent','bewildered','mischievous','auspicious','resplendent','inquisitive','fanciful','unorthodox','meticulous','spectacular','inconspicuous','eccentric','illustrious','surreptitious'],
    ['fortuitous','obstinate','conspicuous','onerous','cumbersome','pecuniary','exuberant','quintessential','perplexing','substantial','unprecedented','effervescent','outlandish','extravagant','elaborate','infamous','spontaneous','charismatic'],
    ['ubiquitous','inexplicable','unfathomable','flabbergasted','discombobulated','ostentatious','incongruous','indisputable','superfluous','insurmountable','indispensable','exasperating','unsubstantiated','obfuscate','indubitably','magnanimous','unequivocal','persnickety']
  ];
  harderWords.forEach((words, index) => words.forEach(word => {
    bank.push({ id: bank.length, tier: index + 1, type: 'word', text: `Work the word “${word}” naturally into conversation.`, tags: [] });
  }));
  const root = document.getElementById('day-app');
  const DEFAULT_PLAYERS = ['Harry', 'Curt', 'Tom', 'Jack', 'Olli', 'George', 'Ryan'];
  const PROFILE_KEY = 'drinky_local_pins_v1';
  const params = new URLSearchParams(window.location.search);
  const inviteToken = params.get('invite');
  const invitePlace = Number(params.get('arrival'));
  const guestMode = /^[a-f0-9]{32}$/.test(inviteToken || '') && Number.isSafeInteger(invitePlace) && invitePlace > 0 && invitePlace <= 10000;
  const storageKey = guestMode ? KEY + '_invite_' + inviteToken : KEY;
  let data = { arrivals: [] };
  let profiles = { players: {}, admin: null, adminAccesses: [] };
  let active = null, draft = {}, step = 0, storageAvailable = true, transitionTimer = null;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.arrivals)) data = saved;
    const savedProfiles = JSON.parse(localStorage.getItem(PROFILE_KEY));
    if (savedProfiles && typeof savedProfiles === 'object') {
      profiles.players = savedProfiles.players && typeof savedProfiles.players === 'object' ? savedProfiles.players : {};
      profiles.admin = typeof savedProfiles.admin === 'string' ? savedProfiles.admin : null;
      profiles.adminAccesses = Array.isArray(savedProfiles.adminAccesses) ? savedProfiles.adminAccesses : [];
    }
  } catch (_) { storageAvailable = false; }
  function persist(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (_) { storageAvailable = false; return false; }
  }
  const save = () => persist(storageKey, data);
  const saveProfiles = () => persist(PROFILE_KEY, profiles);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const keyFor = name => 'player:' + name.trim().toLocaleLowerCase();
  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({1:'st',2:'nd',3:'rd'}[n % 10] || 'th'));
  const nextPosition = () => guestMode ? invitePlace : data.arrivals.length + 1;
  const currentPosition = () => guestMode ? invitePlace : active + 1;
  const scrollTop = () => { document.getElementById('screen-day').scrollTop = 0; };
  const warnStorage = () => storageAvailable ? '' : '<p class="form-message" role="status">This browser can’t save the game. Keep this page open.</p>';
  function updateAdminStatus() {
    const count = profiles.adminAccesses.length;
    const last = count ? new Date(profiles.adminAccesses[count - 1]).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '';
    const message = count ? `Admin viewed missions ${count} ${count === 1 ? 'time' : 'times'}. Last opened ${last}.` : 'Admin has not viewed missions on this phone.';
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
    url.search = ''; url.hash = '';
    url.searchParams.set('invite', invite.token);
    url.searchParams.set('arrival', String(index + 1));
    return url.href;
  }
  function choose(answers, position, exclude = []) {
    const arrivalTier = position === 1 ? 1 : position <= 3 ? 2 : 3;
    const spiceCap = { mild: 1, medium: 2, hot: 3 }[answers.spice];
    const adventureCap = { quiet: 1, upforit: 2, bold: 3 }[answers.adventure];
    const tier = Math.min(arrivalTier, spiceCap, adventureCap);
    // Original word cards remain addressable for saved games but aren't newly assigned.
    const eligible = bank.filter(m => m.tier === tier && (m.type !== 'word' || m.id >= 108));
    let available = eligible.filter(m => !exclude.includes(m.id));
    if (!available.length) available = eligible.filter(m => m.id !== exclude[exclude.length - 1]);
    const kind = Math.random() < .5 ? 'word' : 'mission';
    let choices = available.filter(m => m.type === kind);
    if (!choices.length) choices = available;
    const preferences = [answers.gta, answers.football, answers.office, answers.adventure];
    const scores = choices.map(m => m.tags.filter(tag => preferences.includes(tag)).length);
    const highest = Math.max(...scores);
    const matched = choices.filter((m, i) => scores[i] === highest);
    return matched[Math.floor(Math.random() * matched.length)];
  }
  function home() {
    clearTimeout(transitionTimer);
    active = null; draft = {}; step = 0;
    if (guestMode) return guestHome();
    const status = updateAdminStatus();
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">For the whole day</span><h1>The Late Arrival</h1><p>Pass the phone around as each person arrives, or send them their own link.</p></div>
      ${warnStorage()}<p class="day-note">Five questions. One secret mission. Later arrivals get a harder task, within their comfort level.</p>
      <button class="btn btn-primary btn-lg" data-action="new">${data.arrivals.length ? 'Next arrival' : 'First arrival'} →</button>
      <button class="btn btn-ghost btn-lg day-cancel" data-action="invite-form">Invite to their own phone</button>
      <div class="arrivals-head"><h2>Today’s arrivals</h2><span>${data.arrivals.length}</span></div>
      ${data.arrivals.length ? `<div class="arrivals">${data.arrivals.map((p,i)=>`<button class="arrival" data-action="${p.invited ? 'invite-view' : 'view'}" data-index="${i}"><span class="arrival-number">${ord(i+1)}</span><strong>${esc(p.name)}</strong><span>${p.invited ? 'Invite link →' : 'Unlock →'}</span></button>`).join('')}</div><button class="text-button reset-day" data-action="reset">Start a new day</button>` : '<p class="day-small">No arrivals yet.</p>'}
      <div class="admin-footer"><button class="text-button" data-action="admin">Admin</button><p class="day-small">${esc(status)}</p></div>`;
    scrollTop();
  }
  function guestHome() {
    const joined = data.arrivals.length > 0;
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">Your invitation · ${ord(invitePlace)} arrival</span><h1>The Late Arrival</h1><p>Five quick questions, then your secret mission.</p></div>
      ${warnStorage()}<button class="btn btn-primary btn-lg" data-action="${joined ? 'guest-view' : 'new'}">${joined ? 'Unlock my mission' : 'Get started'} →</button>
      <p class="day-note">Your mission stays on this phone. Keep this link to return to it in the same browser. Your host cannot view it remotely.</p>`;
    scrollTop();
  }
  function inviteForm() {
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(nextPosition())} arrival</span><h1>Invite their phone</h1><p>Create a link when they arrive to reserve their place.</p></div>
      <form id="invite-form"><label class="field-label" for="invite-name">Who’s arriving?</label><input id="invite-name" name="name" type="text" maxlength="20" required autocomplete="off" placeholder="Player name"><p class="day-note">Their answers and mission stay on their phone.</p><p id="invite-error" class="form-message" role="status" hidden></p><button class="btn btn-primary btn-lg" type="submit">Create their link →</button><button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="home">Cancel</button></form>`;
    scrollTop();
  }
  function showInvite(index) {
    const invitation = data.arrivals[index];
    if (!invitation || !invitation.invited) return home();
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(index + 1)} arrival</span><h1>Send to ${esc(invitation.name)}</h1><p>Send this link just to them.</p></div>${warnStorage()}
      <label class="field-label" for="invite-link">Their invitation link</label><input id="invite-link" type="text" readonly value="${esc(inviteUrl(invitation,index))}">
      <p class="day-note">This phone cannot tell when they join or finish. Don’t reuse the link for someone else.</p><p id="share-message" class="form-message" role="status" hidden></p>
      <button class="btn btn-primary btn-lg" type="button" data-action="share-invite">Share link →</button><button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="copy-invite">Copy link</button><button class="text-button close-mission" data-action="home">Back to arrivals →</button>`;
    scrollTop();
  }
  function renderQuiz() {
    clearTimeout(transitionTimer);
    const progress = step >= 2 ? `<div class="quiz-progress" aria-live="polite" aria-label="Question ${step - 1} of ${questions.length}">Question ${step - 1} of ${questions.length}</div>` : '';
    let content;
    if (step === 0) {
      const names = DEFAULT_PLAYERS.filter(name => guestMode || !data.arrivals.some(p => keyFor(p.name) === keyFor(name)));
      content = `<div class="quiz-card"><h1>Who’s arrived?</h1><p>Choose your name or add another.</p><div class="name-grid">${names.map(name=>`<button class="choice" type="button" data-action="choose-name" data-name="${esc(name)}">${esc(name)}</button>`).join('')}</div><form id="name-form"><label class="field-label" for="other-name">Someone else?</label><div class="other-name"><input id="other-name" name="name" type="text" maxlength="20" autocomplete="off" placeholder="Your name"><button class="btn btn-primary" type="submit">Continue</button></div><p id="name-error" class="form-message" role="status" hidden></p></form></div>`;
    } else if (step === 1) {
      const exists = Boolean(profiles.players[keyFor(draft.name)]);
      content = `<div class="quiz-card"><h1>${esc(draft.name)}, ${exists ? 'enter your PIN' : 'choose a PIN'}</h1><p>${exists ? 'Use the PIN you chose on this phone.' : 'Use four digits. You’ll need it to view your mission again on this phone.'}</p><form id="quiz-pin-form"><label class="field-label" for="quiz-pin">${exists ? 'Your PIN' : 'New PIN'}</label><input id="quiz-pin" name="pin" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4}" maxlength="4" required>${exists ? '' : '<label class="field-label pin-confirm" for="quiz-pin-confirm">Confirm PIN</label><input id="quiz-pin-confirm" name="confirm" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4}" maxlength="4" required>'}<p id="quiz-error" class="form-message" role="status" hidden></p><button class="btn btn-primary btn-lg" type="submit">Continue →</button></form></div>`;
    } else {
      const q = questions[step - 2];
      content = `<div class="quiz-card question-card">${progress}<h1>${esc(q.title)}</h1><div class="quiz-options">${q.options.map(([value,label])=>`<button class="choice" type="button" data-action="answer" data-value="${esc(value)}">${esc(label)}</button>`).join('')}</div></div>`;
    }
    root.innerHTML = `<div class="day-heading compact"><span class="eyebrow">${ord(nextPosition())} arrival${draft.name ? ' · ' + esc(draft.name) : ''}</span></div>${content}<button type="button" class="text-button quiz-back" data-action="${step ? 'quiz-back' : 'home'}">← ${step ? 'Back' : 'Cancel'}</button>`;
    scrollTop();
    root.querySelector('.quiz-card h1')?.setAttribute('tabindex', '-1');
    root.querySelector('.quiz-card h1')?.focus({ preventScroll: true });
  }
  function startName(name) {
    name = name.trim().slice(0,20);
    const error = document.getElementById('name-error');
    if (!name || (!guestMode && data.arrivals.some(p => keyFor(p.name) === keyFor(name)))) {
      error.textContent = name ? 'That name is already in today’s list.' : 'Enter your name.'; error.hidden = false; return;
    }
    draft.name = name; step = 1; renderQuiz();
  }
  function finishQuiz() {
    const mission = choose(draft, nextPosition(), data.arrivals.map(p=>p.missionId));
    data.arrivals.push({ name: draft.name, answers: {...draft}, missionId: mission.id, done: false });
    active = data.arrivals.length - 1; save(); reveal();
  }
  function unlock(index) {
    const p = data.arrivals[index];
    if (!p || p.invited) return home();
    active = index;
    const exists = Boolean(profiles.players[keyFor(p.name)]);
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(currentPosition())} arrival</span><h1>${esc(p.name)}’s mission</h1><p>${exists ? 'Enter your PIN to view it privately.' : 'Choose a PIN to protect this saved mission.'}</p></div>
      <form id="unlock-form"><label class="field-label" for="unlock-pin">${exists ? 'Your PIN' : 'New PIN'}</label><input id="unlock-pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required>${exists ? '' : '<label class="field-label pin-confirm" for="unlock-confirm">Confirm PIN</label><input id="unlock-confirm" name="confirm" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required>'}<p id="unlock-error" class="form-message" role="status" hidden></p><button class="btn btn-primary btn-lg" type="submit">Unlock mission →</button><button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="home">Cancel</button></form>`;
    scrollTop();
  }
  function reveal() {
    const p = data.arrivals[active]; if (!p || p.invited) return home();
    const m = bank.find(item => item.id === p.missionId); if (!m) return home();
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(currentPosition())} arrival · ${esc(p.name)}</span><h1>Just for you 🤫</h1><p>Keep this screen to yourself.</p></div>${warnStorage()}
      <div class="mission-card glass"><span class="mission-label">🔒 SECRET ${m.type === 'word' ? 'WORD' : 'MISSION'}</span><p>${esc(m.text)}</p><div class="mission-help">Don’t read this aloud. Work it into the day.</div></div>
      <button class="btn btn-primary btn-lg" data-action="home">${guestMode ? 'Hide my mission' : 'Hide &amp; pass to the next person'} →</button>
      <button class="btn btn-ghost btn-lg day-cancel" data-action="swap">Swap mission</button>`;
    scrollTop();
  }
  function adminGate() {
    const exists = Boolean(profiles.admin);
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">Shared phone</span><h1>Admin</h1><p>View missions and round-game tasks saved on this phone. Each time you open them is shown on the home screen.</p></div>
      <form id="admin-form"><label class="field-label" for="admin-pin">${exists ? 'Admin PIN' : 'Choose an admin PIN'}</label><input id="admin-pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required>${exists ? '' : '<label class="field-label pin-confirm" for="admin-confirm">Confirm PIN</label><input id="admin-confirm" name="confirm" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required>'}<p id="admin-error" class="form-message" role="status" hidden></p><button class="btn btn-primary btn-lg" type="submit">${exists ? 'View missions' : 'Set PIN and view missions'} →</button><button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="home">Cancel</button></form>
      <p class="day-small">Invited players’ missions stay on their own phones and can’t be viewed here. PINs prevent casual peeking; they don’t encrypt browser data.</p>`;
    scrollTop();
  }
  function adminView() {
    let classic = null;
    try { classic = JSON.parse(localStorage.getItem('drinky_state')); } catch (_) { /* No round game saved. */ }
    const local = data.arrivals.map(p => {
      if (p.invited) return `<li><strong>${esc(p.name)}</strong><span>Invited on own phone</span></li>`;
      const m = bank.find(item => item.id === p.missionId);
      return `<li><strong>${esc(p.name)}</strong><span>${m ? esc(m.text) : 'Mission unavailable'}</span><button class="text-button" data-action="reset-player-pin" data-name="${esc(p.name)}">Reset player PIN</button></li>`;
    }).join('');
    const classicList = Array.isArray(classic?.players) ? classic.players.map((p, index) => {
      const tasks = Array.isArray(p.tasks) ? p.tasks.map(t => `${esc(t.text)} (${esc(t.status)})`) : [];
      const current = classic.phase === 'task' && classic.currentPlayerIndex === index ? classic.currentTask : null;
      if (current && !p.tasks?.some(t => t.text === current.text && t.status === 'pending')) tasks.push(`${esc(current.text)} (current task)`);
      return `<li><strong>${esc(p.name)}</strong><span>${tasks.length ? tasks.join('<br>') : 'No tasks yet'}</span></li>`;
    }).join('') : '';
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">Access recorded</span><h1>Admin view</h1><p>Only tasks stored on this phone are shown.</p></div><h2 class="admin-title">Late Arrival</h2><ul class="admin-list">${local || '<li>No arrivals yet.</li>'}</ul><h2 class="admin-title">Rounds game</h2><ul class="admin-list">${classicList || '<li>No round game saved.</li>'}</ul><button class="btn btn-primary btn-lg" data-action="home">Lock and return →</button><button class="text-button close-mission" data-action="change-admin-pin">Change admin PIN</button>`;
    scrollTop();
  }
  function changeAdminPin() {
    root.innerHTML = `<div class="day-heading"><h1>Change admin PIN</h1><p>Choose a new four-digit PIN for this phone.</p></div><form id="change-admin-form"><label class="field-label" for="old-admin-pin">Current PIN</label><input id="old-admin-pin" name="old" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required><label class="field-label pin-confirm" for="new-admin-pin">New PIN</label><input id="new-admin-pin" name="new" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required><label class="field-label pin-confirm" for="confirm-admin-pin">Confirm new PIN</label><input id="confirm-admin-pin" name="confirm" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required><p id="change-admin-error" class="form-message" role="status" hidden></p><button type="submit" class="btn btn-primary btn-lg day-cancel">Save PIN</button><button type="button" class="btn btn-ghost btn-lg day-cancel" data-action="admin-return">Cancel</button></form>`;
    scrollTop();
  }
  function checkPin(form, person, errorId) {
    const f = new FormData(form), pin = String(f.get('pin') || ''), confirm = String(f.get('confirm') || '');
    const error = document.getElementById(errorId);
    const isAdmin = form.id === 'admin-form';
    const existing = isAdmin ? profiles.admin : profiles.players[keyFor(person)];
    const fail = message => { error.textContent = message; error.hidden = false; return false; };
    if (!/^\d{4}$/.test(pin)) return fail('Enter a four-digit PIN.');
    if (existing && pin !== existing) return fail('That PIN doesn’t match.');
    if (!existing && pin !== confirm) return fail('Those PINs don’t match.');
    if (!existing) {
      if (isAdmin) profiles.admin = pin; else profiles.players[keyFor(person)] = pin;
      if (!saveProfiles()) {
        if (isAdmin) profiles.admin = null; else delete profiles.players[keyFor(person)];
        return fail('PIN could not be saved on this phone. Check browser storage and try again.');
      }
    }
    return true;
  }
  root.addEventListener('submit', e => {
    const form = e.target;
    if (!['invite-form','name-form','quiz-pin-form','unlock-form','admin-form','change-admin-form'].includes(form.id)) return;
    e.preventDefault();
    if (form.id === 'change-admin-form') {
      const fields = new FormData(form), old = String(fields.get('old') || ''), next = String(fields.get('new') || ''), confirmPin = String(fields.get('confirm') || ''), error = document.getElementById('change-admin-error');
      if (old !== profiles.admin || !/^\d{4}$/.test(next) || next !== confirmPin) { error.textContent = 'Check your current PIN and confirm the new four-digit PIN.'; error.hidden = false; return; }
      profiles.admin = next;
      if (!saveProfiles()) { profiles.admin = old; error.textContent = 'The new PIN could not be saved.'; error.hidden = false; return; }
      adminView(); return;
    }
    if (form.id === 'name-form') { startName(String(new FormData(form).get('name') || '')); return; }
    if (form.id === 'quiz-pin-form') { if (checkPin(form, draft.name, 'quiz-error')) { step = 2; renderQuiz(); } return; }
    if (form.id === 'unlock-form') { if (checkPin(form, data.arrivals[active].name, 'unlock-error')) reveal(); return; }
    if (form.id === 'admin-form') {
      if (!checkPin(form, 'admin', 'admin-error')) return;
      profiles.adminAccesses.push(new Date().toISOString());
      if (!saveProfiles()) { profiles.adminAccesses.pop(); const error = document.getElementById('admin-error'); error.textContent = 'Cannot record admin access on this phone.'; error.hidden = false; return; }
      updateAdminStatus(); adminView(); return;
    }
    const name = String(new FormData(form).get('name') || '').trim();
    const error = document.getElementById('invite-error');
    if (!name || data.arrivals.some(p => keyFor(p.name) === keyFor(name))) { error.textContent = name ? 'That name is already in today’s list.' : 'Enter a name.'; error.hidden = false; return; }
    data.arrivals.push({ name, invited: true, token: makeToken() }); save(); showInvite(data.arrivals.length - 1);
  });
  root.addEventListener('click', e => {
    const button = e.target.closest('[data-action]'); if (!button) return;
    const action = button.dataset.action;
    if (action === 'home') home();
    if (action === 'new') { draft = {}; step = 0; renderQuiz(); }
    if (action === 'choose-name') startName(button.dataset.name);
    if (action === 'quiz-back') { step--; renderQuiz(); }
    if (action === 'answer' && step >= 2 && step - 2 < questions.length) {
      draft[questions[step - 2].key] = button.dataset.value;
      root.querySelectorAll('[data-action="answer"]').forEach(b => { b.disabled = true; });
      button.classList.add('selected');
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      transitionTimer = setTimeout(() => { if (step === questions.length + 1) finishQuiz(); else { step++; renderQuiz(); } }, reduced ? 0 : 180);
    }
    if (action === 'view') unlock(Number(button.dataset.index));
    if (action === 'guest-view') unlock(0);
    if (action === 'invite-form' && !guestMode) inviteForm();
    if (action === 'invite-view' && !guestMode) showInvite(Number(button.dataset.index));
    if (action === 'admin' && !guestMode) adminGate();
    if (action === 'change-admin-pin' && !guestMode) changeAdminPin();
    if (action === 'admin-return' && !guestMode) adminView();
    if (action === 'reset-player-pin' && !guestMode && confirm(`Reset ${button.dataset.name}’s PIN on this phone? They’ll choose a new one next time.`)) {
      delete profiles.players[keyFor(button.dataset.name)]; saveProfiles(); adminView();
    }
    if (action === 'share-invite' || action === 'copy-invite') {
      const input = document.getElementById('invite-link'), message = document.getElementById('share-message');
      const copy = async () => { try { await navigator.clipboard.writeText(input.value); message.textContent = 'Link copied.'; } catch (_) { input.focus(); input.select(); message.textContent = 'Select and copy the link above.'; } message.hidden = false; };
      if (action === 'share-invite' && navigator.share) navigator.share({ title: 'The Late Arrival', text: 'Your secret mission awaits.', url: input.value }).catch(error => { if (error.name !== 'AbortError') copy(); }); else copy();
    }
    if (action === 'swap' && data.arrivals[active]) {
      const p = data.arrivals[active], m = choose(p.answers, currentPosition(), [...data.arrivals.map(a=>a.missionId), p.missionId]);
      p.missionId = m.id; p.done = false; save(); reveal();
    }
    if (action === 'reset' && confirm('Start a new day? This removes the arrivals and missions from this phone. PINs and the admin access record stay.')) { data = { arrivals: [] }; save(); home(); }
  });
  document.getElementById('open-day').addEventListener('click', () => { window.dispatchEvent(new Event('drinky:day-open')); home(); });
  document.getElementById('open-day-admin').addEventListener('click', () => { window.dispatchEvent(new Event('drinky:day-open')); adminGate(); });
  document.getElementById('day-back').addEventListener('click', () => { clearTimeout(transitionTimer); root.innerHTML=''; window.dispatchEvent(new Event('drinky:day-close')); });
  updateAdminStatus();
  if (guestMode) { window.dispatchEvent(new Event('drinky:day-open')); document.getElementById('day-back').hidden = true; home(); }
})();
