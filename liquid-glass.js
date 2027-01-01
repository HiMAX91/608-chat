(()=>{function en(a,t,{omega:l,zeta:c},f){let d=a.x-t;if(c>.9995){let M=a.v+l*d,m=Math.exp(-l*f);a.x=t+(d+M*f)*m,a.v=(a.v-l*M*f)*m}else{let M=l*Math.sqrt(1-c*c),m=(a.v+c*l*d)/M,g=Math.exp(-c*l*f),p=Math.cos(M*f),k=Math.sin(M*f),R=(d*p+m*k)*g;a.x=t+R,a.v=g*M*(m*p-d*k)-c*l*R}let v=Math.max(1,Math.abs(t)),x=Math.abs(a.x-t)<5e-4*v&&Math.abs(a.v)<.005*v;return x&&(a.x=t,a.v=0),!x}var Na={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Z={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},To={...Na,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ns={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Lr={...Na,stack:3.5,hold:.5},pi={...To,stack:Lr.stack,hold:Lr.hold},ct={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},za={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},ye={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},tn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function So(a){return tn.on?Math.min(Math.max(tn.reach*a,tn.reachMin),Math.max(tn.reachMin,tn.reachMax)):0}var Eo=new WeakSet;var Br=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Fr(a,t,l=.55){return t>0?Math.sign(a)*t*(1-1/(Math.abs(a)*l/t+1)):0}var Je=(a,t,l)=>a+(t-a)*l,I=(a,t=0,l=1)=>Math.max(t,Math.min(l,a)),ro=(a,t,l)=>{let c=I((l-a)/(t-a));return c*c*(3-2*c)},Kn=(a,t,l)=>[Je(a[0],t[0],l),Je(a[1],t[1],l),Je(a[2],t[2],l)],Pr=a=>`rgb(${Math.round(a[0]*255)} ${Math.round(a[1]*255)} ${Math.round(a[2]*255)})`,Us=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function Ro(a){for(let t=a;t;t=t.parentElement){let l=getComputedStyle(t).backgroundColor;if(Us(l))return l}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var ua=120,Ar=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],zs=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Is=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Xs=`#version 300 es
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
`;function _s(){let a=document.createElement("canvas"),t=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let l=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},c=t.getExtension("KHR_parallel_shader_compile"),f=l(t.VERTEX_SHADER,zs);if(!f)return null;let d=0;t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);let v=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},x=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},M=e=>{let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),x(e),e&&t.generateMipmap(t.TEXTURE_2D),n},m={clear:v(),face:v()},g=(e,n,r,s)=>e.tex&&e.w===n&&e.h===r?(t.bindTexture(t.TEXTURE_2D,e.tex),!1):(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),x(s),t.texStorage2D(t.TEXTURE_2D,s?Math.floor(Math.log2(Math.max(n,r)))+1:1,t.RGBA8,n,r),e.w=n,e.h=r,!0),p=(e,n,r,s,i=r,u=m.clear)=>{let o=n.width,b=n.height;if(g(e,o,b,r)&&(s=null),s&&u.ctx){let w=Math.min(o,Math.max(u.canvas.width,s.w)),S=Math.min(b,Math.max(u.canvas.height,s.h));(u.canvas.width!==w||u.canvas.height!==S)&&(u.canvas.width=w,u.canvas.height=S),s={x:Math.min(s.x,o-w),y:Math.min(s.y,b-S),w,h:S};let U=u.ctx;U.globalCompositeOperation="copy",U.imageSmoothingEnabled=!1,U.drawImage(n,s.x,s.y,s.w,s.h,0,0,s.w,s.h),t.texSubImage2D(t.TEXTURE_2D,0,s.x,b-s.y-s.h,t.RGBA,t.UNSIGNED_BYTE,u.canvas)}else s=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,n);return i&&t.generateMipmap(t.TEXTURE_2D),s??null},k=v(),R=v();if(!k.ctx||!R.ctx)return null;let B=12,G=new Map,ee=0,te=(e,n)=>{let r=v();return r.canvas.width=e,r.canvas.height=n,r},ae=(e,n,r,s,i)=>{let u=`${e}x${n}|${r}x${s}`,o=G.get(u);if(!o){if(G.size>=B){let b="",w=1/0;for(let[U,O]of G)O.used<w&&([b,w]=[U,O.used]);let S=G.get(b);for(let U of S?[S.back,S.front]:[])U&&(U.canvas.width=U.canvas.height=0);G.delete(b)}G.set(u,o={back:te(e,n),front:null,used:0,of:i})}return r&&!o.front&&(o.front=te(r,s)),o.used=++ee,o},j={most:2},se=(e,n)=>{let r=e.refraction;if(!r||e.blob?.material||I(r.blurMix??1)<1)return 0;let s=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*n;return s>0?I(Math.floor(Math.log2(s*.8)-.5),0,j.most):0},Ce=(e,n,r)=>{let s=e.refraction;return s.tab?!0:r||e.face||e.frame||(s.blur??0)>0||e.blob||(e.droplet?.r??0)>0||e.droplets?.length||(s.radial??0)>0||(s.bezel?.depth??0)>0?!1:Math.max(s.blurCenter,s.blurEdge)+Math.log2(Math.max(e.unit*n/2.27,.001))<-.01},y=new Map,X=v();if(!X.ctx)return null;let A=[],$=new Map,K=.5,he=new Set,de=.25,V=2,D=document.createElement("canvas"),ne=D.getContext("2d",{willReadFrequently:!0}),ft=e=>{if(!ne)return null;let n=Math.max(1,Math.round(e.width*de)),r=Math.max(1,Math.round(e.height*de));return(D.width<n||D.height<r)&&(D.width=Math.max(D.width,n),D.height=Math.max(D.height,r)),ne.globalCompositeOperation="copy",ne.imageSmoothingQuality="high",ne.drawImage(e,0,0,e.width,e.height,0,0,n,r),ne.getImageData(0,0,n,r).data},Be=(e,n)=>{if(e.length!==n.length)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-n[r])>V)return!0;return!1},Me,Y=()=>{if(Me!==void 0)return Me;Me=null;let e=l(t.FRAGMENT_SHADER,Is),n=t.createProgram(),r=t.createFramebuffer();return!e||!n||!r?null:(t.attachShader(n,f),t.attachShader(n,e),t.bindAttribLocation(n,d,"a"),t.linkProgram(n),Me={program:n,at:null,fbo:r,sure:!1})},We=()=>{let e=Y();if(!e||e.sure)return!!e;if(t.getProgramParameter(e.program,t.LINK_STATUS)){t.useProgram(e.program),t.uniform1i(t.getUniformLocation(e.program,"uWas"),4),t.uniform1i(t.getUniformLocation(e.program,"uNext"),5),e.at=t.getUniformLocation(e.program,"uMix");let n={tex:null,w:0,h:0};t.activeTexture(t.TEXTURE5),g(n,1,1,!1),t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n.tex,0),e.sure=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;for(let r of[t.TEXTURE4,t.TEXTURE5])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,Fe.front);e.sure&&(t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3)),t.deleteTexture(n.tex),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(Dn?.program??null)}return e.sure||(Me=null),e.sure},me=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},_=(e,n)=>{if(!We())return me(e);let r=Me;t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,e.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,e.next.tex),t.activeTexture(t.TEXTURE2),g(e.pic,e.w,e.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,r.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.pic.tex,0),t.viewport(0,0,e.w,e.h),t.useProgram(r.program),t.uniform4f(r.at,e.dx,e.dy,n,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(Dn?.program??null),t.generateMipmap(t.TEXTURE_2D)},oe=400,re=2e3,Le=!1,Pe=!1,Fe={back:M(!0),front:M(!1)};for(let e of[t.TEXTURE1,t.TEXTURE2,t.TEXTURE3])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,Fe.front);let dt=t.createTexture();t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,dt),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,1,1,3),t.activeTexture(t.TEXTURE0);let Et=120,Ht={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let C={area:15e4,sigma:5,texel:2.5,most:3},J={tex:null,fbo:null,w:0,h:0,broken:!1},rn=(e,n)=>{if(J.broken)return!1;if(J.tex&&J.w>=e&&J.h>=n)return!0;let r=Math.max(J.w,e),s=Math.max(J.h,n);J.tex&&t.deleteTexture(J.tex),J.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,J.tex),x(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,r,s);let i=!J.fbo;return J.fbo??(J.fbo=t.createFramebuffer()),t.bindFramebuffer(t.FRAMEBUFFER,J.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,J.tex,0),i&&(J.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null),J.w=r,J.h=s,!J.broken},le={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},Zn=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],Bn=511,sn=le.face|le.tab|le.frame,Pn=e=>c?e|(e&sn?le.face:le.lit)|(e&le.frame?le.lit:0)|(e&le.bend?le.pass:0):e&sn?Bn:Bn&~sn,Wt=le.drops|le.blob|le.near,at=new Map,Tt=new Map,Dn=null,Bt=e=>{let n=0;for(;e;e&=e-1)n++;return n},ln=e=>{let n=at.get(e);if(n)return n;let r=l(t.FRAGMENT_SHADER,Xs.replace(`
`,`
${Zn.map((u,o)=>e&1<<o?`#define ${u}
`:"").join("")}`)),s=t.createProgram();if(!r||!s)return;t.attachShader(s,f),t.attachShader(s,r),t.bindAttribLocation(s,d,"a"),t.linkProgram(s);let i={parts:e,started:s,shader:r};return at.set(e,i),i},Gn=e=>!c||!!t.getProgramParameter(e,c.COMPLETION_STATUS_KHR),un=e=>e.ready!==void 0||Gn(e.started),ea=e=>{if(e.ready!==void 0)return e.ready;if(!t.getProgramParameter(e.started,t.LINK_STATUS))return t.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[f,e.shader].map(r=>t.getShaderInfoLog(r)).join(" ")),e.ready=null;Tt.clear();let n=e.started;return t.useProgram(n),t.uniform1i(t.getUniformLocation(n,"uBack"),0),t.uniform1i(t.getUniformLocation(n,"uFront"),1),t.uniform1i(t.getUniformLocation(n,"uAround"),2),t.uniform1i(t.getUniformLocation(n,"uFrostPic"),3),t.uniform1i(t.getUniformLocation(n,"uKeptPic"),6),Dn=e.ready={program:n,at:new Map,held:new Map,frostPassAt:t.getUniformLocation(n,"uFrostPass"),frostPassHeld:0,keptAt:t.getUniformLocation(n,"uKept"),reads:!1,origin:t.getUniformLocation(n,"uAt"),warm:!1}},Pt=(e,n)=>{let r,s=1/0;for(let i of at.values()){if((i.parts&e)!==e||(i.parts^e)&le.face||!n(i))continue;let u=16*Bt(i.parts&~e&Wt)+Bt(i.parts&~e);u<s&&([r,s]=[i,u])}return r},yn=e=>(e.sync&&t.getSyncParameter(e.sync,t.SYNC_STATUS)===t.SIGNALED&&(t.deleteSync(e.sync),e.sync=null,Tt.clear()),e.ready===null||!!e.ready?.warm&&!e.sync),xa=e=>{let n=Tt.get(e);if(n)return n;let r=Pt(e,i=>!!i.ready&&yn(i))??Pt(e,i=>!!i.ready);for(;!r?.ready&&(r=Pt(e,i=>i.ready===void 0&&Gn(i.started))??Pt(e,i=>i.ready===void 0)??(at.has(e)?void 0:ln(e)),!!r);)ea(r);let s=r?.ready??(e&sn?xa(Pn(e&~sn)):null);return s&&(Tt.set(e,s),c&&zn(e)),s},wa=e=>{Dn!==e&&(Dn=e,t.useProgram(e.program))},cn=(e,n)=>{let r=e.refraction,s=r&&!e.blob?.material?Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*n:0,i=s>=C.sigma&&4*e.hx*e.hy*n*n>=C.area?Math.min(C.most,Math.floor(s/C.texel)):0;return i>=2?i:0},W=(e,n,r)=>{let s=e.refraction,i=0;e.face&&(i|=le.face),s?.tab&&(i|=le.tab),e.frame&&(i|=le.frame);let u=e.face?.bezel??0,o=u>0&&(e.face?.share??1)>=1;return!(o&&e.face?.kitLight===void 0)&&!(u>0&&(s?.tab?.lift??0)>0)&&(i|=le.lit),!o&&((s?.radial??0)>0||(s?.bezel?.depth??0)>0)&&(i|=le.bend),r&&(i|=le.pass),((e.droplet?.r??0)>0||e.droplets?.length)&&(i|=le.drops),e.blob&&(i|=le.blob),n&&(i|=le.near),Pn(i)},va=[Bn,Bn&~sn],$t=new Set,ta=!1,St=[],vt={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},Mn=0,On=!1,ya=e=>!!Pt(e,n=>n.ready!==null&&!(n.parts&~e&Wt)),na=e=>{let n=ea(e);if(n){wa(n);for(let r of[t.TEXTURE2,t.TEXTURE1,t.TEXTURE0])t.activeTexture(r),t.bindTexture(t.TEXTURE_2D,Fe.front);t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),n.warm=!0,Tt.clear()}},Nn=0,Vt=0,fn=e=>{let{pointerType:n,buttons:r}=e;e.type==="pointermove"&&n==="mouse"&&!r?Vt=performance.now():Nn=performance.now()},$a=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],N=e=>{for(let n of $a)e?window.addEventListener(n,fn,{passive:!0,capture:!0}):window.removeEventListener(n,fn,{capture:!0})},ue=e=>va.includes(e.parts),Se=0,ot=()=>{let e=[...at.values()].filter(n=>n.sync||n.ready!==null&&!n.ready?.warm&&(Se<vt.tries||!ue(n)));return e.find(n=>n.sync)??e.find(n=>!ue(n)&&un(n))??e.find(n=>!ue(n))??e[0]},Rt=()=>c?va.filter(e=>!at.has(e)):[],rt=()=>[...Ie.keys()].some(e=>e.visible),Dt=!1,Ma=()=>!!document.getAnimations?.().some(e=>e.playState==="running"&&e.playbackRate!==0),qt,Gt=0,dn=0,Un=!1,st=()=>{if(Ue||rt())return;if(Mn){if(!On||!St.length)return;clearTimeout(Mn)}Mn=0;let e=ot();if(e!==qt&&([qt,Gt]=[e,performance.now()]),Un!==!!e&&N(Un=!!e),!e&&!St.length&&!Rt().length)return;let n=()=>{if(Mn=0,Ue)return N(!1);if(rt())return;if(document.hidden)return document.addEventListener("visibilitychange",st,{once:!0});Me&&!Me.sure&&Gn(Me.program)&&We();let s=Rt();if(St.length){for(let i of St.splice(0))ya(i)||ln(i);t.flush()}else if(s.length&&[...at.values()].every(un))s.forEach(ln),t.flush();else{let i=performance.now(),u=ot();if(u?.sync)yn(u);else if(u&&un(u)){dn||(dn=i);let o=i-(ue(u)?Math.max(Nn,Vt):Nn)>vt.calm;o&&i-Gt>vt.calm&&!Cn&&!Ma()?na(u):ue(u)?Se+=o?1:0:(o&&i-Gt>vt.most||!Sa()&&i-dn<vt.load&&!Cn&&i-Nn>vt.wait)&&na(u)}}st()};On=!St.length&&!!e&&ue(e)&&!e.sync&&un(e);let r=vt.calm+Math.max(Nn,Vt,Gt)-performance.now();Mn=window.setTimeout(()=>{On=!1,typeof requestIdleCallback=="function"?requestIdleCallback(n,{timeout:1e3}):n()},On?r>0?r+vt.wait:vt.last:vt.wait)},zn=e=>{!St.includes(e)&&!ya(e)&&St.push(e),st()},Ea=e=>Pn(e.reduce((n,r)=>n|le[r],0)),aa=(e=["face","tab","lit"],n=!1)=>{let r=Ea(e);if(n)return zn(r);$t.add(r),!ta&&(ta=!0,queueMicrotask(()=>{ta=!1;let s=[...$t];if($t.clear(),!Ue){for(let i of[le.face,0]){let u=s.filter(b=>(b&le.face)===i),o=u.reduce((b,w)=>b|w,0);u.length&&!Pt(o,b=>b.ready!==null)&&ln(o)}Z.fade>0&&Y(),t.flush(),c&&s.forEach(zn),st()}}))},In={most:2e4,after:5e3},Ie=new Map,Ae=new Map,Xn=!1,En=!1,Ta=e=>{e.type==="pointerdown"&&(Xn=!0);let n=e.target;if(n instanceof Node&&[...Ie.keys()].some(r=>Ye(r)?.contains(n))&&(En=!0,we()),Xn&&!Ie.size)for(let r of["pointerdown","keydown"])window.removeEventListener(r,Ta,{capture:!0})};for(let e of["pointerdown","keydown"])window.addEventListener(e,Ta,{passive:!0,capture:!0});let Sa=()=>Xn||navigator.userActivation?.hasBeenActive!==!1,Va=e=>{if(!c||Sa()||e.parts?.includes("frame"))return!1;let n=performance.getEntriesByType("navigation")[0];return!n?.loadEventEnd||performance.now()-n.loadEventEnd<In.after},Qe=e=>Pt(e,n=>!!n.ready&&yn(n))??Pt(e,n=>n.ready!==null),Tn=e=>Ie.get(e)?.need??Ea(e.parts),Sn=e=>{let n=Qe(e);return!!n&&!yn(n)},kt=()=>[...Ie.keys()].some(e=>e.visible&&Sn(Tn(e))),co=(e,n)=>{let r=Ie.get(e);return!r||!e.visible?!1:(r.since||(r.since=n||1),!En&&(Sn(Tn(e))||kt())&&n-r.since<In.most?!0:(Ie.delete(e),Ae.set(e,r),rt()||st(),!1))},qa=(e,n)=>{let r=Ae.get(e);return!r||(Ae.delete(e),En||performance.now()-r.since>=In.most)||(!Qe(n)&&ln(n)&&t.flush(),!Sn(n)&&!kt())?!1:(r.need=n,Ie.set(e,r),e.dirty=!0,we(),!0)},Ra=({at:e,program:n},r)=>(e.has(r)||e.set(r,t.getUniformLocation(n,r)),e.get(r)??null),Xe=[],ht=[],Rn=[],E=(e,n,r,s,i)=>{ht.push(e),Rn.push(r===void 0?1:s===void 0?2:i===void 0?3:4),Xe.push(n,r??0,s??0,i??0)},Ya=e=>{let{held:n}=e;for(let r=0;r<ht.length;r++){let s=r*4,i=Xe[s],u=Xe[s+1],o=Xe[s+2],b=Xe[s+3],w=n.get(ht[r]);if(w&&w[0]===i&&w[1]===u&&w[2]===o&&w[3]===b)continue;w?[w[0],w[1],w[2],w[3]]=[i,u,o,b]:n.set(ht[r],w=[i,u,o,b]);let S=Ra(e,ht[r]);S&&(Rn[r]===1?t.uniform1f(S,i):Rn[r]===2?t.uniform2f(S,i,u):Rn[r]===3?t.uniform3f(S,i,u,o):t.uniform4f(S,i,u,o,b))}},oa=new WeakMap,H=new Set,Ze={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},Yt=[],$e={x:0,y:0,row:0},_n=[],Hn=0,ka=0,ie=null,Ot=!1,jt=!1,Kt=e=>{e.canvas.shows={}},Ct=()=>{for(let{v:e,x:n,y:r,w:s,h:i,only:u}of Yt){delete e.canvas.settle,Kt(e),e.ctx.clearRect(0,0,s,i);for(let o of u)e.ctx.drawImage(a,n+o.x,a.height-r-i+o.y,o.w,o.h,o.x,o.y,o.w,o.h)}Yt.length=0,$e.x=$e.y=$e.row=0},hn=(e,n)=>{Ot||(Ot=e>a.width||n>a.height),a.width!==e&&(a.width=e),a.height!==n&&(a.height=n)},pe=(e,n=Ze.step)=>Math.ceil(e/n)*n,_e=(e,n)=>hn(Math.max(a.width,pe(e)),Math.max(a.height,pe(n))),Re=(e,n=1,r=a.width,s=Ze.step)=>{let i=0,u=r;for(let S=0;S<e.length;S+=2)i+=e[S]*e[S+1]*n,u=Math.max(u,e[S]);u=pe(Math.max(u,Math.min(Ze.side,Math.sqrt(i))),s);let o=0,b=0,w=0;for(let S=0;S<e.length*n;S+=2){let U=S%e.length;o+e[U]>u&&(b+=w,o=w=0),o+=e[U],w=Math.max(w,e[U+1])}return{w:u,h:Math.min(b+w,Ze.side,Math.floor(Ze.most/u/s)*s)}},ke=()=>{let e=[...H].filter(s=>s.visible&&oa.get(s)?.clear===!1).map(({canvas:s})=>({w:s.width,h:s.height,b:s.getBoundingClientRect()})),n=[],r=0;for(;e.length;){let s=e.splice(-1),i=0;for(let{w:u,h:o,b}of s){i+=u*o;for(let w=e.length;w--;){let S=e[w].b;S.left<b.right&&S.right>b.left&&S.top<b.bottom&&S.bottom>b.top&&s.push(...e.splice(w,1))}}i<=r||(r=i,n=s.flatMap(({w:u,h:o})=>[u+u%2,o+o%2]))}return n},Lt=(e,n)=>{let r=e+e%2,s=n+n%2;if(_n.push(r,s),$e.x+r>a.width&&($e.y+=$e.row,$e.x=$e.row=0),r>a.width||$e.y+s>a.height){if(Yt.length&&(Ct(),++Hn>1&&!Le)){let{w:u,h:o}=Re(_n,2);_e(u,o)}$e.x=$e.y=$e.row=0,_e(r,s)}Yt.length||t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR]);let i={x:$e.x,y:$e.y};return $e.x+=r,$e.row=Math.max($e.row,s),i},Nt=e=>{Ct(),Hn&&e&&(ie=Re(_n)),Ot&&!e&&(jt=!0),Ot=!1,ka=Hn?ka+1:0,ie&&ka>=Ze.patience&&(_e(ie.w,ie.h),ie=null),Hn=_n.length=0},De=0,it=()=>{if(De=0,Ue||Cn)return;let e=2,n=2,r=new Set;for(let{canvas:s}of H)e=Math.max(e,s.width),n=Math.max(n,s.height),r.add(`${s.width}x${s.height}`);if(jt&&H.size){let s=Re(ke(),1,e,Ze.fit),i=pe(Math.max(n,s.h),Ze.fit);(!(s.w<=a.width&&i<=a.height)||s.w*i<a.width*a.height*(1-Ze.spare))&&hn(s.w,i)}else ie&&_e(ie.w,ie.h);ie=null,jt=Ot=!1,(!H.size||a.width*a.height>Ze.most&&pe(e)*pe(n)<=Ze.most)&&hn(pe(e),pe(n));for(let[s,i]of G)if(!r.has(i.of)){for(let u of[i.back,i.front])u&&(u.canvas.width=u.canvas.height=0);G.delete(s)}for(let[s,i]of y)oa.get(s)?.clear&&(t.deleteTexture(i.back.tex),t.deleteTexture(i.front.tex),y.delete(s));for(let s of Wn.keys())bo(s);for(let s of $.values())if(!s.since)for(let i of[s.was,s.next])t.deleteTexture(i.tex),i.tex=null,i.w=i.h=0;if(!H.size){for(let s of[m.clear,m.face,X])s.canvas.width=s.canvas.height=1;D.width=D.height=1,J.tex&&t.deleteTexture(J.tex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Fe.front),J.tex=null,J.w=J.h=0}},He=()=>{De||(De=window.setTimeout(it,Ze.rest))},qe=window.matchMedia("(prefers-reduced-motion: reduce)"),Ue=!1,mn=document.createElement("canvas");mn.width=mn.height=1;let Ge=mn.getContext("2d",{willReadFrequently:!0}),Ca=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ra=new Map,ja=e=>{if(!Ge)return[1,1,1,1];let n=Ca.test(e)&&!/currentcolor/i.test(e),r=n?ra.get(e):void 0;if(r)return[r[0],r[1],r[2],r[3]];let s=document.createElement("span");s.style.color=e,document.body.appendChild(s);let i=getComputedStyle(s).color;s.remove(),Ge.clearRect(0,0,1,1),Ge.fillStyle=i,Ge.fillRect(0,0,1,1);let[u,o,b,w]=Ge.getImageData(0,0,1,1).data;return n&&(ra.size>400&&ra.clear(),ra.set(e,[u/255,o/255,b/255,w/255])),[u/255,o/255,b/255,w/255]},ce={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},fe={x:0,y:0,over:null,id:-1},lt=new Map,sa=!1,Ye=e=>e.canvas.parentElement,La=e=>!!e.blob&&Math.abs(fe.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(fe.y-(e.sy+e.blob.y))<=e.blob.hy,je=(e,n)=>{if((Math.abs(fe.x-n.sx)>n.hx||Math.abs(fe.y-n.sy)>n.hy)&&!La(n))return!1;if(n.free)return!0;let r=Ye(e);return!!r&&fe.over instanceof Node&&r.contains(fe.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},yt=e=>{let n=Ye(e);for(let[r,s]of lt){let i=Ye(r);if(r!==e&&!s.free&&r.visible&&n&&i&&i!==n&&n.contains(i)&&je(r,s))return!1}return!0},kn=e=>{let n=lt.get(e);return!n||e.follows||n.free||n.lent||n.press||n.key||ce.mix>0||$.get(e)?.due?!1:!(fe.over instanceof Node&&Ye(e)?.contains(fe.over))},Ut=(e,n,r)=>{let s=lt.get(e);if(!s)return!1;let i=s.press||s.key,u=ct.on&&i?ct.press:0;if(r){let o=s.glow.x!==u;return s.glow.x=u,s.glow.v=0,o}return en(s.glow,u,i?{omega:2*Math.PI/Math.max(ct.rise,.01),zeta:I(1-ct.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(ct.fade,.01),zeta:1},n)},Ve=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ut=new Map,Ka=(e,n=!1)=>{if(n)return{...Ka(e),...Ns};if(e<=0)return Na;if(e>=1)return To;let r={...Na};for(let s of Object.keys(r))r[s]=Je(Na[s],To[s],e);return r},Fa=(e,n,r,s,i,u=!1,o=!1)=>{let b=Ye(e);if(!b)return null;let w=ut.get(e);w||ut.set(e,w={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let S=b.getBoundingClientRect();w.glow.x<.08&&(w.spread.x=w.spread.v=0),w.x=n===void 0?0:I(n-(S.left+S.width/2),-S.width/2,S.width/2),w.y=r===void 0?0:I(r-(S.top+S.height/2),-S.height/2,S.height/2),w.choice=!!s,w.halo=u,w.brief=o,w.height=(s??i??b).offsetHeight,w.small=s?0:1-ro(2,2.4,(i??b).offsetWidth/Math.max(w.height,1));let U=Ka(w.small,w.brief),O=e.button===!0?1:e.flash??1;return w.level=Math.min(Math.max(w.glow.x,0)+(s?U.select:O),U.stack*O),w.hold=U.hold,we(),w},xs=(e,n,r)=>{let s=ut.get(e);if(!s)return!1;if(r){let S=s.glow.x!==0;return s.glow.x=s.glow.v=s.spread.x=s.spread.v=s.hold=0,S}let i=s.by!==-1||s.key||s.hold>0,u=s.hold>0;s.hold=Math.max(0,s.hold-n);let o=Ka(s.small,s.brief),b=en(s.glow,i?s.level:0,{omega:i?o.riseSpeed:o.fadeSpeed,zeta:1},n),w=en(s.spread,i||s.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},n);return u||b||w&&s.glow.x>.004},Ho=e=>{let n=ut.get(e);if(!n||n.glow.x<=.004)return;let r=Ka(n.small,n.brief),s=Math.max(.5,e.grow??1),i=I(n.spread.x),u=n.choice?r.selectReach+r.selectSpread*i:r.reach+r.spread*i;return{x:n.x/s,y:n.y/s,r:n.height*u,amount:Math.max(0,n.glow.x)*r.amount,blob:1,halo:n.halo?{around:"body",amount:r.halo}:void 0}},Jt=new Map,Wo=e=>{let n=Jt.get(e);return n||Jt.set(e,n={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),n},$o=(e,n)=>{let r=e.getBoundingClientRect();return{x:r.left+r.width/2-n.x.x,y:r.top+r.height/2-n.y.x}},Vo=(e,n)=>{n.by=null,e.held=!1},ws=(e,n,r)=>{let s=Jt.get(e);if(!s&&e.grow===void 0)return!1;let i=Ye(e);if(!i)return!1;let u=s??Wo(e);u.by&&(e.pull!==!0||!ye.on)&&Vo(e,u);let o=1,b=1,w=!1;if(r)u.x.x=u.x.v=u.y.x=u.y.v=u.driftX=u.driftY=0;else if(u.by||u.x.x!==0||u.y.x!==0||u.x.v!==0||u.y.v!==0||u.driftX!==0||u.driftY!==0){let Q=Math.max(i.offsetWidth,1),q=Math.max(i.offsetHeight,1),be=Math.max(Q,q),ve=be<=ye.smallUntil,At=0,mt=0,ge=u.by;if(ge){let Ee=$o(i,u),xe=ve?ge.nowX-ge.x-(Ee.x-ge.cx):ge.nowX-I(ge.nowX,Ee.x-Q/2,Ee.x+Q/2),Qt=ve?ge.nowY-ge.y-(Ee.y-ge.cy):ge.nowY-I(ge.nowY,Ee.y-q/2,Ee.y+q/2),Pa=ve?ye.smallReach+ye.smallReachPerPx*be:Math.min(ye.reachMax,ye.reach+ye.reachPerPx*be);At=Fr(xe,Pa,ye.resistance),mt=Fr(Qt,Pa,ye.resistance),n>0&&(u.driftX+=((Ee.x-ge.lastX)/n-u.driftX)*Math.min(1,n*ye.driftIn),u.driftY+=((Ee.y-ge.lastY)/n-u.driftY)*Math.min(1,n*ye.driftIn)),ge.lastX=Ee.x,ge.lastY=Ee.y}else u.driftX=Math.abs(u.driftX)<1?0:u.driftX*Math.exp(-n*ye.driftOut),u.driftY=Math.abs(u.driftY)<1?0:u.driftY*Math.exp(-n*ye.driftOut);let pt=ge?{omega:2*Math.PI/(ye.follow+ye.followPerPx*ge.size),zeta:1}:{omega:2*Math.PI/ye.release,zeta:1-ye.releaseBounce},et=en(u.x,At,pt,n),tt=en(u.y,mt,pt,n),zt=ve?ye.smallStretchMax:ye.stretchMax,bt=(Ee,xe,Qt)=>Math.min(zt,ye.stretch*Math.abs(Ee.x)/xe+ye.stretchPerSpeed*Math.abs(Ee.v)+ye.stretchPerDrift*Math.abs(Qt)),pn=bt(u.x,Q,u.driftX),$n=bt(u.y,q,u.driftY);o=(1+pn)/Math.sqrt(1+$n),b=(1+$n)/Math.sqrt(1+pn),w=!!ge||et||tt||u.driftX!==0||u.driftY!==0}let S=Math.abs(u.x.x)>.01||Math.abs(u.y.x)>.01,U=`${u.x.x.toFixed(3)}px`,O=`${u.y.x.toFixed(3)}px`,z=S?u.own?`calc(${u.own[0]} + ${U}) calc(${u.own[1]??"0px"} + ${O})`:`${U} ${O}`:"",T=e.grow??1,F=Math.abs(o-1)<1e-4&&Math.abs(b-1)<1e-4,L=F?T===1?"":T.toFixed(4):`${(T*o).toFixed(5)} ${(T*b).toFixed(5)}`;(z!==u.moved||L!==u.scaled)&&(w=!0),z!==u.moved&&(i.style.translate=u.moved=z),L!==u.scaled&&(i.style.scale=u.scaled=L);let P=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return P.x=S?u.x.x:0,P.y=S?u.y.x:0,P.sx=F?1:o,P.sy=F?1:b,w},fo=e=>{let n=ce.x-e.screenX,r=ce.y-e.screenY,s=Math.hypot(n,r),i=e.cursorLight||e.face?.follow?ce.mix:0;return{aim:i>0&&s>.5?Math.round(Math.atan2(r,n)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:i}},qo=(e,n)=>{let r=ct.on&&n.pointerLight!==!1?I(e.glow.x):0;if(r<=0)return null;let s=.2126*n.surface[0]+.7152*n.surface[1]+.0722*n.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(n.hx,n.hy),u=I(ct.size*2*i,ct.sizeMin,Math.max(ct.sizeMin,ct.sizeMax));return[e.x,e.y,u,r*I(Je(ct.strengthDark,ct.strength,ro(.25,.6,s)))]},Ja=4,Qa=Array.from({length:Ja},(e,n)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${n}]`)),vs=Array.from({length:Ja},(e,n)=>`uNearPair[${n}]`),ia=Qa[0].length*4+2,ho=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*I((1-(e.face?.kitLight??e.refraction.frost))/.4):0,ys=e=>{let n=e.reflection?I(e.reflection.height*Z.reach,Z.reachMin,Math.max(Z.reachMin,Z.reachMax)):0;return{deep:Math.max(.01,Z.depth)*Math.max(1,Math.min(e.hx,e.hy,n||1/0)),reach:ho(e)>0&&e.reflection?n:0,soft:Math.max(0,Z.soft)*n}},Yo=28,jo=new Set,Ft=new Map,mo=new Set,Za=!1,Ms=(e,n)=>{let r=Ye(e);if(!r||!n||n.width<2||n.height<2)return null;let s=n.scale&&n.scale>0?n.scale:1,i=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)),u=n.refraction?(n.band??0)*n.unit:0;return{v:e,m:n,host:r,g:s,sx:n.screenX,sy:n.screenY,x:n.screenX+n.bodyX*s,y:n.screenY,hx:Math.max(n.hx,.5*n.unit)*s,hy:Math.max(n.hy,.5*n.unit)*s,r:i*s,fr:Math.min(Math.max(i,u),Math.max(0,Math.min(n.hx,n.hy)-.5))*s,rest:ua*n.unit*s,du:n.unit*s}},Ko=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,Jo=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,Es=(e,n,r,s,i)=>{let u=1/e.du,o=n.m,b=o.refraction,w=o.border?Math.max(0,o.borderWidth??1):0,S=o.border??o.color;i.push((n.x-e.sx)*u,(n.y-e.sy)*u,n.hx*u,n.hy*u),i.push(n.r*u,n.fr*u,Math.max(r*u,.001),Math.max(o.bevel,2)*n.du*u),i.push(o.color[0],o.color[1],o.color[2],b?I(b.frost):0),i.push(S[0],S[1],S[2],w>0?I(o.borderAlpha??1):0),i.push((b?.refract??0)*n.du*u,b?1:0,w*n.g*u,fo(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*n.du*u,o.shadowOffset*n.du*u,n.du*u);let U=ys(o),O=ho(e.m);i.push(U.deep*n.g*u,U.reach*n.g*u,U.soft*n.g*u,O>0?ho(o)/O:0);let z=o.glow??Ho(n.v);z?i.push((n.sx+z.x*n.g-e.sx)*u,(n.sy+z.y*n.g-e.sy)*u,z.r*n.g*u,Math.max(0,z.amount)):i.push(0,0,1,0);let T=lt.get(n.v),F=T?qo(T,o):null;F?i.push((n.sx+F[0]*n.g-e.sx)*u,(n.sy+F[1]*n.g-e.sy)*u,F[2]*n.g*u,F[3]):i.push(0,0,1,0);let[L,P]=[Jo(e.host),Jo(n.host)];i.push((L!==P?P>L:e.host.compareDocumentPosition(n.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,s)},Ts=e=>{let n=[],r=new Set;for(let o of H){if(o.button!==!0||!o.visible)continue;r.add(o);let b=e.get(o);b===void 0&&e.set(o,b=o.lens(!1));let w=Ms(o,b);w&&n.push(w)}mo=r;let s=new Set,i=new Set,u=new Set;for(let o of n){let b=[];for(let T of n){if(T===o)continue;let F=So(Math.min(o.rest,T.rest));if(F<=0)continue;let L=Math.max(Math.abs(T.x-o.x)-o.hx-T.hx,Math.abs(T.y-o.y)-o.hy-T.hy);if(L>=Math.max(F,Yo)||Ko(o)!==Ko(T)||o.host.contains(T.host)||T.host.contains(o.host))continue;if(L<Yo){let Q=W(o.m,!0,!1);jo.has(Q)||(jo.add(Q),zn(Q))}let P=F*(1-ro(.5,1,L/F));P>.05&&b.push({b:T,gap:L,k:P,join:(1-ro(F/4,F/2,L))*I(tn.light)})}b.sort((T,F)=>T.gap-F.gap);let w=b.length?Ie.get(o.v):void 0;w&&(w.need=W(o.m,!0,cn(o.m,Math.min(window.devicePixelRatio||1,2))>0),!Qe(w.need)&&ln(w.need)&&t.flush());let S=[],U=[];for(let{b:T,k:F,join:L}of b.slice(0,Ja))Es(o,T,F,L,S),U.push(T.host);let O=Ft.get(o.v);((O?.length??0)!==S.length||S.some((T,F)=>T!==O[F]))&&s.add(o.v),S.length?(Ft.set(o.v,S),u.add(o.v)):Ft.delete(o.v);let z=o.v.near??[];(z.length!==U.length||U.some(T=>!z.includes(T)))&&(o.v.near=U.length?U:void 0,i.add(o.v))}for(let o of[...Ft.keys()])u.has(o)||(Ft.delete(o),s.add(o));return{changed:s,regrouped:i}},po={grain:32,most:.85},Ss=(e,n,r,s,i,u)=>{let o=n.refraction;if(!o?.part||u||o.tab||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length||e.button===!0&&tn.on&&Ft.get(e)?.length)return null;let b=n.unit,w=o.magnify>=0?1:1/(1+o.magnify),S=Math.max(n.hx,b/2)+2,U=Math.max(n.hy,b/2)+2,O=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*b,z=Math.log2(Math.max(b*r/2.27,.001)),T=Math.max(o.blurCenter,o.blurEdge)+z;if(n.face){let ve=Math.max(0,n.face.frost??0);O=Math.max(O,Math.max(16,Math.min(S,U)/2)+2.5*ve),T=Math.max(T,Math.log2(Math.max(ve*.8*r,1))-.5,Math.max(z,0)+1.4)}let F=2**(Math.ceil(Math.max(T,0))+2)+4,L=(ve,At,mt)=>{let ge=Math.max(0,Math.floor(I(ve*r,0,mt)-F)),pt=Math.min(mt,Math.ceil(I(At*r,0,mt)+F)),et=Math.min(mt,Math.ceil((pt-ge)/po.grain)*po.grain);return[Math.max(0,Math.min(ge,mt-et)),et]},[P,Q]=L(n.cx+Math.min(0,w*(n.bodyX-S))-O,n.cx+Math.max(0,w*(n.bodyX+S))+O,s),[q,be]=L(n.cy-w*U-O,n.cy+w*U+O,i);return Q*be<po.most*s*i?{x:P,y:q,w:Q,h:be}:null},Rs=(e,n)=>!e||!!n&&e.x<=n.x&&e.y<=n.y&&e.x+e.w>=n.x+n.w&&e.y+e.h>=n.y+n.h,Aa={pad:3,most:.85},ks=(e,n,r,s,i,u)=>{if(i||u||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,b=Math.max(e.hx/o,.5),w=Math.max(e.hy/o,.5),S=b,U=w,O=w;if(e.face){let be=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;S=b+be,U=w+be,O=w+be}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let be=e.shadowSoftness,ve=e.shadowOffset;if(!(be>0)||!Number.isFinite(ve))return null;S=Math.max(S,b+1.5*be),U=Math.max(U,w+Math.max(0,be-ve,1.5*be-1.6*ve)),O=Math.max(O,w+Math.max(0,be+ve,1.5*be+1.6*ve))}let z=o*n,T=(e.cx+e.bodyX)/o,F=e.cy/o,L=Math.max(0,Math.floor((T-S)*z)-Aa.pad),P=Math.min(r,Math.ceil((T+S)*z)+Aa.pad),Q=Math.max(0,Math.floor((F-U)*z)-Aa.pad),q=Math.min(s,Math.ceil((F+O)*z)+Aa.pad);return P>L&&q>Q&&(P-L)*(q-Q)<Aa.most*r*s?{x:L,y:Q,w:P-L,h:q-Q}:null},Cs=(e,n,r)=>{let s=(i,u,o)=>I(Math.round(i*r),u,u+o);return e.map(i=>{let u=s(i.x,n.x,n.w),o=s(i.y,n.y,n.h);return{x:u,y:o,w:s(i.x+i.w,n.x,n.w)-u,h:s(i.y+i.h,n.y,n.h)-o}}).filter(i=>i.w>0&&i.h>0)},Qo={after:3,most:25e5},Wn=new Map,Zo=t.createFramebuffer(),Ls=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...Qa.flatMap(e=>e.filter(n=>/Glow|Light/.test(n)))]),Fs=new Set([...Qa.flatMap(e=>e.filter(n=>/Look/.test(n)))]),As=e=>{if(e.length!==Xe.length)return!1;for(let n=0;n<ht.length;n++){let r=n*4;if(!(e[r]===Xe[r]&&e[r+1]===Xe[r+1]&&e[r+2]===Xe[r+2]&&(e[r+3]===Xe[r+3]||Fs.has(ht[n])))&&!Ls.has(ht[n]))return!1}return!0},bo=e=>{let n=Wn.get(e);n&&(t.bindFramebuffer(t.FRAMEBUFFER,Zo),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,null,0,0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,dt),t.deleteTexture(n.tex),Wn.delete(e))},Bs=(e,n,r,s,i,u)=>{let o=u>0||!!n.blob||(n.droplet?.r??0)>0||!!n.droplets?.length,b=Math.max(n.hx,n.unit/2),w=Math.max(n.hy,n.unit/2),S=P=>Math.max(0,2*Math.floor(P/2)-2),U=o?0:S((n.cx+n.bodyX-b)*r),O=o?0:S(i-(n.cy+w)*r),z=(o?s:Math.min(s,Math.ceil((n.cx+n.bodyX+b)*r)+2))-U,T=(o?i:Math.min(i,Math.ceil(i-(n.cy-w)*r)+2))-O;if(!(z>0&&T>0))return;let F=Wn.get(e);if(F&&(F.w!==z||F.h!==T))bo(e);else if(F)return F.x=U,F.y=O,F;let L=z*T;for(let P of Wn.values())L+=P.w*P.h;if(!(L>Qo.most))return F={tex:t.createTexture(),x:U,y:O,w:z,h:T,colours:0},t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,F.tex),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,z,T,3),Wn.set(e,F),F},Ps=(e,n,r,s,i=!1,u=!1)=>{if(Ue)return;e.canvas.settle&&Ct();let o=s!==void 0?s:e.lens(n),b=oa.get(e);if(b||oa.set(e,b={sent:[],box:"",still:0}),!o||o.width<2||o.height<2){b.clear||(Kt(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),b.clear=!0,b.sent.length=0;return}if(!e.parts&&!En&&rt())return En=e.dirty=!0,we();let w=o.face&&o.width*o.height>4e4?1.5:2,S=Math.min(window.devicePixelRatio||1,w);if(Ae.has(e)&&qa(e,W(o,e.button===!0&&!!Ft.get(e)?.length,cn(o,S)>0)))return;let U=`${o.left}|${o.top}|${o.width}|${o.height}`;if(U!==b.box){b.box=U;let h=e.canvas.style;h.left=`${o.left}px`,h.top=`${o.top}px`,h.width=`${o.width}px`,h.height=`${o.height}px`}let O=Math.max(2,Math.round(o.width*S)),z=Math.max(2,Math.round(o.height*S));(e.canvas.width!==O||e.canvas.height!==z)&&(Kt(e),e.canvas.width=O,e.canvas.height=z,b.sent.length=0);let T=o.unit,F=o.refraction,L=!0,P,Q,q=!1,be=!!F&&F.front!==!1&&F.paint.length>1,ve=se(o,S),At=F?.part?Ss(e,o,S,O,z,ve):null;if(F){P=y.get(e),P||y.set(e,P={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let h=performance.now(),Ne=P.w===O&&P.h===z&&P.skip===ve,Ke=Rs(P.held,At);ce.active&&Math.abs(ce.x-o.screenX)<=o.width/2+Ht.reach&&Math.abs(ce.y-o.screenY)<=o.height/2+Ht.reach&&(P.near=h);let xt=u&&h-P.near>Ht.after;if(L=!r&&Ne&&Ke&&(i||xt||h-P.at<Et),!L){let Xt=ve?Math.max(2,Math.ceil(O/2**ve)):O,_t=ve?Math.max(2,Math.ceil(z/2**ve)):z,ze=ae(Xt,_t,be?O:0,be?z:0,`${O}x${z}`);ze.back.ctx.setTransform(1,0,0,1,0,0),ze.back.ctx.clearRect(0,0,Xt,_t),ve?ze.back.ctx.setTransform(Xt/o.width,0,0,_t/o.height,0,0):ze.back.ctx.setTransform(S,0,0,S,0,0),be&&ze.front&&(ze.front.ctx.setTransform(1,0,0,1,0,0),ze.front.ctx.clearRect(0,0,O,z),ze.front.ctx.setTransform(S,0,0,S,0,0));let Oa=Ne&&Ke&&(!be||!!P.front.tex&&P.front.w===O&&P.front.h===z),jn=F.paint(ze.back.ctx,(ze.front??R).ctx,Oa);L=(jn===!1||jn==="same")&&Ne&&Ke,jn==="same"&&(P.at=h),L||(Q=ze,q=be&&!(Oa&&jn==="back"),P.w=O,P.h=z,P.skip=ve,P.at=h)}}Xe.length=ht.length=Rn.length=0;let mt=F?I((1-(o.face?.kitLight??F.frost))/.4):0,ge=o.strength*Math.max(0,o.tune?.mirror??1)*mt,pt=!!o.face&&o.face.kitLight===void 0,et=pt||ge>.001?o.reflection:void 0;if(n&&o.reflection&&!et){let h=$.get(e);h&&(h.due=!0)}let tt,zt=!1,bt,pn=-1;if(et){let h=$.get(e);h||(Z.fade>0&&Y(),$.set(e,h={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),bt=h;let Ne=h,Ke=I(et.height*Z.reach,pt?84:Z.reachMin,Math.max(Z.reachMin,Z.reachMax,pt?84:0)),xt=Math.max(2,Math.ceil((o.width+2*Ke)*K)),Xt=Math.max(2,Math.ceil((o.height+2*Ke)*K)),_t=performance.now();if((n||et.live&&r||h.w!==xt||h.h!==Xt||h.reach!==Ke)&&(h.due=!0),!(h.due&&h.w&&e.around==="moving"&&!et.live)){if(h.due&&h.w&&Le&&!et.live&&_t-h.at<re)h.busy=!0;else if(h.due&&h.w&&_t-h.at<oe)h.timer||(h.timer=window.setTimeout(()=>{Ne.timer=0,$.get(e)===Ne&&(e.repaint=!0,we())},oe-(_t-h.at)));else if(h.due){h.due=!1,(X.canvas.width!==xt||X.canvas.height!==Xt)&&(X.canvas.width=xt,X.canvas.height=Xt);let ze=X.ctx;ze.setTransform(1,0,0,1,0,0),ze.clearRect(0,0,xt,Xt),ze.setTransform(K,0,0,K,Ke*K,Ke*K),et.paint(ze,Ke),tt=h,h.since&&_t-h.since>=h.over&&me(h);let Oa=Math.max(0,et.live?Math.min(Z.fade,oe):Z.fade),jn=h.pic.tex!==null&&h.w===xt&&h.h===Xt&&h.reach===Ke,Mo=Oa>0?ft(X.canvas):null;jn&&Mo&&h.glance&&Be(Mo,h.glance)&&Y()?(zt=!0,h.since=_t,h.over=Oa,h.even=!!et.live,h.dx=(o.left-h.left)*K/xt,h.dy=-(o.top-h.top)*K/Xt):jn||(h.since=0),h.glance=Mo,h.w=xt,h.h=Xt,h.at=_t,h.left=o.left,h.top=o.top,h.reach=Ke,A.push(h),L=!1}}if(h.since){L=!1;let ze=(_t-h.since)/h.over;pn=ze>=1?1:h.even?ze:.5-.5*Math.cos(Math.PI*ze),ze<1&&he.add(e)}E("uAroundBox",(h.left-o.left-h.reach)/T,(h.top-o.top-h.reach)/T,h.w/K/T,h.h/K/T),E("uAroundScale",K*T),E("uReach",Ke/T)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",F?1:0),E("uRefract",F?.refract??0),E("uMag",F?.magnify??0),E("uDisp",F?.dispersion??0),E("uBlurCenter",F?.blurCenter??0),E("uBlurEdge",F?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(T*S/2.27,.001))),E("uFrost",F?.frost??0),E("uBackSkip",ve),E("uFrostBlur",Math.max(0,F?.blur??0)/T),E("uFrostMix",I(F?.blurMix??1));let $n=Math.max(0,F?.radial??0);E("uRadial",$n&&$n*window.innerWidth/T,$n&&$n*window.innerHeight/T);let Ee=F?.bezel&&F.bezel.depth>0?F.bezel:void 0;E("uBezel",Ee?Ee.depth/T:0,Ee?Ee.bend/T:0,Ee?I(Ee.zoom??1,.25,8):1,Ee?Math.max(0,Ee.split??0):0),E("uBezelShine",Ee?I(Ee.shine??0):0);let xe=o.face;if(xe||F?.tab||o.frame){let h=o.frame;E("uFrame",h?.shine??0,h?.sheen??0,h?.hairline??0,h?.hairlineCap??0),E("uFrameOn",I(h?.body??0),h?1:0),E("uTab",F?.tab?.lift??0,F?.tab?.size??0,F?.tab?.zoom??1,F?.tab?.dark?1:0),E("uFace",xe?.lift??0,xe?.gain??0,xe?.curve??0,xe?.saturation??0),E("uFaceBend",xe?.bezel??0,xe?.pull??0,I(xe?.dim??0),xe?.gamma??1),E("uFaceLight",xe?.shine??0,xe?.sheen??0,xe?.hairline??0,xe?.hairlineCap??0),E("uFaceMore",I(xe?.share??1),Math.max(0,xe?.frost??F?.blur??0)/T,Math.max(1,xe?.spread??3)/T);let Ne=xe?.tint;E("uFaceTint",Ne?.color[0]??0,Ne?.color[1]??0,Ne?.color[2]??0,I(Ne?.alpha??0)),E("uFaceMade",xe?.split??0,xe?.squircle?1:I(h?.body??0)),E("uFaceAim",xe?.kitLight!==void 0?-1:(xe?.follow??0)*fo(o).mix),E("uFaceCast",xe?.shadow.y??0,xe?.shadow.sigma??1,xe?.shadow.alpha??0,F?.tab?.px??1)}E("uCssPx",1/T),E("uSize",O,z),E("uRoom",Math.max(0,o.room?.x??0)*S,Math.max(0,o.room?.top??0)*S),E("uUnit",T*S),E("uDevicePx",1/(T*S)),E("uCenter",o.cx/T,o.cy/T),E("uHalf",Math.max(o.hx/T,.5),Math.max(o.hy/T,.5));let Qt=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/T);E("uRadius",Qt);let Pa=F?Ee?Ee.depth/T:o.band??0:0;E("uBand",Pa);let Da=h=>Math.min(Math.max(h,Pa),Math.max(0,(Math.min(o.hx,o.hy)-.5)/T));E("uFieldRadius",Da(Qt));let[br,gr,xr,wr]=o.corners?o.corners.map(h=>Math.max(0,Math.min(h,o.hx-.5,o.hy-.5)/T)):[Qt,Qt,Qt,Qt];E("uCorners",br,gr,xr,wr),E("uFieldCorners",Da(br),Da(gr),Da(xr),Da(wr)),E("uBodyX",o.bodyX/T),E("uDrop",(o.droplet?.x??0)/T,(o.droplet?.r??0)/T,(o.droplet?.k??0)/T);let la=o.droplets,vr=la?Math.min(Ar.length,la.length):0;E("uDropCount",vr);for(let h=0;h<vr;h++)E(Ar[h],la[h].x/T,la[h].y/T,la[h].r/T,la[h].k/T);let nt=o.blob;E("uBlob",(nt?.x??0)/T,(nt?.y??0)/T,(nt?.hx??0)/T,(nt?.hy??0)/T),E("uBlobShape",(nt?.r??0)/T,(nt?.k??0)/T),E("uBlobNeck",(nt?.neck?.x??0)/T,(nt?.neck?.w??0)/T),E("uBlobFade",nt?.fade?.amount??0,nt?.fade?.reach??.5);let Zt=nt?.material;E("uBlobMat",I(Zt?.frost??0),Math.max(0,Zt?.blur??0)/T,Math.max(.05,Zt?.bendCurve??1.6),.35*Math.max(.05,Zt?.bendDepth??1)),E("uBlobLine",Math.max(0,Zt?.borderWidth??0)/T,I(Zt?.borderAlpha??0),Zt?1:0,I(Zt?.borderShade??1));let wo=Zt?.color??o.color;E("uBlobLook",wo[0],wo[1],wo[2],Math.max(0,Zt?.saturation??o.tune?.saturation??1)),E("uBevel",Math.max(o.bevel,2));let It=o.tune??{};E("uRim",.55*o.strength*(It.rim??1)),E("uCaustic",.08*o.strength*(It.caustic??1)),E("uInner",.1*o.strength*(It.inner??1)),E("uTopRefl",.3*o.strength*(It.reflection??1)),E("uTopBase",.02*o.strength*(It.reflection??1)),E("uRimWidth",Math.max(.05,It.rimWidth??1)),E("uFresnel",.02*(It.fresnel??1));let yr=o.reflection?I(o.reflection.height*Z.reach,Z.reachMin,Math.max(Z.reachMin,Z.reachMax)):0,Gs=Math.max(.01,Z.depth)*Math.max(1,Math.min(o.hx,o.hy,yr||1/0))/T;E("uMirror",I(Z.line)*ge,Z.band*ge,Gs,I(Z.dim)),E("uSoft",Math.max(0,Z.soft)*yr/T);let vo=Math.max(Z.near+Z.mid+Z.far,.001);E("uSeen",Z.near/vo,Z.mid/vo,Z.far/vo,Math.max(0,Z.gain)),E("uBounce",Math.max(0,Z.bounce),I(Z.tint)*mt),E("uFall",Math.max(.05,Z.fall)),E("uUnder",Math.max(0,Z.under),Math.max(Z.under+.001,Z.underFull)),E("uBendCurve",Math.max(.05,It.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,It.bendDepth??1)),E("uSaturation",Math.max(0,It.saturation??1)),E("uFrostEdge",Math.max(.05,It.frostEdge??1)),E("uShadow",o.shadow*o.strength),E("uShadowSoft",o.shadowSoftness),E("uShadowOffset",o.shadowOffset),E("uShadowFlush",o.shadowFlush?1:0),E("uSurface",...o.surface),E("uColor",...o.color),E("uEdgeClear",o.edgeClear),E("uBorder",...o.border??o.color);let yo=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;E("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+yo)/T:0),E("uOutline",...o.outline?.color??o.color,yo?I(o.outline.alpha):0),E("uOutlineWidth",yo/T),E("uBorderAlpha",I(o.borderAlpha??1));let{aim:Mr,mix:Os}=fo(o);E("uLightDir",Math.cos(Mr),Math.sin(Mr)),E("uLightMix",Os);let bn=o.glow??Ho(e);E("uGlow",(bn?.x??0)/T,(bn?.y??0)/T,(bn?.r??0)/T,Math.max(0,bn?.amount??0)),E("uGlowHalo",bn?.halo?bn.halo.around==="blob"&&nt?2:1:0,I(bn?.halo?.amount??0)),E("uGlowBlob",I(bn?.blob??1));let Te=lt.get(e),Ln=o.lightOf&&o.lightOf!==e?lt.get(o.lightOf):void 0;if(Te&&(Te.lent=!!Ln),Ln)Te={...Ln,x:Ln.x+Ln.sx-Ln.bodyX-o.screenX,y:Ln.y+Ln.sy-o.screenY};else if(ct.on&&o.pointerLight!==!1){if(!Te){let Ne=Ye(e);Te={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ne&&getComputedStyle(Ne).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},lt.set(e,Te)}Te.sx=o.screenX+o.bodyX,Te.sy=o.screenY,Te.hx=o.hx,Te.hy=o.hy,Te.bodyX=o.bodyX,Te.blob=nt?{x:nt.x,y:nt.y,hx:nt.hx,hy:nt.hy}:null;let h=Te.press||fe.id!==-1&&je(e,Te)&&yt(e);h!==Te.press&&(sa=!0,h&&(Te.x=fe.x-o.screenX,Te.y=fe.y-o.screenY,Te.onBlob=La(Te)&&(Math.abs(fe.x-Te.sx)>Te.hx||Math.abs(fe.y-Te.sy)>Te.hy))),Te.press=h}let Ga=Te?qo(Te,o):null;Ga?E("uLight",Ga[0]/T,Ga[1]/T,Ga[2]/T,Ga[3]):E("uLight",0,0,1,0);let Fn=e.button===!0&&tn.on?Ft.get(e):void 0,Vn=Fn?Math.min(Ja,Fn.length/ia):0;E("uNearCount",Vn),Vn&&E("uNearFade",Math.max(.01,tn.lightFade));for(let h=0;h<Vn;h++){let Ne=Qa[h];for(let Ke=0;Ke<Ne.length;Ke++){let xt=h*ia+Ke*4;E(Ne[Ke],Fn[xt],Fn[xt+1],Fn[xt+2],Fn[xt+3])}E(vs[h],Fn[h*ia+ia-2],Fn[h*ia+ia-1])}for(let h of o.shows??[])E("uShows",h.x,h.y,h.w,h.h);if(L&&b.sent.length===Xe.length&&Xe.every((h,Ne)=>h===b.sent[Ne]))return;b.still=!Q&&o.face&&o.face.bezel>0&&(o.face.share??1)>=1&&!((F?.tab?.lift??0)>0)&&As(b.sent)?b.still+1:0,b.sent=Xe.slice(),b.clear=!1;let qn=Lt(O,z);t.activeTexture(t.TEXTURE0);let oo=!!F&&!Ce(o,S,Vn);P&&Q?P.held=p(P.back,Q.back.canvas,!0,At,oo,o.face?m.face:m.clear):t.bindTexture(t.TEXTURE_2D,P?.back.tex??Fe.back),P?.back.tex&&(oo&&!Q&&!P.levels&&(t.generateMipmap(t.TEXTURE_2D),b.still=0),(oo||Q)&&(P.levels=oo)),t.activeTexture(t.TEXTURE1),P&&Q?.front&&q?p(P.front,Q.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,be&&P?.front.tex||Fe.front),tt&&zt?([tt.pic,tt.was]=[tt.was,tt.pic],t.activeTexture(t.TEXTURE5),p(tt.next,X.canvas,!0)):tt&&(t.activeTexture(tt.since?t.TEXTURE5:t.TEXTURE2),p(tt.since?tt.next:tt.pic,X.canvas,!0)),bt?.since&&(pn>=1?me(bt):_(bt,pn)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,bt?.pic.tex||Fe.back);let gn=cn(o,S),Er=gn?Math.ceil(O/gn)+1:0,Tr=gn?Math.ceil(z/gn)+1:0,Sr=gn>0&&rn(Er,Tr),Oe=xa(W(o,Vn>0,Sr));if(!Oe)return pr(t.isContextLost()?void 0:null);wa(Oe),Ya(Oe);let Rr=Wn.get(e);Rr&&!b.still&&(Rr.colours=0);let gt=b.still>=Qo.after&&Oe.keptAt?Bs(e,o,S,O,z,Vn):void 0,Yn=gt?.colours===3;if(Oe.reads&&!Yn&&(t.uniform3f(Oe.keptAt,0,0,0),Oe.reads=!1),Sr&&!Yn){let h=1/(gn*J.w),Ne=1/(gn*J.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Fe.front),t.bindFramebuffer(t.FRAMEBUFFER,J.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Er,Tr),t.uniform4f(Oe.frostPassAt,1,gn,h,Ne),t.uniform2f(Oe.origin,0,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,J.tex),t.uniform4f(Oe.frostPassAt,2,gn,h,Ne),Oe.frostPassHeld=2}else Oe.frostPassHeld&&(t.uniform4f(Oe.frostPassAt,0,1,0,0),Oe.frostPassHeld=0);gt&&!Yn&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,dt),t.bindFramebuffer(t.FRAMEBUFFER,Zo),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,gt.tex,0,gt.colours++),t.viewport(-gt.x,-gt.y,O,z),t.uniform3f(Oe.keptAt,gt.colours,gt.x,gt.y),t.uniform2f(Oe.origin,-gt.x,-gt.y),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),Oe.reads=!0),(Yn||Oe.reads)&&(Yn&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,gt.tex)),t.uniform3f(Oe.keptAt,Yn?4:0,gt?.x??0,gt?.y??0),Oe.reads=Yn);let kr=ks(o,S,O,z,Vn,!!bn?.halo)??{x:0,y:0,w:O,h:z},Cr=o.shows?Cs(o.shows,kr,S):[kr];t.uniform2f(Oe.origin,qn.x,qn.y),t.viewport(qn.x,qn.y,O,z),t.enable(t.SCISSOR_TEST);for(let h of Cr)t.scissor(qn.x+h.x,qn.y+z-h.y-h.h,h.w,h.h),t.drawArrays(t.TRIANGLES,0,3);t.disable(t.SCISSOR_TEST),Oe.warm=!0,Yt.push({v:e,...qn,w:O,h:z,only:Cr}),e.canvas.settle=Ct,e.drawn?.()},er=new WeakSet,go=(...e)=>{try{Ps(...e)}catch(n){er.has(e[0])||console.error("[liquid-glass] a glass could not be drawn",n),er.add(e[0]);let r=[m.clear.canvas,m.face.canvas,X.canvas,D];for(let s of G.values())for(let i of[s.back,s.front])i&&r.push(i.canvas);for(let s of r)s.width=s.height=0;m.clear=v(),m.face=v(),X=v(),D=document.createElement("canvas"),ne=D.getContext("2d",{willReadFrequently:!0}),G.clear()}},Ba=new Set,tr=e=>{let n=!1;for(let r of[...Ba])r(e)?n=!0:Ba.delete(r);return n},eo=!1,to=0,nr=e=>{let n=to?Math.min((e-to)/1e3,.03333333333333333):.016666666666666666;to=e,eo=tr(n),eo?requestAnimationFrame(nr):to=0},ar=()=>{eo||!Ba.size||(eo=!0,requestAnimationFrame(nr))},Cn=0,no=0,Ds=e=>{if(Cn=0,Ue)return;for(let L of Ie.keys()){let P=L.visible?Qe(Tn(L)):void 0;P?.ready===void 0&&P&&un(P)&&na(P)}Ae.clear();let n=no?Math.min((e-no)/1e3,1/30):1/60;no=e;let r=qe.matches,s=!1;for(let L of H)if(L.visible&&L.trackCursor!==!1){s=!0;break}let i=ce.active&&!r&&s?1:0,u=ce.mix;ce.mix+=(i-ce.mix)*Math.min(1,n*6),Math.abs(ce.mix-i)<.002&&(ce.mix=i);let o=s&&(ce.moved||ce.mix!==u),b=ce.slid;ce.moved=ce.slid=!1;let w=s&&ce.mix!==i;Le=Pe||w,tr(n)&&(w=Le=!0);let S=tn.on;if(!S&&Ft.size){for(let L of Ft.keys())L.near=void 0,L.dirty=!0;Ft.clear()}let U=[],O=!1,z=!1,T=Za;Za=!1;for(let L of H){if(Ie.size&&co(L,e)){L.visible&&(z=!0);continue}let P=L.step(n,r),Q=ws(L,n,r),q=P||Q,be=Ut(L,n,r),ve=xs(L,n,r),At=be||ve;(q||At)&&(w=Le=!0);let mt=S&&L.button===!0;mt&&L.visible!==mo.has(L)&&(T=!0);let ge=he.delete(L);if(!L.visible)continue;let pt=L.repaint===!0;if(L.around==="changed"){let zt=$.get(L);zt&&O?z=!0:(L.around=void 0,zt&&(O=ge=zt.due=!0))}let et=b&&!o&&kn(L),tt=o&&L.trackCursor!==!1||b&&!et;if(et&&mt&&(T=!0),q||At||L.dirty||pt||tt||ge){let zt=!(q||At||L.dirty||pt||tt),bt=L.dirty;L.dirty=!1,L.repaint=!1;let pn=!(q||At||bt||pt);if(mt?U.push({v:L,refresh:bt,repaint:q||bt||pt,kept:zt,lightOnly:pn}):go(L,bt,q||bt||pt,void 0,zt,pn),Ue)return}}if(S&&(U.length||T)){let L=new Map;for(let q of U)L.set(q.v,q.v.lens(q.refresh));let{changed:P,regrouped:Q}=Ts(L);for(let q of U)go(q.v,q.refresh,q.repaint||Q.has(q.v),L.get(q.v),q.kept,q.lightOnly&&!P.has(q.v)&&!Q.has(q.v));for(let q of P)q.visible&&!Ie.has(q)&&!U.some(be=>be.v===q)&&go(q,!1,Q.has(q),L.get(q))}if(Nt(w),sa&&(w=!0),sa=!1,w)for(let L of A)L.busy=!0;if(A.length=0,Pe=w,w)we();else{Cn||(no=0);let L=!1;for(let[P,Q]of $)Q.busy&&(Q.busy=!1,Q.due=!0,Q.at=0,P.repaint=!0,L=!0);L&&we()}(he.size||z)&&we(),Cn||He();let F=Ie.size>0&&rt();Dt&&!F&&st(),Dt=F},we=()=>{!Cn&&!Ue&&(Cn=requestAnimationFrame(Ds))},ao=()=>{for(let e of H)e.dirty=!0;we()},or=120,Mt={at:0,timer:0,boxes:new Set,beside:new Set},rr=()=>{let e=or-(performance.now()-Mt.at);if(e>1){Mt.timer=window.setTimeout(rr,e);return}Mt.timer=0,Mt.boxes.clear();let n=!1;for(let r of Mt.beside)H.has(r)&&(r.around="changed",n=!0);Mt.beside.clear(),n&&we()};window.addEventListener("scroll",e=>{let n=e.target instanceof Element?e.target:null;if(!(!n||!$.size)){if(!Mt.boxes.has(n)){Mt.boxes.add(n);let r;for(let[s,i]of $){if(!s.visible||!i.w||Mt.beside.has(s)||n.contains(s.canvas))continue;r??(r=n.getBoundingClientRect());let u=s.canvas.getBoundingClientRect();r.right>u.left-i.reach&&r.left<u.right+i.reach&&r.bottom>u.top-i.reach&&r.top<u.bottom+i.reach&&(Mt.beside.add(s),s.around="moving")}}Mt.at=e.timeStamp,Mt.timer||(Mt.timer=window.setTimeout(rr,or))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;ce.x=e.clientX,ce.y=e.clientY,ce.active=!0;let n=!1;for(let r of H)if(r.visible&&r.trackCursor!==!1){n=!0;break}n&&(ce.moved=!0,we())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ce.active=!1;let e=!1;for(let n of H)if(n.visible&&n.trackCursor!==!1){e=!0;break}e&&(ce.moved=!0,we())}),window.addEventListener("pointerdown",e=>{if(!ye.on||e.button!==0||qe.matches||!(e.target instanceof Node)||Eo.has(e))return;let n=null,r=null;for(let u of H){let o=Ye(u);if(!(u.pull!==!0||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Jt.get(u)?.by)return;(!r||r.contains(o))&&(n=u,r=o)}}if(!n||!r)return;let s=Wo(n);if(!s.moved){let u=getComputedStyle(r).translate;s.own=!u||u==="none"?null:u.split(" ")}let i=$o(r,s);s.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(r.offsetWidth,r.offsetHeight)},s.driftX=s.driftY=0,n.held=!0,we()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let n of Jt.values())n.by?.id===e.pointerId&&(n.by.nowX=e.clientX,n.by.nowY=e.clientY,we())},{passive:!0,capture:!0});let sr=e=>{for(let[n,r]of Jt)r.by?.id===e.pointerId&&(Vo(n,r),we())};window.addEventListener("pointerup",sr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",sr,{passive:!0,capture:!0});let ir=()=>{ce.moved=!0,we()};window.addEventListener("pointermove",e=>{!ct.on||e.pointerId!==fe.id||(fe.x=e.clientX,fe.y=e.clientY,fe.over=e.target,ce.slid=!0,we())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!ct.on||e.button!==0||Eo.has(e)||(fe.x=e.clientX,fe.y=e.clientY,fe.over=e.target,fe.id=e.pointerId,ir())},{passive:!0,capture:!0});let lr=e=>{if(e.pointerId===fe.id){fe.id=-1,fe.over=null;for(let n of lt.values())n.press=!1;ir()}};window.addEventListener("pointerup",lr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",lr,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||Eo.has(e)||!(e.target instanceof Node))return;let n=e.target instanceof Element?e.target.closest(Ve):null,r=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,s=null,i=null;for(let o of H){let b=Ye(o);!b||b.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0||!!o.flash?!(o.pressArea??b).contains(e.target):!r||o.choices===!1||!o.visible||!b.contains(r))||(!i||i.contains(b))&&(s=o,i=b)}let u=s&&Fa(s,e.clientX,e.clientY,s.button===!0||s.flash?void 0:r??void 0);u&&(u.by=e.pointerId)},{passive:!0,capture:!0});let ur=e=>{for(let n of ut.values())n.by===e.pointerId&&(n.by=-1,we())};window.addEventListener("pointerup",ur,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ur,{passive:!0,capture:!0});let cr=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&e.repeat)return;if(!n){for(let b of ut.values())b.key=!1;return we()}let r=document.activeElement;if(!r)return;let s=r.closest(Ve),i=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,u=null,o=null;for(let b of H){let w=Ye(b);if(!(!w||w.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(b.button===!0){if(!r.contains(b.canvas))continue;let S=Fa(b);S&&(S.key=!0)}else i&&b.choices!==!1&&b.visible&&w.contains(i)&&(!o||o.contains(w))&&(u=b,o=w)}if(u&&i){let b=i.getBoundingClientRect(),w=Fa(u,b.left+b.width/2,b.top+b.height/2,i);w&&(w.key=!0)}we()};window.addEventListener("keydown",cr,!0),window.addEventListener("keyup",cr,!0),window.addEventListener("focusout",()=>{for(let e of ut.values())e.key=!1;we()},!0);let fr=e=>{if(e.key!==" "&&e.key!=="Enter")return;let n=e.type==="keydown";if(n&&(!ct.on||e.repeat))return;let r=document.activeElement;for(let[s,i]of lt){let u=n&&!i.free&&!!r&&r.contains(s.canvas);u&&!i.key&&!i.press&&(i.x=i.bodyX,i.y=0),i.key=u}we()};window.addEventListener("keydown",fr,!0),window.addEventListener("keyup",fr,!0),window.addEventListener("focusout",()=>{for(let e of lt.values())e.key=!1;we()},!0),new MutationObserver(ao).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ao).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ao),window.addEventListener("resize",ao,{passive:!0});let dr=new WeakSet,hr=()=>{let e=v();return e.canvas.width=e.canvas.height=1,e},xo=hr(),mr=null;Ua=e=>{if(dr.has(e))return!0;let n=t.getParameter(t.ACTIVE_TEXTURE);t.activeTexture(t.TEXTURE7),mr||t.bindTexture(t.TEXTURE_2D,mr=t.createTexture());try{return xo.ctx.drawImage(e,0,0,1,1,0,0,1,1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,xo.canvas),!t.isContextLost()}catch{return xo=hr(),!1}finally{t.activeTexture(n)}};let pr=e=>{if(!Ue){Ue=!0,Ua=null;for(let{v:n}of Yt)delete n.canvas.settle;Yt.length=0;for(let n of H)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,r]of Jt){let s=Ye(n);n.held=!1,s&&r.moved&&(s.style.translate=""),s&&r.scaled&&(s.style.scale="")}Jt.clear(),ar(),so=e}};a.addEventListener("webglcontextlost",()=>pr(void 0));for(let e of Hs.splice(0))aa(e,!0);return c||aa([]),{prepare:aa,add:e=>{H.add(e),dr.add(e.canvas),Za=!0,e.parts&&(aa(e.parts),Va(e)&&Ie.set(e,{since:0})),we()},remove:e=>{e.canvas.settle&&Ct(),delete e.canvas.shows,H.delete(e),He(),Ie.delete(e)&&st(),lt.delete(e),ut.delete(e),e.button===!0&&(Za=!0,we()),Ft.delete(e),mo.delete(e),e.near=void 0;let n=Jt.get(e);if(n){Jt.delete(e),e.held=!1;let i=Ye(e);i&&n.moved&&(i.style.translate=""),i&&n.scaled&&(i.style.scale="")}let r=$.get(e);r&&($.delete(e),he.delete(e),clearTimeout(r.timer),t.deleteTexture(r.pic.tex),t.deleteTexture(r.was.tex),t.deleteTexture(r.next.tex)),bo(e);let s=y.get(e);s&&(y.delete(e),t.deleteTexture(s.back.tex),t.deleteTexture(s.front.tex))},wake:we,light:(e,n)=>{e.button===!0||n?.press?Fa(e,void 0,void 0,void 0,n?.on,n?.press===!0&&e.button!==!0,n?.brief):Fa(e,void 0,void 0,n?.on??Ye(e)??void 0,void 0,!1,n?.brief)},lit:e=>(ut.get(e)?.glow.x??0)>.004||(lt.get(e)?.glow.x??0)>.004,drive:e=>(Ba.add(e),Ue?ar():we(),()=>{Ba.delete(e)}),awaits:e=>[...Ie.keys()].some(n=>n.visible&&Ye(n)===e),resolveColor:ja}}var so,Ua=null,Hs=[];function Dr(){return typeof window>"u"?null:(so===void 0&&(so=_s()),so)}var Ws=["TopLeft","TopRight","BottomRight","BottomLeft"];function Gr(a,t,l){let c=a.borderRadius;if(c&&!c.includes("%")&&!c.includes(" ")&&!c.includes("/"))return Math.min(parseFloat(c)||0,t/2,l/2);let f=a.borderTopLeftRadius;return!f.includes("%")&&!f.includes(" ")&&f===a.borderTopRightRadius&&f===a.borderBottomRightRadius&&f===a.borderBottomLeftRadius?Math.min(parseFloat(f)||0,t/2,l/2):Ws.map(d=>{let[v="0",x=v]=a[`border${d}Radius`].split(" ");return{x:Math.max(0,Jn(v,t)),y:Math.max(0,Jn(x,l))}})}var Yr=a=>typeof a=="number"?a>0:a.some(t=>t.x>0&&t.y>0),$s=(a,t)=>typeof a=="number"?Math.max(0,a-t):a.map(l=>({x:Math.max(0,l.x-t),y:Math.max(0,l.y-t)})),pa=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function xn(a,t){let l=[],c=0,f=0;for(let d=0;d<a.length;d++){let v=a[d];v==="("?c++:v===")"?c--:v===t&&c===0&&(l.push(a.slice(f,d)),f=d+1)}return l.push(a.slice(f)),l.map(d=>d.trim()).filter(Boolean)}var Jn=(a,t)=>a.endsWith("%")?t*parseFloat(a)/100:parseFloat(a)||0;function ca(a,t){if(!a)return t/2;let l=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(a);return l?t*Number(l[1])/100+(l[2]==="-"?-1:1)*Number(l[3]):/^-?[\d.]/.test(a)?Jn(a,t):a==="left"||a==="top"?0:a==="right"||a==="bottom"?t:t/2}function Ao(a,t,l){let[c,f,d,v]=xn(a," ");return v?[c==="right"?t-ca(f,t):ca(f,t),d==="bottom"?l-ca(v,l):ca(v,l)]:((c==="top"||c==="bottom"||f==="left"||f==="right")&&([c,f]=[f,c]),[ca(c,t),ca(f,l)])}var Or=new WeakMap,fa=null;function ha(a,t=""){let l=a instanceof HTMLCanvasElement;if(l&&Ua)return Ua(a);let c=l?void 0:Or.get(a);if(c&&c.key===t)return c.ok;let f=!1;try{fa??(fa=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})),fa&&(fa.drawImage(a,0,0,1,1),fa.getImageData(0,0,1,1),f=!0)}catch{fa=null}return l||Or.set(a,{key:t,ok:f}),f}var ko=new WeakMap;function Bo(a,t){if(a.complete)return a.naturalWidth>0;if(!t)return!1;let l=ko.get(a);if(!l){let c=l=new Set;ko.set(a,c),a.addEventListener("load",()=>{ko.delete(a),c.forEach(f=>f())},{once:!0})}return l.add(t),!1}var Vs=a=>{try{let t=new URL(a,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},io=new Map;function jr(a){let t=io.get(a);return t||(io.size>200&&io.clear(),t=new Image,Vs(a)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=a,io.set(a,t)),t}function Nr(a,t,l,c,f,d,v){let x=v.objectFit,M=f.w,m=f.h;if(x!=="fill"){let R=Math.min(f.w/l,f.h/c),B=x==="cover"?Math.max(f.w/l,f.h/c):x==="none"?1:x==="scale-down"?Math.min(1,R):R;M=l*B,m=c*B}let[g,p]=Ao(v.objectPosition,f.w-M,f.h-m),k=Yr(d)||M>f.w+.5||m>f.h+.5;k&&(a.save(),a.beginPath(),a.roundRect(f.x,f.y,f.w,f.h,d),a.clip()),a.drawImage(t,f.x+g,f.y+p,M,m),k&&a.restore()}var Ur=new WeakMap,zr=!1;function qs(a,t,l,c,f,d){if(zr)return;let v=`${l}|${d}|${Math.round(c.w)}x${Math.round(c.h)}`,x=Ur.get(t);if(!x||x.key!==v){let M=t.cloneNode(!0),m=[t,...t.querySelectorAll("*")],g=[M,...M.querySelectorAll("*")];m.forEach((k,R)=>{let B=getComputedStyle(k),G=g[R];G.removeAttribute("class"),G.style.fill=B.fill,G.style.stroke=B.stroke,G.style.animation="none"}),M.setAttribute("xmlns","http://www.w3.org/2000/svg"),M.setAttribute("width",String(c.w)),M.setAttribute("height",String(c.h)),M.style.color=l;let p=new Image;p.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(M))}`,x={key:v,image:p},Ur.set(t,x),t.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||Qr.add(p)}Bo(x.image,f)&&(ha(x.image)?a.drawImage(x.image,c.x,c.y,c.w,c.h):zr=!0)}function Ir(a,t){let l=[];for(let c of a){let f=xn(c," "),d=[];for(;f.length&&/^-?[\d.]+(%|px)$/.test(f[f.length-1]);)d.unshift(f.pop());if(!f.length)continue;let v=f.join(" ").replace(/currentcolor/gi,t);d.length||l.push({color:v,at:null,px:!1});for(let x of d)l.push({color:v,at:parseFloat(x),px:x.endsWith("px")})}return l.length>1?l:null}function Kr(a,t){let l=/^url\((['"]?)(.*)\1\)$/.exec(a);if(l)return{kind:"url",src:l[2]};let c=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(a);if(!c)return null;let f=!!c[1],d=xn(c[3],","),v=d[0]??"",x=v.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),M=x===""&&v!=="";if(c[2]==="linear"){let B=Math.PI,G="",ee=M;if(/^to\s/.test(x)){let ae=/top/.test(x)?"t":/bottom/.test(x)?"b":"",j=/left/.test(x)?"l":/right/.test(x)?"r":"";ae&&j?G=ae+j:B={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[ae||j]??Math.PI,ee=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(x)){let ae=parseFloat(x);B=x.endsWith("turn")?ae*Math.PI*2:x.endsWith("grad")?ae*Math.PI/200:x.endsWith("rad")?ae:ae*Math.PI/180,ee=!0}let te=Ir(ee?d.slice(1):d,t);return te&&{kind:"linear",repeating:f,stops:te,angle:B,corner:G}}let m=M||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(x),[g="",p="center"]=m?x.split(/\s*\bat\s+/):[],k=g.match(/-?[\d.]+(px|%)/g)??[],R=Ir(m?d.slice(1):d,t);return R&&{kind:"radial",repeating:f,stops:R,circle:/circle/.test(g)||k.length===1,extent:/(closest|farthest)-(side|corner)/.exec(g)?.[0]??"farthest-corner",size:k,at:p}}var lo=new Map;function Ys(a){let t=a.backgroundImage,l=/currentcolor/i.test(t)?`${t}|${a.color}`:t,c=lo.get(l);return c||(lo.size>300&&lo.clear(),c=xn(t,",").map(f=>Kr(f,a.color)),lo.set(l,c)),c}function Xr(a){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(a);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let l=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(a);return l?`${l[1]} / 0)`:a}function _r(a,t,l,c=1){let f=a.map(g=>g.at===null?null:g.px?g.at/Math.max(t,1e-6):g.at/100);f[0]===null&&(f[0]=0),f[f.length-1]===null&&(f[f.length-1]=1);for(let g=1;g<f.length;g++){if(f[g]===null){let p=g;for(;f[p]===null;)p++;let k=f[g-1],R=Math.max(f[p],k);for(let B=g;B<p;B++)f[B]=k+(R-k)*(B-g+1)/(p-g+1)}f[g]=Math.max(f[g],f[g-1])}let d=[];a.forEach((g,p)=>{let k=f[p],R=a[p-1],B=a[p+1],G=!pa(g.color),ee=G&&!!R&&pa(R.color),te=G&&!!B&&pa(B.color);ee&&d.push([k,Xr(R.color)]),te&&d.push([k,Xr(B.color)]),!ee&&!te&&d.push([k,g.color])});let v=d[0][0],x=d[d.length-1][0],M=x-v;if(l&&M>1e-4){let g=Math.floor(-v/M),p=Math.ceil((c-v)/M)-g;if(p>200)return null;let k=d;d=[];for(let R=g;R<g+p;R++)for(let[B,G]of k)d.push([B+R*M,G]);v+=g*M,x=v+p*M}let m=Math.max(x-v,.02/Math.max(t,1e-6));return{from:v,to:v+m,stops:d.map(([g,p])=>[Math.min(1,Math.max(0,(g-v)/m)),p])}}var Hr=(a,t)=>{for(let[l,c]of t)wn(l),wn(c),a.addColorStop(l,c)};function Jr(a,t,l,c){if(t.kind==="linear"){let B=t.angle;if(t.corner){let y=Math.atan2(c,l);B={tr:y,br:Math.PI-y,bl:Math.PI+y,tl:-y}[t.corner]??y}let G=Math.sin(B),ee=Math.cos(B),te=Math.abs(l*G)+Math.abs(c*ee),ae=_r(t.stops,te,t.repeating);if(!ae)return;let j=y=>l/2+G*te*(y-.5),se=y=>c/2-ee*te*(y-.5),Ce=a.createLinearGradient(j(ae.from),se(ae.from),j(ae.to),se(ae.to));Hr(Ce,ae.stops),a.fillStyle=Ce,a.fillRect(0,0,l,c);return}let[f,d]=Ao(t.at,l,c),v=[Math.abs(f),Math.abs(l-f)],x=[Math.abs(d),Math.abs(c-d)],M=t.extent.startsWith("closest")?Math.min:Math.max,m=M(...v),g=M(...x);if(t.size.length?(m=Jn(t.size[0],l),g=t.size[1]?Jn(t.size[1],c):m):t.circle?m=g=t.extent.endsWith("corner")?Math.hypot(m,g):M(m,g):t.extent.endsWith("corner")&&(m*=Math.SQRT2,g*=Math.SQRT2),m<.01||g<.01)return;let p=_r(t.stops,m,t.repeating,Math.hypot(Math.max(...v)/m,Math.max(...x)/g));if(!p)return;let k=Math.max(0,m*p.from),R=a.createRadialGradient(0,0,k,0,0,Math.max(m*p.to,k+.001));Hr(R,p.stops),a.save(),a.translate(f,d),a.scale(1,g/m),a.fillStyle=R,a.fillRect(-f,-d*m/g,l,c*m/g),a.restore()}function js(a,t,l,c,f){let d=Ys(t),v=xn(t.backgroundSize,","),x=xn(t.backgroundPosition,","),M=xn(t.backgroundRepeat,",");for(let m=d.length-1;m>=0;m--){let g=d[m];if(!g)continue;let p=null,k=l.w,R=l.h;if(g.kind==="url"){if(p=jr(g.src),!Bo(p,f)||!ha(p))continue;k=p.naturalWidth,R=p.naturalHeight}let B=v[m%v.length]??"auto";if(B==="cover"||B==="contain"){let de=(B==="cover"?Math.max:Math.min)(l.w/k,l.h/R);k*=de,R*=de}else{let[de="auto",V="auto"]=xn(B," "),D=k/R;de!=="auto"&&(k=Jn(de,l.w)),V!=="auto"&&(R=Jn(V,l.h)),p&&de!=="auto"&&V==="auto"&&(R=k/D),p&&de==="auto"&&V!=="auto"&&(k=R*D)}if(!(k>=.5&&R>=.5))continue;let[G,ee]=Ao(x[m%x.length]??"0% 0%",l.w-k,l.h-R),te=M[m%M.length]??"repeat",[ae,j=ae]=te.split(" "),se=te!=="repeat-y"&&ae!=="no-repeat",Ce=te!=="repeat-x"&&j!=="no-repeat",y=l.x+G,X=l.y+ee,A=se?Math.floor((c.x-y)/k):0,$=se?Math.floor((c.x+c.w-y-.01)/k):0,K=Ce?Math.floor((c.y-X)/R):0,he=Ce?Math.floor((c.y+c.h-X-.01)/R):0;if(!(($-A+1)*(he-K+1)>400))try{for(let de=K;de<=he;de++)for(let V=A;V<=$;V++)a.save(),a.translate(y+V*k,X+de*R),p?a.drawImage(p,0,0,k,R):Jr(a,g,k,R),a.restore()}catch{a.restore()}}}var ma,Fo=a=>{a.restore(),ma=void 0};function Ks(a,t,l,c,f,d,v,x){let M=t.textContent??"",m=M.replace(/\s+/g," ").trim();if(!m)return;x.selectNodeContents(t);let g=[...x.getClientRects()].filter(se=>se.width>.5);if(!g.some(v))return;let p=l.textTransform;p==="uppercase"?m=m.toLocaleUpperCase(d):p==="lowercase"?m=m.toLocaleLowerCase(d):p==="capitalize"&&(m=m.replace(/(^|\s)(\S)/g,(se,Ce,y)=>Ce+y.toUpperCase()));let k=l.direction==="rtl";a.direction=k?"rtl":"ltr",a.textAlign="left",a.fillStyle=l.color,a.textBaseline="alphabetic";let R=`${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,B=l.letterSpacing;if(ma?.font!==R||ma.spacing!==B){a.font=R,"letterSpacing"in a&&(a.letterSpacing=B==="normal"?"0px":B);let se=a.measureText("Hg\xC4\xB0\xC5\x9F");ma={font:R,spacing:B,ascent:se.fontBoundingBoxAscent,descent:se.fontBoundingBoxDescent,space:a.measureText(" ").width}}let{ascent:G,descent:ee,space:te}=ma,ae=m.split(" "),j=0;return g.forEach((se,Ce)=>{let y="";if(Ce===g.length-1)y=ae.slice(j).join(" ");else for(;j<ae.length;){let $=y?`${y} ${ae[j]}`:ae[j];if(y&&a.measureText($).width>se.width+1)break;y=$,j++}if(!y||!v(se))return;let X=Ce===0&&!k&&/^\s/.test(M)&&se.width-a.measureText(y).width>te*.5?te:0,A=se.top-f+(se.height-(G+ee))/2+G;a.fillText(y,se.left-c+X,A)}),g}var nn;function Js(a,t,l,c){let f=a.getTransform(),d=f.a,v=f.d,x=Math.max(0,Math.floor(t.x*d+f.e)),M=Math.max(0,Math.floor(t.y*v+f.f)),m=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*d+f.e))-x,g=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*v+f.f))-M;if(m<1||g<1)return;let p=Math.ceil(c*d*3);nn??(nn=document.createElement("canvas")),nn.width=m+2*p,nn.height=g+2*p;let k=nn.getContext("2d");k&&(k.imageSmoothingEnabled=!1,k.drawImage(a.canvas,x,M,m,g,p,p,m,g),k.drawImage(nn,p,p,1,g,0,p,p,g),k.drawImage(nn,p+m-1,p,1,g,p+m,p,p,g),k.drawImage(nn,0,p,m+2*p,1,0,0,m+2*p,p),k.drawImage(nn,0,p+g-1,m+2*p,1,0,p+g,m+2*p,p),a.save(),a.beginPath(),a.roundRect(t.x,t.y,t.w,t.h,l),a.clip(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.clearRect(x,M,m,g),a.filter=`blur(${c*d}px)`,a.drawImage(nn,x-p,M-p),a.restore())}function Qs(a,t){let l=a.maskImage||a.webkitMaskImage;if(!l||l==="none"||!l.includes("gradient(")||xn(l,",").length!==1)return null;let c=a.maskSize||"auto",f=a.maskPosition||"0% 0%";if(c!=="auto"&&c!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(f))return null;let v=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(l)?t.w:t.h,x=l.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(m,g,p,k)=>`${v*Number(g)/100+(p==="-"?-1:1)*Number(k)}px`);if(x.includes("calc("))return null;let M=Kr(x,a.color);return M&&M.kind!=="url"?M:null}var Co=[],Ia=0;function Zs(a,t,l,c){let f=a.getTransform(),d=Math.max(0,Math.floor(t.x*f.a+f.e)),v=Math.max(0,Math.floor(t.y*f.d+f.f)),x=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*f.a+f.e))-d,M=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*f.d+f.f))-v;if(x<1||M<1)return;let m=Co[Ia]??(Co[Ia]=[document.createElement("canvas"),document.createElement("canvas")]),g=m.map(R=>(R.width=x,R.height=M,R.getContext("2d"))),[p,k]=g;if(!p||!k)return void c();p.drawImage(a.canvas,d,v,x,M,0,0,x,M),a.save(),a.beginPath(),a.rect(t.x,t.y,t.w,t.h),a.clip(),Ia++;try{c()}finally{Ia--,Fo(a)}k.drawImage(a.canvas,d,v,x,M,0,0,x,M);try{for(let[R,B]of[[p,"destination-out"],[k,"destination-in"]])R.globalCompositeOperation=B,R.setTransform(f.a,0,0,f.d,f.e-d+t.x*f.a,f.f-v+t.y*f.d),Jr(R,l,t.w,t.h),R.setTransform(1,0,0,1,0,0),R.globalCompositeOperation="source-over"}catch{return}a.save(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.filter="none",a.clearRect(d,v,x,M),a.drawImage(m[0],d,v),a.globalCompositeOperation="lighter",a.drawImage(m[1],d,v),a.restore()}var an,ba=0,Po=!1,wn=a=>{an&&(an[ba]!==a&&(an[ba]=a,Po=!1),ba++)},Qr=new WeakSet,Wr=a=>typeof a!="object"||a===null||Qr.has(a)?a:Array.isArray(a)?JSON.stringify(a):a instanceof CanvasGradient?"gradient":a.shows??NaN,uo,$r;function ei(){let a={};for(let[t,{value:l,get:c,set:f}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof l=="function"?a[t]=(...d)=>{wn(t);for(let v of d)wn(Wr(v));return l.apply(uo,d)}:c&&Object.defineProperty(a,t,{get:()=>c.call(uo),set:d=>{wn(t),wn(Wr(d)),f?.call(uo,d)}});return a}function Zr(a,t){return an&&(an.length=0),uo=a,an=t,ba=0,Po=!0,wn(document.documentElement.lang),document.fonts?.forEach(l=>{wn(l),wn(l.status)}),$r??($r=ei())}function es(){let a=Po&&an?.length===ba;return an&&(an.length=ba),an=void 0,a}function ti(a,t,l){let c=t!=="static",f=(c||l)&&a.zIndex!=="auto"&&parseInt(a.zIndex,10)||0;return f?[f<0?0:3,f]:[c||a.opacity!=="1"||a.transform!=="none"||a.filter!=="none"||a.isolation==="isolate"||(a.backdropFilter||"none")!=="none"?2:1,0]}function ni(a,t){if(!a||a==="none")return null;let l=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(a);if(l){let G=new Path2D;return G.addPath(new Path2D(l[1]),new DOMMatrix().translate(t.x,t.y)),G}let c=/^inset\((.*)\)$/s.exec(a);if(!c)return null;let[f,d=""]=c[1].split(/\s+round\s+/),v=(G,ee)=>G.endsWith("%")?parseFloat(G)/100*ee:parseFloat(G)||0,x=f.trim().split(/\s+/),M=v(x[0],t.h),m=v(x[1]??x[0],t.w),g=v(x[2]??x[0],t.h),p=v(x[3]??x[1]??x[0],t.w),k=Math.max(0,t.w-p-m),R=Math.max(0,t.h-M-g),B=new Path2D;return B.roundRect(t.x+p,t.y+M,k,R,Math.min(d?v(d.trim().split(/\s+/)[0],Math.min(k,R)):0,k/2,R/2)),B}var ai=["Top","Right","Bottom","Left"],da=(a,t)=>[2*a[0]-t[0],2*a[1]-t[1]],Vr=a=>a.width<=0||a.height<=0||a.width<=1&&a.height<=1,Lo;function oi(a){if(Lo?.of===a)return Lo.is;let t;try{t=Intl.getCanonicalLocales(a)[0]}catch{}return Lo={of:a,is:t},t}var qr=4;function ts(a,t,l){let{origin:c,region:f,pinnedIn:d,skip:v,onStale:x,cacheKey:M=document.documentElement.className,found:m,seen:g}=l,p=c.left,k=c.top,R=[],B=y=>!f||y.right>f.left&&y.left<f.right&&y.bottom>f.top&&y.top<f.bottom,G=oi(document.documentElement.lang),ee=document.createRange();ma=void 0;let te=y=>{let X=g?.get(y);if(X)return X.rect;let A=y.getBoundingClientRect();return g?.set(y,{rect:A}),A},ae=y=>{let X=g?.get(y);return X?X.style??(X.style=getComputedStyle(y)):getComputedStyle(y)},j=(y,X,A=!1,$=ae(y),K="",he)=>{if(v?.(y))return;let de=$.display;if(de==="none"||$.visibility==="hidden")return;let V=X*Number($.opacity);if(V<.01)return;if(K==="fixed"||K==="sticky"){R.push({element:y,opacity:X}),m?.pinned.push(y);return}let D=()=>{let Y=[];if($.contentVisibility==="hidden")return;let We=y instanceof HTMLDetailsElement&&!y.open?y.querySelector(":scope > summary"):void 0;for(let me of y.childNodes){if(We!==void 0&&me!==We)continue;if(!(me instanceof Element)){me.nodeType===Node.TEXT_NODE&&/\S/.test(me.nodeValue??"")&&Y.push({node:me,childStyle:null,position:"",layer:1,z:0});continue}let _=te(me),oe=Vr(_)||!B(_),re=_.width>0||_.height>0;if(oe&&re&&!m)continue;let Le=ae(me),Pe=Le.position;oe&&Pe!=="fixed"&&Pe!=="sticky"&&(re||Le.display!=="contents")||Y.push({node:me,childStyle:Le,position:Pe,rect:_,layer:1,z:0})}if(Y.length>1){let me=/flex|grid/.test(de);for(let _ of Y)_.childStyle&&([_.layer,_.z]=ti(_.childStyle,_.position,me));Y.sort((_,oe)=>_.layer-oe.layer||_.z-oe.z)}for(let{node:me,childStyle:_,position:oe,rect:re}of Y)if(_)j(me,V,!1,_,oe,re);else{a.globalAlpha=V;let Le=Ks(a,me,$,p,k,G,B,ee),Pe=m?.within;Pe&&!m.text&&Le&&pa($.color)&&(m.text=Le.some(Fe=>Math.min(Fe.right,Pe.right)-Math.max(Fe.left,Pe.left)>qr&&Math.min(Fe.bottom,Pe.bottom)-Math.max(Fe.top,Pe.top)>qr))}};if(de==="contents"){D();return}let ne=he??te(y);if(Vr(ne)||!B(ne))return;let ft=$.backgroundImage;if(m){if(A)m.touched=!0;else if(!m.loose){let Y=y.style;m.loose=$.animationName!=="none"||ft!=="none"&&$.backgroundAttachment.includes("fixed")||!!Y&&!!(Y.transform||Y.translate||Y.rotate||Y.scale)}}let Be={x:ne.left-p,y:ne.top-k,w:ne.width,h:ne.height},Me=ni($.clipPath,Be);Me&&(a.save(),a.clip(Me));try{let Y=Qs($,Be);Y?Zs(a,Be,Y,()=>Ce(y,$,ft,ne,Be,V,D,de==="inline")):Ce(y,$,ft,ne,Be,V,D,de==="inline")}finally{Me&&Fo(a)}},se=(y,X,A,$)=>{let K=y.backgroundColor,he=pa(K),de=X!=="none",V=(he||de)&&y.backgroundClip!=="text";if(V&&he&&(a.beginPath(),a.roundRect(A.x,A.y,A.w,A.h,$()),a.fillStyle=K,a.fill()),V&&de){let D={...A};f&&(D.x=Math.max(A.x,f.left-p),D.y=Math.max(A.y,f.top-k),D.w=Math.min(A.x+A.w,f.right-p)-D.x,D.h=Math.min(A.y+A.h,f.bottom-k)-D.y);let ne=y.backgroundAttachment.includes("fixed")?{x:-p,y:-k,w:innerWidth,h:innerHeight}:A;a.save(),a.beginPath(),a.roundRect(A.x,A.y,A.w,A.h,$()),a.clip(),js(a,y,ne,D,x),a.restore()}if(y.borderWidth!=="0px"){let D=ai.map(_=>({width:parseFloat(y[`border${_}Width`])||0,line:y[`border${_}Style`],color:y[`border${_}Color`]})),[ne,ft,Be,Me]=D.map(_=>_.width),Y=D.every(_=>_.width===ne&&_.line===D[0].line&&_.color===D[0].color),We=[[A.x,A.y],[A.x+A.w,A.y],[A.x+A.w,A.y+A.h],[A.x,A.y+A.h]],me=[[A.x+Me,A.y+ne],[A.x+A.w-ft,A.y+ne],[A.x+A.w-ft,A.y+A.h-Be],[A.x+Me,A.y+A.h-Be]];D.forEach(({width:_,line:oe,color:re},Le)=>{if(!(!(_>0)||oe==="none"||!pa(re)||Y&&Le>0)){if(a.save(),a.beginPath(),Y)a.roundRect(A.x+_/2,A.y+_/2,A.w-_,A.h-_,$s($(),_/2));else{let[Pe,Fe,dt,Et]=[We[Le],We[(Le+1)%4],me[(Le+1)%4],me[Le]];Yr($())&&(a.roundRect(A.x,A.y,A.w,A.h,$()),a.clip(),a.beginPath());for(let[J,rn]of[da(Pe,Et),da(Fe,dt),da(dt,Fe),da(Et,Pe)])a.lineTo(J,rn);a.clip(),a.beginPath();let Ht=[(Pe[0]+Et[0])/2,(Pe[1]+Et[1])/2],C=[(Fe[0]+dt[0])/2,(Fe[1]+dt[1])/2];a.moveTo(...da(Ht,C)),a.lineTo(...da(C,Ht))}a.lineWidth=_,a.strokeStyle=re,a.setLineDash(oe==="dashed"?[4,3]:[]),a.stroke(),a.restore()}})}},Ce=(y,X,A,$,K,he,de,V)=>{let D,ne=()=>D??(D=Gr(X,$.width,$.height)),ft=/blur\(([\d.]+)px\)/.exec(X.backdropFilter);ft&&Js(a,K,ne(),Number(ft[1])),a.globalAlpha=he;let Be=V?y.getClientRects():void 0;if(Be&&Be.length>1){let Y=(X.boxDecorationBreak||X.getPropertyValue("-webkit-box-decoration-break"))==="clone",We=X.direction==="rtl",me=0;for(let oe of Be)me+=oe.width;let _=0;for(let oe of Be){let re={x:oe.left-p,y:oe.top-k,w:oe.width,h:oe.height};a.save(),a.beginPath(),a.rect(re.x,re.y,re.w,re.h),a.clip(),Y||(re.x-=We?me-_-oe.width:_,re.w=me),_+=oe.width;let Le;se(X,A,re,()=>Le??(Le=Gr(X,re.w,re.h))),a.restore()}}else se(X,A,K,ne);if(y instanceof SVGSVGElement){qs(a,y,X.color,K,x,M);return}if(y instanceof HTMLCanvasElement){y.settle?.(),y.width&&y.height&&ha(y)&&a.drawImage(y,K.x,K.y,K.w,K.h);return}if(y instanceof HTMLImageElement){let Y=y.currentSrc||y.src;if(!Y)return;let We=y.complete&&y.naturalWidth&&ha(y,Y)?y:jr(Y);Bo(We,x)&&ha(We,Y)&&Nr(a,We,We.naturalWidth,We.naturalHeight,K,ne(),X);return}if(y instanceof HTMLVideoElement){y.readyState>=2&&y.videoWidth&&ha(y,y.currentSrc)&&Nr(a,y,y.videoWidth,y.videoHeight,K,ne(),X);return}if(!y.firstChild)return;let Me=y!==t&&X.overflow!=="visible"&&y!==document.body&&y!==document.documentElement;Me&&(a.save(),a.beginPath(),a.roundRect(K.x,K.y,K.w,K.h,ne()),a.clip()),de(),Me&&Fo(a)};j(t,1);for(let y=0;y<R.length;y++){if(d){let X=te(R[y].element);if(!(X.right>d.left&&X.left<d.right&&X.bottom>d.top&&X.top<d.bottom))continue}j(R[y].element,R[y].opacity,!0)}a.globalAlpha=1}var Xa={frosted:.29,clear:.55,hold:.35,fade:.5},Do={dim:.35,busy:.25,frost:3},ns={text:1.5,light:.5},Go={reading:.03,dim:.06,frost:1},ga=16,as=384,_a=(a,t,l)=>{let c=Math.min(1,Math.max(0,(l-a)/(t-a)));return c*c*(3-2*c)},os=a=>_a(.1,.4,a.detail),wt;function rs(a,t,l,c){wt===void 0&&(wt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));let f=Math.max(2,Math.min(as,Math.round(t.w/l))),d=Math.max(2,Math.min(as,Math.round(t.h/l)));if(!wt)return null;(wt.canvas.width<f||wt.canvas.height<d)&&(wt.canvas.width=Math.max(wt.canvas.width,f),wt.canvas.height=Math.max(wt.canvas.height,d)),wt.fillStyle=c,wt.fillRect(0,0,f,d),wt.drawImage(a,t.x,t.y,t.w,t.h,0,0,f,d);let v;try{v=wt.getImageData(0,0,f,d).data}catch{return wt=void 0,null}let x=(G,ee)=>{let te=(Math.min(d-1,ee)*f+Math.min(f-1,G))*4;return(.2126*v[te]+.7152*v[te+1]+.0722*v[te+2])/255},M=0,m=0,g=0,p=0;for(let G=0;G<ga;G++)for(let ee=0;ee<ga;ee++){let te=Math.abs(Math.sin(ee*12.9898+G*78.233)*43758.5453)%1,ae=Math.abs(Math.sin(ee*39.3468+G*11.135)*43758.5453)%1,j=Math.floor((ee+te)/ga*f),se=Math.floor((G+ae)/ga*d),Ce=x(j,se);p+=Math.abs((x(j+1,se)+x(j+2,se))/2-Ce)+Math.abs((x(j,se+1)+x(j,se+2))/2-Ce),M+=Ce,m+=Ce*Ce,g+=Ce>=.6?1:0}let k=ga*ga,R=Math.min(2,Math.max(1,1/l)),B=M/k;return{luma:B,contrast:Math.min(1,2*Math.sqrt(Math.max(0,m/k-B*B))),bright:g/k,detail:Math.min(1,2*p*R/k)}}var Oo=a=>{let t=os(a);return{dim:Do.dim*_a(.3,.75,Math.max(a.luma,2*a.bright))+Do.busy*t*_a(.03,.2,a.bright),frost:Do.frost*t}},No=(a,t)=>t==="light"?a.luma<.6||a.contrast>.32?"dark":"light":a.luma>.7&&a.contrast<.22?"light":"dark";function ss(a,t){let l=null,c=null,f=t?"dark":"light",d=t?1:0,v=0,x=M=>{if(!l)return!0;if(!a)return Object.keys(M).some(p=>Math.abs(M[p]-l[p])>Go.reading);let[m,g]=[Oo(l),Oo(M)];return No(M,f)!==No(l,f)||Math.abs(g.dim-m.dim)>=Go.dim||Math.abs(g.frost-m.frost)>=Go.frost};return{read:M=>x(M)?(l=M,!0):!1,step:(M,m)=>{if(!l)return!1;let g=!c,p=!1;if(!c||m)c=l;else if(c!==l){let k=1-Math.exp(-Math.min(M,.1)/(a?Xa.clear:Xa.frosted)),R={...c};for(let B of Object.keys(R))R[B]+=(l[B]-R[B])*k;p=Object.keys(R).some(B=>Math.abs(R[B]-l[B])>.004),c=p?R:l}if(a){let k=No(l,f);v=k===f?0:v+M,k!==f&&(g||m||v>=Xa.hold)&&(f=k,v=0);let R=f==="dark"?1:0;d=g||m?R:d<R?Math.min(R,d+M/Xa.fade):Math.max(R,d-M/Xa.fade),p||(p=d!==R||v>0)}return p},tone:()=>a&&l?f:null,apply:(M,m=null)=>{if(!c)return;let g=os(c);if(a){let R=Oo(c);M.frost=Math.max(M.frost??0,Math.round(R.frost/1.5)*1.5);let B=m?m==="light"?1:0:d;M.dim=R.dim*B*B*(3-2*B);return}let p=Math.round(g*12)/64;M.lift=M.lift*(1-p)+((m?m==="light":t)?0:p),M.gain*=1-p,M.curve*=1-p,M.saturation*=1-p;let k=c.luma*(1-g)*(1-_a(.1,.4,c.contrast));M.shadow={...M.shadow,alpha:Math.min(1,M.shadow.alpha*(1+ns.text*g)*(1-ns.light*_a(.6,.95,k)))}}}}var vn={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},Ha={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function zo(a,t){if(t<.45)return null;let l=.2126*a[0]+.7152*a[1]+.0722*a[2];return l<.52?"light":l>.78?"dark":null}function is(a,t=1){let{shine:l,sheen:c,hairline:f,hairlineCap:d}=a?vn.dark:vn.light;return{shine:l,sheen:c,hairline:f,hairlineCap:d,body:t}}var Uo={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function ls(a,t,l,c,f=!1,d=.5){let v=c?vn.dark:vn.light,x=Math.max(1,Math.min(t,l)),M=I((x-64)/96),{control:m,panel:g,floating:p,floatingDark:k}=vn.shadow,R=a==="hybrid",B=a==="clear",G=a==="frosted"?I(d)-.5:0,ee=1-(c?.3:.5)*G;return{...G?{...v,lift:c?v.lift:I(v.lift*(1+.5*G)),gain:v.gain*ee,curve:v.curve*ee,saturation:v.saturation*(1-.4*G)}:v,...G?{frost:vn.frost*(1+.8*G)}:void 0,...B?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:Ha.split}:void 0,...R&&c?Uo.dark:void 0,shine:v.shine*(R?Uo.shine:1),...B?c?Ha.dark:Ha.light:void 0,dark:c,follow:R&&!c?Uo.follow:void 0,...R&&c?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,x*(B?Ha.bezel:.25)),pull:Math.min(B?Ha.pull:1,120/x),shadow:f?c?k:p:{y:Je(m.y,g.y,M),sigma:Je(m.sigma,g.sigma,M),alpha:Je(m.alpha,g.alpha,M)}}}var us=1.07,ri=1.035,si=.075,ii=5,Wa={tint:.78,blur:3,in:14,out:7,after:500},li=200,Io={after:120,apart:50},cs=0,ui=0;function ci(a,t){let l=()=>{let c=Math.max(cs,ui+Io.after)-performance.now();if(c>0)return a(window.setTimeout(l,c));cs=performance.now()+Io.apart,a(0),t()};a(window.setTimeout(l,Io.after))}var fi=`
${Br}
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
`,fs=!1;function gs(){if(fs)return;fs=!0;let a=document.createElement("style");a.id="liquid-glass-engine-styles",a.textContent=fi,document.head.appendChild(a)}function di(a){let t=a.closest(".scr");if(t&&t.classList.contains("off"))return!0;let l=a.closest(".float-top, .dock");if(l&&l.classList.contains("off"))return!0;let c=a.closest(".modal-overlay");if(c&&!c.classList.contains("show"))return!0;let f=getComputedStyle(a);return f.display==="none"||f.visibility==="hidden"}var Qn=new Map,on={lastRepaint:0,settleTimer:0,lastBox:null,lastRect:null},ds=!1;function hi(){if(ds)return;ds=!0;let a=(t,l)=>{for(let c of Qn.values())c.clear&&c.isVisible()&&c.onContainerScroll(t,l)};window.addEventListener("scroll",t=>{let l=t.target instanceof Element?t.target:null,c=performance.now();on.lastBox=l,c-on.lastRepaint>=90&&(on.lastRepaint=c,on.lastRect=l?l.getBoundingClientRect():null,a(l,on.lastRect)),clearTimeout(on.settleTimer),on.settleTimer=window.setTimeout(()=>{on.settleTimer=0;let f=on.lastBox,d=f&&f.isConnected?f.getBoundingClientRect():null;on.lastRepaint=performance.now(),a(f,d)},110)},{passive:!0,capture:!0})}var An={button:{material:"clear",surface:"liquid",tint:0,blur:0,swell:!0,pull:!0,optics:{refraction:1.05,dispersion:.14,clearBlur:.25,clearBlurEdge:2,dark:{tint:.08}}},"button-tinted":{material:"tinted",surface:"liquid",swell:!0,pull:!0},dock:{material:"clear",surface:"clear",floating:!0,swell:!1,pull:!1,flash:.4,look:{adaptive:!1}},bar:{material:"clear",surface:"frosted",floating:!0,swell:!1,pull:!1,look:{amount:.35,adaptive:!1}},panel:{material:"clear",surface:"frosted",darkSurface:"frosted",floating:!0,swell:!1,pull:!1,look:{amount:.48,adaptive:!1}}};function mi(a){let t=a.dataset.glass;return t&&An[t]?An[t]:a.matches(".pill.pri, .pill.danger, .nb, .snd-btn")?An["button-tinted"]:a.matches(".pill, .icon-btn, .cg-add-btn, .set-close, .action-btn")?An.button:a.matches(".dock, .brand-pill, .my-chip, .home-kicker, .chat-title-pill, .wb-bar")?An.dock:a.matches(".inp-row, .reply-bar")?An.bar:An.panel}function Xo(a,t){if(Qn.has(a))return Qn.get(a);let l=Dr();if(!l)return null;gs();let c=t??mi(a),d=(c.material??"clear")==="clear",v=c.surface,x=d&&v&&v!=="liquid"?v:null,M=x?c.darkSurface??x:null,m=x==="frosted"||x==="clear"||x==="hybrid"?c.look:void 0,g=m?.amount??.5,p=m?.color??"",k=!!m?.adaptive,R=!!m,B=c.tint,G=c.blur,ee=B??.6,te=G??0,ae=!x&&B===void 0&&G===void 0&&c.optics?.dark?.tint===void 0,j=c.swell??!1,se=c.pull??!1,Ce=c.flash??0,y=c.live??!1,X=c.floating??!1,A=c.optics,$=c.backdrop,K=c.except;a.setAttribute("data-glass-host","");let he=document.createElement("canvas");he.setAttribute("aria-hidden","true"),he.dataset.glassCanvas="",he.style.cssText="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",a.insertBefore(he,a.firstChild);let de=he.getContext("2d");if(!de)return he.remove(),null;let V=0,D=0,ne=null,ft=null,Be=[1,1,1],Me=[[1,1,1],[1,1,1]],Y=null,We=1,me=null,_=!1,oe,re=1,Le=!1,Pe=!1,Fe=!1,dt=!1,Et=!1,Ht=!1,C={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},J={x:0,v:0},rn={x:0,v:0},le={x:0,v:0},Zn={x:1,v:0},Bn="",sn="",Pn=()=>1+2*ii/Math.max(V,1),Wt=0,at=null,Tt=0,Dn=N=>{N||at===null?(clearTimeout(Tt),Tt=0,at===null&&(Wt=N?1:0),at!==(N?1:0)&&(N||at!==null)&&(W.dirty=!0),at=N?1:0,N&&l.wake()):at&&!Tt&&(Tt=window.setTimeout(()=>{Tt=0,at=0,l.wake()},Wa.after))},Bt=null,ln="",Gn=0,un=0,ea=null,Pt="",yn=!1,xa=N=>{clearTimeout(un);let ue=performance.now(),Se=Gn+li-ue;if(Se>0){un=window.setTimeout(()=>xa(N),Se);return}Gn=ue;let ot=`${C.changes}|${N.x}|${N.y}|${V}|${D}|${N.a}|${N.d}|${C.fill}`;Bt&&ot!==Pt&&(Pt=ot,ea=rs(C.canvas,{x:N.x,y:N.y,w:V*N.a,h:D*N.d},N.a,C.fill)),!(!ea||!Bt?.read(ea))&&(yn=!0,W.dirty=!0,l.wake())},wa=()=>{let N=oe&&zo(oe.color,oe.alpha),ue=N?N==="light"?"dark":"light":Bt?.tone()??(_?"dark":"light");a.dataset.glassTone!==ue&&(a.dataset.glassTone=ue)},cn=()=>{let N=Ht&&a.isConnected&&!di(a);W.visible!==N&&(W.visible=N,N&&(C.stale=!0,W.dirty=!0,l.wake()))},W={canvas:he,ctx:de,dirty:!0,visible:!1,trackCursor:!1,button:j,flash:Ce,pull:se&&j,grow:1,step:(N,ue)=>{let Se=at??0,ot=Wt!==Se;ot&&(Wt+=(Se-Wt)*Math.min(1,N*(Se?Wa.in:Wa.out)),(ue||Math.abs(Se-Wt)<.004)&&(Wt=Se,W.dirty=!0));let Rt=!!Bt?.step(N,ue);if(Bt&&(Rt||yn)&&(wa(),W.dirty=!0),yn=Rt,ue)return J.x=rn.x=le.x=J.v=rn.v=le.v=0,Zn.x=1,W.grow=1,re!==1&&(W.dirty=!0),re=1,!1;let rt=dt?1:0,Dt=Fe||j&&W.held===!0;j&&(W.trackCursor=dt||Dt);let Ma=Dt?Math.min(us,Pn()):rt?Math.min(ri,Pn()):1,qt=en(J,Dt?1:0,za.press,N),Gt=en(rn,rt,za.hoverX,N),dn=en(le,rt,za.hoverY,N),Un=en(Zn,Ma,za.press,N);W.grow=Zn.x;let st=1-re>.004;return re=st?re+(1-re)*Math.min(1,N*14):1,qt||Gt||dn||Un||st||ot||Rt||d&&y&&W.visible},lens:N=>{if(N){V=a.offsetWidth,D=a.offsetHeight;let ie=getComputedStyle(a),Ot=pe=>pe.endsWith("%")?Math.min(V,D)*parseFloat(pe)/100:parseFloat(pe)||0,jt=Ot(ie.borderTopLeftRadius);ne=jt>=Math.min(V,D)/2-.5?null:jt;let Kt=[jt,Ot(ie.borderTopRightRadius),Ot(ie.borderBottomRightRadius),Ot(ie.borderBottomLeftRadius)];ft=ne!==null&&Kt.some(pe=>Math.abs(pe-jt)>.01)?Kt:null;let Ct=document.documentElement.getAttribute("data-theme")==="dark",hn=Ct?[9/255,9/255,11/255,1]:l.resolveColor(Ro(a.parentElement));if(Be=[hn[0],hn[1],hn[2]],d){let pe=A,_e=Ct?.04:.2126*Be[0]+.7152*Be[1]+.0722*Be[2],Re=pe?.tintColor||ie.getPropertyValue("--glass-tint").trim()||(_e>.5?"":pe?.dark?.tintColor??""),ke=Re?l.resolveColor(Re):null,Lt=ke?[ke[0],ke[1],ke[2]]:_e>.5?[1,1,1]:[0,0,0];_=(Ct?"dark":.2126*Lt[0]+.7152*Lt[1]+.0722*Lt[2]>.5?"light":"dark")==="dark";let De=p?l.resolveColor(p):null;oe=De?{color:[De[0],De[1],De[2]],alpha:De[3]}:void 0;let it=k&&x?`${x}:${_}`:"";it!==ln&&(ln=it,Bt=it?ss(x==="clear",_):null,it&&(C.stale=!0),Gn=0),wa(),Me=[Lt,Lt];let He=_?{...pe,...pe?.dark}:pe,qe=He?.borderColor&&(He.borderAlpha??0)>0?l.resolveColor(He.borderColor):null;Y=qe?[[qe[0],qe[1],qe[2]],[qe[0],qe[1],qe[2]]]:null,We=qe?I((He?.borderAlpha??0)*qe[3]):1;let Ue=(He?.outlineAlpha??0)>0?l.resolveColor(He?.outlineColor||"#000000"):null;me=Ue?{color:[Ue[0],Ue[1],Ue[2]],alpha:I((He?.outlineAlpha??0)*Ue[3])}:null,re=1,Pe=!0}else{let pe="glassReady"in a.dataset,_e=a.style.transition;a.style.transition="none",pe&&delete a.dataset.glassReady;let Re=getComputedStyle(a),ke=l.resolveColor(Re.backgroundColor),Lt=Re.borderTopStyle==="solid"&&parseFloat(Re.borderTopWidth)||0,Nt=l.resolveColor(Re.borderTopColor),De=Re.backgroundImage!=="none"||Re.borderTopStyle!=="solid"&&Re.borderTopStyle!=="none";pe&&(a.dataset.glassReady="",getComputedStyle(a).backgroundColor),a.style.transition=_e;let it=Kn(Be,[ke[0],ke[1],ke[2]],ke[3]),He=Lt>0&&Nt[3]>.02?Kn(it,[Nt[0],Nt[1],Nt[2]],Nt[3]):null;Le=De||ke[3]<.02&&!He;let qe=Pe?Kn(Me[0],Me[1],re):it,Ue=Pe&&Y?Kn(Y[0],Y[1],re):He??it,mn=Pe&&(qe.some((Ge,Ca)=>Math.abs(Ge-it[Ca])>.004)||!!Y!=!!He);Me=[qe,it],Y=He?[Ue,He]:null,re=mn?0:1,Pe=!0,mn&&l.wake()}}if(V<2||D<2)return null;if(Le)return Et&&(Et=!1,delete a.dataset.glassReady),null;let ue=I(J.x,-.12,1.15),Se=Math.max(.5,Zn.x),ot=Je(1,Math.min(us,Pn()),ue)/Se,Rt=D*si/Se,rt=Math.max(1,D),Dt=D/2*ot+Rt*le.x,Ma=V/2*ot+Rt*rn.x,qt=W.pulled?.sx??1,Gt=W.pulled?.sy??1,dn=qt===1&&Gt===1?0:Math.max(V,D)<=ye.smallUntil?ye.smallStretchMax:ye.stretchMax,Un=j?Math.ceil(So(D)/4)+3:0,st=A,zn=(st?.shadow??1)>0,Ea=(j?34:34*.6)*Math.max(.05,st?.shadowSoftness??1)*1.5,aa=((j?22:22*.5)*Math.max(0,st?.shadowOffset??1)*1.6+Ea)/ua,In=zn&&(st?.shadowSoftness??1)>1?Math.ceil(rt*Ea/ua)+8:0,Ie=_?M:x,Ae=Ie&&Ie!=="liquid"?ls(Ie,V,rt,_,X,g):void 0;Ae&&(Ae.follow=void 0,R&&(Ae.squircle=!0,Ae.tint=oe,Bt?.apply(Ae,oe&&zo(oe.color,oe.alpha))));let Xn=Ae?Math.ceil(2.5*Math.max(vn.frost,Ae.frost??0,Ae.shadow.sigma))+2:0,En=!Ae&&st?.frame?is(_):void 0,Ta=En?24:0,Sa=ie=>Math.max(8,Xn,Ta,Math.ceil(Ma*(1+ie)-V/2+2),Un,In),Va=ie=>Math.max(10,Xn,Ta,Math.ceil(Dt*(1+ie)-D/2+2),Un,Math.ceil(In/3)),Qe=Sa(dn),Tn=Va(dn),Sn=Math.max(Ae?Xn+Ae.shadow.y:zn?Math.round(rt*Math.max(.8,aa+.08)+4)+(In?8:0):Tn,Tn),kt=Tn,co=dn?{x:Qe-Sa(0),top:Tn-Va(0)}:void 0,qa=`${Qe+V/2}px ${kt+D/2}px`,Ra=qt===1&&Gt===1?"":`${(1/qt).toFixed(6)} ${(1/Gt).toFixed(6)}`;(Ra!==Bn||Ra&&qa!==sn)&&(he.style.transformOrigin=sn=qa,he.style.scale=Bn=Ra);let Xe=a.getBoundingClientRect(),ht=I(J.x),Rn=rt/ua,E=Je(ua*.42,62,ht),Ya=ne===null?999:ne*(Dt/(D/2)),oa=ft?ft.map(ie=>ie*(Dt/(D/2))):void 0,H=A,Ze=ae||Ae?.kitLight!==void 0?Wt:0,Yt=Ze?Je(ee,Math.max(ee,Wa.tint),Ze):ee,$e=Ze?Je(te,Math.max(te,Wa.blur),Ze):te,_n=I(_?H?.dark?.tint??Yt:Yt);Ae?.kitLight!==void 0&&(Ae.kitLight=_n);let Hn=Math.max(I(H?.light??1,0,3),1e-4),ka=N?new Map:void 0;return{left:-Qe-a.clientLeft,top:-kt-a.clientTop,width:V+2*Qe,height:D+kt+Sn,room:co,unit:Rn,cx:Qe+V/2,cy:kt+D/2,hx:(V/2*ot+Rt*rn.x)*qt,hy:Dt*Gt,radius:Ya,corners:oa,bodyX:0,bevel:(ne===null?E:Math.min(E,Ya/Rn*1.2))*Math.max(.05,H?.bevel??1),band:ne===null?void 0:E*.35*Math.max(.05,H?.bendDepth??1),face:Ae,frame:En,shadow:.12*Je(.55,1,ht)*Math.max(0,H?.shadow??1)/Hn,shadowSoftness:34*Je(.6,1,ht)*Math.max(.05,H?.shadowSoftness??1),shadowOffset:22*Je(.5,1,ht)*Math.max(0,H?.shadowOffset??1),shadowFlush:H?.shadowFlush,strength:Hn,tune:H&&{rim:H.rim,rimWidth:H.rimWidth,fresnel:H.fresnel,inner:H.inner,reflection:H.reflection,caustic:H.caustic,mirror:H.mirror,bendCurve:H.bendCurve,bendDepth:H.bendDepth,saturation:H.saturation,frostEdge:H.frostEdge},color:Kn(Me[0],Me[1],re),border:Y?Kn(Y[0],Y[1],re):void 0,borderAlpha:d?We:void 0,borderWidth:d?H?.borderWidth:void 0,outline:d&&me?{...me,width:Math.max(0,H?.outlineWidth??1)}:void 0,surface:Be,edgeClear:.2,cursorLight:j?dt||Fe||W.held===!0:!1,pointerLight:H?.pointerLight??!0,reflection:void 0,refraction:d?{front:!1,paint:(ie,Ot,jt)=>{ie.translate(Qe,kt);let Kt=Pr(Be),Ct=Kt!==C.fill;C.fill=Kt;let hn=($?a.closest($):null)??document.body,pe=a.getBoundingClientRect(),_e=pe.left+(pe.width-V)/2,Re=pe.top+(pe.height-D)/2,ke=ie.canvas,Lt=`${ke.width}:${ke.height}:${Math.round(_e*2)}:${Math.round(Re*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Nt=performance.now();C.ctx||(C.ctx=C.canvas.getContext("2d"));let De={left:_e-Qe,top:Re-kt,right:_e+V+Qe,bottom:Re+D+Sn},it=_e-C.lx+scrollX-C.sx,He=Re-C.ly+scrollY-C.sy,qe=C.pinned.filter(je=>{let yt=je.getBoundingClientRect();return yt.width>0&&yt.height>0&&yt.right>De.left&&yt.left<De.right&&yt.bottom>De.top&&yt.top<De.bottom}),Ue=scrollX===C.sx&&scrollY===C.sy?qe.every(je=>C.painted.includes(je)):C.rigid&&!qe.length&&!C.pins.some(je=>je.right>it-Qe&&je.left<it+V+Qe&&je.bottom>He-kt&&je.top<He+D+Sn),mn=!y&&Ue&&C.size===`${ke.width}:${ke.height}`&&Math.abs(it)<.05&&Math.abs(He)<.05,Ge=ie.getTransform(),Ca=Lt!==C.key,ra=C.scrolled;C.scrolled=!1,C.near!==W.near&&(C.near=W.near,C.stale=!0);let ja=Nt-C.at>(y?12:2500),ce=mn&&ra,fe=!1,lt=!!C.ctx&&(C.stale||Ct||Ca&&!mn||ja&&!ce);if(clearTimeout(C.timer),C.timer=0,C.ctx&&lt){C.stale=!1,C.key=Lt,C.at=Nt,C.size=`${ke.width}:${ke.height}`,C.lx=_e,C.ly=Re,C.sx=scrollX,C.sy=scrollY,C.a=Ge.a,C.d=Ge.d,C.e=Ge.e,C.f=Ge.f,(C.canvas.width!==ke.width||C.canvas.height!==ke.height)&&(C.canvas.width=ke.width,C.canvas.height=ke.height);let je=C.others<4||C.taken%24<2;C.taken++,je||(C.notes.length=0);let yt=je?Zr(C.ctx,C.notes):C.ctx;yt.setTransform(1,0,0,1,0,0),yt.clearRect(0,0,C.canvas.width,C.canvas.height),yt.setTransform(Ge.a,Ge.b,Ge.c,Ge.d,Ge.e,Ge.f);let kn={pinned:[],touched:!1,loose:!1,text:!1,within:{left:_e,top:Re,right:_e+V,bottom:Re+D}};ts(yt,hn,{origin:{left:_e,top:Re},region:De,pinnedIn:De,skip:Ut=>{if(Ut===a||Ut.hasAttribute("data-glass-skip"))return!0;let Ve=Ut.tagName;if(Ve==="SCRIPT"||Ve==="STYLE"||Ve==="AUDIO"||Ve==="LINK"||Ve==="META")return!0;let ut=Ut.classList;return!!(ut.contains("off")&&(ut.contains("scr")||ut.contains("dock")||ut.contains("float-top"))||ut.contains("modal-overlay")&&!ut.contains("show")||W.near?.includes(Ut)||K&&Ut.matches(K))},onStale:()=>{C.stale=!0,W.dirty=!0,l.wake()},found:kn,seen:ka}),fe=je&&es(),je&&(C.others=fe?0:C.others+1),fe||C.changes++,(ae||x==="hybrid")&&Dn(kn.text),Bt&&xa({x:Ge.e,y:Ge.f,a:Ge.a,d:Ge.d}),C.pinned=kn.pinned,C.rigid=!kn.loose,C.painted=[],C.pins=[];for(let Ut of kn.touched?kn.pinned:[]){let Ve=Ut.getBoundingClientRect();Ve.width>0&&Ve.height>0&&Ve.right>De.left&&Ve.left<De.right&&Ve.bottom>De.top&&Ve.top<De.bottom&&(C.painted.push(Ut),C.pins.push({left:Ve.left-_e,top:Ve.top-Re,right:Ve.right-_e,bottom:Ve.bottom-Re}))}}let sa=`${ke.width}:${ke.height}:0:0`,Ye=sa!==C.read;C.read=sa;let La=Ct||Ye||lt&&!fe;return(La||!jt)&&(ie.fillStyle=Kt,ie.fillRect(-Qe,-kt,V+2*Qe,D+kt+Sn),ie.save(),ie.setTransform(1,0,0,1,0,0),ie.drawImage(C.canvas,0,0),ie.restore()),ce&&ja&&!lt&&ci(je=>C.timer=je,()=>{C.stale=!0,W.repaint=!0,l.wake()}),La||fe&&"same"},refract:Je(44,37,ht)*Math.max(0,H?.refraction??1),magnify:Math.max(0,H?.magnify??0),dispersion:Math.max(0,H?.dispersion??.12),blurCenter:Math.max(0,H?.clearBlur??.35),blurEdge:Math.max(0,H?.clearBlurEdge??2.2),frost:Ae?0:_n,blur:Ae?Ae.frost??vn.frost:$e,blurMix:H?.frostMix,radial:H?.bendMode==="radial"?.065*Math.max(0,H?.refraction??1):void 0}:void 0,screenX:Xe.left+Xe.width/2,screenY:Xe.top+Xe.height/2,scale:Xe.width/Math.max(V*qt,.001)}},drawn:()=>{Et||(Et=!0,a.dataset.glassReady="")},lost:()=>{delete a.dataset.glassReady,Et||delete a.dataset.glassTone,W.grow=1}},va=()=>a.matches(":disabled, [aria-disabled='true']"),$t=(N=!1)=>{N&&(C.stale=!0),W.dirty=!0,l.wake()},ta=()=>{!j||va()||(Fe=!0,W.trackCursor=!0,l.wake())},St=()=>{Fe=!1,dt||(W.trackCursor=!1),l.wake()},vt=N=>{!j||N.pointerType!=="mouse"||va()||(dt=!0,W.trackCursor=!0,$t())},Mn=()=>{Fe=!1,dt=!1,W.trackCursor=!1,$t()};a.addEventListener("pointerdown",ta),a.addEventListener("pointerup",St),a.addEventListener("pointercancel",St),a.addEventListener("pointerenter",vt),a.addEventListener("pointerleave",Mn);let On=new IntersectionObserver(N=>{let ue=N[N.length-1];Ht=ue.isIntersecting;let{width:Se,height:ot}=ue.boundingClientRect;d&&W.parts&&!W.parts.includes("pass")&&Se*ot*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&l.prepare(W.parts=[...W.parts,"pass"]),cn(),W.visible&&$t()});On.observe(a);let ya=new ResizeObserver(()=>{cn(),W.visible&&$t(!0)});ya.observe(a);let na=new MutationObserver(()=>{cn(),W.visible&&$t()});na.observe(a,{attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded"]}),d&&hi();let Nn=(N,ue)=>{if(W.visible){if(!N)C.scrolled=!0;else if(N.contains(a))C.stale=!0;else if(ue){let Se=he.getBoundingClientRect();if(!(ue.right>Se.left&&ue.left<Se.right&&ue.bottom>Se.top&&ue.top<Se.bottom))return;C.stale=!0}W.repaint=!0,l.wake()}},Vt=[];if(d){let N=!1;if(x==="hybrid"||x==="clear"||x==="frosted"){let[ot,Rt,rt]=l.resolveColor(Ro(a.parentElement));N=.2126*ot+.7152*Rt+.0722*rt<=.5}let ue=N?M:x,Se=!!ue&&ue!=="liquid";Se?Vt.push("face"):A?.frame&&Vt.push("frame"),Se&&N&&Vt.push("lit"),!Se&&A?.bendMode&&A.bendMode!=="edge"&&Vt.push("bend"),(R||A?.frame||A?.bendMode)&&Vt.push("pass")}W.parts=Vt,l.add(W);let fn=a.getBoundingClientRect();fn.width>0&&fn.height>0&&fn.bottom>0&&fn.top<window.innerHeight&&fn.right>0&&fn.left<window.innerWidth&&(Ht=!0,cn());let $a={host:a,clear:d,isVisible:()=>W.visible,dirty:$t,onContainerScroll:Nn,refreshVisibility:cn,destroy:()=>{l.remove(W),clearTimeout(C.timer),clearTimeout(Tt),clearTimeout(un),de.clearRect(0,0,he.width,he.height),he.remove(),On.disconnect(),ya.disconnect(),na.disconnect(),a.removeEventListener("pointerdown",ta),a.removeEventListener("pointerup",St),a.removeEventListener("pointercancel",St),a.removeEventListener("pointerenter",vt),a.removeEventListener("pointerleave",Mn),delete a.dataset.glassReady,delete a.dataset.glassTone,Qn.delete(a)}};return Qn.set(a,$a),$a}var hs="[data-glass-host],[data-glass],.pill,.icon-btn,.nb,.snd-btn,.dock,.brand-pill,.my-chip,.home-kicker,.chat-title-pill,.home-panel,.card,.grp-hero,.cg-add-btn,.set-card,.inp-row,.reply-bar,.wb-bar,.set-close,.action-btn";function ms(a){a instanceof HTMLElement&&(a.matches(hs)&&!a.hasAttribute("data-glass-skip")&&Xo(a),a.querySelectorAll(hs).forEach(t=>{t.hasAttribute("data-glass-skip")||Xo(t)}))}function ps(){for(let[a,t]of Qn)a.isConnected||t.destroy()}function _o(a=!0){for(let t of Qn.values())t.refreshVisibility(),t.isVisible()&&t.dirty(a)}function bs(){gs(),ms(document.body);let a=0,t=0,l=(m,g=!1)=>{a||(a=requestAnimationFrame(()=>{a=0,ps(),_o(m)})),g&&(clearTimeout(t),t=window.setTimeout(()=>{t=0,_o(!0)},320))},c=new MutationObserver(()=>l(!0,!0));c.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),document.querySelectorAll(".scr,.modal-overlay,.dock,.float-top").forEach(m=>{c.observe(m,{attributes:!0,attributeFilter:["class"]})});let f=new Set,d=0,v=new MutationObserver(m=>{let g=!1;for(let p of m)p.removedNodes.length&&(g=!0),p.addedNodes.forEach(k=>{k.nodeType===1&&f.add(k)});!d&&(f.size||g)&&(d=requestAnimationFrame(()=>{d=0,ps(),f.forEach(ms),f.clear()}))}),x=["#stp-body","#user-list","#feed-list","#msgs","#admin-user-list"],M=!1;for(let m of x){let g=document.querySelector(m);g&&(v.observe(g,{childList:!0,subtree:!0}),M=!0)}M||v.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("resize",()=>l(!0),{passive:!0}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>l(!0)).catch(()=>{})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bs,{once:!0}):bs();window.LiquidGlass={mount:Xo,refresh:_o,presets:An};})();
