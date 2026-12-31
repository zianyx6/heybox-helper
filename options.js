'use strict';
const $ = id => document.getElementById(id);
const version = chrome.runtime.getManifest().version;
$('version').textContent='v'+version;
function applyTheme(settings){
  const theme={...prefs.defaults.appearance,...settings};
  const root=document.documentElement;
  for(const [key,value] of Object.entries(prefs.themeVariables(theme)))root.style.setProperty(key,value);
  root.style.setProperty('--hbh-radius',theme.radius+'px');
}
chrome.storage.local.get('appearance').then(({appearance})=>applyTheme(appearance));
chrome.storage.onChanged.addListener((changes,area)=>{
  if(area==='local'&&changes.appearance)applyTheme(changes.appearance.newValue);
});
function notify(id,text,error=false){
  $(id).textContent=text;
  $(id).classList.toggle('error',error);
}
function download(data,name){
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=name+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
async function send(message){
  const result=await chrome.runtime.sendMessage(message);
  if(!result?.ok)throw Error(result?.error||'操作未完成');
  return result;
}

let pending,revision=0;
function reset(){
  revision++;
  pending=null;
  $('file').value='';
  $('preview').hidden=true;
  notify('status','');
}
$('export').onclick=async()=>{
  try{
    const saved=prefs.portable(await chrome.storage.local.get(prefs.groups));
    const date=new Date().toISOString();
    download({format:'heybox-helper/1',version,date,settings:saved},'heybox-backup-'+date.slice(0,10));
    notify('status','已生成备份文件，请在浏览器下载列表中查看。');
  }catch{notify('status','导出失败，请检查当前设置后重试。',true);}
};
$('import').onclick=()=>{reset();$('file').click();};
$('cancel').onclick=()=>{reset();$('import').focus();};
$('file').onchange=async()=>{
  const file=$('file').files[0],run=++revision;
  pending=null;
  $('preview').hidden=true;
  if(!file)return;
  try{
    if(file.size>2000000)throw Error();
    const backup=JSON.parse(await file.text());
    if(backup?.format!=='heybox-helper/1')throw Error();
    const next=prefs.portable(backup.settings,true);
    if(next.backgroundImage){
      const img=new Image();
      img.src=next.backgroundImage;
      await img.decode();
      if(!img.naturalWidth||img.naturalWidth*img.naturalHeight>24000000)throw Error();
    }
    if(run!==revision)return;
    pending=next;
    $('summary').textContent=[next.appearance.layout==='gallery'?'小红书风格':'经典列表',prefs.themes[next.appearance.preset], next.backgroundImage?'含背景图片':'无背景图片',
      '阅读字号 '+next.reading.fontSize+' px','隐藏帖子 '+next.hiddenPosts.length+' 篇'].join(' · ');
    $('preview').hidden=false;
    $('cancel').focus();
    notify('status','');
  }catch{
    if(run===revision)notify('status','无法读取此文件。请选择黑盒助手导出的完整备份，当前设置未变更。',true);
  }
};
$('apply').onclick=async()=>{
  if(!pending)return;
  for(const id of ['apply','cancel','import','export'])$(id).disabled=true;
  try{
    await send({type:'hbh:restore',data:pending});
    reset();
    notify('status','已恢复设置，打开的小黑盒页面会同步更新。');
  }catch{notify('status','恢复失败，请检查浏览器存储空间后重试。',true);}
  finally{for(const id of ['apply','cancel','import','export'])$(id).disabled=false;}
};

async function diagnostics(action='status'){
  const input=$('diagnose');
  const controls=[input,...$('tools').querySelectorAll('button')];
  controls.forEach(el=>el.disabled=true);
  try{
    if(action==='enable'&&!await chrome.permissions.request({permissions:['cookies']})){
      input.checked=false;
      notify('diagnosis','未授予权限，登录诊断保持关闭。');
      return;
    }
    const request=action=>send({type:'hbh:diagnostics',action});
    if(action==='clear')await request('clear');
    const result=await request(action==='clear'?'status':action);
    input.checked=!!result.enabled;
    $('tools').hidden=!result.enabled;
    if(!result.enabled){
      notify('diagnosis',action==='disable'?'已关闭并清空诊断记录。':'当前未记录登录变更。');
      return;
    }
    const {report}=result;
    if(action==='export')download(report,'heybox-diagnostics');
    notify('diagnosis','本地事件 '+report.events.length+' 条 · 登录标记 '+report.cookies.length+' 项'+(action==='export'?' · 已生成报告':''));
  }catch{
    input.checked=(await chrome.storage.local.get('diagnosticsEnabled')).diagnosticsEnabled===true;
    $('tools').hidden=!input.checked;
    notify('diagnosis','诊断操作失败，请检查浏览器授权或重新打开此页。',true);
  }finally{controls.forEach(el=>el.disabled=false);}
}
$('diagnose').onchange=()=>diagnostics($('diagnose').checked?'enable':'disable');
$('clear').onclick=()=>diagnostics('clear');
$('refresh').onclick=()=>diagnostics();
$('report').onclick=()=>diagnostics('export');
diagnostics();
