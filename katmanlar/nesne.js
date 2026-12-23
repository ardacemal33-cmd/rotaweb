// Ortak 3D parçalar. Her nesne yaklaşık 1 birim boyunda, tabanı y=0.
const Nesne = (() => {
  const T = THREE, PI = Math.PI;
  const mat = (color, rough = .32, extra) => { if (Kit.hafif) { const { clearcoat, ...e } = extra || {}; return new T.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...e }); } return new T.MeshPhysicalMaterial({ color, roughness: rough, metalness: 0, clearcoat: .5, clearcoatRoughness: .25, ...extra }); };
  const metal = (color, rough = .22) => new T.MeshStandardMaterial({ color, metalness: 1, roughness: rough });
  const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2 - .001, h / 2 - .001);
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, PI / 2);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, PI / 2, PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, PI, PI * 1.5); return s; };
  // Derinliği z'de ortalanmış, kenarları pahlı kalıp.
  const kalip = (shape, d, b = .03, seg = 16) => { const g = new T.ExtrudeGeometry(shape, { depth: Math.max(.001, d - 2 * b), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 4, curveSegments: seg }); return g.translate(0, 0, -d / 2 + b); };
  const kutu = (w, h, d, r = .05, b = .025) => kalip(rr(w, h, r), d, b, 8);
  const torna = (pts, seg = 48) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), seg);
  const sil = (r, h, seg = 40, r2 = r) => new T.CylinderGeometry(r, r2, h, seg);
  const yap = {
    fincan(g) { const p = mat('#ffffff', .18);
      add(g, torna([[0, .02], [.3, .02], [.52, .07], [.6, .13], [.58, .15], [.3, .07], [0, .07]]), p);
      add(g, torna([[0, .1], [.2, .1], [.24, .13], [.36, .38], [.42, .78], [.39, .79], [.33, .42], [.2, .2], [0, .18]]), p).material.side = T.DoubleSide;
      add(g, sil(.375, .02), mat('#4a2412', .15), 0, .68); add(g, new T.TorusGeometry(.17, .045, 16, 40), p, .47, .5).scale.set(1, 1.15, 1); },
    direk(g) { const c = Kit.canvasTexture(256, (x, s) => { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); for (let i = -4; i < 8; i++) { x.fillStyle = i & 1 ? '#e8213c' : '#2946e0'; x.beginPath(); const y = i * 64; x.moveTo(0, y); x.lineTo(s, y + 128); x.lineTo(s, y + 158); x.lineTo(0, y + 30); x.fill(); } });
      c.wrapS = c.wrapT = T.RepeatWrapping; const m = metal('#dfe3ea');
      const b = add(g, sil(.17, .66), mat('#ffffff', .15, { map: c }), 0, .5); g.userData.tik = t => { c.offset.y = -t * .25 % 1; }; b.name = 'don';
      add(g, torna([[0, 0], [.24, 0], [.25, .05], [.2, .1], [.2, .16], [0, .16]]), m); add(g, torna([[0, .82], [.2, .82], [.22, .86], [.2, .9], [.12, .93], [0, .93]]), m); add(g, new T.SphereGeometry(.1, 32, 24), m, 0, .97); },
    tokmak(g) { const w = mat('#8a3f1c', .3), br = metal('#e8b75a');
      add(g, torna([[0, 0], [.42, 0], [.43, .06], [.36, .12], [.35, .17], [0, .17]]), w);
      const k = new T.Group(); k.position.set(.02, .55, 0); k.rotation.z = .42; g.add(k);
      add(k, torna([[0, -.3], [.19, -.3], [.21, -.26], [.21, -.2], [.17, -.17], [.17, .17], [.21, .2], [.21, .26], [.19, .3], [0, .3]]), w); for (const y of [-.13, .13]) add(k, sil(.178, .04), br, 0, y);
      add(k, torna([[0, 0], [.045, 0], [.05, .5], [.065, .78], [.05, .84], [0, .85]], 24).rotateZ(-PI / 2), w); },
    dambil(g) { const m = metal('#e6e9ef'), k = mat('#16161c', .4), r = mat('#c9f24d', .3); const d = new T.Group(); d.position.y = .42; d.rotation.set(0, .5, .16); g.add(d);
      const x = (r, h) => sil(r, h, 48).rotateZ(PI / 2); add(d, x(.06, 1.35), m);
      for (const s of [1, -1]) { add(d, x(.4, .13), k, s * .36); add(d, x(.31, .12), r, s * .5); add(d, x(.22, .1), k, s * .61); } },
    anahtar(g) { const m = metal('#f3b93f', .2), k = new T.Group(); k.position.y = .52; k.rotation.z = -.5; g.add(k);
      const s = new T.Shape(); s.absarc(0, .3, .27, 0, PI * 2); const h = new T.Path(); h.absarc(0, .36, .1, 0, PI * 2, true); s.holes.push(h); add(k, kalip(s, .13, .035, 40), m);
      add(k, kutu(.13, .72, .13, .03, .03), m, 0, -.25); add(k, kutu(.2, .1, .11, .02, .02), m, .12, -.54); add(k, kutu(.15, .09, .11, .02, .02), m, .1, -.36); },
    arti(g) { const a = .17, b = .47, s = new T.Shape(); [[a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a], [-a, b]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); add(g, kalip(s, .3, .06), mat('#ef3b4b', .2), 0, .5); },
    vinc(g) { const m = mat('#ffb300', .35), k = mat('#16161c', .4);
      add(g, kutu(.4, .1, .4, .03), k, 0, .05); for (const x of [-.07, .07]) for (const z of [-.07, .07]) add(g, new T.BoxGeometry(.03, .95, .03), m, x, .55, z);
      for (let i = 0; i < 6; i++) { const y = .17 + i * .15; for (const z of [-.07, .07]) add(g, new T.BoxGeometry(.2, .022, .02), m, 0, y, z).rotation.z = i % 2 ? .8 : -.8; }
      add(g, kutu(1.15, .09, .12, .02), m, .22, 1.06); add(g, kutu(.2, .2, .2, .03), k, -.32, .98); add(g, kutu(.2, .2, .2, .03), mat('#fff'), .1, .95, .05);
      add(g, new T.BoxGeometry(.015, .36, .015), k, .62, .86); add(g, kutu(.2, .13, .16, .02), mat('#ef5a2f'), .62, .64); },
    dis(g) { const s = new T.Shape(); s.moveTo(0, .84); s.bezierCurveTo(.16, .98, .47, .95, .46, .62); s.bezierCurveTo(.45, .4, .34, .32, .3, .08); s.bezierCurveTo(.27, -.06, .14, -.04, .12, .12); s.bezierCurveTo(.09, .32, -.09, .32, -.12, .12); s.bezierCurveTo(-.14, -.04, -.27, -.06, -.3, .08); s.bezierCurveTo(-.34, .32, -.45, .4, -.46, .62); s.bezierCurveTo(-.47, .95, -.16, .98, 0, .84);
      add(g, new T.ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelSize: .1, bevelOffset: -.1, bevelThickness: .14, bevelSegments: 10, curveSegments: 24 }).translate(0, .03, -.06), mat('#ffffff', .12)); },
    damla(g) { add(g, torna([[0, 0], [.16, .02], [.3, .12], [.35, .3], [.29, .5], [.15, .74], [.05, .95], [0, 1.02]]), mat('#5a1fe0', .08, { clearcoat: 1 })); },
  };
  const al = ad => { const g = new T.Group(); yap[ad](g); return g; };
  // Rotaweb işareti: koyu pul üstünde limon yeşili yol ve beyaz nokta.
  const logo = (r = 1, d = .22) => { const g = new T.Group(), u = r / 30, ink = mat('#14141a', .35); add(g, sil(r, d, 72).rotateX(PI / 2), ink);
    const V = (x, y) => new T.Vector3((x - 32) * u, (32 - y) * u, d / 2), c = new T.CubicBezierCurve3(V(21, 45), V(21, 30), V(43, 33), V(43, 18)), l = mat('#c9f24d', .3);
    for (const s of [1, -1]) { const h = new T.Group(); if (s < 0) h.rotation.y = PI; g.add(h); add(h, new T.TubeGeometry(c, 40, 3.5 * u, 14), l); add(h, new T.SphereGeometry(3.5 * u, 20, 14), l, ...c.getPoint(0).toArray()); add(h, new T.SphereGeometry(5.4 * u, 28, 20), mat('#fff', .2), ...c.getPoint(1).toArray()); } return g; };
  return { mat, metal, add, rr, kalip, kutu, torna, sil, al, logo };
})();
