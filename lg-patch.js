/* 蒲公英 2.0 液體玻璃＋節日主題補丁
   用法：在 index.html 最底部加一行：<script src="lg-patch.js"></script> */
(function(){
var RM = matchMedia('(prefers-reduced-motion: reduce)');
var cl = function(v,a,b){return Math.max(a,Math.min(b,v))};
document.title = '蒲公英 2.0';

var FEST_KEY = 'dandelion_festival_theme';
var FESTIVALS = {
  'default': { label: '預設（保留原背景）', badge: '' },
  'christmas': { label: '聖誕節 🎄', badge: '🎄' }
};

var css = `
/* 1. 強化液體玻璃強度（保留預設背景，不強制替換一週年極光） */
.scr,.mw{will-change:auto!important}
:root{
  --glass-blur:blur(8px) saturate(225%) contrast(1.06) brightness(1.06);
  --bg-card:rgba(255,255,255,.32);
  --bg-hdr:rgba(253,250,242,.34);
  --bbl-other:rgba(255,255,255,.72);
  --bbl-self:rgba(255,246,214,.82);
  --glass-border:1px solid rgba(255,255,255,.88);
  --glass-sheen:linear-gradient(150deg,rgba(255,255,255,.86) 0%,rgba(255,255,255,.14) 44%,rgba(255,255,255,.46) 100%);
  --glass-shadow:
    0 18px 38px -12px rgba(61,44,26,.25),
    0 3px 10px -2px rgba(61,44,26,.14),
    inset 0 1.8px 2.2px rgba(255,255,255,.98),
    inset 0 -2.5px 5px rgba(255,255,255,.52),
    inset 0 0 26px rgba(255,255,255,.22);
}
[data-theme="dark"]{
  --bg-card:rgba(46,33,21,.42);
  --bg-hdr:rgba(31,22,14,.44);
  --bbl-other:rgba(45,31,20,.74);
  --bbl-self:rgba(74,54,34,.82);
  --glass-shadow:
    0 20px 42px -12px rgba(0,0,0,.66),
    0 3px 10px -2px rgba(0,0,0,.45),
    inset 0 1.8px 2.2px rgba(255,235,195,.48),
    inset 0 -2.5px 5px rgba(255,235,195,.18),
    inset 0 0 26px rgba(255,235,195,.08);
}
@supports (transition-timing-function:linear(0,1)){
  :root{--ease-spring:linear(0,.18 7%,.62 15%,1.02 25%,1.14 33%,1.1 40%,.97 53%,.96 60%,1.01 75%,1)}
}

/* 玻璃高光折射邊框 */
.my-chip,.usr-row,.post-card,.pill.sec,.bk-btn,.mob-menu-btn,.inp-row,.admin-card,.liquid-glass-modal,.card{position:relative}
.my-chip::after,.usr-row::after,.post-card::after,.pill.sec::after,.bk-btn::after,.mob-menu-btn::after,.mob-menu-pop::after,.desktop-nav::after,.inp-row::after,.admin-card::after,.liquid-glass-modal::after,.card::after{
  content:'';position:absolute;inset:0;border-radius:inherit;padding:1.8px;pointer-events:none;
  background:linear-gradient(135deg,rgba(255,255,255,.98),rgba(255,255,255,.08) 30%,rgba(255,255,255,.04) 68%,rgba(255,255,255,.88));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);
}
[data-theme="dark"] .my-chip::after,[data-theme="dark"] .usr-row::after,[data-theme="dark"] .post-card::after,[data-theme="dark"] .pill.sec::after,[data-theme="dark"] .bk-btn::after,[data-theme="dark"] .desktop-nav::after,[data-theme="dark"] .inp-row::after{opacity:.65}

/* 2. 聖誕節主題（僅在 data-festival="christmas" 時啟用，預設維持原背景） */
#lg-xmas-snow{position:fixed;inset:0;z-index:2;pointer-events:none;overflow:hidden;display:none}
[data-festival="christmas"] #lg-xmas-snow{display:block}
.xmas-flake{position:absolute;top:-24px;color:rgba(255,255,255,.92);text-shadow:0 0 8px rgba(210,235,255,.85);animation:xmasFall var(--fd,9s) linear var(--fdelay,0s) infinite;will-change:transform}
@keyframes xmasFall{
  0%{transform:translate3d(0,-24px,0) rotate(0deg);opacity:0}
  12%{opacity:.95}
  88%{opacity:.85}
  100%{transform:translate3d(var(--fx,36px),106vh,0) rotate(320deg);opacity:0}
}
[data-festival="christmas"]{
  --gold:#C83E3B;
  --gold-l:#E65C55;
  --gold-p:rgba(200,62,59,.14);
  --glass-border:1px solid rgba(255,245,240,.88);
}
[data-festival="christmas"] .pill.pri{
  background:linear-gradient(145deg,#2E7D5B,#1E5B42);
  box-shadow:0 10px 24px -6px rgba(30,91,66,.45),inset 0 1.5px 1.5px rgba(255,255,255,.8);
}
[data-festival="christmas"] .big-title::after{
  content:'2.0 · 🎄';
  background:linear-gradient(145deg,#E65C55,#C83E3B);
}
[data-festival="christmas"] .usr-row.grp{
  background:linear-gradient(145deg,rgba(46,125,91,.22),rgba(200,62,59,.16));
  border-color:rgba(230,92,85,.55);
}
[data-festival="christmas"] .dnav-indicator{
  background:linear-gradient(160deg,rgba(255,244,242,.92) 0%,rgba(230,92,85,.24) 100%);
  border-color:rgba(255,255,255,.92);
}
[data-festival="christmas"] .dtab-btn.active{color:#C83E3B}
[data-theme="dark"][data-festival="christmas"] .dtab-btn.active{color:#FF8A80}

/* 3. 果凍與打字光暈 */
.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.post-card,.bbl{
  transition:background .3s,box-shadow .3s,opacity .2s,color .2s,border-color .2s,transform .35s var(--ease-spring)
}
.lq{transition-property:background,box-shadow,opacity,color,border-color!important}
.inp-row{isolation:isolate}
.inp-row::before{
  content:'';position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;
  opacity:var(--lvl,0);transform:scale(calc(1 + var(--lvl,0)*.05));
  background:radial-gradient(70px 44px at 18% 55%,rgba(255,90,165,.58),transparent),
             radial-gradient(80px 44px at 52% 45%,rgba(154,91,255,.48),transparent),
             radial-gradient(70px 44px at 86% 55%,rgba(255,154,60,.58),transparent)
}

/* 4. 2.0 排版 */
.big-title::after{content:'2.0';font-family:'Noto Sans TC',sans-serif;font-size:12px;letter-spacing:1px;margin-left:8px;padding:3px 9px;border-radius:99px;background:linear-gradient(145deg,var(--gold-l),var(--gold));color:#fff;vertical-align:super}
.m-hdr{padding:calc(10px + env(safe-area-inset-top)) 18px 10px}
.m-hdr-t{font-size:20px;letter-spacing:2px}
.main-hero{display:grid;grid-template-columns:auto 1fr;grid-template-areas:'l t' 'l s';column-gap:14px;align-items:center;justify-items:start;width:100%;max-width:680px;align-self:center;padding:14px 20px 4px}
.main-hero .logo-wrap{grid-area:l;animation:none;transform:none!important}
.main-hero svg{width:46px;height:52px}
.main-hero-t{grid-area:t;margin:0;font-size:22px;letter-spacing:4px}
.main-hero-s{grid-area:s;margin:0;letter-spacing:3px}
.usr-list-wrap,.feed-list{max-width:680px;gap:10px;padding:10px 18px 24px}
.usr-row{padding:12px 16px;border-radius:22px}
.usr-div{margin:14px 0 2px;padding-left:6px}
.post-card{border-radius:24px;padding:16px}
.mw{max-width:80%}
.bbl{border-radius:22px;padding:10px 14px}
.inp-area{padding:0 14px}

/* 5. 設定頁：全頁、整體文字靠左、玻璃卡片層次 */
#setting-overlay.modal-overlay{
  background:radial-gradient(60% 34% at 0% 0%,rgba(255,214,120,.42),transparent 70%),var(--cream);
  backdrop-filter:blur(22px) saturate(170%);-webkit-backdrop-filter:blur(22px) saturate(170%);
  align-items:stretch;justify-content:flex-start;opacity:0;transform:translate3d(0,28px,0);
  transition:opacity .3s ease,transform .6s var(--ease-spring),visibility .3s
}
#setting-overlay.modal-overlay.show{opacity:1;transform:none}
#setting-overlay,#setting-overlay *{text-align:left}
#setting-overlay .set-card{transform:none!important;background:none;box-shadow:none;justify-content:flex-start;padding:calc(12px + env(safe-area-inset-top)) 20px calc(28px + env(safe-area-inset-bottom))}
#setting-overlay .set-inner-wrap{max-width:560px;width:100%;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;border:none;box-shadow:none;padding:0;border-radius:0;display:flex;flex-direction:column;gap:12px}
#setting-overlay .set-win-h{display:grid;grid-template-columns:36px 1fr;gap:10px;align-items:center;margin-bottom:6px}
#setting-overlay .set-t{font-size:22px}
#setting-overlay .set-close:hover{transform:scale(1.08)}
#setting-overlay .set-item{
  background:var(--glass-sheen),var(--bg-card);
  backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);
  border:var(--glass-border);box-shadow:var(--glass-shadow);
  border-radius:20px;padding:14px 16px;margin:0;position:relative
}
#setting-overlay .set-item::after{
  content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;
  background:linear-gradient(135deg,rgba(255,255,255,.95),transparent 45%,rgba(255,255,255,.72));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)
}
#setting-overlay .set-item:nth-child(2){display:flex!important;align-items:center;gap:16px;background:none;border:none;box-shadow:none;padding:4px 0 6px}
#setting-overlay .set-item:nth-child(2)::after{display:none}
#setting-overlay .av-zone{margin:0}
#setting-overlay .av-btn{width:84px;height:84px;border:2px solid #fff;box-shadow:0 4px 14px rgba(61,44,26,.18)}
#setting-overlay .fi{background:var(--bg-input-f);border-radius:14px}
#setting-overlay .theme-options{flex-direction:column;gap:2px}
#setting-overlay .t-opt{display:flex;justify-content:flex-start;align-items:center;gap:8px;width:100%;border:none;background:transparent;box-shadow:none;border-radius:12px;padding:11px 12px;color:var(--brown);font-weight:500}
#setting-overlay .t-opt.active{background:var(--gold-p);color:var(--gold);box-shadow:none;font-weight:700}
#setting-overlay .t-opt.active::after{content:'✓';margin-left:auto}
#setting-overlay .set-inner-wrap>div:last-child{margin-top:6px}
#setting-overlay .set-inner-wrap>div:last-child .pill{text-align:center}
#setting-overlay .set-inner-wrap>div:last-child .pill.sec{color:#C0392B}
#setting-overlay.show .set-inner-wrap>*{animation:lgIn .6s var(--ease-spring) both}
@keyframes lgIn{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:none}}

@media (prefers-reduced-motion:reduce){
  .seed,.seed i,.xmas-flake{animation:none!important}
  #setting-overlay.modal-overlay,#setting-overlay.modal-overlay.show{transform:none!important;transition:opacity .2s!important}
  #setting-overlay.show .set-inner-wrap>*{animation:none!important}
}
`;
var st = document.createElement('style');
st.id = 'lg-patch';
st.textContent = css;
document.head.appendChild(st);

/* 聖誕節飄雪層 */
var snow = document.createElement('div');
snow.id = 'lg-xmas-snow';
snow.setAttribute('aria-hidden', 'true');
var flakes = '';
for(var i = 0; i < 24; i++){
  var left = (i * 4.2 + (i % 3) * 1.4).toFixed(1);
  var fd = (7 + (i % 6) * 1.8).toFixed(1);
  var fdelay = (-((i * 1.1) % 8)).toFixed(1);
  var fx = ((i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14));
  var sz = 12 + (i % 4) * 4;
  flakes += '<span class="xmas-flake" style="left:' + left + '%;font-size:' + sz + 'px;--fd:' + fd + 's;--fdelay:' + fdelay + 's;--fx:' + fx + 'px;">❄</span>';
}
snow.innerHTML = flakes;
document.body.appendChild(snow);

/* 主題切換 API */
function setFestivalTheme(mode){
  var fest = FESTIVALS[mode] ? mode : 'default';
  if(fest === 'default') document.documentElement.removeAttribute('data-festival');
  else document.documentElement.setAttribute('data-festival', fest);
  try{ localStorage.setItem(FEST_KEY, fest); }catch(_){}
  ['default','christmas'].forEach(function(k){
    var btn = document.getElementById('fest-' + k);
    if(btn) btn.classList.toggle('active', k === fest);
  });
}
window.setFestivalTheme = setFestivalTheme;
window.DANDELION_FESTIVALS = FESTIVALS;

/* 在設定頁注入「節日主題」區塊（文字靠左） */
function injectFestivalSetting(){
  var inner = document.querySelector('#setting-overlay .set-inner-wrap');
  if(!inner || document.getElementById('fest-set-item')) return;
  var item = document.createElement('div');
  item.className = 'set-item';
  item.id = 'fest-set-item';
  item.innerHTML =
    '<div class="set-lbl">節日主題</div>' +
    '<div class="theme-options">' +
      '<button type="button" class="t-opt" id="fest-default" onclick="setFestivalTheme(\'default\')">預設（保留原背景）</button>' +
      '<button type="button" class="t-opt" id="fest-christmas" onclick="setFestivalTheme(\'christmas\')">聖誕節 🎄</button>' +
    '</div>';
  var items = inner.querySelectorAll('.set-item');
  if(items.length >= 2){
    inner.insertBefore(item, items[items.length - 1].nextSibling);
  }else{
    inner.appendChild(item);
  }
  var saved = 'default';
  try{ saved = localStorage.getItem(FEST_KEY) || 'default'; }catch(_){}
  setFestivalTheme(saved);
}

/* 設置頁返回與開啟包裝 */
var ov = document.getElementById('setting-overlay');
if(ov){
  ov.removeAttribute('onclick');
  var sc = ov.querySelector('.set-card'); if(sc) sc.removeAttribute('onclick');
  var h = ov.querySelector('.set-h');
  if(h){
    h.className = 'set-h set-win-h';
    h.innerHTML = '<button class="set-close" aria-label="返回">❮</button><div class="set-t">個人設置</div>';
    h.firstChild.onclick = function(){ ov.classList.remove('show'); };
  }
  injectFestivalSetting();
  var origOpen = window.openSetting;
  window.openSetting = function(){
    if(typeof origOpen === 'function') origOpen();
    else if(typeof toggleMobMenu === 'function'){
      toggleMobMenu(false);
      document.getElementById('set-bio').value = myBio || '';
      document.getElementById('set-pwd').value = '';
      if(myAv){ var im = document.getElementById('set-av-img'); im.src = myAv; im.style.display = 'block'; }
      ov.classList.add('show');
    }
    injectFestivalSetting();
  };
}

/* 果凍彈簧 */
(function(){
  var SEL = '.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.set-close,.like-btn,.g-item,.post-card,.bbl',
      K = 2*Math.PI/.45, Z = .55, act = new Map(), raf = 0, last = 0;
  function aim(o,e){var m = Math.min(28,Math.max(o.w,o.h)*.3); o.tx = cl((e.clientX-o.cx)*.3,-m,m); o.ty = cl((e.clientY-o.cy)*.3,-m,m);}
  function go(){if(!raf){last = performance.now(); raf = requestAnimationFrame(tick);}}
  function tick(t){
    raf = 0; var dt = Math.min(.033,(t-last)/1000||.016); last = t;
    act.forEach(function(o,el){
      ['x','y','s'].forEach(function(k){var v='v'+k,a=-K*K*(o[k]-o['t'+k])-2*Z*K*o[v]; o[v]+=a*dt; o[k]+=o[v]*dt;});
      if(!o.down && Math.abs(o.x)<.05 && Math.abs(o.y)<.05 && Math.abs(o.s-1)<.003 && Math.abs(o.vx)+Math.abs(o.vy)+Math.abs(o.vs)<.05){
        el.style.removeProperty('transform'); el.classList.remove('lq'); act.delete(el); return;
      }
      el.style.setProperty('transform','translate3d('+o.x.toFixed(2)+'px,'+o.y.toFixed(2)+'px,0) scale('+(o.s*(1+Math.abs(o.x)/o.w*1.2)).toFixed(4)+','+(o.s*(1+Math.abs(o.y)/o.h*1.2)).toFixed(4)+')','important');
    });
    if(act.size) go();
  }
  addEventListener('pointerdown',function(e){
    if(RM.matches || !e.target.closest) return; var el = e.target.closest(SEL); if(!el) return;
    var o = act.get(el);
    if(!o){var r=el.getBoundingClientRect(); o={w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2,x:0,y:0,vx:0,vy:0,s:1,vs:0,tx:0,ty:0,ts:1}; act.set(el,o);}
    o.down=1; o.ts=.93; aim(o,e); el.style.animation='none'; el.classList.add('lq'); go();
  },{passive:true});
  addEventListener('pointermove',function(e){act.forEach(function(o){if(o.down)aim(o,e);});},{passive:true});
  function up(){act.forEach(function(o){if(o.down){o.down=0;o.tx=o.ty=0;o.ts=1;o.vs+=2;}}); go();}
  addEventListener('pointerup',up); addEventListener('pointercancel',up);
})();

/* 折射（Chrome / Edge） */
(function(){
  if(!window.CSS || !CSS.supports('backdrop-filter','url(#a) blur(1px)') || !window.ResizeObserver) return;
  var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg');
  svg.setAttribute('width',0); svg.setAttribute('height',0); svg.style.cssText='position:absolute;pointer-events:none'; document.body.appendChild(svg);
  var LENS='.inp-area .inp-row,.my-chip,.desktop-nav,.bk-btn,.mob-menu-btn,.mob-menu-pop,.usr-row,.post-card,.m-hdr .pill,.admin-card';
  function map(w,h,rad,B){
    var q=.5,cw=Math.max(2,Math.round(w*q)),ch=Math.max(2,Math.round(h*q)),c=document.createElement('canvas');
    c.width=cw; c.height=ch;
    var x=c.getContext('2d'),im=x.createImageData(cw,ch),d=im.data,hw=cw/2,hh=ch/2,R=Math.min(rad*q,hw,hh),b=B*q;
    for(var j=0;j<ch;j++)for(var i=0;i<cw;i++){
      var dx=i+.5-hw,dy=j+.5-hh,qx=Math.abs(dx)-(hw-R),qy=Math.abs(dy)-(hh-R),ox=Math.max(qx,0),oy=Math.max(qy,0),L=Math.hypot(ox,oy),
          sd=L+Math.min(Math.max(qx,qy),0)-R,nx,ny,sx=dx<0?-1:1,sy=dy<0?-1:1;
      if(L>0){nx=ox/L*sx;ny=oy/L*sy}else if(qx>qy){nx=sx;ny=0}else{nx=0;ny=sy}
      var t=Math.max(0,1+sd/b),m=t*t,k=(j*cw+i)*4;
      d[k]=128+nx*m*127;d[k+1]=128+ny*m*127;d[k+2]=128;d[k+3]=255;
    }
    x.putImageData(im,0,0); return c.toDataURL();
  }
  function lens(el){
    var w=el.offsetWidth,h=el.offsetHeight; if(w<20||h<20) return;
    var r=Math.round(Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,h/2)),id='lg'+w+'x'+h+'r'+r;
    if(!svg.querySelector('#'+id)){
      var f=document.createElementNS(NS,'filter'); f.id=id; f.setAttribute('color-interpolation-filters','sRGB'); f.setAttribute('filterUnits','userSpaceOnUse');
      f.setAttribute('x',0); f.setAttribute('y',0); f.setAttribute('width',w); f.setAttribute('height',h);
      f.innerHTML='<feImage result="m" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="'+Math.min(44,h*.5).toFixed(0)+'" xChannelSelector="R" yChannelSelector="G"/>';
      f.firstChild.setAttribute('href',map(w,h,r,Math.min(26,Math.min(w,h)/2))); svg.appendChild(f);
    }
    el.style.backdropFilter='url(#'+id+') blur(2.5px) saturate(2.1)';
  }
  var ro=new ResizeObserver(function(es){es.forEach(function(e){lens(e.target);});});
  function scan(n){if(n.matches&&n.matches(LENS))ro.observe(n); if(n.querySelectorAll)n.querySelectorAll(LENS).forEach(function(e){ro.observe(e);});}
  scan(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n);});});}).observe(document.body,{childList:true,subtree:true});
})();

/* 打字光暈 */
(function(){
  var row=document.querySelector('.inp-area .inp-row'),ta=document.getElementById('msg-ta'),snd=document.getElementById('snd-btn'),lvl=0,run=0;
  if(!row||!ta) return;
  function tick(t){var f=document.activeElement===ta?.18+.07*Math.sin(t/420):0; lvl=Math.max(lvl*.93,f); row.style.setProperty('--lvl',lvl.toFixed(3)); run=(lvl>.01||f)?requestAnimationFrame(tick):0;}
  function kick(a){if(RM.matches)return; lvl=Math.min(1,lvl+a); if(!run)run=requestAnimationFrame(tick);}
  ta.addEventListener('input',function(){kick(.3+Math.random()*.25);});
  ta.addEventListener('focus',function(){kick(0);}); ta.addEventListener('blur',function(){kick(0);});
  if(snd)snd.addEventListener('click',function(){kick(1);});
})();
})();
