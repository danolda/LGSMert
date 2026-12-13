/* Adım Adım Anlatım · İngilizce · 9. Ünite Science (biçim: tools/ANLATIM.md)
   Altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i>; tools/anlatim_ses.py İngilizce sesle okur. */
(function () {
  var L = {
  title: 'Science: İcatlar, Keşifler ve Deneyler',
  desc: 'Bilim dalları ve bilim insanları, invent ↔ discover, kelime aileleri, laboratuvar ve bilimsel yöntem, edilgen yapı (is / was + V3) ve deney adımları, icat–tarih mantığı, biyografi okuma, diyalogda soru bulma, bilimin etkileri ve görüş bildirme.',
  ozet: [
    'physics → <b>physicist</b> (fizikçi); <b>physician</b> = doktor. astronomy (gökbilim) ≠ astrology.',
    '<b>invent</b> = daha önce olmayanı yapmak (telephone, light bulb) · <b>discover</b> = var olanı ilk kez bulmak (gravity, penicillin, X-rays).',
    'invent → invention (şey) → inventor (kişi) · discover → discovery · achieve → achievement · research → researcher.',
    'Bilimsel yöntem: question → hypothesis (deneyden önce tahmin) → experiment → observe &amp; record → conclusion.',
    'Edilgen: is / are + V3 (süreç, tarif) · was / were + V3 (geçmiş tarih) · by + yapan. Penicillin <b>was discovered</b> by Fleming in 1928.',
    'Deney: pour, add, stir, heat, dissolve · adımlar edilgen (Salt is added.), “The salt dissolves.” etken. Deneyde yalnız bir şey değişir.',
    'Tarih mantığı: ölüm yılı &lt; icat yılı ise o icadı kullanamazdı.',
    'Biyografi: Personal life · Education · Career · Achievements. “NOT mentioned” sorusunda açıkça yazmayan bilgi aranır.',
    'Diyalogda soruyu cevaptan bul: isim → Who · yıl → When · Because → Why · Now, we have to… → şu anki adım.',
    'Görüş: I think / I believe / In my opinion · I agree / I don’t agree / I’m not sure about that.'
  ],
  scenes: [
    { t: 'Science ünitesine giriş',
      steps: [
        { s: 'Dokuzuncu ünite [[Science]]. İcatlar, keşifler, bilim insanlarının hayatları ve deneyler.',
          h: '<div class="an-grid"><div><b>Bilim insanları</b>biyografi okuma</div><div><b>İcat & keşif</b>invent / discover</div><div><b>Deney</b>süreç, edilgen yapı</div></div>' },
        { s: 'LGS bu üniteden genelde biyografi metni, icat tarih tablosu ve deney diyaloğu soruyor. Hepsini adım adım göreceğiz.' }
      ] },

    { t: 'Bilim dalları ve bilim insanları',
      base: '<table class="an-tbl"><tr><th>Bilim dalı</th><th>Kişi</th><th>Ne inceler?</th></tr>' +
        '<tr class="rv b1"><td>biology</td><td>biologist</td><td>canlılar, hücreler</td></tr>' +
        '<tr class="rv b1"><td>chemistry</td><td>chemist</td><td>maddeler, tepkimeler</td></tr>' +
        '<tr class="rv b2"><td>physics</td><td><b>physicist</b></td><td>kuvvet, enerji, ışık</td></tr>' +
        '<tr class="rv b3"><td>astronomy</td><td>astronomer</td><td>yıldızlar, gezegenler</td></tr>' +
        '<tr class="rv b3"><td>geology</td><td>geologist</td><td>kayaçlar, depremler</td></tr></table>',
      steps: [
        { s: 'Biyoloji [[biology]], biyolog [[biologist]]. Kimya [[chemistry]], kimyager [[chemist]].', on: '.b1' },
        { s: 'Fizik [[physics]], fizikçi [[physicist]]. Burada çok dikkat: [[physician]] fizikçi değil, doktor demek!', on: '.b2',
          h: '<div class="an-trap"><b>physicist</b> = fizikçi · <b>physician</b> = doktor · <b>astronomy</b> (gökbilim) ≠ astrology (burç falı)</div>' },
        { s: 'Gökbilim [[astronomy]], gökbilimci [[astronomer]]. Jeoloji [[geology]], depremleri ve kayaçları inceler.', on: '.b3' },
        { s: 'Yıldızları izlemeyi seven biri [[astronomer]] olmak ister. Kişiyi gösteren ekler: [[ist]], [[er]], [[ian]].' }
      ] },

    { t: 'Kim, ne iş yapar?',
      steps: [{ s: 'Bilim insanlarını Türkçe karşılıklarıyla eşleştir. Benzer yazılan iki kelimeye çok dikkat!' }],
      ia: { tip: 'eslestir', q: '<p>Her kelimeyi Türkçe karşılığıyla eşleştir.</p>', solBaslik: 'Kelime', sagBaslik: 'Türkçesi',
        sol: ['physicist', 'physician', 'chemist', 'astronomer', 'biologist'],
        sag: ['fizikçi', 'doktor', 'kimyager', 'gökbilimci', 'biyolog'],
        hint: '[[Physicist]] ile [[physician]] benzer yazılır ama biri fizikle uğraşır, öteki hasta tedavi eder.',
        why: '[[Physicist]] fizikçi, [[physician]] doktor, [[chemist]] kimyager, [[astronomer]] gökbilimci, [[biologist]] biyolog.' } },

    { t: 'invent mi, discover mı?',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Invent: olmayanı yapmak; discover: var olanı bulmak">' +
        '<rect x="4" y="6" width="160" height="184" rx="12" class="boxa rv i1"/>' +
        '<text x="84" y="32" font-size="15" font-weight="700" text-anchor="middle" class="acc rv i1">INVENT</text>' +
        '<text x="84" y="52" font-size="12" text-anchor="middle" class="rv i1">daha önce OLMAYANI</text>' +
        '<text x="84" y="68" font-size="12" text-anchor="middle" class="rv i1">yapmak</text>' +
        '<text x="84" y="98" font-size="12.5" text-anchor="middle" class="rv i1">the telephone</text><text x="84" y="116" font-size="12.5" text-anchor="middle" class="rv i1">the light bulb</text><text x="84" y="134" font-size="12.5" text-anchor="middle" class="rv i1">the airplane</text>' +
        '<text x="84" y="170" font-size="11" text-anchor="middle" class="mut rv i1">Bell invented the telephone.</text>' +
        '<rect x="176" y="6" width="160" height="184" rx="12" class="box rv i2"/>' +
        '<text x="256" y="32" font-size="15" font-weight="700" text-anchor="middle" class="rv i2">DISCOVER</text>' +
        '<text x="256" y="52" font-size="12" text-anchor="middle" class="rv i2">ZATEN VAR OLANI</text>' +
        '<text x="256" y="68" font-size="12" text-anchor="middle" class="rv i2">ilk kez bulmak</text>' +
        '<text x="256" y="98" font-size="12.5" text-anchor="middle" class="rv i2">gravity</text><text x="256" y="116" font-size="12.5" text-anchor="middle" class="rv i2">penicillin</text><text x="256" y="134" font-size="12.5" text-anchor="middle" class="rv i2">X-rays</text>' +
        '<text x="256" y="170" font-size="11" text-anchor="middle" class="mut rv i2">Newton discovered gravity.</text></svg>',
      steps: [
        { s: 'Bu ünitenin en önemli ayrımı. [[Invent]], daha önce hiç olmayan bir şeyi yapmak: telefon, ampul, uçak. [[Bell invented the telephone.]]', on: '.i1' },
        { s: '[[Discover]] ise doğada zaten var olan bir şeyi ilk kez bulmak: yer çekimi, penisilin, röntgen ışınları. [[Newton discovered gravity.]]', on: '.i2' },
        { s: 'Yani [[Newton invented gravity]] yanlıştır. Yer çekimi zaten vardı. Ateş de icat edilmedi, keşfedildi.' }
      ] },

    { t: 'İcat mı, keşif mi?',
      steps: [{ s: 'Dokuz şeyi iki kutuya ayır: insanlar onu icat mi etti, yoksa doğada zaten vardı da keşif mi edildi?' }],
      ia: { tip: 'grup', q: '<p>Her birini doğru kutuya yerleştir.</p>', gruplar: ['invented', 'discovered'],
        ogeler: [{ m: 'the telephone', g: 0 }, { m: 'the light bulb', g: 0 }, { m: 'the airplane', g: 0 }, { m: 'the printing press', g: 0 },
          { m: 'gravity', g: 1 }, { m: 'penicillin', g: 1 }, { m: 'X-rays', g: 1 }, { m: 'radium', g: 1 }, { m: 'fire', g: 1 }],
        hint: 'Kendine sor: bu şey insanlardan önce de doğada var mıydı? Varsa bulunmuştur; yoksa yapılmıştır.',
        why: 'Telefon, ampul, uçak ve matbaa daha önce yoktu: [[invented]]. Yer çekimi, penisilin, röntgen ışınları, radyum ve ateş zaten vardı: [[discovered]].' } },

    { t: 'Kelime aileleri',
      steps: [
        { s: 'Boşluk doldurmada kelimenin türüne de bakılır. Fiil, şey ve kişi hâllerini öğrenelim.',
          h: '<table class="an-tbl"><tr><th>Fiil</th><th>Şey</th><th>Kişi</th></tr>' +
             '<tr class="rv w1"><td>invent</td><td>invention</td><td>inventor</td></tr>' +
             '<tr class="rv w2"><td>discover</td><td>discovery</td><td>discoverer</td></tr>' +
             '<tr class="rv w3"><td>achieve</td><td>achievement</td><td>—</td></tr>' +
             '<tr class="rv w3"><td>research</td><td>research</td><td>researcher</td></tr>' +
             '<tr class="rv w3"><td>—</td><td>science</td><td>scientist</td></tr></table>' },
        { s: '[[invent]], [[invention]], [[inventor]]: icat etmek, icat, mucit.', on: '.w1' },
        { s: '[[discover]], [[discovery]]: keşfetmek, keşif.', on: '.w2' },
        { s: '[[achieve]], [[achievement]]: başarmak, başarı. [[research]], [[researcher]]: araştırma, araştırmacı. [[science]], [[scientist]].', on: '.w3' },
        { s: 'Örnek: [[a great inventor]] bir kişi, [[his most famous invention]] bir şey, [[a big achievement]] bir başarı.' }
      ] },

    { t: 'Kelime ailesini tamamla',
      steps: [{ s: 'Üç boşluğu doldur. Boşluğa bir kişi mi, bir şey mi, yoksa bir fiil mi gelmeli? Ona bak.' }],
      ia: { tip: 'bosluk', q: '<p>Cümleleri doğru kelimeyle tamamla.</p>',
        metin: 'Edison was a great [_].<br>The light bulb was his most famous [_].<br>Winning the Nobel Prize is a big [_].',
        secenek: ['inventor', 'invention', 'invent', 'achievement', 'achieve', 'discover'], cevap: ['inventor', 'invention', 'achievement'],
        hint: '[[A great]] ve [[his most famous]] ifadelerinden sonra fiil gelmez. Kişi bildiren ek hangisi, şey bildiren ek hangisi?',
        why: 'Edison bir kişi: [[inventor]], yani mucit. Ampul bir şey: [[invention]], yani icat. Nobel kazanmak bir başarı: [[achievement]].' } },

    { t: 'Ara soru', cp: {
        q: '<p>Alexander Graham Bell ______ the telephone in 1876, and Marie Curie ______ radium in 1898.</p><p>Which words complete the sentence?</p>',
        c: ['discovered / invented', 'invented / discovered', 'invented / invented', 'discovered / discovered'], a: 'B',
        hint: 'Telefon doğada var mıydı? Radyum bir element; doğada zaten var mıydı?',
        why: 'Telefon daha önce yoktu, Bell onu icat etti: [[invented]]. Radyum doğada zaten vardı, Curie onu keşfetti: [[discovered]].' },
      steps: [{ s: 'Olmayan mı yapıldı, var olan mı bulundu? Karar ver.' }] },

    { t: 'Laboratuvar ve bilimsel yöntem',
      base: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="Bilimsel yöntemin beş adımı">' +
        '<rect x="6" y="4" width="328" height="34" rx="9" class="box rv y1"/><text x="16" y="26" font-size="13.5" font-weight="700" class="rv y1">1. Ask a question</text>' +
        '<rect x="6" y="46" width="328" height="34" rx="9" class="boxa rv y2"/><text x="16" y="68" font-size="13.5" font-weight="700" class="rv y2">2. Make a hypothesis</text>' +
        '<text x="326" y="68" font-size="11" font-weight="700" text-anchor="end" class="acc rv y2b">tahmin · deneyden önce</text>' +
        '<rect x="6" y="88" width="328" height="34" rx="9" class="box rv y3"/><text x="16" y="110" font-size="13.5" font-weight="700" class="rv y3">3. Do an experiment</text>' +
        '<rect x="6" y="130" width="328" height="34" rx="9" class="box rv y4"/><text x="16" y="152" font-size="13.5" font-weight="700" class="rv y4">4. Observe and record results</text>' +
        '<rect x="6" y="172" width="328" height="34" rx="9" class="box rv y5"/><text x="16" y="194" font-size="13.5" font-weight="700" class="rv y5">5. Draw a conclusion</text></svg>',
      steps: [
        { s: 'Laboratuvar kelimeleri: [[microscope]] çok küçük şeyler için, [[telescope]] uzaktaki yıldızlar için, [[test tube]] deney tüpü, [[goggles]] koruyucu gözlük.',
          h: '<div class="an-grid"><div><b>microscope</b>hücre, bakteri</div><div><b>telescope</b>yıldız, gezegen</div><div><b>test tube</b>deney tüpü</div><div><b>beaker</b>ölçekli cam kap</div><div><b>goggles</b>koruyucu gözlük</div><div><b>thermometer</b>sıcaklık ölçer</div></div>' },
        { s: 'Bilimsel yöntem beş adımdır. Önce bir soru sorulur: [[Ask a question.]]', on: '.y1' },
        { s: 'Sonra bir tahminde bulunulur: [[Make a hypothesis.]] Hipotez deneyden önce yapılır.', on: '.y2,.y2b' },
        { s: 'Deney yapılır, yani [[do]] ya da [[carry out an experiment]]. Sonuçlar gözlemlenir ve kaydedilir.', on: '.y3,.y4' },
        { s: 'En son bir sonuca varılır: [[Draw a conclusion.]] Sonuç tahmine uymazsa [[The hypothesis was wrong.]]', on: '.y5' },
        { s: 'Deney sorularında tek bir şeyin değiştiğine dikkat et; ışık mı, su mu? Sonuç o değişkenle ilgilidir.' }
      ] },

    { t: 'Bilimsel yöntemi sırala',
      steps: [{ s: 'Bilimsel yöntemin beş adımını doğru sıraya koy. Hipotez deneyden önce mi, sonra mı?' }],
      ia: { tip: 'sirala', q: '<p>Bilimsel yöntemin adımlarını baştan sona sırala.</p>', ust: 'ilk adım', alt: 'son adım',
        ogeler: ['Ask a question.', 'Make a hypothesis.', 'Carry out an experiment.', 'Record the results.', 'Draw a conclusion.'],
        hint: 'Hipotez bir tahmindir; tahmin deneyden önce yapılır. Sonuca varmak için de önce sonuçları kaydetmek gerekir.',
        why: 'Önce soru sorulur, sonra tahmin yapılır, deney yapılır, sonuçlar kaydedilir ve en sonda bir sonuca varılır.' } },

    { t: 'Edilgen yapı: is / was + V3',
      base: '<svg class="an-svg" viewBox="0 0 340 176" role="img" aria-label="Etken cümleden edilgen cümleye dönüşüm şeması">' +
        '<g class="rv p1"><text x="4" y="16" font-size="12" font-weight="700" class="acc">ACTIVE</text>' +
        '<rect x="4" y="24" width="92" height="32" rx="8" class="box"/><text x="50" y="45" font-size="13" font-weight="700" text-anchor="middle">Fleming</text>' +
        '<rect x="102" y="24" width="110" height="32" rx="8" class="box"/><text x="157" y="45" font-size="13" font-weight="700" text-anchor="middle">discovered</text>' +
        '<rect x="218" y="24" width="118" height="32" rx="8" class="box"/><text x="277" y="45" font-size="13" font-weight="700" text-anchor="middle">penicillin.</text>' +
        '<text x="50" y="70" font-size="11" text-anchor="middle" class="mut">yapan</text><text x="277" y="70" font-size="11" text-anchor="middle" class="mut">yapılan</text></g>' +
        '<path class="st dr p2" d="M277 74 C277 100 50 92 50 116 m-5 -8 l5 8 l5 -8"/>' +
        '<path class="st2 dr p3" d="M50 74 C50 100 281 92 281 116 m-5 -8 l5 8 l5 -8"/>' +
        '<g class="rv p2"><rect x="4" y="120" width="92" height="32" rx="8" class="boxa"/><text x="50" y="141" font-size="13" font-weight="700" text-anchor="middle">Penicillin</text>' +
        '<rect x="102" y="120" width="118" height="32" rx="8" class="boxa"/><text x="161" y="141" font-size="13" font-weight="700" text-anchor="middle"><tspan class="acc">was</tspan> discovered</text>' +
        '<text x="161" y="168" font-size="11.5" text-anchor="middle" class="acc">be + V3</text><text x="4" y="168" font-size="12" font-weight="700" class="acc">PASSIVE</text></g>' +
        '<g class="rv p3"><rect x="226" y="120" width="110" height="32" rx="8" class="box"/><text x="281" y="141" font-size="13" font-weight="700" text-anchor="middle">by Fleming.</text></g></svg>',
      steps: [
        { s: 'Bir deneyi ya da icadı anlatırken işi yapan değil, yapılan iş önemlidir. Bu yüzden edilgen yapı kullanılır.', on: '.p1' },
        { s: 'Etken: [[Fleming discovered penicillin in 1928.]] Edilgen: [[Penicillin was discovered by Fleming in 1928.]]', on: '.p2,.p3' },
        { s: 'Süreç ya da talimat anlatıyorsak [[is]] ya da [[are]]: [[First, the water is heated. Then, salt is added.]]',
          h: '<table class="an-tbl"><tr><td><b>am / is / are + V3</b></td><td>süreç, talimat</td><td>The water is heated.</td></tr><tr class="pw"><td><b>was / were + V3</b></td><td>geçmiş tarih</td><td>X-rays were discovered by Röntgen.</td></tr></table>' },
        { s: 'Geçmişte olduysa [[was]] ya da [[were]]: [[The light bulb was invented in 1879.]]', mk: '.pw td' },
        { s: 'Olumsuz ve soru da aynı yardımcıyla kurulur: [[Fire wasn’t invented.]] [[When was the telephone invented?]]',
          h: '<div class="an-ex"><span class="an-l">Fire <b>wasn’t</b> invented. It <b>was</b> discovered.</span><span class="an-l"><b>When was</b> the telephone <b>invented</b>? — It was invented in 1876.</span></div>' },
        { s: 'Tuzaklara dikkat. [[Penicillin discovered by Fleming]] eksik, [[was]] gerekir. [[Scientists were discovered]] ise yanlış; bilim insanları keşfeden kişilerdir.',
          h: '<div class="an-trap">“Penicillin <span class="an-bad-t">discovered</span> by Fleming” ✗ → <b>was discovered</b> ✓<br>“Scientists <span class="an-bad-t">were discovered</span> water” ✗ → Scientists <b>discovered</b> water ✓</div>' }
      ] },

    { t: 'Edilgen cümle doğru mu?',
      steps: [{ s: 'Her edilgen cümleye karar ver: doğru kurulmuş mu, yanlış mı?' }],
      ia: { tip: 'dogruyanlis', q: '<p>Cümleler doğru kurulmuş mu?</p>', ifadeler: [
          { m: 'Penicillin was discovered by Fleming in 1928.', d: true, a: 'was + V3 + by: doğru.' },
          { m: 'The telephone invented by Bell in 1876.', d: false, a: 'was eksik: The telephone was invented…' },
          { m: 'First, the water is heated. Then, salt is added.', d: true, a: 'Süreç anlatımı: is + V3.' },
          { m: 'Scientists were discovered the vaccine.', d: false, a: 'Bilim insanları keşfeden kişiler: Scientists discovered…' }],
        hint: 'Edilgende [[is]], [[are]], [[was]] ya da [[were]] ile fiilin üçüncü hâli birlikte gelir. Bir de şunu sor: işi yapan mı özne, yapılan mı?',
        why: 'Penisilin cümlesi ve süreç cümlesi doğru. Telefon cümlesinde [[was]] eksik. Aşı cümlesinde ise işi yapanlar bilim insanları, yani etken olmalı: [[Scientists discovered the vaccine]].' } },

    { t: 'Deney adımları: süreç fiilleri ve edilgen',
      base: '<svg class="an-svg" viewBox="0 0 340 208" role="img" aria-label="Bitki ve ışık deneyinin adımları">' +
        '<g class="rv x1"><rect x="6" y="4" width="328" height="32" rx="8" class="box"/><text x="16" y="25" font-size="12.5" font-weight="700">1. Two plants are put in pots.</text></g>' +
        '<path class="st dr x2" d="M170 37 L170 45 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv x2"><rect x="6" y="46" width="328" height="32" rx="8" class="box"/><text x="16" y="67" font-size="11.5">2. One is kept in the dark, the other in the sun.</text></g>' +
        '<path class="st dr x3" d="M170 79 L170 87 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv x3"><rect x="6" y="88" width="328" height="32" rx="8" class="box"/><text x="16" y="109" font-size="12.5" font-weight="700">3. Both plants are watered every day.</text></g>' +
        '<path class="st dr x4" d="M170 121 L170 129 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv x4"><rect x="6" y="130" width="328" height="32" rx="8" class="box"/><text x="16" y="151" font-size="12.5" font-weight="700">4. After a week, the results are compared.</text></g>' +
        '<path class="st dr x5" d="M170 163 L170 171 m-5 -6 l5 6 l5 -6"/>' +
        '<g class="rv x5"><rect x="6" y="172" width="328" height="32" rx="8" class="boxa"/><text x="16" y="193" font-size="12.5" font-weight="700" class="acc">Conclusion: Plants need light to grow.</text></g>' +
        '</svg>',
      steps: [
        { s: 'Deney basamaklarını anlatan fiiller: [[pour]] dökmek, [[add]] eklemek, [[stir]] karıştırmak, [[heat]] ısıtmak, [[dissolve]] çözünmek.',
          h: '<table class="an-tbl"><tr><td><b>pour</b> dökmek</td><td><b>add</b> eklemek</td><td><b>mix / stir</b> karıştırmak</td></tr><tr><td><b>heat</b> ısıtmak</td><td><b>boil</b> kaynamak</td><td><b>cool</b> soğutmak</td></tr><tr><td><b>melt</b> erimek</td><td><b>freeze</b> donmak</td><td><b>dissolve</b> çözünmek</td></tr></table>' },
        { s: 'Bir deney: bitkilerin ışığa ihtiyacı var mı? Önce iki bitki saksılara konur: [[Two plants are put in pots.]]', on: '.x1' },
        { s: 'Biri karanlıkta, öteki güneşte tutulur: [[One is kept in the dark, the other in the sun.]]', on: '.x2' },
        { s: 'İkisi de her gün sulanır: [[Both plants are watered every day.]] Yalnız ışık değişir, su aynı kalır.', on: '.x3' },
        { s: 'Bir hafta sonra sonuçlar karşılaştırılır: [[After a week, the results are compared.]] Karanlıktaki bitki sararıp solar.', on: '.x4' },
        { s: 'Sonuç: [[Plants need light to grow.]] Dikkat et, adımlar edilgen ama sonuç cümlesi etken.', on: '.x5' }
      ] },

    { t: 'Deney raporunda edilgeni bul',
      steps: [{ s: 'Bir deney raporundan beş cümle. Edilgen olanlara dokun. Süreç anlatıyor diye her cümle edilgen değildir!' }],
      ia: { tip: 'gorselsec', q: '<p>Edilgen (<b>passive</b>) cümlelerin hepsine dokun.</p>', dogru: ['s1', 's3', 's5'],
        svg: '<svg class="an-svg" viewBox="0 0 340 214"><g data-b="s1" aria-label="Salt is added to the water."><rect x="4" y="4" width="332" height="36" rx="9" class="box"/><text x="16" y="28" font-size="15">Salt is added to the water.</text></g><g data-b="s2" aria-label="We wait for ten minutes."><rect x="4" y="46" width="332" height="36" rx="9" class="box"/><text x="16" y="70" font-size="15">We wait for ten minutes.</text></g><g data-b="s3" aria-label="The mixture is stirred."><rect x="4" y="88" width="332" height="36" rx="9" class="box"/><text x="16" y="112" font-size="15">The mixture is stirred.</text></g><g data-b="s4" aria-label="The salt dissolves."><rect x="4" y="130" width="332" height="36" rx="9" class="box"/><text x="16" y="154" font-size="15">The salt dissolves.</text></g><g data-b="s5" aria-label="The results are recorded."><rect x="4" y="172" width="332" height="36" rx="9" class="box"/><text x="16" y="196" font-size="15">The results are recorded.</text></g></svg>',
        hint: 'Edilgende [[is]] ya da [[are]] ile fiilin üçüncü hâli yan yana gelir. Fiil tek başına duruyorsa, yanında bu yardımcı yoksa cümle edilgen olabilir mi?',
        why: 'Edilgen olanlar: [[is added]], [[is stirred]] ve [[are recorded]]. [[We wait]] etken, [[The salt dissolves]] de etken: tuz kendiliğinden çözünür, onu çözen biri yok.' } },

    { t: 'İcat tarihleri ve “mümkün mü?” mantığı',
      base: '<svg class="an-svg" viewBox="0 0 340 176" role="img" aria-label="İcat ve keşif zaman şeridi; Marconi örneği">' +
        '<path class="st dr t1" d="M4 60 L18 60"/><path class="st dr t1" d="M26 60 L334 60"/>' +
        '<text x="22" y="64" font-size="12" text-anchor="middle" class="mut rv t1">≈</text>' +
        '<g class="rv t1"><circle cx="11" cy="60" r="4.5" class="boxa"/><text x="11" y="78" font-size="11" text-anchor="middle" class="mut">1440</text><text x="4" y="94" font-size="11.5">printing press</text><circle cx="70" cy="60" r="4.5" class="boxa"/><path class="ln" d="M70 36 L70 56"/><text x="66" y="32" font-size="11.5" text-anchor="end">telephone</text><text x="72" y="78" font-size="11" text-anchor="end" class="mut">1876</text><circle cx="77.5" cy="60" r="4.5" class="boxa"/><path class="ln" d="M77.5 36 L77.5 56"/><text x="82" y="32" font-size="11.5">light bulb</text><text x="76" y="78" font-size="11" class="mut">1879</text></g>' +
        '<g class="rv t2"><circle cx="137.5" cy="60" r="4.5" class="boxa"/><text x="137.5" y="48" font-size="11.5" text-anchor="middle">airplane</text><text x="137.5" y="78" font-size="11" text-anchor="middle" class="mut">1903</text><circle cx="200" cy="60" r="4.5" class="boxa"/><text x="200" y="48" font-size="11.5" text-anchor="middle">penicillin</text><text x="200" y="78" font-size="11" text-anchor="middle" class="mut">1928</text><circle cx="302.5" cy="60" r="4.5" class="boxa"/><text x="302.5" y="48" font-size="11.5" text-anchor="middle">Moon landing</text><text x="302.5" y="78" font-size="11" text-anchor="middle" class="mut">1969</text></g>' +
        '<g class="rv t3"><rect x="65" y="108" width="157.5" height="20" rx="6" class="boxa"/><text x="143.75" y="122" font-size="11.5" font-weight="700" text-anchor="middle">Marconi 1874–1937</text></g>' +
        '<g class="rv t4"><path class="st2" d="M225 66 L225 146" stroke-dasharray="4 4"/><circle cx="225" cy="60" r="4.5" class="boxa"/><text x="231" y="144" font-size="11.5" font-weight="700">computer 1938</text>' +
        '<text x="170" y="168" font-size="12" font-weight="700" text-anchor="middle" class="acc">1937 &lt; 1938 → Marconi bilgisayar kullanamazdı</text></g></svg>',
      steps: [
        { s: 'Birkaç önemli tarih: matbaa on beşinci yüzyıl, telefon bin sekiz yüz yetmiş altı, ampul bin sekiz yüz yetmiş dokuz.', on: '.t1' },
        { s: 'Uçak bin dokuz yüz üç, penisilin bin dokuz yüz yirmi sekiz, Ay’a iniş bin dokuz yüz altmış dokuz.', on: '.t2' },
        { s: 'Şimdi 2022 LGS’de çıkan mantık. Bir kişi ancak yaşadığı yıllar içinde icat edilen bir şeyi kullanabilir.',
          h: '<div class="an-rule">Ölüm yılı <b>&lt;</b> icat yılı → o icadı <b>kullanamazdı</b>.<br><small>Örnek: 1937’de ölen biri 1938’de icat edilen bir şeyi kullanamaz.</small></div>', on: '.t3' },
        { s: 'Yani kişinin ölüm yılı icat yılından önceyse, o icadı kullanmış olamaz. Tarihleri tek tek karşılaştır.', on: '.t4' }
      ] },

    { t: 'Ali Bey hangilerini duyamazdı?',
      steps: [{ s: 'Ali Bey bin sekiz yüz seksen ile bin dokuz yüz yirmi beş arasında yaşadı. Duymuş olamayacağı icat ve keşifleri ele.' }],
      ia: { tip: 'eleme', q: '<p><b>Ali Bey (1880–1925)</b> hangilerini <b>duymuş olamaz</b>? Onları ele.</p>',
        ogeler: ['the telephone (1876)', 'the light bulb (1879)', 'the airplane (1903)', 'television (1927)', 'penicillin (1928)', 'the Moon landing (1969)'], ele: [3, 4, 5],
        hint: 'Ölüm yılından sonraki tarihlere bak. Doğumundan önce yapılan bir icadı ise sonradan duyabilir.',
        why: 'Ali Bey 1925’te öldü. Televizyon, penisilin ve Ay’a iniş ondan sonra. Telefon ve ampul doğumundan önce icat edildi ama onları elbette duymuş ve kullanmış olabilir.',
        whyV: 'Ali Bey bin dokuz yüz yirmi beşte öldü. Televizyon, penisilin ve Ay’a iniş ondan sonra. Telefon ve ampul doğumundan önce icat edildi ama onları elbette duymuş ve kullanmış olabilir.' } },

    { t: 'Ara soru', cp: {
        q: '<table class="an-tbl"><tr><th>Scientist</th><th>Lived</th></tr><tr><td>Alexander Graham Bell</td><td>1847–1922</td></tr><tr><td>Thomas Edison</td><td>1847–1931</td></tr><tr><td>Nikola Tesla</td><td>1856–1943</td></tr></table>' +
           '<table class="an-tbl"><tr><th>Invention / discovery</th><th>Year</th></tr><tr><td>the airplane</td><td>1903</td></tr><tr><td>television</td><td>1927</td></tr><tr><td>penicillin</td><td>1928</td></tr></table>' +
           '<p>According to the tables, which one was <b>NOT possible</b>?</p>',
        c: ['Bell could see an airplane.', 'Edison could watch television.', 'Bell could hear about penicillin.', 'Tesla could hear about penicillin.'], a: 'C',
        hint: 'Her kişinin ölüm yılını icat yılıyla karşılaştır. Kim, icattan önce öldü?',
        why: 'Bell bin dokuz yüz yirmi iki yılında öldü; penisilin ise bin dokuz yüz yirmi sekizde keşfedildi. Yani Bell penisilini duyamazdı. Diğerleri tarihlere göre mümkün.' },
      steps: [{ s: 'Tarihleri karşılaştır.' }] },

    { t: 'Ünlü bilim insanları',
      base: '<table class="an-tbl">' +
        '<tr class="rv s1"><td><b>Al-Jazari</b> (El-Cezerî)</td><td>12.–13. yy mühendis; makineler kitabı; “robotiğin babası”</td></tr>' +
        '<tr class="rv s2"><td><b>Marie Curie</b></td><td>polonyum ve radyumu keşfetti; Nobel alan ilk kadın</td></tr>' +
        '<tr class="rv s3"><td><b>Cahit Arf</b></td><td>matematikçi; Arf değişmezi; 10 TL banknotunda</td></tr>' +
        '<tr class="rv s4"><td><b>Aziz Sancar</b></td><td>DNA onarımı araştırması; 2015 Nobel Kimya</td></tr>' +
        '<tr class="rv s5"><td><b>Gazi Yaşargil</b></td><td>mikroskopla beyin cerrahisinin öncüsü; “Yüzyılın Beyin Cerrahı”</td></tr></table>',
      steps: [
        { s: 'Metinlerde sık geçen bilim insanları. El-Cezerî, makineleri çizimleriyle anlatan bir kitap yazdı. Ona robotiğin babası denir.', on: '.s1' },
        { s: 'Marie Curie polonyum ve radyumu keşfetti. Nobel ödülü kazanan ilk kadın.', on: '.s2' },
        { s: 'Cahit Arf ünlü bir matematikçi; portresi on liralık banknotta.', on: '.s3' },
        { s: 'Aziz Sancar, hücrelerin hasarlı DNA’yı nasıl onardığını araştırdı ve iki bin on beşte Nobel Kimya Ödülü aldı.', on: '.s4' },
        { s: 'Gazi Yaşargil, mikroskopla beyin cerrahisinin öncüsü. 2025 LGS’de onun biyografisi soruldu.', on: '.s5' }
      ] },

    { t: 'Biyografi metni okuma',
      steps: [
        { s: 'Biyografide paragraflar başlıklara ayrılır. Kişisel hayat: doğum yeri, anne baba, evlilik. İpucu kelimeler [[was born in]], [[married]].',
          h: '<table class="an-tbl"><tr class="rv m1"><td><b>Personal Life</b></td><td>was born in, parents, married, children</td></tr>' +
             '<tr class="rv m2"><td><b>Education</b></td><td>went to school, studied, graduated from</td></tr>' +
             '<tr class="rv m3"><td><b>Career</b></td><td>worked as, became, moved to, taught at</td></tr>' +
             '<tr class="rv m4"><td><b>Achievements</b></td><td>invented, discovered, won a prize</td></tr></table>', on: '.m1' },
        { s: 'Eğitim: [[studied]], [[graduated from]], üniversite.', on: '.m2' },
        { s: 'Kariyer: [[worked as]], [[became]], [[moved to]].', on: '.m3' },
        { s: 'Başarılar: [[invented]], [[discovered]], [[won a prize]].', on: '.m4' },
        { s: 'Ve en önemli tuzak: “Hangi bilgi verilmemiştir” sorusunda açıkça yazanı say. Hobiler, akrabalar metinde yoksa o soru cevaplanamaz.',
          h: '<div class="an-trap">Doğum ve ölüm yılı varsa “kaç yıl yaşadı?” <b>hesaplanabilir</b>. Ama metinde yazmayan hobiler, öğretmeni, kardeşleri <b>cevaplanamaz</b>.</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p><b>Aziz Sancar</b> was born in Savur, Mardin, in 1946. He studied medicine at İstanbul University. Later, he moved to the USA and did research on how cells repair damaged DNA. In 2015, he won the Nobel Prize in Chemistry.</p><p>Which question can <b>NOT</b> be answered according to the text?</p>',
        c: ['Where was he born?', 'What did he study at university?', 'What are his hobbies?', 'When did he win the Nobel Prize?'], a: 'C',
        hint: 'Her sorunun cevabını metinde ara. Doğum yeri, bölümü ve ödül yılı yazıyor mu? Hangisi yok?',
        why: 'Doğum yeri Savur, bölümü tıp, ödül yılı iki bin on beş; hepsi metinde var. Ama hobilerinden hiç söz edilmiyor.' },
      steps: [{ s: 'Metinde açıkça yazanı bul.' }] },

    { t: 'Diyalogda soruyu bul',
      steps: [
        { s: 'Son olarak diyaloglar. Boşluktan sonraki cevaba bak. Cevap bir isimse soru [[Who]], bir yılsa [[When]]; cevap [[Because]] ile başlıyorsa soru [[Why]].',
          h: '<table class="an-tbl"><tr><td>Johannes Gutenberg.</td><td>→ <b>Who</b> invented it?</td></tr><tr><td>Around 1440.</td><td>→ <b>When</b> was it invented?</td></tr><tr><td>Because it helped people share knowledge.</td><td>→ <b>Why</b> do you think so?</td></tr><tr><td>It uses a sensor.</td><td>→ <b>How</b> does it work?</td></tr></table>' },
        { s: 'Mesela [[Around 1440]] cevabının sorusu [[When was it invented?]]' },
        { s: '2026 LGS’de zaman ifadesi soruldu. [[What is our next step? Now, we have to put salty water in the test tubes.]] Bu, şu an birlikte deney yapanların konuşması.',
          h: '<div class="an-trap">“<b>Now</b>, we have to…” → şu anda yapılan iş · “I <b>have been</b> busy doing my experiment.” → geçmişten bugüne olan</div>' },
        { s: '[[I have been busy doing my experiment]] ise geçmişten bugüne süren bir işi anlatır. Şu anki adım değildir.' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p><b>Ken:</b> What do you think is the most important invention of the last century?<br><b>Ayla:</b> - - - -<br><b>Ken:</b> Why do you think so?<br><b>Ayla:</b> Because it helps people communicate quickly.<br><b>Ken:</b> Do you know who invented it?<br><b>Ayla:</b> I have no idea.</p><p>Which one completes the dialogue?</p>',
        c: ['I guess it’s the mobile phone.', 'It was invented in 1973.', 'Because it is very cheap.', 'Scientists do a lot of experiments.'], a: 'A',
        hint: 'Boşluk “en önemli icat hangisi” sorusunun cevabı. Bir yıl mı, bir sebep mi, yoksa bir icadın adı mı gelmeli?',
        why: 'Soru “hangi icat” diye soruyor, cevap bir icadın adı olmalı: cep telefonu. Yıl [[When]] sorusunun, [[Because]] ile başlayan cevap [[Why]] sorusunun cevabıdır.' },
      steps: [{ s: 'Boşluktan önceki soruya bak.' }] },

    { t: 'Bilimin etkileri ve görüş bildirme',
      base: '<svg class="an-svg" viewBox="0 0 340 160" role="img" aria-label="Bilimin faydaları ve zararları">' +
        '<g class="rv e1"><rect x="4" y="4" width="162" height="152" rx="10" class="boxa"/><text x="85" y="26" font-size="13.5" font-weight="700" text-anchor="middle" class="acc">BENEFITS +</text>' +
        '<text x="14" y="52" font-size="12">cure diseases</text><text x="14" y="72" font-size="12">save lives</text><text x="14" y="92" font-size="12">make life easier</text><text x="14" y="112" font-size="12">communicate quickly</text><text x="14" y="132" font-size="12">explore space</text></g>' +
        '<g class="rv e2"><rect x="174" y="4" width="162" height="152" rx="10" class="box"/><text x="255" y="26" font-size="13.5" font-weight="700" text-anchor="middle">DRAWBACKS −</text>' +
        '<text x="184" y="52" font-size="12">pollute the air</text><text x="184" y="72" font-size="12">damage nature</text><text x="184" y="92" font-size="12">create waste</text><text x="184" y="112" font-size="12">make people lazy</text><text x="184" y="132" font-size="12">harmful chemicals</text></g></svg>',
      steps: [
        { s: 'Bilimin hayatımıza etkileri de konuşulur. Faydaları: [[Science cures diseases and saves lives.]] Hayatı kolaylaştırır.', on: '.e1' },
        { s: 'Zararları da olabilir: [[Factories pollute the air.]] [[Some chemicals damage nature.]]', on: '.e2' },
        { s: 'Görüş bildirirken: [[I think]], [[I believe]], [[In my opinion]]. Katılırsan [[I agree.]], katılmazsan [[I don’t agree.]] ya da [[I’m not sure about that.]]',
          h: '<div class="an-ex"><span class="an-l"><b>In my opinion</b>, the printing press is the most important invention.</span><span class="an-l"><b>I agree.</b> / <b>Exactly!</b> · <b>I don’t agree.</b> / <b>I’m not sure about that.</b></span></div>' },
        { s: 'Geleceği de sorabilirler: [[What will be the most important invention in the future?]] [[I believe it will be robots that do surgery.]]',
          h: '<div class="an-tip">Gelecek sorusu <b>will</b> ile: What <b>will</b> be …? → I believe it <b>will</b> be …</div>' }
      ] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. [[Invent]] olmayanı yapmak, [[discover]] var olanı bulmak. [[Physicist]] fizikçi, [[physician]] doktor.' },
        { s: 'Hipotez deneyden önce yapılan tahmindir. Süreçte [[is]] ya da [[are]], geçmiş tarihte [[was]] ya da [[were]] ve fiilin üçüncü hâli.' },
        { s: 'Ölüm yılı icattan önceyse o icat kullanılamaz. Biyografide yazmayan bilgi sorulamaz.' },
        { s: 'Sen de bir gün büyük bir keşif yapabilirsin. Bu üniteyi de bitirdin, harika!' }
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
  (window.LGS_AN = window.LGS_AN || {})['ing-science'] = L;
})();
