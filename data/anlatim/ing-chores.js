/* Adım Adım Anlatım · İngilizce · 8. Ünite Chores (biçim: tools/ANLATIM.md)
   Altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i>; tools/anlatim_ses.py İngilizce sesle okur. */
(function () {
  var L = {
  title: 'Chores: Ev İşleri',
  desc: 'Odalara göre ev işleri, do / make kalıpları, araç–gereçler, sevme–sevmeme ölçeği, have to / don’t have to / mustn’t, sıklık ve görev çizelgesi, ev işlerinde zamanlar, rica–teklif ve şikâyet cevapları.',
  ozet: [
    '<b>do</b> the dishes / the laundry / the ironing / the shopping · <b>make</b> the bed / breakfast / a mess. “do the bed” ✗',
    'set (lay) the table (yemekten önce) ↔ clear the table (sonra) · load ↔ unload the dishwasher · take out the rubbish · hang out the washing (ipe) ↔ hang up the clothes (askıya).',
    'vacuum (elektrik süpürgesi) · sweep (çalı süpürge) · mop (paspas) · dust (toz al) · iron (ütüle) · water the plants · feed / walk the dog.',
    '<b>don’t mind</b> = fark etmez, yaparım (nötr) · <b>can’t stand</b> = nefret ederim. Arkasından V-ing.',
    'have to / must = zorunlu · <b>don’t have to</b> = gerek yok · <b>mustn’t</b> = yasak · be responsible for + V-ing · take turns.',
    'Sıklık: always › usually › often › sometimes › rarely › never; every other day = gün aşırı. Çizelgede he/she/it → sets, does, waters; twice as often = iki kat sık.',
    'Geçmiş: vacuumed, did, took out, swept · şimdi: is vacuuming now · anında teklif: I’ll take it out · plan: be going to.',
    'Would you mind + V-ing? → <b>Not at all.</b> = kabul · “Yes, I do.” = sakıncası var (ret).',
    'Tarif sorularında işin adı değil, aleti ya da yeri verilir: “a hot tool on a special board” → ironing.'
  ],
  scenes: [
    { t: 'Odalara göre ev işleri',
      base: '<svg class="an-svg" viewBox="0 0 340 240" role="img" aria-label="Odalara göre ev işleri: ev kesiti">' +
        '<path class="boxa rv k0" d="M4 70 L170 10 L336 70 Z"/>' +
        '<text x="170" y="58" font-size="13.5" font-weight="700" text-anchor="middle" class="acc rv k0">HOUSEHOLD CHORES</text>' +
        '<g class="rv g1"><rect x="4" y="72" width="108" height="80" rx="6" class="box"/><text x="58" y="91" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">Kitchen</text>' +
        '<text x="58" y="110" font-size="11" text-anchor="middle">do the dishes</text><text x="58" y="126" font-size="11" text-anchor="middle">set the table</text><text x="58" y="142" font-size="11" text-anchor="middle">cook</text></g>' +
        '<g class="rv g2"><rect x="116" y="72" width="108" height="80" rx="6" class="box"/><text x="170" y="91" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">Living room</text>' +
        '<text x="170" y="110" font-size="11" text-anchor="middle">vacuum</text><text x="170" y="126" font-size="11" text-anchor="middle">the carpet</text><text x="170" y="142" font-size="11" text-anchor="middle">dust</text></g>' +
        '<g class="rv g2"><rect x="228" y="72" width="108" height="80" rx="6" class="box"/><text x="282" y="91" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">Bedroom</text>' +
        '<text x="282" y="110" font-size="11" text-anchor="middle">make the bed</text><text x="282" y="126" font-size="11" text-anchor="middle">tidy up</text></g>' +
        '<g class="rv g3"><rect x="4" y="156" width="108" height="80" rx="6" class="box"/><text x="58" y="175" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">Bathroom</text>' +
        '<text x="58" y="194" font-size="11" text-anchor="middle">clean the</text><text x="58" y="210" font-size="11" text-anchor="middle">bathroom</text><text x="58" y="226" font-size="11" text-anchor="middle">mop the floor</text></g>' +
        '<g class="rv g3"><rect x="116" y="156" width="108" height="80" rx="6" class="box"/><text x="170" y="175" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">Laundry</text>' +
        '<text x="170" y="194" font-size="11" text-anchor="middle">do the laundry</text><text x="170" y="210" font-size="11" text-anchor="middle">iron</text></g>' +
        '<g class="rv g3"><rect x="228" y="156" width="108" height="80" rx="6" class="box"/><text x="282" y="175" font-size="11" font-weight="700" text-anchor="middle" class="acc">Garden / Outside</text>' +
        '<text x="282" y="194" font-size="11" text-anchor="middle">water the plants</text><text x="282" y="210" font-size="11" text-anchor="middle">walk the dog</text></g></svg>',
      steps: [
        { s: 'Sekizinci ünite [[Chores]], yani ev işleri. LGS’de genelde resim eşleştirme ve “kim hangi işi yapıyor” soruları gelir.', on: '.k0' },
        { s: 'Mutfakta: [[do the dishes]] bulaşık yıkamak, [[set the table]] sofrayı kurmak, [[cook]] yemek yapmak.', on: '.g1' },
        { s: 'Salonda [[vacuum the carpet]] halıyı süpürmek, [[dust]] toz almak. Yatak odasında [[make the bed]] ve [[tidy up]] toplamak.', on: '.g2' },
        { s: 'Banyoda [[mop the floor]] paspaslamak; çamaşırda [[do the laundry]] ve [[iron]]; bahçede [[water the plants]] ve [[walk the dog]].', on: '.g3' }
      ] },

    { t: 'do mu, make mi?',
      steps: [
        { s: 'En çok karıştırılan nokta [[do]] ile [[make]]. Bulaşık, çamaşır, ütü ve alışveriş [[do]] ile kurulur.',
          h: '<div class="an-rule"><b>do</b> <span class="dm1">the dishes · the laundry · the ironing · the shopping</span> · the cooking · the housework</div>' },
        { s: '[[do the dishes]], [[do the laundry]], [[do the ironing]], [[do the shopping]].', mk: '.dm1' },
        { s: 'Ama yatak [[make]] ile: [[make the bed]]. Kahvaltı hazırlamak da [[make breakfast]], ortalığı dağıtmak [[make a mess]].',
          h: '<div class="an-rule"><b>make</b> the bed · breakfast · a mess</div>' },
        { s: 'Yani [[do the bed]] diye bir şey yok. Bu bir tuzak.',
          h: '<div class="an-trap"><span class="an-bad-t">do the bed</span> ✗ → <b>make the bed</b> ✓</div>' },
        { s: 'LGS aynı işi şıkta başka sözcüklerle verebilir. Mesela [[prepare the dinner]] ile [[cook the meals]] aynı iş. Eş anlamlıları tanı.',
          h: '<table class="an-tbl"><tr><td>wash the dishes</td><td>= do the dishes = do the washing-up</td></tr><tr><td>prepare the dinner</td><td>= cook the meals</td></tr><tr><td>lay the table</td><td>= set the table</td></tr><tr><td>take the dog for a walk</td><td>= walk the dog</td></tr></table>' }
      ] },

    { t: 'do ya da make: kutulara ayır',
      steps: [{ s: 'Sekiz ev işini fiiline göre iki kutuya ayır: [[do]] ile mi kurulur, [[make]] ile mi?' }],
      ia: { tip: 'grup', q: '<p>Her ifade hangi fiille kurulur?</p>', gruplar: ['do', 'make'],
        ogeler: [{ m: '… the dishes', g: 0 }, { m: '… the laundry', g: 0 }, { m: '… the ironing', g: 0 }, { m: '… the shopping', g: 0 },
          { m: '… the bed', g: 1 }, { m: '… breakfast', g: 1 }, { m: '… a mess', g: 1 }, { m: '… a cake', g: 1 }],
        hint: 'Bulaşık, çamaşır, ütü ve alışveriş bir fiille kurulur. Yatak, yemek hazırlamak ve ortalığı dağıtmak ise öteki fiille.',
        why: '[[Do the dishes]], [[do the laundry]], [[do the ironing]], [[do the shopping]]. Ama [[make the bed]], [[make breakfast]], [[make a mess]] ve [[make a cake]].' } },

    { t: 'Karşıt ikililer',
      base: '<table class="an-tbl">' +
        '<tr class="rv c1"><td><b>set / lay the table</b><br><small>yemekten önce kurmak</small></td><td><b>clear the table</b><br><small>yemekten sonra toplamak</small></td></tr>' +
        '<tr class="rv c2"><td><b>load the dishwasher</b><br><small>kirli tabakları koymak</small></td><td><b>unload / empty</b><br><small>temizleri çıkarmak</small></td></tr>' +
        '<tr class="rv c3"><td><b>hang out the washing</b><br><small>ıslak çamaşırı ipe asmak</small></td><td><b>hang up the clothes</b><br><small>kıyafeti askıya asmak</small></td></tr></table>',
      steps: [
        { s: 'Şimdi birbirine zıt ama benzer işler. [[Set the table]] yemekten önce sofrayı kurmak, [[clear the table]] yemekten sonra toplamak.', on: '.c1' },
        { s: '[[Load the dishwasher]] kirli tabakları makineye koymak. [[Unload]] ya da [[empty]] ise temizleri çıkarmak.', on: '.c2' },
        { s: '[[Hang out the washing]] ıslak çamaşırı ipe asmak. [[Hang up the clothes]] ise kıyafeti askıya, dolaba asmak.', on: '.c3' },
        { s: 'Bir de çöp: [[take out the rubbish]]. Amerikan İngilizcesinde [[garbage]] ya da [[trash]] de denir.',
          h: '<div class="an-rule">take out the <b>rubbish</b> = the <b>garbage</b> = the <b>trash</b> (çöpü çıkarmak)</div>' }
      ] },

    { t: 'Karşıt ikililer tuzağı',
      steps: [{ s: 'Benzer ev işleriyle ilgili her ifadeye karar ver: doğru mu, yanlış mı?' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: '“Clear the table” = yemekten önce sofrayı kurmak.', d: false, a: 'Kurmak set the table; clear yemekten sonra toplamak.' },
          { m: '“Unload the dishwasher” = temiz tabakları makineden çıkarmak.', d: true, a: 'unload = empty: boşaltmak.' },
          { m: '“Hang out the washing” = kıyafeti dolaba asmak.', d: false, a: 'Islak çamaşırı ipe asmak; dolaba asmak hang up.' },
          { m: '“Take out the rubbish” = çöpü dışarı çıkarmak.', d: true, a: 'rubbish = garbage = trash.' }],
        hint: '[[Set]] ile [[clear]] zıt işlerdir. [[Hang out]] ile [[hang up]] arasında da fark var: biri ipe, öteki askıya.',
        why: '[[Clear the table]] yemekten sonra toplamaktır. [[Unload]] makineyi boşaltmak, [[hang out the washing]] ıslak çamaşırı ipe asmak, [[take out the rubbish]] çöpü çıkarmaktır.' } },

    { t: 'Araç ve gereçler',
      base: '<table class="an-tbl"><tr><th>Alet</th><th>İş</th></tr>' +
        '<tr class="rv a1"><td>vacuum cleaner</td><td>vacuum the carpet</td></tr>' +
        '<tr class="rv a2"><td>broom + dustpan</td><td>sweep the floor</td></tr>' +
        '<tr class="rv a2"><td>mop + bucket</td><td>mop the floor</td></tr>' +
        '<tr class="rv a3"><td>iron + ironing board</td><td>iron the clothes</td></tr>' +
        '<tr class="rv a3"><td>washing machine</td><td>do the laundry</td></tr>' +
        '<tr class="rv a4"><td>duster · watering can</td><td>dust · water the plants</td></tr></table>',
      steps: [
        { s: 'LGS işin adını söylemek yerine aleti ya da yapılan yeri tarif edebilir. O yüzden aletleri bilmek çok önemli.',
          h: '<div class="an-tip">“I use a <b>machine</b> that cleans the <b>carpet</b>.” → işin adı yok ama alet ve yer var: <b>vacuuming</b></div>' },
        { s: '[[Vacuum cleaner]] elektrik süpürgesi; halıyı süpürürüz: [[vacuum the carpet]].', on: '.a1' },
        { s: '[[Broom]] çalı süpürgesi ile [[sweep the floor]]. [[Mop]] ve kova ile de ıslak paspas: [[mop the floor]].', on: '.a2' },
        { s: '[[Iron]] ve [[ironing board]], yani ütü ve ütü masası: [[iron the clothes]]. Çamaşır makinesi ise [[do the laundry]].', on: '.a3' },
        { s: 'Toz bezi [[duster]], sulama kabı [[watering can]].', on: '.a4' },
        { s: 'Burada dikkat: ütü yapmak ile çamaşır yıkamak farklı işlerdir. Resimli sorularda en çok bu ikisi karıştırılır.',
          h: '<div class="an-trap"><b>do the laundry</b> = çamaşır yıkamak ≠ <b>do the ironing</b> = ütü yapmak</div>' }
      ] },

    { t: 'Aleti adıyla eşleştir',
      steps: [{ s: 'Ev işi aletlerini Türkçe adlarıyla eşleştir. Önce alete, sonra adına dokun.' }],
      ia: { tip: 'eslestir', q: '<p>Her aleti Türkçe adıyla eşleştir.</p>', solBaslik: 'Alet', sagBaslik: 'Türkçesi',
        sol: ['vacuum cleaner', 'broom', 'mop', 'duster', 'watering can', 'ironing board'],
        sag: ['elektrik süpürgesi', 'çalı süpürgesi', 'paspas', 'toz bezi', 'sulama kabı', 'ütü masası'],
        hint: 'İki süpürgeyi karıştırma: biri elektrikle halıyı çeker, öteki ile yer süpürülür. [[Watering]] sulamak demek.',
        why: '[[Vacuum cleaner]] elektrik süpürgesi, [[broom]] çalı süpürgesi, [[mop]] paspas, [[duster]] toz bezi, [[watering can]] sulama kabı, [[ironing board]] ütü masası.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>Lily:</b> Every Sunday I use a hot tool on a special board to make my school shirts smooth.</p><p>Which chore is Lily talking about?</p>',
        c: ['Doing the laundry', 'Doing the ironing', 'Hanging out the washing', 'Folding the clothes'], a: 'B',
        hint: 'Sıcak bir alet ve özel bir masa. Gömlekleri düzleştiriyor. Hangi alet?',
        why: 'Sıcak alet ütü, özel masa da ütü masası. Gömlekleri düzleştirmek, yani [[doing the ironing]].' },
      steps: [{ s: 'İşin adı yok, sadece tarif var. Bul bakalım.' }] },

    { t: 'Sevdiğimiz, sevmediğimiz işler',
      base: '<svg class="an-svg" viewBox="0 0 340 172" role="img" aria-label="Sevmekten nefret etmeye ölçek">' +
        '<path class="st dr l0" d="M12 10 L12 140 m-5 -8 l5 8 l5 -8"/>' +
        '<g class="rv l1"><rect x="24" y="4" width="312" height="24" rx="6" class="box"/><text x="32" y="21" font-size="13" font-weight="700">love · adore</text><text x="330" y="21" font-size="11.5" text-anchor="end" class="mut">çok severim</text></g>' +
        '<g class="rv l1"><rect x="24" y="32" width="312" height="24" rx="6" class="box"/><text x="32" y="49" font-size="13" font-weight="700">like · enjoy · be keen on</text><text x="330" y="49" font-size="11.5" text-anchor="end" class="mut">severim</text></g>' +
        '<g class="rv l3"><rect x="24" y="60" width="312" height="24" rx="6" class="boxa"/><text x="32" y="77" font-size="13" font-weight="700" class="acc">don’t mind</text><text x="330" y="77" font-size="11.5" text-anchor="end">fark etmez, yaparım</text></g>' +
        '<g class="rv l2"><rect x="24" y="88" width="312" height="24" rx="6" class="box"/><text x="32" y="105" font-size="13" font-weight="700">dislike · not into</text><text x="330" y="105" font-size="11.5" text-anchor="end" class="mut">sevmem</text></g>' +
        '<g class="rv l4"><rect x="24" y="116" width="312" height="24" rx="6" class="box"/><text x="32" y="133" font-size="13" font-weight="700">hate · can’t stand</text><text x="330" y="133" font-size="11.5" text-anchor="end" class="mut">nefret ederim</text></g>' +
        '<text x="170" y="162" font-size="12" text-anchor="middle" class="mut rv l1">+ V-ing: I can’t stand ironing.</text></svg>',
      steps: [
        { s: 'Ev işlerini sevip sevmediğimizi söylerken arkadan gelen fiil ing alır: [[I can’t stand ironing.]] [[She enjoys cooking.]]', on: '.l0,.l1' },
        { s: 'Mesela: [[I don’t mind washing the dishes, but I can’t stand cleaning the bathroom.]]', on: '.l2',
          h: '<div class="an-ex"><span class="an-l">I <b>don’t mind</b> washing the dishes, but I <b>can’t stand</b> cleaning the bathroom.</span><span class="an-l">I <b>prefer</b> vacuuming <b>to</b> dusting.</span></div>' },
        { s: 'Burada dikkat. [[Don’t mind]] olumsuz görünür ama “sevmiyorum” demek değil; “fark etmez, yaparım” demek.', on: '.l3',
          h: '<div class="an-trap"><b>don’t mind</b> = sorun etmem, yaparım (nötr) · <b>can’t stand</b> = hiç dayanamam (ayakta durmak değil!) · <b>hate</b>, <b>dislike</b>’tan daha güçlüdür</div>' },
        { s: '[[Can’t stand]] ise “hiç dayanamam”, yani nefret. “Ayakta duramıyorum” sanma!', on: '.l4' }
      ] },

    { t: 'Sevmeyenleri ele',
      steps: [{ s: 'Altı kişinin ev işi yorumu var. İşi sevmediğini söyleyenleri ele. Dikkat: [[don’t mind]] sevmemek değildir!' }],
      ia: { tip: 'eleme', q: '<p>Ev işini <b>sevmediğini</b> söyleyen cümleleri ele.</p>',
        ogeler: ['I don’t mind ironing.', 'I can’t stand dusting.', 'I enjoy cooking.', 'I hate mopping the floor.', 'I’m keen on gardening.', 'I’m not into tidying up.'], ele: [1, 3, 5],
        hint: '[[Don’t mind]] olumsuz görünür ama “fark etmez, yaparım” demek. [[Not into]] ve [[can’t stand]] ne anlama geliyordu?',
        why: '[[Can’t stand]] hiç dayanamam, [[hate]] nefret ederim, [[not into]] ilgimi çekmez. [[Don’t mind]] ise nötr: sevmese de yapıyor.' } },

    { t: 'Sorumluluk ve zorunluluk',
      base: '<table class="an-tbl"><tr><th>Kalıp</th><th>Anlam</th><th>Örnek</th></tr>' +
        '<tr class="rv r1"><td><b>have to / must</b></td><td>zorunlu</td><td>I have to feed the cat.</td></tr>' +
        '<tr class="rv r2"><td><b>don’t have to</b></td><td>gerek yok</td><td>You don’t have to make your bed.</td></tr>' +
        '<tr class="rv r3"><td><b>mustn’t</b></td><td>yasak</td><td>You mustn’t leave dirty dishes.</td></tr>' +
        '<tr class="rv r4"><td><b>be responsible for</b></td><td>sorumlu olmak</td><td>Ece is responsible for setting the table.</td></tr>' +
        '<tr class="rv r4"><td><b>take turns</b></td><td>sırayla yapmak</td><td>We take turns washing the dishes.</td></tr></table>',
      steps: [
        { s: 'Ev işleri sorumluluktur. [[I have to feed the cat every morning.]] Zorundayım.', on: '.r1' },
        { s: '[[You don’t have to make your bed]] ise “yatağını toplamana gerek yok” demek. İstersen toplayabilirsin.', on: '.r2' },
        { s: '[[You mustn’t leave dirty dishes in the sink]]: yasak.', on: '.r3' },
        { s: 'Sorumluluk için [[be responsible for]] ve ing takısı. Sırayla yapmak için [[take turns]].', on: '.r4' },
        { s: 'Benzer kalıplar: [[Dad is in charge of the shopping.]] [[I help my mom with the cooking.]] [[We share the chores.]]',
          h: '<div class="an-ex"><span class="an-l"><b>be in charge of</b> = -in sorumlusu olmak</span><span class="an-l"><b>help</b> sb <b>with</b> sth = birine bir işte yardım etmek</span><span class="an-l"><b>share the chores</b> = işleri paylaşmak</span></div>' }
      ] },

    { t: 'have to, don’t have to, mustn’t',
      steps: [{ s: 'Üç cümleyi bağlamına göre tamamla. Zorunlu mu, yasak mı, yoksa gerek mi yok?' }],
      ia: { tip: 'bosluk', q: '<p>Cümleleri tamamla.</p>',
        metin: 'It’s Sunday. You [_] get up early. Sleep as long as you want!<br>It’s a house rule: you [_] leave dirty dishes in the sink.<br>Nobody else feeds the cat, so I [_] feed it every morning.',
        secenek: ['have to', 'has to', 'don’t have to', 'doesn’t have to', 'mustn’t'], cevap: ['don’t have to', 'mustn’t', 'have to'],
        hint: 'İstediğin kadar uyuyabiliyorsan erken kalkmak zorunlu mu? Kural bir şeyi yasaklıyorsa hangi kalıp? [[I]] ile [[has to]] kullanılır mı?',
        why: 'Pazar günü erken kalkmaya gerek yok: [[don’t have to]]. Kural yasaklıyor: [[mustn’t]]. Kediyi besleyen tek kişi benim: [[I have to]].' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>Mom:</b> It’s Sunday today. You <b>don’t have to</b> make your bed early.</p><p>What does Mom mean?</p>',
        c: ['It is forbidden to make your bed.', 'It isn’t necessary to make your bed early.', 'You must make your bed right now.', 'You never make your bed.'], a: 'B',
        hint: '[[Don’t have to]] yasak mı, yoksa gerek yok mu demek?',
        why: '[[Don’t have to]] “gerek yok” demektir. Yasak anlamı [[mustn’t]] ile verilir. LGS’de [[It is forbidden]] şıkkı tam bu tuzak için konur.' },
      steps: [{ s: 'Bu tuzak kural tablolarında sık çıkar.' }] },

    { t: 'Ne sıklıkla?',
      base: '<svg class="an-svg" viewBox="0 0 340 140" role="img" aria-label="Sıklık zarfları ölçeği">' +
        '<g class="rv f1"><text x="8" y="19" font-size="12.5" font-weight="700">always</text><rect x="92" y="7" width="200" height="16" rx="4" class="boxa"/><text x="298" y="19" font-size="11.5" class="mut">100%</text></g>' +
        '<g class="rv f1"><text x="8" y="41" font-size="12.5" font-weight="700">usually</text><rect x="92" y="29" width="180" height="16" rx="4" class="boxa"/><text x="278" y="41" font-size="11.5" class="mut">≈90%</text></g>' +
        '<g class="rv f1"><text x="8" y="63" font-size="12.5" font-weight="700">often</text><rect x="92" y="51" width="140" height="16" rx="4" class="boxa"/><text x="238" y="63" font-size="11.5" class="mut">≈70%</text></g>' +
        '<g class="rv f1"><text x="8" y="85" font-size="12.5" font-weight="700">sometimes</text><rect x="92" y="73" width="100" height="16" rx="4" class="boxa"/><text x="198" y="85" font-size="11.5" class="mut">≈50%</text></g>' +
        '<g class="rv f1"><text x="8" y="107" font-size="12.5" font-weight="700">rarely</text><rect x="92" y="95" width="20" height="16" rx="4" class="boxa"/><text x="118" y="107" font-size="11.5" class="mut">≈10%</text></g>' +
        '<g class="rv f1"><text x="8" y="129" font-size="12.5" font-weight="700">never</text><text x="98" y="129" font-size="11.5" class="mut">0%</text></g>' +
        '</svg>',
      steps: [
        { s: 'Sıklık zarfları burada da geçer: [[always]], [[usually]], [[often]], [[sometimes]], [[rarely]], [[never]].', on: '.f1' },
        { s: 'Ayrıca [[every other day]], yani gün aşırı. [[After every meal]], her yemekten sonra.',
          h: '<div class="an-ex"><span class="an-l">once a week · twice a week · every day</span><span class="an-l"><b>every other day</b> = gün aşırı</span><span class="an-l">on weekdays · at weekends · after every meal</span></div>' },
        { s: 'Soru: [[How often do you do the shopping?]] Cevap: [[Once a week, on Saturdays.]]',
          h: '<div class="an-rule"><b>How often</b> do you do the shopping? → <b>Once a week</b>, on Saturdays.</div>' },
        { s: 'Sıklık zarfı ana fiilden önce, [[be]] fiilinden sonra gelir: [[She always makes her bed.]] [[He is never late.]]',
          h: '<div class="an-ex"><span class="an-l">She <span class="an-ek">always</span> makes her bed. <small>(ana fiilden önce)</small></span><span class="an-l">He is <span class="an-ek">never</span> late. <small>(be fiilinden sonra)</small></span></div>' }
      ] },

    { t: 'Gün aşırı kaç kez?',
      steps: [{ s: 'Ela bitkileri gün aşırı suluyor. İki haftada kaç kez sular? Hesapla ve kaydırıcıyla işaretle.' }],
      ia: { tip: 'kaydir', q: '<p><b>Ela:</b> I water the plants <b>every other day</b>. I started on Monday.</p><p>How many times does Ela water the plants in <b>two weeks</b> (14 days)?</p>',
        min: 0, max: 14, adim: 1, cevap: 7, tol: 0, etiket: [0, 2, 4, 6, 8, 10, 12, 14],
        hint: '[[Every other day]] her gün değil, gün aşırı demek. On dört günün kaçında sulama yapılır?',
        why: 'Gün aşırı, yani iki günde bir. On dört gün içinde birinci, üçüncü, beşinci günler derken yedi kez sular.' } },

    { t: 'Görev çizelgesi: kim, ne, ne sıklıkla?',
      base: '' +
        '<svg class="an-svg" viewBox="0 0 340 166" role="img" aria-label="Haftalık ev işi görev çizelgesi">' +
        '<g class="rv h0"><text x="10" y="16" font-size="12" font-weight="700" class="acc">Who · Chore</text><text x="150.5" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc">M</text><text x="179.5" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc">T</text><text x="208.5" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc">W</text><text x="237.5" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc">T</text><text x="266.5" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc">F</text><text x="295.5" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc">S</text><text x="324.5" y="16" font-size="12" font-weight="700" text-anchor="middle" class="acc">S</text></g>' +
        '<g class="rv h1"><rect x="2" y="26" width="336" height="30" rx="6" class="box"/><text x="10" y="39" font-size="12.5" font-weight="700">Ece</text><text x="10" y="52" font-size="11" class="mut">set the table</text><circle cx="150.5" cy="41" r="7" class="boxa"/><circle cx="179.5" cy="41" r="7" class="boxa"/><circle cx="208.5" cy="41" r="7" class="boxa"/><circle cx="237.5" cy="41" r="7" class="boxa"/><circle cx="266.5" cy="41" r="7" class="boxa"/><circle cx="295.5" cy="41" r="7" class="boxa"/><circle cx="324.5" cy="41" r="7" class="boxa"/></g>' +
        '<g class="rv h2"><rect x="2" y="60" width="336" height="30" rx="6" class="box"/><text x="10" y="73" font-size="12.5" font-weight="700">Can</text><text x="10" y="86" font-size="11" class="mut">take out the rubbish</text><circle cx="179.5" cy="75" r="7" class="boxa"/><circle cx="266.5" cy="75" r="7" class="boxa"/></g>' +
        '<g class="rv h3"><rect x="2" y="94" width="336" height="30" rx="6" class="box"/><text x="10" y="107" font-size="12.5" font-weight="700">Dad</text><text x="10" y="120" font-size="11" class="mut">do the shopping</text><circle cx="295.5" cy="109" r="7" class="boxa"/></g>' +
        '<g class="rv h4"><rect x="2" y="128" width="336" height="30" rx="6" class="box"/><text x="10" y="141" font-size="12.5" font-weight="700">Mom</text><text x="10" y="154" font-size="11" class="mut">water the plants</text><circle cx="150.5" cy="143" r="7" class="boxa"/><circle cx="208.5" cy="143" r="7" class="boxa"/><circle cx="266.5" cy="143" r="7" class="boxa"/><circle cx="324.5" cy="143" r="7" class="boxa"/></g>' +
        '</svg>',
      steps: [
        { s: 'Ev işleri çoğu zaman bir görev çizelgesinde yazar. Solda kim ve hangi iş, sütunlarda haftanın günleri var.', on: '.h0' },
        { s: 'Ece her gün sofrayı kuruyor: [[Ece sets the table every day.]]', on: '.h1' },
        { s: 'Can salı ve cuma çöpü çıkarıyor: [[Can takes out the rubbish twice a week.]]', on: '.h2' },
        { s: 'Baba yalnız cumartesi: [[Dad does the shopping once a week.]] Anne ise gün aşırı: [[Mom waters the plants every other day.]]', on: '.h3,.h4' },
        { s: 'Üçüncü tekil kişide fiil s takısı alır. Çizelge sorusunda her şıkkı satırıyla tek tek karşılaştır.',
          h: '<div class="an-rule">he / she / it → set<span class="an-ek">s</span> · take<span class="an-ek">s</span> out · do<span class="an-ek">es</span> · wash<span class="an-ek">es</span> · tid<span class="an-ek">ies</span> · empt<span class="an-ek">ies</span></div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p><b>Our chore chart</b></p><table class="an-tbl"><tr><th>Who</th><th>Chore</th><th>Days</th></tr><tr><td>Ece</td><td>set the table</td><td>Mon – Sun</td></tr><tr><td>Can</td><td>take out the rubbish</td><td>Tue, Fri</td></tr><tr><td>Dad</td><td>do the shopping</td><td>Sat</td></tr><tr><td>Mom</td><td>water the plants</td><td>Mon, Wed, Fri, Sun</td></tr></table><p>According to the chart, which sentence is <b>correct</b>?</p>',
        c: ['Can takes out the rubbish more often than Mom waters the plants.', 'Dad does the shopping twice a week.', 'Mom waters the plants twice as often as Can takes out the rubbish.', 'Ece doesn’t set the table at weekends.'], a: 'C',
        hint: 'Her satırda kaç gün var, say. [[Twice as often]] iki kat sık demek. Cumartesi ve pazar da hafta sonudur.',
        why: 'Anne haftada dört gün bitki suluyor, Can ise haftada iki gün çöp çıkarıyor. Dört, ikinin iki katı: [[twice as often]]. Baba haftada bir alışveriş yapıyor, Ece hafta sonu da sofrayı kuruyor.' },
      steps: [{ s: 'Çizelgeyi oku, günleri say.' }] },

    { t: 'Dün, şimdi, yarın: ev işlerinde zaman',
      base: '<svg class="an-svg" viewBox="0 0 340 178" role="img" aria-label="Geçmiş, şimdi ve gelecek zaman şeridi">' +
        '<path class="st dr z0" d="M6 34 L332 34 m-8 -6 l8 6 l-8 6"/>' +
        '<g class="rv z1"><circle cx="56" cy="34" r="6" class="boxa"/><text x="56" y="20" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">yesterday</text>' +
        '<rect x="2" y="48" width="108" height="126" rx="8" class="box"/><text x="56" y="66" font-size="12" font-weight="700" text-anchor="middle">Simple Past</text>' +
        '<text x="56" y="88" font-size="11" text-anchor="middle">vacuumed</text><text x="56" y="104" font-size="11" text-anchor="middle">washed the dishes</text><text x="56" y="120" font-size="11" text-anchor="middle">did the laundry</text><text x="56" y="136" font-size="11" text-anchor="middle">took out</text><text x="56" y="152" font-size="11" text-anchor="middle">the garbage</text></g>' +
        '<g class="rv z2"><circle cx="170" cy="34" r="6" class="boxa"/><text x="170" y="20" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">now</text>' +
        '<rect x="116" y="48" width="108" height="126" rx="8" class="box"/><text x="170" y="66" font-size="12" font-weight="700" text-anchor="middle">Present</text><text x="170" y="82" font-size="12" font-weight="700" text-anchor="middle">Continuous</text>' +
        '<text x="170" y="104" font-size="11" text-anchor="middle">Mom is</text><text x="170" y="120" font-size="11" text-anchor="middle">vacuuming</text><text x="170" y="136" font-size="11" text-anchor="middle">the stairs now.</text></g>' +
        '<g class="rv z3"><circle cx="284" cy="34" r="6" class="boxa"/><text x="284" y="20" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">tomorrow</text>' +
        '<rect x="230" y="48" width="108" height="126" rx="8" class="box"/><text x="284" y="66" font-size="12" font-weight="700" text-anchor="middle">will · going to</text>' +
        '<text x="284" y="88" font-size="11" text-anchor="middle">I’ll take it out!</text><text x="284" y="104" font-size="11" text-anchor="middle" class="mut">(anında teklif)</text><text x="284" y="128" font-size="11" text-anchor="middle">We’re going to</text><text x="284" y="144" font-size="11" text-anchor="middle">clean the windows.</text><text x="284" y="160" font-size="11" text-anchor="middle" class="mut">(plan)</text></g>' +
        '</svg>',
      steps: [
        { s: 'Yapılmış işler geçmiş zamanla anlatılır: [[After the party, Lily vacuumed the floor and took out the garbage.]]', on: '.z0,.z1' },
        { s: 'Düzensiz fiillere dikkat: [[did]], [[took]], [[made]], [[swept]], [[hung]], [[fed]]. [[Tidy]] düzenli ama yazımı değişir: [[tidied]].',
          h: '<table class="an-tbl"><tr><td>do → <b>did</b></td><td>take → <b>took</b></td><td>make → <b>made</b></td></tr><tr><td>sweep → <b>swept</b></td><td>hang → <b>hung</b></td><td>feed → <b>fed</b></td></tr><tr><td>tidy → <b>tidied</b></td><td>empty → <b>emptied</b></td><td>mop → <b>mopped</b></td></tr></table>' },
        { s: 'Şu anda yapılan iş şimdiki zamanla: [[Shh! Mom is vacuuming the stairs now.]]', on: '.z2' },
        { s: 'Anında teklif için [[will]]: [[The bin is full. I’ll take it out.]] Önceden planlanmış iş için [[be going to]]: [[We’re going to clean the windows on Saturday.]]', on: '.z3' },
        { s: 'LGS geçmiş zamanlı bir liste verip yapılmayan işi sorabilir. Listedeki fiilleri tek tek resimlerle eşleştir, artanı bul.',
          h: '<div class="an-tip"><b>2026 LGS:</b> vacuumed · washed · did · took out → yapılan işler. Resimdeki iş listede yoksa (clean the windows) = <b>yapmadığı</b> iş.</div>' }
      ] },

    { t: 'Rica, teklif ve cevaplar',
      steps: [
        { s: 'Rica: [[Could you set the table, please?]] Kabul: [[Sure. No problem.]] Ret: [[Sorry, I can’t. I’m busy with my homework.]]',
          h: '<table class="an-tbl"><tr><th>Rica / Teklif</th><th>Kabul</th><th>Ret</th></tr>' +
             '<tr><td>Can / Could you …?</td><td>Sure. · No problem.</td><td>Sorry, I can’t. I’m busy.</td></tr>' +
             '<tr><td>Would you mind …ing?</td><td><b>Not at all.</b></td><td>Sorry, I have to …</td></tr>' +
             '<tr><td>Shall I help you?</td><td>That’s very kind of you.</td><td>Thanks, but I can do it myself.</td></tr></table>' },
        { s: 'Şimdi tuzak. [[Would you mind taking out the rubbish?]] Cevap [[Not at all.]] Bu “hiç sakıncası yok, yaparım” demek. Yani kabul!',
          h: '<div class="an-trap"><b>Not at all.</b> = kabul ✓ · <b>Yes, I do.</b> = “evet, sakıncası var” → ret</div>' },
        { s: 'Teklif ederken [[Shall I help you with the dishes?]] ya da [[I’ll take it out.]] Teşekkür: [[That’s very kind of you.]]',
          h: '<div class="an-ex"><span class="an-l"><b>Shall I</b> help you with the dishes? → That’s very kind of you.</span><span class="an-l">The bin is full. — <b>I’ll</b> take it out. → Great, thanks!</span></div>' },
        { s: 'Diyalogda boşluktan sonra [[Then you can do it later]] geliyorsa, boşlukta mutlaka bir ret ve mazeret vardır.',
          h: '<div class="an-tip">“- - - -” + “OK. <b>Then you can do it later.</b>” → boşlukta <b>ret + mazeret</b>: Sorry, I’m busy with my homework.</div>' },
        { s: 'Bir de şikâyet: [[It isn’t fair! Why do I always have to do the dishes?]] Cevap: [[You’re right. From now on, we’ll share the chores.]]',
          h: '<svg class="an-svg" viewBox="0 0 340 128" role="img" aria-label="Şikâyet ve cevap diyaloğu">' +
            '<path class="boxa" d="M8 6 H262 a8 8 0 0 1 8 8 V46 a8 8 0 0 1 -8 8 H34 L20 66 L22 54 H8 a6 6 0 0 1 -6 -6 V12 a6 6 0 0 1 6 -6 Z"/>' +
            '<text x="14" y="25" font-size="12.5" font-weight="700" class="acc">Ece: It isn’t fair!</text><text x="14" y="44" font-size="12">Why do I always have to do the dishes?</text>' +
            '<path class="box" d="M78 70 H330 a6 6 0 0 1 6 6 V112 a6 6 0 0 1 -6 6 H318 L320 126 L304 118 H78 a8 8 0 0 1 -8 -8 V78 a8 8 0 0 1 8 -8 Z"/>' +
            '<text x="84" y="89" font-size="12.5" font-weight="700">Dad: You’re right.</text><text x="84" y="108" font-size="12">From now on, we’ll share the chores.</text></svg>' }
      ] },

    { t: 'Rica diyaloğunu sırala',
      steps: [{ s: 'Annesiyle Can arasındaki kısa diyaloğun satırları karıştı. Baştan sona sırala.' }],
      ia: { tip: 'sirala', q: '<p>Diyaloğu baştan sona sırala.</p>', ust: 'ilk satır', alt: 'son satır',
        ogeler: ['Could you set the table, please?', 'Sorry, I’m busy with my homework.', 'OK. Then you can do it later.', 'Thanks, Mom. I’ll do it soon.'],
        hint: 'Diyalog bir ricayla başlar. [[Then you can do it later]] cümlesinden önce mutlaka bir ret ve mazeret gelir.',
        why: 'Önce rica, sonra mazeretli ret. Anne [[Then you can do it later]] der, Can da teşekkür eder. Bu kalıp LGS’de çok çıkar.' } },

    { t: 'Ara soru', cp: {
        q: '<p>Four friends talk about their chores at home.</p><p><b>Lily:</b> I load the dishwasher and set the table.<br><b>Tom:</b> I walk the dog and make my bed.<br><b>Sue:</b> I water the plants and hang out the washing.<br><b>Ben:</b> I cook the meals and clear the table.</p><p>Who does <b>only kitchen chores</b>?</p>',
        c: ['Lily and Ben', 'Tom and Sue', 'Lily and Sue', 'Tom and Ben'], a: 'A',
        hint: 'Her işin nerede yapıldığını düşün: mutfak mı, yatak odası mı, bahçe mi?',
        why: 'Lily bulaşık makinesini dolduruyor ve sofrayı kuruyor; Ben yemek yapıyor ve sofrayı topluyor. Hepsi mutfak işi. Tom köpek gezdirip yatak topluyor, Sue çiçek sulayıp çamaşır asıyor.' },
      steps: [{ s: 'İşin nerede yapıldığına bak.' }] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. Bulaşık, çamaşır, ütü [[do]] ile; yatak [[make]] ile. [[Set]] sofrayı kurmak, [[clear]] toplamak.' },
        { s: 'Ütü yapmak ile çamaşır yıkamak farklı. Tarif sorularında alete ve yere bak.' },
        { s: '[[Don’t mind]] nötr, [[can’t stand]] nefret. [[Don’t have to]] gerek yok, [[mustn’t]] yasak.' },
        { s: 'Ve [[Would you mind]] sorusuna [[Not at all]] kabul demek. Odanı toplamayı da unutma, aferin sana!' }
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
  (window.LGS_AN = window.LGS_AN || {})['ing-chores'] = L;
})();
