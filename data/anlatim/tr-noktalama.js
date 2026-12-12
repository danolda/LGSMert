/* Adım Adım Anlatım · Türkçe · Noktalama İşaretleri (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-noktalama'] = {
  title: 'Noktalama İşaretleri',
  desc: 'Nokta, virgül, noktalı virgül, iki nokta, üç nokta, soru ve ünlem, tırnak, kesme, ayraç ve çizgiler: görevleri, virgülün konmadığı yerler ve LGS’nin boşluk doldurma kalıbı.',
  ozet: [
    'Nokta, üç nokta, soru, ünlem ve cümle niteliğinde söz getiren iki noktadan sonra <b>büyük</b>; virgül ve noktalı virgülden sonra <b>küçük</b> harfle başlanır.',
    '<b>Nokta</b>: cümle sonu, kısaltma (Prof.), sıra sayısı (3. sınıf), tarih (29.10.1923) ve saat (13.30).',
    '<b>Virgül</b> (en çok sorulan): eş görevli sözcükler, sıralı cümleler, uzak düşen özne, anlam karışıklığı (Yaşlı, adamın…), ara söz (hep çift virgül), hitap, evet/hayır, tırnaksız alıntının sonu.',
    '<b>Virgülü sil testi</b>: virgülü silince yeni bir anlam (tamlama) doğuyorsa virgül anlam karışıklığını önlüyordur; doğmuyorsa yalnızca özneyi belirtir.',
    '<b>Virgül konmaz</b>: tek zarf-fiilden sonra, -sa/-se şart ekinden sonra, “ve, veya, ya da” ile tekrarlı bağlaçların önüne, ikileme ve tamlamaların arasına.',
    '<b>Noktalı virgül</b>: içinde virgül olan kümeleri ve ögeleri arasında virgül bulunan sıralı cümleleri ayırır. Virgül yoksa noktalı virgül de genellikle yoktur.',
    '<b>İki nokta</b>: açıklama, örnek ya da aktarılan sözden önce. Arkasından cümle gelirse büyük, örnek sıralanırsa küçük harf.',
    '<b>Üç nokta</b>: eksiltili cümle, sayılabilecek örneklerin sürdüğü yer, söylenmek istenmeyen söz. Devrik cümlede yüklem varsa cümle tamdır: nokta. Ayraç içinde (?) şüphe, (!) alay bildirir.',
    '<b>Tırnaktan sonra gelen ek kesmesiz yazılır</b>: “Nutuk”u. Kesme özel adlara, sayılara, kısaltmalara gelen ekleri ayırır; kurum adlarında kullanılmaz.'
  ],
  scenes: [
    { t: 'Neden noktalama?',
      base: '<svg class="an-svg" viewBox="0 0 340 128" role="img" aria-label="Geldi sözcüğünün nokta, soru işareti ve ünlemle üç farklı söyleyişi">' +
        '<text x="58" y="26" text-anchor="middle" font-size="18" font-weight="700" class="rv i0">Geldi<tspan class="acc">.</tspan></text>' +
        '<path class="st dr i1" d="M14 52 H62 Q82 52 104 84"/>' +
        '<text x="58" y="106" text-anchor="middle" font-size="12" class="mut rv i1">ses düşer</text>' +
        '<text x="58" y="121" text-anchor="middle" font-size="12" class="acc rv i1">haber</text>' +
        '<text x="170" y="26" text-anchor="middle" font-size="18" font-weight="700" class="rv i2">Geldi<tspan class="acc">?</tspan></text>' +
        '<path class="st dr i2" d="M126 84 H170 Q192 84 214 50"/>' +
        '<text x="170" y="106" text-anchor="middle" font-size="12" class="mut rv i2">ses yükselir</text>' +
        '<text x="170" y="121" text-anchor="middle" font-size="12" class="acc rv i2">soru</text>' +
        '<text x="282" y="26" text-anchor="middle" font-size="18" font-weight="700" class="rv i3">Geldi<tspan class="acc">!</tspan></text>' +
        '<path class="st2 dr i3" d="M238 80 L258 46 L278 46 L300 80 L326 80"/>' +
        '<text x="282" y="106" text-anchor="middle" font-size="12" class="mut rv i3">vurgulu söylenir</text>' +
        '<text x="282" y="121" text-anchor="middle" font-size="12" class="acc rv i3">şaşkınlık</text></svg>',
      steps: [
        { s: 'Merhaba! Konuşurken durur, sesimizi yükseltir, alçaltırız. Yazıda bu işi noktalama işaretleri yapar.', on: '.i0,.i1' },
        { s: 'Aynı sözcük üç ayrı anlam taşıyabilir: “Geldi.” haber verir, “Geldi?” soru sorar, “Geldi!” şaşkınlık bildirir.',
          v: 'Aynı sözcük üç ayrı anlam taşıyabilir. Nokta konunca haber verir, soru işaretiyle soru sorar, ünlemle şaşkınlık bildirir.', on: '.i2,.i3', w: 600 },
        { s: 'Ama önce küçük bir kural: bazı işaretlerden sonra büyük harfle, bazılarından sonra küçük harfle başlarız.',
          h: '<table class="an-tbl"><tr><th>Sonra büyük harf</th><th>Sonra küçük harf</th></tr><tr><td>nokta · üç nokta · soru · ünlem · iki nokta (cümle gelirse)</td><td>virgül · noktalı virgül</td></tr></table>' },
        { s: 'Bu ayrım boşluk doldurma sorularında çok işine yarayacak. Boşluktan sonraki harf büyükse, oraya virgül gelemez.', v: 'Bu ayrım boşluk doldurma sorularında çok işine yarayacak. Boşluktan sonraki harf büyükse, oraya virgül gelemez.',
          h: '<div class="an-tip">Boşluktan sonra <b>büyük harf</b> → virgül ya da noktalı virgül gelmez.</div>' }
      ] },

    { t: 'Nokta',
      base: '<div class="an-grid" style="grid-template-columns:repeat(2,1fr)">' +
        '<div class="rv p1"><b>Cümle sonu</b>Kitabımı bitirdim.</div>' +
        '<div class="rv p2"><b>Kısaltma</b>Prof. Dr. Ahmet Bey</div>' +
        '<div class="rv p3"><b>Sıra sayısı</b>3. sınıf · 19. yüzyıl</div>' +
        '<div class="rv p4"><b>Tarih ve saat</b>29.10.1923 · 13.30</div></div>',
      steps: [
        { s: 'İlk işaretimiz nokta. En bilinen görevi, tamamlanmış cümlenin sonuna konmasıdır.', on: '.p1' },
        { s: 'Bazı kısaltmaların sonuna da konur: profesör için “Prof.”, doktor için “Dr.”.', v: 'Bazı kısaltmaların sonuna da konur; profesör ve doktor kısaltmalarında olduğu gibi.', on: '.p2' },
        { s: 'Rakamdan sonra konan nokta “-ıncı, -inci” ekinin yerini tutar. “3. sınıf” yazar, “üçüncü sınıf” okuruz.', v: 'Rakamdan sonra konan nokta ıncı, inci ekinin yerini tutar. Üç rakamının yanına nokta koyup yazar, üçüncü sınıf diye okuruz.', on: '.p3' },
        { s: 'Tarihlerde gün, ay ve yılı; saatlerde de saat ile dakikayı nokta ayırır. Saat “13.30” diye yazılır.', v: 'Tarihlerde gün, ay ve yılı; saatlerde de saat ile dakikayı nokta ayırır. Saat on üç otuz, araya nokta konarak yazılır.', on: '.p4' },
        { s: 'İki ayrıntı: ay adı yazıyla yazılınca nokta konmaz. Art arda sıra sayılarında da nokta yalnızca sonuncuya konur.',
          h: '<div class="an-tip">19 Mayıs 1919 <small>(ay yazıyla, nokta yok)</small> · 3, 4 ve 7<b>.</b> maddeler <small>(nokta yalnız sonda)</small></div>' }
      ] },

    { t: 'Nokta ve büyük harf',
      steps: [{ s: 'Dört ifade var. Her biri için Doğru ya da Yanlış seç.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [
          { m: '“19. yüzyıl” yazılışı “on dokuzuncu yüzyıl” diye okunur.', d: true, a: 'Rakamdan sonraki nokta -ıncı ekinin yerini tutar.' },
          { m: 'Virgülden sonra gelen sözcük büyük harfle başlar.', d: false, a: 'Virgül ve noktalı virgülden sonra küçük harf gelir.' },
          { m: 'Tarihte gün, ay ve yıl noktayla ayrılabilir: 23.04.1920', d: true, a: 'Tarih ve saatte nokta ayırıcıdır.' },
          { m: 'Soru işaretinden sonra yeni cümle küçük harfle başlar.', d: false, a: 'Nokta, soru, ünlem ve üç noktadan sonra büyük harf.' }],
        hint: 'Hangi işaretlerden sonra büyük, hangilerinden sonra küçük harfle başladığımızı hatırla.',
        why: 'Rakamdan sonraki nokta sıra bildirir; tarih ve saatte ayırıcıdır. Virgülden sonra küçük, soru işaretinden sonra büyük harfle başlanır.',
        whyV: 'Rakamdan sonraki nokta sıra bildirir; tarih ve saatte ise ayırıcıdır. Virgülden sonra küçük, soru işaretinden sonra büyük harfle başlanır.' } },
    { t: 'Virgül: en çok sorulan işaret',
      base: '<table class="an-tbl"><tr class="v0"><th>Görev</th><th>Örnek</th></tr>' +
        '<tr class="rv v1"><td>Eş görevli sözcükler</td><td>Pazardan elma<b>,</b> armut<b>,</b> kiraz aldık.</td></tr>' +
        '<tr class="rv v2"><td>Sıralı cümleler</td><td>Güneş battı<b>,</b> lambalar yandı.</td></tr>' +
        '<tr class="rv v3"><td>Yüklemden uzak özne</td><td>Annem<b>,</b> pazardan aldığı taze sebzelerle akşama güzel bir yemek yaptı.</td></tr>' +
        '<tr class="rv v4"><td>Anlam karışıklığı</td><td>Yaşlı<b>,</b> adamın elinden tuttu.</td></tr></table>',
      steps: [
        { s: 'Gelelim virgüle. LGS’de en sık yoklanan işaret bu, o yüzden görevlerini tek tek görelim.', v: 'Gelelim virgüle. LGS’de en sık yoklanan işaret bu, o yüzden görevlerini tek tek görelim.', mk: '.v0 th' },
        { s: 'Birincisi eş görevli sözcükleri ayırmak. Elma, armut, kiraz: üçü de aynı görevde, aralarına virgül koyuyoruz.', on: '.v1' },
        { s: 'İkincisi sıralı cümleleri ayırmak. “Güneş battı” bir cümle, “lambalar yandı” başka bir cümle. Virgül ikisini ayırıyor.', v: 'İkincisi sıralı cümleleri ayırmak. Güneş battı bir cümle, lambalar yandı başka bir cümle. Virgül ikisini ayırıyor.', on: '.v2' },
        { s: 'Üçüncüsü, uzun bir cümlede yüklemden uzak düşen özneyi belirtmek.', on: '.v3' },
        { s: 'Dördüncüsü anlam karışıklığını önlemek. Virgül olmasa “yaşlı adam” tamlaması sanırdık. Virgülle tutan kişinin “yaşlı” olduğunu anlıyoruz.',
          v: 'Dördüncüsü anlam karışıklığını önlemek. Virgül olmasa yaşlı adam tamlaması sanırdık. Virgülle, tutan kişinin yaşlı olduğunu anlıyoruz.', on: '.v4' }
      ] },

    { t: 'Virgülün diğer görevleri',
      base: '<table class="an-tbl"><tr><th>Görev</th><th>Örnek</th></tr>' +
        '<tr class="rv y1"><td>Ara söz</td><td>İzmir’i<b>,</b> Ege’nin incisini<b>,</b> çok özledim.</td></tr>' +
        '<tr class="rv y2"><td>Hitap</td><td>Sevgili kardeşim<b>,</b></td></tr>' +
        '<tr class="rv y3"><td>Evet, hayır, peki</td><td>Evet<b>,</b> katılıyorum.</td></tr>' +
        '<tr class="rv y4"><td>Tırnaksız alıntı</td><td>Yarın erken gel<b>,</b> dedi.</td></tr></table>',
      steps: [
        { s: 'Virgülün daha birkaç görevi var. Ara sözlerin başına ve sonuna konur: “Ege’nin incisi” İzmir’i açıklıyor.', v: 'Virgülün daha birkaç görevi var. Ara sözlerin başına ve sonuna konur: Ege’nin incisi, İzmir’i açıklıyor.', on: '.y1' },
        { s: 'Ara söz virgülü hep çift gelir: biri başına, biri sonuna. Tek virgülle ayrılan sözü ara söz sanmak LGS’de bir tuzaktı.', v: 'Ara söz virgülü hep çift gelir: biri başına, biri sonuna. Tek virgülle ayrılan sözü ara söz sanmak LGS’de bir tuzaktı.', mk: '.y1 b' },
        { s: 'Hitaplardan, yani seslenmelerden sonra konur.', on: '.y2' },
        { s: '“Evet, hayır, peki, tamam” gibi onay ve ret sözlerinden sonra konur.', v: 'Evet, hayır, peki, tamam gibi onay ve ret sözlerinden sonra konur.', on: '.y3' },
        { s: 'Ve tırnak içine alınmayan alıntı cümlelerin sonuna konur: “Yarın erken gel, dedi.”', v: 'Ve tırnak içine alınmayan alıntı cümlelerin sonuna konur: Yarın erken gel, dedi.', on: '.y4' }
      ] },

    { t: 'Virgülün görevini eşleştir',
      steps: [{ s: 'Her cümledeki virgülü görevine bağla. Önce virgülü kafanda kaldırıp ne değiştiğine bak.' }],
      ia: { tip: 'eslestir', q: '<p>Her cümlede virgülün <b>görevini</b> bul ve eşleştir.</p>', solBaslik: 'Cümle', sagBaslik: 'Görevi',
        sol: ['Kitap, defter, kalem aldım.', 'Kar yağdı, yollar kapandı.', 'Küçük, kediyi kucağına aldı.', 'Ayşe, sınıf başkanımız, söz aldı.', 'Hayır, gelmeyeceğim.', 'Arkadaşlar, toplanalım.'],
        sag: ['Eş görevli sözcükler', 'Sıralı cümleler', 'Anlam karışıklığı', 'Ara söz', 'Ret sözü', 'Hitap'],
        hint: 'Virgülü kaldır: iki sözcük tamlamaya mı dönüşüyor, iki yargı mı birleşiyor, yoksa bir söz açıklanıyor mu?',
        why: '“Küçük kedi” tamlaması sanılmasın diye virgül konmuş. “sınıf başkanımız” Ayşe’yi açıklayan ara söz; “Arkadaşlar” bir seslenme, yani hitap.',
        whyV: 'Küçük kedi tamlaması sanılmasın diye virgül konmuş. Sınıf başkanımız, Ayşe’yi açıklayan bir ara söz. Arkadaşlar ise bir seslenme, yani hitap.' } },
    { t: 'Virgülü sil, yeniden oku',
      base: '<svg class="an-svg" viewBox="0 0 340 168" role="img" aria-label="Virgülü silme testi: Yaşlı, adamın elinden tuttu ve Mahalle, dünden bugüne değişti cümleleri">' +
        '<text x="12" y="34" font-size="16" class="rv a0">Yaşlı</text>' +
        '<text x="60" y="34" font-size="22" font-weight="700" class="acc rv a0 cm1">,</text>' +
        '<text x="74" y="34" font-size="16" class="rv a0">adamın elinden tuttu.</text>' +
        '<path class="st2 dr a1" d="M12 44 Q64 60 124 44"/>' +
        '<text x="12" y="78" font-size="12" class="acc rv a1">silince “yaşlı adam” doğdu: anlam değişti</text>' +
        '<line x1="8" y1="94" x2="332" y2="94" class="ln"/>' +
        '<text x="12" y="126" font-size="16" class="rv b0">Mahalle</text>' +
        '<text x="80" y="126" font-size="22" font-weight="700" class="acc rv b0 cm2">,</text>' +
        '<text x="94" y="126" font-size="16" class="rv b0">dünden bugüne değişti.</text>' +
        '<text x="12" y="156" font-size="12" class="mut rv b1">silince de tek anlam: yalnızca özneyi belirtir</text></svg>',
      steps: [
        { s: 'Virgülün görevini bulmanın en sağlam yolu şu: virgülü sil ve cümleyi yeniden oku.', on: '.a0' },
        { s: 'Virgülü sildik: “Yaşlı adamın elinden tuttu.” Artık yaşlı, adamı niteliyor gibi. Anlam değişti; demek ki bu virgül anlam karışıklığını önlüyordu.',
          v: 'Virgülü sildik: Yaşlı adamın elinden tuttu. Artık yaşlı, adamı niteliyor gibi. Anlam değişti; demek ki bu virgül anlam karışıklığını önlüyordu.', hide: '.cm1', on: '.a1', w: 500 },
        { s: 'Şimdi ikinci cümleye bakalım: “Mahalle, dünden bugüne değişti.”', v: 'Şimdi ikinci cümleye bakalım: Mahalle, dünden bugüne değişti.', on: '.b0' },
        { s: 'Virgülü sildik ama yeni bir anlam doğmadı. Buradaki virgül yalnızca yüklemden uzak düşen özneyi belirginleştiriyor.', hide: '.cm2', on: '.b1' },
        { s: 'LGS’de bu ayrım soruldu: her özneden sonraki virgül anlam karışıklığı için değildir. Karışıklık, özne sonraki sözcükle tamlama kurabiliyorsa vardır.',
          v: 'LGS’de bu ayrım soruldu: her özneden sonraki virgül anlam karışıklığı için değildir. Karışıklık, özne sonraki sözcükle tamlama kurabiliyorsa vardır.',
          h: '<div class="an-trap">Virgülü sil → <b>yeni bir tamlama</b> doğuyorsa: anlam karışıklığını önlüyor.<br>Hiçbir şey değişmiyorsa: yalnızca özneyi belirtiyor.</div>' }
      ] },

    { t: 'Anlam karışıklığı mı?',
      steps: [{ s: 'Her cümlede virgülü kafanda sil. Virgül anlam karışıklığını önlemek için konmamışsa o cümleyi ele.' }],
      ia: { tip: 'eleme', q: '<p>Virgülün <b>anlam karışıklığını önlemek için kullanılmadığı</b> cümleleri ele.</p>',
        ogeler: ['Küçük, köpeği sevdi.', 'Annem, akşam yemeği hazırladı.', 'Hasta, doktorun sözünü dinledi.', 'Kar yağdı, yollar kapandı.', 'Zengin, adama yardım etti.', 'Evet, yarın geliyorum.'],
        ele: [1, 3, 5],
        hint: 'Virgülü silince ilk sözcük ikinci sözcüğü niteleyip bir tamlama kuruyor mu? Kurmuyorsa virgülün başka bir görevi vardır.',
        why: 'Silince “küçük köpek, hasta doktor, zengin adam” doğuyor: bu üçünde virgül karışıklığı önlüyor. “Annem,” yalnızca özneyi belirtir; ötekiler sıralı cümle ve onay sözü.',
        whyV: 'Virgülü silince küçük köpek, hasta doktor ve zengin adam tamlamaları doğuyor; bu üçünde virgül anlam karışıklığını önlüyor. Annem cümlesinde virgül yalnızca özneyi belirtir. Ötekiler sıralı cümle ve onay sözü.' } },
    { t: 'Virgül konmayan yerler',
      base: '<div class="an-trap"><b>Virgül konmaz:</b>' +
        '<div class="rv z1">1. Tek zarf-fiilden sonra: Eve gelince<span class="an-bad-t">,</span> ödevini yaptı.</div>' +
        '<div class="rv z2">2. Şart ekinden sonra: Çalışırsan<span class="an-bad-t">,</span> kazanırsın.</div>' +
        '<div class="rv z3">3. “ve, veya, ya da” ve tekrarlı bağlaçların önüne, arkasına: elma<span class="an-bad-t">,</span> ve armut</div>' +
        '<div class="rv z4">4. İkilemelerin ve tamlamaların arasına: yavaş<span class="an-bad-t">,</span> yavaş</div>' +
        '<div class="rv z5">5. “-ınca” anlamındaki “mı, mi”den sonra: Akşam oldu mu<span class="an-bad-t">,</span> herkes uyur.</div></div>',
      steps: [
        { s: 'Şimdi tuzak kısmına geldik. Bazı yerlere virgül koymak yanlıştır. Çok dikkat et.', mk: '.an-trap' },
        { s: 'Cümlede tek bir zarf-fiil varsa ondan sonra virgül konmaz. “Eve gelince ödevini yaptı.” Araya virgül girmez.', v: 'Cümlede tek bir zarf fiil varsa ondan sonra virgül konmaz. Eve gelince ödevini yaptı. Araya virgül girmez.', on: '.z1' },
        { s: '-sa, -se şart ekinden sonra da virgül yoktur: “Düzenli çalışırsan kazanırsın.”', v: 'Sa, se şart ekinden sonra da virgül yoktur: Düzenli çalışırsan kazanırsın.', on: '.z2' },
        { s: '“ve, veya, ya da” bağlaçlarının ve “hem… hem, ne… ne” gibi tekrarlı bağlaçların önüne virgül konmaz.', v: 'Ve, veya, ya da bağlaçlarının; hem hem, ne ne gibi tekrarlı bağlaçların önüne virgül konmaz.', on: '.z3' },
        { s: 'İkilemelerin ve tamlamaların arasına da virgül girmez. “Yavaş yavaş” yazarız, araya virgül koymayız.', v: 'İkilemelerin ve tamlamaların arasına da virgül girmez. Yavaş yavaş yazarız, araya virgül koymayız.', on: '.z4' },
        { s: 'Zaman anlamı katan, yani “-ınca” anlamındaki “mı, mi”den sonra da virgül konmaz: “Akşam oldu mu herkes uyur.”',
          v: 'Zaman anlamı katan, yani ınca anlamındaki mı, mi sözcüğünden sonra da virgül konmaz: Akşam oldu mu herkes uyur.', on: '.z5' }
      ] },

    { t: 'Yanlış virgülleri bul',
      steps: [{ s: 'Bu cümlede bazı virgüller yanlış yere konmuş. Yanlış olan virgüllerin hepsine dokun.' }],
      ia: { tip: 'gorselsec', q: '<p>Cümledeki <b>yanlış konmuş virgüllere</b> dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 104" role="group" aria-label="Ders bitince, Ali, Ayşe, ve ben yavaş, yavaş eve döndük.">' +
          '<text x="8" y="34" font-size="16">Ders bitince</text>' +
          '<g data-b="k1" aria-label="virgül"><rect x="116" y="8" width="34" height="40" rx="9" class="box"/><text x="133" y="36" text-anchor="middle" font-size="24" font-weight="700">,</text></g>' +
          '<text x="156" y="34" font-size="16">Ali</text>' +
          '<g data-b="k2" aria-label="virgül"><rect x="186" y="8" width="34" height="40" rx="9" class="box"/><text x="203" y="36" text-anchor="middle" font-size="24" font-weight="700">,</text></g>' +
          '<text x="226" y="34" font-size="16">Ayşe</text>' +
          '<g data-b="k3" aria-label="virgül"><rect x="268" y="8" width="34" height="40" rx="9" class="box"/><text x="285" y="36" text-anchor="middle" font-size="24" font-weight="700">,</text></g>' +
          '<text x="8" y="82" font-size="16">ve ben yavaş</text>' +
          '<g data-b="k4" aria-label="virgül"><rect x="124" y="56" width="34" height="40" rx="9" class="box"/><text x="141" y="84" text-anchor="middle" font-size="24" font-weight="700">,</text></g>' +
          '<text x="166" y="82" font-size="16">yavaş eve döndük.</text>' + '</svg>',
        dogru: ['k1', 'k3', 'k4'],
        hint: 'Tek zarf-fiilden sonra, “ve” bağlacının önünde ve ikilemenin arasında virgül olur mu?',
        hintV: 'Tek zarf fiilden sonra, ve bağlacının önünde ve ikilemenin arasında virgül olur mu?',
        why: '“bitince” tek zarf-fiil, “ve”nin önüne virgül konmaz, “yavaş yavaş” ikilemesi bölünmez. Yalnızca Ali ile Ayşe arasındaki virgül doğru: eş görevli sözcükler.',
        whyV: 'Bitince tek zarf fiil, ondan sonra virgül konmaz. Ve bağlacının önüne de virgül konmaz. Yavaş yavaş ikilemesi de bölünmez. Yalnızca Ali ile Ayşe arasındaki virgül doğru: eş görevli sözcükleri ayırıyor.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde virgül, <b>anlam karışıklığını önlemek</b> için kullanılmıştır?</p>',
        c: ['Evet, bu akşam size geleceğiz.', 'Genç, kadına yardım etmek için koştu.', 'Pazardan elma, armut ve kiraz aldık.', 'Hava karardı, sokak lambaları yandı.'], a: 'B',
        hint: 'Virgülü kaldırınca iki sözcük bir tamlamaya dönüşüp anlam değişiyor mu?',
        why: 'Virgül olmasa “genç kadın” tamlaması sanılırdı. Virgül, koşanın “genç” olduğunu gösteriyor. A’da onay sözünden sonra, C’de eş görevli sözcükler arasında, D’de sıralı cümleler arasında virgül var.',
        whyV: 'Virgül olmasa genç kadın tamlaması sanılırdı. Virgül, koşanın genç olduğunu gösteriyor. A’da onay sözünden sonra, C’de eş görevli sözcükler arasında, D’de ise sıralı cümleler arasında virgül var.' },
      steps: [{ s: 'Bu görev LGS’de soruldu. Virgülü kafanda kaldırıp cümleyi yeniden oku.', v: 'Bu görev LGS’de soruldu. Virgülü kafanda kaldırıp cümleyi yeniden oku.' }] },

    { t: 'Noktalı virgül',
      base: '<svg class="an-svg" viewBox="0 0 340 152" role="img" aria-label="Noktalı virgül: virgüllü kümeleri ve virgüllü sıralı cümleleri ayırır">' +
        '<rect x="8" y="8" width="146" height="38" rx="9" class="box rv g1"/><text x="81" y="33" text-anchor="middle" font-size="15" class="rv g1">elma, muz</text>' +
        '<text x="170" y="38" text-anchor="middle" font-size="30" font-weight="700" class="acc rv g1">;</text>' +
        '<rect x="186" y="8" width="146" height="38" rx="9" class="box rv g1"/><text x="259" y="33" text-anchor="middle" font-size="15" class="rv g1">ıspanak, pırasa</text>' +
        '<text x="81" y="64" text-anchor="middle" font-size="12" class="mut rv g2">1. küme: meyveler</text>' +
        '<text x="259" y="64" text-anchor="middle" font-size="12" class="mut rv g2">2. küme: sebzeler</text>' +
        '<rect x="4" y="84" width="156" height="38" rx="9" class="boxa rv g3"/><text x="82" y="108" text-anchor="middle" font-size="12" class="rv g3">At ölür, meydan kalır</text>' +
        '<text x="170" y="114" text-anchor="middle" font-size="30" font-weight="700" class="acc rv g3">;</text>' +
        '<rect x="180" y="84" width="156" height="38" rx="9" class="boxa rv g3"/><text x="258" y="108" text-anchor="middle" font-size="12" class="rv g3">yiğit ölür, şan kalır</text>' +
        '<text x="82" y="142" text-anchor="middle" font-size="12" class="mut rv g3">1. cümle · virgüllü</text>' +
        '<text x="258" y="142" text-anchor="middle" font-size="12" class="mut rv g3">2. cümle · virgüllü</text></svg>',
      steps: [
        { s: 'Noktalı virgül, virgülün yetmediği yerde devreye girer. İlk görevi, içinde virgül olan farklı kümeleri ayırmak.', on: '.g1' },
        { s: 'Elma ile muz meyve, ıspanak ile pırasa sebze. Kendi içlerinde virgül var, iki grubu birbirinden noktalı virgül ayırıyor.', on: '.g2' },
        { s: 'İkinci görevi, ögeleri arasında virgül bulunan sıralı cümleleri ayırmak: “At ölür, meydan kalır; yiğit ölür, şan kalır.”',
          v: 'İkinci görevi, ögeleri arasında virgül bulunan sıralı cümleleri ayırmak: At ölür, meydan kalır; yiğit ölür, şan kalır.', on: '.g3' },
        { s: 'LGS’de tam bu soruldu. İkinci cümlenin içinde virgül var; bu yüzden iki cümlenin arasına virgül değil, noktalı virgül gelmeli.',
          v: 'LGS’de tam bu soruldu. İkinci cümlenin içinde virgül var; bu yüzden iki cümlenin arasına virgül değil, noktalı virgül gelmeli.',
          h: '<div class="an-trap">Hep beklenmedik zamanlarda gelir<span class="an-bad-t">,</span> planlarımı, çabalarımı boşa çıkarırdı.<br>→ …gelir<span class="an-ok-t">;</span> planlarımı, çabalarımı…</div>' },
        { s: 'Buradan bir püf noktası çıkıyor: cümlede hiç virgül yoksa, noktalı virgül de genellikle yoktur.',
          h: '<div class="an-tip">Önce virgül görev yapar; virgülün yetmediği yerde noktalı virgül gelir.</div>' }
      ] },

    { t: 'İki nokta',
      steps: [
        { s: 'İki nokta, kendisinden sonra açıklama ya da örnek verilecek sözün sonuna konur.',
          h: '<div class="an-rule"><b>İki nokta ( : )</b> → arkasından <b>açıklama</b>, <b>örnek</b> ya da <b>aktarılan söz</b> gelir.</div>' },
        { s: 'Arkasından bağımsız bir cümle geliyorsa büyük harfle başlarız: “Dedemin tek öğüdü vardı: Dürüst ol.”',
          v: 'Arkasından bağımsız bir cümle geliyorsa büyük harfle başlarız: Dedemin tek öğüdü vardı, iki nokta, Dürüst ol.',
          h: '<table class="an-tbl"><tr class="rv k1"><td>Dedemin tek öğüdü vardı<b>:</b> <span class="an-w">D</span>ürüst ol.</td><td>cümle → <b>büyük harf</b></td></tr>' +
             '<tr class="rv k2"><td>Çantamda şunlar var<b>:</b> <span class="an-w">k</span>alem, defter, silgi.</td><td>örnekler → <b>küçük harf</b></td></tr></table>', on: '.k1' },
        { s: 'Cümle değil de örnekler sıralanıyorsa küçük harfle devam ederiz: “Çantamda şunlar var: kalem, defter, silgi.”',
          v: 'Cümle değil de örnekler sıralanıyorsa küçük harfle devam ederiz: Çantamda şunlar var, iki nokta, kalem, defter, silgi.', on: '.k2' },
        { s: '“şöyle dedi, şunu söyledi” gibi sözlerden sonra aktarılan konuşmanın önüne de iki nokta konur.', v: 'Şöyle dedi, şunu söyledi gibi sözlerden sonra aktarılan konuşmanın önüne de iki nokta konur.',
          h: '<div class="an-ex"><span class="an-l">Annem bana şöyle dedi<span class="an-ek">:</span> “Ödevini bitirmeden çıkma.”</span></div>' }
      ] },

    { t: 'Hangi işaret gelmeli?',
      steps: [{ s: 'Her cümledeki kare boşluğa hangi işaret gelmeli? Cümleleri doğru kutuya yerleştir.' }],
      ia: { tip: 'grup', q: '<p>▢ yerine gelmesi gereken işarete göre cümleleri ayır.</p>',
        gruplar: ['Virgül ( , )', 'Noktalı virgül ( ; )', 'İki nokta ( : )'],
        ogeler: [{ m: 'Güneş doğdu▢ kuşlar öttü.', g: 0 }, { m: 'Evet▢ geliyorum.', g: 0 }, { m: 'Elma, armut▢ pırasa, ıspanak aldık.', g: 1 },
          { m: 'Kızlar, erkekler▢ öğretmenler, veliler geldi.', g: 1 }, { m: 'Tek isteği vardı▢ başarmak.', g: 2 }, { m: 'Şunları al▢ süt, ekmek, peynir.', g: 2 }],
        hint: 'İçinde virgül olan kümeler mi ayrılıyor? Arkasından açıklama ya da örnek mi geliyor? Yoksa basit bir sıralama mı?',
        why: 'Virgül sıralı cümleyi ve onay sözünü ayırır. İçinde virgül olan kümeleri noktalı virgül ayırır. Açıklama (başarmak) ve örnek listesi (süt, ekmek) öncesinde iki nokta.',
        whyV: 'Virgül sıralı cümleleri ve evet gibi onay sözlerini ayırır. İçinde virgül olan kümeleri noktalı virgül ayırır. Açıklamadan ya da örnek listesinden önce ise iki nokta gelir.' } },
    { t: 'Boşluk boşluk çözelim',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Metindeki dört boşluğa sırayla virgül, iki nokta, virgül ve nokta yerleştirme">' +
        '<text x="8" y="30" font-size="13">Öğretmenimiz</text>' +
        '<rect x="104" y="12" width="28" height="26" rx="7" class="box"/>' +
        '<text x="118" y="30" text-anchor="middle" font-size="12" class="mut rv f0 q1">1</text><text x="118" y="33" text-anchor="middle" font-size="20" font-weight="700" class="acc rv f1">,</text>' +
        '<text x="140" y="30" font-size="13">son dersin</text>' +
        '<text x="8" y="66" font-size="13">sonunda bize şöyle dedi</text>' +
        '<rect x="190" y="48" width="28" height="26" rx="7" class="box"/>' +
        '<text x="204" y="66" text-anchor="middle" font-size="12" class="mut rv f0 q2">2</text><text x="204" y="67" text-anchor="middle" font-size="20" font-weight="700" class="acc rv f2">:</text>' +
        '<text x="226" y="66" font-size="11" class="mut rv f2">alıntı geliyor</text>' +
        '<text x="8" y="102" font-size="13">“Sevgili öğrencilerim</text>' +
        '<rect x="174" y="84" width="28" height="26" rx="7" class="box"/>' +
        '<text x="188" y="102" text-anchor="middle" font-size="12" class="mut rv f0 q3">3</text><text x="188" y="105" text-anchor="middle" font-size="20" font-weight="700" class="acc rv f3">,</text>' +
        '<text x="210" y="102" font-size="13">bu yıl</text>' +
        '<text x="262" y="102" font-size="11" class="mut rv f3">hitap</text>' +
        '<text x="8" y="138" font-size="13">çok emek verdiniz</text>' +
        '<rect x="144" y="120" width="28" height="26" rx="7" class="box"/>' +
        '<text x="158" y="138" text-anchor="middle" font-size="12" class="mut rv f0 q4">4</text><text x="158" y="138" text-anchor="middle" font-size="20" font-weight="700" class="acc rv f4">.</text>' +
        '<text x="178" y="138" font-size="13">”</text>' +
        '<text x="192" y="138" font-size="11" class="mut rv f4">nokta tırnağın içinde</text></svg>',
      steps: [
        { s: 'Şimdi LGS’nin son yıllarda sorduğu kalıp: metindeki boşluklara sırayla işaret yerleştirme. Birlikte çözelim.', v: 'Şimdi LGS’nin son yıllarda sorduğu kalıp: metindeki boşluklara sırayla işaret yerleştirme. Birlikte çözelim.', on: '.f0' },
        { s: 'Birinci boşluk: “Öğretmenimiz” özne ve yüklemi çok geride. Yüklemden uzak düşen özneden sonra virgül gelir.',
          v: 'Birinci boşluk: Öğretmenimiz sözcüğü özne ve yüklemi çok geride. Yüklemden uzak düşen özneden sonra virgül gelir.', hide: '.q1', on: '.f1' },
        { s: 'İkinci boşluk: “şöyle dedi” sözünden sonra aktarılan konuşma geliyor. Buraya iki nokta konur.',
          v: 'İkinci boşluk: şöyle dedi sözünden sonra aktarılan konuşma geliyor. Buraya iki nokta konur.', hide: '.q2', on: '.f2' },
        { s: 'Üçüncü boşluk: “Sevgili öğrencilerim” bir hitap, yani seslenme. Hitaptan sonra virgül gelir.',
          v: 'Üçüncü boşluk: Sevgili öğrencilerim bir hitap, yani seslenme. Hitaptan sonra virgül gelir.', hide: '.q3', on: '.f3' },
        { s: 'Dördüncü boşluk: alıntı bir tespitle bitiyor. Duygu var diye ünlem koyma; nokta yeterli ve tırnağın içinde kalır.', hide: '.q4', on: '.f4' },
        { s: 'Yöntem hep aynı: boşluğun solundaki sözün görevine, sağındaki harfin büyük mü küçük mü olduğuna bak.',
          h: '<div class="an-rule"><b>Boşluk yöntemi:</b> solundaki söz ne iş görüyor (özne, hitap, açıklama)? Sağındaki harf büyük mü?</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Dedemin bir öğüdü vardı<b>&nbsp;(I)</b> Dürüst ol<b>&nbsp;(II)</b> gerisi kendiliğinden gelir. Ben de bu sözü defterime<b>&nbsp;(III)</b> hem de büyük harflerle<b>&nbsp;(IV)</b> yazdım.</p><p>Numaralı yerlere sırasıyla hangi işaretler getirilmelidir?</p>',
        c: ['( : ) ( , ) ( , ) ( , )', '( ; ) ( , ) ( : ) ( , )', '( , ) ( ; ) ( , ) ( . )', '( : ) ( ; ) ( , ) ( ! )'], a: 'A',
        hint: 'I’den sonra büyük harfle başlayan bir cümle geliyor. II iki yargıyı ayırıyor, ama içinde virgül yok. III ile IV bir ara sözü çevreliyor.',
        hintV: 'Birinci boşluktan sonra büyük harfle başlayan bir cümle geliyor. İkinci boşluk iki yargıyı ayırıyor, ama içinde virgül yok. Üçüncü ve dördüncü boşluklar ise bir ara sözü çevreliyor.',
        why: 'I: öğüt açıklanıyor, iki nokta. II: sıralı iki yargı, virgül yeter. III ve IV: “hem de büyük harflerle” bir ara söz, iki virgül arasına alınır.',
        whyV: 'Birinci boşlukta öğüt açıklanıyor, iki nokta gelir. İkincide sıralı iki yargı var, virgül yeter. Üçüncü ve dördüncü boşluklarda ise hem de büyük harflerle sözü bir ara söz; iki virgül arasına alınır.' },
      steps: [{ s: 'Şimdi LGS’nin sevdiği boşluk doldurma kalıbı. Her boşluğun sağına ve soluna bak.', v: 'Şimdi sınavın çok sevdiği boşluk doldurma kalıbı. Her boşluğun sağına ve soluna bak.' }] },

    { t: 'Üç nokta',
      base: '<table class="an-tbl"><tr class="u0"><th>Görev</th><th>Örnek</th></tr>' +
        '<tr class="rv u1"><td>Eksiltili cümle</td><td>Tam kapıdan çıkıyordum ki…</td></tr>' +
        '<tr class="rv u2"><td>Örneklerin sürdüğü yer</td><td>Manavdan elma, armut, muz… aldık.</td></tr>' +
        '<tr class="rv u3"><td>Söylenmek istenmeyen söz</td><td>Kılavuzu karga olanın burnu b…tan çıkmaz.</td></tr></table>',
      steps: [
        { s: 'Üç nokta LGS’de iki kez sorunun anahtarı oldu. Üç görevini bilmen yeterli.', v: 'Üç nokta LGS’de iki kez sorunun anahtarı oldu. Üç görevini bilmen yeterli.', mk: '.u0 th' },
        { s: 'Birincisi, tamamlanmamış yani eksiltili cümlelerin sonuna konur. Söz yarıda kalır, gerisini okur düşünür.', on: '.u1' },
        { s: 'İkincisi, sayılabilecek örneklerin devam ettiğini gösterir. LGS’de iki soruda da tam olarak bu görev soruldu!', v: 'İkincisi, sayılabilecek örneklerin devam ettiğini gösterir. LGS’de iki soruda da tam olarak bu görev soruldu!', on: '.u2' },
        { s: 'Üçüncüsü, kaba sayılan ya da açıkça yazılmak istenmeyen sözlerin yerine konur.', on: '.u3' },
        { s: 'Sınavdaki tuzak: devrik cümlede yüklem başta ya da ortada olabilir. Yüklemi bulduysan cümle tamamdır; üç nokta değil, nokta gelir.',
          h: '<div class="an-trap">Ağaçlarla <span class="an-w">kaplandı</span> kalenin birçok yeri<b>.</b> → yüklem var, cümle tam<br>Badem ağaçları, incir ağaçları ve daha niceleri<b>…</b> → yüklem yok, sayma sürüyor</div>' },
        { s: 'Unutma: üç nokta yerine iki ya da dört nokta kullanılmaz.',
          h: '<div class="an-tip">üç nokta <span class="an-ok-t">…</span> ✓ · iki nokta <span class="an-bad-t">..</span> ✗ · dört nokta <span class="an-bad-t">....</span> ✗</div>' }
      ] },

    { t: 'Soru işareti ve ünlem',
      base: '<svg class="an-svg" viewBox="0 0 340 146" role="img" aria-label="Soru işareti karar şeması: cümle cevap bekliyor mu?">' +
        '<rect x="50" y="4" width="240" height="34" rx="10" class="boxa rv d1"/>' +
        '<text x="170" y="26" text-anchor="middle" font-size="13" font-weight="700" class="rv d1">Cümle bir cevap bekliyor mu?</text>' +
        '<path class="st dr d2" d="M128 38 L72 78"/><text x="84" y="58" font-size="12" class="acc rv d2">evet</text>' +
        '<rect x="6" y="80" width="130" height="34" rx="10" class="box rv d2"/><text x="71" y="103" text-anchor="middle" font-size="14" font-weight="700" class="rv d2">soru işareti ?</text>' +
        '<text x="71" y="134" text-anchor="middle" font-size="11" class="mut rv d2">Bu kitabı kim yazdı?</text>' +
        '<path class="st dr d3" d="M212 38 L268 78"/><text x="238" y="58" font-size="12" class="acc rv d3">hayır</text>' +
        '<rect x="204" y="80" width="130" height="34" rx="10" class="box rv d3"/><text x="269" y="103" text-anchor="middle" font-size="14" font-weight="700" class="rv d3">nokta .</text>' +
        '<text x="269" y="134" text-anchor="middle" font-size="11" class="mut rv d3">Kimin aradığını sordu.</text></svg>',
      steps: [
        { s: 'Soru işareti soru bildiren cümlenin sonuna konur. Ama dikkat: soru sözcüğü var diye her cümle soru değildir.', on: '.d1' },
        { s: '“Neden gelmediğini bilmiyorum.” cümlesinde “neden” var ama kimseye soru sormuyoruz. Sonuna nokta gelir.', v: 'Neden gelmediğini bilmiyorum cümlesinde neden sözcüğü var ama kimseye soru sormuyoruz. Sonuna nokta gelir.', on: '.d2,.d3',
          h: '<div class="an-trap">Neden gelmediğini bilmiyorum<b>.</b> → soru sormuyor, nokta konur.</div>' },
        { s: 'Sıralı sorularda aralara virgül, yalnızca en sona soru işareti konur: “Adınız, soyadınız?”', v: 'Sıralı sorularda aralara virgül, yalnızca en sona soru işareti konur: Adınız, soyadınız?',
          h: '<div class="an-ex"><span class="an-l">Adınız<b>,</b> soyadınız<b>?</b></span></div>' },
        { s: 'Ünlem ise sevinç, korku, şaşkınlık gibi duyguları ve seslenmeleri bildiren cümlelerin sonuna konur: “Eyvah, geç kaldık!”', v: 'Ünlem ise sevinç, korku, şaşkınlık gibi duyguları ve seslenmeleri bildiren cümlelerin sonuna konur: Eyvah, geç kaldık!',
          h: '<div class="an-ex"><span class="an-l">Eyvah, geç kaldık<b>!</b> → korku</span><span class="an-l">Yaşasın, kazandık<b>!</b> → sevinç</span></div>' },
        { s: 'İkisinin yay ayraç içindeki kullanımı da önemli. Ayraç içindeki soru işareti şüphe, ünlem ise alay bildirir.',
          v: 'İkisinin yay ayraç içindeki kullanımı da önemli. Ayraç içindeki soru işareti şüphe, ünlem ise alay bildirir.',
          h: '<div class="an-ex"><span class="an-l">Yunus Emre 1240 (?) yılında doğdu. → bilgi kesin değil</span><span class="an-l">Çok çalışkanmış (!) hiç test çözmüyor. → alay</span></div>' }
      ] },

    { t: 'Soru işareti mi, nokta mı?',
      steps: [{ s: 'Bu cümlelerin bazısında soru sözcüğü var ama soru sormuyorlar. Sonuna soru işareti gelmeyenleri ele.' }],
      ia: { tip: 'eleme', q: '<p>Sonuna <b>soru işareti konmayacak</b> cümleleri ele.</p>',
        ogeler: ['Neden geldiğini bilmiyorum', 'Yarın bize gelecek misin', 'Kimin aradığını sordu', 'Bu kitabı kim yazdı', 'Ne zaman döneceğini merak ediyorum', 'Saat kaç oldu'],
        ele: [0, 2, 4],
        hint: 'Soru sözcüğü var diye karar verme. Cümle birinden cevap bekliyor mu, yoksa bir durumu mu bildiriyor?',
        why: '“bilmiyorum, sordu, merak ediyorum” yüklemleri bir durum bildiriyor; soru sözcüğü yan cümlede kalıyor. Sonlarına nokta gelir.',
        whyV: 'Bilmiyorum, sordu ve merak ediyorum yüklemleri bir durum bildiriyor; soru sözcüğü yan cümlede kalıyor. Bu cümlelerin sonuna nokta gelir.' } },
    { t: 'Tırnak ve kesme',
      steps: [
        { s: 'Tırnak işareti, başkasından aynen aktarılan sözleri ve eser adlarını gösterir.',
          h: '<div class="an-ex"><span class="an-l">Atatürk, “Bilim en gerçek yol göstericidir<span class="an-ek">.</span>” demiştir.</span></div>' },
        { s: 'Dikkat: aktarılan cümlenin sonundaki nokta tırnağın içinde kalır. Özellikle vurgulamak istediğimiz sözü de tırnağa alırız.', mk: '.an-ek',
          h: '<div class="an-tip">Vurgu: Bu evde en çok “sevgi” eksikti.</div>' },
        { s: 'Şimdi LGS’de çıkmış bir tuzak: tırnaktan sonra gelen ek kesme işaretiyle ayrılmaz.', v: 'Şimdi LGS’de çıkmış bir tuzak: tırnaktan sonra gelen ek, kesme işaretiyle ayrılmaz.',
          h: '<div class="an-trap">“Nutuk”<span class="an-ok-t">u</span> okudum. ✓ · “Nutuk”<span class="an-bad-t">’u</span> ✗ · “Küçük Ağa<span class="an-bad-t">’yı</span>” ✗ → “Küçük Ağa”<span class="an-ok-t">yı</span> ✓</div>' },
        { s: 'Kesme işareti ise özel adlara gelen ekleri ayırır: Ankara’ya, Ali’nin. Ama kurum adlarında kullanılmaz: Türk Dil Kurumuna.', v: 'Kesme işareti ise özel adlara gelen ekleri ayırır: Ankara’ya, Ali’nin. Ama kurum adlarında kullanılmaz: Türk Dil Kurumuna.',
          h: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Ek kesmeyle mi ayrılır? Tırnaktan sonra kesmesiz, özel ad ve sayıda kesmeli, kurum adında kesmesiz">' +
            '<rect x="90" y="4" width="160" height="30" rx="9" class="boxa"/><text x="170" y="24" text-anchor="middle" font-size="13" font-weight="700">Ek nereye geliyor?</text>' +
            '<path class="st dr e3" d="M170 34 V62"/><rect x="118" y="64" width="104" height="48" rx="9" class="box rv e3"/>' +
            '<text x="170" y="82" text-anchor="middle" font-size="12" class="mut rv e3">özel ad · sayı</text><text x="170" y="102" text-anchor="middle" font-size="14" font-weight="700" class="acc rv e3">Ankara’ya</text>' +
            '<text x="170" y="128" text-anchor="middle" font-size="12" class="rv e3">kesme var</text>' +
            '<text x="170" y="144" text-anchor="middle" font-size="11" class="mut rv e5">2023’te · TBMM’ye</text>' +
            '<path class="st dr e4" d="M220 34 L284 62"/><rect x="232" y="64" width="104" height="48" rx="9" class="box rv e4"/>' +
            '<text x="284" y="82" text-anchor="middle" font-size="12" class="mut rv e4">kurum adı</text><text x="284" y="102" text-anchor="middle" font-size="14" font-weight="700" class="acc rv e4">Kurumuna</text>' +
            '<text x="284" y="128" text-anchor="middle" font-size="12" class="rv e4">kesme yok</text>' +
            '<path class="st dr e2" d="M120 34 L56 62"/><rect x="4" y="64" width="104" height="48" rx="9" class="box rv e2"/>' +
            '<text x="56" y="82" text-anchor="middle" font-size="11" class="mut rv e2">tırnaktan sonra</text><text x="56" y="102" text-anchor="middle" font-size="14" font-weight="700" class="acc rv e2">“Nutuk”u</text>' +
            '<text x="56" y="128" text-anchor="middle" font-size="12" class="rv e2">kesme yok</text></svg>', on: '.e3,.e4', w: 500 },
        { s: 'Sayılara ve kısaltmalara gelen ekler de kesmeyle ayrılır. Tırnaktan sonra gelen ek ise, gördüğün gibi, kesmesiz kalır.', on: '.e5,.e2' }
      ] },

    { t: 'Çizgiler, ayraç ve eğik çizgi',
      base: '<table class="an-tbl"><tr><th>İşaret</th><th>Örnek</th></tr>' +
        '<tr class="rv c1"><td>Kısa çizgi ( - )</td><td>Ankara<b>-</b>İstanbul treni · 1914<b>-</b>1918 yılları</td></tr>' +
        '<tr class="rv c1"><td>Uzun çizgi ( — )</td><td><b>—</b> Nereye gidiyorsun?</td></tr>' +
        '<tr class="rv c2"><td>Yay ayraç ( )</td><td>İhtiyar <b>(</b>Yavaşça kapıya yürür.<b>)</b></td></tr>' +
        '<tr class="rv c3"><td>Eğik çizgi ( / )</td><td>No.: 21<b>/</b>6 Atakum <b>/</b> Samsun</td></tr></table>',
      steps: [
        { s: 'Kısa çizgi “arasında” anlamı katar, uzun çizgi ise satır başındaki konuşmayı gösterir.', v: 'Kısa çizgi, arasında anlamı katar; uzun çizgi ise satır başındaki konuşmayı gösterir.', on: '.c1' },
        { s: 'Yay ayraç ek açıklamaları ve tiyatroda oyuncunun hareketlerini gösterir. Özel ada gelecek ek ayraçtan önce yazılır.', on: '.c2',
          h: '<div class="an-ex"><span class="an-l">Yunus Emre<span class="an-ek">’nin</span> (1240?-1320) şiirleri</span></div>' },
        { s: 'Eğik çizgi adreslerde, yan yana yazılan şiir dizelerinin arasında ve tarihlerde kullanılır.', on: '.c3' },
        { s: 'Küçük bir tuzak: yaklaşık sayı bildiren ikilemelerde araya çizgi konmaz. “Üç beş kişi” yazarız.', v: 'Küçük bir tuzak: yaklaşık sayı bildiren ikilemelerde araya çizgi konmaz. Üç beş kişi yazarız, araya çizgi koymayız.',
          h: '<div class="an-trap">üç beş kişi ✓ · üç<span class="an-bad-t">-</span>beş kişi ✗</div>' }
      ] },

    { t: 'Kesmeli mi, kesmesiz mi?',
      steps: [{ s: 'Her boşluğa doğru eki yerleştir. Kesme işaretine ve tırnağa dikkat!' }],
      ia: { tip: 'bosluk', q: '<p>Ekleri <b>kesme işareti kuralına</b> uygun biçimde yerleştir.</p>',
        metin: '“Nutuk”[_] bir solukta okudum.<br>Yarın Ankara[_] gidiyoruz.<br>Türk Dil Kurumu[_] mektup yazdık.',
        secenek: ['u', '’u', '’ya', 'ya', 'na', '’na'], cevap: ['u', '’ya', 'na'],
        hint: 'Tırnaktan sonra gelen ek nasıl yazılır? Kesme hangi özel adlarda kullanılmaz?',
        why: 'Tırnaktan sonra gelen ek kesmesiz yazılır: “Nutuk”u. Yer adına gelen ek kesmeyle ayrılır: Ankara’ya. Kurum adına gelen ek kesmesiz: Türk Dil Kurumuna.',
        whyV: 'Tırnaktan sonra gelen ek kesmesiz yazılır. Yer adına gelen ek kesmeyle ayrılır: Ankara’ya. Kurum adına gelen ek ise kesmesiz yazılır: Türk Dil Kurumuna.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde üç nokta, <b>sayılabilecek örneklerin sürdüğünü</b> göstermek için kullanılmıştır?</p>',
        c: ['Tam kapıdan çıkıyordum ki…', 'Bahçede gül, lale, menekşe… her çiçek vardı.', 'Kılavuzu karga olanın burnu b…tan çıkmaz.', 'Karşıda yemyeşil bir orman…'], a: 'B',
        hint: 'Üç noktadan önce aynı türden sözcükler sıralanmış mı?',
        why: 'Gül, lale, menekşe sayılmış ve liste devam edebilir; üç nokta bunu gösteriyor. A ve D eksiltili cümle, C’de söylenmek istenmeyen söz var.',
        whyV: 'Gül, lale, menekşe sayılmış ve liste devam edebilir; üç nokta bunu gösteriyor. A ve D eksiltili cümle. C’de ise söylenmek istenmeyen bir söz var.' },
      steps: [{ s: 'Son soru, LGS’de iki kez çıkan görevden. Kolay gelsin!', v: 'Son soru, LGS’de iki kez çıkan görevden. Kolay gelsin!' }] }
  ]
};
