(() => {
  'use strict';
  const groups = [
    { id: 'elements', name: 'Elements of Art', cards: window.elements, icon: '<circle cx="8" cy="9" r="4"/><path d="m14 5 5 9H9z"/>' },
    { id: 'principles', name: 'Principles of Design', cards: window.principles, icon: '<path d="M4 17V9m5 8V5m5 12V8m5 9V3"/>' },
    { id: 'gestalt', name: 'Gestalt Principles', cards: window.gestalt, icon: '<g fill="currentColor" stroke="none"><circle cx="7" cy="7" r="2.4"/><circle cx="15" cy="7" r="2.4"/><circle cx="7" cy="15" r="2.4"/><circle cx="15" cy="15" r="2.4"/></g>' },
    { id: 'mixed', name: 'Mixed Review', cards: window.mixed, icon: '<path d="m4 6 7-3 7 3-7 4zM4 11l7 4 7-4M4 16l7 4 7-4"/>' }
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
  function fresh(deck) {
    const ids = deck.cards.map((_, i) => i);
    return {mode:'main', queue:shuffled(ids), at:0, first:ids.map(() => null),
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
  // The chooser overlays a preview of the original first card until a set is selected.
  let selected = false, deck = groups[0], state = fresh(deck);
  state.queue = deck.cards.map((_,i) => i);
  state.left[0] = true;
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
  function openPicker() {
    $('setOptions').innerHTML = '';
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
      option.innerHTML = '<span class="set-art" aria-hidden="true"></span><span class="set-name">' + group.name + '</span><span class="set-detail">' + detail + '</span>';
      option.onclick = () => {
        deck = group; state = saved(deck) || fresh(deck); selected = true;
        persist(); $('picker').close(); render(); focusCard();
      };
      $('setOptions').append(option);
    }
    $('closePicker').hidden = !selected;
    $('picker').showModal();
  }
  function updateRail() {
    $('groups').innerHTML = '';
    for (const group of groups) {
      const run = group.id === deck.id && selected ? state : runs.get(group.id);
      const count = run ? answered(run.first) : 0;
      const li = document.createElement('li');
      if (selected && group === deck) li.className = 'active';
      li.innerHTML = '<span class="gicon"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + group.icon + '</svg></span><span class="group-title">' + group.name + '</span><span class="gcount">' + count + ' / ' + group.cards.length + '</span>';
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
    $('art').innerHTML = '<svg viewBox="0 0 720 440" xmlns="http://www.w3.org/2000/svg" role="img">' + c.svg + '</svg>';
    $('art').firstElementChild.setAttribute('aria-label', c.alt); $('artTitle').textContent = c.title;
    $('card').style.cursor = chosen() ? 'default' : '';
    $('gestures').hidden = chosen(); $('answer').hidden = !chosen();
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
    if (!selected || $('picker').open || done() || chosen() || $('guide').open || $('confirm').open) return;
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
    el.focus({preventScroll:true}); $('console').scrollIntoView({block:'nearest',behavior:'instant'});
    $('announcer').textContent = done() ? $('finishTitle').textContent + '. ' + $('bigscore').textContent : $('level').textContent + '. ' + $('leftTerm').textContent + ' or ' + $('rightTerm').textContent + '.';
  }
  function reset() { state = fresh(deck); persist(); render(); focusCard(); }
  $('left').onclick = () => choose('left'); $('right').onclick = () => choose('right');
  $('advance').onclick = () => { if (!chosen()) return; state.at++; persist(); render(); focusCard(); };
  $('again').onclick = reset;
  $('retry').onclick = () => {
    const missed = state.queue.filter((_,i) => state.answers[i] === false);
    if (!missed.length) return;
    state = {...state, mode:'review', queue:shuffled(missed), at:0, answers:missed.map(() => null), left:makeSides(deck.cards.length)};
    persist(); render(); focusCard();
  };
  $('chooseSet').onclick = openPicker;
  $('closePicker').onclick = () => $('picker').close();
  $('picker').addEventListener('cancel', e => { if (!selected) e.preventDefault(); });
  $('help').onclick = () => $('guide').showModal();
  $('back').onclick = () => $('guide').close();
  $('restart').onclick = () => { $('guide').close(); $('confirm').showModal(); $('keep').focus(); };
  $('keep').onclick = () => $('confirm').close();
  $('reset').onclick = () => { $('confirm').close(); reset(); };
  document.addEventListener('keydown', e => {
    if (!selected || $('picker').open || $('guide').open || $('confirm').open || done() || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); if (!e.repeat) choose(e.key === 'ArrowLeft' ? 'left' : 'right');
  });
  const fig = $('card');
  fig.addEventListener('pointerdown', e => {
    if (!selected || $('picker').open || chosen() || !e.isPrimary || e.button !== 0) return;
    gesture = {x:e.clientX, y:e.clientY, id:e.pointerId};
    fig.setPointerCapture(e.pointerId); fig.classList.remove('return'); fig.classList.add('dragging');
  });
  fig.addEventListener('pointermove', e => {
    if (gesture?.id !== e.pointerId) return;
    const dx = e.clientX-gesture.x, dy = e.clientY-gesture.y;
    if (Math.abs(dy) > Math.abs(dx) + 12) { clearGesture(); return; }
    const drag = Math.max(-80,Math.min(80,dx*.48));
    fig.style.transform = 'translateX('+drag+'px) rotate('+(drag*.07)+'deg)';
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
  render();
  openPicker();
})();
