/* 蒲公英 × 液態玻璃補丁 v2
   用法：在 index.html 最底部（</html> 之後也可以）加一行：<script src="lg-patch.js"></script> */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)');
var cl=function(v,a,b){return Math.max(a,Math.min(b,v))};

var css=`
/* ★ 關鍵修正：will-change:opacity 會讓玻璃看不到後面的背景 */
.scr,.mw{will-change:auto!important}

:root{--glass-blur:blur(5px) saturate(190%) brightness(1.05);--bg-card:rgba(255,255,255,.4);--bg-hdr:rgba(253,250,242,.42);
--glass-shadow:0 16px 36px -10px rgba(61,44,26,.22),0 3px 8px -3px rgba(61,44,26,.12),inset 0 2px 2px rgba(255,255,255,.98),inset 0 -3px 5px rgba(255,255,255,.45),inset 2px 0 5px rgba(255,255,255,.45),inset -2px 0 5px rgba(255,255,255,.45),inset 0 0 18px rgba(255,255,255,.2)}
[data-theme="dark"]{--bg-card:rgba(46,33,21,.42);--bg-hdr:rgba(31,22,14,.48);
--glass-shadow:0 18px 40px -10px rgba(0,0,0,.6),0 3px 8px -3px rgba(0,0,0,.4),inset 0 2px 2px rgba(255,235,195,.45),inset 0 -3px 5px rgba(255,235,195,.15),inset 2px 0 5px rgba(255,235,195,.15),inset -2px 0 5px rgba(255,235,195,.15),inset 0 0 18px rgba(255,235,195,.06)}
@supports (transition-timing-function:linear(0,1)){:root{--ease-spring:linear(0,.18 7%,.62 15%,1.02 25%,1.14 33%,1.1 40%,.97 53%,.96 60%,1.01 75%,1)}}

/* 玻璃後面緩緩滑動的彩色膠囊（玻璃才有東西可以折射） */
#lg-rows{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;opacity:.62;
-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
[data-theme="dark"] #lg-rows{opacity:.38}
.lgr{position:absolute;left:0;display:flex;width:max-content;animation:lgMarq var(--d) linear infinite}
.lgr-h{display:flex;gap:14px;padding-right:14px}
.lgr-h span{width:104px;height:46px;border-radius:99px;flex:none}
@keyframes lgMarq{to{transform:translate3d(-50%,0,0)}}

/* 背景蒲公英種子 */
.seed{color:#d9b45a;filter:drop-shadow(0 0 3px rgba(255,255,255,.95));animation-name:seedRise;transform-origin:50% 50%}
[data-theme="dark"] .seed{color:#F5D382;filter:drop-shadow(0 0 4px rgba(232,184,75,.55))}
.seed i{display:block;transform-origin:50% 45%;animation:seedSway 5s ease-in-out infinite alternate}
@keyframes seedRise{0%{opacity:0;transform:translate3d(0,0,0)}12%{opacity:.85}85%{opacity:.6}100%{opacity:0;transform:translate3d(var(--dx),-122vh,0)}}
@keyframes seedSway{from{transform:translateX(-16px) rotate(-14deg)}to{transform:translateX(16px) rotate(14deg)}}

/* 果凍按鈕 */
.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.post-card,.bbl{transition:background .3s,box-shadow .3s,opacity .2s,color .2s,border-color .2s,transform .35s var(--ease-spring)}
.lq{transition-property:background,box-shadow,opacity,color,border-color!important}

/* 輸入框呼吸光暈 */
.inp-row{position:relative;isolation:isolate}
.inp-row::before{content:'';position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;opacity:var(--lvl,0);transform:scale(calc(1 + var(--lvl,0)*.05));
background:radial-gradient(70px 44px at 18% 55%,rgba(255,90,165,.55),transparent),radial-gradient(80px 44px at 52% 45%,rgba(154,91,255,.45),transparent),radial-gradient(70px 44px at 86% 55%,rgba(255,154,60,.55),transparent)}

/* ===== 設置：整頁，柔和彈起（不再放大縮小） ===== */
#setting-overlay.modal-overlay{background:radial-gradient(60% 38% at 12% 0%,rgba(255,214,120,.6),transparent 70%),radial-gradient(55% 40% at 100% 30%,rgba(255,150,190,.35),transparent 70%),radial-gradient(60% 40% at 30% 100%,rgba(150,190,255,.38),transparent 70%),var(--cream);
backdrop-filter:none;-webkit-backdrop-filter:none;align-items:stretch;justify-content:flex-start;opacity:0;transform:translate3d(0,34px,0) scale(.97);transform-origin:50% 100%;
transition:opacity .28s ease,transform .75s var(--ease-spring),visibility .3s}
#setting-overlay.modal-overlay.show{opacity:1;transform:none}
#setting-overlay .set-card{transform:none!important;background:none;box-shadow:none;justify-content:flex-start;padding:calc(14px + env(safe-area-inset-top)) 20px calc(28px + env(safe-area-inset-bottom))}
#setting-overlay .set-inner-wrap{max-width:520px;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;border:none;box-shadow:none;padding:0;border-radius:0;display:flex;flex-direction:column;gap:12px}
#setting-overlay .set-win-h{display:grid;grid-template-columns:34px 1fr 34px;align-items:center;text-align:center;margin-bottom:4px}
#setting-overlay .set-close:hover{transform:scale(1.1)}
#setting-overlay .set-item{background:var(--glass-sheen),var(--bg-card);backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);border:var(--glass-border);box-shadow:var(--glass-shadow);border-radius:22px;padding:14px 16px;margin:0}
#setting-overlay .set-item:nth-child(2){background:none;border:none;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;padding:4px 0 8px}
#setting-overlay .av-zone{margin:0 0 8px}
#setting-overlay .av-btn{width:112px;height:112px;border:3px solid rgba(255,255,255,.9);box-shadow:var(--glass-shadow)}
#setting-overlay .fi{background:rgba(255,255,255,.5);border-radius:14px}
#setting-overlay .theme-options{background:rgba(122,92,58,.12);padding:4px;border-radius:16px;gap:4px}
#setting-overlay .t-opt{border:none;background:transparent;box-shadow:none;border-radius:12px;padding:10px;color:var(--bm)}
#setting-overlay .t-opt.active{background:var(--glass-sheen),rgba(255,255,255,.95);color:var(--gold);box-shadow:0 2px 8px rgba(61,44,26,.2),inset 0 1px 1px #fff}
[data-theme="dark"] #setting-overlay .t-opt.active{background:rgba(255,255,255,.16);box-shadow:0 2px 8px rgba(0,0,0,.4),inset 0 1px 1px rgba(255,235,195,.3)}
#setting-overlay .set-inner-wrap>div:last-child{margin-top:6px}
#setting-overlay .set-inner-wrap>div:last-child .pill.sec{color:#C0392B}
#setting-overlay.show .set-inner-wrap>*{animation:lgIn .8s var(--ease-spring) both}
#setting-overlay.show .set-inner-wrap>:nth-child(2){animation-delay:.04s}#setting-overlay.show .set-inner-wrap>:nth-child(3){animation-delay:.08s}
#setting-overlay.show .set-inner-wrap>:nth-child(4){animation-delay:.12s}#setting-overlay.show .set-inner-wrap>:nth-child(5){animation-delay:.16s}
#setting-overlay.show .set-inner-wrap>:nth-child(6){animation-delay:.2s}#setting-overlay.show .set-inner-wrap>:nth-child(7){animation-delay:.24s}
@keyframes lgIn{from{opacity:0;transform:translate3d(0,18px,0) scale(.97)}to{opacity:1;transform:none}}

@media (prefers-reduced-motion:reduce){
.seed,.seed i,.lgr{animation:none!important}
#setting-overlay.modal-overlay,#setting-overlay.modal-overlay.show{transform:none!important;transition:opacity .2s!important}
#setting-overlay.show .set-inner-wrap>*{animation:none!important}
}`;
var st=document.createElement('style');st.id='lg-patch';st.textContent=css;document.head.appendChild(st);

/* ---------- 彩色膠囊列 ---------- */
var C=['#F2C14E','#F59E6B','#F28BA8','#A98BF2','#7DB7F5','#7ED9B0'];
function row(top,sec,rev,sh){var p='',h,i;for(h=0;h<2;h++){p+='<div class="lgr-h">';for(i=0;i<12;i++)p+='<span style="background:'+C[(i+sh)%6]+'"></span>';p+='</div>'}
 return '<div class="lgr" style="top:'+top+'%;--d:'+sec+'s;'+(rev?'animation-direction:reverse':'')+'">'+p+'</div>'}
var rows=document.createElement('div');rows.id='lg-rows';rows.setAttribute('aria-hidden','true');
rows.innerHTML=row(14,70,0,0)+row(42,86,1,3)+row(70,76,0,2);
document.body.insertBefore(rows,document.getElementById('seeds'));

/* ---------- 蒲公英種子 ---------- */
function seedSVG(w){var h=w*1.5,r='',i,a,x,y;
 for(i=0;i<21;i++){a=(-84+i*8.4)*Math.PI/180;x=30+Math.sin(a)*26;y=34-Math.cos(a)*26;
  r+='<path d="M30 34Q'+(30+Math.sin(a)*13).toFixed(1)+' '+(34-Math.cos(a)*19).toFixed(1)+' '+x.toFixed(1)+' '+y.toFixed(1)+'"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="1.2" fill="currentColor" stroke="none"/>'}
 return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 60 90" fill="none" stroke="currentColor" stroke-width=".75" stroke-linecap="round">'+r+'<circle cx="30" cy="34" r="1.8" fill="currentColor" stroke="none"/><path d="M30 35V61" stroke-width="1"/><ellipse cx="30" cy="66" rx="2.2" ry="5.5" fill="#B88A4A" stroke="none"/></svg>'}
window.buildDandelionSvg=function(w,h,i){i=i||0;
 return '<i style="animation-duration:'+(4+i%5)+'s;animation-delay:-'+(i*.7).toFixed(1)+'s;'+(i%4===3?'filter:blur(1.3px);':'')+'">'+seedSVG(Math.round(w*.8))+'</i>'};

/* ---------- 設置頁 ---------- */
var ov=document.getElementById('setting-overlay');
if(ov){
 ov.removeAttribute('onclick');
 var sc=ov.querySelector('.set-card');if(sc)sc.removeAttribute('onclick');
 var h=ov.querySelector('.set-h');
 if(h){h.className='set-h set-win-h';h.innerHTML='<button class="set-close" aria-label="返回">❮</button><div class="set-t">個人設置</div><span></span>';
  h.firstChild.onclick=function(){ov.classList.remove('show')}}
 window.openSetting=function(){
  toggleMobMenu(false);
  document.getElementById('set-bio').value=myBio||'';document.getElementById('set-pwd').value='';
  if(myAv){var im=document.getElementById('set-av-img');im.src=myAv;im.style.display='block'}
  ov.classList.add('show')};
}

/* ---------- 果凍彈簧（更明顯） ---------- */
(function(){
 var SEL='.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.set-close,.like-btn,.g-item,.post-card,.bbl',
 K=2*Math.PI/.45,Z=.55,act=new Map(),raf=0,last=0;
 function aim(o,e){var m=Math.min(28,Math.max(o.w,o.h)*.3);o.tx=cl((e.clientX-o.cx)*.3,-m,m);o.ty=cl((e.clientY-o.cy)*.3,-m,m)}
 function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
 function tick(t){raf=0;var dt=Math.min(.033,(t-last)/1000||.016);last=t;
  act.forEach(function(o,el){
   ['x','y','s'].forEach(function(k){var v='v'+k,a=-K*K*(o[k]-o['t'+k])-2*Z*K*o[v];o[v]+=a*dt;o[k]+=o[v]*dt});
   if(!o.down&&Math.abs(o.x)<.05&&Math.abs(o.y)<.05&&Math.abs(o.s-1)<.003&&Math.abs(o.vx)+Math.abs(o.vy)+Math.abs(o.vs)<.05){
    el.style.removeProperty('transform');el.classList.remove('lq');act.delete(el);return}
   el.style.setProperty('transform','translate3d('+o.x.toFixed(2)+'px,'+o.y.toFixed(2)+'px,0) scale('+(o.s*(1+Math.abs(o.x)/o.w*1.2)).toFixed(4)+','+(o.s*(1+Math.abs(o.y)/o.h*1.2)).toFixed(4)+')','important')});
  if(act.size)go()}
 addEventListener('pointerdown',function(e){
  if(RM.matches||!e.target.closest)return;var el=e.target.closest(SEL);if(!el)return;
  var o=act.get(el);
  if(!o){var r=el.getBoundingClientRect();o={w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2,x:0,y:0,vx:0,vy:0,s:1,vs:0,tx:0,ty:0,ts:1};act.set(el,o)}
  o.down=1;o.ts=.93;aim(o,e);el.style.animation='none';el.classList.add('lq');go()},{passive:true});
 addEventListener('pointermove',function(e){act.forEach(function(o){if(o.down)aim(o,e)})},{passive:true});
 function up(){act.forEach(function(o){if(o.down){o.down=0;o.tx=o.ty=0;o.ts=1;o.vs+=2}});go()}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
})();

/* ---------- 真正的折射（Chrome / Edge）：圓角矩形的位移貼圖，相同尺寸共用 ---------- */
(function(){
 if(!window.CSS||!CSS.supports('backdrop-filter','url(#a) blur(1px)')||!window.ResizeObserver)return;
 var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');
 svg.setAttribute('width',0);svg.setAttribute('height',0);svg.style.cssText='position:absolute;pointer-events:none';document.body.appendChild(svg);
 var LENS='.inp-area .inp-row,.my-chip,.desktop-nav,.bk-btn,.mob-menu-btn,.mob-menu-pop,.usr-row,.post-card,.m-hdr .pill,.admin-card';
 function map(w,h,rad,B){var q=.5,cw=Math.max(2,Math.round(w*q)),ch=Math.max(2,Math.round(h*q)),c=document.createElement('canvas');c.width=cw;c.height=ch;
  var x=c.getContext('2d'),im=x.createImageData(cw,ch),d=im.data,hw=cw/2,hh=ch/2,R=Math.min(rad*q,hw,hh),b=B*q;
  for(var j=0;j<ch;j++)for(var i=0;i<cw;i++){
   var dx=i+.5-hw,dy=j+.5-hh,qx=Math.abs(dx)-(hw-R),qy=Math.abs(dy)-(hh-R),ox=Math.max(qx,0),oy=Math.max(qy,0),L=Math.hypot(ox,oy),
   sd=L+Math.min(Math.max(qx,qy),0)-R,nx,ny,sx=dx<0?-1:1,sy=dy<0?-1:1;
   if(L>0){nx=ox/L*sx;ny=oy/L*sy}else if(qx>qy){nx=sx;ny=0}else{nx=0;ny=sy}
   var t=Math.max(0,1+sd/b),m=t*t,k=(j*cw+i)*4;
   d[k]=128+nx*m*127;d[k+1]=128+ny*m*127;d[k+2]=128;d[k+3]=255}
  x.putImageData(im,0,0);return c.toDataURL()}
 function lens(el){var w=el.offsetWidth,h=el.offsetHeight;if(w<20||h<20)return;
  var r=Math.round(Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,h/2)),id='lg'+w+'x'+h+'r'+r;
  if(!svg.querySelector('#'+id)){var f=document.createElementNS(NS,'filter');f.id=id;f.setAttribute('color-interpolation-filters','sRGB');f.setAttribute('filterUnits','userSpaceOnUse');
   f.setAttribute('x',0);f.setAttribute('y',0);f.setAttribute('width',w);f.setAttribute('height',h);
   f.innerHTML='<feImage result="m" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="'+Math.min(34,h*.4).toFixed(0)+'" xChannelSelector="R" yChannelSelector="G"/>';
   f.firstChild.setAttribute('href',map(w,h,r,Math.min(24,Math.min(w,h)/2)));svg.appendChild(f)}
  el.style.backdropFilter='url(#'+id+') blur(2px) saturate(1.8)'}
 var ro=new ResizeObserver(function(es){es.forEach(function(e){lens(e.target)})});
 function scan(n){if(n.matches&&n.matches(LENS))ro.observe(n);if(n.querySelectorAll)n.querySelectorAll(LENS).forEach(function(e){ro.observe(e)})}
 scan(document.body);
 new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n)})})}).observe(document.body,{childList:true,subtree:true});
})();

/* ---------- 打字光暈 ---------- */
(function(){
 var row=document.querySelector('.inp-area .inp-row'),ta=document.getElementById('msg-ta'),snd=document.getElementById('snd-btn'),lvl=0,run=0;
 if(!row||!ta)return;
 function tick(t){var f=document.activeElement===ta?.16+.07*Math.sin(t/420):0;lvl=Math.max(lvl*.93,f);
  row.style.setProperty('--lvl',lvl.toFixed(3));run=(lvl>.01||f)?requestAnimationFrame(tick):0}
 function kick(a){if(RM.matches)return;lvl=Math.min(1,lvl+a);if(!run)run=requestAnimationFrame(tick)}
 ta.addEventListener('input',function(){kick(.3+Math.random()*.25)});
 ta.addEventListener('focus',function(){kick(0)});ta.addEventListener('blur',function(){kick(0)});
 if(snd)snd.addEventListener('click',function(){kick(1)});
})();
})();
