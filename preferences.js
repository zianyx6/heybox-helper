'use strict';
// Only these preferences travel with a backup. Account and diagnostic state stay out.
const prefs = (() => {
  const bool = n => typeof n === 'boolean';
  const oneOf = (...choices) => n => choices.includes(n);
  const color = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
  const image = s => s === '' || (typeof s === 'string' && s.length <= 1600000 &&
    /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/]+={0,2}$/i.test(s));
  const themes = {blue:'晴空蓝',pink:'樱花粉',mint:'薄荷绿',violet:'鸢尾紫',sand:'暖砂色',custom:'自定义'};
  const fields = {
    'workspace':[true,bool], 'social':[true,bool],
    'reading.enabled':[true,bool], 'reading.top':[true,bool],
    'reading.fontSize':[17,oneOf(15,17,19,21)], 'reading.width':[1000,oneOf(800,1000,1200)],
    'reading.lineHeight':[1.85,oneOf(1.6,1.85,2.1)],
    'appearance.enabled':[true,bool], 'appearance.motion':[true,bool],
    'appearance.layout':['list',oneOf('list','gallery')],
    'appearance.radius':[20,oneOf(12,20,28)], 'appearance.density':['comfortable',oneOf('compact','comfortable')],
    'appearance.preset':['blue',oneOf(...Object.keys(themes))],
    'appearance.accent':['#2289ed',color], 'appearance.pageColor':['#f5f6f8',color],
    'appearance.backgroundOpacity':[.2,n=>Number.isFinite(n)&&n>=0&&n<=1],
    'backgroundImage':['',image]
  };
  const groups = ['appearance','reading','workspace','social','backgroundImage','hiddenPosts'];
  const value = (data,key) => {
    const [group,field]=key.split('.');
    const raw=field?data[group]?.[field]:data[group];
    return raw === undefined ? fields[key][0] : raw;
  };
  function assign(data,key,val) {
    if(!Object.hasOwn(fields,key)||!fields[key][1](val))throw Error('设置值无效');
    const [group,field]=key.split('.');
    if(field)data[group]={...data[group],[field]:val};
    else data[group]=val;
  }
  function portable(data,strict=false) {
    if(!data||typeof data!=='object'||Array.isArray(data))throw Error('备份格式不正确');
    const result={};
    for(const key of Object.keys(fields)){
      const [group,field]=key.split('.');
      // Backups from 0.12 used the same format before a layout preference existed.
      if(key==='appearance.layout'&&data.appearance?.layout===undefined){
        assign(result,key,'list');continue;
      }
      if(strict && (!Object.hasOwn(data,group)||(field && !Object.hasOwn(data[group]||{},field))))throw Error('备份缺少设置项');
      assign(result,key,value(data,key));
    }
    const ids=(!strict&&data.hiddenPosts===undefined)?[]:data.hiddenPosts;
    if(!Array.isArray(ids)||ids.length>1000||ids.some(id=>typeof id!=='string'||!/^\d{1,20}$/.test(id)))throw Error('隐藏列表格式不正确');
    result.hiddenPosts=[...new Set(ids)];
    return result;
  }
  const defaults=portable({});
  delete defaults.hiddenPosts;
  const palettes = {
    blue: {accent:'#2289ed',pageColor:'#f5f6f8'},
    pink: {accent:'#cf477f',pageColor:'#fff3f7'},
    mint: {accent:'#087e6c',pageColor:'#eef6f2'},
    violet: {accent:'#7955c5',pageColor:'#f4f0fa'},
    sand: {accent:'#aa652d',pageColor:'#f8f3eb'}
  };
  const hex = (value, fallback) => /^#[0-9a-f]{6}$/i.test(value || '') ? value.toLowerCase() : fallback;
  const rgb = value => [1,3,5].map(i => parseInt(value.slice(i,i+2),16));
  const mix = (a,b,t) => '#' + rgb(a).map((n,i) => Math.round(n*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,'0')).join('');
  const luminance = value => rgb(value).map(n => { const c=n/255; return c<=.04045 ? c/12.92 : ((c+.055)/1.055)**2.4; }).reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0);
  function readableAccent(accent) {
    let result=accent;
    for(let i=0;i<16 && (luminance(result)+.05)/.05>4.5;i++) result=mix(result,'#000000',.12);
    return result;
  }
  function themeVariables(settings) {
    const palette = settings.preset === 'custom' ? settings : palettes[settings.preset] || palettes.blue;
    const accent = hex(palette.accent, defaults.appearance.accent), page = hex(palette.pageColor, defaults.appearance.pageColor);
    const surface = '#ffffff'; // Native cards use fixed dark text; keep their surfaces opaque and light.
    const vars = {
      '--hbh-page':page,'--hbh-surface':surface,'--hbh-ink':'#182230','--hbh-muted':'#64748b',
      '--hbh-accent':accent,'--hbh-accent-ink':luminance(accent)>.179 ? '#000000':'#ffffff',
      '--hbh-accent-text':readableAccent(accent),'--hbh-accent-soft':mix(accent,surface,.91),
      '--hbh-publish':mix(accent,surface,.80),'--hbh-publish-hover':mix(accent,surface,.72),
      '--hbh-publish-ink':mix(accent,'#0f172a',.60),
      '--hbh-input':mix(accent,surface,.97),'--hbh-line':mix(accent,surface,.86)
    };
    return vars;
  }
  return {themes,groups,value,assign,portable,defaults,palettes,themeVariables};
})();
