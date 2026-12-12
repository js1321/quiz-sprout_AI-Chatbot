function setupFieldNotes(root, panel) {
  const notes = [
    [6, 'A place to wash your hands with soap and water is one of the things Goal 6 measures.'],
    [7, 'Goal 7 tracks access to clean cooking fuels as well as electricity.'],
    [12, 'Goal 12 asks shops and consumers to halve food waste per person by 2030.'],
    [15, 'Freshwater habitats are part of Goal 15, even though its name is Life on Land.'],
    [6, 'Goal 6 includes safely reusing water after it has been treated.'],
    [12, 'Goal 12 tracks losses along the food supply chain as well as food thrown away at home.']
  ];
  const bubble = root.querySelector('#idle-note');
  const bot = root.querySelector('#bot');
  const source = bubble.querySelector('a');
  let next = Math.floor(Math.random() * notes.length);
  let timer, lastShown = 0;
  function resting() {
    return panel.hidden && !bot.hidden && !document.hidden;
  }
  function schedule() {
    clearTimeout(timer);
    bubble.hidden = true;
    if (resting()) timer = setTimeout(showNote, Math.max(20000, lastShown + 120000 - Date.now()));
  }
  function showNote() {
    if (!resting()) return;
    const [goal, sentence] = notes[next];
    next = (next + 1) % notes.length;
    bubble.querySelector('p').textContent = sentence;
    source.textContent = 'UN · Goal ' + goal;
    source.href = 'https://sdgs.un.org/goals/goal' + goal;
    lastShown = Date.now();
    bubble.hidden = false;
    const anchor = bot.getBoundingClientRect();
    const above = anchor.top - bubble.offsetHeight - 24;
    bubble.style.left = Math.max(4, Math.min(anchor.right - bubble.offsetWidth, innerWidth - bubble.offsetWidth - 4)) + 'px';
    bubble.style.top = Math.max(4, above >= 4 ? above : Math.min(anchor.bottom + 8, innerHeight - bubble.offsetHeight - 4)) + 'px';
    timer = setTimeout(() => {
      if (!bubble.matches(':hover, :focus-within')) schedule();
    }, 16000);
  }
  function onActivity(event) {
    if (bubble.hidden || !event.composedPath().includes(bubble)) schedule();
  }
  root.querySelector('#dismiss-tip').onclick = () => { bot.focus(); schedule(); };
  bubble.addEventListener('pointerleave', schedule);
  bubble.addEventListener('focusout', event => { if (!bubble.contains(event.relatedTarget)) schedule(); });
  for (const type of ['pointermove', 'pointerdown', 'keydown', 'scroll']) {
    document.addEventListener(type, onActivity, {passive:true, capture:true});
  }
  document.addEventListener('visibilitychange', schedule);
  const observer = new MutationObserver(schedule);
  for (const el of [panel,bot]) observer.observe(el, {attributes:true, attributeFilter:['hidden']});
  schedule();
}
