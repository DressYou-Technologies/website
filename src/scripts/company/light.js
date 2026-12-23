// The light: one post chain shared by every world, tuned per world.
// - bloom: a mip chain with the 13-tap downsample and tent upsample from "Next Generation Post Processing in Call of Duty:
//   Advanced Warfare" (Jimenez, SIGGRAPH 2014), so the glow is wide and soft without the blocky halos of a plain blur
// - star glints: Kawase-style streaks (GDC 2003), iterated with growing steps along 2 to 4 axes, on the brightest points only
// - anamorphic streak: the same technique along one long horizontal axis
// - halation: a wide, warm glow from the lower mips, as film does around highlights
// - lens dirt lit by the bloom, prismatic dispersion toward the edges, grain and a halftone print screen shared by all worlds
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const quad = (frag, uniforms) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: frag, depthTest: false, depthWrite: false }));
const rt = () => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });

export const PRESETS = {
  // bloom, threshold, halation, star (strength, axes, angle, reach), anamorphic, dirt, dispersion, grain, halftone, tint of the glow
  // exp: exposure of the picture itself, as it looks on screen (the chain works in linear light, so it is raised to 2.2 inside), crush: deepens the shadows (DressYou is mostly black), key: [x, y, radius] where light may bloom (0 = anywhere)
  film:    { bloom: .38, thr: .84, hal: .32, star: [0, 2, 0, 1], ana: 0, dirt: .18, disp: .0015, grain: .035, tone: .14, glow: [1, .93, .85], exp: .86, crush: 1.2 },
  prism:   { bloom: .24, thr: .93, hal: .14, star: [.22, 2, .2, 1], ana: .2, dirt: .3, disp: .004, grain: .035, tone: .08, glow: [.95, .97, 1], whirl: .035, fish: .22, ghost: .22, exp: .8, crush: 1.22 },
  glitter: { bloom: .3, thr: .9, hal: .18, star: [.9, 4, .3926, 1.1], ana: .05, ghost: .1, dirt: .2, disp: .0018, grain: .035, tone: .3, glow: [1, .97, .92], exp: .8, crush: 1.25 },
  phosphor:{ bloom: .42, thr: .84, hal: .1, star: [.25, 2, 0, 1], ana: .12, dirt: .2, disp: .002, grain: .045, tone: .25, glow: [.75, 1, .82], exp: .8, crush: 1.22 },
  flash:   { bloom: .34, thr: .88, hal: .4, star: [.3, 3, .26, .9], ana: .14, ghost: .16, dirt: .25, disp: .0018, grain: .05, tone: .12, glow: [1, .9, .8], exp: .78, crush: 1.25 },
  // the hazy look of the team pictures: lifted and soft, glints run along the diagonal light slashes already in the pictures
  haze:    { bloom: .26, thr: .84, hal: .14, star: [.7, 1, -.52, 1.6], ana: .06, ghost: .08, dirt: .2, disp: .001, grain: .03, tone: .05, glow: [.96, .95, 1], exp: 1, crush: 1.04 },
  magic:   { bloom: .4, thr: .85, hal: .24, star: [.45, 4, 0, 1], ana: .06, dirt: .18, disp: .002, grain: .035, tone: .25, glow: [1, .95, .85], exp: .82, crush: 1.22 },
};

class LightPass extends Pass {
  constructor(loader) {
    super();
    this.p = { ...PRESETS.film }; this.target = { ...PRESETS.film };
    this.levels = 6;
    this.down = Array.from({ length: this.levels }, rt);
    this.up = Array.from({ length: this.levels - 1 }, rt);
    this.bright = rt(); this.starA = rt(); this.starB = rt(); this.starSum = rt(); this.starSum2 = rt(); this.anaA = rt(); this.anaB = rt();
    this.dirt = loader.load('/media/company/fx_dirt.webp');
    // highlights, kept only around the scene's one key light when a key is set, so light is used in one place, not everywhere
    this.qBright = quad(/* glsl */`uniform sampler2D tSrc; uniform float uThr, uKnee, uAspect, uKeyFloor, uExp, uCrush; uniform vec3 uKey; varying vec2 vUv;
      void main(){ vec3 c = pow(max(texture2D(tSrc, vUv).rgb * uExp, 0.), vec3(uCrush)); float b = max(c.r, max(c.g, c.b));
        float s = clamp(b - uThr + uKnee, 0., 2. * uKnee); s = s * s / (4. * uKnee + 1e-4);
        float m = 1.;
        if (uKey.z > 0.) m = mix(uKeyFloor, 1., 1. - smoothstep(uKey.z * .25, uKey.z, length((vUv - uKey.xy) * vec2(uAspect, 1.))));
        gl_FragColor = vec4(c * max(s, b - uThr) / max(b, 1e-4) * m, 1.); }`,
      { tSrc: { value: null }, uThr: { value: .7 }, uKnee: { value: .2 }, uAspect: { value: 1 }, uKeyFloor: { value: .15 }, uExp: { value: 1 }, uCrush: { value: 1 }, uKey: { value: new THREE.Vector3() } });
    this.qDown = quad(/* glsl */`uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uKaris; varying vec2 vUv;
      vec3 s(vec2 o){ return texture2D(tSrc, vUv + o * uTexel).rgb; }
      float kw(vec3 c){ return 1. / (1. + dot(c, vec3(.2126, .7152, .0722))); }
      void main(){
        vec3 a = s(vec2(-2, 2)), b = s(vec2(0, 2)), c = s(vec2(2, 2)), d = s(vec2(-2, 0)), e = s(vec2(0)), f = s(vec2(2, 0)),
             g = s(vec2(-2, -2)), h = s(vec2(0, -2)), i = s(vec2(2, -2)), j = s(vec2(-1, 1)), k = s(vec2(1, 1)), l = s(vec2(-1, -1)), m = s(vec2(1, -1));
        if (uKaris > .5) {
          // first mip: weight each group of four by its brightness so a single glittering pixel cannot flicker the whole glow
          vec3 g0 = (j + k + l + m) * .25, g1 = (a + b + d + e) * .25, g2 = (b + c + e + f) * .25, g3 = (d + e + g + h) * .25, g4 = (e + f + h + i) * .25;
          float w0 = kw(g0) * .5, w1 = kw(g1) * .125, w2 = kw(g2) * .125, w3 = kw(g3) * .125, w4 = kw(g4) * .125;
          gl_FragColor = vec4((g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4), 1.);
        } else gl_FragColor = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + k + l + m) * .125, 1.); }`,
      { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uKaris: { value: 0 } });
    this.qUp = quad(/* glsl */`uniform sampler2D tSrc, tAdd; uniform vec2 uTexel; uniform float uR, uMix; varying vec2 vUv;
      vec3 s(vec2 o){ return texture2D(tSrc, vUv + o * uTexel * uR).rgb; }
      void main(){
        vec3 up = (s(vec2(0)) * 4. + (s(vec2(0, 1)) + s(vec2(-1, 0)) + s(vec2(1, 0)) + s(vec2(0, -1))) * 2. + s(vec2(-1, 1)) + s(vec2(1, 1)) + s(vec2(-1, -1)) + s(vec2(1, -1))) / 16.;
        gl_FragColor = vec4(mix(texture2D(tAdd, vUv).rgb, up, uMix) + up * (1. - uMix) * 0., 1.); }`,
      { tSrc: { value: null }, tAdd: { value: null }, uTexel: { value: new THREE.Vector2() }, uR: { value: 1 }, uMix: { value: .6 } });
    // one streak step: 4 taps on each side along a direction, the step grows 4x per iteration
    this.qStreak = quad(/* glsl */`uniform sampler2D tSrc; uniform vec2 uDir; uniform float uStep, uAtt; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float wsum = 0.;
        for (int i = -3; i <= 3; i++) { float fi = float(i); float w = pow(uAtt, abs(fi) * uStep); c += texture2D(tSrc, vUv + uDir * fi * uStep).rgb * w; wsum += w; }
        gl_FragColor = vec4(c / wsum * 1.9, 1.); }`, { tSrc: { value: null }, uDir: { value: new THREE.Vector2() }, uStep: { value: 1 }, uAtt: { value: .93 } });
    this.qAddTo = quad(`uniform sampler2D tA, tB; uniform float uK; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tA, vUv).rgb + texture2D(tB, vUv).rgb * uK, 1.); }`,
      { tA: { value: null }, tB: { value: null }, uK: { value: 1 } });
    this.qClear = quad(`void main(){ gl_FragColor = vec4(0.); }`, {});
    this.qComp = quad(/* glsl */`
      uniform sampler2D tBase, tBloom, tHal, tStar, tAna, tDirt; uniform vec2 uRes; uniform float uTime, uBloom, uHal, uStar, uAna, uDirt, uDisp, uGrain, uTone, uFlash, uWhirl, uFish, uGhost, uExp, uCrush;
      uniform vec3 uGlow; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime) * 43758.5453); }
      void main(){
        // prismatic dispersion: red, green and blue sampled a little apart, more toward the edges
        vec2 dc0 = vUv - .5;
        // a vintage fisheye: the centre swells a little, the edges bend
        vec2 dc = dc0 * (1. + uFish * dot(dc0, dc0)) / (1. + uFish * .2);
        vec2 uvF = dc + .5; float r2 = dot(dc, dc);
        vec2 o = dc * uDisp * (1. + r2 * 6.);
        // lens whirl: the picture smears along circles, more toward the edges, like a long exposure while the camera turns
        vec3 base = vec3(0.);
        float sw = uWhirl * smoothstep(.04, .45, r2);
        for (int i = 0; i < 7; i++) {
          float a = (float(i) / 6. - .5) * sw; mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
          vec2 q = R * dc + .5; vec2 oq = R * o;
          base += vec3(texture2D(tBase, q + oq).r, texture2D(tBase, q).g, texture2D(tBase, q - oq).b);
        }
        base /= 7.;
        // the picture itself darker, with deeper shadows, before any light is added
        base = pow(max(base * uExp, 0.), vec3(uCrush));
        vec3 bloom = vec3(texture2D(tBloom, uvF + o * 2.).r, texture2D(tBloom, uvF).g, texture2D(tBloom, uvF - o * 2.).b);
        vec3 hal = texture2D(tHal, vUv).rgb;
        vec3 star = texture2D(tStar, vUv).rgb;
        vec3 ana = texture2D(tAna, vUv).rgb;
        float dirt = texture2D(tDirt, vUv).r;
        // lens ghosts: the bright parts mirrored through the centre at a few scales, with colour fringes, plus a thin halo ring
        vec3 ghosts = vec3(0.);
        if (uGhost > 0.) {
          vec2 gv = (vec2(.5) - vUv);
          for (int i = 1; i <= 4; i++) {
            vec2 st = vUv + gv * (float(i) * .42);
            float fall = pow(1. - length(vec2(.5) - st) / .7071, 6.);
            vec2 cd = normalize(gv + 1e-5) * .006 * float(i);
            ghosts += max(vec3(texture2D(tHal, st + cd).r, texture2D(tHal, st).g, texture2D(tHal, st - cd).b) - .3, 0.) * fall * (i == 2 ? vec3(.6, .8, 1.) : vec3(1., .85, .7));
          }
          vec2 hv = normalize(gv + 1e-5) * .42; float hw = pow(1. - length(vec2(.5) - fract(vUv + hv)) / .7071, 8.);
          ghosts += max(vec3(texture2D(tHal, vUv + hv * 1.01).r, texture2D(tHal, vUv + hv).g, texture2D(tHal, vUv + hv * .99).b) - .3, 0.) * hw * .6;
        }
        vec3 light = bloom * uBloom * uGlow + hal * uHal * vec3(1., .42, .18) + ghosts * uGhost + star * uStar + ana * uAna * vec3(.62, .78, 1.) + bloom * dirt * uDirt * 2.2;
        vec3 c = base + light;
        // a soft shoulder so added light rolls into white instead of clipping
        c = mix(c, 1. - exp(-c), smoothstep(.75, 1.6, c));
        // halftone print screen, mostly in the mid-tones, and a fine grain
        float lum = dot(c, vec3(.299, .587, .114));
        vec2 px = gl_FragCoord.xy; float a = .785; vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * px / (3.2 * (uRes.y / 900.));
        float dots = length(fract(q) - .5) * 2.; float screen = smoothstep(.0, .9, lum) * 1.25; float ink = smoothstep(screen - .25, screen + .25, dots);
        c *= 1. - uTone * ink * (1. - lum) * .9;
        c += (h(vUv * uRes) - .5) * uGrain;
        float v = 1. - smoothstep(.55, 1.25, length(dc * vec2(1.05, 1.3)) * 1.4);
        c *= .6 + .4 * v;
        gl_FragColor = vec4(c, 1.);
      }`, { tBase: { value: null }, tBloom: { value: null }, tHal: { value: null }, tStar: { value: null }, tAna: { value: null }, tDirt: { value: this.dirt },
      uRes: { value: new THREE.Vector2() }, uTime: { value: 0 }, uBloom: { value: 0 }, uHal: { value: 0 }, uStar: { value: 0 }, uAna: { value: 0 }, uDirt: { value: 0 },
      uDisp: { value: 0 }, uGrain: { value: 0 }, uTone: { value: 0 }, uFlash: { value: 0 }, uWhirl: { value: 0 }, uFish: { value: 0 }, uGhost: { value: 0 }, uExp: { value: 1 }, uCrush: { value: 1 }, uGlow: { value: new THREE.Vector3(1, 1, 1) } });
  }
  setSize(w, h) {
    this.w = w; this.h = h;
    let cw = Math.max(1, w >> 1), ch = Math.max(1, h >> 1);
    this.bright.setSize(cw, ch);
    for (let i = 0; i < this.levels; i++) { cw = Math.max(1, cw >> 1); ch = Math.max(1, ch >> 1); this.down[i].setSize(cw, ch); if (i < this.levels - 1) this.up[i].setSize(cw, ch); }
    const qw = Math.max(1, w >> 2), qh = Math.max(1, h >> 2);
    [this.starA, this.starB, this.starSum, this.starSum2, this.anaA, this.anaB].forEach((r) => r.setSize(qw, qh));
    this.qComp.material.uniforms.uRes.value.set(w, h);
  }
  pass(q, target, renderer) { renderer.setRenderTarget(target); q.render(renderer); }
  render(renderer, writeBuffer, readBuffer) {
    const p = this.p;
    // highlights
    const bu = this.qBright.material.uniforms; bu.tSrc.value = readBuffer.texture; bu.uThr.value = p.thr;
    bu.uAspect.value = this.w / Math.max(1, this.h); bu.uKey.value.set(...(p.key || [0, 0, 0])); bu.uKeyFloor.value = p.keyFloor ?? .15; bu.uExp.value = Math.pow(p.exp ?? 1, 2.2); bu.uCrush.value = p.crush ?? 1;
    this.pass(this.qBright, this.bright, renderer);
    // mip chain down
    let src = this.bright;
    for (let i = 0; i < this.levels; i++) {
      const u = this.qDown.material.uniforms; u.tSrc.value = src.texture; u.uTexel.value.set(1 / src.width, 1 / src.height); u.uKaris.value = i === 0 ? 1 : 0;
      this.pass(this.qDown, this.down[i], renderer); src = this.down[i];
    }
    // and up, each level blended with the one above it
    for (let i = this.levels - 2; i >= 0; i--) {
      const from = i === this.levels - 2 ? this.down[this.levels - 1] : this.up[i + 1];
      const u = this.qUp.material.uniforms; u.tSrc.value = from.texture; u.tAdd.value = this.down[i].texture; u.uTexel.value.set(1 / from.width, 1 / from.height); u.uR.value = 1; u.uMix.value = .62;
      this.pass(this.qUp, this.up[i], renderer);
    }
    // star glints: a stronger threshold (use the 2nd mip of the highlights so specks stay small but stable)
    const [sk, axes, ang, reach] = p.star;
    let sum = this.starSum, spare = this.starSum2;
    this.pass(this.qClear, sum, renderer);
    if (sk > 0) {
      for (let a = 0; a < axes; a++) {
        const th = ang + a * Math.PI / axes, dir = new THREE.Vector2(Math.cos(th) / this.starA.width, Math.sin(th) / this.starA.height);
        let s = this.down[0];
        for (let it = 0; it < 3; it++) {
          const u = this.qStreak.material.uniforms; u.tSrc.value = s.texture; u.uDir.value.copy(dir); u.uStep.value = Math.pow(3.2, it) * reach; u.uAtt.value = .9;
          const dst = it % 2 ? this.starB : this.starA; this.pass(this.qStreak, dst, renderer); s = dst;
        }
        const u = this.qAddTo.material.uniforms; u.tA.value = sum.texture; u.tB.value = s.texture; u.uK.value = 1 / axes;
        this.pass(this.qAddTo, spare, renderer); [sum, spare] = [spare, sum];
      }
    }
    this.starOut = sum;
    // anamorphic streak
    if (p.ana > 0) {
      let s = this.down[0];
      for (let it = 0; it < 4; it++) {
        const u = this.qStreak.material.uniforms; u.tSrc.value = s.texture; u.uDir.value.set(1 / this.anaA.width, 0); u.uStep.value = Math.pow(3.4, it); u.uAtt.value = .94;
        const dst = it % 2 ? this.anaB : this.anaA; this.pass(this.qStreak, dst, renderer); s = dst;
      }
      this.anaOut = s;
    } else { this.pass(this.qClear, this.anaA, renderer); this.anaOut = this.anaA; }
    // compose
    const u = this.qComp.material.uniforms;
    u.tBase.value = readBuffer.texture; u.tBloom.value = this.up[0].texture; u.tHal.value = this.up[2].texture; u.tStar.value = this.starOut.texture; u.tAna.value = this.anaOut.texture;
    u.uBloom.value = p.bloom; u.uHal.value = p.hal; u.uStar.value = sk; u.uAna.value = p.ana; u.uDirt.value = p.dirt; u.uDisp.value = p.disp; u.uGrain.value = p.grain; u.uTone.value = p.tone; u.uWhirl.value = p.whirl || 0; u.uFish.value = p.fish || 0; u.uGhost.value = p.ghost || 0; u.uExp.value = Math.pow(p.exp ?? 1, 2.2); u.uCrush.value = p.crush ?? 1;
    u.uGlow.value.set(...p.glow);
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.qComp.render(renderer);
  }
}

export function makeLight(renderer, composer, loader) {
  const pass = new LightPass(loader);
  composer.addPass(pass);
  return {
    pass,
    set(name) { pass.p = JSON.parse(JSON.stringify(PRESETS[name] || PRESETS.film)); },
    tune(over) { Object.assign(pass.p, over); },
    update(t) { pass.qComp.material.uniforms.uTime.value = t % 10; },
    resize(w, h) { const pr = renderer.getPixelRatio(); pass.setSize(w * pr, h * pr); },
  };
}
