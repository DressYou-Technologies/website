// The manifesto's pictures are made live, not photographed: black silk under a moving light, a thread that travels out and
// back, a sea of glyphs with one lit piece, and strings that vibrate when the pointer crosses them. Plain WebGL (one quad per
// canvas) and one 2D canvas. Each runs only while on screen; reduced motion draws one still frame.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const HEAD = `precision highp float;
uniform vec2 uRes, uMouse; uniform float uTime, uIn;
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
float grain(vec2 c){ return h21(c + fract(uTime * 7.) * 91.) - .5; }
`;

const FX = {
  // black satin: a height field of long folds, warped by noise, lit by one soft light that follows the pointer a little
  silk: `
float H(vec2 p){
  vec2 q = p + .55 * vec2(vn(p * .35 + uTime * .02), vn(p * .35 + 3.3 - uTime * .016));
  float a = q.x * 1.9 + q.y * .55 + uTime * .06;
  return sin(a) * .5 + sin(a * 2.1 + 1.3 + q.y * .9) * .17 + sin(q.x * .7 - q.y * 1.3 - uTime * .04) * .35;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; float ar = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * ar, uv.y) * 3.2;
  float e = .008, h = H(p);
  vec3 N = normalize(vec3(-(H(p + vec2(e, 0.)) - h) / e * .6, -(H(p + vec2(0., e)) - h) / e * .6, 1.));
  vec3 L = normalize(vec3(.5 + (uMouse.x - .5) * .9, .65 + (uMouse.y - .5) * .5, .6));
  vec3 Hh = normalize(L + vec3(0., 0., 1.));
  float nh = max(dot(N, Hh), 0.);
  float spec = pow(nh, 90.) * .55 + pow(nh, 12.) * .08;
  float dif = max(dot(N, L), 0.);
  vec3 col = vec3(.01, .011, .013) + dif * vec3(.03) + spec * vec3(.84, .85, .88);
  col *= smoothstep(.98, .3, uv.y);
  col += grain(gl_FragCoord.xy) * .02;
  gl_FragColor = vec4(col * uIn, 1.);
}`,
  // a thread crosses the dark and comes back: two passes, the second fainter, over a faint weave
  thread: `
float line(float d, float w){ return exp(-d * d / (w * w)); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; float ar = uRes.x / uRes.y; vec2 px = gl_FragCoord.xy;
  float warp = step(.5, fract(px.x / 6.)), weft = step(.5, fract(px.y / 6.));
  float over = mod(floor(px.x / 6.) + floor(px.y / 6.), 2.);
  vec3 col = vec3(.022, .024, .028) + vec3(.012) * mix(warp, weft, over);
  float T = 14., t = mod(uTime, T) / T;                                  // out in the first half, back in the second
  float head = t < .5 ? t * 2. : 2. - t * 2.;
  float yOut = .56 + .14 * sin(uv.x * 7. + 1.2) * sin(uv.x * 2.1);
  float yBack = .42 + .12 * sin(uv.x * 6. + 3.1) * sin(uv.x * 1.7 + .4);
  float dOut = (uv.y - yOut) * uRes.y, dBack = (uv.y - yBack) * uRes.y;
  float drawnOut = t < .5 ? step(uv.x, head) : 1.;
  float drawnBack = t < .5 ? 0. : step(head, uv.x);
  float fade = 1. - smoothstep(.85, 1., t);
  col += vec3(.75, .76, .8) * line(dOut, 1.1) * drawnOut * .55 * fade;
  col += vec3(.75, .76, .8) * line(dBack, 1.1) * drawnBack * .4 * fade;
  vec2 hp = vec2(head, t < .5 ? .56 + .14 * sin(head * 7. + 1.2) * sin(head * 2.1) : .42 + .12 * sin(head * 6. + 3.1) * sin(head * 1.7 + .4));
  float hd = length((uv - hp) * vec2(ar, 1.)) * uRes.y;
  col += vec3(1.) * (exp(-hd * hd / 30.) * .9 + exp(-hd / 60.) * .18) * fade;
  vec2 hv = (uv - hp) * uRes * vec2(1., 1.);
  col += vec3(.86, .9, 1.) * exp(-abs(hv.y) / 1.4) * exp(-abs(hv.x) / 260.) * .55 * fade;
  col += (.5 + .5 * cos(6.2832 * (hv.y * .05 + vec3(0., .33, .67)))) * exp(-abs(hv.y) / 9.) * exp(-abs(hv.x) / 90.) * .08 * fade;
  col *= smoothstep(0., .12, uv.x) * smoothstep(1., .88, uv.x) * .9 + .1;
  col += grain(px) * .02;
  gl_FragColor = vec4(col * uIn, 1.);
}`,
  // strings across the band, each with its own pitch; the pointer plucks the ones it crosses (uAmp from JS)
  strings: `
uniform float uAmp[24];
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 col = vec3(.02, .021, .025);
  for (int i = 0; i < 24; i++) {
    float fi = float(i), y0 = .12 + fi / 23. * .76;
    float a = uAmp[i];
    float y = y0 + a * .045 * sin(3.14159 * uv.x) * sin(uTime * (9. + fi * 1.7)) + .0025 * sin(uv.x * 9. + uTime * .3 + fi);
    float d = (uv.y - y) * uRes.y;
    float w = .7 + a * 1.4;
    col += vec3(.8, .81, .85) * exp(-d * d / (w * w)) * (.16 + a * .9);
    col += (.5 + .5 * cos(6.2832 * (d * .08 + fi * .13 + vec3(0., .33, .67)))) * exp(-d * d / (w * w * 16.)) * a * .22;
  }
  col *= smoothstep(0., .06, uv.x) * smoothstep(1., .94, uv.x);
  col += grain(gl_FragCoord.xy) * .02;
  gl_FragColor = vec4(col * uIn, 1.);
}`,
};

function glRunner(canvas, kind) {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, HEAD + FX[kind]));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const u = { res: U('uRes'), time: U('uTime'), mouse: U('uMouse'), in: U('uIn'), amp: U('uAmp') };
  return (t, w, h, m, fade, amp) => {
    gl.viewport(0, 0, w, h);
    gl.uniform2f(u.res, w, h); gl.uniform1f(u.time, t); gl.uniform2f(u.mouse, m.x, m.y); gl.uniform1f(u.in, fade);
    if (amp && u.amp) gl.uniform1fv(u.amp, amp);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

// a sea of glyphs in perspective: sizes, cuts, shapes, rolling like waves; one piece is lit
function glyphRunner(canvas) {
  const ctx = canvas.getContext('2d');
  const SET = ['S', 'M', 'L', 'XL', '36', '38', '40', '42', '·', '/', '+', '○', '□', '◇', '—'];
  return (t, w, h, m, fade) => {
    ctx.fillStyle = '#060809'; ctx.fillRect(0, 0, w, h);
    const rows = 26, horizon = h * .16;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let lit = null;
    for (let r = 0; r < rows; r++) {
      const k = (r + 1) / rows, y0 = horizon + Math.pow(k, 1.9) * (h * .95 - horizon);
      const size = 5 + k * k * 30 * (w / 1400 + .4), step = size * 2.1;
      const shift = (t * (6 + k * 26)) % step;
      ctx.font = `500 ${size}px Manrope, sans-serif`;
      const a = (.05 + k * .3) * fade;
      for (let x = -step + shift, i = 0; x < w + step; x += step, i++) {
        const idx = Math.floor((x - shift) / step) + r * 7;
        const y = y0 + Math.sin(x * .006 / (k + .3) + t * .7 + r * .6) * size * .45;
        if (r === 15 && Math.abs(x - w * .58) < step / 2) { lit = { x, y, size }; continue; }
        ctx.fillStyle = `rgba(196, 199, 206, ${a})`;
        ctx.fillText(SET[((idx % SET.length) + SET.length) % SET.length], x, y);
      }
    }
    if (lit) {
      const g = ctx.createRadialGradient(lit.x, lit.y, 0, lit.x, lit.y, lit.size * 4);
      g.addColorStop(0, `rgba(255, 255, 255, ${.22 * fade})`); g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g; ctx.fillRect(lit.x - lit.size * 4, lit.y - lit.size * 4, lit.size * 8, lit.size * 8);
      ctx.font = `700 ${lit.size * 1.15}px Manrope, sans-serif`; ctx.fillStyle = `rgba(255, 255, 255, ${fade})`;
      ctx.fillText(canvas.dataset.word || 'you', lit.x, lit.y);
      const st = ctx.createLinearGradient(lit.x - w * .3, 0, lit.x + w * .3, 0);
      st.addColorStop(0, 'rgba(220,230,255,0)'); st.addColorStop(.5, `rgba(235,240,255,${.55 * fade})`); st.addColorStop(1, 'rgba(220,230,255,0)');
      ctx.fillStyle = st; ctx.fillRect(lit.x - w * .3, lit.y - 1, w * .6, 2);
    }
    const v = ctx.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(6,8,9,1)'); v.addColorStop(.25, 'rgba(6,8,9,0)'); v.addColorStop(.85, 'rgba(6,8,9,0)'); v.addColorStop(1, 'rgba(6,8,9,.9)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
  };
}

// The light of the Team page, over the whole manifesto: one prism slash with glints and dust drifting in it, that moves as
// you read, and a band of thin beams that crosses the screen when a new chapter arrives (uSweep 0..1, -1 at rest).
const BEAM = `precision highp float;
uniform vec2 uRes; uniform float uTime, uScroll, uSweep, uIn;
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; float ar = uRes.x / uRes.y; vec2 p = vec2(uv.x * ar, uv.y);
  vec2 dir = normalize(vec2(1., -.58)), nrm = vec2(-dir.y, dir.x);
  vec2 c = vec2(ar * (.6 + .22 * sin(uScroll * 9.42 + uTime * .03)), .5 + .12 * cos(uScroll * 6.28));
  float across = dot(p - c, nrm), along = dot(p - c, dir);
  float len = exp(-pow(along / .6, 2.));
  float core = exp(-pow(across / .0032, 2.)), wide = exp(-pow(across / .03, 2.));
  vec3 rainbow = .5 + .5 * cos(6.2832 * (across * 22. + vec3(0., .33, .67)));
  vec3 col = (vec3(1.) * core * .2 + rainbow * wide * .05 + vec3(.9, .92, 1.) * exp(-pow(across / .16, 2.)) * .014) * len;
  // a glint runs along the slash: a small star with a long horizontal streak
  vec2 g = c + dir * .32 * sin(uTime * .11 + uScroll * 4.);
  vec2 dg = (p - g) * uRes.y; float r = length(dg);
  col += (exp(-abs(dg.y) / 1.3) * exp(-abs(dg.x) / 180.) * .24 + exp(-abs(dg.x) / 1.3) * exp(-abs(dg.y) / 40.) * .12 + exp(-r / 5.) * .4) * vec3(.92, .95, 1.);
  // dust in the light
  vec2 q = p * vec2(70.); q.y += uTime * .9; q.x += sin(uTime * .2 + floor(q.y) * .7) * .3;
  vec2 ci = floor(q), f = fract(q) - .5; float on = step(.965, h21(ci));
  float tw = .5 + .5 * sin(uTime * (1. + h21(ci + 3.) * 2.) + h21(ci) * 40.);
  col += vec3(1.) * on * tw * exp(-dot(f, f) * 60.) * exp(-pow(across / .14, 2.)) * len * .3;
  // the sweep: thin beams in a band crossing right to left, rainbow on their edges
  if (uSweep >= 0.) {
    float x = mix(1.25, -.35, uSweep) * (ar + .6);
    float band = exp(-pow((dot(p, vec2(1., .58)) - x) / .22, 2.));
    float k = dot(p, nrm) * 140.;
    float lines = pow(.5 + .5 * sin(k + h21(vec2(floor(k / 6.283), 1.)) * 6.), 28.);
    vec3 rb = .5 + .5 * cos(6.2832 * (k * .02 + vec3(0., .33, .67)));
    col += band * (lines * mix(vec3(1.), rb, .5) * .3 + vec3(.9, .93, 1.) * .025) * sin(uSweep * 3.14159);
  }
  gl_FragColor = vec4(col * uIn, 1.);
}`;

export function mountBeam(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return;
  const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, BEAM)); gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const u = { res: U('uRes'), time: U('uTime'), scroll: U('uScroll'), sweep: U('uSweep'), in: U('uIn') };
  let sweepAt = -9, scroll = 0, sc = 0; const t0 = performance.now(), footer = document.querySelector('.finale');
  const sweep = () => { if (!reduce) sweepAt = (performance.now() - t0) / 1000; };
  addEventListener('scroll', () => { scroll = scrollY / Math.max(1, document.body.scrollHeight - innerHeight); }, { passive: true });
  function frame(now) {
    const dpr = Math.min(devicePixelRatio, 1.25), w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const t = reduce ? 6 : (now - t0) / 1000; if (!reduce) sc += (scroll - sc) * .05;
    const sw = (t - sweepAt) / 1.1;
    gl.viewport(0, 0, w, h);
    // The light passes behind the footer, so its links stand clear.
    const covered = footer ? Math.min(h, Math.max(0, Math.round(h - footer.getBoundingClientRect().top * dpr))) : 0;
    gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST); gl.scissor(0, covered, w, h - covered);
    gl.uniform2f(u.res, w, h); gl.uniform1f(u.time, t); gl.uniform1f(u.scroll, sc); gl.uniform1f(u.sweep, sw >= 0 && sw <= 1 ? sw : -1); gl.uniform1f(u.in, Math.min(1, t / 1.6));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduce) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (reduce) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
  return { sweep };
}

export function mountFx(root = document) {
  root.querySelectorAll('canvas[data-fx]').forEach((canvas) => {
    const kind = canvas.dataset.fx;
    const draw = kind === 'glyphs' ? glyphRunner(canvas) : glRunner(canvas, kind);
    if (!draw) return;
    const m = { x: .5, y: .5, tx: .5, ty: .5 }; let amp = kind === 'strings' ? new Float32Array(24) : null; let lastY = null;
    canvas.parentElement.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect(); m.tx = (e.clientX - r.left) / r.width; m.ty = 1 - (e.clientY - r.top) / r.height;
      if (amp) { // pluck every string the pointer crossed since the last move
        const y = 1 - (e.clientY - r.top) / r.height;
        if (lastY !== null) for (let i = 0; i < 24; i++) { const y0 = .12 + i / 23 * .76; if ((lastY - y0) * (y - y0) <= 0) amp[i] = Math.min(1, amp[i] + .8); }
        lastY = y;
      }
    });
    canvas.parentElement.addEventListener('pointerleave', () => { lastY = null; });
    let on = false, t0 = performance.now(), born = null, auto = 0;
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && born === null) born = performance.now(); if (on && !reduce) requestAnimationFrame(frame); }, { rootMargin: '100px' }).observe(canvas);
    function frame(now) {
      const dpr = Math.min(devicePixelRatio, kind === 'glyphs' ? 2 : 1.5);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const t = reduce ? 6 : (now - t0) / 1000;
      const fade = reduce ? 1 : Math.min(1, (now - (born ?? now)) / 1400);
      m.x += (m.tx - m.x) * .04; m.y += (m.ty - m.y) * .04;
      if (amp) {
        for (let i = 0; i < 24; i++) amp[i] *= .975;
        if (!reduce && t > auto) { auto = t + 2.5 + Math.random() * 3; const i = (Math.random() * 24) | 0; amp[i] = Math.max(amp[i], .5); if (i < 23) amp[i + 1] = Math.max(amp[i + 1], .25); }
      }
      if (kind === 'glyphs') draw(t, w, h, m, fade); else draw(t, w, h, m, fade, amp);
      if (on && !reduce) requestAnimationFrame(frame);
    }
    if (reduce) requestAnimationFrame(frame);
  });
}
