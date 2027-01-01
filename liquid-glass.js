/* Ultra-lightweight GPU Liquid Glass Engine for 608-chat
   - Zero WebGL2-to-2D canvas copies, zero DOM snapshots, zero getImageData stalls, 0% idle CPU
   - Single-pass GPU backdrop-filter SVG convex bevel refraction (bends fine grid & scrolling content at the rim)
   - Bucketed filter caching (reuses tiny SDF displacement maps across similarly sized elements)
   - Spring hover/press + gel-pull drag physics on buttons (only active on the single interacted button)
*/
(function () {
  'use strict';

  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SUPPORTS_SVG_BACKDROP = !!(window.CSS && CSS.supports && CSS.supports('backdrop-filter', 'url(#a) blur(1px)'));

  /* 1. Single-pass GPU convex bevel refraction (only on crisp clear-glass focal chrome & clear buttons) */
  var LENS_SELECTOR = '.pill:not(.pri):not(.danger),.icon-btn,.home-kicker,.brand-pill,.my-chip,.chat-title-pill,.dock,.wb-bar,.inp-row,.reply-bar,.cg-add-btn,.set-close,.action-btn';

  if (SUPPORTS_SVG_BACKDROP && window.ResizeObserver) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;visibility:hidden';
    document.body.appendChild(svg);

    var filterCache = Object.create(null);

    /* Generate a compact single-channel-pair (R=dx, G=dy) smooth convex squircle bezel SDF map */
    function buildBevelMap(w, h, rad) {
      var q = 0.5;
      var cw = Math.max(8, Math.min(256, Math.round(w * q)));
      var ch = Math.max(8, Math.min(128, Math.round(h * q)));
      var c = document.createElement('canvas');
      c.width = cw;
      c.height = ch;
      var ctx = c.getContext('2d');
      var im = ctx.createImageData(cw, ch);
      var d = im.data;
      var hw = cw * 0.5;
      var hh = ch * 0.5;
      var sx = cw / w;
      var sy = ch / h;
      var R = Math.min(rad * Math.min(sx, sy), hw, hh);
      /* Bezel width: ~30% of shorter side, capped so large bars keep a crisp, clean rim */
      var bezel = Math.max(4, Math.min(18, Math.min(w, h) * 0.34)) * Math.min(sx, sy);

      for (var j = 0; j < ch; j++) {
        var dy = j + 0.5 - hh;
        var ay = Math.abs(dy) - (hh - R);
        var oy = ay > 0 ? ay : 0;
        var sySign = dy < 0 ? -1 : 1;
        for (var i = 0; i < cw; i++) {
          var dx = i + 0.5 - hw;
          var ax = Math.abs(dx) - (hw - R);
          var ox = ax > 0 ? ax : 0;
          var sxSign = dx < 0 ? -1 : 1;
          var L = Math.hypot(ox, oy);
          var sd = L + Math.min(Math.max(ax, ay), 0) - R;

          var k = (j * cw + i) * 4;
          if (sd >= 0 || -sd >= bezel) {
            d[k] = 128;
            d[k + 1] = 128;
            d[k + 2] = 128;
            d[k + 3] = 255;
            continue;
          }

          var nx, ny;
          if (L > 0) {
            nx = (ox / L) * sxSign;
            ny = (oy / L) * sySign;
          } else if (ax > ay) {
            nx = sxSign;
            ny = 0;
          } else {
            nx = 0;
            ny = sySign;
          }

          /* Smooth convex glass profile: flat clear center, strong optical bend toward the rim */
          var t = 1 + sd / bezel; // 0 at inner edge of bevel -> 1 at outer rim
          var mag = Math.pow(Math.sin(t * Math.PI * 0.5), 1.3);
          d[k] = Math.max(0, Math.min(255, Math.round(128 - nx * mag * 127)));
          d[k + 1] = Math.max(0, Math.min(255, Math.round(128 - ny * mag * 127)));
          d[k + 2] = 128;
          d[k + 3] = 255;
        }
      }
      ctx.putImageData(im, 0, 0);
      return c.toDataURL('image/png');
    }

    function ensureFilter(bw, bh, br) {
      var id = 'lgF_' + bw + '_' + bh + '_' + br;
      if (filterCache[id]) return id;
      filterCache[id] = true;

      var f = document.createElementNS(NS, 'filter');
      f.id = id;
      f.setAttribute('color-interpolation-filters', 'sRGB');
      f.setAttribute('filterUnits', 'userSpaceOnUse');
      f.setAttribute('x', '0');
      f.setAttribute('y', '0');
      f.setAttribute('width', String(bw));
      f.setAttribute('height', String(bh));

      var scale = Math.min(36, Math.max(18, Math.min(bw, bh) * 0.52)).toFixed(1);
      var img = document.createElementNS(NS, 'feImage');
      img.setAttribute('result', 'map');
      img.setAttribute('x', '0');
      img.setAttribute('y', '0');
      img.setAttribute('width', String(bw));
      img.setAttribute('height', String(bh));
      img.setAttribute('preserveAspectRatio', 'none');
      img.setAttribute('href', buildBevelMap(bw, bh, br));

      var disp = document.createElementNS(NS, 'feDisplacementMap');
      disp.setAttribute('in', 'SourceGraphic');
      disp.setAttribute('in2', 'map');
      disp.setAttribute('scale', scale);
      disp.setAttribute('xChannelSelector', 'R');
      disp.setAttribute('yChannelSelector', 'G');

      f.appendChild(img);
      f.appendChild(disp);
      svg.appendChild(f);
      return id;
    }

    function applyLens(el) {
      if (!el || !el.isConnected || el.hasAttribute('data-glass-skip')) return;
      var w = el.offsetWidth;
      var h = el.offsetHeight;
      if (w < 20 || h < 20 || w > 900 || h > 160) return;

      /* Quantize dimensions to 8px buckets so filters are heavily reused */
      var bw = Math.max(24, Math.round(w / 8) * 8);
      var bh = Math.max(24, Math.round(h / 8) * 8);
      var rawR = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      var br = Math.round(Math.min(rawR, bw * 0.5, bh * 0.5) / 4) * 4;
      var key = bw + '_' + bh + '_' + br;
      if (el.dataset.lgKey === key) return;
      el.dataset.lgKey = key;

      var id = ensureFilter(bw, bh, br);
      el.style.setProperty('--lg-lens', 'url(#' + id + ')');
      el.setAttribute('data-lg-ready', '1');
    }

    var ro = new ResizeObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        applyLens(entries[i].target);
      }
    });

    function observeTree(root) {
      if (!root || root.nodeType !== 1) return;
      if (root.matches && root.matches(LENS_SELECTOR)) ro.observe(root);
      if (root.querySelectorAll) {
        var list = root.querySelectorAll(LENS_SELECTOR);
        for (var i = 0; i < list.length; i++) ro.observe(list[i]);
      }
    }

    observeTree(document.body);
    new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1) observeTree(added[j]);
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* 2. Zero-idle-cost interactive specular sheen & gel-pull drag physics on buttons */
  var BTN_SELECTOR = '.pill,.icon-btn,.nb,.snd-btn,.cg-add-btn,.set-close,.action-btn';
  var activeHover = null;
  var hoverRaf = 0;
  var lastX = 0;
  var lastY = 0;

  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var btn = e.target && e.target.closest ? e.target.closest(BTN_SELECTOR) : null;
    if (!btn) return;
    activeHover = btn;
    lastX = e.clientX;
    lastY = e.clientY;
    if (!hoverRaf) {
      hoverRaf = requestAnimationFrame(function () {
        hoverRaf = 0;
        if (!activeHover || !activeHover.isConnected) return;
        var r = activeHover.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          activeHover.style.setProperty('--mx', (((lastX - r.left) / r.width) * 100).toFixed(1) + '%');
          activeHover.style.setProperty('--my', (((lastY - r.top) / r.height) * 100).toFixed(1) + '%');
        }
      });
    }
  }, { passive: true });

  /* Elastic gel-pull physics when holding & dragging a Liquid Glass button */
  if (!REDUCED) {
    var pulled = null;
    var pullStartX = 0;
    var pullStartY = 0;
    var pullMoved = false;

    document.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      var btn = e.target && e.target.closest ? e.target.closest(BTN_SELECTOR) : null;
      if (!btn || btn.disabled) return;
      pulled = btn;
      pullStartX = e.clientX;
      pullStartY = e.clientY;
      pullMoved = false;
      btn.classList.add('lg-pressing');
    }, { passive: true });

    window.addEventListener('pointermove', function (e) {
      if (!pulled) return;
      var dx = e.clientX - pullStartX;
      var dy = e.clientY - pullStartY;
      var dist = Math.hypot(dx, dy);
      if (dist < 4 && !pullMoved) return;
      pullMoved = true;
      /* Soft rubber-band stretch along pull direction, capped at 10px */
      var maxPull = 10;
      var damp = maxPull * Math.tanh(dist / 42);
      var ux = dist > 0.01 ? dx / dist : 0;
      var uy = dist > 0.01 ? dy / dist : 0;
      var tx = (ux * damp).toFixed(2);
      var ty = (uy * damp).toFixed(2);
      var stretch = Math.min(0.06, (damp / maxPull) * 0.055);
      var sx = (1 + Math.abs(ux) * stretch - Math.abs(uy) * stretch * 0.5).toFixed(3);
      var sy = (1 + Math.abs(uy) * stretch - Math.abs(ux) * stretch * 0.5).toFixed(3);
      pulled.style.translate = tx + 'px ' + ty + 'px';
      pulled.style.scale = sx + ' ' + sy;
    }, { passive: true });

    function releasePull() {
      if (!pulled) return;
      var el = pulled;
      pulled = null;
      el.classList.remove('lg-pressing');
      el.style.translate = '';
      el.style.scale = '';
    }
    window.addEventListener('pointerup', releasePull, { passive: true });
    window.addEventListener('pointercancel', releasePull, { passive: true });
  }

  window.LiquidGlass = {
    refresh: function () {}
  };
})();
