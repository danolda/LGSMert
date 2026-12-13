/* Adım Adım Anlatım · Türkçe · Yazım Kuralları (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-yazim'] = {
  title: 'Yazım Kuralları',
  yazimOk: ['Hala', 'hala'],
  desc: 'Büyük harfler (yer, unvan, akrabalık, ay-gün, gök cisimleri), kesme işareti, de/da–ki–mi, sayılar ve kısaltmalar, bitişik ve ayrı yazılan birleşik sözcükler.',
  ozet: [
    'Mahalle, cadde, sokak, dağ, göl, nehir özel adla birlikte <b>büyük</b>; il, ilçe, köy, semt sözcükleri <b>küçük</b>: Atatürk Bulvarı, Ağrı Dağı · Samsun ili, Çatalçam köyü. Yöresel türler küçük: Van kedisi, Amasya elması.',
    'Yön adı özel addan önce büyük (Doğu Anadolu), sonra küçük (Anadolu’nun doğusu); bölge adı: Orta Doğu. Kurum, bayram, kanun adlarının her sözcüğü büyük; özel ada dâhil olmayan söz küçük: Milliyet gazetesi, Türk medeniyeti.',
    'Unvan ve saygı sözleri büyük: Ayşe Hanım, Doktor Ali Bey. Akrabalık sözleri küçük: Ayşe teyze, Kemal dayı (lakap olmuşsa büyük: Baba Gündüz).',
    'Belirli tarih bildiren ay ve gün büyük: 29 Ekim 1923 Pazartesi. Tarih bildirmiyorsa küçük: eylülün ikinci pazartesi. Dünya, Güneş, Ay gök cismi anlamında büyük.',
    'Kurum adlarına ve yapım eki, çoğul ekinden sonraki eklere <b>kesme konmaz</b>: Türk Dil Kurumuna, Türkçenin, Samsunluların.',
    '<b>de/da</b> bağlaçsa ayrı (çıkarınca cümle bozulmaz, te/ta olmaz), ekse bitişik. <b>ki</b> bağlaçsa ayrı, ekse (evdeki, seninki) ve belki, çünkü, sanki gibi kalıplaşmışlarda bitişik. <b>mi</b> her zaman ayrı.',
    'Sayılar ayrı yazılır (iki yüz elli). Üleştirme sayısı yazıyla: ikişer. Sıra sayısı: 2’nci, 6’ncı, 5’inci ya da 5. Saat: 13.00’te.',
    'Kısaltmalara ek son harfin okunuşuna göre: TDK’ye (ke), MEB’de, NATO’dan. Ölçü kısaltmalarında açılıma göre: kg’dan.',
    'Ses olayı varsa bitişik (kaybolmak, hissetmek), yoksa ayrı (fark etmek). Anlam kayması varsa bitişik (aslanağzı), yoksa ayrı (deve kuşu). Birkaç, birçok, biraz, hiçbir bitişik; her şey, bir şey, hiçbir şey, her gün ayrı.'
  ],
  scenes: [
    { t: 'Yazım soruları nasıl gelir?',
      steps: [
        { s: 'Merhaba! Yazım kuralları LGS’de neredeyse her yıl bir soruyla karşına çıkıyor. Kalıp da hep aynı.', v: 'Merhaba! Yazım kuralları LGS’de neredeyse her yıl bir soruyla karşına çıkıyor. Kalıp da hep aynı.',
          h: '<div class="an-rule">Numaralı 3–4 cümle ya da sözcük → “Hangisinde yazım yanlışı <b class="y0">yoktur</b>?”</div>' },
        { s: 'Numaralı birkaç cümle verilir ve yazım yanlışı olmayanı sorulur. Yani her cümleyi tek tek, kural kural denetlemen gerekir.', mk: '.y0' },
        { s: 'En çok sorulan alan büyük harfler, ardından de, da, ki ve mi geliyor. Biz de bu sırayla gidelim.',
          h: '<div class="an-grid"><div><b>Büyük harf</b>8 sorunun 6’sı</div><div><b>de/da, ki, mi</b>5 soruda</div><div><b>Sayı, bitişik</b>daha seyrek</div></div>' }
      ] },

    { t: 'Yer adları',
      base: '<table class="an-tbl"><tr><th>Büyük harf</th><th>Küçük harf</th></tr>' +
        '<tr class="rv b1"><td>Cumhuriyet <b>M</b>ahallesi · Atatürk <b>B</b>ulvarı · İstiklal <b>C</b>addesi</td><td class="b1k">Samsun <b>i</b>li · Atakum <b>i</b>lçesi · Çatalçam <b>k</b>öyü</td></tr>' +
        '<tr class="rv b2"><td>Ağrı <b>D</b>ağı · Van <b>G</b>ölü · Zigana <b>G</b>eçidi</td><td>Van <b>k</b>edisi · Amasya <b>e</b>lması · Antep <b>f</b>ıstığı</td></tr></table>',
      steps: [
        { s: 'Önce yer adları. Mahalle, meydan, bulvar, cadde ve sokak sözcükleri büyük harfle başlar.', on: '.b1' },
        { s: 'Ama il, ilçe, belde, köy ve semt sözcükleri özel ada dâhil değilse küçük yazılır: Samsun ili, Çatalçam köyü.', v: 'Ama il, ilçe, belde, köy ve semt sözcükleri özel ada dâhil değilse küçük yazılır: Samsun ili, Çatalçam köyü.', mk: '.b1k' },
        { s: 'Dağ, göl, nehir, geçit, ova gibi coğrafi adlar özel addan sonra gelince büyük başlar: Ağrı Dağı, Van Gölü.', on: '.b2' },
        { s: 'Burada çok dikkat et: “Van Gölü” büyük, ama “Van kedisi” küçük! Yöre adıyla kurulan hayvan, yiyecek ve bitki türleri küçük yazılır.',
          v: 'Burada çok dikkat et: Van Gölü büyük, ama Van kedisi küçük! Yöre adıyla kurulan hayvan, yiyecek ve bitki türleri küçük yazılır.',
          h: '<div class="an-trap">Van <b>G</b>ölü ✓ · Van <b>k</b>edisi ✓ · Van <span class="an-bad-t">K</span>edisi ✗</div>' }
      ] },

    { t: 'Büyük mü, küçük mü?',
      steps: [{ s: 'Koyu sözcük büyük harfle mi başlamalı, küçük harfle mi? Her birini doğru kutuya koy.' }],
      ia: { tip: 'grup', q: '<p>Koyu sözcüğün <b>ilk harfi</b> nasıl yazılmalı?</p>',
        gruplar: ['Büyük harfle', 'Küçük harfle'],
        ogeler: [{ m: 'Erciyes <b>dağı</b>', g: 0 }, { m: 'Atakum <b>ilçesi</b>', g: 1 }, { m: 'Amasya <b>elması</b>', g: 1 }, { m: 'Van <b>gölü</b>', g: 0 },
          { m: 'Rize <b>ili</b>', g: 1 }, { m: 'Atatürk <b>bulvarı</b>', g: 0 }, { m: 'Malatya <b>kayısısı</b>', g: 1 }, { m: 'Bafra <b>ovası</b>', g: 0 }],
        hint: 'Dağ, göl, ova, bulvar özel adın parçasıdır. İl, ilçe ve yöre adıyla anılan yiyecek, hayvan türleri ise öyle değildir.',
        why: 'Erciyes Dağı, Van Gölü, Atatürk Bulvarı, Bafra Ovası: büyük. Atakum ilçesi, Rize ili, Amasya elması, Malatya kayısısı: küçük.',
        whyV: 'Erciyes Dağı, Van Gölü, Atatürk Bulvarı ve Bafra Ovası büyük harfle yazılır. Atakum ilçesi, Rize ili, Amasya elması ve Malatya kayısısı ise küçük harfle.' } },
    { t: 'Yön ve bölge adları',
      base: '<svg class="an-svg" viewBox="0 0 340 222" role="img" aria-label="Yön adı özel addan önce gelirse büyük: Doğu Anadolu; sonra gelirse küçük: Anadolu’nun doğusu; bölge adı Orta Doğu büyük; tür adı Asya ülkeleri küçük">' +
        '<circle cx="62" cy="104" r="46" class="box rv y1"/>' +
        '<path class="st dr y1" d="M62 98 L62 66"/><path class="st dr y1" d="M62 110 L62 142"/><path class="st dr y1" d="M68 104 L98 104"/><path class="st dr y1" d="M56 104 L26 104"/>' +
        '<text x="62" y="50" font-size="12" text-anchor="middle" class="mut rv y1">kuzey</text><text x="62" y="166" font-size="12" text-anchor="middle" class="mut rv y1">güney</text>' +
        '<text x="36" y="97" font-size="11" text-anchor="middle" class="mut rv y1">batı</text><text x="88" y="97" font-size="11" text-anchor="middle" class="mut rv y1">doğu</text>' +
        '<text x="128" y="34" font-size="14" font-weight="700" class="rv y2"><tspan class="acc">D</tspan>oğu Anadolu ✓</text>' +
        '<text x="128" y="50" font-size="11" class="mut rv y2">yön özel addan önce → büyük</text>' +
        '<text x="128" y="86" font-size="14" font-weight="700" class="rv y3">Anadolu’nun <tspan class="acc">d</tspan>oğusu ✓</text>' +
        '<text x="128" y="102" font-size="11" class="mut rv y3">yön özel addan sonra → küçük</text>' +
        '<text x="128" y="138" font-size="14" font-weight="700" class="rv y4"><tspan class="acc">O</tspan>rta <tspan class="acc">D</tspan>oğu ✓</text>' +
        '<text x="128" y="154" font-size="11" class="mut rv y4">bölge adı → ayrı, hepsi büyük</text>' +
        '<text x="128" y="190" font-size="12" font-weight="700" class="rv y5">Asya <tspan class="acc">ü</tspan>lkeleri · Türk <tspan class="acc">k</tspan>irazı</text>' +
        '<text x="128" y="206" font-size="11" class="mut rv y5">tür bildiren söz → küçük</text></svg>',
      steps: [
        { s: 'Yön adlarında sıra önemli. Yön sözcüğü özel addan önce geliyorsa adın parçası olur, büyük başlar: Doğu Anadolu, Batı Karadeniz.', on: '.y1,.y2' },
        { s: 'Özel addan sonra geliyorsa yalnızca yön gösterir, küçük yazılır: Anadolu’nun doğusu, Türkiye’nin güneybatısı.', on: '.y3' },
        { s: 'Orta Doğu, Uzak Doğu gibi bölge adlarında her sözcük büyük ve ayrı yazılır. 2024 LGS’de doğru cevap tam olarak buydu.',
          v: 'Orta Doğu, Uzak Doğu gibi bölge adlarında her sözcük büyük ve ayrı yazılır. İki bin yirmi dört LGS’de doğru cevap tam olarak buydu.', on: '.y4' },
        { s: 'Aynı sorudaki “Asya Ülkeleri, Türk Kirazı, Hadim İlçesi” ise yanlıştı. Tür bildiren sözler küçük: Asya ülkeleri, Türk kirazı, Hadim ilçesi.', on: '.y5' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>I. Konya ovası<br>II. Batı Karadeniz<br>III. Avrupa Ülkeleri<br>IV. Malatya Kayısısı</p><p>Numaralanmış sözlerden hangisinin yazımı <b>doğrudur</b>?</p>',
        c: ['I', 'II', 'III', 'IV'], a: 'B',
        hint: 'Ova coğrafi adın parçası mı? Yön özel addan önce mi? “Ülkeleri” ve “kayısısı” bir tür mü bildiriyor?',
        hintV: 'Ova, coğrafi adın parçası mı? Yön, özel addan önce mi geliyor? Ülkeleri ve kayısısı bir tür mü bildiriyor?',
        why: '“Batı Karadeniz” bölge adı: yön önde, iki sözcük de büyük. Doğruları: Konya Ovası (coğrafi ad), Avrupa ülkeleri, Malatya kayısısı (tür bildiren sözler küçük).',
        whyV: 'Batı Karadeniz bir bölge adı: yön önde, iki sözcük de büyük. Diğerlerinin doğrusu: Konya Ovası, çünkü ova coğrafi adın parçası; Avrupa ülkeleri ve Malatya kayısısı ise küçük, çünkü tür bildiriyorlar.' },
      steps: [{ s: 'Bu, 2024 LGS’deki kalıp. Numaralı sözlerin yalnızca biri doğru yazılmış.', v: 'Bu, iki bin yirmi dört LGS’deki kalıp. Numaralı sözlerin yalnızca biri doğru yazılmış.' }] },

    { t: 'Unvan, lakap, akrabalık',
      steps: [
        { s: 'Bu başlık LGS’de dört ayrı soruda yoklandı, o yüzden kulağını iyice aç.', v: 'Bu başlık LGS’de dört ayrı soruda yoklandı, o yüzden kulağını iyice aç.',
          h: '<div class="an-tip">Çıkmışlardan: Ömer Şevki <b>B</b>ey (2018) · Çelikli <b>P</b>ehlivan (2022) · <b>F</b>ırtına Kağan (2023) · <b>k</b>ızı Ümit Meriç (2025)</div>' },
        { s: 'Kişi adıyla kullanılan unvanlar, saygı sözleri ve lakaplar büyük harfle başlar: Ayşe Hanım, Doktor Ali Bey, Nene Hatun.',
          h: '<table class="an-tbl"><tr><th>Büyük (unvan, lakap)</th><th>Küçük (akrabalık)</th></tr><tr class="rv a1"><td>Ayşe <b>H</b>anım · <b>D</b>oktor Ali <b>B</b>ey · Nene <b>H</b>atun</td><td class="a2">Ayşe <b>t</b>eyze · Kemal <b>d</b>ayı · <b>k</b>ızı Ümit</td></tr></table>', on: '.a1' },
        { s: 'Akrabalık sözleri ise kişi adının önünde de arkasında da küçük yazılır: Ayşe teyze, Kemal dayı.', mk: '.a2' },
        { s: 'Tek istisna: akrabalık sözü bir lakabın ya da unvanın parçası olmuşsa büyük başlar. Baba Gündüz, Hala Sultan gibi.',
          h: '<div class="an-tip">Lakap olmuş akrabalık sözü → büyük: <b>B</b>aba Gündüz · Gül <b>B</b>aba · <b>H</b>ala Sultan<br><small>(buradaki hala: babanın kız kardeşi, “hâlâ” değil)</small></div>' },
        { s: 'Bir de unvanlara gelen ekler kesmeyle ayrılır: Selim Bey’e, Ayşe Hanım’dan.', v: 'Bir de unvanlara gelen ekler kesmeyle ayrılır: Selim Bey’e, Ayşe Hanım’dan.',
          h: '<div class="an-ex"><span class="an-l">Selim Bey<span class="an-ek">’e</span> · Ayşe Hanım<span class="an-ek">’dan</span> · Doktor Ali Bey<span class="an-ek">’in</span></span></div>' }
      ] },

    { t: 'Yanlış yazılanlara dokun',
      steps: [{ s: 'Bu cümlede iki sözcük yanlış yazılmış. İkisini de bul ve dokun.' }],
      ia: { tip: 'gorselsec', q: '<p>Büyük ya da küçük harf bakımından <b>yanlış yazılmış</b> sözcüklere dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 112" role="group" aria-label="Dün Fatma Teyze ile Doktor Ahmet bey’e gittik.">' +
          '<g data-b="w1"><rect x="10" y="8" width="50" height="40" rx="9" class="box"/><text x="35" y="33" text-anchor="middle" font-size="15">Dün</text></g>' +
          '<g data-b="w2"><rect x="68" y="8" width="72" height="40" rx="9" class="box"/><text x="104" y="33" text-anchor="middle" font-size="15">Fatma</text></g>' +
          '<g data-b="w3"><rect x="148" y="8" width="70" height="40" rx="9" class="box"/><text x="183" y="33" text-anchor="middle" font-size="15">Teyze</text></g>' +
          '<g data-b="w4"><rect x="226" y="8" width="44" height="40" rx="9" class="box"/><text x="248" y="33" text-anchor="middle" font-size="15">ile</text></g>' +
          '<g data-b="w5"><rect x="20" y="62" width="80" height="40" rx="9" class="box"/><text x="60" y="87" text-anchor="middle" font-size="15">Doktor</text></g>' +
          '<g data-b="w6"><rect x="108" y="62" width="72" height="40" rx="9" class="box"/><text x="144" y="87" text-anchor="middle" font-size="15">Ahmet</text></g>' +
          '<g data-b="w7"><rect x="188" y="62" width="64" height="40" rx="9" class="box"/><text x="220" y="87" text-anchor="middle" font-size="15">bey’e</text></g>' +
          '<g data-b="w8"><rect x="260" y="62" width="70" height="40" rx="9" class="box"/><text x="295" y="87" text-anchor="middle" font-size="15">gittik.</text></g>' + '</svg>',
        dogru: ['w3', 'w7'],
        hint: 'Akrabalık sözü mü, unvan mı? Unvan ve saygı sözleri büyük, akrabalık sözleri küçük yazılır.',
        why: '“teyze” akrabalık sözü, küçük olmalı: Fatma teyze. “Bey” saygı sözü, büyük olmalı: Ahmet Bey’e. “Doktor” unvan olarak doğru yazılmış.',
        whyV: 'Teyze bir akrabalık sözü, küçük yazılmalı: Fatma teyze. Bey ise saygı sözü, büyük yazılmalı: Ahmet Bey’e. Doktor unvan olarak doğru yazılmış.' } },
    { t: 'Ay, gün ve gök cisimleri',
      steps: [
        { s: 'Ay ve gün adları belirli bir tarih bildiriyorsa büyük harfle başlar: 29 Ekim 1923 Pazartesi.',
          v: 'Ay ve gün adları belirli bir tarih bildiriyorsa büyük harfle başlar: Yirmi dokuz Ekim bin dokuz yüz yirmi üç, Pazartesi.',
          h: '<table class="an-tbl"><tr class="rv t1"><td>23 <b>N</b>isan 1920 <b>C</b>uma</td><td>belirli tarih → <b>büyük</b></td></tr>' +
             '<tr class="rv t2"><td>Okullar <b>e</b>ylülün ikinci <b>p</b>azartesi günü açılır.</td><td>tarih yok → <b>küçük</b></td></tr></table>', on: '.t1' },
        { s: 'Ama “eylülün ikinci pazartesi” dediğimizde belli bir tarih yok. Bu yüzden küçük yazıyoruz.', v: 'Ama eylülün ikinci pazartesi dediğimizde belli bir tarih yok. Bu yüzden küçük yazıyoruz.', on: '.t2' },
        { s: 'Gün adına da dikkat: tarihe bağlıysa o da büyük yazılır. “15 Aralık Çarşamba” LGS’de tam bu noktadan soruldu.', v: 'Gün adına da dikkat: tarihe bağlıysa o da büyük yazılır. On beş Aralık Çarşamba, LGS’de tam bu noktadan soruldu.',
          h: '<div class="an-trap">15 Aralık <b>Ç</b>arşamba ✓ · 15 Aralık <span class="an-bad-t">ç</span>arşamba ✗</div>' },
        { s: 'Dünya, Güneş ve Ay gök cismi olarak geçiyorsa büyük, başka bir anlamdaysa küçük yazılır.',
          h: '<div class="an-ex"><span class="an-l"><b>A</b>y, <b>D</b>ünya’nın uydusudur. → gök cismi, büyük</span><span class="an-l">Odaya <b>g</b>üneş doldu, <b>d</b>ünyalar benim oldu. → küçük</span></div>' }
      ] },

    { t: 'Tarih mi, değil mi?',
      steps: [{ s: 'Dört ifade var. Ay, gün ve gök cisimlerinin yazımına bakarak karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [
          { m: '“19 Mayıs 1919 Pazartesi” yazımı doğrudur.', d: true, a: 'Belirli tarih: ay da gün de büyük.' },
          { m: '“Her yıl Nisan ayında şenlik yapılır.” yazımı doğrudur.', d: false, a: 'Belirli bir tarih yok: nisan küçük yazılır.' },
          { m: '“Güneş, Dünya’ya en yakın yıldızdır.” cümlesinde büyük harfler doğrudur.', d: true, a: 'Gök cismi anlamında: büyük.' },
          { m: '“Bütün Dünya bu haberi konuşuyor.” yazımı doğrudur.', d: false, a: 'Gök cismi değil, insanlar anlamında: dünya.' }],
        hint: 'Ay ve gün adı belirli bir tarih mi bildiriyor? Dünya, Güneş, Ay gerçekten gök cismi olarak mı geçiyor?',
        why: 'Ay ve gün adları yalnızca belirli tarihte büyük yazılır. Dünya, Güneş, Ay da yalnızca gök cismi anlamında büyük başlar.',
        whyV: 'Ay ve gün adları yalnızca belirli bir tarih bildirdiğinde büyük yazılır. Dünya, Güneş ve Ay da yalnızca gök cismi anlamında büyük harfle başlar.' } },
    { t: 'Kurum, bayram ve eser adları',
      base: '<table class="an-tbl"><tr><th>Yazım</th><th>Neden?</th></tr>' +
        '<tr class="rv k1"><td>Atatürk <b>O</b>rtaokulu · Eyüp Sultan Askerî <b>L</b>isesi</td><td>kurum adı: her sözcük büyük</td></tr>' +
        '<tr class="rv k2"><td>Ulusal Egemenlik <b>ve</b> Çocuk <b>B</b>ayramı · Çevre <b>K</b>anunu</td><td>bayram, kanun adı: büyük (ve küçük)</td></tr>' +
        '<tr class="rv k3"><td>Milliyet <b>g</b>azetesi · Çalıkuşu <b>r</b>omanı</td><td>özel ada dâhil değil: küçük</td></tr>' +
        '<tr class="rv k4"><td>Türk <b>m</b>edeniyeti · Türk <b>e</b>debiyatı</td><td>özel adın parçası değil: küçük</td></tr>' +
        '<tr class="rv k5"><td><b>T</b>ürk · <b>K</b>azakça · <b>M</b>üslüman · <b>l</b>ira · <b>d</b>olar</td><td>millet, dil, din büyük; para küçük</td></tr></table>',
      steps: [
        { s: 'Kurum ve kuruluş adlarının her sözcüğü büyük başlar: Atatürk Ortaokulu. 2018’de “Askerî lisesinde” yazımı bu yüzden yanlıştı.',
          v: 'Kurum ve kuruluş adlarının her sözcüğü büyük başlar: Atatürk Ortaokulu. İki bin on sekizde, askerî lisesinde yazımı bu yüzden yanlıştı.', on: '.k1' },
        { s: 'Bayram, anma günü ve kanun adları da öyle: Ulusal Egemenlik ve Çocuk Bayramı, Çevre Kanunu. Aradaki “ve” küçük kalır.',
          v: 'Bayram, anma günü ve kanun adları da öyle: Ulusal Egemenlik ve Çocuk Bayramı, Çevre Kanunu. Aradaki ve bağlacı küçük kalır.', on: '.k2' },
        { s: 'Ama özel ada dâhil olmayan “gazetesi, dergisi, romanı” gibi sözler küçük yazılır: Milliyet gazetesi.',
          v: 'Ama özel ada dâhil olmayan gazetesi, dergisi, romanı gibi sözler küçük yazılır: Milliyet gazetesi.', on: '.k3' },
        { s: '2025’te de “Türk Medeniyeti” yanlıştı. “Medeniyet” özel adın parçası değil: Türk medeniyeti, Türk edebiyatı.',
          v: 'İki bin yirmi beşte de Türk Medeniyeti yazımı yanlıştı. Medeniyet, özel adın parçası değil: Türk medeniyeti, Türk edebiyatı.', on: '.k4' },
        { s: 'Son olarak millet, dil ve din adları büyük başlar: Türk, Kazakça, Müslüman. Para birimleri ise küçük: lira, dolar.', on: '.k5' }
      ] },

    { t: 'Kesme işaretinin konmadığı özel adlar',
      steps: [
        { s: 'Özel adlara gelen ekler genellikle kesmeyle ayrılır: Ankara’ya, Ali’nin. Ama iki önemli istisna var.', v: 'Özel adlara gelen ekler genellikle kesmeyle ayrılır: Ankara’ya, Ali’nin. Ama iki önemli istisna var.',
          h: '<div class="an-ex"><span class="an-l">Ankara<span class="an-ek">’ya</span> · Ali<span class="an-ek">’nin</span> · Türkiye<span class="an-ek">’de</span> → genel kural: kesme</span></div>' },
        { s: 'Birincisi: kurum, kuruluş, bakanlık, okul adlarına gelen ekler kesmeyle ayrılmaz.',
          h: '<div class="an-trap">Türk Dil Kurumu<span class="an-ok-t">na</span> ✓ · Türk Dil Kurumu<span class="an-bad-t">’na</span> ✗<br>Millî Eğitim Bakanlığı<span class="an-ok-t">nın</span> · Atatürk Ortaokulu<span class="an-ok-t">nda</span></div>' },
        { s: 'İkincisi: özel ada yapım eki ya da çoğul eki gelmişse, ondan sonraki ekler de kesmesiz yazılır.',
          h: '<div class="an-rule">Türkçe<b>nin</b> · İngilizce<b>den</b> · Samsunlu<b>ların</b> · Mehmet<b>ler</b></div>' },
        { s: 'Yani “Türkçe” sözcüğünde -ce yapım eki var. O yüzden “Türkçenin” diye bitişik yazıyoruz.', v: 'Yani Türkçe sözcüğünde ce yapım eki var. O yüzden Türkçenin diye kesmesiz yazıyoruz.' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>büyük harflerin kullanımıyla ilgili</b> bir yazım yanlışı yapılmıştır?</p>',
        c: ['Tatilde Ayvalık ilçesine gittik.', 'Ayşe Teyze bize sıcak börek getirdi.', 'Okullar eylülün ikinci pazartesi günü açılır.', 'Ay, Dünya’nın tek doğal uydusudur.'], a: 'B',
        hint: 'Unvan mı, akrabalık sözü mü? Kişi adından sonra gelen sözcüğün türüne bak.',
        why: '“teyze” akrabalık sözüdür, küçük yazılır: Ayşe teyze. A’da ilçe, C’de tarih bildirmeyen ay ve gün küçük; D’de Ay ve Dünya gök cismi olarak büyük yazılmış, hepsi doğru.',
        whyV: 'Teyze bir akrabalık sözüdür, küçük yazılır: Ayşe teyze. A’da ilçe sözcüğü, C’de tarih bildirmeyen ay ve gün küçük; D’de ise Ay ve Dünya gök cismi olarak büyük yazılmış. Bunların hepsi doğru.' },
      steps: [{ s: 'Hadi bakalım! Her cümleyi bir kurala karşı kontrol et.' }] },

    { t: '“de / da” bağlaç mı, ek mi?',
      base: '<table class="an-tbl"><tr><th>Bağlaç → ayrı</th><th>Ek → bitişik</th></tr>' +
        '<tr class="rv d1"><td>Durumu ona <span class="an-w">da</span> anlat.</td><td>Kitap masa<span class="an-ek">da</span> duruyor.</td></tr>' +
        '<tr class="rv d2"><td>Çıkar → cümle bozulmaz</td><td>Nerede? sorusuna cevap verir</td></tr>' +
        '<tr class="rv d3"><td>“te / ta” biçimi <b>yok</b></td><td>-te / -ta olabilir: sokakta, 1923’te</td></tr></table>',
      steps: [
        { s: '“de, da” sözcüğü iki kılıkta karşına çıkar: bağlaç olarak ayrı yazılır, bulunma eki olarak bitişik yazılır.', v: 'De, da iki kılıkta karşına çıkar: bağlaç olarak ayrı yazılır, bulunma eki olarak bitişik yazılır.', on: '.d1' },
        { s: 'Ayırmanın en kolay yolu: çıkarıp oku. Cümle bozulmuyorsa bağlaçtır, ayrı yazılır.', on: '.d2' },
        { s: 'Ek olan “de” ise “nerede, kimde, ne zaman?” sorusuna cevap verir ve sertleşip “-te, -ta” olabilir. Bağlaç asla “te, ta” olmaz.',
          v: 'Ek olan de ise nerede, kimde, ne zaman sorusuna cevap verir ve sertleşip te, ta olabilir. Bağlaç asla te, ta olmaz.', on: '.d3' },
        { s: 'Ve bağlaç olan “de” kesmeyle de ayrılmaz: “Ayşe de geldi.” doğru, “Ayşe’de geldi.” yanlış.', v: 'Ve bağlaç olan de, kesmeyle de ayrılmaz. Ayşe de geldi doğru; Ayşe’de geldi diye yazmak yanlış.',
          h: '<div class="an-trap">Ayşe <span class="an-ok-t">de</span> geldi. ✓ · Ayşe<span class="an-bad-t">’de</span> geldi. ✗</div>' }
      ] },

    { t: 'Çıkarma testi iş başında',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Annem de geldi cümlesinden de çıkarılınca anlam bozulmaz; yerde değil yerine yer de değil; bunalımdanda yerine bunalımdan da">' +
        '<rect x="4" y="10" width="78" height="34" rx="9" class="box rv t1"/><text x="43" y="32" font-size="14" text-anchor="middle" class="rv t1">Annem</text>' +
        '<rect x="88" y="10" width="44" height="34" rx="9" class="boxa rv t1"/><text x="110" y="32" font-size="14" text-anchor="middle" font-weight="700" class="rv t1">de</text>' +
        '<rect x="138" y="10" width="74" height="34" rx="9" class="box rv t1"/><text x="175" y="32" font-size="14" text-anchor="middle" class="rv t1">geldi.</text>' +
        '<path class="st2 dr t2" d="M92 14 L128 40"/><path class="st2 dr t2" d="M128 14 L92 40"/>' +
        '<text x="220" y="24" font-size="13" font-weight="700" class="rv t2">Annem geldi.</text>' +
        '<text x="220" y="40" font-size="11" class="acc rv t2">bozulmadı → bağlaç</text>' +
        '<text x="4" y="76" font-size="11" class="mut rv t3">2022 LGS:</text>' +
        '<rect x="4" y="84" width="136" height="34" rx="9" class="box rv t3"/><text x="72" y="106" font-size="13" text-anchor="middle" class="rv t3">… bir yerde değil</text>' +
        '<path class="st dr t3" d="M144 101 L162 101"/><path class="st dr t3" d="M155 95 L162 101 L155 107"/>' +
        '<rect x="166" y="84" width="152" height="34" rx="9" class="boxa rv t3"/><text x="242" y="106" font-size="13" text-anchor="middle" font-weight="700" class="rv t3">… bir yer de değil</text>' +
        '<text x="4" y="138" font-size="11" class="mut rv t3">yer bildirmiyor: “üstelik bir yer bile değil”</text>' +
        '<text x="4" y="164" font-size="11" class="mut rv t4">2025 LGS:</text>' +
        '<text x="70" y="164" font-size="13" class="rv t4"><tspan class="mut" text-decoration="line-through">bunalımdanda</tspan> → <tspan font-weight="700" class="acc">bunalımdan da</tspan></text>' +
        '<text x="4" y="188" font-size="11" class="mut rv t4">çıkar: “bunalımdan yine… çıkabilmiştir” bozulmuyor</text></svg>',
      steps: [
        { s: 'Çıkarma testini birlikte deneyelim. Cümlemiz: “Annem de geldi.”', v: 'Çıkarma testini birlikte deneyelim. Cümlemiz: Annem de geldi.', on: '.t1' },
        { s: '“de”yi çıkar: “Annem geldi.” Cümle bozulmadı. Demek ki bu bir bağlaç ve ayrı yazılır.', v: 'De sözcüğünü çıkar: Annem geldi. Cümle bozulmadı. Demek ki bu bir bağlaç ve ayrı yazılır.', on: '.t2', w: 500 },
        { s: '2022 LGS’de tuzak buradaydı: “… oturulabilir bir yerde değil.” “Yerde” bir yer bildirmiyor; anlatılan “bir yer de değil”.',
          v: 'İki bin yirmi iki LGS’de tuzak buradaydı: oturulabilir bir yerde değil. Yerde, bir yer bildirmiyor; anlatılan, bir yer de değil.', on: '.t3' },
        { s: '2025’te de “bunalımdanda” yazılmıştı. “da”yı çıkar: “bunalımdan yine kitaplar sayesinde çıkabilmiştir.” Bozulmuyor; doğrusu “bunalımdan da”.',
          v: 'İki bin yirmi beşte de bunalımdanda diye bitişik yazılmıştı. Da sözcüğünü çıkar: bunalımdan yine kitaplar sayesinde çıkabilmiştir. Bozulmuyor; doğrusu bunalımdan da.', on: '.t4' }
      ] },

    { t: '“ki” ve “mi”',
      steps: [
        { s: '“ki” bağlaç olduğunda ayrı yazılır: “Duydum ki unutmuşsun.”', v: 'Ki bağlaç olduğunda ayrı yazılır: Duydum ki unutmuşsun.',
          h: '<table class="an-tbl"><tr class="rv i1"><td>Duydum <span class="an-w">ki</span> unutmuşsun.</td><td>bağlaç → <b>ayrı</b></td></tr>' +
             '<tr class="rv i2"><td>evde<span class="an-ek">ki</span> · senin<span class="an-ek">ki</span> · yarın<span class="an-ek">ki</span></td><td>ek → <b>bitişik</b> (sonuna -ler gelebilir)</td></tr>' +
             '<tr class="rv i3"><td>belki · çünkü · sanki · hâlbuki · mademki</td><td>kalıplaşmış → <b>bitişik</b></td></tr></table>', on: '.i1' },
        { s: 'Ek olan “-ki” bitişik yazılır. Püf noktası: sonuna “-ler” getirebiliyorsan ektir. Masadakiler, evdekiler.', v: 'Ek olan ki bitişik yazılır. Püf noktası: sonuna ler getirebiliyorsan ektir. Masadakiler, evdekiler.', on: '.i2' },
        { s: 'Bir de kalıplaşmış olanlar var: belki, çünkü, sanki, hâlbuki, mademki. Bunlar her zaman bitişik.', on: '.i3' },
        { s: '“mi” soru eki ise her zaman ayrı yazılır, ama arkasından gelen eklere bitişir: “Geliyor musunuz?”',
          v: 'Mi soru eki ise her zaman ayrı yazılır, ama arkasından gelen eklere bitişir: Geliyor musunuz?',
          h: '<div class="an-rule">Geliyor <b>musunuz</b>? · Güzel <b>mi</b> güzel bir gün! · Okuyor <b>muymuş</b>?</div>' }
      ] },

    { t: 'de, ki, mi: yanlışları ele',
      steps: [{ s: 'Bu cümlelerin bazısında de, ki ya da mi yanlış yazılmış. Yanlış olanları ele.', v: 'Bu cümlelerin bazısında de, ki ya da mi yanlış yazılmış. Yanlış olanları ele.' }],
      ia: { tip: 'eleme', q: '<p><b>Yazım yanlışı olan</b> cümleleri ele.</p>',
        ogeler: ['Kardeşimde bu filmi izledi.', 'Masadaki kitapları aldım.', 'Duydumki taşınıyorsunuz.', 'Belki yarın uğrarım.', 'Yarın geliyormusunuz?', 'Sokakta kimse yoktu.', 'Ayşe’de bizimle gelecek.'],
        ele: [0, 2, 4, 6],
        hint: 'de ve ki sözcüklerini çıkarıp oku: cümle bozulmuyorsa bağlaçtır, ayrı yazılır. “mi” her zaman ayrı yazılır.',
        hintV: 'De ve ki sözcüklerini çıkarıp oku: cümle bozulmuyorsa bağlaçtır, ayrı yazılır. Mi soru eki ise her zaman ayrı yazılır.',
        why: 'Doğruları: Kardeşim de, Duydum ki, geliyor musunuz, Ayşe de. “Masadaki” ek, “belki” kalıplaşmış, “sokakta” bulunma eki: bitişik ve doğru.',
        whyV: 'Doğrusu şöyle: kardeşim de, duydum ki, geliyor musunuz, Ayşe de; hepsi ayrı. Masadaki ek, belki kalıplaşmış, sokakta ise bulunma eki aldığı için bitişik ve doğru yazılmış.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>yazım yanlışı</b> yapılmıştır?</p>',
        c: ['Bu akşam sinemaya sen de gel.', 'Duydum ki yarın yola çıkıyormuşsunuz.', 'Masadaki kitapları rafa kaldırdım.', 'Annemde bu habere çok sevindi.'], a: 'D',
        hint: '“de, da” sözcüklerini cümleden çıkarıp oku. Cümle bozulmuyorsa ayrı yazılmalı.',
        hintV: 'De, da sözcüklerini cümleden çıkarıp oku. Cümle bozulmuyorsa ayrı yazılmalı.',
        why: '“Annem bu habere çok sevindi.” Çıkarınca cümle bozulmuyor; “de” bağlaçtır, ayrı yazılmalı: Annem de. A’da bağlaç ayrı, B’de bağlaç “ki” ayrı, C’de ek olan “-ki” bitişik; hepsi doğru.',
        whyV: 'Annem bu habere çok sevindi. De sözcüğünü çıkarınca cümle bozulmuyor; demek ki bağlaç, ayrı yazılmalı: Annem de. A’da bağlaç ayrı, B’de bağlaç olan ki ayrı, C’de ek olan ki bitişik yazılmış. Hepsi doğru.' },
      steps: [{ s: 'Şimdi sen dene. Çıkarma testini unutma!' }] },

    { t: 'Sayılar ve saatler',
      steps: [
        { s: 'Sayılar ayrı yazılır: iki yüz elli beş, on altı. Yalnızca çek, senet gibi para işlerinde bitişik yazılabilir.',
          h: '<div class="an-ex"><span class="an-l">iki yüz elli beş ✓ · <span class="an-bad-t">ikiyüzellibeş</span> ✗ (çekte, senette olur)</span></div>' },
        { s: 'Üleştirme sayıları, yani -er, -şer ekli sayılar rakamla değil yazıyla yazılır: ikişer elma, beşer soru.',
          v: 'Üleştirme sayıları, yani er, şer ekli sayılar rakamla değil yazıyla yazılır: ikişer elma, beşer soru.',
          h: '<div class="an-trap">2’şer elma ✗ → <span class="an-ok-t">ikişer</span> elma · 10’ar lira ✗ → <span class="an-ok-t">onar</span> lira</div>' },
        { s: 'Sıra sayısında okunuş önemli. “İki” ünlüyle bitiyor, kesmeden sonra yalnızca “-nci” gelir: 2’nci. “Beş” ünsüzle bitiyor: 5’inci.',
          v: 'Sıra sayısında okunuş önemli. İki, ünlüyle bitiyor; kesmeden sonra yalnızca nci gelir: ikinci. Beş ise ünsüzle bitiyor: beşinci, yani kesmeden sonra inci yazılır.',
          h: '<table class="an-tbl"><tr><td class="an-ok-t">2’nci · 6’ncı · 7’nci</td><td class="an-bad-t">2’inci · 6’ıncı</td></tr><tr><td class="an-ok-t">5’inci ya da 5.</td><td class="an-bad-t s5">5.’inci</td></tr></table>' },
        { s: 'Hem nokta hem kesme bir arada kullanılmaz. Ya 5’inci yazarsın ya da 5 ve nokta.', v: 'Hem nokta hem kesme bir arada kullanılmaz. Ya kesmeyle beşinci yazarsın ya da beş ve nokta.', mk: '.s5' },
        { s: 'Saatte saat ile dakika arasına nokta konur. Ek de okunuşa göre gelir: 13.00’te, yani “on üçte”.', v: 'Saatte saat ile dakika arasına nokta konur. Ek de okunuşa göre gelir: on üçte okunduğu için, kesmeden sonra te yazılır.',
          h: '<div class="an-rule">Saat 13.00’<b>te</b> (on üçte) · 15.30’<b>da</b> (on beş otuzda)</div>' },
        { s: 'Dört ve daha çok basamaklı sayılar sondan üçlü gruplara ayrılır, araya nokta konur: 12.500 kişi, 1.250.000 lira.',
          v: 'Dört ve daha çok basamaklı sayılar sondan üçlü gruplara ayrılır, araya nokta konur: on iki bin beş yüz kişi, bir milyon iki yüz elli bin lira.',
          h: '<div class="an-tip">12<b>.</b>500 kişi · 1<b>.</b>250<b>.</b>000 lira · <span class="an-bad-t">12500</span> ✗</div>' }
      ] },

    { t: 'Kısaltmalar',
      steps: [
        { s: 'Büyük harfli kısaltmalara gelen ek, son harfin okunuşuna göre gelir. Türkçede “ka” diye bir harf okunuşu yok, “ke” diye okunur.',
          v: 'Büyük harfli kısaltmalara gelen ek, son harfin okunuşuna göre gelir. Türkçede ka diye bir harf okunuşu yok; ke diye okunur.',
          h: '<div class="an-trap"><span class="k1">TDK’<span class="an-ok-t">ye</span></span> (te de ke-ye) ✓ · TDK’<span class="an-bad-t">ya</span>, TDK’<span class="an-bad-t">na</span> ✗</div>' },
        { s: 'O yüzden “TDK’ye” yazarız. Aynı şekilde MEB’de, TSK’nin.', v: 'O yüzden, te de ke ye yazarız. Aynı şekilde meb de, te se ke nin.', mk: '.k1' },
        { s: 'Kelime gibi okunan kısaltmalarda ise ek kelimenin okunuşuna göre gelir: NATO’dan, UNESCO’ya, TÜBİTAK’ın.', v: 'Kelime gibi okunan kısaltmalarda ise ek kelimenin okunuşuna göre gelir: natodan, unescoya, tübitakın.',
          h: '<div class="an-ex"><span class="an-l">NATO<span class="an-ek">’dan</span> · UNESCO<span class="an-ek">’ya</span> · TÜBİTAK<span class="an-ek">’ın</span> → sözcük gibi okunur</span></div>' },
        { s: 'Küçük harfli ölçü kısaltmalarında ise açılımına bakarız: kilogramdan dediğimiz için kg’dan, santimetreyi dediğimiz için cm’yi.',
          v: 'Küçük harfli ölçü kısaltmalarında ise açılımına bakarız. Kilogramdan diye okuduğumuz için ka ge, kesme, dan yazarız; santimetreyi diye okuduğumuz için ce me, kesme, yi.',
          h: '<div class="an-rule">kg’<b>dan</b> (kilogramdan) · cm’<b>yi</b> (santimetreyi) · mm’<b>den</b></div>' }
      ] },

    { t: 'Okunuşa bak, eki seç',
      base: '<svg class="an-svg" viewBox="0 0 340 226" role="img" aria-label="Ek okunuşa göre gelir: yedi, yedinci; on beş, on beşte; te se ke, te se ke nin; santimetre, santimetreyi; üç bölü dört, üç bölü dördü">' +
        '<text x="39" y="14" font-size="11" text-anchor="middle" class="mut rv p0">yazı</text><text x="160" y="14" font-size="11" text-anchor="middle" class="mut rv p0">okunuş</text><text x="291" y="14" font-size="11" text-anchor="middle" class="mut rv p0">doğru yazım</text>' +
        '<rect x="4" y="22" width="70" height="32" rx="8" class="box rv p1"/><text x="39" y="43" font-size="14" text-anchor="middle" class="rv p1">7</text><path class="st dr p1" d="M78 38 L94 38"/><rect x="98" y="22" width="124" height="32" rx="8" class="box rv p1"/><text x="160" y="43" font-size="13" text-anchor="middle" class="mut rv p1">yedi (ünlü)</text><path class="st dr p1" d="M226 38 L242 38"/><path class="st dr p1" d="M236 32 L242 38 L236 44"/><rect x="246" y="22" width="90" height="32" rx="8" class="boxa rv p1"/><text x="291" y="43" font-size="14" text-anchor="middle" font-weight="700" class="rv p1">7’nci</text>' +
        '<rect x="4" y="62" width="70" height="32" rx="8" class="box rv p2"/><text x="39" y="83" font-size="14" text-anchor="middle" class="rv p2">15.00</text><path class="st dr p2" d="M78 78 L94 78"/><rect x="98" y="62" width="124" height="32" rx="8" class="box rv p2"/><text x="160" y="83" font-size="13" text-anchor="middle" class="mut rv p2">on beş</text><path class="st dr p2" d="M226 78 L242 78"/><path class="st dr p2" d="M236 72 L242 78 L236 84"/><rect x="246" y="62" width="90" height="32" rx="8" class="boxa rv p2"/><text x="291" y="83" font-size="14" text-anchor="middle" font-weight="700" class="rv p2">15.00’te</text>' +
        '<rect x="4" y="102" width="70" height="32" rx="8" class="box rv p3"/><text x="39" y="123" font-size="14" text-anchor="middle" class="rv p3">TSK</text><path class="st dr p3" d="M78 118 L94 118"/><rect x="98" y="102" width="124" height="32" rx="8" class="box rv p3"/><text x="160" y="123" font-size="13" text-anchor="middle" class="mut rv p3">te se ke</text><path class="st dr p3" d="M226 118 L242 118"/><path class="st dr p3" d="M236 112 L242 118 L236 124"/><rect x="246" y="102" width="90" height="32" rx="8" class="boxa rv p3"/><text x="291" y="123" font-size="14" text-anchor="middle" font-weight="700" class="rv p3">TSK’nin</text>' +
        '<rect x="4" y="142" width="70" height="32" rx="8" class="box rv p4"/><text x="39" y="163" font-size="14" text-anchor="middle" class="rv p4">cm</text><path class="st dr p4" d="M78 158 L94 158"/><rect x="98" y="142" width="124" height="32" rx="8" class="box rv p4"/><text x="160" y="163" font-size="13" text-anchor="middle" class="mut rv p4">santimetre</text><path class="st dr p4" d="M226 158 L242 158"/><path class="st dr p4" d="M236 152 L242 158 L236 164"/><rect x="246" y="142" width="90" height="32" rx="8" class="boxa rv p4"/><text x="291" y="163" font-size="14" text-anchor="middle" font-weight="700" class="rv p4">cm’yi</text>' +
        '<rect x="4" y="182" width="70" height="32" rx="8" class="box rv p5"/><text x="39" y="203" font-size="14" text-anchor="middle" class="rv p5">3/4</text><path class="st dr p5" d="M78 198 L94 198"/><rect x="98" y="182" width="124" height="32" rx="8" class="box rv p5"/><text x="160" y="203" font-size="13" text-anchor="middle" class="mut rv p5">üç bölü dört</text><path class="st dr p5" d="M226 198 L242 198"/><path class="st dr p5" d="M236 192 L242 198 L236 204"/><rect x="246" y="182" width="90" height="32" rx="8" class="boxa rv p5"/><text x="291" y="203" font-size="14" text-anchor="middle" font-weight="700" class="rv p5">3/4’ü</text>' +
        '</svg>',
      steps: [
        { s: 'Sayı, saat, kısaltma ve kesirlerde tek bir altın kural var: eki yazıya göre değil, okunuşa göre seç.', on: '.p0,.p1' },
        { s: 'Yedi ünlüyle biter, kesmeden sonra “-nci” gelir. Saat on beş okunur, “-te” alır. TSK “te se ke” okunur, “-nin” alır.',
          v: 'Yedi, ünlüyle biter; kesmeden sonra nci gelir. Saat on beş okunur, te eki alır. Kısaltma te se ke okunur, nin eki alır.', on: '.p2,.p3' },
        { s: 'Ölçü kısaltması açılımıyla okunur: santimetreyi. Kesirde de okunuşa bakarız: üç bölü dördü, yani 3/4’ü.',
          v: 'Ölçü kısaltması açılımıyla okunur: santimetreyi. Kesirde de okunuşa bakarız: üç bölü dördü. Yani kesirden sonra kesme ve ü eki gelir.', on: '.p4,.p5' }
      ] },

    { t: 'Doğru eki seç',
      steps: [{ s: 'Her boşluğa doğru eki yerleştir. Eki, sayıyı ya da kısaltmayı nasıl okuduğuna göre seç.' }],
      ia: { tip: 'bosluk', q: '<p>Ekleri <b>okunuşa göre</b> doğru biçimde yerleştir.</p>',
        metin: 'Dilekçemizi TDK’[_] gönderdik.<br>Yarışmada 6’[_] olduk.<br>Toplantı 13.00’[_] başlıyor.<br>Paket 5 kg’[_] ağır geldi.',
        secenek: ['ye', 'ya', 'ncı', 'ıncı', 'te', 'de', 'dan', 'tan'], cevap: ['ye', 'ncı', 'te', 'dan'],
        hint: 'Kısaltmayı harf harf oku (te de ke), sayıyı yazıyla oku (altıncı, on üçte), ölçüyü açılımıyla oku (kilogramdan).',
        hintV: 'Kısaltmayı harf harf oku: te de ke. Sayıyı yazıyla oku: altıncı, on üçte. Ölçüyü de açılımıyla oku: kilogramdan.',
        why: 'TDK “te de ke” okunur: TDK’ye. Altı ünlüyle biter: 6’ncı. “On üçte” okunur: 13.00’te. Kilogramdan: kg’dan.',
        whyV: 'Kısaltmanın son harfi ke diye okunur; bu yüzden ye eki gelir. Altı ünlüyle biter; kesmeden sonra yalnızca ncı yazılır. Saat on üçte diye okunur; te eki gelir. Kilogram da kilogramdan diye okunur; dan eki gelir.' } },
    { t: 'Birleşik sözcükler: bitişik mi, ayrı mı?',
      base: '<svg class="an-svg" viewBox="0 0 340 226" role="img" aria-label="Ses olayı varsa bitişik: kaybolmak, hissetmek; yoksa ayrı: fark etmek. Anlam kayması varsa bitişik: aslanağzı; yoksa ayrı: deve kuşu">' +
        '<text x="4" y="13" font-size="12" font-weight="700" class="acc rv c0">1) Ses olayı var mı?</text>' +
        '<rect x="4" y="20" width="122" height="30" rx="8" class="box rv c1"/><text x="65" y="40" font-size="13" text-anchor="middle" class="rv c1">kayıp + olmak</text><path class="st dr c1" d="M130 35 L150 35"/><path class="st dr c1" d="M144 29 L150 35 L144 41"/><rect x="154" y="20" width="106" height="30" rx="8" class="boxa rv c1"/><text x="207" y="40" font-size="13" text-anchor="middle" font-weight="700" class="rv c1">kaybolmak</text><text x="266" y="40" font-size="11" class="mut rv c1">ı düştü</text>' +
        '<rect x="4" y="56" width="122" height="30" rx="8" class="box rv c1"/><text x="65" y="76" font-size="13" text-anchor="middle" class="rv c1">his + etmek</text><path class="st dr c1" d="M130 71 L150 71"/><path class="st dr c1" d="M144 65 L150 71 L144 77"/><rect x="154" y="56" width="106" height="30" rx="8" class="boxa rv c1"/><text x="207" y="76" font-size="13" text-anchor="middle" font-weight="700" class="rv c1">hissetmek</text><text x="266" y="76" font-size="11" class="mut rv c1">s türedi</text>' +
        '<rect x="4" y="92" width="122" height="30" rx="8" class="box rv c3"/><text x="65" y="112" font-size="13" text-anchor="middle" class="rv c3">fark + etmek</text><path class="st dr c3" d="M130 107 L150 107"/><path class="st dr c3" d="M144 101 L150 107 L144 113"/><rect x="154" y="92" width="106" height="30" rx="8" class="box rv c3"/><text x="207" y="112" font-size="13" text-anchor="middle" font-weight="700" class="rv c3">fark etmek</text><text x="266" y="112" font-size="11" class="mut rv c3">olay yok</text>' +
        '<text x="4" y="146" font-size="12" font-weight="700" class="acc rv c2">2) Anlam kayması var mı?</text>' +
        '<rect x="4" y="154" width="122" height="30" rx="8" class="boxa rv c2"/><text x="65" y="174" font-size="13" text-anchor="middle" font-weight="700" class="rv c2">aslanağzı</text><text x="134" y="174" font-size="11" class="rv c2">bir çiçek, ağız değil → bitişik</text>' +
        '<rect x="4" y="190" width="122" height="30" rx="8" class="box rv c4"/><text x="65" y="210" font-size="13" text-anchor="middle" font-weight="700" class="rv c4">deve kuşu</text><text x="134" y="210" font-size="11" class="rv c4">gerçekten kuş → ayrı</text></svg>',
      steps: [
        { s: 'Birleşik sözcüklerde iki ana ölçüt var. Birincisi ses olayı.', on: '.c0' },
        { s: '“etmek, olmak” ile birleşirken ses düşüyor ya da türüyorsa bitişik yazılır: kayıp olmak, kaybolmak oluyor; his etmek, hissetmek.',
          v: 'Etmek ve olmak ile birleşirken ses düşüyor ya da türüyorsa bitişik yazılır: kayıp olmak, kaybolmak oluyor; his etmek, hissetmek.', on: '.c1' },
        { s: 'Ses olayı yoksa ayrı yazılır: fark etmek, terk etmek, hak etmek. LGS’de bunlar sık çeldirici olur.', v: 'Ses olayı yoksa ayrı yazılır: fark etmek, terk etmek, hak etmek. LGS’de bunlar sık çeldirici olur.', on: '.c3' },
        { s: 'İkinci ölçüt anlam kayması. Sözcüklerden biri gerçek anlamını yitirmişse bitişik: aslanağzı bir çiçek, aslanın ağzı değil.', on: '.c2' },
        { s: 'Gerçek anlam korunuyorsa ayrı: deve kuşu gerçekten bir kuş, ateş böceği gerçekten bir böcek.', on: '.c4' }
      ] },

    { t: '“bir”, “her”, “hiç” ile kurulanlar',
      steps: [
        { s: 'Son olarak 2026 LGS’de tek başına soru olan bir başlık: “bir, her, hiç” ile kurulan sözler.', v: 'Son olarak iki bin yirmi altı LGS’de tek başına soru olan bir başlık: bir, her ve hiç ile kurulan sözler.',
          h: '<table class="an-tbl"><tr><th>Bitişik</th><th>Ayrı</th></tr><tr><td class="bt">biraz · birazdan · birçok · birkaç · birdenbire · birbiri · birtakım · hiçbir · herhangi</td><td>bir şey · her şey · hiçbir şey · her gün · her biri · bir arada · bir türlü · pek çok</td></tr></table>' },
        { s: 'Biraz, birçok, birkaç, hiçbir, herhangi bitişik yazılır. Bunları liste gibi ezberlemen en garantisi.', mk: '.bt' },
        { s: 'Ama “şey” sözcüğü her zaman ayrı yazılır: bir şey, her şey, hiçbir şey. “Her gün” de ayrı yazılır; bu da LGS’de soruldu.',
          v: 'Ama şey sözcüğü her zaman ayrı yazılır: bir şey, her şey, hiçbir şey. Her gün de ayrı yazılır; bu da LGS’de soruldu.',
          h: '<div class="an-trap">Her<b> </b>şey ✓ · <span class="an-bad-t">Herşey</span> ✗ · hiçbir<b> </b>şey ✓ · <span class="an-bad-t">hiç bir</span> ✗</div>' },
        { s: 'Bir püf noktası daha: “-ıver, -ebil, -akal” ile kurulan fiiller bitişik yazılır. Gidiverdi, okuyabilmek, bakakaldı.', v: 'Bir püf noktası daha: ıver, ebil, akal ile kurulan fiiller bitişik yazılır. Gidiverdi, okuyabilmek, bakakaldı.',
          h: '<div class="an-rule">gid<span class="an-ek">iver</span>di · oku<span class="an-ek">yabil</span>mek · bak<span class="an-ek">akal</span>dı → <b>bitişik</b></div>' }
      ] },

    { t: 'Daha neler bitişik, neler ayrı?',
      base: '<table class="an-tbl"><tr><th>Bitişik</th><th>Ayrı</th></tr>' +
        '<tr class="rv h1"><td>öğretmenevi · depremzede · hayvansever · akşamüstü</td><td class="h1r">yurt içi · yasa dışı · hafta sonu</td></tr>' +
        '<tr class="rv h2"><td>masmavi · kıpkırmızı · sapasağlam (pekiştirme)</td><td>yavaş yavaş · art arda · yan yana (ikileme)</td></tr>' +
        '<tr class="rv h3"><td>kalemle · okulla · arkadaşıyla (ile)</td><td>limon sarısı · açık mavi (renk)</td></tr></table>',
      steps: [
        { s: 'Birkaç küçük kural daha. -ev, -zede, -sever ile kurulanlar ve “akşamüstü” gibi yer bildirmeyen üstü, altı bitişik yazılır.',
          v: 'Birkaç küçük kural daha. Ev, zede, sever ile kurulanlar ve akşamüstü gibi yer bildirmeyen üstü, altı sözleri bitişik yazılır.', on: '.h1' },
        { s: 'Ama “içinde, dışında” anlamındaki iç ve dış ayrı yazılır: yurt içi, yasa dışı. Hafta sonu da ayrı.',
          v: 'Ama içinde, dışında anlamındaki iç ve dış ayrı yazılır: yurt içi, yasa dışı. Hafta sonu da ayrı.', mk: '.h1r' },
        { s: 'Pekiştirmeler bitişik yazılır: masmavi, sapasağlam. İkilemeler ise ayrı: yavaş yavaş, art arda, yan yana.', on: '.h2' },
        { s: '“ile” bitişince ünlü uyumuna uyar: kalemle, okulla, arkadaşıyla. Renk adları ise ayrı yazılır: limon sarısı, açık mavi.',
          v: 'İle bağlacı bitişince ünlü uyumuna uyar: kalemle, okulla, arkadaşıyla. Renk adları ise ayrı yazılır: limon sarısı, açık mavi.', on: '.h3' }
      ] },

    { t: 'Kaç yazım yanlışı var?',
      steps: [{ s: 'Bu iki cümlede kaç yazım yanlışı var? Bitişik ve ayrı yazılan sözlere dikkat. Sayıyı kaydırıcıyla seç.' }],
      ia: { tip: 'kaydir', q: '<p>“Herşey birden bire değişti; hiçbir şey eskisi gibi değildi. Birkaç arkadaşım fark etti ama kimse birşey demedi.”</p><p>Bu metinde <b>kaç yazım yanlışı</b> vardır?</p>',
        min: 0, max: 6, adim: 1, cevap: 3, tol: 0, birim: 'yanlış', etiket: [0, 1, 2, 3, 4, 5, 6],
        hint: '“şey” sözcüğü nasıl yazılır? “birdenbire” bitişik mi? “fark etmek”te ses olayı var mı?',
        hintV: 'Şey sözcüğü nasıl yazılır? Birdenbire bitişik mi yazılır? Fark etmek sözünde ses olayı var mı?',
        why: 'Üç yanlış: “Her şey” ve “bir şey” ayrı, “birdenbire” bitişik yazılır. “hiçbir şey”, “Birkaç” ve “fark etti” doğru yazılmış.',
        whyV: 'Üç yanlış var. Her şey ve bir şey ayrı yazılır; birdenbire ise bitişik. Hiçbir şey, birkaç ve fark etti doğru yazılmış.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>yazım yanlışı yoktur</b>?</p>',
        c: ['Yarışmada okulumuz 2’inci oldu.', 'Bu konuyu Türk Dil Kurumu’na sorduk.', 'Öğretmenimiz herkese ikişer kalem dağıttı.', 'Herşeyi zamanında yapmayı sever.'], a: 'C',
        hint: 'Sıra sayısının okunuşuna, kurum adına gelen eke ve “şey” sözcüğüne bak.',
        hintV: 'Sıra sayısının okunuşuna, kurum adına gelen eke ve şey sözcüğüne bak.',
        why: '“ikişer” üleştirme sayısı, doğru biçimde yazıyla yazılmış. A’da 2’nci olmalı; B’de kurum adına gelen ek kesmesiz yazılır: Kurumuna; D’de “her şey” ayrı yazılır.',
        whyV: 'İkişer bir üleştirme sayısı ve doğru biçimde yazıyla yazılmış. A’da iki rakamından sonra yalnızca nci gelmeli. B’de kurum adına gelen ek kesmesiz yazılır: Kurumuna. D’de ise her şey ayrı yazılır.' },
      steps: [{ s: 'Son soru, tam LGS kalıbında: yanlışı olmayanı bul. Her şıkkı kural kural denetle.', v: 'Son soru, tam LGS kalıbında: yanlışı olmayanı bul. Her şıkkı kural kural denetle.' }] }
  ]
};
