// The four team cards: one character each, drawn live in one canvas behind the card grid so they share the light.
// At rest every card is dark. The card under the pointer (or, on touch screens, the one in the middle of the screen)
// is lit: its picture lifts, leans with the pointer a little, and its world shows its own small effect.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { makeLight } from './light.js';

const NOISE = /* glsl */`
  float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
  float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }`;

// every character stands at the same height and distance: the person's head (hats and hoods trimmed a little) and feet,
// measured once from each picture (BiRefNet mask, 0..1 from the top), are placed on the same two lines in every card
const HEAD = .135, FEET = 1.0;
const FIT = { e4: [.149, .982, .491], e4b: [.153, .988, .478], e4c: [.152, .992, .487], p1a: [.143, .859, .488], p1b: [.203, .939, .492], p1c: [.172, .942, .505],
  m5a: [.137, .978, .504], m5b: [.144, .984, .502], m5c: [.144, .981, .501], d1: [.165, .964, .481], d1b: [.165, .973, .48], d1c: [.14, .973, .48], o5: [.15, .961, .495],
  pool_e1: [.148, .984, .487], pool_e2: [.148, .98, .476], pool_p2x: [.168, .928, .492], pool_d1x: [.179, .969, .481] };

// effect per world: 0 none, 1 fibre glints rising (engineering), 2 spores (product), 3 camera flashes (marketing), 4 drifting light (design)
const KIND = { engineering: 1, product: 2, marketing: 3, design: 4, operations: 4 };

export function cards(grid) {
  const params = new URLSearchParams(location.hash.slice(1));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('still');
  const touch = matchMedia('(hover: none)').matches;
  const canvas = grid.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x080c10);
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -10, 10);
  const loader = new THREE.TextureLoader(new THREE.LoadingManager());
  const imgLoader = new THREE.ImageLoader(loader.manager);
  const tex = (src, srgb = true) => { // retries twice if the network drops a picture
    const t = new THREE.Texture(); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    const get = (n) => imgLoader.load(src + (n ? `?r=${n}` : ''), (img) => { t.image = img; t.needsUpdate = true; }, undefined, () => { if (n < 2) setTimeout(() => get(n + 1), 400 * (n + 1)); });
    get(0); return t;
  };
  const els = [...grid.querySelectorAll('.card')];

  const list = els.map((el, i) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uFit: { value: new THREE.Vector3(0, 0, .5) }, uMap: { value: null }, uDepth: { value: null }, uImgAspect: { value: 2 / 3 }, uAspect: { value: 2 / 3 }, uFocus: { value: .5 },
        uLit: { value: 0 }, uPar: { value: new THREE.Vector2() }, uTime: { value: 0 }, uKind: { value: KIND[el.dataset.world] || 0 },
        uSize: { value: new THREE.Vector2(1, 1) }, uFlash: { value: 0 }, uFlashAt: { value: new THREE.Vector2(.5, .5) }, uSeed: { value: i * 3.1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uMap, uDepth; uniform vec3 uFit; uniform float uImgAspect, uAspect, uFocus, uLit, uTime, uKind, uFlash, uSeed; uniform vec2 uPar, uSize, uFlashAt; varying vec2 vUv;
        ${NOISE}
        vec2 cover(vec2 s){ vec2 uv = s - .5; float r = uAspect / uImgAspect;
          if (r > 1.) uv.y /= r; else uv.x *= r;
          float hw = .48 * min(r, 1.); float cx = clamp(uFocus, hw, 1. - hw);
          return uv * .96 + vec2(r < 1. ? cx : .5, .5); }
        vec2 fit(vec2 v){
          if (uFit.y <= 0.) return cover(v);
          float s = (uFit.y - uFit.x) / (${FEET.toFixed(3)} - ${HEAD.toFixed(3)});
          float top = uFit.x + ((1. - v.y) - ${HEAD.toFixed(3)}) * s;
          return vec2(uFit.z + (v.x - .5) * s * uAspect / uImgAspect, 1. - top); }
        // small specks on a grid of cells, each rising at its own pace: cheap particles inside the card
        float specks(vec2 q, float rise, float dens){
          vec2 g = vec2(9., 14.); q.y -= uTime * rise; vec2 c = floor(q * g), f = fract(q * g) - .5;
          float on = step(1. - dens, h21(c + uSeed)); vec2 o = vec2(h21(c + 3.), h21(c + 7.)) - .5;
          float tw = .5 + .5 * sin(uTime * (1. + h21(c) * 2.) + h21(c) * 40.);
          return on * tw * exp(-dot(f - o * .6, f - o * .6) * 260.);
        }
        void main(){
          vec2 uv = fit(vUv);
          // soft depth (a lower mip) so the lean stretches edges a little instead of doubling the character
          vec2 o = uPar * vec2(1., -1.);
          float d = texture2D(uDepth, uv, 3.).r;
          for (int i = 0; i < 3; i++) d = texture2D(uDepth, uv - o * (d - .4), 3.).r;
          vec2 p = uv - o * (d - .4);
          vec3 col = texture2D(uMap, p).rgb;
          // the background turns to a dark neutral charcoal (the person keeps their colours), then: dark at rest, lifted when lit
          float bg = 1. - smoothstep(.15, .45, d);
          col = mix(col, vec3(dot(col, vec3(.2126, .7152, .0722))) * .8, bg * .6);
          col = pow(col * mix(.82, 1.02, uLit), vec3(mix(1.08, 1., uLit)));
          col = mix(vec3(dot(col, vec3(.299, .587, .114))), col, mix(.95, 1.12, uLit));
          float far = 1. - smoothstep(.15, .45, d);
          vec2 q = vUv * vec2(uAspect, 1.);
          vec3 fx = vec3(0.);
          if (uKind == 1.) fx = vec3(.75, .9, 1.) * specks(q, .02, .1) * (1. - smoothstep(.2, .45, vUv.y)) * 2.2;            // fibre tips twinkling at the bottom
          if (uKind == 2.) fx = vec3(1., .86, .55) * specks(q + vec2(sin(uTime * .3 + q.y * 3.) * .02, 0.), .035, .07) * 1.8;  // spores drifting up
          if (uKind == 4.) fx = vec3(1., .95, .85) * specks(q * .8, .012, .06) * far * 1.6;                                 // light drifting in the glass roof
          if (uKind == 3.) {                                                                                                // camera flashes from the crowd
            float fd = length((vUv - uFlashAt) * vec2(uAspect, 1.));
            col += col * uFlash * (.5 + 1.5 * d) * exp(-fd * 2.2) + vec3(1.) * uFlash * exp(-fd * 22.) * 2.;
          }
          col += fx * uLit;
          // the bottom darkens for the words, and the corners round off
          col *= mix(.25, 1., smoothstep(.0, .42, vUv.y));
          vec2 px = (abs(vUv - .5) * uSize) - (uSize * .5 - 10.);
          float corner = 1. - smoothstep(-.5, .5, length(max(px, 0.)) - 10.);
          gl_FragColor = vec4(mix(vec3(.0024, .0037, .0052), col, corner), 1.);   // outside the corner: the page colour
        }`
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    scene.add(mesh);
    const c = { el, mesh, mat, lit: 0, target: 0, ptr: new THREE.Vector2(), ptrT: new THREE.Vector2(), flashNext: 1, flashT: -9 };
    el.addEventListener('pointerenter', () => { if (!touch) list.forEach((x) => (x.target = x === c ? 1 : 0)); });
    el.addEventListener('pointerleave', () => { if (!touch) c.target = 0; });
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); c.ptrT.set((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); });
    el.addEventListener('focus', () => list.forEach((x) => (x.target = x === c ? 1 : 0)));
    return c;
  });

  function setImage(c, id, focus = .5) {
    c.mat.uniforms.uMap.value = tex(`/media/company/${id}.webp`);
    c.mat.uniforms.uDepth.value = tex(`/media/company/${id}_depth.webp`, false);
    c.mat.uniforms.uFocus.value = focus;
    const f = FIT[id]; c.mat.uniforms.uFit.value.set(f ? f[0] : 0, f ? f[1] : 0, f ? f[2] : .5);
  }
  els.forEach((el, i) => setImage(list[i], el.dataset.img, Number(el.dataset.focus || .5)));

  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  const light = makeLight(renderer, composer, loader);
  light.set('haze'); light.tune({ ghost: 0, dirt: .12, disp: .0004, grain: .022 });
  composer.addPass(new OutputPass());

  let W = 1, H = 1;
  function layout() {
    const g = grid.getBoundingClientRect();
    W = Math.max(1, g.width); H = Math.max(1, g.height);
    renderer.setSize(W, H, false); composer.setSize(W, H); light.resize(W, H);
    camera.right = W; camera.bottom = -H; camera.updateProjectionMatrix();
    list.forEach((c) => {
      const r = c.el.getBoundingClientRect();
      c.mesh.position.set(r.left - g.left + r.width / 2, -(r.top - g.top + r.height / 2), 0);
      c.mesh.scale.set(r.width, r.height, 1);
      c.mat.uniforms.uAspect.value = r.width / r.height; c.mat.uniforms.uSize.value.set(r.width, r.height);
    });
  }
  new ResizeObserver(layout).observe(grid); layout();

  let visible = false, paused = false;
  let running = false;
  const kick = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { rootMargin: '100px' }).observe(grid);
  const timer = new THREE.Timer();
  function draw() {
    running = false;
    timer.update();
    const t = timer.getElapsed();
    // on touch screens the card nearest the middle of the screen is the lit one
    if (touch) {
      let best = null, bd = 1e9;
      list.forEach((c) => { const r = c.el.getBoundingClientRect(); const dd = Math.abs(r.top + r.height / 2 - innerHeight / 2) + Math.abs(r.left + r.width / 2 - innerWidth / 2) * .5; if (dd < bd) { bd = dd; best = c; } });
      list.forEach((c) => (c.target = c === best ? 1 : 0));
    }
    list.forEach((c) => {
      c.lit += (c.target - c.lit) * (reduce ? 1 : .06);
      c.ptr.lerp(c.target ? c.ptrT : new THREE.Vector2(), .05);
      const u = c.mat.uniforms;
      u.uLit.value = c.lit; u.uTime.value = t;
      u.uPar.value.set(c.ptr.x * .006, c.ptr.y * .003);
      // marketing: a flash now and then while the card is lit, never more than about two a second
      if (u.uKind.value === 3) {
        if (!reduce && c.target && t > c.flashNext) { c.flashT = t; u.uFlashAt.value.set(.1 + Math.random() * .8, .45 + Math.random() * .3); c.flashNext = t + (Math.random() < .3 ? .5 : 1.2 + Math.random() * 2.5); }
        const fa = t - c.flashT; u.uFlash.value = Math.max(0, 1 - fa / .09) * 1.2 + (fa > 0 ? Math.exp(-fa * 9) * .4 : 0);
      }
    });
    light.update(t);
    composer.render();
    if (visible && !reduce && !paused) kick();
  }
  loader.manager.onLoad = () => kick();
  return {
    // change the picture and the world of the card at index i (the team page reuses one grid for every team)
    setAt(i, id, world) { const c = list[i]; if (!c) return; c.el.dataset.world = world; c.mat.uniforms.uKind.value = KIND[world] || 0; setImage(c, id); layout(); },
    pause(b) { paused = b; if (!b) kick(); },
    layout,
  };
}
