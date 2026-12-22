// The 2.5D heroes, built from flat layers like a stage set. The front layer is the people and the ground they stand on,
// taken together from one picture, so their feet, shadows and reflections are real and they move as one: they cannot
// float. Behind it, three layers cut by depth from the same scene without the people (near land, far land, sky) move
// less and less with the pointer; where the front layer moves aside, the empty scene shows what was behind the people.
// Only the light is made here. The people have a normal map (the shape of faces, folds and bodies, estimated from the
// picture's depth), so a lamp that follows the pointer moves over them with depth, like a light moved around a face.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { makeLight } from './light.js';
import { PIC, bytes, drop, picture } from './pictures.js';

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const NOISE = /* glsl */`
  float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }`;
const DEPTH = [1, .55, .3, .12];          // how much each layer follows the lean: people and ground, near land, far land, sky

// `hub`: the scene every other goes back to; it stays on the card.
export function scene(stage, first, hub) {
  const params = new URLSearchParams(location.hash.slice(1));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('still');
  const canvas = stage.querySelector('canvas.gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const root = new THREE.Scene(); root.background = new THREE.Color(0x080c10);
  const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);   // stage pixels, y up
  const manager = new THREE.LoadingManager();
  // a phone shows a hero some 1,200 pixels wide: half the master's width, a quarter of its memory
  const width = stage.clientWidth < 700 ? 1280 : 0;
  const files = (c) => [0, 1, 2, 3].map((k) => [`/media/company/${c.plate}_L${k}.webp`, true]).concat([[`/media/company/${c.plate}_N.webp`, false]]);
  const cache = {};
  const tex = ([src, srgb]) => (cache[src] ??= (() => {
    const t = picture(src, { srgb, width, manager });
    t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
    t.ready.then(() => { if (cache[src] === t && t.image) renderer.initTexture(t); });
    return t;
  })());

  const U = { uTime: { value: 0 }, uStage: { value: new THREE.Vector2(1, 1) }, uLight: { value: new THREE.Vector2() }, uKeyCol: { value: new THREE.Color(1, .95, .88) },
    uFlash: { value: 0 }, uFlashAt: { value: new THREE.Vector2() }, uLamp: { value: new THREE.Vector3(0, 0, 1) },
    uPoster: { value: 0 }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) } };

  // ------------------------------------------------------------------ the layers
  const layerMat = (k) => new THREE.ShaderMaterial({
    uniforms: { ...U, uMap: { value: null }, uNrm: { value: null }, uImgAspect: { value: 1.6 }, uFocus: { value: .5 }, uQuad: { value: new THREE.Vector4(0, 0, 1, 1) }, uK: { value: k } },
    vertexShader: VERT,
    fragmentShader: /* glsl */`
      uniform sampler2D uMap, uNrm; uniform vec2 uStage, uLight, uFlashAt; uniform vec3 uLamp, uKeyCol; uniform vec4 uQuad, uRect; uniform float uImgAspect, uFocus, uTime, uFlash, uK, uPoster; varying vec2 vUv;
      ${PIC}
      ${NOISE}
      vec2 cover(vec2 s){ vec2 uv = s - .5; float r = (uQuad.z / uQuad.w) / uImgAspect;
        if (r > 1.) uv.y /= r; else uv.x *= r;
        float hw = .5 * min(r, 1.); float cx = clamp(uFocus, hw, 1. - hw);
        return uv + vec2(r < 1. ? cx : .5, .5); }
      // tall screens: the picture is fitted to the group's width and stands low; the sky above is the sky layer's top, extended
      vec2 poster(vec2 s){ vec2 lp = (s - .5) * uQuad.zw + uStage * .5; return (lp - uRect.xy) / uRect.zw; }
      void main(){
        vec2 p = uPoster > .5 ? poster(vUv) : cover(vUv);
        float far = step(2.5, uK);
        float inside = uPoster > .5 ? step(0., p.x) * step(p.x, 1.) * step(0., p.y) * step(p.y, 1.) : 1.;
        float below = uPoster > .5 ? 1. - smoothstep(0., .085, p.y) : 0.;   // the ground is in the night before the picture ends
        if (uPoster > .5 && far > .5) p = clamp(p, vec2(.002), vec2(.998));
        p += far * vec2(sin(uTime * .021) * .004, 0.) + far * (vn(p * 3. + uTime * .03) - .5) * .003;   // the far sky drifts a little
        vec4 t = PIC(uMap, p);
        vec2 px = uQuad.xy + (vUv - .5) * uQuad.zw;
        float person = 0.; vec3 col = t.rgb;
        if (uK < .5) {
          // the front layer: the people keep their own colours; only the ground and sky take the grade
          person = PIC(uNrm, p).a;
        }
        // the background goes to a neutral, dark charcoal (no hue test: that made blocks on near-grey pixels); people keep their colours
        float bgw = uK < .5 ? 1. - person : 1.;
        col = mix(col, vec3(dot(col, vec3(.2126, .7152, .0722))), .3 * bgw) * mix(1., .95, bgw);
        col = mix(vec3(dot(col, vec3(.2126, .7152, .0722))), col, 1.14);   // a little more colour everywhere
        col = (col - .42) * 1.07 + .42;                                    // and a touch more contrast
        float fall = exp(-pow(length(px - uLight) / uStage.y, 2.) * 1.4);
        col *= mix(.8, 1.06, fall);
        col += col * uFlash * exp(-length(px - uFlashAt) / uStage.y * 3.) * 1.2;
        col = mix(col, vec3(.031, .047, .063), below);
        gl_FragColor = vec4(col, far > .5 ? 1. : t.a * inside);
      }`,
    transparent: true, depthTest: false, depthWrite: false,
  });
  const layers = [0, 1, 2, 3].map((k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), layerMat(k)); m.renderOrder = 3 - k; root.add(m); return m; });
  layers[3].material.transparent = false;

  // ------------------------------------------------------------------ drifting motes and one slow light slash
  const MOTES = 160;
  const mg = new THREE.BufferGeometry();
  const seed = new Float32Array(MOTES * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
  mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MOTES * 3), 3)); mg.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
  const motes = new THREE.Points(mg, new THREE.ShaderMaterial({
    uniforms: { ...U, uCol: { value: new THREE.Color(1, .97, .92) }, uRise: { value: .0025 }, uSize: { value: 4.5 }, uPx: { value: 1 }, uArea: { value: new THREE.Vector4(0, .15, 1, .95) } },
    vertexShader: /* glsl */`
      attribute vec4 seed; uniform float uTime, uRise, uSize, uPx; uniform vec2 uStage; uniform vec4 uArea; varying float vA;
      void main(){
        vec2 p = vec2(mix(uArea.x, uArea.z, seed.x), mix(uArea.y, uArea.w, fract(seed.y + uTime * uRise * (.5 + seed.z))));
        p.x += sin(uTime * (.2 + seed.w * .3) + seed.z * 20.) * .01;
        vA = (.35 + .65 * (.5 + .5 * sin(uTime * (.6 + seed.w * 1.4) + seed.x * 30.))) * smoothstep(0., .08, p.y - uArea.y) * smoothstep(0., .08, uArea.w - p.y);
        gl_Position = projectionMatrix * vec4(p * uStage, 0., 1.);
        gl_PointSize = uSize * uPx * (.35 + seed.z);
      }`,
    fragmentShader: `uniform vec3 uCol; varying float vA; void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(uCol * vA * smoothstep(.5, .0, r) * 1.4, 1.); }`,
    transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
  }));
  motes.frustumCulled = false; motes.renderOrder = 80; root.add(motes);
  const slash = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: { ...U, uAmt: { value: .3 } }, vertexShader: VERT,
    fragmentShader: /* glsl */`
      uniform vec2 uStage, uLight; uniform float uTime, uAmt; varying vec2 vUv;
      void main(){
        vec2 p = vUv * uStage / uStage.y;
        vec2 dir = normalize(vec2(1., -.58));
        vec2 c = uLight / uStage.y + vec2(-.25, -.18) + dir * sin(uTime * .05) * .25;
        float across = dot(p - c, vec2(-dir.y, dir.x)), along = dot(p - c, dir);
        float core = exp(-pow(across / .0045, 2.)), wide = exp(-pow(across / .03, 2.)) * .25;
        float len = exp(-pow(along / .45, 2.));
        vec3 rainbow = .5 + .5 * cos(6.2832 * (across * 18. + vec3(0., .33, .67)));
        gl_FragColor = vec4((vec3(1.) * core + rainbow * wide) * len * uAmt, 1.);
      }`,
    transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
  }));
  slash.renderOrder = 90; root.add(slash);

  // ------------------------------------------------------------------ the light chain shared with the rest of the site
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(root, camera));
  const light = makeLight(renderer, composer, new THREE.TextureLoader(manager));
  composer.addPass(new OutputPass());

  // ------------------------------------------------------------------ choosing a scene, laying it out
  let cfg = null, W = 1, H = 1;
  function show(c) {
    cfg = c;
    const maps = files(c).map(tex);
    layers.forEach((m, k) => {
      const u = m.material.uniforms; u.uMap.value = maps[k]; u.uFocus.value = c.focus ?? .5;
      if (k === 0) u.uNrm.value = maps[4];
    });
    U.uKeyCol.value.setRGB(...(c.keyCol || [1, .95, .88]));
    const m = motes.material.uniforms, mc = c.motes || {};
    m.uCol.value.setRGB(...(mc.col || [1, .97, .92])); m.uRise.value = mc.rise ?? .0025; m.uSize.value = mc.size ?? 4.5; m.uArea.value.set(...(mc.area || [0, .15, 1, .95]));
    motes.visible = c.motes !== false;
    slash.material.uniforms.uAmt.value = c.slash ?? .22;
    light.set(c.light || 'haze'); light.tune({ grain: .028, disp: .001, star: [.3, 1, .52, 1.4], ...(c.tune || {}) });
    layout();
  }
  // on a tall screen (phones, tablets upright) the group fills the width and stands low, with the sky above for the words
  let rect = null;
  function place() {
    const tall = W / H < 1.05; U.uPoster.value = tall ? 1 : 0; rect = null; if (!tall) return;
    const g = cfg?.group || [.3, .3, .8, .9], gw = g[2] - g[0], gcx = (g[0] + g[2]) / 2;
    const iw = W / (gw + (W < 700 ? .12 : .34)), ih = iw / 1.6;
    const top = H * (W < 700 ? .9 : .88) - g[3] * ih;
    rect = [W / 2 - gcx * iw, H - (top + ih), iw, ih]; U.uRect.value.set(...rect);
  }
  function layout() {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight);
    renderer.setSize(W, H, false); composer.setSize(W, H); light.resize(W, H);
    camera.right = W; camera.top = H; camera.updateProjectionMatrix();
    U.uStage.value.set(W, H);
    motes.material.uniforms.uPx.value = renderer.getPixelRatio() * H / 900;
    slash.position.set(W / 2, H / 2, 0); slash.scale.set(W, H, 1);
    place();
  }
  new ResizeObserver(layout).observe(stage);
  // a point of the picture (0..1 from the top left) on the stage, for the front layer at rest
  function onStage([x, y]) {
    if (rect) return [rect[0] + x * rect[2], rect[1] + (1 - y) * rect[3]];
    const qw = W * 1.05, qh = H * 1.05, r = (qw / qh) / 1.6;
    const hw = .5 * Math.min(r, 1), cx = r < 1 ? Math.min(1 - hw, Math.max(hw, cfg?.focus ?? .5)) : .5;
    let u = x - cx, v = y - .5;
    if (r > 1) v *= r; else u /= r;
    return [W / 2 + u * qw, H / 2 - v * qh];
  }

  // ------------------------------------------------------------------ motion: a right-to-left settle on open, then the pointer leans the layers
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, mouse: false };
  addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); ptr.tx = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)); ptr.ty = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)); ptr.mouse = e.pointerType === 'mouse'; });
  const timer = new THREE.Timer();
  let opened = 0, paused = false, onScreen = true, flashT = -9, flashNext = 2;
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(stage);
  function draw() {
    requestAnimationFrame(draw);
    if ((!onScreen || paused) && !reduce) return;
    timer.update();
    const t = reduce ? 8 : timer.getElapsed() + Number(params.get('t') || 0);
    ptr.x += (ptr.tx - ptr.x) * .045; ptr.y += (ptr.ty - ptr.y) * .045;
    const open = reduce ? 1 : 1 - Math.pow(1 - Math.min(1, (t - opened) / 7), 3);
    const lean = { x: (1 - open) * .012 + ptr.x * .006, y: ptr.y * .004 };
    U.uTime.value = t;
    // the people and their ground move the most, the sky the least
    layers.forEach((m, k) => {
      const qw = W * 1.05, qh = H * 1.05, x = W / 2 + lean.x * W * 1.2 * DEPTH[k], y = H / 2 - lean.y * H * .9 * DEPTH[k];
      m.position.set(x, y, 0); m.scale.set(qw, qh, 1); m.material.uniforms.uQuad.value.set(x, y, qw, qh);
    });
    // the key light drifts a little around its place
    const kl = cfg?.key || [.7, .3];
    const lx = (kl[0] + Math.sin(t * .07) * .05) * W, ly = (1 - kl[1] + Math.cos(t * .05) * .03) * H;
    U.uLight.value.set(lx, ly);
    light.tune({ key: [lx / W, ly / H, .7], keyFloor: .12 });
    const g = cfg?.group || [.4, .3, .7, .9];
    // marketing: camera flashes on the people now and then, never more than about two a second
    if (cfg?.flash && !reduce && t > flashNext) {
      flashT = t;
      const [fx, fy] = onStage([g[0] + Math.random() * (g[2] - g[0]), g[1] + (.1 + Math.random() * .4) * (g[3] - g[1])]);
      U.uFlashAt.value.set(fx, fy);
      flashNext = t + (Math.random() < .3 ? .5 : 1.4 + Math.random() * 3);
    }
    const fa = t - flashT; U.uFlash.value = cfg?.flash ? Math.max(0, 1 - fa / .08) + (fa > 0 ? Math.exp(-fa * 9) * .35 : 0) : 0;
    light.update(t);
    composer.render();
  }

  show(first);
  manager.onLoad = () => { layout(); document.dispatchEvent(new Event('stage-ready')); };
  draw();
  return {
    show(c) { show(c); opened = timer.getElapsed(); },
    // downloaded only, so a scene that may never open costs no memory
    warm(c) { return Promise.allSettled(files(c).map(([src]) => bytes(src))); },
    // ready to show. A scene that is neither shown, next nor the hub leaves the card.
    load(c) {
      const stay = new Set([hub, cfg, c].flatMap(files).map(([src]) => src));
      for (const src of Object.keys(cache)) if (!stay.has(src)) { drop(cache[src]); delete cache[src]; }
      return Promise.all(files(c).map((f) => tex(f).ready)).then(() => layout());
    },
    pause(b) { paused = b; },
  };
}
