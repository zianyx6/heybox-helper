(() => {
  'use strict';
  const root = document.documentElement;
  if (window.top !== window && !root.classList.contains('hbh-embedded')) return;
  const selector = [
    '.bbs-home__content-list > .bbs-home__content-item',
    '#hbh-follow-feed > div > [data-hbh-follow-id]',
    '.topic-link__list > .topic-link__item',
    '.user-profile__list > .user-profile-moment-item',
  ].join(',');
  function activePage() {
    if (!root.classList.contains('hbh-gallery-mode')) return null;
    const path = location.pathname.replace(/^\/app\//,'/');
    let id;
    if (/^\/bbs\/home\/?$/.test(path)) id='page-bbs-community';
    else if (window.top===window && path.startsWith('/message/')) id='page-message-center';
    else if (window.top===window && path.startsWith('/bbs/link/')) id='page-bbs-link';
    else if (path.startsWith('/topic/')) id='page-topic-link';
    else if (path.startsWith('/user/profile')) id='page-user-profile';
    else if (window.top===window && path.startsWith('/creator/content_management')) {
      id=path.includes('/detail')?'page-creator-content-management-detail':'page-creator-content-management';
    }
    return id ? document.getElementById(id) : null;
  }
  // The website keeps the actual community name in its auxiliary column.
  // Expose it next to Back without editing the site's tab or replacing its handler.
  function topicLabel(){
    if(page?.id!=='page-topic-link')return;
    const source=page.querySelector('.topic-aside__topic-indicator .hot-topic-item__name');
    const bar=page.querySelector('.topic-link__header .page-header__container');
    const name=source?.textContent?.trim();
    if(!bar)return;
    const label=bar.querySelector('.hbh-topic-name');
    if(!name||page.querySelector('#page-game-detail')){label?.remove();return;}
    if(label?.textContent===name)return;
    const node=label||document.createElement('strong');
    node.className='hbh-topic-name';
    node.textContent=name;node.title=name;
    if(!label)bar.querySelector('.page-header__back-btn')?.after(node);
  }
  const media = '.hbh-follow-cover img, .bbs-content__imgs-wrapper img, img.bbs-content__video-cover, .bbs-content__video_wrapper img';
  const tracked = new Set();
  let page = null, scheduled = false;
  // Keep the native elements, source order, listeners and lazy image loader.
  // Dense rows give masonry packing without moving Vue-owned nodes between columns.
  const sizes = new ResizeObserver(entries => {
    for (const entry of entries) {
      const item = entry.target;
      if (!tracked.has(item)) continue;
      const h = entry.borderBoxSize?.[0]?.blockSize ?? item.offsetHeight;
      if (!h) continue;
      const span = String(Math.ceil((h + 24) / 4));
      if (item.style.getPropertyValue('--hbh-span') !== span) item.style.setProperty('--hbh-span',span);
    }
  });
  function cover(item) {
    const img = item.querySelector(media);
    if (!img?.naturalWidth || !img.naturalHeight) {
      item.style.removeProperty('--hbh-aspect');
      return;
    }
    const ratio = Math.min(1.62,Math.max(.73,img.naturalWidth/img.naturalHeight)).toFixed(3);
    if (item.style.getPropertyValue('--hbh-aspect') !== ratio) item.style.setProperty('--hbh-aspect',ratio);
  }
  function release(item) {
    sizes.unobserve(item);
    tracked.delete(item);
    item.style.removeProperty('--hbh-span');
    item.style.removeProperty('--hbh-aspect');
  }
  function imageChanged(event) {
    if (!event.target.matches?.(media)) return;
    const item = event.target.closest(selector);
    if (item && tracked.has(item)) cover(item);
  }
  const feedChanges = new MutationObserver(records => {
    if (records.every(record => record.type==='characterData' && !record.target.parentElement?.matches('.hot-topic-item__name'))) return;
    for (const record of records) {
      const item = record.target.closest?.(selector);
      if (item && tracked.has(item)) cover(item);
    }
    schedule();
  });
  function reconcile() {
    scheduled = false;
    const next = activePage();
    if (next !== page) {
      feedChanges.disconnect();
      page?.querySelector('.hbh-topic-name')?.remove();
      page?.removeEventListener('load',imageChanged,true);
      page?.removeEventListener('error',imageChanged,true);
      for (const item of tracked) release(item);
      page = next;
      root.classList.toggle('hbh-gallery',!!page);
      document.dispatchEvent(new Event('hbh-gallery-change'));
      if (page) {
        page.addEventListener('load',imageChanged,true);
        page.addEventListener('error',imageChanged,true);
        feedChanges.observe(page,{childList:true,subtree:true,characterData:true});
      }
    }
    if (!page) return;
    topicLabel();
    for (const item of tracked) if (!page.contains(item) || !item.matches(selector)) release(item);
    for (const item of page.querySelectorAll(selector)) {
      if (tracked.has(item)) continue;
      tracked.add(item);
      cover(item);
      sizes.observe(item);
    }
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(reconcile);
  }
  // Only await the page mount while gallery mode is selected. Never poll the page.
  const routeChanges = new MutationObserver(()=>{
    if ((page && !page.isConnected) || (!page && activePage())) schedule();
  });
  function route() {
    routeChanges.disconnect();
    if (root.classList.contains('hbh-gallery-mode')) routeChanges.observe(document.body,{childList:true,subtree:true});
    schedule();
  }
  let lastMode = root.classList.contains('hbh-gallery-mode');
  new MutationObserver(()=>{
    const mode = root.classList.contains('hbh-gallery-mode');
    if (mode !== lastMode) { lastMode = mode; route(); }
  }).observe(root,{attributes:true,attributeFilter:['class']});
  window.addEventListener('popstate',route);
  window.navigation?.addEventListener('currententrychange',route);
  route();
})();
