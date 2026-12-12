(() => {
  const review=Study.review(location.href);
  const path=location.pathname.replace(/\/$/,'');
  const quiz=/\/(?:test|quizzes\/teaser)$/.test(path);
  const results=/\/account\/quizzes\/tests$/.test(path);
  const mode=review?'Quiz review':quiz?'Quiz companion':results?'Past results':'Study guide';
  const host=document.createElement('div');
  const root=host.attachShadow({mode:'closed'});
  document.documentElement.append(host);
  root.innerHTML=`
<style>
:host{all:initial;position:fixed;right:16px;bottom:12px;z-index:2147483646;color:#251e26;font:15px/1.48 system-ui,sans-serif}*{box-sizing:border-box}button,textarea{font:inherit}button{cursor:pointer;color:#552036;border:1px solid #ddcbd0;border-radius:10px;padding:6px 10px;background:#fff}button:disabled{opacity:.55}button:hover{background:#f8e9ee}button:focus-visible,a:focus-visible,textarea:focus-visible{outline:3px solid #317258}
#bot{display:block;position:relative;margin:17px 4px 0 auto;width:68px;height:48px;border:3px solid #70213b;border-radius:15px;background:#bb2346;box-shadow:0 4px 12px #51132630}#badge{position:absolute;bottom:42px;left:50%;transform:translateX(-50%);border:1px solid #dfc2c7;border-radius:6px;padding:1px 5px;background:white;color:#a9153c;font:bold 11px/15px system-ui}#badge img{display:block;width:64px;height:17px;object-fit:contain}#visor{display:block;background:#362532;border-radius:9px;height:24px;position:relative}#visor:before{content:'';position:absolute;top:8px;left:9px;background:#c5ffe4;border-radius:4px;width:6px;height:7px;box-shadow:18px 0 #c5ffe4;animation:blink 5s infinite}@keyframes blink{96%{transform:scaleY(1)}98%{transform:scaleY(.22)}}@media(prefers-reduced-motion:reduce){#visor:before{animation:none}}
header,.tools{display:flex;align-items:center;gap:5px;flex-wrap:wrap}header{justify-content:space-between}h2{font-size:20px;margin:0}small,#activity{display:block;color:#604652;margin:6px 0;font-size:13px}#log{max-height:190px;overflow:auto}#cards p{white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0}#cards button{margin:3px}#play:focus{outline:2px solid #317258}#log p,#play{white-space:pre-wrap;overflow-wrap:anywhere;background:#f8f0f2;border-radius:10px;padding:9px;margin:7px 0}#preview{max-width:100%;max-height:135px;display:block}textarea{width:100%;padding:9px;margin:8px 0;border-radius:9px;border:1px solid #b69aa4}a{color:#8e163b}#send{background:#9d183c;color:#fff}#cropper{position:fixed;inset:0;background:#333 center/100% 100% no-repeat;cursor:crosshair;touch-action:none;user-select:none}#rect{position:absolute;border:2px solid #f24c75;background:#ffeff133;pointer-events:none}#hint{position:absolute;top:6px;left:8px;color:white;background:#30202c;padding:5px} [hidden]{display:none!important}
/* Loose-leaf cover, protruding index tabs and a ruled paper insert. */
section{background:transparent;border:0;border-radius:0;box-shadow:none;padding:0;overflow:visible;width:min(388px,calc(100vw - 32px));max-height:none;display:grid;grid-template-columns:30px minmax(0,1fr);align-items:start}
#tabs{display:flex;flex-direction:column;align-items:flex-end;gap:3px;margin-top:7px;max-height:calc(100dvh - 108px);overflow-y:auto;scrollbar-width:none}
#tabs button{flex:none;writing-mode:vertical-rl;text-orientation:mixed;white-space:nowrap;background:#f8f0f2;color:#552036;width:27px;border:1px solid #d8c4ca;border-right:0;border-radius:7px 0 0 7px;padding:7px 1px;font:600 11.5px/12px system-ui}
#tabs button span{display:block}#tabs button[aria-selected=true]{width:30px;background:#9d183c;color:white;border-color:#70213b}#tabs button:focus-visible{outline-offset:-3px}
#bot,section{cursor:grab;user-select:none}#bot,header{touch-action:none}#bot:active,section:active{cursor:grabbing}section textarea{cursor:text;user-select:text}#badge img{pointer-events:none}
#sheet{position:relative;isolation:isolate;min-width:0;min-height:min(290px,calc(100dvh - 110px));max-height:calc(100dvh - 100px);overflow:auto;overscroll-behavior:contain;background:#fffdfc;border:1px solid #d8c4ca;border-radius:3px 15px 12px 3px;padding:15px 15px 18px 19px;box-shadow:2px 3px 0 -1px #eadde1,0 8px 40px #35111f28}
#sheet:before{content:"";position:absolute;top:0;bottom:0;left:5px;width:1px;background:#e4d3d9}#sheet h2{font:600 21px/1.2 Georgia,serif}#sheet h3{font:600 18px/1.3 Georgia,serif;margin:10px 0}
[role=tabpanel]{transform-origin:left center;animation:leaf-in .24s ease-out}@keyframes leaf-in{from{transform:perspective(650px) rotateY(-9deg);opacity:.5}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:reduce){[role=tabpanel]{animation:none}#tabs button{transition:none}}
#cards,#play:not([hidden]){background:#f8f0f2;border:1px solid #ddcbd0;border-radius:5px;padding:12px}#play button{margin:3px 2px}#log:empty,#notice:empty{display:none}#notice{color:#7b2140}#reading-page a{display:block;margin:6px 0}
#idle-note{position:fixed;width:min(249px,calc(100vw - 36px));border:1px solid #d8c4ca;border-radius:13px 13px 3px 13px;box-shadow:0 4px 16px #43311f20;background:#fffdfc;padding:10px 28px 10px 12px;font:14px/1.4 system-ui;color:#552036}#idle-note p{margin:0 0 5px}#idle-note a{font-size:12px}#dismiss-tip{position:absolute;top:3px;right:3px;border:0;background:transparent;padding:3px 7px}
@media(max-height:350px){#tabs{margin-top:0;gap:2px}#tabs button{padding:5px 2px}}
#cards details{padding:5px 0;border-bottom:1px solid #ddcbd0;overflow-wrap:anywhere}#cards summary{cursor:pointer;color:#552036}#pick-term{margin:0 0 9px;background:#9d183c;color:white}#pick-hint,#word-card{position:fixed;z-index:2;background:#fffdfc;border:1px solid #d8c4ca;border-radius:12px;padding:10px;box-shadow:0 5px 20px #35111f30}#pick-hint{top:8px;left:50%;transform:translateX(-50%);width:max-content;max-width:94vw}#word-card{width:min(268px,91vw);max-height:45vh;overflow:auto;color:#552036}#word-card strong{display:block;overflow-wrap:anywhere}#word-card p{margin:5px 0}#word-card textarea{margin:4px 0}#word-card button{margin:3px 3px 0 0}
</style>
<section hidden aria-label="Quiz Sprout">
<div id="tabs" role="tablist" aria-label="Notebook pages" aria-orientation="vertical">
<button role="tab" id="tab-chat" aria-selected="true" aria-controls="chat-page" aria-label="Quizzability · Study chat"><span>Quizzability</span><span>Study chat</span></button>
<button role="tab" id="tab-cards" tabindex="-1" aria-selected="false" aria-controls="cards-page" aria-label="My flashcards"><span>My</span><span>flashcards</span></button>
<button role="tab" id="tab-reading" tabindex="-1" aria-selected="false" aria-controls="reading-page" aria-label="Further reading"><span>Further</span><span>reading</span></button></div>
<div id="sheet"><header><h2 title="Drag to move Quiz Sprout">Quiz Sprout</h2><button id="connect">Connect AI</button></header><small id="mode"></small><p id="notice" role="status"></p>
<div role="tabpanel" id="chat-page" aria-labelledby="tab-chat"><h3>Quizzability · Study chat</h3><p id="activity"></p><div id="log" role="log" aria-live="polite"></div><div id="dictionary"></div>
<div class="tools"><button id="explain">Explain this question</button><button id="capture">Capture &amp; explain</button></div>
<div id="attachment" hidden><img id="preview" alt="Screenshot ready to send"><button id="remove">Remove screenshot</button><a id="save" download="quiz-region.jpg">Save screenshot</a></div>
<form><textarea maxlength="1800" aria-label="Follow-up question" placeholder="Ask a follow-up or ask about your screenshot"></textarea><button id="send">Send</button></form>
<h3>Practice</h3><div class="tools"><button id="practice">Try a new example</button><button id="game">Play SDG Challenge</button></div><div id="play" hidden></div><button id="summary">Summarize results</button></div>
<div role="tabpanel" id="cards-page" aria-labelledby="tab-cards" hidden><h3>My flashcards</h3><button id="pick-term">Highlight a word</button><div id="cards"></div></div>
<div role="tabpanel" id="reading-page" aria-labelledby="tab-reading" hidden><h3>Further reading</h3><a id="goal" target="_blank" rel="noreferrer">United Nations · Sustainable Development Goals</a><a href="https://www.iea.org/topics/saving-energy" target="_blank" rel="noreferrer">IEA · Energy-saving guide</a></div></div></section>
<div id="pick-hint" hidden lang="en">Click a word on the page. <button id="cancel-pick">Cancel</button></div>
<div id="word-card" hidden lang="en" role="region" aria-label="Selected word"><strong id="picked"></strong><p id="meaning" role="status"></p><textarea hidden id="own-meaning" aria-label="Your English definition" placeholder="Write an English definition" maxlength="1600"></textarea><button id="keep-word">Save flashcard</button><button id="dismiss-word">Close</button></div>
<aside id="idle-note" lang="en" aria-label="SDG field note" hidden><button id="dismiss-tip" aria-label="Dismiss field note">×</button><p></p><a target="_blank" rel="noreferrer"></a></aside>
<button id="bot" title="Click to chat · Drag to move" aria-label="Open or close Quiz Sprout"><span id="badge">Quizzability</span><span id="visor"></span></button><div hidden id="cropper"><span id="hint">Drag to select an area. Double-click for the full view. Press Esc to cancel.</span><div id="rect" hidden></div></div>`;
  const $=s=>root.querySelector(s), panel=$('section'), log=$('#log');
  panel.lang='en';
  enableDragging(host,root);
  setupFieldNotes(root,panel);
  const tip=document.createElement('div');
  tip.hidden=true;
  tip.lang='en';
  tip.setAttribute('role','tooltip');
  tip.style.cssText='position:fixed;pointer-events:none;max-width:min(300px,80vw);padding:9px 13px;border:1px solid #dec5cb;border-radius:10px;background:#fffdfc;color:#321e26;box-shadow:0 4px 16px #35111f28;font:15px/1.45 system-ui';
  root.append(tip);
  const brand=[...document.images].find(img=>/quizzes for sustainability|quizzability|logo/i.test([img.alt,img.currentSrc].join(' ')) && img.currentSrc && new URL(img.currentSrc,location.href).origin===location.origin);
  if(brand){const img=new Image();img.alt='Quizzability';img.onload=()=>$('#badge').replaceChildren(img);img.src=brand.currentSrc;}
  const goal=document.body.innerText.match(/\bSDG\s+(1[0-7]|[1-9])\b/i);
  $('#goal').href='https://sdgs.un.org/goals'+(goal?'/goal'+goal[1]:'');
  if(goal)$('#goal').textContent+=' '+goal[1];
  if(!review){
    $('#explain').hidden=!quiz;
    $('#explain').textContent='Explain the wording';
    $('#summary').textContent='Review past results';
    $('textarea').placeholder='Ask about a term or try a practice question';
  }
  let destination='', selectedCard='', attached='',ticket=0, practiceIndex=0;
  function report(who,text){if(who==='Notice'||who==='Connection'||who==='Screenshot'){$('#notice').textContent=text;return;}const p=document.createElement('p'),b=document.createElement('b');b.textContent=who+' · ';p.append(b,document.createTextNode(text));log.append(p);log.scrollTop=log.scrollHeight;}
  async function send(m){const result=await chrome.runtime.sendMessage(m);if(!result||result.error)throw Error(result?.error||'Refresh this page to load Quiz Sprout.');return result;}
  function action(label, handler){
    const b=document.createElement('button');b.type='button';b.textContent=label;
    b.onclick=()=>Promise.resolve().then(handler).catch(e=>report('Notice',e.message));return b;
  }
  function line(text){const p=document.createElement('p');p.textContent=text;return p;}
  const tabs=[...root.querySelectorAll('[role=tab]')];
  let cardsLoaded=false, cardsRevision=0;
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area!=='local' || !changes.studyCards)return;
    cardsRevision++;
    cardsLoaded=false;
    if(!$('#cards-page').hidden){
      renderCards(changes.studyCards.newValue || []);
      cardsLoaded=true;
    }
  });
  function turnPage(name){
    for(const tab of tabs){
      const selected=tab.id==='tab-'+name;
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex=selected?0:-1;
      $('#'+tab.getAttribute('aria-controls')).hidden=!selected;
    }
    $('#sheet').scrollTop=0;
    if(name==='cards' && !cardsLoaded){
      cardsLoaded=true;
      openCards().catch(e=>{cardsLoaded=false;report('Notice',e.message);});
    }
  }
  tabs.forEach((tab,index)=>{
    tab.onclick=()=>turnPage(tab.id.slice(4));
    tab.onkeydown=e=>{
      const next={ArrowDown:(index+1)%tabs.length,ArrowUp:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
      if(next===undefined)return;
      e.preventDefault();tabs[next].click();tabs[next].focus();
    };
  });
  function saveButton(term,meaning){
    const b=action('Save flashcard',async()=>{
      await send({type:'saveCard',term,meaning});
      b.textContent='Saved to My flashcards';b.disabled=true;
      cardsLoaded=false;
    });
    return b;
  }
  async function openCards(){
    const revision=cardsRevision;
    const {cards}=await send({type:'cards'});
    if(revision===cardsRevision)renderCards(cards);
  }
  function renderCards(cards){
    const area=$('#cards');area.replaceChildren();
    if(!cards.length){area.append(line('Choose Highlight a word, then click a word on the page to make your first card.'));return;}
    area.append(line('Saved cards · '+cards.length));
    for(const card of cards){
      const row=document.createElement('details'), label=document.createElement('summary');
      label.textContent=card.term;
      row.append(label,line(card.meaning));area.append(row);
    }
    const practice=document.createElement('div');
    let queue=[...cards], reviewed=0;
    function draw(){
      practice.replaceChildren();
      if(!queue.length){
        practice.append(line('Review complete · '+reviewed+' cards recalled.'),action('Review again',()=>{queue=[...cards];reviewed=0;draw();}));
        return;
      }
      const card=queue[0];
      practice.append(line(queue.length+' left · '+card.term),action('Reveal answer',()=>{
        practice.lastChild.remove();practice.append(line(card.meaning),
          action('Study again',()=>{queue.push(queue.shift());draw();}),
          action('Got it',()=>{queue.shift();reviewed++;draw();}));
      }));
    }
    practice.append(action('Review cards',draw));
    area.append(practice);
  }
  let historyLoad;
  async function sync(){
    const {destination:d}=await send({type:'status'});
    if(destination!==d){
      destination=d;
      log.replaceChildren();
      historyLoad=send({type:'thread'}).then(({turns,destination:source})=>{
        if(source!==destination)return;
        for(const t of turns){report('You',t.question);report('Quiz Sprout',t.answer);}
      });
    }
    $('#mode').textContent=mode+' | '+d;
    await historyLoad;
  }
  function show(){panel.hidden=false;sync().catch(e=>report('Connection',e.message));}
  $('#bot').onclick=()=>panel.hidden?show():panel.hidden=true;
  chrome.runtime.onMessage.addListener(m=>{if(m.type==='opened')show();});
  $('#connect').onclick=()=>send({type:'settings'}).catch(e=>report('Connection',e.message));
  function resultButtons(){return [...document.querySelectorAll('.accordion-button, [data-bs-toggle="collapse"], [data-toggle="collapse"]')].filter(b=>b.textContent.trim()&&!b.closest('nav,header,footer,aside') && !/navigation/i.test(b.getAttribute('aria-label')||''));}
  function cardText(b){const target=b.getAttribute('aria-controls')||(b.getAttribute('data-bs-target')||b.getAttribute('href')||'').split('#')[1];const content=target&&document.getElementById(target);return [b.innerText,content?.innerText||''].join('\n').trim().slice(0,1600);}
  function context(all=false){
    const cards=resultButtons();
    const score=document.body.innerText.match(/You got \d+ right answers out of \d+ questions!?/i)?.[0]||'';
    const open=cards.filter(b=>b.getAttribute('aria-expanded')==='true');
    return [goal?.[0],score,all?cards.map(b=>b.getAttribute('aria-expanded')==='true'?cardText(b):b.innerText).join('\n'):(open.map(cardText).join('\n')||selectedCard)].filter(Boolean).join('\n').slice(0,5200);
  }
  $('#activity').textContent=review?'Open a question to review your answer, or highlight a term to explore it.':'Highlight a word or short phrase for a plain-English definition.';
  if(!review && !quiz){
    $('#activity').textContent=results?'Choose See more beside a completed quiz to open explanations, practice and SDG challenges.':'Choose a quiz for question guidance, or open a past result to review answers and play an SDG challenge.';
    const nav=document.createElement('nav');
    nav.className='tools';
    for(const [label,destination] of [['Browse quizzes','/en/account/quizzes']]){
      if(path===destination)continue;
      const link=document.createElement('a');
      link.href=destination;link.textContent=label;link.style.marginRight='8px';
      nav.append(link);
    }
    $('#activity').after(nav);
  }
  function dictionary(word) {
    send({type:'remember',word}).catch(()=>{});
    const link = document.createElement('a');
    link.textContent = 'Cambridge Dictionary';
    link.href = 'https://dictionary.cambridge.org/search/english/direct/?q=' + encodeURIComponent(word);
    link.target = '_blank';
    link.rel = 'noreferrer';
    const tools = $('#dictionary');
    tools.replaceChildren(link);
    if (review) {
      const button = document.createElement('button');
      button.textContent = 'Explain in context';
      button.onclick = () => ask('explain', 'How does the term "' + word + '" relate to the current question?');
      tools.append(' ', button);
    }
  }
  async function ask(type,text,includeImage=false,keep=true){
    const id=++ticket;
    if(type!=='game' && type!=='practice' && keep)turnPage('chat');
    $('#notice').textContent='';
    try{
      await sync();if(id!==ticket)return;
      const current=quiz?PageTutor.question():null;
      const ctx=type==='word'?'':review?context(type==='summary'):[goal?.[0]||path.match(/sdg\d+/i)?.[0],current?.progress,current?.stem].filter(Boolean).join(' · ');
      $('#mode').textContent=destination+' · Thinking…';
      const image=includeImage?attached:'';
      const result=await send({type,text,context:ctx,destination,image,keep,sequence:practiceIndex});
      if(id!==ticket)return;
      if(result.rounds){if(type==='practice')practiceIndex++;play(result.rounds,type==='practice');return;}
      report(type==='word'?text:'Quiz Sprout',result.answer);


      if(image && destination!=='Demo mode')attachment('');
    }catch(e){if(id===ticket)report('Notice',e.message);}
    finally{if(id===ticket)sync().catch(()=>{});}
  }
  setupWordCards(root,host,{
    send,
    onLookup(word,meaning){
      dictionary(word);
      if(meaning)report(word,meaning);
    },
    onSaved(term,cards){
      cardsLoaded=true;
      panel.hidden=false;
      turnPage('cards');
      renderCards(cards);
      $('#notice').textContent='Saved to My flashcards: '+term;
    }
  });
  const glossary=new Map();
  let hoverTimer,hoverRequest=0;
  function hideTip(){clearTimeout(hoverTimer);hoverRequest++;tip.hidden=true;}
  function scheduleLookup(event){
    hideTip();
    if(!$('#pick-hint').hidden||!$('#word-card').hidden||event.pointerType==='touch'||event.buttons||event.composedPath().includes(host)||window.getSelection()?.toString().trim())return;
    const {clientX:x,clientY:y}=event;
    const request=hoverRequest;
    hoverTimer=setTimeout(async()=>{
      const word=PageTutor.wordAt(x,y);
      if(!Study.term(word))return;
      try{
        const local=Object.hasOwn(Study.words,word.toLowerCase()) && Study.words[word.toLowerCase()];
        let answer=local || glossary.get(word.toLowerCase());
        if(!answer){
          const status=await send({type:'status'});
          if(request!==hoverRequest)return;
          answer=(await send({type:'word',text:word,destination:status.destination})).answer;
          if(answer && !answer.startsWith('No dictionary entry'))glossary.set(word.toLowerCase(),answer);
        }
        if(request!==hoverRequest)return;
        tip.textContent=word+' · '+answer;tip.hidden=false;
        send({type:'remember',word}).catch(()=>{});
        tip.style.left=Math.max(4,Math.min(x+10,innerWidth-tip.offsetWidth-6))+'px';
        tip.style.top=(y+tip.offsetHeight+26<innerHeight?y+18:Math.max(4,y-tip.offsetHeight-10))+'px';
      }catch{hideTip();}
    },650);
  }
  document.addEventListener('pointermove',scheduleLookup,{passive:true,capture:true});
  document.addEventListener('pointerup',scheduleLookup,{passive:true,capture:true});
  document.addEventListener('scroll',hideTip,true);
  document.documentElement.addEventListener('pointerleave',hideTip);
  let currentStep='',stepTimer;
  if(quiz && !review){
    function follow(){
      const current=PageTutor.question();
      if(!current){currentStep='';return;}
      const key=current.progress+' '+current.stem;
      if(key===currentStep)return;
      currentStep=key;
      $('#activity').textContent=current.progress+' · '+current.stem;
      panel.hidden=false;
      ask('stem',current.stem,false,false);
    }
    const observer=new MutationObserver(()=>{clearTimeout(stepTimer);stepTimer=setTimeout(follow,180);});
    observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','hidden','style']});
    follow();
  }
  if(review){
    panel.hidden=false;sync().catch(()=>{});
    send({type:'recall'}).then(({terms})=>{
      if(terms?.length)report('Recently explored in this tab',terms.join(', '));
    }).catch(()=>{});
    document.addEventListener('click',e=>{
      const button=e.target.closest?.('button,[data-bs-toggle],[data-toggle]');
      if(!button||!resultButtons().includes(button))return;
      setTimeout(()=>{if(button.getAttribute('aria-expanded')!=='true'||Study.term(window.getSelection()?.toString().trim()))return;selectedCard=cardText(button);$('#activity').textContent='Reviewing: '+button.innerText;panel.hidden=false;ask('explain','Explain the question I just opened using the visible feedback.');},400);
    });
  }
  $('#explain').onclick=()=>{
    if(review)return ask('explain','Explain the question I have open.');
    const current=PageTutor.question();
    if(current)return ask('stem',current.stem);
    report('Quiz Sprout','Open the quiz to see guidance on the current question.');
  };
  $('#summary').onclick=()=>review?ask('summary','Summarize this quiz review.'):window.open('/en/account/quizzes/tests','_blank','noopener');
  $('#practice').onclick=()=>ask('practice','Give me a practice question that uses this idea in a new situation.');
  $('#game').onclick=()=>ask('game','Create a three-round SDG challenge.');
  $('form').onsubmit=e=>{
    e.preventDefault();
    const field=$('textarea'),q=field.value.trim()||(attached?'Explain the selected screenshot.':'');
    if(!q)return;
    report('You',q);field.value='';
    if(review)return ask('explain',q,true);
    if(attached)return ask('image',q,true);
    ask('studyChat',q);
  };
  function play(rounds,practice){
    const area=$('#play');area.hidden=false;area.tabIndex=-1;if(!$('#chat-page').hidden)area.focus();
    let index=0,score=0;
    function round(){
      const r=rounds[index];
      area.replaceChildren(line(practice?'Practice · Apply the idea':'SDG Challenge · '+(index+1)+' / '+rounds.length),line(r.q));
      r.choices.forEach((c,i)=>area.append(action(c,()=>{
        area.querySelectorAll('button').forEach(b=>b.disabled=true);
        if(i===r.correct)score++;
        area.append(line((i===r.correct?'Correct! ':'Best choice: '+r.choices[r.correct]+'. ')+r.why),
          saveButton(r.q,r.choices[r.correct]+'. '+r.why));
        if(practice){
          area.append(action('Ask about this example',()=>ask('studyChat','Explain this practice example in more detail: '+r.q+' The feedback says: '+r.why)),
            action('Another example',()=>ask('practice','Give me a different practice scenario. The last one was: '+r.q)));
        } else {
          area.append(action(index+1===rounds.length?'See score':'Next round',()=>{
            index++;
            if(index<rounds.length)round();else area.replaceChildren(line('Challenge complete · '+score+' / '+rounds.length+' points'));
          }));
        }
      })));
    }
    round();
  }
  function attachment(url){attached=url;$('#attachment').hidden=!url;$('#preview').src=url||'';$('#save').href=url||'#';}
  $('#remove').onclick=()=>attachment('');
  const crop=$('#cropper'),rect=$('#rect');let frozen,start,visibleWords=[];
  function endCrop(){crop.hidden=true;crop.style.backgroundImage='';rect.hidden=true;start=null;frozen=null;panel.hidden=false;$('#bot').hidden=false;}
  $('#capture').onclick=async()=>{
    hideTip();
    panel.hidden=true;$('#bot').hidden=true;
    try{
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      visibleWords=PageTutor.visibleText();
      $('#hint').textContent='Drag to capture and explain. Double-click for the whole view. Esc cancels.';
      const {image}=await send({type:'capture'});frozen=new Image();frozen.src=image;await frozen.decode();crop.style.backgroundImage='url('+image+')';crop.hidden=false;
    }catch(e){endCrop();report('Screenshot',e.message);}
  };
  function cropImage(x,y,w,h){
    const sx=frozen.width/crop.clientWidth,sy=frozen.height/crop.clientHeight;
    const scale=Math.min(1,1200/Math.max(w*sx,h*sy));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(w*sx*scale));canvas.height=Math.max(1,Math.round(h*sy*scale));
    canvas.getContext('2d').drawImage(frozen,x*sx,y*sy,w*sx,h*sy,0,0,canvas.width,canvas.height);
    const excerpt=visibleWords.filter(({r})=>r.left<x+w && r.right>x && r.top<y+h && r.bottom>y).map(e=>e.text).join(' ').slice(0,1600);
    visibleWords=[];
    attachment(canvas.toDataURL('image/jpeg',.82));endCrop();
    ask('image',excerpt,true);
  }
  crop.onpointerdown=e=>{start=[e.clientX,e.clientY];crop.setPointerCapture(e.pointerId);};
  crop.onpointermove=e=>{if(!start)return;rect.hidden=false;Object.assign(rect.style,{left:Math.min(start[0],e.clientX)+'px',top:Math.min(start[1],e.clientY)+'px',width:Math.abs(start[0]-e.clientX)+'px',height:Math.abs(start[1]-e.clientY)+'px'});};
  crop.onpointerup=e=>{if(!start)return;const [x,y]=start;start=null;rect.hidden=true;const w=Math.abs(x-e.clientX),h=Math.abs(y-e.clientY);if(w>=5&&h>=5)cropImage(Math.min(x,e.clientX),Math.min(y,e.clientY),w,h);};
  crop.ondblclick=()=>{if(frozen)cropImage(0,0,crop.clientWidth,crop.clientHeight);};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!crop.hidden){endCrop();e.preventDefault();}},true);
})();
