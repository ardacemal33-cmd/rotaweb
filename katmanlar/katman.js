{
const $ = i => document.getElementById(i);
// Hayali işletmeler: her biri aynı iskeletin başka bir kılığı.
const IS_ = {
  kafe: { ad: 'Kafe', marka: 'Köşe Kahve', menu: ['Menü', 'Şube', 'Galeri'], h: ['Taze çekilmiş,', 'sıcak servis'], p: ['Kahvemizi her sabah kavuruyoruz.', 'Masanı ayır, kokusu seni bulsun.'], cta: 'Masa ayır', k: ['Kahveler', 'Tatlılar', 'Kahvaltı'], n: 'fincan', o: 1.75, r: [.35, -.35, 0] },
  kuafor: { ad: 'Kuaför', marka: 'Usta Makas', menu: ['Hizmetler', 'Ekip', 'Galeri'], h: ['Sıra bekleme,', 'saatini seç'], p: ['Saç, sakal ve bakım randevunu', 'telefonundan iki dakikada al.'], cta: 'Randevu al', k: ['Saç kesimi', 'Sakal', 'Bakım'], n: 'direk', o: 2, r: [.1, 0, -.18] },
  avukat: { ad: 'Avukat', marka: 'Akın Hukuk', menu: ['Alanlar', 'Ekip', 'Yazılar'], h: ['Hakkını bilen', 'bir ekip'], p: ['Dosyanı dinliyor, seçeneklerini', 'açık bir dille anlatıyoruz.'], cta: 'Görüşme iste', k: ['Aile hukuku', 'İş hukuku', 'Ceza hukuku'], n: 'tokmak', o: 1.9, r: [.3, -.5, 0] },
  emlak: { ad: 'Emlak', marka: 'Liman Emlak', menu: ['Satılık', 'Kiralık', 'Ekip'], h: ['Yeni evinin', 'anahtarı burada'], p: ['Mahalleni seç, bütçeni yaz,', 'sana uyan ilanları gösterelim.'], cta: 'İlanlara bak', k: ['Satılık', 'Kiralık', 'Arsa'], n: 'anahtar', o: 2, r: [0, -.5, .1] },
  spor: { ad: 'Spor salonu', marka: 'Tempo Spor', menu: ['Dersler', 'Üyelik', 'Ekip'], h: ['Bugün başla,', 'yarın hisset'], p: ['Deneme dersini seç, eğitmenin', 'seni kapıda karşılasın.'], cta: 'Ders seç', k: ['Ağırlık', 'Grup dersi', 'Pilates'], n: 'dambil', o: 1.85, r: [.1, .2, .2] },
};
// Renk: ad, sayfa zemini, sitenin zemini, görsel alanı, düğme
const RENK = { mercan: ['Mercan', '#ffe6db', '#ffffff', '#ff6136', '#14141a'], gok: ['Gök', '#e3efff', '#ffffff', '#2f7dff', '#14141a'], sari: ['Sarı', '#fff1c9', '#ffffff', '#ffb400', '#14141a'], lila: ['Lila', '#ece5ff', '#ffffff', '#7a55ff', '#14141a'] };
if (EN) {
  const c = {
    kafe: ['Café', 'Corner Coffee', ['Menu', 'Visit', 'Gallery'], ['Freshly ground,', 'served warm'], ['We roast our coffee every morning.', 'Book a table and follow the aroma.'], 'Book a table', ['Coffee', 'Desserts', 'Breakfast']],
    kuafor: ['Barber', 'Sharp Cuts', ['Services', 'Team', 'Gallery'], ['Skip the queue,', 'pick your time'], ['Book your cut, shave or care', 'from your phone in two minutes.'], 'Book now', ['Haircut', 'Beard', 'Care']],
    avukat: ['Lawyer', 'Akın Law', ['Practice', 'Team', 'Articles'], ['A team that', 'knows your rights'], ['We listen to your case and explain', 'your options in plain words.'], 'Get in touch', ['Family law', 'Labour law', 'Criminal law']],
    emlak: ['Real estate', 'Harbour Homes', ['Buy', 'Rent', 'Team'], ['The key to your', 'new home'], ['Pick your area, set your budget,', 'see the homes that fit you.'], 'See listings', ['For sale', 'For rent', 'Land']],
    spor: ['Gym', 'Tempo Gym', ['Classes', 'Join', 'Team'], ['Start today,', 'feel it tomorrow'], ['Choose a trial class and let', 'your trainer meet you there.'], 'Pick a class', ['Weights', 'Classes', 'Pilates']],
  };
  for (const i in c) [IS_[i].ad, IS_[i].marka, IS_[i].menu, IS_[i].h, IS_[i].p, IS_[i].cta, IS_[i].k] = c[i];
  RENK.mercan[0] = 'Coral'; RENK.gok[0] = 'Sky'; RENK.sari[0] = 'Yellow'; RENK.lila[0] = 'Lilac';
}
const state = { is: 'kafe', renk: 'mercan' };
$('is_').innerHTML = Object.entries(IS_).map(([k, v]) => `<button type="button" data-v="${k}">${v.ad}</button>`).join('');
$('renk').innerHTML = Object.entries(RENK).map(([k, v]) => `<button type="button" data-v="${k}" style="--c:${v[3]}">${v[0]}</button>`).join('');
isListesi($('is'));
let paint = () => {};
const api = typeof THREE === 'object' ? Kit.start({ canvas: $('stage'), fov: 28, exposure: .95, shadows: true,
  panels: { wall: '#b9b4b0', lights: [[0, 12, 4, 14, 8, '#ffffff', 2.2], [-12, 4, 7, 5, 11, '#ffffff', 2.6], [12, 3, 2, 4, 12, '#ffffff', 2], [0, 3, -13, 14, 5, '#ffffff', 1.6]] } }) : (document.documentElement.classList.add('no3d'), null);
if (api) {
  const T = THREE, { scene, camera, drag } = api, { mat, add, kutu, al, sil } = Nesne, F = '"Space Grotesk", sans-serif', I = 'Inter, sans-serif';
  const site = new T.Group(); scene.add(site);
  const W = 8, H = 5.2, CW = 1600, CH = 1040, OLC = Kit.hafif ? .7 : 1;
  const ink = mat('#17171f', .4), beyaz = mat('#ffffff', .3);
  // Bir katman: saydam plaka, üstünde çizim.
  const kat = [];
  const duzlem = (w, h, cw, ch) => { const c = document.createElement('canvas'); c.width = cw * OLC; c.height = ch * OLC; const x = c.getContext('2d'); x.scale(OLC, OLC); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = Kit.hafif ? 4 : 8; t.generateMipmaps = true;
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false })); m.userData = { x, t, cw, ch }; return m; };
  const katman = (z, e) => { const g = new T.Group(); g.userData = { z, e }; site.add(g); kat.push(g);
    const pl = new T.Mesh(kutu(W, H, .05, .28, .02), Kit.hafif ? new T.MeshStandardMaterial({ color: '#ff9a7d', transparent: true, opacity: 0, roughness: .08, depthWrite: false }) : new T.MeshPhysicalMaterial({ color: '#ff9a7d', transparent: true, opacity: 0, roughness: .08, clearcoat: 1, depthWrite: false })); pl.position.z = -.035; g.add(pl); g.userData.pl = pl;
    const d = duzlem(W, H, CW, CH); g.add(d); g.userData.d = d; return g; };
  const govde = new T.Group(); site.add(govde); add(govde, kutu(W + .3, H + .3, .34, .42, .09), ink, 0, 0, -.22); 
  const zemin = katman(0, 0), alan = katman(.02, 1.45), yazi = katman(.04, 3.0), dugme = katman(.06, 4.5);
  // Arka yüz: kod
  const kod = duzlem(W - .2, H - .2, CW, CH); kod.rotation.y = Math.PI; kod.position.z = -.4; govde.add(kod);
  { const { x, t } = kod.userData, L = [['<main', EN ? ' class="coffee"' : ' class="kahve"', '>'], ['  <h1>', IS_.kafe.h.join(' '), '</h1>'], ['  <img', EN ? ' src="cup.webp" loading="lazy"' : ' src="fincan.webp" loading="lazy"', '>'], ['  <a', EN ? ' href="/book"' : ' href="/masa-ayir"', '>' + IS_.kafe.cta + '</a>'], ['</main>', '', ''], ['', '', ''], ['h1', ' { font: 700 72px "Space Grotesk" }', ''], ['@media', ' (max-width: 600px)', ' {'], [EN ? '  .cards' : '  .kartlar', ' { grid-template-columns: 1fr }', ''], ['}', '', '']];
    L.forEach(([a, b, c], i) => { const y = 130 + i * 86; x.font = '500 40px ui-monospace, Menlo, Consolas, monospace'; x.fillStyle = '#6d6d80'; x.fillText(String(i + 1).padStart(2), 60, y); let X = 160; for (const [s, r] of [[a, '#c9f24d'], [b, '#ffffff'], [c, '#ff9a7d']]) { x.fillStyle = r; x.fillText(s, X, y); X += x.measureText(s).width; } }); t.needsUpdate = true; }
  // Siteden taşan nesne
  const yuva = new T.Group(); site.add(yuva); const nesneler = {};
  for (const k in IS_) { const g = new T.Group(), o = al(IS_[k].n); o.position.y = -.5; g.add(o); g.scale.setScalar(IS_[k].o * 1.35); g.rotation.set(...IS_[k].r); yuva.add(g); nesneler[k] = { g, o, s: 0 }; }
  // Telefon
  const tel = new T.Group(); scene.add(tel); add(tel, kutu(2.5, 5, .3, .45, .09), ink); const telE = duzlem(2.24, 4.74, 720, 1524); telE.position.z = .156; tel.add(telE);
  const telN = new T.Group(); tel.add(telN); const telNes = {}; for (const k in IS_) { const g = new T.Group(), o = al(IS_[k].n); o.position.y = -.5; g.add(o); g.scale.setScalar(IS_[k].o * .72); g.rotation.set(...IS_[k].r); telN.add(g); telNes[k] = g; }

  const isik = new T.DirectionalLight('#fff', 2); isik.position.set(-4, 6, 14); isik.castShadow = true; isik.shadow.mapSize.setScalar(Kit.hafif ? 1024 : 2048); Object.assign(isik.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, far: 40 }); isik.shadow.normalBias = .03; isik.shadow.radius = 6; scene.add(isik);
  // Nesnenin gölgesi görsel alanının üstüne düşsün.
  const golge = new T.Mesh(new T.PlaneGeometry(W, H), new T.ShadowMaterial({ opacity: .15, depthWrite: false })); golge.receiveShadow = true; golge.position.z = .01; alan.add(golge);

  const kut = (x, c, a, b, w, h, r = 24) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
  const yaz = (x, s, f, c, a, b, al = 'left') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.fillText(s, a, b); };
  paint = () => {
    const s = IS_[state.is], [, , z, f, k] = RENK[state.renk], ciz = (g, fn) => { const { x, t, cw, ch } = (g.userData.d || g).userData; x.clearRect(0, 0, cw, ch); fn(x); t.needsUpdate = true; api.renderer.initTexture(t); };
    ciz(zemin, x => { kut(x, z, 0, 0, CW, CH, 54); });
    ciz(alan, x => { kut(x, f, 860, 130, 670, 520, 44); for (let i = 0; i < 3; i++) kut(x, '#fff', 70 + i * 495, 730, 470, 240, 34); for (let i = 0; i < 3; i++) kut(x, f + '55', 100 + i * 495, 760, 150, 180, 24); });
    ciz(yazi, x => { yaz(x, s.marka, `700 42px ${F}`, k, 70, 92); s.menu.forEach((m, i) => yaz(x, m, `500 28px ${I}`, k, 700 + i * 165, 90)); s.h.forEach((m, i) => yaz(x, m, `700 92px ${F}`, k, 66, 270 + i * 98)); s.p.forEach((m, i) => yaz(x, m, `400 33px ${I}`, '#4a4a57', 70, 455 + i * 48));
      s.k.forEach((m, i) => { yaz(x, m, `700 34px ${F}`, k, 280 + i * 495, 845); kut(x, '#14141a26', 280 + i * 495, 874, 190, 12, 6); kut(x, '#14141a26', 280 + i * 495, 900, 130, 12, 6); }); });
    ciz(dugme, x => { kut(x, k, 1300, 44, 230, 74, 40); yaz(x, s.cta, `600 28px ${I}`, '#fff', 1415, 91, 'center'); kut(x, f, 70, 560, 300, 92, 50); yaz(x, s.cta, `600 34px ${I}`, state.renk === 'gok' || state.renk === 'lila' ? '#fff' : '#14141a', 220, 618, 'center'); });
    ciz(telE, x => { kut(x, z, 0, 0, 720, 1524, 100); kut(x, '#17171f', 260, 30, 200, 46, 30); yaz(x, s.marka, `700 40px ${F}`, k, 56, 150); for (const i of [0, 1, 2]) kut(x, k, 600, 122 + i * 14, 62, 6, 3); s.h.forEach((m, i) => { let p = 84; x.font = `700 ${p}px ${F}`; while (x.measureText(m).width > 615) x.font = `700 ${--p}px ${F}`; x.fillStyle = k; x.fillText(m, 54, 290 + i * 88); });
      kut(x, f, 54, 440, 612, 520, 50); kut(x, k, 54, 1000, 612, 110, 60); yaz(x, s.cta, `600 40px ${I}`, '#fff', 360, 1068, 'center'); s.k.slice(0, 2).forEach((m, i) => { kut(x, '#fff', 54, 1150 + i * 156, 612, 136, 34); kut(x, f + '55', 78, 1172 + i * 156, 92, 92, 22); yaz(x, m, `700 38px ${F}`, k, 200, 1231 + i * 156); }); });
  };
  document.fonts?.load(`700 40px ${F}`).then(() => document.fonts.ready).then(() => paint());
  Promise.all([document.fonts?.load(`400 30px ${I}`, 'ğışİ'), document.fonts?.load(`600 30px ${I}`, 'ğışİ'), document.fonts?.load(`700 30px ${F}`, 'ğışİ')]).then(() => paint());

  const pins = [[EN ? 'Base' : 'Zemin', zemin], [EN ? 'Images' : 'Görseller', alan], [EN ? 'Text' : 'Yazılar', yazi], [EN ? 'Buttons' : 'Düğmeler', dugme]].map(([n, o], i) => { const e = document.createElement('span'), b = document.createElement('b'); b.textContent = n; e.append(b); $('pins').append(e); return [e, o, new T.Vector3(-W / 2 + .5, H / 2, 0)]; });
  // e: katman açıklığı · m: telefonun gelişi
  const genis = [
    { x: .21, y: 0, rx: .06, ry: -.42, d: 21, e: .12, m: 0, cx: 0 },
    { x: .19, y: -.04, rx: .24, ry: -.98, d: 24, e: 1, m: 0, cx: 0 },
    { x: -.23, y: 0, rx: .04, ry: .34, d: 24, e: .06, m: 1, cx: .9 },
    { x: .19, y: 0, rx: .05, ry: -2.75, d: 20, e: 0, m: 0, cx: 0 },
    { x: -.2, y: 0, rx: .04, ry: .3, d: 20, e: .1, m: 0, cx: 0 }];
  const dar = genis.map((k, i) => ({ ...k, x: 0, y: [.2, .17, .2, .2, .23][i], d: [35, 40, 37, 34, 39][i] }));
  const ele = () => { for (const k in nesneler) nesneler[k].s = +(k === state.is); }; let ilk = 1;
  api.isin = ele;
  api.run(({ t, dt, p }) => {
    const k = Kit.track(api.w < 820 ? dar : genis, p), h = Kit.reduce ? 0 : 1;
    camera.position.set(0, 0, api.fit(k.d)); camera.lookAt(0, 0, 0); api.shift(k.x, k.y);
    site.rotation.set(k.rx + drag.y + Math.sin(t * .7) * .025 * h, k.ry + drag.x + Math.sin(t * .5) * .05 * h, 0);
    site.position.set(-k.cx, 0, 0); site.updateMatrixWorld(); const o = new T.Vector3(0, 0, -k.e * 2).applyEuler(site.rotation); site.position.add(o);
    for (const g of kat) { g.position.z = g.userData.z + g.userData.e * k.e; g.userData.pl.material.opacity = g === zemin ? 0 : Kit.clamp((k.e - .2) * 1.5) * .22; g.userData.pl.visible = g.userData.pl.material.opacity > .01; }
    golge.visible = true; const on = Math.cos(site.rotation.y) > .0; for (const g of kat) g.visible = on; kod.visible = !on;
    yuva.visible = on; yuva.position.set(1.98, .72 + Math.sin(t * 1.3) * .07 * h, alan.position.z + .95 + k.e * .3);
    if (ilk) { ele(); ilk = 0; }
    for (const n in nesneler) { const q = nesneler[n], c = IS_[n]; q.s = Kit.reduce ? +(n === state.is) : Kit.lerp(q.s, +(n === state.is), 1 - Math.exp(-dt * 8)); q.g.visible = q.s > .02; q.g.scale.setScalar(c.o * 1.35 * Math.max(q.s, .01)); q.g.rotation.y = c.r[1] + Math.sin(t * .9) * .25 * h + (1 - q.s) * 3; q.o.userData.tik?.(t * h);
      const y = telNes[n]; y.visible = n === state.is; y.rotation.y = q.g.rotation.y; y.children[0].userData.tik?.(t * h); }
    tel.visible = k.m > .01; const dr = api.w < 820; tel.position.set(Kit.lerp(9, dr ? 2.9 : 3.1, k.m), Kit.lerp(-4, -.75, k.m), 3); tel.rotation.set(site.rotation.x, -.3 + (1 - k.m) * -1.6 + drag.x, 0);
    telN.position.set(0, .42 + Math.sin(t * 1.3 + 1) * .04 * h, .72);
    const s = Kit.clamp((k.e - .8) * 5) * Kit.clamp(1 - Math.abs(p - 1) * 2); for (const [e, o, l] of pins) Kit.pin(e, o, l, api, s);
  });
  window.__api = api;
}
const apply = () => {
  if (!IS_[state.is]) state.is = 'kafe'; if (!RENK[state.renk]) state.renk = 'mercan';
  Kit.mark($('is_'), state.is); Kit.mark($('renk'), state.renk);
  document.documentElement.style.setProperty('--bg', RENK[state.renk][1]);
  const s = EN ? `${IS_[state.is].ad} website in ${RENK[state.renk][0].toLowerCase()}` : `${IS_[state.is].ad} sitesi, ${RENK[state.renk][0].toLocaleLowerCase('tr')} renk`; $('ozet').textContent = s;
  $('gonder').href = WA(EN ? `Hi Arda, I picked this on your website: ${s}. Can you make one for me?` : `Merhaba Arda, sitende şunu seçtim: ${s}. Benim için de yapar mısın?`); paint();
};
Kit.choose($('is_'), state, 'is', apply); Kit.choose($('renk'), state, 'renk', apply);
Kit.keep(state, apply);
}
