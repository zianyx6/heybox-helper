(() => {
 'use strict';
 if(window.top!==window&&!document.documentElement.classList.contains('hbh-embedded'))return;
 const root=document.documentElement;
 function update(){const game=/^\/app\/topic\/game\//.test(location.pathname)||!!document.getElementById('page-game-detail');const enabled=game&&(root.classList.contains('hbh-rounded')||root.classList.contains('hbh-workspace')||root.classList.contains('hbh-embedded'));if(root.classList.contains('hbh-game-view')!==enabled)root.classList.toggle('hbh-game-view',enabled);}
 let pending=false;const schedule=()=>{if(pending)return;pending=true;setTimeout(()=>{pending=false;update();},100);};
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['class']});window.addEventListener('popstate',update);update();
})();
