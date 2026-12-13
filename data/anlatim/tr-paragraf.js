/* Adım Adım Anlatım · Türkçe · Paragrafta Anlam (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-paragraf'] = {
  title: 'Paragrafta Anlam',
  desc: 'Konu, ana düşünce, yardımcı düşünce; dört adımlı çözüm yöntemi, olumsuz köklü sorular, başlık, öncüller, örnekle eşleştirme, duygu, yazarın amacı ve iki metni karşılaştırma soruları ile LGS’nin en sık çeldiricileri.',
  ozet: [
    'Konu, metinde üzerinde durulan şeydir; ana düşünce, metnin bütününü kapsayan yargıdır; yardımcı düşünceler metinde yazan ya da yazandan doğrudan çıkan yargılardır.',
    'Dört adım: kökü oku (olumlu mu, olumsuz mu), metni ne arayacağını bilerek oku, her şıkkı metindeki bir cümleyle eşleştir, kalan iki şıktan bütünü kapsayanı seç.',
    'Ana düşünce çoğunlukla “ama, fakat, oysa, -medikçe” sözlerinden sonra ya da son cümlededir. Metinde geçen her doğru bilgi ana düşünce değildir; öyküde olayın değil dersin peşine düş.',
    'Olumsuz köklü sorularda karşılığı olmayan ya da metne ters düşen şık cevaptır. Sözcük benzerliği anlam benzerliği değildir; “daha, en, tamamen, her zaman” derece kaymasıdır.',
    'Öncüllü sorularda her öncülü ayrı denetle; metinde olmayan sıra ya da neden-sonuç kuran öncüle ulaşılamaz.',
    'Örnekle eşleştirmede şartları madde madde çıkar; çeldiriciler şartların biri eksik olanlardır. İşi yapan ile yaptıranı ayır.',
    'Duygu çoğunlukla davranışla verilir. Duyguyu bulunca “Bunu kim yaşıyor?” diye sor; umut ile kaygıyı karıştırma.',
    'Başlık konuyu ve ana düşünceyi birlikte yansıtır; ne çok geniş ne çok dar olur. İki metin sorusunda ortak özellik, iki metinde de dayanağı olan şıktır.',
    'Altın kural: Cevap metindedir. Kendi bilgin ve gerçek hayattaki doğrular cevap olamaz.'
  ],
  scenes: [
    { t: 'Paragrafın yapı taşları',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Paragraf; konu, ana düşünce ve yardımcı düşüncelerden oluşur">' +
        '<rect x="100" y="6" width="140" height="38" rx="10" class="boxa rv p1"/><text x="170" y="31" font-size="16" text-anchor="middle" font-weight="700" class="rv p1">PARAGRAF</text>' +
        '<path class="st dr p2" d="M170 44 V60 H58 V76"/><path class="st dr p2" d="M170 60 V76"/><path class="st dr p2" d="M170 60 H282 V76"/>' +
        '<rect x="4" y="76" width="108" height="56" rx="9" class="box rv p3"/><text x="58" y="100" font-size="14" text-anchor="middle" font-weight="700" class="rv p3">Konu</text><text x="58" y="119" font-size="10" text-anchor="middle" class="mut rv p3">neyden söz?</text>' +
        '<rect x="116" y="76" width="108" height="56" rx="9" class="box rv p4"/><text x="170" y="100" font-size="14" text-anchor="middle" font-weight="700" class="rv p4">Ana düşünce</text><text x="170" y="119" font-size="10" text-anchor="middle" class="mut rv p4">bütünü kapsar</text>' +
        '<rect x="228" y="76" width="108" height="56" rx="9" class="box rv p5"/><text x="282" y="100" font-size="14" text-anchor="middle" font-weight="700" class="rv p5">Yardımcı</text><text x="282" y="119" font-size="10" text-anchor="middle" class="mut rv p5">her bir yargı</text>' +
        '<text x="170" y="162" font-size="13" text-anchor="middle" class="acc rv p6">Başlık = konu + ana düşünce</text>' +
        '<text x="170" y="186" font-size="12" text-anchor="middle" class="mut rv p6">ne çok geniş, ne çok dar</text></svg>',
      steps: [
        { s: 'Merhaba! Türkçede en çok soru bu konudan gelir. O yüzden temelden, sağlam bir şekilde başlayalım.', on: '.p1' },
        { s: 'Paragraf, tek bir konu etrafında birleşen ve tek bir ana düşünceyi anlatan cümlelerdir. Soruların neredeyse hepsi üç kavrama dayanır.', on: '.p2' },
        { s: 'Konu, metinde üzerinde durulan şeydir. Genelde bir isim tamlamasıyla söylenir.', on: '.p3' },
        { s: 'Ana düşünce, metnin bütününü kapsayan yargıdır. Çoğu zaman ilk ya da son cümlede saklanır.', on: '.p4' },
        { s: 'Yardımcı düşünceler ise metinde yazan ya da yazandan doğrudan çıkan her yargıdır.', on: '.p5' },
        { s: 'Başlık da konuyu ve ana düşünceyi birlikte yansıtan ifadedir. Ne çok geniş olmalı, ne çok dar.', on: '.p6' }
      ] },

    { t: 'Konu mu, ana düşünce mi?',
      steps: [
        { s: 'Bu ikisini karıştırmak çok yaygın. Şimdi şuna bir bakalım.',
          h: '<table class="an-tbl"><tr class="rv q1"><td><b>Konu</b></td><td>Sosyal medyadaki bilgi kirliliği</td></tr>' +
             '<tr class="rv q2"><td><b>Ana düşünce</b></td><td>Sosyal medyadaki bilgilerin güvenilirliği, bilinçli toplumla sorumlu şirketlerin iş birliğiyle sağlanır.</td></tr></table>' },
        { s: '“Sosyal medyadaki bilgi kirliliği” neyden söz edildiğini söylüyor. Ama bir yargı bildirmiyor. Bu bir konu.', on: '.q1' },
        { s: 'İkincisi ise bir yargı kuruyor: Güvenilirlik iş birliğiyle sağlanır. İşte bu ana düşünce.', on: '.q2' },
        { s: 'Yani kısaca şöyle ayırt et: Ana düşünce her zaman bir yargı bildirir, konu bildirmez.',
          h: '<div class="an-rule"><b>Konu</b> = neyden söz ediliyor? &nbsp;·&nbsp; <b>Ana düşünce</b> = bu konuda ne söyleniyor?</div>' }
      ] },

    { t: 'Konu ve ana düşünceyi ayır',
      steps: [{ s: 'Sekiz ifadeyi konu ve ana düşünce olarak ayır. Önce ifadeye, sonra kutusuna dokun.' }],
      ia: {
        tip: 'grup',
        q: '<p>Her ifade bir <b>konu</b> mu, yoksa bir <b>ana düşünce</b> mi?</p>',
        gruplar: ['Konu', 'Ana düşünce'],
        ogeler: [{ m: 'Kitap sevgisi', g: 0 }, { m: 'Kitap sevgisi küçük yaşta kazanılır.', g: 1 }, { m: 'Şehirlerdeki hava kirliliği', g: 0 }, { m: 'Toplu taşıma hava kirliliğini azaltır.', g: 1 }, { m: 'Çocuklukta oyunun önemi', g: 0 }, { m: 'Oyun, çocuğun dünyayı tanıma yoludur.', g: 1 }, { m: 'Teknolojinin aile ilişkilerine etkisi', g: 0 }, { m: 'Ekranlar aile sohbetlerini azaltıyor.', g: 1 }],
        hint: 'Kendine sor: Bu ifade bir yargı bildiriyor mu? Bir yüklemle bir şey söylüyorsa ana düşüncedir; yalnızca neyden söz edildiğini gösteriyorsa konudur.',
        why: 'İsim tamlaması hâlindeki ifadeler yalnızca neyden söz edildiğini gösterir: konu. Yüklemi olan, bir yargı kuran cümleler ana düşüncedir. “Teknolojinin etkisi” bile, etkinin ne olduğunu söylemedikçe konudur.'
      } },

    { t: 'Başlık: ne geniş, ne dar',
      base: '<svg class="an-svg" viewBox="0 0 340 156" role="img" aria-label="Başlık çok geniş ya da çok dar olmamalı">' +
        '<rect x="4" y="6" width="332" height="44" rx="10" class="box rv b1"/><text x="170" y="25" font-size="13" text-anchor="middle" font-weight="700" class="rv b1">Spor</text><text x="170" y="42" font-size="11" text-anchor="middle" class="mut rv b1">çok geniş ✗ (bütün sporlar)</text>' +
        '<rect x="50" y="58" width="240" height="44" rx="10" class="boxa rv b2"/><text x="170" y="77" font-size="13" text-anchor="middle" font-weight="700" class="rv b2">Yüzmenin Faydaları</text><text x="170" y="94" font-size="11" text-anchor="middle" class="acc rv b2">bütünü karşılıyor ✓</text>' +
        '<rect x="95" y="110" width="150" height="44" rx="10" class="box rv b3"/><text x="170" y="129" font-size="12" text-anchor="middle" font-weight="700" class="rv b3">Yüzme ve Sırt Ağrısı</text><text x="170" y="146" font-size="11" text-anchor="middle" class="mut rv b3">çok dar ✗</text></svg>',
      steps: [
        { s: 'Başlık, metnin konusunu ve ana düşüncesini birlikte yansıtır. Diyelim ki metin, yüzmenin hem bedene hem zihne faydalarını anlatıyor.',
          h: '<div class="an-ex"><span class="an-l">Metin: Yüzme kasları güçlendirir, sırt ağrısını azaltır, stresi de alır…</span></div>' },
        { s: '“Spor” başlığı çok geniş kalır. Metin bütün sporları değil, yalnızca yüzmeyi anlatıyor.', on: '.b1' },
        { s: '“Yüzme ve Sırt Ağrısı” ise çok dar. Metindeki bir ayrıntıyı başlık yapmış; zihne olan faydalar dışarıda kalmış.', on: '.b3' },
        { s: '“Yüzmenin Faydaları” ise metnin bütününü karşılıyor. Doğru başlık bu: ne geniş, ne dar.', on: '.b2' }
      ] },

    { t: 'Başlıkları kapsamına göre sırala',
      steps: [{ s: 'Dört başlığı kapsamı en geniş olandan en dar olana doğru sırala.' }],
      ia: {
        tip: 'sirala',
        q: '<p>Metin, kitap okumanın çocukların hem dil gelişimine hem hayal gücüne katkısını anlatıyor. Başlıkları <b>kapsamı en genişten en dara</b> sırala.</p>',
        ust: 'en geniş', alt: 'en dar',
        ogeler: ['Sanat ve Kültür', 'Okumanın Önemi', 'Okumanın Çocuğa Katkıları', 'Okuma ve Kelime Hazinesi'],
        hint: 'Hangisi okumanın dışındaki konuları da kapsıyor? Hangisi yalnızca tek bir ayrıntıyı anlatıyor? Bir de “herkes için” ile “çocuk için” arasındaki farkı düşün.',
        why: 'Sanat ve kültür okumayı da içine alan en geniş başlık; okumanın önemi herkes içindir; çocuğa katkıları metnin tam karşılığıdır; kelime hazinesi ise tek bir ayrıntıdır. Bu metne en uygun başlık üçüncüsü.'
      } },

    { t: 'Dört adımda çözüm',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Paragraf sorusunu çözmenin dört adımı">' +
        '<text x="170" y="14" font-size="11" text-anchor="middle" class="mut rv a0">her paragraf sorusunda</text>' +
        '<rect x="4" y="24" width="160" height="74" rx="10" class="box rv a1"/><text x="84" y="46" font-size="13" text-anchor="middle" font-weight="700" class="rv a1">1. Kökü oku</text><text x="84" y="68" font-size="11" text-anchor="middle" class="mut rv a1">olumlu mu, olumsuz mu?</text><text x="84" y="86" font-size="11" text-anchor="middle" class="acc rv a1">“değildir”i işaretle</text>' +
        '<path class="st dr a2" d="M166 61 H174"/>' +
        '<rect x="176" y="24" width="160" height="74" rx="10" class="box rv a2"/><text x="256" y="46" font-size="13" text-anchor="middle" font-weight="700" class="rv a2">2. Metni oku</text><text x="256" y="68" font-size="11" text-anchor="middle" class="mut rv a2">ne arayacağını bilerek</text><text x="256" y="86" font-size="11" text-anchor="middle" class="acc rv a2">son cümle, “ama, fakat”</text>' +
        '<path class="st dr a3" d="M256 98 V108 H84 V118"/>' +
        '<rect x="4" y="118" width="160" height="74" rx="10" class="box rv a3"/><text x="84" y="140" font-size="13" text-anchor="middle" font-weight="700" class="rv a3">3. Eşleştir</text><text x="84" y="162" font-size="11" text-anchor="middle" class="mut rv a3">şık ↔ metindeki cümle</text><text x="84" y="180" font-size="11" text-anchor="middle" class="acc rv a3">bulursan ✓, yoksa ✗</text>' +
        '<path class="st dr a4" d="M166 155 H174"/>' +
        '<rect x="176" y="118" width="160" height="74" rx="10" class="boxa rv a4"/><text x="256" y="140" font-size="13" text-anchor="middle" font-weight="700" class="rv a4">4. Süz</text><text x="256" y="162" font-size="11" text-anchor="middle" class="mut rv a4">bütünü kapsayan hangisi?</text><text x="256" y="180" font-size="11" text-anchor="middle" class="acc rv a4">derece sözlerini denetle</text></svg>',
      steps: [
        { s: 'Bütün paragraf sorularında işine yarayacak dört adımlık bir yöntem öğreteyim sana.', on: '.a0' },
        { s: 'Birinci adım: Önce soru kökünü oku. Soruların yaklaşık yarısı olumsuz köklüdür. “Değildir”, “çıkarılamaz” sözünü işaretle.', on: '.a1' },
        { s: 'İkinci adım: Metni ne arayacağını bilerek oku. Özellikle son cümleye ve “ama, fakat” gibi sözlere dikkat et.', on: '.a2' },
        { s: 'Üçüncü adım: Her şıkkı metindeki bir cümleyle eşleştir. Burada kendi bilgini asla işin içine katma.', on: '.a3' },
        { s: 'Dördüncü adım: İki şık kaldıysa hangisinin metnin bütününü kapsadığına bak. Derece sözcüklerini de denetle.', on: '.a4' }
      ] },

    { t: 'Ana düşünceyi bulmak',
      steps: [
        { s: 'Soru “asıl anlatılmak istenen” ya da “en kapsamlı yargı” diyorsa ana düşünceyi arıyorsun demektir.',
          h: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Ana düşünce çoğu zaman fakat sözünden sonra ya da son cümlededir; öyküde olaydan çıkan derstir">' +
            '<rect x="4" y="6" width="200" height="26" rx="7" class="box rv m0"/><text x="12" y="24" font-size="12" class="rv m0">Bazı insanlar şöyle sanır…</text>' +
            '<rect x="4" y="38" width="200" height="26" rx="7" class="box rv m0"/><text x="12" y="56" font-size="12" class="rv m0">Gerçekten de bir örnek…</text>' +
            '<rect x="4" y="70" width="200" height="26" rx="7" class="box rv m0 m1b"/><text x="12" y="88" font-size="12" font-weight="700" class="rv m0">Fakat asıl önemli olan…</text>' +
            '<rect x="4" y="102" width="200" height="26" rx="7" class="box rv m0 m2b"/><text x="12" y="120" font-size="12" font-weight="700" class="rv m0">…-medikçe başarı gelmez.</text>' +
            '<text x="212" y="88" font-size="12" class="acc rv m1">← ana düşünce</text>' +
            '<text x="212" y="120" font-size="12" class="acc rv m2">← koşulu da kapsa</text>' +
            '<rect x="4" y="148" width="120" height="40" rx="9" class="box rv m3"/><text x="64" y="173" font-size="12" text-anchor="middle" class="rv m3">öyküdeki olay</text>' +
            '<path class="st dr m3" d="M126 168 H148"/><path class="st rv m3" d="M148 168 l-7 -5 M148 168 l-7 5"/>' +
            '<rect x="152" y="148" width="150" height="40" rx="9" class="boxa rv m3"/><text x="227" y="173" font-size="12" text-anchor="middle" font-weight="700" class="rv m3">olaydan çıkan ders</text></svg>',
          on: '.m0' },
        { s: 'Doğru şık metnin bütününü kapsar. Bir ayrıntıyı ya da sadece bir örneği anlatan şık dar kalır.',
          h: '<div class="an-rule"><b>Ana düşünce nerede saklanır?</b><br>· “ama, fakat, ne var ki, oysa” sözünden sonra<br>· “-madıkça, -medikçe” gibi koşul kuran son cümlede<br>· öyküde olayın kendisinde değil, olaydan çıkan derste</div>' },
        { s: 'Metin “ama” ya da “fakat” ile yön değiştiriyorsa ana düşünce genellikle bu sözden sonra gelir.', on: '.m1', mk: '.m1b' },
        { s: 'Son cümle “olmadıkça” gibi bir koşul kuruyorsa, ana düşünce o koşulu da içermelidir.', on: '.m2', mk: '.m2b' },
        { s: 'Kısa bir öykü ya da anekdot varsa olayın kendisini değil, olaydan çıkan dersi ara.', on: '.m3' }
      ] },

    { t: 'Ana düşünce cümlesine dokun',
      steps: [{ s: 'Paragrafın dört cümlesi var. Ana düşünceyi taşıyan cümleye dokun.' }],
      ia: {
        tip: 'gorselsec',
        q: '<p>Bu paragrafta <b>ana düşünceyi</b> taşıyan cümleye dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 244" role="group" aria-label="Dört cümlelik paragraf"><g data-b="r1" aria-label="Bazı insanlar yeteneği doğuştan gelen bir şey sanır."><rect x="4" y="6" width="332" height="44" rx="9" class="box"/><text x="14" y="32" font-size="14">Bazı insanlar yeteneği doğuştan gelen bir şey sanır.</text></g><g data-b="r2" aria-label="Gerçekten de bazı çocuklar müziğe yatkın doğar."><rect x="4" y="58" width="332" height="54" rx="9" class="box"/><text x="14" y="80" font-size="14">Gerçekten de bazı çocuklar müziğe</text><text x="14" y="100" font-size="14">yatkın doğar.</text></g><g data-b="r3" aria-label="Fakat düzenli çalışmayan hiç kimse yeteneğini geliştiremez."><rect x="4" y="120" width="332" height="54" rx="9" class="box"/><text x="14" y="142" font-size="14">Fakat düzenli çalışmayan hiç kimse</text><text x="14" y="162" font-size="14">yeteneğini geliştiremez.</text></g><g data-b="r4" aria-label="Ünlü piyanistler bile her gün saatlerce çalışır."><rect x="4" y="182" width="332" height="54" rx="9" class="box"/><text x="14" y="204" font-size="14">Ünlü piyanistler bile her gün saatlerce</text><text x="14" y="224" font-size="14">çalışır.</text></g></svg>',
        dogru: ['r3'],
        hint: 'Metin bir yerde yön değiştiriyor. Yön değiştiren sözü bul; ondan sonraki yargı bütün metni kapsar mı?',
        why: 'Metin “Fakat” ile yön değiştiriyor: Yeteneği geliştiren düzenli çalışmadır. İlk iki cümle karşı görüşü verir, piyanist örneği de bu yargıyı destekleyen bir yardımcı düşüncedir.'
      } },

    { t: 'Ana düşünce tuzakları',
      steps: [
        { s: 'Burada çok dikkat et, LGS sınavında en sık düşülen tuzaklar bunlar.',
          h: '<div class="an-trap"><b>1. İki yönü birleştir:</b> Metin “Çözüm eleştirel düşünmektir. Fakat şirketler de adım atmadıkça güven sağlanamaz.” diyorsa doğru şık <b>iki tarafı birden</b> kapsar.</div>' },
        { s: 'Bir metin hem toplumdan hem şirketlerden söz ediyorsa, yalnızca birini anlatan şık eksiktir. Doğru cevap ikisini birleştiren iş birliği şıkkıydı.',
          h: '<svg class="an-svg" viewBox="0 0 340 140" role="img" aria-label="İki yönü birleştiren şık doğrudur, yalnız birini anlatan şık eksiktir">' +
            '<rect x="4" y="6" width="140" height="40" rx="9" class="box rv i1"/><text x="74" y="31" font-size="13" text-anchor="middle" font-weight="700" class="rv i1">bilinçli toplum</text>' +
            '<rect x="196" y="6" width="140" height="40" rx="9" class="box rv i1"/><text x="266" y="31" font-size="13" text-anchor="middle" font-weight="700" class="rv i1">sorumlu şirketler</text>' +
            '<text x="74" y="64" font-size="11" text-anchor="middle" class="mut rv i1">yalnız bu: eksik ✗</text><text x="266" y="64" font-size="11" text-anchor="middle" class="mut rv i1">yalnız bu: eksik ✗</text>' +
            '<path class="st dr i2" d="M144 26 Q170 26 170 90"/><path class="st dr i2" d="M196 26 Q170 26 170 90"/>' +
            '<rect x="70" y="90" width="200" height="42" rx="10" class="boxa rv i2"/><text x="170" y="116" font-size="13" text-anchor="middle" font-weight="700" class="rv i2">iş birliği → güven ✓</text></svg>',
          on: '.i1,.i2' },
        { s: 'İkinci tuzak: Şıktaki bilgi metinde gerçekten geçiyor, ama sadece bir yardımcı düşünce.',
          h: '<div class="an-trap"><b>2. Metinde geçen her doğru bilgi ana düşünce değildir.</b> Yardımcı düşünce şıkları en güçlü çeldiricidir.</div>' },
        { s: 'Üçüncüsü öykülerde olur. Öyküde olmayan bir sonucu ekleme. Bir yıl “Ön yargı haksızlığa yol açar” şıkkı çekiciydi, ama öyküde kimseye haksızlık yapılmıyordu.',
          h: '<div class="an-trap"><b>3. Öyküye sonuç ekleme:</b> Ders, öyküde gerçekten yaşanandan çıkarılır.</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Birçok kişi, yeni bir dil öğrenmek için yurt dışına gitmek gerektiğini düşünür. Elbette bu, dili günlük hayatta duymayı kolaylaştırır. Fakat her gün düzenli olarak okumayan, dinlemeyen ve konuşmaya çalışmayan biri yıllarca yurt dışında yaşasa bile o dili öğrenemez.</p><p>Bu metinde asıl anlatılmak istenen aşağıdakilerden hangisidir?</p>',
        c: ['Bir dili öğrenmenin tek yolu, o dilin konuşulduğu ülkede yaşamaktır.', 'Dil öğrenmede asıl belirleyici olan, düzenli ve istekli bir çalışmadır.', 'Yurt dışında yaşamak, dili günlük hayatta duymayı kolaylaştırır.', 'Dil öğrenmek isteyen kişi önce okumalı, sonra konuşmaya başlamalıdır.'], a: 'B',
        hint: '“Fakat” sözünden sonra ne söyleniyor? Metinde geçen ama yalnızca bir ayrıntı olan şıkkı ele.',
        why: 'Metin “Fakat” ile yön değiştirip düzenli çalışmanın şart olduğunu söylüyor; ana düşünce bu. C metinde geçer ama yardımcı düşüncedir. A metne ters düşüyor, D ise metinde olmayan bir sıra kuruyor.' },
      steps: [{ s: 'Şimdi sıra sende. Dört adımı uygula, sonra İşaretle’ye bas.' }] },

    { t: 'Olumsuz köklü sorular',
      steps: [
        { s: 'Gelelim “değinilmemiştir, çıkarılamaz, söylenemez” sorularına. Burada üç şık metinde vardır, biri yoktur.',
          h: '<div class="an-ex"><span class="an-l">A ↔ 2. cümle <span class="an-ok-t">✓</span> · B ↔ 4. cümle <span class="an-ok-t">✓</span> · C ↔ 1. cümle <span class="an-ok-t">✓</span></span><span class="an-l">D ↔ ? <span class="an-bad-t">karşılığı yok</span> → <b>cevap D</b></span></div>' },
        { s: 'Her şıkkı metindeki bir cümleyle eşleştir. Karşılığı olmayan ya da metne ters düşen şık cevaptır.',
          h: '<div class="an-trap"><b class="sw">Sözcük benzerliği ≠ anlam benzerliği.</b> Metinde “sanatta kendi dilini kullanmak” var diye “sanatta millî kültür işlenmeli” şıkkı metinde var sayılmaz.</div>' },
        { s: 'Şıktaki bir sözcük metinde geçiyor diye o şıkkı doğru sayma. Anlamın da aynı olup olmadığına bak.', mk: '.sw' },
        { s: 'Derece sözcüklerine çok dikkat et. Metin “farklı” diyorsa, şık “daha geniş” diyemez.',
          h: '<div class="an-trap"><b>Derece kayması:</b> “daha, en, tamamen, hiç, her zaman” metindeki ifadeyi büyütür ya da küçültür.</div>' +
            '<svg class="an-svg" viewBox="0 0 340 96" role="img" aria-label="Derece ölçeği: metin bazı diyorsa şık hepsi diyemez">' +
            '<path class="ln rv q1" d="M20 40 H320"/>' +
            '<circle cx="20" cy="40" r="5" class="box rv q1"/><circle cx="120" cy="40" r="5" class="boxa rv q1"/><circle cx="220" cy="40" r="5" class="box rv q1"/><circle cx="320" cy="40" r="5" class="box rv q1"/>' +
            '<text x="20" y="64" font-size="12" text-anchor="middle" class="rv q1">hiç</text><text x="120" y="64" font-size="12" text-anchor="middle" font-weight="700" class="acc rv q1">bazı</text><text x="220" y="64" font-size="12" text-anchor="middle" class="rv q1">çoğu</text><text x="316" y="64" font-size="12" text-anchor="end" class="rv q1">hepsi</text>' +
            '<text x="120" y="20" font-size="11" text-anchor="middle" class="mut rv q1">metin</text>' +
            '<path class="st2 dr q2" d="M128 32 Q220 4 312 32"/><text x="246" y="14" font-size="11" text-anchor="middle" class="rv q2">şık ✗</text>' +
            '<text x="170" y="88" font-size="11" text-anchor="middle" class="mut rv q2">“bazı öğretmenler” → “öğretmenlerin hepsi” olmaz</text></svg>',
          on: '.q1,.q2' },
        { s: 'Bir de eleştiren yazarlar var. Yazar bir şeyi eleştirse bile olumlu yönlerini kabul edebilir. Bu olumlu noktaları atlama.',
          h: '<div class="an-tip">Ön sözleri eleştiren bir yazar, ön sözlerin “bizi kitaba yaklaştıran, yeni bilgiler ekleyen” yönlerini de kabul ediyordu.</div>' }
      ] },

    { t: 'Çıkarılabilir mi?',
      steps: [{ s: 'Metne göre dört yargıyı değerlendir. Metinden çıkarılabiliyorsa Doğru, çıkarılamıyorsa Yanlış seç.' }],
      ia: {
        tip: 'dogruyanlis',
        q: '<p>“Sesli kitaplar, son yıllarda özellikle yolda vakit geçiren gençler arasında yaygınlaştı. Ancak bazı öğretmenler, dinlemenin bir metni üzerine düşünerek incelemenin yerini tutamayacağını söylüyor.”</p>',
        ifadeler: [{ m: 'Sesli kitapların gençler arasında yaygınlaştığı söylenmiştir.', d: true, a: 'İlk cümle bunu açıkça söylüyor.' }, { m: 'Sesli kitaplar artık basılı kitaplardan daha çok tercih edilmektedir.', d: false, a: 'Metinde böyle bir karşılaştırma yok: derece kayması.' }, { m: 'Bazı öğretmenler sesli kitaplara çekinceyle yaklaşmaktadır.', d: true, a: 'İkinci cümlenin başka sözcüklerle söylenişi.' }, { m: 'Öğretmenlerin hepsi sesli kitapları faydasız bulmaktadır.', d: false, a: 'Metin “bazı öğretmenler” diyor; “hepsi” ve “faydasız” metni büyütür.' }],
        hint: 'Her yargıyı metindeki bir cümleye dayandır. “Daha çok”, “hepsi” gibi derece sözcükleri metinde var mı?',
        why: 'Birinci ve üçüncü yargının dayanağı metinde var. “Basılı kitaplardan daha çok” ve “öğretmenlerin hepsi” ise metnin söylediğini büyütüyor; bu bir derece kaymasıdır.'
      } },

    { t: 'Öncüllü sorular',
      steps: [
        { s: 'Bazen soru I, II, III, IV diye öncüllerle gelir ve “hangilerine ulaşılabilir?” diye sorar.', v: 'Bazen soru bir, iki, üç, dört diye öncüllerle gelir ve hangilerine ulaşılabilir diye sorar.',
          h: '<div class="an-tip">Şıklar ikili kümelerdir: A) I ve II &nbsp; B) I ve III &nbsp; C) II ve IV &nbsp; D) III ve IV</div>' },
        { s: 'Her öncülü ayrı ayrı metinle karşılaştır. Ulaşılabilir diyebilmek için metinde açık bir dayanak bulmalısın.',
          h: '<div class="an-ex"><span class="an-l"><b>I.</b> ✓ metinde dayanağı var</span><span class="an-l"><b>II.</b> ✗ metinde yok → II içeren şıkları hemen ele</span><span class="an-l"><b>III.</b> ✓</span><span class="an-l"><b>IV.</b> ?</span></div>' },
        { s: 'Kesin yanlış bulduğun bir öncül varsa, onu içeren bütün şıkları hemen ele. İş çok hızlanır.',
          h: '<svg class="an-svg" viewBox="0 0 340 82" role="img" aria-label="İkinci öncül yanlışsa onu içeren A ve C şıkları elenir">' +
            '<rect x="4" y="6" width="78" height="40" rx="9" class="box"/><text x="43" y="31" font-size="13" text-anchor="middle" font-weight="700">A) I-II</text>' +
            '<rect x="88" y="6" width="78" height="40" rx="9" class="box"/><text x="127" y="31" font-size="13" text-anchor="middle" font-weight="700">B) I-III</text>' +
            '<rect x="172" y="6" width="78" height="40" rx="9" class="box"/><text x="211" y="31" font-size="13" text-anchor="middle" font-weight="700">C) II-IV</text>' +
            '<rect x="256" y="6" width="80" height="40" rx="9" class="box"/><text x="296" y="31" font-size="13" text-anchor="middle" font-weight="700">D) III-IV</text>' +
            '<path class="st2 dr x0" d="M10 42 L76 10"/><path class="st2 dr x0" d="M178 42 L244 10"/>' +
            '<text x="170" y="72" font-size="12" text-anchor="middle" class="acc rv x0">II yanlış → A ve C hemen elenir</text></svg>',
          on: '.x0' },
        { s: 'Ve şu tuzağı unutma: Metin bir şeyleri sadece sıralıyorsa, şık bunlara bir başlama sırası ya da neden ekleyemez.',
          h: '<div class="an-trap">Metin “otomobil, telefon, beyaz eşya” diye sayıyor → “Otomobille <b>başlayıp</b> diğerlerine yayıldı.” öncülüne <b>ulaşılamaz</b>.</div>' }
      ] },

    { t: 'Ulaşılamayan yargıları ele',
      steps: [{ s: 'Metinde dayanağı olmayan yargıları bul ve ele. Sıra ya da neden uyduran şıklara dikkat!' }],
      ia: {
        tip: 'eleme',
        q: '<p>“Festivalde halk dansları, yöresel yemekler ve el sanatları sergilendi. En kalabalık alan, el sanatlarının bulunduğu çadırdı.”<br>Bu metinden <b>ulaşılamayan</b> yargıları ele.</p>',
        ogeler: ['Festivalde birden fazla etkinlik vardı.', 'Festival halk danslarıyla başladı.', 'El sanatları çadırı ilgi gördü.', 'Yemekler pahalı olduğu için yemek alanı tenhaydı.', 'Festivalin en kalabalık alanında el sanatları vardı.', 'Festival bu yıl ilk kez düzenlendi.'],
        ele: [1, 3, 5],
        hint: 'Metin etkinlikleri yalnızca sayıyor. Bir başlama sırası, bir neden ya da metinde hiç olmayan bir bilgi ekleyen yargıları bul.',
        why: 'Sayılan şeylere sıra eklenemez; “pahalı olduğu için” uydurma bir neden; “ilk kez” bilgisi de metinde yok. Kalan üç yargının dayanağı metinde açıkça var.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>Kütüphanemizin sesli kitap bölümü geçen yıl açıldı. Başta yalnızca görme engelli okurlar için düşünülen bu bölüm, kısa sürede yolda kitap dinlemek isteyen öğrencilerin de ilgisini çekti. Bugün bölümdeki kitap sayısı, açıldığı günün üç katına ulaştı.</p><p>Bu metinden aşağıdakilerin hangisi <b>çıkarılamaz</b>?</p>',
        c: ['Bölüm, ilk başta belirli bir okur kitlesi düşünülerek açılmıştır.', 'Bölüme ilgi gösterenler zamanla çeşitlenmiştir.', 'Bölümdeki kitap sayısı artmıştır.', 'Sesli kitap bölümü, kütüphanenin en çok ziyaret edilen bölümüdür.'], a: 'D',
        hint: 'Her şıkkı metindeki bir cümleyle eşleştir. Hangi şık metinde olmayan bir karşılaştırma yapıyor?',
        why: 'Metinde bölümün diğer bölümlerle karşılaştırılması yok; “en çok ziyaret edilen” bir derece kaymasıdır. A, B ve C metindeki cümlelerle doğrudan eşleşiyor.' },
      steps: [{ s: 'Soru kökü “çıkarılamaz” diyor. Eşleştirme yöntemiyle dene.' }] },

    { t: 'Örnekle eşleştirme',
      steps: [
        { s: 'Son yıllarda çok gelen bir tür daha var: Metinde bir tanım verilir, sonra hangi durumun ona örnek olduğu sorulur.',
          h: '<div class="an-ex"><span class="an-l">Metin: tanım = <b>1. şart</b> + <b>2. şart</b> + <b>3. şart</b></span><span class="an-l">Soru: Hangisi bu tanıma örnek olabilir / olamaz?</span></div>' },
        { s: 'Önce metindeki şartları madde madde çıkar. Sonra her şıkta bu şartların hepsi var mı, tek tek bak.',
          h: '<table class="an-tbl"><tr><th>Şık</th><th>1. şart</th><th>2. şart</th><th>3. şart</th></tr>' +
             '<tr class="rv x1"><td>A</td><td>✓</td><td>✓</td><td class="an-bad-t">✗</td></tr>' +
             '<tr class="rv x1"><td>B</td><td>✓</td><td class="an-bad-t">✗</td><td>✓</td></tr>' +
             '<tr class="rv x2"><td>C</td><td>✓</td><td>✓</td><td>✓</td></tr></table>' },
        { s: 'Çeldiricilerde genelde şartların ikisi vardır, biri eksiktir. Gördün mü, A ile B tam olarak böyle.', on: '.x1' },
        { s: 'Üç şartın üçünü de taşıyan şık doğrudur. Tek tek işaretlemeden bu sorular çözülmez.', on: '.x2', mk: '.x2 td' },
        { s: 'Bir püf nokta daha: İşi yapan kişi ile yaptıran kişi farklı olabilir. Tekeri patlayınca ustayı çağıran kişi, sorunu kendisi çözmemiştir.',
          h: '<div class="an-trap">“Kendi çözümünü üretmek” isteniyorsa, ustayı çağıran kişi <b>örnek olamaz</b>: sorunu çözen usta.</div>' },
        { s: 'Görselli sorularda da aynı yöntem geçerli. Afişteki her maddeyi şartla karşılaştır; ürünün faydasını söylemeyen afiş “fayda” şartını taşımaz.',
          h: '<div class="an-tip">Bir yıl dört reklam afişi verildi; doğru cevap, ürünün faydasını değil yalnızca markanın tanınmışlığını ve görünüşünü öven afişti.</div>' }
      ] },

    { t: 'Duygu soruları',
      base: '<table class="an-tbl"><tr class="rv f0"><th>Metindeki davranış</th><th>Duygu</th></tr>' +
        '<tr class="rv f1"><td>burnundan solumak, yumruk sıkmak</td><td><b>Öfke</b></td></tr>' +
        '<tr class="rv f2"><td>sürekli saate bakmak, bir o yana bir bu yana yürümek</td><td><b>Sabırsızlık</b></td></tr>' +
        '<tr class="rv f3"><td>gözlerime inanamadım</td><td><b>Şaşkınlık</b></td></tr>' +
        '<tr class="rv f4"><td>anlayışla karşılayıp gülümsemek</td><td><b>Hoşgörü</b></td></tr>' +
        '<tr class="rv f5"><td>keşke, hiç yapmamalıydım</td><td><b>Pişmanlık</b></td></tr>' +
        '<tr class="rv f6"><td>bizden sonrakiler sorarsa ne diyeceğiz?</td><td><b>Kaygı</b></td></tr></table>',
      steps: [
        { s: 'Duygu sorularında duygu çoğu zaman adıyla verilmez. Davranışla, beden diliyle sezdirilir.', on: '.f0' },
        { s: 'Burnundan solumak öfkeyi, sürekli saate bakmak sabırsızlığı gösterir.', on: '.f1,.f2' },
        { s: '“Gözlerime inanamadım” şaşkınlık, anlayışla gülümsemek ise hoşgörüdür.', on: '.f3,.f4' },
        { s: '“Keşke” pişmanlık bildirir. Gelecek için “ne diyeceğiz” diye sormak da kaygıdır.', on: '.f5,.f6' },
        { s: 'Şimdi iki önemli tuzak. Birincisi: Duyguyu bulduktan sonra mutlaka “Bunu kim yaşıyor?” diye sor.', v: 'Şimdi iki önemli tuzak. Birincisi: Duyguyu bulduktan sonra mutlaka, bunu kim yaşıyor, diye sor.',
          h: '<div class="an-trap">Metinde şaşırma var ama şaşıran <b>anlatıcı değil</b>, başka bir kişi olabilir. Soru kimin duygusunu soruyor?</div>' },
        { s: 'İkincisi: Geleceğe yönelik iki zıt duyguyu, umutla kaygıyı karıştırma. Metin geleceğe kaygıyla bakıyorsa şıktaki umut yanlıştır.',
          h: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Duyguların zamanı: geçmişe özlem ve pişmanlık, şimdiye öfke ve şaşkınlık, geleceğe umut ve kaygı">' +
            '<path class="ln rv e1" d="M4 40 H336"/><text x="57" y="28" font-size="12" text-anchor="middle" font-weight="700" class="mut rv e1">geçmiş</text><text x="170" y="28" font-size="12" text-anchor="middle" font-weight="700" class="mut rv e1">şimdi</text><text x="283" y="28" font-size="12" text-anchor="middle" font-weight="700" class="mut rv e1">gelecek</text>' +
            '<rect x="4" y="52" width="106" height="62" rx="10" class="box rv e1"/><text x="57" y="78" font-size="12" text-anchor="middle" class="rv e1">özlem</text><text x="57" y="98" font-size="12" text-anchor="middle" class="rv e1">pişmanlık</text>' +
            '<rect x="117" y="52" width="106" height="62" rx="10" class="box rv e1"/><text x="170" y="74" font-size="12" text-anchor="middle" class="rv e1">öfke, şaşkınlık</text><text x="170" y="94" font-size="12" text-anchor="middle" class="rv e1">sabırsızlık</text>' +
            '<rect x="230" y="52" width="106" height="62" rx="10" class="boxa rv e2"/><text x="283" y="78" font-size="13" text-anchor="middle" font-weight="700" class="acc rv e2">umut</text><text x="283" y="98" font-size="13" text-anchor="middle" font-weight="700" class="rv e2">kaygı</text>' +
            '<text x="336" y="136" font-size="11" text-anchor="end" class="mut rv e2">ikisi de geleceğe bakar, zıttır</text></svg>',
          on: '.e1,.e2' }
      ] },

    { t: 'Duyguyu davranıştan tanı',
      steps: [{ s: 'Duygular adıyla verilmedi. Her davranışı sezdirdiği duyguyla eşleştir.' }],
      ia: {
        tip: 'eslestir',
        q: '<p>Her cümleyi sezdirdiği duyguyla eşleştir.</p>',
        solBaslik: 'Davranış',
        sagBaslik: 'Duygu',
        sol: ['Yumruklarını sıkıp kapıyı çarptı.', 'Sırası gelsin diye yerinde duramıyordu.', '“Neden onu dinlemedim?” diye hayıflandı.', 'Ağzı açık kalakaldı.', 'Kırılan vazoya bakıp “Önemli değil.” dedi.', 'Sınav sonucunu düşündükçe uykusu kaçıyordu.'],
        sag: ['Öfke', 'Sabırsızlık', 'Pişmanlık', 'Şaşkınlık', 'Hoşgörü', 'Kaygı'],
        hint: 'Davranışı gözünün önüne getir: Kişi geçmişe mi yanıyor, gelecekten mi korkuyor, yoksa o an bir şeye mi kızıyor?',
        why: 'Kapıyı çarpmak öfke, yerinde duramamak sabırsızlık, hayıflanmak pişmanlık, ağzı açık kalmak şaşkınlıktır. Kırılan vazoyu önemsememek hoşgörü, sonucu düşünüp uyuyamamak da geleceğe dair kaygıdır.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>Otobüs yine gecikmişti. Ayşe durakta bir o yana bir bu yana yürüyor, durmadan saatine bakıyordu. Yanındaki yaşlı adam bu telaşı görünce anlayışla gülümsedi ve ona oturması için yer açtı.</p><p>Bu metne göre <b>Ayşe’nin</b> duygu durumu aşağıdakilerden hangisidir?</p>',
        c: ['Sabırsızlık', 'Hoşgörü', 'Özlem', 'Pişmanlık'], a: 'A',
        hint: 'Duyguyu bulduktan sonra sor: Bunu kim yaşıyor? Ayşe mi, yaşlı adam mı?',
        why: 'Bir o yana bir bu yana yürümek ve durmadan saate bakmak sabırsızlık gösterir. Hoşgörü metinde vardır ama onu yaşayan yaşlı adamdır, Ayşe değil.' },
      steps: [{ s: 'Bu soruda kimin duygusu sorulduğuna iyi bak.' }] },

    { t: 'Boşluk doldurma ve “hangi soruya cevap”',
      steps: [
        { s: 'Boşluk doldurma sorularında boşluktan hemen sonraki cümle çok önemlidir. Boşluğa gelecek düşünceyi en çok o belirler.',
          h: '<svg class="an-svg" viewBox="0 0 340 126" role="img" aria-label="Boşluktan sonraki cümle boşluğu açıklar">' +
            '<rect x="4" y="6" width="220" height="30" rx="8" class="box rv l1"/><text x="14" y="26" font-size="12" class="rv l1">önceki cümle…</text>' +
            '<rect x="4" y="44" width="220" height="30" rx="8" class="boxa rv l1" stroke-dasharray="6 4"/><text x="14" y="64" font-size="13" font-weight="700" class="rv l1">( ______ )</text>' +
            '<rect x="4" y="82" width="220" height="30" rx="8" class="box rv l1"/><text x="14" y="102" font-size="12" class="rv l1">sonraki cümle: açıklama</text>' +
            '<path class="st dr l2" d="M226 97 Q276 78 228 60"/><path class="st rv l2" d="M228 60 l9 -1 M228 60 l5 7"/>' +
            '<text x="296" y="76" font-size="11" text-anchor="middle" class="acc rv l2">boşluğu bu</text><text x="296" y="92" font-size="11" text-anchor="middle" class="acc rv l2">belirler</text></svg>',
          on: '.l1,.l2' },
        { s: 'Birden çok boşluk varsa her şıkkı bir boşluğa yerleştirmeye çalış. Hiçbir yere oturmayan şık cevaptır.',
          h: '<div class="an-ex"><span class="an-l">A → I. boşluk <span class="an-ok-t">✓</span> · B → II. boşluk <span class="an-ok-t">✓</span> · C → III. boşluk <span class="an-ok-t">✓</span></span><span class="an-l">D → hiçbir yere oturmuyor → <b>cevap D</b></span></div>' },
        { s: '“Bu metin hangi soruya cevaptır?” sorularında ise metnin hem başını hem sonunu karşılayan soruyu seç.', v: 'Bu metin hangi soruya cevaptır, diye soran sorularda ise metnin hem başını hem sonunu karşılayan soruyu seç.',
          h: '<div class="an-ex"><span class="an-l">Metin: Çocukluğumun geçtiği mahalle… Burası eserlerimdeki karakterlere yön verdi.</span>' +
             '<span class="an-l qx"><span class="an-bad-t">Çocukluğunuz nasıl geçti?</span> ← yalnızca girişi karşılıyor</span>' +
             '<span class="an-l"><span class="an-ok-t">Çocukluğunuzun geçtiği yer eserlerinizi nasıl etkiledi?</span> ✓</span></div>' },
        { s: 'Gördüğün gibi ilk soru sadece metnin girişine uyuyor. Son cümledeki eserlere etkiyi karşılamıyor, yani eksik kalıyor.', mk: '.qx' }
      ] },

    { t: 'Boşluğu sonraki cümle belirler',
      steps: [{ s: 'İki boşluğu doldur. Her boşluk için hemen arkasındaki cümleye bak.' }],
      ia: {
        tip: 'bosluk',
        q: '<p>Boşluklara metnin akışına uygun ifadeleri yerleştir.</p>',
        metin: 'Bir ağacın gücü, gözle görülmeyen [_] gizlidir. Fırtınada dimdik durabilmesini, toprağın derinlerine uzanan bu yapıya borçludur. İnsan da böyledir: Onu ayakta tutan, [_].',
        secenek: ['köklerinde', 'dallarında', 'yapraklarında', 'içindeki değerlerdir', 'giydiği kıyafetlerdir', 'çevresindeki övgülerdir'],
        cevap: ['köklerinde', 'içindeki değerlerdir'],
        hint: 'Birinci boşluğu arkasındaki cümle açıklıyor: Toprağın derinlerine uzanan yapı nedir? İkinci boşlukta bu görünmeyen gücün insandaki karşılığını bul.',
        why: 'Toprağın derinlerine uzanan yapı köklerdir. İnsanı da dışarıdan görünmeyen bir güç ayakta tutar: içindeki değerler. Kıyafet ve övgü ise görünen, dıştan gelen şeylerdir.'
      } },

    { t: 'Yazarın amacı ve görüşü',
      steps: [
        { s: 'Yazarın amacı sorulduğunda metnin ne yaptığına bak.',
          h: '<table class="an-tbl"><tr><td><b>Bilgi aktarma</b></td><td>okurun bilmediği bir gerçeği aktarır</td></tr>' +
             '<tr><td><b>Yorumlama</b></td><td>olaydan bir sonuç çıkarır: “Bu durum … gösteriyor.”</td></tr>' +
             '<tr class="ik"><td><b>İkna etme</b></td><td>kanıt sıralar, karşı görüşü çürütür</td></tr>' +
             '<tr><td><b>Öğüt verme</b></td><td>“-malı, -meli”, okura ne yapacağını söyler</td></tr></table>' },
        { s: 'Okuru bir davranışa yönlendiren cümle yoksa, orada ikna etme amacı da yoktur.', mk: '.ik td' },
        { s: 'Kişinin özelliği sorulduğunda karar bağlamındır. “Kendini bir adım geriye atarak anlatmak” bir metinde alçak gönüllülük, başkasında tarafsızlık olabilir.',
          h: '<div class="an-ex"><span class="an-l">Yakın dostunu “kendini bir adım geriye atarak” anlatan yazar:</span><span class="an-l">çekici şık: <span class="an-bad-t">alçak gönüllülük</span> · metne göre: <span class="an-ok-t">tarafsızlık</span> <small>(abartmadan, duygusunu katmadan)</small></span></div>' },
        { s: 'Metinde anlatılan her durum, yazarın eleştirdiği durum değildir. Yazar bir şeyi doğal karşılıyor da olabilir.',
          h: '<div class="an-trap">Türlerin iç içe geçtiğini anlatan yazar bunu <b>doğal karşılıyordu</b>; eleştirdiği, türleri keskin çizgilerle ayırma çabasıydı.</div>' }
      ] },

    { t: 'İki metni karşılaştırma',
      base: '<svg class="an-svg" viewBox="0 0 340 178" role="img" aria-label="İki metnin ortak özelliği kesişimdedir; yalnızca birine uyan şık çeldiricidir">' +
        '<text x="104" y="14" font-size="12" text-anchor="middle" font-weight="700" class="rv c1">1. metin</text><text x="236" y="14" font-size="12" text-anchor="middle" font-weight="700" class="rv c2">2. metin</text>' +
        '<circle cx="120" cy="96" r="74" class="st dr c1"/><circle cx="220" cy="96" r="74" class="st2 dr c2"/>' +
        '<text x="170" y="92" font-size="13" text-anchor="middle" font-weight="700" class="acc rv c3">ortak</text><text x="170" y="110" font-size="11" text-anchor="middle" class="acc rv c3">ikisinde de ✓</text>' +
        '<text x="84" y="92" font-size="11" text-anchor="middle" class="mut rv c4">yalnız</text><text x="84" y="108" font-size="11" text-anchor="middle" class="mut rv c4">birinde ✗</text>' +
        '<text x="256" y="92" font-size="11" text-anchor="middle" class="mut rv c4">yalnız</text><text x="256" y="108" font-size="11" text-anchor="middle" class="mut rv c4">birinde ✗</text></svg>',
      steps: [
        { s: 'İki metin verilirse önce her birinin ana düşüncesini ayrı ayrı söyle. Ortak özellik sorusunda yalnızca bir metne uyan şık en güçlü çeldiricidir.', on: '.c1,.c2' },
        { s: 'Ortak özelliği soran sorularda doğru şık, iki metinde de dayanağı olan şıktır. Yalnızca birine uyan şık kesişimin dışında kalır.', on: '.c3,.c4' },
        { s: 'Karşılaştırırken şu başlıklara bak: konu, ana düşünce, yazılış amacı, anlatıcı, anlatım biçimi ve dilin öznel ya da nesnel oluşu.',
          h: '<div class="an-grid"><div><b>Konu</b>neyden söz ediyor?</div><div><b>Ana düşünce</b>ne diyor?</div><div><b>Amaç</b>bilgi, yorum, ikna</div><div><b>Anlatıcı</b>ben mi, o mu?</div><div><b>Anlatım</b>öyküleme, betimleme…</div><div><b>Dil</b>öznel mi, nesnel mi?</div></div>' }
      ] },

    { t: 'Çeldirici kalıpları ve altın kural',
      steps: [
        { s: 'Son olarak bütün çeldiricileri bir arada görelim.',
          h: '<div class="an-grid"><div class="rv k1"><b>Sözcüğü aynı</b>yargı metinde yok</div><div class="rv k1"><b>Dar şık</b>yalnızca bir örnek</div><div class="rv k1"><b>Derece kayması</b>her zaman, tamamen</div>' +
             '<div class="rv k2"><b>Kişi kayması</b>duyguyu başkası yaşıyor</div><div class="rv k2"><b>Ters çevirme</b>eleştirdiğini savunuyor</div><div class="rv k2"><b>Eksik şart</b>üç şartın ikisi</div></div>' },
        { s: 'Sözcüğü aynı ama yargısı farklı şık, dar şık ve derece kayması. Bunları artık tanıyorsun.', on: '.k1' },
        { s: 'Kişi kayması, ters çevirme ve eksik şart da var. Bir de metinde olmayan sıra ya da neden kuran şıklar.', on: '.k2' },
        { s: 'Ve altın kural: Paragraf sorularında cevap metindedir. Kendi bilgin ya da “bence” yorumun cevap olamaz.',
          h: '<div class="an-rule"><b>Altın kural:</b> Her şıkkı metinde bir cümleye dayandır. Dayandıramıyorsan o şık metinden çıkarılamaz.</div>' },
        { s: 'Harika gidiyorsun! Şimdi bu yöntemi konu sorularında dene, göreceksin ne kadar işe yarıyor.' }
      ] }
  ]
};
