/* 蒲公英 2.0 液體玻璃＋WebGL2 側邊欄透鏡＋節日主題補丁 (v14)
   用法：在 index.html 最底部加一行：<script src="lg-patch.js"></script> */
(function(){
var RM = matchMedia('(prefers-reduced-motion: reduce)');
var cl = function(v,a,b){return Math.max(a,Math.min(b,v))};
document.title = '蒲公英 2.0';

var FEST_KEY = 'dandelion_festival_theme';
var FESTIVALS = {
  'default': { label: '預設', badge: '' },
  'christmas': { label: '聖誕節 🎄', badge: '🎄' }
};

var css = `
/* 1. 清透液體玻璃：中央清透、邊緣折射、無白色反光塊 */
.scr,.mw{will-change:auto!important}
:root{
  --glass-blur:blur(1.5px) saturate(195%);
  --bg-card:rgba(255,255,255,.08);
  --bg-btn:rgba(255,255,255,.10);
  --bg-btn-pri:rgba(212,160,23,.28);
  --bg-input:rgba(255,255,255,.06);
  --bg-input-f:rgba(255,255,255,.14);
  --bg-hdr:rgba(255,255,255,.06);
  --bbl-other:rgba(255,255,255,.10);
  --bbl-self:rgba(255,244,208,.18);
  --glass-border:1px solid rgba(255,255,255,.48);
  --glass-sheen:none;
  --glass-shadow:
    0 10px 26px -12px rgba(61,44,26,.18),
    inset 0 0 0 0.5px rgba(255,255,255,.38);
}
[data-theme="dark"]{
  --bg-card:rgba(255,255,255,.05);
  --bg-btn:rgba(255,255,255,.07);
  --bg-btn-pri:rgba(232,184,75,.24);
  --bg-input:rgba(255,255,255,.05);
  --bg-input-f:rgba(255,255,255,.10);
  --bg-hdr:rgba(20,14,9,.18);
  --bbl-other:rgba(255,255,255,.06);
  --bbl-self:rgba(232,184,75,.14);
  --glass-border:1px solid rgba(255,235,195,.26);
  --glass-sheen:none;
  --glass-shadow:
    0 12px 30px -12px rgba(0,0,0,.55),
    inset 0 0 0 0.5px rgba(255,235,195,.20);
}
@supports (transition-timing-function:linear(0,1)){
  :root{--ease-spring:linear(0,.18 7%,.62 15%,1.02 25%,1.14 33%,1.1 40%,.97 53%,.96 60%,1.01 75%,1)}
}

/* 徹底移除會造成「白白一坨反光」的 ::after 遮罩 */
button::after,.my-chip::after,.usr-row::after,.post-card::after,.pill.sec::after,.bk-btn::after,.mob-menu-btn::after,.mob-menu-pop::after,.desktop-nav::after,.inp-row::after,.admin-card::after,.liquid-glass-modal::after,.card::after{
  display:none!important;
}

/* 強制套用液體玻璃到所有按鈕與卡片容器 */
button,
.pill,.pill.sec,.nb,.bk-btn,.snd-btn,.att-btn,.mob-menu-btn,.set-close,.reply-bar-close,.t-opt,.action-btn,.like-btn,.del-post-btn,.c-btn,
.my-chip,.mob-drawer-item,.msg-opts-btn,.file-dl,
.usr-row,.post-card,.mob-menu-pop,.inp-row,.admin-card,.liquid-glass-modal,.card,.m-hdr,.c-hdr,.reply-bar,.gif-panel{
  background:var(--bg-btn)!important;
  backdrop-filter:var(--glass-blur);
  -webkit-backdrop-filter:var(--glass-blur);
  border:var(--glass-border)!important;
  box-shadow:var(--glass-shadow)!important;
}
.usr-row,.post-card,.mob-menu-pop,.inp-row,.admin-card,.liquid-glass-modal,.card,.m-hdr,.c-hdr,.reply-bar,.gif-panel{
  background:var(--bg-card)!important;
}
button,.my-chip,.mob-drawer-item,.msg-opts-btn,.file-dl{position:relative;}
button:not(.pill):not(.nb):not(.bk-btn):not(.snd-btn):not(.att-btn):not(.mob-menu-btn):not(.set-close):not(.reply-bar-close):not(.t-opt):not(.action-btn):not(.like-btn):not(.del-post-btn){
  border-radius:999px;
  padding:6px 12px;
}

/* 主要動作按鈕：半透明有色液體玻璃 */
.pill.pri,.nb,.snd-btn{
  background:var(--bg-btn-pri)!important;
  color:var(--brown)!important;
  border:1px solid rgba(212,160,23,.55)!important;
  box-shadow:0 10px 24px -10px rgba(212,160,23,.35),inset 0 0 0 0.5px rgba(255,255,255,.45)!important;
}
[data-theme="dark"] .pill.pri,[data-theme="dark"] .nb,[data-theme="dark"] .snd-btn{
  color:#FFF6E0!important;
  border-color:rgba(245,211,130,.50)!important;
}
.nb svg,.snd-btn svg{fill:currentColor!important;}
.pill.sec,.bk-btn,.att-btn,.mob-menu-btn,.set-close,.reply-bar-close,.action-btn,.like-btn{color:var(--brown);}
.del-post-btn{color:#C0392B!important;border-color:rgba(192,57,43,.45)!important;background:rgba(192,57,43,.10)!important;}
.like-btn.liked{color:#E74C3C!important;}

.usr-row.grp{background:rgba(232,184,75,.12)!important;border:1px solid rgba(232,184,75,.45)!important;}
.bbl{backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);border:var(--glass-border);box-shadow:var(--glass-shadow);}
.mw.self{align-self:flex-end!important;align-items:flex-end!important;}
.mw.other{align-self:flex-start!important;align-items:flex-start!important;}
.mw.self .mw-row{flex-direction:row-reverse!important;}
.mw.self .bbl{background:var(--bbl-self)!important;}
.mw.other .bbl{background:var(--bbl-other)!important;}

/* 2. 側邊欄 GlassTabs（對齊 Liquid Glass UI：靜止白/深膠囊，按住或滑動時化開為 WebGL2 折射透鏡） */
#dnav-indicator{display:none!important;}
.desktop-nav{
  background:rgba(255,255,255,.32)!important;
  backdrop-filter:blur(16px) saturate(190%)!important;
  -webkit-backdrop-filter:blur(16px) saturate(190%)!important;
  border:1px solid rgba(255,255,255,.55)!important;
  box-shadow:0 12px 30px -10px rgba(61,44,26,.18),inset 0 1px 0 rgba(255,255,255,.65)!important;
  overflow:visible!important;
  isolation:isolate;
  user-select:none;
  -webkit-user-select:none;
}
[data-theme="dark"] .desktop-nav{
  background:rgba(38,28,18,.48)!important;
  border:1px solid rgba(255,235,195,.22)!important;
  box-shadow:0 14px 34px -10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,235,195,.18)!important;
}
[data-festival="christmas"] .desktop-nav{
  background:rgba(20,36,48,.42)!important;
  border:1px solid rgba(255,255,255,.30)!important;
}
.desktop-nav .dtab-btn{
  position:relative;
  z-index:2;
  color:var(--bm);
  transition:none!important;
}
.desktop-nav .dtab-btn.active{color:var(--gold);}
.desktop-nav.lg-moving .dtab-btn.active{color:var(--bm);}
.lg-dnav-rest{
  position:absolute;
  top:8px;left:7px;
  width:calc(100% - 14px);
  height:calc((100% - 16px) / 3);
  border-radius:36px;
  background:rgba(255,255,255,.88);
  box-shadow:0 4px 14px -4px rgba(61,44,26,.18);
  pointer-events:none;
  z-index:1;
  transition:opacity .16s ease;
  will-change:transform,opacity;
}
[data-theme="dark"] .lg-dnav-rest{
  background:rgba(82,62,40,.85);
  box-shadow:0 4px 16px -4px rgba(0,0,0,.5);
}
[data-festival="christmas"] .lg-dnav-rest{
  background:rgba(255,255,255,.22);
  border:1px solid rgba(255,255,255,.35);
}
.lg-dnav-webgl{
  position:absolute;
  top:-20px;left:-20px;
  width:calc(100% + 40px);
  height:calc(100% + 40px);
  pointer-events:none;
  z-index:5;
}

/* 3. 聖誕節背景層：預設透明保留原背景；聖誕節切換冬夜雪景並隱藏蒲公英 */
#lg-xmas-bg{
  position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0;
  transition:opacity .4s ease;
  background:
    radial-gradient(75% 50% at 50% 0%,rgba(255,215,150,.18),transparent 65%),
    linear-gradient(180deg,#162635 0%,#1F384A 55%,#264152 100%);
}
[data-theme="dark"][data-festival="christmas"] #lg-xmas-bg{
  background:linear-gradient(180deg,#0C1520 0%,#122230 60%,#182A38 100%);
}
[data-festival="christmas"] #lg-xmas-bg{opacity:1}
[data-festival="christmas"] #seeds,[data-festival="christmas"] #ambient-orbs{
  opacity:0!important;visibility:hidden!important;
}
#seeds,#ambient-orbs{transition:opacity .35s ease,visibility .35s ease}

#lg-xmas-snow{position:fixed;inset:0;z-index:2;pointer-events:none;overflow:hidden;display:none}
[data-festival="christmas"] #lg-xmas-snow{display:block}
.xmas-flake{position:absolute;top:-24px;color:rgba(255,255,255,.9);animation:xmasFall var(--fd,9s) linear var(--fdelay,0s) infinite;will-change:transform}
@keyframes xmasFall{
  0%{transform:translate3d(0,-24px,0) rotate(0deg);opacity:0}
  12%{opacity:.92}
  88%{opacity:.82}
  100%{transform:translate3d(var(--fx,36px),106vh,0) rotate(320deg);opacity:0}
}

[data-festival="christmas"]{
  --cream:#182937;
  --brown:#F7F5EE;
  --bm:#DCE6E2;
  --bl:#A9C0B9;
  --gold:#E05A52;
  --gold-l:#F27D72;
  --gold-p:rgba(224,90,82,.20);
  --bg-card:rgba(255,255,255,.07);
  --bg-btn:rgba(255,255,255,.09);
  --bg-btn-pri:rgba(46,138,102,.34);
  --bg-hdr:rgba(20,36,48,.22);
  --glass-border:1px solid rgba(255,255,255,.34);
}
[data-festival="christmas"] .big-title::after{content:'2.0 · 🎄';background:linear-gradient(145deg,#E05A52,#B83630);}
[data-festival="christmas"] .pill.pri,[data-festival="christmas"] .nb,[data-festival="christmas"] .snd-btn{
  color:#FFFFFF!important;border:1px solid rgba(130,230,185,.48)!important;box-shadow:0 8px 22px -8px rgba(20,70,52,.45)!important;
}
[data-festival="christmas"] .usr-row.grp{background:rgba(46,138,102,.16)!important;border:1px solid rgba(255,255,255,.34)!important;}
[data-festival="christmas"] .dtab-btn.active{color:#FFE3DF}

.lg-snowcap{position:absolute;top:-6px;left:4%;right:4%;height:13px;pointer-events:none;display:none;z-index:4;}
[data-festival="christmas"] .lg-snowcap{display:block}
.lg-snowcap svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 1px 2px rgba(10,22,34,.28));}
[data-festival="christmas"] button,[data-festival="christmas"] .my-chip,[data-festival="christmas"] .msg-opts-btn{overflow:visible;}

/* 4. 2.0 排版與果凍 */
button,.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.post-card,.bbl{
  transition:background .3s,box-shadow .3s,opacity .2s,color .2s,border-color .2s,transform .35s var(--ease-spring)
}
.lq{transition-property:background,box-shadow,opacity,color,border-color!important}
.inp-row{isolation:isolate}
.inp-row::before{
  content:'';position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;
  opacity:var(--lvl,0);transform:scale(calc(1 + var(--lvl,0)*.05));
  background:radial-gradient(70px 44px at 18% 55%,rgba(255,90,165,.45),transparent),
             radial-gradient(80px 44px at 52% 45%,rgba(154,91,255,.38),transparent),
             radial-gradient(70px 44px at 86% 55%,rgba(255,154,60,.45),transparent)
}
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

/* 5. 設定頁：全頁、整體文字靠左、清透玻璃卡片與玻璃按鈕 */
#setting-overlay.modal-overlay{
  background:rgba(253,250,242,.72);
  backdrop-filter:blur(18px) saturate(165%);-webkit-backdrop-filter:blur(18px) saturate(165%);
  align-items:stretch;justify-content:flex-start;opacity:0;transform:translate3d(0,28px,0);
  transition:opacity .3s ease,transform .6s var(--ease-spring),visibility .3s
}
[data-theme="dark"] #setting-overlay.modal-overlay{background:rgba(26,18,11,.80);}
[data-festival="christmas"] #setting-overlay.modal-overlay{background:rgba(22,38,53,.80);}
#setting-overlay.modal-overlay.show{opacity:1;transform:none}
#setting-overlay,#setting-overlay *{text-align:left}
#setting-overlay .set-card{transform:none!important;background:none;box-shadow:none;justify-content:flex-start;padding:calc(12px + env(safe-area-inset-top)) 20px calc(28px + env(safe-area-inset-bottom))}
#setting-overlay .set-inner-wrap{max-width:560px;width:100%;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;border:none;box-shadow:none;padding:0;border-radius:0;display:flex;flex-direction:column;gap:12px}
#setting-overlay .set-win-h{display:grid;grid-template-columns:36px 1fr;gap:10px;align-items:center;margin-bottom:6px}
#setting-overlay .set-t{font-size:22px}
#setting-overlay .set-close:hover{transform:scale(1.08)}
#setting-overlay .set-item{
  background:var(--bg-card);backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);
  border:var(--glass-border);box-shadow:var(--glass-shadow);border-radius:20px;padding:14px 16px;margin:0;position:relative
}
#setting-overlay .set-item:nth-child(2){display:flex!important;align-items:center;gap:16px;background:none;border:none;box-shadow:none;padding:4px 0 6px}
#setting-overlay .av-zone{margin:0}
#setting-overlay .av-btn{width:84px;height:84px;border:2px solid rgba(255,255,255,.75)}
#setting-overlay .fi{background:var(--bg-input-f);border-radius:14px}
#setting-overlay .theme-options{flex-direction:column;gap:6px}
#setting-overlay .t-opt{display:flex;justify-content:flex-start;align-items:center;gap:8px;width:100%;border-radius:14px;padding:11px 14px;color:var(--brown);font-weight:500}
#setting-overlay .t-opt.active{background:var(--gold-p)!important;color:var(--gold)!important;border-color:var(--gold)!important;font-weight:700}
#setting-overlay .t-opt.active::after{content:'✓';margin-left:auto}
#setting-overlay .set-inner-wrap>div:last-child{margin-top:6px}
#setting-overlay .set-inner-wrap>div:last-child .pill{text-align:center}
#setting-overlay .set-inner-wrap>div:last-child .pill.sec{color:#C0392B!important}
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

/* 聖誕節背景層 & 飄雪層 */
var xmasBg = document.createElement('div');
xmasBg.id = 'lg-xmas-bg';
xmasBg.setAttribute('aria-hidden', 'true');
document.body.insertBefore(xmasBg, document.body.firstChild);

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

/* 每個按鈕加上 SVG 積雪帽 */
var BTN_SEL = 'button,.my-chip,.msg-opts-btn';
function makeSnowCapSvg(){
  return '<svg viewBox="0 0 120 18" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M2,13 C12,13 16,5 28,6 C38,7 43,12 56,8 C69,4 78,11 91,7 C102,4 110,10 118,12 L118,16 C104,17 92,15 76,16 C58,17 42,15 24,16 C12,17 6,16 2,16 Z" fill="#FFFFFF" fill-opacity="0.95"/>' +
    '</svg>';
}
function attachSnowCaps(root){
  if(!root || !root.querySelectorAll) return;
  var els = root.querySelectorAll(BTN_SEL);
  for(var j = 0; j < els.length; j++){
    var el = els[j];
    if(el.querySelector('.lg-snowcap')) continue;
    var cap = document.createElement('span');
    cap.className = 'lg-snowcap';
    cap.innerHTML = makeSnowCapSvg();
    el.appendChild(cap);
  }
}

/* 主題切換 API */
var onThemeOrFestChange = [];
function notifyVisualChange(){ onThemeOrFestChange.forEach(function(fn){ try{ fn(); }catch(_){} }); }

function setFestivalTheme(mode){
  var fest = FESTIVALS[mode] ? mode : 'default';
  if(fest === 'default') document.documentElement.removeAttribute('data-festival');
  else{
    document.documentElement.setAttribute('data-festival', fest);
    attachSnowCaps(document.body);
  }
  try{ localStorage.setItem(FEST_KEY, fest); }catch(_){}
  ['default','christmas'].forEach(function(k){
    var btn = document.getElementById('fest-' + k);
    if(btn) btn.classList.toggle('active', k === fest);
  });
  notifyVisualChange();
}
window.setFestivalTheme = setFestivalTheme;
window.DANDELION_FESTIVALS = FESTIVALS;

/* 監聽 data-theme 變更，通知 WebGL2 透鏡重繪文字顏色 */
if(window.MutationObserver){
  new MutationObserver(notifyVisualChange).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme', 'data-festival']
  });
}

/* 在設定頁注入「節日主題」區塊 */
function injectFestivalSetting(){
  var inner = document.querySelector('#setting-overlay .set-inner-wrap');
  if(!inner || document.getElementById('fest-set-item')) return;
  var item = document.createElement('div');
  item.className = 'set-item';
  item.id = 'fest-set-item';
  item.innerHTML =
    '<div class="set-lbl">節日主題</div>' +
    '<div class="theme-options">' +
      '<button type="button" class="t-opt" id="fest-default" onclick="setFestivalTheme(\'default\')">預設</button>' +
      '<button type="button" class="t-opt" id="fest-christmas" onclick="setFestivalTheme(\'christmas\')">聖誕節 🎄</button>' +
    '</div>';
  var items = inner.querySelectorAll('.set-item');
  if(items.length >= 2) inner.insertBefore(item, items[items.length - 1].nextSibling);
  else inner.appendChild(item);
  var saved = 'default';
  try{ saved = localStorage.getItem(FEST_KEY) || 'default'; }catch(_){}
  setFestivalTheme(saved);
}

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
    attachSnowCaps(ov);
  };
}

if(window.MutationObserver){
  new MutationObserver(function(ms){
    if(document.documentElement.getAttribute('data-festival') !== 'christmas') return;
    ms.forEach(function(m){
      m.addedNodes.forEach(function(n){
        if(n.nodeType === 1){
          if(n.matches && n.matches(BTN_SEL)) attachSnowCaps(n.parentNode || document.body);
          attachSnowCaps(n);
        }
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
}

/* ============================================================================
   真正的 WebGL2 GlassTabs 側邊欄滑動透鏡（跨 Chrome / Safari / iOS / Firefox）
   - 靜止時：乾淨膠囊停在選中項背後
   - 按住 / 拖曳 / 切換時：膠囊淡出，真正的 WebGL2 折射透鏡膨脹打開，
     將底下的「💬 聊天 / 🌍 動態牆 / 🎨 白板」即時放大、邊緣彎曲並帶出色散與微高光！
   ============================================================================ */
(function initSidebarWebGLTabs(){
  var navEl = document.getElementById('desktop-nav');
  if(!navEl) return;
  var tabs = [
    { id: 'chat',  icon: '💬', label: '聊天' },
    { id: 'feed',  icon: '🌍', label: '動態牆' },
    { id: 'board', icon: '🎨', label: '白板' }
  ];

  /* 靜止態高亮膠囊 */
  var restEl = document.createElement('div');
  restEl.className = 'lg-dnav-rest';
  navEl.insertBefore(restEl, navEl.firstChild);

  /* WebGL2 覆蓋畫布（四邊多留 20px 讓膨脹透鏡與柔影不被裁切） */
  var PAD = 20;
  var glCanvas = document.createElement('canvas');
  glCanvas.className = 'lg-dnav-webgl';
  navEl.appendChild(glCanvas);

  var gl = glCanvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true });
  var bgCanvas = document.createElement('canvas');
  var bgCtx = bgCanvas.getContext('2d');

  var prog = null, tex = null, uLoc = {};
  var cw = 126, ch = 410, dpr = Math.min(2, window.devicePixelRatio || 1);

  if(gl){
    var vsSrc = `#version 300 es
      in vec2 a_pos;
      out vec2 v_uv;
      void main(){
        v_uv = a_pos * 0.5 + 0.5;
        v_uv.y = 1.0 - v_uv.y;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }`;
    var fsSrc = `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 outColor;
      uniform sampler2D u_tex;
      uniform vec2 u_res;
      uniform vec2 u_center;
      uniform vec2 u_half;
      uniform float u_rad;
      uniform float u_open;
      uniform float u_dark;

      float sdRoundBox(vec2 p, vec2 b, float r){
        vec2 q = abs(p) - b + vec2(r);
        return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
      }

      void main(){
        if(u_open < 0.005){ outColor = vec4(0.0); return; }
        vec2 px = v_uv * u_res;
        vec2 p = px - u_center;
        float sd = sdRoundBox(p, u_half, u_rad);

        /* 柔和外陰影 */
        if(sd > 0.0){
          float sh = exp(-sd * 0.16) * 0.22 * u_open;
          float shY = sdRoundBox(p - vec2(0.0, 5.0), u_half, u_rad);
          float drop = smoothstep(14.0, 0.0, max(shY, 0.0)) * 0.18 * u_open;
          float a = clamp(sh + drop, 0.0, 0.35);
          outColor = vec4(0.0, 0.0, 0.0, a);
          return;
        }

        /* 邊緣法線（分析梯度） */
        float eps = 1.2;
        vec2 grad = vec2(
          sdRoundBox(p + vec2(eps, 0.0), u_half, u_rad) - sdRoundBox(p - vec2(eps, 0.0), u_half, u_rad),
          sdRoundBox(p + vec2(0.0, eps), u_half, u_rad) - sdRoundBox(p - vec2(0.0, eps), u_half, u_rad)
        );
        vec2 n = normalize(grad + vec2(1e-5));

        float edge = -sd;
        float rimW = min(u_half.x, u_half.y) * 0.56;
        float t = clamp(1.0 - edge / rimW, 0.0, 1.0);
        /* Snell 彎折曲線：邊緣大幅折射，中央平滑放大 */
        float bend = pow(t, 2.2) * 20.0 * u_open;
        vec2 mag = -(p / max(u_half, vec2(1.0))) * 4.5 * u_open;
        vec2 disp = (n * bend + mag) / u_res;

        /* RGB 色散（Chromatic Dispersion） */
        vec2 uvR = clamp(v_uv + disp * 1.12, vec2(0.002), vec2(0.998));
        vec2 uvG = clamp(v_uv + disp * 1.00, vec2(0.002), vec2(0.998));
        vec2 uvB = clamp(v_uv + disp * 0.88, vec2(0.002), vec2(0.998));

        vec4 sR = texture(u_tex, uvR);
        vec4 sG = texture(u_tex, uvG);
        vec4 sB = texture(u_tex, uvB);
        vec3 col = vec3(sR.r, sG.g, sB.b);
        float texA = max(sG.a, max(sR.a, sB.a));

        /* 細膩玻璃邊緣 Fresnel 高光（只勾勒 2px 細邊，絕不成一坨白塊） */
        float rimLine = smoothstep(3.2, 0.0, edge);
        float dirLight = clamp(dot(n, normalize(vec2(-0.65, -0.75))) * 0.5 + 0.5, 0.0, 1.0);
        float spec = rimLine * (0.35 + 0.55 * dirLight) * u_open;

        vec3 glassTint = mix(vec3(1.0, 0.99, 0.96), vec3(0.95, 0.88, 0.76), u_dark);
        col = mix(glassTint * (u_dark > 0.5 ? 0.22 : 0.92), col, clamp(texA, 0.0, 1.0));
        col += vec3(1.0) * spec * (u_dark > 0.5 ? 0.55 : 0.72);

        /* 抗鋸齒外緣 */
        float aa = smoothstep(0.0, -1.4, sd);
        float finalA = clamp(max(texA * 0.98, 0.16 + rimLine * 0.55) * u_open * aa, 0.0, 1.0);
        outColor = vec4(col * finalA, finalA);
      }`;

    function compile(type, src){
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)){
        console.warn('LG shader error:', gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    }
    var vs = compile(gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if(vs && fs){
      prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if(gl.getProgramParameter(prog, gl.LINK_STATUS)){
        var buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
        var loc = gl.getAttribLocation(prog, 'a_pos');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

        tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        uLoc.res    = gl.getUniformLocation(prog, 'u_res');
        uLoc.center = gl.getUniformLocation(prog, 'u_center');
        uLoc.half   = gl.getUniformLocation(prog, 'u_half');
        uLoc.rad    = gl.getUniformLocation(prog, 'u_rad');
        uLoc.open   = gl.getUniformLocation(prog, 'u_open');
        uLoc.dark   = gl.getUniformLocation(prog, 'u_dark');
      } else {
        prog = null;
      }
    }
  }

  /* 將側邊欄的底色與 3 個頁籤（圖示＋中文字）畫進 Canvas2D 並上傳給 WebGL2 折射 */
  function paintSidebarTexture(){
    if(!gl || !prog) return;
    var w = navEl.offsetWidth || 86;
    var h = navEl.offsetHeight || 370;
    cw = w + PAD * 2;
    ch = h + PAD * 2;
    dpr = Math.min(2, window.devicePixelRatio || 1);

    if(glCanvas.width !== Math.round(cw * dpr) || glCanvas.height !== Math.round(ch * dpr)){
      glCanvas.width = Math.round(cw * dpr);
      glCanvas.height = Math.round(ch * dpr);
      bgCanvas.width = glCanvas.width;
      bgCanvas.height = glCanvas.height;
    }

    var cs = getComputedStyle(document.documentElement);
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var isXmas = document.documentElement.getAttribute('data-festival') === 'christmas';
    var goldCol = (cs.getPropertyValue('--gold') || '#D4A017').trim();
    var textCol = isXmas ? '#FFE3DF' : goldCol;
    var trackBg = isXmas ? 'rgba(20,36,48,0.68)' : (isDark ? 'rgba(38,28,18,0.82)' : 'rgba(253,250,242,0.84)');

    bgCtx.save();
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bgCtx.clearRect(0, 0, cw, ch);

    /* 繪製側邊欄圓角膠囊底 */
    var rx = PAD, ry = PAD, rw = w, rh = h, rr = Math.min(43, rw / 2);
    bgCtx.beginPath();
    bgCtx.moveTo(rx + rr, ry);
    bgCtx.arcTo(rx + rw, ry, rx + rw, ry + rh, rr);
    bgCtx.arcTo(rx + rw, ry + rh, rx, ry + rh, rr);
    bgCtx.arcTo(rx, ry + rh, rx, ry, rr);
    bgCtx.arcTo(rx, ry, rx + rw, ry, rr);
    bgCtx.closePath();
    bgCtx.fillStyle = trackBg;
    bgCtx.fill();

    /* 繪製 3 個頁籤的圖示與選中色文字（透鏡經過時直接放大並彎折這些標籤） */
    var innerTop = PAD + 8;
    var slotH = (h - 16) / 3;
    bgCtx.textAlign = 'center';
    bgCtx.textBaseline = 'middle';
    for(var i = 0; i < tabs.length; i++){
      var cy = innerTop + slotH * (i + 0.5);
      var cx = PAD + w / 2;
      bgCtx.font = '26px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      bgCtx.fillStyle = textCol;
      bgCtx.fillText(tabs[i].icon, cx, cy - 11);

      bgCtx.font = '700 12px "Noto Sans TC",sans-serif';
      bgCtx.fillStyle = textCol;
      bgCtx.fillText(tabs[i].label, cx, cy + 16);
    }
    bgCtx.restore();

    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgCanvas);
  }

  onThemeOrFestChange.push(paintSidebarTexture);
  if(window.ResizeObserver) new ResizeObserver(paintSidebarTexture).observe(navEl);
  setTimeout(paintSidebarTexture, 60);

  /* 彈簧物理引擎：位置、透鏡開合（pressOpen）、速度拉長 */
  function Spring1D(initial, response, damping){
    this.x = initial; this.v = 0; this.target = initial;
    var w = (2 * Math.PI) / response;
    this.k = w * w; this.c = 2 * damping * w;
  }
  Spring1D.prototype.step = function(dt){
    var f = -this.k * (this.x - this.target) - this.c * this.v;
    this.v += f * dt;
    this.x += this.v * dt;
    return this.x;
  };

  var posSpring  = new Spring1D(0, 0.36, 0.62);
  var openSpring = new Spring1D(0, 0.24, 0.68);
  var dragging = false, moved = false, startY = 0, activeIdx = 0;

  function rubberBand(val, min, max){
    if(val < min) return min - (1 - Math.exp(-(min - val) * 2.2)) * 0.22;
    if(val > max) return max + (1 - Math.exp(-(val - max) * 2.2)) * 0.22;
    return val;
  }
  function pointerToPos(clientY){
    var rect = navEl.getBoundingClientRect();
    var slotH = Math.max(1, (rect.height - 16) / 3);
    var raw = (clientY - rect.top - 8 - slotH / 2) / slotH;
    return rubberBand(raw, 0, 2);
  }
  function syncActiveIndex(tabName){
    for(var i = 0; i < tabs.length; i++){
      if(tabs[i].id === tabName){
        var changed = (i !== activeIdx);
        activeIdx = i;
        posSpring.target = i;
        if(changed && !RM.matches) openSpring.target = 1;
        break;
      }
    }
  }

  function wrapSwitchTab(){
    if(typeof window.switchTab === 'function' && !window.switchTab.__lgWebglWrapped){
      var origSwitch = window.switchTab;
      window.switchTab = function(tab){
        syncActiveIndex(tab);
        return origSwitch.apply(this, arguments);
      };
      window.switchTab.__lgWebglWrapped = true;
    }
  }
  wrapSwitchTab();
  window.addEventListener('DOMContentLoaded', wrapSwitchTab);

  /* 接管點擊與拖曳：按住瞬間透鏡立刻打開，上下拖曳即時跟手折射 */
  navEl.addEventListener('pointerdown', function(e){
    e.stopImmediatePropagation();
    paintSidebarTexture();
    dragging = true;
    moved = false;
    startY = e.clientY;
    openSpring.target = 1;
    try{ navEl.setPointerCapture(e.pointerId); }catch(_){}
    var p = pointerToPos(e.clientY);
    if(RM.matches) posSpring.x = posSpring.target = cl(Math.round(p), 0, 2);
    else posSpring.target = p;
  }, true);

  navEl.addEventListener('pointermove', function(e){
    if(!dragging) return;
    e.stopImmediatePropagation();
    if(Math.abs(e.clientY - startY) > 5) moved = true;
    var p = pointerToPos(e.clientY);
    posSpring.target = p;
    var previewIdx = cl(Math.round(p), 0, 2);
    tabs.forEach(function(t, i){
      var dt = document.getElementById('dtab-' + t.id);
      if(dt) dt.classList.toggle('active', i === previewIdx);
    });
  }, true);

  function finishDrag(e){
    if(!dragging) return;
    e.stopImmediatePropagation();
    dragging = false;
    try{ if(navEl.hasPointerCapture(e.pointerId)) navEl.releasePointerCapture(e.pointerId); }catch(_){}
    var targetIdx = cl(Math.round(pointerToPos(e.clientY)), 0, 2);
    posSpring.target = targetIdx;
    activeIdx = targetIdx;
    if(typeof window.switchTab === 'function') window.switchTab(tabs[targetIdx].id);
    if(moved){
      var swallow = function(ev){ ev.stopImmediatePropagation(); ev.preventDefault(); };
      navEl.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(function(){ navEl.removeEventListener('click', swallow, true); }, 80);
    }
  }
  navEl.addEventListener('pointerup', finishDrag, true);
  navEl.addEventListener('pointercancel', finishDrag, true);

  var lastT = performance.now();
  function renderLoop(now){
    var dt = Math.min((now - lastT) / 1000, 0.033);
    lastT = now;

    var pos = RM.matches ? posSpring.target : posSpring.step(dt);
    var settled = !dragging && Math.abs(pos - posSpring.target) < 0.03 && Math.abs(posSpring.v) < 0.08;
    if(settled) openSpring.target = 0;

    var open = RM.matches ? 0 : cl(openSpring.step(dt), 0, 1.12);
    var openClamped = cl(open, 0, 1);

    /* 靜止膠囊隨透鏡打開而淡出 */
    restEl.style.transform = 'translate3d(0,' + (pos * 100).toFixed(2) + '%,0)';
    restEl.style.opacity = (1 - openClamped).toFixed(3);
    navEl.classList.toggle('lg-moving', openClamped > 0.15);

    /* WebGL2 繪製透鏡 */
    if(gl && prog){
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if(openClamped > 0.005){
        var w = navEl.offsetWidth || 86;
        var h = navEl.offsetHeight || 370;
        var slotH = (h - 16) / 3;
        var cx = (PAD + w / 2) * dpr;
        var cy = (PAD + 8 + slotH * (pos + 0.5)) * dpr;

        var velStretch = 1 + Math.min(0.16, Math.abs(posSpring.v) * 0.018);
        var velSquash  = 1 - Math.min(0.08, Math.abs(posSpring.v) * 0.009);
        var swell = 1 + 0.14 * open;

        var hw = ((w - 14) * 0.5) * swell * velSquash * dpr;
        var hh = (slotH * 0.5) * swell * velStretch * dpr;
        var rad = Math.min(hw, hh) * 0.88;

        var isDark = (document.documentElement.getAttribute('data-theme') === 'dark' ||
                      document.documentElement.getAttribute('data-festival') === 'christmas') ? 1.0 : 0.0;

        gl.useProgram(prog);
        gl.uniform2f(uLoc.res, glCanvas.width, glCanvas.height);
        gl.uniform2f(uLoc.center, cx, cy);
        gl.uniform2f(uLoc.half, hw, hh);
        gl.uniform1f(uLoc.rad, rad);
        gl.uniform1f(uLoc.open, openClamped);
        gl.uniform1f(uLoc.dark, isDark);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    }
    requestAnimationFrame(renderLoop);
  }
  requestAnimationFrame(renderLoop);
})();

/* 全按鈕邊緣折射（Chrome / Edge） */
(function initRimRefraction(){
  if(!window.CSS || !CSS.supports('backdrop-filter','url(#a) blur(1px)') || !window.ResizeObserver) return;
  var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', 0); svg.setAttribute('height', 0);
  svg.style.cssText = 'position:absolute;pointer-events:none;width:0;height:0';
  document.body.appendChild(svg);

  var LENS = 'button,.pill,.nb,.bk-btn,.snd-btn,.att-btn,.mob-menu-btn,.set-close,.reply-bar-close,.t-opt,.action-btn,.like-btn,.del-post-btn,.c-btn,.my-chip,.mob-drawer-item,.msg-opts-btn,.file-dl,.inp-area .inp-row,.mob-menu-pop,.usr-row,.post-card,.admin-card,.card,#setting-overlay .set-item';

  function buildLensMap(w, h, rad, rimWidth){
    var q = .5, cw = Math.max(2, Math.round(w * q)), ch = Math.max(2, Math.round(h * q));
    var c = document.createElement('canvas'); c.width = cw; c.height = ch;
    var ctx = c.getContext('2d'), im = ctx.createImageData(cw, ch), d = im.data;
    var hw = cw / 2, hh = ch / 2, R = Math.min(rad * q, hw, hh), b = Math.max(2, rimWidth * q);
    for(var j = 0; j < ch; j++){
      for(var i = 0; i < cw; i++){
        var dx = i + .5 - hw, dy = j + .5 - hh;
        var qx = Math.abs(dx) - (hw - R), qy = Math.abs(dy) - (hh - R);
        var ox = Math.max(qx, 0), oy = Math.max(qy, 0), L = Math.hypot(ox, oy);
        var sd = L + Math.min(Math.max(qx, qy), 0) - R;
        var nx, ny, sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
        if(L > 0){ nx = ox / L * sx; ny = oy / L * sy; }
        else if(qx > qy){ nx = sx; ny = 0; }
        else{ nx = 0; ny = sy; }
        var t = Math.max(0, 1 + sd / b);
        var m = t * t * t;
        var k = (j * cw + i) * 4;
        d[k]     = 128 + nx * m * 127;
        d[k + 1] = 128 + ny * m * 127;
        d[k + 2] = 128;
        d[k + 3] = 255;
      }
    }
    ctx.putImageData(im, 0, 0);
    return c.toDataURL();
  }

  function applyLens(el){
    var w = el.offsetWidth, h = el.offsetHeight;
    if(w < 14 || h < 14) return;
    var r = Math.round(Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2));
    var rim = Math.min(22, Math.min(w, h) * 0.38);
    var scale = Math.min(34, Math.min(w, h) * 0.44);
    var id = 'lgR_' + w + 'x' + h + 'r' + r;
    if(!svg.querySelector('#' + id)){
      var f = document.createElementNS(NS, 'filter');
      f.id = id;
      f.setAttribute('color-interpolation-filters', 'sRGB');
      f.setAttribute('filterUnits', 'userSpaceOnUse');
      f.setAttribute('x', 0); f.setAttribute('y', 0);
      f.setAttribute('width', w); f.setAttribute('height', h);
      f.innerHTML =
        '<feImage result="m" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="m" scale="' + scale.toFixed(1) + '" xChannelSelector="R" yChannelSelector="G"/>';
      f.firstChild.setAttribute('href', buildLensMap(w, h, r, rim));
      svg.appendChild(f);
    }
    el.style.setProperty('backdrop-filter', 'url(#' + id + ') blur(1px) saturate(1.9)', 'important');
  }

  var ro = new ResizeObserver(function(es){ es.forEach(function(e){ applyLens(e.target); }); });
  function scan(n){
    if(n.matches && n.matches(LENS)) ro.observe(n);
    if(n.querySelectorAll) n.querySelectorAll(LENS).forEach(function(e){ ro.observe(e); });
  }
  scan(document.body);
  new MutationObserver(function(ms){
    ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if(n.nodeType === 1) scan(n); }); });
  }).observe(document.body, { childList: true, subtree: true });
})();

/* 果凍彈簧 */
(function(){
  var SEL = 'button,.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.set-close,.like-btn,.g-item,.post-card,.bbl',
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

/* 徹底修正：自己傳的訊息永遠顯示在右側 */
(function patchSelfMessageSide(){
  function getCurrentMe(){
    if(typeof me !== 'undefined' && me) return String(me).trim();
    try{ return String(localStorage.getItem('dandelion_me') || '').trim(); }catch(_){ return ''; }
  }
  function isOwnMsg(d){
    var cur = getCurrentMe();
    return !!(d && cur && String(d.name || '').trim() === cur);
  }
  function normalizeOwnData(d){
    var curMe = (typeof me !== 'undefined' && me) ? me : getCurrentMe();
    var curId = (typeof myId !== 'undefined') ? myId : '';
    return Object.assign({}, d, { name: curMe, deviceId: curId });
  }
  function applyFix(){
    if(typeof window.addBubble === 'function' && !window.addBubble.__lgSelfFixed){
      var origAdd = window.addBubble;
      window.addBubble = function(d, key){
        if(isOwnMsg(d)) d = normalizeOwnData(d);
        return origAdd.call(this, d, key);
      };
      window.addBubble.__lgSelfFixed = true;
    }
    if(typeof window.updateReadUI === 'function' && !window.updateReadUI.__lgSelfFixed){
      var origRead = window.updateReadUI;
      window.updateReadUI = function(key, d){
        if(isOwnMsg(d)) d = normalizeOwnData(d);
        return origRead.call(this, key, d);
      };
      window.updateReadUI.__lgSelfFixed = true;
    }
  }
  applyFix();
  window.addEventListener('DOMContentLoaded', applyFix);
})();

})();
