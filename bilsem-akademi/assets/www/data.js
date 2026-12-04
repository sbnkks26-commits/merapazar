/* BİLSEM Akademi – 10 derslik eğitim programı: anlatım sahneleri ve sorular */

// ---- Görsel yardımcıları ----
// R: öğeleri sırayla beliren bir satır olarak çizer
const R = (...xs) =>
  `<div class="row">${xs.map((x, i) => `<span class="it" style="--d:${i}">${x}</span>`).join('')}</div>`;
// S: boşlukla ayrılmış dizi -> satır
const S = (s) => R(...s.split(' '));
// G: 3x3 matris
const G = (rows) =>
  `<div class="grid">${rows
    .flat()
    .map((c, i) => `<div class="cell${c === '?' ? ' q' : ''}" style="--d:${i}">${c}</div>`)
    .join('')}</div>`;
// gl: döndürülmüş / aynalanmış harf
const gl = (ch, tf = 'none') => `<span class="gl" style="transform:${tf}">${ch}</span>`;
// sz: belirli boyutta şekil
const sz = (ch, px) => `<span style="font-size:${px}px;line-height:1">${ch}</span>`;
// T: büyük metin kutusu
const T = (t) => `<div class="vtext">${t}</div>`;
// A: analoji  a : b :: c : d
const A = (a, b, c, d) =>
  `<div class="row an"><span class="it" style="--d:0">${a}</span><span class="op">:</span><span class="it" style="--d:1">${b}</span><span class="op">::</span><span class="it" style="--d:2">${c}</span><span class="op">:</span><span class="it" style="--d:3">${d}</span></div>`;
// Küp açınımı (artı şeklinde)
const NET = (f) =>
  `<div class="net">${['', f[0], '', '', f[1], f[2], f[3], f[4], '', f[5], '', '']
    .map((x, i) => `<div class="${x === '' ? 'nx' : 'nf'}" style="--d:${i}">${x}</div>`)
    .join('')}</div>`;

const ROT = (d) => `rotate(${d}deg)`;
const MIR = 'scaleX(-1)';

const LESSONS = [
  // ---------------------------------------------------------------- 1
  {
    id: 1,
    title: 'Örüntüler',
    icon: '🔁',
    color: '#ff7a59',
    goal: 'Tekrar eden, artan ve dönen dizilerin kuralını bulmak',
    scenes: [
      {
        t: 'Örüntü nedir?',
        v: S('🔴 🔵 🔴 🔵 🔴 ❓'),
        s: 'Merhaba! Bugün örüntüleri öğreneceğiz. Örüntü, bir kurala göre tekrar eden dizidir. Bak: kırmızı, mavi, kırmızı, mavi, kırmızı... Sıradaki ne olmalı? Evet, mavi!',
      },
      {
        t: 'Tekrar eden birimi bul',
        v: R('🍎', '🍌', '🍌', '|', '🍎', '🍌', '🍌', '|', '🍎', '❓'),
        s: 'Bazen tekrar eden parça daha uzundur. Burada elma, muz, muz grubu tekrar ediyor. Önce tekrar eden birimi bul, sonra çizgilerle ayır. Böylece sıradakini kolayca bulursun.',
      },
      {
        t: 'Sayı örüntüleri',
        v: S('2 4 6 8 ❓') + T('+2 &nbsp; +2 &nbsp; +2 &nbsp; +2'),
        s: 'Sayılarda da örüntü vardır. İki, dört, altı, sekiz. Her adımda iki ekleniyor. Öyleyse sıradaki sayı on olur. Sayılar arasındaki farka bakmak en iyi ipucudur.',
      },
      {
        t: 'Büyüyen örüntüler',
        v: S('1 3 6 10 ❓') + T('+2 &nbsp; +3 &nbsp; +4 &nbsp; +5'),
        s: 'Bazen fark da değişir. Bir, üç, altı, on. Önce iki, sonra üç, sonra dört eklenmiş. Sıradaki adımda beş eklenir ve on beş olur. Bazen de sayılar ikiyle çarpılarak büyür: bir, iki, dört, sekiz.',
      },
      {
        t: 'Dönen şekiller',
        v: S('⬆️ ➡️ ⬇️ ⬅️ ❓'),
        s: 'Şekiller de dönerek örüntü oluşturur. Ok önce yukarı, sonra sağa, sonra aşağı, sonra sola bakıyor. Yani saat yönünde dönüyor. Sıradaki ok yeniden yukarı bakar.',
      },
      {
        t: 'Altın ipucu',
        v: T('1️⃣ Ne tekrar ediyor?<br>2️⃣ Ne artıyor ya da azalıyor?<br>3️⃣ Ne dönüyor?'),
        s: 'Bir örüntü gördüğünde kendine üç soru sor: Ne tekrar ediyor? Ne artıyor ya da azalıyor? Ne dönüyor? Şimdi soruları çözme zamanı. Başarılar!',
      },
    ],
    questions: [
      { q: 'Sıradaki şekil hangisidir?', v: S('🔺 🟦 🔺 🟦 🔺 ❓'), o: ['🟦', '🔺', '🟢', '⭐'], a: 0, e: 'Üçgen ve kare sırayla tekrar ediyor. Üçgenden sonra kare gelir.' },
      { q: 'Sıradaki meyve hangisidir?', v: S('🍎 🍌 🍌 🍎 🍌 🍌 🍎 ❓'), o: ['🍎', '🍌', '🍇', '🍒'], a: 1, e: 'Tekrar eden birim “🍎🍌🍌”. Elmadan sonra muz gelir.' },
      { q: 'Sıradaki sayı kaçtır?', v: S('3 6 9 12 ❓'), o: ['14', '15', '16', '18'], a: 1, e: 'Her adımda 3 ekleniyor: 12 + 3 = 15.' },
      { q: 'Sıradaki sayı kaçtır?', v: S('20 17 14 11 ❓'), o: ['9', '8', '7', '10'], a: 1, e: 'Her adımda 3 azalıyor: 11 − 3 = 8.' },
      { q: 'Sıradaki sayı kaçtır?', v: S('1 2 4 8 16 ❓'), o: ['24', '30', '32', '20'], a: 2, e: 'Her sayı bir öncekinin 2 katı: 16 × 2 = 32.' },
      { q: 'Sıradaki sayı kaçtır?', v: S('1 3 6 10 ❓'), o: ['13', '14', '15', '16'], a: 2, e: 'Eklenen sayı her seferinde 1 artıyor: +2, +3, +4, +5. 10 + 5 = 15.' },
      { q: 'Sıradaki ok hangisidir?', v: S('⬆️ ➡️ ⬇️ ⬅️ ⬆️ ❓'), o: ['➡️', '⬅️', '⬇️', '⬆️'], a: 0, e: 'Ok saat yönünde çeyrek tur dönüyor. Yukarıdan sonra sağ gelir.' },
      { q: 'Sıradaki adımda ne olmalı?', v: R('🔵', '🔵🔵', '🔵🔵🔵', '❓'), o: ['🔵🔵🔵🔵', '🔵🔵🔵🔵🔵', '🔵🔵🔵', '🔵🔵'], a: 0, e: 'Her adımda bir daire ekleniyor: 1, 2, 3, 4.' },
      { q: 'Zor soru! Sıradaki sayı kaçtır?', v: S('2 5 11 23 ❓'), o: ['46', '47', '45', '35'], a: 1, e: 'Kural: “2 ile çarp, 1 ekle”. 23 × 2 + 1 = 47.' },
    ],
  },

  // ---------------------------------------------------------------- 2
  {
    id: 2,
    title: 'Analojiler (İlişki Kurma)',
    icon: '🔗',
    color: '#4d96ff',
    goal: 'İki şey arasındaki ilişkiyi bulup yeni bir duruma uygulamak',
    scenes: [
      {
        t: 'Analoji nedir?',
        v: A('🐶', '🦴', '🐰', '❓'),
        s: 'Analoji, iki şey arasındaki ilişkiyi bulup aynı ilişkiyi başka bir yerde kullanmaktır. Köpek kemik yer. Tavşan ne yer? Elbette havuç!',
      },
      {
        t: 'İlişkiyi cümleye dök',
        v: T('“Köpek <b>kemik yer</b>.”<br>“Tavşan <b>havuç yer</b>.”'),
        s: 'İlişkiyi bulmanın en iyi yolu onu bir cümle ile söylemektir. Köpek kemik yer. Aynı cümleyi tavşan için kurarsan cevabı bulursun: tavşan havuç yer.',
      },
      {
        t: 'Boyut değişimi',
        v: A(sz('●', 26), sz('●', 64), sz('■', 26), '❓'),
        s: 'Şekillerde de analoji vardır. Küçük daire büyük daireye dönüşmüş. O hâlde küçük kare de büyük kareye dönüşmeli. Değişen şey boyuttur.',
      },
      {
        t: 'Sayı ilişkisi',
        v: T('2 → 4 &nbsp;&nbsp; 5 → 10 &nbsp;&nbsp; 7 → ❓'),
        s: 'Sayılarda da ilişki ararız. İki dört oluyor, beş on oluyor. Yani sayı iki ile çarpılıyor. Yedi de on dört olur.',
      },
      {
        t: 'Neler değişebilir?',
        v: T('📏 Boyut &nbsp; 🎨 Renk &nbsp; 🔢 Sayı<br>🔄 Yön &nbsp; 🧩 Parça–bütün &nbsp; 🛠️ Alet–iş'),
        s: 'Bir analoji sorusunda önce neyin değiştiğine bak: boyut mu, renk mi, sayı mı, yön mü? Ya da bir parça ile bütün mü, bir alet ile yaptığı iş mi? Sonra aynı değişimi uygula.',
      },
    ],
    questions: [
      { q: 'Kuş : Yuva :: Arı : ?', o: ['Kovan', 'Bal', 'Çiçek', 'Kanat'], a: 0, e: 'Kuş yuvada yaşar, arı kovanda yaşar.' },
      { q: 'Doktor : Hastane :: Öğretmen : ?', o: ['Okul', 'Kitap', 'Öğrenci', 'Tahta'], a: 0, e: 'Doktor hastanede çalışır, öğretmen okulda çalışır.' },
      { q: 'Eldiven ele giyilir. Çorap nereye giyilir?', v: A('🧤', '✋', '🧦', '❓'), o: ['🦶', '👂', '👃', '✋'], a: 0, e: 'Eldiven ele, çorap ayağa giyilir.' },
      { q: 'Kurala göre soru işareti yerine ne gelmeli?', v: T('2 → 6 &nbsp;&nbsp; 4 → 12 &nbsp;&nbsp; 5 → ❓'), o: ['10', '15', '20', '9'], a: 1, e: 'Sayılar 3 ile çarpılıyor: 5 × 3 = 15.' },
      { q: 'Güneş : Gündüz :: Ay : ?', v: A('🌞', 'Gündüz', '🌙', '❓'), o: ['Gece', 'Yıldız', 'Sabah', 'Bulut'], a: 0, e: 'Güneş gündüzü, Ay geceyi anlatır.' },
      { q: 'Soru işareti yerine hangisi gelmeli?', v: A(sz('●', 24), sz('●', 60), sz('■', 24), '❓'), o: [sz('■', 60), sz('■', 24), sz('●', 60), sz('▲', 60)], a: 0, e: 'Küçük şekil, aynı şeklin büyüğüne dönüşüyor: büyük kare.' },
      { q: 'Civciv : Tavuk :: Buzağı : ?', o: ['İnek', 'At', 'Koyun', 'Keçi'], a: 0, e: 'Civciv tavuğun yavrusudur, buzağı ineğin yavrusudur.' },
      { q: 'Soru işareti yerine hangisi gelmeli?', v: A('⬆️', '⬇️', '➡️', '❓'), o: ['⬅️', '⬆️', '➡️', '⬇️'], a: 0, e: 'Ok ters yöne çevriliyor: sağın tersi sol.' },
      { q: 'Soru işareti yerine hangisi gelmeli?', v: A('⭐', '⭐⭐', '🔺🔺', '❓'), o: ['🔺🔺🔺🔺', '🔺🔺🔺', '🔺🔺', '⭐⭐⭐⭐'], a: 0, e: 'Şekil sayısı 2 katına çıkıyor: 2 üçgen → 4 üçgen.' },
    ],
  },

  // ---------------------------------------------------------------- 3
  {
    id: 3,
    title: 'Matris Tamamlama',
    icon: '🔳',
    color: '#6bcb77',
    goal: 'Satır ve sütunlardaki kuralı bulup tabloyu tamamlamak',
    scenes: [
      {
        t: 'Matris nedir?',
        v: G([['⭐', '⭐⭐', '⭐⭐⭐'], ['🔺', '🔺🔺', '🔺🔺🔺'], ['🟦', '🟦🟦', '?']]),
        s: 'Matris, satır ve sütunlardan oluşan bir tablodur. BİLSEM sınavlarında çok sık çıkar. Tablodaki şekiller bir kurala göre dizilir, sen de eksik olanı bulursun.',
      },
      {
        t: 'Satırlara bak',
        v: G([['⭐', '⭐⭐', '⭐⭐⭐'], ['🔺', '🔺🔺', '🔺🔺🔺'], ['🟦', '🟦🟦', '?']]),
        s: 'Önce satırlara, yani yatay sıralara bak. Her satırda şekil aynı kalıyor ama sayısı bir, iki, üç diye artıyor. Son satırda üç kare olmalı.',
      },
      {
        t: 'Her biri bir kez',
        v: G([['🔴', '🔵', '🟢'], ['🔵', '🟢', '🔴'], ['🟢', '🔴', '?']]),
        s: 'Bazı matrislerde her satırda ve her sütunda her renk yalnızca bir kez bulunur. Son satırda yeşil ve kırmızı var. Eksik olan renk mavidir.',
      },
      {
        t: 'Sayı matrisleri',
        v: G([['2', '3', '5'], ['4', '1', '5'], ['3', '4', '?']]),
        s: 'Sayı matrislerinde işlem ararız. İki artı üç beş. Dört artı bir beş. Demek ki üçüncü sayı ilk ikisinin toplamı. Üç artı dört yedi eder.',
      },
      {
        t: 'Strateji',
        v: T('➡️ Önce satırlar<br>⬇️ Sonra sütunlar<br>↘️ En son çaprazlar'),
        s: 'Matris çözerken önce satırlara bak. Kural bulamazsan sütunlara bak. O da olmazsa çaprazlara bak. Bulduğun kuralı diğer satırlarda da kontrol et.',
      },
    ],
    questions: [
      { q: 'Soru işareti yerine hangisi gelmeli?', v: G([['🔴', '🔵', '🟢'], ['🔵', '🟢', '🔴'], ['🟢', '🔴', '?']]), o: ['🔵', '🔴', '🟢', '🟡'], a: 0, e: 'Her satırda üç renk birer kez var. Son satırda eksik olan mavi.' },
      { q: 'Soru işareti yerine hangisi gelmeli?', v: G([['⭐', '⭐⭐', '⭐⭐⭐'], ['🔺', '🔺🔺', '🔺🔺🔺'], ['🟦', '🟦🟦', '?']]), o: ['🟦🟦🟦', '🔺🔺🔺', '🟦🟦', '⭐⭐⭐'], a: 0, e: 'Satırda şekil aynı, sayısı 1-2-3 artıyor: 3 kare.' },
      { q: 'Soru işareti yerine hangi sayı gelmeli?', v: G([['2', '3', '5'], ['4', '1', '5'], ['3', '4', '?']]), o: ['7', '6', '8', '5'], a: 0, e: 'Her satırda ilk iki sayının toplamı üçüncü sayıyı verir: 3 + 4 = 7.' },
      { q: 'Soru işareti yerine hangi sayı gelmeli?', v: G([['2', '3', '6'], ['4', '2', '8'], ['5', '2', '?']]), o: ['7', '10', '12', '3'], a: 1, e: 'İlk iki sayı çarpılıyor: 5 × 2 = 10.' },
      { q: 'Soru işareti yerine hangisi gelmeli?', v: G([['🐱', '🐶', '🐭'], ['🐭', '🐱', '🐶'], ['🐶', '?', '🐱']]), o: ['🐭', '🐱', '🐶', '🐰'], a: 0, e: 'Her satır ve sütunda üç hayvan birer kez var. Eksik olan fare.' },
      { q: 'Soru işareti yerine hangi ok gelmeli?', v: G([['⬆️', '➡️', '⬇️'], ['➡️', '⬇️', '⬅️'], ['⬇️', '⬅️', '?']]), o: ['⬆️', '⬇️', '➡️', '⬅️'], a: 0, e: 'Her adımda ok saat yönünde çeyrek tur dönüyor: soldan sonra yukarı.' },
      { q: 'Soru işareti yerine hangi sayı gelmeli?', v: G([['10', '20', '30'], ['15', '25', '35'], ['20', '30', '?']]), o: ['35', '40', '45', '50'], a: 1, e: 'Satırda sayılar 10’ar artıyor: 30 + 10 = 40.' },
      { q: 'Soru işareti yerine hangisi gelmeli?', v: G([['⭐', '🔵', '🔵'], ['🔵', '⭐', '🔵'], ['🔵', '🔵', '?']]), o: ['⭐', '🔵', '🔺', '🟦'], a: 0, e: 'Yıldızlar çapraz bir çizgi oluşturuyor. Köşede de yıldız olmalı.' },
    ],
  },

  // ---------------------------------------------------------------- 4
  {
    id: 4,
    title: 'Farklı Olanı Bul',
    icon: '🔍',
    color: '#c77dff',
    goal: 'Ortak özelliği bulup gruba uymayanı ayırmak (sınıflama)',
    scenes: [
      {
        t: 'Ortak özellik',
        v: S('🍎 🍌 🍇 🥕'),
        s: 'Bu derste farklı olanı bulacağız. Önce ortak özelliği ararız. Elma, muz ve üzüm meyvedir. Havuç ise bir sebzedir. Yani farklı olan havuçtur.',
      },
      {
        t: 'Hangi özelliklere bakarız?',
        v: T('🎨 Renk &nbsp; 🔷 Şekil &nbsp; 🔢 Sayı<br>🗂️ Tür (meyve, hayvan, taşıt)<br>🏠 Yaşadığı yer &nbsp; ⚙️ Kullanımı'),
        s: 'Farklı olanı bulmak için şunlara bakabilirsin: renk, şekil, sayı, türü, yaşadığı yer ya da ne işe yaradığı.',
      },
      {
        t: 'Sayılarda farklı olan',
        v: S('2 4 6 9 10'),
        s: 'Sayılarda da farklı olan aranır. İki, dört, altı ve on çift sayıdır. Dokuz ise tek sayıdır. Farklı olan dokuz.',
      },
      {
        t: 'En güçlü kural',
        v: S('🍎 🍒 🍓 🍌'),
        s: 'Bazen birden fazla kural bulabilirsin. Bunların hepsi meyve, ama elma, kiraz ve çilek kırmızıdır. Muz sarıdır. Herkesi kapsayan en güçlü kuralı seç.',
      },
    ],
    questions: [
      { q: 'Hangisi diğerlerinden farklıdır?', v: S('🍎 🍌 🍇 🥕'), o: ['🥕', '🍎', '🍌', '🍇'], a: 0, e: 'Havuç bir sebzedir, diğerleri meyvedir.' },
      { q: 'Hangisi diğerlerinden farklıdır?', v: S('🐶 🐱 🐦 🐮'), o: ['🐦', '🐶', '🐱', '🐮'], a: 0, e: 'Kuş iki ayaklıdır ve uçar; diğerleri dört ayaklıdır.' },
      { q: 'Hangi sayı diğerlerinden farklıdır?', v: S('2 4 7 8 10'), o: ['7', '2', '8', '10'], a: 0, e: '7 tek sayıdır, diğerleri çifttir.' },
      { q: 'Hangisi diğerlerinden farklıdır?', o: ['Küp', 'Kare', 'Üçgen', 'Daire'], a: 0, e: 'Küp üç boyutlu bir cisimdir; diğerleri düz şekillerdir.' },
      { q: 'Hangisi diğerlerinden farklıdır?', v: S('🚗 🚌 🚲 ✈️'), o: ['✈️', '🚗', '🚌', '🚲'], a: 0, e: 'Uçak havada gider, diğerleri karada gider.' },
      { q: 'Hangi sayı diğerlerinden farklıdır?', v: S('3 6 9 13 12'), o: ['13', '9', '6', '12'], a: 0, e: '13, 3’ün katı değildir; diğerleri 3’ün katıdır.' },
      { q: 'Hangisi diğerlerinden farklıdır?', o: ['Muz', 'Elma', 'Kiraz', 'Çilek'], a: 0, e: 'Elma, kiraz ve çilek kırmızıdır; muz sarıdır.' },
      { q: 'Hangi sayı diğerlerinden farklıdır?', v: S('11 22 33 45 55'), o: ['45', '22', '33', '55'], a: 0, e: 'Diğerlerinin iki basamağı da aynı rakam; 45’te değil.' },
      { q: 'Hangisi diğerlerinden farklıdır?', v: S('🌳 🌷 🌵 🪨'), o: ['🪨', '🌳', '🌷', '🌵'], a: 0, e: 'Ağaç, çiçek ve kaktüs canlıdır; taş cansızdır.' },
    ],
  },

  // ---------------------------------------------------------------- 5
  {
    id: 5,
    title: 'Döndürme ve Ayna',
    icon: '🔄',
    color: '#ffb703',
    goal: 'Şekilleri zihinde döndürmek ve ayna görüntüsünü bulmak',
    scenes: [
      {
        t: 'Döndürme',
        v: R(gl('F'), gl('F', ROT(90)), gl('F', ROT(180)), gl('F', ROT(270))),
        s: 'Bu derste şekilleri zihnimizde döndüreceğiz. F harfi saat yönünde çeyrek tur, yarım tur ve üç çeyrek tur dönüyor. Şekil döner ama yine aynı şekildir.',
      },
      {
        t: 'Çeyrek tur, yarım tur',
        v: R('🕛', '➡️', '🕒', '➡️', '🕕'),
        s: 'Saatin akrebini düşün. On ikiden üçe gitmek çeyrek turdur. On ikiden altıya gitmek yarım turdur. Yarım turda yukarı bakan şey aşağı bakar.',
      },
      {
        t: 'Ayna görüntüsü',
        v: R(gl('F'), '🪞', gl('F', MIR)),
        s: 'Ayna görüntüsünde sağ ile sol yer değiştirir. Yanına ayna koyduğumuz F harfi ters döner. Aynada sağ elini kaldırırsan, görüntün sol elini kaldırıyor gibi görünür.',
      },
      {
        t: 'Dikkat: Ayna ≠ Döndürme',
        v: R(gl('R'), gl('R', ROT(180)), gl('R', MIR)),
        s: 'Çok önemli bir ipucu: Bir şekli ne kadar döndürürsen döndür, ayna görüntüsünü elde edemezsin. Sorularda ayna görüntüsü, döndürülmüş şekillerin arasına tuzak olarak konur.',
      },
      {
        t: 'İşareti takip et',
        v: T('👉 Şeklin bir ucunu ya da çıkıntısını seç<br>🔄 Döndükçe nereye gittiğini izle'),
        s: 'Döndürme sorularında şeklin belirgin bir parçasını seç ve döndükçe nereye gittiğini takip et. Bu yöntem seni hatadan korur.',
      },
    ],
    questions: [
      { q: 'Yukarı bakan ok saat yönünde çeyrek tur dönerse nereye bakar?', v: S('⬆️'), o: ['➡️', '⬅️', '⬇️', '⬆️'], a: 0, e: 'Saat yönünde çeyrek tur: yukarı → sağ.' },
      { q: 'Yukarı bakan ok yarım tur dönerse nereye bakar?', v: S('⬆️'), o: ['⬇️', '➡️', '⬅️', '⬆️'], a: 0, e: 'Yarım tur dönen şey tam ters yöne bakar: aşağı.' },
      { q: 'F harfi saat yönünde çeyrek tur döndürülürse hangisi olur?', v: R(gl('F')), o: [gl('F', ROT(90)), gl('F', ROT(-90)), gl('F', MIR), gl('F', ROT(180))], a: 0, e: 'F’nin dikey çizgisi yatar, kolları aşağı doğru bakar.' },
      { q: 'Hangisi F harfinin döndürülmüş hâli DEĞİLDİR?', v: R(gl('F')), o: [gl('F', MIR), gl('F', ROT(90)), gl('F', ROT(180)), gl('F', ROT(270))], a: 0, e: 'Aynalanmış F, döndürülerek elde edilemez.' },
      { q: 'Ayna karşısında sağ elini kaldırırsan, görüntün hangi elini kaldırıyor gibi görünür?', o: ['Sol', 'Sağ', 'İkisini', 'Hiçbirini'], a: 0, e: 'Aynada sağ ve sol yer değiştirir.' },
      { q: 'Yanına ayna konan R harfinin görüntüsü hangisidir?', v: R(gl('R'), '🪞'), o: [gl('R', MIR), gl('R', ROT(180)), gl('R'), gl('R', 'scaleY(-1)')], a: 0, e: 'Yandaki aynada sağ–sol ters döner, yukarı–aşağı değişmez.' },
      { q: 'Saatte 3’ü gösteren akrep saat yönünde yarım tur dönerse hangi sayıyı gösterir?', v: S('🕒'), o: ['9', '6', '12', '3'], a: 0, e: 'Yarım tur 6 saat demektir: 3 + 6 = 9.' },
      { q: 'Sola bakan ok saat yönünün TERSİNE çeyrek tur dönerse nereye bakar?', v: S('⬅️'), o: ['⬇️', '⬆️', '➡️', '⬅️'], a: 0, e: 'Saat yönünün tersine: sol → aşağı.' },
      { q: 'L harfi yarım tur döndürülürse hangisi olur?', v: R(gl('L')), o: [gl('L', ROT(180)), gl('L', MIR), gl('L', 'scaleY(-1)'), gl('L', ROT(90))], a: 0, e: 'Yarım turda hem yukarı-aşağı hem sağ-sol değişir.' },
    ],
  },

  // ---------------------------------------------------------------- 6
  {
    id: 6,
    title: 'Kağıt Katlama ve Küpler',
    icon: '🧊',
    color: '#00b4d8',
    goal: 'Katlama-delme mantığını ve küp/zar özelliklerini kavramak',
    scenes: [
      {
        t: 'Katlama ve simetri',
        v: R('📄', '➡️', '📃', '➡️', '✂️'),
        s: 'Bir kağıdı ortadan katladığında iki yarısı üst üste gelir. Katlanmış kağıda yapılan her şey, açtığında katlama çizgisinin iki yanında simetrik olarak görünür.',
      },
      {
        t: 'Delik sayısı',
        v: T('1 kat ➜ 1 delik = <b>2</b> delik<br>2 kat ➜ 1 delik = <b>4</b> delik'),
        s: 'Kağıdı bir kez katlayıp bir delik açarsan, açtığında iki delik görürsün. İki kez katlarsan kağıt dört kat olur, bir delik dört delik olur. Her katlama delik sayısını iki katına çıkarır.',
      },
      {
        t: 'Küpü tanıyalım',
        v: T('🧊 6 yüz &nbsp; • &nbsp; 8 köşe &nbsp; • &nbsp; 12 ayrıt'),
        s: 'Küpün altı yüzü, sekiz köşesi ve on iki ayrıtı vardır. Ayrıt, iki yüzün birleştiği kenar çizgisidir.',
      },
      {
        t: 'Küp açınımı',
        v: NET(['1', '2', '3', '4', '5', '6']),
        s: 'Bir küpü açıp düz bir kağıt gibi serersek açınım elde ederiz. Açınımda altı kare vardır. Katlandığında yan yana olmayan, arada bir kare olan yüzler karşılıklı gelir.',
      },
      {
        t: 'Zar kuralı',
        v: T('🎲 1 ↔ 6 &nbsp;&nbsp; 2 ↔ 5 &nbsp;&nbsp; 3 ↔ 4<br>Karşılıklı yüzlerin toplamı = <b>7</b>'),
        s: 'Oyun zarında karşılıklı yüzlerin toplamı her zaman yedidir. Birin karşısında altı, ikinin karşısında beş, üçün karşısında dört vardır.',
      },
    ],
    questions: [
      { q: 'Bir kağıt ortadan bir kez katlanıp üzerine 1 delik açılıyor. Kağıt açılınca kaç delik olur?', v: R('📄', '➡️', '1 kat', '➡️', '⚫'), o: ['2', '1', '3', '4'], a: 0, e: 'Kağıt 2 kat olduğu için delik her iki katta da açılır: 2 delik.' },
      { q: 'Kağıt iki kez katlanıp (4 kat) üzerine 1 delik açılıyor. Açılınca kaç delik olur?', o: ['4', '2', '6', '8'], a: 0, e: '4 kat kağıdın hepsi delinir: 4 delik.' },
      { q: 'Kağıt iki kez katlanıp (4 kat) üzerine 2 delik açılıyor. Açılınca kaç delik olur?', o: ['8', '4', '6', '2'], a: 0, e: 'Her delik 4 kat kağıttan geçer: 2 × 4 = 8.' },
      { q: 'Bir küpün kaç yüzü vardır?', v: S('🧊'), o: ['6', '4', '8', '12'], a: 0, e: 'Küpün 6 kare yüzü vardır.' },
      { q: 'Bir küpün kaç köşesi vardır?', v: S('🧊'), o: ['8', '6', '4', '12'], a: 0, e: 'Küpün üstte 4, altta 4 olmak üzere 8 köşesi vardır.' },
      { q: 'Bir küpün kaç ayrıtı (kenarı) vardır?', v: S('🧊'), o: ['12', '8', '6', '10'], a: 0, e: 'Üstte 4, altta 4, dikey 4 olmak üzere 12 ayrıt.' },
      { q: 'Bir zarda 2’nin karşısındaki yüzde kaç vardır?', v: S('🎲'), o: ['5', '4', '6', '3'], a: 0, e: 'Karşılıklı yüzlerin toplamı 7’dir: 7 − 2 = 5.' },
      { q: 'Kare bir kağıt köşegeninden (bir köşeden karşı köşeye) katlanırsa hangi şekil oluşur?', v: S('🟨'), o: ['Üçgen', 'Dikdörtgen', 'Daire', 'Kare'], a: 0, e: 'Köşeden köşeye katlanan kare, üçgen oluşturur.' },
      { q: 'Bu açınım katlanıp küp yapılırsa 1’in karşısına hangi yüz gelir?', v: NET(['1', '2', '3', '4', '5', '6']), o: ['6', '3', '2', '5'], a: 0, e: 'Dikey sütunda 1 – 3 – 6 var. 1 ile 6 arasında bir kare olduğu için katlanınca karşılıklı gelirler.' },
    ],
  },

  // ---------------------------------------------------------------- 7
  {
    id: 7,
    title: 'Sayısal Akıl Yürütme',
    icon: '🧮',
    color: '#f15bb5',
    goal: 'Problem okuma, şekilli denklemler ve terazi dengesi',
    scenes: [
      {
        t: 'Problemi anla',
        v: T('📖 Oku &nbsp; ➜ &nbsp; ✍️ Verilenler &nbsp; ➜ &nbsp; ❓ İstenen'),
        s: 'Bir problemi çözerken önce dikkatlice oku. Sonra bize neler verildiğini, ardından bizden ne istendiğini bul. Gerekirse küçük bir şekil çiz.',
      },
      {
        t: 'Şekilli işlemler',
        v: T('🍎 + 🍎 = 10<br>🍎 = 5'),
        s: 'Bazen sayıların yerine şekiller kullanılır. Elma artı elma on ediyorsa, bir elma beştir. Şekil bir kutu gibidir, içinde bir sayı saklanır.',
      },
      {
        t: 'Terazi dengesi',
        v: T('⚖️ 🍉 = 🍎🍎🍎<br>🍎 = 🍓🍓'),
        s: 'Terazi dengedeyse iki taraf eşittir. Bir karpuz üç elmaya, bir elma da iki çileğe eşitse, bir karpuz altı çileğe eşittir. Çünkü üç kere iki altı eder.',
      },
      {
        t: 'Adım adım',
        v: T('12 bilye ➜ yarısı = 6 ➜ 6 + 3 = 9'),
        s: 'Birden fazla adımı olan problemlerde her adımı sırayla yap. On iki bilyenin yarısını verirsen altı kalır. Üç tane daha bulursan dokuz olur.',
      },
      {
        t: 'Kontrol et',
        v: T('✅ Cevabını soruya yerleştir<br>✅ Mantıklı mı?'),
        s: 'Son adım en önemlisidir. Bulduğun cevabı soruya yerleştir ve doğru olup olmadığını kontrol et. Cevap mantıklı mı, diye kendine sor.',
      },
    ],
    questions: [
      { q: '🍎 + 🍎 = 10 ise 🍎 + 3 kaçtır?', o: ['8', '13', '5', '10'], a: 0, e: '🍎 = 5, o hâlde 5 + 3 = 8.' },
      { q: 'Terazide 1 🍉 = 3 🍎 ve 1 🍎 = 2 🍓 ise 1 🍉 kaç 🍓 eder?', o: ['6', '5', '3', '9'], a: 0, e: '3 elma × 2 çilek = 6 çilek.' },
      { q: 'Ali’nin 12 bilyesi var. Yarısını kardeşine verdi, sonra 3 bilye daha buldu. Şimdi kaç bilyesi var?', o: ['9', '6', '15', '3'], a: 0, e: '12’nin yarısı 6; 6 + 3 = 9.' },
      { q: 'Bir sınıfta 5 sıra var ve her sırada 3 öğrenci oturuyor. Sınıfta kaç öğrenci var?', o: ['15', '8', '12', '18'], a: 0, e: '5 × 3 = 15.' },
      { q: '⭐ + ⭐ + ⭐ = 15 ve ⭐ + 🔵 = 9 ise 🔵 kaçtır?', o: ['4', '5', '6', '3'], a: 0, e: '⭐ = 5, o hâlde 🔵 = 9 − 5 = 4.' },
      { q: 'Ayşe 8 yaşında, ablası ondan 5 yaş büyük. 3 yıl sonra ablası kaç yaşında olur?', o: ['16', '13', '11', '15'], a: 0, e: 'Abla şimdi 13 yaşında; 3 yıl sonra 16.' },
      { q: 'Bir çiftlikte 3 tavuk ve 2 inek var. Hepsinin toplam kaç ayağı vardır?', o: ['14', '10', '20', '12'], a: 0, e: 'Tavuklar 3 × 2 = 6, inekler 2 × 4 = 8 ayak; 6 + 8 = 14.' },
      { q: 'Hangi sayının 3 katının 4 fazlası 19’dur?', o: ['5', '6', '4', '7'], a: 0, e: '19 − 4 = 15, 15 ÷ 3 = 5.' },
      { q: 'Kutuda kırmızı ve mavi toplam 10 top var. Kırmızılar mavilerden 4 fazla. Kaç kırmızı top var?', o: ['7', '6', '4', '3'], a: 0, e: '7 kırmızı + 3 mavi = 10 ve 7 − 3 = 4. ✔️' },
    ],
  },

  // ---------------------------------------------------------------- 8
  {
    id: 8,
    title: 'Sözel Akıl Yürütme',
    icon: '💬',
    color: '#ef476f',
    goal: 'Kelime ilişkileri, eş-zıt anlam ve sıralama',
    scenes: [
      {
        t: 'Kelimeler arası ilişki',
        v: T('Eş anlam • Zıt anlam<br>Parça–bütün • Alet–iş'),
        s: 'Kelimeler de birbirleriyle ilişkilidir. Bazıları aynı anlama gelir, bazıları zıt anlama. Bazıları bir bütünün parçasıdır, bazıları da bir işi yapan alettir.',
      },
      {
        t: 'Eş ve zıt anlam',
        v: T('büyük = iri &nbsp;&nbsp; sıcak ≠ soğuk'),
        s: 'Büyük ile iri eş anlamlıdır, yani aynı anlama gelir. Sıcak ile soğuk ise zıt anlamlıdır, yani anlamları birbirinin tersidir.',
      },
      {
        t: 'Parça–bütün, alet–iş',
        v: T('tekerlek → araba<br>makas → kesmek'),
        s: 'Tekerlek arabanın bir parçasıdır. Makas ise kesmek için kullanılan bir alettir. Analoji sorularında bu ilişkiler çok sık çıkar.',
      },
      {
        t: 'Sıralama soruları',
        v: T('Can > Efe > Mert<br>📏 En uzun: Can • En kısa: Mert'),
        s: 'Sıralama sorularında bilgileri bir çizgi üzerine yerleştir. Can Efe’den uzun, Efe de Mert’ten uzunsa, en uzun Can, en kısa Mert’tir.',
      },
      {
        t: 'İpucu',
        v: T('🗣️ Kelimeyi bir cümlede kullan!'),
        s: 'Bir kelimenin anlamından emin değilsen onu bir cümle içinde kullanmayı dene. Cümle anlamı ortaya çıkarır.',
      },
    ],
    questions: [
      { q: '“Cesur” kelimesinin eş anlamlısı hangisidir?', o: ['Yürekli', 'Korkak', 'Hızlı', 'Akıllı'], a: 0, e: 'Cesur ve yürekli aynı anlama gelir.' },
      { q: '“Uzun” kelimesinin zıt anlamlısı hangisidir?', o: ['Kısa', 'Büyük', 'İnce', 'Yüksek'], a: 0, e: 'Uzunun zıttı kısadır.' },
      { q: 'Makas : Kesmek :: Kalem : ?', o: ['Yazmak', 'Silgi', 'Defter', 'Okumak'], a: 0, e: 'Makas kesmek için, kalem yazmak için kullanılır.' },
      { q: 'Sayfa : Kitap :: Yaprak : ?', o: ['Ağaç', 'Yeşil', 'Kök', 'Sonbahar'], a: 0, e: 'Sayfa kitabın, yaprak ağacın bir parçasıdır.' },
      { q: 'Hangisi diğerleriyle aynı grupta değildir?', o: ['Ocak', 'Pazartesi', 'Cuma', 'Pazar'], a: 0, e: 'Ocak bir aydır; diğerleri haftanın günleridir.' },
      { q: '“KALEM” kelimesinin harfleri (her biri bir kez) kullanılarak hangisi yazılamaz?', o: ['KİLO', 'ELMA', 'ALEM', 'KEL'], a: 0, e: 'KİLO’daki İ ve O harfleri KALEM’de yoktur.' },
      { q: 'Can, Efe’den uzundur. Efe, Mert’ten uzundur. En kısa kimdir?', o: ['Mert', 'Efe', 'Can', 'Bilinemez'], a: 0, e: 'Sıralama: Can > Efe > Mert. En kısa Mert.' },
      { q: 'Sabah : Akşam :: Yaz : ?', o: ['Kış', 'Bahar', 'Güneş', 'Tatil'], a: 0, e: 'Sabah ile akşam zıttır; yazın zıttı kıştır.' },
      { q: 'Hangisi bir meslek değildir?', o: ['Mutfak', 'Aşçı', 'Pilot', 'Terzi'], a: 0, e: 'Mutfak bir yerdir, meslek değildir.' },
    ],
  },

  // ---------------------------------------------------------------- 9
  {
    id: 9,
    title: 'Dikkat ve Görsel Hafıza',
    icon: '👁️',
    color: '#2ec4b6',
    goal: 'Ayrıntıyı fark etmek, doğru saymak ve görsel bilgiyi akılda tutmak',
    scenes: [
      {
        t: 'Dikkat nedir?',
        v: S('🐞 🌸 🐞 🍀 🐞'),
        s: 'Dikkat, bir şeye odaklanıp ayrıntıları fark etmektir. BİLSEM sınavında dikkat soruları vardır: say, bul, eşleştir. Acele etmeden, sakin bakmak en büyük gücündür.',
      },
      {
        t: 'Doğru sayma',
        v: T('👉 Soldan sağa, satır satır<br>✔️ Saydığını parmağınla işaretle'),
        s: 'Bir şeyleri sayarken soldan sağa, satır satır git. Saydığını parmağınla işaretle ki aynı şeyi iki kez saymayasın.',
      },
      {
        t: 'Gruplayarak hatırla',
        v: T('7 3 9 2 ➜ <b>73 – 92</b>'),
        s: 'Hafızanı güçlendirmenin bir yolu gruplamaktır. Yedi, üç, dokuz, iki yerine yetmiş üç ve doksan iki diye hatırla. İki parça, dört parçadan daha kolay akılda kalır.',
      },
      {
        t: 'Hikâye kur',
        v: S('🍎 🚗 ⭐ 🐶'),
        s: 'Resimleri hatırlamak için küçük bir hikâye kur: Elma arabaya bindi, yıldıza gitti, orada bir köpek gördü. Hikâyeler akılda kalır.',
      },
      {
        t: 'Hazır mısın?',
        v: T('⏱️ Bazı sorularda resimler birkaç saniye görünüp kaybolacak!'),
        s: 'Bu dersin bazı sorularında resimler birkaç saniye görünüp kaybolacak. Dikkatle bak ve aklında tut. Başarılar!',
      },
    ],
    questions: [
      { q: 'Kaç tane uğur böceği 🐞 var?', v: S('🐞 🌸 🐞 🍀 🐞 🌸 🍀 🐞 🌸 🐞'), o: ['5', '4', '6', '3'], a: 0, e: '1., 3., 5., 8. ve 10. sırada: toplam 5 uğur böceği.' },
      { q: 'Hangisi gösterilen resimler arasında YOKTU?', memo: { v: S('🍎 🚗 ⭐ 🐶'), sec: 5 }, o: ['🐱', '🍎', '🚗', '⭐'], a: 0, e: 'Gösterilenler: 🍎 🚗 ⭐ 🐶. Kedi yoktu.' },
      { q: 'Gösterilen sayı dizisi hangisiydi?', memo: { v: S('4 7 2 9'), sec: 5 }, o: ['4729', '4792', '7429', '4279'], a: 0, e: 'Dizi: 4 – 7 – 2 – 9. Gruplayarak: 47 – 29.' },
      { q: 'Aşağıda kaç tane 6 rakamı var?', v: S('3 6 8 6 9 1 6 5 9 6'), o: ['4', '3', '5', '6'], a: 0, e: '2., 4., 7. ve 10. sırada 6 var. 9’lar 6 değildir!' },
      { q: 'Üçüncü sıradaki renk hangisiydi?', memo: { v: S('🔴 🔵 🟢 🟡'), sec: 4 }, o: ['🟢', '🔵', '🟡', '🔴'], a: 0, e: 'Sıra: 🔴 🔵 🟢 🟡. Üçüncü yeşil.' },
      { q: 'Hangi grup diğerlerinden farklıdır?', v: T('1) bdbd &nbsp; 2) bdbd<br>3) bdpd &nbsp; 4) bdbd'), o: ['1. grup', '2. grup', '3. grup', '4. grup'], a: 2, fixed: true, e: '3. grupta “b” yerine “p” var.' },
      { q: 'Kedi kaçıncı sıradaydı?', memo: { v: S('🐶 🐱 🐭 🐹 🐰'), sec: 6 }, o: ['1.', '2.', '3.', '4.'], a: 1, fixed: true, e: 'Sıra: 🐶 🐱 🐭 🐹 🐰. Kedi 2. sıradaydı.' },
      { q: 'Yukarı bakan kaç üçgen 🔺 var?', v: S('🔺 🔻 🔺 🔺 🔻 🔺 🔻 🔺'), o: ['5', '8', '3', '4'], a: 0, e: '🔺 olanlar: 1., 3., 4., 6. ve 8. sıra = 5 tane.' },
    ],
  },

  // ---------------------------------------------------------------- 10
  {
    id: 10,
    title: 'Mantık ve Sınav Taktikleri',
    icon: '🧠',
    color: '#8338ec',
    goal: 'Şifre çözme, eleme, mantıksal çıkarım ve sınav stratejileri',
    scenes: [
      {
        t: 'Kesin sonuç çıkar',
        v: T('Bütün kediler hayvandır.<br>Pamuk bir kedidir.<br>➜ <b>Pamuk bir hayvandır.</b>'),
        s: 'Mantık, verilen bilgilerden kesin bir sonuç çıkarmaktır. Bütün kediler hayvandır ve Pamuk bir kedidir. O hâlde Pamuk kesinlikle bir hayvandır.',
      },
      {
        t: 'Eleme yöntemi',
        v: R('🟥❌', '🟦❌', '🟩✅'),
        s: 'Doğru cevabı bulamadığında yanlış olanları ele. Top kırmızı kutuda değil, mavi kutuda da değilse, kesinlikle yeşil kutudadır.',
      },
      {
        t: 'Şifre çözme',
        v: T('K E D İ<br>1 2 3 4<br>D İ K ➜ <b>3 4 1</b>'),
        s: 'Şifre sorularında her harfin ya da şeklin bir sayıyla eşleştiğini düşün. Kedi bir iki üç dört ise, D üç, İ dört, K bir olur. Dik kelimesi üç yüz kırk bir olur.',
      },
      {
        t: 'Günler ve sıralar',
        v: T('Pzt → Salı → Çar → Per → Cuma → Cmt → Paz'),
        s: 'Gün sorularında haftanın günlerini sırayla yaz ve parmağınla say. Salıdan üç gün sonra cuma gelir.',
      },
      {
        t: 'Sınav günü taktikleri',
        v: T('😴 İyi uyu &nbsp; 🥣 Kahvaltı yap<br>👀 Soruyu iki kez oku<br>⏭️ Takılırsan sonraki soruya geç<br>😌 Sakin ol, sen yapabilirsin!'),
        s: 'Sınavdan önceki gece iyi uyu ve sabah kahvaltını yap. Her soruyu dikkatle, gerekirse iki kez oku. Bir soruda takılırsan üzülme, sonrakine geç. Sakin ol, sen yapabilirsin!',
      },
    ],
    questions: [
      { q: 'Bir şifrede KEDİ = 1234 ise DİK = ?', o: ['341', '431', '314', '143'], a: 0, e: 'K=1, E=2, D=3, İ=4. DİK = 3-4-1.' },
      { q: 'Bütün kediler hayvandır. Pamuk bir kedidir. Buna göre hangisi kesinlikle doğrudur?', o: ['Pamuk bir hayvandır.', 'Bütün hayvanlar kedidir.', 'Pamuk bir köpektir.', 'Pamuk beyazdır.'], a: 0, e: 'Pamuk kedi, kediler de hayvan; o hâlde Pamuk bir hayvandır.' },
      { q: 'Sırada Ece, Ali’nin önünde; Ali de Zeynep’in önünde duruyor. En arkada kim var?', o: ['Zeynep', 'Ali', 'Ece', 'Bilinemez'], a: 0, e: 'Sıra: Ece – Ali – Zeynep. En arkada Zeynep.' },
      { q: 'Kırmızı, mavi ve yeşil kutudan yalnızca birinde top var. Top kırmızı kutuda da mavi kutuda da yok. Top nerededir?', v: S('🟥 🟦 🟩'), o: ['Yeşil kutuda', 'Kırmızı kutuda', 'Mavi kutuda', 'Hiçbirinde'], a: 0, e: 'Diğer ikisi elendi; geriye yeşil kutu kalıyor.' },
      { q: 'Bugün salı ise 3 gün sonra hangi gün olur?', o: ['Cuma', 'Perşembe', 'Cumartesi', 'Çarşamba'], a: 0, e: 'Salı → Çarşamba (1) → Perşembe (2) → Cuma (3).' },
      { q: 'Yarın cumartesi ise dün hangi gündü?', o: ['Perşembe', 'Cuma', 'Çarşamba', 'Pazar'], a: 0, e: 'Yarın cumartesi ise bugün cuma, dün perşembe.' },
      { q: '🔺 = 1, 🔵 = 2, ⭐ = 3 ise ⭐🔵 + 🔺🔺 kaçtır?', o: ['43', '44', '33', '42'], a: 0, e: '⭐🔵 = 32 ve 🔺🔺 = 11. 32 + 11 = 43.' },
      { q: '4 arkadaş birbirleriyle birer kez tokalaşıyor. Toplam kaç tokalaşma olur?', o: ['6', '4', '8', '12'], a: 0, e: 'A-B, A-C, A-D, B-C, B-D, C-D = 6 tokalaşma.' },
      { q: 'Bir ipi 4 parçaya ayırmak için en az kaç kez kesmek gerekir?', v: S('🧵 ✂️'), o: ['3', '4', '5', '2'], a: 0, e: 'Her kesim parça sayısını 1 artırır: 3 kesim = 4 parça.' },
    ],
  },
];
