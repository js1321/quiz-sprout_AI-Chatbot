// All writes to a given profile's study data run through the service worker.
let pendingStudyWrite = Promise.resolve();
function updateList(key, change) {
  const write = pendingStudyWrite.then(async () => {
    const rows = (await chrome.storage.local.get(key))[key] || [];
    const updated = change(rows);
    await chrome.storage.local.set({[key]:updated});
    return updated;
  });
  pendingStudyWrite = write.catch(()=>{});
  return write;
}
function threadKey(connection) {
  return 'thread:' + JSON.stringify(connection ? [connection.endpoint,connection.model] : ['demo']);
}
async function readList(key) {
  await pendingStudyWrite;
  return (await chrome.storage.local.get(key))[key] || [];
}
function studyScope(url) {
  const path = new URL(url).pathname.replace(/\/$/,'');
  return Study.review(url) ? 'review:'+path : 'study:'+path;
}
function addTurn(key, scope, question, answer) {
  return updateList(key, rows => [...rows,{scope,question:question.slice(0,1800),answer:answer.slice(0,6500)}].slice(-24));
}
async function notebook(message) {
  const key='studyCards';
  if(message.type==='cards') return {cards:await readList(key)};
  const term=String(message.term||'').trim().slice(0,300);
  const meaning=String(message.meaning||'').trim().slice(0,1600);
  if(!term || !meaning) throw Error('Choose a term or practice explanation first.');
  const id=term.toLowerCase();
  const cards=await updateList(key, rows=>{
    const rest=rows.filter(row=>row.term.toLowerCase()!==id);
    return [{term,meaning},...rest].slice(0,60);
  });
  return {cards};
}
