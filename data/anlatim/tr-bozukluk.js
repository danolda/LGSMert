/* Adım Adım Anlatım · Türkçe · Anlatım Bozuklukları (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-bozukluk'] = {
  title: 'Anlatım Bozuklukları',
  desc: 'Anlama ve yapıya dayalı bozukluklar: gereksiz sözcük, çelişen sözler, uyum hataları ve LGS’nin en sık sorduğu ortak öge (özne, nesne, tümleç, yüklem) eksikliği.',
  ozet: [
    'İki aile var: <b>anlama dayalı</b> (gereksiz sözcük, yanlış anlam, çelişki, yanlış yer, deyim, belirsizlik, mantık) ve <b>yapıya dayalı</b> (uyum, öge ve yüklem eksikliği, tamlama, çatı, ek, karşılaştırma, bağlaç).',
    '<b>Gereksiz sözcük</b>: geri iade, yaklaşık… kadar, karşılıklı yardımlaştı, alçak sesle fısıldadı.',
    '<b>Yanlış anlam</b>: fiyat pahalı olmaz (yüksek olur); fidan ekilmez (dikilir); olumlu sonuç için “neden oldu” değil “sağladı”; azımsamak ≠ küçümsemek.',
    '<b>Çelişki</b>: kesinlik (mutlaka, kesinlikle, tam) ile olasılık (belki, -ebilir, yakın) bir arada kullanılmaz.',
    '<b>Özne–yüklem uyumu</b>: sen ve o → siz; ben ve o → biz. Cansız, bitki, hayvan çoğulu tekil yüklem alır. Kimse, hiçbiri olumsuz yüklem ister.',
    '<b>Deyim ve mantık</b>: deyim anlama uymalı, sözcüğü değişmemeli (etekleri zil çalmak = çok sevinmek). “Bırakın” kalıbında önce zor, sonra kolay iş: Bırakın yemek yapmayı, patates bile doğrayamaz.',
    '<b>Ortak öge eksikliği</b> (LGS’nin gözdesi): sıralı ve bağlı cümlede ortak ögeyi her yükleme ayrı ayrı sor. Ona güveniyorum ve (onu) seviyorum.',
    '<b>Nesne mi, dolaylı tümleç mi?</b> Nesne “neyi, kimi?”, dolaylı tümleç “neye, nerede, nereden?” sorusunun cevabıdır. “…gerekli özeni göstermeliyiz” cümlesinde eksik olan nesne değil, dolaylı tümleçtir.',
    '<b>Yüklem eksikliği</b>: peynir ve çay içtik → peynir yedik, çay içtik. <b>Ek-fiil eksikliği</b>: boyu kısa(ydı), bedeni güçlü değildi; iner(dim) ve yürüyüş yapardım.',
    '<b>Diğerleri</b>: özel ve devlet okulları (tamlama), hazırlıklar tamamlanıp yola çıktık (çatı), birçok kitaplar (ek), onun resimleri senden (karşılaştırma), ne aradı ne sormadı (bağlaç).'
  ],
  scenes: [
    { t: 'Anlatım bozukluğu nedir?',
      base: '<svg class="an-svg" viewBox="0 0 340 204" role="img" aria-label="Anlatım bozukluğunun iki ailesi: anlama dayalı ve yapıya dayalı türler">' +
        '<rect x="90" y="4" width="160" height="30" rx="9" class="boxa rv n0"/><text x="170" y="24" text-anchor="middle" font-size="13" font-weight="700" class="rv n0">Anlatım bozukluğu</text>' +
        '<path class="st dr n1" d="M140 34 L84 58"/><path class="st dr n2" d="M200 34 L256 58"/>' +
        '<rect x="4" y="58" width="160" height="30" rx="9" class="box rv n1"/><text x="84" y="78" text-anchor="middle" font-size="13" font-weight="700" class="acc rv n1">Anlama dayalı</text>' +
        '<text x="84" y="106" text-anchor="middle" font-size="12" class="rv n1">gereksiz sözcük</text><text x="84" y="121" text-anchor="middle" font-size="12" class="rv n1">yanlış anlam</text>' +
        '<text x="84" y="136" text-anchor="middle" font-size="12" class="rv n1">çelişen sözler</text><text x="84" y="151" text-anchor="middle" font-size="12" class="rv n1">yanlış yer</text>' +
        '<text x="84" y="166" text-anchor="middle" font-size="12" class="rv n1">deyim yanlışı</text><text x="84" y="181" text-anchor="middle" font-size="12" class="rv n1">belirsizlik</text>' +
        '<text x="84" y="196" text-anchor="middle" font-size="12" class="rv n1">mantık hatası</text>' +
        '<rect x="176" y="58" width="160" height="30" rx="9" class="box rv n2"/><text x="256" y="78" text-anchor="middle" font-size="13" font-weight="700" class="acc rv n2">Yapıya dayalı</text>' +
        '<text x="256" y="106" text-anchor="middle" font-size="12" class="rv n2">özne–yüklem uyumu</text><text x="256" y="121" text-anchor="middle" font-size="12" font-weight="700" class="acc rv n2 n3">ortak öge eksikliği ★</text>' +
        '<text x="256" y="136" text-anchor="middle" font-size="12" class="rv n2">yüklem eksikliği</text><text x="256" y="151" text-anchor="middle" font-size="12" class="rv n2">ek-fiil eksikliği</text>' +
        '<text x="256" y="166" text-anchor="middle" font-size="12" class="rv n2">tamlama · çatı</text><text x="256" y="181" text-anchor="middle" font-size="12" class="rv n2">ek · karşılaştırma</text>' +
        '<text x="256" y="196" text-anchor="middle" font-size="12" class="rv n2">bağlaç yanlışı</text></svg>',
      steps: [
        { s: 'Merhaba! Bir cümle duru, açık ve dil bilgisine uygun değilse ona anlatım bozukluğu diyoruz.', on: '.n0' },
        { s: 'Bozuklukları iki aileye ayırıyoruz. Birincisi anlama dayalı olanlar: sözcüklerin anlamı yüzünden cümle aksıyor.', on: '.n1' },
        { s: 'İkincisi yapıya dayalı olanlar: dil bilgisi kuralı çiğnenmiş, ögeler birbirine uymuyor.', on: '.n2' },
        { s: 'Sana önemli bir ipucu vereyim: LGS’deki soruların çoğu yapıya dayalı, özellikle de ortak öge eksikliğinden geldi.', v: 'Sana önemli bir ipucu vereyim: sınavda çıkan soruların çoğu yapıya dayalı, özellikle de ortak öge eksikliğinden geldi.', mk: '.n3' }
      ] },

    { t: 'Gereksiz sözcük',
      base: '<table class="an-tbl"><tr><th>Bozuk</th><th>Neden?</th></tr>' +
        '<tr class="rv r1"><td>Kitabı kütüphaneye <span class="an-bad-t">geri</span> iade etti.</td><td>iade = geri vermek</td></tr>' +
        '<tr class="rv r2"><td>Yaklaşık on yıl <span class="an-bad-t">kadar</span> orada yaşadı.</td><td>yaklaşık = kadar</td></tr>' +
        '<tr class="rv r3"><td>Arkadaşıyla <span class="an-bad-t">karşılıklı</span> mektuplaştı.</td><td>-laş eki zaten karşılıklı</td></tr>' +
        '<tr class="rv r4"><td>Kulağıma <span class="an-bad-t">alçak sesle</span> fısıldadı.</td><td>fısıldamak zaten alçak sesle</td></tr></table>',
      steps: [
        { s: 'İlk bozukluk gereksiz sözcük. Anlamı zaten cümlede olan bir sözcüğü tekrar kullanırsak cümle duruluğunu kaybeder.' },
        { s: '“Geri iade etti.” İade etmek zaten geri vermek demek. “Geri” fazlalık.', v: 'Geri iade etti. İade etmek zaten geri vermek demek. Geri sözcüğü fazlalık.', on: '.r1' },
        { s: '“Yaklaşık on yıl kadar.” Yaklaşık ile kadar aynı anlamı veriyor, biri gitmeli.', v: 'Yaklaşık on yıl kadar. Yaklaşık ile kadar aynı anlamı veriyor, biri gitmeli.', on: '.r2' },
        { s: 'Bunlar biraz daha sinsi: mektuplaşmak zaten karşılıklıdır, fısıldamak zaten alçak sesle konuşmaktır.', on: '.r3,.r4' },
        { s: 'Test basit: sözcüğü çıkar. Anlam hiç eksilmiyorsa o sözcük gereksizdir.', w: 600, on: '.t1',
          h: '<svg class="an-svg" viewBox="0 0 340 92" role="img" aria-label="Çıkarma testi: geri sözcüğü çıkınca anlam eksilmiyor">' +
            '<rect x="8" y="8" width="86" height="38" rx="9" class="box"/><text x="51" y="32" text-anchor="middle" font-size="15">Kitabı</text>' +
            '<rect x="102" y="8" width="70" height="38" rx="9" class="boxa"/><text x="137" y="32" text-anchor="middle" font-size="15" font-weight="700">geri</text>' +
            '<rect x="180" y="8" width="152" height="38" rx="9" class="box"/><text x="256" y="32" text-anchor="middle" font-size="15">iade etti.</text>' +
            '<path class="st2 dr t1" d="M106 12 L168 42 M168 12 L106 42" style="stroke-width:3"/>' +
            '<text x="170" y="74" text-anchor="middle" font-size="12" class="acc rv t1">çıkardık, anlam eksilmedi → “geri” gereksiz</text></svg>' }
      ] },

    { t: 'Fazlalığı bul',
      steps: [{ s: 'Bu cümlede bir sözcük fazlalık. Onu bul ve dokun.' }],
      ia: { tip: 'gorselsec', q: '<p>Cümlede <b>gereksiz kullanılan</b> sözcüğe dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 112" role="group" aria-label="Bu konudaki görüşlerimi size kısaca özetlemek istiyorum.">' +
          '<g data-b="w1"><rect x="10" y="8" width="40" height="40" rx="9" class="box"/><text x="30" y="33" text-anchor="middle" font-size="15">Bu</text></g>' +
          '<g data-b="w2"><rect x="58" y="8" width="92" height="40" rx="9" class="box"/><text x="104" y="33" text-anchor="middle" font-size="15">konudaki</text></g>' +
          '<g data-b="w3"><rect x="158" y="8" width="112" height="40" rx="9" class="box"/><text x="214" y="33" text-anchor="middle" font-size="15">görüşlerimi</text></g>' +
          '<g data-b="w4"><rect x="278" y="8" width="52" height="40" rx="9" class="box"/><text x="304" y="33" text-anchor="middle" font-size="15">size</text></g>' +
          '<g data-b="w5"><rect x="20" y="62" width="78" height="40" rx="9" class="box"/><text x="59" y="87" text-anchor="middle" font-size="15">kısaca</text></g>' +
          '<g data-b="w6"><rect x="106" y="62" width="104" height="40" rx="9" class="box"/><text x="158" y="87" text-anchor="middle" font-size="15">özetlemek</text></g>' +
          '<g data-b="w7"><rect x="218" y="62" width="104" height="40" rx="9" class="box"/><text x="270" y="87" text-anchor="middle" font-size="15">istiyorum.</text></g>' + '</svg>',
        dogru: ['w5'],
        hint: 'Hangi sözcüğün anlamı başka bir sözcüğün içinde zaten var? Çıkar ve anlam eksiliyor mu, bak.',
        why: 'Özetlemek zaten kısaca anlatmaktır. “kısaca” çıkarılınca anlam hiç eksilmiyor: gereksiz sözcük.',
        whyV: 'Özetlemek zaten kısaca anlatmak demektir. Kısaca sözcüğü çıkarılınca anlam hiç eksilmiyor: gereksiz sözcük.' } },
    { t: 'Yanlış anlamda sözcük',
      steps: [
        { s: 'İkinci bozukluk: anlamı birbirine yakın sözcükleri birbirinin yerine kullanmak. Gel, birkaç ünlü örneğe bakalım.',
          v: 'İkinci bozukluk: anlamı birbirine yakın sözcükleri birbirinin yerine kullanmak. Gel, birkaç ünlü örneğe bakalım.',
          h: '<table class="an-tbl"><tr class="rv w1"><td>Telefonun fiyatı çok <span class="an-bad-t">pahalı</span>.</td><td>fiyat <b>yüksek</b> olur; telefon pahalı olur</td></tr>' +
             '<tr class="rv w2"><td>Bahçeye elma fidanı <span class="an-bad-t">ektik</span>.</td><td>tohum ekilir, fidan <b>dikilir</b></td></tr>' +
             '<tr class="rv w3"><td>Düzenli çalışması başarıya <span class="an-bad-t">neden oldu</span>.</td><td>olumlu sonuç → <b>sağladı</b></td></tr>' +
             '<tr class="rv w4"><td>Aldığı harçlığı <span class="an-bad-t">küçümsüyor</span>.</td><td>miktarı az bulmak → <b>azımsıyor</b></td></tr></table>' },
        { s: 'Fiyat pahalı olmaz, yüksek olur. Pahalı olan telefonun kendisidir.', on: '.w1' },
        { s: 'Tohum ekilir ama fidan dikilir.', on: '.w2' },
        { s: '“Neden olmak” ve “yol açmak” kötü sonuçlar için kullanılır. Başarı gibi iyi bir sonuç için “sağladı” demeliyiz.', v: 'Neden olmak ve yol açmak kötü sonuçlar için kullanılır. Başarı gibi iyi bir sonuç için sağladı demeliyiz.', on: '.w3' },
        { s: 'Küçümsemek değer vermemektir, azımsamak ise miktarı az bulmaktır. Harçlık için azımsamak doğru olan.', on: '.w4' },
        { s: 'İki çift daha: fiyat eşyanın, ücret emeğin karşılığıdır. Öğretim öğretme işi, öğrenim ise öğrenme, okul okumadır.',
          h: '<div class="an-tip">ayakkabının <b>fiyatı</b> · çalışanın <b>ücreti</b> · öğretmenin <b>öğretimi</b> · öğrencinin <b>öğrenimi</b></div>' }
      ] },

    { t: 'Doğru sözcüğü yerleştir',
      steps: [{ s: 'Her boşluğa anlamca doğru sözcüğü yerleştir. Yakın anlamlı çeldiricilere dikkat!' }],
      ia: { tip: 'bosluk', q: '<p>Cümleleri <b>anlatım bozukluğu olmayacak</b> biçimde tamamla.</p>',
        metin: 'Bu ürünlerin fiyatı çok [_].<br>Okulun bahçesine üç fidan [_].<br>Bu buluş bilimin gelişmesine [_].<br>Garson aldığı bahşişi [_].',
        secenek: ['yüksek', 'pahalı', 'diktik', 'ektik', 'katkı sağladı', 'neden oldu', 'azımsadı', 'küçümsedi'], cevap: ['yüksek', 'diktik', 'katkı sağladı', 'azımsadı'],
        hint: 'Fiyat ve ürün aynı sözcükle nitelenmez; tohum ile fidan için farklı fiiller kullanılır; olumlu bir sonuç “neden olmak” ile anlatılmaz.',
        hintV: 'Fiyat ile ürün aynı sözcükle nitelenmez. Tohum ile fidan için farklı fiiller kullanılır. Olumlu bir sonuç da neden olmak ile anlatılmaz.',
        why: 'Fiyat yüksek olur, ürün pahalı olur. Fidan dikilir. İyi sonuç için “katkı sağladı”. Miktarı az bulmak “azımsamak”tır; küçümsemek değer vermemektir.',
        whyV: 'Fiyat yüksek olur, ürün pahalı olur. Fidan dikilir, tohum ekilir. İyi bir sonuç için katkı sağladı denir. Miktarı az bulmak azımsamaktır; küçümsemek ise değer vermemektir.' } },
    { t: 'Çelişen sözler',
      base: '<svg class="an-svg" viewBox="0 0 340 144" role="img" aria-label="Kesinlik ve olasılık bildiren sözler aynı yargıda kullanılmaz">' +
        '<rect x="4" y="8" width="150" height="96" rx="10" class="boxa rv s1"/><text x="79" y="30" text-anchor="middle" font-size="13" font-weight="700" class="acc rv s1">KESİNLİK</text>' +
        '<text x="79" y="54" text-anchor="middle" font-size="12" class="rv s1">mutlaka · kesinlikle</text><text x="79" y="72" text-anchor="middle" font-size="12" class="rv s1">şüphesiz · elbette</text>' +
        '<text x="79" y="90" text-anchor="middle" font-size="12" class="rv s1">tam</text>' +
        '<rect x="186" y="8" width="150" height="96" rx="10" class="box rv s2"/><text x="261" y="30" text-anchor="middle" font-size="13" font-weight="700" class="acc rv s2">OLASILIK</text>' +
        '<text x="261" y="54" text-anchor="middle" font-size="12" class="rv s2">belki · galiba</text><text x="261" y="72" text-anchor="middle" font-size="12" class="rv s2">-ebilir · -malı</text>' +
        '<text x="261" y="90" text-anchor="middle" font-size="12" class="rv s2">sanırım · yakın</text>' +
        '<path class="st2 dr s3" d="M156 56 H184"/><text x="170" y="46" text-anchor="middle" font-size="16" font-weight="700" class="rv s3" style="fill:var(--bad)">✗</text>' +
        '<text x="170" y="132" text-anchor="middle" font-size="13" font-weight="700" class="acc rv s3">İkisi aynı yargıda bir arada olmaz.</text></svg>',
      steps: [
        { s: 'Kesinlik bildiren bir sözle olasılık bildiren bir söz aynı cümlede olmaz. Bu kalıp LGS’de soruldu.', v: 'Kesinlik bildiren bir sözle olasılık bildiren bir söz aynı cümlede olmaz. Bu kalıp LGS’de soruldu.', on: '.s1,.s2' },
        { s: '“Mutlaka” kesinlik, “katılabilirim” ise olasılık bildiriyor. İkisi birbirini yalanlıyor, birini seçmek zorundasın.', v: 'Mutlaka kesinlik, katılabilirim ise olasılık bildiriyor. İkisi birbirini yalanlıyor, birini seçmek zorundasın.', on: '.s3',
          h: '<div class="an-trap">Yarın toplantıya <span class="an-w">mutlaka</span> katıl<span class="an-w">abilirim</span>. → mutlaka katılırım / belki katılabilirim<br><span class="an-w">Tam</span> üç yıla <span class="an-w">yakın</span> görüşmedik.</div>' },
        { s: 'LGS’deki cümle: “Endişelenmeyin, mutlaka annesi yakınlarda olmalı.” Buradaki “-malı” tahmin bildiriyor ve “mutlaka” ile çelişiyor.',
          v: 'LGS’deki cümle şöyleydi: Endişelenmeyin, mutlaka annesi yakınlarda olmalı. Buradaki malı eki tahmin bildiriyor ve mutlaka sözcüğüyle çelişiyor.',
          h: '<div class="an-ex"><span class="an-l">…mutlaka annesi yakınlarda <span class="an-bad-t">olmalı</span>.</span><span class="an-l">…mutlaka annesi <span class="an-ok-t">yakınlardadır</span>. → kesinlik + kesinlik</span></div>' }
      ] },

    { t: 'Yanlış yer ve belirsizlik',
      steps: [
        { s: 'Sözcük yanlış yere konursa anlam kayar. “Yeni durağa gelmiştik ki otobüs kalktı.” Durak mı yeni, biz mi yeni geldik?',
          v: 'Sözcük yanlış yere konursa anlam kayar. Yeni durağa gelmiştik ki otobüs kalktı. Durak mı yeni, biz mi yeni geldik?',
          h: '<div class="an-ex"><span class="an-l"><span class="an-bad-t">Yeni durağa</span> gelmiştik ki… → Durağa <span class="an-ok-t">yeni</span> gelmiştik ki…</span><span class="an-l"><span class="an-bad-t">Çok karnım</span> acıktı. → Karnım <span class="an-ok-t">çok</span> acıktı.</span><span class="an-l"><span class="an-bad-t">İzinsiz inşaata</span> girilmez. → İnşaata <span class="an-ok-t">izinsiz</span> girilmez.</span></div>' },
        { s: 'Kendini şöyle yokla: niteleyen sözcük, nitelediği sözcüğün hemen önünde mi? Değilse onu doğru yere taşı.',
          h: '<div class="an-rule"><b>Kural:</b> Sıfat ismin, zarf da fiilin hemen önünde dursun: karnım <b>çok</b> acıktı.</div>' },
        { s: 'Bir de belirsizlik var. “Yarışmada birinci olduğunu duydum.” Senin mi, onun mu? Zamir eksik olunca anlam belirsizleşir.',
          v: 'Bir de belirsizlik var. Yarışmada birinci olduğunu duydum. Senin mi, onun mu? Zamir eksik olunca anlam belirsizleşir.',
          h: '<div class="an-tip">Yarışmada <b>senin / onun</b> birinci olduğunu duydum. · Yaşlı<b>,</b> adamın elinden tuttu.</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>anlamca çelişen sözcüklerin bir arada kullanılmasından</b> kaynaklanan bir anlatım bozukluğu vardır?</p>',
        c: ['Toplantıya kesinlikle yarım saat gecikebilir.', 'Kitabı kütüphaneye geri iade etti.', 'Bu ayakkabının fiyatı çok pahalı.', 'Çok karnım acıktı, hemen yemek yiyelim.'], a: 'A',
        hint: 'Hangi cümlede hem kesinlik hem olasılık bildiren bir söz var?',
        why: '“Kesinlikle” kesinlik, “gecikebilir” olasılık bildiriyor; ikisi çelişiyor. B’de gereksiz sözcük (geri), C’de yanlış anlamda sözcük (fiyat pahalı), D’de yanlış yerde sözcük (çok karnım) var.',
        whyV: 'Kesinlikle kesinlik, gecikebilir ise olasılık bildiriyor; ikisi çelişiyor. B’de gereksiz sözcük var: geri. C’de sözcük yanlış anlamda: fiyat pahalı. D’de ise sözcük yanlış yerde: çok karnım.' },
      steps: [{ s: 'Dört şıkta dört farklı bozukluk var. Sen yalnızca istenen türü bul.' }] },

    { t: 'Deyim ve mantık yanlışları',
      base: '<table class="an-tbl"><tr><th>Bozuk</th><th>Doğru</th></tr>' +
        '<tr class="rv d1"><td>Kötü haberi duyunca <span class="an-bad-t">etekleri zil çaldı</span>.</td><td>…<span class="an-ok-t">etekleri tutuştu</span> (telaşlandı).</td></tr>' +
        '<tr class="rv d2"><td>Sevinçten <span class="an-bad-t">ayakları</span> kulaklarına vardı.</td><td>Sevinçten <span class="an-ok-t">ağzı</span> kulaklarına vardı.</td></tr>' +
        '<tr class="rv d3"><td>Bırakın patates doğramayı, yemek bile yapamaz.</td><td>Bırakın <span class="an-ok-t">yemek yapmayı</span>, <span class="an-ok-t">patates</span> bile doğrayamaz.</td></tr></table>',
      steps: [
        { s: 'Deyimler kalıplaşmış sözlerdir. Anlamı cümleye uymalı: “etekleri zil çalmak” çok sevinmektir, kötü bir habere uymaz.',
          v: 'Deyimler kalıplaşmış sözlerdir. Anlamı cümleye uymalı: etekleri zil çalmak çok sevinmektir, kötü bir habere uymaz.', on: '.d1' },
        { s: 'Deyimin sözcüğünü değiştirmek de bozukluktur. “Ağzı kulaklarına varmak” deyiminde “ağzı” yerine “ayakları” diyemeyiz.',
          v: 'Deyimin sözcüğünü değiştirmek de bozukluktur. Ağzı kulaklarına varmak deyiminde, ağzı yerine ayakları diyemeyiz.', on: '.d2' },
        { s: 'Mantık hatasında sıralama ters kurulur. “Bırakın” kalıbında önce zor iş, sonra kolay iş söylenir: yemek yapmak zor, patates doğramak kolay.',
          v: 'Mantık hatasında sıralama ters kurulur. Bırakın kalıbında önce zor iş, sonra kolay iş söylenir: yemek yapmak zor, patates doğramak kolay.', on: '.d3',
          h: '<div class="an-tip">Bırakın <b>zor olanı</b>, <b>kolay olanı</b> bile yapamıyor.</div>' }
      ] },

    { t: 'Bozukluğun adını koy',
      steps: [{ s: 'Altı cümlede altı farklı anlama dayalı bozukluk var. Her cümleyi bozukluğun adıyla eşleştir.' }],
      ia: { tip: 'eslestir', q: '<p>Her cümleyi içindeki <b>anlatım bozukluğuyla</b> eşleştir.</p>', solBaslik: 'Cümle', sagBaslik: 'Bozukluk',
        sol: ['Toplantı yaklaşık iki saat kadar sürdü.', 'Ayakkabının fiyatı çok ucuz.', 'Yarın şüphesiz yağmur yağabilir.', 'Çok bu filmi beğendim.', 'Kötü haberi alınca etekleri zil çaldı.', 'Bırakın yürümeyi, koşamıyor bile.'],
        sag: ['Gereksiz sözcük', 'Yanlış anlam', 'Çelişen sözler', 'Yanlış yer', 'Deyim yanlışı', 'Mantık hatası'],
        hint: 'Her cümlede neyin aksadığını sor: bir sözcük fazla mı, anlamı mı yanlış, iki söz çelişiyor mu, yeri mi yanlış, sıra mı ters?',
        why: 'Yaklaşık = kadar (fazlalık). Fiyat ucuz olmaz, düşük olur. Şüphesiz ile -ebilir çelişir. “Çok” beğendim’in önüne gelmeli. Kötü habere etekleri zil çalmaz. Yürümek koşmaktan kolay, sıra ters.',
        whyV: 'Yaklaşık ile kadar aynı anlamda, biri fazla. Fiyat ucuz olmaz, düşük olur. Şüphesiz ile yağabilir çelişir. Çok sözcüğü beğendim fiilinin önüne gelmeli. Kötü habere etekleri zil çalmaz. Yürümek koşmaktan kolaydır, sıra ters kurulmuş.' } },
    { t: 'Özne–yüklem uyumu',
      base: '<table class="an-tbl"><tr class="u0"><th>Uyum</th><th>Bozuk</th><th>Doğru</th></tr>' +
        '<tr class="rv u1"><td><b>Kişi</b></td><td>Sen ve kardeşin gelecek.</td><td>…<span class="an-ok-t">geleceksiniz</span>.</td></tr>' +
        '<tr class="rv u2"><td><b>Tekil–çoğul</b></td><td>Ağaçlar çiçek açtılar.</td><td>Ağaçlar çiçek <span class="an-ok-t">açtı</span>.</td></tr>' +
        '<tr class="rv u3"><td><b>Olumluluk</b></td><td>Herkes çıktı, içeride kalmadı.</td><td>…<span class="an-ok-t">kimse</span> içeride kalmadı.</td></tr></table>',
      steps: [
        { s: 'Şimdi yapıya dayalı bozukluklara geçelim. İlk kural: özne ile yüklem birbirine uymalı.', mk: '.u0 th' },
        { s: 'Kişi uyumu: “sen ve o” birleşince “siz” olur, “ben ve o” birleşince “biz”. O yüzden “Sen ve kardeşin geleceksiniz.”',
          v: 'Kişi uyumu: sen ve o birleşince siz olur, ben ve o birleşince biz. O yüzden: Sen ve kardeşin geleceksiniz.', on: '.u1',
          h: '<svg class="an-svg" viewBox="0 0 340 44" role="img" aria-label="Zamir birleştirme: ben ve o biz, sen ve o siz, ben ve sen biz">' +
            '<rect x="4" y="4" width="104" height="36" rx="9" class="box"/><text x="56" y="27" text-anchor="middle" font-size="11">ben + o → <tspan class="acc" font-weight="700">biz</tspan></text>' +
            '<rect x="118" y="4" width="104" height="36" rx="9" class="box"/><text x="170" y="27" text-anchor="middle" font-size="11">sen + o → <tspan class="acc" font-weight="700">siz</tspan></text>' +
            '<rect x="232" y="4" width="104" height="36" rx="9" class="box"/><text x="284" y="27" text-anchor="middle" font-size="11">ben + sen → <tspan class="acc" font-weight="700">biz</tspan></text></svg>' },
        { s: 'Özne cansız varlık, bitki ya da hayvan çoğuluysa yüklem tekil olur. “Ağaçlar çiçek açtı.” Kişileştirme varsa çoğul olabilir.',
          v: 'Özne cansız varlık, bitki ya da hayvan çoğuluysa yüklem tekil olur. Ağaçlar çiçek açtı. Kişileştirme varsa çoğul olabilir.', on: '.u2' },
        { s: '“Herkes, hepsi” olumlu yükleme; “kimse, hiçbiri” olumsuz yükleme uyar. “İçeride kalmadı” cümlesinin öznesi yok, “kimse” gelmeli.',
          v: 'Herkes, hepsi olumlu yükleme; kimse, hiçbiri olumsuz yükleme uyar. İçeride kalmadı cümlesinin öznesi yok, kimse sözcüğü gelmeli.', on: '.u3' }
      ] },

    { t: 'Uyum doğru mu?',
      steps: [{ s: 'Beş ifade var. Her birinde özne ile yüklemin uyumuna bak ve karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [
          { m: '“O ve ben bu işi başaracağız.” cümlesinde uyum doğrudur.', d: true, a: 'O ve ben → biz: başaracağız.' },
          { m: '“Kitaplar raftan düştüler.” cümlesinde uyum bozukluğu vardır.', d: true, a: 'Cansız çoğul özne tekil yüklem ister: düştü.' },
          { m: '“Hiçbiri toplantıya katıldı.” cümlesi doğrudur.', d: false, a: '“Hiçbiri” olumsuz yüklem ister: katılmadı.' },
          { m: '“Çocuklar bahçede oynadılar.” cümlesi bozuktur.', d: false, a: 'İnsan bildiren çoğul özne çoğul yüklem alabilir.' },
          { m: '“Sen ve o yarın sinemaya gideceksin.” cümlesi doğrudur.', d: false, a: 'Sen ve o → siz: gideceksiniz.' }],
        hint: 'Kişi zamirlerini birleştir (sen ve o → siz). Özne cansız mı, insan mı? “Kimse, hiçbiri” hangi yüklemi ister?',
        hintV: 'Kişi zamirlerini birleştir: sen ve o, siz eder. Özne cansız mı, insan mı? Kimse ve hiçbiri hangi yüklemi ister?',
        why: 'Kişi uyumu: o + ben = biz, sen + o = siz. Cansız çoğul özne tekil yüklem alır; insan çoğulu çoğul yüklem alabilir. “Hiçbiri” olumsuz yüklem ister.',
        whyV: 'Kişi uyumu: o ve ben biz eder, sen ve o siz eder. Cansız çoğul özne tekil yüklem alır; insan bildiren çoğul özne ise çoğul yüklem alabilir. Hiçbiri sözcüğü olumsuz yüklem ister.' } },
    { t: 'LGS’nin gözdesi: ortak öge eksikliği',
      base: '<svg class="an-svg" viewBox="0 0 340 156" role="img" aria-label="Ona güveniyorum ve seviyorum: ortak öge ikinci yükleme uymuyor">' +
        '<rect x="4" y="54" width="82" height="36" rx="10" class="boxa rv o1"/><text x="45" y="78" text-anchor="middle" font-size="15" font-weight="700" class="rv o1">Ona</text>' +
        '<rect x="206" y="8" width="130" height="34" rx="10" class="box rv o1"/><text x="271" y="30" text-anchor="middle" font-size="14" class="rv o1">güveniyorum</text>' +
        '<path class="st dr o1" d="M86 64 L204 26"/><text x="96" y="20" font-size="12" class="acc rv o1">Kime? → Ona ✓</text>' +
        '<rect x="206" y="100" width="130" height="34" rx="10" class="box rv o2"/><text x="271" y="122" text-anchor="middle" font-size="14" class="rv o2">seviyorum</text>' +
        '<path class="st2 dr o2" d="M86 80 L204 116"/><text x="96" y="136" font-size="12" class="rv o2" style="fill:var(--bad)">Kimi? → “Ona” ✗</text>' +
        '<text x="170" y="152" text-anchor="middle" font-size="12" font-weight="700" class="acc rv o3">Ona güveniyorum ve onu seviyorum.</text></svg>',
      steps: [
        { s: 'Ve geldik en önemli başlığa. İki yüklem bir ögeyi ortak kullanıyorsa, o öge her iki yükleme de uymak zorunda.', v: 'Ve geldik en önemli başlığa. İki yüklem bir ögeyi ortak kullanıyorsa, o öge her iki yükleme de uymak zorunda.',
          h: '<div class="an-rule"><b>Yöntem:</b> Her yükleme ayrı ayrı “kim? neyi? neye?” diye sor. Ortak öge ikincisine uymuyorsa eksiklik var.</div>', on: '.o1' },
        { s: '“Ona güveniyorum ve seviyorum.” Kime güveniyorum? Ona. Peki kimi seviyorum? “Ona seviyorum” olmaz! Nesne eksik.',
          v: 'Ona güveniyorum ve seviyorum. Kime güveniyorum? Ona. Peki kimi seviyorum? Ona seviyorum olmaz! Nesne eksik.',
          on: '.o2,.o3', w: 600 },
        { s: 'Tersi de olur: “Çocukları çok severdi, her zaman iyi davranırdı.” Kime iyi davranırdı? “Çocukları” uymuyor. Yer tamlayıcısı eksik.',
          v: 'Tersi de olur: Çocukları çok severdi, her zaman iyi davranırdı. Kime iyi davranırdı? Çocukları uymuyor. Yer tamlayıcısı eksik.',
          h: '<div class="an-ex"><span class="an-l">Çocukları çok severdi, <span class="an-ok-t">onlara</span> her zaman iyi davranırdı.</span></div>' },
        { s: 'Özne de eksik kalabilir: “Bu hastalığın tedavisi bulunmalı, insanlığa tehdit olmaktan çıkarılmalı.” Tehdit olan tedavi mi? Hayır, hastalık!',
          v: 'Özne de eksik kalabilir: Bu hastalığın tedavisi bulunmalı, insanlığa tehdit olmaktan çıkarılmalı. Tehdit olan tedavi mi? Hayır, hastalık!',
          h: '<div class="an-trap">…tedavisi bulunmalı, <span class="an-ok-t">hastalık</span> insanlığa tehdit olmaktan çıkarılmalı. → özne eklendi</div>' }
      ] },

    { t: 'Hangi öge eksik?',
      steps: [{ s: 'Her cümlede ortak kullanılan bir öge ikinci yükleme uymuyor. Eksik ögeyi bul ve doğru kutuya koy.' }],
      ia: { tip: 'grup', q: '<p>Her cümlede <b>eksik olan ögeyi</b> bul ve kutusuna yerleştir.</p>',
        gruplar: ['Özne eksik', 'Nesne eksik', 'Yer tamlayıcısı eksik'],
        ogeler: [{ m: 'Ona güveniyorum ve seviyorum.', g: 1 }, { m: 'Çocukları sever, iyi davranır.', g: 2 }, { m: 'Bu şehre hayranım ve ziyaret ederim.', g: 1 },
          { m: 'Bitkileri sular, özen gösterir.', g: 2 }, { m: 'Evin çatısı onarıldı, artık satılacak.', g: 0 }, { m: 'Müziğe ilgi duyar ve çok sever.', g: 1 }, { m: 'Fidanın bakımı yapıldı, hızla büyüdü.', g: 0 }],
        hint: 'İkinci yükleme ortak ögeyle soru sor: “onu seviyorum”, “onlara davranır”, “satılacak olan ne?”',
        hintV: 'İkinci yükleme ortak ögeyle soru sor: onu seviyorum mu, onlara mı davranır, satılacak olan ne?',
        why: 'Seviyorum, ziyaret ederim, sever: “onu” (nesne) eksik. Davranır, özen gösterir: “onlara” (yer tamlayıcısı) eksik. Satılacak olan çatı değil ev, büyüyen bakım değil fidan: özne eksik.',
        whyV: 'Seviyorum, ziyaret ederim ve sever yüklemlerinde onu, yani nesne eksik. Davranır ve özen gösterir yüklemlerinde onlara, yani yer tamlayıcısı eksik. Satılacak olan çatı değil ev; büyüyen bakım değil fidan. Bu ikisinde özne eksik.' } },
    { t: 'Adım adım bir örnek',
      base: '<div class="an-big" style="font-size:18px">Kardeşim müziği çok seviyor ve her gün ilgileniyor.</div>' +
        '<table class="an-tbl"><tr class="rv h1"><td><b>1. yüklem</b> seviyor</td><td>Neyi? → müziği ✓</td></tr>' +
        '<tr class="rv h2"><td><b>2. yüklem</b> ilgileniyor</td><td>Neyle? → “müziği” ✗</td></tr>' +
        '<tr class="rv h3"><td><b>Sonuç</b></td><td>tümleç eksik → …ve her gün <span class="an-ok-t">onunla</span> ilgileniyor.</td></tr></table>',
      steps: [
        { s: 'Hadi bu yöntemi bir cümlede adım adım uygulayalım.', mk: '.an-big' },
        { s: 'İlk yüklem “seviyor”. Neyi seviyor? Müziği. Buraya kadar her şey yolunda.', v: 'İlk yüklem seviyor. Neyi seviyor? Müziği. Buraya kadar her şey yolunda.', on: '.h1' },
        { s: 'İkinci yüklem “ilgileniyor”. Neyle ilgileniyor? “Müziği ilgileniyor” diyemeyiz, değil mi?', v: 'İkinci yüklem ilgileniyor. Neyle ilgileniyor? Müziği ilgileniyor diyemeyiz, değil mi?', on: '.h2' },
        { s: 'Demek ki ikinci yüklemin tümleci eksik. “Onunla” sözcüğünü ekleyince cümle düzeliyor.', v: 'Demek ki ikinci yüklemin tümleci eksik. Onunla sözcüğünü ekleyince cümle düzeliyor.', on: '.h3' }
      ] },

    { t: 'Nesne mi, dolaylı tümleç mi?',
      base: '<svg class="an-svg" viewBox="0 0 340 166" role="img" aria-label="Dilimizi doğru konuşmalı, gerekli özeni göstermeliyiz: eksik olan dolaylı tümleç">' +
        '<text x="170" y="18" text-anchor="middle" font-size="14" class="m0">Dilimizi doğru konuşmalı,</text>' +
        '<text x="170" y="38" text-anchor="middle" font-size="14" class="m0">gerekli özeni göstermeliyiz.</text>' +
        '<rect x="4" y="54" width="156" height="32" rx="9" class="box rv m1"/><text x="82" y="75" text-anchor="middle" font-size="12" class="rv m1">Neyi göstermeliyiz?</text>' +
        '<path class="st dr m1" d="M160 70 H178"/>' +
        '<rect x="180" y="54" width="156" height="32" rx="9" class="boxa rv m1"/><text x="258" y="75" text-anchor="middle" font-size="11" class="rv m1">gerekli özeni → nesne ✓</text>' +
        '<rect x="4" y="98" width="156" height="32" rx="9" class="box rv m2"/><text x="82" y="119" text-anchor="middle" font-size="12" class="rv m2">Neye göstermeliyiz?</text>' +
        '<path class="st2 dr m2" d="M160 114 H178"/>' +
        '<rect x="180" y="98" width="156" height="32" rx="9" class="box rv m2"/><text x="258" y="119" text-anchor="middle" font-size="12" class="rv m2" style="fill:var(--bad)">“dilimizi” uymuyor ✗</text>' +
        '<text x="170" y="156" text-anchor="middle" font-size="13" font-weight="700" class="acc rv m3">Eksik olan dolaylı tümleç: dilimize</text></svg>',
      steps: [
        { s: 'LGS’de nesne ile dolaylı tümleci karıştırmamak belirleyiciydi. Şu cümleye bakalım: “Dilimizi doğru konuşmalı, gerekli özeni göstermeliyiz.”',
          v: 'LGS’de nesne ile dolaylı tümleci karıştırmamak belirleyiciydi. Şu cümleye bakalım: Dilimizi doğru konuşmalı, gerekli özeni göstermeliyiz.', mk: '.m0' },
        { s: 'İkinci yükleme “neyi?” diye soralım: Neyi göstermeliyiz? Gerekli özeni. Demek ki nesne yerinde duruyor.',
          v: 'İkinci yükleme neyi diye soralım: Neyi göstermeliyiz? Gerekli özeni. Demek ki nesne yerinde duruyor.', on: '.m1' },
        { s: 'Şimdi “neye?” diye soralım: Neye özen göstermeliyiz? “Dilimizi” uymuyor, “dilimize” olmalı.',
          v: 'Şimdi neye diye soralım: Neye özen göstermeliyiz? Dilimizi sözcüğü uymuyor, dilimize olmalı.', on: '.m2' },
        { s: 'Yani bu cümlede eksik olan dolaylı tümleç. Soru “nesne eksikliği” diyorsa bu cümle cevap olamaz.',
          v: 'Yani bu cümlede eksik olan dolaylı tümleç. Soru nesne eksikliği diyorsa bu cümle cevap olamaz.', on: '.m3',
          h: '<div class="an-trap"><b>Nesne:</b> neyi? kimi? · <b>Dolaylı tümleç:</b> neye? nerede? nereden?</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>nesne eksikliğinden</b> kaynaklanan bir anlatım bozukluğu vardır?</p>',
        c: ['Bu şehre hayranım ve her yıl ziyaret ediyorum.', 'Çocukları çok severdi, onlara her zaman iyi davranırdı.', 'Kahvaltıda peynir ve çay içtik.', 'Bu filmi izledim ve herkese tavsiye ettim.'], a: 'A',
        hint: 'Ortak ögeyi ikinci yükleme sor. Nesne “neyi, kimi?” sorusunun cevabıdır; “neye?” değil.',
        hintV: 'Ortak ögeyi ikinci yükleme sor. Nesne neyi, kimi sorusunun cevabıdır; neye değil.',
        why: 'Neye hayranım? Bu şehre. Neyi ziyaret ediyorum? “Bu şehre” uymuyor; “onu ziyaret ediyorum” olmalı. B ve D doğru. C’de de bozukluk var ama nesneden değil, yüklem eksikliğinden.',
        whyV: 'Neye hayranım? Bu şehre. Neyi ziyaret ediyorum? Bu şehre uymuyor; onu ziyaret ediyorum olmalı. B ve D doğru. C’de de bozukluk var ama nesneden değil, yüklem eksikliğinden.' },
      steps: [{ s: 'Bu soru tipi LGS’de çıktı. Her yükleme tek tek sor bakalım.', v: 'Bu soru tipi LGS’de çıktı. Her yükleme tek tek sor bakalım.' }] },

    { t: 'Yüklem ve ek-fiil eksikliği',
      steps: [
        { s: 'Bazen iki ayrı iş tek bir yükleme bağlanır ama yüklem birine uymaz. “Kahvaltıda peynir ve çay içtik.” Peynir içilir mi?',
          v: 'Bazen iki ayrı iş tek bir yükleme bağlanır ama yüklem birine uymaz. Kahvaltıda peynir ve çay içtik. Peynir içilir mi?',
          h: '<div class="an-ex"><span class="an-l">Kahvaltıda peynir <span class="an-ok-t">yedik</span> ve çay içtik. → yüklem eklendi</span></div>' },
        { s: 'Peynir yenir, çay içilir. Her birine kendi yüklemini vermek gerekiyor. Bu yüklem eksikliği.', mk: '.an-ex .an-ok-t' },
        { s: 'LGS’de de böyle bir cümle çıktı: “Babası bulaşıkları, annesi de evi süpürdü.” Bulaşık süpürülmez; “yıkadı” yüklemi eksik.',
          v: 'LGS’de de böyle bir cümle çıktı: Babası bulaşıkları, annesi de evi süpürdü. Bulaşık süpürülmez; yıkadı yüklemi eksik.',
          h: '<div class="an-ex"><span class="an-l">Babası bulaşıkları <span class="an-ok-t">yıkadı</span>, annesi de evi süpürdü.</span></div>' },
        { s: 'Ek-fiil eksikliği de böyle: “Boyu kısa, bedeni de pek güçlü değildi.” Sondaki “değildi” iki yargıyı birden olumsuz yapıyor.',
          v: 'Ek fiil eksikliği de böyle: Boyu kısa, bedeni de pek güçlü değildi. Sondaki değildi, iki yargıyı birden olumsuz yapıyor.',
          h: '<div class="an-trap">Boyu kısa<span class="an-ok-t">ydı</span>, bedeni de pek güçlü değildi. → “boyu kısa değildi” anlamı çıkmasın diye ek-fiil</div>' },
        { s: 'Yani “boyu kısa değildi” anlamı çıkıyor. Bunu önlemek için ilk yargıya ek-fiil getiriyoruz: “Boyu kısaydı.”', v: 'Yani, boyu kısa değildi anlamı çıkıyor. Bunu önlemek için ilk yargıya ek fiil getiriyoruz: Boyu kısaydı.', mk: '.an-trap .an-ok-t' },
        { s: 'Ek ortaklığı başka biçimde de bozulur: “Her sabah sahile iner ve yürüyüş yapardım.” “İner” ile “yapardım” aynı eki paylaşamaz.',
          v: 'Ek ortaklığı başka biçimde de bozulur: Her sabah sahile iner ve yürüyüş yapardım. İner ile yapardım aynı eki paylaşamaz.',
          h: '<div class="an-ex"><span class="an-l">Her sabah sahile <span class="an-ok-t">inerdim</span> ve yürüyüş yapardım.</span></div>' }
      ] },

    { t: 'Tamlama ve çatı uyumsuzluğu',
      base: '<svg class="an-svg" viewBox="0 0 340 120" role="img" aria-label="Özel ve devlet okulları: devlet okulları olur, özel okulları olmaz">' +
        '<text x="18" y="30" font-size="17">Özel</text><text x="66" y="30" font-size="17" class="mut">ve</text>' +
        '<text x="94" y="30" font-size="17">devlet</text><text x="160" y="30" font-size="17" font-weight="700">okulları</text>' +
        '<path class="st dr k1" d="M120 38 Q158 60 196 38"/>' +
        '<path class="st2 dr k2" d="M38 38 Q117 98 196 38"/>' +
        '<text x="206" y="60" font-size="12" class="acc rv k1">devlet okulları ✓</text>' +
        '<text x="170" y="96" text-anchor="middle" font-size="12" class="rv k2" style="fill:var(--bad)">“özel okulları” ✗ → özel okullar</text>' +
        '<text x="170" y="114" text-anchor="middle" font-size="11" class="mut rv k2">sıfat tamlamasında tamlanan ek almaz</text></svg>',
      steps: [
        { s: 'Bir sıfat ile bir isim aynı tamlanana bağlanırsa bozukluk olur. “Özel ve devlet okulları tatil edildi.”',
          v: 'Bir sıfat ile bir isim aynı tamlanana bağlanırsa bozukluk olur. Özel ve devlet okulları tatil edildi.', on: '.k1' },
        { s: '“Devlet okulları” olur ama “özel okulları” olmaz. Çünkü sıfat tamlamasında tamlanan ek almaz.', v: 'Devlet okulları olur ama özel okulları olmaz. Çünkü sıfat tamlamasında tamlanan ek almaz.', on: '.k2',
          h: '<div class="an-ex"><span class="an-l"><span class="an-ok-t">Özel okullar ve devlet okulları</span> tatil edildi.</span></div>' },
        { s: 'Çatı uyumsuzluğunda ise bir yargı edilgen, diğeri etken kurulur: “Bina boyandı ve sahibine teslim etti.”',
          v: 'Çatı uyumsuzluğunda ise bir yargı edilgen, diğeri etken kurulur: Bina boyandı ve sahibine teslim etti.',
          h: '<div class="an-trap">Bina boyandı (edilgen) ve sahibine teslim <span class="an-bad-t">etti</span> (etken). → teslim <span class="an-ok-t">edildi</span></div>' },
        { s: 'Kim teslim etti? Belli değil. İkinci yüklem de edilgen olmalı: “teslim edildi.”', v: 'Kim teslim etti? Belli değil. İkinci yüklem de edilgen olmalı: teslim edildi.', mk: '.an-trap .an-ok-t' },
        { s: 'Çatı uyumsuzluğu fiilimsiyle de olur: “Hazırlıklar tamamlanıp yola çıktık.” Tamamlanmak edilgen, çıkmak etken.',
          v: 'Çatı uyumsuzluğu fiilimsiyle de olur: Hazırlıklar tamamlanıp yola çıktık. Tamamlanmak edilgen, çıkmak etken.',
          h: '<div class="an-ex"><span class="an-l">Hazırlıkları <span class="an-ok-t">tamamlayıp</span> yola çıktık. · Hazırlıklar <span class="an-ok-t">tamamlanınca</span> yola çıktık.</span></div>' }
      ] },

    { t: 'Bozuk cümleleri ele',
      steps: [{ s: 'Anlatım bozukluğu olan cümleleri ele. Yalnızca kusursuz olanlar kalsın.' }],
      ia: { tip: 'eleme', q: '<p><b>Anlatım bozukluğu olan</b> cümleleri ele.</p>',
        ogeler: ['Özel ve devlet okulları açıldı.', 'Bina boyandı ve sahibine teslim etti.', 'Kahvaltıda peynir ve çay içtik.', 'Boyu uzundu, saçları kıvırcıktı.', 'Kitaplar okundu ve rafa kondu.', 'Özel okullar ve devlet okulları açıldı.'],
        ele: [0, 1, 2],
        hint: 'Tamlamada sıfat ile isim aynı tamlanana bağlanmış mı? İki yargının çatısı aynı mı? Yüklem her ögeye uyuyor mu?',
        why: '“özel okulları” olmaz (tamlama); boyandı edilgen, teslim etti etken (çatı); peynir içilmez (yüklem eksik). Kalanlar düzgün: ek-fiil ve çatı uyumlu.',
        whyV: 'Özel okulları denmez, bu tamlama yanlışı. Boyandı edilgen, teslim etti etken: çatı uyumsuzluğu. Peynir içilmez: yüklem eksik. Kalan cümlelerde ek fiil ve çatı uyumlu.' } },
    { t: 'Ek, karşılaştırma, bağlaç',
      base: '<table class="an-tbl"><tr><th>Bozuk</th><th>Doğru</th></tr>' +
        '<tr class="rv k1"><td>Birçok kitap<span class="an-bad-t">lar</span> okudu.</td><td>Birçok kitap okudu.</td></tr>' +
        '<tr class="rv k1"><td>Çocuklar oyun oynaması için…</td><td>Çocuk<span class="an-ok-t">ların</span> oyun oynaması için…</td></tr>' +
        '<tr class="rv k4"><td>Kitap okuma<span class="an-bad-t">sını</span> severim.</td><td>Kitap okuma<span class="an-ok-t">yı</span> severim.</td></tr>' +
        '<tr class="rv k2"><td>Onun resimleri <span class="an-bad-t">senden</span> canlı.</td><td>…<span class="an-ok-t">seninkilerden</span> canlı.</td></tr>' +
        '<tr class="rv k3"><td>Ne aradı ne <span class="an-bad-t">sormadı</span>.</td><td>Ne aradı ne <span class="an-ok-t">sordu</span>.</td></tr>' +
        '<tr class="rv k3"><td>Çok çalışıyor <span class="an-bad-t">fakat</span> etütlere de katılıyor.</td><td>…<span class="an-ok-t">ve</span> etütlere de katılıyor.</td></tr></table>',
      steps: [
        { s: 'Son birkaç kısa başlık kaldı. Ek yanlışları: “birçok, birkaç” ve sayılardan sonra çoğul eki gelmez. Tamlayan eki de unutulmamalı.',
          v: 'Son birkaç kısa başlık kaldı. Ek yanlışları: birçok, birkaç ve sayılardan sonra çoğul eki gelmez. Tamlayan eki de unutulmamalı.', on: '.k1' },
        { s: 'İsim-fiile gereksiz iyelik eki de getirilmez: “Kitap okumasını severim” değil, “Kitap okumayı severim.”',
          v: 'İsim fiile gereksiz iyelik eki de getirilmez: Kitap okumasını severim değil, Kitap okumayı severim.', on: '.k4' },
        { s: 'Karşılaştırma yanlışı: resim ile insan karşılaştırılmaz. Onun resimleriyle senin resimlerini karşılaştırmalıyız.', on: '.k2' },
        { s: '“Ne… ne…” bağlacı zaten olumsuzluk katar, yüklem olumlu kalmalı. Ve “fakat” karşıtlık ister; aynı yöndeki iki yargıyı bağlayamaz.',
          v: 'Ne, ne bağlacı zaten olumsuzluk katar, yüklem olumlu kalmalı. Fakat ise karşıtlık ister; aynı yöndeki iki yargıyı bağlayamaz.', on: '.k3' }
      ] },

    { t: 'Kaç cümle bozuk?',
      steps: [{ s: 'Numaralı beş cümleyi tek tek oku. Kaç tanesinde anlatım bozukluğu var? Sayıyı kaydırıcıyla seç.' }],
      ia: { tip: 'kaydir', q: '<p>(I) Birkaç arkadaşlarım bize geldi. (II) Onun sesi seninkinden daha güzel. (III) Ne telefon açtı ne mesaj atmadı. (IV) Yaklaşık iki saat yürüdük. (V) Çok çalışıyor fakat her gün kitap okuyor.</p><p>Kaç cümlede <b>anlatım bozukluğu</b> vardır?</p>',
        min: 0, max: 5, adim: 1, cevap: 3, tol: 0, birim: 'cümle', etiket: [0, 1, 2, 3, 4, 5],
        hint: '“birkaç” sonrası çoğul eki, “ne… ne…” ile olumsuz yüklem ve “fakat” bağlacının karşıtlık isteyip istemediğine bak.',
        hintV: 'Birkaç sözcüğünden sonra çoğul eki, ne ne bağlacıyla olumsuz yüklem ve fakat bağlacının karşıtlık isteyip istemediğine bak.',
        why: 'Üç bozuk cümle: I (birkaç arkadaşım), III (ne mesaj attı), V (fakat yerine “ve”). II doğru karşılaştırma (seninkinden), IV’te gereksiz sözcük yok.',
        whyV: 'Üç cümle bozuk. Birincide birkaç arkadaşım olmalı. Üçüncüde ne mesaj attı olmalı. Beşincide fakat yerine ve gelmeli. İkinci cümlede karşılaştırma doğru, dördüncüde de gereksiz sözcük yok.' } },
    { t: 'Soruyu çözerken',
      base: '<svg class="an-svg" viewBox="0 0 340 186" role="img" aria-label="Anlatım bozukluğu sorusu çözüm sırası, dört adım">' +
        '<rect x="20" y="4" width="300" height="34" rx="10" class="boxa rv x1"/><text x="170" y="26" text-anchor="middle" font-size="13" font-weight="700" class="rv x1">1. Bütün yüklemleri bul</text>' +
        '<path class="st dr x2" d="M170 38 V52"/>' +
        '<rect x="20" y="52" width="300" height="34" rx="10" class="box rv x2"/><text x="170" y="74" text-anchor="middle" font-size="13" class="rv x2">2. Ortak ögeyi her yükleme sor</text>' +
        '<path class="st dr x3" d="M170 86 V100"/>' +
        '<rect x="20" y="100" width="300" height="34" rx="10" class="box rv x3"/><text x="170" y="122" text-anchor="middle" font-size="13" class="rv x3">3. Anlamı yokla: fazlalık, çelişki, yer</text>' +
        '<path class="st dr x4" d="M170 134 V148"/>' +
        '<rect x="20" y="148" width="300" height="34" rx="10" class="boxa rv x4"/><text x="170" y="170" text-anchor="middle" font-size="13" font-weight="700" class="rv x4">4. Soru kökündeki türle eşleştir</text></svg>',
      steps: [
        { s: 'Bitirmeden bir yöntem özeti. Anlatım bozukluğu sorusunda önce cümledeki bütün yüklemleri bul.', on: '.x1' },
        { s: 'Sonra ortak kullanılan ögeyi her yükleme ayrı ayrı sor: kim, neyi, neye? Sınavdaki soruların çoğu bu adımda çözülür.', on: '.x2' },
        { s: 'Yapı sağlamsa anlama bak: fazla sözcük, çelişen sözler, yanlış yerde ya da yanlış anlamda sözcük var mı?', on: '.x3' },
        { s: 'Son olarak soru kökünü oku. Kök “nesne eksikliği” diyorsa başka bir eksiklik seni yanıltmasın.', v: 'Son olarak soru kökünü oku. Kök nesne eksikliği diyorsa, başka bir eksiklik seni yanıltmasın.', on: '.x4' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>anlatım bozukluğu yoktur</b>?</p>',
        c: ['Sen ve kardeşin yarın bize gelecek.', 'Ağaçlar ilkbaharda çiçek açtılar.', 'Hem çok çalışıyor hem de derslerini düzenli tekrar ediyor.', 'Boyu kısa, bedeni de pek güçlü değildi.'], a: 'C',
        hint: 'Her şıkta özne–yüklem uyumuna ve ek-fiile bak. Bozuk olanları tek tek ele.',
        hintV: 'Her şıkta özne ile yüklem uyumuna ve ek fiile bak. Bozuk olanları tek tek ele.',
        why: 'C’de iki yargı “hem… hem…” ile doğru bağlanmış, bozukluk yok. A’da kişi uyumu (geleceksiniz), B’de tekil–çoğul uyumu (açtı), D’de ek-fiil eksikliği (kısaydı) var.',
        whyV: 'C’de iki yargı hem, hem bağlacıyla doğru bağlanmış; bozukluk yok. A’da kişi uyumu bozuk, geleceksiniz olmalı. B’de tekil çoğul uyumu bozuk, açtı olmalı. D’de ek fiil eksik, kısaydı olmalı.' },
      steps: [{ s: 'Son soru. LGS bu kalıpta her şıkka farklı bir tuzak koyuyor, sabırla tek tek ele.', v: 'Son soru. LGS bu kalıpta her şıkka farklı bir tuzak koyuyor, sabırla tek tek ele.' }] }
  ]
};
