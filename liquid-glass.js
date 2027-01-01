(()=>{function Qt(n,t,{omega:i,zeta:c},f){let d=n.x-t;if(c>.9995){let M=n.v+i*d,g=Math.exp(-i*f);n.x=t+(d+M*f)*g,n.v=(n.v-i*M*f)*g}else{let M=i*Math.sqrt(1-c*c),g=(n.v+c*i*d)/M,v=Math.exp(-c*i*f),b=Math.cos(M*f),k=Math.sin(M*f),T=(d*b+g*k)*v;n.x=t+T,n.v=v*M*(g*b-d*k)-c*i*T}let y=Math.max(1,Math.abs(t)),x=Math.abs(n.x-t)<5e-4*y&&Math.abs(n.v)<.005*y;return x&&(n.x=t,n.v=0),!x}var Da={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Q={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Mo={...Da,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Gs={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Cr={...Da,stack:3.5,hold:.5},di={...Mo,stack:Cr.stack,hold:Cr.hold},lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Oa={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},xe={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Zt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Eo(n){return Zt.on?Math.min(Math.max(Zt.reach*n,Zt.reachMin),Math.max(Zt.reachMin,Zt.reachMax)):0}var yo=new WeakSet;var Ar=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Lr(n,t,i=.55){return t>0?Math.sign(n)*t*(1-1/(Math.abs(n)*i/t+1)):0}var Qe=(n,t,i)=>n+(t-n)*i,z=(n,t=0,i=1)=>Math.max(t,Math.min(i,n)),no=(n,t,i)=>{let c=z((i-n)/(t-n));return c*c*(3-2*c)},jn=(n,t,i)=>[Qe(n[0],t[0],i),Qe(n[1],t[1],i),Qe(n[2],t[2],i)],Br=n=>`rgb(${Math.round(n[0]*255)} ${Math.round(n[1]*255)} ${Math.round(n[2]*255)})`,Os=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function To(n){for(let t=n;t;t=t.parentElement){let i=getComputedStyle(t).backgroundColor;if(Os(i))return i}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var ua=120,Fr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ns=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Us=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,zs=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function Is(){let n=document.createElement("canvas"),t=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let i=(e,a)=>{let r=t.createShader(e);return r?(t.shaderSource(r,a),t.compileShader(r),r):null},c=t.getExtension("KHR_parallel_shader_compile"),f=i(t.VERTEX_SHADER,Ns);if(!f)return null;let d=0;t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);let y=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},x=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},M=e=>{let a=t.createTexture();return t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),x(e),e&&t.generateMipmap(t.TEXTURE_2D),a},g={clear:y(),face:y()},v=(e,a,r,s)=>e.tex&&e.w===a&&e.h===r?(t.bindTexture(t.TEXTURE_2D,e.tex),!1):(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),x(s),t.texStorage2D(t.TEXTURE_2D,s?Math.floor(Math.log2(Math.max(a,r)))+1:1,t.RGBA8,a,r),e.w=a,e.h=r,!0),b=(e,a,r,s,l=r,u=g.clear)=>{let o=a.width,p=a.height;if(v(e,o,p,r)&&(s=null),s&&u.ctx){let m=Math.min(o,Math.max(u.canvas.width,s.w)),L=Math.min(p,Math.max(u.canvas.height,s.h));(u.canvas.width!==m||u.canvas.height!==L)&&(u.canvas.width=m,u.canvas.height=L),s={x:Math.min(s.x,o-m),y:Math.min(s.y,p-L),w:m,h:L};let P=u.ctx;P.globalCompositeOperation="copy",P.imageSmoothingEnabled=!1,P.drawImage(a,s.x,s.y,s.w,s.h,0,0,s.w,s.h),t.texSubImage2D(t.TEXTURE_2D,0,s.x,p-s.y-s.h,t.RGBA,t.UNSIGNED_BYTE,u.canvas)}else s=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,a);return l&&t.generateMipmap(t.TEXTURE_2D),s??null},k=y(),T=y();if(!k.ctx||!T.ctx)return null;let B=12,O=new Map,ee=0,te=(e,a)=>{let r=y();return r.canvas.width=e,r.canvas.height=a,r},ae=(e,a,r,s,l)=>{let u=`${e}x${a}|${r}x${s}`,o=O.get(u);if(!o){if(O.size>=B){let p="",m=1/0;for(let[P,N]of O)N.used<m&&([p,m]=[P,N.used]);let L=O.get(p);for(let P of L?[L.back,L.front]:[])P&&(P.canvas.width=P.canvas.height=0);O.delete(p)}O.set(u,o={back:te(e,a),front:null,used:0,of:l})}return r&&!o.front&&(o.front=te(r,s)),o.used=++ee,o},Z={most:2},ie=(e,a)=>{let r=e.refraction;if(!r||e.blob?.material||z(r.blurMix??1)<1)return 0;let s=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*a;return s>0?z(Math.floor(Math.log2(s*.8)-.5),0,Z.most):0},Se=(e,a,r)=>{let s=e.refraction;return s.tab?!0:r||e.face||e.frame||(s.blur??0)>0||e.blob||(e.droplet?.r??0)>0||e.droplets?.length||(s.radial??0)>0||(s.bezel?.depth??0)>0?!1:Math.max(s.blurCenter,s.blurEdge)+Math.log2(Math.max(e.unit*a/2.27,.001))<-.01},w=new Map,I=y();if(!I.ctx)return null;let A=[],W=new Map,Y=.5,me=new Set,de=.25,$=2,G=document.createElement("canvas"),ne=G.getContext("2d",{willReadFrequently:!0}),ut=e=>{if(!ne)return null;let a=Math.max(1,Math.round(e.width*de)),r=Math.max(1,Math.round(e.height*de));return(G.width<a||G.height<r)&&(G.width=Math.max(G.width,a),G.height=Math.max(G.height,r)),ne.globalCompositeOperation="copy",ne.imageSmoothingQuality="high",ne.drawImage(e,0,0,e.width,e.height,0,0,a,r),ne.getImageData(0,0,a,r).data},ke=(e,a)=>{if(e.length!==a.length)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-a[r])>$)return!0;return!1},we,q=()=>{if(we!==void 0)return we;we=null;let e=i(t.FRAGMENT_SHADER,Us),a=t.createProgram(),r=t.createFramebuffer();return!e||!a||!r?null:(t.attachShader(a,f),t.attachShader(a,e),t.bindAttribLocation(a,d,"a"),t.linkProgram(a),we={program:a,at:null,fbo:r,sure:!1})},He=()=>{let e=q();if(!e||e.sure)return!!e;if(t.getProgramParameter(e.program,t.LINK_STATUS)){t.useProgram(e.program),t.uniform1i(t.getUniformLocation(e.program,"uWas"),4),t.uniform1i(t.getUniformLocation(e.program,"uNext"),5),e.at=t.getUniformLocation(e.program,"uMix");let a={tex:null,w:0,h:0};t.activeTexture(t.TEXTURE5),v(a,1,1,!1),t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a.tex,0),e.sure=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;for(let r of[t.TEXTURE4,t.TEXTURE5])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,Le.front);e.sure&&(t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3)),t.deleteTexture(a.tex),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(Dn?.program??null)}return e.sure||(we=null),e.sure},pe=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},X=(e,a)=>{if(!He())return pe(e);let r=we;t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,e.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,e.next.tex),t.activeTexture(t.TEXTURE2),v(e.pic,e.w,e.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,r.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.pic.tex,0),t.viewport(0,0,e.w,e.h),t.useProgram(r.program),t.uniform4f(r.at,e.dx,e.dy,a,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(Dn?.program??null),t.generateMipmap(t.TEXTURE_2D)},re=400,se=2e3,Re=!1,Ce=!1,Le={back:M(!0),front:M(!1)};for(let e of[t.TEXTURE1,t.TEXTURE2,t.TEXTURE3])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,Le.front);let St=t.createTexture();t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,St),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,1,1,3),t.activeTexture(t.TEXTURE0);let Rt=120,Ht={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let R={area:15e4,sigma:5,texel:2.5,most:3},J={tex:null,fbo:null,w:0,h:0,broken:!1},nn=(e,a)=>{if(J.broken)return!1;if(J.tex&&J.w>=e&&J.h>=a)return!0;let r=Math.max(J.w,e),s=Math.max(J.h,a);J.tex&&t.deleteTexture(J.tex),J.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,J.tex),x(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,r,s);let l=!J.fbo;return J.fbo??(J.fbo=t.createFramebuffer()),t.bindFramebuffer(t.FRAMEBUFFER,J.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,J.tex,0),l&&(J.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null),J.w=r,J.h=s,!J.broken},ue={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},Jn=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],Bn=511,an=ue.face|ue.tab|ue.frame,Pn=e=>c?e|(e&an?ue.face:ue.lit)|(e&ue.frame?ue.lit:0)|(e&ue.bend?ue.pass:0):e&an?Bn:Bn&~an,Wt=ue.drops|ue.blob|ue.near,at=new Map,kt=new Map,Dn=null,Pt=e=>{let a=0;for(;e;e&=e-1)a++;return a},on=e=>{let a=at.get(e);if(a)return a;let r=i(t.FRAGMENT_SHADER,zs.replace(`
`,`
${Jn.map((u,o)=>e&1<<o?`#define ${u}
`:"").join("")}`)),s=t.createProgram();if(!r||!s)return;t.attachShader(s,f),t.attachShader(s,r),t.bindAttribLocation(s,d,"a"),t.linkProgram(s);let l={parts:e,started:s,shader:r};return at.set(e,l),l},Gn=e=>!c||!!t.getProgramParameter(e,c.COMPLETION_STATUS_KHR),rn=e=>e.ready!==void 0||Gn(e.started),Qn=e=>{if(e.ready!==void 0)return e.ready;if(!t.getProgramParameter(e.started,t.LINK_STATUS))return t.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[f,e.shader].map(r=>t.getShaderInfoLog(r)).join(" ")),e.ready=null;kt.clear();let a=e.started;return t.useProgram(a),t.uniform1i(t.getUniformLocation(a,"uBack"),0),t.uniform1i(t.getUniformLocation(a,"uFront"),1),t.uniform1i(t.getUniformLocation(a,"uAround"),2),t.uniform1i(t.getUniformLocation(a,"uFrostPic"),3),t.uniform1i(t.getUniformLocation(a,"uKeptPic"),6),Dn=e.ready={program:a,at:new Map,held:new Map,frostPassAt:t.getUniformLocation(a,"uFrostPass"),frostPassHeld:0,keptAt:t.getUniformLocation(a,"uKept"),reads:!1,origin:t.getUniformLocation(a,"uAt"),warm:!1}},Dt=(e,a)=>{let r,s=1/0;for(let l of at.values()){if((l.parts&e)!==e||(l.parts^e)&ue.face||!a(l))continue;let u=16*Pt(l.parts&~e&Wt)+Pt(l.parts&~e);u<s&&([r,s]=[l,u])}return r},vn=e=>(e.sync&&t.getSyncParameter(e.sync,t.SYNC_STATUS)===t.SIGNALED&&(t.deleteSync(e.sync),e.sync=null,kt.clear()),e.ready===null||!!e.ready?.warm&&!e.sync),wa=e=>{let a=kt.get(e);if(a)return a;let r=Dt(e,l=>!!l.ready&&vn(l))??Dt(e,l=>!!l.ready);for(;!r?.ready&&(r=Dt(e,l=>l.ready===void 0&&Gn(l.started))??Dt(e,l=>l.ready===void 0)??(at.has(e)?void 0:on(e)),!!r);)Qn(r);let s=r?.ready??(e&an?wa(Pn(e&~an)):null);return s&&(kt.set(e,s),c&&Un(e)),s},va=e=>{Dn!==e&&(Dn=e,t.useProgram(e.program))},sn=(e,a)=>{let r=e.refraction,s=r&&!e.blob?.material?Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*a:0,l=s>=R.sigma&&4*e.hx*e.hy*a*a>=R.area?Math.min(R.most,Math.floor(s/R.texel)):0;return l>=2?l:0},j=(e,a,r)=>{let s=e.refraction,l=0;e.face&&(l|=ue.face),s?.tab&&(l|=ue.tab),e.frame&&(l|=ue.frame);let u=e.face?.bezel??0,o=u>0&&(e.face?.share??1)>=1;return!(o&&e.face?.kitLight===void 0)&&!(u>0&&(s?.tab?.lift??0)>0)&&(l|=ue.lit),!o&&((s?.radial??0)>0||(s?.bezel?.depth??0)>0)&&(l|=ue.bend),r&&(l|=ue.pass),((e.droplet?.r??0)>0||e.droplets?.length)&&(l|=ue.drops),e.blob&&(l|=ue.blob),a&&(l|=ue.near),Pn(l)},ya=[Bn,Bn&~an],Gt=new Set,Zn=!1,Ct=[],xt={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},yn=0,On=!1,Ma=e=>!!Dt(e,a=>a.ready!==null&&!(a.parts&~e&Wt)),ea=e=>{let a=Qn(e);if(a){va(a);for(let r of[t.TEXTURE2,t.TEXTURE1,t.TEXTURE0])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,Le.front);t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),a.warm=!0,kt.clear()}},Mn=0,$t=0,ln=e=>{let{pointerType:a,buttons:r}=e;e.type==="pointermove"&&a==="mouse"&&!r?$t=performance.now():Mn=performance.now()},_a=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],U=e=>{for(let a of _a)e?window.addEventListener(a,ln,{passive:!0,capture:!0}):window.removeEventListener(a,ln,{capture:!0})},be=e=>ya.includes(e.parts),Me=0,Oe=()=>{let e=[...at.values()].filter(a=>a.sync||a.ready!==null&&!a.ready?.warm&&(Me<xt.tries||!be(a)));return e.find(a=>a.sync)??e.find(a=>!be(a)&&rn(a))??e.find(a=>!be(a))??e[0]},Lt=()=>c?ya.filter(e=>!at.has(e)):[],Ze=()=>[...ze.keys()].some(e=>e.visible),Vt=!1,Ea=()=>!!document.getAnimations?.().some(e=>e.playState==="running"&&e.playbackRate!==0),qt,Ot=0,un=0,Nn=!1,ot=()=>{if(st||Ze())return;if(yn){if(!On||!Ct.length)return;clearTimeout(yn)}yn=0;let e=Oe();if(e!==qt&&([qt,Ot]=[e,performance.now()]),Nn!==!!e&&U(Nn=!!e),!e&&!Ct.length&&!Lt().length)return;let a=()=>{if(yn=0,st)return U(!1);if(Ze())return;if(document.hidden)return document.addEventListener("visibilitychange",ot,{once:!0});we&&!we.sure&&Gn(we.program)&&He();let s=Lt();if(Ct.length){for(let l of Ct.splice(0))Ma(l)||on(l);t.flush()}else if(s.length&&[...at.values()].every(rn))s.forEach(on),t.flush();else{let l=performance.now(),u=Oe();if(u?.sync)vn(u);else if(u&&rn(u)){un||(un=l);let o=l-(be(u)?Math.max(Mn,$t):Mn)>xt.calm;o&&l-Ot>xt.calm&&!Cn&&!Ea()?ea(u):be(u)?Me+=o?1:0:(o&&l-Ot>xt.most||!Ra()&&l-un<xt.load&&!Cn&&l-Mn>xt.wait)&&ea(u)}}ot()};On=!Ct.length&&!!e&&be(e)&&!e.sync&&rn(e);let r=xt.calm+Math.max(Mn,$t,Ot)-performance.now();yn=window.setTimeout(()=>{On=!1,typeof requestIdleCallback=="function"?requestIdleCallback(a,{timeout:1e3}):a()},On?r>0?r+xt.wait:xt.last:xt.wait)},Un=e=>{!Ct.includes(e)&&!Ma(e)&&Ct.push(e),ot()},Ta=e=>Pn(e.reduce((a,r)=>a|ue[r],0)),ta=(e=["face","tab","lit"],a=!1)=>{let r=Ta(e);if(a)return Un(r);Gt.add(r),!Zn&&(Zn=!0,queueMicrotask(()=>{Zn=!1;let s=[...Gt];if(Gt.clear(),!st){for(let l of[ue.face,0]){let u=s.filter(p=>(p&ue.face)===l),o=u.reduce((p,m)=>p|m,0);u.length&&!Dt(o,p=>p.ready!==null)&&on(o)}Q.fade>0&&q(),t.flush(),c&&s.forEach(Un),ot()}}))},zn={most:2e4,after:5e3},ze=new Map,Fe=new Map,In=!1,En=!1,Sa=e=>{e.type==="pointerdown"&&(In=!0);let a=e.target;if(a instanceof Node&&[...ze.keys()].some(r=>je(r)?.contains(a))&&(En=!0,ge()),In&&!ze.size)for(let r of["pointerdown","keydown"])window.removeEventListener(r,Sa,{capture:!0})};for(let e of["pointerdown","keydown"])window.addEventListener(e,Sa,{passive:!0,capture:!0});let Ra=()=>In||navigator.userActivation?.hasBeenActive!==!1,Ha=e=>{if(!c||Ra()||e.parts?.includes("frame"))return!1;let a=performance.getEntriesByType("navigation")[0];return!a?.loadEventEnd||performance.now()-a.loadEventEnd<zn.after},We=e=>Dt(e,a=>!!a.ready&&vn(a))??Dt(e,a=>a.ready!==null),Tn=e=>ze.get(e)?.need??Ta(e.parts),cn=e=>{let a=We(e);return!!a&&!vn(a)},mt=()=>[...ze.keys()].some(e=>e.visible&&cn(Tn(e))),io=(e,a)=>{let r=ze.get(e);return!r||!e.visible?!1:(r.since||(r.since=a||1),!En&&(cn(Tn(e))||mt())&&a-r.since<zn.most?!0:(ze.delete(e),Fe.set(e,r),Ze()||ot(),!1))},Wa=(e,a)=>{let r=Fe.get(e);return!r||(Fe.delete(e),En||performance.now()-r.since>=zn.most)||(!We(a)&&on(a)&&t.flush(),!cn(a)&&!mt())?!1:(r.need=a,ze.set(e,r),e.dirty=!0,ge(),!0)},ka=({at:e,program:a},r)=>(e.has(r)||e.set(r,t.getUniformLocation(a,r)),e.get(r)??null),Ie=[],ct=[],Sn=[],E=(e,a,r,s,l)=>{ct.push(e),Sn.push(r===void 0?1:s===void 0?2:l===void 0?3:4),Ie.push(a,r??0,s??0,l??0)},$a=e=>{let{held:a}=e;for(let r=0;r<ct.length;r++){let s=r*4,l=Ie[s],u=Ie[s+1],o=Ie[s+2],p=Ie[s+3],m=a.get(ct[r]);if(m&&m[0]===l&&m[1]===u&&m[2]===o&&m[3]===p)continue;m?[m[0],m[1],m[2],m[3]]=[l,u,o,p]:a.set(ct[r],m=[l,u,o,p]);let L=ka(e,ct[r]);L&&(Sn[r]===1?t.uniform1f(L,l):Sn[r]===2?t.uniform2f(L,l,u):Sn[r]===3?t.uniform3f(L,l,u,o):t.uniform4f(L,l,u,o,p))}},na=new WeakMap,_=new Set,et={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},Yt=[],$e={x:0,y:0,row:0},Xn=[],_n=0,aa=0,oe=null,wt=!1,ft=!1,Ft=e=>{e.canvas.shows={}},rt=()=>{for(let{v:e,x:a,y:r,w:s,h:l,only:u}of Yt){delete e.canvas.settle,Ft(e),e.ctx.clearRect(0,0,s,l);for(let o of u)e.ctx.drawImage(n,a+o.x,n.height-r-l+o.y,o.w,o.h,o.x,o.y,o.w,o.h)}Yt.length=0,$e.x=$e.y=$e.row=0},Xe=(e,a)=>{wt||(wt=e>n.width||a>n.height),n.width!==e&&(n.width=e),n.height!==a&&(n.height=a)},Ye=(e,a=et.step)=>Math.ceil(e/a)*a,ve=(e,a)=>Xe(Math.max(n.width,Ye(e)),Math.max(n.height,Ye(a))),Ee=(e,a=1,r=n.width,s=et.step)=>{let l=0,u=r;for(let L=0;L<e.length;L+=2)l+=e[L]*e[L+1]*a,u=Math.max(u,e[L]);u=Ye(Math.max(u,Math.min(et.side,Math.sqrt(l))),s);let o=0,p=0,m=0;for(let L=0;L<e.length*a;L+=2){let P=L%e.length;o+e[P]>u&&(p+=m,o=m=0),o+=e[P],m=Math.max(m,e[P+1])}return{w:u,h:Math.min(p+m,et.side,Math.floor(et.most/u/s)*s)}},Be=()=>{let e=[..._].filter(s=>s.visible&&na.get(s)?.clear===!1).map(({canvas:s})=>({w:s.width,h:s.height,b:s.getBoundingClientRect()})),a=[],r=0;for(;e.length;){let s=e.splice(-1),l=0;for(let{w:u,h:o,b:p}of s){l+=u*o;for(let m=e.length;m--;){let L=e[m].b;L.left<p.right&&L.right>p.left&&L.top<p.bottom&&L.bottom>p.top&&s.push(...e.splice(m,1))}}l<=r||(r=l,a=s.flatMap(({w:u,h:o})=>[u+u%2,o+o%2]))}return a},Nt=(e,a)=>{let r=e+e%2,s=a+a%2;if(Xn.push(r,s),$e.x+r>n.width&&($e.y+=$e.row,$e.x=$e.row=0),r>n.width||$e.y+s>n.height){if(Yt.length&&(rt(),++_n>1&&!Re)){let{w:u,h:o}=Ee(Xn,2);ve(u,o)}$e.x=$e.y=$e.row=0,ve(r,s)}Yt.length||t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR]);let l={x:$e.x,y:$e.y};return $e.x+=r,$e.row=Math.max($e.row,s),l},At=e=>{rt(),_n&&e&&(oe=Ee(Xn)),wt&&!e&&(ft=!0),wt=!1,aa=_n?aa+1:0,oe&&aa>=et.patience&&(ve(oe.w,oe.h),oe=null),_n=Xn.length=0},Te=0,Ve=()=>{if(Te=0,st||Cn)return;let e=2,a=2,r=new Set;for(let{canvas:s}of _)e=Math.max(e,s.width),a=Math.max(a,s.height),r.add(`${s.width}x${s.height}`);if(ft&&_.size){let s=Ee(Be(),1,e,et.fit),l=Ye(Math.max(a,s.h),et.fit);(!(s.w<=n.width&&l<=n.height)||s.w*l<n.width*n.height*(1-et.spare))&&Xe(s.w,l)}else oe&&ve(oe.w,oe.h);oe=null,ft=wt=!1,(!_.size||n.width*n.height>et.most&&Ye(e)*Ye(a)<=et.most)&&Xe(Ye(e),Ye(a));for(let[s,l]of O)if(!r.has(l.of)){for(let u of[l.back,l.front])u&&(u.canvas.width=u.canvas.height=0);O.delete(s)}for(let[s,l]of w)na.get(s)?.clear&&(t.deleteTexture(l.back.tex),t.deleteTexture(l.front.tex),w.delete(s));for(let s of Hn.keys())mo(s);for(let s of W.values())if(!s.since)for(let l of[s.was,s.next])t.deleteTexture(l.tex),l.tex=null,l.w=l.h=0;if(!_.size){for(let s of[g.clear,g.face,I])s.canvas.width=s.canvas.height=1;G.width=G.height=1,J.tex&&t.deleteTexture(J.tex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Le.front),J.tex=null,J.w=J.h=0}},qe=()=>{Te||(Te=window.setTimeout(Ve,et.rest))},vt=window.matchMedia("(prefers-reduced-motion: reduce)"),st=!1,Rn=document.createElement("canvas");Rn.width=Rn.height=1;let Pe=Rn.getContext("2d",{willReadFrequently:!0}),lo=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,oa=new Map,Va=e=>{if(!Pe)return[1,1,1,1];let a=lo.test(e)&&!/currentcolor/i.test(e),r=a?oa.get(e):void 0;if(r)return[r[0],r[1],r[2],r[3]];let s=document.createElement("span");s.style.color=e,document.body.appendChild(s);let l=getComputedStyle(s).color;s.remove(),Pe.clearRect(0,0,1,1),Pe.fillStyle=l,Pe.fillRect(0,0,1,1);let[u,o,p,m]=Pe.getImageData(0,0,1,1).data;return a&&(oa.size>400&&oa.clear(),oa.set(e,[u/255,o/255,p/255,m/255])),[u/255,o/255,p/255,m/255]},ce={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},fe={x:0,y:0,over:null,id:-1},it=new Map,ra=!1,je=e=>e.canvas.parentElement,Ca=e=>!!e.blob&&Math.abs(fe.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(fe.y-(e.sy+e.blob.y))<=e.blob.hy,Ke=(e,a)=>{if((Math.abs(fe.x-a.sx)>a.hx||Math.abs(fe.y-a.sy)>a.hy)&&!Ca(a))return!1;if(a.free)return!0;let r=je(e);return!!r&&fe.over instanceof Node&&r.contains(fe.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},yt=e=>{let a=je(e);for(let[r,s]of it){let l=je(r);if(r!==e&&!s.free&&r.visible&&a&&l&&l!==a&&a.contains(l)&&Ke(r,s))return!1}return!0},kn=e=>{let a=it.get(e);return!a||e.follows||a.free||a.lent||a.press||a.key||ce.mix>0||W.get(e)?.due?!1:!(fe.over instanceof Node&&je(e)?.contains(fe.over))},fn=(e,a,r)=>{let s=it.get(e);if(!s)return!1;let l=s.press||s.key,u=lt.on&&l?lt.press:0;if(r){let o=s.glow.x!==u;return s.glow.x=u,s.glow.v=0,o}return Qt(s.glow,u,l?{omega:2*Math.PI/Math.max(lt.rise,.01),zeta:z(1-lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(lt.fade,.01),zeta:1},a)},Mt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",dn=new Map,qa=(e,a=!1)=>{if(a)return{...qa(e),...Gs};if(e<=0)return Da;if(e>=1)return Mo;let r={...Da};for(let s of Object.keys(r))r[s]=Qe(Da[s],Mo[s],e);return r},La=(e,a,r,s,l,u=!1,o=!1)=>{let p=je(e);if(!p)return null;let m=dn.get(e);m||dn.set(e,m={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let L=p.getBoundingClientRect();m.glow.x<.08&&(m.spread.x=m.spread.v=0),m.x=a===void 0?0:z(a-(L.left+L.width/2),-L.width/2,L.width/2),m.y=r===void 0?0:z(r-(L.top+L.height/2),-L.height/2,L.height/2),m.choice=!!s,m.halo=u,m.brief=o,m.height=(s??l??p).offsetHeight,m.small=s?0:1-no(2,2.4,(l??p).offsetWidth/Math.max(m.height,1));let P=qa(m.small,m.brief),N=e.button===!0?1:e.flash??1;return m.level=Math.min(Math.max(m.glow.x,0)+(s?P.select:N),P.stack*N),m.hold=P.hold,ge(),m},bs=(e,a,r)=>{let s=dn.get(e);if(!s)return!1;if(r){let L=s.glow.x!==0;return s.glow.x=s.glow.v=s.spread.x=s.spread.v=s.hold=0,L}let l=s.by!==-1||s.key||s.hold>0,u=s.hold>0;s.hold=Math.max(0,s.hold-a);let o=qa(s.small,s.brief),p=Qt(s.glow,l?s.level:0,{omega:l?o.riseSpeed:o.fadeSpeed,zeta:1},a),m=Qt(s.spread,l||s.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},a);return u||p||m&&s.glow.x>.004},_o=e=>{let a=dn.get(e);if(!a||a.glow.x<=.004)return;let r=qa(a.small,a.brief),s=Math.max(.5,e.grow??1),l=z(a.spread.x),u=a.choice?r.selectReach+r.selectSpread*l:r.reach+r.spread*l;return{x:a.x/s,y:a.y/s,r:a.height*u,amount:Math.max(0,a.glow.x)*r.amount,blob:1,halo:a.halo?{around:"body",amount:r.halo}:void 0}},jt=new Map,Ho=e=>{let a=jt.get(e);return a||jt.set(e,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},Wo=(e,a)=>{let r=e.getBoundingClientRect();return{x:r.left+r.width/2-a.x.x,y:r.top+r.height/2-a.y.x}},$o=(e,a)=>{a.by=null,e.held=!1},gs=(e,a,r)=>{let s=jt.get(e);if(!s&&e.grow===void 0)return!1;let l=je(e);if(!l)return!1;let u=s??Ho(e);u.by&&(e.pull!==!0||!xe.on)&&$o(e,u);let o=1,p=1,m=!1;if(r)u.x.x=u.x.v=u.y.x=u.y.v=u.driftX=u.driftY=0;else if(u.by||u.x.x!==0||u.y.x!==0||u.x.v!==0||u.y.v!==0||u.driftX!==0||u.driftY!==0){let H=Math.max(l.offsetWidth,1),Ne=Math.max(l.offsetHeight,1),he=Math.max(H,Ne),Ae=he<=xe.smallUntil,Ut=0,dt=0,le=u.by;if(le){let K=Wo(l,u),Kt=Ae?le.nowX-le.x-(K.x-le.cx):le.nowX-z(le.nowX,K.x-H/2,K.x+H/2),ia=Ae?le.nowY-le.y-(K.y-le.cy):le.nowY-z(le.nowY,K.y-Ne/2,K.y+Ne/2),Ln=Ae?xe.smallReach+xe.smallReachPerPx*he:Math.min(xe.reachMax,xe.reach+xe.reachPerPx*he);Ut=Lr(Kt,Ln,xe.resistance),dt=Lr(ia,Ln,xe.resistance),a>0&&(u.driftX+=((K.x-le.lastX)/a-u.driftX)*Math.min(1,a*xe.driftIn),u.driftY+=((K.y-le.lastY)/a-u.driftY)*Math.min(1,a*xe.driftIn)),le.lastX=K.x,le.lastY=K.y}else u.driftX=Math.abs(u.driftX)<1?0:u.driftX*Math.exp(-a*xe.driftOut),u.driftY=Math.abs(u.driftY)<1?0:u.driftY*Math.exp(-a*xe.driftOut);let tt=le?{omega:2*Math.PI/(xe.follow+xe.followPerPx*le.size),zeta:1}:{omega:2*Math.PI/xe.release,zeta:1-xe.releaseBounce},_e=Qt(u.x,Ut,tt,a),zt=Qt(u.y,dt,tt,a),Tt=Ae?xe.smallStretchMax:xe.stretchMax,hn=(K,Kt,ia)=>Math.min(Tt,xe.stretch*Math.abs(K.x)/Kt+xe.stretchPerSpeed*Math.abs(K.v)+xe.stretchPerDrift*Math.abs(ia)),Wn=hn(u.x,H,u.driftX),ht=hn(u.y,Ne,u.driftY);o=(1+Wn)/Math.sqrt(1+ht),p=(1+ht)/Math.sqrt(1+Wn),m=!!le||_e||zt||u.driftX!==0||u.driftY!==0}let L=Math.abs(u.x.x)>.01||Math.abs(u.y.x)>.01,P=`${u.x.x.toFixed(3)}px`,N=`${u.y.x.toFixed(3)}px`,C=L?u.own?`calc(${u.own[0]} + ${P}) calc(${u.own[1]??"0px"} + ${N})`:`${P} ${N}`:"",F=e.grow??1,S=Math.abs(o-1)<1e-4&&Math.abs(p-1)<1e-4,D=S?F===1?"":F.toFixed(4):`${(F*o).toFixed(5)} ${(F*p).toFixed(5)}`;(C!==u.moved||D!==u.scaled)&&(m=!0),C!==u.moved&&(l.style.translate=u.moved=C),D!==u.scaled&&(l.style.scale=u.scaled=D);let V=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return V.x=L?u.x.x:0,V.y=L?u.y.x:0,V.sx=S?1:o,V.sy=S?1:p,m},uo=e=>{let a=ce.x-e.screenX,r=ce.y-e.screenY,s=Math.hypot(a,r),l=e.cursorLight||e.face?.follow?ce.mix:0;return{aim:l>0&&s>.5?Math.round(Math.atan2(r,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:l}},Vo=(e,a)=>{let r=lt.on&&a.pointerLight!==!1?z(e.glow.x):0;if(r<=0)return null;let s=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],l=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(a.hx,a.hy),u=z(lt.size*2*l,lt.sizeMin,Math.max(lt.sizeMin,lt.sizeMax));return[e.x,e.y,u,r*z(Qe(lt.strengthDark,lt.strength,no(.25,.6,s)))]},Ya=4,ja=Array.from({length:Ya},(e,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${a}]`)),xs=Array.from({length:Ya},(e,a)=>`uNearPair[${a}]`),sa=ja[0].length*4+2,co=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*z((1-(e.face?.kitLight??e.refraction.frost))/.4):0,ws=e=>{let a=e.reflection?z(e.reflection.height*Q.reach,Q.reachMin,Math.max(Q.reachMin,Q.reachMax)):0;return{deep:Math.max(.01,Q.depth)*Math.max(1,Math.min(e.hx,e.hy,a||1/0)),reach:co(e)>0&&e.reflection?a:0,soft:Math.max(0,Q.soft)*a}},qo=28,Yo=new Set,Bt=new Map,fo=new Set,Ka=!1,vs=(e,a)=>{let r=je(e);if(!r||!a||a.width<2||a.height<2)return null;let s=a.scale&&a.scale>0?a.scale:1,l=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),u=a.refraction?(a.band??0)*a.unit:0;return{v:e,m:a,host:r,g:s,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*s,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*s,hy:Math.max(a.hy,.5*a.unit)*s,r:l*s,fr:Math.min(Math.max(l,u),Math.max(0,Math.min(a.hx,a.hy)-.5))*s,rest:ua*a.unit*s,du:a.unit*s}},jo=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,Ko=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,ys=(e,a,r,s,l)=>{let u=1/e.du,o=a.m,p=o.refraction,m=o.border?Math.max(0,o.borderWidth??1):0,L=o.border??o.color;l.push((a.x-e.sx)*u,(a.y-e.sy)*u,a.hx*u,a.hy*u),l.push(a.r*u,a.fr*u,Math.max(r*u,.001),Math.max(o.bevel,2)*a.du*u),l.push(o.color[0],o.color[1],o.color[2],p?z(p.frost):0),l.push(L[0],L[1],L[2],m>0?z(o.borderAlpha??1):0),l.push((p?.refract??0)*a.du*u,p?1:0,m*a.g*u,uo(o).aim),l.push(o.shadow*o.strength,o.shadowSoftness*a.du*u,o.shadowOffset*a.du*u,a.du*u);let P=ws(o),N=co(e.m);l.push(P.deep*a.g*u,P.reach*a.g*u,P.soft*a.g*u,N>0?co(o)/N:0);let C=o.glow??_o(a.v);C?l.push((a.sx+C.x*a.g-e.sx)*u,(a.sy+C.y*a.g-e.sy)*u,C.r*a.g*u,Math.max(0,C.amount)):l.push(0,0,1,0);let F=it.get(a.v),S=F?Vo(F,o):null;S?l.push((a.sx+S[0]*a.g-e.sx)*u,(a.sy+S[1]*a.g-e.sy)*u,S[2]*a.g*u,S[3]):l.push(0,0,1,0);let[D,V]=[Ko(e.host),Ko(a.host)];l.push((D!==V?V>D:e.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,s)},Ms=e=>{let a=[],r=new Set;for(let o of _){if(o.button!==!0||!o.visible)continue;r.add(o);let p=e.get(o);p===void 0&&e.set(o,p=o.lens(!1));let m=vs(o,p);m&&a.push(m)}fo=r;let s=new Set,l=new Set,u=new Set;for(let o of a){let p=[];for(let F of a){if(F===o)continue;let S=Eo(Math.min(o.rest,F.rest));if(S<=0)continue;let D=Math.max(Math.abs(F.x-o.x)-o.hx-F.hx,Math.abs(F.y-o.y)-o.hy-F.hy);if(D>=Math.max(S,qo)||jo(o)!==jo(F)||o.host.contains(F.host)||F.host.contains(o.host))continue;if(D<qo){let H=j(o.m,!0,!1);Yo.has(H)||(Yo.add(H),Un(H))}let V=S*(1-no(.5,1,D/S));V>.05&&p.push({b:F,gap:D,k:V,join:(1-no(S/4,S/2,D))*z(Zt.light)})}p.sort((F,S)=>F.gap-S.gap);let m=p.length?ze.get(o.v):void 0;m&&(m.need=j(o.m,!0,sn(o.m,Math.min(window.devicePixelRatio||1,2))>0),!We(m.need)&&on(m.need)&&t.flush());let L=[],P=[];for(let{b:F,k:S,join:D}of p.slice(0,Ya))ys(o,F,S,D,L),P.push(F.host);let N=Bt.get(o.v);((N?.length??0)!==L.length||L.some((F,S)=>F!==N[S]))&&s.add(o.v),L.length?(Bt.set(o.v,L),u.add(o.v)):Bt.delete(o.v);let C=o.v.near??[];(C.length!==P.length||P.some(F=>!C.includes(F)))&&(o.v.near=P.length?P:void 0,l.add(o.v))}for(let o of[...Bt.keys()])u.has(o)||(Bt.delete(o),s.add(o));return{changed:s,regrouped:l}},ho={grain:32,most:.85},Es=(e,a,r,s,l,u)=>{let o=a.refraction;if(!o?.part||u||o.tab||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||a.droplets?.length||e.button===!0&&Zt.on&&Bt.get(e)?.length)return null;let p=a.unit,m=o.magnify>=0?1:1/(1+o.magnify),L=Math.max(a.hx,p/2)+2,P=Math.max(a.hy,p/2)+2,N=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*p,C=Math.log2(Math.max(p*r/2.27,.001)),F=Math.max(o.blurCenter,o.blurEdge)+C;if(a.face){let Ae=Math.max(0,a.face.frost??0);N=Math.max(N,Math.max(16,Math.min(L,P)/2)+2.5*Ae),F=Math.max(F,Math.log2(Math.max(Ae*.8*r,1))-.5,Math.max(C,0)+1.4)}let S=2**(Math.ceil(Math.max(F,0))+2)+4,D=(Ae,Ut,dt)=>{let le=Math.max(0,Math.floor(z(Ae*r,0,dt)-S)),tt=Math.min(dt,Math.ceil(z(Ut*r,0,dt)+S)),_e=Math.min(dt,Math.ceil((tt-le)/ho.grain)*ho.grain);return[Math.max(0,Math.min(le,dt-_e)),_e]},[V,H]=D(a.cx+Math.min(0,m*(a.bodyX-L))-N,a.cx+Math.max(0,m*(a.bodyX+L))+N,s),[Ne,he]=D(a.cy-m*P-N,a.cy+m*P+N,l);return H*he<ho.most*s*l?{x:V,y:Ne,w:H,h:he}:null},Ts=(e,a)=>!e||!!a&&e.x<=a.x&&e.y<=a.y&&e.x+e.w>=a.x+a.w&&e.y+e.h>=a.y+a.h,Fa={pad:3,most:.85},Ss=(e,a,r,s,l,u)=>{if(l||u||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,p=Math.max(e.hx/o,.5),m=Math.max(e.hy/o,.5),L=p,P=m,N=m;if(e.face){let he=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;L=p+he,P=m+he,N=m+he}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let he=e.shadowSoftness,Ae=e.shadowOffset;if(!(he>0)||!Number.isFinite(Ae))return null;L=Math.max(L,p+1.5*he),P=Math.max(P,m+Math.max(0,he-Ae,1.5*he-1.6*Ae)),N=Math.max(N,m+Math.max(0,he+Ae,1.5*he+1.6*Ae))}let C=o*a,F=(e.cx+e.bodyX)/o,S=e.cy/o,D=Math.max(0,Math.floor((F-L)*C)-Fa.pad),V=Math.min(r,Math.ceil((F+L)*C)+Fa.pad),H=Math.max(0,Math.floor((S-P)*C)-Fa.pad),Ne=Math.min(s,Math.ceil((S+N)*C)+Fa.pad);return V>D&&Ne>H&&(V-D)*(Ne-H)<Fa.most*r*s?{x:D,y:H,w:V-D,h:Ne-H}:null},Rs=(e,a,r)=>{let s=(l,u,o)=>z(Math.round(l*r),u,u+o);return e.map(l=>{let u=s(l.x,a.x,a.w),o=s(l.y,a.y,a.h);return{x:u,y:o,w:s(l.x+l.w,a.x,a.w)-u,h:s(l.y+l.h,a.y,a.h)-o}}).filter(l=>l.w>0&&l.h>0)},Jo={after:3,most:25e5},Hn=new Map,Qo=t.createFramebuffer(),ks=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...ja.flatMap(e=>e.filter(a=>/Glow|Light/.test(a)))]),Cs=new Set([...ja.flatMap(e=>e.filter(a=>/Look/.test(a)))]),Ls=e=>{if(e.length!==Ie.length)return!1;for(let a=0;a<ct.length;a++){let r=a*4;if(!(e[r]===Ie[r]&&e[r+1]===Ie[r+1]&&e[r+2]===Ie[r+2]&&(e[r+3]===Ie[r+3]||Cs.has(ct[a])))&&!ks.has(ct[a]))return!1}return!0},mo=e=>{let a=Hn.get(e);a&&(t.bindFramebuffer(t.FRAMEBUFFER,Qo),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,null,0,0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,St),t.deleteTexture(a.tex),Hn.delete(e))},Fs=(e,a,r,s,l,u)=>{let o=u>0||!!a.blob||(a.droplet?.r??0)>0||!!a.droplets?.length,p=Math.max(a.hx,a.unit/2),m=Math.max(a.hy,a.unit/2),L=V=>Math.max(0,2*Math.floor(V/2)-2),P=o?0:L((a.cx+a.bodyX-p)*r),N=o?0:L(l-(a.cy+m)*r),C=(o?s:Math.min(s,Math.ceil((a.cx+a.bodyX+p)*r)+2))-P,F=(o?l:Math.min(l,Math.ceil(l-(a.cy-m)*r)+2))-N;if(!(C>0&&F>0))return;let S=Hn.get(e);if(S&&(S.w!==C||S.h!==F))mo(e);else if(S)return S.x=P,S.y=N,S;let D=C*F;for(let V of Hn.values())D+=V.w*V.h;if(!(D>Jo.most))return S={tex:t.createTexture(),x:P,y:N,w:C,h:F,colours:0},t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,S.tex),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,C,F,3),Hn.set(e,S),S},As=(e,a,r,s,l=!1,u=!1)=>{if(st)return;e.canvas.settle&&rt();let o=s!==void 0?s:e.lens(a),p=na.get(e);if(p||na.set(e,p={sent:[],box:"",still:0}),!o||o.width<2||o.height<2){p.clear||(Ft(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),p.clear=!0,p.sent.length=0;return}if(!e.parts&&!En&&Ze())return En=e.dirty=!0,ge();let m=Math.min(window.devicePixelRatio||1,2);if(Fe.has(e)&&Wa(e,j(o,e.button===!0&&!!Bt.get(e)?.length,sn(o,m)>0)))return;let L=`${o.left}|${o.top}|${o.width}|${o.height}`;if(L!==p.box){p.box=L;let h=e.canvas.style;h.left=`${o.left}px`,h.top=`${o.top}px`,h.width=`${o.width}px`,h.height=`${o.height}px`}let P=Math.max(2,Math.round(o.width*m)),N=Math.max(2,Math.round(o.height*m));(e.canvas.width!==P||e.canvas.height!==N)&&(Ft(e),e.canvas.width=P,e.canvas.height=N,p.sent.length=0);let C=o.unit,F=o.refraction,S=!0,D,V,H=!1,Ne=!!F&&F.front!==!1&&F.paint.length>1,he=ie(o,m),Ae=F?.part?Es(e,o,m,P,N,he):null;if(F){D=w.get(e),D||w.set(e,D={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let h=performance.now(),Ge=D.w===P&&D.h===N&&D.skip===he,Je=Ts(D.held,Ae);ce.active&&Math.abs(ce.x-o.screenX)<=o.width/2+Ht.reach&&Math.abs(ce.y-o.screenY)<=o.height/2+Ht.reach&&(D.near=h);let bt=u&&h-D.near>Ht.after;if(S=!r&&Ge&&Je&&(l||bt||h-D.at<Rt),!S){let Xt=he?Math.max(2,Math.ceil(P/2**he)):P,_t=he?Math.max(2,Math.ceil(N/2**he)):N,Ue=ae(Xt,_t,Ne?P:0,Ne?N:0,`${P}x${N}`);Ue.back.ctx.setTransform(1,0,0,1,0,0),Ue.back.ctx.clearRect(0,0,Xt,_t),he?Ue.back.ctx.setTransform(Xt/o.width,0,0,_t/o.height,0,0):Ue.back.ctx.setTransform(m,0,0,m,0,0),Ne&&Ue.front&&(Ue.front.ctx.setTransform(1,0,0,1,0,0),Ue.front.ctx.clearRect(0,0,P,N),Ue.front.ctx.setTransform(m,0,0,m,0,0));let Pa=Ge&&Je&&(!Ne||!!D.front.tex&&D.front.w===P&&D.front.h===N),Yn=F.paint(Ue.back.ctx,(Ue.front??T).ctx,Pa);S=(Yn===!1||Yn==="same")&&Ge&&Je,Yn==="same"&&(D.at=h),S||(V=Ue,H=Ne&&!(Pa&&Yn==="back"),D.w=P,D.h=N,D.skip=he,D.at=h)}}Ie.length=ct.length=Sn.length=0;let Ut=F?z((1-(o.face?.kitLight??F.frost))/.4):0,dt=o.strength*Math.max(0,o.tune?.mirror??1)*Ut,le=!!o.face&&o.face.kitLight===void 0,tt=le||dt>.001?o.reflection:void 0;if(a&&o.reflection&&!tt){let h=W.get(e);h&&(h.due=!0)}let _e,zt=!1,Tt,hn=-1;if(tt){let h=W.get(e);h||(Q.fade>0&&q(),W.set(e,h={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Tt=h;let Ge=h,Je=z(tt.height*Q.reach,le?84:Q.reachMin,Math.max(Q.reachMin,Q.reachMax,le?84:0)),bt=Math.max(2,Math.ceil((o.width+2*Je)*Y)),Xt=Math.max(2,Math.ceil((o.height+2*Je)*Y)),_t=performance.now();if((a||tt.live&&r||h.w!==bt||h.h!==Xt||h.reach!==Je)&&(h.due=!0),!(h.due&&h.w&&e.around==="moving"&&!tt.live)){if(h.due&&h.w&&Re&&!tt.live&&_t-h.at<se)h.busy=!0;else if(h.due&&h.w&&_t-h.at<re)h.timer||(h.timer=window.setTimeout(()=>{Ge.timer=0,W.get(e)===Ge&&(e.repaint=!0,ge())},re-(_t-h.at)));else if(h.due){h.due=!1,(I.canvas.width!==bt||I.canvas.height!==Xt)&&(I.canvas.width=bt,I.canvas.height=Xt);let Ue=I.ctx;Ue.setTransform(1,0,0,1,0,0),Ue.clearRect(0,0,bt,Xt),Ue.setTransform(Y,0,0,Y,Je*Y,Je*Y),tt.paint(Ue,Je),_e=h,h.since&&_t-h.since>=h.over&&pe(h);let Pa=Math.max(0,tt.live?Math.min(Q.fade,re):Q.fade),Yn=h.pic.tex!==null&&h.w===bt&&h.h===Xt&&h.reach===Je,vo=Pa>0?ut(I.canvas):null;Yn&&vo&&h.glance&&ke(vo,h.glance)&&q()?(zt=!0,h.since=_t,h.over=Pa,h.even=!!tt.live,h.dx=(o.left-h.left)*Y/bt,h.dy=-(o.top-h.top)*Y/Xt):Yn||(h.since=0),h.glance=vo,h.w=bt,h.h=Xt,h.at=_t,h.left=o.left,h.top=o.top,h.reach=Je,A.push(h),S=!1}}if(h.since){S=!1;let Ue=(_t-h.since)/h.over;hn=Ue>=1?1:h.even?Ue:.5-.5*Math.cos(Math.PI*Ue),Ue<1&&me.add(e)}E("uAroundBox",(h.left-o.left-h.reach)/C,(h.top-o.top-h.reach)/C,h.w/Y/C,h.h/Y/C),E("uAroundScale",Y*C),E("uReach",Je/C)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",F?1:0),E("uRefract",F?.refract??0),E("uMag",F?.magnify??0),E("uDisp",F?.dispersion??0),E("uBlurCenter",F?.blurCenter??0),E("uBlurEdge",F?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(C*m/2.27,.001))),E("uFrost",F?.frost??0),E("uBackSkip",he),E("uFrostBlur",Math.max(0,F?.blur??0)/C),E("uFrostMix",z(F?.blurMix??1));let Wn=Math.max(0,F?.radial??0);E("uRadial",Wn&&Wn*window.innerWidth/C,Wn&&Wn*window.innerHeight/C);let ht=F?.bezel&&F.bezel.depth>0?F.bezel:void 0;E("uBezel",ht?ht.depth/C:0,ht?ht.bend/C:0,ht?z(ht.zoom??1,.25,8):1,ht?Math.max(0,ht.split??0):0),E("uBezelShine",ht?z(ht.shine??0):0);let K=o.face;if(K||F?.tab||o.frame){let h=o.frame;E("uFrame",h?.shine??0,h?.sheen??0,h?.hairline??0,h?.hairlineCap??0),E("uFrameOn",z(h?.body??0),h?1:0),E("uTab",F?.tab?.lift??0,F?.tab?.size??0,F?.tab?.zoom??1,F?.tab?.dark?1:0),E("uFace",K?.lift??0,K?.gain??0,K?.curve??0,K?.saturation??0),E("uFaceBend",K?.bezel??0,K?.pull??0,z(K?.dim??0),K?.gamma??1),E("uFaceLight",K?.shine??0,K?.sheen??0,K?.hairline??0,K?.hairlineCap??0),E("uFaceMore",z(K?.share??1),Math.max(0,K?.frost??F?.blur??0)/C,Math.max(1,K?.spread??3)/C);let Ge=K?.tint;E("uFaceTint",Ge?.color[0]??0,Ge?.color[1]??0,Ge?.color[2]??0,z(Ge?.alpha??0)),E("uFaceMade",K?.split??0,K?.squircle?1:z(h?.body??0)),E("uFaceAim",K?.kitLight!==void 0?-1:(K?.follow??0)*uo(o).mix),E("uFaceCast",K?.shadow.y??0,K?.shadow.sigma??1,K?.shadow.alpha??0,F?.tab?.px??1)}E("uCssPx",1/C),E("uSize",P,N),E("uRoom",Math.max(0,o.room?.x??0)*m,Math.max(0,o.room?.top??0)*m),E("uUnit",C*m),E("uDevicePx",1/(C*m)),E("uCenter",o.cx/C,o.cy/C),E("uHalf",Math.max(o.hx/C,.5),Math.max(o.hy/C,.5));let Kt=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/C);E("uRadius",Kt);let ia=F?ht?ht.depth/C:o.band??0:0;E("uBand",ia);let Ln=h=>Math.min(Math.max(h,ia),Math.max(0,(Math.min(o.hx,o.hy)-.5)/C));E("uFieldRadius",Ln(Kt));let[pr,br,gr,xr]=o.corners?o.corners.map(h=>Math.max(0,Math.min(h,o.hx-.5,o.hy-.5)/C)):[Kt,Kt,Kt,Kt];E("uCorners",pr,br,gr,xr),E("uFieldCorners",Ln(pr),Ln(br),Ln(gr),Ln(xr)),E("uBodyX",o.bodyX/C),E("uDrop",(o.droplet?.x??0)/C,(o.droplet?.r??0)/C,(o.droplet?.k??0)/C);let la=o.droplets,wr=la?Math.min(Fr.length,la.length):0;E("uDropCount",wr);for(let h=0;h<wr;h++)E(Fr[h],la[h].x/C,la[h].y/C,la[h].r/C,la[h].k/C);let nt=o.blob;E("uBlob",(nt?.x??0)/C,(nt?.y??0)/C,(nt?.hx??0)/C,(nt?.hy??0)/C),E("uBlobShape",(nt?.r??0)/C,(nt?.k??0)/C),E("uBlobNeck",(nt?.neck?.x??0)/C,(nt?.neck?.w??0)/C),E("uBlobFade",nt?.fade?.amount??0,nt?.fade?.reach??.5);let Jt=nt?.material;E("uBlobMat",z(Jt?.frost??0),Math.max(0,Jt?.blur??0)/C,Math.max(.05,Jt?.bendCurve??1.6),.35*Math.max(.05,Jt?.bendDepth??1)),E("uBlobLine",Math.max(0,Jt?.borderWidth??0)/C,z(Jt?.borderAlpha??0),Jt?1:0,z(Jt?.borderShade??1));let go=Jt?.color??o.color;E("uBlobLook",go[0],go[1],go[2],Math.max(0,Jt?.saturation??o.tune?.saturation??1)),E("uBevel",Math.max(o.bevel,2));let It=o.tune??{};E("uRim",.55*o.strength*(It.rim??1)),E("uCaustic",.08*o.strength*(It.caustic??1)),E("uInner",.1*o.strength*(It.inner??1)),E("uTopRefl",.3*o.strength*(It.reflection??1)),E("uTopBase",.02*o.strength*(It.reflection??1)),E("uRimWidth",Math.max(.05,It.rimWidth??1)),E("uFresnel",.02*(It.fresnel??1));let vr=o.reflection?z(o.reflection.height*Q.reach,Q.reachMin,Math.max(Q.reachMin,Q.reachMax)):0,Ps=Math.max(.01,Q.depth)*Math.max(1,Math.min(o.hx,o.hy,vr||1/0))/C;E("uMirror",z(Q.line)*dt,Q.band*dt,Ps,z(Q.dim)),E("uSoft",Math.max(0,Q.soft)*vr/C);let xo=Math.max(Q.near+Q.mid+Q.far,.001);E("uSeen",Q.near/xo,Q.mid/xo,Q.far/xo,Math.max(0,Q.gain)),E("uBounce",Math.max(0,Q.bounce),z(Q.tint)*Ut),E("uFall",Math.max(.05,Q.fall)),E("uUnder",Math.max(0,Q.under),Math.max(Q.under+.001,Q.underFull)),E("uBendCurve",Math.max(.05,It.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,It.bendDepth??1)),E("uSaturation",Math.max(0,It.saturation??1)),E("uFrostEdge",Math.max(.05,It.frostEdge??1)),E("uShadow",o.shadow*o.strength),E("uShadowSoft",o.shadowSoftness),E("uShadowOffset",o.shadowOffset),E("uShadowFlush",o.shadowFlush?1:0),E("uSurface",...o.surface),E("uColor",...o.color),E("uEdgeClear",o.edgeClear),E("uBorder",...o.border??o.color);let wo=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;E("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+wo)/C:0),E("uOutline",...o.outline?.color??o.color,wo?z(o.outline.alpha):0),E("uOutlineWidth",wo/C),E("uBorderAlpha",z(o.borderAlpha??1));let{aim:yr,mix:Ds}=uo(o);E("uLightDir",Math.cos(yr),Math.sin(yr)),E("uLightMix",Ds);let mn=o.glow??_o(e);E("uGlow",(mn?.x??0)/C,(mn?.y??0)/C,(mn?.r??0)/C,Math.max(0,mn?.amount??0)),E("uGlowHalo",mn?.halo?mn.halo.around==="blob"&&nt?2:1:0,z(mn?.halo?.amount??0)),E("uGlowBlob",z(mn?.blob??1));let ye=it.get(e),Fn=o.lightOf&&o.lightOf!==e?it.get(o.lightOf):void 0;if(ye&&(ye.lent=!!Fn),Fn)ye={...Fn,x:Fn.x+Fn.sx-Fn.bodyX-o.screenX,y:Fn.y+Fn.sy-o.screenY};else if(lt.on&&o.pointerLight!==!1){if(!ye){let Ge=je(e);ye={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ge&&getComputedStyle(Ge).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},it.set(e,ye)}ye.sx=o.screenX+o.bodyX,ye.sy=o.screenY,ye.hx=o.hx,ye.hy=o.hy,ye.bodyX=o.bodyX,ye.blob=nt?{x:nt.x,y:nt.y,hx:nt.hx,hy:nt.hy}:null;let h=ye.press||fe.id!==-1&&Ke(e,ye)&&yt(e);h!==ye.press&&(ra=!0,h&&(ye.x=fe.x-o.screenX,ye.y=fe.y-o.screenY,ye.onBlob=Ca(ye)&&(Math.abs(fe.x-ye.sx)>ye.hx||Math.abs(fe.y-ye.sy)>ye.hy))),ye.press=h}let Ba=ye?Vo(ye,o):null;Ba?E("uLight",Ba[0]/C,Ba[1]/C,Ba[2]/C,Ba[3]):E("uLight",0,0,1,0);let An=e.button===!0&&Zt.on?Bt.get(e):void 0,$n=An?Math.min(Ya,An.length/sa):0;E("uNearCount",$n),$n&&E("uNearFade",Math.max(.01,Zt.lightFade));for(let h=0;h<$n;h++){let Ge=ja[h];for(let Je=0;Je<Ge.length;Je++){let bt=h*sa+Je*4;E(Ge[Je],An[bt],An[bt+1],An[bt+2],An[bt+3])}E(xs[h],An[h*sa+sa-2],An[h*sa+sa-1])}for(let h of o.shows??[])E("uShows",h.x,h.y,h.w,h.h);if(S&&p.sent.length===Ie.length&&Ie.every((h,Ge)=>h===p.sent[Ge]))return;p.still=!V&&o.face&&o.face.bezel>0&&(o.face.share??1)>=1&&!((F?.tab?.lift??0)>0)&&Ls(p.sent)?p.still+1:0,p.sent=Ie.slice(),p.clear=!1;let Vn=Nt(P,N);t.activeTexture(t.TEXTURE0);let to=!!F&&!Se(o,m,$n);D&&V?D.held=b(D.back,V.back.canvas,!0,Ae,to,o.face?g.face:g.clear):t.bindTexture(t.TEXTURE_2D,D?.back.tex??Le.back),D?.back.tex&&(to&&!V&&!D.levels&&(t.generateMipmap(t.TEXTURE_2D),p.still=0),(to||V)&&(D.levels=to)),t.activeTexture(t.TEXTURE1),D&&V?.front&&H?b(D.front,V.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Ne&&D?.front.tex||Le.front),_e&&zt?([_e.pic,_e.was]=[_e.was,_e.pic],t.activeTexture(t.TEXTURE5),b(_e.next,I.canvas,!0)):_e&&(t.activeTexture(_e.since?t.TEXTURE5:t.TEXTURE2),b(_e.since?_e.next:_e.pic,I.canvas,!0)),Tt?.since&&(hn>=1?pe(Tt):X(Tt,hn)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Tt?.pic.tex||Le.back);let pn=sn(o,m),Mr=pn?Math.ceil(P/pn)+1:0,Er=pn?Math.ceil(N/pn)+1:0,Tr=pn>0&&nn(Mr,Er),De=wa(j(o,$n>0,Tr));if(!De)return mr(t.isContextLost()?void 0:null);va(De),$a(De);let Sr=Hn.get(e);Sr&&!p.still&&(Sr.colours=0);let pt=p.still>=Jo.after&&De.keptAt?Fs(e,o,m,P,N,$n):void 0,qn=pt?.colours===3;if(De.reads&&!qn&&(t.uniform3f(De.keptAt,0,0,0),De.reads=!1),Tr&&!qn){let h=1/(pn*J.w),Ge=1/(pn*J.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Le.front),t.bindFramebuffer(t.FRAMEBUFFER,J.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Mr,Er),t.uniform4f(De.frostPassAt,1,pn,h,Ge),t.uniform2f(De.origin,0,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,J.tex),t.uniform4f(De.frostPassAt,2,pn,h,Ge),De.frostPassHeld=2}else De.frostPassHeld&&(t.uniform4f(De.frostPassAt,0,1,0,0),De.frostPassHeld=0);pt&&!qn&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,St),t.bindFramebuffer(t.FRAMEBUFFER,Qo),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,pt.tex,0,pt.colours++),t.viewport(-pt.x,-pt.y,P,N),t.uniform3f(De.keptAt,pt.colours,pt.x,pt.y),t.uniform2f(De.origin,-pt.x,-pt.y),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),De.reads=!0),(qn||De.reads)&&(qn&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,pt.tex)),t.uniform3f(De.keptAt,qn?4:0,pt?.x??0,pt?.y??0),De.reads=qn);let Rr=Ss(o,m,P,N,$n,!!mn?.halo)??{x:0,y:0,w:P,h:N},kr=o.shows?Rs(o.shows,Rr,m):[Rr];t.uniform2f(De.origin,Vn.x,Vn.y),t.viewport(Vn.x,Vn.y,P,N),t.enable(t.SCISSOR_TEST);for(let h of kr)t.scissor(Vn.x+h.x,Vn.y+N-h.y-h.h,h.w,h.h),t.drawArrays(t.TRIANGLES,0,3);t.disable(t.SCISSOR_TEST),De.warm=!0,Yt.push({v:e,...Vn,w:P,h:N,only:kr}),e.canvas.settle=rt,e.drawn?.()},Zo=new WeakSet,po=(...e)=>{try{As(...e)}catch(a){Zo.has(e[0])||console.error("[liquid-glass] a glass could not be drawn",a),Zo.add(e[0]);let r=[g.clear.canvas,g.face.canvas,I.canvas,G];for(let s of O.values())for(let l of[s.back,s.front])l&&r.push(l.canvas);for(let s of r)s.width=s.height=0;g.clear=y(),g.face=y(),I=y(),G=document.createElement("canvas"),ne=G.getContext("2d",{willReadFrequently:!0}),O.clear()}},Aa=new Set,er=e=>{let a=!1;for(let r of[...Aa])r(e)?a=!0:Aa.delete(r);return a},Ja=!1,Qa=0,tr=e=>{let a=Qa?Math.min((e-Qa)/1e3,.03333333333333333):.016666666666666666;Qa=e,Ja=er(a),Ja?requestAnimationFrame(tr):Qa=0},nr=()=>{Ja||!Aa.size||(Ja=!0,requestAnimationFrame(tr))},Cn=0,Za=0,Bs=e=>{if(Cn=0,st)return;for(let S of ze.keys()){let D=S.visible?We(Tn(S)):void 0;D?.ready===void 0&&D&&rn(D)&&ea(D)}Fe.clear();let a=Za?Math.min((e-Za)/1e3,1/30):1/60;Za=e;let r=vt.matches,s=ce.active&&!r?1:0,l=ce.mix;ce.mix+=(s-ce.mix)*Math.min(1,a*6),Math.abs(ce.mix-s)<.002&&(ce.mix=s);let u=ce.moved||ce.mix!==l,o=ce.slid;ce.moved=ce.slid=!1;let p=ce.mix!==s;Re=Ce||p,er(a)&&(p=Re=!0);let m=Zt.on;if(!m&&Bt.size){for(let S of Bt.keys())S.near=void 0,S.dirty=!0;Bt.clear()}let L=[],P=!1,N=!1,C=Ka;Ka=!1;for(let S of _){if(ze.size&&io(S,e)){S.visible&&(N=!0);continue}let D=S.step(a,r),V=gs(S,a,r),H=D||V,Ne=fn(S,a,r),he=bs(S,a,r),Ae=Ne||he;(H||Ae)&&(p=Re=!0);let Ut=m&&S.button===!0;Ut&&S.visible!==fo.has(S)&&(C=!0);let dt=me.delete(S);if(!S.visible)continue;let le=S.repaint===!0;if(S.around==="changed"){let zt=W.get(S);zt&&P?N=!0:(S.around=void 0,zt&&(P=dt=zt.due=!0))}let tt=o&&!u&&kn(S),_e=u||o&&!tt;if(tt&&Ut&&(C=!0),H||Ae||S.dirty||le||_e||dt){let zt=!(H||Ae||S.dirty||le||_e),Tt=S.dirty;S.dirty=!1,S.repaint=!1;let hn=!(H||Ae||Tt||le);if(Ut?L.push({v:S,refresh:Tt,repaint:H||Tt||le,kept:zt,lightOnly:hn}):po(S,Tt,H||Tt||le,void 0,zt,hn),st)return}}if(m&&(L.length||C)){let S=new Map;for(let H of L)S.set(H.v,H.v.lens(H.refresh));let{changed:D,regrouped:V}=Ms(S);for(let H of L)po(H.v,H.refresh,H.repaint||V.has(H.v),S.get(H.v),H.kept,H.lightOnly&&!D.has(H.v)&&!V.has(H.v));for(let H of D)H.visible&&!ze.has(H)&&!L.some(Ne=>Ne.v===H)&&po(H,!1,V.has(H),S.get(H))}if(At(p),ra&&(p=!0),ra=!1,p)for(let S of A)S.busy=!0;if(A.length=0,Ce=p,p)ge();else{Cn||(Za=0);let S=!1;for(let[D,V]of W)V.busy&&(V.busy=!1,V.due=!0,V.at=0,D.repaint=!0,S=!0);S&&ge()}(me.size||N)&&ge(),Cn||qe();let F=ze.size>0&&Ze();Vt&&!F&&ot(),Vt=F},ge=()=>{!Cn&&!st&&(Cn=requestAnimationFrame(Bs))},eo=()=>{for(let e of _)e.dirty=!0;ge()},ar=120,Et={at:0,timer:0,boxes:new Set,beside:new Set},or=()=>{let e=ar-(performance.now()-Et.at);if(e>1){Et.timer=window.setTimeout(or,e);return}Et.timer=0,Et.boxes.clear();let a=!1;for(let r of Et.beside)_.has(r)&&(r.around="changed",a=!0);Et.beside.clear(),a&&ge()};window.addEventListener("scroll",e=>{let a=e.target instanceof Element?e.target:null;if(!(!a||!W.size)){if(!Et.boxes.has(a)){Et.boxes.add(a);let r;for(let[s,l]of W){if(!s.visible||!l.w||Et.beside.has(s)||a.contains(s.canvas))continue;r??(r=a.getBoundingClientRect());let u=s.canvas.getBoundingClientRect();r.right>u.left-l.reach&&r.left<u.right+l.reach&&r.bottom>u.top-l.reach&&r.top<u.bottom+l.reach&&(Et.beside.add(s),s.around="moving")}}Et.at=e.timeStamp,Et.timer||(Et.timer=window.setTimeout(or,ar))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(ce.x=e.clientX,ce.y=e.clientY,ce.active=!0,ce.moved=!0,ge())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ce.active=!1,ce.moved=!0,ge()}),window.addEventListener("pointerdown",e=>{if(!xe.on||e.button!==0||vt.matches||!(e.target instanceof Node)||yo.has(e))return;let a=null,r=null;for(let u of _){let o=je(u);if(!(u.pull!==!0||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(jt.get(u)?.by)return;(!r||r.contains(o))&&(a=u,r=o)}}if(!a||!r)return;let s=Ho(a);if(!s.moved){let u=getComputedStyle(r).translate;s.own=!u||u==="none"?null:u.split(" ")}let l=Wo(r,s);s.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:l.x,cy:l.y,lastX:l.x,lastY:l.y,size:Math.max(r.offsetWidth,r.offsetHeight)},s.driftX=s.driftY=0,a.held=!0,ge()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let a of jt.values())a.by?.id===e.pointerId&&(a.by.nowX=e.clientX,a.by.nowY=e.clientY,ge())},{passive:!0,capture:!0});let rr=e=>{for(let[a,r]of jt)r.by?.id===e.pointerId&&($o(a,r),ge())};window.addEventListener("pointerup",rr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",rr,{passive:!0,capture:!0});let sr=()=>{ce.moved=!0,ge()};window.addEventListener("pointermove",e=>{!lt.on||e.pointerId!==fe.id||(fe.x=e.clientX,fe.y=e.clientY,fe.over=e.target,ce.slid=!0,ge())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!lt.on||e.button!==0||yo.has(e)||(fe.x=e.clientX,fe.y=e.clientY,fe.over=e.target,fe.id=e.pointerId,sr())},{passive:!0,capture:!0});let ir=e=>{if(e.pointerId===fe.id){fe.id=-1,fe.over=null;for(let a of it.values())a.press=!1;sr()}};window.addEventListener("pointerup",ir,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ir,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||yo.has(e)||!(e.target instanceof Node))return;let a=e.target instanceof Element?e.target.closest(Mt):null,r=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null,s=null,l=null;for(let o of _){let p=je(o);!p||p.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0||!!o.flash?!(o.pressArea??p).contains(e.target):!r||o.choices===!1||!o.visible||!p.contains(r))||(!l||l.contains(p))&&(s=o,l=p)}let u=s&&La(s,e.clientX,e.clientY,s.button===!0||s.flash?void 0:r??void 0);u&&(u.by=e.pointerId)},{passive:!0,capture:!0});let lr=e=>{for(let a of dn.values())a.by===e.pointerId&&(a.by=-1,ge())};window.addEventListener("pointerup",lr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",lr,{passive:!0,capture:!0});let ur=e=>{if(e.key!==" "&&e.key!=="Enter")return;let a=e.type==="keydown";if(a&&e.repeat)return;if(!a){for(let p of dn.values())p.key=!1;return ge()}let r=document.activeElement;if(!r)return;let s=r.closest(Mt),l=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,u=null,o=null;for(let p of _){let m=je(p);if(!(!m||m.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(p.button===!0){if(!r.contains(p.canvas))continue;let L=La(p);L&&(L.key=!0)}else l&&p.choices!==!1&&p.visible&&m.contains(l)&&(!o||o.contains(m))&&(u=p,o=m)}if(u&&l){let p=l.getBoundingClientRect(),m=La(u,p.left+p.width/2,p.top+p.height/2,l);m&&(m.key=!0)}ge()};window.addEventListener("keydown",ur,!0),window.addEventListener("keyup",ur,!0),window.addEventListener("focusout",()=>{for(let e of dn.values())e.key=!1;ge()},!0);let cr=e=>{if(e.key!==" "&&e.key!=="Enter")return;let a=e.type==="keydown";if(a&&(!lt.on||e.repeat))return;let r=document.activeElement;for(let[s,l]of it){let u=a&&!l.free&&!!r&&r.contains(s.canvas);u&&!l.key&&!l.press&&(l.x=l.bodyX,l.y=0),l.key=u}ge()};window.addEventListener("keydown",cr,!0),window.addEventListener("keyup",cr,!0),window.addEventListener("focusout",()=>{for(let e of it.values())e.key=!1;ge()},!0),new MutationObserver(eo).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(eo).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",eo),window.addEventListener("resize",eo,{passive:!0});let fr=new WeakSet,dr=()=>{let e=y();return e.canvas.width=e.canvas.height=1,e},bo=dr(),hr=null;Ga=e=>{if(fr.has(e))return!0;let a=t.getParameter(t.ACTIVE_TEXTURE);t.activeTexture(t.TEXTURE7),hr||t.bindTexture(t.TEXTURE_2D,hr=t.createTexture());try{return bo.ctx.drawImage(e,0,0,1,1,0,0,1,1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,bo.canvas),!t.isContextLost()}catch{return bo=dr(),!1}finally{t.activeTexture(a)}};let mr=e=>{if(!st){st=!0,Ga=null;for(let{v:a}of Yt)delete a.canvas.settle;Yt.length=0;for(let a of _)a.lost(),a.ctx.clearRect(0,0,a.canvas.width,a.canvas.height);for(let[a,r]of jt){let s=je(a);a.held=!1,s&&r.moved&&(s.style.translate=""),s&&r.scaled&&(s.style.scale="")}jt.clear(),nr(),ao=e}};n.addEventListener("webglcontextlost",()=>mr(void 0));for(let e of Xs.splice(0))ta(e,!0);return c||ta([]),{prepare:ta,add:e=>{_.add(e),fr.add(e.canvas),Ka=!0,e.parts&&(ta(e.parts),Ha(e)&&ze.set(e,{since:0})),ge()},remove:e=>{e.canvas.settle&&rt(),delete e.canvas.shows,_.delete(e),qe(),ze.delete(e)&&ot(),it.delete(e),dn.delete(e),e.button===!0&&(Ka=!0,ge()),Bt.delete(e),fo.delete(e),e.near=void 0;let a=jt.get(e);if(a){jt.delete(e),e.held=!1;let l=je(e);l&&a.moved&&(l.style.translate=""),l&&a.scaled&&(l.style.scale="")}let r=W.get(e);r&&(W.delete(e),me.delete(e),clearTimeout(r.timer),t.deleteTexture(r.pic.tex),t.deleteTexture(r.was.tex),t.deleteTexture(r.next.tex)),mo(e);let s=w.get(e);s&&(w.delete(e),t.deleteTexture(s.back.tex),t.deleteTexture(s.front.tex))},wake:ge,light:(e,a)=>{e.button===!0||a?.press?La(e,void 0,void 0,void 0,a?.on,a?.press===!0&&e.button!==!0,a?.brief):La(e,void 0,void 0,a?.on??je(e)??void 0,void 0,!1,a?.brief)},lit:e=>(dn.get(e)?.glow.x??0)>.004||(it.get(e)?.glow.x??0)>.004,drive:e=>(Aa.add(e),st?nr():ge(),()=>{Aa.delete(e)}),awaits:e=>[...ze.keys()].some(a=>a.visible&&je(a)===e),resolveColor:Va}}var ao,Ga=null,Xs=[];function Pr(){return typeof window>"u"?null:(ao===void 0&&(ao=Is()),ao)}var _s=["TopLeft","TopRight","BottomRight","BottomLeft"];function Dr(n,t,i){let c=n.borderRadius;if(c&&!c.includes("%")&&!c.includes(" ")&&!c.includes("/"))return Math.min(parseFloat(c)||0,t/2,i/2);let f=n.borderTopLeftRadius;return!f.includes("%")&&!f.includes(" ")&&f===n.borderTopRightRadius&&f===n.borderBottomRightRadius&&f===n.borderBottomLeftRadius?Math.min(parseFloat(f)||0,t/2,i/2):_s.map(d=>{let[y="0",x=y]=n[`border${d}Radius`].split(" ");return{x:Math.max(0,Kn(y,t)),y:Math.max(0,Kn(x,i))}})}var qr=n=>typeof n=="number"?n>0:n.some(t=>t.x>0&&t.y>0),Hs=(n,t)=>typeof n=="number"?Math.max(0,n-t):n.map(i=>({x:Math.max(0,i.x-t),y:Math.max(0,i.y-t)})),pa=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function bn(n,t){let i=[],c=0,f=0;for(let d=0;d<n.length;d++){let y=n[d];y==="("?c++:y===")"?c--:y===t&&c===0&&(i.push(n.slice(f,d)),f=d+1)}return i.push(n.slice(f)),i.map(d=>d.trim()).filter(Boolean)}var Kn=(n,t)=>n.endsWith("%")?t*parseFloat(n)/100:parseFloat(n)||0;function ca(n,t){if(!n)return t/2;let i=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(n);return i?t*Number(i[1])/100+(i[2]==="-"?-1:1)*Number(i[3]):/^-?[\d.]/.test(n)?Kn(n,t):n==="left"||n==="top"?0:n==="right"||n==="bottom"?t:t/2}function Lo(n,t,i){let[c,f,d,y]=bn(n," ");return y?[c==="right"?t-ca(f,t):ca(f,t),d==="bottom"?i-ca(y,i):ca(y,i)]:((c==="top"||c==="bottom"||f==="left"||f==="right")&&([c,f]=[f,c]),[ca(c,t),ca(f,i)])}var Gr=new WeakMap,fa=null;function ha(n,t=""){let i=n instanceof HTMLCanvasElement;if(i&&Ga)return Ga(n);let c=i?void 0:Gr.get(n);if(c&&c.key===t)return c.ok;let f=!1;try{fa??(fa=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})),fa&&(fa.drawImage(n,0,0,1,1),fa.getImageData(0,0,1,1),f=!0)}catch{fa=null}return i||Gr.set(n,{key:t,ok:f}),f}var So=new WeakMap;function Fo(n,t){if(n.complete)return n.naturalWidth>0;if(!t)return!1;let i=So.get(n);if(!i){let c=i=new Set;So.set(n,c),n.addEventListener("load",()=>{So.delete(n),c.forEach(f=>f())},{once:!0})}return i.add(t),!1}var Ws=n=>{try{let t=new URL(n,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},oo=new Map;function Yr(n){let t=oo.get(n);return t||(oo.size>200&&oo.clear(),t=new Image,Ws(n)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=n,oo.set(n,t)),t}function Or(n,t,i,c,f,d,y){let x=y.objectFit,M=f.w,g=f.h;if(x!=="fill"){let T=Math.min(f.w/i,f.h/c),B=x==="cover"?Math.max(f.w/i,f.h/c):x==="none"?1:x==="scale-down"?Math.min(1,T):T;M=i*B,g=c*B}let[v,b]=Lo(y.objectPosition,f.w-M,f.h-g),k=qr(d)||M>f.w+.5||g>f.h+.5;k&&(n.save(),n.beginPath(),n.roundRect(f.x,f.y,f.w,f.h,d),n.clip()),n.drawImage(t,f.x+v,f.y+b,M,g),k&&n.restore()}var Nr=new WeakMap,Ur=!1;function $s(n,t,i,c,f,d){if(Ur)return;let y=`${i}|${d}|${Math.round(c.w)}x${Math.round(c.h)}`,x=Nr.get(t);if(!x||x.key!==y){let M=t.cloneNode(!0),g=[t,...t.querySelectorAll("*")],v=[M,...M.querySelectorAll("*")];g.forEach((k,T)=>{let B=getComputedStyle(k),O=v[T];O.removeAttribute("class"),O.style.fill=B.fill,O.style.stroke=B.stroke,O.style.animation="none"}),M.setAttribute("xmlns","http://www.w3.org/2000/svg"),M.setAttribute("width",String(c.w)),M.setAttribute("height",String(c.h)),M.style.color=i;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(M))}`,x={key:y,image:b},Nr.set(t,x),t.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||Jr.add(b)}Fo(x.image,f)&&(ha(x.image)?n.drawImage(x.image,c.x,c.y,c.w,c.h):Ur=!0)}function zr(n,t){let i=[];for(let c of n){let f=bn(c," "),d=[];for(;f.length&&/^-?[\d.]+(%|px)$/.test(f[f.length-1]);)d.unshift(f.pop());if(!f.length)continue;let y=f.join(" ").replace(/currentcolor/gi,t);d.length||i.push({color:y,at:null,px:!1});for(let x of d)i.push({color:y,at:parseFloat(x),px:x.endsWith("px")})}return i.length>1?i:null}function jr(n,t){let i=/^url\((['"]?)(.*)\1\)$/.exec(n);if(i)return{kind:"url",src:i[2]};let c=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(n);if(!c)return null;let f=!!c[1],d=bn(c[3],","),y=d[0]??"",x=y.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),M=x===""&&y!=="";if(c[2]==="linear"){let B=Math.PI,O="",ee=M;if(/^to\s/.test(x)){let ae=/top/.test(x)?"t":/bottom/.test(x)?"b":"",Z=/left/.test(x)?"l":/right/.test(x)?"r":"";ae&&Z?O=ae+Z:B={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[ae||Z]??Math.PI,ee=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(x)){let ae=parseFloat(x);B=x.endsWith("turn")?ae*Math.PI*2:x.endsWith("grad")?ae*Math.PI/200:x.endsWith("rad")?ae:ae*Math.PI/180,ee=!0}let te=zr(ee?d.slice(1):d,t);return te&&{kind:"linear",repeating:f,stops:te,angle:B,corner:O}}let g=M||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(x),[v="",b="center"]=g?x.split(/\s*\bat\s+/):[],k=v.match(/-?[\d.]+(px|%)/g)??[],T=zr(g?d.slice(1):d,t);return T&&{kind:"radial",repeating:f,stops:T,circle:/circle/.test(v)||k.length===1,extent:/(closest|farthest)-(side|corner)/.exec(v)?.[0]??"farthest-corner",size:k,at:b}}var ro=new Map;function Vs(n){let t=n.backgroundImage,i=/currentcolor/i.test(t)?`${t}|${n.color}`:t,c=ro.get(i);return c||(ro.size>300&&ro.clear(),c=bn(t,",").map(f=>jr(f,n.color)),ro.set(i,c)),c}function Ir(n){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(n);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let i=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(n);return i?`${i[1]} / 0)`:n}function Xr(n,t,i,c=1){let f=n.map(v=>v.at===null?null:v.px?v.at/Math.max(t,1e-6):v.at/100);f[0]===null&&(f[0]=0),f[f.length-1]===null&&(f[f.length-1]=1);for(let v=1;v<f.length;v++){if(f[v]===null){let b=v;for(;f[b]===null;)b++;let k=f[v-1],T=Math.max(f[b],k);for(let B=v;B<b;B++)f[B]=k+(T-k)*(B-v+1)/(b-v+1)}f[v]=Math.max(f[v],f[v-1])}let d=[];n.forEach((v,b)=>{let k=f[b],T=n[b-1],B=n[b+1],O=!pa(v.color),ee=O&&!!T&&pa(T.color),te=O&&!!B&&pa(B.color);ee&&d.push([k,Ir(T.color)]),te&&d.push([k,Ir(B.color)]),!ee&&!te&&d.push([k,v.color])});let y=d[0][0],x=d[d.length-1][0],M=x-y;if(i&&M>1e-4){let v=Math.floor(-y/M),b=Math.ceil((c-y)/M)-v;if(b>200)return null;let k=d;d=[];for(let T=v;T<v+b;T++)for(let[B,O]of k)d.push([B+T*M,O]);y+=v*M,x=y+b*M}let g=Math.max(x-y,.02/Math.max(t,1e-6));return{from:y,to:y+g,stops:d.map(([v,b])=>[Math.min(1,Math.max(0,(v-y)/g)),b])}}var _r=(n,t)=>{for(let[i,c]of t)gn(i),gn(c),n.addColorStop(i,c)};function Kr(n,t,i,c){if(t.kind==="linear"){let B=t.angle;if(t.corner){let w=Math.atan2(c,i);B={tr:w,br:Math.PI-w,bl:Math.PI+w,tl:-w}[t.corner]??w}let O=Math.sin(B),ee=Math.cos(B),te=Math.abs(i*O)+Math.abs(c*ee),ae=Xr(t.stops,te,t.repeating);if(!ae)return;let Z=w=>i/2+O*te*(w-.5),ie=w=>c/2-ee*te*(w-.5),Se=n.createLinearGradient(Z(ae.from),ie(ae.from),Z(ae.to),ie(ae.to));_r(Se,ae.stops),n.fillStyle=Se,n.fillRect(0,0,i,c);return}let[f,d]=Lo(t.at,i,c),y=[Math.abs(f),Math.abs(i-f)],x=[Math.abs(d),Math.abs(c-d)],M=t.extent.startsWith("closest")?Math.min:Math.max,g=M(...y),v=M(...x);if(t.size.length?(g=Kn(t.size[0],i),v=t.size[1]?Kn(t.size[1],c):g):t.circle?g=v=t.extent.endsWith("corner")?Math.hypot(g,v):M(g,v):t.extent.endsWith("corner")&&(g*=Math.SQRT2,v*=Math.SQRT2),g<.01||v<.01)return;let b=Xr(t.stops,g,t.repeating,Math.hypot(Math.max(...y)/g,Math.max(...x)/v));if(!b)return;let k=Math.max(0,g*b.from),T=n.createRadialGradient(0,0,k,0,0,Math.max(g*b.to,k+.001));_r(T,b.stops),n.save(),n.translate(f,d),n.scale(1,v/g),n.fillStyle=T,n.fillRect(-f,-d*g/v,i,c*g/v),n.restore()}function qs(n,t,i,c,f){let d=Vs(t),y=bn(t.backgroundSize,","),x=bn(t.backgroundPosition,","),M=bn(t.backgroundRepeat,",");for(let g=d.length-1;g>=0;g--){let v=d[g];if(!v)continue;let b=null,k=i.w,T=i.h;if(v.kind==="url"){if(b=Yr(v.src),!Fo(b,f)||!ha(b))continue;k=b.naturalWidth,T=b.naturalHeight}let B=y[g%y.length]??"auto";if(B==="cover"||B==="contain"){let de=(B==="cover"?Math.max:Math.min)(i.w/k,i.h/T);k*=de,T*=de}else{let[de="auto",$="auto"]=bn(B," "),G=k/T;de!=="auto"&&(k=Kn(de,i.w)),$!=="auto"&&(T=Kn($,i.h)),b&&de!=="auto"&&$==="auto"&&(T=k/G),b&&de==="auto"&&$!=="auto"&&(k=T*G)}if(!(k>=.5&&T>=.5))continue;let[O,ee]=Lo(x[g%x.length]??"0% 0%",i.w-k,i.h-T),te=M[g%M.length]??"repeat",[ae,Z=ae]=te.split(" "),ie=te!=="repeat-y"&&ae!=="no-repeat",Se=te!=="repeat-x"&&Z!=="no-repeat",w=i.x+O,I=i.y+ee,A=ie?Math.floor((c.x-w)/k):0,W=ie?Math.floor((c.x+c.w-w-.01)/k):0,Y=Se?Math.floor((c.y-I)/T):0,me=Se?Math.floor((c.y+c.h-I-.01)/T):0;if(!((W-A+1)*(me-Y+1)>400))try{for(let de=Y;de<=me;de++)for(let $=A;$<=W;$++)n.save(),n.translate(w+$*k,I+de*T),b?n.drawImage(b,0,0,k,T):Kr(n,v,k,T),n.restore()}catch{n.restore()}}}var ma,Co=n=>{n.restore(),ma=void 0};function Ys(n,t,i,c,f,d,y,x){let M=t.textContent??"",g=M.replace(/\s+/g," ").trim();if(!g)return;x.selectNodeContents(t);let v=[...x.getClientRects()].filter(ie=>ie.width>.5);if(!v.some(y))return;let b=i.textTransform;b==="uppercase"?g=g.toLocaleUpperCase(d):b==="lowercase"?g=g.toLocaleLowerCase(d):b==="capitalize"&&(g=g.replace(/(^|\s)(\S)/g,(ie,Se,w)=>Se+w.toUpperCase()));let k=i.direction==="rtl";n.direction=k?"rtl":"ltr",n.textAlign="left",n.fillStyle=i.color,n.textBaseline="alphabetic";let T=`${i.fontStyle} ${i.fontWeight} ${i.fontSize} ${i.fontFamily}`,B=i.letterSpacing;if(ma?.font!==T||ma.spacing!==B){n.font=T,"letterSpacing"in n&&(n.letterSpacing=B==="normal"?"0px":B);let ie=n.measureText("Hg\xC4\xB0\xC5\x9F");ma={font:T,spacing:B,ascent:ie.fontBoundingBoxAscent,descent:ie.fontBoundingBoxDescent,space:n.measureText(" ").width}}let{ascent:O,descent:ee,space:te}=ma,ae=g.split(" "),Z=0;return v.forEach((ie,Se)=>{let w="";if(Se===v.length-1)w=ae.slice(Z).join(" ");else for(;Z<ae.length;){let W=w?`${w} ${ae[Z]}`:ae[Z];if(w&&n.measureText(W).width>ie.width+1)break;w=W,Z++}if(!w||!y(ie))return;let I=Se===0&&!k&&/^\s/.test(M)&&ie.width-n.measureText(w).width>te*.5?te:0,A=ie.top-f+(ie.height-(O+ee))/2+O;n.fillText(w,ie.left-c+I,A)}),v}var en;function js(n,t,i,c){let f=n.getTransform(),d=f.a,y=f.d,x=Math.max(0,Math.floor(t.x*d+f.e)),M=Math.max(0,Math.floor(t.y*y+f.f)),g=Math.min(n.canvas.width,Math.ceil((t.x+t.w)*d+f.e))-x,v=Math.min(n.canvas.height,Math.ceil((t.y+t.h)*y+f.f))-M;if(g<1||v<1)return;let b=Math.ceil(c*d*3);en??(en=document.createElement("canvas")),en.width=g+2*b,en.height=v+2*b;let k=en.getContext("2d");k&&(k.imageSmoothingEnabled=!1,k.drawImage(n.canvas,x,M,g,v,b,b,g,v),k.drawImage(en,b,b,1,v,0,b,b,v),k.drawImage(en,b+g-1,b,1,v,b+g,b,b,v),k.drawImage(en,0,b,g+2*b,1,0,0,g+2*b,b),k.drawImage(en,0,b+v-1,g+2*b,1,0,b+v,g+2*b,b),n.save(),n.beginPath(),n.roundRect(t.x,t.y,t.w,t.h,i),n.clip(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.clearRect(x,M,g,v),n.filter=`blur(${c*d}px)`,n.drawImage(en,x-b,M-b),n.restore())}function Ks(n,t){let i=n.maskImage||n.webkitMaskImage;if(!i||i==="none"||!i.includes("gradient(")||bn(i,",").length!==1)return null;let c=n.maskSize||"auto",f=n.maskPosition||"0% 0%";if(c!=="auto"&&c!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(f))return null;let y=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(i)?t.w:t.h,x=i.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(g,v,b,k)=>`${y*Number(v)/100+(b==="-"?-1:1)*Number(k)}px`);if(x.includes("calc("))return null;let M=jr(x,n.color);return M&&M.kind!=="url"?M:null}var Ro=[],Na=0;function Js(n,t,i,c){let f=n.getTransform(),d=Math.max(0,Math.floor(t.x*f.a+f.e)),y=Math.max(0,Math.floor(t.y*f.d+f.f)),x=Math.min(n.canvas.width,Math.ceil((t.x+t.w)*f.a+f.e))-d,M=Math.min(n.canvas.height,Math.ceil((t.y+t.h)*f.d+f.f))-y;if(x<1||M<1)return;let g=Ro[Na]??(Ro[Na]=[document.createElement("canvas"),document.createElement("canvas")]),v=g.map(T=>(T.width=x,T.height=M,T.getContext("2d"))),[b,k]=v;if(!b||!k)return void c();b.drawImage(n.canvas,d,y,x,M,0,0,x,M),n.save(),n.beginPath(),n.rect(t.x,t.y,t.w,t.h),n.clip(),Na++;try{c()}finally{Na--,Co(n)}k.drawImage(n.canvas,d,y,x,M,0,0,x,M);try{for(let[T,B]of[[b,"destination-out"],[k,"destination-in"]])T.globalCompositeOperation=B,T.setTransform(f.a,0,0,f.d,f.e-d+t.x*f.a,f.f-y+t.y*f.d),Kr(T,i,t.w,t.h),T.setTransform(1,0,0,1,0,0),T.globalCompositeOperation="source-over"}catch{return}n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.filter="none",n.clearRect(d,y,x,M),n.drawImage(g[0],d,y),n.globalCompositeOperation="lighter",n.drawImage(g[1],d,y),n.restore()}var tn,ba=0,Ao=!1,gn=n=>{tn&&(tn[ba]!==n&&(tn[ba]=n,Ao=!1),ba++)},Jr=new WeakSet,Hr=n=>typeof n!="object"||n===null||Jr.has(n)?n:Array.isArray(n)?JSON.stringify(n):n instanceof CanvasGradient?"gradient":n.shows??NaN,so,Wr;function Qs(){let n={};for(let[t,{value:i,get:c,set:f}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof i=="function"?n[t]=(...d)=>{gn(t);for(let y of d)gn(Hr(y));return i.apply(so,d)}:c&&Object.defineProperty(n,t,{get:()=>c.call(so),set:d=>{gn(t),gn(Hr(d)),f?.call(so,d)}});return n}function Qr(n,t){return tn&&(tn.length=0),so=n,tn=t,ba=0,Ao=!0,gn(document.documentElement.lang),document.fonts?.forEach(i=>{gn(i),gn(i.status)}),Wr??(Wr=Qs())}function Zr(){let n=Ao&&tn?.length===ba;return tn&&(tn.length=ba),tn=void 0,n}function Zs(n,t,i){let c=t!=="static",f=(c||i)&&n.zIndex!=="auto"&&parseInt(n.zIndex,10)||0;return f?[f<0?0:3,f]:[c||n.opacity!=="1"||n.transform!=="none"||n.filter!=="none"||n.isolation==="isolate"||(n.backdropFilter||"none")!=="none"?2:1,0]}function ei(n,t){if(!n||n==="none")return null;let i=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(n);if(i){let O=new Path2D;return O.addPath(new Path2D(i[1]),new DOMMatrix().translate(t.x,t.y)),O}let c=/^inset\((.*)\)$/s.exec(n);if(!c)return null;let[f,d=""]=c[1].split(/\s+round\s+/),y=(O,ee)=>O.endsWith("%")?parseFloat(O)/100*ee:parseFloat(O)||0,x=f.trim().split(/\s+/),M=y(x[0],t.h),g=y(x[1]??x[0],t.w),v=y(x[2]??x[0],t.h),b=y(x[3]??x[1]??x[0],t.w),k=Math.max(0,t.w-b-g),T=Math.max(0,t.h-M-v),B=new Path2D;return B.roundRect(t.x+b,t.y+M,k,T,Math.min(d?y(d.trim().split(/\s+/)[0],Math.min(k,T)):0,k/2,T/2)),B}var ti=["Top","Right","Bottom","Left"],da=(n,t)=>[2*n[0]-t[0],2*n[1]-t[1]],$r=n=>n.width<=0||n.height<=0||n.width<=1&&n.height<=1,ko;function ni(n){if(ko?.of===n)return ko.is;let t;try{t=Intl.getCanonicalLocales(n)[0]}catch{}return ko={of:n,is:t},t}var Vr=4;function Bo(n,t,i){let{origin:c,region:f,pinnedIn:d,skip:y,onStale:x,cacheKey:M=document.documentElement.className,found:g,seen:v}=i,b=c.left,k=c.top,T=[],B=w=>!f||w.right>f.left&&w.left<f.right&&w.bottom>f.top&&w.top<f.bottom,O=ni(document.documentElement.lang),ee=document.createRange();ma=void 0;let te=w=>{let I=v?.get(w);if(I)return I.rect;let A=w.getBoundingClientRect();return v?.set(w,{rect:A}),A},ae=w=>{let I=v?.get(w);return I?I.style??(I.style=getComputedStyle(w)):getComputedStyle(w)},Z=(w,I,A=!1,W=ae(w),Y="",me)=>{if(y?.(w))return;let de=W.display;if(de==="none"||W.visibility==="hidden")return;let $=I*Number(W.opacity);if($<.01)return;if(Y==="fixed"||Y==="sticky"){T.push({element:w,opacity:I}),g?.pinned.push(w);return}let G=()=>{let q=[];if(W.contentVisibility==="hidden")return;let He=w instanceof HTMLDetailsElement&&!w.open?w.querySelector(":scope > summary"):void 0;for(let pe of w.childNodes){if(He!==void 0&&pe!==He)continue;if(!(pe instanceof Element)){pe.nodeType===Node.TEXT_NODE&&/\S/.test(pe.nodeValue??"")&&q.push({node:pe,childStyle:null,position:"",layer:1,z:0});continue}let X=te(pe),re=$r(X)||!B(X),se=X.width>0||X.height>0;if(re&&se&&!g)continue;let Re=ae(pe),Ce=Re.position;re&&Ce!=="fixed"&&Ce!=="sticky"&&(se||Re.display!=="contents")||q.push({node:pe,childStyle:Re,position:Ce,rect:X,layer:1,z:0})}if(q.length>1){let pe=/flex|grid/.test(de);for(let X of q)X.childStyle&&([X.layer,X.z]=Zs(X.childStyle,X.position,pe));q.sort((X,re)=>X.layer-re.layer||X.z-re.z)}for(let{node:pe,childStyle:X,position:re,rect:se}of q)if(X)Z(pe,$,!1,X,re,se);else{n.globalAlpha=$;let Re=Ys(n,pe,W,b,k,O,B,ee),Ce=g?.within;Ce&&!g.text&&Re&&pa(W.color)&&(g.text=Re.some(Le=>Math.min(Le.right,Ce.right)-Math.max(Le.left,Ce.left)>Vr&&Math.min(Le.bottom,Ce.bottom)-Math.max(Le.top,Ce.top)>Vr))}};if(de==="contents"){G();return}let ne=me??te(w);if($r(ne)||!B(ne))return;let ut=W.backgroundImage;if(g){if(A)g.touched=!0;else if(!g.loose){let q=w.style;g.loose=W.animationName!=="none"||ut!=="none"&&W.backgroundAttachment.includes("fixed")||!!q&&!!(q.transform||q.translate||q.rotate||q.scale)}}let ke={x:ne.left-b,y:ne.top-k,w:ne.width,h:ne.height},we=ei(W.clipPath,ke);we&&(n.save(),n.clip(we));try{let q=Ks(W,ke);q?Js(n,ke,q,()=>Se(w,W,ut,ne,ke,$,G,de==="inline")):Se(w,W,ut,ne,ke,$,G,de==="inline")}finally{we&&Co(n)}},ie=(w,I,A,W)=>{let Y=w.backgroundColor,me=pa(Y),de=I!=="none",$=(me||de)&&w.backgroundClip!=="text";if($&&me&&(n.beginPath(),n.roundRect(A.x,A.y,A.w,A.h,W()),n.fillStyle=Y,n.fill()),$&&de){let G={...A};f&&(G.x=Math.max(A.x,f.left-b),G.y=Math.max(A.y,f.top-k),G.w=Math.min(A.x+A.w,f.right-b)-G.x,G.h=Math.min(A.y+A.h,f.bottom-k)-G.y);let ne=w.backgroundAttachment.includes("fixed")?{x:-b,y:-k,w:innerWidth,h:innerHeight}:A;n.save(),n.beginPath(),n.roundRect(A.x,A.y,A.w,A.h,W()),n.clip(),qs(n,w,ne,G,x),n.restore()}if(w.borderWidth!=="0px"){let G=ti.map(X=>({width:parseFloat(w[`border${X}Width`])||0,line:w[`border${X}Style`],color:w[`border${X}Color`]})),[ne,ut,ke,we]=G.map(X=>X.width),q=G.every(X=>X.width===ne&&X.line===G[0].line&&X.color===G[0].color),He=[[A.x,A.y],[A.x+A.w,A.y],[A.x+A.w,A.y+A.h],[A.x,A.y+A.h]],pe=[[A.x+we,A.y+ne],[A.x+A.w-ut,A.y+ne],[A.x+A.w-ut,A.y+A.h-ke],[A.x+we,A.y+A.h-ke]];G.forEach(({width:X,line:re,color:se},Re)=>{if(!(!(X>0)||re==="none"||!pa(se)||q&&Re>0)){if(n.save(),n.beginPath(),q)n.roundRect(A.x+X/2,A.y+X/2,A.w-X,A.h-X,Hs(W(),X/2));else{let[Ce,Le,St,Rt]=[He[Re],He[(Re+1)%4],pe[(Re+1)%4],pe[Re]];qr(W())&&(n.roundRect(A.x,A.y,A.w,A.h,W()),n.clip(),n.beginPath());for(let[J,nn]of[da(Ce,Rt),da(Le,St),da(St,Le),da(Rt,Ce)])n.lineTo(J,nn);n.clip(),n.beginPath();let Ht=[(Ce[0]+Rt[0])/2,(Ce[1]+Rt[1])/2],R=[(Le[0]+St[0])/2,(Le[1]+St[1])/2];n.moveTo(...da(Ht,R)),n.lineTo(...da(R,Ht))}n.lineWidth=X,n.strokeStyle=se,n.setLineDash(re==="dashed"?[4,3]:[]),n.stroke(),n.restore()}})}},Se=(w,I,A,W,Y,me,de,$)=>{let G,ne=()=>G??(G=Dr(I,W.width,W.height)),ut=/blur\(([\d.]+)px\)/.exec(I.backdropFilter);ut&&js(n,Y,ne(),Number(ut[1])),n.globalAlpha=me;let ke=$?w.getClientRects():void 0;if(ke&&ke.length>1){let q=(I.boxDecorationBreak||I.getPropertyValue("-webkit-box-decoration-break"))==="clone",He=I.direction==="rtl",pe=0;for(let re of ke)pe+=re.width;let X=0;for(let re of ke){let se={x:re.left-b,y:re.top-k,w:re.width,h:re.height};n.save(),n.beginPath(),n.rect(se.x,se.y,se.w,se.h),n.clip(),q||(se.x-=He?pe-X-re.width:X,se.w=pe),X+=re.width;let Re;ie(I,A,se,()=>Re??(Re=Dr(I,se.w,se.h))),n.restore()}}else ie(I,A,Y,ne);if(w instanceof SVGSVGElement){$s(n,w,I.color,Y,x,M);return}if(w instanceof HTMLCanvasElement){w.settle?.(),w.width&&w.height&&ha(w)&&n.drawImage(w,Y.x,Y.y,Y.w,Y.h);return}if(w instanceof HTMLImageElement){let q=w.currentSrc||w.src;if(!q)return;let He=w.complete&&w.naturalWidth&&ha(w,q)?w:Yr(q);Fo(He,x)&&ha(He,q)&&Or(n,He,He.naturalWidth,He.naturalHeight,Y,ne(),I);return}if(w instanceof HTMLVideoElement){w.readyState>=2&&w.videoWidth&&ha(w,w.currentSrc)&&Or(n,w,w.videoWidth,w.videoHeight,Y,ne(),I);return}if(!w.firstChild)return;let we=w!==t&&I.overflow!=="visible"&&w!==document.body&&w!==document.documentElement;we&&(n.save(),n.beginPath(),n.roundRect(Y.x,Y.y,Y.w,Y.h,ne()),n.clip()),de(),we&&Co(n)};Z(t,1);for(let w=0;w<T.length;w++){if(d){let I=te(T[w].element);if(!(I.right>d.left&&I.left<d.right&&I.bottom>d.top&&I.top<d.bottom))continue}Z(T[w].element,T[w].opacity,!0)}n.globalAlpha=1}function es(n,t,i,c,f){Bo(n,t,{...f,origin:i,region:{left:i.left-c,top:i.top-c,right:i.left+i.width+c,bottom:i.top+i.height+c}})}var Ua={frosted:.29,clear:.55,hold:.35,fade:.5},Po={dim:.35,busy:.25,frost:3},ts={text:1.5,light:.5},Do={reading:.03,dim:.06,frost:1},ga=16,ns=384,za=(n,t,i)=>{let c=Math.min(1,Math.max(0,(i-n)/(t-n)));return c*c*(3-2*c)},as=n=>za(.1,.4,n.detail),gt;function os(n,t,i,c){gt===void 0&&(gt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));let f=Math.max(2,Math.min(ns,Math.round(t.w/i))),d=Math.max(2,Math.min(ns,Math.round(t.h/i)));if(!gt)return null;(gt.canvas.width<f||gt.canvas.height<d)&&(gt.canvas.width=Math.max(gt.canvas.width,f),gt.canvas.height=Math.max(gt.canvas.height,d)),gt.fillStyle=c,gt.fillRect(0,0,f,d),gt.drawImage(n,t.x,t.y,t.w,t.h,0,0,f,d);let y;try{y=gt.getImageData(0,0,f,d).data}catch{return gt=void 0,null}let x=(O,ee)=>{let te=(Math.min(d-1,ee)*f+Math.min(f-1,O))*4;return(.2126*y[te]+.7152*y[te+1]+.0722*y[te+2])/255},M=0,g=0,v=0,b=0;for(let O=0;O<ga;O++)for(let ee=0;ee<ga;ee++){let te=Math.abs(Math.sin(ee*12.9898+O*78.233)*43758.5453)%1,ae=Math.abs(Math.sin(ee*39.3468+O*11.135)*43758.5453)%1,Z=Math.floor((ee+te)/ga*f),ie=Math.floor((O+ae)/ga*d),Se=x(Z,ie);b+=Math.abs((x(Z+1,ie)+x(Z+2,ie))/2-Se)+Math.abs((x(Z,ie+1)+x(Z,ie+2))/2-Se),M+=Se,g+=Se*Se,v+=Se>=.6?1:0}let k=ga*ga,T=Math.min(2,Math.max(1,1/i)),B=M/k;return{luma:B,contrast:Math.min(1,2*Math.sqrt(Math.max(0,g/k-B*B))),bright:v/k,detail:Math.min(1,2*b*T/k)}}var Go=n=>{let t=as(n);return{dim:Po.dim*za(.3,.75,Math.max(n.luma,2*n.bright))+Po.busy*t*za(.03,.2,n.bright),frost:Po.frost*t}},Oo=(n,t)=>t==="light"?n.luma<.6||n.contrast>.32?"dark":"light":n.luma>.7&&n.contrast<.22?"light":"dark";function rs(n,t){let i=null,c=null,f=t?"dark":"light",d=t?1:0,y=0,x=M=>{if(!i)return!0;if(!n)return Object.keys(M).some(b=>Math.abs(M[b]-i[b])>Do.reading);let[g,v]=[Go(i),Go(M)];return Oo(M,f)!==Oo(i,f)||Math.abs(v.dim-g.dim)>=Do.dim||Math.abs(v.frost-g.frost)>=Do.frost};return{read:M=>x(M)?(i=M,!0):!1,step:(M,g)=>{if(!i)return!1;let v=!c,b=!1;if(!c||g)c=i;else if(c!==i){let k=1-Math.exp(-Math.min(M,.1)/(n?Ua.clear:Ua.frosted)),T={...c};for(let B of Object.keys(T))T[B]+=(i[B]-T[B])*k;b=Object.keys(T).some(B=>Math.abs(T[B]-i[B])>.004),c=b?T:i}if(n){let k=Oo(i,f);y=k===f?0:y+M,k!==f&&(v||g||y>=Ua.hold)&&(f=k,y=0);let T=f==="dark"?1:0;d=v||g?T:d<T?Math.min(T,d+M/Ua.fade):Math.max(T,d-M/Ua.fade),b||(b=d!==T||y>0)}return b},tone:()=>n&&i?f:null,apply:(M,g=null)=>{if(!c)return;let v=as(c);if(n){let T=Go(c);M.frost=Math.max(M.frost??0,Math.round(T.frost/1.5)*1.5);let B=g?g==="light"?1:0:d;M.dim=T.dim*B*B*(3-2*B);return}let b=Math.round(v*12)/64;M.lift=M.lift*(1-b)+((g?g==="light":t)?0:b),M.gain*=1-b,M.curve*=1-b,M.saturation*=1-b;let k=c.luma*(1-v)*(1-za(.1,.4,c.contrast));M.shadow={...M.shadow,alpha:Math.min(1,M.shadow.alpha*(1+ts.text*v)*(1-ts.light*za(.6,.95,k)))}}}}var xn={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},Ia={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function Uo(n,t){if(t<.45)return null;let i=.2126*n[0]+.7152*n[1]+.0722*n[2];return i<.52?"light":i>.78?"dark":null}function ss(n,t=1){let{shine:i,sheen:c,hairline:f,hairlineCap:d}=n?xn.dark:xn.light;return{shine:i,sheen:c,hairline:f,hairlineCap:d,body:t}}var No={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function is(n,t,i,c,f=!1,d=.5){let y=c?xn.dark:xn.light,x=Math.max(1,Math.min(t,i)),M=z((x-64)/96),{control:g,panel:v,floating:b,floatingDark:k}=xn.shadow,T=n==="hybrid",B=n==="clear",O=n==="frosted"?z(d)-.5:0,ee=1-(c?.3:.5)*O;return{...O?{...y,lift:c?y.lift:z(y.lift*(1+.5*O)),gain:y.gain*ee,curve:y.curve*ee,saturation:y.saturation*(1-.4*O)}:y,...O?{frost:xn.frost*(1+.8*O)}:void 0,...B?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:Ia.split}:void 0,...T&&c?No.dark:void 0,shine:y.shine*(T?No.shine:1),...B?c?Ia.dark:Ia.light:void 0,dark:c,follow:T&&!c?No.follow:void 0,...T&&c?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,x*(B?Ia.bezel:.25)),pull:Math.min(B?Ia.pull:1,120/x),shadow:f?c?k:b:{y:Qe(g.y,v.y,M),sigma:Qe(g.sigma,v.sigma,M),alpha:Qe(g.alpha,v.alpha,M)}}}var ls=1.07,ai=1.035,oi=.075,ri=5,Xa={tint:.78,blur:3,in:14,out:7,after:500},si=200,zo={after:120,apart:50},us=0,ii=0;function li(n,t){let i=()=>{let c=Math.max(us,ii+zo.after)-performance.now();if(c>0)return n(window.setTimeout(i,c));us=performance.now()+zo.apart,n(0),t()};n(window.setTimeout(i,zo.after))}var ui=`
${Ar}
[data-glass-host]{position:relative;isolation:isolate;overflow:visible!important;-webkit-tap-highlight-color:transparent}
[data-glass-host].dock,[data-glass-host].float-top{position:fixed}
[data-glass-host].wb-bar{position:absolute}
[data-glass-host][data-glass-ready]{background:transparent!important;background-image:none!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
[data-glass-host][data-glass-ready]::before,[data-glass-host][data-glass-ready]::after{display:none!important}
[data-glass-host][data-glass-ready]:active,[data-glass-host][data-glass-ready]:hover{transform:none}
[data-glass-host].dock[data-glass-ready]{transform:translate3d(-50%,0,0)}
[data-glass-host].dock.off[data-glass-ready]{transform:translate3d(-50%,-14px,0) scale(0.95)}
@media (max-width:740px){[data-glass-host].dock.off[data-glass-ready]{transform:translate3d(-50%,16px,0) scale(0.95)}}
[data-glass-host].wb-bar[data-glass-ready]{transform:translateX(-50%)}
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
`,cs=!1;function ps(){if(cs)return;cs=!0;let n=document.createElement("style");n.id="liquid-glass-engine-styles",n.textContent=ui,document.head.appendChild(n)}function ci(n){let t=n.closest(".scr");if(t&&t.classList.contains("off"))return!0;let i=n.closest(".float-top, .dock");if(i&&i.classList.contains("off"))return!0;let c=n.closest(".modal-overlay");if(c&&!c.classList.contains("show"))return!0;let f=getComputedStyle(n);return f.display==="none"||f.visibility==="hidden"}var xa=new Map,wn={button:{material:"clear",surface:"liquid",tint:0,blur:0,swell:!0,pull:!0,optics:{refraction:1.05,dispersion:.14,clearBlur:.25,clearBlurEdge:2,dark:{tint:.08}}},"button-tinted":{material:"tinted",surface:"liquid",swell:!0,pull:!0},dock:{material:"clear",surface:"clear",floating:!0,swell:!1,pull:!1,flash:.5,look:{adaptive:!0}},bar:{material:"clear",surface:"hybrid",floating:!0,swell:!1,pull:!1,look:{amount:.35,adaptive:!0}},card:{material:"clear",surface:"hybrid",darkSurface:"hybrid",floating:!1,swell:!1,pull:!1,look:{amount:.42,adaptive:!0}},panel:{material:"clear",surface:"hybrid",darkSurface:"hybrid",floating:!0,swell:!1,pull:!1,look:{amount:.48,adaptive:!0}}};function fi(n){let t=n.dataset.glass;return t&&wn[t]?wn[t]:n.matches(".pill.pri, .pill.danger, .nb, .snd-btn")?wn["button-tinted"]:n.matches(".pill, .icon-btn, .cg-add-btn, .set-close, .action-btn")?wn.button:n.matches(".dock, .brand-pill, .my-chip, .home-kicker, .chat-title-pill, .wb-bar")?wn.dock:n.matches(".inp-row, .reply-bar")?wn.bar:n.matches(".home-panel, .card, .set-card, .gif-panel")?wn.panel:wn.card}function Io(n,t){if(xa.has(n))return xa.get(n);let i=Pr();if(!i)return null;ps();let c=t??fi(n),d=(c.material??"clear")==="clear",y=c.surface,x=d&&y&&y!=="liquid"?y:null,M=x?c.darkSurface??x:null,g=x==="frosted"||x==="clear"||x==="hybrid"?c.look:void 0,v=g?.amount??.5,b=g?.color??"",k=!!g?.adaptive,T=!!g,B=c.tint,O=c.blur,ee=B??.6,te=O??0,ae=!x&&B===void 0&&O===void 0&&c.optics?.dark?.tint===void 0,Z=c.swell??!1,ie=c.pull??!1,Se=c.flash??0,w=c.live??!1,I=c.floating??!1,A=c.optics,W=c.backdrop,Y=c.except;n.setAttribute("data-glass-host","");let me=document.createElement("canvas");me.setAttribute("aria-hidden","true"),me.dataset.glassCanvas="",me.style.cssText="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",n.insertBefore(me,n.firstChild);let de=me.getContext("2d");if(!de)return me.remove(),null;let $=0,G=0,ne=null,ut=null,ke=[1,1,1],we=[[1,1,1],[1,1,1]],q=null,He=1,pe=null,X=!1,re,se=1,Re=!1,Ce=!1,Le=!1,St=!1,Rt=!1,Ht=!1,R={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},J={x:0,v:0},nn={x:0,v:0},ue={x:0,v:0},Jn={x:1,v:0},Bn="",an="",Pn=()=>1+2*ri/Math.max($,1),Wt=0,at=null,kt=0,Dn=U=>{U||at===null?(clearTimeout(kt),kt=0,at===null&&(Wt=U?1:0),at!==(U?1:0)&&(U||at!==null)&&(j.dirty=!0),at=U?1:0,U&&i.wake()):at&&!kt&&(kt=window.setTimeout(()=>{kt=0,at=0,i.wake()},Xa.after))},Pt=null,on="",Gn=0,rn=0,Qn=null,Dt="",vn=!1,wa=U=>{clearTimeout(rn);let be=performance.now(),Me=Gn+si-be;if(Me>0){rn=window.setTimeout(()=>wa(U),Me);return}Gn=be;let Oe=`${R.changes}|${U.x}|${U.y}|${$}|${G}|${U.a}|${U.d}|${R.fill}`;Pt&&Oe!==Dt&&(Dt=Oe,Qn=os(R.canvas,{x:U.x,y:U.y,w:$*U.a,h:G*U.d},U.a,R.fill)),!(!Qn||!Pt?.read(Qn))&&(vn=!0,j.dirty=!0,i.wake())},va=()=>{let U=re&&Uo(re.color,re.alpha),be=U?U==="light"?"dark":"light":Pt?.tone()??(X?"dark":"light");n.dataset.glassTone!==be&&(n.dataset.glassTone=be)},sn=()=>{let U=Ht&&n.isConnected&&!ci(n);j.visible!==U&&(j.visible=U,U&&(R.stale=!0,j.dirty=!0,i.wake()))},j={canvas:me,ctx:de,dirty:!0,visible:!1,button:Z,flash:Se,pull:ie&&Z,grow:1,step:(U,be)=>{let Me=at??0,Oe=Wt!==Me;Oe&&(Wt+=(Me-Wt)*Math.min(1,U*(Me?Xa.in:Xa.out)),(be||Math.abs(Me-Wt)<.004)&&(Wt=Me,j.dirty=!0));let Lt=!!Pt?.step(U,be);if(Pt&&(Lt||vn)&&(va(),j.dirty=!0),vn=Lt,be)return J.x=nn.x=ue.x=J.v=nn.v=ue.v=0,Jn.x=1,j.grow=1,se!==1&&(j.dirty=!0),se=1,!1;let Ze=St?1:0,Vt=Le||Z&&j.held===!0,Ea=Vt?Math.min(ls,Pn()):Ze?Math.min(ai,Pn()):1,qt=Qt(J,Vt?1:0,Oa.press,U),Ot=Qt(nn,Ze,Oa.hoverX,U),un=Qt(ue,Ze,Oa.hoverY,U),Nn=Qt(Jn,Ea,Oa.press,U);j.grow=Jn.x;let ot=1-se>.004;return se=ot?se+(1-se)*Math.min(1,U*14):1,qt||Ot||un||Nn||ot||Oe||Lt||d&&w&&j.visible},lens:U=>{if(U){$=n.offsetWidth,G=n.offsetHeight;let oe=getComputedStyle(n),wt=Xe=>Xe.endsWith("%")?Math.min($,G)*parseFloat(Xe)/100:parseFloat(Xe)||0,ft=wt(oe.borderTopLeftRadius);ne=ft>=Math.min($,G)/2-.5?null:ft;let Ft=[ft,wt(oe.borderTopRightRadius),wt(oe.borderBottomRightRadius),wt(oe.borderBottomLeftRadius)];ut=ne!==null&&Ft.some(Xe=>Math.abs(Xe-ft)>.01)?Ft:null;let rt=i.resolveColor(To(n.parentElement));if(ke=[rt[0],rt[1],rt[2]],d){let Xe=A,Ye=.2126*ke[0]+.7152*ke[1]+.0722*ke[2],ve=Xe?.tintColor||oe.getPropertyValue("--glass-tint").trim()||(Ye>.5?"":Xe?.dark?.tintColor??""),Ee=ve?i.resolveColor(ve):null,Be=Ee?[Ee[0],Ee[1],Ee[2]]:Ye>.5?[1,1,1]:[0,0,0];X=(.2126*Be[0]+.7152*Be[1]+.0722*Be[2]>.5?"light":"dark")==="dark";let At=b?i.resolveColor(b):null;re=At?{color:[At[0],At[1],At[2]],alpha:At[3]}:void 0;let Te=k&&x?`${x}:${X}`:"";Te!==on&&(on=Te,Pt=Te?rs(x==="clear",X):null,Te&&(R.stale=!0),Gn=0),va(),we=[Be,Be];let Ve=X?{...Xe,...Xe?.dark}:Xe,qe=Ve?.borderColor&&(Ve.borderAlpha??0)>0?i.resolveColor(Ve.borderColor):null;q=qe?[[qe[0],qe[1],qe[2]],[qe[0],qe[1],qe[2]]]:null,He=qe?z((Ve?.borderAlpha??0)*qe[3]):1;let vt=(Ve?.outlineAlpha??0)>0?i.resolveColor(Ve?.outlineColor||"#000000"):null;pe=vt?{color:[vt[0],vt[1],vt[2]],alpha:z((Ve?.outlineAlpha??0)*vt[3])}:null,se=1,Ce=!0}else{let Xe="glassReady"in n.dataset,Ye=n.style.transition;n.style.transition="none",Xe&&delete n.dataset.glassReady;let ve=getComputedStyle(n),Ee=i.resolveColor(ve.backgroundColor),Be=ve.borderTopStyle==="solid"&&parseFloat(ve.borderTopWidth)||0,Nt=i.resolveColor(ve.borderTopColor),At=ve.backgroundImage!=="none"||ve.borderTopStyle!=="solid"&&ve.borderTopStyle!=="none";Xe&&(n.dataset.glassReady="",getComputedStyle(n).backgroundColor),n.style.transition=Ye;let Te=jn(ke,[Ee[0],Ee[1],Ee[2]],Ee[3]),Ve=Be>0&&Nt[3]>.02?jn(Te,[Nt[0],Nt[1],Nt[2]],Nt[3]):null;Re=At||Ee[3]<.02&&!Ve;let qe=Ce?jn(we[0],we[1],se):Te,vt=Ce&&q?jn(q[0],q[1],se):Ve??Te,st=Ce&&(qe.some((Rn,Pe)=>Math.abs(Rn-Te[Pe])>.004)||!!q!=!!Ve);we=[qe,Te],q=Ve?[vt,Ve]:null,se=st?0:1,Ce=!0,st&&i.wake()}}if($<2||G<2)return null;if(Re)return Rt&&(Rt=!1,delete n.dataset.glassReady),null;let be=z(J.x,-.12,1.15),Me=Math.max(.5,Jn.x),Oe=Qe(1,Math.min(ls,Pn()),be)/Me,Lt=G*oi/Me,Ze=Math.max(1,G),Vt=G/2*Oe+Lt*ue.x,Ea=$/2*Oe+Lt*nn.x,qt=j.pulled?.sx??1,Ot=j.pulled?.sy??1,un=qt===1&&Ot===1?0:Math.max($,G)<=xe.smallUntil?xe.smallStretchMax:xe.stretchMax,Nn=Z?Math.ceil(Eo(G)/4)+3:0,ot=A,Un=(ot?.shadow??1)>0,Ta=(Z?34:34*.6)*Math.max(.05,ot?.shadowSoftness??1)*1.5,ta=((Z?22:22*.5)*Math.max(0,ot?.shadowOffset??1)*1.6+Ta)/ua,zn=Un&&(ot?.shadowSoftness??1)>1?Math.ceil(Ze*Ta/ua)+8:0,ze=X?M:x,Fe=ze&&ze!=="liquid"?is(ze,$,Ze,X,I,v):void 0;Fe&&T&&(Fe.squircle=!0,Fe.tint=re,Pt?.apply(Fe,re&&Uo(re.color,re.alpha)));let In=Fe?Math.ceil(2.5*Math.max(xn.frost,Fe.frost??0,Fe.shadow.sigma))+2:0,En=!Fe&&ot?.frame?ss(X):void 0,Sa=En?24:0,Ra=oe=>Math.max(8,In,Sa,Math.ceil(Ea*(1+oe)-$/2+2),Nn,zn),Ha=oe=>Math.max(10,In,Sa,Math.ceil(Vt*(1+oe)-G/2+2),Nn,Math.ceil(zn/3)),We=Ra(un),Tn=Ha(un),cn=Math.max(Fe?In+Fe.shadow.y:Un?Math.round(Ze*Math.max(.8,ta+.08)+4)+(zn?8:0):Tn,Tn),mt=Tn,io=un?{x:We-Ra(0),top:Tn-Ha(0)}:void 0,Wa=`${We+$/2}px ${mt+G/2}px`,ka=qt===1&&Ot===1?"":`${(1/qt).toFixed(6)} ${(1/Ot).toFixed(6)}`;(ka!==Bn||ka&&Wa!==an)&&(me.style.transformOrigin=an=Wa,me.style.scale=Bn=ka);let Ie=n.getBoundingClientRect(),ct=z(J.x),Sn=Ze/ua,E=Qe(ua*.42,62,ct),$a=ne===null?999:ne*(Vt/(G/2)),na=ut?ut.map(oe=>oe*(Vt/(G/2))):void 0,_=A,et=ae||Fe?.kitLight!==void 0?Wt:0,Yt=et?Qe(ee,Math.max(ee,Xa.tint),et):ee,$e=et?Qe(te,Math.max(te,Xa.blur),et):te,Xn=z(X?_?.dark?.tint??Yt:Yt);Fe?.kitLight!==void 0&&(Fe.kitLight=Xn);let _n=Math.max(z(_?.light??1,0,3),1e-4),aa=U?new Map:void 0;return{left:-We-n.clientLeft,top:-mt-n.clientTop,width:$+2*We,height:G+mt+cn,room:io,unit:Sn,cx:We+$/2,cy:mt+G/2,hx:($/2*Oe+Lt*nn.x)*qt,hy:Vt*Ot,radius:$a,corners:na,bodyX:0,bevel:(ne===null?E:Math.min(E,$a/Sn*1.2))*Math.max(.05,_?.bevel??1),band:ne===null?void 0:E*.35*Math.max(.05,_?.bendDepth??1),face:Fe,frame:En,shadow:.12*Qe(.55,1,ct)*Math.max(0,_?.shadow??1)/_n,shadowSoftness:34*Qe(.6,1,ct)*Math.max(.05,_?.shadowSoftness??1),shadowOffset:22*Qe(.5,1,ct)*Math.max(0,_?.shadowOffset??1),shadowFlush:_?.shadowFlush,strength:_n,tune:_&&{rim:_.rim,rimWidth:_.rimWidth,fresnel:_.fresnel,inner:_.inner,reflection:_.reflection,caustic:_.caustic,mirror:_.mirror,bendCurve:_.bendCurve,bendDepth:_.bendDepth,saturation:_.saturation,frostEdge:_.frostEdge},color:jn(we[0],we[1],se),border:q?jn(q[0],q[1],se):void 0,borderAlpha:d?He:void 0,borderWidth:d?_?.borderWidth:void 0,outline:d&&pe?{...pe,width:Math.max(0,_?.outlineWidth??1)}:void 0,surface:ke,edgeClear:.2,cursorLight:_?.cursorLight??!0,pointerLight:_?.pointerLight??!0,reflection:d?{height:Ze,live:w,paint:(oe,wt)=>{let ft=n.getBoundingClientRect(),Ft={left:ft.left+(ft.width-$)/2-We,top:ft.top+(ft.height-G)/2-mt,width:$+2*We,height:G+mt+cn};es(oe,(W?n.closest(W):null)??document.body,Ft,wt,{skip:rt=>rt===n||rt.hasAttribute("data-glass-skip")||!!Y&&rt.matches(Y),onStale:()=>Gt(!0),seen:aa})}}:void 0,refraction:d?{front:!1,paint:(oe,wt,ft)=>{oe.translate(We,mt);let Ft=Br(ke),rt=Ft!==R.fill;R.fill=Ft;let Xe=(W?n.closest(W):null)??document.body,Ye=n.getBoundingClientRect(),ve=Ye.left+(Ye.width-$)/2,Ee=Ye.top+(Ye.height-G)/2,Be=oe.canvas,Nt=`${Be.width}:${Be.height}:${Math.round(ve*2)}:${Math.round(Ee*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,At=performance.now();R.ctx||(R.ctx=R.canvas.getContext("2d"));let Te={left:ve-We,top:Ee-mt,right:ve+$+We,bottom:Ee+G+cn},Ve=ve-R.lx+scrollX-R.sx,qe=Ee-R.ly+scrollY-R.sy,vt=R.pinned.filter(Ke=>{let yt=Ke.getBoundingClientRect();return yt.width>0&&yt.height>0&&yt.right>Te.left&&yt.left<Te.right&&yt.bottom>Te.top&&yt.top<Te.bottom}),st=scrollX===R.sx&&scrollY===R.sy?vt.every(Ke=>R.painted.includes(Ke)):R.rigid&&!vt.length&&!R.pins.some(Ke=>Ke.right>Ve-We&&Ke.left<Ve+$+We&&Ke.bottom>qe-mt&&Ke.top<qe+G+cn),Rn=!w&&st&&R.size===`${Be.width}:${Be.height}`&&Math.abs(Ve)<.05&&Math.abs(qe)<.05,Pe=oe.getTransform(),lo=Nt!==R.key,oa=R.scrolled;R.scrolled=!1,R.near!==j.near&&(R.near=j.near,R.stale=!0);let Va=At-R.at>(w?12:120),ce=Rn&&oa,fe=!1,it=!!R.ctx&&(R.stale||rt||lo&&!Rn||Va&&!ce);if(clearTimeout(R.timer),R.timer=0,R.ctx&&it){R.stale=!1,R.key=Nt,R.at=At,R.size=`${Be.width}:${Be.height}`,R.lx=ve,R.ly=Ee,R.sx=scrollX,R.sy=scrollY,R.a=Pe.a,R.d=Pe.d,R.e=Pe.e,R.f=Pe.f,(R.canvas.width!==Be.width||R.canvas.height!==Be.height)&&(R.canvas.width=Be.width,R.canvas.height=Be.height);let Ke=R.others<4||R.taken%24<2;R.taken++,Ke||(R.notes.length=0);let yt=Ke?Qr(R.ctx,R.notes):R.ctx;yt.setTransform(1,0,0,1,0,0),yt.clearRect(0,0,R.canvas.width,R.canvas.height),yt.setTransform(Pe.a,Pe.b,Pe.c,Pe.d,Pe.e,Pe.f);let kn={pinned:[],touched:!1,loose:!1,text:!1,within:{left:ve,top:Ee,right:ve+$,bottom:Ee+G}};Bo(yt,Xe,{origin:{left:ve,top:Ee},region:Te,pinnedIn:Te,skip:fn=>fn===n||fn.hasAttribute("data-glass-skip")||!!j.near?.includes(fn)||!!Y&&fn.matches(Y),onStale:()=>{R.stale=!0,j.dirty=!0,i.wake()},found:kn,seen:aa}),fe=Ke&&Zr(),Ke&&(R.others=fe?0:R.others+1),fe||R.changes++,(ae||x==="hybrid")&&Dn(kn.text),Pt&&wa({x:Pe.e,y:Pe.f,a:Pe.a,d:Pe.d}),R.pinned=kn.pinned,R.rigid=!kn.loose,R.painted=[],R.pins=[];for(let fn of kn.touched?kn.pinned:[]){let Mt=fn.getBoundingClientRect();Mt.width>0&&Mt.height>0&&Mt.right>Te.left&&Mt.left<Te.right&&Mt.bottom>Te.top&&Mt.top<Te.bottom&&(R.painted.push(fn),R.pins.push({left:Mt.left-ve,top:Mt.top-Ee,right:Mt.right-ve,bottom:Mt.bottom-Ee}))}}let ra=`${Be.width}:${Be.height}:0:0`,je=ra!==R.read;R.read=ra;let Ca=rt||je||it&&!fe;return(Ca||!ft)&&(oe.fillStyle=Ft,oe.fillRect(-We,-mt,$+2*We,G+mt+cn),oe.save(),oe.setTransform(1,0,0,1,0,0),oe.drawImage(R.canvas,0,0),oe.restore()),ce&&Va&&!it&&li(Ke=>R.timer=Ke,()=>{R.stale=!0,j.repaint=!0,i.wake()}),Ca||fe&&"same"},refract:Qe(44,37,ct)*Math.max(0,_?.refraction??1),magnify:Math.max(0,_?.magnify??0),dispersion:Math.max(0,_?.dispersion??.12),blurCenter:Math.max(0,_?.clearBlur??.35),blurEdge:Math.max(0,_?.clearBlurEdge??2.2),frost:Fe?0:Xn,blur:Fe?Fe.frost??xn.frost:$e,blurMix:_?.frostMix,radial:_?.bendMode==="radial"?.065*Math.max(0,_?.refraction??1):void 0}:void 0,screenX:Ie.left+Ie.width/2,screenY:Ie.top+Ie.height/2,scale:Ie.width/Math.max($*qt,.001)}},drawn:()=>{Rt||(Rt=!0,n.dataset.glassReady="")},lost:()=>{delete n.dataset.glassReady,Rt||delete n.dataset.glassTone,j.grow=1}},ya=()=>n.matches(":disabled, [aria-disabled='true']"),Gt=(U=!1)=>{U&&(R.stale=!0),j.dirty=!0,i.wake()},Zn=()=>{!Z||ya()||(Le=!0,i.wake())},Ct=()=>{Le=!1,i.wake()},xt=U=>{!Z||U.pointerType!=="mouse"||ya()||(St=!0,Gt())},yn=()=>{Le=!1,St=!1,Gt()};n.addEventListener("pointerdown",Zn),n.addEventListener("pointerup",Ct),n.addEventListener("pointercancel",Ct),n.addEventListener("pointerenter",xt),n.addEventListener("pointerleave",yn);let On=new IntersectionObserver(U=>{let be=U[U.length-1];Ht=be.isIntersecting;let{width:Me,height:Oe}=be.boundingClientRect;d&&j.parts&&!j.parts.includes("pass")&&Me*Oe*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&i.prepare(j.parts=[...j.parts,"pass"]),sn(),j.visible&&Gt()});On.observe(n);let Ma=new ResizeObserver(()=>{sn(),j.visible&&Gt(!0)});Ma.observe(n);let ea=new MutationObserver(()=>{sn(),j.visible&&Gt()});ea.observe(n,{attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","style"]});let Mn=U=>{if(!j.visible)return;let be=U.target instanceof Element?U.target:null;if(!be)R.scrolled=!0;else if(be.contains(n))R.stale=!0;else{let Me=be.getBoundingClientRect(),Oe=me.getBoundingClientRect();if(!(Me.right>Oe.left&&Me.left<Oe.right&&Me.bottom>Oe.top&&Me.top<Oe.bottom))return;R.stale=!0}j.repaint=!0,i.wake()};d&&window.addEventListener("scroll",Mn,{passive:!0,capture:!0});let $t=[];if(d){let U=!1;if(x==="hybrid"||x==="clear"||x==="frosted"){let[Oe,Lt,Ze]=i.resolveColor(To(n.parentElement));U=.2126*Oe+.7152*Lt+.0722*Ze<=.5}let be=U?M:x,Me=!!be&&be!=="liquid";Me?$t.push("face"):A?.frame&&$t.push("frame"),Me&&U&&$t.push("lit"),!Me&&A?.bendMode&&A.bendMode!=="edge"&&$t.push("bend"),(T||A?.frame||A?.bendMode)&&$t.push("pass")}j.parts=$t,i.add(j);let ln=n.getBoundingClientRect();ln.width>0&&ln.height>0&&ln.bottom>0&&ln.top<window.innerHeight&&ln.right>0&&ln.left<window.innerWidth&&(Ht=!0,sn());let _a={host:n,dirty:Gt,refreshVisibility:sn,destroy:()=>{i.remove(j),clearTimeout(R.timer),clearTimeout(kt),clearTimeout(rn),de.clearRect(0,0,me.width,me.height),me.remove(),On.disconnect(),Ma.disconnect(),ea.disconnect(),d&&window.removeEventListener("scroll",Mn,{capture:!0}),n.removeEventListener("pointerdown",Zn),n.removeEventListener("pointerup",Ct),n.removeEventListener("pointercancel",Ct),n.removeEventListener("pointerenter",xt),n.removeEventListener("pointerleave",yn),delete n.dataset.glassReady,delete n.dataset.glassTone,xa.delete(n)}};return xa.set(n,_a),_a}var fs="[data-glass-host],[data-glass],.pill,.icon-btn,.nb,.snd-btn,.dock,.brand-pill,.my-chip,.home-kicker,.chat-title-pill,.home-panel,.card,.grp-hero,.cg-chip,.cg-add-btn,.usr-row,.post-card,.admin-card,.set-card,.inp-row,.reply-bar,.gif-panel,.wb-bar,.set-close,.action-btn";function ds(n){n instanceof HTMLElement&&(n.matches(fs)&&!n.hasAttribute("data-glass-skip")&&Io(n),n.querySelectorAll(fs).forEach(t=>{t.hasAttribute("data-glass-skip")||Io(t)}))}function hs(){for(let[n,t]of xa)n.isConnected||t.destroy()}function Xo(n=!0){for(let t of xa.values())t.refreshVisibility(),t.dirty(n)}function ms(){ps(),ds(document.body);let n=0,t=i=>{n||(n=requestAnimationFrame(()=>{n=0,hs(),Xo(i)}))};new MutationObserver(i=>{let c=!1;for(let f of i)if(f.type==="childList")f.addedNodes.forEach(ds),f.removedNodes.length&&hs();else if(f.type==="attributes"){let d=f.target;(d===document.documentElement||d.classList.contains("scr")||d.classList.contains("modal-overlay")||d.classList.contains("dock")||d.classList.contains("float-top"))&&(c=!0)}c&&(t(!0),window.setTimeout(()=>Xo(!0),280))}).observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-theme","class"]}),window.addEventListener("resize",()=>t(!0),{passive:!0}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>t(!0)).catch(()=>{})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ms,{once:!0}):ms();window.LiquidGlass={mount:Io,refresh:Xo,presets:wn};})();
