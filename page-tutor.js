const PageTutor = {
  wordAt(x,y) { return this.wordRangeAt(x,y)?.toString(); },
  wordRangeAt(x,y) {
    const caret = document.caretRangeFromPoint(x,y);
    const node = caret?.startContainer;
    if (node?.nodeType !== Node.TEXT_NODE || node.parentElement.closest('input,textarea,[contenteditable=true],script,style')) return;
    for (const match of node.data.matchAll(/[\p{L}]+(?:['’-][\p{L}]+)*/gu)) {
      if(caret.startOffset < match.index || caret.startOffset > match.index+match[0].length) continue;
      const range=document.createRange();
      range.setStart(node,match.index);
      range.setEnd(node,match.index+match[0].length);
      if([...range.getClientRects()].some(r=>x>=r.left && x<=r.right && y>=r.top && y<=r.bottom)) return range;
    }
  },
  question() {
    const lines=document.body.innerText.split(/\n+/).map(s=>s.trim()).filter(Boolean);
    for(let i=0;i<lines.length-1;i++){
      const match=lines[i].match(/^Question\s*(\d+)\s*(?:\/|of)\s*(\d+)\s*$/i);
      if(match)return {progress:'Question '+match[1]+' of '+match[2],stem:lines[i+1].slice(0,650)};
    }
  },
  visibleText() {
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    const entries=[];
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(!node.data.trim() || node.parentElement.closest('style,script,textarea,input,[hidden]'))continue;
      const range=document.createRange();range.selectNodeContents(node);
      const r=range.getBoundingClientRect();
      if(!r.width||!r.height||r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)continue;
      const el=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,(r.left+r.right)/2)),Math.min(innerHeight-1,Math.max(0,(r.top+r.bottom)/2)));
      if(el && node.parentElement.contains(el))entries.push({r,text:node.data.trim()});
    }
    return entries;
  }
};
