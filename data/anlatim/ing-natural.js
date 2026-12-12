/* Adım Adım Anlatım · İngilizce · 10. Ünite Natural Forces (biçim: tools/ANLATIM.md)
   Altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i>; tools/anlatim_ses.py İngilizce sesle okur. */
(function () {
  var L = {
  title: 'Natural Forces: Doğal Afetler ve Tahminler',
  desc: 'Doğal afet adları ve tanımları, karıştırılan ikililer, afet fiilleri, depremden önce–sırasında–sonra, afet çantası, should / must / mustn’t ile kurallar, will / might / be going to ile tahmin ve cevapları, because / because of / so ile neden–sonuç, insan kaynaklı afetler ve küresel ısınma.',
  ozet: [
    'earthquake · tsunami (çoğunlukla deniz altı depreminden) · flood ↔ <b>drought</b> (uzun süre yağmursuzluk) · landslide (toprak, çamur, kaya) ↔ <b>avalanche</b> (kar) · hurricane (okyanus, büyük, günlerce) ↔ tornado (kara, küçük, dakikalar) · wildfire.',
    'Afet fiilleri: shake–shook, collapse, destroy, erupt, spread, hit–hit, strike–struck, survive (survivor), rescue, evacuate.',
    'Deprem sırasında: <b>Drop, Cover, Hold on</b>. Pencerelerden uzak dur, asansör kullanma, sarsıntı sürerken dışarı koşma. Sonra merdivenle çık, toplanma alanına git.',
    'Afet çantası: bottled water, canned food, torch + batteries, whistle (enkazda sesini duyurmak), first aid kit, battery radio.',
    'Tavsiye: should / shouldn’t · zorunluluk: must / have to · yasak: mustn’t. Selde akan suya girme, fırtınada ağaç altında durma.',
    'Tahmin: will definitely (100%) › will probably (≈80%) › might / may / could (≈50%) › probably won’t › definitely won’t. be going to = şu anki kanıta dayalı (Look at those clouds! It’s going to rain).',
    'Cevaplar: It’s quite likely · I hope so (olumlu) ↔ I doubt it · I don’t think so · No way! (olumsuz).',
    '<b>because</b> + cümle · <b>because of / due to</b> + isim · <b>so</b> / as a result + sonuç · cause / lead to + sonuç. deforestation → landslide, flood · carelessness → wildfire.',
    'Bu üniteden 2018–2026 LGS’lerinde soru gelmedi; becerileri (afiş, grafik, diyalog, tahmin, neden–sonuç) diğer ünite sorularında da işe yarar.'
  ],
  scenes: [
    { t: 'Natural Forces ünitesine giriş',
      steps: [
        { s: 'Onuncu ve son ünite [[Natural Forces]], yani doğal güçler. Doğal afetler, afete hazırlık, tahminler ve neden sonuç ilişkisi.',
          h: '<div class="an-grid"><div><b>Afetler</b>earthquake, flood, drought</div><div><b>Hazırlık</b>Drop, Cover, Hold on</div><div><b>Tahmin</b>will, might, going to</div></div>' },
        { s: 'Dürüst olalım: 2018 ile 2026 arasındaki LGS’lerde bu üniteden hiç soru gelmedi. Ama buradaki beceriler diğer sorularda da işine yarar.',
          h: '<div class="an-tip">Bu üniteden çıkmış soru yok; LGS 2027 kapsamı için MEB’in o yılki duyurusuna bakmak gerekir.</div>' }
      ] },

    { t: 'Doğal afetler',
      base: '<div class="an-grid"><div class="rv g1"><b>Earth &amp; sea</b>earthquake · volcanic eruption · tsunami · landslide</div><div class="rv g2"><b>Wind & storms</b>hurricane · tornado · thunderstorm · blizzard</div><div class="rv g3"><b>Water, snow &amp; fire</b>flood · drought · heatwave · avalanche · wildfire</div></div>',
      steps: [
        { s: 'Yer ve denizle ilgili olanlar: [[earthquake]] deprem, [[volcanic eruption]] yanardağ patlaması, [[tsunami]] ve [[landslide]] heyelan.', on: '.g1' },
        { s: 'Rüzgâr ve fırtınalar: [[hurricane]] kasırga, [[tornado]] hortum, [[thunderstorm]] gök gürültülü fırtına, [[blizzard]] tipi.', on: '.g2' },
        { s: 'Su ve ateş: [[flood]] sel, [[drought]] kuraklık, [[heatwave]] sıcak hava dalgası, [[avalanche]] çığ, [[wildfire]] orman yangını.', on: '.g3' }
      ] },

    { t: 'Tanımlardan afeti bul',
      base: '<table class="an-tbl"><tr><th>Word</th><th>İngilizce tanım</th></tr>' +
        '<tr class="rv d1"><td><b>earthquake</b></td><td>a sudden shaking of the ground</td></tr>' +
        '<tr class="rv d2"><td><b>tsunami</b></td><td>a series of huge sea waves, usually caused by an earthquake under the sea</td></tr>' +
        '<tr class="rv d3"><td><b>flood</b></td><td>a lot of water covers land that is usually dry</td></tr>' +
        '<tr class="rv d4"><td><b>drought</b></td><td>a long period with little or no rain</td></tr>' +
        '<tr class="rv d5"><td><b>avalanche</b></td><td>a large mass of snow falls down a mountain</td></tr></table>',
      steps: [
        { s: 'Sorular kelimeyi değil, tanımını verebilir. [[An earthquake is a sudden shaking of the ground.]]', on: '.d1' },
        { s: '[[A tsunami is a series of huge sea waves, usually caused by an earthquake under the sea.]]', on: '.d2' },
        { s: '[[A flood]]: normalde kuru olan karayı çok fazla su kaplar.', on: '.d3' },
        { s: '[[A drought]]: çok az ya da hiç yağmur yağmayan uzun bir dönem.', on: '.d4' },
        { s: '[[An avalanche]]: büyük bir kar kütlesinin dağdan aşağı kayması.', on: '.d5' }
      ] },

    { t: 'Tanımdan afeti bul',
      steps: [{ s: 'Her tanımı doğru afetle eşleştir. Önce tanıma, sonra afetin adına dokun.' }],
      ia: { tip: 'eslestir', q: '<p>Her tanımı afetiyle eşleştir.</p>', solBaslik: 'Tanım', sagBaslik: 'Afet',
        sol: ['shaking of the ground', 'huge sea waves', 'no rain for months', 'snow slides down', 'mud and rocks slide', 'water covers dry land'],
        sag: ['earthquake', 'tsunami', 'drought', 'avalanche', 'landslide', 'flood'],
        hint: 'Kayan şey kar mı, toprak mı? Su çok mu fazla, yoksa hiç mi yok? Böyle düşünerek eşleştir.',
        why: 'Yerin aniden sarsılması [[earthquake]], dev dalgalar [[tsunami]], aylarca yağmur yağmaması [[drought]]. Kar kayarsa [[avalanche]], toprak ve kaya kayarsa [[landslide]]. Kuru karayı su kaplarsa [[flood]].' } },

    { t: 'Karıştırılan ikililer',
      steps: [
        { s: 'Şimdi dikkat. Çığ ve heyelan karışır. [[Avalanche]] karın kaymasıdır, [[landslide]] ise toprak, çamur ve kayanın.',
          h: '<table class="an-tbl"><tr class="rv k1"><td><b>avalanche</b> = kar kayar</td><td><b>landslide</b> = toprak, çamur, kaya kayar</td></tr>' +
             '<tr class="rv k2"><td><b>hurricane</b> = okyanusta, çok büyük, günlerce</td><td><b>tornado</b> = karada, küçük, dakikalar</td></tr>' +
             '<tr class="rv k3"><td><b>flood</b> = çok fazla su</td><td><b>drought</b> = susuzluk</td></tr></table>', on: '.k1' },
        { s: '[[Hurricane]] sıcak okyanus üzerinde oluşur, çok büyüktür ve günlerce sürer. [[Tornado]] genelde karada, küçük ve kısa süreli.', on: '.k2' },
        { s: '[[Flood]] çok fazla su, [[drought]] ise susuzluk. [[The river dried up]] ya da [[crops died]] görürsen bu kuraklık.', on: '.k3' },
        { s: 'Ve [[tsunami]] bir sonuçtur. Sebebi genellikle deniz altındaki depremdir.',
          h: '<svg class="an-svg" viewBox="0 0 340 52" role="img" aria-label="Tsunami neden sonuç zinciri">' +
            '<rect x="2" y="4" width="98" height="44" rx="8" class="box"/><text x="51" y="22" font-size="11.5" font-weight="700" text-anchor="middle">earthquake</text><text x="51" y="38" font-size="11.5" text-anchor="middle">under the sea</text>' +
            '<path class="st" d="M102 26 L118 26 m-6 -5 l6 5 l-6 5"/>' +
            '<rect x="121" y="4" width="98" height="44" rx="8" class="box"/><text x="170" y="22" font-size="11.5" font-weight="700" text-anchor="middle">huge</text><text x="170" y="38" font-size="11.5" text-anchor="middle">sea waves</text>' +
            '<path class="st" d="M221 26 L237 26 m-6 -5 l6 5 l-6 5"/>' +
            '<rect x="240" y="4" width="98" height="44" rx="8" class="boxa"/><text x="289" y="22" font-size="11.5" font-weight="700" text-anchor="middle" class="acc">tsunami</text><text x="289" y="38" font-size="11.5" text-anchor="middle">hits the coast</text></svg>' }
      ] },

    { t: 'İkilileri ayırt et',
      steps: [{ s: 'Karıştırılan afetlerle ilgili her ifadeye karar ver: doğru mu, yanlış mı?' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: 'A hurricane usually forms over land and lasts a few minutes.', d: false, a: 'Bu tornado; hurricane sıcak okyanusta oluşur, günlerce sürer.' },
          { m: 'In an avalanche, snow slides down a mountain.', d: true, a: 'avalanche = çığ.' },
          { m: 'A tsunami is usually caused by an earthquake under the sea.', d: true, a: 'Tsunami bir sonuçtur.' },
          { m: '“The river dried up and crops died.” → a flood', d: false, a: 'Susuzluk: drought.' }],
        hint: 'Kasırga ile hortumun yerini ve süresini düşün. Nehir kuruduysa su fazla mı, az mı?',
        why: 'Karada oluşan kısa süreli fırtına [[hurricane]] değil, [[tornado]] olur. Çığda kar kayar, tsunamiye çoğunlukla deniz altı depremi yol açar. Nehrin kuruması ise [[drought]].' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>News:</b> There has been no rain in the region for eight months. The rivers dried up and most of the crops died. Farmers are worried about the coming year.</p><p>Which natural disaster is the news about?</p>',
        c: ['Flood', 'Drought', 'Avalanche', 'Landslide'], a: 'B',
        hint: 'Aylardır yağmur yok, nehirler kurumuş. Bu çok su mu, yoksa susuzluk mu?',
        why: 'Sekiz aydır yağmur yok, nehirler kurumuş ve ürünler ölmüş. Bu uzun süreli yağmursuzluk, yani [[drought]].' },
      steps: [{ s: 'Haberin anahtar ifadelerini bul.' }] },

    { t: 'Afet fiilleri ve geçmiş zaman',
      steps: [
        { s: 'Haberler ve tanık anlatımları geçmiş zamandadır. [[The earthquake happened at 4 a.m. The ground shook for forty seconds.]]',
          h: '<div class="an-ex"><span class="an-l">The ground <b>shook</b> for 40 seconds.</span><span class="an-l">Some old buildings <b>collapsed</b>.</span><span class="an-l">Rescue teams <b>found</b> survivors under the ruins.</span></div>' },
        { s: '[[Some old buildings collapsed.]] [[Rescue teams found survivors under the ruins.]]' },
        { s: 'Önemli fiiller: [[collapse]] çökmek, [[destroy]] yok etmek, [[rescue]] kurtarmak, [[evacuate]] tahliye etmek, [[survive]] hayatta kalmak.',
          h: '<table class="an-tbl"><tr><td>shake → <b>shook</b></td><td>strike → <b>struck</b></td><td>hit → <b>hit</b></td></tr><tr><td>spread → <b>spread</b></td><td>fall → <b>fell</b></td><td>blow → <b>blew</b></td></tr></table>' },
        { s: 'Düzensiz geçmiş hâller: [[shake, shook]], [[strike, struck]], [[fall, fell]], [[blow, blew]].' }
      ] },

    { t: 'Düzensiz geçmiş hâller',
      steps: [{ s: 'Afet haberlerinden üç cümle. Boşlukları fiillerin doğru geçmiş hâlleriyle doldur. Düzensiz fiillere dikkat!' }],
      ia: { tip: 'bosluk', q: '<p>Haber cümlelerini tamamla.</p>',
        metin: 'The ground [_] for forty seconds.<br>Lightning [_] an old tree in the village.<br>A strong wind [_] all night.',
        secenek: ['shook', 'shaked', 'struck', 'striked', 'blew', 'blowed', 'fell'], cevap: ['shook', 'struck', 'blew'],
        hint: '[[Shake]], [[strike]] ve [[blow]] düzensiz fiillerdir. Sonuna [[ed]] eklenen biçimler yanlış.',
        why: '[[Shake]] fiili [[shook]], [[strike]] fiili [[struck]], [[blow]] fiili de [[blew]] olur. [[Shaked]], [[striked]] ve [[blowed]] diye kelimeler yok.' } },

    { t: 'Depremden önce, sırasında, sonra',
      base: '<svg class="an-svg" viewBox="0 0 340 160" role="img" aria-label="Depremden önce, sırasında ve sonra yapılacaklar akışı">' +
        '<text x="56" y="21" font-size="13.5" font-weight="700" text-anchor="middle" class="acc rv e1">BEFORE</text>' +
        '<path class="st dr e2" d="M88 16 L136 16 m-7 -5 l7 5 l-7 5"/><text x="170" y="21" font-size="13.5" font-weight="700" text-anchor="middle" class="acc rv e2">DURING</text>' +
        '<path class="st dr e3" d="M204 16 L252 16 m-7 -5 l7 5 l-7 5"/><text x="284" y="21" font-size="13.5" font-weight="700" text-anchor="middle" class="acc rv e3">AFTER</text>' +
        '<g class="rv e1"><rect x="2" y="34" width="108" height="122" rx="8" class="box"/><text x="56" y="62" font-size="11" font-weight="700" text-anchor="middle">Prepare an</text><text x="56" y="78" font-size="11" text-anchor="middle">emergency kit.</text><text x="56" y="94" font-size="11" font-weight="700" text-anchor="middle">Fix furniture</text><text x="56" y="110" font-size="11" text-anchor="middle">to the walls.</text><text x="56" y="126" font-size="11" font-weight="700" text-anchor="middle">Learn your</text><text x="56" y="142" font-size="11" text-anchor="middle">assembly area.</text></g>' +
        '<rect x="116" y="34" width="108" height="122" rx="8" class="boxa rv e2"/>' +
        '<g class="rv e2"><text x="170" y="62" font-size="11" font-weight="700" text-anchor="middle" class="acc">Drop · Cover ·</text><text x="170" y="78" font-size="11" font-weight="700" text-anchor="middle" class="acc">Hold on</text></g>' +
        '<g class="rv e2b"><text x="170" y="100" font-size="11" font-weight="700" text-anchor="middle">Stay away from</text><text x="170" y="116" font-size="11" text-anchor="middle">windows.</text><text x="170" y="132" font-size="11" font-weight="700" text-anchor="middle">Don’t use</text><text x="170" y="148" font-size="11" text-anchor="middle">the elevator.</text></g>' +
        '<g class="rv e3"><rect x="230" y="34" width="108" height="122" rx="8" class="box"/><text x="284" y="62" font-size="11" font-weight="700" text-anchor="middle">Check for</text><text x="284" y="78" font-size="11" text-anchor="middle">injuries.</text><text x="284" y="94" font-size="11" font-weight="700" text-anchor="middle">Use the stairs</text><text x="284" y="110" font-size="11" text-anchor="middle">carefully.</text><text x="284" y="126" font-size="11" font-weight="700" text-anchor="middle">Go to the</text><text x="284" y="142" font-size="11" text-anchor="middle">assembly area.</text></g>' +
        '</svg>',
      steps: [
        { s: 'Depremden önce: [[Prepare an emergency kit.]] [[Fix heavy furniture to the walls.]] Toplanma alanını öğren.', on: '.e1' },
        { s: 'Deprem sırasında üç kelime: [[Drop, Cover, Hold on.]] Yere çök, başını koru, tutun.', on: '.e2' },
        { s: 'Pencerelerden uzak dur: [[Stay away from windows.]] Ve asla [[Don’t use the elevator.]]', on: '.e2b' },
        { s: 'Sonra: yaralı var mı kontrol et, merdivenle dikkatlice çık ve toplanma alanına git.', on: '.e3' },
        { s: 'Burada tuzak: “hemen merdivenden aşağı koş” gibi aceleci şıklar yanlıştır. Sarsıntı bitene kadar [[Drop, Cover, Hold on.]]',
          h: '<div class="an-trap">Sarsıntı sürerken <span class="an-bad-t">Run outside!</span> ✗ · <span class="an-bad-t">Use the lift!</span> ✗ → <b>Drop, Cover, Hold on</b> ✓</div>' }
      ] },

    { t: 'Önce, sırasında, sonra',
      steps: [{ s: 'Yedi davranışı depremden önce mi, deprem sırasında mı, yoksa sonra mı yapılır? Doğru kutuya yerleştir.' }],
      ia: { tip: 'grup', q: '<p>Her davranışı doğru zamana yerleştir.</p>', gruplar: ['Before', 'During', 'After'],
        ogeler: [{ m: 'Prepare an emergency kit.', g: 0 }, { m: 'Fix furniture to walls.', g: 0 },
          { m: 'Drop, cover, hold on.', g: 1 }, { m: 'Stay away from windows.', g: 1 },
          { m: 'Check for injured people.', g: 2 }, { m: 'Use the stairs carefully.', g: 2 }, { m: 'Go to the assembly area.', g: 2 }],
        hint: 'Sarsıntı sürerken yerinden kalkıp koşulmaz. Merdivenle inmek ve toplanma alanına gitmek ne zaman yapılır?',
        why: 'Önce: afet çantası ve eşyaları duvara sabitlemek. Sırasında: [[Drop, cover, hold on]] ve pencerelerden uzak durmak. Sonra: yaralılara bakmak, merdivenle dikkatlice inmek ve toplanma alanına gitmek.' } },

    { t: 'Afet çantası',
      steps: [
        { s: 'Afet çantasında neler olmalı? Su ve konserve: [[bottled water]], [[canned food]].',
          h: '<table class="an-tbl"><tr class="rv c1"><td>bottled water · canned food</td><td>yeme-içme</td></tr>' +
             '<tr class="rv c2"><td>torch + extra batteries · power bank</td><td>karanlıkta görmek, şarj</td></tr>' +
             '<tr class="rv c3"><td><b>whistle</b></td><td>enkaz altında sesini duyurmak</td></tr>' +
             '<tr class="rv c4"><td>first aid kit · battery radio · blanket</td><td>ilk yardım, haberler, ısınma</td></tr></table>', on: '.c1' },
        { s: 'El feneri ve yedek pil: [[a torch and extra batteries]].', on: '.c2' },
        { s: 'Düdük, yani [[whistle]]. Neden? Enkaz altında kalırsan kurtarma ekiplerine sesini duyurmak için.', on: '.c3', mk: '.c3 td' },
        { s: 'Bir de [[first aid kit]] ilk yardım çantası, pilli radyo ve battaniye. Türkiye’de acil çağrı numarası yüz on iki.', on: '.c4' }
      ] },

    { t: 'Tavsiye ve kurallar: should, must, mustn’t',
      base: '<table class="an-tbl"><tr><th>Kalıp</th><th>Anlam</th><th>Örnek</th></tr>' +
        '<tr class="rv a1"><td><b>should / shouldn’t</b> + V1</td><td>tavsiye</td><td>You should keep a torch near your bed.</td></tr>' +
        '<tr class="rv a2"><td><b>must / have to</b> + V1</td><td>zorunluluk</td><td>Everyone must leave the building.</td></tr>' +
        '<tr class="rv a3"><td><b>mustn’t</b> + V1</td><td>yasak</td><td>You mustn’t use the lift.</td></tr>' +
        '<tr class="rv a4"><td><b>Make sure · Remember to · Never</b></td><td>afiş dili</td><td>Never light a fire in a forest.</td></tr></table>',
      steps: [
        { s: 'Afet afişleri tavsiye verir. Tavsiye için [[should]]: [[You should keep a torch near your bed.]] Yapmaman gereken için [[shouldn’t]].', on: '.a1' },
        { s: 'Zorunluluk için [[must]] ya da [[have to]]: [[Everyone must leave the building.]]', on: '.a2' },
        { s: 'Yasak için [[mustn’t]]: [[You mustn’t use the lift.]] Burada [[lift]], [[elevator]] ile aynı şey.', on: '.a3' },
        { s: 'Afişlerde emir cümleleri de çok: [[Make sure you have a torch.]] [[Never light a fire in a forest.]]', on: '.a4' },
        { s: 'Başka afetler için de kurallar var. Selde akan suya girilmez, fırtınada uzun bir ağacın altında durulmaz.',
          h: '<div class="an-ex"><span class="an-l"><b>Flood:</b> Move to higher ground. Don’t walk or drive through moving water.</span><span class="an-l"><b>Thunderstorm:</b> Stay indoors. Don’t stand under a tall tree.</span></div>' }
      ] },

    { t: 'Afişteki yanlış tavsiyeler',
      steps: [{ s: 'Sel ve fırtına afişinde altı tavsiye var. Ama iki tanesi tehlikeli! Yanlış olan iki tavsiyeye dokun.' }],
      ia: { tip: 'gorselsec', q: '<p><b>FLOOD &amp; STORM SAFETY</b></p><p><b>Yanlış</b> (tehlikeli) iki tavsiyeye dokun.</p>', dogru: ['f2', 'f4'],
        svg: '<svg class="an-svg" viewBox="0 0 340 254"><g data-b="f1" aria-label="Move to higher ground."><rect x="4" y="4" width="332" height="36" rx="9" class="box"/><text x="16" y="28" font-size="15">Move to higher ground.</text></g><g data-b="f2" aria-label="Walk through moving water."><rect x="4" y="46" width="332" height="36" rx="9" class="box"/><text x="16" y="70" font-size="15">Walk through moving water.</text></g><g data-b="f3" aria-label="Listen to a battery radio."><rect x="4" y="88" width="332" height="36" rx="9" class="box"/><text x="16" y="112" font-size="15">Listen to a battery radio.</text></g><g data-b="f4" aria-label="Stand under a tall tree."><rect x="4" y="130" width="332" height="36" rx="9" class="box"/><text x="16" y="154" font-size="15">Stand under a tall tree.</text></g><g data-b="f5" aria-label="Stay away from rivers."><rect x="4" y="172" width="332" height="36" rx="9" class="box"/><text x="16" y="196" font-size="15">Stay away from rivers.</text></g><g data-b="f6" aria-label="Keep your emergency kit ready."><rect x="4" y="214" width="332" height="36" rx="9" class="box"/><text x="16" y="238" font-size="15">Keep your emergency kit ready.</text></g></svg>',
        hint: 'Akan su ne yapar, düşün. Şimşek çakarken en yüksek noktaya yakın olmak güvenli mi?',
        why: 'Akan suyun içinden yürümek tehlikelidir, akıntı insanı sürükler. Fırtınada uzun bir ağacın altında durmak da yanlış; yıldırım yüksek yerlere düşer. Diğer dört tavsiye doğru.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>EARTHQUAKE SAFETY</b> — What should you do <b>during</b> an earthquake?</p><p>Which of the following is <b>NOT</b> correct advice?</p>',
        c: ['Drop, cover and hold on.', 'Stay away from windows and glass.', 'Use the elevator to leave the building quickly.', 'Protect your head and neck.'], a: 'C',
        hint: 'Deprem sırasında asla kullanılmaması gereken şey ne?',
        why: 'Deprem sırasında asansör kesinlikle kullanılmaz; elektrik kesilebilir ve asansörde mahsur kalabilirsin. Diğer üç öneri doğru.' },
      steps: [{ s: 'Güvenlik kurallarını hatırla.' }] },

    { t: 'Tahminde bulunmak',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Kesinlik ölçeği">' +
        '<rect x="96" y="6" width="234" height="26" rx="6" class="boxa rv p1"/><text x="6" y="24" font-size="13" font-weight="700" class="rv p1">100%</text><text x="104" y="24" font-size="13" font-weight="700" class="rv p1">will definitely</text>' +
        '<rect x="96" y="42" width="188" height="26" rx="6" class="box rv p2"/><text x="6" y="60" font-size="13" font-weight="700" class="rv p2">≈80%</text><text x="104" y="60" font-size="13" font-weight="700" class="rv p2">will probably · I think … will</text>' +
        '<rect x="96" y="78" width="118" height="26" rx="6" class="box rv p3"/><text x="6" y="96" font-size="13" font-weight="700" class="rv p3">≈50%</text><text x="104" y="96" font-size="13" font-weight="700" class="rv p3">might · may · could</text>' +
        '<rect x="96" y="114" width="60" height="26" rx="6" class="box rv p4"/><text x="6" y="132" font-size="13" font-weight="700" class="rv p4">≈20%</text><text x="162" y="132" font-size="13" font-weight="700" class="rv p4">probably won’t</text>' +
        '<text x="6" y="168" font-size="13" font-weight="700" class="rv p5">0%</text><text x="104" y="168" font-size="13" font-weight="700" class="rv p5">definitely won’t · No way!</text></svg>',
      steps: [
        { s: 'Gelecekle ilgili tahminlerde ne kadar emin olduğumuzu da söyleriz. Yüzde yüz emin: [[It will definitely rain.]]', on: '.p1' },
        { s: 'Yaklaşık yüzde seksen: [[It will probably rain.]] ya da [[I think it will rain.]]', on: '.p2' },
        { s: 'Yarı yarıya, yani belki: [[It might snow tonight.]] [[may]] ve [[could]] de aynı.', on: '.p3' },
        { s: 'Pek sanmıyorum: [[It probably won’t rain.]] ya da [[I doubt it.]]', on: '.p4' },
        { s: 'Ve kesinlikle hayır: [[It definitely won’t happen.]]', on: '.p5' },
        { s: 'Bir de şu anki kanıta dayalı tahmin: [[Look at those black clouds! It’s going to rain.]] Burada [[be going to]] kullanılır.',
          h: '<div class="an-trap"><b>probably</b> olumluda will’den sonra (will probably), olumsuzda won’t’tan önce gelir (probably won’t).</div>' }
      ] },

    { t: 'Ne kadar emin?',
      steps: [{ s: 'Beş hava tahmini var. En emin olandan, kesinlikle olmayacak diyene doğru sırala.' }],
      ia: { tip: 'sirala', q: '<p>Tahminleri en emin “evet” ifadesinden kesin “hayır” ifadesine doğru sırala.</p>', ust: '%100 evet', alt: '%100 hayır',
        ogeler: ['It will definitely rain.', 'It will probably rain.', 'It might rain.', 'It probably won’t rain.', 'It definitely won’t rain.'],
        hint: '[[Might]] yarı yarıya, yani belki demek; tam ortadadır. [[Probably]] olumlu cümlede yüksek, olumsuz cümlede düşük ihtimal.',
        why: '[[Definitely]] yüzde yüz, [[probably]] yaklaşık yüzde seksen, [[might]] belki. [[Probably won’t]] pek sanmıyorum, [[definitely won’t]] ise kesinlikle hayır.' } },

    { t: 'Tahmine cevap vermek',
      base: '<svg class="an-svg" viewBox="0 0 340 154" role="img" aria-label="Tahmin soruları ve cevapları diyaloğu">' +
        '<g class="rv b1"><rect x="2" y="4" width="262" height="30" rx="12" class="box"/><text x="12" y="24" font-size="12.5">Will there be more droughts in 2050?</text></g>' +
        '<g class="rv b2"><rect x="112" y="40" width="226" height="30" rx="12" class="boxa"/><text x="122" y="60" font-size="12.5">It’s quite likely, I’m afraid.</text></g>' +
        '<g class="rv b3"><rect x="2" y="84" width="240" height="30" rx="12" class="box"/><text x="12" y="104" font-size="12.5">Will it snow in Antalya in July?</text></g>' +
        '<g class="rv b4"><rect x="214" y="120" width="124" height="30" rx="12" class="boxa"/><text x="224" y="140" font-size="12.5">I doubt it.</text></g>' +
        '</svg>',
      steps: [
        { s: 'Tahmin sorusuna verilen cevap da ne kadar emin olduğunu gösterir. [[Will there be more droughts in 2050?]] [[It’s quite likely, I’m afraid.]]', on: '.b1,.b2' },
        { s: '[[Will it snow in Antalya in July?]] [[I doubt it.]] Yani pek sanmıyorum; bu olumsuz bir tahmin.', on: '.b3,.b4' },
        { s: 'Dilek için [[I hope so]] ya da [[I hope not]]. Şıklarda tek bir kelime kesinliği değiştirir; dikkatle oku.',
          h: '<table class="an-tbl"><tr><td><b>olumlu</b></td><td>I’m sure. · It’s quite likely. · I hope so.</td></tr><tr><td><b>olumsuz</b></td><td>I doubt it. · I don’t think so. · No way! · I hope not.</td></tr></table>' },
        { s: 'Gelecek zaman ifadeleri: [[in the future]], [[in 2050]], [[one day]], [[soon]], [[by the end of this century]].',
          h: '<div class="an-ex"><span class="an-l">I think robots <b>will</b> help rescue teams <b>in the future</b>.</span><span class="an-l">Sea levels <b>might</b> rise a lot <b>by the end of this century</b>.</span></div>' }
      ] },

    { t: 'Neden ve sonuç',
      base: '<svg class="an-svg" viewBox="0 0 340 100" role="img" aria-label="because nedene, so sonuca giden ok">' +
        '<g class="rv q0"><rect x="2" y="26" width="146" height="48" rx="8" class="box"/><text x="75" y="44" font-size="11" font-weight="700" text-anchor="middle" class="mut">CAUSE · neden</text><text x="75" y="63" font-size="12.5" font-weight="700" text-anchor="middle">It snowed heavily.</text>' +
        '<rect x="184" y="26" width="154" height="48" rx="8" class="boxa"/><text x="261" y="44" font-size="11" font-weight="700" text-anchor="middle" class="mut">RESULT · sonuç</text><text x="261" y="63" font-size="11.5" font-weight="700" text-anchor="middle">The roads were closed.</text></g>' +
        '<path class="st2 dr q1" d="M182 62 L150 62 m7 -5 l-7 5 l7 5"/><text x="166" y="94" font-size="12.5" font-weight="700" text-anchor="middle" class="acc rv q1">because</text>' +
        '<path class="st dr q2" d="M150 38 L182 38 m-7 -5 l7 5 l-7 5"/><text x="166" y="17" font-size="12.5" font-weight="700" text-anchor="middle" class="acc rv q2">so</text></svg>',
      steps: [
        { s: 'Neden bildirirken [[because]] ve arkasından bir cümle: [[The roads were closed because it snowed heavily.]]',
          h: '<table class="an-tbl"><tr class="rv n1"><td><b>because</b> + cümle</td><td>…because it snowed heavily.</td></tr>' +
             '<tr class="rv n2"><td><b>because of / due to</b> + isim</td><td>…because of the heavy snow.</td></tr>' +
             '<tr class="rv n3"><td><b>so / as a result</b> + sonuç</td><td>It snowed heavily, so the roads were closed.</td></tr>' +
             '<tr class="rv n4"><td><b>cause / lead to</b> + sonuç</td><td>Heavy rain can cause floods.</td></tr></table>', on: '.n1,.q0,.q1' },
        { s: 'Arkasından sadece bir isim geliyorsa [[because of]] ya da [[due to]]: [[because of the heavy snow]].', on: '.n2' },
        { s: '[[So]] ise sonucun önüne gelir: [[It snowed heavily, so the roads were closed.]]', on: '.n3,.q2' },
        { s: 'Ve [[cause]], [[lead to]]: [[Heavy rain can cause floods.]] [[Global warming leads to droughts.]]', on: '.n4' },
        { s: 'Kısacası boşluktan sonra cümle mi var, isim mi? Buna bak.',
          h: '<div class="an-trap">Boşluktan sonra <b>isim</b> (the storm, the flood) → <b>because of / due to</b>, “because” değil!</div>' }
      ] },

    { t: 'because mı, because of mu?',
      steps: [{ s: 'Altı neden sonuç cümlesinden yanlış kurulanları ele. Boşluktan sonra bir cümle mi var, bir isim mi?' }],
      ia: { tip: 'eleme', q: '<p>Yanlış kurulan cümleleri <b>ele</b>.</p>',
        ogeler: ['The roads were closed because it snowed.', 'The roads were closed because of it snowed.', 'Flights were cancelled due to the fog.', 'It rained a lot, so the river flooded.', 'We stayed home because the storm.', 'Heavy rain can cause floods.'], ele: [1, 4],
        hint: '[[Because]] arkasından özne ve fiil ister. Sadece bir isim geliyorsa hangisi kullanılmalıydı?',
        why: '[[Because of it snowed]] yanlış, çünkü arkasında bir cümle var: [[because it snowed]] olmalı. [[Because the storm]] cümlesi de yanlış; isimden önce [[because of the storm]] gelir.' } },

    { t: 'İnsan eliyle büyüyen afetler',
      base: '<svg class="an-svg" viewBox="0 0 340 164" role="img" aria-label="İnsan kaynaklı afet nedenleri ve sonuçları">' +
        '<text x="82" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc rv d1">deforestation</text>' +
        '<g class="rv d1"><rect x="2" y="24" width="160" height="32" rx="8" class="box"/><text x="82" y="45" font-size="12" font-weight="700" text-anchor="middle">Cutting down trees</text></g>' +
        '<path class="st dr d1" d="M82 56 L82 68 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv d1"><rect x="2" y="70" width="160" height="32" rx="8" class="box"/><text x="82" y="91" font-size="12" font-weight="700" text-anchor="middle">Soil can’t hold water</text></g>' +
        '<path class="st dr d2" d="M82 102 L82 114 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv d2"><rect x="2" y="116" width="160" height="32" rx="8" class="boxa"/><text x="82" y="137" font-size="12" font-weight="700" text-anchor="middle">Landslides &amp; floods</text></g>' +
        '<text x="258" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc rv d3">carelessness</text>' +
        '<g class="rv d3"><rect x="178" y="24" width="160" height="32" rx="8" class="box"/><text x="258" y="45" font-size="12" font-weight="700" text-anchor="middle">Campfires, cigarettes</text></g>' +
        '<path class="st dr d3" d="M258 56 L258 68 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv d3"><rect x="178" y="70" width="160" height="32" rx="8" class="box"/><text x="258" y="91" font-size="12" font-weight="700" text-anchor="middle">Dry grass catches fire</text></g>' +
        '<path class="st dr d4" d="M258 102 L258 114 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv d4"><rect x="178" y="116" width="160" height="32" rx="8" class="boxa"/><text x="258" y="137" font-size="12" font-weight="700" text-anchor="middle">Wildfires</text></g>' +
        '</svg>',
      steps: [
        { s: 'Bazı afetleri insanlar büyütür. Ormanları kesmek, yani [[deforestation]]: ağaç kökleri gidince toprak suyu tutamaz.', on: '.d1' },
        { s: 'Sonuç heyelan ve sel: [[People cut down the trees. As a result, landslides happened.]]', on: '.d2' },
        { s: 'Dikkatsizlik, yani [[human carelessness]]: söndürülmeyen bir kamp ateşi ya da sigara kuru otları tutuşturur.', on: '.d3' },
        { s: 'Sonuç orman yangını: [[The wildfire started because of a cigarette.]] İsimden önce [[because of]] geldiğine dikkat.', on: '.d4',
          h: '<div class="an-ex"><span class="an-l">Cutting down forests <span class="an-ek">causes</span> floods.</span><span class="an-l">The wildfire started <span class="an-ek">because of</span> a cigarette.</span></div>' }
      ] },

    { t: 'Küresel ısınma zinciri',
      base: '<svg class="an-svg" viewBox="0 0 340 222" role="img" aria-label="İklim değişikliği neden sonuç zinciri">' +
        '<rect x="30" y="4" width="280" height="30" rx="8" class="box rv z1"/><text x="170" y="24" font-size="13" font-weight="700" text-anchor="middle" class="rv z1">Burning fossil fuels</text>' +
        '<path class="st dr z2" d="M170 36 L170 50"/>' +
        '<rect x="30" y="52" width="280" height="30" rx="8" class="box rv z2"/><text x="170" y="72" font-size="13" font-weight="700" text-anchor="middle" class="rv z2">More greenhouse gases</text>' +
        '<path class="st dr z3" d="M170 84 L170 98"/>' +
        '<rect x="30" y="100" width="280" height="30" rx="8" class="boxa rv z3"/><text x="170" y="120" font-size="13" font-weight="700" text-anchor="middle" class="rv z3">Global warming</text>' +
        '<path class="st dr z4" d="M170 132 L170 146"/>' +
        '<rect x="30" y="148" width="280" height="30" rx="8" class="box rv z4"/><text x="170" y="168" font-size="13" font-weight="700" text-anchor="middle" class="rv z4">Ice melts → sea levels rise</text>' +
        '<text x="170" y="204" font-size="12" text-anchor="middle" class="mut rv z5">+ heatwaves, droughts, wildfires, stronger storms</text></svg>',
      steps: [
        { s: 'İklim değişikliği bir neden sonuç zinciridir. Fosil yakıtlar yakılır: [[burning fossil fuels]].', on: '.z1' },
        { s: 'Sera gazları artar: [[more greenhouse gases]].', on: '.z2' },
        { s: 'Dünya ısınır: [[global warming]].', on: '.z3' },
        { s: 'Buzullar erir ve deniz seviyesi yükselir: [[Sea levels rise.]]', on: '.z4' },
        { s: 'Sonuçlar: sıcak hava dalgaları, kuraklık, orman yangınları ve daha güçlü fırtınalar. Çözüm: enerji tasarrufu, toplu taşıma, geri dönüşüm, ağaç dikmek.', on: '.z5' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>The school trip was cancelled ______ the heavy storm.</p><p>Which one completes the sentence?</p>',
        c: ['because', 'because of', 'so', 'as a result'], a: 'B',
        hint: 'Boşluktan sonra bir cümle mi var, yoksa sadece bir isim mi?',
        why: 'Boşluktan sonra [[the heavy storm]], yani sadece bir isim var. İsimden önce [[because of]] gelir. [[Because]] cümle ister, [[so]] ise sonucun önüne gelir.' },
      steps: [{ s: 'Son soru. Boşluktan sonrasına bak.' }] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. [[Drought]] kuraklık, [[flood]] sel. [[Avalanche]] kar, [[landslide]] toprak kayar.' },
        { s: 'Deprem sırasında [[Drop, Cover, Hold on]], asansör yok. Düdük enkaz altında sesini duyurmak için.' },
        { s: '[[Will definitely]] kesin, [[might]] belki, [[be going to]] kanıta dayalı tahmin.' },
        { s: 'İsimden önce [[because of]], cümleden önce [[because]]. Ve tebrikler, İngilizcenin on ünitesini de bitirdin!' }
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
  (window.LGS_AN = window.LGS_AN || {})['ing-natural'] = L;
})();
