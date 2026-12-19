/* 蒲公英 × 液態玻璃補丁
   用法：把這個檔案放在 index.html 旁邊，然後在 </body> 前面（所有 <script> 之後）加一行：
   <script src="lg-patch.js"></script>
   不需要改動原本的任何程式碼。 */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)');
var cl=function(v,a,b){return Math.max(a,Math.min(b,v))};

/* ---------- 1. CSS ---------- */
var css=`
:root{--glass-blur:blur(8px) saturate(190%) brightness(1.04);--bg-card:rgba(255,255,255,.46);--bg-hdr:rgba(253,250,242,.5);
--glass-shadow:0 16px 36px -10px rgba(61,44,26,.2),0 3px 8px -3px rgba(61,44,26,.12),inset 0 2px 2px rgba(255,255,255,.98),inset 0 -3px 5px rgba(255,255,255,.4),inset 2px 0 5px rgba(255,255,255,.4),inset -2px 0 5px rgba(255,255,255,.4),inset 0 0 18px rgba(255,255,255,.18)}
[data-theme="dark"]{--bg-card:rgba(46,33,21,.5);--bg-hdr:rgba(31,22,14,.55);
--glass-shadow:0 18px 40px -10px rgba(0,0,0,.6),0 3px 8px -3px rgba(0,0,0,.4),inset 0 2px 2px rgba(255,235,195,.42),inset 0 -3px 5px rgba(255,235,195,.14),inset 2px 0 5px rgba(255,235,195,.14),inset -2px 0 5px rgba(255,235,195,.14),inset 0 0 18px rgba(255,235,195,.06)}
@supports (transition-timing-function:linear(0,1)){:root{--ease-spring:linear(0,.18 7%,.62 15%,1.02 25%,1.14 33%,1.1 40%,.97 53%,.96 60%,1.01 75%,1)}}

/* 細格線：讓玻璃邊緣的折射看得見 */
#lg-grid{--g:rgba(122,92,58,.1);position:fixed;inset:0;z-index:0;pointer-events:none;
background:linear-gradient(var(--g) 1px,transparent 1px) 0 0/40px 40px,linear-gradient(90deg,var(--g) 1px,transparent 1px) 0 0/40px 40px;
-webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,#000 20%,transparent 100%);mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,#000 20%,transparent 100%)}
[data-theme="dark"] #lg-grid{--g:rgba(245,211,130,.08)}

/* 背景蒲公英種子 */
.seed{color:#d9b45a;filter:drop-shadow(0 0 3px rgba(255,255,255,.95));animation-name:seedRise;transform-origin:50% 50%}
[data-theme="dark"] .seed{color:#F5D382;filter:drop-shadow(0 0 4px rgba(232,184,75,.55))}
.seed i{display:block;transform-origin:50% 45%;animation:seedSway 5s ease-in-out infinite alternate}
@keyframes seedRise{0%{opacity:0;transform:translate3d(0,0,0)}12%{opacity:.85}85%{opacity:.6}100%{opacity:0;transform:translate3d(var(--dx),-122vh,0)}}
@keyframes seedSway{from{transform:translateX(-16px) rotate(-14deg)}to{transform:translateX(16px) rotate(14deg)}}

/* 果凍按鈕：由 JS 彈簧驅動 transform */
.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item{transition:background .3s,box-shadow .3s,opacity .2s,color .2s,border-color .2s,transform .3s var(--ease-spring)}
.lq{transition-property:background,box-shadow,opacity,color,border-color!important}

/* 輸入框膠囊裡的呼吸光暈（粉、紫、橘） */
.inp-row{position:relative;isolation:isolate}
.inp-row::before{content:'';position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;opacity:var(--lvl,0);transform:scale(calc(1 + var(--lvl,0)*.05));
background:radial-gradient(70px 44px at 18% 55%,rgba(255,90,165,.55),transparent),radial-gradient(80px 44px at 52% 45%,rgba(154,91,255,.45),transparent),radial-gradient(70px 44px at 86% 55%,rgba(255,154,60,.55),transparent)}

/* 設置：整個視窗，從頭像膠囊長出來 */
#setting-overlay.modal-overlay{background:radial-gradient(60% 40% at 15% 0%,rgba(255,226,150,.55),transparent 70%),radial-gradient(50% 40% at 100% 100%,rgba(255,200,130,.4),transparent 70%),var(--cream);
backdrop-filter:none;-webkit-backdrop-filter:none;align-items:stretch;justify-content:flex-start;border-radius:48px;opacity:0;transform:scale(.08);
transform-origin:var(--ox,85%) var(--oy,36px);transition:opacity .22s,transform .62s var(--ease-spring),border-radius .62s var(--ease-smooth),visibility .3s}
[data-theme="dark"] #setting-overlay.modal-overlay{background:radial-gradient(60% 40% at 15% 0%,rgba(232,184,75,.18),transparent 70%),var(--cream)}
#setting-overlay.modal-overlay.show{opacity:1;transform:scale(1);border-radius:0}
#setting-overlay .set-card{transform:none!important;background:none;box-shadow:none;justify-content:flex-start;padding:calc(14px + env(safe-area-inset-top)) 20px calc(28px + env(safe-area-inset-bottom))}
#setting-overlay .set-inner-wrap{max-width:560px;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;border:none;box-shadow:none;padding:0;border-radius:0;display:flex;flex-direction:column;gap:14px}
#setting-overlay .set-win-h{display:grid;grid-template-columns:34px 1fr 34px;align-items:center;text-align:center;margin-bottom:6px}
#setting-overlay .set-close:hover{transform:scale(1.1)}
#setting-overlay .set-item{background:var(--glass-sheen),var(--bg-card);backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);border:var(--glass-border);box-shadow:var(--glass-shadow);border-radius:24px;padding:16px 18px;margin:0}
#setting-overlay.show .set-item{animation:popInMessage .6s var(--ease-spring) both}
#setting-overlay.show .set-item:nth-of-type(2){animation-delay:.05s}#setting-overlay.show .set-item:nth-of-type(3){animation-delay:.1s}
#setting-overlay.show .set-item:nth-of-type(4){animation-delay:.15s}#setting-overlay.show .set-item:nth-of-type(5){animation-delay:.2s}

@media (prefers-reduced-motion:reduce){
.seed,.seed i{animation:none!important}
#setting-overlay.modal-overlay,#setting-overlay.modal-overlay.show{transform:none!important;border-radius:0!important;transition:opacity .2s!important}
}`;
var st=document.createElement('style');st.id='lg-patch';st.textContent=css;document.head.appendChild(st);

/* ---------- 2. 格線 + 新的蒲公英種子 ---------- */
var g=document.createElement('div');g.id='lg-grid';g.setAttribute('aria-hidden','true');
document.body.insertBefore(g,document.getElementById('seeds'));

function seedSVG(w){var h=w*1.5,r='',i,a,x,y;
 for(i=0;i<21;i++){a=(-84+i*8.4)*Math.PI/180;x=30+Math.sin(a)*26;y=34-Math.cos(a)*26;
  r+='<path d="M30 34Q'+(30+Math.sin(a)*13).toFixed(1)+' '+(34-Math.cos(a)*19).toFixed(1)+' '+x.toFixed(1)+' '+y.toFixed(1)+'"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="1.2" fill="currentColor" stroke="none"/>'}
 return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 60 90" fill="none" stroke="currentColor" stroke-width=".75" stroke-linecap="round">'+r+'<circle cx="30" cy="34" r="1.8" fill="currentColor" stroke="none"/><path d="M30 35V61" stroke-width="1"/><ellipse cx="30" cy="66" rx="2.2" ry="5.5" fill="#B88A4A" stroke="none"/></svg>'}
window.buildDandelionSvg=function(w,h,i){i=i||0;
 return '<i style="animation-duration:'+(4+i%5)+'s;animation-delay:-'+(i*.7).toFixed(1)+'s;'+(i%4===3?'filter:blur(1.3px);':'')+'">'+seedSVG(Math.round(w*.8))+'</i>'};

/* ---------- 3. 設置頁：整個視窗 ---------- */
var ov=document.getElementById('setting-overlay');
if(ov){
 ov.removeAttribute('onclick');
 var sc=ov.querySelector('.set-card');if(sc)sc.removeAttribute('onclick');
 var h=ov.querySelector('.set-h');
 if(h){h.className='set-h set-win-h';h.innerHTML='<button class="set-close" aria-label="返回">❮</button><div class="set-t">個人設置</div><span></span>';
  h.firstChild.onclick=function(){ov.classList.remove('show')}}
 window.openSetting=function(){
  toggleMobMenu(false);
  var r=document.getElementById('btn-open-set').getBoundingClientRect();
  ov.style.setProperty('--ox',(r.left+r.width/2)+'px');ov.style.setProperty('--oy',(r.top+r.height/2)+'px');
  document.getElementById('set-bio').value=myBio||'';document.getElementById('set-pwd').value='';
  if(myAv){var im=document.getElementById('set-av-img');im.src=myAv;im.style.display='block'}
  ov.classList.add('show')};
}

/* ---------- 4. 果凍彈簧：玻璃朝手指拉伸，再像液體一樣回彈 ---------- */
(function(){
 var SEL='.pill,.nb,.bk-btn,.snd-btn,.att-btn,.my-chip,.usr-row,.t-opt,.action-btn,.mob-menu-btn,.mob-drawer-item,.set-close,.like-btn,.g-item',
 K=2*Math.PI/.45,Z=.55,act=new Map(),raf=0,last=0;   /* response .45, damping .55 */
 function aim(o,e){var m=Math.max(o.w,o.h)*.22;o.tx=cl((e.clientX-o.cx)*.2,-m,m);o.ty=cl((e.clientY-o.cy)*.2,-m,m)}
 function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
 function tick(t){raf=0;var dt=Math.min(.033,(t-last)/1000||.016);last=t;
  act.forEach(function(o,el){
   ['x','y','s'].forEach(function(k){var v='v'+k,a=-K*K*(o[k]-o['t'+k])-2*Z*K*o[v];o[v]+=a*dt;o[k]+=o[v]*dt});
   if(!o.down&&Math.abs(o.x)<.05&&Math.abs(o.y)<.05&&Math.abs(o.s-1)<.003&&Math.abs(o.vx)+Math.abs(o.vy)+Math.abs(o.vs)<.05){
    el.style.removeProperty('transform');el.classList.remove('lq');act.delete(el);return}
   el.style.setProperty('transform','translate3d('+o.x.toFixed(2)+'px,'+o.y.toFixed(2)+'px,0) scale('+(o.s*(1+Math.abs(o.x)/o.w*.9)).toFixed(4)+','+(o.s*(1+Math.abs(o.y)/o.h*.9)).toFixed(4)+')','important')});
  if(act.size)go()}
 addEventListener('pointerdown',function(e){
  if(RM.matches||!e.target.closest)return;var el=e.target.closest(SEL);if(!el)return;
  var o=act.get(el);
  if(!o){var r=el.getBoundingClientRect();o={w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2,x:0,y:0,vx:0,vy:0,s:1,vs:0,tx:0,ty:0,ts:1};act.set(el,o)}
  o.down=1;o.ts=.94;aim(o,e);el.style.animation='none';el.classList.add('lq');go()},{passive:true});
 addEventListener('pointermove',function(e){act.forEach(function(o){if(o.down)aim(o,e)})},{passive:true});
 function up(){act.forEach(function(o){if(o.down){o.down=0;o.tx=o.ty=0;o.ts=1;o.vs+=1.6}});go()}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
})();

/* ---------- 5. 真正的折射（Chromium）：依元素大小產生位移貼圖 ---------- */
(function(){
 if(!window.CSS||!CSS.supports('backdrop-filter','url(#a) blur(1px)')||!window.ResizeObserver)return;
 var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),n=0;
 svg.setAttribute('width',0);svg.setAttribute('height',0);svg.style.cssText='position:absolute;pointer-events:none';document.body.appendChild(svg);
 function map(w,h,B){var q=.5,cw=Math.max(2,Math.round(w*q)),ch=Math.max(2,Math.round(h*q)),c=document.createElement('canvas');c.width=cw;c.height=ch;
  var x=c.getContext('2d'),im=x.createImageData(cw,ch),d=im.data,R=Math.min(cw,ch)/2,b=B*q;
  for(var j=0;j<ch;j++)for(var i=0;i<cw;i++){
   var px=cw>=ch?cl(i+.5,R,cw-R):cw/2,py=cw>=ch?ch/2:cl(j+.5,R,ch-R),vx=i+.5-px,vy=j+.5-py,L=Math.hypot(vx,vy)||1,t=Math.max(0,1-(R-L)/b),m=t*t,k=(j*cw+i)*4;
   d[k]=128+vx/L*m*127;d[k+1]=128+vy/L*m*127;d[k+2]=128;d[k+3]=255}
  x.putImageData(im,0,0);return c.toDataURL()}
 function lens(el){var w=el.offsetWidth,h=el.offsetHeight;if(w<20||h<20||(el._lw===w&&el._lh===h))return;el._lw=w;el._lh=h;
  var id=el._lid||(el._lid='lgf'+n++),f=svg.querySelector('#'+id);
  if(!f){f=document.createElementNS(NS,'filter');f.id=id;f.setAttribute('color-interpolation-filters','sRGB');f.setAttribute('filterUnits','userSpaceOnUse');
   f.innerHTML='<feImage result="m" x="0" y="0" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" xChannelSelector="R" yChannelSelector="G"/>';svg.appendChild(f)}
  f.setAttribute('x',0);f.setAttribute('y',0);f.setAttribute('width',w);f.setAttribute('height',h);
  var im=f.firstChild;im.setAttribute('width',w);im.setAttribute('height',h);im.setAttribute('href',map(w,h,Math.min(h/2,22)));
  f.lastChild.setAttribute('scale',Math.min(26,h*.32));
  el.style.backdropFilter='url(#'+id+') blur(1.5px) saturate(1.7)'}
 var ro=new ResizeObserver(function(es){es.forEach(function(e){lens(e.target)})});
 document.querySelectorAll('.inp-area .inp-row,.my-chip,.desktop-nav,.bk-btn,.mob-menu-btn').forEach(function(el){ro.observe(el)});
})();

/* ---------- 6. 打字時的光暈呼吸（對應錄音器隨麥克風音量呼吸的光） ---------- */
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
