/* The Late Arrival: shared phone by default, with optional device-local invite links. */
(() => {
  'use strict';
  const KEY = 'drinky_late_arrival_v1';
  const questions = [
    { key: 'spice', title: 'How spicy are you feeling?', options: [['mild', 'Keeping it chilled'], ['medium', 'A little spicy'], ['hot', 'Bring it on']] },
    { key: 'adventure', title: 'How adventurous?', options: [['quiet', 'Low-key, please'], ['upforit', 'Up for a laugh'], ['bold', 'Go on then']] },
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
  const root = document.getElementById('day-app');
  const params = new URLSearchParams(window.location.search);
  const inviteToken = params.get('invite');
  const invitePlace = Number(params.get('arrival'));
  const guestMode = /^[a-f0-9]{32}$/.test(inviteToken || '') && Number.isSafeInteger(invitePlace) && invitePlace > 0 && invitePlace <= 10000;
  const storageKey = guestMode ? KEY + '_invite_' + inviteToken : KEY;
  let data = { arrivals: [] };
  let draft = null;
  let active = null;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.arrivals)) data = saved;
  } catch (_) { /* Start fresh if storage is unavailable or invalid. */ }
  let storageAvailable = true;
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); return true; }
    catch (_) { storageAvailable = false; return false; }
  };
  const esc = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({1:'st',2:'nd',3:'rd'}[n % 10] || 'th'));
  const scrollTop = () => { document.getElementById('screen-day').scrollTop = 0; };
  const nextPosition = () => guestMode ? invitePlace : data.arrivals.length + 1;
  const currentPosition = () => guestMode ? invitePlace : active + 1;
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
    let choices = bank.filter(m => m.tier === tier && !exclude.includes(m.id));
    // Even when a group has exhausted the tier, a swap should change the current card.
    if (!choices.length) choices = bank.filter(m => m.tier === tier && m.id !== exclude[exclude.length - 1]);
    const preferences = [answers.gta, answers.football, answers.office, answers.adventure];
    const scores = choices.map(m => m.tags.filter(tag => preferences.includes(tag)).length);
    const highest = Math.max(...scores);
    const matched = choices.filter((m, i) => scores[i] === highest);
    return matched[Math.floor(Math.random() * matched.length)];
  }
  function home() {
    active = null; draft = null;
    if (guestMode) return guestHome();
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">A game for the whole day</span><h1>The Late Arrival</h1><p>Pass one phone around, or invite someone to play on their own. Five quick questions and a secret mission for each arrival.</p></div>
      <div class="card glass day-explainer"><div><span>01</span> Pass the phone to the next arrival.</div><div><span>02</span> They answer privately and get a mission.</div><div><span>03</span> Carry on with your day and try to pull it off.</div></div>
      ${storageAvailable ? '' : '<p class="form-message" role="status">This browser cannot save your day. Progress will be lost if you close or reload the page.</p>'}
      <p class="day-note">Later arrivals get a trickier challenge, up to the comfort level they choose. Anyone can skip or swap a mission.</p>
      <button class="btn btn-primary btn-lg" data-action="new">${data.arrivals.length ? 'Next arrival' : 'First arrival'} →</button>
      <button class="btn btn-ghost btn-lg day-cancel" data-action="invite-form">Invite to their own phone</button>
      <div class="arrivals-head"><h2>Today’s arrivals</h2><span>${data.arrivals.length}</span></div>
      ${data.arrivals.length ? `<p class="day-small">Tap a shared-phone player to revisit their mission or an invited player to reopen their link. Anyone using this phone can view shared-phone missions.</p><div class="arrivals">${data.arrivals.map((p,i)=>`<button class="arrival" data-action="${p.invited ? 'invite-view' : 'view'}" data-index="${i}"><span class="arrival-number">${ord(i+1)}</span><strong>${esc(p.name)}</strong><span>${p.invited ? 'Invite link →' : p.done ? '✓ Done' : 'View privately →'}</span></button>`).join('')}</div><button class="text-button reset-day" data-action="reset">Start a new day</button>` : '<p class="day-small">No one has checked in yet. The first arrival gets the gentlest start.</p>'}`;
    scrollTop();
  }
  function guestHome() {
    const joined = data.arrivals.length > 0;
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">Your invitation · ${ord(invitePlace)} arrival</span><h1>The Late Arrival</h1><p>You’ve been invited to play on your own phone. Answer five quick questions for your secret mission.</p></div>
      <div class="card glass"><p class="day-note">Your place was reserved when your host made this link. Your mission stays on this phone and does not sync to the host.</p></div>
      ${storageAvailable ? '' : '<p class="form-message" role="status">This browser cannot save your mission. Keep this page open.</p>'}
      <button class="btn btn-primary btn-lg" data-action="${joined ? 'guest-view' : 'new'}">${joined ? 'View my mission privately' : 'Get started'} →</button>
      <p class="day-small">Keep this link to return to your mission on this browser. Opening it on another device starts a separate mission.</p>`;
    scrollTop();
  }
  function inviteForm() {
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(nextPosition())} arrival</span><h1>Invite their phone</h1><p>Create a separate link for this person when they arrive. Their place is reserved when you create it.</p></div>
      <form id="invite-form"><label class="field-label" for="invite-name">Who’s arriving?</label><input id="invite-name" name="name" type="text" maxlength="20" required autocomplete="off" placeholder="Player name"><p class="day-note">The name is for your list only. You’ll need to tell each person to open their own link. Their answers and mission stay on their phone.</p><p id="invite-error" class="form-message" role="status" hidden></p><button class="btn btn-primary btn-lg" type="submit">Create their link →</button><button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="home">Cancel</button></form>`;
    scrollTop();
  }
  function showInvite(index) {
    const invitation = data.arrivals[index];
    if (!invitation || !invitation.invited) return home();
    const url = inviteUrl(invitation, index);
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(index + 1)} arrival · link ready</span><h1>Send to ${esc(invitation.name)}</h1><p>Send this link just to them. It opens their private quiz on their own phone.</p></div>
      ${storageAvailable ? '' : '<p class="form-message" role="status">This browser cannot save the invite or arrival order. Keep this page open.</p>'}
      <label class="field-label" for="invite-link">Their invitation link</label><input id="invite-link" type="text" readonly value="${esc(url)}" aria-describedby="invite-help">
      <p class="day-note" id="invite-help">Their place is reserved, but this phone cannot tell when they join or finish. Don’t reuse this link for someone else.</p>
      <p id="share-message" class="form-message" role="status" hidden></p><button class="btn btn-primary btn-lg" type="button" data-action="share-invite" data-index="${index}">Share link →</button><button class="btn btn-ghost btn-lg day-cancel" type="button" data-action="copy-invite">Copy link</button><button class="text-button close-mission" data-action="home">Back to arrivals →</button>`;
    scrollTop();
  }
  function quiz() {
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(nextPosition())} arrival · just for you</span><h1>Welcome in 👋</h1><p>Keep the screen to yourself. Your answers pick the flavour of your mission.</p></div>
      <form id="day-form"><label class="field-label" for="arrival-name">What’s your name?</label><input id="arrival-name" name="name" type="text" maxlength="20" autocomplete="off" required placeholder="Your name" value="${esc(draft?.name || '')}">
      ${questions.map(q=>`<fieldset class="quiz-field"><legend>${esc(q.title)}</legend><div class="quiz-options">${q.options.map(([value,label])=>`<label class="quiz-option"><input type="radio" name="${q.key}" value="${value}" required ${draft?.[q.key]===value?'checked':''}><span>${esc(label)}</span></label>`).join('')}</div></fieldset>`).join('')}
      <p class="day-note">Your choices set a comfort ceiling. Later arrivals are challenged more, never beyond it.</p><p id="day-error" class="form-message" role="status" hidden></p><button type="submit" class="btn btn-primary btn-lg">Get my secret mission →</button><button type="button" class="btn btn-ghost btn-lg day-cancel" data-action="home">Cancel</button></form>`;
    scrollTop();
  }
  function reveal() {
    const p = data.arrivals[active]; if (!p) return home();
    const m = bank.find(item => item.id === p.missionId); if (!m) return home();
    root.innerHTML = `<div class="day-heading"><span class="eyebrow">${ord(currentPosition())} arrival · ${esc(p.name)}</span><h1>For your eyes only 🤫</h1><p>Keep this screen to yourself. You can come back to it on this phone.</p></div>
      ${storageAvailable ? '' : '<p class="form-message" role="status">This browser cannot save your mission. Keep this page open.</p>'}
      <div class="mission-card glass"><span class="mission-label">🔒 SECRET ${m.type === 'word' ? 'PHRASE' : 'MISSION'}</span><p>${esc(m.text)}</p><div class="mission-help">Don’t read this aloud. Work it into the day without giving the game away.</div></div>
      <button class="btn btn-success btn-lg" data-action="done">${p.done ? '✓ Marked as done' : '✓ I pulled it off'}</button>
      <button class="btn btn-ghost btn-lg day-cancel" data-action="swap">Swap for another mission</button><button class="text-button close-mission" data-action="home">${guestMode ? 'Hide mission →' : 'Hide mission &amp; pass the phone →'}</button>`;
    scrollTop();
  }
  root.addEventListener('submit', e => {
    if (e.target.id === 'invite-form') {
      e.preventDefault();
      const name = new FormData(e.target).get('name').trim();
      const error = document.getElementById('invite-error');
      if (!name || data.arrivals.some(p => p.name.toLowerCase() === name.toLowerCase())) {
        error.textContent = name ? 'That name is already in today’s list.' : 'Enter a name.'; error.hidden = false; return;
      }
      data.arrivals.push({ name, invited: true, token: makeToken() });
      save(); showInvite(data.arrivals.length - 1); return;
    }
    if (e.target.id !== 'day-form') return;
    e.preventDefault();
    const f = new FormData(e.target), answers = Object.fromEntries(f.entries());
    answers.name = answers.name.trim();
    const error = document.getElementById('day-error');
    if (!answers.name) { error.textContent='Enter your name to join.'; error.hidden=false; return; }
    if (data.arrivals.some(p => p.name.toLowerCase() === answers.name.toLowerCase())) { error.textContent='That name is already in today’s list. Choose another name or open your existing mission.'; error.hidden=false; return; }
    const mission = choose(answers, nextPosition(), data.arrivals.map(p=>p.missionId));
    data.arrivals.push({ name: answers.name, answers, missionId: mission.id, done: false });
    active = data.arrivals.length-1; save(); reveal();
  });
  root.addEventListener('click', e => {
    const button = e.target.closest('[data-action]'); if (!button) return;
    const action = button.dataset.action;
    if (action === 'home') home();
    if (action === 'new') { draft = {}; quiz(); }
    if (action === 'view') { active = Number(button.dataset.index); reveal(); }
    if (action === 'guest-view') { active = 0; reveal(); }
    if (action === 'invite-form' && !guestMode) inviteForm();
    if (action === 'invite-view' && !guestMode) showInvite(Number(button.dataset.index));
    if (action === 'share-invite' || action === 'copy-invite') {
      const input = document.getElementById('invite-link');
      const message = document.getElementById('share-message');
      const copy = async () => {
        try { await navigator.clipboard.writeText(input.value); message.textContent = 'Link copied. Send it to this player.'; }
        catch (_) { input.focus(); input.select(); message.textContent = 'Select and copy the link above.'; }
        message.hidden = false;
      };
      if (action === 'share-invite' && navigator.share) {
        navigator.share({ title: 'The Late Arrival', text: 'Your secret mission awaits.', url: input.value }).catch(error => { if (error.name !== 'AbortError') copy(); });
      } else copy();
    }
    if (action === 'done' && data.arrivals[active]) { data.arrivals[active].done = true; save(); reveal(); }
    if (action === 'swap' && data.arrivals[active]) {
      const p = data.arrivals[active];
      const m = choose(p.answers, currentPosition(), [...data.arrivals.map(a=>a.missionId), p.missionId]);
      p.missionId=m.id; p.done=false; save(); reveal();
    }
    if (action === 'reset' && confirm('Start a new day? This removes all arrivals and missions from this phone.')) { data = { arrivals: [] }; save(); home(); }
  });
  document.getElementById('open-day').addEventListener('click', () => { window.dispatchEvent(new Event('drinky:day-open')); home(); });
  document.getElementById('day-back').addEventListener('click', () => { root.innerHTML=''; window.dispatchEvent(new Event('drinky:day-close')); });
  if (guestMode) {
    window.dispatchEvent(new Event('drinky:day-open'));
    document.getElementById('day-back').hidden = true;
    home();
  }
})();
