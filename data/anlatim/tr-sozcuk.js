/* Adım Adım Anlatım · Türkçe · Sözcükte Anlam (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-sozcuk'] = {
  title: 'Sözcükte Anlam',
  desc: 'Gerçek, yan, mecaz ve terim anlam; çok anlamlılık, altı çizili sözün bağlamdaki anlamı, deyim ve atasözlerinde anlam grupları, ikilemeler, anlam olayları ve boşluk doldurma tuzakları.',
  ozet: [
    'Sözcüğün anlamını cümle belirler. Gerçek anlam ilk akla gelendir; yan anlam benzerlikle kazanılır ve somut kalır (masanın ayağı); mecaz anlam gerçek anlamdan tamamen uzaklaşır (taş yürekli); terim anlam bir bilim ya da sanat dalına özgüdür (açı, perde, ofsayt).',
    'Çok anlamlı sözcük sorusunda gerçek anlamlı cümle en sık çeldiricidir. “Kullanılmamıştır” sorusunda her cümleyi tek tek eşleştir; eşleşmeyen anlamı bul.',
    'Altı çizili söz sorusunda şıkkı ifadenin yerine koy ve yeniden oku. Metnin başka cümlesindeki doğru bilgi, altı çizili sözün anlamı değildir.',
    '“Olamaz / değildir” sorusunda cevap, aynı alandan sözcük taşıyan ama anlama bir şey ekleyen şıktır (iç içe → karmaşık, berraklaştırmak → düzeltmek).',
    'Deyim bir durumu anlatır, öğüt vermez; atasözü toplumun ortak yargısıdır, çoğunlukla öğüt verir; özdeyişin söyleyeni bellidir.',
    'Tuzaklar: parmak ısırmak = şaşırmak, hayran kalmak (pişmanlık değil); ince eleyip sık dokumak = titizlik (tecrübe değil); ortak sözcük ortak anlam demek değildir (kendini paralamak ≠ kendini yiyip bitirmek).',
    'Deyimi metnin konusuyla değil, anlatılan durumla eşleştir. İkilemenin anlamını yüklemle birlikte oku.',
    'Anlam olayları: duyular arası aktarma (acı söz), ad aktarması (sobayı yaktık), dolaylama (ormanlar kralı), yansıma (şırıl şırıl).',
    'Boşluk doldurmada önce kolay boşlukla şık ele, bağlaçlara (fakat, çünkü) ve metnin tonuna bak; iki boşluğu da doğrulamadan işaretleme.'
  ],
  scenes: [
    { t: 'Anlamı cümle belirler',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Sözcük; gerçek, yan, mecaz ve terim anlama ayrılır">' +
        '<rect x="115" y="6" width="110" height="38" rx="10" class="boxa rv k1"/><text x="170" y="31" font-size="17" text-anchor="middle" font-weight="700" class="rv k1">SÖZCÜK</text>' +
        '<path class="st dr k2" d="M170 44 V58 H44 V74"/><path class="st dr k2" d="M170 58 H128 V74"/><path class="st dr k2" d="M170 58 H212 V74"/><path class="st dr k2" d="M170 58 H296 V74"/>' +
        '<rect x="4" y="74" width="80" height="54" rx="9" class="box rv k3"/><text x="44" y="97" font-size="13" text-anchor="middle" font-weight="700" class="rv k3">Gerçek</text><text x="44" y="116" font-size="10" text-anchor="middle" class="mut rv k3">ilk akla gelen</text>' +
        '<rect x="88" y="74" width="80" height="54" rx="9" class="box rv k4"/><text x="128" y="97" font-size="13" text-anchor="middle" font-weight="700" class="rv k4">Yan</text><text x="128" y="116" font-size="10" text-anchor="middle" class="mut rv k4">benzerlikle</text>' +
        '<rect x="172" y="74" width="80" height="54" rx="9" class="box rv k5"/><text x="212" y="97" font-size="13" text-anchor="middle" font-weight="700" class="rv k5">Mecaz</text><text x="212" y="116" font-size="10" text-anchor="middle" class="mut rv k5">tamamen uzak</text>' +
        '<rect x="256" y="74" width="80" height="54" rx="9" class="box rv k6"/><text x="296" y="97" font-size="13" text-anchor="middle" font-weight="700" class="rv k6">Terim</text><text x="296" y="116" font-size="10" text-anchor="middle" class="mut rv k6">bilim, sanat</text>' +
        '<text x="44" y="152" font-size="12" text-anchor="middle" class="acc rv k3">elini tuttu</text>' +
        '<text x="128" y="152" font-size="12" text-anchor="middle" class="acc rv k4">dağın eteği</text>' +
        '<text x="212" y="152" font-size="12" text-anchor="middle" class="acc rv k5">taş yürekli</text>' +
        '<text x="296" y="152" font-size="12" text-anchor="middle" class="acc rv k6">dik açı</text>' +
        '<text x="170" y="186" font-size="12" text-anchor="middle" class="mut rv k7">Hangisi olduğunu cümle söyler.</text></svg>',
      steps: [
        { s: 'Hoş geldin! Türkçenin ilk sorularının çoğu bu konudan gelir, o yüzden sağlam başlayalım.', on: '.k1' },
        { s: 'Bir sözcüğün anlamı sözlükte tek başına durduğu gibi değil, cümlede nasıl kullanıldığına göre belirlenir.', on: '.k2' },
        { s: 'Gerçek anlam, sözcüğü duyunca aklına gelen ilk anlamdır. “Elini tuttu” dediğimizde olduğu gibi.', on: '.k3' },
        { s: 'Yan anlam, gerçek anlamla bağı kopmadan, genelde bir benzerlikle kazanılır. Dağın eteği, kapının kolu gibi.', on: '.k4' },
        { s: 'Mecaz anlamda ise sözcük gerçek anlamından tamamen uzaklaşır. “Taş yürekli” biri, taştan yapılmış değil, acımasızdır.', on: '.k5' },
        { s: 'Terim anlam da bir bilime, sanata ya da mesleğe özgü anlamdır. Açı, kesir, perde, ofsayt gibi.', on: '.k6' },
        { s: 'Yani aynı sözcük, bir cümlede gerçek, öbüründe mecaz olabilir. Kararı hep cümle verir.', on: '.k7' }
      ] },

    { t: 'Yan anlam mı, mecaz mı?',
      steps: [
        { s: 'Öğrencilerin en çok karıştırdığı ikili bu. Şimdi şuna bir bakalım.',
          h: '<table class="an-tbl"><tr><th>Yan anlam</th><th>Mecaz anlam</th></tr>' +
             '<tr class="rv y1"><td>masanın <span class="an-w">ayağı</span></td><td><span class="an-w">taş</span> yürekli</td></tr>' +
             '<tr class="rv y2"><td>şişenin <span class="an-w">boğazı</span></td><td>çok <span class="an-w">ince</span> davrandı <small>(nazik)</small></td></tr>' +
             '<tr class="rv y3"><td>dağın <span class="an-w">eteği</span></td><td><span class="an-w">sıcak</span> bir karşılama <small>(içten)</small></td></tr></table>' },
        { s: 'Masanın ayağı da tıpkı insan ayağı gibi masayı taşır. Arada somut bir benzerlik var, bu yan anlam.', on: '.y1' },
        { s: 'Şişenin boğazı, dağın eteği de öyle. Hepsi hâlâ somut bir nesnenin bir bölümünü adlandırıyor.', on: '.y2,.y3' },
        { s: 'Sağ sütuna bak: “ince davranmak” nazik olmak, “sıcak karşılama” içten bir karşılama. Sözcükler soyut bir duruma aktarılmış, bu mecaz.', mk: '.y2 td,.y3 td' },
        { s: 'Sana kısa bir test öğreteyim: Sözcük hâlâ somut bir şeyin parçasını anlatıyorsa çoğunlukla yan anlamdır.',
          h: '<div class="an-rule"><b>Kısa test:</b> Somut bir nesnenin bölümünü mü adlandırıyor? → <b>yan anlam</b>. Soyut bir duruma mı aktarılmış? → <b>mecaz</b></div>' }
      ] },

    { t: 'Anlam türlerini ayır',
      steps: [{ s: 'Koyu sözcükleri anlam türüne göre kutulara yerleştir. Önce cümleye, sonra kutusuna dokun.' }],
      ia: {
        tip: 'grup',
        q: '<p>Koyu sözcük bu cümlede hangi anlamda kullanılmış?</p>',
        gruplar: ['Gerçek', 'Yan', 'Mecaz', 'Terim'],
        ogeler: [{ m: 'Kapının <b>kolu</b> kırıldı.', g: 1 }, { m: 'Çocuğun <b>kolu</b> alçıya alındı.', g: 0 }, { m: '<b>Taş</b> yürekli bir adam', g: 2 }, { m: 'Bahçeye <b>taş</b> döşendi.', g: 0 }, { m: 'Şişenin <b>boğazı</b> dar.', g: 1 }, { m: '<b>Sıcak</b> bir karşılama', g: 2 }, { m: 'Üçgenin iç <b>açıları</b>', g: 3 }, { m: 'Oyuncu <b>ofsayta</b> düştü.', g: 3 }, { m: '<b>Ağır</b> bir söz söyledi.', g: 2 }],
        hint: 'Somut bir nesnenin bir bölümünü adlandırıyorsa yan anlam, soyut bir duruma aktarılmışsa mecaz, bir bilim ya da spor dalına özgüyse terim anlamdır.',
        why: 'Kolu alçıya alınan çocuk ve döşenen taş gerçek anlamda. Kapının kolu, şişenin boğazı yan anlamda. Taş yürek, sıcak karşılama, ağır söz mecaz. Açı ve ofsayt terim. Aynı “kol” ve “taş”, cümleye göre tür değiştirdi.'
      } },

    { t: 'Çok anlamlılık: “tutmak”',
      base: '<svg class="an-svg" viewBox="0 0 340 282" role="img" aria-label="Tutmak fiilinin beş cümlede beş ayrı anlamı">' +
        '<rect x="4" y="112" width="78" height="40" rx="10" class="boxa rv t0"/><text x="43" y="137" font-size="15" text-anchor="middle" font-weight="700" class="rv t0">tutmak</text>' +
        '<path class="st dr t1" d="M82 132 C92 132 88 28 102 28"/><path class="st dr t2" d="M82 132 C92 132 88 80 102 80"/><path class="st dr t3" d="M82 132 H102"/><path class="st dr t4" d="M82 132 C92 132 88 184 102 184"/><path class="st dr t5" d="M82 132 C92 132 88 236 102 236"/>' +
        '<rect x="102" y="6" width="234" height="44" rx="9" class="box rv t1"/><text x="112" y="24" font-size="13" font-weight="700" class="rv t1">adamın elini tuttu</text><text x="112" y="42" font-size="11" class="acc rv t1">elle kavramak (gerçek anlam)</text>' +
        '<rect x="102" y="58" width="234" height="44" rx="9" class="box rv t2"/><text x="112" y="76" font-size="13" font-weight="700" class="rv t2">eşyalar dolabı tuttu</text><text x="112" y="94" font-size="11" class="acc rv t2">bir yeri kaplamak</text>' +
        '<rect x="102" y="110" width="234" height="44" rx="9" class="box rv t3"/><text x="112" y="128" font-size="13" font-weight="700" class="rv t3">sözleri birbirini tutmuyor</text><text x="112" y="146" font-size="11" class="acc rv t3">birbirine uymak</text>' +
        '<rect x="102" y="162" width="234" height="44" rx="9" class="box rv t4"/><text x="112" y="180" font-size="13" font-weight="700" class="rv t4">onu deniz tuttu</text><text x="112" y="198" font-size="11" class="acc rv t4">bulantı vermek</text>' +
        '<rect x="102" y="214" width="234" height="44" rx="9" class="box rv t5"/><text x="112" y="232" font-size="13" font-weight="700" class="rv t5">denize yakın ev tuttuk</text><text x="112" y="250" font-size="11" class="acc rv t5">kiralamak</text>' +
        '<text x="170" y="276" font-size="12" text-anchor="middle" class="mut rv t6">Sözcük aynı; anlamı her cümlede başka.</text></svg>',
      steps: [
        { s: 'Türkçede tutmak, bırakmak, vurmak, dokunmak gibi temel fiillerin onlarca anlamı vardır.', on: '.t0' },
        { s: 'Mesela “tutmak”. İlk cümlede eli kavramak anlamında, yani gerçek anlamıyla kullanılmış.', on: '.t1' },
        { s: 'Eşyalar dolabı tuttu dersek bu kez “bir yeri kaplamak” anlamına geliyor.', on: '.t2' },
        { s: 'Söyledikleri birbirini tutmuyorsa, birbirine uymuyor demektir.', on: '.t3' },
        { s: 'Deniz tutması bulantı vermek, ev tutmak da kiralamak. Gördün mü, sözcük aynı ama anlam her cümlede başka.', on: '.t4,.t5' },
        { s: 'LGS sınavında ya sözlük anlamları numaralı verilir, ya da bir anlam tanımlanıp hangi cümlede karşılandığı sorulur.', on: '.t6' }
      ] },

    { t: 'Tuzak: gerçek anlam ve “kullanılmamıştır”',
      steps: [
        { s: 'Burada çok dikkat et, LGS sınavında en sık düşülen tuzaklardan biri bu.',
          h: '<div class="an-trap"><b>Gerçek anlam çeldiricisi:</b> Yan ya da mecaz anlam sorulduğunda şıklardan biri neredeyse hep sözcüğün <b>gerçek anlamıdır</b>.</div>' },
        { s: 'Bir yıl “dokunmak” için sataşmak, duygulandırmak, değinmek anlamları verildi. Cevap, gerçek anlamlı “evraklara dokunmak” cümlesiydi.',
          h: '<div class="an-ex"><span class="an-l">Verilen anlamlar: sataşmak · duygulandırmak · değinmek</span><span class="an-l">Cevap: evraklara <span class="an-w">dokunmak</span> = ellemek <span class="an-ok-t">gerçek anlam</span></span></div>' },
        { s: 'Bir başka tuzak da “kullanılmamıştır” sorusu. Şıklarda dört anlam olur, cümlelerde karşılığı olmayanı bulursun.',
          h: '<div class="an-ex"><span class="an-l"><b>Yöntem:</b></span><span class="an-l">1. Her cümleyi tek tek oku, anlamını kendi sözünle söyle.</span><span class="an-l">2. O anlamı şıklardan biriyle eşleştir, eşleşeni çiz.</span><span class="an-l">3. Elde kalan şık cevaptır.</span></div>' },
        { s: 'Şunu da bil: Bazen bir cümlenin anlamı şıklarda hiç yoktur. “Tamir etmeyi bıraktı” ara vermek demektir, ertelemek değil. Zorla eşleştirme.',
          h: '<div class="an-tip">“Tamir etmeyi <span class="an-w">bıraktı</span>” = ara verdi · <span class="an-bad-t">erteledi</span> → Hiçbir şıkla eşleşmeyen cümle de olabilir.</div>' }
      ] },

    { t: '“Bırakmak”: kullanılmayan anlam',
      steps: [{ s: 'Üç anlam verildi. Bu anlamların hiçbirini karşılamayan cümleye dokun.' }],
      ia: {
        tip: 'gorselsec',
        q: '<p>“Bırakmak” için verilen anlamlar: <b>1)</b> terk etmek, ayrılmak <b>2)</b> emanet etmek <b>3)</b> bir alışkanlığa son vermek. Bu anlamların <b>hiçbiriyle</b> kullanılmamış cümleye dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 214" role="group" aria-label="Dört cümle"><g data-b="r1" aria-label="Babam yıllar önce sigarayı bıraktı."><rect x="4" y="6" width="332" height="44" rx="9" class="box"/><text x="14" y="32" font-size="14">Babam yıllar önce sigarayı bıraktı.</text></g><g data-b="r2" aria-label="Anahtarı komşumuza bıraktık."><rect x="4" y="58" width="332" height="44" rx="9" class="box"/><text x="14" y="84" font-size="14">Anahtarı komşumuza bıraktık.</text></g><g data-b="r3" aria-label="Kalemi masanın üstüne bıraktı."><rect x="4" y="110" width="332" height="44" rx="9" class="box"/><text x="14" y="136" font-size="14">Kalemi masanın üstüne bıraktı.</text></g><g data-b="r4" aria-label="Köyünü bırakıp şehre göç etti."><rect x="4" y="162" width="332" height="44" rx="9" class="box"/><text x="14" y="188" font-size="14">Köyünü bırakıp şehre göç etti.</text></g></svg>',
        dogru: ['r3'],
        hint: 'Her cümleyi kendi sözünle anlat ve numaralı anlamlardan biriyle eşleştir. Eşleşmeyen cümle cevaptır; gerçek anlamı unutma.',
        why: 'Kalemi masaya bırakmak, onu elden bir yere koymaktır; bu gerçek anlam listede yok. Sigarayı bırakmak alışkanlığa son vermek, anahtarı bırakmak emanet etmek, köyü bırakmak da terk etmektir.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>“Kırmak” sözcüğü aşağıdakilerin hangisinde <b>“gücendirmek, üzmek”</b> anlamında kullanılmıştır?</p>',
        c: ['Bulaşık yıkarken en sevdiği bardağı kırdı.', 'Sert sözleriyle en yakın arkadaşını kırdı.', 'Pazarlık edince satıcı fiyattan biraz kırdı.', 'Ağaçlar, soğuk rüzgârın hızını kırıyordu.'], a: 'B',
        hint: 'Gerçek anlamlı cümleyi hemen ele. Kalanlarda “kırdı” yerine “üzdü” yazınca hangisi anlamlı kalıyor?',
        why: 'B’de “arkadaşını kırdı”, arkadaşını üzdü, gücendirdi demektir. A’da sözcük gerçek anlamıyla, yani parçalamak anlamında; C’de indirim yapmak, D’de azaltmak anlamında kullanılmış.' },
      steps: [{ s: 'Şimdi sıra sende. Şıkları dikkatle oku, seçtikten sonra İşaretle’ye bas.' }] },

    { t: 'Altı çizili söz: altın kural',
      steps: [
        { s: 'Çıkmış sorularda en çok gelen kalıp şu: Metinde bir ifadenin altı çizilir ve bu ifadeyle anlatılmak istenen sorulur.',
          h: '<svg class="an-svg" viewBox="0 0 340 152" role="img" aria-label="Altı çizili sözün anlamını bulmada dört adım">' +
            '<rect x="4" y="6" width="160" height="58" rx="10" class="box rv f1"/><text x="84" y="30" font-size="13" text-anchor="middle" font-weight="700" class="rv f1">1. Düz anlam</text><text x="84" y="50" font-size="11" text-anchor="middle" class="mut rv f1">burada kalma!</text>' +
            '<path class="st dr f2" d="M166 35 H174"/>' +
            '<rect x="176" y="6" width="160" height="58" rx="10" class="box rv f2"/><text x="256" y="30" font-size="13" text-anchor="middle" font-weight="700" class="rv f2">2. Yakın bağlam</text><text x="256" y="50" font-size="11" text-anchor="middle" class="mut rv f2">önceki ve sonraki cümle</text>' +
            '<path class="st dr f3" d="M256 64 V76 H84 V86"/>' +
            '<rect x="4" y="86" width="160" height="58" rx="10" class="box rv f3"/><text x="84" y="110" font-size="13" text-anchor="middle" font-weight="700" class="rv f3">3. Kendi sözünle</text><text x="84" y="130" font-size="11" text-anchor="middle" class="mut rv f3">şıklara bakmadan söyle</text>' +
            '<path class="st dr f4" d="M166 115 H174"/>' +
            '<rect x="176" y="86" width="160" height="58" rx="10" class="boxa rv f4"/><text x="256" y="110" font-size="13" text-anchor="middle" font-weight="700" class="rv f4">4. Yerine koy</text><text x="256" y="130" font-size="11" text-anchor="middle" class="mut rv f4">şıkkı koy, yeniden oku</text></svg>',
          on: '.f1,.f2,.f3' },
        { s: 'Bunun çok güzel bir çözüm yolu var. Şıkkı altı çizili sözün yerine koy, cümleyi baştan oku.', on: '.f4',
          h: '<div class="an-rule"><b>Altın kural:</b> Şıkkı ifadenin yerine koy, cümleyi yeniden oku. Anlam bozulmuyorsa ve şık metnin başka bir cümlesinden ödünç alınmamışsa doğrudur.</div>' },
        { s: 'Hadi bir örnekle deneyelim.',
          h: '<div class="an-ex"><span class="an-l">“Kitaplar, <span class="an-w">zihnimi tanımadığım diyarlara doğru yola çıkardı</span>.”</span>' +
             '<span class="an-l rv a1">Yerine koy: Kitaplar, <b>farklı düşünmemi sağladı</b>. <span class="an-ok-t">anlam korunuyor ✓</span></span>' +
             '<span class="an-l rv a2">Yerine koy: Kitaplar, <b>beni yolculuğa çıkardı</b>. <span class="an-bad-t">sözcüğü sözcüğüne ✗</span></span></div>' },
        { s: 'Kitap insanı farklı düşüncelere götürür. Yerine koyunca anlam yerinde duruyor, işte doğru şık bu.', on: '.a1' },
        { s: 'Ama ifadeyi sözcüğü sözcüğüne, gerçek bir yolculuk gibi okursan yanılırsın. Altı çizili söz çoğunlukla mecazlıdır.', on: '.a2' }
      ] },

    { t: 'Altı çizili sözün üç tuzağı',
      steps: [
        { s: 'Şimdi bu sorulardaki üç büyük tuzağa bakalım.',
          h: '<div class="an-trap"><b>1. Metnin başka cümlesi:</b> Şıkta metinde geçen doğru bir bilgi vardır ama altı çizili sözün anlamı değildir.</div>' },
        { s: 'Birinci tuzak çok sinsi. Şık metinde gerçekten yazıyor diye doğru sanma. Soru, metnin genelini değil, yalnızca o ifadenin anlamını soruyor.',
          h: '<svg class="an-svg" viewBox="0 0 340 176" role="img" aria-label="Şık metnin başka cümlesine dayanıyorsa altı çizili sözün anlamı değildir">' +
            '<text x="92" y="16" font-size="12" text-anchor="middle" class="mut rv u1">METİN</text>' +
            '<rect x="4" y="24" width="176" height="40" rx="8" class="box rv u1"/><text x="14" y="49" font-size="12" class="rv u1">1. cümle</text>' +
            '<rect x="4" y="70" width="176" height="40" rx="8" class="boxa rv u1"/><text x="14" y="95" font-size="12" font-weight="700" class="rv u1">altı çizili söz</text><path class="st rv u1" d="M14 100 H112"/>' +
            '<rect x="4" y="116" width="176" height="40" rx="8" class="box rv u1"/><text x="14" y="141" font-size="12" class="rv u1">3. cümle (doğru bilgi)</text>' +
            '<rect x="236" y="116" width="100" height="40" rx="8" class="box rv u2"/><text x="286" y="141" font-size="13" text-anchor="middle" font-weight="700" class="rv u2">Şık A ✗</text>' +
            '<path class="st2 dr u2" d="M234 136 H184"/><text x="208" y="170" font-size="11" text-anchor="middle" class="mut rv u2">metinde var ama başka cümlede</text>' +
            '<rect x="236" y="70" width="100" height="40" rx="8" class="boxa rv u3"/><text x="286" y="95" font-size="13" text-anchor="middle" font-weight="700" class="rv u3">Şık B ✓</text>' +
            '<path class="st dr u3" d="M234 90 H184"/><text x="286" y="60" font-size="11" text-anchor="middle" class="acc rv u3">yerine konabiliyor</text></svg>',
          on: '.u1,.u2,.u3' },
        { s: 'İkincisi, sözcüğü sözcüğüne okumak. “Çocukların arasından çıkamadım” diyen yazar, eserlerini hep çocuklar için yazdığını anlatıyordu.',
          h: '<div class="an-trap"><b>2. Sözcüğü sözcüğüne okuma:</b> “çocukların arasından çıkamadım” → eserlerim hep çocuklara yönelikti <small>(mecaz)</small></div>' },
        { s: 'Üçüncüsü, iki ifade birlikte sorulduğunda olur. Çeldiricide birinin anlamı doğru, diğerininki yanlış verilir.',
          h: '<div class="an-trap"><b>3. Çift altı çizili söz:</b> Şık “anlam 1 · anlam 2” biçimindeyse ikisini <b>ayrı ayrı</b> denetle.</div>' },
        { s: 'Yarısı doğru olan şık, yanlış şıktır. Bunu hiç unutma.',
          h: '<div class="an-ex"><span class="an-l">Şık: anlam 1 <span class="an-ok-t">✓</span> · anlam 2 <span class="an-bad-t">✗</span> → <b>şık yanlış</b></span></div>' }
      ] },

    { t: 'Altı çizili söz: tuzak taraması',
      steps: [{ s: 'Altı çizili söz sorularıyla ilgili dört ifade var. Her biri için Doğru ya da Yanlış seç.' }],
      ia: {
        tip: 'dogruyanlis',
        q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [{ m: 'Şıktaki bilgi metnin başka bir cümlesinde geçiyorsa, altı çizili sözün anlamı odur.', d: false, a: 'Metinde doğru olan her bilgi, o ifadenin anlamı değildir.' }, { m: 'Şık, ifadenin yerine konunca anlam korunuyorsa güçlü bir adaydır.', d: true, a: 'Altın kural: yerine koy, yeniden oku.' }, { m: 'İki ifade birlikte sorulduğunda birinin anlamını doğrulamak yeterlidir.', d: false, a: 'Yarısı doğru olan şık yanlıştır; ikisini de denetle.' }, { m: '“Çocukların arasından çıkamadım.” sözü, eserlerinin hep çocuklara yönelik olduğunu anlatabilir.', d: true, a: 'Altı çizili söz çoğunlukla mecazlıdır.' }],
        hint: 'Soru metnin genelini değil, yalnızca o ifadenin anlamını sorar. İfade de çoğu zaman mecazlıdır.',
        why: 'Yerine koyma yöntemi güvenlidir. Metinden ödünç alınmış bilgi ve yarısı doğru şık ise en bilinen iki çeldiricidir.'
      } },

    { t: '“Olamaz” ve “değildir” soruları',
      steps: [
        { s: 'Bazen soru tersten gelir: Altı çizili sözün anlamı hangisi olamaz?',
          h: '<div class="an-rule"><b>“Olamaz / değildir” kökü:</b> 3 şık ifadenin eş ya da yakın anlamlısı · 1 şık aynı alandan ama anlama bir şey <b>ekliyor</b> → cevap</div>' },
        { s: 'Bu sorularda üç şık ifadenin eş ya da yakın anlamlısıdır. Bir şık ise çok yakın görünür ama farklı bir şey söyler.',
          h: '<div class="an-ex"><span class="an-l">“Bu romanda gerçekle hayal <span class="an-w">iç içe</span>.”</span>' +
             '<span class="an-l rv o1"><span class="an-ok-t">birbirine karışmak ✓</span> · <span class="an-ok-t">bir bütün olmak ✓</span> · <span class="an-ok-t">aynı noktada buluşmak ✓</span></span>' +
             '<span class="an-l rv o2"><span class="an-bad-t">karmaşık hâle gelmek</span> ← olumsuzluk eklenmiş</span></div>' },
        { s: 'İç içe olmak; birbirine karışmak, bir bütün olmak demek. Bunlar uyuyor.', on: '.o1' },
        { s: 'Ama “karmaşık hâle gelmek” ifadeye olumsuz bir anlam ekliyor. Metin karmaşa demiyor ki! Cevap bu.', on: '.o2' },
        { s: 'Bir örnek daha: “Bulanık düşünceleri berraklaştırmak” kuşkuları gidermektir, yanlışları düzeltmek değil. Belirsiz olan şey yanlış değildir.',
          h: '<div class="an-rule">Her şıkta kendine sor: <b>“Bu ifade bunu söylüyor mu, yoksa ben mi ekliyorum?”</b></div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>“Kitaplar, insanın <span class="an-w">ufkunu genişletir</span>.”</p><p>Bu cümledeki altı çizili sözün açıklaması aşağıdakilerden hangisi <b>olamaz</b>?</p>',
        c: ['Bakış açısını zenginleştirmek', 'Farklı düşüncelerle tanıştırmak', 'Olaylara daha geniş açıdan bakmasını sağlamak', 'Her konuda kesin ve doğru bilgi sahibi yapmak'], a: 'D',
        hint: 'Hangi şık ifadede olmayan bir şeyi, bir kesinliği ekliyor?',
        why: 'Ufku genişletmek; bakış açısını zenginleştirmek, yeni düşüncelere açmaktır. D ise ifadeye “her konuda kesin bilgi” anlamı ekliyor; cümle bunu söylemiyor.' },
      steps: [{ s: 'Soru kökü “olamaz” diyor. Şıkları yerine koyarak dene.' }] },

    { t: 'Deyim, atasözü, özdeyiş',
      base: '<svg class="an-svg" viewBox="0 0 340 236" role="img" aria-label="Deyim, atasözü ve özdeyişin karşılaştırması">' +
        '<text x="6" y="58" font-size="12" font-weight="700" class="mut rv d0">Biçim</text><text x="6" y="96" font-size="12" font-weight="700" class="mut rv d0">Öğüt</text><text x="6" y="134" font-size="12" font-weight="700" class="mut rv d0">Söyleyen</text>' +
        '<path class="ln rv d0" d="M4 70 H336 M4 108 H336 M4 146 H336"/>' +
        '<rect x="78" y="8" width="84" height="28" rx="8" class="boxa rv d1"/><text x="120" y="27" font-size="13" text-anchor="middle" font-weight="700" class="rv d1">Deyim</text>' +
        '<text x="120" y="58" font-size="11" text-anchor="middle" class="rv d1">söz öbeği</text><text x="120" y="96" font-size="11" text-anchor="middle" class="rv d1">vermez</text><text x="120" y="134" font-size="11" text-anchor="middle" class="rv d1">belli değil</text>' +
        '<rect x="166" y="8" width="84" height="28" rx="8" class="boxa rv d2"/><text x="208" y="27" font-size="13" text-anchor="middle" font-weight="700" class="rv d2">Atasözü</text>' +
        '<text x="208" y="58" font-size="11" text-anchor="middle" class="rv d2">cümle</text><text x="208" y="96" font-size="11" text-anchor="middle" class="rv d2">çoğunlukla</text><text x="208" y="134" font-size="11" text-anchor="middle" class="rv d2">halkın malı</text>' +
        '<rect x="254" y="8" width="84" height="28" rx="8" class="boxa rv d3"/><text x="296" y="27" font-size="13" text-anchor="middle" font-weight="700" class="rv d3">Özdeyiş</text>' +
        '<text x="296" y="58" font-size="11" text-anchor="middle" class="rv d3">cümle</text><text x="296" y="96" font-size="11" text-anchor="middle" class="rv d3">verebilir</text><text x="296" y="134" font-size="11" text-anchor="middle" class="acc rv d3">belli kişi</text>' +
        '<text x="6" y="174" font-size="11" class="acc rv d1">Deyim: göze almak, burnunda tütmek</text>' +
        '<text x="6" y="198" font-size="11" class="acc rv d2">Atasözü: Damlaya damlaya göl olur.</text>' +
        '<text x="6" y="222" font-size="11" class="acc rv d3">Özdeyiş: Hayatta en hakiki mürşit ilimdir. (Atatürk)</text></svg>',
      steps: [
        { s: 'Gelelim deyim ve atasözlerine. Önce ikisini ayıralım.', on: '.d0' },
        { s: 'Deyim, en az iki sözcükten oluşan, genellikle mecazlı, kalıplaşmış bir söz öbeğidir. Bir durumu anlatır ama öğüt vermez.', on: '.d1' },
        { s: 'Atasözü ise uzun deneyimlerden süzülmüş, toplumun ortak yargısını bildiren bir cümledir. Çoğu zaman öğüt verir.', on: '.d2' },
        { s: 'Özdeyiş de atasözüne benzer ama söyleyeni bellidir. “Hayatta en hakiki mürşit ilimdir” sözü Atatürk’ündür.', on: '.d3' },
        { s: 'LGS bunları çoğunlukla anlam gruplarıyla sorar: Hangilerinde üzüntü var, hangisinde tecrübe yok gibi.',
          h: '<div class="an-tip"><b>Soru kalıpları:</b> “Hangilerinde üzüntü anlamı vardır?” · “Hangisinde tecrübe anlamı yoktur?” · “Hangisi ön yargı bildirmez?”</div>' }
      ] },

    { t: 'Anlam grupları ve tuzakları',
      base: '<table class="an-tbl"><tr><th>Anlam</th><th>Örnekler</th></tr>' +
        '<tr class="rv g1"><td><b>Üzüntü</b></td><td>kendini yiyip bitirmek, içi kan ağlamak</td></tr>' +
        '<tr class="rv g2"><td><b>Pişmanlık</b></td><td>dizini dövmek, bin pişman olmak</td></tr>' +
        '<tr class="rv g3"><td><b>Tecrübe</b></td><td>eski kurt, insan sarrafı</td></tr>' +
        '<tr class="rv g4"><td><b>Sevinç</b></td><td>etekleri zil çalmak, ağzı kulaklarına varmak</td></tr>' +
        '<tr class="rv g5"><td><b>Özlem</b></td><td>burnunda tütmek, gözü yollarda kalmak</td></tr></table>',
      steps: [
        { s: 'Sık sorulan anlam gruplarına bir göz atalım.', on: '.g1,.g2' },
        { s: 'Tecrübe için “eski kurt”, “insan sarrafı”. Sevinç ve özlem için de bu deyimleri aklında tut.', on: '.g3,.g4,.g5' },
        { s: 'Şimdi dikkat! “Parmak ısırmak” pişmanlık değildir. Şaşırmak, hayran kalmak demektir.',
          h: '<div class="an-trap"><span class="an-w">parmak ısırmak</span> = şaşırmak, hayran kalmak <span class="an-bad-t">pişmanlık</span><br><span class="pq2"><span class="an-w">ince eleyip sık dokumak</span> = titizlik <span class="an-bad-t">tecrübe</span></span></div>' },
        { s: '“İnce eleyip sık dokumak” da tecrübe değil, titizlik bildirir. İkisi de çıkmış sorularda çeldirici oldu.', mk: '.pq2' },
        { s: 'Bir de ortak sözcük tuzağı var. “Kendini paralamak” çok çabalamak, “kendini yiyip bitirmek” ise üzüntüdür. Aynı sözcükle başlıyor diye aynı anlamda değiller.',
          h: '<div class="an-rule">Ortak sözcük, ortak anlam demek değildir. <small>ağzı sıkı = sır saklayan · eli sıkı = cimri</small></div>' },
        { s: 'Son olarak, deyimi metnin konusuyla değil, anlatılan durumla eşleştir. Gurbet anlatılıyor diye her zaman “burnunda tütmek” cevap olmaz.',
          h: '<svg class="an-svg" viewBox="0 0 340 168" role="img" aria-label="Deyim metnin konusuyla değil anlatılan durumla eşleşir">' +
            '<rect x="4" y="8" width="150" height="66" rx="10" class="box rv z1"/><text x="79" y="30" font-size="11" text-anchor="middle" class="mut rv z1">metnin konusu</text><text x="79" y="54" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">zorlu bir yolculuk</text>' +
            '<rect x="4" y="94" width="150" height="66" rx="10" class="boxa rv z2"/><text x="79" y="116" font-size="11" text-anchor="middle" class="mut rv z2">anlatılan durum</text><text x="79" y="140" font-size="12" text-anchor="middle" font-weight="700" class="rv z2">“ne çıkarsa çıksın”</text>' +
            '<path class="st2 dr z1" d="M156 41 H196"/><rect x="198" y="20" width="138" height="42" rx="9" class="box rv z1"/><text x="267" y="46" font-size="13" text-anchor="middle" class="rv z1">burnunda tütmek ✗</text>' +
            '<path class="st dr z2" d="M156 127 H196"/><rect x="198" y="106" width="138" height="42" rx="9" class="boxa rv z2"/><text x="267" y="132" font-size="13" text-anchor="middle" font-weight="700" class="rv z2">göze almak ✓</text></svg>',
          on: '.z1,.z2' }
      ] },

    { t: 'Üzüntü bildirmeyenleri ele',
      steps: [{ s: 'Bu deyimlerin bazıları üzüntü bildirmiyor. Onları bul ve ele.' }],
      ia: {
        tip: 'eleme',
        q: '<p>Aşağıdaki deyimlerden <b>üzüntü bildirmeyenleri</b> ele.</p>',
        ogeler: ['kendini yiyip bitirmek', 'kendini paralamak', 'içi kan ağlamak', 'parmak ısırmak', 'yüreği parçalanmak', 'dizini dövmek', 'kendini harap etmek'],
        ele: [1, 3, 5],
        hint: 'Ortak sözcüğe aldanma. Her deyimi bir cümlede kullanıp ne anlattığını düşün.',
        why: 'Kendini paralamak çok çabalamak, parmak ısırmak şaşırıp hayran kalmak, dizini dövmek de pişmanlıktır. Kalan dört deyim derin bir üzüntü bildirir.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>pişmanlık</b> anlamı taşıyan bir deyim kullanılmıştır?</p>',
        c: ['Gösteriyi izleyenler, çocuğun yeteneğine parmak ısırdı.', 'Eline geçen fırsatı kaçırınca dizini dövdü.', 'Bursu kazandığını duyunca etekleri zil çaldı.', 'Yıllardır uzakta olan dedesinin köyü burnunda tütüyordu.'], a: 'B',
        hint: '“Parmak ısırmak” sana neyi hatırlatıyor? Tuzak kutusunu düşün.',
        why: '“Dizini dövmek” pişmanlık bildirir. A’daki parmak ısırmak hayran kalmak, C’deki etekleri zil çalmak sevinç, D’deki burnunda tütmek özlem anlamındadır.' },
      steps: [{ s: 'Bu soruda bir tuzak var, bakalım yakalayabilecek misin?' }] },

    { t: 'İkilemeler',
      steps: [
        { s: 'İkileme, anlamı güçlendirmek için sözcüklerin yan yana kullanılmasıdır. Yavaş yavaş, eğri büğrü, er geç gibi.',
          h: '<div class="an-grid"><div><b>Aynı sözcük</b>yavaş yavaş, sık sık</div><div><b>Biri anlamsız</b>eğri büğrü</div><div><b>Zıt anlamlı</b>er geç, aşağı yukarı</div></div>' },
        { s: 'Bir yıl LGS sınavında dört şıkta da “ora, bura” ikilemesi vardı. Hepsi birbirine benziyordu ama anlamları farklıydı.',
          h: '<table class="an-tbl"><tr class="rv i1"><td>Kitabın <span class="an-w">orasından burasından</span> okudu.</td><td>sıra gözetmeden</td></tr>' +
             '<tr class="rv i2"><td>Bu olayı <span class="an-w">orada burada</span> anlatıyor.</td><td>her yerde, herkese</td></tr>' +
             '<tr class="rv i3"><td>Gün boyu <span class="an-w">oradan oraya</span> koştu.</td><td>durmadan yer değiştirme</td></tr></table>' },
        { s: 'Kitabın orasından burasından okumak, belli bir sıra gözetmeden okumak demek.', on: '.i1' },
        { s: 'Orada burada anlatmak ise her yerde, herkese anlatmak. Oradan oraya koşmak da durmadan bir yerden bir yere gitmek.', on: '.i2,.i3' },
        { s: 'Kural basit: İkilemenin anlamını tek başına değil, yüklemle birlikte okuyarak bul.',
          h: '<div class="an-tip">İkilemeyi <b>yüklemle birlikte</b> oku: “okudu” ile “anlatıyor” aynı ikilemeye başka anlam verir.</div>' }
      ] },

    { t: 'İkilemeyi anlamıyla eşleştir',
      steps: [{ s: 'Her ikilemeyi cümledeki anlamıyla eşleştir. Önce cümleye, sonra anlamına dokun.' }],
      ia: {
        tip: 'eslestir',
        q: '<p>Koyu ikilemeyi bu cümlede kazandığı anlamla eşleştir.</p>',
        solBaslik: 'Cümle',
        sagBaslik: 'Anlamı',
        sol: ['Bizi <b>sık sık</b> arar.', 'Yol <b>aşağı yukarı</b> iki saat sürdü.', '<b>Ufak tefek</b> eşyaları topladı.', '<b>Er geç</b> gerçeği öğrenecek.', 'Kitabın <b>orasından burasından</b> okudu.'],
        sag: ['çoğu zaman', 'yaklaşık', 'küçük, önemsiz', 'eninde sonunda', 'sıra gözetmeden'],
        hint: 'İkilemeyi yüklemle birlikte düşün: ne kadar sürdü, ne zaman öğrenecek, nasıl okudu?',
        why: 'Sık sık çoğu zaman, aşağı yukarı yaklaşık, ufak tefek küçük ve önemsiz, er geç eninde sonunda demektir. Orasından burasından ise sıra gözetmeden anlamı taşır.'
      } },

    { t: 'Boşluk doldurma',
      steps: [
        { s: 'Son yıllarda yeni bir kalıp geldi: Metinde iki boşluk var, şıklar “sözcük, sözcük” biçiminde.',
          h: '<div class="an-ex"><span class="an-l">Metin: … çok <b>(I) ______</b> biridir … <b>(II) ______</b> …</span><span class="an-l">Şıklar: A) sözcük – sözcük &nbsp; B) sözcük – sözcük …</span></div>' },
        { s: 'Adım adım gidelim.',
          h: '<div class="an-ex"><span class="an-l rv b1">1. Boşluğun hemen ardındaki açıklamayı bul: “Çünkü…”, “…gibi”.</span>' +
             '<span class="an-l rv b2">2. Bağlaçlara bak: fakat, yine de karşıtlık; çünkü, bu yüzden neden-sonuç kurar.</span>' +
             '<span class="an-l rv b3">3. Daha kolay boşlukla şık ele, kalanlarda öbür boşluğu dene.</span>' +
             '<span class="an-l rv b4">4. Metnin tonunu koru: övgü varsa olumsuz sıfat gelmez.</span></div>' },
        { s: 'Önce boşluğun hemen arkasına bak. Çoğu zaman metin, o boşluğun anlamını bir sonraki cümlede açıklar.', on: '.b1' },
        { s: 'Sonra bağlaçlara bak. “Fakat” görüyorsan boşluğa karşıt bir anlam gelir.', on: '.b2' },
        { s: 'Kolay boşlukla başla, şıkları ele. Bir de metnin tonuna dikkat et.', on: '.b3,.b4' },
        { s: 'Ve en önemlisi: Bir boşluğa uyan şık, öbür boşluğu bozuyor olabilir. İki boşluğu da doğrulamadan işaretleme.',
          h: '<div class="an-trap">Yarısı doğru şık: Birinci sözcük uyar, ikincisi metnin akışını bozar. <b>İkisini de</b> denetle.</div>' }
      ] },

    { t: 'İki boşluğu birlikte doldur',
      steps: [{ s: 'İki boşluğu da doldur. Önce boşluğun arkasındaki açıklamaya, sonra bağlaca bak.' }],
      ia: {
        tip: 'bosluk',
        q: '<p>Boşluklara düşüncenin akışına uygun sözcükleri yerleştir.</p>',
        metin: 'Dedem çok [_] biridir; kimse istemeden komşularının yardımına koşar. [_] bu iyiliği yüzünden bazen kendi işlerini aksatır.',
        secenek: ['yardımsever', 'eli açık', 'meraklı', 'Fakat', 'Çünkü', 'Örneğin'],
        cevap: ['yardımsever', 'Fakat'],
        hint: 'Birinci boşluğu hemen arkasındaki açıklama söyler. İkinci boşlukta iyi bir özellikten olumsuz bir sonuca geçiliyor; bu hangi bağlacı ister?',
        why: 'Açıklama, komşularının yardımına koştuğunu söylüyor: yardımsever. “Eli açık” parayla cömertliktir, açıklamaya uymaz. İyi bir özellikten olumsuz sonuca geçiş karşıtlık ister: Fakat.'
      } },

    { t: 'Anlam olayları: duyular arası aktarma',
      base: '<svg class="an-svg" viewBox="0 0 340 166" role="img" aria-label="Duyular arası aktarma: tat işitmeye, dokunma görmeye ve kokuya aktarılır">' +
        '<text x="170" y="12" font-size="11" text-anchor="middle" class="mut rv h0">beş duyu</text>' +
        '<rect x="4" y="62" width="62" height="38" rx="9" class="box rv h0"/><text x="35" y="86" font-size="12" text-anchor="middle" font-weight="700" class="rv h0">Görme</text>' +
        '<rect x="72" y="62" width="62" height="38" rx="9" class="box rv h0"/><text x="103" y="86" font-size="12" text-anchor="middle" font-weight="700" class="rv h0">İşitme</text>' +
        '<rect x="140" y="62" width="62" height="38" rx="9" class="box rv h0"/><text x="171" y="86" font-size="12" text-anchor="middle" font-weight="700" class="rv h0">Tat</text>' +
        '<rect x="208" y="62" width="62" height="38" rx="9" class="box rv h0"/><text x="239" y="86" font-size="12" text-anchor="middle" font-weight="700" class="rv h0">Dokunma</text>' +
        '<rect x="276" y="62" width="62" height="38" rx="9" class="box rv h0"/><text x="307" y="86" font-size="12" text-anchor="middle" font-weight="700" class="rv h0">Koku</text>' +
        '<path class="st dr h1" d="M171 60 Q137 22 103 60"/><path class="st rv h1" d="M103 60 l8.6 -2.8 M103 60 l1.8 -8.9"/><text x="137" y="34" font-size="12" text-anchor="middle" class="acc rv h1">acı söz</text>' +
        '<path class="st dr h2" d="M239 102 Q137 160 35 102"/><path class="st rv h2" d="M35 102 l4.4 7.8 M35 102 l9 0.1"/><text x="137" y="152" font-size="12" text-anchor="middle" class="acc rv h2">yumuşak bakış</text>' +
        '<path class="st2 dr h3" d="M239 60 Q273 22 307 60"/><path class="st2 rv h3" d="M307 60 l-1.8 -8.9 M307 60 l-8.6 -2.8"/><text x="273" y="34" font-size="12" text-anchor="middle" class="acc rv h3">keskin koku</text></svg>',
      steps: [
        { s: 'Sözcükler yeni anlamlar kazanırken bazı anlam olayları yaşanır. İlki, duyular arası aktarmadır. Beş duyumuzu hatırla.', on: '.h0' },
        { s: '“Acı” bir tattır, ama “acı söz” kulakla duyulur. Tat duyusuna ait sözcük, işitmeye aktarılmış.', on: '.h1' },
        { s: '“Yumuşak” dokunmayla anlaşılır, “yumuşak bakış” ise gözle görülür. “Keskin koku” da dokunmadan kokuya geçer.', on: '.h2,.h3' },
        { s: 'Ad aktarmasında bir söz, benzetme amacı olmadan başka bir sözün yerine kullanılır. “Sobayı yaktık” derken aslında odunu yakarız.',
          h: '<table class="an-tbl"><tr><th>Anlam olayı</th><th>Örnek</th></tr>' +
             '<tr class="rv o1"><td><b>Ad aktarması</b></td><td><span class="an-w">Sobayı</span> yaktık. <small>(odunu)</small> · Bütün <span class="an-w">sınıf</span> sevindi. <small>(öğrenciler)</small></td></tr>' +
             '<tr class="rv o2"><td><b>Dolaylama</b></td><td><span class="an-w">ormanlar kralı</span> <small>(aslan)</small></td></tr>' +
             '<tr class="rv o3"><td><b>Güzel adlandırma</b></td><td>çıbana <span class="an-w">güzel kız</span> demek</td></tr>' +
             '<tr class="rv o4"><td><b>Yansıma</b></td><td><span class="an-w">şırıl şırıl</span>, hışırtı, gürlemek</td></tr></table>', on: '.o1' },
        { s: 'Aslana “ormanlar kralı” demek gibi, bir kavramı birden çok sözcükle anlatmaya dolaylama denir. Korkulan şeye güzel ad vermek de güzel adlandırmadır.', on: '.o2,.o3' },
        { s: 'Doğadaki seslerin taklidiyle oluşan sözcükler de yansımadır: şırıl şırıl, hışırtı, gürlemek.', on: '.o4' }
      ] },

    { t: 'Anlam olayını bul',
      steps: [{ s: 'Koyu sözcüklerde hangi anlam olayı var? Her cümleyi kutusuna yerleştir.' }],
      ia: {
        tip: 'grup',
        q: '<p>Koyu sözde hangi <b>anlam olayı</b> var?</p>',
        gruplar: ['Ad aktarması', 'Duyular arası', 'Dolaylama', 'Yansıma'],
        ogeler: [{ m: 'Bütün <b>sınıf</b> bu habere sevindi.', g: 0 }, { m: '<b>Sobayı</b> yaktık.', g: 0 }, { m: '<b>Acı</b> bir söz söyledi.', g: 1 }, { m: '<b>Yumuşak</b> bakışlarla süzdü.', g: 1 }, { m: '<b>Ormanlar kralı</b> kükredi.', g: 2 }, { m: '<b>Mavi gezegen</b> ısınıyor.', g: 2 }, { m: 'Dere <b>şırıl şırıl</b> akıyor.', g: 3 }, { m: 'Kapı <b>gıcırdadı</b>.', g: 3 }],
        hint: 'Sorular sor: Söz başka bir duyuya mı geçmiş? Bir kavram birkaç sözcükle mi anlatılıyor? Kap içindekinin yerine mi kullanılmış? Ses taklidi mi?',
        why: 'Sınıf öğrencilerin, soba odunun yerine kullanıldı: ad aktarması. Acı söz ve yumuşak bakış başka duyuya geçti. Ormanlar kralı aslanı, mavi gezegen Dünya’yı birkaç sözcükle anlatıyor: dolaylama. Şırıl şırıl ve gıcırdamak ses taklididir: yansıma.'
      } },

    { t: 'Anlam ilişkileri ve kapanış',
      steps: [
        { s: 'Son olarak sözcükler arasındaki ilişkileri hızlıca hatırlayalım.',
          h: '<table class="an-tbl"><tr class="rv r1"><td><b>Eş anlamlı</b></td><td>gayret ve çaba, maksat ve amaç</td></tr>' +
             '<tr class="rv r1"><td><b>Yakın anlamlı</b></td><td>bakmak, izlemek, seyretmek</td></tr>' +
             '<tr class="rv r1"><td><b>Zıt anlamlı</b></td><td>cömert ve cimri</td></tr>' +
             '<tr class="rv r1"><td><b>Eş sesli</b></td><td>yüz <small>(sayı)</small>, yüz <small>(surat)</small>, yüz- <small>(yüzmek)</small></td></tr>' +
             '<tr class="rv r2"><td><b>Genel-özel</b></td><td>çiçek → lale, taşıt → otobüs</td></tr>' +
             '<tr class="rv r2"><td><b>Somut-soyut</b></td><td>taş, rüzgâr · sevgi, umut</td></tr></table>', on: '.r1' },
        { s: 'Genel-özel ilişkide biri öbürünü kapsar: Her lale bir çiçektir, ama her çiçek lale değildir. Somut sözcükler beş duyuyla algılanır, soyutlar algılanamaz.', on: '.r2' },
        { s: 'Sözcük karşılığı sorularında üç karşılık birden sorulabilir. Çeldiricide biri doğru bırakılır, öbürü yakın bir sözcükle değiştirilir. Üçünü de denetle.',
          h: '<div class="an-trap">azim · suretiyle · iftihar etmek → kararlılık · yoluyla · övünmek <span class="an-ok-t">✓</span><br>“suretiyle” yerine <span class="an-bad-t">amacıyla</span> yazılan şık yanlış.</div>' },
        { s: 'Toparlarsak: Anlamı cümle belirler, şıkkı yerine koyup okursun, gerçek anlam ve yarısı doğru şık tuzaklarına düşmezsin.',
          h: '<div class="an-rule"><b>Akılda kalsın:</b> Yerine koy, yeniden oku, “ben mi ekliyorum?” diye sor.</div>' },
        { s: 'Harika iş çıkardın. Şimdi konu sorularıyla pekiştirme zamanı!' }
      ] }
  ]
};
