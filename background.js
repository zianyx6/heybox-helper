'use strict';
importScripts('preferences.js');
const local = chrome.storage.local;
const names = new Set(['user_pkey', 'user_heybox_id', 'x_xhh_tokenid']);
const permission = {permissions:['cookies']};

// The toolbar and the website share one panel. Leave open readers and drafts intact.
async function showSettings(source) {
  const tabs=await chrome.tabs.query({windowId:source.windowId,
    url:['https://www.xiaoheihe.cn/*','https://xiaoheihe.cn/*']});
  const tab=tabs.filter(t=>!t.discarded).sort((a,b)=>
    Number(b.active)-Number(a.active)||(b.lastAccessed||0)-(a.lastAccessed||0))[0];
  if(tab){
    const reply=await chrome.tabs.sendMessage(tab.id,{type:'hbh:open-settings'},{frameId:0}).catch(()=>null);
    if(reply?.ok){
      if(!tab.active)await chrome.tabs.update(tab.id,{active:true});
      return;
    }
  }
  await chrome.tabs.create({windowId:source.windowId,url:'https://www.xiaoheihe.cn/app/bbs/home?hbh_settings=1'});
}
chrome.action.onClicked.addListener(showSettings);

// Serialize changes from every tab. A failed write must not poison the queue.
let queue = Promise.resolve();
function enqueue(work) {
  const result = queue.then(work);
  queue = result.catch(()=>{});
  return result;
}
async function change(key,value) {
  const patch = {};
  prefs.assign(patch,key,value);
  const group=key.split('.')[0];
  if(key.includes('.') || (key==='backgroundImage' && value)){
    const {appearance,reading}=await local.get(['appearance','reading']);
    if(group==='reading')patch.reading={...reading,...patch.reading};
    else {
      patch.appearance={...appearance,...patch.appearance};
      if(['appearance.preset','appearance.accent','appearance.pageColor','backgroundImage'].includes(key))patch.appearance.enabled=true;
      if(key==='backgroundImage'&&patch.appearance.backgroundOpacity===0)patch.appearance.backgroundOpacity=.35;
    }
  }
  await local.set(patch);
  return {ok:true};
}
function attributes(cookie) {
  // Explicit allowlist. Do not store Cookie values or URL paths.
  return {name:cookie.name,domain:cookie.domain,session:cookie.session,
    expires:cookie.expirationDate||null,httpOnly:cookie.httpOnly,
    secure:cookie.secure,sameSite:cookie.sameSite};
}
function record({cookie,removed,cause}) {
  if(!names.has(cookie.name)||!/^\.?(?:www\.)?xiaoheihe\.cn$/i.test(cookie.domain))return;
  const event={time:new Date().toISOString(),removed,cause,...attributes(cookie)};
  enqueue(async()=>{
    const {diagnosticsEnabled,events=[]}=await local.get(['diagnosticsEnabled','events']);
    if(diagnosticsEnabled===true)await local.set({events:[...events,event].slice(-200)});
  });
}
function listen(){
  const changes=chrome.cookies?.onChanged;
  if(changes&&!changes.hasListener(record))changes.addListener(record);
}
listen();
chrome.permissions.onAdded.addListener(({permissions})=>{
  if(permissions?.includes('cookies'))listen();
});
chrome.permissions.onRemoved.addListener(({permissions})=>{
  if(permissions?.includes('cookies'))enqueue(()=>local.remove(['diagnosticsEnabled','events']));
});
chrome.runtime.onInstalled.addListener(()=>enqueue(async()=>{
  if((await local.get('diagnosticsEnabled')).diagnosticsEnabled!==true){
    await local.remove('events');
    if(await chrome.permissions.contains(permission))await chrome.permissions.remove(permission);
  }
}));
async function diagnostics(action){
  if(action==='clear'){await local.remove('events');return {ok:true};}
  if(action==='disable'){
    await local.remove(['diagnosticsEnabled','events']);
    await chrome.permissions.remove(permission);
    return {ok:true};
  }
  if(!await chrome.permissions.contains(permission))return {ok:true,enabled:false};
  if(action==='enable'){
    listen();
    await local.set({diagnosticsEnabled:true});
  }
  const {diagnosticsEnabled,events=[]}=await local.get(['diagnosticsEnabled','events']);
  if(diagnosticsEnabled!==true)return {ok:true,enabled:false};
  const cookies=(await chrome.cookies.getAll({domain:'xiaoheihe.cn'})).filter(c=>names.has(c.name)).map(attributes);
  return {ok:true,enabled:true,report:{
    version:chrome.runtime.getManifest().version,generatedAt:new Date().toISOString(),
    notice:'仅包含登录标记的属性和变更记录，不能判断服务器端的登录状态。',cookies,events
  }};
}
chrome.runtime.onMessage.addListener((message,sender,respond)=>{
  if(sender.id!==chrome.runtime.id)return;
  let action;
  if(message?.type==='hbh:save')action=()=>change(message.key,message.value);
  else if(message?.type==='hbh:manage')action=async()=>{await chrome.runtime.openOptionsPage();return {ok:true};};
  else if(sender.url===chrome.runtime.getURL('options.html')){
    if(message?.type==='hbh:diagnostics')action=()=>diagnostics(message.action);
    if(message?.type==='hbh:restore')action=async()=>{
      await local.set(prefs.portable(message.data,true));return {ok:true};
    };
  }
  if(!action)return;
  enqueue(action).then(respond,error=>respond({ok:false,error:error.message}));
  return true;
});
