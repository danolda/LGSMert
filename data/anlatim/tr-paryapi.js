/* Adım Adım Anlatım · Türkçe · Paragrafın Yapısı ve Anlatım (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-paryapi'] = {
  title: 'Paragrafın Yapısı ve Anlatım',
  desc: 'Giriş cümlesi, akışı bozan cümle, cümle ekleme ve sıralama, paragrafı ikiye bölme, diyalog ve boşluk, mantıksal tutarlılık, anlatım biçimleri, düşünceyi geliştirme yolları ve anlatım özellikleri; LGS’nin “sözcük var, yapı yok” tuzaklarıyla.',
  ozet: [
    'Giriş cümlesi tek başına anlaşılır; “bu, şu, böyle, onlar” gibi gönderme sözcüğü, “çünkü, ama, üstelik” gibi bağlayıcı ya da önceki bir şeye işaret eden “de/da” taşımaz.',
    'Akışı bozan cümle çoğunlukla aynı sözcükleri taşır ama konunun başka bir yönüne kayar. Çıkarınca önceki ve sonraki cümle pürüzsüz bağlanmalıdır.',
    'Cümle eklerken gönderme sözcüğünün işaret ettiği şeyi bul; cümle onun hemen arkasına gelir ve sonraki cümleye de dayanak olmalıdır.',
    'Paragrafı ikiye bölerken konunun ya da bakış açısının değiştiği cümleyi ara; “bu, çünkü, bu yüzden” ile başlayan cümle yeni paragraf başlatamaz. Diyalogda getirilemeyen cümle metinle çelişendir.',
    'Mantıksal tutarlılıkta önce metindeki kısıtı (karanlık, ışık arkadan vuruyor) bul, sonra onu çiğneyen şıkkı ara.',
    'Anlatım biçimleri: açıklayıcı (bilgi verir), tartışmacı (karşı görüşü çürütür), öyküleyici (olay, kişi, zaman), betimleyici (sözcüklerle resim çizer).',
    'Düşünceyi geliştirme yolları: tanımlama, örneklendirme, karşılaştırma (“daha, göre” olmadan da olur), benzetme, tanık gösterme, sayısal veri. Niteleme ve benzetme tanım değildir.',
    'Her “gibi” benzetme değildir: “arı, kelebek gibi” örnek, “gibi gelmek” sanma bildirir; “Yunus Emre’nin dediği gibi” tanık göstermedir. Atasözü tanık sayılmaz.',
    'Sözcük var, yapı yok: metinde “soru” sözcüğü geçmesi soru cümlesi olduğunu göstermez. Yaşanmış anı, ne kadar duygulu olsa da hayalî değildir.',
    'Yalınlık süs yok demektir, duruluk fazlalık yok demektir. “Geri iade etmek” duru değildir.'
  ],
  scenes: [
    { t: 'Paragrafın üç bölümü',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Paragraf giriş, gelişme ve sonuç bölümlerinden oluşur">' +
        '<rect x="20" y="8" width="300" height="46" rx="10" class="boxa rv g1"/><text x="170" y="29" font-size="15" text-anchor="middle" font-weight="700" class="rv g1">Giriş</text><text x="170" y="46" font-size="11" text-anchor="middle" class="mut rv g1">konuyu tanıtır, tek başına anlaşılır</text>' +
        '<path class="st dr g2" d="M170 54 V72"/>' +
        '<rect x="20" y="72" width="300" height="56" rx="10" class="box rv g2"/><text x="170" y="96" font-size="15" text-anchor="middle" font-weight="700" class="rv g2">Gelişme</text><text x="170" y="114" font-size="11" text-anchor="middle" class="mut rv g2">düşünce açıklanır, örneklenir, desteklenir</text>' +
        '<path class="st dr g3" d="M170 128 V146"/>' +
        '<rect x="20" y="146" width="300" height="44" rx="10" class="box rv g3"/><text x="170" y="166" font-size="15" text-anchor="middle" font-weight="700" class="rv g3">Sonuç</text><text x="170" y="182" font-size="11" text-anchor="middle" class="mut rv g3">varılan yargı, çoğu zaman ana düşünce</text></svg>',
      steps: [
        { s: 'Merhaba! Bu derste paragrafın nasıl kurulduğuna ve nasıl anlatıldığına bakacağız.' },
        { s: 'Paragraf, birbirine anlamca bağlı cümlelerden oluşur. Her cümle aynı ana düşünceye hizmet eder ve bir öncekine bağlanır.',
          h: '<div class="an-rule"><b>Paragraf:</b> aynı ana düşünceye hizmet eden, birbirine <b>anlam</b> ve <b>yapı</b> bakımından bağlı cümleler.</div>' },
        { s: 'İlk bölüm giriş. Burada konu tanıtılır.', on: '.g1' },
        { s: 'Gelişme bölümünde düşünce açıklanır, örneklerle desteklenir.', on: '.g2' },
        { s: 'Sonuç bölümünde de varılan yargı söylenir. Ana düşünce çoğu zaman buradadır.', on: '.g3' },
        { s: 'Sonuç cümlesi “kısacası, demek ki, bu yüzden” gibi sözlerle başlayabilir. Giriş cümlesinin tersine, öncesine bağlıdır.',
          h: '<div class="an-tip">Cümleleri birbirine bağlayan halkalar: <b>gönderme sözcükleri</b> (bu, şu, o, böyle, onlar) · <b>bağlaçlar</b> (çünkü, ama, oysa, ayrıca) · <b>tekrarlanan anahtar sözcük</b></div>', mk: '.g3' }
      ] },

    { t: 'Giriş cümlesini tanı',
      steps: [
        { s: 'Giriş cümlesinin en önemli özelliği şu: Kendinden önce bir cümle varmış izlenimi vermez. Tek başına anlaşılır.' },
        { s: 'Şimdi şu cümlelere bir bakalım.',
          h: '<table class="an-tbl"><tr class="rv i1"><td><span class="an-w">Bu yüzden</span> eski çarşılar korunmalıdır.</td><td class="an-bad-t">giriş olamaz</td></tr>' +
             '<tr class="rv i2"><td><span class="an-w">Onlar</span> da yönlerini yıldızlardan bulur.</td><td class="an-bad-t">giriş olamaz</td></tr>' +
             '<tr class="rv i3"><td>Kuşlar <span class="an-w">da</span> yıldızlardan yararlanır.</td><td class="an-bad-t">giriş olamaz</td></tr>' +
             '<tr class="rv i4"><td>Bir kentin hafızası en çok eski çarşılarında yaşar.</td><td class="an-ok-t">giriş ✓</td></tr></table>' },
        { s: '“Bu yüzden” bir bağlayıcıdır. Bir şeyin sonucunu söylüyor, demek ki öncesinde bir neden anlatılmış.', v: 'Bu yüzden sözü bir bağlayıcıdır. Bir şeyin sonucunu söylüyor, demek ki öncesinde bir neden anlatılmış.', on: '.i1' },
        { s: '“Onlar” kimler? Bilmiyoruz. Gönderme sözcüğü taşıyan cümle de giriş olamaz.', on: '.i2' },
        { s: 'Buradaki “de” bağlacı da önceden başka bir şeyin anlatıldığını gösterir.', on: '.i3' },
        { s: 'Son cümle ise tek başına anlaşılıyor ve konuyu geniş bir yargıyla tanıtıyor. İşte giriş cümlesi bu.', on: '.i4', mk: '.i4 td' }
      ] },

    { t: 'Giriş cümlesine dokun',
      steps: [{ s: 'Dört cümleden yalnızca biri bir paragrafa giriş olabilir. Ona dokun.' }],
      ia: {
        tip: 'gorselsec',
        q: '<p>Hangi cümle bir paragrafın <b>giriş cümlesi</b> olabilir?</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 234" role="group" aria-label="Dört cümle"><g data-b="r1" aria-label="Bu nedenle her sonbahar yola çıkarlar."><rect x="4" y="6" width="332" height="44" rx="9" class="box"/><text x="14" y="32" font-size="14">Bu nedenle her sonbahar yola çıkarlar.</text></g><g data-b="r2" aria-label="Leylekler de bu yolculuğa katılır."><rect x="4" y="58" width="332" height="44" rx="9" class="box"/><text x="14" y="84" font-size="14">Leylekler de bu yolculuğa katılır.</text></g><g data-b="r3" aria-label="Göçmen kuşlar, her yıl binlerce kilometre yol aşar."><rect x="4" y="110" width="332" height="54" rx="9" class="box"/><text x="14" y="132" font-size="14">Göçmen kuşlar, her yıl binlerce</text><text x="14" y="152" font-size="14">kilometre yol aşar.</text></g><g data-b="r4" aria-label="Üstelik yönlerini bulmak için yıldızlardan yararlanırlar."><rect x="4" y="172" width="332" height="54" rx="9" class="box"/><text x="14" y="194" font-size="14">Üstelik yönlerini bulmak için</text><text x="14" y="214" font-size="14">yıldızlardan yararlanırlar.</text></g></svg>',
        dogru: ['r3'],
        hint: 'Kendinden önce bir cümle varmış izlenimi veren sözleri ara: bir bağlayıcı, bir “de” ya da kimi gösterdiği belli olmayan bir kişi eki.',
        hintV: 'Kendinden önce bir cümle varmış izlenimi veren sözleri ara: bir bağlayıcı, bir de bağlacı ya da kimi gösterdiği belli olmayan bir kişi eki.',
        whyV: 'Bu nedenle bağlayıcısı bir sonucu, de bağlacı önceden anlatılan başka kuşları, üstelik sözü de bir eklemeyi gösterir. Yalnızca göçmen kuşlarla ilgili cümle tek başına anlaşılır ve konuyu tanıtır.',
        why: '“Bu nedenle” bir sonucu, “de” önceden anlatılan başka kuşları, “üstelik” de bir eklemeyi gösterir. Yalnızca göçmen kuşlarla ilgili cümle tek başına anlaşılır ve konuyu tanıtır.'
      } },

    { t: 'Düşüncenin akışını bozan cümle',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Konu ilk şiir kitapları; II. cümle kitapların sayısına kayıyor, III. cümle I. cümleye bağlanıyor">' +
        '<rect x="70" y="6" width="200" height="30" rx="15" class="boxa rv a1"/><text x="170" y="26" font-size="13" text-anchor="middle" font-weight="700" class="rv a1">Konu: şairin İLK kitabı</text>' +
        '<rect x="24" y="52" width="190" height="34" rx="9" class="box rv a1"/><text x="34" y="74" font-size="12" class="rv a1">I. İlk kitaplar önemlidir.</text>' +
        '<rect x="24" y="102" width="190" height="34" rx="9" class="box rv a2"/><text x="34" y="124" font-size="12" class="rv a2">II. …şiir kitapları önemli…</text>' +
        '<path class="st2 dr a2" d="M214 119 H232"/>' +
        '<rect x="232" y="99" width="104" height="40" rx="9" class="box rv a2"/><text x="284" y="116" font-size="12" text-anchor="middle" font-weight="700" class="rv a2">kitap sayısı</text><text x="284" y="132" font-size="11" text-anchor="middle" class="mut rv a2">yön kaydı!</text>' +
        '<rect x="24" y="152" width="190" height="34" rx="9" class="box rv a3"/><text x="34" y="174" font-size="12" class="rv a3">III. Çünkü onlarda…</text>' +
        '<path class="st dr a3" d="M24 169 C4 140 4 98 24 69"/>' +
        '<path class="st2 dr a4" d="M30 108 L208 130 M30 130 L208 108"/>' +
        '<text x="284" y="166" font-size="12" text-anchor="middle" class="acc rv a4">II çıkınca</text><text x="284" y="182" font-size="12" text-anchor="middle" class="acc rv a4">I → III bağlanır</text></svg>',
      steps: [
        { s: 'Akışı bozan cümle sorusunda önce paragrafın konusunu, sonra konunun hangi yönünün anlatıldığını bul.', on: '.a1' },
        { s: 'Burada çok dikkat et, LGS sınavında en sık düşülen tuzak bu: Bozan cümle çoğu zaman aynı sözcükleri taşır.',
          h: '<div class="an-trap"><b>Aynı sözcükler, aynı yön değildir.</b> “Şairlerin ilk şiir kitapları çok önemlidir.” diye başlayan metinde bir cümle “şiir kitapları” ve “önemlidir” sözcüklerini taşıyıp kitapların <b>sayısına</b> kayıyordu.</div>', on: '.a2' },
        { s: 'O cümlede de “şiir kitapları” geçiyordu, ama konu ilk kitaptan kitapların sayısına kaymıştı.', on: '.a3' },
        { s: 'Kontrol yöntemi çok basit: Şüphelendiğin cümleyi çıkar ve öncesiyle sonrasını birlikte oku.',
          h: '<div class="an-rule"><b>Çıkar ve oku:</b> Önceki ve sonraki cümle birbirine pürüzsüz bağlanıyorsa akışı bozan cümleyi bulmuşsundur.</div>', on: '.a4' }
      ] },

    { t: 'Cümle ekleme ve sıralama',
      steps: [
        { s: 'Cümle ekleme sorularında anahtar, eklenecek cümledeki gönderme sözcüğüdür.',
          h: '<div class="an-ex"><span class="an-l">Eklenecek cümle: “<span class="an-w">Bu yolculuklar</span> onun eserlerine de yansıdı.”</span><span class="an-l rv c1">→ Önce yolculukların anıldığı cümleyi bul. Yeni cümle onun <b>hemen arkasına</b> gelir.</span><span class="an-l rv c2">→ Sonraki cümle de yeni cümleye bağlanmalı.</span></div>' },
        { s: '“Bu yolculuklar” diyorsa, metinde yolculuklardan önce söz edilmiş olmalı. Cümleyi o yerin hemen arkasına koyarsın.', on: '.c1' },
        { s: 'Ama iş bitmedi. Eklediğin cümleden sonra gelen cümle de ona bağlanmalı. Cümle iki yöne de bağlanmalıdır.', on: '.c2' },
        { s: 'Sıralama sorularında önce giriş cümlesini bul. Sonra her cümlenin başındaki halkayı, önceki cümlenin sonundaki kavrama bağla.',
          h: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="Halka zinciri: giriş, Onlar, yük, Bu ağırlık, Çünkü; oduncular cümlesi dışarıda kalır">' +
             '<rect x="6" y="4" width="210" height="30" rx="8" class="boxa"/><text x="16" y="24" font-size="12">Meydanda buluşmaya geldik.</text>' +
             '<path class="st dr z1" d="M30 34 V44"/><rect x="6" y="44" width="210" height="30" rx="8" class="box rv z1"/><text x="16" y="64" font-size="12" class="rv z1"><tspan class="acc" font-weight="700">Onlar</tspan> bizi bekliyordu.</text>' +
             '<path class="st dr z2" d="M30 74 V84"/><rect x="6" y="84" width="210" height="30" rx="8" class="box rv z2"/><text x="16" y="104" font-size="12" class="rv z2">Yük altı yedi kiloydu.</text>' +
             '<path class="st dr z2" d="M30 114 V124"/><rect x="6" y="124" width="210" height="30" rx="8" class="box rv z2"/><text x="16" y="144" font-size="12" class="rv z2"><tspan class="acc" font-weight="700">Bu ağırlık</tspan> bizi yordu.</text>' +
             '<path class="st dr z2" d="M30 154 V164"/><rect x="6" y="164" width="210" height="30" rx="8" class="box rv z2"/><text x="16" y="184" font-size="12" class="rv z2"><tspan class="acc" font-weight="700">Çünkü</tspan> yol dikti.</text>' +
             '<rect x="226" y="84" width="110" height="70" rx="8" class="box rv z3" stroke-dasharray="5 4"/><text x="281" y="106" font-size="12" text-anchor="middle" class="rv z3">Oduncular</text><text x="281" y="122" font-size="11" text-anchor="middle" class="rv z3">meşeleri kesiyor.</text><text x="281" y="142" font-size="11" text-anchor="middle" class="mut rv z3">dışarıda kalır</text>' +
             '<text x="170" y="210" font-size="11" text-anchor="middle" class="mut">Olay metinlerinde zaman sırasını izle.</text></svg>', on: '.z1,.z2' },
        { s: 'Bir de dışarıda kalan cümle sorusu var. Dışarıda kalan cümle her zaman konu dışı değildir; olayın henüz gelinmemiş bir aşamasını anlatıyor olabilir.', on: '.z3' }
      ] },

    { t: 'Cümleleri sırala',
      steps: [{ s: 'Cümleleri paragraftaki sırasına göre diz. İlk cümleden başlayarak dokun.' }],
      ia: {
        tip: 'sirala',
        q: '<p>Cümleleri anlamlı bir paragraf oluşturacak biçimde sırala.</p>',
        ust: 'ilk cümle',
        alt: 'son cümle',
        ogeler: ['Dedem, kırk yıl önce bahçeye bir çınar fidanı dikti.', 'Bu fidan, yıllar içinde koca bir ağaca dönüştü.', 'Şimdi o ağacın gölgesinde torunları oyun oynuyor.', 'Dedem de onları izlerken çocukluğunu hatırlıyor.'],
        hint: 'Önce tek başına anlaşılan giriş cümlesini bul. Sonra her cümlenin başındaki halkayı, önceki cümledeki kavrama bağla.',
        why: 'Giriş cümlesi fidanı tanıtır. “Bu fidan” ona, “o ağacın” fidanın dönüştüğü ağaca, “onları” da torunlara bağlanır. Zaman da kırk yıl önceden bugüne doğru akar.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>(I) Arılar, doğadaki dengenin en önemli bekçilerindendir. (II) Çiçekten çiçeğe dolaşırken bitkilerin tozlaşmasını sağlarlar. (III) Bal, eski çağlardan beri tatlandırıcı olarak kullanılan değerli bir besindir. (IV) Bu tozlaşma sayesinde pek çok meyve ve sebze ürün verir.</p><p>Bu metinde numaralanmış cümlelerden hangisi düşüncenin akışını <b>bozmaktadır</b>?</p>',
        c: ['I', 'II', 'III', 'IV'], a: 'C',
        hint: 'Konu arıların doğadaki görevi. Hangi cümle konunun başka bir yönüne kayıyor? Çıkar ve öncesiyle sonrasını birlikte oku.',
        why: 'III. cümle arılarla ilgili görünse de balın besin olarak kullanılmasına kayıyor. Çıkarınca II’deki tozlaşma ile IV’teki “Bu tozlaşma” pürüzsüz bağlanıyor.',
        whyV: 'Üçüncü cümle arılarla ilgili görünse de balın besin olarak kullanılmasına kayıyor. Çıkarınca ikinci cümledeki tozlaşma ile dördüncü cümledeki bu tozlaşma pürüzsüz bağlanıyor.' },
      steps: [{ s: 'Şimdi sıra sende. Çıkar ve oku yöntemini dene, sonra İşaretle’ye bas.' }] },

    { t: 'Paragrafı ikiye bölme',
      base: '<svg class="an-svg" viewBox="0 0 340 206" role="img" aria-label="Kutup ayıları üzerine beş cümle; konu IV. cümlede değişir, ikinci paragraf orada başlar">' +
        '<rect x="10" y="6" width="230" height="30" rx="8" class="boxa rv p1"/><text x="20" y="26" font-size="12" class="rv p1">I. Kutup ayısı buzda yaşar.</text>' +
        '<rect x="10" y="42" width="230" height="30" rx="8" class="boxa rv p1"/><text x="20" y="62" font-size="12" class="rv p1">II. Kalın kürkü onu ısıtır.</text>' +
        '<rect x="10" y="78" width="230" height="30" rx="8" class="boxa rv p1"/><text x="20" y="98" font-size="12" class="rv p1">III. Yağ tabakası da korur.</text>' +
        '<rect x="10" y="132" width="230" height="30" rx="8" class="box rv p2"/><text x="20" y="152" font-size="12" class="rv p2">IV. Ne var ki buzullar eriyor.</text>' +
        '<rect x="10" y="168" width="230" height="30" rx="8" class="box rv p2"/><text x="20" y="188" font-size="12" class="rv p2">V. Bu yüzden av alanı daralıyor.</text>' +
        '<path class="st2 dr p3" d="M4 120 H332"/>' +
        '<text x="290" y="56" font-size="12" text-anchor="middle" class="acc rv p1">1. paragraf</text><text x="290" y="72" font-size="11" text-anchor="middle" class="mut rv p1">soğuğa uyum</text>' +
        '<text x="290" y="160" font-size="12" text-anchor="middle" class="acc rv p2">2. paragraf</text><text x="290" y="176" font-size="11" text-anchor="middle" class="mut rv p2">tehdit</text>' +
        '<text x="290" y="114" font-size="11" text-anchor="middle" class="acc rv p3">konu değişti</text></svg>',
      steps: [
        { s: 'Bir metni ikiye bölme sorusu da gelebilir: İkinci paragraf hangi cümleyle başlar?', on: '.p1' },
        { s: 'Konunun ya da bakış açısının değiştiği yeri ara. Buradaki ilk üç cümle kutup ayısının soğuğa uyumunu, son iki cümle ise onu bekleyen tehlikeyi anlatıyor.', on: '.p2' },
        { s: 'Yeni paragrafı başlatan cümle, yeni bir giriş cümlesi gibi durur. “Ne var ki, öte yandan” gibi yön değiştiren sözler de güçlü bir ipucudur.', on: '.p3' },
        { s: 'Dikkat: “Bu, onlar, çünkü” ile başlayan bir cümle yeni paragrafı başlatamaz, çünkü kendinden önceki cümleye bağlıdır.',
          h: '<div class="an-trap">“<span class="an-w">Bu yüzden</span>…”, “<span class="an-w">Çünkü</span>…” → öncesine muhtaç: ikinci paragrafın <b>ilk cümlesi olamaz</b>.</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>(I) Kapadokya, peri bacalarıyla dünyanın en ilginç doğal alanlarından biridir. (II) Bu kayalar, milyonlarca yıl önce püsküren yanardağların küllerinden oluşmuştur. (III) Rüzgâr ve yağmur, yumuşak kayaları aşındırarak onlara bugünkü şeklini vermiştir. (IV) Bölgeye her yıl gelen milyonlarca ziyaretçi, bu narin yapıyı tehdit etmeye başlamıştır. (V) Kayalara tırmananlar ya da üzerlerine yazı kazıyanlar aşınmayı hızlandırmaktadır.</p><p>Bu metin iki paragrafa ayrılmak istenirse ikinci paragraf hangi cümleyle başlar?</p>',
        c: ['II', 'III', 'IV', 'V'], a: 'C',
        hint: 'Metnin ilk bölümü neyi anlatıyor? Konu hangi cümlede doğadan insana geçiyor? “Bu kayalar” diye başlayan cümle yeni paragrafı başlatabilir mi?',
        why: 'I, II ve III peri bacalarının oluşumunu anlatır. IV. cümlede konu ziyaretçilerin verdiği zarara geçer; V de onu sürdürür. “Aşınma” sözcüğü V’te de geçer ama V, IV’e bağlıdır.',
        whyV: 'Birinci, ikinci ve üçüncü cümleler peri bacalarının oluşumunu anlatır. Dördüncü cümlede konu ziyaretçilerin verdiği zarara geçer; beşinci cümle de onu sürdürür. Aşınma sözcüğü beşinci cümlede de geçer ama o cümle dördüncüye bağlıdır.' },
      steps: [{ s: 'Konunun değiştiği yeri bul ve İşaretle’ye bas.' }] },

    { t: 'Diyalog ve boşluk doldurma',
      steps: [
        { s: 'Diyalog ya da boşluk sorularında her boşluğu sırayla doldur. Boşluktan önceki ve sonraki cümleyi birlikte oku.',
          h: '<div class="an-ex"><span class="an-l">Gözler fal taşı gibi açıldı, hep bir ağızdan sordular:</span><span class="an-l rv y1">— <span class="an-w">- - - -</span> <span class="an-ek">→ bir soru gelmeli</span></span><span class="an-l rv y1">— Bilmem, dedim. Dilimin ucuna geliverdi.</span></div>' },
        { s: 'Boşluktan hemen sonra “Bilmem.” cevabı geliyorsa boşluğa bir soru gelir. Sonraki cümle, önceki boşluğun ipucudur.', on: '.y1', mk: '.an-w' },
        { s: 'Getirilemeyen cümle, metindeki bir bilgiyle çelişen cümledir. Saati bilmediğini söyleyen biri için “Aslında saati biliyordu.” denemez.',
          h: '<div class="an-trap">“Bilmem… dilimin ucuna geliverdi.” ↔ “<span class="an-bad-t">Aslında saati biliyordu.</span>” → <b>çelişki</b>: hiçbir boşluğa girmez.</div>' }
      ] },

    { t: 'Mantıksal tutarlılık',
      steps: [
        { s: 'Bir metindeki bilgiler ve olaylar birbiriyle çelişmemelidir. Buna mantıksal tutarlılık diyoruz.',
          h: '<div class="an-rule"><b>Mantıksal tutarlılık:</b> Metnin başında verilen bir kısıt sonradan unutulursa anlatım <b>kusurlu</b> olur.</div>' },
        { s: 'Metnin başında bir kısıt verilir. Mesela ışık arkadan vuruyor, elektrik kesik ya da kişi iyi göremiyor.',
          h: '<div class="an-ex"><span class="an-l">“Arkasından vuran ışık, yüz hatlarını seçmemi engelliyordu.”</span>' +
             '<span class="an-l rv t1"><span class="an-ok-t">Sesindeki titremeden heyecanlandığını anladım.</span> ✓ tutarlı</span>' +
             '<span class="an-l rv t2"><span class="an-ok-t">Ayağını sallamasından sabırsızlandığını sezdim.</span> ✓ tutarlı</span>' +
             '<span class="an-l rv t3"><span class="an-bad-t">Gözlerinden geçen sevinci hemen fark ettim.</span> ✗ kısıtı çiğniyor</span></div>' },
        { s: 'Yüzü göremiyorsa bile sesinden bir duygu çıkarabilir. Bu tutarlı.', on: '.t1' },
        { s: 'Ayak sallaması da görülebilecek bir hareket. Bu da tutarlı.', on: '.t2' },
        { s: 'Ama gözlerindeki sevinci göremez! Yüz hatlarını seçemiyordu, unuttun mu? İşte kısıtı çiğneyen cümle.', on: '.t3' },
        { s: 'Yöntem: Önce kısıtı bul, sonra o kısıtı çiğneyen şıkkı ara.',
          h: '<div class="an-rule"><b>1.</b> Metindeki kısıtı bul. <b>2.</b> Kısıtı çiğneyen şıkkı ara.</div>' }
      ] },

    { t: 'Kısıtı çiğneyen cümleler',
      steps: [{ s: 'Metnin başındaki kısıtı aklında tut. Dört devam cümlesinin tutarlılığı koruyup korumadığına karar ver.' }],
      ia: {
        tip: 'dogruyanlis',
        q: '<p>“Gözlerim bağlıydı; arkadaşlarım beni bilmediğim bir yere götürüyordu.”<br>Metin bu cümleyle sürdürülürse <b>tutarlılık korunur</b> mu? Korunuyorsa Doğru, bozuluyorsa Yanlış seç.</p>',
        ifadeler: [{ m: 'Ayaklarımın altında kuru yaprakların hışırtısını duydum.', d: true, a: 'Gözü bağlı biri sesleri duyabilir.' }, { m: 'Yolun iki yanındaki renk renk çiçekler dikkatimi çekti.', d: false, a: 'Gözleri bağlıyken çiçekleri göremez.' }, { m: 'Burnuma taze ekmek kokusu geldi.', d: true, a: 'Koku almak görmeye bağlı değil.' }, { m: 'Arkadaşımın yüzündeki gizli gülümsemeyi fark ettim.', d: false, a: 'Bir yüz ifadesini görmesi gerekir; kısıt çiğneniyor.' }],
        hint: 'Önce kısıtı bul: Gözleri bağlı biri hangi duyularını kullanabilir, hangisini kullanamaz?',
        why: 'Gözleri bağlı biri duyabilir, koku alabilir; ama çiçekleri ya da bir gülümsemeyi göremez. Görmeye dayanan cümleler kısıtı çiğner.'
      } },

    { t: 'Anlatım biçimleri',
      base: '<div class="an-rule rv b0"><b>Önce sor:</b> Yazar ne yapıyor? Bilgi mi veriyor, tartışıyor mu, olay mı anlatıyor, resim mi çiziyor?</div>' +
        '<div class="an-grid" style="grid-template-columns:repeat(2,1fr)"><div class="rv b1"><b>Açıklayıcı</b>bilgi verir, öğretir<br><small>Uyku, hücrelerin onarıldığı bir dinlenme sürecidir.</small></div>' +
        '<div class="rv b2"><b>Tartışmacı</b>karşı görüşü çürütür<br><small>Bazıları ödevi kaldırmak istiyor. Oysa…</small></div>' +
        '<div class="rv b3"><b>Öyküleyici</b>olay, kişi, zaman<br><small>Bir akşam donmuş ellerle eve döndüm.</small></div>' +
        '<div class="rv b4"><b>Betimleyici</b>sözcüklerle resim çizer<br><small>Kırmızı kiremitli çatılarda güneş parlıyordu.</small></div></div>',
      steps: [
        { s: 'Gelelim anlatım biçimlerine. Dört tane var.', on: '.b0' },
        { s: 'Açıklayıcı anlatımda amaç bilgi vermek, bir şeyi öğretmektir.', on: '.b1' },
        { s: 'Tartışmacı anlatımda bir görüş savunulur ve karşı görüş çürütülür. “Oysa, ama” gibi sözler sık geçer.', on: '.b2' },
        { s: 'Öyküleyici anlatımda bir olay vardır. Olayı yaşayan kişiler, bir zaman ve bir yer olur.', on: '.b3' },
        { s: 'Betimleyici anlatımda da sözcüklerle resim çizilir. Renkler, sesler, kokular okurun gözünde canlanır.', on: '.b4' }
      ] },

    { t: 'Tuzak: anlatım biçimini değiştirmek',
      steps: [
        { s: 'Son yıllarda şöyle sorular geliyor: Metin hangi cümleyle devam ettirilirse öyküleyici olur? Ya da biçim değişmez?',
          h: '<div class="an-tip">Soru kökleri: “…hangisiyle devam ettirilirse <b>öyküleyici</b> bir metne dönüşür?” · “…hangisiyle tamamlanırsa anlatım biçimi <b>değişmez</b>?”</div>' },
        { s: 'Öyküleyici olması için şıkta bir olay akışı olmalı. Mesela “Yine bir gün” diye başlayan ve bir kişinin bir şey yaptığı cümle.',
          h: '<div class="an-ex"><span class="an-l"><span class="an-ok-t">Yine bir gün babam bana yeni bir tekerleme öğretti.</span> → olay + kişi ✓</span><span class="an-l"><span class="an-bad-t">Tekerlemeler çocukların dil gelişimini destekler.</span> → yorum</span></div>' },
        { s: 'Açıklayıcı bir metinde ise biçimi bozanlar şunlardır: soru cümlesi, okura “siz” diye seslenmek ve öğüt vermek.',
          h: '<div class="an-trap">Açıklayıcı metni bozanlar: soru cümlesiyle bitmek, “siz” diye seslenmek, “-malısınız” diye öğüt vermek. Doğru şık <b>aynı nesnel, bilgi veren tonu</b> sürdürür.</div>' },
        { s: 'Kısacası metnin biçimini belirle, aynı tonu sürdüren şıkkı seç.', mk: '.an-trap b' }
      ] },

    { t: 'Anlatım biçimini tanı',
      steps: [{ s: 'Sekiz cümleyi anlatım biçimine göre kutulara yerleştir. Önce cümleye, sonra kutusuna dokun.' }],
      ia: {
        tip: 'grup',
        q: '<p>Her cümlede hangi anlatım biçimi ağır basıyor?</p>',
        gruplar: ['Açıklayıcı', 'Tartışmacı', 'Öyküleyici', 'Betimleyici'],
        ogeler: [{ m: 'Arılar, bir kilo bal için milyonlarca çiçeği dolaşır.', g: 0 }, { m: 'Bazıları oyunu zaman kaybı sanar; oysa oyun çocuğun okuludur.', g: 1 }, { m: 'Sabah erkenden kalktım, çantamı alıp yola koyuldum.', g: 2 }, { m: 'Gri bulutların altında deniz, kurşun rengi bir ayna gibiydi.', g: 3 }, { m: 'Depremler, yer kabuğundaki kırılmalarla oluşur.', g: 0 }, { m: 'Kimileri kitabın öldüğünü söylüyor; ama kitap satışları artıyor.', g: 1 }, { m: 'O gün dedem bana ilk kez balık tutmayı öğretti.', g: 2 }, { m: 'Mutfaktan yayılan tarçın kokusu, odayı sıcacık bir havayla doldurdu.', g: 3 }],
        hint: 'Bilgi mi veriyor, bir görüşü mü savunuyor, bir olay mı anlatıyor, yoksa sözcüklerle resim mi çiziyor? “Oysa, ama” karşı görüşü işaret eder.',
        why: 'Arılar ve deprem bilgi verir: açıklayıcı. Oyun ve kitap cümleleri karşı görüşü çürütür: tartışmacı. Yola koyulmak ve balık tutmayı öğrenmek birer olaydır: öyküleyici. Kurşun rengi deniz ve tarçın kokusu duyulara seslenir: betimleyici.'
      } },

    { t: 'Düşünceyi geliştirme yolları',
      base: '<table class="an-tbl"><tr class="rv d0"><th>Yol</th><th>Örnek</th></tr>' +
        '<tr class="rv d1"><td><b>Tanımlama</b></td><td>Mozaik, renkli taş parçalarıyla yapılan bir süsleme sanatıdır.</td></tr>' +
        '<tr class="rv d2"><td><b>Örneklendirme</b></td><td>Zeugma’daki Çingene Kızı, bu sanatın en bilinen örneklerindendir.</td></tr>' +
        '<tr class="rv d3"><td><b>Karşılaştırma</b></td><td>Basılı kitap, ekranın aksine gözü yormaz.</td></tr>' +
        '<tr class="rv d4"><td><b>Benzetme</b></td><td>Geçmişini bilmeyen toplum, kökleri kesilmiş bir çınar gibidir.</td></tr>' +
        '<tr class="rv d5"><td><b>Tanık gösterme</b></td><td>Yahya Kemal’in “Kökü mazide olan âtiyim.” dizesi de bunu anlatır.</td></tr>' +
        '<tr class="rv d6"><td><b>Sayısal veri</b></td><td>Gıda bitkilerinin dörtte üçü tozlaşmaya muhtaçtır.</td></tr></table>',
      steps: [
        { s: 'Yazar düşüncesini okura kabul ettirmek için bazı yollar kullanır. Tek tek görelim.', on: '.d0' },
        { s: 'Tanımlama, bir kavramın ne olduğunu söyler. Genelde “-dır” ekiyle ya da “denir” sözüyle biter.', on: '.d1' },
        { s: 'Örneklendirme, genel bir yargıyı somut bir örnekle açıklar.', on: '.d2' },
        { s: 'Karşılaştırma, iki şeyin benzer ya da farklı yönlerini ortaya koyar.', on: '.d3' },
        { s: 'Benzetme, bir varlığı ortak bir özellik bakımından başka bir varlığa benzetir. Genelde “gibi” geçer.', on: '.d4' },
        { s: 'Tanık gösterme, adı belli birinin sözüne başvurmaktır. Sayısal veri ise oran, istatistik gibi bilgiler verir.', on: '.d5,.d6' }
      ] },

    { t: '“Gibi” her zaman benzetme mi?',
      base: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="Gibi sözcüğünün üç kullanımı: benzetme, örnek bildirme, sanma">' +
        '<rect x="105" y="4" width="130" height="32" rx="16" class="boxa rv k0"/><text x="170" y="25" font-size="14" text-anchor="middle" font-weight="700" class="rv k0">“gibi” gördün mü?</text>' +
        '<path class="st dr k1" d="M150 36 L58 66"/><path class="st dr k2" d="M170 36 V66"/><path class="st dr k3" d="M190 36 L282 66"/>' +
        '<rect x="4" y="66" width="106" height="140" rx="10" class="box rv k1"/><text x="57" y="86" font-size="12" text-anchor="middle" font-weight="700" class="acc rv k1">BENZETME</text>' +
        '<text x="12" y="108" font-size="11" class="rv k1">Söğütler, genç</text><text x="12" y="124" font-size="11" class="rv k1">kızlar gibi</text><text x="12" y="140" font-size="11" class="rv k1">eğilmişti.</text><text x="12" y="166" font-size="11" class="mut rv k1">iki farklı tür,</text><text x="12" y="182" font-size="11" class="mut rv k1">ortak özellik</text>' +
        '<rect x="117" y="66" width="106" height="140" rx="10" class="box rv k2"/><text x="170" y="86" font-size="12" text-anchor="middle" font-weight="700" class="acc rv k2">ÖRNEK</text>' +
        '<text x="125" y="108" font-size="11" class="rv k2">Arı, kelebek</text><text x="125" y="124" font-size="11" class="rv k2">gibi canlılar</text><text x="125" y="140" font-size="11" class="rv k2">tozlaşma sağlar.</text><text x="125" y="166" font-size="11" class="mut rv k2">“örneğin”</text><text x="125" y="182" font-size="11" class="mut rv k2">benzetme yok</text>' +
        '<rect x="230" y="66" width="106" height="140" rx="10" class="box rv k3"/><text x="283" y="86" font-size="12" text-anchor="middle" font-weight="700" class="acc rv k3">SANMA</text>' +
        '<text x="238" y="108" font-size="11" class="rv k3">Önemsiz bir</text><text x="238" y="124" font-size="11" class="rv k3">alışkanlık gibi</text><text x="238" y="140" font-size="11" class="rv k3">gelir.</text><text x="238" y="166" font-size="11" class="mut rv k3">gibi gelmek,</text><text x="238" y="182" font-size="11" class="mut rv k3">benzetme yok</text></svg>',
      steps: [
        { s: 'Düşünceyi geliştirme yollarında “gibi” sözcüğü kafa karıştırabilir. Üç farklı görevi var.', on: '.k0' },
        { s: 'İki farklı türden varlık ortak bir özellik bakımından yan yana geliyorsa benzetmedir: Söğütler, genç kızlar gibi eğilmişti.', on: '.k1' },
        { s: '“Örneğin” anlamındaysa benzetme yoktur: Arı, kelebek gibi canlılar tozlaşmayı sağlar. Bu örneklendirmedir.', on: '.k2' },
        { s: '“Gibi gelmek, gibi görünmek” ise sanma bildirir: Önemsiz bir alışkanlık gibi gelir. Burada da benzetme yok.', on: '.k3' },
        { s: 'Bir de “Yunus Emre’nin dediği gibi” kalıbı var. Söz adı belli birine dayanıyorsa bu tanık göstermedir. Atasözü ise tanık sayılmaz.',
          h: '<div class="an-trap">“<span class="an-w">Yunus Emre’nin dediği gibi</span>…” → <b>tanık gösterme</b> · “Sabırla koruk helva olur.” → <b>özlü söz</b>, adı belli birine dayanmadığı için tanık değil</div>' }
      ] },

    { t: 'Gizli karşılaştırma ve sahte tanım',
      steps: [
        { s: 'Burada iki tuzak var. Birincisi: Karşılaştırmada her zaman “daha” ya da “göre” geçmez!',
          h: '<div class="an-trap"><b>Örtük karşılaştırma:</b> “Müzik, <span class="an-w">diğer sanatlardan farklı olarak</span>…” · “İçim buz gibi olsa da orası sıcak geldi.” → “daha, göre” yok ama <b>karşılaştırma var</b></div>' },
        { s: '“Diğer sanatlardan farklı olarak” diyorsa iki şeyi karşılaştırıyor demektir. “Daha” sözcüğünü aramakla kalma, anlama bak.', mk: '.an-w' },
        { s: 'İkinci tuzak: Niteleme ve benzetme tanım değildir. “Kara bir bulut, susuz toprak” gibi sözlerle dolu bir metin betimleyicidir, ama tanım yapmaz.',
          h: '<div class="an-trap">Tanım = bir kavramın <b>ne olduğunu</b> açıklamak. Sıfatlarla süslemek ya da “gibi” ile benzetmek <b>tanım değildir</b>.</div>' },
        { s: 'Eksik yolu bulma sorularında da önce metinde zaten olan yolları işaretle. Eksik olan yol cevaptır.',
          h: '<table class="an-tbl"><tr class="rv x1"><td>“kuyumcu titizliğiyle”</td><td>benzetme ✓</td></tr><tr class="rv x1"><td>“…den farklı olarak”</td><td>karşılaştırma ✓</td></tr><tr class="rv x1"><td>“örneğin…”</td><td>örneklendirme ✓</td></tr><tr class="rv x2"><td><b>boşluk</b></td><td class="an-ok-t">tanımlama ← eksik olan</td></tr></table>', on: '.x1,.x2', mk: '.x2 td' }
      ] },

    { t: 'Düşünceyi geliştirme yolunu bul',
      steps: [{ s: 'Her cümleyi kullandığı düşünceyi geliştirme yoluyla eşleştir.' }],
      ia: {
        tip: 'eslestir',
        q: '<p>Her cümleyi düşünceyi geliştirme yoluyla eşleştir.</p>',
        solBaslik: 'Cümle',
        sagBaslik: 'Yol',
        sol: ['Empati, kendini başkasının yerine koyabilmektir.', 'Kitap, insanı uzak diyarlara taşıyan bir gemi gibidir.', 'Köy hayatı, şehrin aksine sakin ve yavaştır.', 'Yunus Emre’nin dediği gibi, sevelim, sevilelim.', 'Araştırmaya göre gençlerin yüzde altmışı her gün kitap okuyor.', 'Mesela Mimar Sinan, ardında yüzlerce eser bıraktı.'],
        sag: ['Tanımlama', 'Benzetme', 'Karşılaştırma', 'Tanık gösterme', 'Sayısal veri', 'Örneklendirme'],
        hint: '“Gibi” her zaman benzetme değildir: adı belli birinin sözüne başvuruluyorsa tanıktır. “Aksine, farklı olarak” ise “daha” olmadan karşılaştırma kurar.',
        why: 'Empati cümlesi kavramın ne olduğunu söylüyor: tanım. Gemi, “gibi” ile kurulan bir benzetme. “Şehrin aksine” sözü karşılaştırma yapıyor. Yunus Emre’nin sözü tanık, yüzde altmış sayısal veri, Mimar Sinan da genel bir yargıya örnek.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdakilerin hangisinde <b>karşılaştırmaya</b> başvurulmuştur?</p>',
        c: ['Mozaik, renkli taş ya da cam parçalarıyla yapılan bir süsleme sanatıdır.', 'Basılı kitap, ekranın aksine gözü yormaz.', 'Geçmişini bilmeyen toplum, kökleri kesilmiş bir çınar gibidir.', 'Gıda bitkilerinin dörtte üçü tozlaşmaya muhtaçtır.'], a: 'B',
        hint: 'Karşılaştırmada iki şey yan yana konur, ama “daha” ya da “göre” geçmeyebilir. Hangi cümle iki şeyin farkını ortaya koyuyor?',
        why: 'B’de basılı kitap ile ekran, gözü yorma bakımından karşılaştırılıyor; “daha” olmasa da karşılaştırma vardır. A tanımlama, C benzetme, D sayısal veri örneğidir.' },
      steps: [{ s: 'Gizli karşılaştırmayı hatırla ve seç.' }] },

    { t: 'Anlatım özellikleri: sözcük var, yapı yok',
      steps: [
        { s: 'Anlatım özellikleri en çok soru gelen alt başlık. Soru genelde “hangisi söylenemez” diye gelir.',
          h: '<table class="an-tbl"><tr><td><b>Nesnel / öznel</b></td><td>kanıtlanabilir / kişiden kişiye değişir</td></tr>' +
             '<tr class="o2"><td><b>Seslenme</b></td><td>Ey oğul, değerli arkadaşlar, siz… <small>(“biz” seslenme değildir)</small></td></tr>' +
             '<tr class="o3"><td><b>Gözlem / hayal</b></td><td>görüleni aktarma / gerçekte olmayan ögeler</td></tr>' +
             '<tr><td><b>Saptama / öğüt</b></td><td>bir durumu tespit etme / ne yapılması gerektiğini söyleme</td></tr></table>' },
        { s: 'Seslenme, okura ya da birine doğrudan hitap etmektir. “Biz, çoğumuz” demek seslenme sayılmaz.', mk: '.o2 td' },
        { s: 'Burada çok önemli bir tuzak var: Bir sözcüğün metinde geçmesi, o yapının metinde olduğunu göstermez.',
          h: '<div class="an-trap"><b>Sözcük var ≠ yapı var:</b> “Ey oğul, sorular en önemli yol göstericindir.” → “soru” sözcüğü var ama <b>soru cümlesi yok</b>.</div>' },
        { s: 'Bir de hayalî unsur tuzağı. Gerçekte yaşanmış bir anı, ne kadar duygulu anlatılırsa anlatılsın hayalî değildir.', mk: '.o3 td',
          h: '<div class="an-trap"><b>Yaşanmış anı ≠ hayal:</b> Nöbet tutma anısında olay, gözlem, saptama var; “hayalî unsur” <b>yok</b>.</div>' },
        { s: 'Ve şunu da unutma: Bir metinde niteleyici sözcükler olması onu betimleyici yapmaz. “Sessizce” sözcüğü de ses betimlemesi değildir.',
          h: '<div class="an-trap"><span class="an-w">büyük</span> şair, <span class="an-w">genç</span> nesiller → niteleyici var, ama betimleme <b>olmayabilir</b> · <span class="an-w">sessizce</span> → ses betimlemesi <b>değil</b></div>' }
      ] },

    { t: 'Metinde olmayanları ele',
      steps: [{ s: 'Metinde bulunmayan anlatım özelliklerini bul ve ele. Sözcüğün geçmesine değil, yapının varlığına bak.' }],
      ia: {
        tip: 'eleme',
        q: '<p>“Ey genç dostum, sorular bilginin anahtarıdır. Ben de çocukken her şeyi merak eder, durmadan sorardım.”<br>Bu metinde <b>bulunmayan</b> özellikleri ele.</p>',
        ogeler: ['Seslenme', 'Soru cümlesi', 'Birinci kişili anlatım', 'Sayısal veri', 'Kişisel yaşantı', 'Tanık gösterme'],
        ele: [1, 3, 5],
        hint: 'Metinde soru işaretiyle biten bir cümle var mı? Bir sayı ya da adı belli birinin sözü geçiyor mu?',
        whyV: 'Ey genç dostum sözü seslenme, ben sözü birinci kişili anlatım, çocukluk anısı da kişisel yaşantıdır. Soru sözcüğü geçse de soru cümlesi yok; sayı ve adı belli birinin sözü de yok.',
        why: '“Ey genç dostum” seslenme, “Ben” birinci kişili anlatım, çocukluk anısı da kişisel yaşantıdır. “Soru” sözcüğü geçse de soru cümlesi yok; sayı ve adı belli birinin sözü de yok.'
      } },

    { t: 'Anlatımın nitelikleri',
      steps: [
        { s: 'İyi bir anlatımın nitelikleri de sorulabilir. Kısaca bakalım.',
          h: '<div class="an-grid"><div class="n1"><b>Açıklık</b>tek anlama gelir</div><div class="n2"><b>Duruluk</b>gereksiz sözcük yok</div><div class="n3"><b>Yalınlık</b>süs yok, günlük dil</div><div class="n4"><b>Özlülük</b>az sözle çok şey</div><div><b>Akıcılık</b>takılmadan okunur</div><div><b>Özgünlük</b>yazara özgü</div></div>' },
        { s: 'Açıklık, cümlenin tek bir biçimde anlaşılmasıdır. Özlülük ise az sözle çok şey anlatmaktır; atasözleri gibi.', mk: '.n1,.n4' },
        { s: 'En çok karıştırılan ikili yalınlık ve duruluk. Yalınlık süs yok demek, duruluk ise fazlalık yok demek.',
          h: '<div class="an-trap">“Aldığı ayakkabıyı <span class="an-w">geri iade</span> etti.” → hiç söz sanatı yok, yani <b>yalın</b>; ama “iade” zaten geri vermek demek, yani <b>duru değil</b>.</div>' },
        { s: 'Gördün mü? Bir cümle yalın olup yine de duru olmayabilir.',
          h: '<table class="an-tbl"><tr><td>Söz sanatı var mı?</td><td>yok → <span class="an-ok-t">yalın ✓</span></td></tr><tr><td>Gereksiz sözcük var mı?</td><td>“geri” → <span class="an-bad-t">duru</span> ✗</td></tr></table>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>“Oda zifiri karanlıktı; elektrikler saatlerdir kesikti.”</p><p>Bu cümleyle başlayan bir metin aşağıdakilerin hangisiyle sürdürülürse <b>mantıksal tutarlılık bozulur</b>?</p>',
        c: ['Kardeşimin titreyen sesinden korktuğunu anladım.', 'Elimle duvarı yoklayarak kapıyı buldum.', 'Annemin yüzündeki gülümsemeyi görünce rahatladım.', 'Mutfaktan gelen çay kokusu içimi ısıttı.'], a: 'C',
        hint: 'Önce kısıtı bul: Karanlık bir odada hangi duyu çalışmaz?',
        why: 'Zifiri karanlıkta yüzdeki gülümseme görülemez; C kısıtı çiğniyor. Ses duymak, elle yoklamak ve koku almak karanlıkta da mümkündür, bunlar tutarlıdır.' },
      steps: [{ s: 'Kısıtı bul ve onu çiğneyen şıkkı ara.' }] },

    { t: 'Çözüm haritası',
      steps: [
        { s: 'Son olarak, soru köküne göre ilk ne yapacağını bir haritaya dökelim.',
          h: '<div class="an-ex"><span class="an-l rv h1"><b>“…söylenemez”:</b> Şıkları metinde ara, bulduklarına ✓ koy. ✓ almayan tek şık cevap.</span>' +
             '<span class="an-l rv h2"><b>Düşünceyi geliştirme yolları:</b> Her cümlenin yanına yolunu yaz.</span>' +
             '<span class="an-l rv h3"><b>“…biçimi değişmez”:</b> Aynı tonu sürdüren şıkkı seç.</span>' +
             '<span class="an-l rv h4"><b>Akış ve ekleme:</b> Gönderme sözcüğünü bul, çıkar ve oku.</span></div>' },
        { s: '“Söylenemez” sorularında şıkları metinde ara. Kelimenin geçmesine değil, yapının bulunmasına bak.', on: '.h1' },
        { s: 'Düşünceyi geliştirme yollarında her cümlenin yanına kullandığı yolu yaz. İkili şıklarda iki yolun ikisi de bulunmalı.', on: '.h2' },
        { s: 'Anlatım biçimi sorularında aynı tonu sürdüren şıkkı seç. Akış ve ekleme sorularında da gönderme sözcüğünü takip et.', on: '.h3,.h4' },
        { s: 'Çok güzel çalıştın! Artık paragrafın iskeletini görebiliyorsun. Hadi sorulara!', mk: '.h1,.h2,.h3,.h4' }
      ] }
  ]
};
