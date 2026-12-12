/* Adım Adım Anlatım · Türkçe · Metin Türleri (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-metin'] = {
  title: 'Metin Türleri',
  desc: 'Öyküleyici ve bilgilendirici metinler, hikâyenin dört unsuru ve anlatıcı, anı mı gezi yazısı mı, deneme mi makale mi: LGS’nin en çok karıştırdığı türler ve çözüm yolu.',
  ozet: [
    'İki büyük aile: olay anlatan öyküleyici metinler ve düşünce ya da bilgi aktaran bilgilendirici metinler. Şiir ayrı bir türdür.',
    'Olay örgüsü: giriş, gelişme, sonuç. Hikâye kısa ve tek olaylı, roman uzun ve çok olaylıdır.',
    'Hikâyenin dört unsuru: olay, kişi, yer, zaman. Zaman ve yer çoğu zaman sezdirilir; her seçeneği “Ne oldu? Kim? Nerede? Ne zaman?” diye tek tek tara. Bol ayrıntı her unsurun var olduğunu göstermez.',
    'Anlatıcıyı, konuşmalar dışındaki anlatma cümlelerinin fiil çekiminden bul: “-dım, -dık” 1. kişili; “-dı, -dılar” 3. kişili. Anı ve otobiyografi 1. kişili, biyografi 3. kişilidir.',
    'Masal olağanüstü, zamanı ve yeri belirsiz; fabl hayvanlarla ders verir; efsane bir yerin ya da adın ortaya çıkışını olağanüstü olaya bağlar; destan bir milletin büyük olaylarını anlatır.',
    'Anı: yazarın yaşadığı, üzerinden zaman geçmiş olay. Günlük: tarih atılarak, sıcağı sıcağına. Bir yer anlatılıyor diye metin gezi yazısı olmaz.',
    'İki metin karşılaştırılıyorsa dört unsuru tabloya yaz: Kişi, olay, zaman, yer; yalnız birinde eksik olanı bul.',
    'Haber yorumsuz, 5N1K ile bildirir; eleştiri bir eseri olumlu ve olumsuz yönleriyle değerlendirir.',
    'Makale kanıt ve veriyle kanıtlar; deneme kanıtlamadan, samimi ve öznel konuşur; söyleşi okura doğrudan seslenir; fıkra güncel bir olayı yorumlar.',
    'Geçmişten söz etmek metni anı yapmaz; “sebebi” demek metni bilimsel yapmaz; kendi kendine soru sormak metni söyleşi yapmaz. Çıkmışlarda en çok cevap olan tür denemedir.'
  ],
  scenes: [
    { t: 'Metin türleri haritası',
      base: '<svg class="an-svg" viewBox="0 0 340 190" role="img" aria-label="Metinler öyküleyici, bilgilendirici ve şiir olarak üçe ayrılır">' +
        '<rect x="115" y="6" width="110" height="38" rx="10" class="boxa rv h1"/><text x="170" y="31" font-size="16" text-anchor="middle" font-weight="700" class="rv h1">METİN</text>' +
        '<path class="st dr h2" d="M170 44 V58 H60 V74"/><path class="st dr h2" d="M170 58 H280 V74"/><path class="st2 dr h4" d="M170 58 V140"/>' +
        '<rect x="4" y="74" width="112" height="54" rx="9" class="box rv h2"/><text x="60" y="97" font-size="13" text-anchor="middle" font-weight="700" class="rv h2">Öyküleyici</text><text x="60" y="116" font-size="11" text-anchor="middle" class="mut rv h2">olay anlatır</text>' +
        '<rect x="224" y="74" width="112" height="54" rx="9" class="box rv h3"/><text x="280" y="97" font-size="13" text-anchor="middle" font-weight="700" class="rv h3">Bilgilendirici</text><text x="280" y="116" font-size="11" text-anchor="middle" class="mut rv h3">düşünce, bilgi</text>' +
        '<text x="60" y="150" font-size="11" text-anchor="middle" class="acc rv h2">hikâye, masal, anı…</text>' +
        '<text x="280" y="150" font-size="11" text-anchor="middle" class="acc rv h3">deneme, makale…</text>' +
        '<rect x="125" y="140" width="90" height="40" rx="9" class="box rv h4"/><text x="170" y="165" font-size="13" text-anchor="middle" font-weight="700" class="rv h4">Şiir</text></svg>',
      steps: [
        { s: 'Merhaba! Bu derste metin türlerini birbirinden ayırmayı öğreneceğiz. Önce büyük haritaya bakalım.', on: '.h1' },
        { s: 'Birinci aile öyküleyici metinler. Bunlar bir olay anlatır: hikâye, masal, anı gibi.', on: '.h2' },
        { s: 'İkinci aile bilgilendirici metinler. Bunlar bir düşünce ya da bilgi aktarır: deneme, makale gibi.', on: '.h3' },
        { s: 'Şiir ise duygu ve hayallerin dizelerle anlatıldığı ayrı bir türdür.', on: '.h4' },
        { s: 'İlk sorun hep şu olacak: Bu metinde bir olay mı var, yoksa bir düşünce mi?',
          h: '<div class="an-rule">İlk soru: <b>Olay mı var, düşünce mi?</b></div>' }
      ] },

    { t: 'Hikâyenin dört unsuru',
      base: '<div class="an-grid" style="grid-template-columns:repeat(2,1fr)"><div class="rv u1"><b>Olay</b>Ne oldu?</div><div class="rv u2"><b>Kişi</b>Kim yaşadı?</div><div class="rv u3"><b>Yer</b>Nerede?</div><div class="rv u4"><b>Zaman</b>Ne zaman?</div></div>',
      steps: [
        { s: 'Hikâye, yaşanmış ya da yaşanabilir olayları anlatan kısa bir yazıdır. Roman da aynı unsurlara sahiptir ama daha uzundur.',
          h: '<div class="an-tip"><b>Hikâye:</b> kısa, tek olay · <b>Roman:</b> uzun, çok olay ve kişi</div>' },
        { s: 'Her hikâyede dört temel unsur bulunur. Birincisi olay: Ne oldu?', on: '.u1' },
        { s: 'İkincisi kişi: Olayı kim yaşadı?', on: '.u2' },
        { s: 'Üçüncüsü yer: Olay nerede geçti?', on: '.u3' },
        { s: 'Dördüncüsü de zaman: Ne zaman oldu? Bu dört soru, hikâye unsuru sorularının anahtarı.', on: '.u4' }
      ] },

    { t: 'Olay örgüsü: giriş, gelişme, sonuç',
      base: '<svg class="an-svg" viewBox="0 0 340 176" role="img" aria-label="Olay örgüsü: giriş, gelişme ve sonuç; hikâye ile roman karşılaştırması">' +
        '<text x="170" y="16" font-size="13" text-anchor="middle" font-weight="700" class="acc rv g0">OLAY ÖRGÜSÜ</text>' +
        '<rect x="4" y="26" width="96" height="44" rx="10" class="box rv g1"/><text x="52" y="53" font-size="14" text-anchor="middle" font-weight="700" class="rv g1">Giriş</text>' +
        '<path class="st dr g2" d="M102 48 H120"/><path class="st dr g2" d="M114 42 L120 48 L114 54"/>' +
        '<rect x="122" y="26" width="96" height="44" rx="10" class="boxa rv g2"/><text x="170" y="53" font-size="14" text-anchor="middle" font-weight="700" class="rv g2">Gelişme</text>' +
        '<path class="st dr g3" d="M220 48 H238"/><path class="st dr g3" d="M232 42 L238 48 L232 54"/>' +
        '<rect x="240" y="26" width="96" height="44" rx="10" class="box rv g3"/><text x="288" y="53" font-size="14" text-anchor="middle" font-weight="700" class="rv g3">Sonuç</text>' +
        '<text x="52" y="88" font-size="11" text-anchor="middle" class="mut rv g1">kişiler, ortam</text><text x="52" y="102" font-size="11" text-anchor="middle" class="mut rv g1">tanıtılır</text>' +
        '<text x="170" y="88" font-size="11" text-anchor="middle" class="mut rv g2">sorun çıkar,</text><text x="170" y="102" font-size="11" text-anchor="middle" class="mut rv g2">merak artar</text>' +
        '<text x="288" y="88" font-size="11" text-anchor="middle" class="mut rv g3">sorun çözülür,</text><text x="288" y="102" font-size="11" text-anchor="middle" class="mut rv g3">sona bağlanır</text>' +
        '<rect x="4" y="118" width="160" height="52" rx="10" class="box rv g4"/><text x="84" y="139" font-size="13" text-anchor="middle" font-weight="700" class="rv g4">Hikâye</text><text x="84" y="158" font-size="11" text-anchor="middle" class="mut rv g4">kısa, tek olay</text>' +
        '<rect x="176" y="118" width="160" height="52" rx="10" class="box rv g4"/><text x="256" y="139" font-size="13" text-anchor="middle" font-weight="700" class="rv g4">Roman</text><text x="256" y="158" font-size="11" text-anchor="middle" class="mut rv g4">uzun, çok olay ve kişi</text></svg>',
      steps: [
        { s: 'Hikâyedeki olaylar rastgele dizilmez, birbirine bağlanır. Bu bağlı olaylar zincirine olay örgüsü denir.', on: '.g0' },
        { s: 'Girişte kişiler ve olayın geçtiği ortam tanıtılır.', on: '.g1' },
        { s: 'Gelişmede bir sorun ortaya çıkar ve büyür. Merak en çok burada artar.', on: '.g2', w: 600 },
        { s: 'Sonuçta sorun çözülür ya da olay bir sona bağlanır.', on: '.g3', w: 600 },
        { s: 'Roman da aynı yapıdadır. Farkı, hikâyenin genelde tek olay etrafında dönmesi, romanın ise uzun, çok olaylı ve çok kişili olmasıdır.', on: '.g4' },
        { s: 'Bir şıkta “olay örgüsü” sözünü görürsen hikâye ya da roman anlatılıyordur. Düşünce yazılarında olay örgüsü olmaz.',
          v: 'Bir şıkta olay örgüsü sözünü görürsen hikâye ya da roman anlatılıyordur. Düşünce yazılarında olay örgüsü olmaz.',
          h: '<div class="an-trap">“Olay örgüsü”, “kişiler arasında geçen olay” → <b>hikâye, roman</b>. Deneme ve makalede olay örgüsü yoktur.</div>' }
      ] },

    { t: 'Unsurları bul',
      steps: [{ s: 'Cümledeki hikâye unsurlarını bul: Her soruyu, cevap olan parçayla eşleştir.' }],
      ia: {
        tip: 'eslestir',
        q: '<p>“Ezan sesleri yükselirken Ayşe, babaannesinin avlusunda ilk kardan adamını yaptı.”<br>Her soruyu cümledeki cevabıyla eşleştir.</p>',
        solBaslik: 'Soru',
        sagBaslik: 'Cümledeki cevap',
        sol: ['Ne oldu?', 'Kim yaşadı?', 'Nerede geçti?', 'Ne zaman oldu?'],
        sag: ['kardan adam yaptı', 'Ayşe', 'babaannesinin avlusunda', 'ezan sesleri yükselirken'],
        hint: 'Zaman her zaman saat ya da tarihle verilmez. Olayın hangi an yaşandığını sezdiren parçayı ara.',
        why: 'Olay kardan adam yapmak, kişi Ayşe, yer babaannesinin avlusu. Zaman açıkça söylenmemiş ama “ezan sesleri yükselirken” sözüyle sezdirilmiş.'
      } },

    { t: 'Tuzak: sezdirilen zaman ve yer',
      steps: [
        { s: 'Burada çok dikkat et, son yıllarda LGS sınavında tam olarak bu soruldu.',
          h: '<div class="an-trap">Zaman ve yer çoğu zaman <b>açıkça söylenmez, sezdirilir</b>. Ayrıntı bolluğu, her unsurun var olduğunu göstermez.</div>' },
        { s: '“Gün doğumunu seyrederken” sözü bir zaman bildirir, ama ortada saat ya da tarih yok. Zaman sezdirilmiş.',
          h: '<div class="an-ex"><span class="an-l">“<span class="an-w">Gün doğumunu seyrederken</span> içimi bir huzur kapladı.” → <b>zaman var</b> (sezdirilmiş)</span></div>' },
        { s: 'Tersi de olur. Bir yıl yalılar, kaldırım taşları, daldan düşen sincap gibi çok zengin betimlemeli bir seçenekte zaman hiç yoktu.',
          h: '<div class="an-ex"><span class="an-l">“Boğaz’ın simgesi yalılar, kaldırım taşları, daldan düşen sincap…” → yer var, kişi var, ama <b>ne zaman?</b> <span class="an-bad-t">yok</span></span></div>' },
        { s: 'Bol yer adı ve ayrıntı öğrenciyi “her şey var” sanmaya itti. O yüzden her seçeneği dört soruyla tek tek tara.',
          h: '<div class="an-rule">Her seçenekte sor: <b>Ne oldu? Kim? Nerede? Ne zaman?</b></div>' }
      ] },

    { t: 'İki metin, bir eksik unsur',
      base: '<div class="an-ex rv m0"><span class="an-l" style="font-size:15px"><b>I.</b> Yıldızlar birer ikişer görünürken annemle kitapçıdan eve döndük.</span>' +
        '<span class="an-l" style="font-size:15px"><b>II.</b> Gün doğumunu seyrederken defterime son satırı yazdım.</span></div>' +
        '<svg class="an-svg" viewBox="0 0 340 170" role="img" aria-label="İki metinde kişi, olay, zaman ve yer unsurlarının karşılaştırması">' +
        '<text x="60" y="16" font-size="12" text-anchor="middle" class="mut rv k0">Unsur</text><text x="175" y="16" font-size="12" text-anchor="middle" font-weight="700" class="rv k0">I. metin</text><text x="285" y="16" font-size="12" text-anchor="middle" font-weight="700" class="rv k0">II. metin</text>' +
        '<rect x="4" y="24" width="332" height="30" rx="7" class="box rv k1"/><text x="60" y="44" font-size="13" text-anchor="middle" font-weight="700" class="rv k1">Kişi</text><text x="175" y="44" font-size="12" text-anchor="middle" class="rv k1">✓ ben, annem</text><text x="285" y="44" font-size="12" text-anchor="middle" class="rv k1">✓ ben</text>' +
        '<rect x="4" y="60" width="332" height="30" rx="7" class="box rv k2"/><text x="60" y="80" font-size="13" text-anchor="middle" font-weight="700" class="rv k2">Olay</text><text x="175" y="80" font-size="12" text-anchor="middle" class="rv k2">✓ eve dönüş</text><text x="285" y="80" font-size="12" text-anchor="middle" class="rv k2">✓ yazı yazmak</text>' +
        '<rect x="4" y="96" width="332" height="30" rx="7" class="box rv k3"/><text x="60" y="116" font-size="13" text-anchor="middle" font-weight="700" class="rv k3">Zaman</text><text x="175" y="116" font-size="12" text-anchor="middle" class="rv k3">✓ akşam (sezdirilmiş)</text><text x="285" y="116" font-size="12" text-anchor="middle" class="rv k3">✓ sabah</text>' +
        '<rect x="4" y="132" width="332" height="30" rx="7" class="boxa rv k4"/><text x="60" y="152" font-size="13" text-anchor="middle" font-weight="700" class="rv k4">Yer</text><text x="175" y="152" font-size="12" text-anchor="middle" class="rv k4">✓ kitapçı, ev</text><text x="285" y="152" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k4">✗ yok</text></svg>',
      steps: [
        { s: 'Son yıllarda yeni bir soru tipi geldi: İki metin verilir, yalnızca birinde bulunmayan hikâye unsuru sorulur.', on: '.m0' },
        { s: 'Çözüm tablo kurmak. Önce kişi: Birinci metinde anlatıcı ile annesi, ikincide anlatıcı var.', on: '.k0,.k1' },
        { s: 'Olay: Birinde eve dönmek, ötekinde yazı yazmak. İkisinde de var.', on: '.k2' },
        { s: '“Yıldızlar görünürken” akşamı, “gün doğumunu seyrederken” sabahı sezdiriyor. Zaman ikisinde de var.',
          v: 'Yıldızlar görünürken sözü akşamı, gün doğumunu seyrederken sözü sabahı sezdiriyor. Zaman ikisinde de var.', on: '.k3' },
        { s: 'Yer: Birinci metinde kitapçı ve ev var, ikincide hiçbir yer söylenmemiş. Cevap: yer!', on: '.k4', w: 400 }
      ] },

    { t: 'Hangi unsur eksik?',
      steps: [{ s: 'İki metni dört soruyla tara. Yalnızca bir metinde bulunmayan unsura dokun.' }],
      ia: {
        tip: 'gorselsec',
        q: '<p><b>I.</b> Sabah ezanıyla uyandım, mutfağa koşup annemin hazırladığı kahvaltıya oturdum.<br><b>II.</b> Okulun bahçesindeki çınarın altında Elif’le yeni kitabımızı konuştuk.</p><p>Hangi hikâye unsuru metinlerden <b>yalnızca birinde</b> yoktur?</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 104" role="group" aria-label="Dört hikâye unsuru">' +
          '<g data-b="u1" aria-label="Kişi"><rect x="6" y="6" width="158" height="42" rx="10" class="box"/><text x="85" y="32" text-anchor="middle" font-size="16">Kişi</text></g>' +
          '<g data-b="u2" aria-label="Olay"><rect x="176" y="6" width="158" height="42" rx="10" class="box"/><text x="255" y="32" text-anchor="middle" font-size="16">Olay</text></g>' +
          '<g data-b="u3" aria-label="Yer"><rect x="6" y="56" width="158" height="42" rx="10" class="box"/><text x="85" y="82" text-anchor="middle" font-size="16">Yer</text></g>' +
          '<g data-b="u4" aria-label="Zaman"><rect x="176" y="56" width="158" height="42" rx="10" class="box"/><text x="255" y="82" text-anchor="middle" font-size="16">Zaman</text></g></svg>',
        dogru: ['u4'],
        hint: 'Her metne ayrı ayrı “Ne zaman?” ve “Nerede?” diye sor. Saat yazmasa da bir vakti sezdiren söz zaman sayılır.',
        hintV: 'Her metne ayrı ayrı ne zaman ve nerede diye sor. Saat yazmasa da bir vakti sezdiren söz zaman sayılır.',
        why: 'Birinci metinde “sabah ezanıyla” zamanı sezdiriyor, mutfak da yeri veriyor. İkinci metinde yer (okul bahçesi) var ama ne zaman konuşulduğu yok: eksik unsur zaman.',
        whyV: 'Birinci metinde sabah ezanıyla sözü zamanı sezdiriyor, mutfak da yeri veriyor. İkinci metinde yer, yani okul bahçesi var ama ne zaman konuşulduğu yok: eksik unsur zaman.'
      } },

    { t: 'Anlatıcı: ben mi, o mu?',
      steps: [
        { s: 'Hikâyeyi kim anlatıyor? Bunu anlatıcı belirler. İki tür anlatıcı var.',
          h: '<table class="an-tbl"><tr><th>1. kişili (ben)</th><th>3. kişili (o)</th></tr>' +
             '<tr><td class="k1">Kapıyı açınca herkesin bana baktığını <span class="an-ek">gördüm</span>.</td><td class="k3">Selim sınıfa girince herkesin baktığını fark <span class="an-ek">etti</span>, yüzü kızardı.</td></tr>' +
             '<tr><td class="k1">olayın içinde; yalnız kendi gördüğünü bilir</td><td class="k3">olayın dışında; kişilerin iç dünyasını da anlatabilir</td></tr></table>' },
        { s: '1. kişili anlatıcı olayın içindedir. Fiiller “gördüm, yaptık” diye çekimlenir. Yalnızca kendi gördüğünü ve hissettiğini bilir.', v: 'Birinci kişili anlatıcı olayın içindedir. Fiiller gördüm, yaptık diye çekimlenir. Yalnızca kendi gördüğünü ve hissettiğini bilir.', mk: '.k1' },
        { s: '3. kişili anlatıcı ise olayın dışındadır. Fiiller “gördü, yaptılar” diye gelir. Kişilerin içinden geçenleri de anlatabilir.', v: 'Üçüncü kişili anlatıcı ise olayın dışındadır. Fiiller gördü, yaptılar diye gelir. Kişilerin içinden geçenleri de anlatabilir.', mk: '.k3' },
        { s: 'Dikkat: Metindeki konuşmalar anlatıcıyı değiştirmez. Tırnak dışındaki anlatma cümlelerinin fiil çekimine bak.',
          h: '<div class="an-tip">Anı ve otobiyografi <b>1. kişili</b>, biyografi <b>3. kişili</b> anlatılır.</div>' }
      ] },

    { t: 'Anlatıcı tuzakları',
      steps: [{ s: 'Anlatıcıyla ilgili dört ifade var. Her biri için Doğru ya da Yanlış seç.' }],
      ia: {
        tip: 'dogruyanlis',
        q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [{ m: '“Selim, ‘Ben yarın gelirim.’ dedi ve yürüyüp gitti.” cümlesinde anlatıcı birinci kişilidir.', d: false, a: '“Ben” tırnak içinde; anlatma fiilleri “dedi, gitti”: üçüncü kişili.' }, { m: 'Üçüncü kişili anlatıcı, kişilerin içinden geçenleri de anlatabilir.', d: true, a: 'Olayın dışındadır ama her şeyi bilebilir.' }, { m: 'Biyografi genellikle birinci kişili anlatıcıyla yazılır.', d: false, a: 'Biyografiyi başkası yazar: üçüncü kişili.' }, { m: '“Bahçeye çıkınca annemin beni çağırdığını duydum.” cümlesinde anlatıcı olayın içindedir.', d: true, a: '“Duydum”: birinci kişili, olayın içinde.' }],
        hint: 'Tırnak içindeki konuşmalara değil, tırnak dışındaki anlatma cümlelerinin fiil çekimine bak.',
        why: 'Konuşmalar anlatıcıyı değiştirmez; “dedi, gitti” diyen anlatıcı üçüncü kişilidir. Biyografi başkasının hayatını anlattığı için üçüncü kişili, anı ve otobiyografi ise birinci kişilidir.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdakilerin hangisinde hikâyenin <b>zaman</b> unsuru yoktur?</p>',
        c: ['Bayram sabahı Elif, dedesinin köydeki bahçesinde ağaçları suluyordu.', 'Akşam güneşi batarken Mehmet, iskelede oltasını denize salladı.', 'Kemal, Kapalıçarşı’nın taş döşeli dar sokaklarında, bakır tepsilerin parıltısı arasında dedesine hediye arıyordu.', 'Bir kış gecesi Zeynep, mutfakta annesiyle birlikte çorba pişirdi.'], a: 'C',
        hint: 'Her seçeneğe “Ne zaman?” diye sor. Bol ayrıntıya aldanma.', hintV: 'Her seçeneğe, ne zaman, diye sor. Bol ayrıntıya aldanma.',
        why: 'C’de yer (Kapalıçarşı), kişi (Kemal) ve olay (hediye aramak) ayrıntılı verilmiş ama ne zaman olduğu yok. A’da bayram sabahı, B’de akşam güneşi batarken, D’de bir kış gecesi zamanı bildiriyor.' },
      steps: [{ s: 'Şimdi sıra sende. Dört soruyla tara, sonra İşaretle’ye bas.' }] },

    { t: 'Olağanüstü olaylı türler',
      base: '<table class="an-tbl"><tr><th>Tür</th><th>Ayırt edici özellik</th></tr>' +
        '<tr class="rv o1"><td><b>Masal</b></td><td>dev, peri gibi olağanüstü varlıklar; zaman ve yer belirsiz; “Bir varmış bir yokmuş”</td></tr>' +
        '<tr class="rv o2"><td><b>Fabl</b></td><td>hayvanlar ve bitkiler insan gibi konuşur; sonunda bir ders verilir</td></tr>' +
        '<tr class="rv o3"><td><b>Efsane</b></td><td>bir yerin, adın nasıl ortaya çıktığını olağanüstü bir olaya bağlar</td></tr>' +
        '<tr class="rv o4"><td><b>Destan</b></td><td>bir milletin göç, savaş, kurtuluş gibi büyük olaylarını olağanüstü kahramanlarla anlatır</td></tr></table>',
      steps: [
        { s: 'Öyküleyici türlerin bir kısmında olağanüstü olaylar vardır. Önce onları ayıralım.' },
        { s: 'Masalda dev, peri, cadı gibi varlıklar olur. Zaman ve yer belirsizdir, sonunda genelde iyiler kazanır.', on: '.o1' },
        { s: 'Fablda hayvanlar ve bitkiler insan gibi konuşur. Tilki, karga, karınca… Sonunda da bir ders verilir.', v: 'Fablda hayvanlar ve bitkiler insan gibi konuşur. Tilki, karga, karınca. Sonunda da bir ders verilir.', on: '.o2' },
        { s: 'Efsane, bir yerin ya da adın nasıl ortaya çıktığını olağanüstü bir olaya bağlar. Gerçek bir yerle ilgilidir: “O günden beri bu göle… denir.”', v: 'Efsane, bir yerin ya da adın nasıl ortaya çıktığını olağanüstü bir olaya bağlar. Gerçek bir yerle ilgilidir: O günden beri bu göle şöyle denir, gibi.', on: '.o3' },
        { s: 'Destan ise bir milletin hayatını derinden etkileyen olayları anlatır. Oğuz Kağan, Ergenekon gibi.', on: '.o4' }
      ] },

    { t: 'Efsaneyi bul',
      steps: [{ s: 'Dört parçadan biri efsaneden alınmış. Ona dokun.' }],
      ia: {
        tip: 'gorselsec',
        q: '<p>Hangi parça bir <b>efsaneden</b> alınmış olabilir?</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 254" role="group" aria-label="Dört metin parçası"><g data-b="r1" aria-label="Bir varmış bir yokmuş, padişahın üç oğlu varmış."><rect x="4" y="6" width="332" height="54" rx="9" class="box"/><text x="14" y="28" font-size="14">Bir varmış bir yokmuş, padişahın</text><text x="14" y="48" font-size="14">üç oğlu varmış.</text></g><g data-b="r2" aria-label="Karga, ağzındaki peyniri tilkiye kaptırınca ders aldı."><rect x="4" y="68" width="332" height="54" rx="9" class="box"/><text x="14" y="90" font-size="14">Karga, ağzındaki peyniri tilkiye</text><text x="14" y="110" font-size="14">kaptırınca ders aldı.</text></g><g data-b="r3" aria-label="Kızın gözyaşları göl olmuş; o günden beri bu göle Gözyaşı Gölü denir."><rect x="4" y="130" width="332" height="54" rx="9" class="box"/><text x="14" y="152" font-size="14">Kızın gözyaşları göl olmuş; o günden</text><text x="14" y="172" font-size="14">beri bu göle Gözyaşı Gölü denir.</text></g><g data-b="r4" aria-label="Bozkurt, Türkleri Ergenekon’dan çıkarıp yeni yurda ulaştırdı."><rect x="4" y="192" width="332" height="54" rx="9" class="box"/><text x="14" y="214" font-size="14">Bozkurt, Türkleri Ergenekon’dan</text><text x="14" y="234" font-size="14">çıkarıp yeni yurda ulaştırdı.</text></g></svg>',
        dogru: ['r3'],
        hint: 'Efsane, olağanüstü bir olayı gerçek bir yerin ya da adın ortaya çıkışına bağlar.',
        why: 'Göl parçası, bir yerin adını olağanüstü bir olaya bağlıyor: efsane. Padişahlı parça masal, ders veren karga ile tilki fabl, Ergenekon’dan çıkış ise bir milletin hayatını anlatan destandır.'
      } },

    { t: 'Gerçek hayattan türler',
      base: '<table class="an-tbl"><tr><th>Tür</th><th>İpucu</th></tr>' +
        '<tr class="rv r1"><td><b>Anı</b></td><td>yazarın yaşadığı, üzerinden zaman geçmiş olay; “yıllar önce”</td></tr>' +
        '<tr class="rv r2"><td><b>Günlük</b></td><td>her gün, tarih atılarak, sıcağı sıcağına; “bugün”</td></tr>' +
        '<tr class="rv r3"><td><b>Gezi yazısı</b></td><td>gezilip görülen yer; tarihî, kültürel gözlemler</td></tr>' +
        '<tr class="rv r4"><td><b>Biyografi</b></td><td>bir kişinin hayatını <b>başkası</b> yazar; “doğdu, okudu”</td></tr>' +
        '<tr class="rv r5"><td><b>Otobiyografi</b></td><td>kişi kendi hayatını <b>kendisi</b> yazar; “doğdum, okudum”</td></tr>' +
        '<tr class="rv r6"><td><b>Mektup</b></td><td>hitap, tarih ve imza; “Sevgili…”</td></tr></table>',
      steps: [
        { s: 'Şimdi gerçek hayattan beslenen türlere geçelim.' },
        { s: 'Anı, yazarın bizzat yaşadığı olayları aradan zaman geçtikten sonra anlatmasıdır. Günlükte ise yaşananlar her gün, tarih atılarak yazılır.', on: '.r1,.r2' },
        { s: 'Gezi yazısında yazar gezip gördüğü bir yeri, oranın tarihini, kültürünü, insanlarını anlatır.', on: '.r3' },
        { s: 'Biyografide bir kişinin hayatını başkası yazar. Otobiyografide ise kişi kendi hayatını kendisi yazar.', on: '.r4,.r5' },
        { s: 'Mektupta da bir hitap, bir tarih ve bir imza bulunur.', on: '.r6' }
      ] },

    { t: '“Ben” anlatıyorsa hangi tür?',
      base: '<svg class="an-svg" viewBox="0 0 340 178" role="img" aria-label="Anı, günlük, otobiyografi ve biyografi karşılaştırması">' +
        '<g class="rv c1"><rect x="2" y="4" width="76" height="150" rx="9" class="box"/><text x="40" y="24" font-size="13" text-anchor="middle" font-weight="700">Anı</text>' +
        '<text x="40" y="54" font-size="15" text-anchor="middle" font-weight="700" class="acc">ben</text><text x="40" y="84" font-size="11" text-anchor="middle">hayatından</text><text x="40" y="98" font-size="11" text-anchor="middle">bir kesit</text><text x="40" y="128" font-size="11" text-anchor="middle" class="mut">yıllar sonra</text><text x="40" y="142" font-size="11" text-anchor="middle" class="mut">yazılır</text></g>' +
        '<g class="rv c2"><rect x="82" y="4" width="76" height="150" rx="9" class="box"/><text x="120" y="24" font-size="13" text-anchor="middle" font-weight="700">Günlük</text>' +
        '<text x="120" y="54" font-size="15" text-anchor="middle" font-weight="700" class="acc">ben</text><text x="120" y="84" font-size="11" text-anchor="middle">o günün</text><text x="120" y="98" font-size="11" text-anchor="middle">olayları</text><text x="120" y="128" font-size="11" text-anchor="middle" class="mut">tarihli,</text><text x="120" y="142" font-size="11" text-anchor="middle" class="mut">aynı gün</text></g>' +
        '<g class="rv c3"><rect x="162" y="4" width="96" height="150" rx="9" class="box"/><text x="210" y="24" font-size="13" text-anchor="middle" font-weight="700">Otobiyografi</text>' +
        '<text x="210" y="54" font-size="15" text-anchor="middle" font-weight="700" class="acc">ben</text><text x="210" y="84" font-size="11" text-anchor="middle">bütün hayat</text><text x="210" y="98" font-size="11" text-anchor="middle">doğumdan</text><text x="210" y="128" font-size="11" text-anchor="middle" class="mut">kendini</text><text x="210" y="142" font-size="11" text-anchor="middle" class="mut">yazar</text></g>' +
        '<g class="rv c4"><rect x="262" y="4" width="76" height="150" rx="9" class="box"/><text x="300" y="24" font-size="13" text-anchor="middle" font-weight="700">Biyografi</text>' +
        '<text x="300" y="54" font-size="15" text-anchor="middle" font-weight="700" class="acc">o</text><text x="300" y="84" font-size="11" text-anchor="middle">bütün hayat</text><text x="300" y="98" font-size="11" text-anchor="middle">doğumdan</text><text x="300" y="128" font-size="11" text-anchor="middle" class="mut">başkasını</text><text x="300" y="142" font-size="11" text-anchor="middle" class="mut">yazar</text></g>' +
        '<text x="170" y="172" font-size="12" text-anchor="middle" font-weight="700" class="acc rv c5">“Ben” görünce: kapsama ve tarihe bak!</text></svg>',
      steps: [
        { s: 'Anı, yazarın hayatından bir kesittir. Üzerinden zaman geçtikten sonra, birinci kişi ağzından anlatılır.', v: 'Anı, yazarın hayatından bir kesittir. Üzerinden zaman geçtikten sonra, birinci kişi ağzından anlatılır.', on: '.c1' },
        { s: 'Günlükte de anlatıcı “ben”dir. Ama o günün olayları, aynı gün ve tarih atılarak yazılır.', v: 'Günlükte de anlatıcı bendir. Ama o günün olayları, aynı gün ve tarih atılarak yazılır.', on: '.c2' },
        { s: 'Otobiyografide yazar, doğumundan başlayarak bütün hayatını kendisi anlatır.', on: '.c3' },
        { s: 'Biyografi de bütün hayatı anlatır, ama onu başkası yazar. Anlatıcı üçüncü kişidir: “doğdu, okudu”.', v: 'Biyografi de bütün hayatı anlatır, ama onu başkası yazar. Anlatıcı üçüncü kişidir: doğdu, okudu.', on: '.c4' },
        { s: 'Yani anlatıcı “ben” diye hemen anı deme. Bir kesit mi, bütün hayat mı? Tarih atılmış mı? Bunlara bak.', v: 'Yani anlatıcı ben diye hemen anı deme. Bir kesit mi, bütün hayat mı? Tarih atılmış mı? Bunlara bak.', on: '.c5' }
      ] },

    { t: 'Hangi tür?',
      steps: [{ s: 'Sekiz metin parçasını türlerine göre kutulara yerleştir. Önce parçaya, sonra kutusuna dokun.' }],
      ia: {
        tip: 'grup',
        q: '<p>Her parça hangi türden alınmış olabilir?</p>',
        gruplar: ['Anı', 'Günlük', 'Gezi yazısı', 'Biyografi'],
        ogeler: [{ m: '3 Ocak. Bugün kar yağdı, okullar tatil edildi.', g: 1 }, { m: 'Yıllar önce mahallemizdeki bakkala her sabah ekmek almaya giderdim.', g: 0 }, { m: 'Safranbolu’ya varınca ilk iş eski konakların arasında dolaştık.', g: 2 }, { m: 'Mimar Sinan, Kayseri’nin Ağırnas köyünde doğdu.', g: 3 }, { m: '12 Mart, Perşembe. Tiyatro provası bugün çok uzun sürdü.', g: 1 }, { m: 'Çocukluğumun geçtiği köye otuz yıl sonra dönünce gözlerim doldu.', g: 0 }, { m: 'Kapadokya’da balonla süzülürken peri bacalarını kuşbakışı gördük.', g: 2 }, { m: 'Cahit Arf, matematik çalışmalarıyla dünyaca tanındı.', g: 3 }],
        hint: 'Tarih atılmış mı? Yazar kendi yaşadığını mı anlatıyor, yoksa başkasının hayatını mı? Bir yeri gezip görüyor mu?',
        why: 'Tarihli kayıtlar günlüktür. Yazarın yıllar sonra anlattığı kendi yaşantısı anı, gezip görülen yerler gezi yazısı, başka birinin hayatı ise biyografidir.'
      } },

    { t: 'Tuzak: yer var diye gezi yazısı olmaz',
      steps: [
        { s: 'Bir çıkmış soruda bir kasaba istasyonu çok ayrıntılı anlatılıyordu. Çeldirici olarak gezi yazısı ve biyografi verildi.' },
        { s: 'Ama metinde şöyle bir cümle vardı. Şimdi şuna bir bakalım.',
          h: '<div class="an-ex"><span class="an-l">“<span class="an-w">Ben de</span> tezkere alıp gelen ağabeyimi <span class="an-w">burada beklemiştim</span>.”</span><span class="an-l">→ yazarın kendi yaşadığı + üzerinden yıllar geçmiş olay = <b>anı</b></span></div>' },
        { s: 'Yazar kendi yaşadığı, üzerinden yıllar geçmiş bir olayı anlatıyor. Demek ki bu bir anı.', mk: '.an-ex .an-w' },
        { s: 'Kural şu: Bir yer anlatılıyor diye metin gezi yazısı olmaz. Gezi yazısında yazar o yeri gezip görür.',
          h: '<div class="an-trap">Yer betimlemesi ≠ gezi yazısı. Önce sor: Yazar burayı <b>gezmeye mi</b> gelmiş, yoksa <b>yaşadığı bir anıyı</b> mı anlatıyor?</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Yıllar önce, ilkokula başladığım ilk gün, babamın elini bir an bile bırakmamıştım. Okulun bahçesindeki o koca çınar ve öğretmenimin güler yüzü bugün hâlâ gözümün önünde.</p><p>Bu metin aşağıdaki türlerin hangisine örnektir?</p>',
        c: ['Gezi yazısı', 'Anı', 'Biyografi', 'Günlük'], a: 'B',
        hint: 'Anlatıcı kim, olay ne zaman yaşanmış? “Yıllar önce” ve “bırakmamıştım” sana ne söylüyor?',
        why: 'Yazar kendi yaşadığı bir olayı, aradan yıllar geçtikten sonra 1. kişi ağzından anlatıyor: Bu bir anıdır. Okul bahçesinin anlatılması onu gezi yazısı yapmaz; tarih atılmadığı için günlük, başkasının hayatı olmadığı için biyografi değildir.',
        whyV: 'Yazar kendi yaşadığı bir olayı, aradan yıllar geçtikten sonra birinci kişi ağzından anlatıyor: Bu bir anıdır. Okul bahçesinin anlatılması onu gezi yazısı yapmaz; tarih atılmadığı için günlük, başkasının hayatı olmadığı için de biyografi değildir.' },
      steps: [{ s: 'Metni dikkatle oku ve türünü seç.' }] },

    { t: 'Bilgilendirici türler',
      base: '<table class="an-tbl"><tr><th>Tür</th><th>Ayırt edici özellik</th></tr>' +
        '<tr class="rv b1"><td><b>Makale</b></td><td>düşünceyi kanıtlar; veri, araştırma, nesnel dil</td></tr>' +
        '<tr class="rv b2"><td><b>Deneme</b></td><td>kişisel düşünce; kanıtlamadan, kendi kendine konuşur gibi, samimi</td></tr>' +
        '<tr class="rv b3"><td><b>Söyleşi</b></td><td>deneme gibi samimi ama okura doğrudan seslenir</td></tr>' +
        '<tr class="rv b4"><td><b>Fıkra</b></td><td>gazetede güncel bir olayı kısa, çoğu zaman esprili yorumlar</td></tr>' +
        '<tr class="rv b5"><td><b>Haber</b></td><td>güncel olayı yorumsuz, 5N1K ile bildirir</td></tr>' +
        '<tr class="rv b6"><td><b>Röportaj / Mülakat</b></td><td>görüşme + gözlem / uzmanla soru-cevap</td></tr></table>',
      steps: [
        { s: 'Gelelim düşünce aktaran türlere. LGS’de asıl zorluk burada.', v: 'Gelelim düşünce aktaran türlere. Asıl zorluk burada.' },
        { s: 'Makale bir düşünceyi kanıtlamak için yazılır. Veriler, araştırmalar, nesnel ve ciddi bir dil kullanır.', on: '.b1' },
        { s: 'Deneme ise yazarın kişisel düşünceleridir. Kanıtlama amacı gütmez, kendi kendine konuşur gibi samimi bir dille yazılır.', on: '.b2' },
        { s: 'Söyleşi de deneme gibi samimidir. Farkı şu: Yazar okurla sohbet eder, ona doğrudan seslenir.', on: '.b3' },
        { s: 'Fıkra, gazetedeki köşe yazısıdır. Güncel bir olayı yorumlar. Nasreddin Hoca fıkralarıyla karıştırma, onlar ayrı bir şey.', on: '.b4' },
        { s: 'Haber yorum katmadan bilgi verir. Röportajda görüşme ve gözlem, mülakatta uzmanla soru-cevap vardır.', on: '.b5,.b6' }
      ] },

    { t: 'Haber ve eleştiri',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Haberin 5N1K soruları ve eleştiri türü">' +
        '<g class="rv n1"><rect x="4" y="6" width="104" height="34" rx="8" class="box"/><text x="56" y="28" font-size="14" text-anchor="middle" font-weight="700">Ne?</text>' +
        '<rect x="118" y="6" width="104" height="34" rx="8" class="box"/><text x="170" y="28" font-size="14" text-anchor="middle" font-weight="700">Nerede?</text>' +
        '<rect x="232" y="6" width="104" height="34" rx="8" class="box"/><text x="284" y="28" font-size="14" text-anchor="middle" font-weight="700">Ne zaman?</text></g>' +
        '<g class="rv n2"><rect x="4" y="46" width="104" height="34" rx="8" class="box"/><text x="56" y="68" font-size="14" text-anchor="middle" font-weight="700">Nasıl?</text>' +
        '<rect x="118" y="46" width="104" height="34" rx="8" class="box"/><text x="170" y="68" font-size="14" text-anchor="middle" font-weight="700">Neden?</text>' +
        '<rect x="232" y="46" width="104" height="34" rx="8" class="boxa"/><text x="284" y="68" font-size="14" text-anchor="middle" font-weight="700">Kim?</text></g>' +
        '<text x="170" y="104" font-size="12" text-anchor="middle" class="acc rv n3">Haber nesneldir: yorum, “bence”, ünlem yok.</text>' +
        '<rect x="4" y="118" width="332" height="76" rx="10" class="boxa rv n4"/><text x="170" y="142" font-size="14" text-anchor="middle" font-weight="700" class="rv n4">Eleştiri</text>' +
        '<text x="170" y="162" font-size="12" text-anchor="middle" class="rv n4">Bir eseri (kitap, film, sergi) olumlu ve</text><text x="170" y="180" font-size="12" text-anchor="middle" class="rv n4">olumsuz yönleriyle değerlendirir.</text></svg>',
      steps: [
        { s: 'Habere biraz daha yakından bakalım. Haber, güncel bir olayı belli sorulara cevap vererek bildirir: Ne oldu, nerede, ne zaman?', on: '.n1' },
        { s: 'Nasıl, neden ve kim sorularıyla birlikte altı soru olur. Bunlara kısaca 5N1K denir.', v: 'Nasıl, neden ve kim sorularıyla birlikte altı soru olur. Bunlara kısaca beş ne bir ka denir.', on: '.n2' },
        { s: 'Haber nesneldir. İçinde yazarın yorumu, “bence” sözü, ünlem ya da abartı bulunmaz.', v: 'Haber nesneldir. İçinde yazarın yorumu, bence sözü, ünlem ya da abartı bulunmaz.', on: '.n3' },
        { s: 'Bir tür daha: Eleştiri, bir kitabı, filmi ya da sergiyi hem olumlu hem olumsuz yönleriyle değerlendirir. “Romanın en güçlü yanı… ancak…” gibi.',
          v: 'Bir tür daha: Eleştiri, bir kitabı, filmi ya da sergiyi hem olumlu hem olumsuz yönleriyle değerlendirir. Romanın en güçlü yanı şu, ancak şurası aksıyor, gibi.', on: '.n4' }
      ] },

    { t: 'Türün adını yerleştir',
      steps: [{ s: 'Her boşluğa uygun türün adını yerleştir. Benzer türlere dikkat!' }],
      ia: {
        tip: 'bosluk',
        q: '<p>Boşluklara uygun tür adlarını yerleştir.</p>',
        metin: 'Gazetedeki köşesinde dünkü maçı yorumlayan yazar bir [_] yazmıştır.<br>Bir uzmanla soru-cevap biçiminde yapılan görüşme [_] adını alır.<br>Bir düşünceyi verilerle kanıtlamaya çalışan yazı ise [_] olur.',
        secenek: ['fıkra', 'haber', 'mülakat', 'röportaj', 'makale', 'deneme'],
        cevap: ['fıkra', 'mülakat', 'makale'],
        hint: 'Yorum katılıyorsa haber değildir. Uzmanla soru-cevap ile görüşme ve gözlemi ayır. Kanıt ve veri varsa deneme değildir.',
        why: 'Güncel bir olayı yorumlayan köşe yazısı fıkradır; haber yorum katmaz. Uzmanla soru-cevap mülakattır; röportajda görüşmenin yanında gözlem de vardır. Verilerle kanıtlama ise makalenin işidir.'
      } },

    { t: 'Denemeyi komşularından ayır',
      base: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="Deneme ayırt etme akışı">' +
        '<rect x="10" y="4" width="262" height="30" rx="8" class="box rv a1"/><text x="141" y="24" font-size="12" text-anchor="middle" font-weight="700" class="rv a1">Kanıt, veri, araştırma var mı?</text>' +
        '<path class="st dr a1" d="M272 19 H300 V40"/><text x="306" y="56" font-size="12" text-anchor="middle" font-weight="700" class="acc rv a1">Makale</text>' +
        '<path class="st dr a2" d="M141 34 V54"/><text x="152" y="48" font-size="10" class="mut rv a2">hayır</text>' +
        '<rect x="10" y="54" width="262" height="30" rx="8" class="box rv a2"/><text x="141" y="74" font-size="12" text-anchor="middle" font-weight="700" class="rv a2">Güncel bir olay mı yorumlanıyor?</text>' +
        '<path class="st dr a2" d="M272 69 H300 V90"/><text x="306" y="106" font-size="12" text-anchor="middle" font-weight="700" class="acc rv a2">Fıkra</text>' +
        '<path class="st dr a3" d="M141 84 V104"/><text x="152" y="98" font-size="10" class="mut rv a3">hayır</text>' +
        '<rect x="10" y="104" width="262" height="30" rx="8" class="box rv a3"/><text x="141" y="124" font-size="12" text-anchor="middle" font-weight="700" class="rv a3">Okura doğrudan sesleniyor mu?</text>' +
        '<path class="st dr a3" d="M272 119 H300 V140"/><text x="306" y="156" font-size="12" text-anchor="middle" font-weight="700" class="acc rv a3">Söyleşi</text>' +
        '<path class="st dr a4" d="M141 134 V160"/><text x="152" y="150" font-size="10" class="mut rv a4">hayır</text>' +
        '<rect x="51" y="160" width="180" height="46" rx="10" class="boxa rv a4"/><text x="141" y="181" font-size="15" text-anchor="middle" font-weight="700" class="rv a4">Deneme</text><text x="141" y="198" font-size="11" text-anchor="middle" class="mut rv a4">samimi, öznel, kanıtsız</text></svg>',
      steps: [
        { s: 'Çıkmış yedi sorunun dördünün cevabı deneme oldu. O yüzden denemeyi komşularından ayırmak bu konunun anahtarı.' },
        { s: 'İlk soru: Metinde kanıt, veri, araştırma var mı? Varsa makale.', on: '.a1' },
        { s: 'Yoksa ikinci soru: Güncel bir olay mı yorumlanıyor? Öyleyse fıkra.', on: '.a2' },
        { s: 'Değilse üçüncü soru: Yazar okura doğrudan sesleniyor mu? “Siz de fark etmişsinizdir, değil mi?” gibi. Öyleyse söyleşi.', v: 'Değilse üçüncü soru: Yazar okura doğrudan sesleniyor mu? Siz de fark etmişsinizdir, değil mi, gibi. Öyleyse söyleşi.', on: '.a3' },
        { s: 'Hiçbiri yoksa ve dil samimi, öznelse, işte bu bir deneme.', on: '.a4' }
      ] },

    { t: 'Deneme tuzakları',
      steps: [
        { s: 'Şimdi denemeyle ilgili üç büyük tuzağa bakalım.',
          h: '<div class="an-trap"><b>1. Geçmişten söz eden deneme:</b> “Bizim zamanımızda şiir…” diye başlıyor diye <b>anı</b> değildir. Belli bir olay ve “ben şunu yaşadım” yoksa, yazar geçmişle bugünü karşılaştırıp düşüncesini söylüyordur.</div>' },
        { s: 'Birincisi: Metin geçmişten söz ediyor diye anı sanma. Yazar belli bir olayı anlatmıyor, geçmişle bugünü karşılaştırıp kendi düşüncesini söylüyorsa bu denemedir.', mk: '.an-trap' },
        { s: 'İkincisi: “Bunun sebebi” diye bir açıklama yapılıyor diye metin bilimsel olmaz. Veri ve kanıt yoksa, üstelik coşkulu öznel cümleler varsa bu yine denemedir.',
          h: '<div class="an-trap"><b>2. Neden-sonuç ≠ bilimsel:</b> Veri, araştırma yoksa “bilimsel gerçekliğe uygun” şıkkı yanlıştır.</div>' },
        { s: 'Üçüncüsü: Soru soran deneme. Yazar soruları kendi kendine soruyor, okura seslenmiyorsa bu söyleşi değil, denemedir.',
          h: '<div class="an-trap"><b>3. Soru soran deneme:</b> “Korku mu? Alışkanlık mı?” Yazar <b>kendine</b> soruyor, “kanımca” diyor → deneme. Söyleşi için okura hitap gerekir.</div>' }
      ] },

    { t: 'Denemede olmayanları ele',
      steps: [{ s: 'Denemenin taşımadığı özellikleri bul ve ele.' }],
      ia: {
        tip: 'eleme',
        q: '<p>Aşağıdakilerden <b>denemede bulunmayan</b> özellikleri ele.</p>',
        ogeler: ['Samimi, içten bir dil', 'Kişisel düşünce', 'Veri ve istatistik', 'Kanıtlama çabası', 'Kendi kendine soru sorma', 'Okura “siz” diye seslenme'],
        ele: [2, 3, 5],
        hint: 'Denemenin komşularını düşün: Kanıt ve veri hangi türün, okurla sohbet hangi türün işidir?',
        why: 'Veri ve kanıtlama çabası makaleye, okura “siz” diye seslenmek söyleşiye aittir. Deneme samimi bir dille kişisel düşünce anlatır ve yazar soruları kendi kendine sorabilir.'
      } },

    { t: 'Ara soru', cp: {
        q: '<p>Bana öyle geliyor ki insan, en çok yalnız kaldığında kendini tanır. Kalabalıklar içinde başkalarının sesine o kadar alışırız ki kendi sesimizi duymaz oluruz. Belki de bu yüzden yalnızlıktan korkarız; kim bilir?</p><p>Bu metnin türüyle ilgili aşağıdakilerden hangisi <b>doğrudur</b>?</p>',
        c: ['Bir düşünce, veriler ve araştırmalarla kanıtlanmaya çalışılmıştır.', 'Yazar, kişisel düşüncelerini kanıtlama amacı gütmeden samimi bir dille anlatmıştır.', 'Güncel bir olay esprili bir dille yorumlanmıştır.', 'Yazarın başından geçen bir olay, aradan zaman geçtikten sonra aktarılmıştır.'], a: 'B',
        hint: 'Metinde veri var mı, güncel bir olay var mı, yaşanmış bir olay var mı? Hiçbiri yoksa ve dil öznelse…',
        why: '“Bana öyle geliyor ki”, “belki de”, “kim bilir” sözleri kişisel, kesinlik taşımayan bir düşünceyi samimi bir dille anlatıyor: deneme. A makaleyi, C fıkrayı, D anıyı tarif ediyor.' },
      steps: [{ s: 'Deneme akışını hatırla ve seç.' }] },

    { t: 'Çözüm yolu',
      steps: [
        { s: 'Hepsini bir çözüm yoluna bağlayalım.',
          h: '<div class="an-ex"><span class="an-l rv y1"><b>1.</b> Olay mı, düşünce mi?</span>' +
             '<span class="an-l rv y2"><b>2. Olay varsa:</b> olağanüstülük var mı? anlatıcı “ben” mi? tarih atılmış mı? bütün hayat mı? gezilen yer mi?</span>' +
             '<span class="an-l rv y3"><b>3. Düşünce varsa:</b> kanıt var mı? güncel olay var mı? okura sesleniyor mu? Hiçbiri yoksa → deneme.</span>' +
             '<span class="an-l rv y4"><b>4.</b> Şıkta tür adı yoksa her şıkkın hangi türü tarif ettiğini kenara yaz.</span></div>' },
        { s: 'Önce sor: Metinde olay mı var, düşünce mi?', on: '.y1' },
        { s: 'Olay varsa olağanüstülüğe, anlatıcıya, tarihe ve anlatılan hayata bak.', on: '.y2' },
        { s: 'Düşünce varsa kanıt, güncel olay ve okura seslenme var mı diye bak. Hiçbiri yoksa deneme.', on: '.y3' },
        { s: 'Şıklarda tür adı yoksa her şıkkın hangi türü tarif ettiğini kenara yaz. “Bilimsel gerçeklik” makale, “başından geçen olay” anıdır.', on: '.y4' },
        { s: 'Bu kadar! Artık metinlerin kimliğini çok daha kolay tanıyacaksın. Hadi sorularla pekiştir!' }
      ] }
  ]
};
