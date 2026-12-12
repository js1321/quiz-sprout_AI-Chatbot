const field = id => document.getElementById(id);
const localEndpoint = 'http://localhost:11434/v1/chat/completions';
let current;
function hint() {
  field('hint').textContent = field('preset').value === 'ollama'
    ? 'Start Ollama with a downloaded model, then choose Find models. A standard local Ollama server accepts an empty API key.'
    : 'Enter a compatible HTTPS endpoint, or a loopback HTTP address for a local server.';
}
function resetList() {
  field('models').replaceChildren();
  field('available').hidden = true;
}
field('preset').onchange = () => {
  field('endpoint').value = field('preset').value === 'ollama' ? localEndpoint : '';
  field('key').value = field('model').value = '';
  field('key').placeholder = '';
  resetList();
  hint();
};
field('endpoint').oninput = () => {
  resetList();
  field('key').value = '';
  field('key').placeholder = '';
};
field('models').onchange = () => { field('model').value = field('models').value; };
function settings() {
  const url = new URL(field('endpoint').value.trim());
  const loopback = ['localhost','127.0.0.1'].includes(url.hostname);
  if (!(url.protocol === 'https:' || (loopback && url.protocol === 'http:')) || url.username || url.password || url.search || url.hash)
    throw Error('Use HTTPS, or HTTP on localhost or 127.0.0.1. Put credentials in the key field.');
  const key = field('key').value.trim() || (current?.endpoint === url.href ? current.key : '');
  return {endpoint:url.href, model:field('model').value.trim(), key};
}
async function run(discover) {
  try {
    const config = settings();
    const url = new URL(config.endpoint);
    const permission = chrome.permissions.request({origins:[url.protocol+'//'+url.hostname+'/*']});

    for (const control of document.querySelector('form').elements) control.disabled=true;
    if (!await permission) throw Error('Allow this server in Chrome to connect.');
    const headers = config.key ? {Authorization:'Bearer '+config.key} : {};
    let target = url;
    let options = {};
    if (discover) {
      if (!url.pathname.endsWith('/chat/completions')) throw Error('Enter a model ID manually for this endpoint.');
      target = new URL(url.href.replace(/chat\/completions$/, 'models'));
    } else {
      if (!config.model) throw Error('Enter a model ID.');
      options = {method:'POST',body:JSON.stringify({model:config.model,messages:[{role:'user',content:'Reply with OK.'}],stream:false})};
      headers['Content-Type']='application/json';
    }
    field('status').textContent = discover ? 'Looking for models…' : 'Testing the model. Local models may take a moment to load…';
    const response = await fetch(target,{...options,headers,redirect:'error',credentials:'omit',signal:AbortSignal.timeout(60000)});
    if (!response.ok) throw Error('Server returned HTTP '+response.status+'. '+(response.status===403 && ['localhost','127.0.0.1'].includes(url.hostname) ? 'Check server access settings. This extension origin is '+location.origin : 'Check the endpoint, model ID and credentials.'));
    const data = await response.json();
    if (discover) {
      const ids = (data.data || []).map(m=>m.id).filter(id=>typeof id==='string' && id);
      if (!ids.length) throw Error('No models were listed. Download a model in your local server, or enter a model ID manually.');
      field('models').replaceChildren(...ids.map(id=>new Option(id,id)));
      if (ids.includes(config.model)) field('models').value=config.model;
      field('available').hidden=false;
      field('model').value=field('models').value;
      field('status').textContent='Choose a model, then select Test & connect.';
    } else {
      if (!data.choices?.[0]?.message?.content?.trim()) throw Error('The test returned no chat text. Choose a chat model.');
      await chrome.storage.session.set({connection:config});
      current=config;
      field('key').value='';
      field('key').placeholder=config.key?'Saved for this session':'';
      field('status').textContent='Connected to '+config.model+'. Open the robot on Quizzability to continue your study chat.';
    }
  } catch (error) {
    field('status').textContent = error instanceof TypeError ? 'Could not reach this endpoint. Check the address and make sure your server is running.' : error.message;
  } finally {
    for (const control of document.querySelector('form').elements) control.disabled=false;
  }
}
field('discover').onclick=()=>run(true);
document.querySelector('form').onsubmit=e=>{e.preventDefault();run(false);};
field('clear').onclick=async()=>{
  await chrome.storage.session.remove('connection');
  current=null;
  field('key').value=field('key').placeholder='';
  field('status').textContent='Demo mode is active.';
};
(async()=>{
  ({connection:current}=await chrome.storage.session.get('connection'));
  field('preset').value=current && current.endpoint!==localEndpoint?'custom':'ollama';
  field('endpoint').value=current?.endpoint || localEndpoint;
  field('model').value=current?.model || '';
  field('key').placeholder=current?.key?'Saved for this session':'';
  field('status').textContent=current?'Active model: '+current.model:'Demo mode is active.';
  hint();
})();
