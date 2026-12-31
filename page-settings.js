(() => {
 'use strict';
 if(window.top!==window||document.getElementById('hbh-settings-host'))return;
 const defaults=prefs.defaults;
 const host=document.createElement('div');
 host.id='hbh-settings-host';
 const shadow=host.attachShadow({mode:'open'});
 const trigger=document.getElementById('hbh-settings-trigger');
 const version=chrome.runtime.getManifest().version;
 const colorList=Object.values(prefs.palettes).map(theme=>theme.accent);
 const toggle=(key,label,detail='')=>`<label class="toggle"><span>${label}${detail?`<small>${detail}</small>`:''}</span><input data-key="${key}" type="checkbox" role="switch"></label>`;
 const select=(key,title,items)=>`<label class="field">${title}<select data-key="${key}" aria-label="${title}">${items.map(([n,label])=>`<option value="${n}">${label}</option>`).join('')}</select></label>`;
 const colors=Object.entries(prefs.themes).map(([id,name],i)=>`
   <button type="button" class="swatch" data-theme="${id}" aria-pressed="false" style="--sw:${colorList[i]||'var(--custom)'}">
     <i></i>${name}
   </button>`).join('');
 shadow.innerHTML=`
 <style>
 :host{all:initial;color-scheme:light}
 *,*::before,*::after{box-sizing:border-box}
 [hidden]{display:none!important}
 dialog{--text:var(--hbh-ink,#182230);--sub:var(--hbh-muted,#64748b);--line:#e6eaf0;--soft:var(--hbh-accent-soft,#eaf3ff);--active:var(--hbh-accent-text,#1961ad);--surface:var(--hbh-input,#f7f9fc);
  color:var(--text);background:#fff;font:14px/1.5 "Segoe UI","Microsoft YaHei",sans-serif;letter-spacing:normal;
  position:fixed;inset:0 18px 0 auto;margin:auto 0;border:0;border-radius:calc(var(--hbh-radius,20px) + 4px);box-shadow:0 22px 80px #1822302e;
  width:min(414px,calc(100vw - 36px));max-width:none;max-height:calc(100dvh - 36px);padding:0;overflow:hidden}
 dialog[open]{display:flex;flex-direction:column}
 dialog::backdrop{background:rgba(24,34,52,.24)}
 h2,h3,p{margin:0}
 button,input,select,summary{font:inherit;color:inherit;cursor:pointer}
 button{margin:0;padding:0;border:0;background:none}
 button:disabled,input:disabled,select:disabled{opacity:.48;cursor:default}
 :focus-visible,.file:focus-within{outline:2px solid var(--active);outline-offset:3px}
 header,footer,.row,.toggle,summary,.image-actions,.slider{display:flex;align-items:center;gap:12px}
 header{padding:18px 22px;background:linear-gradient(110deg,var(--soft),#fff 94%);flex:none}
 header svg{width:43px;height:43px;flex:none}
 h2{font-size:18px;font-weight:700;letter-spacing:.02em}
 header small{font-size:11px;color:var(--sub);font-variant-numeric:tabular-nums}
 .close{margin-left:auto;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#f3f5f7;color:#556170}
 .close svg{width:18px;height:18px}
 .close:hover{color:var(--active);background:var(--soft)}
 .body{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:0 23px;min-height:0}
 section{padding:18px 0}
 section+section{border-top:1px solid var(--line)}
 .layouts{display:flex;padding:4px;border-radius:13px;background:#f1f3f6;gap:3px;margin:18px 0 0}
 .layouts button{display:flex;align-items:center;justify-content:center;flex:1;min-height:38px;gap:7px;color:var(--sub);font-size:13px;border-radius:10px}
 .layouts svg{width:16px;height:16px;fill:currentColor}
 .layouts [aria-pressed=true]{background:#fff;color:var(--active);box-shadow:0 1px 5px #29384f19;font-weight:650}
 .row,.toggle,summary,footer{justify-content:space-between}
 h3,.toggle{font-size:14px;font-weight:600}
 .toggle small{display:block;color:var(--sub);font-weight:400;font-size:12px;margin-top:2px}
 input[role=switch]{appearance:none;position:relative;flex:none;width:36px;height:22px;border:0;border-radius:16px;padding:3px;margin:0;background:#c9d1de}
 input[role=switch]::after{content:"";display:block;width:16px;height:16px;border-radius:50%;background:white;box-shadow:0 1px 4px #121c3630}
 input[role=switch]:checked{background:var(--active)}
 input[role=switch]:checked::after{transform:translateX(14px)}
 .themes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));margin:15px -5px 16px}
 .swatch{display:grid;justify-items:center;gap:7px;color:var(--sub);font-size:12px;padding:3px 0;white-space:nowrap;border-radius:8px}
 .swatch i{display:grid;place-items:center;background:var(--sw);width:28px;height:28px;border-radius:50%;border:1px solid #1421380b}
 .swatch[data-theme=custom] i{background:conic-gradient(#f395b1,#ffcb72,#78c29d,#78acf1,#9673d5,#f395b1)}
 .swatch:hover i{box-shadow:0 0 0 4px var(--surface)}
 .swatch[aria-pressed=true]{font-weight:650;color:var(--active)}
 .swatch[aria-pressed=true] i{background:var(--sw);box-shadow:0 0 0 2px white,0 0 0 4px var(--active)}
 .swatch[aria-pressed=true] i::after{content:"";display:block;border:solid white;border-width:0 0 2px 2px;width:11px;height:6px;transform:translateY(-1px) rotate(-45deg);filter:drop-shadow(0 1px 2px #28324580)}
 .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .three{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:12px}
 .field,.slider,.color{color:var(--sub);font-size:12px;min-width:0}
 select{display:block;width:100%;min-width:0;font-size:13px;background:#f7f8fa;border:1px solid var(--line);border-radius:9px;padding:7px 8px;color:var(--text);margin-top:5px}
 select:hover{border-color:var(--active)}
 #hbh-custom-colors{margin-bottom:14px}
 .color{display:flex;align-items:center;justify-content:space-between}
 input[type=color]{width:42px;height:28px;padding:1px 3px;background:white;border:1px solid var(--line);border-radius:8px}
 summary{font-size:13px;min-height:35px;list-style:none;justify-content:flex-start}
 summary::-webkit-details-marker{display:none}
 summary::after{content:"";width:7px;height:7px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin-right:3px;color:var(--sub)}
 details[open] summary::after{transform:rotate(225deg)}
 summary span{font-size:12px;color:var(--sub);margin-left:auto}
 details{margin:12px 0 -5px}
 details[open]{padding-bottom:5px}
 .image-actions{margin-top:6px;gap:8px}
 .file,.secondary{display:inline-flex;align-items:center;justify-content:center;position:relative;background:var(--soft);color:var(--active);padding:7px 12px;border-radius:9px;font-weight:600;font-size:12px;overflow:hidden}
 .secondary{background:#f3f5f8;color:var(--sub)}
 .file input{position:absolute;inset:0;opacity:0;width:100%;height:100%}
 .file.busy{opacity:.6}
 #hbh-background-preview{width:54px;height:34px;border-radius:7px;background-size:cover;background-position:center}
 .slider{margin-top:13px}
 .slider input{accent-color:var(--active);flex:1;min-width:0}
 .slider output{min-width:32px;text-align:right}
 #hbh-background-status{color:var(--sub);font-size:12px;margin-top:6px}
 #features{display:grid;gap:15px}
 .text-button{font-size:12px;color:var(--active);font-weight:600}
 .text-button:hover{text-decoration:underline}
 #hbh-reset-hidden-posts{justify-self:start}
 .error,#hbh-background-status.error{color:#af2b46}
 footer{border-top:1px solid var(--line);padding:14px 23px;flex:none;background:var(--surface)}
 #hbh-settings-status{color:var(--sub);font-size:12px}
 #hbh-settings-status.error{color:#b52545}
 footer button{white-space:nowrap}
 @media(max-width:520px){dialog{inset:auto 0 0;width:100%;max-height:calc(100dvh - 10px);border-radius:22px 22px 0 0}header{padding:14px 17px}.body{padding:0 17px}.swatch{font-size:11px}.grid{gap:8px}select{padding-inline:5px}footer{padding:13px 17px max(13px,env(safe-area-inset-bottom))}}
 @media(prefers-reduced-motion:no-preference){
  :host-context(.hbh-motion) input[role=switch]::after{transition:transform .14s ease}
  :host-context(.hbh-motion) dialog[open]{animation:enter .16s ease-out}
  @keyframes enter{from{opacity:.55;transform:translateX(8px)}}
 }
 </style>
 <dialog id="hbh-settings-panel" aria-labelledby="hbh-settings-title">
  <header>
   <svg aria-hidden="true" viewBox="103 12 214 214" xmlns="http://www.w3.org/2000/svg"><path d="m162 81-17-26q-5-9 6-10l27 15m80 21 18-26q6-8-5-11l-29 13" fill="#262731" stroke="#20212b" stroke-width="5" stroke-linejoin="round"/><path d="M140 101q0-35 35-35h71q35 0 35 35v64q0 29-31 29h-79q-31 0-31-29Z" fill="#292a34" stroke="#20212b" stroke-width="5"/><rect x="163" y="92" width="95" height="66" rx="25" fill="#f8f7fb"/><ellipse cx="188" cy="119" rx="5" ry="8" fill="#333440"/><ellipse cx="233" cy="119" rx="5" ry="8" fill="#333440"/><path d="M202 132q8 8 16 0" fill="none" stroke="#333440" stroke-width="3" stroke-linecap="round"/><ellipse cx="176" cy="132" rx="8" ry="4" fill="#f6a7c0" opacity=".72"/><ellipse cx="245" cy="132" rx="8" ry="4" fill="#f6a7c0" opacity=".72"/><path d="M153 184q-20 13-28 1m139 0q18 13 27-2M180 193q-8 13-4 19m58-19q8 13 4 19" fill="none" stroke="#252630" stroke-width="8" stroke-linecap="round"/><path d="M174 61q-25-18-16-28 8-9 23 8 10-22 21-15 10 7-5 29m11 2q25-20 33-8 7 10-15 21 20 13 11 22-9 9-28-11-17 19-27 10-9-9 10-26Z" fill="#f39abc" stroke="#e978a4" stroke-width="3" stroke-linejoin="round"/><circle cx="190" cy="57" r="7" fill="#ffe8f0"/></svg>
   <div><h2 id="hbh-settings-title">黑盒助手</h2><small>v${version}</small></div>
   <button class="close" type="button" id="hbh-settings-close" aria-label="关闭设置" autofocus>
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m4 4 12 12M4 16 16 4"/></svg>
   </button>
  </header>
  <div class="body">
   <div role="group" aria-label="社区与主页布局" class="layouts">
    <button type="button" data-layout="list" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="2" width="14" height="5" rx="1.5"/><rect x="1" y="9" width="14" height="5" rx="1.5"/></svg>经典列表</button>
    <button type="button" data-layout="gallery" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="6" height="8" rx="1.5"/><rect x="9" y="1" width="6" height="5" rx="1.5"/><rect x="1" y="11" width="6" height="4" rx="1.5"/><rect x="9" y="8" width="6" height="7" rx="1.5"/></svg>小红书风格</button>
   </div>
   <section>
    ${toggle('appearance.enabled','个性化外观')}
    <div class="themes" role="group" aria-label="主题颜色">${colors}</div>
    <div class="grid" id="hbh-custom-colors" hidden>
     <label class="color">强调色<input type="color" data-key="appearance.accent"></label>
     <label class="color">页面底色<input type="color" data-key="appearance.pageColor"></label>
    </div>
    <div class="grid">
     ${select('appearance.radius','卡片圆角',[[12,'小圆角'],[20,'适中'],[28,'大圆角']])}
     ${select('appearance.density','内容间距',[['comfortable','舒适'],['compact','紧凑']])}
    </div>
    <details id="background-section">
     <summary>本地背景<span id="image-label">未设置</span></summary>
     <div class="image-actions">
      <div id="hbh-background-preview" hidden></div>
      <label class="file">选择图片<input type="file" id="hbh-background-file" accept="image/jpeg,image/png,image/webp" aria-label="选择本地背景图片"></label>
      <button type="button" class="secondary" id="hbh-background-remove">移除</button>
     </div>
     <label class="slider">可见度<input type="range" data-key="appearance.backgroundOpacity" min="0" max="1" step="0.05"><output id="hbh-background-opacity"></output></label>
     <p id="hbh-background-status" role="status"></p>
    </details>
   </section>
   <section>
    ${toggle('reading.enabled','阅读优化')}
    <div class="grid three" id="type-controls">
     ${select('reading.fontSize','字号',[15,17,19,21].map(v=>[v,v+' px']))}
     ${select('reading.lineHeight','行距',[[1.6,'紧凑'],[1.85,'舒适'],[2.1,'宽松']])}
     ${select('reading.width','最大宽度',[800,1000,1200].map(v=>[v,v+' px']))}
    </div>
   </section>
   <section id="features">
    ${toggle('workspace','社区工作区','快捷社区、关注动态和双栏评论')}
    ${toggle('social','简洁导航')}
    ${toggle('reading.top','回到顶部','向下滚动后在顶栏显示')}
    ${toggle('appearance.motion','轻量动效')}
    <button type="button" class="text-button" id="hbh-reset-hidden-posts" hidden></button>
   </section>
  </div>
  <footer>
   <div id="hbh-settings-status" role="status"><span>更改自动保存</span></div>
   <button type="button" class="text-button" id="hbh-manage">备份与诊断 ↗</button>
  </footer>
 </dialog>`;
 document.documentElement.append(host);
 const $=selector=>shadow.querySelector(selector);
 const panel=$('#hbh-settings-panel');
 const controls=[...shadow.querySelectorAll('[data-key]')];
 const swatches=[...shadow.querySelectorAll('[data-theme]')];
 const layouts=[...shadow.querySelectorAll('[data-layout]')];
 for(const button of layouts)button.onclick=()=>save('appearance.layout',button.dataset.layout);
 let state={},ready=false,loadRevision=0;
 for(const button of swatches)button.onclick=()=>save('appearance.preset',button.dataset.theme);
 const pending = new Map(); let saveGeneration = 0;
 let imageBusy = false, previewImage = null;
 const getValue = (key) => {
  if (pending.has(key)) return pending.get(key).value;
  const [group, field] = key.split('.');
  if (field) return (state[group] || {})[field] ?? defaults[group][field];
  return state[group] ?? defaults[group];
 };
 function status(message, error = false) {
  $('#hbh-settings-status span').textContent = message;
  $('#hbh-settings-status').classList.toggle('error', error);
 }
 function render() {
  for(const button of layouts){
   button.setAttribute('aria-pressed',String(getValue('appearance.layout')===button.dataset.layout));
   button.disabled=!ready;
  }
  const selected=getValue('appearance.preset');
  const accent=getValue('appearance.accent');
  panel.style.setProperty('--custom',/^#[0-9a-f]{6}$/i.test(accent)?accent:'#2289ed');
  for(const button of swatches){
   button.setAttribute('aria-pressed',String(selected===button.dataset.theme));
   button.disabled=!ready;
  }
  $('#type-controls').hidden=!getValue('reading.enabled');
  $('[data-key="reading.top"]').parentElement.hidden=!getValue('reading.enabled');
  for (const input of controls) {
   const value = getValue(input.dataset.key);
   if (input.type === 'checkbox') input.checked = !!value;
   else input.value = String(value);
   input.disabled = !ready;
  }
  $('#hbh-custom-colors').hidden = getValue('appearance.preset') !== 'custom';
  $('#hbh-background-opacity').textContent = `${Math.round(Number(getValue('appearance.backgroundOpacity'))*100)}%`;
  const image = getValue('backgroundImage');
  if (image !== previewImage) {
   const safeImage = typeof image === 'string' && image.length <= 1600000 && /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(image) ? image : '';
   previewImage = image;

   $('#hbh-background-preview').style.backgroundImage = safeImage ? `url("${safeImage}")` : 'none';
   $('#hbh-background-preview').hidden = !safeImage;
   $('#image-label').textContent=safeImage?'已设置':'未设置';
   backgroundStatus(safeImage?'背景仅保存在本机':'支持 JPG、PNG、WebP，最大 8 MB。');
  }
  $('#hbh-background-file').disabled = !ready || imageBusy;
  $('#hbh-background-file').parentElement.classList.toggle('busy',imageBusy);
  $('#hbh-background-remove').disabled = !ready || imageBusy || $('#hbh-background-preview').hidden;
  const restore=$('#hbh-reset-hidden-posts'),count=state.hiddenPosts?.length||0;
  restore.hidden=!count;
  restore.disabled=!ready;
  restore.textContent='恢复本机隐藏的帖子（'+count+'）';
 }
 async function save(key, value) {
  const generation = ++saveGeneration;
  pending.set(key, {value,generation});
  status('正在保存…');
  render();
  try {
   const result = await chrome.runtime.sendMessage({type:'hbh:save',key,value});
   if (!result?.ok) throw Error(result?.error);
   if (generation === saveGeneration) status('已保存，立即生效');
   return true;
  } catch {
   if (generation === saveGeneration) status('保存失败，请重试或重新加载扩展', true);
   return false;
  } finally {
   if (pending.get(key)?.generation === generation) pending.delete(key);
   render();
  }
 }
 for (const input of controls) input.addEventListener('change', () => {
  const key = input.dataset.key;
  const raw = input.type === 'checkbox' ? input.checked : input.value;
   const value = input.type === 'checkbox' || ['appearance.density','appearance.preset','appearance.accent','appearance.pageColor'].includes(key) ? raw : Number(raw);
   if(input.type === 'color' && !/^#[0-9a-f]{6}$/i.test(value)) { render(); return; }
  save(key, value);
 });
 // Keep drag feedback cheap; persist the range only when the user commits the change.
 $('[data-key="appearance.backgroundOpacity"]').addEventListener('input',event=>{
  $('#hbh-background-opacity').textContent=`${Math.round(Number(event.target.value)*100)}%`;
 });
 function backgroundStatus(message,error=false) {
  $('#hbh-background-status').textContent=message;
  $('#hbh-background-status').classList.toggle('error',error);
 }
 function rasterDimensions(buffer,type) {
  const bytes=new Uint8Array(buffer), view=new DataView(buffer), u16=p=>view.getUint16(p), le24=p=>bytes[p]+bytes[p+1]*256+bytes[p+2]*65536;
  if(type==='image/png' && bytes.length>=24 && view.getUint32(0)===0x89504e47 && view.getUint32(4)===0x0d0a1a0a && view.getUint32(12)===0x49484452) return [view.getUint32(16),view.getUint32(20)];
  if(type==='image/jpeg' && bytes[0]===255 && bytes[1]===216) {
   let pos=2;
   while(pos+4<bytes.length) {
    if(bytes[pos++]!==255) break;
    while(bytes[pos]===255)pos++;
    const marker=bytes[pos++];
    if(marker===217||marker===218)break;
    const length=u16(pos);
    if(length<2||pos+length>bytes.length)break;
    if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker) && length>=8) return [u16(pos+5),u16(pos+3)];
    pos+=length;
   }
  }
  if(type==='image/webp' && bytes.length>=30 && view.getUint32(0)===0x52494646 && view.getUint32(8)===0x57454250) {
   const chunk=view.getUint32(12);
   if(chunk===0x56503858) return [le24(24)+1,le24(27)+1];
   if(chunk===0x56503820 && bytes[23]===0x9d && bytes[24]===1 && bytes[25]===0x2a) return [view.getUint16(26,true)&16383,view.getUint16(28,true)&16383];
   if(chunk===0x5650384c && bytes[20]===0x2f) return [1+bytes[21]+((bytes[22]&63)<<8),1+(bytes[22]>>6)+(bytes[23]<<2)+((bytes[24]&15)<<10)];
  }
  throw new Error('图片格式无法识别，请使用有效的 JPG、PNG 或 WebP。');
 }
 function fileDataURL(blob) {
  return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('读取图片失败，请重新选择。'));reader.onabort=()=>reject(new Error('图片读取已取消。'));reader.readAsDataURL(blob);});
 }
 async function prepareBackground(file) {
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('仅支持 JPG、PNG 和 WebP 图片。');
  if(!file.size || file.size>8*1024*1024)throw new Error('请选择不超过 8 MB 的图片。');
  const [width,height]=rasterDimensions(await file.arrayBuffer(),file.type);
  if(!width||!height||width>12000||height>12000||width*height>24000000)throw new Error('图片尺寸过大，请先缩小至 2400 万像素以内。');
  const image=new Image(),url=URL.createObjectURL(file);
  try {
   await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(new Error('图片无法解码，请更换文件。'));image.src=url;});
   if(image.naturalWidth*image.naturalHeight>24000000||image.naturalWidth>12000||image.naturalHeight>12000)throw new Error('图片尺寸过大，请先缩小后重试。');
   const canvas=document.createElement('canvas');
   const scale=Math.min(1,1920/Math.max(image.naturalWidth,image.naturalHeight));
   canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
   const context=canvas.getContext('2d');if(!context)throw new Error('暂时无法处理图片，请重试。');
   context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(image,0,0,canvas.width,canvas.height);
   let blob;
   for(const quality of [.84,.68,.48]) {
    blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',quality));
    if(blob && blob.size<=1150000)break;
   }
   canvas.width=canvas.height=1;
   if(!blob || blob.size>1150000)throw new Error('压缩后的图片仍过大，请选择更小的图片。');
   const data=await fileDataURL(blob);
   if(typeof data!=='string' || data.length>1600000)throw new Error('图片过大，请选择更小的图片。');
   return data;
  } finally { URL.revokeObjectURL(url);image.src=''; }
 }
 $('#hbh-background-file').addEventListener('change',async event=>{
  const input=event.target,file=input.files?.[0];if(!file||imageBusy)return;
  imageBusy=true;render();backgroundStatus('正在处理图片…');
  try {
   const data=await prepareBackground(file);
   if (!await save('backgroundImage',data)) throw new Error('图片保存失败，请检查本机存储空间后重试。');
   backgroundStatus('背景已保存到本机，未上传。');
  } catch(error) { backgroundStatus(error.message||'导入失败，请重新选择图片。',true); }
  finally { imageBusy=false;input.value='';render(); }
 });
 $('#hbh-background-remove').addEventListener('click',()=>{
  // The remove button becomes disabled immediately; retain focus inside the dialog.
  $('#hbh-background-file').focus({preventScroll:true});
  save('backgroundImage','');
 });
 $('#hbh-reset-hidden-posts').addEventListener('click',()=>{
  document.dispatchEvent(new CustomEvent('hbh-reset-hidden-posts'));
 });
 document.addEventListener('hbh-hidden-posts-reset',event=>{if(event.detail?.error)status('恢复失败，请重试',true);else status(`已恢复隐藏的帖子${Number.isFinite(event.detail?.count) ? `（${event.detail.count} 条）` : ''}`);});
 chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !prefs.groups.some(key => changes[key])) return;
  for (const key of prefs.groups) if (changes[key]) {
   loadRevision++;
   state[key] = changes[key].newValue;
  }
  render();
 });
 // Reads that complete after a change notification must not overwrite that newer state.
 async function initialize() {
  const revision = loadRevision;
  try {
   const saved = await chrome.storage.local.get(prefs.groups);
   if (revision === loadRevision) state = saved;
   else for (const key of prefs.groups) if (!(key in state)) state[key] = saved[key];
   ready = true;
   render();
  } catch (error) { status('无法读取设置，请重新加载扩展', true); }
 }
 function open(){
  if(panel.open)return;
  panel.showModal();
  trigger.setAttribute('aria-expanded','true');
  $('.body').scrollTop=0;
 }
 trigger.onclick=open;
 $('#hbh-settings-close').onclick=()=>panel.close();
 panel.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
 panel.addEventListener('click',event=>{
  if(event.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)panel.close();
 });
 panel.addEventListener('keydown',event=>event.stopPropagation());
 chrome.runtime.onMessage.addListener((message,sender,respond)=>{
  if(message?.type!=='hbh:open-settings')return;
  if(!panel.open&&document.querySelector('dialog[open],[role="dialog"][aria-modal="true"]')){
    respond({ok:false});return;
  }
  open();
  respond({ok:true});
 });
 $('#hbh-manage').addEventListener('click', async event => {
  if (!event.isTrusted) return;
  try {
   const result = await chrome.runtime.sendMessage({type:'hbh:manage'});
   if (!result?.ok) throw Error();
  } catch { status('无法打开，请重新加载扩展',true); }
 });
 render();
 initialize();
 const initialURL = new URL(location.href);
 if (initialURL.searchParams.get('hbh_settings') === '1') {
  initialURL.searchParams.delete('hbh_settings');
  history.replaceState(history.state,'',initialURL.href);
  open();
 }
})();
