// Ortak 3D sahne altyapısı: ışık ortamı, kaydırma zaman çizgisi, sürükleme, etiketler.
const Kit = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const mobile = () => innerWidth < 820;
  // Telefon ve tablette daha hafif malzeme, gölge ve çözünürlük.
  const hafif = innerWidth < 820 || matchMedia('(pointer: coarse)').matches;

  function start({ canvas, panels, fov = 30, exposure = 1, tone, shadows = false }) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) { document.documentElement.classList.add('no3d'); return null; }
    renderer.toneMapping = tone || THREE.LinearToneMapping;
    renderer.toneMappingExposure = exposure;
    renderer.localClippingEnabled = true;
    if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = hafif ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 400);
    if (panels) scene.environment = studio(renderer, panels);

    let w = 0, h = 0, ratio = Math.min(devicePixelRatio || 1, hafif ? 1.5 : 2), ciz = null;
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      ciz?.(); // boyut değişince tuval silinir; boş kare görünmesin
    };
    new ResizeObserver(resize).observe(canvas); resize();
    // Nesneyi ekranın bir yanına kaydırır, perspektifi bozmaz.
    const shift = (x, y) => camera.setViewOffset(w, h, -x * w, y * h, w, h);

    const sections = [...document.querySelectorAll('[data-scene]')];
    let pos = 0;
    // Bölüm ölçüleri her karede değil, yalnızca sayfa boyu değişince okunur.
    let c = [], son = 0;
    const olc = () => { c = sections.map(s => s.offsetTop + s.offsetHeight / 2); const s = sections[sections.length - 1]; son = s.offsetTop + s.offsetHeight; };
    new ResizeObserver(olc).observe(document.body); olc();
    const target = () => {
      const mid = scrollY + h / 2;
      if (mid <= c[0]) return 0;
      for (let i = 0; i < c.length - 1; i++) if (mid < c[i + 1]) return i + (mid - c[i]) / (c[i + 1] - c[i]);
      return c.length - 1;
    };

    const drag = { x: 0, y: 0, vx: 0, vy: 0, on: false };
    let lx, ly;
    addEventListener('pointerdown', e => {
      if (e.target.closest('a,button,input,label,select,.solid')) return;
      drag.on = true; lx = e.clientX; ly = e.clientY; document.body.classList.add('dragging');
    });
    addEventListener('pointermove', e => {
      if (!drag.on) return;
      drag.vx = (e.clientX - lx) * 0.008; drag.vy = e.pointerType === 'touch' ? 0 : (e.clientY - ly) * 0.005;
      drag.x += drag.vx; drag.y = clamp(drag.y + drag.vy, -0.7, 0.7); lx = e.clientX; ly = e.clientY;
    });
    const up = () => { drag.on = false; document.body.classList.remove('dragging'); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);

    const api = { renderer, scene, camera, shift, drag, sections, ratio, get w() { return w }, get h() { return h } };
    // Dar ekran ölçüsündeki uzaklığı tablete göre yaklaştırır.
    api.fit = d => mobile() ? d * clamp(0.5 / (w / h), 0.9, 1) : d;
    let last = performance.now(), slow = 0, frames = 0;
    api.run = frame => {
      api.step = (now, p) => { frame({ t: now / 1000, dt: 0.016, p }); renderer.render(scene, camera); };
      const loop = now => {
        requestAnimationFrame(loop);
        if (window.__hold) return;
        if (son - scrollY < -50) { last = now; return; }
        const dt = Math.min(0.05, (now - last) / 1000), raw = now - last; last = now;
        const goal = target();
        pos = reduce ? goal : lerp(pos, goal, 1 - Math.exp(-dt * 7));
        if (!drag.on) {
          drag.x += drag.vx; drag.vx *= 0.94;
          // Bırakınca nesne en yakın tam tura sakince döner.
          const home = Math.round(drag.x / (Math.PI * 2)) * Math.PI * 2;
          const k = 1 - Math.exp(-dt * 1.1);
          drag.x = lerp(drag.x, home, k); drag.y = lerp(drag.y, 0, k);
        }
        frame({ t: now / 1000, dt, p: pos });
        renderer.render(scene, camera);
        // Zayıf cihazlarda çözünürlüğü düşür.
        if (++frames > 30 && raw < 500) { slow = lerp(slow, raw, 0.05); if (slow > (hafif ? 22 : 30) && ratio > (hafif ? 1.1 : 0.9)) { ratio *= 0.8; slow = 16; frames = 0; resize(); } }
      };
      // Her şeyi bir kez görünür çiz: ilk kez görünen parça kaydırırken yüklenip takılmasın.
      const gizli = [], kirp = [];
      scene.traverse(o => { if (!o.visible) { gizli.push(o); o.visible = true; } if (o.frustumCulled) { kirp.push(o); o.frustumCulled = false; } });
      renderer.render(scene, camera);
      for (const o of gizli) o.visible = false; for (const o of kirp) o.frustumCulled = true;
      ciz = () => renderer.render(scene, camera);
      pos = target(); requestAnimationFrame(loop);
      document.documentElement.classList.add('ready');
    };
    return api;
  }

  // Stüdyo yansımaları: parlak panellerden oluşan bir oda.
  function studio(renderer, { wall, lights }) {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: wall, side: THREE.BackSide })));
    for (const [x, y, z, sx, sy, color, power] of lights) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sy), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    }
    const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, 0.02).texture;
    g.dispose(); return t;
  }

  // Bölüm numarasına göre değerler arasında yumuşak geçiş.
  const track = (keys, p) => {
    const i = clamp(Math.floor(p), 0, keys.length - 1), j = Math.min(i + 1, keys.length - 1), f = ease(clamp(p - i));
    const a = keys[i], b = keys[j], o = {};
    for (const k in a) o[k] = lerp(a[k], b[k], f);
    return o;
  };

  const canvasTexture = (size, draw) => {
    const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };

  // 3D noktaya bağlı HTML etiketler.
  const v = typeof THREE === 'object' ? new THREE.Vector3() : null;
  const pin = (el, obj, local, api, show) => {
    el.style.opacity = show;
    if (show < 0.01) { el.style.visibility = 'hidden'; return; }
    el.style.visibility = 'visible';
    v.copy(local); obj.localToWorld(v); v.project(api.camera);
    const yari = (el.firstChild ? el.firstChild.offsetWidth / 2 : 0) + 6;
    el.style.transform = `translate(${clamp((v.x + 1) / 2 * api.w, yari, api.w - yari).toFixed(1)}px,${((1 - v.y) / 2 * api.h).toFixed(1)}px)`;
  };

  // Seçimler sayfa yenilense de kalsın.
  const keep = (state, apply) => {
    const hot = window.claude?.hot;
    const boot = d => { if (d && d.state) Object.assign(state, d.state); apply(); };
    hot?.snapshot?.(() => ({ state: { ...state } }));
    hot?.ready ? hot.ready(boot) : boot(hot?.data);
  };
  const choose = (root, state, key, apply) => root.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]'); if (!b) return; state[key] = b.dataset.v; apply();
  });
  const mark = (root, val) => root.querySelectorAll('button[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(val)));

  return { reduce, hafif, clamp, lerp, ease, mobile, start, track, canvasTexture, pin, keep, choose, mark };
})();
