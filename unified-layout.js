(() => {
  'use strict';
  if (window.top !== window || document.getElementById('hbh-unified-style')) return;
  const style = document.createElement('style');
  style.id = 'hbh-unified-style';
  style.textContent = `
    html.hbh-workspace {scrollbar-gutter:stable;}
    .hbh-message-entry {display:inline-flex!important;align-items:center;justify-content:center;gap:7px;text-decoration:none!important;white-space:nowrap;font:inherit;border:0;box-sizing:border-box;}
    .hbh-message-entry svg {width:17px;height:17px;flex:none;}
    html:is(.hbh-rounded,.hbh-workspace) .hbh-message-entry {border-radius:999px!important;padding:9px 16px!important;color:var(--hbh-muted,#64748b)!important;line-height:1.4!important;}
    html:is(.hbh-rounded,.hbh-workspace) .hbh-message-entry:hover {background:var(--hbh-input,#f1f5f9)!important;color:var(--hbh-ink,#182230)!important;}
    html:is(.hbh-rounded,.hbh-workspace) .hbh-message-entry[aria-current="page"] {background:var(--hbh-accent-soft,#edf5ff)!important;color:var(--hbh-accent-text,#1673ce)!important;box-shadow:none!important;}
    .hbh-message-entry:focus-visible {outline:2px solid var(--hbh-accent,#2289ed);outline-offset:3px;}
    html[data-hbh-message-route] .nav-links .nav-link--active:not(.hbh-message-entry){box-shadow:none!important;background:transparent!important;color:var(--hbh-muted,#64748b)!important;}
    #hbh-route-status {position:fixed;top:76px;right:24px;z-index:90;pointer-events:none;padding:9px 15px;border:1px solid var(--hbh-line,#e8edf2);border-radius:999px;background:var(--hbh-surface,#fff);color:var(--hbh-accent-text,#1673ce);box-shadow:0 4px 18px #1822300d;font:13px/1.5 system-ui;}
  `;
  style.textContent+=`
    #hbh-nav-tools{display:none}
    .nav-links #hbh-nav-tools{display:inline-flex;align-items:center;gap:4px;flex:none}
    #hbh-nav-tools button{display:inline-flex;align-items:center;justify-content:center;gap:5px;color:var(--hbh-muted,#586477);background:none;border:0;box-shadow:none;border-radius:999px;cursor:pointer;height:36px;min-width:36px;padding:0 8px;box-sizing:border-box;font:600 13px/1 system-ui;white-space:nowrap}
    #hbh-nav-tools button:is(:hover,:focus-visible),#hbh-nav-tools #hbh-back-top{background:var(--hbh-accent-soft,#edf5ff);color:var(--hbh-accent-text,#1668aa)}
    #hbh-nav-tools button:focus-visible{outline:2px solid currentColor;outline-offset:2px}
    #hbh-nav-tools svg{width:19px;height:19px;flex:none}
    #hbh-nav-tools #hbh-back-top{padding:0 13px 0 10px}
    #hbh-nav-tools #hbh-back-top svg{width:16px;height:16px}
    html.hbh-social .nav-actions [data-hbh-download]{display:none!important}
    @media(max-width:900px){
      #hbh-nav-tools #hbh-back-top span,.nav-links .hbh-message-entry span{display:none}
      .nav-links #hbh-nav-tools{gap:1px}
      #hbh-nav-tools #hbh-back-top,html:is(.hbh-social,.hbh-rounded) .nav-links .hbh-message-entry{min-width:34px;padding:0 7px!important}
      html.hbh-rounded .nav-links{gap:2px!important}
    }
    @media(max-width:520px){
      html.hbh-social .nav-content{padding-inline:6px!important}
      html.hbh-social .nav-links [data-hbh-nav],html.hbh-rounded .nav-actions .publish-btn{padding:8px!important}
      #hbh-nav-tools button{min-width:32px;height:32px;padding:0 6px}
    }
  `;
  document.documentElement.append(style);
  const tools=document.createElement('div');
  tools.id='hbh-nav-tools';
  tools.innerHTML=`
    <button type="button" id="hbh-settings-trigger" title="黑盒助手设置" aria-label="打开黑盒助手设置" aria-haspopup="dialog" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 4 .5-2h4l.5 2 2 1.2 2-.6 2 3.4-1.5 1.5v2.4l1.5 1.5-2 3.4-2-.6-2 1.2-.5 2h-4l-.5-2-2-1.2-2 .6-2-3.4 1.5-1.5V9.5L3.5 8l2-3.4 2 .6Z" transform="translate(0 1.2)"/><circle cx="12" cy="12" r="3.1"/></svg>
    </button>
    <button type="button" id="hbh-back-top" title="回到顶部" aria-label="回到页面顶部">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14M5 15l7-7 7 7M12 9v12"/></svg><span>顶部</span>
    </button>`;
  tools.querySelector('#hbh-back-top').onclick=()=>{
    const animate=document.documentElement.classList.contains('hbh-motion')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:0,behavior:animate?'smooth':'instant'});
  };
  document.documentElement.append(tools);
  const link = document.createElement('a');
  link.id = 'hbh-message-entry';
  link.className = 'nav-link hbh-message-entry';
  link.href = '/message/home/comment';
  link.setAttribute('aria-label', '消息中心');
  link.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg><span>消息</span>';
  function update() {
    const nav = document.querySelector('.nav-links');
    const aside=document.documentElement.classList.contains('hbh-gallery')&&window.innerWidth>1000&&document.getElementById('hbh-left-links');
    if(aside){
      if(link.parentElement!==aside)aside.querySelector('#hbh-community-search')?.before(link);
    }else if(nav && link.parentElement!==nav)nav.append(link);
    if(nav && tools.parentElement!==nav)nav.append(tools);
    if(!nav && !tools.isConnected)document.documentElement.append(tools);
    const selected = location.pathname.startsWith('/message');
    if(document.documentElement.hasAttribute('data-hbh-message-route')!==selected)document.documentElement.toggleAttribute('data-hbh-message-route',selected);
    if (selected && link.getAttribute('aria-current') !== 'page') link.setAttribute('aria-current', 'page');
    else if (!selected && link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
  }
  update();
  let scheduled = false;
  new MutationObserver(records => {
    if (scheduled || !records.some(record => record.addedNodes.length || record.removedNodes.length)) return;
    scheduled = true;
    setTimeout(() => { scheduled = false; update(); }, 120);
  }).observe(document.body, { childList:true, subtree:true });
  window.addEventListener('popstate', update);
  document.addEventListener('hbh-gallery-change',update);
  matchMedia('(max-width:1000px)').addEventListener('change',update);
})();
