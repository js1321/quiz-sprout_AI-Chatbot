function setupWordCards(root,host,{send,onLookup,onSaved}) {
  const get = id => root.getElementById(id);
  const panel = root.querySelector('section');
  const hint = get('pick-hint'), popup = get('word-card');
  const definition = get('meaning'), manual = get('own-meaning'), save = get('keep-word');
  let picking = false, returnToCards = false, selected = null, timer;

  function close() {
    clearTimeout(timer);
    popup.hidden = hint.hidden = true;
    picking = false;
    selected = null;
    if (returnToCards) {
      panel.hidden = false;
      get('pick-term').focus({preventScroll:true});
      returnToCards = false;
    }
  }
  function position(range) {
    const bounds = range.getBoundingClientRect();
    popup.style.left = Math.max(4,Math.min(bounds.left,innerWidth-popup.offsetWidth-6))+'px';
    const below = bounds.bottom+7;
    popup.style.top = (below+popup.offsetHeight <= innerHeight-4 ? below : Math.max(4,bounds.top-popup.offsetHeight-7))+'px';
  }
  async function inspect(range) {
    const term = range.toString().trim();
    if (!Study.term(term)) return;
    const entry = {term,range,meaning:''};
    selected = entry;
    picking = false;
    hint.hidden = true;
    popup.hidden = false;
    get('picked').textContent = term;
    definition.textContent = 'Looking up the definition…';
    manual.value = '';
    manual.hidden = true;
    save.disabled = true;
    position(range);
    try {
      const {destination} = await send({type:'status'});
      if (selected!==entry) return;
      const {answer} = await send({type:'word',text:term,destination});
      if (typeof answer==='string' && !answer.startsWith('No dictionary entry')) entry.meaning=answer;
    } catch {
      // The learner can still create a card using their own definition.
    }
    if (selected!==entry) return;
    definition.textContent = entry.meaning || 'Add your own definition to save this word.';
    manual.hidden = Boolean(entry.meaning);
    save.disabled = !entry.meaning;
    onLookup(term,entry.meaning);
    position(range);
  }
  function selectable(range) {
    const node=range?.commonAncestorContainer;
    const element=node?.nodeType===Node.ELEMENT_NODE?node:node?.parentElement;
    return element && element.getRootNode()===document && element!==host &&
      !element.closest('input,textarea,select,[contenteditable]:not([contenteditable=false])');
  }
  function nativeSelection() {
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if (picking) return;
      const selection=window.getSelection();
      if (!selection?.rangeCount || selection.isCollapsed) return;
      const range=selection.getRangeAt(0);
      if(selectable(range) && Study.term(range.toString().trim())) inspect(range.cloneRange());
    },80);
  }
  get('pick-term').onclick=()=>{
    close();
    picking=returnToCards=true;
    panel.hidden=true;
    hint.hidden=false;
  };
  get('cancel-pick').onclick=get('dismiss-word').onclick=close;
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && (picking || selected)){close();event.preventDefault();}
  },true);
  // Outside a closed shadow root, the event path exposes only the host.
  document.addEventListener('pointerdown',event=>{
    if(!picking && selected && !event.composedPath().includes(host)) close();
  },true);
  root.addEventListener('pointerdown',event=>{
    if(!picking && selected && !event.composedPath().includes(popup)) close();
  },true);
  document.addEventListener('click',event=>{
    if(!picking || event.composedPath().includes(host)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const range=PageTutor.wordRangeAt(event.clientX,event.clientY);
    if (!range || !selectable(range)) return;
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    inspect(range);
  },true);
  document.addEventListener('pointerup',e=>{if(!picking && !e.composedPath().includes(host)) nativeSelection();},true);
  document.addEventListener('keyup',e=>{if(!picking && e.shiftKey && !e.composedPath().includes(host)) nativeSelection();},true);
  manual.oninput=()=>{save.disabled=!manual.value.trim();};
  save.onclick=async()=>{
    const entry=selected;
    const meaning=entry?.meaning || manual.value.trim();
    if(!entry || !meaning) return;
    save.disabled=true;
    try {
      const {cards}=await send({type:'saveCard',term:entry.term,meaning});
      if(selected===entry){close();onSaved(entry.term,cards);}
    } catch(error) {
      if(selected===entry){definition.textContent=error.message;save.disabled=false;}
    }
  };
}
