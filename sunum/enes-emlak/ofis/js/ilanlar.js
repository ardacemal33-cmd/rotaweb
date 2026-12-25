// ÖRNEK İLANLAR (Enes Emlak demosu): fiyatlar bilinmiyor, null = [EKSİK]. Gerçek ilanlar gelince değiştirilecek.
/* İlan listesi. Yeni ilan = bu listeye bir nesne eklemek.
   Vitrin, filtre ve ilan detay sayfası buradan çizilir. */
var U = 'https://images.unsplash.com/';
function F(id, w) { return U + id + '?auto=format&fit=crop&w=' + (w || 900) + '&q=72'; }

var ILANLAR = [
  {
    no: 'EE-101', durum: 'satilik', tur: 'daire', semt: 'Zafertepe',
    baslik: '3+1 daire, güney cephe, otoparklı site',
    fiyat: null, brut: 145, net: 125, oda: '3+1', kat: '3', binaKat: 6, yas: 8,
    isinma: 'Doğalgaz (kombi)', aidat: 750, esya: 'Eşyasız', tapu: 'Kat mülkiyeti', kredi: 'Uygun',
    one: true, tarih: '2026-12-18',
    foto: ['photo-1502672260266-1c1ef2d93688', 'photo-1484154218962-a197022b5858', 'photo-1505691938895-1758d7feb511'],
    aciklama: 'Zafertepe’de, kapalı otoparklı ve asansörlü sitede güney cepheli daire. Salon ile mutfak ayrı, ebeveyn banyosu var. Okula, markete ve otobüs durağına yürüme mesafesinde. Bina bilgileri gerçek ilanda yazılacak.'
  },
  {
    no: 'EE-102', durum: 'kiralik', tur: 'daire', semt: 'Cumhuriyet',
    baslik: '2+1 daire, çarşıya yürüme mesafesinde',
    fiyat: null, brut: 95, net: 82, oda: '2+1', kat: '2', binaKat: 4, yas: 15,
    isinma: 'Doğalgaz (kombi)', aidat: 300, esya: 'Eşyasız', tapu: 'Kat mülkiyeti', kredi: '—',
    one: true, tarih: '2026-12-20',
    foto: ['photo-1560448204-e02f11c3d0e2', 'photo-1556909114-f6e7ad7d3136'],
    aciklama: 'Cumhuriyet Mahallesi’nde, merkeze ve çarşıya yürüyerek ulaşılan bakımlı daire. Depozito ve sözleşme koşulları görüşmede konuşulur.'
  },
  {
    no: 'EE-103', durum: 'satilik', tur: 'daire', semt: 'Evliya Çelebi',
    baslik: '4+1 dubleks, şehir manzaralı',
    fiyat: null, brut: 210, net: 180, oda: '4+1', kat: '5–6', binaKat: 6, yas: 4,
    isinma: 'Yerden ısıtma', aidat: 1100, esya: 'Eşyasız', tapu: 'Kat mülkiyeti', kredi: 'Uygun',
    one: true, tarih: '2026-12-15',
    foto: ['photo-1493809842364-78817add7ffb', 'photo-1560185007-cde436f6a4d0', 'photo-1505691938895-1758d7feb511'],
    aciklama: 'Üst katı teraslı dubleks. Alt katta salon, mutfak ve iki oda; üst katta iki oda ve geniş teras. Yerden ısıtma, ankastre mutfak, çelik kapı. Kampüse ve hastanelere yakın.'
  },
  {
    no: 'EE-104', durum: 'satilik', tur: 'arsa', semt: 'Yoncalı',
    baslik: '620 m² konut imarlı arsa',
    fiyat: null, brut: 620, net: null, oda: null, kat: null, binaKat: null, yas: null,
    imar: 'Konut, 2 kat (TAKS 0,30)', tapu: 'Müstakil tapu', kredi: '—',
    one: true, tarih: '2026-12-10',
    foto: ['photo-1500382017468-9049fed747ef'],
    aciklama: 'Yoncalı’da, yolu açılmış ve elektrik hattı parsel sınırında olan köşe parsel. Müstakil ev ya da yazlık için uygun. İmar durumu ve tapu bilgisi gerçek ilanda yazılacak.'
  },
  {
    no: 'EE-105', durum: 'kiralik', tur: 'isyeri', semt: 'Germiyan',
    baslik: 'Cadde üstü 80 m² dükkân',
    fiyat: null, brut: 80, net: 74, oda: null, kat: 'Zemin', binaKat: 4, yas: 20,
    isinma: 'Klima', aidat: 0, esya: '—', tapu: 'Kat mülkiyeti', kredi: '—',
    one: true, tarih: '2026-12-19',
    foto: ['photo-1497366216548-37526070297c'],
    aciklama: 'Yaya trafiği yoğun cadde üzerinde, geniş vitrinli zemin kat dükkân. Arkada depo ve WC var. Ofis, mağaza ya da hizmet işletmesi için uygun.'
  },
  {
    no: 'EE-106', durum: 'satilik', tur: 'daire', semt: 'Alipaşa',
    baslik: '2+1 daire, yeni boyalı, hemen taşınılır',
    fiyat: null, brut: 105, net: 90, oda: '2+1', kat: '1', binaKat: 5, yas: 12,
    isinma: 'Doğalgaz (kombi)', aidat: 250, esya: 'Eşyasız', tapu: 'Kat mülkiyeti', kredi: 'Uygun',
    one: false, tarih: '2026-12-12',
    foto: ['photo-1522708323590-d24dbb6b0267', 'photo-1556909114-f6e7ad7d3136'],
    aciklama: 'Ara katta, aydınlık ve bakımlı daire. İç boyası yeni yapıldı, pencereler ısıcamlı. İlk ev ya da yatırım için uygun.'
  },
  {
    no: 'EE-107', durum: 'satilik', tur: 'mustakil', semt: 'Yoncalı',
    baslik: 'Bahçeli müstakil ev, 2 katlı',
    fiyat: null, brut: 160, net: 140, oda: '4+1', kat: '2 kat', binaKat: 2, yas: 10,
    isinma: 'Doğalgaz (kombi)', aidat: 0, esya: 'Eşyasız', tapu: 'Müstakil tapu', kredi: 'Uygun',
    bahce: 450,
    one: true, tarih: '2026-12-08',
    foto: ['photo-1570129477492-45c003edd2be', 'photo-1586023492125-27b2c045efd7'],
    aciklama: '450 m² bahçe içinde iki katlı ev. Meyve ağaçları, kapalı garaj ve kış bahçesi var. Kaplıcalara yakın, sakin bir sokakta.'
  },
  {
    no: 'EE-108', durum: 'kiralik', tur: 'daire', semt: 'Zafertepe',
    baslik: '3+1 daire, asansörlü yeni bina',
    fiyat: null, brut: 135, net: 118, oda: '3+1', kat: '4', binaKat: 8, yas: 6,
    isinma: 'Doğalgaz (kombi)', aidat: 600, esya: 'Eşyasız', tapu: 'Kat mülkiyeti', kredi: '—',
    one: true, tarih: '2026-12-21',
    foto: ['photo-1554995207-c18c203602cb', 'photo-1484154218962-a197022b5858'],
    aciklama: 'Asansörlü, otoparklı binada geniş salonlu daire. Ankastre mutfak, duşakabinli iki banyo. Aileye kiralanır.'
  },
  {
    no: 'EE-109', durum: 'satilik', tur: 'daire', semt: 'Yunus Emre',
    baslik: '1+1 daire, kampüse yakın',
    fiyat: null, brut: 60, net: 50, oda: '1+1', kat: '2', binaKat: 4, yas: 7,
    isinma: 'Doğalgaz (kombi)', aidat: 200, esya: 'Eşyalı', tapu: 'Kat mülkiyeti', kredi: 'Uygun',
    one: false, tarih: '2026-12-05',
    foto: ['photo-1560185007-cde436f6a4d0', 'photo-1556909114-f6e7ad7d3136'],
    aciklama: 'Öğrenciye ya da kiraya vermek isteyen yatırımcıya uygun, eşyalı 1+1. Otobüs hattı kapıda.'
  },
  {
    no: 'EE-110', durum: 'kiralik', tur: 'daire', semt: 'Okmeydanı',
    baslik: '3+1 eşyalı daire, ailelere',
    fiyat: null, brut: 120, net: 105, oda: '3+1', kat: '3', binaKat: 5, yas: 11,
    isinma: 'Doğalgaz (kombi)', aidat: 350, esya: 'Eşyalı', tapu: 'Kat mülkiyeti', kredi: '—',
    one: false, tarih: '2026-12-14',
    foto: ['photo-1586023492125-27b2c045efd7', 'photo-1505691938895-1758d7feb511'],
    aciklama: 'Beyaz eşyası ve mobilyası tam daire. Hastaneye ve okullara yakın, balkonlu ve aydınlık.'
  }
];

var TURLER = { daire: 'Daire', mustakil: 'Müstakil ev', arsa: 'Arsa', isyeri: 'İşyeri' };
var DURUMLAR = { satilik: 'Satılık', kiralik: 'Kiralık' };
