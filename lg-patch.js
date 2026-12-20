/* 蒲公英 2.0 強化液體玻璃＋便利貼動態牆版 (v21)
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
/* 全域隱藏右側與橫向捲軸（仍可正常滾動／觸控滑動） */
*,html,body{scrollbar-width:none!important;-ms-overflow-style:none!important;}
*::-webkit-scrollbar,html::-webkit-scrollbar,body::-webkit-scrollbar{display:none!important;width:0!important;height:0!important;background:transparent!important;}
.scr,.mw{will-change:auto!important}
:root{
  --glass-blur:blur(10px) saturate(215%) contrast(1.05) brightness(1.04);
  --bg-card:rgba(255,255,255,.16);
  --bg-btn:rgba(255,255,255,.19);
  --bg-btn-pri:rgba(212,160,23,.34);
  --bg-input:rgba(255,255,255,.14);
  --bg-input-f:rgba(255,255,255,.26);
  --bg-hdr:rgba(255,255,255,.14);
  --bbl-other:rgba(255,255,255,.22);
  --bbl-self:rgba(255,244,208,.30);
  --glass-border:1px solid rgba(255,255,255,.72);
  --glass-sheen:none;
  --glass-shadow:
    0 14px 32px -12px rgba(61,44,26,.22),
    0 2px 8px -2px rgba(61,44,26,.10),
    inset 0 1px 0 rgba(255,255,255,.92),
    inset 0 -1px 1px rgba(255,255,255,.36),
    inset 0 0 14px rgba(255,255,255,.16);
}
[data-theme="dark"]{
  --bg-card:rgba(255,255,255,.08);
  --bg-btn:rgba(255,255,255,.11);
  --bg-btn-pri:rgba(232,184,75,.28);
  --bg-input:rgba(255,255,255,.07);
  --bg-input-f:rgba(255,255,255,.14);
  --bg-hdr:rgba(24,17,10,.30);
  --bbl-other:rgba(255,255,255,.10);
  --bbl-self:rgba(232,184,75,.20);
  --glass-border:1px solid rgba(255,235,195,.36);
  --glass-sheen:none;
  --glass-shadow:
    0 16px 36px -12px rgba(0,0,0,.62),
    0 2px 8px -2px rgba(0,0,0,.38),
    inset 0 1px 0 rgba(255,235,195,.46),
    inset 0 -1px 1px rgba(255,235,195,.16),
    inset 0 0 14px rgba(255,235,195,.07);
}
@supports (transition-timing-function:linear(0,1)){
  :root{--ease-spring:linear(0,.18 7%,.62 15%,1.02 25%,1.14 33%,1.1 40%,.97 53%,.96 60%,1.01 75%,1)}
}

/* 徹底移除會造成「白白一坨反光」的 ::after 遮罩 */
button::after,.my-chip::after,.usr-row::after,.pill.sec::after,.bk-btn::after,.mob-menu-btn::after,.mob-menu-pop::after,.desktop-nav::after,.inp-row::after,.admin-card::after,.liquid-glass-modal::after,.card::after{
  display:none!important;
}

/* 強制套用液體玻璃到所有按鈕與卡片容器 */
button,
.pill,.pill.sec,.nb,.bk-btn,.snd-btn,.att-btn,.mob-menu-btn,.set-close,.reply-bar-close,.t-opt,.action-btn,.like-btn,.del-post-btn,.c-btn,
.my-chip,.mob-drawer-item,.msg-opts-btn,.file-dl,
.usr-row,.mob-menu-pop,.inp-row,.admin-card,.liquid-glass-modal,.card,.m-hdr,.c-hdr,.reply-bar,.gif-panel{
  background:var(--bg-btn)!important;
  backdrop-filter:var(--glass-blur);
  -webkit-backdrop-filter:var(--glass-blur);
  border:var(--glass-border)!important;
  box-shadow:var(--glass-shadow)!important;
}
.usr-row,.mob-menu-pop,.inp-row,.admin-card,.liquid-glass-modal,.card,.m-hdr,.c-hdr,.reply-bar,.gif-panel{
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
  border:1px solid rgba(255,244,210,.72)!important;
  box-shadow:
    0 12px 28px -10px rgba(212,160,23,.40),
    inset 0 1px 0 rgba(255,255,255,.85),
    inset 0 -1px 2px rgba(212,160,23,.28),
    inset 0 0 12px rgba(255,255,255,.18)!important;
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

/* 2. 側邊欄（對齊 GlassTabs 參數：靜止膠囊清楚俐落、移動時微幅膨脹，絕不巢狀折射造成重影） */
#dnav-indicator{display:none!important;}
.desktop-nav{
  background:rgba(255,255,255,.38)!important;
  backdrop-filter:blur(14px) saturate(180%)!important;
  -webkit-backdrop-filter:blur(14px) saturate(180%)!important;
  border:1px solid rgba(255,255,255,.62)!important;
  box-shadow:0 12px 28px -10px rgba(61,44,26,.16),inset 0 1px 0 rgba(255,255,255,.7)!important;
  overflow:hidden!important;
  isolation:isolate;
  user-select:none;
  -webkit-user-select:none;
}
[data-theme="dark"] .desktop-nav{
  background:rgba(38,28,18,.52)!important;
  border:1px solid rgba(255,235,195,.22)!important;
  box-shadow:0 14px 32px -10px rgba(0,0,0,.58),inset 0 1px 0 rgba(255,235,195,.18)!important;
}
[data-festival="christmas"] .desktop-nav{
  background:rgba(20,36,48,.46)!important;
  border:1px solid rgba(255,255,255,.32)!important;
}
.desktop-nav .dtab-btn{
  position:relative;
  z-index:2;
  color:var(--bm);
  transition:color .2s ease!important;
}
.desktop-nav .dtab-btn:hover{
  color:var(--brown);
}
.desktop-nav .dtab-btn.active{
  color:var(--gold);
}
.desktop-nav .dtab-btn span.icon{
  transition:transform .32s var(--ease-spring)!important;
}
.desktop-nav .dtab-btn.active span.icon{
  transform:scale(1.1);
}
.lg-dnav-pill{
  position:absolute;
  top:8px;
  left:7px;
  width:calc(100% - 14px);
  height:calc((100% - 16px) / 3);
  border-radius:36px;
  background:rgba(255,255,255,.46);
  backdrop-filter:blur(8px) saturate(200%);
  -webkit-backdrop-filter:blur(8px) saturate(200%);
  border:1px solid rgba(255,255,255,.88);
  box-shadow:
    0 8px 20px -6px rgba(61,44,26,.22),
    inset 0 1px 0 rgba(255,255,255,.95),
    inset 0 -1px 2px rgba(255,255,255,.32),
    inset 0 0 12px rgba(255,255,255,.22);
  pointer-events:none;
  z-index:1;
  will-change:transform;
}
[data-theme="dark"] .lg-dnav-pill{
  background:rgba(232,184,75,.20);
  backdrop-filter:blur(8px) saturate(190%);
  -webkit-backdrop-filter:blur(8px) saturate(190%);
  border:1px solid rgba(245,211,130,.46);
  box-shadow:
    0 10px 24px -6px rgba(0,0,0,.56),
    inset 0 1px 0 rgba(255,235,195,.42),
    inset 0 0 12px rgba(232,184,75,.12);
}
[data-festival="christmas"] .lg-dnav-pill{
  background:rgba(255,255,255,.22);
  border:1px solid rgba(255,255,255,.45);
  box-shadow:
    0 6px 18px -6px rgba(10,22,34,.42),
    inset 0 1px 0 rgba(255,255,255,.55);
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
.usr-list-wrap{max-width:680px;gap:10px;padding:10px 18px 24px}
.usr-row{padding:12px 16px;border-radius:22px}
.usr-div{margin:14px 0 2px;padding-left:6px}
.mw{max-width:80%}
.bbl{border-radius:22px;padding:10px 14px}
.inp-area{padding:0 14px}


/* 4.5 動態牆：便利貼牆樣式（半透明磨砂粉彩便利貼＋紙膠帶＋微折角＋輕微手貼傾斜） */
#s-feed .feed-list{
  max-width:820px;
  width:100%;
  display:grid!important;
  grid-template-columns:1fr;
  align-items:start;
  gap:22px;
  padding:22px 20px 38px;
}
@media (min-width:740px){
  #s-feed .feed-list{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:24px;
    padding:26px 24px 44px;
  }
}
#s-feed .feed-list > :not(.post-card){
  grid-column:1 / -1;
}

#s-feed .post-card{
  position:relative!important;
  overflow:visible!important;
  border-radius:4px 4px 20px 4px!important;
  padding:22px 18px 14px!important;
  background:rgba(255,248,198,.86)!important;
  backdrop-filter:blur(10px) saturate(165%)!important;
  -webkit-backdrop-filter:blur(10px) saturate(165%)!important;
  border:1px solid rgba(226,200,118,.52)!important;
  box-shadow:
    0 12px 24px -10px rgba(61,44,26,.22),
    0 3px 8px -2px rgba(61,44,26,.10),
    inset 0 1px 0 rgba(255,255,255,.75)!important;
  transform:rotate(-1.1deg);
  transition:transform .38s var(--ease-spring),box-shadow .32s ease!important;
  animation:none!important;
}
/* 五種柔和粉彩便利貼輪替＋自然手貼微傾斜 */
#s-feed .post-card:nth-child(5n+1){
  background:rgba(255,248,198,.86)!important;
  border-color:rgba(228,202,118,.52)!important;
  transform:rotate(-1.2deg);
}
#s-feed .post-card:nth-child(5n+2){
  background:rgba(255,230,234,.86)!important;
  border-color:rgba(235,176,188,.52)!important;
  transform:rotate(1.1deg);
}
#s-feed .post-card:nth-child(5n+3){
  background:rgba(224,247,233,.86)!important;
  border-color:rgba(156,212,180,.52)!important;
  transform:rotate(-0.7deg);
}
#s-feed .post-card:nth-child(5n+4){
  background:rgba(224,240,255,.86)!important;
  border-color:rgba(162,202,238,.52)!important;
  transform:rotate(1.3deg);
}
#s-feed .post-card:nth-child(5n+5){
  background:rgba(239,230,255,.86)!important;
  border-color:rgba(194,174,236,.52)!important;
  transform:rotate(-0.9deg);
}

#s-feed .post-card:hover{
  transform:rotate(0deg) translateY(-4px) scale(1.015)!important;
  box-shadow:
    0 20px 34px -12px rgba(61,44,26,.28),
    0 6px 14px -4px rgba(61,44,26,.14),
    inset 0 1px 0 rgba(255,255,255,.85)!important;
  z-index:5;
}

/* 頂部半透明紙膠帶 */
#s-feed .post-card::before{
  content:'';
  position:absolute;
  top:-10px;
  left:50%;
  width:72px;
  height:20px;
  transform:translateX(-50%) rotate(-2deg);
  background:rgba(255,255,255,.52);
  backdrop-filter:blur(4px);
  -webkit-backdrop-filter:blur(4px);
  border-left:1px dashed rgba(122,92,58,.18);
  border-right:1px dashed rgba(122,92,58,.18);
  box-shadow:0 2px 6px rgba(61,44,26,.10);
  pointer-events:none;
  z-index:2;
}
#s-feed .post-card:nth-child(even)::before{
  transform:translateX(-50%) rotate(2.2deg);
}

/* 右下角微折紙角 */
#s-feed .post-card::after{
  content:'';
  display:block!important;
  position:absolute;
  right:0;
  bottom:0;
  width:20px;
  height:20px;
  border-bottom-right-radius:18px;
  background:linear-gradient(135deg,rgba(61,44,26,.12) 0%,rgba(61,44,26,.04) 48%,transparent 52%);
  pointer-events:none;
}

/* 便利貼內文字微格線 */
#s-feed .post-hdr{
  margin-bottom:10px;
  padding-bottom:8px;
  border-bottom:1px dashed rgba(122,92,58,.20);
}
#s-feed .post-text{
  line-height:26px;
  padding:2px 4px 6px;
  background-image:repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 25px,
    rgba(122,92,58,.09) 25px,
    rgba(122,92,58,.09) 26px
  );
  background-position:0 2px;
}
#s-feed .post-media{
  padding:5px;
  background:rgba(255,255,255,.88);
  border-radius:10px;
  border:none;
  box-shadow:0 4px 12px rgba(61,44,26,.14);
}
#s-feed .post-ftr{
  border-top:1px dashed rgba(122,92,58,.22);
  padding-top:10px;
}
#s-feed .like-btn,
#s-feed .del-post-btn{
  background:rgba(255,255,255,.42)!important;
  border:1px solid rgba(122,92,58,.16)!important;
  box-shadow:none!important;
}

/* 深色模式便利貼 */
[data-theme="dark"] #s-feed .post-card:nth-child(5n+1){background:rgba(82,70,38,.78)!important;border-color:rgba(232,196,104,.34)!important;}
[data-theme="dark"] #s-feed .post-card:nth-child(5n+2){background:rgba(82,48,56,.78)!important;border-color:rgba(235,156,174,.32)!important;}
[data-theme="dark"] #s-feed .post-card:nth-child(5n+3){background:rgba(40,70,56,.78)!important;border-color:rgba(146,214,178,.32)!important;}
[data-theme="dark"] #s-feed .post-card:nth-child(5n+4){background:rgba(40,58,80,.78)!important;border-color:rgba(150,196,238,.32)!important;}
[data-theme="dark"] #s-feed .post-card:nth-child(5n+5){background:rgba(62,48,82,.78)!important;border-color:rgba(190,166,236,.32)!important;}
[data-theme="dark"] #s-feed .post-card::before{background:rgba(255,240,210,.22);border-color:rgba(255,240,210,.16);}
[data-theme="dark"] #s-feed .post-card::after{background:linear-gradient(135deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.05) 48%,transparent 52%);}
[data-theme="dark"] #s-feed .post-text{
  background-image:repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 25px,
    rgba(255,235,195,.10) 25px,
    rgba(255,235,195,.10) 26px
  );
}
[data-theme="dark"] #s-feed .post-media{background:rgba(255,255,255,.14);}
[data-theme="dark"] #s-feed .like-btn,
[data-theme="dark"] #s-feed .del-post-btn{background:rgba(0,0,0,.22)!important;border-color:rgba(255,235,195,.18)!important;}

/* 聖誕節主題便利貼 */
[data-festival="christmas"] #s-feed .post-card:nth-child(4n+1){background:rgba(42,88,68,.72)!important;border-color:rgba(170,232,200,.38)!important;}
[data-festival="christmas"] #s-feed .post-card:nth-child(4n+2){background:rgba(116,46,50,.72)!important;border-color:rgba(246,178,176,.38)!important;}
[data-festival="christmas"] #s-feed .post-card:nth-child(4n+3){background:rgba(44,72,96,.74)!important;border-color:rgba(182,220,248,.38)!important;}
[data-festival="christmas"] #s-feed .post-card:nth-child(4n+4){background:rgba(98,82,46,.74)!important;border-color:rgba(248,224,158,.38)!important;}
[data-festival="christmas"] #s-feed .post-card::before{background:rgba(255,255,255,.46);}

/* 發布貼文彈窗也做成便利貼紙張感 */
#post-overlay .set-card{
  border-radius:6px 6px 24px 6px!important;
  background:rgba(255,249,208,.92)!important;
  border:1px solid rgba(226,200,118,.58)!important;
  overflow:visible!important;
}
[data-theme="dark"] #post-overlay .set-card{
  background:rgba(76,64,38,.90)!important;
  border-color:rgba(232,196,104,.38)!important;
}
[data-festival="christmas"] #post-overlay .set-card{
  background:rgba(36,68,58,.90)!important;
  border-color:rgba(180,230,206,.42)!important;
}
#post-overlay .set-card::before{
  content:'';
  position:absolute;
  top:-11px;
  left:50%;
  width:84px;
  height:22px;
  transform:translateX(-50%) rotate(-1.5deg);
  background:rgba(255,255,255,.55);
  border-left:1px dashed rgba(122,92,58,.18);
  border-right:1px dashed rgba(122,92,58,.18);
  box-shadow:0 2px 6px rgba(61,44,26,.12);
  pointer-events:none;
}
#post-overlay #post-text{
  line-height:26px;
  background-color:rgba(255,255,255,.42)!important;
  background-image:repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 25px,
    rgba(122,92,58,.10) 25px,
    rgba(122,92,58,.10) 26px
  )!important;
}
[data-theme="dark"] #post-overlay #post-text{
  background-color:rgba(0,0,0,.20)!important;
  background-image:repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 25px,
    rgba(255,235,195,.10) 25px,
    rgba(255,235,195,.10) 26px
  )!important;
}

/* 5. 設定頁：整個設定區塊與內部元素全部靠左對齊（取消原本 margin:0 auto 置中） */
#setting-overlay.modal-overlay{
  background:rgba(253,250,242,.72);
  backdrop-filter:blur(18px) saturate(165%);-webkit-backdrop-filter:blur(18px) saturate(165%);
  align-items:flex-start!important;justify-content:flex-start!important;opacity:0;transform:translate3d(0,28px,0);
  transition:opacity .3s ease,transform .6s var(--ease-spring),visibility .3s
}
[data-theme="dark"] #setting-overlay.modal-overlay{background:rgba(26,18,11,.80);}
[data-festival="christmas"] #setting-overlay.modal-overlay{background:rgba(22,38,53,.80);}
#setting-overlay.modal-overlay.show{opacity:1;transform:none}
#setting-overlay,#setting-overlay *{text-align:left!important}
#setting-overlay .set-card{
  transform:none!important;background:none!important;box-shadow:none!important;
  display:flex!important;flex-direction:column!important;
  align-items:flex-start!important;justify-content:flex-start!important;
  padding:calc(14px + env(safe-area-inset-top)) clamp(18px,4vw,36px) calc(28px + env(safe-area-inset-bottom))!important
}
#setting-overlay .set-inner-wrap{
  max-width:560px;width:100%;
  margin:0!important;align-self:flex-start!important;
  background:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  border:none!important;box-shadow:none!important;padding:0!important;border-radius:0!important;
  display:flex;flex-direction:column;align-items:flex-start;gap:12px
}
#setting-overlay .set-inner-wrap > *{width:100%}
#setting-overlay .set-win-h{display:grid;grid-template-columns:36px 1fr;gap:10px;align-items:center;justify-items:start;margin-bottom:6px}
#setting-overlay .set-t{font-size:22px}
#setting-overlay .set-close:hover{transform:scale(1.08)}
#setting-overlay .set-item{
  background:var(--bg-card);backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);
  border:var(--glass-border);box-shadow:var(--glass-shadow);border-radius:20px;padding:14px 16px;margin:0!important;position:relative
}
#setting-overlay .set-item:nth-child(2){
  display:flex!important;align-items:center!important;justify-content:flex-start!important;
  gap:16px;background:none!important;border:none!important;box-shadow:none!important;padding:4px 0 6px!important
}
#setting-overlay .av-zone{margin:0!important;justify-content:flex-start!important}
#setting-overlay .av-btn{width:84px;height:84px;border:2px solid rgba(255,255,255,.75)}
#setting-overlay .fi{background:var(--bg-input-f);border-radius:14px}
#setting-overlay .theme-options{flex-direction:column;align-items:stretch;gap:2px}
#setting-overlay .t-opt{
  display:flex;justify-content:flex-start;align-items:center;gap:8px;width:100%;
  border:none!important;background:transparent!important;box-shadow:none!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  border-radius:12px;padding:10px 12px;color:var(--brown);font-weight:500
}
#setting-overlay .t-opt:hover{background:rgba(122,92,58,.08)!important}
[data-theme="dark"] #setting-overlay .t-opt:hover{background:rgba(255,255,255,.06)!important}
#setting-overlay .t-opt.active{
  background:var(--gold-p)!important;color:var(--gold)!important;
  border:none!important;box-shadow:none!important;font-weight:700
}
#setting-overlay .t-opt.active::after{display:inline!important;content:'✓';margin-left:auto}
#setting-overlay .set-inner-wrap>div:last-child{margin-top:6px!important;justify-content:flex-start!important}
#setting-overlay .set-inner-wrap>div:last-child .pill{text-align:center!important}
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

/* 側邊欄流暢滑動膠囊（用點的自然切換，按住拖曳也可以順滑跟手） */
(function initSidebarSmoothPill(){
  var navEl = document.getElementById('desktop-nav');
  if(!navEl) return;
  var tabs = ['chat', 'feed', 'board'];

  var pillEl = document.getElementById('lg-dnav-pill');
  if(!pillEl){
    pillEl = document.createElement('div');
    pillEl.id = 'lg-dnav-pill';
    pillEl.className = 'lg-dnav-pill';
    navEl.insertBefore(pillEl, navEl.firstChild);
  }

  /* 柔和阻尼彈簧：不生硬、不亂跳 */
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

  var posSpring = new Spring1D(0, 0.42, 0.78);
  var pressSpring = new Spring1D(1, 0.28, 0.80);

  var pointerDown = false;
  var isDragging = false;
  var startY = 0;
  var activeIdx = 0;

  function rubberBand(val, min, max){
    if(val < min) return min - (1 - Math.exp(-(min - val) * 2.4)) * 0.14;
    if(val > max) return max + (1 - Math.exp(-(val - max) * 2.4)) * 0.14;
    return val;
  }

  function pointerToSlot(clientY){
    var rect = navEl.getBoundingClientRect();
    var slotH = Math.max(1, (rect.height - 16) / 3);
    return (clientY - rect.top - 8 - slotH / 2) / slotH;
  }

  function setVisualActive(idx){
    tabs.forEach(function(t, i){
      var dt = document.getElementById('dtab-' + t);
      if(dt) dt.classList.toggle('active', i === idx);
    });
  }

  function syncActiveIndex(tabName){
    var idx = tabs.indexOf(tabName);
    if(idx >= 0){
      activeIdx = idx;
      posSpring.target = idx;
      setVisualActive(idx);
    }
  }

  function wrapSwitchTab(){
    if(typeof window.switchTab === 'function' && !window.switchTab.__lgSmoothWrapped){
      var origSwitch = window.switchTab;
      window.switchTab = function(tab){
        syncActiveIndex(tab);
        return origSwitch.apply(this, arguments);
      };
      window.switchTab.__lgSmoothWrapped = true;
    }
  }
  wrapSwitchTab();
  window.addEventListener('DOMContentLoaded', wrapSwitchTab);

  /* 攔截原版 navSpringApi 的整條搖晃拖曳，改為「點一下就滑、拖著也能滑」 */
  navEl.addEventListener('pointerdown', function(e){
    e.stopImmediatePropagation();
    pointerDown = true;
    isDragging = false;
    startY = e.clientY;
    pressSpring.target = 0.96;
    try{ navEl.setPointerCapture(e.pointerId); }catch(_){}
  }, true);

  navEl.addEventListener('pointermove', function(e){
    if(!pointerDown) return;
    e.stopImmediatePropagation();
    if(!isDragging && Math.abs(e.clientY - startY) > 7){
      isDragging = true;
      pressSpring.target = 1.04;
    }
    if(isDragging){
      var p = rubberBand(pointerToSlot(e.clientY), 0, 2);
      posSpring.target = p;
      setVisualActive(cl(Math.round(p), 0, 2));
    }
  }, true);

  function finishPointer(e){
    if(!pointerDown) return;
    e.stopImmediatePropagation();
    pointerDown = false;
    pressSpring.target = 1;
    try{ if(navEl.hasPointerCapture(e.pointerId)) navEl.releasePointerCapture(e.pointerId); }catch(_){}

    var targetIdx = cl(Math.round(pointerToSlot(e.clientY)), 0, 2);
    posSpring.target = targetIdx;
    activeIdx = targetIdx;
    setVisualActive(targetIdx);

    if(typeof window.switchTab === 'function') window.switchTab(tabs[targetIdx]);

    /* 避免 pointerup 後重複觸發原 onclick */
    var swallow = function(ev){ ev.stopImmediatePropagation(); ev.preventDefault(); };
    navEl.addEventListener('click', swallow, { capture: true, once: true });
    setTimeout(function(){ navEl.removeEventListener('click', swallow, true); }, 60);
    isDragging = false;
  }

  navEl.addEventListener('pointerup', finishPointer, true);
  navEl.addEventListener('pointercancel', finishPointer, true);

  var lastT = performance.now();
  function loop(now){
    var dt = Math.min((now - lastT) / 1000, 0.033);
    lastT = now;

    var pos = RM.matches ? posSpring.target : posSpring.step(dt);
    var sc  = RM.matches ? 1 : pressSpring.step(dt);

    /* 輕微、自然的速度拉伸（不過度誇張） */
    var stretch = RM.matches ? 1 : (1 + Math.min(0.06, Math.abs(posSpring.v) * 0.008));
    var squash  = RM.matches ? 1 : (1 - Math.min(0.03, Math.abs(posSpring.v) * 0.004));

    pillEl.style.transform =
      'translate3d(0,' + (pos * 100).toFixed(2) + '%,0) scale(' +
      (sc * squash).toFixed(4) + ',' + (sc * stretch).toFixed(4) + ')';

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

/* 全按鈕清透邊緣折射（對齊 Liquid Glass UI：向內細微 Bezel 折射 + blur 3.5px，徹底消除重影） */
(function initRimRefraction(){
  if(!window.CSS || !CSS.supports('backdrop-filter','url(#a) blur(1px)') || !window.ResizeObserver) return;
  var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', 0); svg.setAttribute('height', 0);
  svg.style.cssText = 'position:absolute;pointer-events:none;width:0;height:0';
  document.body.appendChild(svg);

  /* 注意：不對 .desktop-nav / .lg-dnav-pill 套巢狀位移濾鏡，避免父子疊加產生重影 */
  var LENS = 'button,.pill,.nb,.bk-btn,.snd-btn,.att-btn,.mob-menu-btn,.set-close,.reply-bar-close,.t-opt,.action-btn,.like-btn,.del-post-btn,.c-btn,.my-chip,.mob-drawer-item,.msg-opts-btn,.file-dl,.inp-area .inp-row,.mob-menu-pop,.usr-row,.admin-card,.card,#setting-overlay .set-item';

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
        /* 向內柔和折射（128 - nx * m * 127），t^2 曲線讓厚玻璃曲邊更明顯且不產生重影 */
        var t = Math.max(0, 1 + sd / b);
        var m = t * t;
        var k = (j * cw + i) * 4;
        d[k]     = Math.round(128 - nx * m * 127);
        d[k + 1] = Math.round(128 - ny * m * 127);
        d[k + 2] = 128;
        d[k + 3] = 255;
      }
    }
    ctx.putImageData(im, 0, 0);
    return c.toDataURL();
  }

  function applyLens(el){
    if(el.matches && el.matches('#setting-overlay .t-opt')) return;
    var w = el.offsetWidth, h = el.offsetHeight;
    if(w < 16 || h < 16) return;
    /* 若父層已經套過位移濾鏡（如卡片裡的按鈕），子層只用乾淨 blur，絕不疊加雙重位移重影 */
    if(el.parentElement && el.parentElement.closest && el.parentElement.closest('[data-lg-lens="1"]')){
      el.style.setProperty('backdrop-filter', 'blur(10px) saturate(2.15) contrast(1.05) brightness(1.04)', 'important');
      return;
    }
    var r = Math.round(Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2));
    var rim = Math.min(16, Math.min(w, h) * 0.30);
    var scale = Math.min(18, Math.min(w, h) * 0.28);
    var id = 'lgB_' + w + 'x' + h + 'r' + r;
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
    el.setAttribute('data-lg-lens', '1');
    el.style.setProperty('backdrop-filter', 'url(#' + id + ') blur(6px) saturate(2.1) contrast(1.05) brightness(1.04)', 'important');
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
  var SEL = 'button,.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.set-close,.like-btn,.g-item,.bbl',
      K = 2*Math.PI/.42, Z = .42, act = new Map(), raf = 0, last = 0;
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
