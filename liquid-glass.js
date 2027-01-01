(()=>{function Jt(a,t,{omega:u,zeta:f},c){let d=a.x-t;if(f>.9995){let M=a.v+u*d,g=Math.exp(-u*c);a.x=t+(d+M*c)*g,a.v=(a.v-u*M*c)*g}else{let M=u*Math.sqrt(1-f*f),g=(a.v+f*u*d)/M,v=Math.exp(-f*u*c),b=Math.cos(M*c),k=Math.sin(M*c),T=(d*b+g*k)*v;a.x=t+T,a.v=v*M*(g*b-d*k)-f*u*T}let y=Math.max(1,Math.abs(t)),x=Math.abs(a.x-t)<5e-4*y&&Math.abs(a.v)<.005*y;return x&&(a.x=t,a.v=0),!x}var Ga={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Z={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Mo={...Ga,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ds={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},kr={...Ga,stack:3.5,hold:.5},fi={...Mo,stack:kr.stack,hold:kr.hold},it={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Na={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},we={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Qt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Eo(a){return Qt.on?Math.min(Math.max(Qt.reach*a,Qt.reachMin),Math.max(Qt.reachMin,Qt.reachMax)):0}var yo=new WeakSet;var Fr=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Cr(a,t,u=.55){return t>0?Math.sign(a)*t*(1-1/(Math.abs(a)*u/t+1)):0}var Je=(a,t,u)=>a+(t-a)*u,z=(a,t=0,u=1)=>Math.max(t,Math.min(u,a)),ao=(a,t,u)=>{let f=z((u-a)/(t-a));return f*f*(3-2*f)},jn=(a,t,u)=>[Je(a[0],t[0],u),Je(a[1],t[1],u),Je(a[2],t[2],u)],Ar=a=>`rgb(${Math.round(a[0]*255)} ${Math.round(a[1]*255)} ${Math.round(a[2]*255)})`,Gs=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function To(a){for(let t=a;t;t=t.parentElement){let u=getComputedStyle(t).backgroundColor;if(Gs(u))return u}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var la=120,Lr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Os=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Ns=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Us=`#version 300 es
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
`;function zs(){let a=document.createElement("canvas"),t=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let u=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},f=t.getExtension("KHR_parallel_shader_compile"),c=u(t.VERTEX_SHADER,Os);if(!c)return null;let d=0;t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);let y=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},x=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},M=e=>{let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),x(e),e&&t.generateMipmap(t.TEXTURE_2D),n},g={clear:y(),face:y()},v=(e,n,r,s)=>e.tex&&e.w===n&&e.h===r?(t.bindTexture(t.TEXTURE_2D,e.tex),!1):(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),x(s),t.texStorage2D(t.TEXTURE_2D,s?Math.floor(Math.log2(Math.max(n,r)))+1:1,t.RGBA8,n,r),e.w=n,e.h=r,!0),b=(e,n,r,s,i=r,l=g.clear)=>{let o=n.width,p=n.height;if(v(e,o,p,r)&&(s=null),s&&l.ctx){let m=Math.min(o,Math.max(l.canvas.width,s.w)),L=Math.min(p,Math.max(l.canvas.height,s.h));(l.canvas.width!==m||l.canvas.height!==L)&&(l.canvas.width=m,l.canvas.height=L),s={x:Math.min(s.x,o-m),y:Math.min(s.y,p-L),w:m,h:L};let P=l.ctx;P.globalCompositeOperation="copy",P.imageSmoothingEnabled=!1,P.drawImage(n,s.x,s.y,s.w,s.h,0,0,s.w,s.h),t.texSubImage2D(t.TEXTURE_2D,0,s.x,p-s.y-s.h,t.RGBA,t.UNSIGNED_BYTE,l.canvas)}else s=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,n);return i&&t.generateMipmap(t.TEXTURE_2D),s??null},k=y(),T=y();if(!k.ctx||!T.ctx)return null;let B=12,O=new Map,ee=0,te=(e,n)=>{let r=y();return r.canvas.width=e,r.canvas.height=n,r},ae=(e,n,r,s,i)=>{let l=`${e}x${n}|${r}x${s}`,o=O.get(l);if(!o){if(O.size>=B){let p="",m=1/0;for(let[P,N]of O)N.used<m&&([p,m]=[P,N.used]);let L=O.get(p);for(let P of L?[L.back,L.front]:[])P&&(P.canvas.width=P.canvas.height=0);O.delete(p)}O.set(l,o={back:te(e,n),front:null,used:0,of:i})}return r&&!o.front&&(o.front=te(r,s)),o.used=++ee,o},Q={most:2},se=(e,n)=>{let r=e.refraction;if(!r||e.blob?.material||z(r.blurMix??1)<1)return 0;let s=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*n;return s>0?z(Math.floor(Math.log2(s*.8)-.5),0,Q.most):0},Se=(e,n,r)=>{let s=e.refraction;return s.tab?!0:r||e.face||e.frame||(s.blur??0)>0||e.blob||(e.droplet?.r??0)>0||e.droplets?.length||(s.radial??0)>0||(s.bezel?.depth??0)>0?!1:Math.max(s.blurCenter,s.blurEdge)+Math.log2(Math.max(e.unit*n/2.27,.001))<-.01},w=new Map,I=y();if(!I.ctx)return null;let A=[],W=new Map,K=.5,me=new Set,de=.25,$=2,G=document.createElement("canvas"),ne=G.getContext("2d",{willReadFrequently:!0}),lt=e=>{if(!ne)return null;let n=Math.max(1,Math.round(e.width*de)),r=Math.max(1,Math.round(e.height*de));return(G.width<n||G.height<r)&&(G.width=Math.max(G.width,n),G.height=Math.max(G.height,r)),ne.globalCompositeOperation="copy",ne.imageSmoothingQuality="high",ne.drawImage(e,0,0,e.width,e.height,0,0,n,r),ne.getImageData(0,0,n,r).data},Le=(e,n)=>{if(e.length!==n.length)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-n[r])>$)return!0;return!1},ve,q=()=>{if(ve!==void 0)return ve;ve=null;let e=u(t.FRAGMENT_SHADER,Ns),n=t.createProgram(),r=t.createFramebuffer();return!e||!n||!r?null:(t.attachShader(n,c),t.attachShader(n,e),t.bindAttribLocation(n,d,"a"),t.linkProgram(n),ve={program:n,at:null,fbo:r,sure:!1})},$e=()=>{let e=q();if(!e||e.sure)return!!e;if(t.getProgramParameter(e.program,t.LINK_STATUS)){t.useProgram(e.program),t.uniform1i(t.getUniformLocation(e.program,"uWas"),4),t.uniform1i(t.getUniformLocation(e.program,"uNext"),5),e.at=t.getUniformLocation(e.program,"uMix");let n={tex:null,w:0,h:0};t.activeTexture(t.TEXTURE5),v(n,1,1,!1),t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n.tex,0),e.sure=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;for(let r of[t.TEXTURE4,t.TEXTURE5])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,ke.front);e.sure&&(t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3)),t.deleteTexture(n.tex),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(Dn?.program??null)}return e.sure||(ve=null),e.sure},pe=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},X=(e,n)=>{if(!$e())return pe(e);let r=ve;t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,e.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,e.next.tex),t.activeTexture(t.TEXTURE2),v(e.pic,e.w,e.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,r.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.pic.tex,0),t.viewport(0,0,e.w,e.h),t.useProgram(r.program),t.uniform4f(r.at,e.dx,e.dy,n,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(Dn?.program??null),t.generateMipmap(t.TEXTURE_2D)},oe=400,re=2e3,Re=!1,Fe=!1,ke={back:M(!0),front:M(!1)};for(let e of[t.TEXTURE1,t.TEXTURE2,t.TEXTURE3])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,ke.front);let pt=t.createTexture();t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,pt),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,1,1,3),t.activeTexture(t.TEXTURE0);let yt=120,zt={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let R={area:15e4,sigma:5,texel:2.5,most:3},J={tex:null,fbo:null,w:0,h:0,broken:!1},tn=(e,n)=>{if(J.broken)return!1;if(J.tex&&J.w>=e&&J.h>=n)return!0;let r=Math.max(J.w,e),s=Math.max(J.h,n);J.tex&&t.deleteTexture(J.tex),J.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,J.tex),x(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,r,s);let i=!J.fbo;return J.fbo??(J.fbo=t.createFramebuffer()),t.bindFramebuffer(t.FRAMEBUFFER,J.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,J.tex,0),i&&(J.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null),J.w=r,J.h=s,!J.broken},ue={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},Jn=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],Bn=511,nn=ue.face|ue.tab|ue.frame,Pn=e=>f?e|(e&nn?ue.face:ue.lit)|(e&ue.frame?ue.lit:0)|(e&ue.bend?ue.pass:0):e&nn?Bn:Bn&~nn,It=ue.drops|ue.blob|ue.near,nt=new Map,Mt=new Map,Dn=null,Lt=e=>{let n=0;for(;e;e&=e-1)n++;return n},an=e=>{let n=nt.get(e);if(n)return n;let r=u(t.FRAGMENT_SHADER,Us.replace(`
`,`
${Jn.map((l,o)=>e&1<<o?`#define ${l}
`:"").join("")}`)),s=t.createProgram();if(!r||!s)return;t.attachShader(s,c),t.attachShader(s,r),t.bindAttribLocation(s,d,"a"),t.linkProgram(s);let i={parts:e,started:s,shader:r};return nt.set(e,i),i},Gn=e=>!f||!!t.getProgramParameter(e,f.COMPLETION_STATUS_KHR),on=e=>e.ready!==void 0||Gn(e.started),Qn=e=>{if(e.ready!==void 0)return e.ready;if(!t.getProgramParameter(e.started,t.LINK_STATUS))return t.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[c,e.shader].map(r=>t.getShaderInfoLog(r)).join(" ")),e.ready=null;Mt.clear();let n=e.started;return t.useProgram(n),t.uniform1i(t.getUniformLocation(n,"uBack"),0),t.uniform1i(t.getUniformLocation(n,"uFront"),1),t.uniform1i(t.getUniformLocation(n,"uAround"),2),t.uniform1i(t.getUniformLocation(n,"uFrostPic"),3),t.uniform1i(t.getUniformLocation(n,"uKeptPic"),6),Dn=e.ready={program:n,at:new Map,held:new Map,frostPassAt:t.getUniformLocation(n,"uFrostPass"),frostPassHeld:0,keptAt:t.getUniformLocation(n,"uKept"),reads:!1,origin:t.getUniformLocation(n,"uAt"),warm:!1}},Ft=(e,n)=>{let r,s=1/0;for(let i of nt.values()){if((i.parts&e)!==e||(i.parts^e)&ue.face||!n(i))continue;let l=16*Lt(i.parts&~e&It)+Lt(i.parts&~e);l<s&&([r,s]=[i,l])}return r},wn=e=>(e.sync&&t.getSyncParameter(e.sync,t.SYNC_STATUS)===t.SIGNALED&&(t.deleteSync(e.sync),e.sync=null,Mt.clear()),e.ready===null||!!e.ready?.warm&&!e.sync),xa=e=>{let n=Mt.get(e);if(n)return n;let r=Ft(e,i=>!!i.ready&&wn(i))??Ft(e,i=>!!i.ready);for(;!r?.ready&&(r=Ft(e,i=>i.ready===void 0&&Gn(i.started))??Ft(e,i=>i.ready===void 0)??(nt.has(e)?void 0:an(e)),!!r);)Qn(r);let s=r?.ready??(e&nn?xa(Pn(e&~nn)):null);return s&&(Mt.set(e,s),f&&Un(e)),s},wa=e=>{Dn!==e&&(Dn=e,t.useProgram(e.program))},rn=(e,n)=>{let r=e.refraction,s=r&&!e.blob?.material?Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*n:0,i=s>=R.sigma&&4*e.hx*e.hy*n*n>=R.area?Math.min(R.most,Math.floor(s/R.texel)):0;return i>=2?i:0},Y=(e,n,r)=>{let s=e.refraction,i=0;e.face&&(i|=ue.face),s?.tab&&(i|=ue.tab),e.frame&&(i|=ue.frame);let l=e.face?.bezel??0,o=l>0&&(e.face?.share??1)>=1;return!(o&&e.face?.kitLight===void 0)&&!(l>0&&(s?.tab?.lift??0)>0)&&(i|=ue.lit),!o&&((s?.radial??0)>0||(s?.bezel?.depth??0)>0)&&(i|=ue.bend),r&&(i|=ue.pass),((e.droplet?.r??0)>0||e.droplets?.length)&&(i|=ue.drops),e.blob&&(i|=ue.blob),n&&(i|=ue.near),Pn(i)},va=[Bn,Bn&~nn],Xt=new Set,Zn=!1,Et=[],bt={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},vn=0,On=!1,ya=e=>!!Ft(e,n=>n.ready!==null&&!(n.parts&~e&It)),ea=e=>{let n=Qn(e);if(n){wa(n);for(let r of[t.TEXTURE2,t.TEXTURE1,t.TEXTURE0])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,ke.front);t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),n.warm=!0,Mt.clear()}},yn=0,_t=0,sn=e=>{let{pointerType:n,buttons:r}=e;e.type==="pointermove"&&n==="mouse"&&!r?_t=performance.now():yn=performance.now()},Ha=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],U=e=>{for(let n of Ha)e?window.addEventListener(n,sn,{passive:!0,capture:!0}):window.removeEventListener(n,sn,{capture:!0})},be=e=>va.includes(e.parts),Me=0,Oe=()=>{let e=[...nt.values()].filter(n=>n.sync||n.ready!==null&&!n.ready?.warm&&(Me<bt.tries||!be(n)));return e.find(n=>n.sync)??e.find(n=>!be(n)&&on(n))??e.find(n=>!be(n))??e[0]},Tt=()=>f?va.filter(e=>!nt.has(e)):[],at=()=>[...Ie.keys()].some(e=>e.visible),Ht=!1,Ma=()=>!!document.getAnimations?.().some(e=>e.playState==="running"&&e.playbackRate!==0),Wt,At=0,ln=0,Nn=!1,ot=()=>{if(Ne||at())return;if(vn){if(!On||!Et.length)return;clearTimeout(vn)}vn=0;let e=Oe();if(e!==Wt&&([Wt,At]=[e,performance.now()]),Nn!==!!e&&U(Nn=!!e),!e&&!Et.length&&!Tt().length)return;let n=()=>{if(vn=0,Ne)return U(!1);if(at())return;if(document.hidden)return document.addEventListener("visibilitychange",ot,{once:!0});ve&&!ve.sure&&Gn(ve.program)&&$e();let s=Tt();if(Et.length){for(let i of Et.splice(0))ya(i)||an(i);t.flush()}else if(s.length&&[...nt.values()].every(on))s.forEach(an),t.flush();else{let i=performance.now(),l=Oe();if(l?.sync)wn(l);else if(l&&on(l)){ln||(ln=i);let o=i-(be(l)?Math.max(yn,_t):yn)>bt.calm;o&&i-At>bt.calm&&!kn&&!Ma()?ea(l):be(l)?Me+=o?1:0:(o&&i-At>bt.most||!Sa()&&i-ln<bt.load&&!kn&&i-yn>bt.wait)&&ea(l)}}ot()};On=!Et.length&&!!e&&be(e)&&!e.sync&&on(e);let r=bt.calm+Math.max(yn,_t,At)-performance.now();vn=window.setTimeout(()=>{On=!1,typeof requestIdleCallback=="function"?requestIdleCallback(n,{timeout:1e3}):n()},On?r>0?r+bt.wait:bt.last:bt.wait)},Un=e=>{!Et.includes(e)&&!ya(e)&&Et.push(e),ot()},Ea=e=>Pn(e.reduce((n,r)=>n|ue[r],0)),ta=(e=["face","tab","lit"],n=!1)=>{let r=Ea(e);if(n)return Un(r);Xt.add(r),!Zn&&(Zn=!0,queueMicrotask(()=>{Zn=!1;let s=[...Xt];if(Xt.clear(),!Ne){for(let i of[ue.face,0]){let l=s.filter(p=>(p&ue.face)===i),o=l.reduce((p,m)=>p|m,0);l.length&&!Ft(o,p=>p.ready!==null)&&an(o)}Z.fade>0&&q(),t.flush(),f&&s.forEach(Un),ot()}}))},zn={most:2e4,after:5e3},Ie=new Map,Ce=new Map,In=!1,Mn=!1,Ta=e=>{e.type==="pointerdown"&&(In=!0);let n=e.target;if(n instanceof Node&&[...Ie.keys()].some(r=>Ye(r)?.contains(n))&&(Mn=!0,xe()),In&&!Ie.size)for(let r of["pointerdown","keydown"])window.removeEventListener(r,Ta,{capture:!0})};for(let e of["pointerdown","keydown"])window.addEventListener(e,Ta,{passive:!0,capture:!0});let Sa=()=>In||navigator.userActivation?.hasBeenActive!==!1,Wa=e=>{if(!f||Sa()||e.parts?.includes("frame"))return!1;let n=performance.getEntriesByType("navigation")[0];return!n?.loadEventEnd||performance.now()-n.loadEventEnd<zn.after},Qe=e=>Ft(e,n=>!!n.ready&&wn(n))??Ft(e,n=>n.ready!==null),En=e=>Ie.get(e)?.need??Ea(e.parts),Tn=e=>{let n=Qe(e);return!!n&&!wn(n)},St=()=>[...Ie.keys()].some(e=>e.visible&&Tn(En(e))),lo=(e,n)=>{let r=Ie.get(e);return!r||!e.visible?!1:(r.since||(r.since=n||1),!Mn&&(Tn(En(e))||St())&&n-r.since<zn.most?!0:(Ie.delete(e),Ce.set(e,r),at()||ot(),!1))},$a=(e,n)=>{let r=Ce.get(e);return!r||(Ce.delete(e),Mn||performance.now()-r.since>=zn.most)||(!Qe(n)&&an(n)&&t.flush(),!Tn(n)&&!St())?!1:(r.need=n,Ie.set(e,r),e.dirty=!0,xe(),!0)},Ra=({at:e,program:n},r)=>(e.has(r)||e.set(r,t.getUniformLocation(n,r)),e.get(r)??null),Xe=[],ut=[],Sn=[],E=(e,n,r,s,i)=>{ut.push(e),Sn.push(r===void 0?1:s===void 0?2:i===void 0?3:4),Xe.push(n,r??0,s??0,i??0)},Va=e=>{let{held:n}=e;for(let r=0;r<ut.length;r++){let s=r*4,i=Xe[s],l=Xe[s+1],o=Xe[s+2],p=Xe[s+3],m=n.get(ut[r]);if(m&&m[0]===i&&m[1]===l&&m[2]===o&&m[3]===p)continue;m?[m[0],m[1],m[2],m[3]]=[i,l,o,p]:n.set(ut[r],m=[i,l,o,p]);let L=Ra(e,ut[r]);L&&(Sn[r]===1?t.uniform1f(L,i):Sn[r]===2?t.uniform2f(L,i,l):Sn[r]===3?t.uniform3f(L,i,l,o):t.uniform4f(L,i,l,o,p))}},na=new WeakMap,_=new Set,Ze={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},$t=[],Ve={x:0,y:0,row:0},Xn=[],_n=0,ka=0,ie=null,Bt=!1,Vt=!1,qt=e=>{e.canvas.shows={}},Rt=()=>{for(let{v:e,x:n,y:r,w:s,h:i,only:l}of $t){delete e.canvas.settle,qt(e),e.ctx.clearRect(0,0,s,i);for(let o of l)e.ctx.drawImage(a,n+o.x,a.height-r-i+o.y,o.w,o.h,o.x,o.y,o.w,o.h)}$t.length=0,Ve.x=Ve.y=Ve.row=0},un=(e,n)=>{Bt||(Bt=e>a.width||n>a.height),a.width!==e&&(a.width=e),a.height!==n&&(a.height=n)},ge=(e,n=Ze.step)=>Math.ceil(e/n)*n,_e=(e,n)=>un(Math.max(a.width,ge(e)),Math.max(a.height,ge(n))),Ee=(e,n=1,r=a.width,s=Ze.step)=>{let i=0,l=r;for(let L=0;L<e.length;L+=2)i+=e[L]*e[L+1]*n,l=Math.max(l,e[L]);l=ge(Math.max(l,Math.min(Ze.side,Math.sqrt(i))),s);let o=0,p=0,m=0;for(let L=0;L<e.length*n;L+=2){let P=L%e.length;o+e[P]>l&&(p+=m,o=m=0),o+=e[P],m=Math.max(m,e[P+1])}return{w:l,h:Math.min(p+m,Ze.side,Math.floor(Ze.most/l/s)*s)}},Te=()=>{let e=[..._].filter(s=>s.visible&&na.get(s)?.clear===!1).map(({canvas:s})=>({w:s.width,h:s.height,b:s.getBoundingClientRect()})),n=[],r=0;for(;e.length;){let s=e.splice(-1),i=0;for(let{w:l,h:o,b:p}of s){i+=l*o;for(let m=e.length;m--;){let L=e[m].b;L.left<p.right&&L.right>p.left&&L.top<p.bottom&&L.bottom>p.top&&s.push(...e.splice(m,1))}}i<=r||(r=i,n=s.flatMap(({w:l,h:o})=>[l+l%2,o+o%2]))}return n},kt=(e,n)=>{let r=e+e%2,s=n+n%2;if(Xn.push(r,s),Ve.x+r>a.width&&(Ve.y+=Ve.row,Ve.x=Ve.row=0),r>a.width||Ve.y+s>a.height){if($t.length&&(Rt(),++_n>1&&!Re)){let{w:l,h:o}=Ee(Xn,2);_e(l,o)}Ve.x=Ve.y=Ve.row=0,_e(r,s)}$t.length||t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR]);let i={x:Ve.x,y:Ve.y};return Ve.x+=r,Ve.row=Math.max(Ve.row,s),i},Pt=e=>{Rt(),_n&&e&&(ie=Ee(Xn)),Bt&&!e&&(Vt=!0),Bt=!1,ka=_n?ka+1:0,ie&&ka>=Ze.patience&&(_e(ie.w,ie.h),ie=null),_n=Xn.length=0},Be=0,rt=()=>{if(Be=0,Ne||kn)return;let e=2,n=2,r=new Set;for(let{canvas:s}of _)e=Math.max(e,s.width),n=Math.max(n,s.height),r.add(`${s.width}x${s.height}`);if(Vt&&_.size){let s=Ee(Te(),1,e,Ze.fit),i=ge(Math.max(n,s.h),Ze.fit);(!(s.w<=a.width&&i<=a.height)||s.w*i<a.width*a.height*(1-Ze.spare))&&un(s.w,i)}else ie&&_e(ie.w,ie.h);ie=null,Vt=Bt=!1,(!_.size||a.width*a.height>Ze.most&&ge(e)*ge(n)<=Ze.most)&&un(ge(e),ge(n));for(let[s,i]of O)if(!r.has(i.of)){for(let l of[i.back,i.front])l&&(l.canvas.width=l.canvas.height=0);O.delete(s)}for(let[s,i]of w)na.get(s)?.clear&&(t.deleteTexture(i.back.tex),t.deleteTexture(i.front.tex),w.delete(s));for(let s of Hn.keys())mo(s);for(let s of W.values())if(!s.since)for(let i of[s.was,s.next])t.deleteTexture(i.tex),i.tex=null,i.w=i.h=0;if(!_.size){for(let s of[g.clear,g.face,I])s.canvas.width=s.canvas.height=1;G.width=G.height=1,J.tex&&t.deleteTexture(J.tex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ke.front),J.tex=null,J.w=J.h=0}},He=()=>{Be||(Be=window.setTimeout(rt,Ze.rest))},qe=window.matchMedia("(prefers-reduced-motion: reduce)"),Ne=!1,cn=document.createElement("canvas");cn.width=cn.height=1;let Pe=cn.getContext("2d",{willReadFrequently:!0}),Ca=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,aa=new Map,qa=e=>{if(!Pe)return[1,1,1,1];let n=Ca.test(e)&&!/currentcolor/i.test(e),r=n?aa.get(e):void 0;if(r)return[r[0],r[1],r[2],r[3]];let s=document.createElement("span");s.style.color=e,document.body.appendChild(s);let i=getComputedStyle(s).color;s.remove(),Pe.clearRect(0,0,1,1),Pe.fillStyle=i,Pe.fillRect(0,0,1,1);let[l,o,p,m]=Pe.getImageData(0,0,1,1).data;return n&&(aa.size>400&&aa.clear(),aa.set(e,[l/255,o/255,p/255,m/255])),[l/255,o/255,p/255,m/255]},ce={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},fe={x:0,y:0,over:null,id:-1},st=new Map,oa=!1,Ye=e=>e.canvas.parentElement,La=e=>!!e.blob&&Math.abs(fe.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(fe.y-(e.sy+e.blob.y))<=e.blob.hy,je=(e,n)=>{if((Math.abs(fe.x-n.sx)>n.hx||Math.abs(fe.y-n.sy)>n.hy)&&!La(n))return!1;if(n.free)return!0;let r=Ye(e);return!!r&&fe.over instanceof Node&&r.contains(fe.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},gt=e=>{let n=Ye(e);for(let[r,s]of st){let i=Ye(r);if(r!==e&&!s.free&&r.visible&&n&&i&&i!==n&&n.contains(i)&&je(r,s))return!1}return!0},Rn=e=>{let n=st.get(e);return!n||e.follows||n.free||n.lent||n.press||n.key||ce.mix>0||W.get(e)?.due?!1:!(fe.over instanceof Node&&Ye(e)?.contains(fe.over))},fn=(e,n,r)=>{let s=st.get(e);if(!s)return!1;let i=s.press||s.key,l=it.on&&i?it.press:0;if(r){let o=s.glow.x!==l;return s.glow.x=l,s.glow.v=0,o}return Jt(s.glow,l,i?{omega:2*Math.PI/Math.max(it.rise,.01),zeta:z(1-it.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(it.fade,.01),zeta:1},n)},xt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",dn=new Map,Ya=(e,n=!1)=>{if(n)return{...Ya(e),...Ds};if(e<=0)return Ga;if(e>=1)return Mo;let r={...Ga};for(let s of Object.keys(r))r[s]=Je(Ga[s],Mo[s],e);return r},Fa=(e,n,r,s,i,l=!1,o=!1)=>{let p=Ye(e);if(!p)return null;let m=dn.get(e);m||dn.set(e,m={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let L=p.getBoundingClientRect();m.glow.x<.08&&(m.spread.x=m.spread.v=0),m.x=n===void 0?0:z(n-(L.left+L.width/2),-L.width/2,L.width/2),m.y=r===void 0?0:z(r-(L.top+L.height/2),-L.height/2,L.height/2),m.choice=!!s,m.halo=l,m.brief=o,m.height=(s??i??p).offsetHeight,m.small=s?0:1-ao(2,2.4,(i??p).offsetWidth/Math.max(m.height,1));let P=Ya(m.small,m.brief),N=e.button===!0?1:e.flash??1;return m.level=Math.min(Math.max(m.glow.x,0)+(s?P.select:N),P.stack*N),m.hold=P.hold,xe(),m},ps=(e,n,r)=>{let s=dn.get(e);if(!s)return!1;if(r){let L=s.glow.x!==0;return s.glow.x=s.glow.v=s.spread.x=s.spread.v=s.hold=0,L}let i=s.by!==-1||s.key||s.hold>0,l=s.hold>0;s.hold=Math.max(0,s.hold-n);let o=Ya(s.small,s.brief),p=Jt(s.glow,i?s.level:0,{omega:i?o.riseSpeed:o.fadeSpeed,zeta:1},n),m=Jt(s.spread,i||s.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},n);return l||p||m&&s.glow.x>.004},Xo=e=>{let n=dn.get(e);if(!n||n.glow.x<=.004)return;let r=Ya(n.small,n.brief),s=Math.max(.5,e.grow??1),i=z(n.spread.x),l=n.choice?r.selectReach+r.selectSpread*i:r.reach+r.spread*i;return{x:n.x/s,y:n.y/s,r:n.height*l,amount:Math.max(0,n.glow.x)*r.amount,blob:1,halo:n.halo?{around:"body",amount:r.halo}:void 0}},Yt=new Map,_o=e=>{let n=Yt.get(e);return n||Yt.set(e,n={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),n},Ho=(e,n)=>{let r=e.getBoundingClientRect();return{x:r.left+r.width/2-n.x.x,y:r.top+r.height/2-n.y.x}},Wo=(e,n)=>{n.by=null,e.held=!1},bs=(e,n,r)=>{let s=Yt.get(e);if(!s&&e.grow===void 0)return!1;let i=Ye(e);if(!i)return!1;let l=s??_o(e);l.by&&(e.pull!==!0||!we.on)&&Wo(e,l);let o=1,p=1,m=!1;if(r)l.x.x=l.x.v=l.y.x=l.y.v=l.driftX=l.driftY=0;else if(l.by||l.x.x!==0||l.y.x!==0||l.x.v!==0||l.y.v!==0||l.driftX!==0||l.driftY!==0){let H=Math.max(i.offsetWidth,1),Ue=Math.max(i.offsetHeight,1),he=Math.max(H,Ue),Ae=he<=we.smallUntil,Dt=0,ct=0,le=l.by;if(le){let j=Ho(i,l),jt=Ae?le.nowX-le.x-(j.x-le.cx):le.nowX-z(le.nowX,j.x-H/2,j.x+H/2),sa=Ae?le.nowY-le.y-(j.y-le.cy):le.nowY-z(le.nowY,j.y-Ue/2,j.y+Ue/2),Cn=Ae?we.smallReach+we.smallReachPerPx*he:Math.min(we.reachMax,we.reach+we.reachPerPx*he);Dt=Cr(jt,Cn,we.resistance),ct=Cr(sa,Cn,we.resistance),n>0&&(l.driftX+=((j.x-le.lastX)/n-l.driftX)*Math.min(1,n*we.driftIn),l.driftY+=((j.y-le.lastY)/n-l.driftY)*Math.min(1,n*we.driftIn)),le.lastX=j.x,le.lastY=j.y}else l.driftX=Math.abs(l.driftX)<1?0:l.driftX*Math.exp(-n*we.driftOut),l.driftY=Math.abs(l.driftY)<1?0:l.driftY*Math.exp(-n*we.driftOut);let et=le?{omega:2*Math.PI/(we.follow+we.followPerPx*le.size),zeta:1}:{omega:2*Math.PI/we.release,zeta:1-we.releaseBounce},We=Jt(l.x,Dt,et,n),Gt=Jt(l.y,ct,et,n),vt=Ae?we.smallStretchMax:we.stretchMax,hn=(j,jt,sa)=>Math.min(vt,we.stretch*Math.abs(j.x)/jt+we.stretchPerSpeed*Math.abs(j.v)+we.stretchPerDrift*Math.abs(sa)),Wn=hn(l.x,H,l.driftX),ft=hn(l.y,Ue,l.driftY);o=(1+Wn)/Math.sqrt(1+ft),p=(1+ft)/Math.sqrt(1+Wn),m=!!le||We||Gt||l.driftX!==0||l.driftY!==0}let L=Math.abs(l.x.x)>.01||Math.abs(l.y.x)>.01,P=`${l.x.x.toFixed(3)}px`,N=`${l.y.x.toFixed(3)}px`,C=L?l.own?`calc(${l.own[0]} + ${P}) calc(${l.own[1]??"0px"} + ${N})`:`${P} ${N}`:"",F=e.grow??1,S=Math.abs(o-1)<1e-4&&Math.abs(p-1)<1e-4,D=S?F===1?"":F.toFixed(4):`${(F*o).toFixed(5)} ${(F*p).toFixed(5)}`;(C!==l.moved||D!==l.scaled)&&(m=!0),C!==l.moved&&(i.style.translate=l.moved=C),D!==l.scaled&&(i.style.scale=l.scaled=D);let V=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return V.x=L?l.x.x:0,V.y=L?l.y.x:0,V.sx=S?1:o,V.sy=S?1:p,m},uo=e=>{let n=ce.x-e.screenX,r=ce.y-e.screenY,s=Math.hypot(n,r),i=e.cursorLight||e.face?.follow?ce.mix:0;return{aim:i>0&&s>.5?Math.round(Math.atan2(r,n)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:i}},$o=(e,n)=>{let r=it.on&&n.pointerLight!==!1?z(e.glow.x):0;if(r<=0)return null;let s=.2126*n.surface[0]+.7152*n.surface[1]+.0722*n.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(n.hx,n.hy),l=z(it.size*2*i,it.sizeMin,Math.max(it.sizeMin,it.sizeMax));return[e.x,e.y,l,r*z(Je(it.strengthDark,it.strength,ao(.25,.6,s)))]},ja=4,Ka=Array.from({length:ja},(e,n)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${n}]`)),gs=Array.from({length:ja},(e,n)=>`uNearPair[${n}]`),ra=Ka[0].length*4+2,co=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*z((1-(e.face?.kitLight??e.refraction.frost))/.4):0,xs=e=>{let n=e.reflection?z(e.reflection.height*Z.reach,Z.reachMin,Math.max(Z.reachMin,Z.reachMax)):0;return{deep:Math.max(.01,Z.depth)*Math.max(1,Math.min(e.hx,e.hy,n||1/0)),reach:co(e)>0&&e.reflection?n:0,soft:Math.max(0,Z.soft)*n}},Vo=28,qo=new Set,Ct=new Map,fo=new Set,Ja=!1,ws=(e,n)=>{let r=Ye(e);if(!r||!n||n.width<2||n.height<2)return null;let s=n.scale&&n.scale>0?n.scale:1,i=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)),l=n.refraction?(n.band??0)*n.unit:0;return{v:e,m:n,host:r,g:s,sx:n.screenX,sy:n.screenY,x:n.screenX+n.bodyX*s,y:n.screenY,hx:Math.max(n.hx,.5*n.unit)*s,hy:Math.max(n.hy,.5*n.unit)*s,r:i*s,fr:Math.min(Math.max(i,l),Math.max(0,Math.min(n.hx,n.hy)-.5))*s,rest:la*n.unit*s,du:n.unit*s}},Yo=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,jo=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,vs=(e,n,r,s,i)=>{let l=1/e.du,o=n.m,p=o.refraction,m=o.border?Math.max(0,o.borderWidth??1):0,L=o.border??o.color;i.push((n.x-e.sx)*l,(n.y-e.sy)*l,n.hx*l,n.hy*l),i.push(n.r*l,n.fr*l,Math.max(r*l,.001),Math.max(o.bevel,2)*n.du*l),i.push(o.color[0],o.color[1],o.color[2],p?z(p.frost):0),i.push(L[0],L[1],L[2],m>0?z(o.borderAlpha??1):0),i.push((p?.refract??0)*n.du*l,p?1:0,m*n.g*l,uo(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*n.du*l,o.shadowOffset*n.du*l,n.du*l);let P=xs(o),N=co(e.m);i.push(P.deep*n.g*l,P.reach*n.g*l,P.soft*n.g*l,N>0?co(o)/N:0);let C=o.glow??Xo(n.v);C?i.push((n.sx+C.x*n.g-e.sx)*l,(n.sy+C.y*n.g-e.sy)*l,C.r*n.g*l,Math.max(0,C.amount)):i.push(0,0,1,0);let F=st.get(n.v),S=F?$o(F,o):null;S?i.push((n.sx+S[0]*n.g-e.sx)*l,(n.sy+S[1]*n.g-e.sy)*l,S[2]*n.g*l,S[3]):i.push(0,0,1,0);let[D,V]=[jo(e.host),jo(n.host)];i.push((D!==V?V>D:e.host.compareDocumentPosition(n.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,s)},ys=e=>{let n=[],r=new Set;for(let o of _){if(o.button!==!0||!o.visible)continue;r.add(o);let p=e.get(o);p===void 0&&e.set(o,p=o.lens(!1));let m=ws(o,p);m&&n.push(m)}fo=r;let s=new Set,i=new Set,l=new Set;for(let o of n){let p=[];for(let F of n){if(F===o)continue;let S=Eo(Math.min(o.rest,F.rest));if(S<=0)continue;let D=Math.max(Math.abs(F.x-o.x)-o.hx-F.hx,Math.abs(F.y-o.y)-o.hy-F.hy);if(D>=Math.max(S,Vo)||Yo(o)!==Yo(F)||o.host.contains(F.host)||F.host.contains(o.host))continue;if(D<Vo){let H=Y(o.m,!0,!1);qo.has(H)||(qo.add(H),Un(H))}let V=S*(1-ao(.5,1,D/S));V>.05&&p.push({b:F,gap:D,k:V,join:(1-ao(S/4,S/2,D))*z(Qt.light)})}p.sort((F,S)=>F.gap-S.gap);let m=p.length?Ie.get(o.v):void 0;m&&(m.need=Y(o.m,!0,rn(o.m,Math.min(window.devicePixelRatio||1,2))>0),!Qe(m.need)&&an(m.need)&&t.flush());let L=[],P=[];for(let{b:F,k:S,join:D}of p.slice(0,ja))vs(o,F,S,D,L),P.push(F.host);let N=Ct.get(o.v);((N?.length??0)!==L.length||L.some((F,S)=>F!==N[S]))&&s.add(o.v),L.length?(Ct.set(o.v,L),l.add(o.v)):Ct.delete(o.v);let C=o.v.near??[];(C.length!==P.length||P.some(F=>!C.includes(F)))&&(o.v.near=P.length?P:void 0,i.add(o.v))}for(let o of[...Ct.keys()])l.has(o)||(Ct.delete(o),s.add(o));return{changed:s,regrouped:i}},ho={grain:32,most:.85},Ms=(e,n,r,s,i,l)=>{let o=n.refraction;if(!o?.part||l||o.tab||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length||e.button===!0&&Qt.on&&Ct.get(e)?.length)return null;let p=n.unit,m=o.magnify>=0?1:1/(1+o.magnify),L=Math.max(n.hx,p/2)+2,P=Math.max(n.hy,p/2)+2,N=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*p,C=Math.log2(Math.max(p*r/2.27,.001)),F=Math.max(o.blurCenter,o.blurEdge)+C;if(n.face){let Ae=Math.max(0,n.face.frost??0);N=Math.max(N,Math.max(16,Math.min(L,P)/2)+2.5*Ae),F=Math.max(F,Math.log2(Math.max(Ae*.8*r,1))-.5,Math.max(C,0)+1.4)}let S=2**(Math.ceil(Math.max(F,0))+2)+4,D=(Ae,Dt,ct)=>{let le=Math.max(0,Math.floor(z(Ae*r,0,ct)-S)),et=Math.min(ct,Math.ceil(z(Dt*r,0,ct)+S)),We=Math.min(ct,Math.ceil((et-le)/ho.grain)*ho.grain);return[Math.max(0,Math.min(le,ct-We)),We]},[V,H]=D(n.cx+Math.min(0,m*(n.bodyX-L))-N,n.cx+Math.max(0,m*(n.bodyX+L))+N,s),[Ue,he]=D(n.cy-m*P-N,n.cy+m*P+N,i);return H*he<ho.most*s*i?{x:V,y:Ue,w:H,h:he}:null},Es=(e,n)=>!e||!!n&&e.x<=n.x&&e.y<=n.y&&e.x+e.w>=n.x+n.w&&e.y+e.h>=n.y+n.h,Aa={pad:3,most:.85},Ts=(e,n,r,s,i,l)=>{if(i||l||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,p=Math.max(e.hx/o,.5),m=Math.max(e.hy/o,.5),L=p,P=m,N=m;if(e.face){let he=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;L=p+he,P=m+he,N=m+he}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let he=e.shadowSoftness,Ae=e.shadowOffset;if(!(he>0)||!Number.isFinite(Ae))return null;L=Math.max(L,p+1.5*he),P=Math.max(P,m+Math.max(0,he-Ae,1.5*he-1.6*Ae)),N=Math.max(N,m+Math.max(0,he+Ae,1.5*he+1.6*Ae))}let C=o*n,F=(e.cx+e.bodyX)/o,S=e.cy/o,D=Math.max(0,Math.floor((F-L)*C)-Aa.pad),V=Math.min(r,Math.ceil((F+L)*C)+Aa.pad),H=Math.max(0,Math.floor((S-P)*C)-Aa.pad),Ue=Math.min(s,Math.ceil((S+N)*C)+Aa.pad);return V>D&&Ue>H&&(V-D)*(Ue-H)<Aa.most*r*s?{x:D,y:H,w:V-D,h:Ue-H}:null},Ss=(e,n,r)=>{let s=(i,l,o)=>z(Math.round(i*r),l,l+o);return e.map(i=>{let l=s(i.x,n.x,n.w),o=s(i.y,n.y,n.h);return{x:l,y:o,w:s(i.x+i.w,n.x,n.w)-l,h:s(i.y+i.h,n.y,n.h)-o}}).filter(i=>i.w>0&&i.h>0)},Ko={after:3,most:25e5},Hn=new Map,Jo=t.createFramebuffer(),Rs=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...Ka.flatMap(e=>e.filter(n=>/Glow|Light/.test(n)))]),ks=new Set([...Ka.flatMap(e=>e.filter(n=>/Look/.test(n)))]),Cs=e=>{if(e.length!==Xe.length)return!1;for(let n=0;n<ut.length;n++){let r=n*4;if(!(e[r]===Xe[r]&&e[r+1]===Xe[r+1]&&e[r+2]===Xe[r+2]&&(e[r+3]===Xe[r+3]||ks.has(ut[n])))&&!Rs.has(ut[n]))return!1}return!0},mo=e=>{let n=Hn.get(e);n&&(t.bindFramebuffer(t.FRAMEBUFFER,Jo),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,null,0,0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,pt),t.deleteTexture(n.tex),Hn.delete(e))},Ls=(e,n,r,s,i,l)=>{let o=l>0||!!n.blob||(n.droplet?.r??0)>0||!!n.droplets?.length,p=Math.max(n.hx,n.unit/2),m=Math.max(n.hy,n.unit/2),L=V=>Math.max(0,2*Math.floor(V/2)-2),P=o?0:L((n.cx+n.bodyX-p)*r),N=o?0:L(i-(n.cy+m)*r),C=(o?s:Math.min(s,Math.ceil((n.cx+n.bodyX+p)*r)+2))-P,F=(o?i:Math.min(i,Math.ceil(i-(n.cy-m)*r)+2))-N;if(!(C>0&&F>0))return;let S=Hn.get(e);if(S&&(S.w!==C||S.h!==F))mo(e);else if(S)return S.x=P,S.y=N,S;let D=C*F;for(let V of Hn.values())D+=V.w*V.h;if(!(D>Ko.most))return S={tex:t.createTexture(),x:P,y:N,w:C,h:F,colours:0},t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,S.tex),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,C,F,3),Hn.set(e,S),S},Fs=(e,n,r,s,i=!1,l=!1)=>{if(Ne)return;e.canvas.settle&&Rt();let o=s!==void 0?s:e.lens(n),p=na.get(e);if(p||na.set(e,p={sent:[],box:"",still:0}),!o||o.width<2||o.height<2){p.clear||(qt(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),p.clear=!0,p.sent.length=0;return}if(!e.parts&&!Mn&&at())return Mn=e.dirty=!0,xe();let m=Math.min(window.devicePixelRatio||1,2);if(Ce.has(e)&&$a(e,Y(o,e.button===!0&&!!Ct.get(e)?.length,rn(o,m)>0)))return;let L=`${o.left}|${o.top}|${o.width}|${o.height}`;if(L!==p.box){p.box=L;let h=e.canvas.style;h.left=`${o.left}px`,h.top=`${o.top}px`,h.width=`${o.width}px`,h.height=`${o.height}px`}let P=Math.max(2,Math.round(o.width*m)),N=Math.max(2,Math.round(o.height*m));(e.canvas.width!==P||e.canvas.height!==N)&&(qt(e),e.canvas.width=P,e.canvas.height=N,p.sent.length=0);let C=o.unit,F=o.refraction,S=!0,D,V,H=!1,Ue=!!F&&F.front!==!1&&F.paint.length>1,he=se(o,m),Ae=F?.part?Ms(e,o,m,P,N,he):null;if(F){D=w.get(e),D||w.set(e,D={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let h=performance.now(),Ge=D.w===P&&D.h===N&&D.skip===he,Ke=Es(D.held,Ae);ce.active&&Math.abs(ce.x-o.screenX)<=o.width/2+zt.reach&&Math.abs(ce.y-o.screenY)<=o.height/2+zt.reach&&(D.near=h);let ht=l&&h-D.near>zt.after;if(S=!r&&Ge&&Ke&&(i||ht||h-D.at<yt),!S){let Nt=he?Math.max(2,Math.ceil(P/2**he)):P,Ut=he?Math.max(2,Math.ceil(N/2**he)):N,ze=ae(Nt,Ut,Ue?P:0,Ue?N:0,`${P}x${N}`);ze.back.ctx.setTransform(1,0,0,1,0,0),ze.back.ctx.clearRect(0,0,Nt,Ut),he?ze.back.ctx.setTransform(Nt/o.width,0,0,Ut/o.height,0,0):ze.back.ctx.setTransform(m,0,0,m,0,0),Ue&&ze.front&&(ze.front.ctx.setTransform(1,0,0,1,0,0),ze.front.ctx.clearRect(0,0,P,N),ze.front.ctx.setTransform(m,0,0,m,0,0));let Da=Ge&&Ke&&(!Ue||!!D.front.tex&&D.front.w===P&&D.front.h===N),Yn=F.paint(ze.back.ctx,(ze.front??T).ctx,Da);S=(Yn===!1||Yn==="same")&&Ge&&Ke,Yn==="same"&&(D.at=h),S||(V=ze,H=Ue&&!(Da&&Yn==="back"),D.w=P,D.h=N,D.skip=he,D.at=h)}}Xe.length=ut.length=Sn.length=0;let Dt=F?z((1-(o.face?.kitLight??F.frost))/.4):0,ct=o.strength*Math.max(0,o.tune?.mirror??1)*Dt,le=!!o.face&&o.face.kitLight===void 0,et=le||ct>.001?o.reflection:void 0;if(n&&o.reflection&&!et){let h=W.get(e);h&&(h.due=!0)}let We,Gt=!1,vt,hn=-1;if(et){let h=W.get(e);h||(Z.fade>0&&q(),W.set(e,h={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),vt=h;let Ge=h,Ke=z(et.height*Z.reach,le?84:Z.reachMin,Math.max(Z.reachMin,Z.reachMax,le?84:0)),ht=Math.max(2,Math.ceil((o.width+2*Ke)*K)),Nt=Math.max(2,Math.ceil((o.height+2*Ke)*K)),Ut=performance.now();if((n||et.live&&r||h.w!==ht||h.h!==Nt||h.reach!==Ke)&&(h.due=!0),!(h.due&&h.w&&e.around==="moving"&&!et.live)){if(h.due&&h.w&&Re&&!et.live&&Ut-h.at<re)h.busy=!0;else if(h.due&&h.w&&Ut-h.at<oe)h.timer||(h.timer=window.setTimeout(()=>{Ge.timer=0,W.get(e)===Ge&&(e.repaint=!0,xe())},oe-(Ut-h.at)));else if(h.due){h.due=!1,(I.canvas.width!==ht||I.canvas.height!==Nt)&&(I.canvas.width=ht,I.canvas.height=Nt);let ze=I.ctx;ze.setTransform(1,0,0,1,0,0),ze.clearRect(0,0,ht,Nt),ze.setTransform(K,0,0,K,Ke*K,Ke*K),et.paint(ze,Ke),We=h,h.since&&Ut-h.since>=h.over&&pe(h);let Da=Math.max(0,et.live?Math.min(Z.fade,oe):Z.fade),Yn=h.pic.tex!==null&&h.w===ht&&h.h===Nt&&h.reach===Ke,vo=Da>0?lt(I.canvas):null;Yn&&vo&&h.glance&&Le(vo,h.glance)&&q()?(Gt=!0,h.since=Ut,h.over=Da,h.even=!!et.live,h.dx=(o.left-h.left)*K/ht,h.dy=-(o.top-h.top)*K/Nt):Yn||(h.since=0),h.glance=vo,h.w=ht,h.h=Nt,h.at=Ut,h.left=o.left,h.top=o.top,h.reach=Ke,A.push(h),S=!1}}if(h.since){S=!1;let ze=(Ut-h.since)/h.over;hn=ze>=1?1:h.even?ze:.5-.5*Math.cos(Math.PI*ze),ze<1&&me.add(e)}E("uAroundBox",(h.left-o.left-h.reach)/C,(h.top-o.top-h.reach)/C,h.w/K/C,h.h/K/C),E("uAroundScale",K*C),E("uReach",Ke/C)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",F?1:0),E("uRefract",F?.refract??0),E("uMag",F?.magnify??0),E("uDisp",F?.dispersion??0),E("uBlurCenter",F?.blurCenter??0),E("uBlurEdge",F?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(C*m/2.27,.001))),E("uFrost",F?.frost??0),E("uBackSkip",he),E("uFrostBlur",Math.max(0,F?.blur??0)/C),E("uFrostMix",z(F?.blurMix??1));let Wn=Math.max(0,F?.radial??0);E("uRadial",Wn&&Wn*window.innerWidth/C,Wn&&Wn*window.innerHeight/C);let ft=F?.bezel&&F.bezel.depth>0?F.bezel:void 0;E("uBezel",ft?ft.depth/C:0,ft?ft.bend/C:0,ft?z(ft.zoom??1,.25,8):1,ft?Math.max(0,ft.split??0):0),E("uBezelShine",ft?z(ft.shine??0):0);let j=o.face;if(j||F?.tab||o.frame){let h=o.frame;E("uFrame",h?.shine??0,h?.sheen??0,h?.hairline??0,h?.hairlineCap??0),E("uFrameOn",z(h?.body??0),h?1:0),E("uTab",F?.tab?.lift??0,F?.tab?.size??0,F?.tab?.zoom??1,F?.tab?.dark?1:0),E("uFace",j?.lift??0,j?.gain??0,j?.curve??0,j?.saturation??0),E("uFaceBend",j?.bezel??0,j?.pull??0,z(j?.dim??0),j?.gamma??1),E("uFaceLight",j?.shine??0,j?.sheen??0,j?.hairline??0,j?.hairlineCap??0),E("uFaceMore",z(j?.share??1),Math.max(0,j?.frost??F?.blur??0)/C,Math.max(1,j?.spread??3)/C);let Ge=j?.tint;E("uFaceTint",Ge?.color[0]??0,Ge?.color[1]??0,Ge?.color[2]??0,z(Ge?.alpha??0)),E("uFaceMade",j?.split??0,j?.squircle?1:z(h?.body??0)),E("uFaceAim",j?.kitLight!==void 0?-1:(j?.follow??0)*uo(o).mix),E("uFaceCast",j?.shadow.y??0,j?.shadow.sigma??1,j?.shadow.alpha??0,F?.tab?.px??1)}E("uCssPx",1/C),E("uSize",P,N),E("uRoom",Math.max(0,o.room?.x??0)*m,Math.max(0,o.room?.top??0)*m),E("uUnit",C*m),E("uDevicePx",1/(C*m)),E("uCenter",o.cx/C,o.cy/C),E("uHalf",Math.max(o.hx/C,.5),Math.max(o.hy/C,.5));let jt=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/C);E("uRadius",jt);let sa=F?ft?ft.depth/C:o.band??0:0;E("uBand",sa);let Cn=h=>Math.min(Math.max(h,sa),Math.max(0,(Math.min(o.hx,o.hy)-.5)/C));E("uFieldRadius",Cn(jt));let[mr,pr,br,gr]=o.corners?o.corners.map(h=>Math.max(0,Math.min(h,o.hx-.5,o.hy-.5)/C)):[jt,jt,jt,jt];E("uCorners",mr,pr,br,gr),E("uFieldCorners",Cn(mr),Cn(pr),Cn(br),Cn(gr)),E("uBodyX",o.bodyX/C),E("uDrop",(o.droplet?.x??0)/C,(o.droplet?.r??0)/C,(o.droplet?.k??0)/C);let ia=o.droplets,xr=ia?Math.min(Lr.length,ia.length):0;E("uDropCount",xr);for(let h=0;h<xr;h++)E(Lr[h],ia[h].x/C,ia[h].y/C,ia[h].r/C,ia[h].k/C);let tt=o.blob;E("uBlob",(tt?.x??0)/C,(tt?.y??0)/C,(tt?.hx??0)/C,(tt?.hy??0)/C),E("uBlobShape",(tt?.r??0)/C,(tt?.k??0)/C),E("uBlobNeck",(tt?.neck?.x??0)/C,(tt?.neck?.w??0)/C),E("uBlobFade",tt?.fade?.amount??0,tt?.fade?.reach??.5);let Kt=tt?.material;E("uBlobMat",z(Kt?.frost??0),Math.max(0,Kt?.blur??0)/C,Math.max(.05,Kt?.bendCurve??1.6),.35*Math.max(.05,Kt?.bendDepth??1)),E("uBlobLine",Math.max(0,Kt?.borderWidth??0)/C,z(Kt?.borderAlpha??0),Kt?1:0,z(Kt?.borderShade??1));let go=Kt?.color??o.color;E("uBlobLook",go[0],go[1],go[2],Math.max(0,Kt?.saturation??o.tune?.saturation??1)),E("uBevel",Math.max(o.bevel,2));let Ot=o.tune??{};E("uRim",.55*o.strength*(Ot.rim??1)),E("uCaustic",.08*o.strength*(Ot.caustic??1)),E("uInner",.1*o.strength*(Ot.inner??1)),E("uTopRefl",.3*o.strength*(Ot.reflection??1)),E("uTopBase",.02*o.strength*(Ot.reflection??1)),E("uRimWidth",Math.max(.05,Ot.rimWidth??1)),E("uFresnel",.02*(Ot.fresnel??1));let wr=o.reflection?z(o.reflection.height*Z.reach,Z.reachMin,Math.max(Z.reachMin,Z.reachMax)):0,Bs=Math.max(.01,Z.depth)*Math.max(1,Math.min(o.hx,o.hy,wr||1/0))/C;E("uMirror",z(Z.line)*ct,Z.band*ct,Bs,z(Z.dim)),E("uSoft",Math.max(0,Z.soft)*wr/C);let xo=Math.max(Z.near+Z.mid+Z.far,.001);E("uSeen",Z.near/xo,Z.mid/xo,Z.far/xo,Math.max(0,Z.gain)),E("uBounce",Math.max(0,Z.bounce),z(Z.tint)*Dt),E("uFall",Math.max(.05,Z.fall)),E("uUnder",Math.max(0,Z.under),Math.max(Z.under+.001,Z.underFull)),E("uBendCurve",Math.max(.05,Ot.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,Ot.bendDepth??1)),E("uSaturation",Math.max(0,Ot.saturation??1)),E("uFrostEdge",Math.max(.05,Ot.frostEdge??1)),E("uShadow",o.shadow*o.strength),E("uShadowSoft",o.shadowSoftness),E("uShadowOffset",o.shadowOffset),E("uShadowFlush",o.shadowFlush?1:0),E("uSurface",...o.surface),E("uColor",...o.color),E("uEdgeClear",o.edgeClear),E("uBorder",...o.border??o.color);let wo=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;E("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+wo)/C:0),E("uOutline",...o.outline?.color??o.color,wo?z(o.outline.alpha):0),E("uOutlineWidth",wo/C),E("uBorderAlpha",z(o.borderAlpha??1));let{aim:vr,mix:Ps}=uo(o);E("uLightDir",Math.cos(vr),Math.sin(vr)),E("uLightMix",Ps);let mn=o.glow??Xo(e);E("uGlow",(mn?.x??0)/C,(mn?.y??0)/C,(mn?.r??0)/C,Math.max(0,mn?.amount??0)),E("uGlowHalo",mn?.halo?mn.halo.around==="blob"&&tt?2:1:0,z(mn?.halo?.amount??0)),E("uGlowBlob",z(mn?.blob??1));let ye=st.get(e),Ln=o.lightOf&&o.lightOf!==e?st.get(o.lightOf):void 0;if(ye&&(ye.lent=!!Ln),Ln)ye={...Ln,x:Ln.x+Ln.sx-Ln.bodyX-o.screenX,y:Ln.y+Ln.sy-o.screenY};else if(it.on&&o.pointerLight!==!1){if(!ye){let Ge=Ye(e);ye={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ge&&getComputedStyle(Ge).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},st.set(e,ye)}ye.sx=o.screenX+o.bodyX,ye.sy=o.screenY,ye.hx=o.hx,ye.hy=o.hy,ye.bodyX=o.bodyX,ye.blob=tt?{x:tt.x,y:tt.y,hx:tt.hx,hy:tt.hy}:null;let h=ye.press||fe.id!==-1&&je(e,ye)&&gt(e);h!==ye.press&&(oa=!0,h&&(ye.x=fe.x-o.screenX,ye.y=fe.y-o.screenY,ye.onBlob=La(ye)&&(Math.abs(fe.x-ye.sx)>ye.hx||Math.abs(fe.y-ye.sy)>ye.hy))),ye.press=h}let Pa=ye?$o(ye,o):null;Pa?E("uLight",Pa[0]/C,Pa[1]/C,Pa[2]/C,Pa[3]):E("uLight",0,0,1,0);let Fn=e.button===!0&&Qt.on?Ct.get(e):void 0,$n=Fn?Math.min(ja,Fn.length/ra):0;E("uNearCount",$n),$n&&E("uNearFade",Math.max(.01,Qt.lightFade));for(let h=0;h<$n;h++){let Ge=Ka[h];for(let Ke=0;Ke<Ge.length;Ke++){let ht=h*ra+Ke*4;E(Ge[Ke],Fn[ht],Fn[ht+1],Fn[ht+2],Fn[ht+3])}E(gs[h],Fn[h*ra+ra-2],Fn[h*ra+ra-1])}for(let h of o.shows??[])E("uShows",h.x,h.y,h.w,h.h);if(S&&p.sent.length===Xe.length&&Xe.every((h,Ge)=>h===p.sent[Ge]))return;p.still=!V&&o.face&&o.face.bezel>0&&(o.face.share??1)>=1&&!((F?.tab?.lift??0)>0)&&Cs(p.sent)?p.still+1:0,p.sent=Xe.slice(),p.clear=!1;let Vn=kt(P,N);t.activeTexture(t.TEXTURE0);let no=!!F&&!Se(o,m,$n);D&&V?D.held=b(D.back,V.back.canvas,!0,Ae,no,o.face?g.face:g.clear):t.bindTexture(t.TEXTURE_2D,D?.back.tex??ke.back),D?.back.tex&&(no&&!V&&!D.levels&&(t.generateMipmap(t.TEXTURE_2D),p.still=0),(no||V)&&(D.levels=no)),t.activeTexture(t.TEXTURE1),D&&V?.front&&H?b(D.front,V.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Ue&&D?.front.tex||ke.front),We&&Gt?([We.pic,We.was]=[We.was,We.pic],t.activeTexture(t.TEXTURE5),b(We.next,I.canvas,!0)):We&&(t.activeTexture(We.since?t.TEXTURE5:t.TEXTURE2),b(We.since?We.next:We.pic,I.canvas,!0)),vt?.since&&(hn>=1?pe(vt):X(vt,hn)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,vt?.pic.tex||ke.back);let pn=rn(o,m),yr=pn?Math.ceil(P/pn)+1:0,Mr=pn?Math.ceil(N/pn)+1:0,Er=pn>0&&tn(yr,Mr),De=xa(Y(o,$n>0,Er));if(!De)return hr(t.isContextLost()?void 0:null);wa(De),Va(De);let Tr=Hn.get(e);Tr&&!p.still&&(Tr.colours=0);let dt=p.still>=Ko.after&&De.keptAt?Ls(e,o,m,P,N,$n):void 0,qn=dt?.colours===3;if(De.reads&&!qn&&(t.uniform3f(De.keptAt,0,0,0),De.reads=!1),Er&&!qn){let h=1/(pn*J.w),Ge=1/(pn*J.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ke.front),t.bindFramebuffer(t.FRAMEBUFFER,J.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,yr,Mr),t.uniform4f(De.frostPassAt,1,pn,h,Ge),t.uniform2f(De.origin,0,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,J.tex),t.uniform4f(De.frostPassAt,2,pn,h,Ge),De.frostPassHeld=2}else De.frostPassHeld&&(t.uniform4f(De.frostPassAt,0,1,0,0),De.frostPassHeld=0);dt&&!qn&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,pt),t.bindFramebuffer(t.FRAMEBUFFER,Jo),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,dt.tex,0,dt.colours++),t.viewport(-dt.x,-dt.y,P,N),t.uniform3f(De.keptAt,dt.colours,dt.x,dt.y),t.uniform2f(De.origin,-dt.x,-dt.y),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),De.reads=!0),(qn||De.reads)&&(qn&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,dt.tex)),t.uniform3f(De.keptAt,qn?4:0,dt?.x??0,dt?.y??0),De.reads=qn);let Sr=Ts(o,m,P,N,$n,!!mn?.halo)??{x:0,y:0,w:P,h:N},Rr=o.shows?Ss(o.shows,Sr,m):[Sr];t.uniform2f(De.origin,Vn.x,Vn.y),t.viewport(Vn.x,Vn.y,P,N),t.enable(t.SCISSOR_TEST);for(let h of Rr)t.scissor(Vn.x+h.x,Vn.y+N-h.y-h.h,h.w,h.h),t.drawArrays(t.TRIANGLES,0,3);t.disable(t.SCISSOR_TEST),De.warm=!0,$t.push({v:e,...Vn,w:P,h:N,only:Rr}),e.canvas.settle=Rt,e.drawn?.()},Qo=new WeakSet,po=(...e)=>{try{Fs(...e)}catch(n){Qo.has(e[0])||console.error("[liquid-glass] a glass could not be drawn",n),Qo.add(e[0]);let r=[g.clear.canvas,g.face.canvas,I.canvas,G];for(let s of O.values())for(let i of[s.back,s.front])i&&r.push(i.canvas);for(let s of r)s.width=s.height=0;g.clear=y(),g.face=y(),I=y(),G=document.createElement("canvas"),ne=G.getContext("2d",{willReadFrequently:!0}),O.clear()}},Ba=new Set,Zo=e=>{let n=!1;for(let r of[...Ba])r(e)?n=!0:Ba.delete(r);return n},Qa=!1,Za=0,er=e=>{let n=Za?Math.min((e-Za)/1e3,.03333333333333333):.016666666666666666;Za=e,Qa=Zo(n),Qa?requestAnimationFrame(er):Za=0},tr=()=>{Qa||!Ba.size||(Qa=!0,requestAnimationFrame(er))},kn=0,eo=0,As=e=>{if(kn=0,Ne)return;for(let S of Ie.keys()){let D=S.visible?Qe(En(S)):void 0;D?.ready===void 0&&D&&on(D)&&ea(D)}Ce.clear();let n=eo?Math.min((e-eo)/1e3,1/30):1/60;eo=e;let r=qe.matches,s=ce.active&&!r?1:0,i=ce.mix;ce.mix+=(s-ce.mix)*Math.min(1,n*6),Math.abs(ce.mix-s)<.002&&(ce.mix=s);let l=ce.moved||ce.mix!==i,o=ce.slid;ce.moved=ce.slid=!1;let p=ce.mix!==s;Re=Fe||p,Zo(n)&&(p=Re=!0);let m=Qt.on;if(!m&&Ct.size){for(let S of Ct.keys())S.near=void 0,S.dirty=!0;Ct.clear()}let L=[],P=!1,N=!1,C=Ja;Ja=!1;for(let S of _){if(Ie.size&&lo(S,e)){S.visible&&(N=!0);continue}let D=S.step(n,r),V=bs(S,n,r),H=D||V,Ue=fn(S,n,r),he=ps(S,n,r),Ae=Ue||he;(H||Ae)&&(p=Re=!0);let Dt=m&&S.button===!0;Dt&&S.visible!==fo.has(S)&&(C=!0);let ct=me.delete(S);if(!S.visible)continue;let le=S.repaint===!0;if(S.around==="changed"){let Gt=W.get(S);Gt&&P?N=!0:(S.around=void 0,Gt&&(P=ct=Gt.due=!0))}let et=o&&!l&&Rn(S),We=l||o&&!et;if(et&&Dt&&(C=!0),H||Ae||S.dirty||le||We||ct){let Gt=!(H||Ae||S.dirty||le||We),vt=S.dirty;S.dirty=!1,S.repaint=!1;let hn=!(H||Ae||vt||le);if(Dt?L.push({v:S,refresh:vt,repaint:H||vt||le,kept:Gt,lightOnly:hn}):po(S,vt,H||vt||le,void 0,Gt,hn),Ne)return}}if(m&&(L.length||C)){let S=new Map;for(let H of L)S.set(H.v,H.v.lens(H.refresh));let{changed:D,regrouped:V}=ys(S);for(let H of L)po(H.v,H.refresh,H.repaint||V.has(H.v),S.get(H.v),H.kept,H.lightOnly&&!D.has(H.v)&&!V.has(H.v));for(let H of D)H.visible&&!Ie.has(H)&&!L.some(Ue=>Ue.v===H)&&po(H,!1,V.has(H),S.get(H))}if(Pt(p),oa&&(p=!0),oa=!1,p)for(let S of A)S.busy=!0;if(A.length=0,Fe=p,p)xe();else{kn||(eo=0);let S=!1;for(let[D,V]of W)V.busy&&(V.busy=!1,V.due=!0,V.at=0,D.repaint=!0,S=!0);S&&xe()}(me.size||N)&&xe(),kn||He();let F=Ie.size>0&&at();Ht&&!F&&ot(),Ht=F},xe=()=>{!kn&&!Ne&&(kn=requestAnimationFrame(As))},to=()=>{for(let e of _)e.dirty=!0;xe()},nr=120,wt={at:0,timer:0,boxes:new Set,beside:new Set},ar=()=>{let e=nr-(performance.now()-wt.at);if(e>1){wt.timer=window.setTimeout(ar,e);return}wt.timer=0,wt.boxes.clear();let n=!1;for(let r of wt.beside)_.has(r)&&(r.around="changed",n=!0);wt.beside.clear(),n&&xe()};window.addEventListener("scroll",e=>{let n=e.target instanceof Element?e.target:null;if(!(!n||!W.size)){if(!wt.boxes.has(n)){wt.boxes.add(n);let r;for(let[s,i]of W){if(!s.visible||!i.w||wt.beside.has(s)||n.contains(s.canvas))continue;r??(r=n.getBoundingClientRect());let l=s.canvas.getBoundingClientRect();r.right>l.left-i.reach&&r.left<l.right+i.reach&&r.bottom>l.top-i.reach&&r.top<l.bottom+i.reach&&(wt.beside.add(s),s.around="moving")}}wt.at=e.timeStamp,wt.timer||(wt.timer=window.setTimeout(ar,nr))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(ce.x=e.clientX,ce.y=e.clientY,ce.active=!0,ce.moved=!0,xe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ce.active=!1,ce.moved=!0,xe()}),window.addEventListener("pointerdown",e=>{if(!we.on||e.button!==0||qe.matches||!(e.target instanceof Node)||yo.has(e))return;let n=null,r=null;for(let l of _){let o=Ye(l);if(!(l.pull!==!0||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Yt.get(l)?.by)return;(!r||r.contains(o))&&(n=l,r=o)}}if(!n||!r)return;let s=_o(n);if(!s.moved){let l=getComputedStyle(r).translate;s.own=!l||l==="none"?null:l.split(" ")}let i=Ho(r,s);s.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(r.offsetWidth,r.offsetHeight)},s.driftX=s.driftY=0,n.held=!0,xe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let n of Yt.values())n.by?.id===e.pointerId&&(n.by.nowX=e.clientX,n.by.nowY=e.clientY,xe())},{passive:!0,capture:!0});let or=e=>{for(let[n,r]of Yt)r.by?.id===e.pointerId&&(Wo(n,r),xe())};window.addEventListener("pointerup",or,{passive:!0,capture:!0}),window.addEventListener("pointercancel",or,{passive:!0,capture:!0});let rr=()=>{ce.moved=!0,xe()};window.addEventListener("pointermove",e=>{!it.on||e.pointerId!==fe.id||(fe.x=e.clientX,fe.y=e.clientY,fe.over=e.target,ce.slid=!0,xe())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!it.on||e.button!==0||yo.has(e)||(fe.x=e.clientX,fe.y=e.clientY,fe.over=e.target,fe.id=e.pointerId,rr())},{passive:!0,capture:!0});let sr=e=>{if(e.pointerId===fe.id){fe.id=-1,fe.over=null;for(let n of st.values())n.press=!1;rr()}};window.addEventListener("pointerup",sr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",sr,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||yo.has(e)||!(e.target instanceof Node))return;let n=e.target instanceof Element?e.target.closest(xt):null,r=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,s=null,i=null;for(let o of _){let p=Ye(o);!p||p.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0||!!o.flash?!(o.pressArea??p).contains(e.target):!r||o.choices===!1||!o.visible||!p.contains(r))||(!i||i.contains(p))&&(s=o,i=p)}let l=s&&Fa(s,e.clientX,e.clientY,s.button===!0||s.flash?void 0:r??void 0);l&&(l.by=e.pointerId)},{passive:!0,capture:!0});let ir=e=>{for(let n of dn.values())n.by===e.pointerId&&(n.by=-1,xe())};window.addEventListener("pointerup",ir,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ir,{passive:!0,capture:!0});let lr=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&e.repeat)return;if(!n){for(let p of dn.values())p.key=!1;return xe()}let r=document.activeElement;if(!r)return;let s=r.closest(xt),i=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,l=null,o=null;for(let p of _){let m=Ye(p);if(!(!m||m.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(p.button===!0){if(!r.contains(p.canvas))continue;let L=Fa(p);L&&(L.key=!0)}else i&&p.choices!==!1&&p.visible&&m.contains(i)&&(!o||o.contains(m))&&(l=p,o=m)}if(l&&i){let p=i.getBoundingClientRect(),m=Fa(l,p.left+p.width/2,p.top+p.height/2,i);m&&(m.key=!0)}xe()};window.addEventListener("keydown",lr,!0),window.addEventListener("keyup",lr,!0),window.addEventListener("focusout",()=>{for(let e of dn.values())e.key=!1;xe()},!0);let ur=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&(!it.on||e.repeat))return;let r=document.activeElement;for(let[s,i]of st){let l=n&&!i.free&&!!r&&r.contains(s.canvas);l&&!i.key&&!i.press&&(i.x=i.bodyX,i.y=0),i.key=l}xe()};window.addEventListener("keydown",ur,!0),window.addEventListener("keyup",ur,!0),window.addEventListener("focusout",()=>{for(let e of st.values())e.key=!1;xe()},!0),new MutationObserver(to).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(to).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",to),window.addEventListener("resize",to,{passive:!0});let cr=new WeakSet,fr=()=>{let e=y();return e.canvas.width=e.canvas.height=1,e},bo=fr(),dr=null;Oa=e=>{if(cr.has(e))return!0;let n=t.getParameter(t.ACTIVE_TEXTURE);t.activeTexture(t.TEXTURE7),dr||t.bindTexture(t.TEXTURE_2D,dr=t.createTexture());try{return bo.ctx.drawImage(e,0,0,1,1,0,0,1,1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,bo.canvas),!t.isContextLost()}catch{return bo=fr(),!1}finally{t.activeTexture(n)}};let hr=e=>{if(!Ne){Ne=!0,Oa=null;for(let{v:n}of $t)delete n.canvas.settle;$t.length=0;for(let n of _)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,r]of Yt){let s=Ye(n);n.held=!1,s&&r.moved&&(s.style.translate=""),s&&r.scaled&&(s.style.scale="")}Yt.clear(),tr(),oo=e}};a.addEventListener("webglcontextlost",()=>hr(void 0));for(let e of Is.splice(0))ta(e,!0);return f||ta([]),{prepare:ta,add:e=>{_.add(e),cr.add(e.canvas),Ja=!0,e.parts&&(ta(e.parts),Wa(e)&&Ie.set(e,{since:0})),xe()},remove:e=>{e.canvas.settle&&Rt(),delete e.canvas.shows,_.delete(e),He(),Ie.delete(e)&&ot(),st.delete(e),dn.delete(e),e.button===!0&&(Ja=!0,xe()),Ct.delete(e),fo.delete(e),e.near=void 0;let n=Yt.get(e);if(n){Yt.delete(e),e.held=!1;let i=Ye(e);i&&n.moved&&(i.style.translate=""),i&&n.scaled&&(i.style.scale="")}let r=W.get(e);r&&(W.delete(e),me.delete(e),clearTimeout(r.timer),t.deleteTexture(r.pic.tex),t.deleteTexture(r.was.tex),t.deleteTexture(r.next.tex)),mo(e);let s=w.get(e);s&&(w.delete(e),t.deleteTexture(s.back.tex),t.deleteTexture(s.front.tex))},wake:xe,light:(e,n)=>{e.button===!0||n?.press?Fa(e,void 0,void 0,void 0,n?.on,n?.press===!0&&e.button!==!0,n?.brief):Fa(e,void 0,void 0,n?.on??Ye(e)??void 0,void 0,!1,n?.brief)},lit:e=>(dn.get(e)?.glow.x??0)>.004||(st.get(e)?.glow.x??0)>.004,drive:e=>(Ba.add(e),Ne?tr():xe(),()=>{Ba.delete(e)}),awaits:e=>[...Ie.keys()].some(n=>n.visible&&Ye(n)===e),resolveColor:qa}}var oo,Oa=null,Is=[];function Br(){return typeof window>"u"?null:(oo===void 0&&(oo=zs()),oo)}var Xs=["TopLeft","TopRight","BottomRight","BottomLeft"];function Pr(a,t,u){let f=a.borderRadius;if(f&&!f.includes("%")&&!f.includes(" ")&&!f.includes("/"))return Math.min(parseFloat(f)||0,t/2,u/2);let c=a.borderTopLeftRadius;return!c.includes("%")&&!c.includes(" ")&&c===a.borderTopRightRadius&&c===a.borderBottomRightRadius&&c===a.borderBottomLeftRadius?Math.min(parseFloat(c)||0,t/2,u/2):Xs.map(d=>{let[y="0",x=y]=a[`border${d}Radius`].split(" ");return{x:Math.max(0,Kn(y,t)),y:Math.max(0,Kn(x,u))}})}var Vr=a=>typeof a=="number"?a>0:a.some(t=>t.x>0&&t.y>0),_s=(a,t)=>typeof a=="number"?Math.max(0,a-t):a.map(u=>({x:Math.max(0,u.x-t),y:Math.max(0,u.y-t)})),ma=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function bn(a,t){let u=[],f=0,c=0;for(let d=0;d<a.length;d++){let y=a[d];y==="("?f++:y===")"?f--:y===t&&f===0&&(u.push(a.slice(c,d)),c=d+1)}return u.push(a.slice(c)),u.map(d=>d.trim()).filter(Boolean)}var Kn=(a,t)=>a.endsWith("%")?t*parseFloat(a)/100:parseFloat(a)||0;function ua(a,t){if(!a)return t/2;let u=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(a);return u?t*Number(u[1])/100+(u[2]==="-"?-1:1)*Number(u[3]):/^-?[\d.]/.test(a)?Kn(a,t):a==="left"||a==="top"?0:a==="right"||a==="bottom"?t:t/2}function Lo(a,t,u){let[f,c,d,y]=bn(a," ");return y?[f==="right"?t-ua(c,t):ua(c,t),d==="bottom"?u-ua(y,u):ua(y,u)]:((f==="top"||f==="bottom"||c==="left"||c==="right")&&([f,c]=[c,f]),[ua(f,t),ua(c,u)])}var Dr=new WeakMap,ca=null;function da(a,t=""){let u=a instanceof HTMLCanvasElement;if(u&&Oa)return Oa(a);let f=u?void 0:Dr.get(a);if(f&&f.key===t)return f.ok;let c=!1;try{ca??(ca=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})),ca&&(ca.drawImage(a,0,0,1,1),ca.getImageData(0,0,1,1),c=!0)}catch{ca=null}return u||Dr.set(a,{key:t,ok:c}),c}var So=new WeakMap;function Fo(a,t){if(a.complete)return a.naturalWidth>0;if(!t)return!1;let u=So.get(a);if(!u){let f=u=new Set;So.set(a,f),a.addEventListener("load",()=>{So.delete(a),f.forEach(c=>c())},{once:!0})}return u.add(t),!1}var Hs=a=>{try{let t=new URL(a,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},ro=new Map;function qr(a){let t=ro.get(a);return t||(ro.size>200&&ro.clear(),t=new Image,Hs(a)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=a,ro.set(a,t)),t}function Gr(a,t,u,f,c,d,y){let x=y.objectFit,M=c.w,g=c.h;if(x!=="fill"){let T=Math.min(c.w/u,c.h/f),B=x==="cover"?Math.max(c.w/u,c.h/f):x==="none"?1:x==="scale-down"?Math.min(1,T):T;M=u*B,g=f*B}let[v,b]=Lo(y.objectPosition,c.w-M,c.h-g),k=Vr(d)||M>c.w+.5||g>c.h+.5;k&&(a.save(),a.beginPath(),a.roundRect(c.x,c.y,c.w,c.h,d),a.clip()),a.drawImage(t,c.x+v,c.y+b,M,g),k&&a.restore()}var Or=new WeakMap,Nr=!1;function Ws(a,t,u,f,c,d){if(Nr)return;let y=`${u}|${d}|${Math.round(f.w)}x${Math.round(f.h)}`,x=Or.get(t);if(!x||x.key!==y){let M=t.cloneNode(!0),g=[t,...t.querySelectorAll("*")],v=[M,...M.querySelectorAll("*")];g.forEach((k,T)=>{let B=getComputedStyle(k),O=v[T];O.removeAttribute("class"),O.style.fill=B.fill,O.style.stroke=B.stroke,O.style.animation="none"}),M.setAttribute("xmlns","http://www.w3.org/2000/svg"),M.setAttribute("width",String(f.w)),M.setAttribute("height",String(f.h)),M.style.color=u;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(M))}`,x={key:y,image:b},Or.set(t,x),t.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||Kr.add(b)}Fo(x.image,c)&&(da(x.image)?a.drawImage(x.image,f.x,f.y,f.w,f.h):Nr=!0)}function Ur(a,t){let u=[];for(let f of a){let c=bn(f," "),d=[];for(;c.length&&/^-?[\d.]+(%|px)$/.test(c[c.length-1]);)d.unshift(c.pop());if(!c.length)continue;let y=c.join(" ").replace(/currentcolor/gi,t);d.length||u.push({color:y,at:null,px:!1});for(let x of d)u.push({color:y,at:parseFloat(x),px:x.endsWith("px")})}return u.length>1?u:null}function Yr(a,t){let u=/^url\((['"]?)(.*)\1\)$/.exec(a);if(u)return{kind:"url",src:u[2]};let f=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(a);if(!f)return null;let c=!!f[1],d=bn(f[3],","),y=d[0]??"",x=y.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),M=x===""&&y!=="";if(f[2]==="linear"){let B=Math.PI,O="",ee=M;if(/^to\s/.test(x)){let ae=/top/.test(x)?"t":/bottom/.test(x)?"b":"",Q=/left/.test(x)?"l":/right/.test(x)?"r":"";ae&&Q?O=ae+Q:B={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[ae||Q]??Math.PI,ee=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(x)){let ae=parseFloat(x);B=x.endsWith("turn")?ae*Math.PI*2:x.endsWith("grad")?ae*Math.PI/200:x.endsWith("rad")?ae:ae*Math.PI/180,ee=!0}let te=Ur(ee?d.slice(1):d,t);return te&&{kind:"linear",repeating:c,stops:te,angle:B,corner:O}}let g=M||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(x),[v="",b="center"]=g?x.split(/\s*\bat\s+/):[],k=v.match(/-?[\d.]+(px|%)/g)??[],T=Ur(g?d.slice(1):d,t);return T&&{kind:"radial",repeating:c,stops:T,circle:/circle/.test(v)||k.length===1,extent:/(closest|farthest)-(side|corner)/.exec(v)?.[0]??"farthest-corner",size:k,at:b}}var so=new Map;function $s(a){let t=a.backgroundImage,u=/currentcolor/i.test(t)?`${t}|${a.color}`:t,f=so.get(u);return f||(so.size>300&&so.clear(),f=bn(t,",").map(c=>Yr(c,a.color)),so.set(u,f)),f}function zr(a){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(a);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let u=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(a);return u?`${u[1]} / 0)`:a}function Ir(a,t,u,f=1){let c=a.map(v=>v.at===null?null:v.px?v.at/Math.max(t,1e-6):v.at/100);c[0]===null&&(c[0]=0),c[c.length-1]===null&&(c[c.length-1]=1);for(let v=1;v<c.length;v++){if(c[v]===null){let b=v;for(;c[b]===null;)b++;let k=c[v-1],T=Math.max(c[b],k);for(let B=v;B<b;B++)c[B]=k+(T-k)*(B-v+1)/(b-v+1)}c[v]=Math.max(c[v],c[v-1])}let d=[];a.forEach((v,b)=>{let k=c[b],T=a[b-1],B=a[b+1],O=!ma(v.color),ee=O&&!!T&&ma(T.color),te=O&&!!B&&ma(B.color);ee&&d.push([k,zr(T.color)]),te&&d.push([k,zr(B.color)]),!ee&&!te&&d.push([k,v.color])});let y=d[0][0],x=d[d.length-1][0],M=x-y;if(u&&M>1e-4){let v=Math.floor(-y/M),b=Math.ceil((f-y)/M)-v;if(b>200)return null;let k=d;d=[];for(let T=v;T<v+b;T++)for(let[B,O]of k)d.push([B+T*M,O]);y+=v*M,x=y+b*M}let g=Math.max(x-y,.02/Math.max(t,1e-6));return{from:y,to:y+g,stops:d.map(([v,b])=>[Math.min(1,Math.max(0,(v-y)/g)),b])}}var Xr=(a,t)=>{for(let[u,f]of t)gn(u),gn(f),a.addColorStop(u,f)};function jr(a,t,u,f){if(t.kind==="linear"){let B=t.angle;if(t.corner){let w=Math.atan2(f,u);B={tr:w,br:Math.PI-w,bl:Math.PI+w,tl:-w}[t.corner]??w}let O=Math.sin(B),ee=Math.cos(B),te=Math.abs(u*O)+Math.abs(f*ee),ae=Ir(t.stops,te,t.repeating);if(!ae)return;let Q=w=>u/2+O*te*(w-.5),se=w=>f/2-ee*te*(w-.5),Se=a.createLinearGradient(Q(ae.from),se(ae.from),Q(ae.to),se(ae.to));Xr(Se,ae.stops),a.fillStyle=Se,a.fillRect(0,0,u,f);return}let[c,d]=Lo(t.at,u,f),y=[Math.abs(c),Math.abs(u-c)],x=[Math.abs(d),Math.abs(f-d)],M=t.extent.startsWith("closest")?Math.min:Math.max,g=M(...y),v=M(...x);if(t.size.length?(g=Kn(t.size[0],u),v=t.size[1]?Kn(t.size[1],f):g):t.circle?g=v=t.extent.endsWith("corner")?Math.hypot(g,v):M(g,v):t.extent.endsWith("corner")&&(g*=Math.SQRT2,v*=Math.SQRT2),g<.01||v<.01)return;let b=Ir(t.stops,g,t.repeating,Math.hypot(Math.max(...y)/g,Math.max(...x)/v));if(!b)return;let k=Math.max(0,g*b.from),T=a.createRadialGradient(0,0,k,0,0,Math.max(g*b.to,k+.001));Xr(T,b.stops),a.save(),a.translate(c,d),a.scale(1,v/g),a.fillStyle=T,a.fillRect(-c,-d*g/v,u,f*g/v),a.restore()}function Vs(a,t,u,f,c){let d=$s(t),y=bn(t.backgroundSize,","),x=bn(t.backgroundPosition,","),M=bn(t.backgroundRepeat,",");for(let g=d.length-1;g>=0;g--){let v=d[g];if(!v)continue;let b=null,k=u.w,T=u.h;if(v.kind==="url"){if(b=qr(v.src),!Fo(b,c)||!da(b))continue;k=b.naturalWidth,T=b.naturalHeight}let B=y[g%y.length]??"auto";if(B==="cover"||B==="contain"){let de=(B==="cover"?Math.max:Math.min)(u.w/k,u.h/T);k*=de,T*=de}else{let[de="auto",$="auto"]=bn(B," "),G=k/T;de!=="auto"&&(k=Kn(de,u.w)),$!=="auto"&&(T=Kn($,u.h)),b&&de!=="auto"&&$==="auto"&&(T=k/G),b&&de==="auto"&&$!=="auto"&&(k=T*G)}if(!(k>=.5&&T>=.5))continue;let[O,ee]=Lo(x[g%x.length]??"0% 0%",u.w-k,u.h-T),te=M[g%M.length]??"repeat",[ae,Q=ae]=te.split(" "),se=te!=="repeat-y"&&ae!=="no-repeat",Se=te!=="repeat-x"&&Q!=="no-repeat",w=u.x+O,I=u.y+ee,A=se?Math.floor((f.x-w)/k):0,W=se?Math.floor((f.x+f.w-w-.01)/k):0,K=Se?Math.floor((f.y-I)/T):0,me=Se?Math.floor((f.y+f.h-I-.01)/T):0;if(!((W-A+1)*(me-K+1)>400))try{for(let de=K;de<=me;de++)for(let $=A;$<=W;$++)a.save(),a.translate(w+$*k,I+de*T),b?a.drawImage(b,0,0,k,T):jr(a,v,k,T),a.restore()}catch{a.restore()}}}var ha,Co=a=>{a.restore(),ha=void 0};function qs(a,t,u,f,c,d,y,x){let M=t.textContent??"",g=M.replace(/\s+/g," ").trim();if(!g)return;x.selectNodeContents(t);let v=[...x.getClientRects()].filter(se=>se.width>.5);if(!v.some(y))return;let b=u.textTransform;b==="uppercase"?g=g.toLocaleUpperCase(d):b==="lowercase"?g=g.toLocaleLowerCase(d):b==="capitalize"&&(g=g.replace(/(^|\s)(\S)/g,(se,Se,w)=>Se+w.toUpperCase()));let k=u.direction==="rtl";a.direction=k?"rtl":"ltr",a.textAlign="left",a.fillStyle=u.color,a.textBaseline="alphabetic";let T=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,B=u.letterSpacing;if(ha?.font!==T||ha.spacing!==B){a.font=T,"letterSpacing"in a&&(a.letterSpacing=B==="normal"?"0px":B);let se=a.measureText("Hg\xC4\xB0\xC5\x9F");ha={font:T,spacing:B,ascent:se.fontBoundingBoxAscent,descent:se.fontBoundingBoxDescent,space:a.measureText(" ").width}}let{ascent:O,descent:ee,space:te}=ha,ae=g.split(" "),Q=0;return v.forEach((se,Se)=>{let w="";if(Se===v.length-1)w=ae.slice(Q).join(" ");else for(;Q<ae.length;){let W=w?`${w} ${ae[Q]}`:ae[Q];if(w&&a.measureText(W).width>se.width+1)break;w=W,Q++}if(!w||!y(se))return;let I=Se===0&&!k&&/^\s/.test(M)&&se.width-a.measureText(w).width>te*.5?te:0,A=se.top-c+(se.height-(O+ee))/2+O;a.fillText(w,se.left-f+I,A)}),v}var Zt;function Ys(a,t,u,f){let c=a.getTransform(),d=c.a,y=c.d,x=Math.max(0,Math.floor(t.x*d+c.e)),M=Math.max(0,Math.floor(t.y*y+c.f)),g=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*d+c.e))-x,v=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*y+c.f))-M;if(g<1||v<1)return;let b=Math.ceil(f*d*3);Zt??(Zt=document.createElement("canvas")),Zt.width=g+2*b,Zt.height=v+2*b;let k=Zt.getContext("2d");k&&(k.imageSmoothingEnabled=!1,k.drawImage(a.canvas,x,M,g,v,b,b,g,v),k.drawImage(Zt,b,b,1,v,0,b,b,v),k.drawImage(Zt,b+g-1,b,1,v,b+g,b,b,v),k.drawImage(Zt,0,b,g+2*b,1,0,0,g+2*b,b),k.drawImage(Zt,0,b+v-1,g+2*b,1,0,b+v,g+2*b,b),a.save(),a.beginPath(),a.roundRect(t.x,t.y,t.w,t.h,u),a.clip(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.clearRect(x,M,g,v),a.filter=`blur(${f*d}px)`,a.drawImage(Zt,x-b,M-b),a.restore())}function js(a,t){let u=a.maskImage||a.webkitMaskImage;if(!u||u==="none"||!u.includes("gradient(")||bn(u,",").length!==1)return null;let f=a.maskSize||"auto",c=a.maskPosition||"0% 0%";if(f!=="auto"&&f!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(c))return null;let y=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(u)?t.w:t.h,x=u.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(g,v,b,k)=>`${y*Number(v)/100+(b==="-"?-1:1)*Number(k)}px`);if(x.includes("calc("))return null;let M=Yr(x,a.color);return M&&M.kind!=="url"?M:null}var Ro=[],Ua=0;function Ks(a,t,u,f){let c=a.getTransform(),d=Math.max(0,Math.floor(t.x*c.a+c.e)),y=Math.max(0,Math.floor(t.y*c.d+c.f)),x=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*c.a+c.e))-d,M=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*c.d+c.f))-y;if(x<1||M<1)return;let g=Ro[Ua]??(Ro[Ua]=[document.createElement("canvas"),document.createElement("canvas")]),v=g.map(T=>(T.width=x,T.height=M,T.getContext("2d"))),[b,k]=v;if(!b||!k)return void f();b.drawImage(a.canvas,d,y,x,M,0,0,x,M),a.save(),a.beginPath(),a.rect(t.x,t.y,t.w,t.h),a.clip(),Ua++;try{f()}finally{Ua--,Co(a)}k.drawImage(a.canvas,d,y,x,M,0,0,x,M);try{for(let[T,B]of[[b,"destination-out"],[k,"destination-in"]])T.globalCompositeOperation=B,T.setTransform(c.a,0,0,c.d,c.e-d+t.x*c.a,c.f-y+t.y*c.d),jr(T,u,t.w,t.h),T.setTransform(1,0,0,1,0,0),T.globalCompositeOperation="source-over"}catch{return}a.save(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.filter="none",a.clearRect(d,y,x,M),a.drawImage(g[0],d,y),a.globalCompositeOperation="lighter",a.drawImage(g[1],d,y),a.restore()}var en,pa=0,Ao=!1,gn=a=>{en&&(en[pa]!==a&&(en[pa]=a,Ao=!1),pa++)},Kr=new WeakSet,_r=a=>typeof a!="object"||a===null||Kr.has(a)?a:Array.isArray(a)?JSON.stringify(a):a instanceof CanvasGradient?"gradient":a.shows??NaN,io,Hr;function Js(){let a={};for(let[t,{value:u,get:f,set:c}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof u=="function"?a[t]=(...d)=>{gn(t);for(let y of d)gn(_r(y));return u.apply(io,d)}:f&&Object.defineProperty(a,t,{get:()=>f.call(io),set:d=>{gn(t),gn(_r(d)),c?.call(io,d)}});return a}function Jr(a,t){return en&&(en.length=0),io=a,en=t,pa=0,Ao=!0,gn(document.documentElement.lang),document.fonts?.forEach(u=>{gn(u),gn(u.status)}),Hr??(Hr=Js())}function Qr(){let a=Ao&&en?.length===pa;return en&&(en.length=pa),en=void 0,a}function Qs(a,t,u){let f=t!=="static",c=(f||u)&&a.zIndex!=="auto"&&parseInt(a.zIndex,10)||0;return c?[c<0?0:3,c]:[f||a.opacity!=="1"||a.transform!=="none"||a.filter!=="none"||a.isolation==="isolate"||(a.backdropFilter||"none")!=="none"?2:1,0]}function Zs(a,t){if(!a||a==="none")return null;let u=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(a);if(u){let O=new Path2D;return O.addPath(new Path2D(u[1]),new DOMMatrix().translate(t.x,t.y)),O}let f=/^inset\((.*)\)$/s.exec(a);if(!f)return null;let[c,d=""]=f[1].split(/\s+round\s+/),y=(O,ee)=>O.endsWith("%")?parseFloat(O)/100*ee:parseFloat(O)||0,x=c.trim().split(/\s+/),M=y(x[0],t.h),g=y(x[1]??x[0],t.w),v=y(x[2]??x[0],t.h),b=y(x[3]??x[1]??x[0],t.w),k=Math.max(0,t.w-b-g),T=Math.max(0,t.h-M-v),B=new Path2D;return B.roundRect(t.x+b,t.y+M,k,T,Math.min(d?y(d.trim().split(/\s+/)[0],Math.min(k,T)):0,k/2,T/2)),B}var ei=["Top","Right","Bottom","Left"],fa=(a,t)=>[2*a[0]-t[0],2*a[1]-t[1]],Wr=a=>a.width<=0||a.height<=0||a.width<=1&&a.height<=1,ko;function ti(a){if(ko?.of===a)return ko.is;let t;try{t=Intl.getCanonicalLocales(a)[0]}catch{}return ko={of:a,is:t},t}var $r=4;function Zr(a,t,u){let{origin:f,region:c,pinnedIn:d,skip:y,onStale:x,cacheKey:M=document.documentElement.className,found:g,seen:v}=u,b=f.left,k=f.top,T=[],B=w=>!c||w.right>c.left&&w.left<c.right&&w.bottom>c.top&&w.top<c.bottom,O=ti(document.documentElement.lang),ee=document.createRange();ha=void 0;let te=w=>{let I=v?.get(w);if(I)return I.rect;let A=w.getBoundingClientRect();return v?.set(w,{rect:A}),A},ae=w=>{let I=v?.get(w);return I?I.style??(I.style=getComputedStyle(w)):getComputedStyle(w)},Q=(w,I,A=!1,W=ae(w),K="",me)=>{if(y?.(w))return;let de=W.display;if(de==="none"||W.visibility==="hidden")return;let $=I*Number(W.opacity);if($<.01)return;if(K==="fixed"||K==="sticky"){T.push({element:w,opacity:I}),g?.pinned.push(w);return}let G=()=>{let q=[];if(W.contentVisibility==="hidden")return;let $e=w instanceof HTMLDetailsElement&&!w.open?w.querySelector(":scope > summary"):void 0;for(let pe of w.childNodes){if($e!==void 0&&pe!==$e)continue;if(!(pe instanceof Element)){pe.nodeType===Node.TEXT_NODE&&/\S/.test(pe.nodeValue??"")&&q.push({node:pe,childStyle:null,position:"",layer:1,z:0});continue}let X=te(pe),oe=Wr(X)||!B(X),re=X.width>0||X.height>0;if(oe&&re&&!g)continue;let Re=ae(pe),Fe=Re.position;oe&&Fe!=="fixed"&&Fe!=="sticky"&&(re||Re.display!=="contents")||q.push({node:pe,childStyle:Re,position:Fe,rect:X,layer:1,z:0})}if(q.length>1){let pe=/flex|grid/.test(de);for(let X of q)X.childStyle&&([X.layer,X.z]=Qs(X.childStyle,X.position,pe));q.sort((X,oe)=>X.layer-oe.layer||X.z-oe.z)}for(let{node:pe,childStyle:X,position:oe,rect:re}of q)if(X)Q(pe,$,!1,X,oe,re);else{a.globalAlpha=$;let Re=qs(a,pe,W,b,k,O,B,ee),Fe=g?.within;Fe&&!g.text&&Re&&ma(W.color)&&(g.text=Re.some(ke=>Math.min(ke.right,Fe.right)-Math.max(ke.left,Fe.left)>$r&&Math.min(ke.bottom,Fe.bottom)-Math.max(ke.top,Fe.top)>$r))}};if(de==="contents"){G();return}let ne=me??te(w);if(Wr(ne)||!B(ne))return;let lt=W.backgroundImage;if(g){if(A)g.touched=!0;else if(!g.loose){let q=w.style;g.loose=W.animationName!=="none"||lt!=="none"&&W.backgroundAttachment.includes("fixed")||!!q&&!!(q.transform||q.translate||q.rotate||q.scale)}}let Le={x:ne.left-b,y:ne.top-k,w:ne.width,h:ne.height},ve=Zs(W.clipPath,Le);ve&&(a.save(),a.clip(ve));try{let q=js(W,Le);q?Ks(a,Le,q,()=>Se(w,W,lt,ne,Le,$,G,de==="inline")):Se(w,W,lt,ne,Le,$,G,de==="inline")}finally{ve&&Co(a)}},se=(w,I,A,W)=>{let K=w.backgroundColor,me=ma(K),de=I!=="none",$=(me||de)&&w.backgroundClip!=="text";if($&&me&&(a.beginPath(),a.roundRect(A.x,A.y,A.w,A.h,W()),a.fillStyle=K,a.fill()),$&&de){let G={...A};c&&(G.x=Math.max(A.x,c.left-b),G.y=Math.max(A.y,c.top-k),G.w=Math.min(A.x+A.w,c.right-b)-G.x,G.h=Math.min(A.y+A.h,c.bottom-k)-G.y);let ne=w.backgroundAttachment.includes("fixed")?{x:-b,y:-k,w:innerWidth,h:innerHeight}:A;a.save(),a.beginPath(),a.roundRect(A.x,A.y,A.w,A.h,W()),a.clip(),Vs(a,w,ne,G,x),a.restore()}if(w.borderWidth!=="0px"){let G=ei.map(X=>({width:parseFloat(w[`border${X}Width`])||0,line:w[`border${X}Style`],color:w[`border${X}Color`]})),[ne,lt,Le,ve]=G.map(X=>X.width),q=G.every(X=>X.width===ne&&X.line===G[0].line&&X.color===G[0].color),$e=[[A.x,A.y],[A.x+A.w,A.y],[A.x+A.w,A.y+A.h],[A.x,A.y+A.h]],pe=[[A.x+ve,A.y+ne],[A.x+A.w-lt,A.y+ne],[A.x+A.w-lt,A.y+A.h-Le],[A.x+ve,A.y+A.h-Le]];G.forEach(({width:X,line:oe,color:re},Re)=>{if(!(!(X>0)||oe==="none"||!ma(re)||q&&Re>0)){if(a.save(),a.beginPath(),q)a.roundRect(A.x+X/2,A.y+X/2,A.w-X,A.h-X,_s(W(),X/2));else{let[Fe,ke,pt,yt]=[$e[Re],$e[(Re+1)%4],pe[(Re+1)%4],pe[Re]];Vr(W())&&(a.roundRect(A.x,A.y,A.w,A.h,W()),a.clip(),a.beginPath());for(let[J,tn]of[fa(Fe,yt),fa(ke,pt),fa(pt,ke),fa(yt,Fe)])a.lineTo(J,tn);a.clip(),a.beginPath();let zt=[(Fe[0]+yt[0])/2,(Fe[1]+yt[1])/2],R=[(ke[0]+pt[0])/2,(ke[1]+pt[1])/2];a.moveTo(...fa(zt,R)),a.lineTo(...fa(R,zt))}a.lineWidth=X,a.strokeStyle=re,a.setLineDash(oe==="dashed"?[4,3]:[]),a.stroke(),a.restore()}})}},Se=(w,I,A,W,K,me,de,$)=>{let G,ne=()=>G??(G=Pr(I,W.width,W.height)),lt=/blur\(([\d.]+)px\)/.exec(I.backdropFilter);lt&&Ys(a,K,ne(),Number(lt[1])),a.globalAlpha=me;let Le=$?w.getClientRects():void 0;if(Le&&Le.length>1){let q=(I.boxDecorationBreak||I.getPropertyValue("-webkit-box-decoration-break"))==="clone",$e=I.direction==="rtl",pe=0;for(let oe of Le)pe+=oe.width;let X=0;for(let oe of Le){let re={x:oe.left-b,y:oe.top-k,w:oe.width,h:oe.height};a.save(),a.beginPath(),a.rect(re.x,re.y,re.w,re.h),a.clip(),q||(re.x-=$e?pe-X-oe.width:X,re.w=pe),X+=oe.width;let Re;se(I,A,re,()=>Re??(Re=Pr(I,re.w,re.h))),a.restore()}}else se(I,A,K,ne);if(w instanceof SVGSVGElement){Ws(a,w,I.color,K,x,M);return}if(w instanceof HTMLCanvasElement){w.settle?.(),w.width&&w.height&&da(w)&&a.drawImage(w,K.x,K.y,K.w,K.h);return}if(w instanceof HTMLImageElement){let q=w.currentSrc||w.src;if(!q)return;let $e=w.complete&&w.naturalWidth&&da(w,q)?w:qr(q);Fo($e,x)&&da($e,q)&&Gr(a,$e,$e.naturalWidth,$e.naturalHeight,K,ne(),I);return}if(w instanceof HTMLVideoElement){w.readyState>=2&&w.videoWidth&&da(w,w.currentSrc)&&Gr(a,w,w.videoWidth,w.videoHeight,K,ne(),I);return}if(!w.firstChild)return;let ve=w!==t&&I.overflow!=="visible"&&w!==document.body&&w!==document.documentElement;ve&&(a.save(),a.beginPath(),a.roundRect(K.x,K.y,K.w,K.h,ne()),a.clip()),de(),ve&&Co(a)};Q(t,1);for(let w=0;w<T.length;w++){if(d){let I=te(T[w].element);if(!(I.right>d.left&&I.left<d.right&&I.bottom>d.top&&I.top<d.bottom))continue}Q(T[w].element,T[w].opacity,!0)}a.globalAlpha=1}var za={frosted:.29,clear:.55,hold:.35,fade:.5},Bo={dim:.35,busy:.25,frost:3},es={text:1.5,light:.5},Po={reading:.03,dim:.06,frost:1},ba=16,ts=384,Ia=(a,t,u)=>{let f=Math.min(1,Math.max(0,(u-a)/(t-a)));return f*f*(3-2*f)},ns=a=>Ia(.1,.4,a.detail),mt;function as(a,t,u,f){mt===void 0&&(mt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));let c=Math.max(2,Math.min(ts,Math.round(t.w/u))),d=Math.max(2,Math.min(ts,Math.round(t.h/u)));if(!mt)return null;(mt.canvas.width<c||mt.canvas.height<d)&&(mt.canvas.width=Math.max(mt.canvas.width,c),mt.canvas.height=Math.max(mt.canvas.height,d)),mt.fillStyle=f,mt.fillRect(0,0,c,d),mt.drawImage(a,t.x,t.y,t.w,t.h,0,0,c,d);let y;try{y=mt.getImageData(0,0,c,d).data}catch{return mt=void 0,null}let x=(O,ee)=>{let te=(Math.min(d-1,ee)*c+Math.min(c-1,O))*4;return(.2126*y[te]+.7152*y[te+1]+.0722*y[te+2])/255},M=0,g=0,v=0,b=0;for(let O=0;O<ba;O++)for(let ee=0;ee<ba;ee++){let te=Math.abs(Math.sin(ee*12.9898+O*78.233)*43758.5453)%1,ae=Math.abs(Math.sin(ee*39.3468+O*11.135)*43758.5453)%1,Q=Math.floor((ee+te)/ba*c),se=Math.floor((O+ae)/ba*d),Se=x(Q,se);b+=Math.abs((x(Q+1,se)+x(Q+2,se))/2-Se)+Math.abs((x(Q,se+1)+x(Q,se+2))/2-Se),M+=Se,g+=Se*Se,v+=Se>=.6?1:0}let k=ba*ba,T=Math.min(2,Math.max(1,1/u)),B=M/k;return{luma:B,contrast:Math.min(1,2*Math.sqrt(Math.max(0,g/k-B*B))),bright:v/k,detail:Math.min(1,2*b*T/k)}}var Do=a=>{let t=ns(a);return{dim:Bo.dim*Ia(.3,.75,Math.max(a.luma,2*a.bright))+Bo.busy*t*Ia(.03,.2,a.bright),frost:Bo.frost*t}},Go=(a,t)=>t==="light"?a.luma<.6||a.contrast>.32?"dark":"light":a.luma>.7&&a.contrast<.22?"light":"dark";function os(a,t){let u=null,f=null,c=t?"dark":"light",d=t?1:0,y=0,x=M=>{if(!u)return!0;if(!a)return Object.keys(M).some(b=>Math.abs(M[b]-u[b])>Po.reading);let[g,v]=[Do(u),Do(M)];return Go(M,c)!==Go(u,c)||Math.abs(v.dim-g.dim)>=Po.dim||Math.abs(v.frost-g.frost)>=Po.frost};return{read:M=>x(M)?(u=M,!0):!1,step:(M,g)=>{if(!u)return!1;let v=!f,b=!1;if(!f||g)f=u;else if(f!==u){let k=1-Math.exp(-Math.min(M,.1)/(a?za.clear:za.frosted)),T={...f};for(let B of Object.keys(T))T[B]+=(u[B]-T[B])*k;b=Object.keys(T).some(B=>Math.abs(T[B]-u[B])>.004),f=b?T:u}if(a){let k=Go(u,c);y=k===c?0:y+M,k!==c&&(v||g||y>=za.hold)&&(c=k,y=0);let T=c==="dark"?1:0;d=v||g?T:d<T?Math.min(T,d+M/za.fade):Math.max(T,d-M/za.fade),b||(b=d!==T||y>0)}return b},tone:()=>a&&u?c:null,apply:(M,g=null)=>{if(!f)return;let v=ns(f);if(a){let T=Do(f);M.frost=Math.max(M.frost??0,Math.round(T.frost/1.5)*1.5);let B=g?g==="light"?1:0:d;M.dim=T.dim*B*B*(3-2*B);return}let b=Math.round(v*12)/64;M.lift=M.lift*(1-b)+((g?g==="light":t)?0:b),M.gain*=1-b,M.curve*=1-b,M.saturation*=1-b;let k=f.luma*(1-v)*(1-Ia(.1,.4,f.contrast));M.shadow={...M.shadow,alpha:Math.min(1,M.shadow.alpha*(1+es.text*v)*(1-es.light*Ia(.6,.95,k)))}}}}var xn={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},Xa={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function No(a,t){if(t<.45)return null;let u=.2126*a[0]+.7152*a[1]+.0722*a[2];return u<.52?"light":u>.78?"dark":null}function rs(a,t=1){let{shine:u,sheen:f,hairline:c,hairlineCap:d}=a?xn.dark:xn.light;return{shine:u,sheen:f,hairline:c,hairlineCap:d,body:t}}var Oo={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function ss(a,t,u,f,c=!1,d=.5){let y=f?xn.dark:xn.light,x=Math.max(1,Math.min(t,u)),M=z((x-64)/96),{control:g,panel:v,floating:b,floatingDark:k}=xn.shadow,T=a==="hybrid",B=a==="clear",O=a==="frosted"?z(d)-.5:0,ee=1-(f?.3:.5)*O;return{...O?{...y,lift:f?y.lift:z(y.lift*(1+.5*O)),gain:y.gain*ee,curve:y.curve*ee,saturation:y.saturation*(1-.4*O)}:y,...O?{frost:xn.frost*(1+.8*O)}:void 0,...B?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:Xa.split}:void 0,...T&&f?Oo.dark:void 0,shine:y.shine*(T?Oo.shine:1),...B?f?Xa.dark:Xa.light:void 0,dark:f,follow:T&&!f?Oo.follow:void 0,...T&&f?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,x*(B?Xa.bezel:.25)),pull:Math.min(B?Xa.pull:1,120/x),shadow:c?f?k:b:{y:Je(g.y,v.y,M),sigma:Je(g.sigma,v.sigma,M),alpha:Je(g.alpha,v.alpha,M)}}}var is=1.07,ni=1.035,ai=.075,oi=5,_a={tint:.78,blur:3,in:14,out:7,after:500},ri=200,Uo={after:120,apart:50},ls=0,si=0;function ii(a,t){let u=()=>{let f=Math.max(ls,si+Uo.after)-performance.now();if(f>0)return a(window.setTimeout(u,f));ls=performance.now()+Uo.apart,a(0),t()};a(window.setTimeout(u,Uo.after))}var li=`
${Fr}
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
`,us=!1;function ms(){if(us)return;us=!0;let a=document.createElement("style");a.id="liquid-glass-engine-styles",a.textContent=li,document.head.appendChild(a)}function ui(a){let t=a.closest(".scr");if(t&&t.classList.contains("off"))return!0;let u=a.closest(".float-top, .dock");if(u&&u.classList.contains("off"))return!0;let f=a.closest(".modal-overlay");if(f&&!f.classList.contains("show"))return!0;let c=getComputedStyle(a);return c.display==="none"||c.visibility==="hidden"}var ga=new Map,An={button:{material:"clear",surface:"liquid",tint:0,blur:0,swell:!0,pull:!0,optics:{refraction:1.05,dispersion:.14,clearBlur:.25,clearBlurEdge:2,dark:{tint:.08}}},"button-tinted":{material:"tinted",surface:"liquid",swell:!0,pull:!0},dock:{material:"clear",surface:"clear",floating:!0,swell:!1,pull:!1,flash:.4,look:{adaptive:!1}},bar:{material:"clear",surface:"frosted",floating:!0,swell:!1,pull:!1,look:{amount:.35,adaptive:!1}},panel:{material:"clear",surface:"frosted",darkSurface:"frosted",floating:!0,swell:!1,pull:!1,look:{amount:.48,adaptive:!1}}};function ci(a){let t=a.dataset.glass;return t&&An[t]?An[t]:a.matches(".pill.pri, .pill.danger, .nb, .snd-btn")?An["button-tinted"]:a.matches(".pill, .icon-btn, .cg-add-btn, .set-close, .action-btn")?An.button:a.matches(".dock, .brand-pill, .my-chip, .home-kicker, .chat-title-pill, .wb-bar")?An.dock:a.matches(".inp-row, .reply-bar")?An.bar:An.panel}function zo(a,t){if(ga.has(a))return ga.get(a);let u=Br();if(!u)return null;ms();let f=t??ci(a),d=(f.material??"clear")==="clear",y=f.surface,x=d&&y&&y!=="liquid"?y:null,M=x?f.darkSurface??x:null,g=x==="frosted"||x==="clear"||x==="hybrid"?f.look:void 0,v=g?.amount??.5,b=g?.color??"",k=!!g?.adaptive,T=!!g,B=f.tint,O=f.blur,ee=B??.6,te=O??0,ae=!x&&B===void 0&&O===void 0&&f.optics?.dark?.tint===void 0,Q=f.swell??!1,se=f.pull??!1,Se=f.flash??0,w=f.live??!1,I=f.floating??!1,A=f.optics,W=f.backdrop,K=f.except;a.setAttribute("data-glass-host","");let me=document.createElement("canvas");me.setAttribute("aria-hidden","true"),me.dataset.glassCanvas="",me.style.cssText="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",a.insertBefore(me,a.firstChild);let de=me.getContext("2d");if(!de)return me.remove(),null;let $=0,G=0,ne=null,lt=null,Le=[1,1,1],ve=[[1,1,1],[1,1,1]],q=null,$e=1,pe=null,X=!1,oe,re=1,Re=!1,Fe=!1,ke=!1,pt=!1,yt=!1,zt=!1,R={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},J={x:0,v:0},tn={x:0,v:0},ue={x:0,v:0},Jn={x:1,v:0},Bn="",nn="",Pn=()=>1+2*oi/Math.max($,1),It=0,nt=null,Mt=0,Dn=U=>{U||nt===null?(clearTimeout(Mt),Mt=0,nt===null&&(It=U?1:0),nt!==(U?1:0)&&(U||nt!==null)&&(Y.dirty=!0),nt=U?1:0,U&&u.wake()):nt&&!Mt&&(Mt=window.setTimeout(()=>{Mt=0,nt=0,u.wake()},_a.after))},Lt=null,an="",Gn=0,on=0,Qn=null,Ft="",wn=!1,xa=U=>{clearTimeout(on);let be=performance.now(),Me=Gn+ri-be;if(Me>0){on=window.setTimeout(()=>xa(U),Me);return}Gn=be;let Oe=`${R.changes}|${U.x}|${U.y}|${$}|${G}|${U.a}|${U.d}|${R.fill}`;Lt&&Oe!==Ft&&(Ft=Oe,Qn=as(R.canvas,{x:U.x,y:U.y,w:$*U.a,h:G*U.d},U.a,R.fill)),!(!Qn||!Lt?.read(Qn))&&(wn=!0,Y.dirty=!0,u.wake())},wa=()=>{let U=oe&&No(oe.color,oe.alpha),be=U?U==="light"?"dark":"light":Lt?.tone()??(X?"dark":"light");a.dataset.glassTone!==be&&(a.dataset.glassTone=be)},rn=()=>{let U=zt&&a.isConnected&&!ui(a);Y.visible!==U&&(Y.visible=U,U&&(R.stale=!0,Y.dirty=!0,u.wake()))},Y={canvas:me,ctx:de,dirty:!0,visible:!1,button:Q,flash:Se,pull:se&&Q,grow:1,step:(U,be)=>{let Me=nt??0,Oe=It!==Me;Oe&&(It+=(Me-It)*Math.min(1,U*(Me?_a.in:_a.out)),(be||Math.abs(Me-It)<.004)&&(It=Me,Y.dirty=!0));let Tt=!!Lt?.step(U,be);if(Lt&&(Tt||wn)&&(wa(),Y.dirty=!0),wn=Tt,be)return J.x=tn.x=ue.x=J.v=tn.v=ue.v=0,Jn.x=1,Y.grow=1,re!==1&&(Y.dirty=!0),re=1,!1;let at=pt?1:0,Ht=ke||Q&&Y.held===!0,Ma=Ht?Math.min(is,Pn()):at?Math.min(ni,Pn()):1,Wt=Jt(J,Ht?1:0,Na.press,U),At=Jt(tn,at,Na.hoverX,U),ln=Jt(ue,at,Na.hoverY,U),Nn=Jt(Jn,Ma,Na.press,U);Y.grow=Jn.x;let ot=1-re>.004;return re=ot?re+(1-re)*Math.min(1,U*14):1,Wt||At||ln||Nn||ot||Oe||Tt||d&&w&&Y.visible},lens:U=>{if(U){$=a.offsetWidth,G=a.offsetHeight;let ie=getComputedStyle(a),Bt=ge=>ge.endsWith("%")?Math.min($,G)*parseFloat(ge)/100:parseFloat(ge)||0,Vt=Bt(ie.borderTopLeftRadius);ne=Vt>=Math.min($,G)/2-.5?null:Vt;let qt=[Vt,Bt(ie.borderTopRightRadius),Bt(ie.borderBottomRightRadius),Bt(ie.borderBottomLeftRadius)];lt=ne!==null&&qt.some(ge=>Math.abs(ge-Vt)>.01)?qt:null;let Rt=document.documentElement.getAttribute("data-theme")==="dark",un=Rt?[9/255,9/255,11/255,1]:u.resolveColor(To(a.parentElement));if(Le=[un[0],un[1],un[2]],d){let ge=A,_e=Rt?.04:.2126*Le[0]+.7152*Le[1]+.0722*Le[2],Ee=ge?.tintColor||ie.getPropertyValue("--glass-tint").trim()||(_e>.5?"":ge?.dark?.tintColor??""),Te=Ee?u.resolveColor(Ee):null,kt=Te?[Te[0],Te[1],Te[2]]:_e>.5?[1,1,1]:[0,0,0];X=(Rt?"dark":.2126*kt[0]+.7152*kt[1]+.0722*kt[2]>.5?"light":"dark")==="dark";let Be=b?u.resolveColor(b):null;oe=Be?{color:[Be[0],Be[1],Be[2]],alpha:Be[3]}:void 0;let rt=k&&x?`${x}:${X}`:"";rt!==an&&(an=rt,Lt=rt?os(x==="clear",X):null,rt&&(R.stale=!0),Gn=0),wa(),ve=[kt,kt];let He=X?{...ge,...ge?.dark}:ge,qe=He?.borderColor&&(He.borderAlpha??0)>0?u.resolveColor(He.borderColor):null;q=qe?[[qe[0],qe[1],qe[2]],[qe[0],qe[1],qe[2]]]:null,$e=qe?z((He?.borderAlpha??0)*qe[3]):1;let Ne=(He?.outlineAlpha??0)>0?u.resolveColor(He?.outlineColor||"#000000"):null;pe=Ne?{color:[Ne[0],Ne[1],Ne[2]],alpha:z((He?.outlineAlpha??0)*Ne[3])}:null,re=1,Fe=!0}else{let ge="glassReady"in a.dataset,_e=a.style.transition;a.style.transition="none",ge&&delete a.dataset.glassReady;let Ee=getComputedStyle(a),Te=u.resolveColor(Ee.backgroundColor),kt=Ee.borderTopStyle==="solid"&&parseFloat(Ee.borderTopWidth)||0,Pt=u.resolveColor(Ee.borderTopColor),Be=Ee.backgroundImage!=="none"||Ee.borderTopStyle!=="solid"&&Ee.borderTopStyle!=="none";ge&&(a.dataset.glassReady="",getComputedStyle(a).backgroundColor),a.style.transition=_e;let rt=jn(Le,[Te[0],Te[1],Te[2]],Te[3]),He=kt>0&&Pt[3]>.02?jn(rt,[Pt[0],Pt[1],Pt[2]],Pt[3]):null;Re=Be||Te[3]<.02&&!He;let qe=Fe?jn(ve[0],ve[1],re):rt,Ne=Fe&&q?jn(q[0],q[1],re):He??rt,cn=Fe&&(qe.some((Pe,Ca)=>Math.abs(Pe-rt[Ca])>.004)||!!q!=!!He);ve=[qe,rt],q=He?[Ne,He]:null,re=cn?0:1,Fe=!0,cn&&u.wake()}}if($<2||G<2)return null;if(Re)return yt&&(yt=!1,delete a.dataset.glassReady),null;let be=z(J.x,-.12,1.15),Me=Math.max(.5,Jn.x),Oe=Je(1,Math.min(is,Pn()),be)/Me,Tt=G*ai/Me,at=Math.max(1,G),Ht=G/2*Oe+Tt*ue.x,Ma=$/2*Oe+Tt*tn.x,Wt=Y.pulled?.sx??1,At=Y.pulled?.sy??1,ln=Wt===1&&At===1?0:Math.max($,G)<=we.smallUntil?we.smallStretchMax:we.stretchMax,Nn=Q?Math.ceil(Eo(G)/4)+3:0,ot=A,Un=(ot?.shadow??1)>0,Ea=(Q?34:34*.6)*Math.max(.05,ot?.shadowSoftness??1)*1.5,ta=((Q?22:22*.5)*Math.max(0,ot?.shadowOffset??1)*1.6+Ea)/la,zn=Un&&(ot?.shadowSoftness??1)>1?Math.ceil(at*Ea/la)+8:0,Ie=X?M:x,Ce=Ie&&Ie!=="liquid"?ss(Ie,$,at,X,I,v):void 0;Ce&&(Ce.follow=void 0,T&&(Ce.squircle=!0,Ce.tint=oe,Lt?.apply(Ce,oe&&No(oe.color,oe.alpha))));let In=Ce?Math.ceil(2.5*Math.max(xn.frost,Ce.frost??0,Ce.shadow.sigma))+2:0,Mn=!Ce&&ot?.frame?rs(X):void 0,Ta=Mn?24:0,Sa=ie=>Math.max(8,In,Ta,Math.ceil(Ma*(1+ie)-$/2+2),Nn,zn),Wa=ie=>Math.max(10,In,Ta,Math.ceil(Ht*(1+ie)-G/2+2),Nn,Math.ceil(zn/3)),Qe=Sa(ln),En=Wa(ln),Tn=Math.max(Ce?In+Ce.shadow.y:Un?Math.round(at*Math.max(.8,ta+.08)+4)+(zn?8:0):En,En),St=En,lo=ln?{x:Qe-Sa(0),top:En-Wa(0)}:void 0,$a=`${Qe+$/2}px ${St+G/2}px`,Ra=Wt===1&&At===1?"":`${(1/Wt).toFixed(6)} ${(1/At).toFixed(6)}`;(Ra!==Bn||Ra&&$a!==nn)&&(me.style.transformOrigin=nn=$a,me.style.scale=Bn=Ra);let Xe=a.getBoundingClientRect(),ut=z(J.x),Sn=at/la,E=Je(la*.42,62,ut),Va=ne===null?999:ne*(Ht/(G/2)),na=lt?lt.map(ie=>ie*(Ht/(G/2))):void 0,_=A,Ze=ae||Ce?.kitLight!==void 0?It:0,$t=Ze?Je(ee,Math.max(ee,_a.tint),Ze):ee,Ve=Ze?Je(te,Math.max(te,_a.blur),Ze):te,Xn=z(X?_?.dark?.tint??$t:$t);Ce?.kitLight!==void 0&&(Ce.kitLight=Xn);let _n=Math.max(z(_?.light??1,0,3),1e-4),ka=U?new Map:void 0;return{left:-Qe-a.clientLeft,top:-St-a.clientTop,width:$+2*Qe,height:G+St+Tn,room:lo,unit:Sn,cx:Qe+$/2,cy:St+G/2,hx:($/2*Oe+Tt*tn.x)*Wt,hy:Ht*At,radius:Va,corners:na,bodyX:0,bevel:(ne===null?E:Math.min(E,Va/Sn*1.2))*Math.max(.05,_?.bevel??1),band:ne===null?void 0:E*.35*Math.max(.05,_?.bendDepth??1),face:Ce,frame:Mn,shadow:.12*Je(.55,1,ut)*Math.max(0,_?.shadow??1)/_n,shadowSoftness:34*Je(.6,1,ut)*Math.max(.05,_?.shadowSoftness??1),shadowOffset:22*Je(.5,1,ut)*Math.max(0,_?.shadowOffset??1),shadowFlush:_?.shadowFlush,strength:_n,tune:_&&{rim:_.rim,rimWidth:_.rimWidth,fresnel:_.fresnel,inner:_.inner,reflection:_.reflection,caustic:_.caustic,mirror:_.mirror,bendCurve:_.bendCurve,bendDepth:_.bendDepth,saturation:_.saturation,frostEdge:_.frostEdge},color:jn(ve[0],ve[1],re),border:q?jn(q[0],q[1],re):void 0,borderAlpha:d?$e:void 0,borderWidth:d?_?.borderWidth:void 0,outline:d&&pe?{...pe,width:Math.max(0,_?.outlineWidth??1)}:void 0,surface:Le,edgeClear:.2,cursorLight:Q?pt||ke||Y.held===!0:!1,pointerLight:_?.pointerLight??!0,reflection:void 0,refraction:d?{front:!1,paint:(ie,Bt,Vt)=>{ie.translate(Qe,St);let qt=Ar(Le),Rt=qt!==R.fill;R.fill=qt;let un=(W?a.closest(W):null)??document.body,ge=a.getBoundingClientRect(),_e=ge.left+(ge.width-$)/2,Ee=ge.top+(ge.height-G)/2,Te=ie.canvas,kt=`${Te.width}:${Te.height}:${Math.round(_e*2)}:${Math.round(Ee*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Pt=performance.now();R.ctx||(R.ctx=R.canvas.getContext("2d"));let Be={left:_e-Qe,top:Ee-St,right:_e+$+Qe,bottom:Ee+G+Tn},rt=_e-R.lx+scrollX-R.sx,He=Ee-R.ly+scrollY-R.sy,qe=R.pinned.filter(je=>{let gt=je.getBoundingClientRect();return gt.width>0&&gt.height>0&&gt.right>Be.left&&gt.left<Be.right&&gt.bottom>Be.top&&gt.top<Be.bottom}),Ne=scrollX===R.sx&&scrollY===R.sy?qe.every(je=>R.painted.includes(je)):R.rigid&&!qe.length&&!R.pins.some(je=>je.right>rt-Qe&&je.left<rt+$+Qe&&je.bottom>He-St&&je.top<He+G+Tn),cn=!w&&Ne&&R.size===`${Te.width}:${Te.height}`&&Math.abs(rt)<.05&&Math.abs(He)<.05,Pe=ie.getTransform(),Ca=kt!==R.key,aa=R.scrolled;R.scrolled=!1,R.near!==Y.near&&(R.near=Y.near,R.stale=!0);let qa=Pt-R.at>(w?12:2500),ce=cn&&aa,fe=!1,st=!!R.ctx&&(R.stale||Rt||Ca&&!cn||qa&&!ce);if(clearTimeout(R.timer),R.timer=0,R.ctx&&st){R.stale=!1,R.key=kt,R.at=Pt,R.size=`${Te.width}:${Te.height}`,R.lx=_e,R.ly=Ee,R.sx=scrollX,R.sy=scrollY,R.a=Pe.a,R.d=Pe.d,R.e=Pe.e,R.f=Pe.f,(R.canvas.width!==Te.width||R.canvas.height!==Te.height)&&(R.canvas.width=Te.width,R.canvas.height=Te.height);let je=R.others<4||R.taken%24<2;R.taken++,je||(R.notes.length=0);let gt=je?Jr(R.ctx,R.notes):R.ctx;gt.setTransform(1,0,0,1,0,0),gt.clearRect(0,0,R.canvas.width,R.canvas.height),gt.setTransform(Pe.a,Pe.b,Pe.c,Pe.d,Pe.e,Pe.f);let Rn={pinned:[],touched:!1,loose:!1,text:!1,within:{left:_e,top:Ee,right:_e+$,bottom:Ee+G}};Zr(gt,un,{origin:{left:_e,top:Ee},region:Be,pinnedIn:Be,skip:fn=>fn===a||fn.hasAttribute("data-glass-skip")||!!Y.near?.includes(fn)||!!K&&fn.matches(K),onStale:()=>{R.stale=!0,Y.dirty=!0,u.wake()},found:Rn,seen:ka}),fe=je&&Qr(),je&&(R.others=fe?0:R.others+1),fe||R.changes++,(ae||x==="hybrid")&&Dn(Rn.text),Lt&&xa({x:Pe.e,y:Pe.f,a:Pe.a,d:Pe.d}),R.pinned=Rn.pinned,R.rigid=!Rn.loose,R.painted=[],R.pins=[];for(let fn of Rn.touched?Rn.pinned:[]){let xt=fn.getBoundingClientRect();xt.width>0&&xt.height>0&&xt.right>Be.left&&xt.left<Be.right&&xt.bottom>Be.top&&xt.top<Be.bottom&&(R.painted.push(fn),R.pins.push({left:xt.left-_e,top:xt.top-Ee,right:xt.right-_e,bottom:xt.bottom-Ee}))}}let oa=`${Te.width}:${Te.height}:0:0`,Ye=oa!==R.read;R.read=oa;let La=Rt||Ye||st&&!fe;return(La||!Vt)&&(ie.fillStyle=qt,ie.fillRect(-Qe,-St,$+2*Qe,G+St+Tn),ie.save(),ie.setTransform(1,0,0,1,0,0),ie.drawImage(R.canvas,0,0),ie.restore()),ce&&qa&&!st&&ii(je=>R.timer=je,()=>{R.stale=!0,Y.repaint=!0,u.wake()}),La||fe&&"same"},refract:Je(44,37,ut)*Math.max(0,_?.refraction??1),magnify:Math.max(0,_?.magnify??0),dispersion:Math.max(0,_?.dispersion??.12),blurCenter:Math.max(0,_?.clearBlur??.35),blurEdge:Math.max(0,_?.clearBlurEdge??2.2),frost:Ce?0:Xn,blur:Ce?Ce.frost??xn.frost:Ve,blurMix:_?.frostMix,radial:_?.bendMode==="radial"?.065*Math.max(0,_?.refraction??1):void 0}:void 0,screenX:Xe.left+Xe.width/2,screenY:Xe.top+Xe.height/2,scale:Xe.width/Math.max($*Wt,.001)}},drawn:()=>{yt||(yt=!0,a.dataset.glassReady="")},lost:()=>{delete a.dataset.glassReady,yt||delete a.dataset.glassTone,Y.grow=1}},va=()=>a.matches(":disabled, [aria-disabled='true']"),Xt=(U=!1)=>{U&&(R.stale=!0),Y.dirty=!0,u.wake()},Zn=()=>{!Q||va()||(ke=!0,u.wake())},Et=()=>{ke=!1,u.wake()},bt=U=>{!Q||U.pointerType!=="mouse"||va()||(pt=!0,Xt())},vn=()=>{ke=!1,pt=!1,Xt()};a.addEventListener("pointerdown",Zn),a.addEventListener("pointerup",Et),a.addEventListener("pointercancel",Et),a.addEventListener("pointerenter",bt),a.addEventListener("pointerleave",vn);let On=new IntersectionObserver(U=>{let be=U[U.length-1];zt=be.isIntersecting;let{width:Me,height:Oe}=be.boundingClientRect;d&&Y.parts&&!Y.parts.includes("pass")&&Me*Oe*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&u.prepare(Y.parts=[...Y.parts,"pass"]),rn(),Y.visible&&Xt()});On.observe(a);let ya=new ResizeObserver(()=>{rn(),Y.visible&&Xt(!0)});ya.observe(a);let ea=new MutationObserver(()=>{rn(),Y.visible&&Xt()});ea.observe(a,{attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","style"]});let yn=U=>{if(!Y.visible)return;let be=U.target instanceof Element?U.target:null;if(!be)R.scrolled=!0;else if(be.contains(a))R.stale=!0;else{let Me=be.getBoundingClientRect(),Oe=me.getBoundingClientRect();if(!(Me.right>Oe.left&&Me.left<Oe.right&&Me.bottom>Oe.top&&Me.top<Oe.bottom))return;R.stale=!0}Y.repaint=!0,u.wake()};d&&window.addEventListener("scroll",yn,{passive:!0,capture:!0});let _t=[];if(d){let U=!1;if(x==="hybrid"||x==="clear"||x==="frosted"){let[Oe,Tt,at]=u.resolveColor(To(a.parentElement));U=.2126*Oe+.7152*Tt+.0722*at<=.5}let be=U?M:x,Me=!!be&&be!=="liquid";Me?_t.push("face"):A?.frame&&_t.push("frame"),Me&&U&&_t.push("lit"),!Me&&A?.bendMode&&A.bendMode!=="edge"&&_t.push("bend"),(T||A?.frame||A?.bendMode)&&_t.push("pass")}Y.parts=_t,u.add(Y);let sn=a.getBoundingClientRect();sn.width>0&&sn.height>0&&sn.bottom>0&&sn.top<window.innerHeight&&sn.right>0&&sn.left<window.innerWidth&&(zt=!0,rn());let Ha={host:a,dirty:Xt,refreshVisibility:rn,destroy:()=>{u.remove(Y),clearTimeout(R.timer),clearTimeout(Mt),clearTimeout(on),de.clearRect(0,0,me.width,me.height),me.remove(),On.disconnect(),ya.disconnect(),ea.disconnect(),d&&window.removeEventListener("scroll",yn,{capture:!0}),a.removeEventListener("pointerdown",Zn),a.removeEventListener("pointerup",Et),a.removeEventListener("pointercancel",Et),a.removeEventListener("pointerenter",bt),a.removeEventListener("pointerleave",vn),delete a.dataset.glassReady,delete a.dataset.glassTone,ga.delete(a)}};return ga.set(a,Ha),Ha}var cs="[data-glass-host],[data-glass],.pill,.icon-btn,.nb,.snd-btn,.dock,.brand-pill,.my-chip,.home-kicker,.chat-title-pill,.home-panel,.card,.grp-hero,.cg-add-btn,.set-card,.inp-row,.reply-bar,.wb-bar,.set-close,.action-btn";function fs(a){a instanceof HTMLElement&&(a.matches(cs)&&!a.hasAttribute("data-glass-skip")&&zo(a),a.querySelectorAll(cs).forEach(t=>{t.hasAttribute("data-glass-skip")||zo(t)}))}function ds(){for(let[a,t]of ga)a.isConnected||t.destroy()}function Io(a=!0){for(let t of ga.values())t.refreshVisibility(),t.dirty(a)}function hs(){ms(),fs(document.body);let a=0,t=u=>{a||(a=requestAnimationFrame(()=>{a=0,ds(),Io(u)}))};new MutationObserver(u=>{let f=!1;for(let c of u)if(c.type==="childList")c.addedNodes.forEach(fs),c.removedNodes.length&&ds();else if(c.type==="attributes"){let d=c.target;(d===document.documentElement||d.classList.contains("scr")||d.classList.contains("modal-overlay")||d.classList.contains("dock")||d.classList.contains("float-top"))&&(f=!0)}f&&(t(!0),window.setTimeout(()=>Io(!0),340))}).observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-theme","class"]}),window.addEventListener("resize",()=>t(!0),{passive:!0}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>t(!0)).catch(()=>{})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",hs,{once:!0}):hs();window.LiquidGlass={mount:zo,refresh:Io,presets:An};})();
