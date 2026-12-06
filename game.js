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
  const key = id => 'curioforge.eye-for-design.decks.v2.' + id;
  const runs = new Map();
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
  function fresh(deck) {
    const ids = deck.cards.map((_, i) => i);
    return {mode:'main', queue:newCardOrder(deck.cards), at:0, first:ids.map(() => null),
      answers:ids.map(() => null), left:makeSides(ids.length)};
  }
  function valid(s, deck) {
    const length = deck.cards.length;
    if (!s || !['main','review'].includes(s.mode) || !Array.isArray(s.queue) || !s.queue.length ||
      !Array.isArray(s.answers) || !Array.isArray(s.first) || !Array.isArray(s.left)) return false;
    if (s.first.length !== length || s.left.length !== length ||
      s.answers.length !== s.queue.length || !Number.isInteger(s.at) || s.at < 0 || s.at > s.queue.length) return false;
    const outcomes = a => a.every(v => v === null || typeof v === 'boolean');
    if (!outcomes(s.answers) || !outcomes(s.first) || !s.left.every(v => typeof v === 'boolean')) return false;
    if (new Set(s.queue).size !== s.queue.length || !s.queue.every(i => Number.isInteger(i) && i >= 0 && i < length)) return false;
    if (!s.answers.every((v,i) => i < s.at ? v !== null : i === s.at || v === null)) return false;
    if (s.mode === 'main') return s.queue.length === length && s.queue.every((id,i) => s.first[id] === s.answers[i]);
    return s.first.every(v => v !== null) && s.queue.every(i => s.first[i] === false);
  }
  function saved(deck) {
    try {
      const snapshot = JSON.parse(localStorage.getItem(key(deck.id)));
      if (valid(snapshot, deck)) { runs.set(deck.id, snapshot); return snapshot; }
    } catch {}
    return runs.get(deck.id);
  }
  let selected = false;
  let deck = groups[0], state = null;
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
    runs.set(deck.id, state);
    try { localStorage.setItem(key(deck.id), JSON.stringify(state)); } catch {}
  }
  let gesture = null;
  const cardId = () => state.queue[state.at];
  const current = () => deck.cards[cardId()];
  const done = () => state.at === state.queue.length;
  const chosen = () => !done() && state.answers[state.at] !== null;
  const review = () => state.mode === 'review';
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
  function showGame() {
    $('picker').hidden = true;
    $('workspace').hidden = false;
    $('chooseSet').hidden = false;
    $('restart').disabled = false;
    document.body.dataset.set = deck.id;
    render();
    focusCard();
  }
  function openPicker(moveFocus = true) {
    $('workspace').hidden = true;
    $('picker').hidden = false;
    $('chooseSet').hidden = true;
    $('closePicker').hidden = !selected;
    delete document.body.dataset.set;
    $('setOptions').replaceChildren();
    for (const group of groups) {
      const previous = saved(group);
      const option = document.createElement('button');
      option.type = 'button'; option.className = 'set-option'; option.dataset.set = group.id;
      let detail = group.cards.length + ' cards';
      if (previous) {
        const inPractice = previous.mode === 'review';
        detail = previous.at === previous.queue.length ? 'View ' + (inPractice ? 'practice results' : 'results') :
          (inPractice ? 'Resume retries' : 'Resume') + ' · Card ' + (previous.at + 1) + ' of ' + previous.queue.length;
      }
      option.innerHTML = '<span class="set-art" aria-hidden="true">' + setIcon(group) + '</span><span class="set-name">' + group.name + '</span><span class="set-detail">' + detail + '</span>';
      option.addEventListener('focus', () => preview(group));
      option.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') preview(group); });
      option.onclick = () => {
        deck = group; state = saved(deck) || fresh(deck); selected = true;
        persist(); showGame();
      };
      $('setOptions').append(option);
    }
    preview(deck);
    if (moveFocus) $('pickerTitle').focus();
  }
  function showRecap() {
    const rows = groups.map(group => {
      const run = saved(group);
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
    $('recap').showModal();
  }
  function updateRail() {
    $('groups').innerHTML = '';
    for (const group of groups) {
      const run = group.id === deck.id && selected ? state : runs.get(group.id);
      const count = run ? answered(run.first) : 0;
      const li = document.createElement('li');
      if (selected && group === deck) li.className = 'active';
      li.innerHTML = '<span class="gicon">' + setIcon(group) + '</span><span class="group-title">' + group.name + '</span><span class="gcount">' + count + ' / ' + group.cards.length + '</span>';
      $('groups').append(li);
    }
    const pct = Math.round(100 * answered(state.first) / deck.cards.length);
    $('pct').textContent = pct + '%'; $('fill').style.width = pct + '%';
  }
  function showResults() {
    const score = scoreOf(state.answers), total = state.queue.length;
    $('level').textContent = review() ? 'Practice results' : 'Set results';
    $('finishTitle').textContent = review() ? 'Practice complete' : 'Set complete';
    $('bigscore').textContent = score + ' / ' + total;
    $('finishText').textContent = review() ? 'Practice matches. Your first-try score is ' + scoreOf(state.first) + ' / ' + deck.cards.length + '.' :
      (score === total ? 'You matched every artwork on your first try.' : 'First-try matches. Revisit the artwork behind your missed terms.');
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
    $('retry').hidden = score === total;
  }
  function render() {
    gesture = null;
    $('card').style.transform = ''; $('card').classList.remove('dragging','return');
    updateRail();
    $('activeSet').textContent = deck.name;
    $('play').hidden = done(); $('results').hidden = !done();
    $('score').textContent = scoreOf(state.answers) + ' correct';
    if (done()) { showResults(); return; }
    const c = current(), left = state.left[cardId()];
    $('level').textContent = (review() ? 'RETRY ' : 'CARD ') + String(state.at+1).padStart(2,'0') + ' / ' + state.queue.length;
    $('leftTerm').textContent = left ? c.term : c.other; $('rightTerm').textContent = left ? c.other : c.term;
    drawArt($('art'), c);
    $('artTitle').textContent = c.title;
    $('artKind').textContent = c.format || 'Illustration';
    credit($('artCredit'), c);
    $('card').style.cursor = chosen() ? 'default' : '';
    $('gestures').hidden = chosen() || !preferences.gestureHints; $('answer').hidden = !chosen();
    $('left').disabled = $('right').disabled = chosen();
    $('left').classList.toggle('unchosen',chosen() && !left);
    $('right').classList.toggle('unchosen',chosen() && left);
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
    if (!$('picker').hidden || document.querySelector('dialog[open]') || done() || chosen()) return;
    const ok = (side === 'left') === state.left[cardId()];
    state.answers[state.at] = ok;
    if (!review()) state.first[cardId()] = ok;
    persist(); render();
    $('announcer').textContent = $('outcome').textContent + '. ' + current().term + '. ' + $('explanation').textContent;
    $('advance').focus({preventScroll:true});
    if ($('answer').getBoundingClientRect().bottom > innerHeight) {
      $('answer').scrollIntoView({block:'nearest',behavior:'instant'});
    }
  }
  function focusCard() {
    const el = done() ? ($('retry').hidden ? $('again') : $('retry')) : chosen() ? $('advance') : $('left');
    el.focus({preventScroll:true});
    if (!done() && chosen()) {
      el.scrollIntoView({block:'nearest',behavior:'instant'});
    } else if ($('console').getBoundingClientRect().top < 0) {
      $('console').scrollIntoView({block:'start',behavior:'instant'});
    }
    $('announcer').textContent = done() ? $('finishTitle').textContent + '. ' + $('bigscore').textContent : $('level').textContent + '. ' + $('leftTerm').textContent + ' or ' + $('rightTerm').textContent + '.';
  }
  function reset() { state = fresh(deck); persist(); render(); focusCard(); }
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
  $('advance').onclick = () => { if (!chosen()) return; state.at++; persist(); render(); focusCard(); };
  $('again').onclick = reset;
  $('retry').onclick = () => {
    const missed = state.queue.filter((_,i) => state.answers[i] === false);
    if (!missed.length) return;
    state = {...state, mode:'review', queue:shuffled(missed), at:0, answers:missed.map(() => null), left:makeSides(deck.cards.length)};
    persist(); render(); focusCard();
  };
  $('chooseSet').onclick = () => openPicker();
  $('closePicker').onclick = showGame;
  $('recapButton').onclick = showRecap;
  $('settingsButton').onclick = () => $('settings').showModal();
  for (const name of Object.keys(preferences)) {
    $(name).addEventListener('change', () => {
      preferences[name] = $(name).checked;
      applyPreferences();
      try { localStorage.setItem(preferencesKey, JSON.stringify(preferences)); } catch {}
    });
  }
  $('help').onclick = () => $('guide').showModal();
  $('back').onclick = () => $('guide').close();
  $('restart').disabled = true;
  $('restart').onclick = () => {
    if (!selected) return;
    $('settings').close();
    $('confirmTitle').textContent = 'Restart ' + deck.name + '?';
    $('confirm').showModal();
    $('keep').focus();
  };
  $('keep').onclick = () => $('confirm').close();
  $('confirm').addEventListener('close', () => {
    if (document.activeElement === document.body) $('settingsButton').focus({preventScroll:true});
  });
  $('reset').onclick = () => {
    $('confirm').close();
    state = fresh(deck); persist(); showGame();
  };
  document.addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.altKey || e.metaKey || e.ctrlKey) return;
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
  applyPreferences();
  openPicker(false);
})();
