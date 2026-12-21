import * as THREE from "three";
import type { DotCloud } from "./dots";

const INK = "#d8d0bc", TECH = "#38d9f5", CREAM = "#ece3cd";
const TAN15 = Math.tan((15 * Math.PI) / 180);
const TARGET = new THREE.Vector3(0, -0.15, 0);

const BUST_VERT = /* glsl */ `
  attribute float aRand;
  attribute vec3 aShade;   // ridge, thin, luminance
  attribute float aPart;   // 1 = takes the glint
  uniform float uTime, uAssemble, uSize, uGlint, uShine, uRingRadius, uScale;
  uniform vec2 uHead;
  uniform vec3 uLight, uRingCenter, uOffset;
  varying float vAlpha, vBright, vShine, vGlint;

  mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
  mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }

  void main(){
    // 1. head turn (the shoulders follow at 25%)
    vec3 home = position * uScale + uOffset;
    float head = smoothstep(0.70, 0.84, position.y);
    mat3 R = rotY(uHead.x * (0.25 + 0.75 * head)) * rotX(uHead.y * head);
    vec3 pivot = vec3(0., 0.74, 0.04) * uScale + uOffset;
    vec3 p = pivot + R * (home - pivot);
    vec3 n = normalize(R * normal);

    // 2. breathing
    p += n * sin(uTime * 1.4 + aRand * 60.) * 0.006;

    // 3. entrance: every dot leaves the loader ring and arcs into place
    float r2 = fract(sin(aRand * 91.7) * 43758.5453);
    float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0., 1.);
    float e = t < 0.5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.;
    float ang = 1.5707963 - aRand * 6.2831853;           // 12 o'clock, clockwise
    vec3 start = uRingCenter + vec3(cos(ang), sin(ang), 0.) * uRingRadius * (1. + (r2 - 0.5) * 0.06);
    vec3 arc = vec3(sin(aRand * 40. + uTime * 0.3), cos(aRand * 31.), 0.9 + r2 * 1.4) * sin(e * 3.14159265) * 0.45;
    vec3 pos = mix(start, p, e) + arc;

    // 4. light terms
    vec3 toLight = uLight - pos;
    float lit = max(dot(n, normalize(toLight)), 0.) / (1. + dot(toLight, toLight) * 0.32);
    float key = max(dot(n, normalize(vec3(-0.5, 0.6, 0.7))), 0.);
    vec4 mv = modelViewMatrix * vec4(pos, 1.);
    float facing = (normalMatrix * n).z;
    float rim = pow(1. - abs(facing), 3.);

    // 5. brightness: the photograph's own luminance + the moving light
    float lum = aShade.z;
    float b = 0.10 + 0.8 * pow(lum, 1.1);
    b += key * 0.15 + lit * 1.2 * (0.3 + lum) + rim * 0.12;
    b *= mix(0.55, 1., smoothstep(-0.3, 0.25, facing));

    // 6. depth cues
    float ridge = aShade.x;
    b *= ridge > 0. ? 1. + ridge * 0.7 : 1. + ridge * 0.5;
    b += aShade.y * 0.12;

    // 7. no two dots alike
    b *= 0.7 + r2 * 0.5;

    // 8. glint (accent dots only, measured on the home x)
    float glint = aPart * (1. - smoothstep(0., 0.09, abs(home.x - uGlint)));
    b += glint * 1.2;

    // 9. shine: one diagonal band of light
    float band = p.y - p.x * 0.5 - uShine;
    float shine = exp(-band * band * 4.);
    b += shine * 1.3;

    vAlpha = mix(0.75, 1., e);
    vBright = b; vShine = shine; vGlint = glint;
    gl_PointSize = uSize * (0.45 + r2 * r2 * 1.3) * (1. + shine * 0.6) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
// premultiplied output: alpha follows the brightest channel, so the canvas can sit over the photo cleanly
const BUST_FRAG = /* glsl */ `
  uniform vec3 uInk, uBlue, uCream;
  varying float vAlpha, vBright, vShine, vGlint;
  void main(){
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float a = exp(-16. * r * r) * vAlpha;
    vec3 ink = mix(uInk, uCream, vShine * 0.6);
    ink = mix(ink, uBlue, clamp(vGlint * 0.7, 0., 1.));
    vec3 c = ink * vBright * a;
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }
`;
const LIGHT_VERT = /* glsl */ `
  uniform vec3 uLight; uniform float uSize, uOn;
  void main(){
    vec4 mv = modelViewMatrix * vec4(uLight, 1.);
    gl_PointSize = uSize * uOn / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const LIGHT_FRAG = /* glsl */ `
  void main(){
    float r = length(gl_PointCoord - 0.5) * 2.;
    if (r > 1.) discard;
    float core = 1. - smoothstep(0.08, 0.14, r);
    float glow = exp(-4. * r) * 0.45 + exp(-12. * r) * 0.7;
    vec3 c = vec3(1.) * (core + glow);
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }
`;
const DUST_VERT = /* glsl */ `
  attribute float aRand;
  uniform float uTime, uSize, uOn;
  varying float vB;
  void main(){
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.03 + aRand * 0.05) + 6., 12.) - 6.;
    p.x += sin(uTime * 0.2 + aRand * 40.) * 0.15;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    vB = (0.1 + aRand * 0.18) * uOn;
    gl_PointSize = uSize * (0.5 + aRand) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const DUST_FRAG = /* glsl */ `
  uniform vec3 uInk; varying float vB;
  void main(){
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 c = uInk * vB * exp(-16. * r * r);
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }
`;

export interface SceneHandle { dispose: () => void; setActive: (on: boolean) => void }

export function startScene(opts: {
  host: HTMLElement;          // the hero section (pointer listeners)
  stage: HTMLElement;         // receives both canvases
  photo: HTMLElement;         // the photo wrapper: the dots are fitted to it
  photoImg: HTMLImageElement; // gets the inverse mask while the spotlight is on
  cloud: DotCloud;
  reduced: boolean;
  onReady: () => void;        // dots are mostly in place: show the text
  onSettled: () => void;      // the dots hand over to the photo
}): SceneHandle {
  const { host, stage, photo, photoImg, cloud, reduced, onReady, onSettled } = opts;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const makeRenderer = (z: number) => {
    const r = new THREE.WebGLRenderer({ antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
    r.setPixelRatio(dpr); r.setClearColor(0x000000, 0);
    const c = r.domElement;
    c.style.cssText = `position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:${z}`;
    stage.appendChild(c);
    return r;
  };
  const bustR = makeRenderer(3), dustR = makeRenderer(4);
  const bustCanvas = bustR.domElement;

  const mat = (vs: string, fs: string, uniforms: Record<string, THREE.IUniform>) =>
    new THREE.ShaderMaterial({
      vertexShader: vs, fragmentShader: fs, uniforms, transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const bustScene = new THREE.Scene(), dustScene = new THREE.Scene();

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(cloud.position, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(cloud.normal, 3));
  geo.setAttribute("aRand", new THREE.BufferAttribute(cloud.rand, 1));
  geo.setAttribute("aShade", new THREE.BufferAttribute(cloud.shade, 3));
  geo.setAttribute("aPart", new THREE.BufferAttribute(cloud.part, 1));
  const U = {
    uTime: { value: 0 }, uAssemble: { value: reduced ? 1 : 0 }, uSize: { value: 26 * dpr },
    uGlint: { value: -9 }, uShine: { value: 99 }, uHead: { value: new THREE.Vector2() },
    uLight: { value: new THREE.Vector3(-1.4, 1.2, 1.6) },
    uRingCenter: { value: TARGET.clone() }, uRingRadius: { value: 1 }, uScale: { value: 1 }, uOffset: { value: new THREE.Vector3() },
    uInk: { value: new THREE.Color(INK) }, uBlue: { value: new THREE.Color(TECH) }, uCream: { value: new THREE.Color(CREAM) },
  };
  const bust = new THREE.Points(geo, mat(BUST_VERT, BUST_FRAG, U)); bust.frustumCulled = false; bustScene.add(bust);

  const lightGeo = new THREE.BufferGeometry();
  lightGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
  const lightU = { uLight: U.uLight, uSize: { value: 240 * dpr }, uOn: { value: reduced ? 1 : 0 } };
  const light = new THREE.Points(lightGeo, mat(LIGHT_VERT, LIGHT_FRAG, lightU)); light.frustumCulled = false; bustScene.add(light);

  const DUST = 900;
  const dp = new Float32Array(DUST * 3), dr = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) { dp[i * 3] = (Math.random() - 0.5) * 18; dp[i * 3 + 1] = (Math.random() - 0.5) * 12; dp[i * 3 + 2] = -6 + Math.random() * 8; dr[i] = Math.random(); }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));
  dustGeo.setAttribute("aRand", new THREE.BufferAttribute(dr, 1));
  const dustU = { uTime: U.uTime, uSize: { value: 22 * dpr }, uOn: { value: reduced ? 1 : 0 }, uInk: U.uInk };
  const dust = new THREE.Points(dustGeo, mat(DUST_VERT, DUST_FRAG, dustU)); dust.frustumCulled = false; dustScene.add(dust);

  let W = 1, H = 1, spotR0 = 180, photoBox = { l: 0, t: 0, r: 0, b: 0 };
  const resize = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight);
    bustR.setSize(W, H, false); dustR.setSize(W, H, false);
    camera.aspect = W / H;
    const dist = Math.max(2.35 / TAN15, 1.7 / (TAN15 * camera.aspect));
    camera.position.set(0, TARGET.y, dist); camera.lookAt(TARGET); camera.updateProjectionMatrix();
    const wpp = (2 * dist * TAN15) / H;            // world units per CSS pixel at the figure's depth
    U.uRingRadius.value = 92 * wpp;
    // fit the dots exactly over the photo
    const pw = photo.offsetWidth, ph = photo.offsetHeight, pl = photo.offsetLeft, pt = photo.offsetTop;
    const cx = pl + pw / 2, bottom = pt + ph;
    U.uScale.value = ph * wpp;
    U.uOffset.value.set((cx - W / 2) * wpp, TARGET.y - (bottom - H / 2) * wpp, 0);
    spotR0 = ph * 0.23;
    photoBox = { l: pl, t: pt, r: pl + pw, b: bottom };
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(stage); ro.observe(photo);

  // ---- pointer
  const ndc = new THREE.Vector2();
  let pointerOn = false, lastTouch = -1e9;
  let mx = -9999, my = -9999, sx = -9999, sy = -9999, inside = false;
  const raycaster = new THREE.Raycaster();
  const target = new THREE.Vector3(1.9, 1.3, 2.6);
  const onMove = (e: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    ndc.set((x / rect.width) * 2 - 1, -((y / rect.height) * 2 - 1));
    pointerOn = true;
    if (e.pointerType === "touch") lastTouch = performance.now();
    mx = x; my = y;
    inside = x > photoBox.l - 30 && x < photoBox.r + 30 && y > photoBox.t - 30 && y < photoBox.b + 30;
    if (sx < -9000) { sx = x; sy = y; }
  };
  const onLeave = () => { pointerOn = false; inside = false; };
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerdown", onMove);
  host.addEventListener("pointerleave", onLeave);

  // ---- loop
  const head = new THREE.Vector2();
  let t = 0, prev = performance.now(), raf = 0, ready = false, settled = false, settleT = 0, R = 0, headAmt = 1, active = true;
  const ease = (rate: number, dt: number) => 1 - Math.exp(-dt * rate);

  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!active) { prev = performance.now(); return; }
    const now = performance.now();
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now; t += dt;
    if (!reduced) U.uTime.value = t;

    const assemble = reduced ? 1 : Math.min(1, t / 2.6);
    U.uAssemble.value = assemble;
    if (!ready && assemble > 0.55) { ready = true; onReady(); }
    if (!reduced) {
      lightU.uOn.value += (Math.min(1, 1.6 * assemble) - lightU.uOn.value) * ease(4, dt);
      dustU.uOn.value += (1 - dustU.uOn.value) * ease(0.8, dt);
      const s = (t - 2.34) / 2.2;
      U.uShine.value = s >= 0 && s <= 1 ? 2.8 - (1 - (1 - s) * (1 - s)) * 7.4 : 99;
      if (t >= 4.6) {
        const ph = (t - 4.6) % 4.2;
        const gmin = cloud.glintMinX * U.uScale.value + U.uOffset.value.x, gmax = cloud.glintMaxX * U.uScale.value + U.uOffset.value.x;
        U.uGlint.value = ph < 0.9 ? gmin - 0.15 + (ph / 0.9) * (gmax - gmin + 0.3) : -9;
      }
    }
    if (!settled && t >= (reduced ? 0.2 : 4.75)) { settled = true; onSettled(); }
    if (settled) settleT += dt;

    const touchHold = performance.now() - lastTouch < 1500;
    const usePointer = pointerOn && (lastTouch < -1e8 || touchHold);
    let headTarget: [number, number], rateH = 3;
    if (usePointer) {
      raycaster.setFromCamera(ndc, camera);
      const o = raycaster.ray.origin, d = raycaster.ray.direction, k = (2.6 - o.z) / d.z;
      target.set(o.x + d.x * k, o.y + d.y * k, 2.6);
      headTarget = [0.5 * ndc.x, 0.18 * ndc.y];
    } else {
      target.set(1.9 * Math.sin(0.45 * t), 0.5 + 0.8 * Math.cos(0.33 * t), 2.6);
      headTarget = [0.35 * Math.sin(0.45 * t), 0.12 * Math.cos(0.33 * t)];
      rateH = 1.5;
    }
    if (reduced) U.uLight.value.copy(target); else U.uLight.value.lerp(target, ease(5, dt));
    if (!reduced) { head.x += (headTarget[0] - head.x) * ease(rateH, dt); head.y += (headTarget[1] - head.y) * ease(rateH, dt); }
    // once the photo is back, the head turns a little less so the dots stay in register with it
    headAmt += ((settled ? 0.5 : 1) - headAmt) * ease(2, dt);
    U.uHead.value.set(head.x * headAmt, -head.y * headAmt);

    // ---- hand-over to the photo + spotlight reveal (soft radial mask that follows the cursor)
    const fadeOut = settled ? Math.max(0, 1 - settleT / 0.9) : 1;
    const spotMode = settled && fadeOut === 0;
    const wantR = spotMode && inside && usePointer ? spotR0 : 0;
    R += (wantR - R) * ease(9, dt);
    sx += (mx - sx) * ease(6, dt); sy += (my - sy) * ease(6, dt); // ~10% per frame
    if (spotMode) {
      bustCanvas.style.opacity = "1";
      const r = Math.max(0.01, R);
      const reveal = `radial-gradient(circle at ${sx}px ${sy}px, #000 0, #000 ${r * 0.62}px, rgba(0,0,0,.5) ${r * 0.8}px, transparent ${r}px)`;
      const hide = `radial-gradient(circle at ${sx}px ${sy}px, transparent 0, transparent ${r * 0.62}px, rgba(0,0,0,.5) ${r * 0.8}px, #000 ${r}px)`;
      bustCanvas.style.maskImage = bustCanvas.style.webkitMaskImage = reveal;
      photoImg.style.maskImage = photoImg.style.webkitMaskImage = R < 0.5 ? "none" : hide;
    } else {
      bustCanvas.style.maskImage = bustCanvas.style.webkitMaskImage = "none";
      bustCanvas.style.opacity = String(fadeOut);
    }
    bustR.render(bustScene, camera);
    dustR.render(dustScene, camera);
  };
  raf = requestAnimationFrame(frame);

  return {
    setActive: (on) => { active = on; },
    dispose: () => {
      cancelAnimationFrame(raf); ro.disconnect();
      host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerdown", onMove); host.removeEventListener("pointerleave", onLeave);
      [geo, lightGeo, dustGeo].forEach((g) => g.dispose());
      [bust, light, dust].forEach((o) => (o.material as THREE.Material).dispose());
      bustR.dispose(); dustR.dispose(); bustCanvas.remove(); dustR.domElement.remove();
      photoImg.style.maskImage = photoImg.style.webkitMaskImage = "none";
    },
  };
}
