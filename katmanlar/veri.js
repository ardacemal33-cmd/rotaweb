// Rotaweb'in yayındaki örnek siteleri, sektöre göre.
// Sayfa dili <html lang> değerinden gelir; İngilizce sayfa /en/ altında olduğu için yollar değişir.
const EN = document.documentElement.lang === 'en', YOL = EN ? '../katmanlar/' : 'katmanlar/';
const KOK = 'https://rotawebstudio.com/ornekler/';
const SEKTOR = [
  ['Restoran ve kafe', 'KAFE', 'fincan', '#ff7a45', [['Mola Kafe', 'kafe-mola'], ['Ateş Ocakbaşı', 'restoran-ates']]],
  ['Güzellik ve bakım', 'KUAFÖR', 'direk', '#ff5d8f', [['Kuaför & Güzellik', 'kuafor-salon'], ['Lavin Güzellik', 'guzellik-lavin'], ['Usta Barber Club', 'berber-usta']]],
  ['Avukatlık', 'AVUKAT', 'tokmak', '#3b2fd6', [['Hukuk Bürosu', 'hukuk-burosu'], ['Demir & Kaya Hukuk', 'avukat-demirkaya'], ['Av. Elif Yıldız', 'avukat-yildiz']]],
  ['Spor', 'SPOR', 'dambil', '#ffc21f', [['Güç Fitness', 'spor-guc'], ['Denge Yoga & Pilates', 'yoga-denge']]],
  ['Emlak', 'EMLAK', 'anahtar', '#12a7c9', [['Emlak Ofisi', 'emlak-ofisi'], ['Kuzey Emlak', 'emlak-kuzey'], ['Vadi Gayrimenkul', 'emlak-vadi']]],
  ['Sağlık', 'SAĞLIK', 'arti', '#ef3b4b', [['Fizyoterapi Kliniği', 'fizyoterapi-klinigi'], ['Şifa Tıp Merkezi', 'klinik-sifa'], ['Dyt. Ece Sağlam', 'diyetisyen-ece']]],
  ['Mimarlık ve inşaat', 'MİMAR', 'vinc', '#ff9a1f', [['İnşaat Firması', 'insaat-firmasi'], ['Form Mimarlık', 'mimarlik-form'], ['Yapıtaş İnşaat', 'insaat-yapitas']]],
  ['Diş kliniği', 'DİŞ', 'dis', '#4a8dff', [['Diş Kliniği', 'dis-klinigi'], ['Dentaplus', 'klinik-dentaplus'], ['Gülüş Estetik Diş', 'dis-gulus']]],
  ['Dövme', 'DÖVME', 'damla', '#7a3cff', [['Mürekkep Atölye', 'dovme-murekkep'], ['İz Tattoo Studio', 'dovme-iz']]],
];
if (EN) {
  ['Restaurants & cafés', 'Beauty', 'Law', 'Fitness', 'Real estate', 'Health', 'Architecture & construction', 'Dental', 'Tattoo'].forEach((s, i) => SEKTOR[i][0] = s);
  const ad = { 'kuafor-salon': 'Hair & Beauty Salon', 'hukuk-burosu': 'Law Office', 'emlak-ofisi': 'Real Estate Office', 'fizyoterapi-klinigi': 'Physiotherapy Clinic', 'insaat-firmasi': 'Construction Company', 'dis-klinigi': 'Dental Clinic' };
  for (const s of SEKTOR) for (const o of s[4]) o[0] = ad[o[1]] || o[0];
}
// Örnekler: sitenin gerçek ana sayfası tablet ve telefonda. Sıra sektörleri dönüşümlü gösterir, ilk 9 kart 9 ayrı sektör.
const isListesi = el => {
  const HEPSI = EN ? 'All' : 'Hepsi', $ = i => document.getElementById(i), suz = $('suz'), hep = $('hep');
  const kart = ([ad, slug], sektor, ilk) => `<li data-s="${sektor}"${ilk ? '' : ' class="sonra"'}><a href="${KOK}${slug}/" target="_blank" rel="noopener">
<span class="sahne"><span class="tablet"><img src="${YOL}ornek/${slug}.webp" width="880" height="547" loading="lazy" alt="${EN ? 'Desktop home page of the ' + ad + ' website' : ad + ' sitesinin bilgisayardaki ana sayfası'}"></span><span class="tel"><img src="${YOL}ornek/${slug}-m.webp" width="328" height="648" loading="lazy" alt=""></span></span>
<span class="ad"><b>${ad}</b><i>${sektor}</i><span class="git">${EN ? 'Open site' : 'Siteyi aç'} <span aria-hidden="true">↗</span></span></span></a></li>`;
  let h = ''; for (let i = 0; i < 3; i++) for (const [s, , , , l] of SEKTOR) if (l[i]) h += kart(l[i], s, !i);
  el.innerHTML = h;
  suz.innerHTML = [HEPSI, ...SEKTOR.map(s => s[0])].map((s, i) => `<button type="button" aria-pressed="${!i}">${s.replace('&', '&amp;')}</button>`).join('');
  suz.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const s = b.textContent, tum = s === HEPSI;
    for (const x of suz.children) x.setAttribute('aria-pressed', x === b);
    for (const x of el.children) x.hidden = !tum && x.dataset.s !== s;
    el.classList.toggle('secili', !tum); hep.classList.toggle('gizli', !tum); });
  hep.addEventListener('click', () => { el.classList.add('acik'); hep.classList.add('bitti'); el.querySelector('.sonra a').focus({ preventScroll: true }); });
};
const WA = metin => 'https://wa.me/905522900133?text=' + encodeURIComponent(metin);
