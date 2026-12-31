(() => {
  'use strict';
  const root=document.documentElement;
  const style=document.createElement('style');
  style.id='heybox-helper-reading-style';
  // Never resize the site's outer main, editor, toolbar, or comment form.
  style.textContent=`
    html.hbh-reading .hb-cpt__bbs-list-content .bbs-content__content,
    html.hbh-reading :is(.hb-cpt__bbs-list-content,.hb-cpt__moment-list-content,.image-text__content,article,.hb-bbs-link__content)
      :is(p,blockquote,li):not(:where([contenteditable],.link-reply,.link-comment,.hb-cpt__rich-text-editor,.bbs-list-content__header,.list-content__footer,.editor,form) *) {
        font-size:var(--hbh-reading-size)!important;line-height:var(--hbh-reading-line)!important;overflow-wrap:anywhere;
    }
    html.hbh-reading .image-text__content img{max-width:100%;height:auto}
    @media(min-width:1001px){
      html.hbh-reading.hbh-workspace:not(.hbh-game-view,.hbh-gallery) body :is(#page-bbs-community,#page-topic-link){
        width:var(--hbh-reading-width)!important;max-width:var(--hbh-reading-width)!important;
      }
      html.hbh-reading.hbh-workspace body :is(#page-bbs-community>.content>.list,#page-topic-link .topic-link__main){
        width:100%!important;max-width:none!important;
      }
      html.hbh-reading.hbh-workspace:not(.hbh-game-view,.hbh-gallery) body:has(#page-bbs-community,#page-topic-link) #hbh-left-links {
        left:max(16px,calc((100% - var(--hbh-reading-width)) / 2 - 100px))!important;
      }
      html.hbh-reading:not(.hbh-workspace) :is(#page-bbs-community,#page-topic-link) main.list {
        max-width:var(--hbh-reading-max)!important;
      }
    }
    /* The page and the extension used to stack two floating controls. Replace only
       the native arrow, never the whole group (which may contain a publish action). */
    html.hbh-top-enabled:has(.nav-links #hbh-back-top) .scroll-list__button-group:has(> .scroll-list__top-btn:only-child),
    html.hbh-top-enabled:has(.nav-links #hbh-back-top) .scroll-list__button-group > .scroll-list__top-btn,
    html.hbh-composing .scroll-list__button-group > .scroll-list__top-btn,
    html:has(:is(textarea,[contenteditable="true"],[role="textbox"]):focus) .scroll-list__button-group > .scroll-list__top-btn,
    html:has(dialog[open],[role="dialog"][aria-modal="true"],[aria-expanded="true"]#hbh-settings-trigger) #hbh-back-top,
    html:has(:is(input,textarea,[contenteditable]:not([contenteditable="false"]),[role="textbox"]):focus) #hbh-back-top,
    html:not(.hbh-top-visible) #hbh-back-top{display:none!important}
  `;
  root.append(style);
  let enabled=false,changed=false;
  function refresh(){
    const composing=/(?:^|\/)(?:creator|editor|publish|compose|post_editor|write|message)(?:\/|$)/i.test(location.pathname);
    root.classList.toggle('hbh-composing',composing);
    root.classList.toggle('hbh-top-visible',enabled&&!composing&&window.scrollY>Math.max(320,innerHeight*.55));
  }
  let frame=0;
  const schedule=()=>{
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh();});
  };
  for(const name of ['scroll','resize','popstate','pageshow','hashchange'])window.addEventListener(name,schedule,{passive:true});
  window.navigation?.addEventListener('currententrychange',schedule);
  function apply(raw){
    const s={...prefs.defaults.reading,...raw};
    const size=Math.min(22,Math.max(14,Number(s.fontSize)||17));
    const line=Math.min(2.2,Math.max(1.4,Number(s.lineHeight)||1.85));
    const width=Math.min(1400,Math.max(720,Number(s.width)||1000));
    root.style.setProperty('--hbh-reading-size',size+'px');
    root.style.setProperty('--hbh-reading-line',String(line));
    root.style.setProperty('--hbh-reading-max',width+'px');
    root.style.setProperty('--hbh-reading-width','min('+width+'px, calc(100vw - 300px))');
    root.classList.toggle('hbh-reading',s.enabled);
    enabled=s.enabled&&s.top;
    root.classList.toggle('hbh-top-enabled',enabled);
    refresh();
  }
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area==='local'&&changes.reading){changed=true;apply(changes.reading.newValue);}
  });
  chrome.storage.local.get('reading').then(({reading})=>{if(!changed)apply(reading);});
})();
