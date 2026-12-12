/* Adım Adım Anlatım · İngilizce · 7. Ünite Tourism (biçim: tools/ANLATIM.md)
   Altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i>; tools/anlatim_ses.py İngilizce sesle okur. */
(function () {
  var L = {
  title: 'Tourism: Tatil, Konaklama ve Deneyimler',
  desc: 'Tatil türleri, konaklama ve pansiyon tipleri, otelde rezervasyon ve şikâyet, havalimanı ve ulaşım tablosu, gezilecek yerler, dolaylı yorumlar, Have you ever…? ve been / gone, tercih kalıpları, soru kelimeleri, afiş okuma, gün–gece ve harita hesabı.',
  ozet: [
    'Konaklama: hotel, resort, hostel (ucuz, oda paylaşılır), guesthouse / B&amp;B, campsite. book (rezervasyon) · fully booked (dolu) · check in / check out.',
    'B&amp;B = sadece kahvaltı · <b>half board</b> = kahvaltı + akşam yemeği · <b>full board</b> = üç öğün · all-inclusive = her şey dâhil.',
    'Otelde: I’d like to book a double room · <b>I’m afraid</b> (= maalesef) we’re fully booked · Is breakfast included?',
    'Havalimanı: boarding pass, gate, departure ↔ arrival, delayed (rötarlı), cancelled (iptal), aisle / window seat. Tablo: önce bütçe, sonra süre.',
    'Gezi: sightseeing, landmark, must-see, souvenir (hatıra eşyası), itinerary (gezi programı), entrance fee, guided tour.',
    'Dolaylı yorum: It didn’t live up to my expectations (hayal kırıklığı) · I’d move there tomorrow (çok sevdi) · but’tan sonrası şikâyettir.',
    'Have you ever been to …? — Yes, I have. I <b>went</b> there two years ago. Zaman belliyse Past Simple. has <b>been</b> to (gidip döndü) ≠ has <b>gone</b> to (hâlâ orada).',
    'I’d rather <b>stay</b> (rather to / staying ✗) · prefer … <b>to</b> … (prefer … than ✗).',
    'How long → For three days · How many times → Twice · How far → About 5 km · How often → Every summer. 4 günlük tur = 3 gece.',
    'Afiş: “every spring” tarih değildir. Harita: km’leri topla, kamp sayısı = gece sayısı.'
  ],
  scenes: [
    { t: 'Tatil türleri',
      base: '<div class="an-grid"><div class="rv g1"><b>Seaside</b>swimming, sailing · Bodrum</div><div class="rv g2"><b>Cultural</b>museums, ruins · Ephesus</div><div class="rv g3"><b>Nature</b>camping, trekking · Uzungöl</div><div class="rv g4"><b>Winter</b>skiing · Uludağ</div><div class="rv g4"><b>City break</b>kısa şehir tatili</div><div class="rv g4"><b>Package tour</b>paket tur</div></div>',
      steps: [
        { s: 'Yedinci ünite [[Tourism]]. LGS’de en çok soru gelen ünitelerden biri. Sorular genelde gezi yazısı, ilan, tablo ve yorum üzerinden geliyor.' },
        { s: 'Tatil türleriyle başlayalım. Deniz tatili, yani [[seaside holiday]]: yüzme, yelken.', on: '.g1' },
        { s: 'Kültür tatili, [[cultural holiday]]: müzeler, antik kalıntılar.', on: '.g2' },
        { s: 'Doğa tatili, [[nature holiday]]: kamp ve doğa yürüyüşü.', on: '.g3' },
        { s: 'Bir de kış tatili, [[city break]] yani kısa şehir tatili ve [[package tour]] yani paket tur var.', on: '.g4' }
      ] },

    { t: 'Konaklama ve pansiyon tipleri',
      base: '<table class="an-tbl"><tr><th></th><th>breakfast</th><th>lunch</th><th>dinner</th></tr>' +
        '<tr class="rv b1"><td><b>B&amp;B</b></td><td>✓</td><td>✗</td><td>✗</td></tr>' +
        '<tr class="rv b2"><td><b>Half board</b></td><td>✓</td><td>✗</td><td>✓</td></tr>' +
        '<tr class="rv b3"><td><b>Full board</b></td><td>✓</td><td>✓</td><td>✓</td></tr>' +
        '<tr class="rv b4"><td><b>All-inclusive</b></td><td colspan="3">3 meals + snacks + drinks</td></tr></table>',
      steps: [
        { s: 'Konaklama yerleri: [[hotel]], [[resort]] yani tatil köyü, [[hostel]] yani gençlerin odayı paylaştığı ucuz yer, ve [[campsite]] kamp alanı.',
          h: '<div class="an-grid"><div><b>hotel</b>otel</div><div><b>resort</b>tatil köyü</div><div><b>hostel</b>ucuz, oda paylaşılır</div><div><b>guesthouse</b>pansiyon</div><div><b>campsite</b>kamp alanı</div><div><b>caravan</b>karavan</div></div>' },
        { s: 'Fiyata hangi yemekler dâhil? [[Bed and breakfast]]: sadece kahvaltı.', on: '.b1' },
        { s: '[[Half board]]: kahvaltı ve akşam yemeği. Öğle yemeği yok.', on: '.b2', mk: '.b2 td' },
        { s: '[[Full board]]: üç öğün de dâhil.', on: '.b3' },
        { s: '[[All-inclusive]]: üç öğün, atıştırmalıklar ve içecekler; her şey dâhil.', on: '.b4' },
        { s: 'Ve rezervasyon kelimeleri: [[book a room]], [[fully booked]] yani tamamen dolu, [[check in]] ve [[check out]].',
          h: '<div class="an-ex"><span class="an-l"><b>book</b> a room = rezervasyon yap · <b>fully booked</b> = boş oda yok</span><span class="an-l"><b>check in</b> = otele giriş · <b>check out</b> = otelden çıkış</span></div>' }
      ] },

    { t: 'Konaklama kelimelerini eşleştir',
      steps: [{ s: 'Konaklama ve pansiyon kelimelerini anlamlarıyla eşleştir. Hangi öğünün dâhil olduğuna çok dikkat et.' }],
      ia: { tip: 'eslestir', q: '<p>Her kelimeyi anlamıyla eşleştir.</p>', solBaslik: 'Kelime', sagBaslik: 'Anlam',
        sol: ['bed and breakfast', 'half board', 'full board', 'all-inclusive', 'hostel', 'fully booked'],
        sag: ['yalnız kahvaltı', 'kahvaltı + akşam', 'üç öğün', 'her şey dâhil', 'ucuz, oda paylaşılır', 'boş oda yok'],
        hint: '[[Half board]] ile [[full board]] karışmasın: biri iki öğün, öteki üç öğün. [[Fully booked]] bir otel durumu.',
        why: '[[Bed and breakfast]] yalnız kahvaltı, [[half board]] kahvaltı ve akşam yemeği, [[full board]] üç öğün, [[all-inclusive]] her şey dâhil. [[Hostel]] ucuz ve paylaşımlı, [[fully booked]] tamamen dolu.' } },

    { t: 'Otelde: rezervasyon ve şikâyet',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Otelde misafir ile görevlinin konuşması">' +
        '<g class="rv ho1"><rect x="6" y="4" width="244" height="44" rx="10" class="box"/><path d="M20 47 L32 47 L16 56 Z" class="box"/><text x="16" y="22" font-size="12"><tspan font-weight="700" class="acc">Guest:</tspan> I’d like to book a double</text><text x="16" y="39" font-size="12">room for three nights.</text></g>' +
        '<g class="rv ho2"><rect x="90" y="62" width="244" height="30" rx="10" class="boxa"/><path d="M318 91 L306 91 L324 100 Z" class="boxa"/><text x="100" y="82" font-size="12"><tspan font-weight="700" class="acc">Hotel:</tspan> I’m afraid we’re fully booked.</text></g>' +
        '<g class="rv ho3"><rect x="6" y="106" width="290" height="30" rx="10" class="box"/><path d="M20 135 L32 135 L16 144 Z" class="box"/><text x="16" y="126" font-size="12"><tspan font-weight="700" class="acc">Guest:</tspan> The air conditioner isn’t working.</text></g>' +
        '<g class="rv ho4"><rect x="90" y="150" width="244" height="44" rx="10" class="boxa"/><path d="M318 193 L306 193 L324 200 Z" class="boxa"/><text x="100" y="168" font-size="12"><tspan font-weight="700" class="acc">Hotel:</tspan> I’m terribly sorry. I’ll</text><text x="100" y="185" font-size="12">send someone right away.</text></g></svg>',
      steps: [
        { s: 'Otelde oda ayırtmak için: [[I’d like to book a double room for three nights.]] [[Double room]] çift kişilik, [[single room]] tek kişilik oda.', on: '.ho1' },
        { s: 'Otel doluysa görevli şöyle der: [[I’m afraid we’re fully booked.]] Buradaki [[I’m afraid]] korkuyorum değil, maalesef demek.', on: '.ho2' },
        { s: 'Bir sorun varsa misafir şikâyet eder: [[The air conditioner isn’t working.]] Klima çalışmıyor.', on: '.ho3' },
        { s: 'Görevli özür diler ve çözüm sunar: [[I’m terribly sorry. I’ll send someone right away.]]', on: '.ho4' },
        { s: 'Bilgi sormak için de şu kalıplar var: [[Is breakfast included?]] [[What time is check-out?]] [[How much is the entrance fee?]]',
          h: '<div class="an-ex"><span class="an-l">Is breakfast <b>included</b>? → Kahvaltı dâhil mi?</span><span class="an-l">What time is <b>check-out</b>? · How much is the <b>entrance fee</b>?</span></div>' }
      ] },

    { t: 'Havalimanı ve ulaşım',
      steps: [
        { s: 'Ulaşım: [[by plane]], [[by bus]], [[by train]]. Ama yürüyerek derken [[on foot]] denir.',
          h: '<table class="an-tbl"><tr class="rv t1"><td><b>boarding pass · gate</b></td><td>biniş kartı · kapı</td></tr>' +
             '<tr class="rv t1"><td><b>departure ↔ arrival</b></td><td>kalkış ↔ varış</td></tr>' +
             '<tr class="rv t2"><td><b>on time · delayed · cancelled</b></td><td>zamanında · rötarlı · iptal</td></tr>' +
             '<tr class="rv t3"><td><b>window seat · aisle seat</b></td><td>cam kenarı · koridor</td></tr>' +
             '<tr class="rv t3"><td><b>luggage · one-way · return</b></td><td>bagaj · tek yön · gidiş-dönüş</td></tr></table>' },
        { s: 'Havalimanında: [[boarding pass]] biniş kartı, [[gate]] kapı. [[Departure]] kalkış, [[arrival]] varış.', on: '.t1' },
        { s: 'Kalkış tablosunda [[delayed]] rötarlı, [[cancelled]] iptal demek. Saat hesaplarken bunları kaçırma.', on: '.t2' },
        { s: 'Koltuk: [[window seat]] cam kenarı, [[aisle seat]] koridor. Bilet: [[one-way]] tek yön, [[return]] gidiş dönüş.', on: '.t3' }
      ] },

    { t: 'Kalkış tablosunu oku',
      steps: [{ s: 'Havalimanındaki kalkış tablosuna bak. Yazan saatte kalkmayacak uçuşları bul ve dokun, sonra Kontrol et’e bas.' }],
      ia: { tip: 'gorselsec', q: '<p><b>DEPARTURES</b> · Yazan saatte <b>kalkmayacak</b> uçuşlara dokun.</p>', dogru: ['f2', 'f3'],
        svg: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Kalkış tablosu">' +
          '<g data-b="f1" aria-label="Rome"><rect x="10" y="8" width="320" height="40" rx="9" class="box"/><text x="22" y="33" font-size="14">10:15  Rome</text><text x="318" y="33" font-size="14" text-anchor="end">Boarding</text></g>' +
          '<g data-b="f2" aria-label="Paris"><rect x="10" y="54" width="320" height="40" rx="9" class="box"/><text x="22" y="79" font-size="14">10:40  Paris</text><text x="318" y="79" font-size="14" text-anchor="end">Delayed 11:30</text></g>' +
          '<g data-b="f3" aria-label="London"><rect x="10" y="100" width="320" height="40" rx="9" class="box"/><text x="22" y="125" font-size="14">11:00  London</text><text x="318" y="125" font-size="14" text-anchor="end">Cancelled</text></g>' +
          '<g data-b="f4" aria-label="Berlin"><rect x="10" y="146" width="320" height="40" rx="9" class="box"/><text x="22" y="171" font-size="14">11:20  Berlin</text><text x="318" y="171" font-size="14" text-anchor="end">On time</text></g></svg>',
        hint: '[[Boarding]] yolcular uçağa biniyor, [[on time]] zamanında demek. Rötarlı ya da iptal olan uçuşlar hangileri?',
        why: 'Paris uçuşu rötarlı, on bir buçukta kalkacak. Londra uçuşu iptal. Roma ve Berlin uçuşları zamanında.' } },

    { t: 'Ulaşım tablosu: bütçe ve süre',
      base: '<svg class="an-svg" viewBox="0 0 340 170" role="img" aria-label="Ulaşım tablosu: otobüs 450 TL 6 saat, uçak 900 TL 1 saat, tren 300 TL 9 saat, araba 600 TL 5 saat">' +
        '<text x="14" y="16" font-size="11" class="mut">by …</text><text x="180" y="16" font-size="11" text-anchor="middle" class="mut">price</text><text x="276" y="16" font-size="11" text-anchor="middle" class="mut">time</text>' +
        '<g class="rv tr0"><rect x="4" y="24" width="332" height="30" rx="7" class="box tb"/><text x="14" y="44" font-size="13" font-weight="700">🚌 bus</text><text x="180" y="44" font-size="13" text-anchor="middle">450 TL</text><text x="276" y="44" font-size="13" text-anchor="middle">6 hours</text>' +
        '<rect x="4" y="60" width="332" height="30" rx="7" class="box"/><text x="14" y="80" font-size="13" font-weight="700">✈ plane</text><text x="180" y="80" font-size="13" text-anchor="middle">900 TL</text><text x="276" y="80" font-size="13" text-anchor="middle">1 hour</text>' +
        '<rect x="4" y="96" width="332" height="30" rx="7" class="box"/><text x="14" y="116" font-size="13" font-weight="700">🚆 train</text><text x="180" y="116" font-size="13" text-anchor="middle">300 TL</text><text x="276" y="116" font-size="13" text-anchor="middle">9 hours</text>' +
        '<rect x="4" y="132" width="332" height="30" rx="7" class="box"/><text x="14" y="152" font-size="13" font-weight="700">🚗 car</text><text x="180" y="152" font-size="13" text-anchor="middle">600 TL</text><text x="276" y="152" font-size="13" text-anchor="middle">5 hours</text></g>' +
        '<path class="st2 dr x1" d="M10 75 L330 75"/><path class="st2 dr x1" d="M10 147 L330 147"/></svg>',
      steps: [
        { s: 'Tablo sorularında şartlar verilir. Ali’nin beş yüz lirası var ve gideceği yere en kısa sürede varmak istiyor.', on: '.tr0' },
        { s: 'Önce bütçeyle ele: uçak dokuz yüz, araba altı yüz lira. İkisi de beş yüzü aşıyor.', on: '.x1' },
        { s: 'Kalan iki araçtan süresi en kısa olanı seç: otobüs altı saat, tren dokuz saat. Cevap otobüs, yani [[by bus]].', mk: '.tb' },
        { s: 'En hızlısı uçak ama bütçeyi aşıyor. En ucuzu tren ama en yavaşı. Şartları sırayla uygula!',
          h: '<div class="an-trap">En hızlı ≠ cevap · en ucuz ≠ cevap → önce <b>bütçe</b>, sonra <b>süre</b>.</div>' }
      ] },

    { t: 'Gezilecek yerler',
      base: '<div class="an-grid"><div class="rv s1"><b>sightseeing</b>gezip görmek</div><div class="rv s1"><b>landmark</b>simge yapı</div><div class="rv s1"><b>must-see</b>mutlaka görülmeli</div>' +
        '<div class="rv s2"><b>souvenir</b>hatıra eşyası</div><div class="rv s2"><b>itinerary</b>gezi programı</div><div class="rv s2"><b>guided tour</b>rehberli tur</div>' +
        '<div class="rv s3"><b>ruins</b>kalıntılar</div><div class="rv s3"><b>local cuisine</b>yöresel mutfak</div><div class="rv s3"><b>entrance fee</b>giriş ücreti</div></div>',
      steps: [
        { s: 'Gezmek [[go sightseeing]]. Bir şehrin simgesi [[landmark]]. Mutlaka görülmesi gereken yer [[a must-see]].', on: '.s1' },
        { s: 'Bu üçünü çok iyi bil: [[souvenir]] hatıra eşyası, [[itinerary]] gezi programı, [[guided tour]] rehberli tur.', on: '.s2' },
        { s: 'Ve [[ruins]] kalıntılar, [[local cuisine]] yöresel mutfak, [[entrance fee]] giriş ücreti.', on: '.s3' }
      ] },

    { t: 'Kelimeleri gruplara ayır',
      steps: [{ s: 'Dokuz turizm kelimesini üç kutuya ayır: konaklama, ulaşım ve gezi. Önce kelimeye, sonra kutusuna dokun.' }],
      ia: { tip: 'grup', q: '<p>Her kelimeyi doğru kutuya yerleştir.</p>', gruplar: ['Konaklama', 'Ulaşım', 'Gezi'],
        ogeler: [{ m: 'hostel', g: 0 }, { m: 'campsite', g: 0 }, { m: 'resort', g: 0 },
          { m: 'boarding pass', g: 1 }, { m: 'aisle seat', g: 1 }, { m: 'one-way ticket', g: 1 },
          { m: 'souvenir', g: 2 }, { m: 'guided tour', g: 2 }, { m: 'landmark', g: 2 }],
        hint: '[[Resort]] tatil köyü, [[aisle seat]] koridor koltuğu, [[souvenir]] hatıra eşyası, [[landmark]] bir şehrin simgesi demek.',
        why: 'Kalınan yerler: [[hostel]], [[campsite]], [[resort]]. Yolculuk: [[boarding pass]], [[aisle seat]], [[one-way ticket]]. Gezi: [[souvenir]], [[guided tour]], [[landmark]].' } },

    { t: 'Ara soru', cp: {
        q: '<p>Ada is looking for a hotel. She wants <b>breakfast and dinner</b> in the price, but she will have <b>lunch outside</b> every day.</p><p>Which option is the best for her?</p>',
        c: ['All-inclusive', 'Full board', 'Half board', 'Bed and breakfast'], a: 'C',
        hint: 'Kahvaltı ve akşam yemeği dâhil, öğle yemeği dâhil değil. Tablodaki hangi satır?',
        why: '[[Half board]] kahvaltı ve akşam yemeğini kapsar, öğle yemeğini kapsamaz. Tam Ada’nın istediği.' },
      steps: [{ s: 'Pansiyon tiplerini hatırla.' }] },

    { t: 'Yerleri betimlemek ve dolaylı yorum',
      steps: [
        { s: 'Olumlu sıfatlar: [[breathtaking]] nefes kesici, [[magnificent]] görkemli, [[peaceful]] huzurlu, [[well worth visiting]] görmeye değer.',
          h: '<table class="an-tbl"><tr><th>👍</th><th>👎</th></tr><tr><td>breathtaking · stunning · magnificent · peaceful · mouth-watering · well worth visiting</td><td class="ng">crowded · noisy · overpriced · disappointing · dirty</td></tr></table>' },
        { s: 'Olumsuzlar: [[crowded]] kalabalık, [[noisy]] gürültülü, [[overpriced]] fiyatına göre pahalı, [[disappointing]] hayal kırıklığı.', mk: '.ng' },
        { s: 'Şimdi dikkat. Yorumlar çoğu zaman duyguyu doğrudan söylemez. [[It didn’t live up to my expectations.]] Beklentimi karşılamadı, yani hayal kırıklığı.',
          h: '<div class="an-trap">“It didn’t live up to my expectations.” → <b>disappointed</b> 👎<br><span class="mv">“I’d move there tomorrow if I could.” → <b>loved it</b> 👍</span></div>' },
        { s: '[[I’d move there tomorrow if I could.]] Elimde olsa yarın oraya taşınırdım. Yani çok sevmiş.', mk: '.mv' },
        { s: 'Ve [[but]] kelimesine dikkat: [[The view was breathtaking, but the walls were thin.]] [[But]] sonrası şikâyettir.',
          h: '<div class="an-ex"><span class="an-l">The view was breathtaking 👍, <b>but</b> <span class="an-w">the walls were thin</span> 👎</span></div>' },
        { s: '[[It was the greatest tour in my life]] ile [[It was the best tour I have ever had]] aynı anlamdadır. 2026 LGS’de bu eşleştirme soruldu.',
          h: '<div class="an-rule">the <b>greatest</b> tour <b>in my life</b> = the <b>best</b> tour I have <b>ever</b> had 👍<br>I wouldn’t want to live in another city. → çok seviyor 👍</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Tourists wrote reviews about a hotel in Kapadokya.</p><p><b>Ali:</b> The view from my room was breathtaking.<br><b>Ece:</b> To be honest, it didn’t live up to my expectations.<br><b>Can:</b> I’d come back tomorrow if I could.<br><b>Su:</b> It’s well worth visiting, especially at sunrise.</p><p>Who is <b>disappointed</b> with the hotel?</p>',
        c: ['Ali', 'Can', 'Su', 'Ece'], a: 'D',
        hint: 'Beklentisinin karşılanmadığını söyleyen kim?',
        why: 'Ece [[it didn’t live up to my expectations]] diyor; yani otel beklentisini karşılamamış, hayal kırıklığına uğramış. Diğerleri çok memnun.' },
      steps: [{ s: 'Dolaylı yorumu yakala.' }] },

    { t: 'Deneyim anlatmak: Have you ever…?',
      steps: [
        { s: 'Hayatımızın herhangi bir anındaki seyahat deneyimini anlatırken [[have]] ya da [[has]] ve fiilin üçüncü hâli kullanılır.',
          h: '<div class="an-rule"><b>have / has + V3</b> · soruda <b>ever</b> (hiç), olumsuzda <b>never</b></div>' },
        { s: 'Soru: [[Have you ever been to Mardin?]] Hiç Mardin’e gittin mi?',
          h: '<table class="an-tbl"><tr class="rv p1"><td>Have you ever been to Mardin?</td><td>Yes, I have. I’ve been there twice.</td></tr>' +
             '<tr class="rv p2"><td>Has she ever tried kibbeh?</td><td>No, she hasn’t. She’s never tried it.</td></tr>' +
             '<tr class="rv p3"><td>How many times have you visited İzmir?</td><td>Once. / Twice. / Many times.</td></tr></table>', on: '.p1' },
        { s: 'Cevap: [[Yes, I have. I’ve been there twice.]] Ya da olumsuz: [[No, she hasn’t. She’s never tried it.]]', on: '.p2' },
        { s: 'Kaç kez gittiğini sormak için: [[How many times have you visited İzmir?]] Cevap [[Twice]].', on: '.p3' },
        { s: 'Sık kullanılan üçüncü hâller: [[be, been]], [[go, gone]], [[see, seen]], [[eat, eaten]], [[fly, flown]].',
          h: '<div class="an-grid"><div><b>been</b>be</div><div><b>gone</b>go</div><div><b>seen</b>see</div><div><b>eaten</b>eat</div><div><b>flown</b>fly</div><div><b>visited</b>visit</div></div>' }
      ] },

    { t: 'Deneyim diyaloğunu tamamla',
      steps: [{ s: 'Kısa bir deneyim diyaloğu. Üç boşluğu doğru kartlarla doldur.' }],
      ia: { tip: 'bosluk', q: '<p>Diyaloğu tamamla.</p>',
        metin: '<b>Ece:</b> Have you ever [_] to Mardin?<br><b>Arda:</b> Yes, I [_]. I’ve been there [_].',
        secenek: ['been', 'go', 'have', 'did', 'twice', 'ago'], cevap: ['been', 'have', 'twice'],
        hint: '[[Have you ever]] sorusunda fiilin üçüncü hâli gelir. Kısa cevap soruyla aynı yardımcı fiili kullanır. Kaç kez gittiğini hangi kelime söyler?',
        why: '[[Have you ever been]], cevabı [[Yes, I have]]. [[I’ve been there twice]]: iki kez gittim. [[Ago]] ise geçmiş zamanla kullanılır, burada olmaz.' } },

    { t: 'been mi, gone mu?',
      base: '<svg class="an-svg" viewBox="0 0 340 168" role="img" aria-label="has been: gidip döndü; has gone: hâlâ orada">' +
        '<text x="84" y="18" font-size="13" font-weight="700" text-anchor="middle" class="acc rv n1">He has BEEN to Antalya.</text>' +
        '<rect x="14" y="30" width="54" height="30" rx="7" class="boxa rv n1"/><text x="41" y="50" font-size="12" text-anchor="middle" class="rv n1">HOME</text>' +
        '<rect x="104" y="30" width="60" height="30" rx="7" class="box rv n1"/><text x="134" y="50" font-size="12" text-anchor="middle" class="rv n1">Antalya</text>' +
        '<path class="st dr n1" d="M70 40 L102 40"/><path class="st dr n1" d="M102 52 L70 52"/>' +
        '<text x="84" y="80" font-size="11.5" text-anchor="middle" class="mut rv n1">gitti ve döndü (deneyim)</text>' +
        '<text x="256" y="104" font-size="13" font-weight="700" text-anchor="middle" class="rv n2">He has GONE to Antalya.</text>' +
        '<rect x="186" y="116" width="54" height="30" rx="7" class="box rv n2"/><text x="213" y="136" font-size="12" text-anchor="middle" class="rv n2">HOME</text>' +
        '<rect x="276" y="116" width="60" height="30" rx="7" class="boxa rv n2"/><text x="306" y="136" font-size="12" text-anchor="middle" class="rv n2">Antalya</text>' +
        '<path class="st2 dr n2" d="M242 131 L274 131"/>' +
        '<text x="256" y="162" font-size="11.5" text-anchor="middle" class="mut rv n2">gitti, hâlâ orada</text></svg>',
      steps: [
        { s: 'İki cümle çok benzer ama anlamları farklı. [[He has been to Antalya.]] Antalya’ya gitti ve geri döndü. Bu bir deneyim.', on: '.n1' },
        { s: '[[He has gone to Antalya.]] Gitti ve henüz dönmedi. Şu an Antalya’da ya da yolda.', on: '.n2' }
      ] },

    { t: 'Tuzak: zaman belliyse geçmiş zaman',
      steps: [
        { s: 'Şimdi çok dikkat. Zaman belliyse, yani [[last summer]], [[two years ago]], [[in 2023]] gibi bir ifade varsa, geçmiş zaman kullanılır.',
          h: '<div class="an-ex"><span class="an-l zt1"><span class="an-ok-t">I went there last spring.</span> ✓</span><span class="an-l zt2"><span class="an-bad-t">I have been there last spring.</span> ✗</span></div>' },
        { s: '[[I went there last spring]] doğru. Ama [[I have been there last spring]] yanlış.', mk: '.zt1,.zt2' },
        { s: 'Tipik diyalog şöyledir: [[Have you ever been to Kars? Yes, I have. I went there two years ago.]]',
          h: '<div class="an-rule">Soru → <b>Have you ever…?</b> · Cevap → <b>Yes, I have.</b> · Ayrıntı → <b>Past Simple</b> (went, stayed, saw)</div>' },
        { s: 'Ve tercih kalıplarında fiil biçimine dikkat: [[I’d rather stay]] doğru; [[prefer]] ile de [[to]] gelir, [[than]] gelmez.',
          h: '<div class="an-trap">I’d rather <span class="an-bad-t">to stay</span> ✗ · I’d rather <span class="an-bad-t">staying</span> ✗ · I’d rather <b>stay</b> ✓<br>I prefer camping <b>to</b> staying at a hotel ✓</div>' }
      ] },

    { t: 'been, gone ve zaman tuzağı',
      steps: [{ s: 'Her ifadeye karar ver: doğru mu, yanlış mı? Gidip döndü mü, hâlâ orada mı? Zaman belli mi?' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: '“He has gone to Antalya.” → Şu an evinde.', d: false, a: 'gone: gitti, henüz dönmedi.' },
          { m: '“She has been to Rome twice.” → Roma’ya iki kez gidip döndü.', d: true, a: 'been: gidip dönmek, deneyim.' },
          { m: '“I have been there last spring.” doğru bir cümle.', d: false, a: 'Zaman belli: I went there last spring.' },
          { m: '“I went to Kars two years ago.” doğru bir cümle.', d: true, a: 'two years ago → geçmiş zaman.' }],
        hint: '[[Been]] ile [[gone]] arasındaki fark dönüp dönmemek. [[Last spring]] gibi belli bir zaman varsa hangi zaman kullanılır?',
        why: '[[Gone]] hâlâ orada ya da yolda demek; [[been]] gidip dönmek. Zaman belliyse [[have been]] değil, geçmiş zaman kullanılır: [[I went there]].' } },

    { t: 'Soru kelimeleri',
      base: '<table class="an-tbl"><tr><th>Soru</th><th>Cevap</th></tr>' +
        '<tr class="rv w1"><td>How long did you stay?</td><td>For three days.</td></tr>' +
        '<tr class="rv w2"><td>How many times …?</td><td>Twice.</td></tr>' +
        '<tr class="rv w3"><td>How far is it?</td><td>About 5 km.</td></tr>' +
        '<tr class="rv w4"><td>How often …?</td><td>Every summer.</td></tr>' +
        '<tr class="rv w5"><td>How did you get there?</td><td>By bus.</td></tr></table>',
      steps: [
        { s: 'Gezi diyaloglarında cevaba bakıp soruyu bulma sorusu çok çıkar. [[How long]] süre: [[For three days]].', on: '.w1' },
        { s: '[[How many times]] sayı: [[Twice]]. [[How far]] mesafe: [[About five kilometres]].', on: '.w2,.w3' },
        { s: '[[How often]] sıklık: [[Every summer]]. [[How did you get there?]] ulaşım: [[By bus]].', on: '.w4,.w5' }
      ] },

    { t: 'Gezi diyaloğunu sırala',
      steps: [{ s: 'Bir gezi diyaloğunun satırları karışmış. Her satır bir öncekine cevap veriyor. Baştan sona sırala.' }],
      ia: { tip: 'sirala', q: '<p>Diyaloğu baştan sona sırala.</p>', ust: 'ilk satır', alt: 'son satır',
        ogeler: ['Have you ever been to Kars?', 'Yes, I went there last winter.', 'How did you get there?', 'By train. It took a whole day!', 'A whole day? That’s long!'],
        hint: 'Diyalog [[Have you ever]] sorusuyla başlar. [[By train]] hangi sorunun cevabı? [[A whole day]] diye şaşıran kişi neye şaşırıyor?',
        why: 'Önce deneyim sorulur, cevapta zaman belli olduğu için geçmiş zaman gelir. Sonra ulaşım sorulur: [[By train]]. En sonda da yolculuğun süresine şaşırılır.' } },

    { t: 'İlan ve afiş okuma',
      base: '<svg class="an-svg" viewBox="0 0 340 188" role="img" aria-label="Uçurtma festivali afişi">' +
        '<rect x="10" y="4" width="320" height="178" rx="14" class="boxa rv af0"/><text x="170" y="36" font-size="18" font-weight="700" text-anchor="middle" class="acc rv af0">KITE FESTIVAL</text>' +
        '<text x="170" y="64" font-size="12" text-anchor="middle" class="rv af1"><tspan class="afs" font-weight="700">Every spring</tspan>, thousands of people</text>' +
        '<text x="170" y="82" font-size="12" text-anchor="middle" class="rv af1">come to Çeşme to fly colourful kites.</text>' +
        '<text x="170" y="110" font-size="12" text-anchor="middle" class="rv af2">Entrance: free · Food stalls · Live music</text>' +
        '<text x="170" y="146" font-size="13" font-weight="700" text-anchor="middle" class="rv af3">Join us for a great family day!</text>' +
        '<text x="170" y="168" font-size="11" text-anchor="middle" class="mut rv af3">Bring your own kite or buy one here.</text></svg>',
      steps: [
        { s: 'İlan ve afiş sorularında genelde şu sorulur: Hangi bilgi verilmemiştir? Bu afişi birlikte tarayalım.', on: '.af0' },
        { s: 'Yer var: Çeşme. Festivalin türü de belli: uçurtma festivali. Giriş ücretsiz; yemek ve müzik de var.', on: '.af1,.af2' },
        { s: 'Peki tarih? [[Every spring]] sadece ne sıklıkla olduğunu söyler. Gün ya da ay yok; yani tarih verilmemiş!', mk: '.afs' },
        { s: '[[Family day]] ifadesi aileyle gidilebileceğini gösterir. Afişte cevabı olmayan soru, doğru şıktır.', on: '.af3',
          h: '<div class="an-trap"><b>Every year / every spring</b> bir tarih değildir. Tarih için gün, ay ya da yıl gerekir.</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p><b>Summer Camp at Lake Abant</b><br>Join us for a week of canoeing, trekking and camping! The camp is for <b>children aged 10–14</b>. The price includes <b>all meals</b> and a tent. Bring your own sleeping bag.</p><p>Which question can <b>NOT</b> be answered according to the poster?</p>',
        c: ['When does the camp start?', 'Who can join the camp?', 'Is food included in the price?', 'What activities are there?'], a: 'A',
        hint: 'Her soruyu afişte tek tek ara: yaş, yemek, etkinlikler. Hangisinin cevabı afişte yazmıyor?',
        why: 'Yaş aralığı, yemeklerin dâhil olduğu ve etkinlikler afişte var. [[A week]] sadece süreyi söyler; kampın ne zaman başladığı yazmıyor.' },
      steps: [{ s: 'Her soruyu afişte ara.' }] },

    { t: 'Gün–gece hesabı ve tablo soruları',
      base: '<svg class="an-svg" viewBox="0 0 340 86" role="img" aria-label="Çarşamba, perşembe, cuma, cumartesi: dört gün, üç gece">' +
        '<g class="rv dn1"><rect x="14" y="6" width="66" height="30" rx="7" class="box"/><text x="47" y="26" font-size="13" text-anchor="middle">☀ Çar</text>' +
        '<rect x="96" y="6" width="66" height="30" rx="7" class="box"/><text x="129" y="26" font-size="13" text-anchor="middle">☀ Per</text>' +
        '<rect x="178" y="6" width="66" height="30" rx="7" class="box"/><text x="211" y="26" font-size="13" text-anchor="middle">☀ Cum</text>' +
        '<rect x="260" y="6" width="66" height="30" rx="7" class="box"/><text x="293" y="26" font-size="13" text-anchor="middle">☀ Cmt</text></g>' +
        '<g class="rv dn2"><rect x="62" y="46" width="52" height="28" rx="7" class="boxa"/><text x="88" y="65" font-size="12" text-anchor="middle">🌙 1</text>' +
        '<rect x="144" y="46" width="52" height="28" rx="7" class="boxa"/><text x="170" y="65" font-size="12" text-anchor="middle">🌙 2</text>' +
        '<rect x="226" y="46" width="52" height="28" rx="7" class="boxa"/><text x="252" y="65" font-size="12" text-anchor="middle">🌙 3</text></g></svg>',
      steps: [
        { s: 'Şimdi hesap tuzağı. Çarşamba sabah başlayıp cumartesi biten bir tur dört gün sürer, ama konaklama üç gecedir.', on: '.dn1,.dn2',
          h: '<div class="an-trap"><b>Çar → Cmt:</b> 4 gün · konaklama <b>3 gece</b> (Çar, Per, Cum geceleri). “3 nights” ≠ “3 days”</div>' },
        { s: 'Tablo sorularında da şartları sırayla uygula. Önce bütçeyle ele, sonra süreye bak.',
          h: '<div class="an-tip">“70 TL’si var, en kısa sürede varmak istiyor” → önce fiyatı 70 TL’yi aşanları ele, kalanlardan en kısa süreyi seç.</div>' },
        { s: 'İlan ve afiş sorularında da “hangi soru cevaplanamaz” diye sorulur. Metinde olmayan bilgi doğru cevaptır.' }
      ] },

    { t: 'Harita soruları: kilometre ve gece',
      base: '<svg class="an-svg" viewBox="0 0 340 156" role="img" aria-label="Yürüyüş rotası: başlangıç, kamp 1, kamp 2, bitiş; 12, 18 ve 10 kilometre">' +
        '<path class="st dr mp1" d="M24 118 L110 46 L220 110 L316 40"/>' +
        '<g class="rv mp1"><circle cx="24" cy="118" r="7" class="boxa"/><text x="8" y="146" font-size="11">Start: Fri, 8 a.m.</text>' +
        '<circle cx="110" cy="46" r="7" class="boxa mc"/><text x="110" y="30" font-size="12" font-weight="700" text-anchor="middle">⛺ Camp 1</text>' +
        '<circle cx="220" cy="110" r="7" class="boxa mc"/><text x="220" y="136" font-size="12" font-weight="700" text-anchor="middle">⛺ Camp 2</text>' +
        '<circle cx="316" cy="40" r="7" class="boxa"/><text x="332" y="22" font-size="11" text-anchor="end">Finish: Sun</text></g>' +
        '<g class="rv mp2"><text x="56" y="76" font-size="12" font-weight="700" text-anchor="middle" class="acc">12 km</text><text x="176" y="68" font-size="12" font-weight="700" text-anchor="middle" class="acc">18 km</text><text x="284" y="92" font-size="12" font-weight="700" text-anchor="middle" class="acc">10 km</text></g></svg>',
      steps: [
        { s: 'Harita sorularında bir yürüyüş rotası verilir. Bölümleri ve kamp alanlarını tek tek oku.', on: '.mp1' },
        { s: 'Toplam mesafe için bölümleri topla: on iki, on sekiz ve on. Toplam kırk kilometre.', on: '.mp2',
          h: '<div class="an-ex"><span class="an-l">12 + 18 + 10 = <b>40 km</b></span></div>' },
        { s: 'Her kamp alanında bir gece kalınır: iki kamp, iki gece. Cuma başlayıp pazar biten yürüyüş de üç gün, iki gece eder.', mk: '.mc' },
        { s: 'Şıklardaki [[always]], [[never]], [[less than]] gibi kelimeleri sayıyla kontrol et. 2025 LGS’de böyle bir harita soruldu.',
          h: '<div class="an-trap">“The route is <b>less than</b> 50 km.” → 40 km ✓ · “You stay at a campsite for <b>three</b> nights.” → 2 gece ✗</div>' }
      ] },

    { t: 'Kaç gece?',
      steps: [{ s: 'Gün ile gece sayısını karıştırma. Turun kaç gece konaklama içerdiğini bul ve kaydırıcıyla işaretle.' }],
      ia: { tip: 'kaydir', q: '<p>The tour starts on <b>Thursday morning</b> and ends on <b>Monday evening</b>. You stay at a hotel every night of the tour.</p><p>How many nights do you stay at the hotel?</p>',
        min: 0, max: 10, adim: 1, cevap: 4, tol: 0, birim: 'nights', etiket: [0, 2, 4, 6, 8, 10],
        hint: 'Önce günleri say: perşembeden pazartesiye. Gece sayısı gün sayısından bir eksik olur.',
        why: 'Perşembe, cuma, cumartesi, pazar ve pazartesi beş gündür. Perşembe, cuma, cumartesi ve pazar geceleri otelde kalınır: dört gece.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>Black Sea Tour</b><br>The tour starts on <b>Wednesday morning</b> and ends on <b>Saturday evening</b>. You stay at a hotel every night of the tour. The hotel costs <b>1,000 TL per night</b>.</p><p>How much does the hotel cost in total?</p>',
        c: ['2,000 TL', '3,000 TL', '4,000 TL', '5,000 TL'], a: 'B',
        hint: 'Gün sayısını değil, gece sayısını say. Cumartesi akşamı tur bitiyor.',
        why: 'Tur dört gün sürüyor ama geceler çarşamba, perşembe ve cuma; yani üç gece. Üç çarpı bin, üç bin lira.' },
      steps: [{ s: 'Günleri değil, geceleri say.' }] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. [[Half board]] kahvaltı ve akşam yemeği. [[Souvenir]] hatıra eşyası, [[itinerary]] gezi programı.' },
        { s: '[[It didn’t live up to my expectations]] hayal kırıklığı. [[But]] sonrası şikâyettir.' },
        { s: '[[Have you ever been]] deneyim sorar. Zaman belliyse geçmiş zaman. [[Been]] gidip döndü, [[gone]] hâlâ orada.' },
        { s: 'Ve dört günlük tur üç gece demek. İyi yolculuklar, bir sonraki ünitede görüşürüz!' }
      ] }
  ]
  };
  var en = function (t) { return typeof t === 'string' ? t.replace(/\[\[(.+?)\]\]/g, '<i lang="en">$1</i>') : t; };
  L.scenes.forEach(function (sc) {
    (sc.steps || []).forEach(function (st) { st.s = en(st.s); });
    if (sc.cp) { sc.cp.why = en(sc.cp.why); sc.cp.hint = en(sc.cp.hint); }
    if (sc.ia) { sc.ia.q = en(sc.ia.q); sc.ia.why = en(sc.ia.why); sc.ia.hint = en(sc.ia.hint); }
  });
  // son “Akılda kalsın” sahnesi: özet maddeleri adım adım belirir
  var last = L.scenes[L.scenes.length - 1];
  if (last && !last.base && !last.cp) {
    var ns = last.steps.length;
    last.base = '<div class="an-ex">' + L.ozet.map(function (o, i) { return '<span class="an-l rv oz' + Math.floor(i * ns / L.ozet.length) + '">' + o + '</span>'; }).join('') + '</div>';
    last.steps.forEach(function (st, k) { st.on = '.oz' + k; });
  }
  (window.LGS_AN = window.LGS_AN || {})['ing-tourism'] = L;
})();
