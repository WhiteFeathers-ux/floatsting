// Interactive stage for the Coach page. Build: see DESIGN.md, "Coach stage".
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, LatheGeometry, CylinderGeometry, CircleGeometry, PlaneGeometry,
  TorusGeometry, BoxGeometry, InstancedMesh, Object3D, Vector2, Vector3, Color, CanvasTexture, RepeatWrapping,
  MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, AdditiveBlending, PMREMGenerator, DirectionalLight, PointLight,
  ACESFilmicToneMapping, SRGBColorSpace, DoubleSide, BackSide
} from 'three';

const FLOOR = -1.22, PAPER = '#0c0a12';
const VIEWS = {
  Food: { yaw: -.62, pitch: .2, zoom: 1, idle: true },
  Ideas: { yaw: .5, pitch: .34, zoom: .84 },
  Chat: { yaw: -1.02, pitch: .1, zoom: .84 },
  Profile: { yaw: -1.32, pitch: .06, zoom: .78 }
};

function canvas(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
function lathe(points, segments = 96) {
  // Split every corner so edges stay crisp and still catch a thin highlight.
  const out = [];
  points.forEach((p, i) => {
    const a = points[i - 1], b = points[i + 1];
    if (!a || !b) { out.push(new Vector2(...p)); return; }
    for (const q of [a, b]) {
      const d = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(.012 / d, .45);
      out.push(new Vector2(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k));
    }
  });
  return new LatheGeometry(out, segments);
}

window.createRig = function (options = {}) {
  const el = document.createElement('div');
  el.className = 'rig';
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;
  const view = renderer.domElement;
  view.tabIndex = 0;
  view.setAttribute('role', 'img');
  el.append(view);

  const scene = new Scene();
  scene.background = new Color(PAPER);
  const camera = new PerspectiveCamera(28, 1, .1, 60);
  const accent = new Color('#5ef2a0');

  /* studio: dark room, long softboxes, one strip in the day's color */
  const pmrem = new PMREMGenerator(renderer), studio = new Scene();
  const panel = (w, h, x, y, z, color, power) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); return m;
  };
  studio.add(new Mesh(new BoxGeometry(24, 24, 24), new MeshBasicMaterial({ color: '#0b0911', side: BackSide })));
  panel(9, 1.6, 0, 8, 2, '#fff6ea', 8.5);
  panel(1.1, 9, -8, 2, 4, '#ffffff', 9);
  panel(.7, 8, 7, 1, 6, '#dfe6ff', 6);
  panel(10, .5, 0, 1.5, 9, '#ffffff', 2.2);
  const strip = panel(12, 1.8, 0, 1, -9, '#ffffff', 1);
  let envTarget;
  function lightStudio() {
    strip.material.color.copy(accent).multiplyScalar(5);
    envTarget?.dispose();
    envTarget = pmrem.fromScene(studio, .015);
    scene.environment = envTarget.texture;
  }
  const key = new DirectionalLight('#fff4e4', 1.5); key.position.set(-3, 5, 5); scene.add(key);
  const rim = new PointLight(accent, 26, 12); rim.position.set(1.5, .4, -3); scene.add(rim);

  /* dumbbell */
  const knurl = new CanvasTexture(canvas(64, 64, (g, w) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.strokeStyle = '#000'; g.lineWidth = 9;
    for (const s of [-1, 1]) for (let i = -1; i < 3; i++) { g.beginPath(); g.moveTo(i * 32 - 32, s > 0 ? 0 : 64); g.lineTo(i * 32 + 32, s > 0 ? 64 : 0); g.stroke(); }
  }));
  knurl.wrapS = knurl.wrapT = RepeatWrapping; knurl.repeat.set(14, 11); knurl.anisotropy = 8;
  const steel = new MeshStandardMaterial({ color: '#d9d8de', metalness: 1, roughness: .2 });
  const grip = new MeshStandardMaterial({ color: '#b9b7c2', metalness: 1, roughness: .34, bumpMap: knurl, bumpScale: 1.3 });
  const body = new Group();
  const handle = new Mesh(lathe([[.001, -.8], [.13, -.8], [.13, -.56], [.15, -.3], [.158, 0], [.15, .3], [.13, .56], [.13, .8], [.001, .8]], 64), grip);
  handle.rotation.z = -Math.PI / 2;
  body.add(handle);

  const RADII = [.98, .91, .84, .77], THICK = .175;
  const iron = new Color('#2b2537');
  const plates = RADII.map(() => new MeshPhysicalMaterial({ color: iron.clone(), metalness: .78, roughness: .4, clearcoat: .8, clearcoatRoughness: .16, emissive: '#000000' }));
  const plateMeshes = RADII.map(() => []);
  const capCanvas = canvas(1024, 1024, () => {});
  const capMap = new CanvasTexture(capCanvas); capMap.colorSpace = SRGBColorSpace; capMap.anisotropy = 8;
  const capFace = new MeshStandardMaterial({ map: capMap, metalness: .55, roughness: .34 });
  for (const s of [1, -1]) {
    const side = new Group(); side.rotation.z = -s * Math.PI / 2;
    const collar = new Mesh(lathe([[.13, 0], [.27, 0], [.3, .03], [.3, .1], [.26, .13], [.13, .13]], 64), steel);
    collar.position.y = .6; side.add(collar);
    RADII.forEach((R, i) => {
      const t = THICK - .012;
      const m = new Mesh(lathe([[.1, 0], [R - .045, 0], [R, .045], [R, t - .045], [R - .045, t], [R - .13, t], [R - .16, t - .035], [.3, t - .035], [.1, t - .035]]), plates[i]);
      m.position.y = m.userData.home = .73 + i * THICK;
      side.add(m); plateMeshes[i].push(m);
    });
    const cap = new Mesh(lathe([[.1, 0], [.61, 0], [.63, .02], [.63, .05], [.6, .085], [.57, .085], [.555, .07], [.001, .07]]), steel);
    cap.position.y = .73 + 4 * THICK - .03; side.add(cap);
    const face = new Mesh(new CircleGeometry(.553, 80), capFace);
    face.rotation.x = -Math.PI / 2; face.position.y = cap.position.y + .073;
    // Lettering reads upright from either end.
    face.rotation.z = s * Math.PI / 2;
    side.add(face);
    body.add(side);
  }
  const rig = new Group(); rig.add(body); scene.add(rig);

  /* floor: near-opaque ground over a mirrored copy gives a real reflection without a second pass */
  const mirror = new Group(); mirror.scale.y = -1; mirror.position.y = FLOOR * 2;
  const twin = body.clone(), twinRig = new Group(); twinRig.add(twin); mirror.add(twinRig); scene.add(mirror);
  const twins = []; twin.traverse(o => { if (o.userData.home !== undefined) twins.push(o); });
  const flat = (geometry, material, y, order) => { const m = new Mesh(geometry, material); m.rotation.x = -Math.PI / 2; m.position.y = FLOOR + y; m.renderOrder = order; scene.add(m); return m; };
  flat(new CircleGeometry(20, 48), new MeshBasicMaterial({ color: PAPER, transparent: true, opacity: .84, toneMapped: false }), 0, 1);
  const glowMap = new CanvasTexture(canvas(256, 256, (g) => {
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,255,255,.75)'); r.addColorStop(.45, 'rgba(255,255,255,.2)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  }));
  const glow = flat(new PlaneGeometry(6.4, 6.4), new MeshBasicMaterial({ map: glowMap, color: accent, transparent: true, opacity: .3, blending: AdditiveBlending, depthWrite: false }), .002, 2);
  const table = new Group(); table.position.y = FLOOR + .01; scene.add(table);
  const ticks = new InstancedMesh(new BoxGeometry(.012, .004, .1), new MeshBasicMaterial({ color: '#6d6385' }), 72), dummy = new Object3D();
  for (let i = 0; i < 72; i++) {
    const a = i / 72 * Math.PI * 2, big = i % 6 === 0;
    dummy.position.set(Math.sin(a) * 1.86, 0, Math.cos(a) * 1.86); dummy.rotation.y = a; dummy.scale.set(big ? 1.8 : 1, 1, big ? 1.5 : .7);
    dummy.updateMatrix(); ticks.setMatrixAt(i, dummy.matrix);
  }
  table.add(ticks);
  const track = new Mesh(new TorusGeometry(2.02, .008, 8, 160), new MeshBasicMaterial({ color: '#4a4266' }));
  track.rotation.x = -Math.PI / 2; track.position.y = FLOOR + .01; scene.add(track);
  const arc = new Mesh(new TorusGeometry(2.02, .02, 10, 4, .001), new MeshBasicMaterial({ color: accent, toneMapped: false }));
  arc.rotation.x = -Math.PI / 2; arc.rotation.z = -Math.PI / 2; arc.position.y = FLOOR + .012; scene.add(arc);

  /* hotspots sit on the part they explain */
  const spots = [['plates', new Vector3(1.1, .98, 0)], ['grip', new Vector3(0, .17, 0)]].map(([id, at]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'rig-spot'; b.dataset.spot = id;
    b.onclick = () => options.onSpot?.(id);
    el.append(b);
    return { b, at };
  });

  let W = 0, H = 0, shift = 0, wide = false, mode = 'Food', goalText = '';
  let yaw = -2.4, pitch = .2, zoom = 1.25, vel = 0, pitchHome = .2, targetYaw = VIEWS.Food.yaw, seeking = true;
  let drag = null, touched = 0, clock = 0, last = 0, frame = 0, loaded = 0, dirty = true;
  const flash = [0, 0, 0, 0], heat = [0, 0, 0, 0], p = new Vector3(), tint = new Color();
  const still = () => options.still?.() || false;

  function paintCap() {
    const g = capCanvas.getContext('2d'), c = 512;
    g.clearRect(0, 0, 1024, 1024);
    g.fillStyle = '#17131f'; g.fillRect(0, 0, 1024, 1024);
    g.strokeStyle = '#6f6787'; g.lineWidth = 4;
    for (const r of [486, 338]) { g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); }
    g.fillStyle = '#efe9dc'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '66px "Dela Gothic One","Arial Black",sans-serif';
    const around = (text, mid, flip) => {
      const w = [...text].map(ch => g.measureText(ch).width + 8), sum = w.reduce((a, b) => a + b, 0), r = 412;
      let at = mid - (flip ? -1 : 1) * sum / 2 / r;
      [...text].forEach((ch, i) => {
        const step = (flip ? -1 : 1) * w[i] / r; at += step / 2;
        g.save(); g.translate(c + Math.sin(at) * r, c - Math.cos(at) * r); g.rotate(at + (flip ? Math.PI : 0)); g.fillText(ch, 0, 0); g.restore();
        at += step / 2;
      });
    };
    around('FLOAT & STING', 0, false);
    if (goalText) around(goalText, Math.PI, true);
    g.fillStyle = '#' + accent.getHexString();
    g.font = '700 330px "Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif';
    g.fillText('力', c, c + 14);
    capMap.needsUpdate = true;
  }
  function size() {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    W = w; H = h;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; wide = w / h > 1.7;
    dirty = true; wake();
  }
  function step(dt, now) {
    const v = VIEWS[mode], calm = still();
    let busy = false;
    if (drag) busy = true;
    else {
      if (seeking) {
        const k = calm ? 1 : 1 - Math.exp(-dt * 4.2);
        yaw += (targetYaw - yaw) * k;
        if (Math.abs(targetYaw - yaw) < .002) { yaw = targetYaw; seeking = false; vel = 0; touched = now; }
        else busy = true;
      } else {
        // Flick, coast, then settle back into the showroom turn.
        const cruise = v.idle && !calm && now - touched > 1600 ? .32 : 0;
        vel += (cruise - vel) * (1 - Math.exp(-dt * (Math.abs(vel) > .6 ? 1.5 : 2.4)));
        if (Math.abs(vel) < .002 && !cruise) vel = 0;
        yaw += vel * dt;
        if (vel || cruise || (v.idle && !calm)) busy = true;
      }
      const k = calm ? 1 : 1 - Math.exp(-dt * 5), dp = pitchHome - pitch;
      pitch += dp * k; if (Math.abs(dp) > .001) busy = true;
    }
    const dz = (wide ? 1.02 : v.zoom) - zoom; zoom += dz * (calm ? 1 : 1 - Math.exp(-dt * 4.2)); if (Math.abs(dz) > .001) busy = true;
    // A short strip shares its left side with the page title, so the weight parks on the right.
    const ds = (wide ? .2 : 0) - shift; shift += ds * (calm ? 1 : 1 - Math.exp(-dt * 6)); if (Math.abs(ds) > .001) busy = true;
    camera.setViewOffset(W || 1, H || 1, -shift * W, 0, W || 1, H || 1);
    plates.forEach((m, i) => {
      const want = i < loaded ? 1 : 0, d = want - heat[i];
      if (Math.abs(d) > .002) { heat[i] += d * (calm ? 1 : 1 - Math.exp(-dt * 5)); busy = true; } else heat[i] = want;
      if (flash[i] > 0) { flash[i] = calm ? 0 : Math.max(0, flash[i] - dt * 1.5); busy = true; }
      const f = flash[i] > 1 ? 0 : flash[i];
      m.color.copy(iron).lerp(tint.copy(accent), heat[i]);
      m.emissive.copy(accent).multiplyScalar(heat[i] * .05 + f * .75);
      const slide = Math.sin(f * Math.PI) * .13;
      plateMeshes[i].forEach(o => { o.position.y = o.userData.home + slide; });
    });
    if (busy) clock += dt;
    const bob = calm ? 0 : Math.sin(clock * 1.15) * .035;
    rig.rotation.set(0, yaw, 0); body.rotation.z = .13; rig.position.y = .12 + bob;
    twinRig.rotation.copy(rig.rotation); twin.rotation.copy(body.rotation); twinRig.position.y = rig.position.y;
    let n = 0; plateMeshes[0] && twins.forEach(o => { o.position.y = plateMeshes[n++ % 4][0].position.y; });
    table.rotation.y = yaw;
    const dist = Math.max(6.9, 8.6 / camera.aspect) * zoom;
    camera.position.set(0, Math.sin(pitch) * dist, Math.cos(pitch) * dist);
    camera.lookAt(0, -.16, 0);
    return busy;
  }
  function place() {
    for (const { b, at } of spots) {
      body.updateWorldMatrix(true, false);
      p.copy(at).applyMatrix4(body.matrixWorld); const near = p.z > -.75;
      p.project(camera);
      b.style.transform = 'translate(' + ((p.x + 1) / 2 * W).toFixed(1) + 'px,' + ((1 - p.y) / 2 * H).toFixed(1) + 'px)';
      b.classList.toggle('is-far', !near);
    }
  }
  function tick(now) {
    frame = 0;
    if (!el.isConnected || document.hidden) return;
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    const busy = step(dt, now);
    if (busy || dirty) { renderer.render(scene, camera); place(); dirty = false; }
    if (busy) wake(); else last = 0;
  }
  function wake() { if (!frame) frame = requestAnimationFrame(tick); }

  view.addEventListener('pointerdown', e => {
    if (drag || e.button) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp };
    view.setPointerCapture(e.pointerId); seeking = false; vel = 0; el.classList.add('is-held', 'is-known'); wake();
  });
  view.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(8, e.timeStamp - drag.t) / 1000, turn = dx * 3.6 / Math.max(280, Math.min(W, 620));
    yaw += turn; vel = vel * .4 + (turn / dt) * .6;
    // Pushing past the tilt limits meets growing resistance.
    const room = dy > 0 ? 1 - Math.max(0, pitch) / .95 : 1 + Math.min(0, pitch - .1) / .16;
    pitch += dy * .006 * Math.max(0, room);
    drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp;
  });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (e.timeStamp - drag.t > 90) vel = 0;
    vel = Math.max(-11, Math.min(11, vel)); if (still()) vel = 0;
    drag = null; touched = performance.now(); el.classList.remove('is-held'); wake();
  };
  view.addEventListener('pointerup', drop); view.addEventListener('pointercancel', drop);
  view.addEventListener('keydown', e => {
    const d = { ArrowLeft: -.35, ArrowRight: .35 }[e.key]; if (!d) return;
    e.preventDefault(); yaw += d; vel = 0; seeking = false; touched = performance.now(); dirty = true; wake();
  });
  document.addEventListener('visibilitychange', () => { last = 0; dirty = true; wake(); });
  new ResizeObserver(size).observe(el);
  view.addEventListener('webglcontextlost', e => { e.preventDefault(); el.classList.add('is-lost'); });
  view.addEventListener('webglcontextrestored', () => { el.classList.remove('is-lost'); lightStudio(); dirty = true; wake(); });

  lightStudio(); paintCap();
  document.fonts?.load('66px "Dela Gothic One"').then(() => { paintCap(); dirty = true; wake(); }, () => {});

  return {
    el,
    attach() { size(); last = 0; dirty = true; wake(); },
    pose(name) {
      if (!VIEWS[name] || name === mode) return;
      mode = name; pitchHome = VIEWS[name].pitch;
      const turn = Math.PI * 2; targetYaw = VIEWS[name].yaw + Math.round((yaw - VIEWS[name].yaw) / turn) * turn;
      seeking = true; wake();
    },
    set({ color, protein, calories, goal, label, names }) {
      const c = new Color(color), text = goal ? 'GOAL ' + goal + ' LB' : '';
      if (!c.equals(accent)) { accent.copy(c); rim.color.copy(c); glow.material.color.copy(c); arc.material.color.copy(c); lightStudio(); goalText = text; paintCap(); }
      else if (text !== goalText) { goalText = text; paintCap(); }
      const n = Math.max(0, Math.min(4, Math.floor(protein * 4 + 1e-6)));
      // Values above 1 are a wait, so pairs lock in one after another.
      for (let i = loaded; i < n; i++) flash[i] = 1 + (i - loaded) * .22;
      loaded = n;
      const sweep = Math.max(.001, Math.min(1, calories || 0) * Math.PI * 2);
      if (arc.userData.sweep !== sweep) { arc.userData.sweep = sweep; arc.geometry.dispose(); arc.geometry = new TorusGeometry(2.02, .02, 10, 160, sweep); arc.visible = sweep > .01; }
      view.setAttribute('aria-label', label);
      spots.forEach(({ b }) => b.setAttribute('aria-label', names[b.dataset.spot]));
      dirty = true; wake();
    }
  };
};
