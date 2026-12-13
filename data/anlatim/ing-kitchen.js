/* Adım Adım Anlatım · İngilizce · 3. Ünite In the Kitchen (biçim: tools/ANLATIM.md)
   Altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i>; tools/anlatim_ses.py İngilizce sesle okur. */
(function () {
  var L = {
  title: 'In the Kitchen: Tarif ve Süreç Anlatma',
  desc: 'Sıralama sözcükleri ve adım mantığı, pişirme fiilleri, mutfak aletleri, miktarlar, How much / How many / How long, tat sıfatları, edilgen yapı ve tarif kartı hesapları.',
  ozet: [
    'Sıra: First / To begin with → Then / Next → After that → Finally. Sözcük yoksa mantığa bak: önce doğra, sonra kızart; servis en sonda.',
    'Bağlaçlar: <b>When</b> the water boils… (-ınca) · <b>While</b> it is cooking… (aynı anda) · <b>After</b> + V-ing (draining…). Tarif kartı: Serves · Ingredients (malzemeler) · Method (yapılış).',
    'Fiil ≠ alet: <b>grate</b> (rendelemek) – <b>grater</b> (rende); <b>boil</b> (kaynatmak) – <b>bowl</b> (kâse). <b>pot</b> = tencere, <b>pan</b> = tava, <b>oven</b> = fırın.',
    'Miktar: a pinch of salt · a clove of garlic · a slice of bread · a bunch of parsley · a cup of flour · a tablespoon of oil.',
    'How many + sayılabilen (eggs) · How much + sayılamayan (sugar, milk) · How long → süre · What does it taste like? → tat. Soruyu cevabın türünden bul.',
    'Tat: sweet, sour, salty, <b>spicy / hot</b> (biber acısı), <b>bitter</b> (kahve acısı), delicious, disgusting.',
    'Edilgen: nesne + is / are + V3. Sayılamayan → is (Salt is added), çoğul → are (The eggs are beaten).',
    'Tarif kartı: serves 4 → 8 kişi için her şey 2 katı. Toplam süre = hazırlık + pişirme (+ soğuma); aynı anda yapılan işler toplanmaz.'
  ],
  scenes: [
    { t: 'Bir süreci anlatmak',
      steps: [
        { s: 'Üçüncü ünite [[In the Kitchen]]. Burada asıl beceri şu: bir yemeğin nasıl yapıldığını adım adım anlatmak ve anlamak.' },
        { s: 'LGS’de tarif kartı, adımları sıralama, eksik adımı bulma ve tarif hakkında soru cevap eşleştirme çıkıyor.',
          h: '<div class="an-grid"><div><b>Sıralama</b>First… Then… Finally…</div><div><b>Kelimeler</b>chop, fry, pot, pan</div><div><b>Sorular</b>How much? How long?</div></div>' },
        { s: 'Tariflerde iki anlatım vardır. Emir kipi: [[Peel the potatoes.]] Edilgen yapı: [[The potatoes are peeled.]]',
          h: '<div class="an-rule"><b>Emir:</b> Peel the potatoes. Add some salt.<br><b>Edilgen:</b> The potatoes are peeled. Some salt is added.</div>' }
      ] },

    { t: 'Sıralama sözcükleri',
      base: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="Tarif adımlarının sırası">' +
        '<rect x="6" y="6" width="328" height="38" rx="9" class="boxa rv q1"/><text x="16" y="30" font-size="14" font-weight="700" class="rv q1"><tspan class="acc">First,</tspan> wash the rice.</text>' +
        '<rect x="6" y="54" width="328" height="38" rx="9" class="box rv q2"/><text x="16" y="78" font-size="14" font-weight="700" class="rv q2"><tspan class="acc">Then / Next,</tspan> chop the onion.</text>' +
        '<rect x="6" y="102" width="328" height="38" rx="9" class="box rv q3"/><text x="16" y="126" font-size="14" font-weight="700" class="rv q3"><tspan class="acc">After that,</tspan> fry them.</text>' +
        '<rect x="6" y="150" width="328" height="38" rx="9" class="box rv q4"/><text x="16" y="174" font-size="14" font-weight="700" class="rv q4"><tspan class="acc">Finally,</tspan> serve it hot.</text>' +
        '<text x="170" y="208" font-size="12" text-anchor="middle" class="mut rv q4">“Enjoy your meal!” her zaman en sonda</text></svg>',
      steps: [
        { s: 'Adımları bağlayan sözcüklerle başlayalım. İlk adım: [[First, wash the rice.]]', on: '.q1' },
        { s: 'Sonraki adımlar [[Then]] ya da [[Next]] ile gelir: [[Then, chop the onion.]]', on: '.q2' },
        { s: '[[After that, fry them.]] Yani “bundan sonra kızart”.', on: '.q3' },
        { s: 'Son adım [[Finally]] ile gelir: [[Finally, serve it hot.]] Afiyet olsun cümlesi de hep en sondadır.', on: '.q4' }
      ] },

    { t: 'Tuzak: sözcüğe değil mantığa bak',
      steps: [
        { s: 'Şimdi burada dikkat et. Sıralama sorularında her adımda bu sözcükler olmayabilir. O zaman mutfak mantığını kullan.' },
        { s: 'Bir şey kızartılmadan önce doğranır. Kek fırına girmeden önce fırın ısıtılır: [[Preheat the oven.]]',
          h: '<div class="an-trap"><b>Mantık sırası:</b> yıka → soy → doğra → pişir (kızart / haşla / fırınla) → soğut → servis et</div>' },
        { s: '[[When the water boils]] diyen adım, suyun ocağa konduğu adımdan sonra gelir.' },
        { s: '[[Your meal is ready]] ya da [[Enjoy your meal!]] gördüğün an, o adım en sondadır.' }
      ] },

    { t: 'Patates kızartması: adımları sırala',
      steps: [{ s: 'Tarifin adımları karışmış. Sıralama sözcüklerine ve mutfak mantığına bakarak adımları baştan sona diz.' }],
      ia: { tip: 'sirala', q: '<p><b>How to make chips</b>: adımları baştan sona sırala.</p>', ust: 'ilk adım', alt: 'son adım',
        ogeler: ['First, peel the potatoes.', 'Then, slice them.', 'Fry them in hot oil.', 'When they are golden, take them out.', 'Sprinkle salt and enjoy!'],
        hint: '[[First]] en başta, [[enjoy]] en sondadır. Arada şunu düşün: bir şey kızartılmadan önce dilimlenir; altın rengi olmadan da tavadan çıkmaz.',
        why: 'Önce soy, sonra dilimle, sonra kızart. [[When they are golden]] kızartmadan sonra gelir. Tuz ve afiyet olsun en sonda.' } },

    { t: 'Bağlaçlarla akış: When, While, After',
      base: '<svg class="an-svg" viewBox="0 0 340 250" role="img" aria-label="Makarna tarifinin akış şeması">' +
        '<rect x="6" y="4" width="328" height="36" rx="9" class="boxa rv l1"/><text x="16" y="27" font-size="13" class="rv l1"><tspan class="acc" font-weight="700">1.</tspan> Fill a pot with water.</text>' +
        '<path class="st dr l2" d="M170 40 v12 m-5 -5 l5 5 l5 -5"/>' +
        '<rect x="6" y="54" width="328" height="36" rx="9" class="box rv l2"/><text x="16" y="77" font-size="13" class="rv l2"><tspan class="acc" font-weight="700">When</tspan> the water boils, add the pasta.</text>' +
        '<path class="st dr l3" d="M170 90 v12 m-5 -5 l5 5 l5 -5"/>' +
        '<rect x="6" y="104" width="328" height="36" rx="9" class="box rv l3"/><text x="16" y="127" font-size="13" class="rv l3"><tspan class="acc" font-weight="700">While</tspan> it is cooking, make the sauce.</text>' +
        '<path class="st dr l4" d="M170 140 v12 m-5 -5 l5 5 l5 -5"/>' +
        '<rect x="6" y="154" width="328" height="36" rx="9" class="box rv l4"/><text x="16" y="177" font-size="13" class="rv l4"><tspan class="acc" font-weight="700">After draining</tspan> the pasta, add the sauce.</text>' +
        '<path class="st dr l5" d="M170 190 v12 m-5 -5 l5 5 l5 -5"/>' +
        '<rect x="6" y="204" width="328" height="36" rx="9" class="boxa rv l5"/><text x="16" y="227" font-size="13" class="rv l5"><tspan class="acc" font-weight="700">Finally,</tspan> serve it with cheese.</text></svg>',
      steps: [
        { s: 'Adımları başka sözcükler de bağlar. Hadi makarna yapalım. İlk adım: [[Fill a pot with water.]] Tencereyi suyla doldur.', on: '.l1' },
        { s: '[[When the water boils, add the pasta.]] [[When]] burada “-ınca” demek: su kaynayınca makarnayı ekle. Bu adım, su ocağa konduktan sonra gelir.', on: '.l2' },
        { s: '[[While it is cooking, make the sauce.]] [[While]] “-irken” demek: makarna pişerken sosu hazırla. İki iş aynı anda yapılır.', on: '.l3' },
        { s: '[[After draining the pasta, add the sauce.]] [[After]] ve fiilin ing hâli: makarnanın suyunu süzdükten sonra sosu ekle.', on: '.l4' },
        { s: 'Ve son adım: [[Finally, serve it with cheese.]] Bu bağlaçları görünce hangi adımın önce geldiğini kolayca bulursun.', on: '.l5' }
      ] },

    { t: 'Pişirme fiilleri',
      base: '<div class="an-grid"><div class="rv v1"><b>chop</b>doğramak</div><div class="rv v1"><b>slice</b>dilimlemek</div><div class="rv v1"><b>grate</b>rendelemek</div>' +
        '<div class="rv v2"><b>boil</b>kaynatmak</div><div class="rv v2"><b>fry</b>kızartmak</div><div class="rv v2"><b>bake</b>fırında pişirmek</div>' +
        '<div class="rv v3"><b>stir</b>karıştırmak</div><div class="rv v3"><b>pour</b>dökmek</div><div class="rv v3"><b>beat / whisk</b>çırpmak</div>' +
        '<div class="rv v4"><b>peel</b>soymak</div><div class="rv v4"><b>squeeze</b>sıkmak</div><div class="rv v4"><b>sprinkle</b>serpmek</div></div>',
      steps: [
        { s: 'Hazırlık fiilleri: [[chop]] doğramak, [[slice]] dilimlemek, [[grate]] rendelemek.', on: '.v1' },
        { s: 'Pişirme yöntemleri: [[boil]] kaynatmak ya da haşlamak, [[fry]] yağda kızartmak, [[bake]] fırında pişirmek.', on: '.v2' },
        { s: '[[stir]] kaşıkla karıştırmak, [[pour]] dökmek, [[beat]] ya da [[whisk]] yumurtayı çırpmak.', on: '.v3' },
        { s: '[[peel]] kabuğunu soymak, [[squeeze]] limonu sıkmak, [[sprinkle]] de üstüne serpmek.', on: '.v4' }
      ] },

    { t: 'Fiili anlamıyla eşleştir',
      steps: [{ s: 'Pişirme fiillerini Türkçe anlamlarıyla eşleştir. Önce fiile, sonra anlamına dokun.' }],
      ia: { tip: 'eslestir', q: '<p>Her fiili anlamıyla eşleştir.</p>', solBaslik: 'Fiil', sagBaslik: 'Anlam',
        sol: ['grate', 'stir', 'peel', 'squeeze', 'sprinkle', 'bake'],
        sag: ['rendelemek', 'karıştırmak', 'kabuğunu soymak', 'sıkmak', 'üstüne serpmek', 'fırında pişirmek'],
        hint: 'Limonla ne yaparız? Peynirle ne yaparız? Kek nerede pişer? Böyle düşünerek eşleştir.',
        why: '[[Grate]] rendelemek, [[stir]] karıştırmak, [[peel]] kabuğunu soymak, [[squeeze]] sıkmak, [[sprinkle]] serpmek, [[bake]] fırında pişirmek.' } },

    { t: 'Mutfak aletleri ve iki tuzak',
      steps: [
        { s: 'Aletler: [[pot]] tencere, [[pan]] tava, [[oven]] fırın, [[bowl]] kâse, [[grater]] rende, [[kettle]] su ısıtıcısı.',
          h: '<svg class="an-svg" viewBox="0 0 340 240" role="img" aria-label="Tencere, tava, fırın, rende, kâse ve su ısıtıcısı">' +
             '<path class="st dr u1" d="M12 46 h88"/><rect x="18" y="48" width="76" height="54" rx="6" class="box rv u1"/><path class="st dr u1" d="M18 60 h-10 M94 60 h10"/>' +
             '<text x="56" y="80" font-size="12" text-anchor="middle" class="acc rv u3">derin</text>' +
             '<rect x="128" y="86" width="72" height="16" rx="5" class="box rv u1"/><path class="st dr u1" d="M200 92 h44"/>' +
             '<text x="164" y="78" font-size="12" text-anchor="middle" class="acc rv u3">sığ</text>' +
             '<rect x="258" y="42" width="76" height="60" rx="6" class="box rv u1"/><rect x="268" y="60" width="56" height="32" rx="4" class="boxa rv u1"/><circle cx="276" cy="51" r="3" class="boxa rv u1"/><circle cx="288" cy="51" r="3" class="boxa rv u1"/>' +
             '<text x="56" y="122" font-size="12.5" font-weight="700" text-anchor="middle" class="rv u1">pot · tencere</text><text x="56" y="138" font-size="11" text-anchor="middle" class="mut rv u1">boil pasta</text>' +
             '<text x="170" y="122" font-size="12.5" font-weight="700" text-anchor="middle" class="rv u1">pan · tava</text><text x="170" y="138" font-size="11" text-anchor="middle" class="mut rv u1">fry eggs</text>' +
             '<text x="296" y="122" font-size="12.5" font-weight="700" text-anchor="middle" class="rv u1">oven · fırın</text><text x="296" y="138" font-size="11" text-anchor="middle" class="mut rv u1">bake a cake</text>' +
             '<rect x="34" y="156" width="44" height="46" rx="5" class="box rv u2"/><circle cx="46" cy="168" r="2.5" class="boxa rv u2"/><circle cx="60" cy="168" r="2.5" class="boxa rv u2"/><circle cx="46" cy="182" r="2.5" class="boxa rv u2"/><circle cx="60" cy="182" r="2.5" class="boxa rv u2"/><circle cx="53" cy="194" r="2.5" class="boxa rv u2"/>' +
             '<path d="M128 172 Q170 222 212 172 Z" class="box rv u2"/>' +
             '<rect x="272" y="164" width="48" height="38" rx="10" class="box rv u1"/><path class="st dr u1" d="M272 176 l-14 -10"/><path class="st dr u1" d="M284 164 q12 -14 24 0"/>' +
             '<text x="56" y="218" font-size="12.5" font-weight="700" text-anchor="middle" class="rv u2">grater · rende</text><text x="56" y="232" font-size="11" text-anchor="middle" class="mut rv u2">grate cheese</text>' +
             '<text x="170" y="218" font-size="12.5" font-weight="700" text-anchor="middle" class="rv u2">bowl · kâse</text><text x="170" y="232" font-size="11" text-anchor="middle" class="mut rv u2">mix in a bowl</text>' +
             '<text x="296" y="218" font-size="12.5" font-weight="700" text-anchor="middle" class="rv u1">kettle</text><text x="296" y="232" font-size="11" text-anchor="middle" class="mut rv u1">boil water</text></svg>', on: '.u1' },
        { s: 'Derin olan [[pot]], içinde su kaynatırız. Sığ olan [[pan]], içinde yumurta kızartırız.', on: '.u3' },
        { s: 'Fiil ile aleti karıştırma. [[grate]] rendelemek bir eylem, [[grater]] ise rendenin kendisi.', on: '.u2' },
        { s: '2025 LGS’de [[bowl]] ile [[boil]] yer değiştirmiş olarak soruldu. Yazılışları benzer, ama biri kâse, biri kaynatmak.',
          h: '<div class="an-trap"><b>bowl</b> = kâse (alet) &nbsp;·&nbsp; <b>boil</b> = kaynatmak (yöntem)</div>' }
      ] },

    { t: 'Alet mi, fiil mi?',
      steps: [{ s: 'Sekiz kelimeden yalnızca mutfak aletleri kalsın. Eylem bildiren kelimeleri ele. Benzer yazılışlara dikkat!' }],
      ia: { tip: 'eleme', q: '<p>Mutfak aleti <b>olmayanları</b> (fiilleri) ele.</p>',
        ogeler: ['pot', 'grate', 'pan', 'boil', 'grater', 'bowl', 'slice', 'kettle'], ele: [1, 3, 6],
        hint: '[[Grate]] ile [[grater]], [[bowl]] ile [[boil]] çok benzer. Hangisi bir eşya, hangisi bir eylem?',
        why: '[[Grate]] rendelemek, [[boil]] kaynatmak, [[slice]] dilimlemek: üçü de fiil. [[Pot]], [[pan]], [[grater]], [[bowl]] ve [[kettle]] ise alet.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>How to make menemen</b></p><p>I. Chop the onions and peppers.<br>II. Add the tomatoes and eggs and stir.<br>III. Fry the onions and peppers in a pan with some oil.<br>IV. Serve it hot with fresh bread.</p><p>Which <b>two steps should change places</b> to make the recipe correct?</p>',
        c: ['I and II', 'II and III', 'III and IV', 'I and IV'], a: 'B',
        hint: 'Soğan ve biber domatesten önce mi kızartılır, sonra mı? Mantık sırasını düşün.',
        why: 'Önce doğrarız, sonra soğan ve biberi kızartırız, ardından domates ve yumurtayı ekleriz, en son servis ederiz. Yani ikinci ve üçüncü adımlar yer değiştirmeli.' },
      steps: [{ s: 'Mutfak mantığını kullanma zamanı.' }] },

    { t: 'Tarif kartını okumak ve malzemeler',
      base: '<svg class="an-svg" viewBox="0 0 340 232" role="img" aria-label="Pancakes tarif kartı">' +
        '<rect x="4" y="4" width="332" height="224" rx="12" class="boxa"/>' +
        '<text x="170" y="26" font-size="15" font-weight="700" text-anchor="middle" class="acc">PANCAKES</text>' +
        '<text x="170" y="46" font-size="12" text-anchor="middle" class="rv c1">Serves 4 · Prep: 10 min · Cook: 15 min</text>' +
        '<text x="16" y="70" font-size="13" font-weight="700" class="acc rv c2">Ingredients</text>' +
        '<text x="16" y="87" font-size="12" class="rv c2">• 2 eggs   • 1 cup of milk</text>' +
        '<text x="16" y="103" font-size="12" class="rv c2">• 1 cup of flour   • a pinch of salt</text>' +
        '<text x="16" y="119" font-size="12" class="rv c2">• some butter   • honey</text>' +
        '<text x="16" y="143" font-size="13" font-weight="700" class="acc rv c3">Method</text>' +
        '<text x="16" y="160" font-size="12" class="rv c3">1. Beat the eggs in a bowl.</text>' +
        '<text x="16" y="176" font-size="12" class="rv c3">2. Add the milk and flour, and mix well.</text>' +
        '<text x="16" y="192" font-size="12" class="rv c3">3. Fry the mixture in a pan with butter.</text>' +
        '<text x="16" y="208" font-size="12" class="rv c3">4. Serve with honey.</text></svg>',
      steps: [
        { s: 'LGS tarifleri çoğu zaman bir kart olarak verir. En üstte kaç kişilik olduğu ve süreler yazar: [[Serves 4]], hazırlık on, pişirme on beş dakika.', on: '.c1' },
        { s: '[[Ingredients]] malzemeler demek. [[What are the ingredients?]] ya da [[What do I need?]] sorusunun cevabı burada.', on: '.c2' },
        { s: '[[Method]] ise yapılış, yani adımlar. [[How do you make it?]] sorusunun cevabı da burada.', on: '.c3' },
        { s: 'Malzeme kelimelerini de tanı: [[onion]] soğan, [[garlic]] sarımsak, [[flour]] un, [[butter]] tereyağı, [[minced meat]] kıyma, [[lentils]] mercimek.',
          h: '<div class="an-grid"><div><b>Vegetables</b>onion, garlic, pepper, parsley, mushroom</div><div><b>Dairy &amp; others</b>milk, butter, cheese, flour, rice, lentils</div><div><b>Spices</b>salt, black pepper, mint, cinnamon</div></div>' },
        { s: 'Bir tuzak: “Kekte hangisi yok?” diye sorulursa öneri cümlesine dikkat et. [[Next time, add some chocolate.]] diyorsa çikolata şu an kekte yoktur.',
          h: '<div class="an-trap">“The lemon is a bit too much.” → limon kekte <b>var</b> · “Next time, add some chocolate.” → çikolata kekte <b>yok</b></div>' }
      ] },

    { t: 'Miktarlar',
      base: '<table class="an-tbl"><tr><th>Kalıp</th><th>Örnek</th></tr>' +
        '<tr class="rv m1"><td>a pinch of</td><td>a pinch of salt <small>(bir tutam)</small></td></tr>' +
        '<tr class="rv m1"><td>a clove of</td><td>two cloves of garlic <small>(diş)</small></td></tr>' +
        '<tr class="rv m2"><td>a slice of</td><td>a slice of bread <small>(dilim)</small></td></tr>' +
        '<tr class="rv m2"><td>a bunch of</td><td>a bunch of parsley <small>(demet)</small></td></tr>' +
        '<tr class="rv m3"><td>a cup / a glass of</td><td>a cup of flour <small>(su bardağı)</small></td></tr>' +
        '<tr class="rv m3"><td>a tablespoon / a teaspoon of</td><td>two tablespoons of oil</td></tr></table>',
      steps: [
        { s: 'Tariflerde miktarlar çok sık geçer. [[a pinch of salt]], bir tutam tuz. [[two cloves of garlic]], iki diş sarımsak.', on: '.m1' },
        { s: '[[a slice of bread]], bir dilim ekmek. [[a bunch of parsley]], bir demet maydanoz.', on: '.m2' },
        { s: '[[a cup of flour]], bir su bardağı un. [[two tablespoons of oil]], iki yemek kaşığı yağ.', on: '.m3' }
      ] },

    { t: 'Soruyu cevaptan bul',
      steps: [
        { s: 'Şimdi LGS’nin bir başka sevdiği soru. Diyalogda soru boştur, cevaba bakıp soruyu bulursun.' },
        { s: '[[How many]] sayılabilen şeyler için: [[How many eggs?]] Cevap [[Three]].',
          h: '<table class="an-tbl"><tr class="rv h1"><td><b>How many</b> eggs?</td><td>Three. / Not many.</td></tr>' +
             '<tr class="rv h2"><td><b>How much</b> sugar?</td><td>Two cups. / Not much.</td></tr>' +
             '<tr class="rv h3"><td><b>How long</b> does it take?</td><td>About 30 minutes.</td></tr>' +
             '<tr class="rv h4"><td><b>What does it taste like?</b></td><td>It’s sweet and a bit sour.</td></tr>' +
             '<tr class="rv h5"><td><b>How do you make it?</b></td><td>First, … Then, …</td></tr></table>', on: '.h1' },
        { s: '[[How much]] sayılamayanlar için: şeker, süt, un. [[How much sugar?]] Cevap [[Two cups]].', on: '.h2' },
        { s: '[[How long]] süreyi sorar. Cevapta [[About 30 minutes]] varsa soru budur.', on: '.h3' },
        { s: 'Tadı sormak için [[What does it taste like?]] Adımlar anlatılıyorsa da [[How do you make it?]]', on: '.h4,.h5' },
        { s: 'Bir de cevapta zaten verilmiş bilgiyi yeniden soran şık yanlıştır. Bunu da unutma.' }
      ] },

    { t: 'Cevaba göre soru kelimesi',
      steps: [{ s: 'Sekiz cevap var. Her birinin sorusu hangi kalıpla başlar? Cevabı doğru kutuya yerleştir.' }],
      ia: { tip: 'grup', q: '<p>Cevapları sorusuna göre yerleştir.</p>', gruplar: ['How many…?', 'How much…?', 'How long…?'],
        ogeler: [{ m: 'Three eggs.', g: 0 }, { m: 'Two cloves of garlic.', g: 0 }, { m: 'Four tomatoes.', g: 0 },
          { m: 'Two cups of milk.', g: 1 }, { m: 'A pinch of salt.', g: 1 }, { m: 'Some flour.', g: 1 },
          { m: 'About 20 minutes.', g: 2 }, { m: 'For an hour.', g: 2 }],
        hint: 'Sayılabilen şeyler [[How many]], sayılamayanlar [[How much]], süre ise [[How long]]. [[Cloves]] ve [[cups]] sayılır mı?',
        why: 'Yumurta, domates ve sarımsak dişleri sayılır: [[How many]]. Süt, tuz, un sayılamaz: [[How much]]. Süreler: [[How long]].' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>Ayşe:</b> I’m making a carrot cake for the party. ______?<br><b>Emre:</b> About forty minutes. Don’t open the oven before that!</p><p>Which question completes the dialogue?</p>',
        c: ['How much flour do you need', 'How long does it take to bake', 'What does it taste like', 'How many carrots do you use'], a: 'B',
        hint: 'Cevap bir miktar mı, bir sayı mı, bir tat mı, yoksa bir süre mi?',
        why: '[[About forty minutes]] bir süredir. Süreyi soran kalıp [[How long]]. Doğru soru: [[How long does it take to bake?]]' },
      steps: [{ s: 'Cevabın türüne bak ve soruyu bul.' }] },

    { t: 'Tat sıfatları ve iki “acı”',
      base: '<div class="an-grid"><div class="rv z1"><b>sweet</b>tatlı · honey</div><div class="rv z1"><b>sour</b>ekşi · lemon</div><div class="rv z1"><b>salty</b>tuzlu</div><div class="rv z2"><b>spicy / hot</b>biber acısı</div><div class="rv z2"><b>bitter</b>kahve, ilaç acısı</div><div class="rv z3"><b>delicious</b>lezzetli</div></div>',
      steps: [
        { s: 'Tatlar: [[sweet]] tatlı, [[sour]] ekşi, [[salty]] tuzlu.', on: '.z1' },
        { s: 'Burada dikkat. Türkçedeki “acı” İngilizcede ikiye ayrılır. Biberin acısı [[spicy]] ya da [[hot]].', on: '.z2' },
        { s: 'Şekersiz kahvenin, ilacın acısı ise [[bitter]]. Limonata çok ekşiyse kelime [[sour]] olur.' },
        { s: 'Ve genel yorumlar: [[delicious]] ya da [[tasty]] lezzetli, [[disgusting]] iğrenç.', on: '.z3' }
      ] },

    { t: 'İki “acı” tuzağı',
      steps: [{ s: 'Tat kelimeleriyle ilgili her ifadeye karar ver: doğru mu, yanlış mı?' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: 'Acı biber için “bitter” kullanılır.', d: false, a: 'Biber acısı spicy ya da hot.' },
          { m: 'Şekersiz kahve “bitter” olur.', d: true, a: 'Kahve ve ilaç acısı bitter.' },
          { m: 'Çok ekşi bir limonata “sour” olur.', d: true, a: 'Ekşi = sour.' },
          { m: '“Disgusting” lezzetli demektir.', d: false, a: 'Disgusting iğrenç; lezzetli delicious ya da tasty.' }],
        hint: 'Türkçedeki “acı” İngilizcede ikiye ayrılır. Biberin yaktığı acı ile kahvenin acısı aynı kelime değil.',
        why: 'Biber [[spicy]], kahve [[bitter]], limon [[sour]]. [[Disgusting]] ise iğrenç demek; lezzetli olan [[delicious]].' } },

    { t: 'Edilgen yapı ile süreç',
      steps: [
        { s: 'Tarif anlatırken işi kimin yaptığı önemli değildir. Bu yüzden edilgen yapı kullanılır.',
          h: '<div class="an-rule"><b>Nesne + is / are + V3</b></div>' },
        { s: '[[We wash the tomatoes]] cümlesi [[The tomatoes are washed]] olur. Domatesler çoğul, o yüzden [[are]].',
          h: '<table class="an-tbl"><tr class="rv e1"><td>We wash the tomatoes.</td><td>The tomatoes <b>are washed</b>.</td></tr>' +
             '<tr class="rv e2"><td>We add some salt.</td><td>Some salt <b>is added</b>.</td></tr>' +
             '<tr class="rv e3"><td>We bake the cake.</td><td>The cake <b>is baked</b>.</td></tr></table>', on: '.e1' },
        { s: 'Tuz sayılamaz, o yüzden [[Some salt is added]]. Un, süt, şeker, yağ da hep [[is]] alır.', on: '.e2' },
        { s: 'Tekil isimler de [[is]] alır: [[The cake is baked for forty minutes.]]', on: '.e3' },
        { s: 'Düzensiz fiillere dikkat: [[put]], [[cut]] aynı kalır; [[eat]] ise [[eaten]], [[make]] ise [[made]] olur.',
          h: '<div class="an-trap">“Some cheese <span class="an-bad-t">are</span> put…” ✗ → cheese sayılamaz → <b>is</b> ✓</div>' }
      ] },

    { t: 'Edilgen cümleyi tamamla',
      steps: [{ s: 'Tarif cümlelerini edilgen yapıyla tamamla. İsim tekil mi, çoğul mu, sayılabilir mi? Ona bak.' }],
      ia: { tip: 'bosluk', q: '<p>Edilgen tarif cümlelerini tamamla.</p>',
        metin: 'The tomatoes [_] washed.<br>Some sugar [_] added.<br>The cake is [_] for forty minutes.',
        secenek: ['are', 'is', 'am', 'baked', 'bake', 'baking'], cevap: ['are', 'is', 'baked'],
        hint: 'Çoğul isim [[are]], sayılamayan isim [[is]] alır. Edilgende [[is]] ya da [[are]] kelimesinden sonra fiilin üçüncü hâli gelir.',
        why: '[[The tomatoes are washed]], çünkü domatesler çoğul. [[Some sugar is added]], çünkü şeker sayılamaz. [[The cake is baked]]: fiilin üçüncü hâli.' } },

    { t: 'Tarif kartı hesapları',
      steps: [
        { s: 'Son olarak tarif kartı hesapları. [[Serves 4]] dört kişilik demek. Sekiz kişi için her şey iki katına çıkar.',
          h: '<div class="an-ex"><span class="an-l"><b>Serves 4:</b> 3 eggs, 2 cups of flour</span><span class="an-l">8 kişi → 6 eggs, 4 cups of flour</span><span class="an-l">2 kişi → yarısı (half a cup)</span></div>' },
        { s: 'Toplam süre, hazırlık süresi artı pişirme süresidir. Servisten önce soğuma süresi varsa onu da ekle.',
          h: '<div class="an-rule"><b>prep time + cooking time (+ let it cool)</b> = toplam</div>' +
             '<svg class="an-svg" viewBox="0 0 340 166" role="img" aria-label="Süre şeridi: art arda ve aynı anda yapılan işler">' +
             '<text x="10" y="14" font-size="11.5" class="mut rv tA">art arda: süreler toplanır</text>' +
             '<rect x="10" y="22" width="50" height="26" rx="5" class="boxa rv tA"/><text x="35" y="39" font-size="11" text-anchor="middle" class="rv tA">prep 10</text>' +
             '<rect x="60" y="22" width="100" height="26" rx="5" class="box rv tA"/><text x="110" y="39" font-size="11" text-anchor="middle" class="rv tA">cook 20</text>' +
             '<rect x="160" y="22" width="75" height="26" rx="5" class="boxa rv tA"/><text x="197" y="39" font-size="11" text-anchor="middle" class="rv tA">cool 15</text>' +
             '<text x="244" y="40" font-size="13" font-weight="700" class="acc rv tA">= 45 min</text>' +
             '<text x="10" y="80" font-size="11.5" class="mut rv tB">While the oven is preheating, prepare the dough.</text>' +
             '<rect x="10" y="88" width="50" height="24" rx="5" class="box rv tB"/><text x="35" y="104" font-size="11" text-anchor="middle" class="rv tB">oven 10</text>' +
             '<rect x="10" y="116" width="50" height="24" rx="5" class="boxa rv tB"/><text x="35" y="132" font-size="11" text-anchor="middle" class="rv tB">prep 10</text>' +
             '<rect x="60" y="102" width="100" height="24" rx="5" class="box rv tB"/><text x="110" y="118" font-size="11" text-anchor="middle" class="rv tB">bake 20</text>' +
             '<text x="35" y="158" font-size="11.5" text-anchor="middle" class="acc rv tB">aynı anda</text>' +
             '<text x="170" y="119" font-size="13" font-weight="700" class="acc rv tB">= 30 min (40 değil!)</text></svg>', on: '.tA' },
        { s: 'Ama metin [[While the oven is preheating]] diyorsa iki iş aynı anda yapılıyordur. O süreler toplanmaz.',
          h: '<div class="an-trap"><b>While…</b> = aynı anda → süreleri toplama!</div>', on: '.tB' }
      ] },

    { t: 'Kaç yumurta gerekir?',
      steps: [{ s: 'Tarif dört kişilik, ama Selin altı kişiye pişirecek. Gereken yumurta sayısını kaydırıcıyla bul.' }],
      ia: { tip: 'kaydir', q: '<p><b>Pancakes</b> — <b>Serves 4</b>: 2 eggs, 1 cup of milk, 1 cup of flour.</p><p>Selin is cooking for <b>6 people</b>. How many eggs does she need?</p>',
        min: 0, max: 12, adim: 1, cevap: 3, tol: 0, birim: 'eggs', etiket: [0, 2, 4, 6, 8, 10, 12],
        hint: '[[Serves 4]] dört kişilik demek. Önce iki kişiye kaç yumurta düştüğünü bul; altı kişi bunun kaç katı?',
        why: 'Dört kişiye iki yumurta, yani iki kişiye bir yumurta. Altı kişi için üç yumurta gerekir.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>Apple Pie</b> — Serves 6<br>Prep time: 15 minutes · Baking time: 30 minutes<br>Let it cool for 10 minutes before serving.</p><p>Selin starts preparing the pie at <b>4:00 p.m.</b> When can she serve it?</p>',
        c: ['At 4:30 p.m.', 'At 4:45 p.m.', 'At 4:55 p.m.', 'At 5:05 p.m.'], a: 'C',
        hint: 'Üç süreyi topla: hazırlık, pişirme ve soğuma. Hiçbiri aynı anda yapılmıyor.',
        why: 'On beş artı otuz artı on, toplam elli beş dakika. Saat dörtten elli beş dakika sonra, yani dördü elli beş geçe servis eder.' },
      steps: [{ s: 'Biraz hesap yapalım. Soğuma süresini unutma.' }] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. Sıralamada sözcüklere ve mutfak mantığına bak; servis her zaman en sonda.' },
        { s: '[[pot]] tencere, [[pan]] tava. [[grate]] fiil, [[grater]] alet. [[bowl]] kâse, [[boil]] kaynatmak.' },
        { s: 'Soruyu cevaptan bul: süre [[How long]], sayılamayan [[How much]], sayılabilen [[How many]].' },
        { s: 'Biber acısı [[spicy]], kahve acısı [[bitter]]. Edilgende sayılamayan isim [[is]] alır. Ellerine sağlık, bu ünite de tamam!' }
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
  (window.LGS_AN = window.LGS_AN || {})['ing-kitchen'] = L;
})();
