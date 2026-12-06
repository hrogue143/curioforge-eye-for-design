(() => {
  'use strict';
  const groups = [
    { id: 'elements', previewCard: 41, name: 'Elements of Art', cards: window.elements, icon: '<circle cx="8" cy="9" r="4"/><path d="m14 5 5 9H9z"/>' },
    { id: 'principles', previewCard: 9, name: 'Principles of Design', cards: window.principles, icon: '<path d="M4 17V9m5 8V5m5 12V8m5 9V3"/>' },
    { id: 'gestalt', previewCard: 22, name: 'Gestalt Principles', cards: window.gestalt, icon: '<g fill="currentColor" stroke="none"><circle cx="7" cy="7" r="2.4"/><circle cx="15" cy="7" r="2.4"/><circle cx="7" cy="15" r="2.4"/><circle cx="15" cy="15" r="2.4"/></g>' },
    { id: 'mixed', previewCard: 42, name: 'Mixed Review', cards: window.mixed, icon: '<path d="m4 6 7-3 7 3-7 4zM4 11l7 4 7-4M4 16l7 4 7-4"/>' }
  ];
  const $ = id => document.getElementById(id);
  const scoreOf = answers => answers.filter(x => x === true).length;
  const answered = answers => answers.filter(x => x !== null).length;
  const difficulties = {
    untimed: {name:'Untimed'},
    easy: {name:'Easy', max:30, min:20},
    medium: {name:'Medium', max:15, min:10},
    hard: {name:'Hard', max:10, min:5}
  };
  const roundSize = 10;
  const levelAt = index => Math.floor(index / roundSize) + 1;
  function secondsPerCard(difficulty, index, length) {
    const {max, min} = difficulties[difficulty];
    return Math.round(max - (max - min) * (levelAt(index) - 1) / (Math.ceil(length / roundSize) - 1));
  }
  const key = (id, difficulty) => difficulty === 'untimed' ? 'curioforge.eye-for-design.decks.v2.' + id :
    'curioforge.eye-for-design.timed.v1.' + id + '.' + difficulty;
  const runs = new Map();
  const leaderboard = window.createEyeLeaderboard(groups, difficulties);
  function shuffled(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function makeSides(length) {
    return shuffled(Array.from({length}, (_, i) => i % 2 === 0));
  }
  function newCardOrder(cards) {
    const queue = shuffled(cards.map((_, id) => id));
    const opening = [];
    // A short classroom session should sample all three media. Shuffle within that opening, too.
    for (const medium of [/^photograph$/i, /poster/i, /article|spread|editorial|newspaper|magazine/i]) {
      const index = queue.findIndex(id => medium.test(cards[id].format || ''));
      if (index !== -1) opening.push(queue.splice(index, 1)[0]);
    }
    opening.push(...queue.splice(0, 6 - opening.length));
    return [...shuffled(opening), ...queue];
  }
  function fresh(deck, difficulty) {
    const ids = deck.cards.map((_, i) => i);
    const run = {mode:'main', queue:newCardOrder(deck.cards), at:0, first:ids.map(() => null),
      answers:ids.map(() => null), left:makeSides(ids.length)};
    if (difficulty !== 'untimed') {
      run.timed = {id:window.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
        between:false, elapsedMs:0, remainingMs:difficulties[difficulty].max * 1000};
    }
    return run;
  }
  function valid(s, deck, difficulty) {
    const length = deck.cards.length;
    if (!s || !['main','review'].includes(s.mode) || !Array.isArray(s.queue) || !s.queue.length ||
      !Array.isArray(s.answers) || !Array.isArray(s.first) || !Array.isArray(s.left)) return false;
    if (s.first.length !== length || s.left.length !== length ||
      s.answers.length !== s.queue.length || !Number.isInteger(s.at) || s.at < 0 || s.at > s.queue.length) return false;
    const outcomes = a => a.every(v => v === null || typeof v === 'boolean');
    if (!outcomes(s.answers) || !outcomes(s.first) || !s.left.every(v => typeof v === 'boolean')) return false;
    if (new Set(s.queue).size !== s.queue.length || !s.queue.every(i => Number.isInteger(i) && i >= 0 && i < length)) return false;
    if (!s.answers.every((v,i) => i < s.at ? v !== null : i === s.at || v === null)) return false;
    if (difficulty !== 'untimed') {
      const t = s.timed;
      if (s.mode !== 'main' || !t || typeof t.id !== 'string' || !t.id || typeof t.between !== 'boolean' ||
          !Number.isFinite(t.elapsedMs) || t.elapsedMs < 0 || !Number.isFinite(t.remainingMs) ||
          t.remainingMs < 0 || t.remainingMs > secondsPerCard(difficulty, Math.min(s.at, length-1), length) * 1000 ||
          (t.between && (s.at === 0 || s.at >= length || s.at % roundSize !== 0 || s.answers[s.at] !== null))) return false;
    } else if (s.timed) return false;
    if (s.mode === 'main') return s.queue.length === length && s.queue.every((id,i) => s.first[id] === s.answers[i]);
    return s.first.every(v => v !== null) && s.queue.every(i => s.first[i] === false);
  }
  function saved(deck, difficulty) {
    const storageKey = key(deck.id, difficulty);
    try {
      const snapshot = JSON.parse(localStorage.getItem(storageKey));
      if (valid(snapshot, deck, difficulty)) { runs.set(storageKey, snapshot); return snapshot; }
    } catch {}
    return runs.get(storageKey);
  }
  let selected = false;
  let deck = groups[0], state = null;
  let difficulty = 'untimed', pickerDifficulty = 'untimed';
  const difficultyKey = 'curioforge.eye-for-design.difficulty.v1';
  try {
    const last = localStorage.getItem(difficultyKey);
    if (Object.hasOwn(difficulties, last)) pickerDifficulty = last;
  } catch {}
  function rememberDifficulty(id) {
    pickerDifficulty = id;
    try { localStorage.setItem(difficultyKey, id); } catch {}
  }
  const preferencesKey = 'curioforge.eye-for-design.preferences.v1';
  const preferences = {gestureHints: true, reduceMotion: false};
  try {
    const stored = JSON.parse(localStorage.getItem(preferencesKey));
    if (stored) {
      for (const name of Object.keys(preferences)) {
        if (typeof stored[name] === 'boolean') preferences[name] = stored[name];
      }
    }
  } catch {}
  function applyPreferences() {
    for (const name of Object.keys(preferences)) $(name).checked = preferences[name];
    document.documentElement.dataset.reducedMotion = String(preferences.reduceMotion);
    if (selected && !done()) $('gestures').hidden = chosen() || !preferences.gestureHints;
  }
  function persist() {
    const storageKey = key(deck.id, difficulty);
    runs.set(storageKey, state);
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
  }
  let gesture = null;
  const cardId = () => state.queue[state.at];
  const current = () => deck.cards[cardId()];
  const done = () => state.at === state.queue.length;
  const chosen = () => !done() && state.answers[state.at] !== null;
  const review = () => state.mode === 'review';
  const isTimed = () => Boolean(state?.timed);
  const viewDifficulty = () => $('picker').hidden ? difficulty : pickerDifficulty;
  const levelBudget = index => secondsPerCard(difficulty, index, deck.cards.length) * 1000;
  function drawArt(container, card) {
    // A card can also appear in the detail dialog. Keep each SVG's paint servers and clips local.
    const prefix = container.id + '-';
    const svg = card.svg.replace(/\bid="([^"]+)"/g, 'id="' + prefix + '$1"')
      .replace(/url\(#([^)]+)\)/g, 'url(#' + prefix + '$1)')
      .replace(/\bhref="#([^"]+)"/g, 'href="#' + prefix + '$1"');
    container.innerHTML = '<svg viewBox="0 0 720 440" xmlns="http://www.w3.org/2000/svg" role="img">' + svg + '</svg>';
    container.firstElementChild.setAttribute('aria-label', card.alt);
  }
  function credit(container, card) {
    container.replaceChildren();
    container.hidden = !card.credit;
    if (!card.credit) return;
    const source = document.createElement('a');
    source.href = card.source; source.textContent = 'Source'; source.target = '_blank'; source.rel = 'noopener noreferrer';
    container.append(card.credit + ' · ', source);
  }
  function setIcon(group) {
    return '<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + group.icon + '</svg>';
  }
  function preview(group) {
    const sample = group.cards[group.previewCard];
    drawArt($('previewArt'), sample);
    $('previewTitle').textContent = sample.title;
    $('previewSet').textContent = group.name;
    $('previewKind').textContent = sample.format || 'Illustration';
    credit($('previewCredit'), sample);
  }
  // The deadline uses active card time. Readers, menus, and between-level breaks
  // must never accidentally start a second timer for the same answer.
  let deadline = null, ticking = 0, feedbackTimer = 0, cardReady = false, artRevision = 0;
  const loadedPhotos = new Set();
  function updateClock(ms) {
    const seconds = Math.ceil(ms / 1000);
    const label = '0:' + String(seconds).padStart(2, '0');
    $('clockValue').textContent = $('viewerTime').textContent = label;
    $('cardClock').classList.toggle('low', seconds <= 3);
    $('viewerMatch').classList.toggle('low', seconds <= 3);
  }
  function stopClock() {
    if (deadline !== null) state.timed.remainingMs = Math.max(0, deadline - performance.now());
    deadline = null;
    clearInterval(ticking); ticking = 0;
    clearTimeout(feedbackTimer); feedbackTimer = 0;
  }
  function pausePlay() {
    if (!isTimed() || $('workspace').hidden) return;
    stopClock();
    persist();
  }
  const blockingDialog = () => document.querySelector('dialog[open]:not(#artViewer)');
  function canRun() {
    return isTimed() && !$('workspace').hidden && !document.hidden && !blockingDialog() && !state.timed.between && !done();
  }
  function syncClock() {
    if (!canRun()) return;
    if (chosen()) {
      if (!feedbackTimer) feedbackTimer = setTimeout(advanceCard, 550);
      return;
    }
    if (!cardReady || deadline !== null) return;
    deadline = performance.now() + state.timed.remainingMs;
    let lastSave = performance.now();
    function tick() {
      const now = performance.now();
      const remaining = Math.max(0, deadline - now);
      updateClock(remaining);
      if (remaining === 0) { choose(null); return; }
      if (now - lastSave >= 1000) {
        state.timed.remainingMs = remaining;
        persist(); lastSave = now;
      }
    }
    ticking = setInterval(tick, 100);
    tick();
  }
  function showMenu(id) {
    pausePlay();
    if (isTimed()) $('workspace').classList.add('paused');
    $(id).showModal();
  }
  function prepareTimedArt() {
    const revision = ++artRevision;
    const urls = [...new Set([...$('art').querySelectorAll('image')].map(el => el.getAttribute('href')))]
      .filter(url => url && !loadedPhotos.has(url));
    function ready() {
      if (revision !== artRevision || !isTimed() || done() || state.timed.between || chosen()) return;
      cardReady = true;
      $('left').disabled = $('right').disabled = $('zoomArt').disabled = false;
      updateClock(state.timed.remainingMs);
      syncClock();
    }
    if (!urls.length) { ready(); return; }
    $('left').disabled = $('right').disabled = $('zoomArt').disabled = true;
    $('clockValue').textContent = 'Loading…';
    Promise.all(urls.map(url => new Promise(resolve => {
      const img = new Image();
      img.onload = () => { loadedPhotos.add(url); resolve(true); };
      img.onerror = () => resolve(false);
      img.src = url;
    }))).then(loaded => {
      if (revision !== artRevision) return;
      if (loaded.includes(false)) {
        $('artFallback').hidden = false;
        $('artFallback').textContent = current().alt;
      }
      ready();
      if (canRun() && document.activeElement === document.body) $('left').focus({preventScroll:true});
    });
  }
  function showGame() {
    rememberDifficulty(difficulty);
    $('picker').hidden = true;
    $('workspace').hidden = false;
    $('chooseSet').hidden = false;
    $('restart').disabled = false;
    document.body.dataset.set = deck.id;
    render();
    focusCard();
  }
  function openPicker(moveFocus = true) {
    pausePlay();
    if (selected) rememberDifficulty(difficulty);
    $('workspace').hidden = true;
    $('picker').hidden = false;
    $('chooseSet').hidden = true;
    $('closePicker').hidden = !selected;
    $('restart').disabled = true;
    delete document.body.dataset.set;
    $('difficulty-' + pickerDifficulty).checked = true;
    showSetOptions();
    if (moveFocus) $('pickerTitle').focus();
  }
  function showSetOptions() {
    const config = difficulties[pickerDifficulty];
    $('difficultyHint').textContent = pickerDifficulty === 'untimed' ? '100 cards at your pace, with feedback after each match.' :
      '10 levels of 10 cards. Start at ' + config.max + ' seconds per card and finish at ' + config.min + '.';
    $('setOptions').replaceChildren();
    for (const group of groups) {
      const previous = saved(group, pickerDifficulty);
      const option = document.createElement('button');
      option.type = 'button'; option.className = 'set-option'; option.dataset.set = group.id;
      let detail = group.cards.length + ' cards';
      if (previous) {
        const inPractice = previous.mode === 'review';
        detail = previous.at === previous.queue.length ? 'View ' + (inPractice ? 'practice results' : 'results') :
          previous.timed ? 'Resume · Level ' + levelAt(previous.at) + ' · ' + (previous.at % roundSize + 1) + '/' + roundSize :
          (inPractice ? 'Resume retries' : 'Resume') + ' · Card ' + (previous.at + 1) + ' of ' + previous.queue.length;
      }
      option.innerHTML = '<span class="set-art" aria-hidden="true">' + setIcon(group) + '</span><span class="set-name">' + group.name + '</span><span class="set-detail">' + detail + '</span>';
      option.addEventListener('focus', () => preview(group));
      option.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') preview(group); });
      option.onclick = () => {
        difficulty = pickerDifficulty; deck = group; state = saved(deck, difficulty) || fresh(deck, difficulty); selected = true;
        persist(); showGame();
      };
      $('setOptions').append(option);
    }
    preview(deck);
  }
  function showRecap() {
    const id = viewDifficulty();
    $('recapNote').textContent = difficulties[id].name + ' · Cards reviewed and first-try matches in each set.';
    const rows = groups.map(group => {
      const run = saved(group, id);
      const count = run ? answered(run.first) : 0;
      const row = document.createElement('div');
      row.className = 'recap-row';
      const title = document.createElement('strong');
      title.className = 'recap-name'; title.textContent = group.name;
      const progress = document.createElement('span');
      progress.className = 'recap-count'; progress.textContent = count + ' / ' + group.cards.length + ' reviewed';
      const matches = document.createElement('span');
      matches.className = 'recap-score';
      matches.textContent = count ? scoreOf(run.first) + ' / ' + count + ' first-try matches' : 'No answers yet';
      row.append(title, progress, matches);
      return row;
    });
    $('recapContent').replaceChildren(...rows);
    showMenu('recap');
  }
  function updateRail() {
    $('groups').innerHTML = '';
    for (const group of groups) {
      const run = group.id === deck.id && selected ? state : runs.get(key(group.id, difficulty));
      const count = run ? answered(run.first) : 0;
      const li = document.createElement('li');
      if (selected && group === deck) li.className = 'active';
      li.innerHTML = '<span class="gicon">' + setIcon(group) + '</span><span class="group-title">' + group.name + '</span><span class="gcount">' + count + ' / ' + group.cards.length + '</span>';
      $('groups').append(li);
    }
    const pct = Math.round(100 * answered(state.first) / deck.cards.length);
    $('pct').textContent = pct + '%'; $('fill').style.width = pct + '%';
    $('roundRail').hidden = !isTimed();
    if (isTimed() && !done() && !state.timed.between) {
      const start = Math.floor(state.at / roundSize) * roundSize;
      const round = state.answers.slice(start, start + roundSize);
      $('roundLabel').textContent = 'Level ' + levelAt(state.at) + ' matches';
      $('roundScore').textContent = scoreOf(round) + ' / ' + roundSize;
      $('roundMarks').replaceChildren(...round.map((value, i) => {
        const mark = document.createElement('span');
        mark.className = value === null ? (start + i === state.at ? 'current' : '') : (value ? 'hit' : 'miss');
        mark.textContent = value === null ? '' : (value ? '✓' : '×');
        return mark;
      }));
    }
  }
  function showRoundBreak() {
    const rounds = Math.ceil(deck.cards.length / roundSize);
    const finished = state.at / roundSize;
    $('level').textContent = difficulties[difficulty].name + ' · ' + finished + ' of ' + rounds + ' levels complete';
    $('roundTitle').textContent = 'Level ' + finished + ' complete';
    $('roundTotal').textContent = scoreOf(state.answers.slice(state.at - roundSize, state.at)) + ' / ' + roundSize;
    $('roundSummary').textContent = scoreOf(state.first) + ' matches across ' + state.at + ' cards.';
    $('levelMarks').replaceChildren(...Array.from({length:rounds}, (_, i) => {
      const mark = document.createElement('span');
      if (i < finished) mark.className = 'filled';
      return mark;
    }));
    $('nextLevelInfo').textContent = 'Next up · ' + roundSize + ' cards · ' + levelBudget(state.at) / 1000 + ' seconds per card';
    $('nextLevel').textContent = 'Start level ' + (finished + 1);
  }
  function scoreEntry() {
    const entry = leaderboard.entry(state.timed.id);
    $('scoreForm').hidden = Boolean(entry);
    $('scoreReceipt').hidden = !entry;
    $('scoreReceipt').textContent = entry ? entry.nickname + ' added this score to ' + leaderboard.location() + '.' : '';
    if (!entry) { $('playerName').value = ''; $('playerName').setCustomValidity(''); }
  }
  function showResults() {
    const score = scoreOf(state.answers), total = state.queue.length;
    $('level').textContent = review() ? 'Practice results' : 'Set results';
    $('finishTitle').textContent = review() ? 'Practice complete' : 'Set complete';
    $('bigscore').textContent = score + ' / ' + total;
    $('finishText').textContent = review() ? 'Practice matches. Your first-try score is ' + scoreOf(state.first) + ' / ' + deck.cards.length + '.' :
      (score === total ? 'You matched every artwork on your first try.' : 'First-try matches. Revisit the artwork behind your missed terms.');
    $('rankEntry').hidden = !isTimed();
    if (isTimed()) {
      $('level').textContent = difficulties[difficulty].name + ' · 10 of 10 levels complete';
      $('finishTitle').textContent = 'All 10 levels complete';
      $('finishText').textContent = 'Answering time ' + leaderboard.timeText(Math.round(state.timed.elapsedMs / 100)) +
        ' · ' + difficulties[difficulty].name + ' · ' + deck.name;
      scoreEntry();
    }
    $('breakdown').innerHTML = '';
    const byConcept = new Map();
    state.queue.forEach((id,i) => {
      const card = deck.cards[id];
      const name = deck.id === 'mixed' ? card.topic : card.term;
      const counts = byConcept.get(name) || {correct:0, total:0};
      counts.total++;
      if (state.answers[i]) counts.correct++;
      byConcept.set(name, counts);
    });
    for (const [name, counts] of [...byConcept].sort(([a],[b]) => a.localeCompare(b))) {
      const el = document.createElement('div');
      el.innerHTML = '<span>'+name+'</span><strong>'+counts.correct+' / '+counts.total+'</strong>';
      $('breakdown').append(el);
    }
    $('retry').hidden = isTimed() || score === total;
  }
  function render() {
    ++artRevision;
    cardReady = false;
    gesture = null;
    $('card').style.transform = ''; $('card').classList.remove('dragging','return');
    updateRail();
    $('activeSet').textContent = deck.name;
    const atBreak = isTimed() && state.timed.between;
    $('play').hidden = done() || atBreak; $('results').hidden = !done();
    $('roundBreak').hidden = !atBreak;
    $('score').textContent = scoreOf(state.answers) + ' correct';
    if (done()) { showResults(); return; }
    if (atBreak) { showRoundBreak(); return; }
    const c = current(), left = state.left[cardId()];
    $('level').textContent = (review() ? 'RETRY ' : 'CARD ') + String(state.at+1).padStart(2,'0') + ' / ' + state.queue.length;
    if (isTimed()) $('level').textContent = difficulties[difficulty].name + ' · Level ' + levelAt(state.at) + '/10 · Card ' + (state.at % roundSize + 1) + '/10';
    $('leftTerm').textContent = left ? c.term : c.other; $('rightTerm').textContent = left ? c.other : c.term;
    drawArt($('art'), c);
    $('artFallback').hidden = true;
    $('artTitle').textContent = c.title;
    $('artKind').textContent = c.format || 'Illustration';
    credit($('artCredit'), c);
    $('card').style.cursor = chosen() ? 'default' : '';
    $('gestures').hidden = chosen() || !preferences.gestureHints; $('answer').hidden = isTimed() || !chosen();
    $('cardClock').hidden = !isTimed();
    $('viewerMatch').hidden = !isTimed();
    $('timedFeedback').hidden = !isTimed() || !chosen();
    $('zoomArt').disabled = isTimed() && chosen();
    $('left').disabled = $('right').disabled = chosen();
    $('left').classList.toggle('unchosen',!isTimed() && chosen() && !left);
    $('right').classList.toggle('unchosen',!isTimed() && chosen() && left);
    if (isTimed()) {
      updateClock(state.timed.remainingMs);
      $('viewerLeft').textContent = $('leftTerm').textContent;
      $('viewerRight').textContent = $('rightTerm').textContent;
      if (chosen()) {
        const correct = state.answers[state.at];
        $('timedFeedback').textContent = correct ? 'Correct' : 'Incorrect';
        $('timedFeedback').classList.toggle('missed', !correct);
        $('announcer').textContent = $('timedFeedback').textContent;
        syncClock();
      } else prepareTimedArt();
      return;
    }
    if (chosen()) {
      const ok = state.answers[state.at];
      $('answer').classList.toggle('missed', !ok);
      $('outcome').textContent = ok ? '✓ Correct match' : '× Incorrect match';
      $('solution').textContent = c.term;
      $('explanation').textContent = c.why + (ok ? '' : ' ' + c.otherWhy);
      $('advance').textContent = state.at === state.queue.length-1 ? 'See results' : 'Next card';
    }
  }
  function choose(side) {
    if (!$('picker').hidden || done() || chosen()) return;
    if (isTimed()) {
      if (!canRun() || !cardReady || deadline === null) return;
      stopClock();
      if (state.timed.remainingMs <= 0) side = null;
      state.timed.elapsedMs += levelBudget(state.at) - state.timed.remainingMs;
      if ($('artViewer').open) $('artViewer').close();
    } else if (document.querySelector('dialog[open]')) return;
    const ok = side !== null && (side === 'left') === state.left[cardId()];
    state.answers[state.at] = ok;
    if (!review()) state.first[cardId()] = ok;
    persist(); render();
    if (isTimed()) return;
    $('announcer').textContent = $('outcome').textContent + '. ' + current().term + '. ' + $('explanation').textContent;
    $('advance').focus({preventScroll:true});
    if ($('answer').getBoundingClientRect().bottom > innerHeight) {
      $('answer').scrollIntoView({block:'nearest',behavior:'instant'});
    }
  }
  function focusCard() {
    const atBreak = state.timed?.between;
    const el = done() ? (isTimed() ? ($('scoreForm').hidden ? $('resultBoard') : $('playerName')) : $('retry').hidden ? $('again') : $('retry')) :
      atBreak ? $('nextLevel') : chosen() ? (isTimed() ? $('activeSet') : $('advance')) : $('left');
    el.focus({preventScroll:true});
    if (!done() && chosen() && !isTimed()) {
      el.scrollIntoView({block:'nearest',behavior:'instant'});
    } else if ($('console').getBoundingClientRect().top < 0) {
      $('console').scrollIntoView({block:'start',behavior:'instant'});
    }
    if (isTimed() && chosen()) return;
    $('announcer').textContent = done() ? $('finishTitle').textContent + '. ' + $('bigscore').textContent :
      atBreak ? $('roundTitle').textContent + '. ' + $('roundTotal').textContent + ' matches.' :
      $('level').textContent + '. ' + $('leftTerm').textContent + ' or ' + $('rightTerm').textContent + '.';
  }
  function advanceCard() {
    feedbackTimer = 0;
    if (!chosen() || (isTimed() && !canRun())) return;
    state.at++;
    if (isTimed()) {
      state.timed.between = !done() && state.at % roundSize === 0;
      state.timed.remainingMs = done() ? 0 : levelBudget(state.at);
    }
    persist(); render(); focusCard();
  }
  function reset() {
    stopClock();
    state = fresh(deck, difficulty);
    persist(); showGame();
  }
  function setDetailZoom(enabled) {
    $('artViewer').classList.toggle('zoomed', enabled);
    $('detailZoom').setAttribute('aria-pressed', String(enabled));
  }
  $('zoomArt').onclick = () => {
    const card = current();
    $('viewerTitle').textContent = card.title;
    drawArt($('viewerArt'), card);
    credit($('viewerCredit'), card);
    setDetailZoom(window.matchMedia('(max-width: 600px)').matches);
    $('artViewer').showModal();
    const stage = $('viewerStage');
    stage.scrollTop = 0;
    stage.scrollLeft = Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2);
  };
  $('detailZoom').onclick = () => setDetailZoom(!$('artViewer').classList.contains('zoomed'));
  $('artViewer').addEventListener('close', () => $('viewerArt').replaceChildren());
  $('left').onclick = () => choose('left'); $('right').onclick = () => choose('right');
  $('viewerLeft').onclick = () => choose('left'); $('viewerRight').onclick = () => choose('right');
  $('advance').onclick = () => { if (!isTimed()) advanceCard(); };
  $('nextLevel').onclick = () => {
    if (!state.timed?.between) return;
    state.timed.between = false;
    persist(); render(); focusCard();
  };
  $('again').onclick = reset;
  $('retry').onclick = () => {
    if (isTimed()) return;
    const missed = state.queue.filter((_,i) => state.answers[i] === false);
    if (!missed.length) return;
    state = {...state, mode:'review', queue:shuffled(missed), at:0, answers:missed.map(() => null), left:makeSides(deck.cards.length)};
    persist(); render(); focusCard();
  };
  $('chooseSet').onclick = () => openPicker();
  $('closePicker').onclick = showGame;
  $('recapButton').onclick = showRecap;
  $('settingsButton').onclick = () => showMenu('settings');
  function openBoard() {
    pausePlay();
    if (isTimed()) $('workspace').classList.add('paused');
    leaderboard.open(deck.id, viewDifficulty());
  }
  $('boardButton').onclick = $('resultBoard').onclick = openBoard;
  $('scoreForm').onsubmit = event => {
    event.preventDefault();
    if (!isTimed() || !done()) return;
    const nickname = $('playerName').value.trim().replace(/\s+/g, ' ');
    if (!nickname) {
      $('playerName').setCustomValidity('Enter a nickname to add your score.');
      $('playerName').reportValidity(); return;
    }
    leaderboard.record({id:state.timed.id, set:deck.id, difficulty, score:scoreOf(state.first),
      tenths:Math.round(state.timed.elapsedMs / 100)}, nickname);
    scoreEntry();
    $('resultBoard').focus();
  };
  $('playerName').oninput = () => $('playerName').setCustomValidity('');
  for (const name of Object.keys(preferences)) {
    $(name).addEventListener('change', () => {
      preferences[name] = $(name).checked;
      applyPreferences();
      try { localStorage.setItem(preferencesKey, JSON.stringify(preferences)); } catch {}
    });
  }
  $('help').onclick = () => showMenu('guide');
  $('back').onclick = () => $('guide').close();
  $('restart').disabled = true;
  $('restart').onclick = () => {
    if (!selected) return;
    $('settings').close();
    $('confirmTitle').textContent = 'Restart ' + deck.name + ' in ' + difficulties[difficulty].name + '?';
    showMenu('confirm');
    $('keep').focus();
  };
  $('keep').onclick = () => $('confirm').close();
  $('confirm').addEventListener('close', () => {
    if (document.activeElement === document.body) $('settingsButton').focus({preventScroll:true});
  });
  $('reset').onclick = () => {
    $('confirm').close();
    reset();
  };
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', () => {
      if (!blockingDialog()) { $('workspace').classList.remove('paused'); syncClock(); }
    });
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausePlay(); else syncClock(); });
  window.addEventListener('pagehide', pausePlay);
  window.addEventListener('pageshow', syncClock);
  document.addEventListener('keydown', e => {
    if (blockingDialog() || ($('artViewer').open && !isTimed()) || e.altKey || e.metaKey || e.ctrlKey) return;
    if (!$('picker').hidden) {
      if (selected && e.key === 'Escape') { e.preventDefault(); showGame(); }
      return;
    }
    if (done()) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); if (!e.repeat) choose(e.key === 'ArrowLeft' ? 'left' : 'right');
  });
  const fig = $('card');
  fig.addEventListener('pointerdown', e => {
    if (e.target.closest('a') || !$('picker').hidden || document.querySelector('dialog[open]') || chosen() || !e.isPrimary || e.button !== 0) return;
    gesture = {x:e.clientX, y:e.clientY, id:e.pointerId};
    fig.setPointerCapture(e.pointerId); fig.classList.remove('return'); fig.classList.add('dragging');
  });
  fig.addEventListener('pointermove', e => {
    if (gesture?.id !== e.pointerId) return;
    const dx = e.clientX-gesture.x, dy = e.clientY-gesture.y;
    if (Math.abs(dy) > Math.abs(dx) + 12) { clearGesture(); return; }
    const drag = Math.max(-80,Math.min(80,dx*.48));
    if (!preferences.reduceMotion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fig.style.transform = 'translateX('+drag+'px) rotate('+(drag*.07)+'deg)';
    }
  });
  function clearGesture() {
    gesture = null; fig.classList.remove('dragging'); fig.classList.add('return'); fig.style.transform='';
  }
  fig.addEventListener('pointerup', e => {
    if (gesture?.id !== e.pointerId) return;
    const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y; clearGesture();
    if (Math.abs(dx) >= Math.min(55,fig.clientWidth*.14) && Math.abs(dx) > Math.abs(dy)*1.2) choose(dx<0?'left':'right');
  });
  fig.addEventListener('pointercancel',clearGesture); fig.addEventListener('lostpointercapture',clearGesture);
  for (const [id, config] of Object.entries(difficulties)) {
    const label = document.createElement('label'), radio = document.createElement('input');
    radio.type = 'radio'; radio.name = 'difficulty'; radio.id = 'difficulty-' + id; radio.value = id;
    radio.addEventListener('change', () => {
      if (radio.checked) { rememberDifficulty(id); showSetOptions(); }
    });
    const text = document.createElement('span');
    text.textContent = config.name;
    label.append(radio, text);
    $('difficultyOptions').append(label);
  }
  applyPreferences();
  openPicker(false);
})();
