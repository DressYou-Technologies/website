// Black silk under a moving light, drawn live (WebGL, one quad): long folds, warped by noise, and a soft light that follows
// the pointer a little. It runs only while it is on the screen. Reduced motion draws one still frame.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SILK = `precision highp float;
uniform vec2 uRes, uMouse; uniform float uTime, uIn;
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }
float H(vec2 p){
  vec2 q = p + .55 * vec2(vn(p * .35 + uTime * .02), vn(p * .35 + 3.3 - uTime * .016));
  float a = q.x * 1.9 + q.y * .55 + uTime * .06;
  return sin(a) * .5 + sin(a * 2.1 + 1.3 + q.y * .9) * .17 + sin(q.x * .7 - q.y * 1.3 - uTime * .04) * .35;
}
void main(){
  // The same folds on every screen, never stretched: a phone held upright shows smaller ones, or there would be only one.
  vec2 p = (gl_FragCoord.xy - vec2(uRes.x, uRes.y)) / min(uRes.x * 1.15, uRes.y) * 3.2 + vec2(5.2, 3.4);
  float e = .008, h = H(p);
  vec3 N = normalize(vec3(-(H(p + vec2(e, 0.)) - h) / e * .6, -(H(p + vec2(0., e)) - h) / e * .6, 1.));
  vec3 L = normalize(vec3(.5 + (uMouse.x - .5) * .9, .65 + (uMouse.y - .5) * .5, .6));
  float nh = max(dot(N, normalize(L + vec3(0., 0., 1.))), 0.);
  vec3 col = vec3(.024, .031, .036) + max(dot(N, L), 0.) * vec3(.062, .066, .074) + (pow(nh, 90.) * .62 + pow(nh, 12.) * .16) * vec3(.84, .86, .9);
  col += (h21(gl_FragCoord.xy + fract(uTime * 7.) * 91.) - .5) * .02;
  gl_FragColor = vec4(col * uIn, 1.);
}`;

export function silk(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'], [gl.FRAGMENT_SHADER, SILK]]) {
    const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
  }
  gl.linkProgram(program); gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(corner); gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const [res, time, mouse, shown] = ['uRes', 'uTime', 'uMouse', 'uIn'].map((name) => gl.getUniformLocation(program, name));
  const at = { x: .5, y: .5, toX: .5, toY: .5 };
  canvas.parentElement.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); at.toX = (e.clientX - r.left) / r.width; at.toY = 1 - (e.clientY - r.top) / r.height; });
  let on = false, born = 0;
  function frame(now) {
    // Folds are soft: a small drawing, enlarged, is as good and spares the phone.
    const scale = Math.min(devicePixelRatio, 1.25), w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    born ||= now; at.x += (at.toX - at.x) * .04; at.y += (at.toY - at.y) * .04;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(res, w, h); gl.uniform1f(time, reduce ? 6 : now / 1000); gl.uniform2f(mouse, at.x, at.y); gl.uniform1f(shown, reduce ? 1 : Math.min(1, (now - born) / 900));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (on && !reduce) requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(frame); }, { rootMargin: '100px' }).observe(canvas);
  if (reduce) new ResizeObserver(() => requestAnimationFrame(frame)).observe(canvas);
}
