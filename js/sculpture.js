/* A closed curve, swept with fluted rings. Coordinates are local to this cover. */
(() => {
  'use strict';
  const canvas = document.querySelector('#sculpture');
  const en = document.documentElement.lang === 'en';
  const still = document.querySelector('#poster');
  const bar = document.querySelector('.art-controls');
  const status = document.querySelector('#art-status');
  const choices = Array.from(document.querySelectorAll('.shape'));
  const motion = document.querySelector('#motion');
  const print = document.querySelector('#print');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = Math.PI * 2;
  const {sin, cos, sqrt, hypot, PI} = Math;
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const mul = (a, k) => a.map(v => v * k);
  const norm = a => mul(a, 1 / (hypot(...a) || 1));
  const cross = ([x, y, z], [u, v, w]) => [y*w - z*v, z*u - x*w, x*v - y*u];
  const shapes = [
    {
      name: 'KNOT', count: 232, radius: .735, angles: [-.23, .26, -.41],
      path: t => [sin(t) + 2*sin(2*t), cos(t) - 2*cos(2*t), -1.1*sin(3*t)]
    },
    {
      name: 'LOOP', count: 184, radius: .81, angles: [-.34, -.24, .55],
      path: t => [2.86*cos(t), 1.48*sin(2*t), 1.05*sin(t)]
    },
    {
      name: 'TWIST', count: 184, radius: .91, angles: [.4, -.53, -.4],
      path: t => [2.28*cos(t), 2.28*sin(t), 1.32*sin(3*t)]
    }
  ];

  // Parameterize by arc length so the spacing stays even at the bends.
  function sample({path, count}) {
    const n = count * 6;
    const length = [0];
    let prev = path(0);
    for (let i = 1; i <= n; i++) {
      const p = path(tau * i / n);
      length.push(length[i - 1] + hypot(...sub(p, prev)));
      prev = p;
    }
    let j = 1;
    return Array.from({length: count}, (_, i) => {
      const distance = length[n] * i / count;
      while (length[j] < distance) j++;
      const t = tau * (j - 1 + (distance - length[j-1]) / (length[j] - length[j-1])) / n;
      const tangent = norm(sub(path(t + .001), path(t - .001)));
      const side = norm(cross(tangent, [0, 0, 1]));
      return {pos:path(t), tangent, side, up:cross(side, tangent), t};
    });
  }
  for (const shape of shapes) shape.rings = sample(shape);

  // Thin bevels on the rim catch the light. Each pair is a longitudinal
  // offset and radius, followed by the tangent tilt and groove brightness.
  const profile = [
    [-.50, .81, -.76, .20],
    [-.33, .988, -.60, .80],
    [-.20, 1, -.15, 1],
    [ .20, 1,  .15, 1],
    [ .33, .988, .60, .80],
    [ .50, .81, .76, .20]
  ];
  function mesh(shape, id) {
    const {count, radius, rings} = shape;
    const sides = 40;
    const vertices = new Float32Array(count * sides * profile.length * 8);
    const indices = new Uint16Array(count * sides * (profile.length - 1) * 6);
    let v = 0, e = 0;
    for (let i = 0; i < count; i++) {
      const {pos, tangent, side, up, t} = rings[i];
      const next = rings[(i + 1) % count].pos;
      const step = hypot(...sub(next, pos));
      const size = radius * (id === 1 ? 1 + .22*cos(2*t) : 1 + .08*sin(3*t));
      for (let j = 0; j < sides; j++) {
        const a = tau * j / sides;
        const squeeze = id === 2 ? .44 : .94;
        const radial = add(mul(side, cos(a)), mul(up, sin(a) * squeeze));
        const normal = norm(add(mul(side, cos(a)), mul(up, sin(a) / squeeze)));
        const point = add(pos, mul(radial, size));
        // Nearby sections occlude the light more on the inside of the loop.
        let occ = 0;
        for (let k = 0; k < count; k += 4) {
          const other = rings[k].pos;
          const x = other[0] - point[0], y = other[1] - point[1], z = other[2] - point[2];
          const d = x*x + y*y + z*z;
          const dot = x * normal[0] + y * normal[1] + z * normal[2];
          if (dot > 0) occ += dot / (d*d + .18);
        }
        const ao = Math.max(.16, Math.exp(-.40 * occ));
        for (let q = 0; q < profile.length; q++) {
          const [delta, r, tilt, brightness] = profile[q];
          const p = add(add(pos, mul(tangent, delta * step)), mul(radial, size * r));
          const n = norm(add(normal, mul(tangent, tilt * 1.55)));
          vertices.set([...p, ...n, ao, brightness], v);
          v += 8;
          if (q === profile.length - 1) continue;
          const here = (i * sides + j) * profile.length + q;
          const across = (i * sides + (j+1) % sides) * profile.length + q;
          indices.set([here, here + 1, across, across, here + 1, across + 1], e);
          e += 6;
        }
      }
    }
    return {vertices, indices};
  }

  const vert = `
    attribute vec3 position, normal;
    attribute vec2 shading;
    uniform mat3 world;
    uniform vec4 frame;
    varying vec3 surface;
    varying vec2 light;
    void main() {
      vec3 p = world * position;
      gl_Position = vec4((p.xy - frame.xy) * frame.zw, -p.z * .12, 1.);
      surface = world * normal;
      light = shading;
    }
  `;
  const frag = `
    precision highp float;
    varying vec3 surface;
    varying vec2 light;
    void main() {
      vec3 n = normalize(surface);
      vec3 sun = normalize(vec3(-.48, .87, .58));
      float diffuse = dot(n, sun);
      float rim = pow(1. - abs(n.z), 3.);
      float spec = pow(max(0., dot(n, normalize(sun + vec3(0,0,1)))), 16.);
      float ambient = light.x * light.y;
      float l = clamp((.69 + .47 * diffuse) * ambient, 0., 1.1);
      vec3 dark = vec3(.124, .014, .004);
      vec3 mid = vec3(.94, .154, .026);
      vec3 base = mix(dark, mid, smoothstep(.02, .63, l));
      base = mix(base, vec3(1., .395, .103), smoothstep(.48, 1.12, l));
      base += vec3(.16,.19,.13) * (spec + .33*rim) * ambient;
      gl_FragColor = vec4(base, 1.);
    }
  `;

  function webglRenderer(gl) {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    const world = gl.getUniformLocation(program, 'world');
    const frame = gl.getUniformLocation(program, 'frame');
    const cache = new Map();
    function buffer(type, data) {
      const b = gl.createBuffer();
      gl.bindBuffer(type, b);
      gl.bufferData(type, data, gl.STATIC_DRAW);
      return b;
    }
    return (id, matrix, camera) => {
      if (!cache.has(id)) {
        const {vertices, indices} = mesh(shapes[id], id);
        cache.set(id, {
          vbo: buffer(gl.ARRAY_BUFFER, vertices),
          ebo: buffer(gl.ELEMENT_ARRAY_BUFFER, indices),
          size: indices.length
        });
      }
      const item = cache.get(id);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, item.vbo);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, item.ebo);
      for (const [name, size, offset] of [['position',3,0], ['normal',3,12], ['shading',2,24]]) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset);
      }
      gl.uniformMatrix3fv(world, false, matrix);
      gl.uniform4fv(frame, camera);
      gl.drawElements(gl.TRIANGLES, item.size, gl.UNSIGNED_SHORT, 0);
    };
  }

  const transform = (m, [x, y, z]) => [x*m[0]+y*m[3]+z*m[6], x*m[1]+y*m[4]+z*m[7], x*m[2]+y*m[5]+z*m[8]];
  function rotate(x, y, z) {
    const a = cos(x), b = sin(x), c = cos(y), d = sin(y), e = cos(z), f = sin(z);
    return [c*e, c*f, -d, b*d*e-a*f, b*d*f+a*e, b*c, a*d*e+b*f, a*d*f-b*e, a*c];
  }
  function fit(shape, matrix, zoom) {
    let left = Infinity, right = -Infinity, bottom = Infinity, top = -Infinity;
    for (const ring of shape.rings) {
      const [x, y] = transform(matrix, ring.pos);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.max(top, y);
      bottom = Math.min(bottom, y);
    }
    const ratio = canvas.width / canvas.height;
    const pad = shape.radius * (shape === shapes[1] ? 2.5 : 2.15);
    const scale = 1.92 * zoom / Math.max(top - bottom + pad, (right - left + pad) / ratio);
    return [(left + right)/2, (top + bottom)/2, scale/ratio, scale];
  }

  // The same paths remain draggable when WebGL is disabled.
  function inkRenderer(ctx) {
    return (id, matrix, [cx, cy, sx, sy]) => {
      const {width, height} = canvas;
      const {radius, rings} = shapes[id];
      ctx.clearRect(0, 0, width, height);
      const px = width * sx * .5;
      ctx.setTransform(px, 0, 0, -px, width*.5 - cx*px, height*.5 + cy*px);
      const slices = rings.map(r => ({
        p:transform(matrix, r.pos), n:transform(matrix,r.tangent), t:r.t
      })).sort((a, b) => a.p[2]-b.p[2]);
      ctx.lineWidth = .018;
      ctx.strokeStyle = '#701e0d';
      for (const {p:[x,y,z], n:[a,b,c], t} of slices) {
        const r = radius * (id === 1 ? 1 + .22*cos(2*t) : 1 + .08*sin(3*t));
        ctx.beginPath();
        ctx.ellipse(x, y, r, Math.max(.03, Math.abs(c)*r), Math.atan2(b,a)+PI/2, 0, tau);
        ctx.fillStyle = 'hsl(14 98% ' + (52 + 5*z + 4*b) + '%)';
        ctx.fill();
        ctx.stroke();
      }
      ctx.resetTransform();
    };
  }

  let render;
  try {
    const gl = canvas.getContext('webgl', {alpha:true, antialias:true, depth:true});
    render = gl ? webglRenderer(gl) : inkRenderer(canvas.getContext('2d'));
  } catch {
    return; // The first print is also an independent, accessible still.
  }
  let id = 0, yaw = 0, pitch = 0, phase = 0;
  let dragging = null, last = 0, raf = 0, inView = true;
  let paused = reduced.matches;
  try { paused ||= localStorage.getItem('joy-motion') === 'off'; } catch {}
  let transition = null;
  const draw = (zoom = 1, spin = 0) => {
    const [x,y,z] = shapes[id].angles;
    const m = rotate(x + pitch + .21*sin(phase), y + yaw + .36*sin(phase*.67), z + .12*sin(phase*.48) + spin);
    render(id, m, fit(shapes[id], m, zoom));
  };
  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = Math.min(devicePixelRatio || 1, 2, 1600 / rect.width);
    canvas.width = Math.round(rect.width * scale);
    canvas.height = Math.round(rect.height * scale);
    draw();
  }
  function tick(time) {
    raf = 0;
    if (!inView || document.hidden) { last = 0; return; }
    if (time - last < 1000/32 && !dragging && !transition) { requestFrame(); return; }
    const dt = last ? Math.min(time - last, 70) : 0;
    last = time;
    if (!paused && !dragging) phase += .00052 * dt;
    if (transition) {
      const k = Math.min(1, (time-transition.start)/490);
      const ease = (1-cos(PI*k))*.5;
      if (k >= .5 && id !== transition.next) setShape(transition.next);
      const spin = (ease - (k >= .5 ? 1 : 0)) * 2.2;
      draw(.045 + .955 * Math.pow(Math.abs(cos(PI * k)), .62), spin);
      if (k >= 1) transition = null;
    } else draw();
    if ((!paused && !dragging) || transition) requestFrame();
  }
  function requestFrame() {
    if (!raf && inView && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function setShape(num) {
    id = num;
    yaw = pitch = phase = 0;
    status.textContent = (en ? 'Current form: ' : '目前造型为') + choices[id].getAttribute('aria-label');
  }
  function changeShape(num) {
    if (num === id && !transition) return;
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === num)));
    if (reduced.matches || paused || num === id) {
      transition = null;
      setShape(num);
      draw();
    } else {
      transition = {start:performance.now(), next:num};
      requestFrame();
    }
  }
  function setPaused(value) {
    paused = value;
    if (paused && transition) {
      setShape(transition.next);
      transition = null;
      draw();
    }
    const text = en ? (paused ? 'Play motion' : 'Pause motion') : (paused ? '播放动画' : '暂停动画');
    motion.setAttribute('aria-label', text);
    motion.title = text;
    motion.querySelector('use').setAttribute('href', paused ? '#play-icon' : '#pause');
    if (!paused) requestFrame();
  }
  function toggleMotion() {
    setPaused(!paused);
    try { localStorage.setItem('joy-motion', paused ? 'off' : 'on'); } catch {}
  }
  choices.forEach((b,i) => b.addEventListener('click', () => changeShape(i)));
  motion.addEventListener('click', toggleMotion);
  reduced.addEventListener('change', event => setPaused(event.matches));
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || dragging || transition) return;
    dragging = {id:event.pointerId, x:event.clientX, y:event.clientY, yaw, pitch};
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove', event => {
    if (!dragging || event.pointerId !== dragging.id) return;
    const scale = 5 / canvas.clientWidth;
    yaw = dragging.yaw + (event.clientX - dragging.x) * scale;
    pitch = dragging.pitch + (event.clientY - dragging.y) * scale;
    requestFrame();
  });
  canvas.addEventListener('lostpointercapture', () => {
    dragging = null;
    canvas.classList.remove('dragging');
    requestFrame();
  });
  canvas.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowLeft': yaw -= .18; break;
      case 'ArrowRight': yaw += .18; break;
      case 'ArrowUp': pitch -= .18; break;
      case 'ArrowDown': pitch += .18; break;
      case ' ': toggleMotion(); break;
      case '1': case '2': case '3': changeShape(Number(event.key) - 1); break;
      default: return;
    }
    event.preventDefault();
    draw();
  });

  // Re-render the current angle, including any manual rotation, for a print.
  print.addEventListener('click', () => {
    if (transition) { setShape(transition.next); transition = null; }
    const page = document.createElement('canvas');
    page.width = 1600;
    page.height = 2000;
    const ctx = page.getContext('2d');
    ctx.fillStyle = '#f6f5f0';
    ctx.fillRect(0, 0, page.width, page.height);
    ctx.fillStyle = '#171715';
    ctx.fillRect(95, 103, 1410, 4);
    ctx.fillRect(95, 1812, 1410, 4);
    ctx.font = 'bold 36px Arial, sans-serif';
    ctx.fillText('JOIGY', 94, 167);
    ctx.textAlign = 'right';
    ctx.font = '32px monospace';
    ctx.fillText('FORM STUDIES   /   0' + (id+1), 1505, 167);
    canvas.width = 1500;
    canvas.height = 1340;
    draw();
    ctx.drawImage(canvas, 50, 224);
    resize();
    ctx.textAlign = 'left';
    ctx.font = '900 184px Arial, sans-serif';
    ctx.fillText(shapes[id].name, 88, 1764);
    ctx.font = '32px monospace';
    ctx.fillText('JOY PAN', 95, 1884);
    ctx.textAlign = 'right';
    ctx.fillText('JOIGY.GITHUB.IO', 1505, 1884);
    page.toBlob(blob => {
      if (!blob) { status.textContent = en ? 'Export failed. Please try again.' : '导出未成功，请再试一次'; return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'joy-pan-' + shapes[id].name.toLowerCase() + '.png';
      a.click();
      status.textContent = (en ? 'Saved ' : '已生成 ') + a.download;
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    });
  });
  canvas.hidden = false;
  bar.hidden = false;
  resize();
  still.hidden = true;
  setPaused(paused);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) { last = 0; requestFrame(); }
    }).observe(canvas);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { last = 0; requestFrame(); }
  });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    inView = false;
    canvas.hidden = bar.hidden = true;
    still.hidden = false;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    render = webglRenderer(canvas.getContext('webgl'));
    canvas.hidden = bar.hidden = false;
    resize();
    still.hidden = true;
    inView = true;
    requestFrame();
  });
})();
