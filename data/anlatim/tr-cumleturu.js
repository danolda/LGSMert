/* Adım Adım Anlatım · Türkçe · Cümle Türleri (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-cumleturu'] = {
  title: 'Cümle Türleri',
  desc: 'Yüklemin türü, yeri, anlamı ve cümlenin yapısı: fiilimsi yüklem, devrik cümle, biçimce–anlamca olumsuzluk, “mi” eki ve yalancı sıralı cümle tuzakları.',
  ozet: [
    'Her cümle dört açıdan incelenir ve her açıdan bir özelliği vardır: <b>yüklemin türü, yüklemin yeri, anlamı, yapısı</b>.',
    '<b>Fiil cümlesi</b>: yüklem çekimli fiil. <b>İsim cümlesi</b>: yüklem ek-fiil almış isim, sıfat, zamir ya da fiilimsi. Sonuna “-dır” getirebiliyorsan isim cümlesidir.',
    'Yüklemi fiilimsi olan cümle isim cümlesidir: “Hayali pilot olmaktı.” Eş sesliye dikkat: sepette elma vardı (isim), köye vardı (fiil).',
    '<b>Kurallı</b>: yüklem en sonda. <b>Devrik</b>: yüklemden sonra tek bir öge bile gelirse. Eksiltili cümlede yüklem yoktur. Ek-fiil düşmüş isim cümlesi (… şüphesiz iklim kuşağı.) yine kurallıdır.',
    '<b>Olumsuzluk</b>: -ma/-me, -maz/-mez, yok, değil yüklemde olmalı. Fiilimsideki -ma ve -sız eki yüklemi olumsuz yapmaz. Üzücü olaylar da olumludur.',
    'Biçim–anlam farkı: iki olumsuz (tanımayan yoktur) anlamca olumlu; “ne… ne…” ve sözde soru (nasıl çözerim?) anlamca olumsuz.',
    '“mi” olumsuzluk eki değildir; soru cümlesi de biçimce olumlu ya da olumsuzdur.',
    '<b>Yapı</b>: basit (tek yüklem, fiilimsi yok) · birleşik (fiilimsi, -sa, ki, alıntı) · sıralı (virgül, noktalı virgül) · bağlı (bağlaç). Virgül ya da bağlaç iki yüklemi bağlamıyorsa cümle sıralı ya da bağlı değildir.'
  ],
  scenes: [
    { t: 'Bir cümle, dört kimlik',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Cümle dört açıdan incelenir: yüklemin türü, yüklemin yeri, anlamı, yapısı">' +
        '<rect x="2" y="2" width="160" height="62" rx="10" class="box rv m1"/><text x="82" y="22" font-size="13" text-anchor="middle" font-weight="700" class="acc rv m1">1. Yüklemin türü</text><text x="82" y="40" font-size="11" text-anchor="middle" class="rv m1">fiil · isim</text>' +
        '<rect x="178" y="2" width="160" height="62" rx="10" class="box rv m2"/><text x="258" y="22" font-size="13" text-anchor="middle" font-weight="700" class="acc rv m2">2. Yüklemin yeri</text><text x="258" y="40" font-size="11" text-anchor="middle" class="rv m2">kurallı · devrik</text><text x="258" y="55" font-size="11" text-anchor="middle" class="rv m2">eksiltili</text>' +
        '<rect x="2" y="136" width="160" height="62" rx="10" class="box rv m3"/><text x="82" y="156" font-size="13" text-anchor="middle" font-weight="700" class="acc rv m3">3. Anlamı</text><text x="82" y="174" font-size="11" text-anchor="middle" class="rv m3">olumlu · olumsuz</text><text x="82" y="189" font-size="11" text-anchor="middle" class="rv m3">soru</text>' +
        '<rect x="178" y="136" width="160" height="62" rx="10" class="box rv m4"/><text x="258" y="156" font-size="13" text-anchor="middle" font-weight="700" class="acc rv m4">4. Yapısı</text><text x="258" y="174" font-size="11" text-anchor="middle" class="rv m4">basit · birleşik</text><text x="258" y="189" font-size="11" text-anchor="middle" class="rv m4">sıralı · bağlı</text>' +
        '<path class="st dr m1" d="M124 84 L100 66"/><path class="st dr m2" d="M216 84 L240 66"/><path class="st dr m3" d="M124 116 L100 134"/><path class="st dr m4" d="M216 116 L240 134"/>' +
        '<rect x="120" y="82" width="100" height="36" rx="10" class="boxa rv m0 m5"/><text x="170" y="105" font-size="15" text-anchor="middle" font-weight="700" class="rv m0">Cümle</text></svg>',
      steps: [
        { s: 'Merhaba! Bugün cümlelerin kimlik kartını çıkaracağız. Her cümleye dört farklı açıdan bakıyoruz.', on: '.m0' },
        { s: 'Birincisi yüklemin türü: yüklem fiil mi, isim mi?', on: '.m1' },
        { s: 'İkincisi yüklemin yeri: yüklem sonda mı, değil mi?', on: '.m2' },
        { s: 'Üçüncüsü anlamı: olumlu mu, olumsuz mu, soru mu?', on: '.m3' },
        { s: 'Dördüncüsü yapısı: kaç yüklem var, fiilimsi var mı, nasıl bağlanmışlar?', on: '.m4' },
        { s: 'Her cümle bu dört başlığın her birinden mutlaka bir özellik taşır. LGS de çoğu zaman dördünü aynı cümle üzerinde birlikte sorar.', v: 'Her cümle bu dört başlığın her birinden mutlaka bir özellik taşır. LGS de çoğu zaman dördünü aynı cümle üzerinde birlikte sorar.', mk: '.m5' }
      ] },

    { t: 'Fiil cümlesi mi, isim cümlesi mi?',
      base: '<table class="an-tbl"><tr><th>Fiil cümlesi</th><th>İsim cümlesi</th></tr>' +
        '<tr class="rv f1"><td>Yüklem çekimli fiil</td><td>Yüklem ek-fiil almış isim, sıfat, zamir ya da fiilimsi</td></tr>' +
        '<tr class="rv f2"><td>Kuşlar sonbaharda güneye <span class="an-w">göç eder</span>.</td><td>En sevdiğim mevsim <span class="an-w">ilkbahardır</span>.</td></tr></table>',
      steps: [
        { s: 'İlk açıdan başlayalım. Yüklem çekimli bir fiilse fiil cümlesi, ek-fiil almış bir isimse isim cümlesidir.', v: 'İlk açıdan başlayalım. Yüklem çekimli bir fiilse fiil cümlesi, ek fiil almış bir isimse isim cümlesidir.', on: '.f1' },
        { s: '“Göç eder” bir eylem bildiriyor, fiil cümlesi. “İlkbahardır” ise bir isim, isim cümlesi.', v: 'Göç eder bir eylem bildiriyor, fiil cümlesi. İlkbahardır ise bir isim, isim cümlesi.', on: '.f2' },
        { s: 'Sana küçük bir püf noktası: yüklemin sonuna “-dır” ekleyebiliyorsan, yüklem isim soyludur.', v: 'Sana küçük bir püf noktası: yüklemin sonuna dır ekini ekleyebiliyorsan, yüklem isim soyludur.',
          h: '<div class="an-tip">Teknolojik cihazları her yerde görmek <span class="an-w">mümkün(dür)</span>. → yüklem isim → isim cümlesi</div>' },
        { s: 'Bu cümle LGS’de soruldu. “Görmek” fiile benziyor ama o bir fiilimsi. Asıl yüklem “mümkün”, yani isim cümlesi.', v: 'Bu cümle LGS’de soruldu. Görmek fiile benziyor ama o bir fiilimsi. Asıl yüklem mümkün, yani isim cümlesi.' }
      ] },

    { t: 'Tuzak: fiilimsi yüklem ve eş sesliler',
      steps: [
        { s: 'Şimdi çok dikkat et. Yüklemi fiilimsi olan cümleler de isim cümlesidir. Fiilimsi, fiil gibi görünür ama isim gibi davranır.',
          h: '<div class="an-trap">En büyük hayali pilot <span class="an-w">olmaktı</span>. → ol-mak-tı: isim-fiil + ek-fiil → <b>isim cümlesi</b></div>' },
        { s: '“Bizi kapıda karşılayan, köyün muhtarıydı.” Burada yüklem “muhtarıydı”. “Karşılayan” ise özne görevinde bir sıfat-fiil.',
          v: 'Bizi kapıda karşılayan, köyün muhtarıydı. Burada yüklem muhtarıydı. Karşılayan ise özne görevinde bir sıfat fiil.',
          h: '<div class="an-ex"><span class="an-l">Bizi kapıda karşılayan, köyün <span class="an-w">muhtarıydı</span>. → isim cümlesi</span></div>' },
        { s: 'Bir de eş sesli sözcükler var. Cümlenin anlamına bakmadan karar verme.',
          h: '<table class="an-tbl"><tr class="rv s1"><td>Sepette taze elmalar <span class="an-w">vardı</span>.</td><td>bulunmak (yok’un zıttı) → <b>isim</b></td></tr>' +
             '<tr class="rv s2"><td>Yolcular akşamüstü köye <span class="an-w">vardı</span>.</td><td>ulaşmak → <b>fiil</b></td></tr></table>' },
        { s: 'İlkinde “var”, yokun zıttı olan bir isim. Sonuna ek-fiil gelmiş, isim cümlesi.', v: 'İlkinde var, yokun zıttı olan bir isim. Sonuna ek fiil gelmiş, isim cümlesi.', on: '.s1' },
        { s: 'İkincisinde ise “varmak”, yani ulaşmak eylemi var. Bu bir fiil cümlesi.', v: 'İkincisinde ise varmak, yani ulaşmak eylemi var. Bu bir fiil cümlesi.', on: '.s2' }
      ] },

    { t: 'İsim cümlelerini ele',
      steps: [{ s: 'Yalnızca fiil cümleleri kalsın. Yüklemi isim ya da fiilimsi olan cümleleri ele.' }],
      ia: { tip: 'eleme', q: '<p><b>İsim cümlelerini</b> ele; fiil cümleleri kalsın.</p>',
        ogeler: ['Kuşlar güneye göç etti.', 'Hayali doktor olmaktı.', 'Sepette elma vardı.', 'Yolcular köye vardı.', 'Onu görmek mümkün.', 'Annem çay demledi.', 'Bizi karşılayan muhtardı.'],
        ele: [1, 2, 4, 6],
        hint: 'Yüklemin sonuna “-dır” getirmeyi dene. “vardı” sözcüğünde anlama bak: bulunmak mı, ulaşmak mı?',
        hintV: 'Yüklemin sonuna dır getirmeyi dene. Vardı sözcüğünde anlama bak: bulunmak mı, ulaşmak mı?',
        why: 'olmaktı (isim-fiil + ek-fiil), vardı (bulunmak), mümkün, muhtardı: isim cümlesi. Göç etti, köye vardı (ulaştı), demledi: fiil cümlesi.',
        whyV: 'Olmaktı, ek fiil almış bir isim fiildir. Sepette elma vardı cümlesinde var, bulunmak anlamında bir isim; mümkün ve muhtardı da isim. Bunlar isim cümlesi. Göç etti, köye vardı yani ulaştı, ve demledi ise fiil cümlesi.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdakilerden hangisi <b>fiil cümlesidir</b>?</p>',
        c: ['En büyük hayali bir gün pilot olmaktı.', 'Bizi kapıda karşılayan, köyün muhtarıydı.', 'Yolcular akşamüstü köye vardı.', 'Bu sorunu çözmek hiç de kolay değil.'], a: 'C',
        hint: 'Her cümlenin yüklemini bul ve sonuna “-dır” getirmeyi dene. Fiilimsi yükleme de dikkat et.',
        hintV: 'Her cümlenin yüklemini bul ve sonuna dır getirmeyi dene. Fiilimsi yükleme de dikkat et.',
        why: '“Vardı” burada ulaşmak anlamında çekimli bir fiil. A’da yüklem isim-fiil (olmaktı), B’de isim (muhtarıydı), D’de “kolay değil” isim soylu. Hepsi isim cümlesi.',
        whyV: 'Vardı, burada ulaşmak anlamında çekimli bir fiil. A’da yüklem isim fiil, olmaktı. B’de isim, muhtarıydı. D’de kolay değil, isim soylu. Bunların hepsi isim cümlesi.' },
      steps: [{ s: 'Hadi sıra sende. Yüklemi doğru bulursan bu soru çok kolay.' }] },

    { t: 'Kurallı, devrik, eksiltili',
      steps: [
        { s: 'İkinci açı yüklemin yeri. Yüklem en sondaysa cümle kurallıdır, yani düz cümle.',
          h: '<div class="an-ex"><span class="an-l">Bölgeye özgü birçok bitki bu coğrafyada <span class="an-w">yetişmekte</span>. → kurallı</span></div>' },
        { s: 'Yüklemden sonra bir öge gelirse cümle devrik olur. Tek bir öge bile yeter! Bu cümle LGS’de çıktı.',
          v: 'Yüklemden sonra bir öge gelirse cümle devrik olur. Tek bir öge bile yeter! Bu cümle LGS’de çıktı.',
          h: '<div class="an-ex"><span class="an-l">Bölgeye özgü birçok bitki <span class="an-w">yetişmekte</span> bu coğrafyada. → devrik</span></div>' },
        { s: 'Burada çok dikkat et: yüklemi bulmak için cümlenin son sözcüğüne değil, yargıyı bildiren sözcüğe bakıyoruz.',
          h: '<div class="an-trap">Son sözcük ≠ yüklem. Önce yargıyı bul, sonra arkasında öge var mı bak.</div>', v: 'Burada çok dikkat et: yüklemi bulmak için cümlenin son sözcüğüne değil, yargıyı bildiren sözcüğe bakıyoruz.' },
        { s: 'Bir de eksiltili cümle var: yüklemi söylenmemiş, yargı okura bırakılmış cümle. “Tam kapıdan çıkıyordum ki…”',
          v: 'Bir de eksiltili cümle var: yüklemi söylenmemiş, yargı okura bırakılmış cümle. Tam kapıdan çıkıyordum ki...',
          h: '<div class="an-tip">Tam kapıdan çıkıyordum ki… · Az veren candan, çok veren maldan… → yüklem yok, eksiltili</div>' },
        { s: 'Ama üç nokta her zaman eksiltili demek değil. “Bahçede elma, armut, erik vardı…” cümlesinde yüklem yerinde duruyor.', v: 'Ama üç nokta her zaman eksiltili demek değil. Bahçede elma, armut, erik vardı, cümlesinde yüklem yerinde duruyor.',
          h: '<div class="an-ex"><span class="an-l">Bahçede elma, armut, erik <span class="an-w">vardı</span>… → yüklem var, sonda → <b>kurallı</b></span></div>' }
      ] },

    { t: 'Yüklemi bul, arkasına bak',
      base: '<svg class="an-svg" viewBox="0 0 340 172" role="img" aria-label="Yetişmekte bu coğrafyada: yüklemden sonra öge var, devrik. En önemli faktör şüphesiz iklim kuşağı: yüklem sonda, kurallı">' +
        '<rect x="4" y="10" width="104" height="34" rx="9" class="box rv v1"/><text x="56" y="32" font-size="13" text-anchor="middle" class="rv v1">… birçok bitki</text>' +
        '<rect x="114" y="10" width="102" height="34" rx="9" class="boxa rv v1 v5"/><text x="165" y="32" font-size="13" text-anchor="middle" font-weight="700" class="rv v1">yetişmekte</text>' +
        '<rect x="222" y="10" width="114" height="34" rx="9" class="box rv v1"/><text x="279" y="32" font-size="13" text-anchor="middle" class="rv v1">bu coğrafyada.</text>' +
        '<path class="st2 dr v2" d="M216 52 L272 52"/><path class="st2 dr v2" d="M265 46 L272 52 L265 58"/>' +
        '<text x="170" y="72" font-size="12" text-anchor="middle" font-weight="700" class="acc rv v2">yüklemden sonra öge var → devrik</text>' +
        '<rect x="4" y="94" width="132" height="34" rx="9" class="box rv v3"/><text x="70" y="116" font-size="13" text-anchor="middle" class="rv v3">En önemli faktör</text>' +
        '<rect x="142" y="94" width="78" height="34" rx="9" class="box rv v3"/><text x="181" y="116" font-size="13" text-anchor="middle" class="rv v3">şüphesiz</text>' +
        '<rect x="226" y="94" width="110" height="34" rx="9" class="boxa rv v3"/><text x="281" y="116" font-size="13" text-anchor="middle" font-weight="700" class="rv v3">iklim kuşağı.</text>' +
        '<text x="170" y="150" font-size="12" text-anchor="middle" font-weight="700" class="acc rv v4">iklim kuşağı(dır) → yüklem sonda → kurallı</text>' +
        '<text x="170" y="166" font-size="11" text-anchor="middle" class="mut rv v4">“-dır” düşse de yüklem yerinde</text></svg>',
      steps: [
        { s: 'Bu cümle 2025 LGS’de soruldu: “Bölgeye özgü birçok bitki yetişmekte bu coğrafyada.” Yargıyı bildiren sözcük “yetişmekte”.',
          v: 'Bu cümle iki bin yirmi beş LGS’de soruldu: Bölgeye özgü birçok bitki yetişmekte bu coğrafyada. Yargıyı bildiren sözcük yetişmekte.', on: '.v1', mk: '.v5' },
        { s: '“Bu coğrafyada” yüklemden sonra gelmiş. Arkada tek bir öge kalması yeter: cümle devrik.',
          v: 'Bu coğrafyada, yüklemden sonra gelmiş. Arkada tek bir öge kalması yeter: cümle devrik.', on: '.v2', w: 500 },
        { s: 'Aynı soruda bir tuzak daha vardı: “En önemli faktör, şüphesiz iklim kuşağı.” Sonunda “-dır” yok diye devrik sanma!',
          v: 'Aynı soruda bir tuzak daha vardı: En önemli faktör, şüphesiz iklim kuşağı. Sonunda dır eki yok diye devrik sanma!', on: '.v3' },
        { s: 'İsim cümlesinde ek-fiil düşebilir. Yüklem “iklim kuşağı(dır)” ve en sonda duruyor. Cümle kurallı.',
          v: 'İsim cümlesinde ek fiil düşebilir. Yüklem iklim kuşağıdır ve en sonda duruyor. Cümle kurallı.', on: '.v4' }
      ] },

    { t: 'Devrik cümlelere dokun',
      steps: [{ s: 'Devrik olan cümlelerin hepsine dokun. Son sözcüğe değil, yargıya bak!' }],
      ia: { tip: 'gorselsec', q: '<p>Yüklemine göre <b>devrik</b> olan cümlelerin hepsine dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 240" role="group" aria-label="Beş cümle">' +
          '<g data-b="c1"><rect x="10" y="8" width="320" height="40" rx="9" class="box"/><text x="170" y="33" text-anchor="middle" font-size="15">Bitirdim sonunda o kitabı.</text></g>' +
          '<g data-b="c2"><rect x="10" y="54" width="320" height="40" rx="9" class="box"/><text x="170" y="79" text-anchor="middle" font-size="15">Annem dün pazardan döndü.</text></g>' +
          '<g data-b="c3"><rect x="10" y="100" width="320" height="40" rx="9" class="box"/><text x="170" y="125" text-anchor="middle" font-size="15">Çok yorulmuştu o gün dedem.</text></g>' +
          '<g data-b="c4"><rect x="10" y="146" width="320" height="40" rx="9" class="box"/><text x="170" y="171" text-anchor="middle" font-size="15">Tam kapıdan çıkıyordum ki…</text></g>' +
          '<g data-b="c5"><rect x="10" y="192" width="320" height="40" rx="9" class="box"/><text x="170" y="217" text-anchor="middle" font-size="15">Sepette elma, armut vardı…</text></g>' + '</svg>',
        dogru: ['c1', 'c3'],
        hint: 'Önce yargıyı bildiren sözcüğü bul, sonra arkasında öge var mı bak. Üç nokta tek başına eksiltili demek değildir.',
        why: '“Bitirdim” ve “yorulmuştu” yüklemlerinden sonra öge geliyor: devrik. “döndü” sonda: kurallı. “Çıkıyordum ki…” yüklemsiz: eksiltili. “vardı…” yüklem sonda: kurallı.',
        whyV: 'Bitirdim ve yorulmuştu yüklemlerinden sonra öge geliyor: devrik. Döndü sonda: kurallı. Tam kapıdan çıkıyordum ki cümlesinde yüklem söylenmemiş: eksiltili. Sepette elma, armut vardı cümlesinde yüklem sonda: kurallı.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdakilerden hangisi <b>kurallı bir fiil cümlesidir</b>?</p>',
        c: ['Gözlerimin önünden gitmiyor o güzel yaylalar.', 'Bu kasabanın en güzel yeri eski çarşısıdır.', 'Akşam olunca bütün köy meydanda toplandı.', 'Yağmur yağdı bütün gece boyunca.'], a: 'C',
        hint: 'İki şartı birden ara: yüklem çekimli bir fiil mi, ve yüklem en sonda mı?',
        why: '“Toplandı” çekimli fiil ve en sonda: kurallı fiil cümlesi. A ve D’de yüklemden sonra öge gelmiş, devrik; B’de yüklem “çarşısıdır” isim, yani isim cümlesi.',
        whyV: 'Toplandı çekimli bir fiil ve en sonda duruyor: kurallı fiil cümlesi. A ve D’de yüklemden sonra öge gelmiş, yani devrik. B’de ise yüklem çarşısıdır, bir isim; yani isim cümlesi.' },
      steps: [{ s: 'Bu kalıp 2019’da çıktı. İki şartı birden arıyorsun: fiil olacak ve sonda olacak.', v: 'Bu kalıp iki bin on dokuzda çıktı. İki şartı birden arıyorsun: fiil olacak ve sonda olacak.' }] },

    { t: 'Olumlu mu, olumsuz mu?',
      steps: [
        { s: 'Üçüncü açı anlam. Yüklemdeki iş gerçekleşiyorsa cümle olumlu, gerçekleşmiyorsa olumsuz.',
          h: '<div class="an-rule"><b>Olumsuzluk unsurları:</b> -ma / -me · -maz / -mez · yok · değil (yüklemde!)</div>' },
        { s: 'İlk tuzak şu: üzücü bir olay da gerçekleşmişse olumludur. “Dedem dün çok hastaydı.” Hastalık var, yani cümle olumlu.',
          v: 'İlk tuzak şu: üzücü bir olay da gerçekleşmişse olumludur. Dedem dün çok hastaydı. Hastalık var, yani cümle olumlu.',
          h: '<div class="an-ex"><span class="an-l">Dedem dün çok <span class="an-w">hastaydı</span>. → üzücü ama gerçekleşmiş → <b>olumlu</b></span></div>' },
        { s: 'İkinci tuzak: olumsuzluk yüklemde olmalı. Fiilimsideki -ma eki de, -sız eki de cümleyi olumsuz yapmaz.',
          v: 'İkinci tuzak: olumsuzluk yüklemde olmalı. Fiilimsideki ma eki de, sız eki de cümleyi olumsuz yapmaz.',
          h: '<div class="an-trap"><span class="an-w">Bitmez tükenmez</span> bir enerjisi var. → olumlu<br><span class="an-w g9">Görmediğim</span> arkadaşımla karşılaştım. → olumlu<br>Çok <span class="an-w">sorumsuz</span> bir çocuktu. → olumlu</div>' },
        { s: '“Görmediğim” sözcüğünde -me var, ama o bir sıfat-fiil. Yüklem “karşılaştım” olumlu, cümle de olumlu.', v: 'Görmediğim sözcüğünde me eki var, ama o bir sıfat fiil. Yüklem karşılaştım olumlu, cümle de olumlu.', mk: '.g9' }
      ] },

    { t: 'Biçim başka, anlam başka',
      base: '<table class="an-tbl"><tr class="rv a0"><th>Cümle</th><th>Biçim</th><th>Anlam</th></tr>' +
        '<tr class="rv a1"><td>Onu tanımayan yoktur.</td><td>olumsuz</td><td class="an-ok-t">olumlu (herkes tanır)</td></tr>' +
        '<tr class="rv a2"><td>Seni anlamıyor değilim.</td><td>olumsuz</td><td class="an-ok-t">olumlu (anlıyorum)</td></tr>' +
        '<tr class="rv a3"><td>Aylardır ne arıyor ne soruyor.</td><td>olumlu</td><td class="an-bad-t" style="text-decoration:none">olumsuz</td></tr>' +
        '<tr class="rv a4"><td>Bu soruyu nasıl çözerim?</td><td>olumlu</td><td class="an-bad-t" style="text-decoration:none">olumsuz (çözemem)</td></tr></table>',
      steps: [
        { s: 'Bazı cümlelerde görünüş ile kastedilen birbirini tutmaz. LGS bu ayrımı çok sever.', v: 'Bazı cümlelerde görünüş ile kastedilen birbirini tutmaz. LGS bu ayrımı çok sever.', on: '.a0' },
        { s: '“Onu tanımayan yoktur.” Yüklem “yok”, biçimce olumsuz. Ama ne demek istiyor? Herkes tanıyor. Anlamca olumlu.', v: 'Onu tanımayan yoktur. Yüklem yok, biçimce olumsuz. Ama ne demek istiyor? Herkes tanıyor. Anlamca olumlu.', on: '.a1' },
        { s: 'İki olumsuz birbirini götürüyor. “Anlamıyor değilim” de aslında “anlıyorum” demek.', v: 'İki olumsuz birbirini götürüyor. Anlamıyor değilim de aslında anlıyorum demek.', on: '.a2' },
        { s: 'Tersi de var. “Ne arıyor ne soruyor” cümlesinde olumsuzluk eki yok, biçimce olumlu. Ama anlamı: aramıyor, sormuyor.', v: 'Tersi de var. Ne arıyor ne soruyor cümlesinde olumsuzluk eki yok, biçimce olumlu. Ama anlamı: aramıyor, sormuyor.', on: '.a3' },
        { s: '“Bu soruyu nasıl çözerim?” Cevap beklemiyor, “çözemem” demek istiyor. Buna sözde soru diyoruz, anlamca olumsuz.', v: 'Bu soruyu nasıl çözerim? Cevap beklemiyor, çözemem demek istiyor. Buna sözde soru diyoruz, anlamca olumsuz.', on: '.a4' }
      ] },

    { t: '“mi” ekinin kılıkları',
      steps: [
        { s: '“mi” soru ekidir, olumsuzluk eki değildir. Soru cümlesinin olumlu ya da olumsuz olduğuna yüklemdeki eke bakarak karar veririz.',
          v: 'Mi, soru ekidir, olumsuzluk eki değildir. Soru cümlesinin olumlu ya da olumsuz olduğuna yüklemdeki eke bakarak karar veririz.',
          h: '<table class="an-tbl"><tr><td>Kitabı bitirdin mi?</td><td>biçimce olumlu soru</td></tr><tr><td>Kitabı bitir<span class="an-ek">me</span>din mi?</td><td>biçimce olumsuz soru</td></tr></table>' },
        { s: 'Ayrıca “mi” her zaman soru sormaz. “Bahçeleri güzel mi güzel.” Burada pekiştirme yapıyor, cümle soru değil, olumlu.',
          v: 'Ayrıca mi her zaman soru sormaz. Bahçeleri güzel mi güzel. Burada pekiştirme yapıyor; cümle soru değil, olumlu.',
          h: '<div class="an-tip">Bahçeleri güzel <span class="an-w">mi</span> güzel. → pekiştirme, soru cümlesi değil</div>' }
      ] },

    { t: 'Anlam tuzakları',
      steps: [{ s: 'Beş ifade var. Görünüşe değil, anlama ve yüklemdeki eke bakarak karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [
          { m: '“Dedem dün çok hastaydı.” cümlesi anlamca olumsuzdur.', d: false, a: 'Üzücü ama hastalık gerçekleşmiş: olumlu.' },
          { m: '“Bitmez tükenmez bir sabrı var.” cümlesi olumludur.', d: true, a: '-mez sıfat-fiilde; yüklem “var” olumlu.' },
          { m: '“Ne arıyor ne soruyor.” cümlesi biçimce olumsuzdur.', d: false, a: 'Olumsuzluk eki yok: biçimce olumlu, anlamca olumsuz.' },
          { m: '“Seni anlamıyor değilim.” cümlesi anlamca olumludur.', d: true, a: 'İki olumsuz birbirini götürür: anlıyorum.' },
          { m: '“Ödevini bitirdin mi?” cümlesi biçimce olumsuzdur.', d: false, a: '“mi” soru ekidir, olumsuzluk eki değil.' }],
        hint: 'Olumsuzluk unsuru (-ma, -maz, yok, değil) yüklemde mi? Sonra cümlenin gerçekte ne demek istediğini düşün.',
        hintV: 'Olumsuzluk unsuru, yani ma, maz, yok, değil, yüklemde mi? Sonra cümlenin gerçekte ne demek istediğini düşün.',
        why: 'Biçime yüklemdeki ek karar verir; anlama ise kastedilen. Üzücü olay, fiilimsideki -mez ve “mi” eki cümleyi olumsuz yapmaz.',
        whyV: 'Biçime yüklemdeki ek karar verir; anlama ise kastedilen şey. Üzücü bir olay, fiilimsideki mez eki ve mi soru eki cümleyi olumsuz yapmaz.' } },
    { t: 'Biçim × anlam: dört kutu',
      base: '<svg class="an-svg" viewBox="0 0 340 232" role="img" aria-label="Biçim ve anlam tablosu: biçimce olumlu ya da olumsuz, anlamca olumlu ya da olumsuz cümle örnekleri">' +
        '<text x="139" y="18" font-size="12" text-anchor="middle" font-weight="700" class="acc rv q0">anlamca olumlu</text><text x="273" y="18" font-size="12" text-anchor="middle" font-weight="700" class="acc rv q0">anlamca olumsuz</text>' +
        '<text x="36" y="72" font-size="12" text-anchor="middle" font-weight="700" class="acc rv q0">biçimce</text><text x="36" y="88" font-size="12" text-anchor="middle" font-weight="700" class="acc rv q0">olumlu</text>' +
        '<text x="36" y="170" font-size="12" text-anchor="middle" font-weight="700" class="acc rv q0">biçimce</text><text x="36" y="186" font-size="12" text-anchor="middle" font-weight="700" class="acc rv q0">olumsuz</text>' +
        '<rect x="74" y="28" width="130" height="96" rx="10" class="box rv q1"/><text x="139" y="62" font-size="11" text-anchor="middle" class="rv q1">Dedem çok hastaydı.</text><text x="139" y="82" font-size="11" text-anchor="middle" class="rv q1">Ödevini bitirdi.</text>' +
        '<rect x="208" y="28" width="130" height="96" rx="10" class="boxa rv q2"/><text x="273" y="54" font-size="11" text-anchor="middle" class="rv q2">Ne arıyor ne soruyor.</text><text x="273" y="74" font-size="11" text-anchor="middle" class="rv q2">Nasıl çözerim?</text><text x="273" y="94" font-size="11" text-anchor="middle" class="rv q2">Gel de çalış!</text>' +
        '<rect x="74" y="128" width="130" height="96" rx="10" class="boxa rv q3"/><text x="139" y="154" font-size="11" text-anchor="middle" class="rv q3">Tanımayan yoktur.</text><text x="139" y="174" font-size="11" text-anchor="middle" class="rv q3">Anlamıyor değilim.</text><text x="139" y="194" font-size="11" text-anchor="middle" class="rv q3">Kim sevmez?</text>' +
        '<rect x="208" y="128" width="130" height="96" rx="10" class="box rv q1"/><text x="273" y="162" font-size="11" text-anchor="middle" class="rv q1">Kahvaltı yapmadı.</text><text x="273" y="182" font-size="11" text-anchor="middle" class="rv q1">Hava soğuk değil.</text></svg>',
      steps: [
        { s: 'Biçim ve anlamı birlikte düşününce dört kutu çıkıyor. Satırlar cümlenin biçimini, sütunlar anlamını gösteriyor.', on: '.q0' },
        { s: 'Köşegendeki kutular kolay: biçim de anlam da aynı yönde. “Dedem çok hastaydı.” olumlu, “Kahvaltı yapmadı.” olumsuz.',
          v: 'Köşegendeki kutular kolay: biçim de anlam da aynı yönde. Dedem çok hastaydı, olumlu. Kahvaltı yapmadı, olumsuz.', on: '.q1' },
        { s: 'Sağ üst kutu: biçimce olumlu, anlamca olumsuz. “ne… ne…” ve sözde soru buraya girer. “Gel de bu gürültüde çalış!” yani çalışamazsın.',
          v: 'Sağ üst kutu: biçimce olumlu, anlamca olumsuz. Ne ne bağlacı ve sözde soru buraya girer. Gel de bu gürültüde çalış! Yani çalışamazsın.', on: '.q2' },
        { s: 'Sol alt kutu: biçimce olumsuz, anlamca olumlu. İki olumsuz ya da olumsuz sözde soru: “Bu güzelliği kim sevmez?” yani herkes sever.',
          v: 'Sol alt kutu: biçimce olumsuz, anlamca olumlu. İki olumsuz ya da olumsuz sözde soru: Bu güzelliği kim sevmez? Yani herkes sever.', on: '.q3' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisi <b>biçimce olumsuz, anlamca olumludur</b>?</p>',
        c: ['Aylardır ne arıyor ne soruyor.', 'Bu kasabada onu tanımayan yoktur.', 'Bugün hava hiç soğuk değil.', 'Ben bu kadar zor bir soruyu nasıl çözerim?'], a: 'B',
        hint: 'Önce yüklemde olumsuzluk unsuru olanları bul. Sonra cümlenin gerçekte ne demek istediğini düşün.',
        why: '“Tanımayan yoktur”: yüklem “yok”, biçimce olumsuz; iki olumsuz birleşip “herkes tanır” anlamı veriyor. A ve D biçimce olumlu, anlamca olumsuz; C hem biçimce hem anlamca olumsuz.',
        whyV: 'Tanımayan yoktur. Yüklem yok, yani biçimce olumsuz; ama iki olumsuz birleşip herkes tanır anlamı veriyor. A ve D biçimce olumlu, anlamca olumsuz. C ise hem biçimce hem anlamca olumsuz.' },
      steps: [{ s: 'Şimdi bir dene bakalım. Görünüşe değil, anlama odaklan.' }] },

    { t: 'Yapısına göre: basit ve birleşik',
      steps: [
        { s: 'Son açı yapı. Tek yüklemli ve içinde hiç fiilimsi olmayan cümleye basit cümle deriz.',
          h: '<div class="an-ex"><span class="an-l">Kardeşim sabah erkenden okula <span class="an-w">gitti</span>. → tek yüklem, fiilimsi yok → <b>basit</b></span></div>' },
        { s: 'Tek yüklemi olup içinde en az bir fiilimsi bulunan cümle ise birleşik cümledir. LGS bunu çoğu zaman “fiilimsi bulunur” diye sorar.',
          v: 'Tek yüklemi olup içinde en az bir fiilimsi bulunan cümle ise birleşik cümledir. LGS bunu çoğu zaman, fiilimsi bulunur, diye sorar.',
          h: '<div class="an-ex"><span class="an-l">Eve <span class="an-w">gelince</span> hemen uyudu. → zarf-fiil → <b>birleşik</b></span><span class="an-l">Kütüphaneden <span class="an-w">aldığım</span> kitabı bitirdim. → sıfat-fiil → <b>birleşik</b></span></div>' },
        { s: 'Ama dondurma, çakmak, dolma gibi kalıcı isimler fiilimsi sayılmaz. Onlar cümleyi birleşik yapmaz.',
          h: '<div class="an-trap">dondurma · çakmak · dolma · kazma → kalıcı isim, fiilimsi değil<br>Annem <span class="an-w">dolma</span> yaptı. → <b>basit</b></div>' },
        { s: 'Bir de şartlı, ki’li ve iç içe birleşik cümleler var. Yine de LGS’de en çok fiilimsili olan karşına çıkar.', v: 'Bir de şartlı, kili ve iç içe birleşik cümleler var. Yine de LGS’de en çok fiilimsili olan karşına çıkar.',
          h: '<div class="an-tip">Diğer birleşik türleri: şartlı (Çalışırsan kazanırsın.) · ki’li (Duydum ki gelmişsin.) · iç içe (“Yarın gel.” dedi.)</div>' }
      ] },

    { t: 'Birleşik cümlenin türleri',
      steps: [{ s: 'Her cümleyi yapısıyla eşleştir. Aralarında birleşik olmayan bir tane de var!' }],
      ia: { tip: 'eslestir', q: '<p>Her cümleyi <b>yapısına göre</b> türüyle eşleştir.</p>', solBaslik: 'Cümle', sagBaslik: 'Yapısı',
        sol: ['Eve gelince uyudu.', 'Çalışırsan kazanırsın.', 'Duydum ki gelmişsin.', '“Yarın gel.” dedi.', 'Annem dolma yaptı.'],
        sag: ['Fiilimsili birleşik', 'Şartlı birleşik', 'ki’li birleşik', 'İç içe birleşik', 'Basit cümle'],
        hint: 'Fiilimsi, -sa eki, “ki” bağlacı ve alıntı cümle ara. Kalıcı isim fiilimsi sayılmaz.',
        hintV: 'Fiilimsi, sa eki, ki bağlacı ve alıntı cümle ara. Kalıcı isim fiilimsi sayılmaz.',
        why: 'gelince zarf-fiil; çalışırsan şart; “ki” iki cümleyi bağlıyor; alıntı cümle “dedi”nin içinde. “dolma” kalıcı isim, fiilimsi değil: basit cümle.',
        whyV: 'Gelince zarf fiildir; çalışırsan şart bildirir; ki bağlacı iki cümleyi bağlıyor; yarın gel cümlesi dedi yükleminin içinde bir alıntı. Dolma ise kalıcı isim, fiilimsi değil; o cümle basit.' } },
    { t: 'Sıralı, bağlı ve yalancısı',
      base: '<svg class="an-svg" viewBox="0 0 340 204" role="img" aria-label="Sıralı cümlede virgül, bağlı cümlede bağlaç iki yüklemi bağlar; Ali ve Ayşe elma armut aldı cümlesinde yüklem tektir">' +
        '<rect x="4" y="22" width="124" height="32" rx="9" class="boxa rv r1"/><text x="66" y="43" font-size="13" text-anchor="middle" font-weight="700" class="rv r1">Güneş doğdu</text><text x="146" y="46" font-size="22" text-anchor="middle" font-weight="700" class="acc rv r1">,</text><rect x="164" y="22" width="124" height="32" rx="9" class="boxa rv r1"/><text x="226" y="43" font-size="13" text-anchor="middle" font-weight="700" class="rv r1">kuşlar öttü</text><text x="316" y="43" font-size="12" text-anchor="middle" font-weight="700" class="acc rv r1">sıralı</text>' +
        '<rect x="4" y="70" width="124" height="32" rx="9" class="boxa rv r2"/><text x="66" y="91" font-size="13" text-anchor="middle" font-weight="700" class="rv r2">Çok yorgundu</text><text x="146" y="91" font-size="13" text-anchor="middle" font-weight="700" class="acc rv r2">ama</text><rect x="164" y="70" width="124" height="32" rx="9" class="boxa rv r2"/><text x="226" y="91" font-size="13" text-anchor="middle" font-weight="700" class="rv r2">devam etti</text><text x="316" y="91" font-size="12" text-anchor="middle" font-weight="700" class="acc rv r2">bağlı</text>' +
        '<rect x="4" y="126" width="46" height="32" rx="9" class="box rv r3"/><text x="27" y="147" font-size="13" text-anchor="middle" class="rv r3">Ali</text><text x="62" y="147" font-size="13" text-anchor="middle" font-weight="700" class="acc rv r3">ve</text><rect x="74" y="126" width="56" height="32" rx="9" class="box rv r3"/><text x="102" y="147" font-size="13" text-anchor="middle" class="rv r3">Ayşe</text><rect x="136" y="126" width="56" height="32" rx="9" class="box rv r3"/><text x="164" y="147" font-size="13" text-anchor="middle" class="rv r3">elma</text><text x="200" y="148" font-size="18" text-anchor="middle" font-weight="700" class="acc rv r3">,</text><rect x="208" y="126" width="60" height="32" rx="9" class="box rv r3"/><text x="238" y="147" font-size="13" text-anchor="middle" class="rv r3">armut</text><rect x="274" y="126" width="62" height="32" rx="9" class="boxa rv r3 r5"/><text x="305" y="147" font-size="13" text-anchor="middle" font-weight="700" class="rv r3">aldı.</text>' +
        '<text x="170" y="180" font-size="11" text-anchor="middle" class="acc rv r4">virgül ve “ve” burada sözcükleri bağlıyor</text>' +
        '<text x="170" y="197" font-size="12" text-anchor="middle" font-weight="700" class="acc rv r4">yüklem tek (aldı) → basit cümle</text></svg>',
      steps: [
        { s: 'Birden fazla yüklem virgülle ya da noktalı virgülle bağlanmışsa sıralı cümle olur. “Güneş doğdu, kuşlar öttü.”',
          v: 'Birden fazla yüklem virgülle ya da noktalı virgülle bağlanmışsa sıralı cümle olur. Güneş doğdu, kuşlar öttü.',
          on: '.r1' },
        { s: 'Yüklemler “ve, ama, fakat, çünkü” gibi bağlaçlarla bağlanmışsa bağlı cümle olur.', v: 'Yüklemler ve, ama, fakat, çünkü gibi bağlaçlarla bağlanmışsa bağlı cümle olur.', on: '.r2' },
        { s: 'Şimdi tuzağa bak: “Ali ve Ayşe pazardan elma, armut aldı.” Burada hem virgül hem bağlaç var, ama yüklem tek: “aldı”.',
          v: 'Şimdi tuzağa bak: Ali ve Ayşe pazardan elma, armut aldı. Burada hem virgül hem bağlaç var, ama yüklem tek: aldı.',
          on: '.r3' },
        { s: 'Virgül ve bağlaç burada yüklemleri değil, eş görevli sözcükleri bağlıyor. O yüzden cümle sıralı da bağlı da değil, basit.', on: '.r4', mk: '.r5' },
        { s: 'Kural şu: virgülün ya da bağlacın hem solunda hem sağında ayrı birer yüklem olmalı.',
          h: '<div class="an-rule">Gerçek sıralı/bağlı: <b>yüklem</b> , <b>yüklem</b> · <b>yüklem</b> ve <b>yüklem</b></div>' }
      ] },

    { t: 'Yapısına göre ayır',
      steps: [{ s: 'Sekiz cümleyi dört kutuya ayır. Virgül ve bağlacın iki yüklemi bağlayıp bağlamadığına bak.' }],
      ia: { tip: 'grup', q: '<p>Cümleleri <b>yapılarına</b> göre kutulara yerleştir.</p>',
        gruplar: ['Basit', 'Birleşik', 'Sıralı', 'Bağlı'],
        ogeler: [{ m: 'Ali ve Ayşe elma aldı.', g: 0 }, { m: 'Elma, armut, erik aldık.', g: 0 }, { m: 'Eve gelince uyudu.', g: 1 }, { m: 'Okumayı çok severim.', g: 1 },
          { m: 'Kapıyı açtı, içeri girdi.', g: 2 }, { m: 'Güneş doğdu; kuşlar öttü.', g: 2 }, { m: 'Yorgundu ama çalıştı.', g: 3 }, { m: 'Koştu fakat yetişemedi.', g: 3 }],
        hint: 'Önce yüklemleri say. Tek yüklem varsa fiilimsi ara; iki yüklem varsa onları virgül mü, bağlaç mı bağlıyor?',
        why: '“Ali ve Ayşe”, “elma, armut” eş görevli sözcükler: tek yüklem, basit. Fiilimsililer birleşik; virgül ya da noktalı virgülle bağlı yüklemler sıralı; “ama, fakat” ile bağlananlar bağlı.',
        whyV: 'Ali ve Ayşe, elma armut erik: bunlar eş görevli sözcükler, yüklem tek; cümle basit. Fiilimsi olanlar birleşik. Virgül ya da noktalı virgülle bağlanan yüklemler sıralı; ama, fakat bağlaçlarıyla bağlananlar ise bağlı.' } },
    { t: 'Dört açıyı birden uygulayalım',
      base: '<div class="an-big d0" style="font-size:18px">Bu güzel kasabada yaşamak bir ayrıcalıktı.</div>' +
        '<table class="an-tbl"><tr class="rv d1"><td><b>Türü</b></td><td>yüklem “ayrıcalıktı” isim → <b>isim cümlesi</b></td></tr>' +
        '<tr class="rv d2"><td><b>Yeri</b></td><td>yüklem sonda → <b>kurallı</b></td></tr>' +
        '<tr class="rv d3"><td><b>Anlamı</b></td><td>olumsuzluk yok → <b>olumlu</b></td></tr>' +
        '<tr class="rv d4"><td><b>Yapısı</b></td><td>“yaşamak” isim-fiil → <b>birleşik</b> (fiilimsi var)</td></tr></table>',
      steps: [
        { s: 'Şimdi her şeyi bir cümlede toplayalım: “Bu güzel kasabada yaşamak bir ayrıcalıktı.”', v: 'Şimdi her şeyi bir cümlede toplayalım: Bu güzel kasabada yaşamak bir ayrıcalıktı.', mk: '.d0' },
        { s: 'Yüklem “ayrıcalıktı”. Ayrıcalık bir isim, ek-fiil almış. İsim cümlesi.', v: 'Yüklem ayrıcalıktı. Ayrıcalık bir isim, ek fiil almış. İsim cümlesi.', on: '.d1' },
        { s: 'Yüklemden sonra hiçbir öge yok, kurallı.', on: '.d2' },
        { s: 'Yüklemde olumsuzluk unsuru yok, olumlu.', on: '.d3' },
        { s: 'Ve “yaşamak” bir isim-fiil. Cümlede fiilimsi var, yapısına göre birleşik. İşte cümlenin tam kimliği!', v: 'Ve yaşamak bir isim fiil. Cümlede fiilimsi var, yapısına göre birleşik. İşte cümlenin tam kimliği!', on: '.d4' }
      ] },

    { t: 'Kaç yüklem var?',
      steps: [{ s: 'Bu cümlede kaç yüklem var? Fiilimsileri yüklem sayma. Sayıyı kaydırıcıyla seç.' }],
      ia: { tip: 'kaydir', q: '<p>“Yağmur dinince çocuklar sokağa koştu, top oynadı ve akşama kadar eve dönmedi.” Bu cümlede <b>kaç yüklem</b> var?</p>',
        min: 1, max: 6, adim: 1, cevap: 3, tol: 0, birim: 'yüklem', etiket: [1, 2, 3, 4, 5, 6],
        hint: 'Kip ve kişi eki alan çekimli fiilleri say. “dinince” bir zarf-fiildir.',
        hintV: 'Kip ve kişi eki alan çekimli fiilleri say. Dinince bir zarf fiildir.',
        why: 'Üç yüklem: koştu, oynadı, dönmedi. “dinince” zarf-fiil, yüklem değildir. Yüklemler virgülle ve “ve” bağlacıyla bağlanmış.',
        whyV: 'Üç yüklem var: koştu, oynadı, dönmedi. Dinince bir zarf fiil, yüklem değildir. Yüklemler hem virgülle hem de ve bağlacıyla bağlanmış.' } },
    { t: 'Ara soru', cp: {
        q: '<p>“Yıllardır görmediğim arkadaşımla karşılaşmak beni çok mutlu etti.”</p><p>Bu cümleyle ilgili aşağıdakilerden hangisi <b>yanlıştır</b>?</p>',
        c: ['Yüklemi çekimli bir fiildir.', 'Yüklemi sonda olduğu için kurallıdır.', '“görmediğim” sözcüğü cümleyi olumsuz yapmıştır.', 'Fiilimsi bulunmaktadır.'], a: 'C',
        hint: 'Olumsuzluk eki yüklemde mi, yoksa bir fiilimsinin içinde mi?',
        why: 'Yüklem “mutlu etti” olumlu. “görmediğim” sözcüğündeki -me bir sıfat-fiilin içinde; yüklemi olumsuz yapmaz. A, B ve D doğru: çekimli fiil, sonda, “görmediğim” ve “karşılaşmak” fiilimsi.',
        whyV: 'Yüklem mutlu etti, olumlu. Görmediğim sözcüğündeki me eki bir sıfat fiilin içinde; yüklemi olumsuz yapmaz. A, B ve D doğru: yüklem çekimli fiil ve sonda; görmediğim ve karşılaşmak da fiilimsi.' },
      steps: [{ s: 'Son soru, LGS’deki kalıbın aynısı. Dört açıyı tek tek kontrol et.', v: 'Son soru, sınavdaki kalıbın aynısı. Dört açıyı tek tek kontrol et.' }] }
  ]
};
