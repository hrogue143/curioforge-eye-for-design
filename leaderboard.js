'use strict';

window.createEyeLeaderboard = function (groups, difficulties) {
  const $ = id => document.getElementById(id);
  const prefix = 'curioforge.eye-for-design.scores.v1.';
  const sessionScores = new Map();
  let canSave = true;
  try {
    localStorage.setItem(prefix + 'check', '1');
    localStorage.removeItem(prefix + 'check');
  } catch { canSave = false; }

  for (const group of groups) $('boardSet').add(new Option(group.name, group.id));
  for (const [id, level] of Object.entries(difficulties)) {
    if (id !== 'untimed') $('boardDifficulty').add(new Option(level.name, id));
  }

  function allScores() {
    const entries = new Map(sessionScores);
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(prefix)) continue;
        let item;
        try { item = JSON.parse(localStorage.getItem(key)); } catch { continue; }
        if (!item || typeof item.nickname !== 'string' || key !== prefix + item.id ||
            !Number.isInteger(item.score) || item.score < 0 || item.score > 100 ||
            !Number.isInteger(item.tenths) || item.tenths < 0) continue;
        entries.set(item.id, item);
      }
    } catch { canSave = false; }
    return entries;
  }

  function timeText(tenths) {
    const seconds = Math.floor(tenths / 10);
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') + '.' + tenths % 10;
  }

  function render() {
    const set = $('boardSet'), difficulty = $('boardDifficulty');
    const entries = [...allScores().values()].filter(e => e.set === set.value && e.difficulty === difficulty.value);
    entries.sort((a, b) => b.score - a.score || a.tenths - b.tenths || a.nickname.localeCompare(b.nickname));
    $('boardNote').textContent = (canSave ? 'Scores on this browser.' : 'Scores in this session. Browser storage is unavailable.') +
      ' Most correct answers wins. Faster answering time breaks a tie.';
    $('boardCaption').textContent = set.selectedOptions[0].text + ' · ' + difficulty.selectedOptions[0].text;
    $('boardEmpty').hidden = entries.length > 0;
    $('boardEmpty').textContent = 'No scores yet. Finish all ten levels and add your nickname to take the first spot.';
    $('boardScroll').hidden = entries.length === 0;
    const body = $('boardRows');
    body.replaceChildren();
    let rank = 0;
    entries.forEach((entry, index) => {
      const previous = entries[index - 1];
      if (!previous || previous.score !== entry.score || previous.tenths !== entry.tenths) rank = index + 1;
      const row = body.insertRow();
      for (const value of [rank, entry.nickname, entry.score + '/100', timeText(entry.tenths)]) {
        row.insertCell().textContent = value;
      }
    });
  }

  function open(set, difficulty) {
    $('boardSet').value = set;
    $('boardDifficulty').value = difficulty === 'untimed' ? 'easy' : difficulty;
    render();
    $('leaderboard').showModal();
  }

  function record(run, nickname) {
    const saved = allScores().get(run.id);
    if (saved) return saved;
    const entry = { ...run, nickname };
    sessionScores.set(run.id, entry);
    try { localStorage.setItem(prefix + run.id, JSON.stringify(entry)); }
    catch { canSave = false; }
    return entry;
  }

  $('boardSet').onchange = $('boardDifficulty').onchange = render;
  window.addEventListener('storage', event => {
    if ($('leaderboard').open && (!event.key || event.key.startsWith(prefix))) render();
  });
  return {
    open, record, timeText,
    entry: id => allScores().get(id),
    location: () => canSave ? 'this browser’s leaderboard' : 'the leaderboard for this session'
  };
};
