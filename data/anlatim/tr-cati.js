/* Adım Adım Anlatım · Türkçe · Fiilde Çatı (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-cati'] = {
  title: 'Fiilde Çatı',
  desc: 'Öznesine göre etken–edilgen, nesnesine göre geçişli–geçişsiz: “birileri tarafından” ve “onu” testleri, sözde özne, kökteki l/n ve LGS’nin sevdiği edilgen = geçişsiz kuralı.',
  ozet: [
    'Çatı yalnızca <b>yüklemi çekimli fiil</b> olan cümlelerde aranır. Yüklem isim ya da ek-fiil almış fiilimsiyse çatı aranmaz.',
    '<b>Etken</b>: işi yapan bellidir, gerçek özne vardır (açık ya da gizli). <b>Edilgen</b>: fiile -l / -n eki gelir, işi yapan belli değildir; işten etkilenen öge sözde öznedir.',
    'Test: yüklemin önüne “birileri tarafından” getir. Cümle anlamlıysa edilgen, anlamsızsa etken.',
    'Kökteki l, n sesi edilgenlik eki değildir: gül-, anla-, dinle-, sevin- etkendir.',
    '“… tarafından” sözü özne değildir; yüklem yine edilgen, işten etkilenen yine sözde öznedir. Geçişsiz fiilden edilgen yapılınca (yola çıkılacak) cümlede hiç özne olmaz.',
    '<b>Geçişli</b>: nesne alabilir, “onu + fiil” anlamlıdır. <b>Geçişsiz</b>: nesne alamaz. Cümlede nesne yazılmasa da fiil geçişli olabilir (bekledik). Anlama da bak: merdivenleri çıktı (geçişli), dışarı çıktı (geçişsiz).',
    'Nesne -ı/-i ekli ya da eksizdir; -de, -den, -e ekli söz nesne olamaz (kervansaraylarda konakladılar: geçişsiz). Uzun bir söz öbeği de nesne olabilir (inşa edildiğini ortaya çıkardı: geçişli).',
    'Geçişsiz fiil -t, -ir, -dür gibi eklerle geçişli olur: uyu-t-, piş-ir-, gül-dür-.',
    '<b>Altın kural:</b> Edilgen fiil nesne alamaz, nesnesine göre her zaman <b>geçişsizdir</b>.'
  ],
  scenes: [
    { t: 'Çatı nedir? İlk bakış yükleme',
      base: '<svg class="an-svg" viewBox="0 0 340 108" role="img" aria-label="Çatı: yüklemin özneyle ve nesneyle kurduğu iki bağ">' +
        '<text x="170" y="16" font-size="13" text-anchor="middle" font-weight="700" class="acc rv z2">Çatı = yüklemin bu iki bağı</text>' +
        '<rect x="6" y="30" width="92" height="38" rx="10" class="box rv z1"/><text x="52" y="54" font-size="14" text-anchor="middle" font-weight="700" class="rv z1">Özne</text>' +
        '<rect x="124" y="30" width="92" height="38" rx="10" class="boxa rv z1"/><text x="170" y="54" font-size="14" text-anchor="middle" font-weight="700" class="rv z1">Yüklem</text>' +
        '<rect x="242" y="30" width="92" height="38" rx="10" class="box rv z1"/><text x="288" y="54" font-size="14" text-anchor="middle" font-weight="700" class="rv z1">Nesne</text>' +
        '<path class="st dr z2" d="M100 49 L122 49"/><path class="st dr z2" d="M240 49 L218 49"/>' +
        '<text x="52" y="88" font-size="11" text-anchor="middle" class="mut rv z2">işi yapan kim?</text>' +
        '<text x="170" y="88" font-size="11" text-anchor="middle" class="mut rv z2">çekimli fiil</text>' +
        '<text x="288" y="88" font-size="11" text-anchor="middle" class="mut rv z2">nesne alır mı?</text></svg>',
      steps: [
        { s: 'Merhaba! Bugün fiilin çatısını konuşacağız. Çatı, yüklemdeki fiilin özneyle ve nesneyle kurduğu ilişkidir.', on: '.z1,.z2' },
        { s: 'Buradaki ilk ve en önemli kontrol şu: yüklem gerçekten çekimli bir fiil mi? Değilse çatı aramayız bile.',
          h: '<div class="an-rule"><b>Çatı yalnızca fiil cümlesinde aranır.</b> Yüklem isim ya da fiilimsiyse çatı yoktur.</div>' },
        { s: '“Samsun’un sahili akşamları çok kalabalıktı.” Yüklem “kalabalıktı”, yani bir isim. Burada çatı aranmaz.',
          v: 'Samsun’un sahili akşamları çok kalabalıktı. Yüklem kalabalıktı, yani bir isim. Burada çatı aranmaz.',
          h: '<div class="an-trap">Samsun’un sahili akşamları çok <span class="an-w">kalabalıktı</span>. → isim, çatı yok<br><span class="o2">En büyük hayali birinci <span class="an-w">olmaktı</span>. → isim-fiil + ek-fiil, çatı yok</span></div>' },
        { s: '“En büyük hayali birinci olmaktı.” cümlesi de öyle. “Olmaktı” fiile benziyor ama aslında isim-fiil, çatı aranmaz.',
          v: 'En büyük hayali birinci olmaktı cümlesi de öyle. Olmaktı, fiile benziyor ama aslında isim fiil. Yine çatı aranmaz.', mk: '.o2' }
      ] },

    { t: 'Çatı aranır mı?',
      steps: [{ s: 'Yüklemi çekimli fiil olmayan cümlelerde çatı aranmaz. Bu cümleleri bul ve ele.' }],
      ia: { tip: 'eleme', q: '<p>Yüklemi fiil olmadığı için <b>çatı aranmayan</b> cümleleri ele.</p>',
        ogeler: ['Bahçedeki çiçekler soldu.', 'Tek hayali pilot olmaktı.', 'Hava bugün çok sıcak.', 'Dedem bize masal anlattı.', 'Okul yarın açılacak.', 'Kardeşim çok çalışkandır.'],
        ele: [1, 2, 5],
        hint: 'Her cümlenin yüklemine bak: çekimli bir fiil mi, yoksa isim ya da ek-fiil almış bir fiilimsi mi?',
        hintV: 'Her cümlenin yüklemine bak: çekimli bir fiil mi, yoksa isim ya da ek fiil almış bir fiilimsi mi?',
        why: '“olmaktı” isim-fiil + ek-fiil, “sıcak” ve “çalışkandır” isim: bu cümlelerde çatı aranmaz. Soldu, anlattı, açılacak çekimli fiildir.',
        whyV: 'Olmaktı, ek fiil almış bir isim fiildir; sıcak ve çalışkandır ise isim. Bu cümlelerde çatı aranmaz. Soldu, anlattı ve açılacak çekimli fiildir.' } },
    { t: 'İki ayrı soru, iki ayrı çatı',
      base: '<svg class="an-svg" viewBox="0 0 340 184" role="img" aria-label="Çatı iki açıdan incelenir: öznesine göre ve nesnesine göre">' +
        '<rect x="100" y="6" width="140" height="36" rx="10" class="boxa rv k1"/><text x="170" y="30" font-size="15" text-anchor="middle" font-weight="700" class="rv k1">Fiilde çatı</text>' +
        '<path class="st dr k2" d="M140 44 L84 72"/><path class="st dr k3" d="M200 44 L256 72"/>' +
        '<rect x="6" y="74" width="156" height="40" rx="10" class="box rv k2"/><text x="84" y="99" font-size="13" text-anchor="middle" font-weight="700" class="rv k2">Öznesine göre</text>' +
        '<rect x="178" y="74" width="156" height="40" rx="10" class="box rv k3"/><text x="256" y="99" font-size="13" text-anchor="middle" font-weight="700" class="rv k3">Nesnesine göre</text>' +
        '<text x="84" y="138" font-size="14" text-anchor="middle" font-weight="700" class="acc rv k2 k4">etken · edilgen</text>' +
        '<text x="84" y="160" font-size="11" text-anchor="middle" class="mut rv k2">İşi yapan belli mi?</text>' +
        '<text x="256" y="138" font-size="14" text-anchor="middle" font-weight="700" class="acc rv k3 k4">geçişli · geçişsiz</text>' +
        '<text x="256" y="160" font-size="11" text-anchor="middle" class="mut rv k3">Nesne alabilir mi?</text></svg>',
      steps: [
        { s: 'Çatıyı iki ayrı açıdan inceliyoruz. Bunları birbirine karıştırmamak işin yarısı.', on: '.k1' },
        { s: 'Birincisi öznesine göre çatı. Sorumuz: işi yapan belli mi? Cevaba göre fiil etken ya da edilgen olur.', on: '.k2' },
        { s: 'İkincisi nesnesine göre çatı. Sorumuz: bu fiil nesne alabilir mi? Cevaba göre geçişli ya da geçişsiz olur.', on: '.k3' },
        { s: 'Yani her fiil cümlesinin yüklemine iki etiket birden yapıştırabiliriz. LGS de genelde ikisini birlikte soruyor.', v: 'Yani her fiil cümlesinin yüklemine iki etiket birden yapıştırabiliriz. LGS de genelde ikisini birlikte soruyor.', mk: '.k4' }
      ] },

    { t: 'Etken ve edilgen',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Ali camı kırdı cümlesi edilgen yapılınca cam kırıldı olur, nesne sözde özne olur">' +
        '<rect x="6" y="10" width="150" height="44" rx="10" class="box rv e1"/><text x="81" y="38" font-size="15" text-anchor="middle" font-weight="700" class="rv e1"><tspan class="acc">Ali</tspan> camı kırdı.</text>' +
        '<text x="81" y="76" font-size="11" text-anchor="middle" class="mut rv e1">gerçek özne: Ali → etken</text>' +
        '<path class="st dr e2" d="M160 32 L180 32"/><path class="st dr e2" d="M172 25 L180 32 L172 39"/>' +
        '<rect x="184" y="10" width="150" height="44" rx="10" class="boxa rv e2"/><text x="259" y="38" font-size="15" text-anchor="middle" font-weight="700" class="rv e2"><tspan class="acc">Cam</tspan> kır<tspan class="acc">ıl</tspan>dı.</text>' +
        '<text x="259" y="76" font-size="11" text-anchor="middle" class="mut rv e2">kıran yok · cam: sözde özne</text>' +
        '<path class="st2 dr e3" d="M110 58 C140 110, 220 110, 236 58"/>' +
        '<text x="170" y="126" font-size="12" text-anchor="middle" class="acc rv e3">nesne (camı) → sözde özne (cam)</text></svg>',
      steps: [
        { s: '“Ali camı kırdı.” Kıran kim? Ali. İşi yapan belli, cümlede gerçek özne var. Bu fiil <b>etken</b>.',
          v: 'Ali camı kırdı. Kıran kim? Ali. İşi yapan belli, cümlede gerçek özne var. Bu fiil etken.', on: '.e1' },
        { s: 'Şimdi aynı olayı “Cam kırıldı.” diye anlatalım. Fiile -ıl eki geldi ve kıranı artık bilmiyoruz. Bu fiil <b>edilgen</b>.',
          v: 'Şimdi aynı olayı, cam kırıldı, diye anlatalım. Fiile ıl eki geldi ve kıranı artık bilmiyoruz. Bu fiil edilgen.', on: '.e2' },
        { s: 'Peki “cam” ne oldu? Etken cümlede nesneydi, şimdi öznenin yerine geçti. İşte buna <b>sözde özne</b> diyoruz.',
          v: 'Peki cam ne oldu? Etken cümlede nesneydi, şimdi öznenin yerine geçti. İşte buna sözde özne diyoruz.', on: '.e3', w: 600 },
        { s: 'Edilgenlik ekleri -l ve -n’dir: kırıldı, temizlendi, okundu, yıkandı. Özne gizli olsa da fiil etkendir: “Kitapları teslim ettik.”',
          v: 'Edilgenlik ekleri, ıl ve ın ekleridir: kırıldı, temizlendi, okundu, yıkandı. Özne gizli olsa da fiil etkendir: Kitapları teslim ettik.',
          h: '<div class="an-rule"><b>Edilgenlik eki:</b> -l (-ıl, -il, -ul, -ül) · -n (-ın, -in, -un, -ün)</div>' }
      ] },

    { t: 'Her l, n edilgen değildir',
      steps: [
        { s: 'Şimdi LGS’de en sık kurulan tuzaklardan birine geldik. Fiilde l ya da n sesi görünce hemen edilgen deme!',
          v: 'Şimdi LGS’de en sık kurulan tuzaklardan birine geldik. Fiilde le ya da ne sesi görünce hemen edilgen deme!',
          h: '<div class="an-trap"><span class="l1">gül-</span>, anla-, dinle-, sevin-, sil- → l, n kökte ya da gövdede; edilgenlik eki değil!</div>' },
        { s: '“Ayşe fıkrayı duyunca kahkahayla güldü.” Gülen kim? Ayşe. Kökteki l edilgenlik eki değil. Fiil etken.',
          v: 'Ayşe fıkrayı duyunca kahkahayla güldü. Gülen kim? Ayşe. Kökteki le sesi edilgenlik eki değil. Fiil etken.', mk: '.l1' },
        { s: 'Peki emin olmanın yolu ne? Çok pratik bir testimiz var: yüklemin önüne “birileri tarafından” sözünü koy.',
          v: 'Peki emin olmanın yolu ne? Çok pratik bir testimiz var: yüklemin önüne, birileri tarafından, sözünü koy.',
          h: '<table class="an-tbl"><tr class="rv b1"><td>Duvarlar dün <b>birileri tarafından</b> boyandı.</td><td class="an-ok-t">anlamlı → edilgen</td></tr>' +
             '<tr class="rv b2"><td>Kardeşim <b>birileri tarafından</b> sevindi.</td><td class="an-bad-t">anlamsız</td></tr></table>' },
        { s: '“Duvarlar birileri tarafından boyandı.” Gayet anlamlı. Demek ki boyandı edilgen.', v: 'Duvarlar birileri tarafından boyandı. Gayet anlamlı. Demek ki boyandı, edilgen.', on: '.b1' },
        { s: '“Kardeşim birileri tarafından sevindi.” Kulağa çok tuhaf geliyor, değil mi? Sevinen belli, fiil etken.', v: 'Kardeşim birileri tarafından sevindi. Kulağa çok tuhaf geliyor, değil mi? Sevinen belli, fiil etken.', on: '.b2' },
        { s: 'Testin bir ince noktası daha var: kendiliğinden olan doğa olayları. “Şiddetli rüzgârda yaşlı ağaçlar devrildi.”',
          v: 'Testin bir ince noktası daha var: kendiliğinden olan doğa olayları. Şiddetli rüzgârda yaşlı ağaçlar devrildi.',
          h: '<table class="an-tbl"><tr class="rv b3"><td>Rüzgârda yaşlı ağaçlar <span class="an-w">devrildi</span>.</td><td>kendiliğinden → <b>etken</b></td></tr>' +
             '<tr class="rv b4"><td>Yol için yaşlı ağaçlar <span class="an-w">kesildi</span>.</td><td>birileri tarafından → <b>edilgen</b></td></tr></table>', on: '.b3' },
        { s: 'Ağaçları kimse devirmedi, kendiliğinden devrildiler; MEB bunu etken sayıyor. Ama “kesildi” dediğimizde kesen birileri var: edilgen.',
          v: 'Ağaçları kimse devirmedi, kendiliğinden devrildiler; Millî Eğitim Bakanlığı bunu etken sayıyor. Ama kesildi dediğimizde kesen birileri var: edilgen.', on: '.b4' }
      ] },

    { t: 'Etken mi, edilgen mi?',
      steps: [{ s: 'Her yüklemi doğru kutuya koy. Testini yanından ayırma: birileri tarafından.', v: 'Her yüklemi doğru kutuya koy. Testini yanından ayırma: birileri tarafından.' }],
      ia: { tip: 'grup', q: '<p>Yüklemin <b>öznesine göre çatısına</b> bakarak cümleleri ayır.</p>',
        gruplar: ['Etken', 'Edilgen'],
        ogeler: [{ m: 'Çocuk güldü.', g: 0 }, { m: 'Kapı açıldı.', g: 1 }, { m: 'Annem sevindi.', g: 0 }, { m: 'Bulaşıklar yıkandı.', g: 1 },
          { m: 'Dersi dinledik.', g: 0 }, { m: 'Kitap okundu.', g: 1 }, { m: 'Konuyu anladı.', g: 0 }, { m: 'Halılar silindi.', g: 1 }, { m: 'Buzlar eridi.', g: 0 }],
        hint: 'Yüklemin önüne “birileri tarafından” getir. Anlamlıysa edilgen. Kökteki l, n sesine aldanma.',
        hintV: 'Yüklemin önüne, birileri tarafından, getir. Anlamlıysa edilgen. Kökteki le ve ne sesine aldanma.',
        why: 'Gül-, sevin-, dinle-, anla- köklerindeki l, n ek değildir: etken. “Halılar silindi”de kök sil- ama arkasından -in eki gelmiş: edilgen.',
        whyV: 'Gül, sevin, dinle, anla köklerindeki le ve ne sesleri ek değildir; bu fiiller etken. Halılar silindi cümlesinde kök sil, ama arkasından in eki gelmiş: edilgen.' } },
    { t: '“Tarafından” ve öznesiz edilgen',
      steps: [
        { s: 'Bazen edilgen cümlede işi yapan da söylenir: “Sınav kâğıtları öğretmenimiz tarafından okundu.”',
          v: 'Bazen edilgen cümlede işi yapan da söylenir: Sınav kâğıtları öğretmenimiz tarafından okundu.',
          h: '<div class="an-ex"><span class="an-l"><span class="an-w">Sınav kâğıtları</span> <span class="tz">öğretmenimiz tarafından</span> okundu.</span><span class="an-l">→ yüklem edilgen · sözde özne: sınav kâğıtları</span></div>' },
        { s: 'Kandırılma! “Öğretmenimiz tarafından” özne değil. Yüklem yine edilgen, “sınav kâğıtları” yine sözde özne.',
          v: 'Kandırılma! Öğretmenimiz tarafından, özne değil. Yüklem yine edilgen, sınav kâğıtları yine sözde özne.', mk: '.tz' },
        { s: 'Bir de hiç öznesi olmayan edilgen cümleler var: “Yarın sabah erkenden yola çıkılacak.”',
          v: 'Bir de hiç öznesi olmayan edilgen cümleler var: Yarın sabah erkenden yola çıkılacak.',
          h: '<div class="an-tip">Yarın sabah erkenden yola <span class="an-w">çıkılacak</span>. → Çıkılacak olan ne? Cevap yok. Edilgen ama özne yok.</div>' },
        { s: 'Buradaki “yola çıkmak” zaten nesne almıyor. Edilgen yapınca özneye dönüşecek bir nesne kalmıyor, cümle öznesiz kalıyor.',
          v: 'Buradaki yola çıkmak zaten nesne almıyor. Edilgen yapınca özneye dönüşecek bir nesne kalmıyor, cümle öznesiz kalıyor.',
          h: '<div class="an-rule"><b>Geçişsiz fiil + -l / -n</b> → edilgen ama öznesiz: yola çıkılacak · erken yatıldı · bu yoldan gidilir</div>' }
      ] },

    { t: 'Sözde özne tuzakları',
      steps: [{ s: 'Dört ifade var. Her biri için Doğru ya da Yanlış seç.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [
          { m: '“Kâğıtlar öğretmenimiz tarafından okundu.” cümlesinde özne “öğretmenimiz”dir.', d: false, a: '“Tarafından” sözü özne olmaz; sözde özne: kâğıtlar.' },
          { m: '“Yarın erkenden yola çıkılacak.” cümlesinde özne yoktur.', d: true, a: 'Çıkmak nesne almaz; edilgen yapılınca özne kalmaz.' },
          { m: '“Ayşe kahkahayla güldü.” cümlesinin yüklemi edilgendir.', d: false, a: 'l sesi kökte; gülen belli: etken.' },
          { m: '“Kitapları teslim ettik.” cümlesinin yüklemi etkendir.', d: true, a: 'Gizli özne “biz” işi yapıyor: etken.' }],
        hint: 'Edilgen yüklemde işi yapan özne olamaz; işten etkilenen sözde öznedir. Gizli özne de gerçek öznedir.',
        why: '“… tarafından” sözü özne sayılmaz; geçişsiz fiilden edilgen yapılınca cümle öznesiz kalır; gizli özne varsa fiil etkendir.',
        whyV: 'Tarafından ile kurulan söz özne sayılmaz. Geçişsiz fiilden edilgen yapılınca cümle öznesiz kalır. Gizli özne varsa fiil etkendir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde yüklem <b>edilgen</b> çatılıdır?</p>',
        c: ['Çocuklar bahçede neşeyle güldü.', 'Annem misafirlerin gelmesine çok sevindi.', 'Yeni kütüphane geçen hafta hizmete açıldı.', 'Öğrenciler konuyu kısa sürede anladı.'], a: 'C',
        hint: 'Her yüklemin önüne “birileri tarafından” getir. Kökteki l, n sesi seni yanıltmasın.',
        hintV: 'Her yüklemin önüne, birileri tarafından, getir. Kökteki le, ne sesi seni yanıltmasın.',
        why: 'Kütüphane birileri tarafından hizmete açıldı: aç- köküne -ıl eki gelmiş, açan belli değil. Güldü, sevindi ve anladı fiillerinde l, n kökte; işi yapanlar belli, hepsi etken.',
        whyV: 'Kütüphane birileri tarafından hizmete açıldı. Aç köküne ıl eki gelmiş, açan belli değil. Güldü, sevindi ve anladı fiillerinde ise le ve ne sesleri kökte; işi yapanlar belli, hepsi etken.' },
      steps: [{ s: 'Hadi bakalım, testini yanında taşı ve dene.' }] },

    { t: 'Geçişli ve geçişsiz: “onu” testi',
      base: '<table class="an-tbl"><tr class="rv g0"><th>Fiil</th><th class="g5">“Onu” testi</th><th>Sonuç</th></tr>' +
        '<tr class="rv g1"><td>Dedem dalları <span class="an-w">budadı</span>.</td><td>onu budadı</td><td class="an-ok-t">geçişli</td></tr>' +
        '<tr class="rv g2"><td>Kardeşim süt <span class="an-w">içer</span>.</td><td>onu içer</td><td class="an-ok-t">geçişli</td></tr>' +
        '<tr class="rv g3"><td>Bebek mışıl mışıl <span class="an-w">uyudu</span>.</td><td>onu uyudu?</td><td class="an-bad-t">geçişsiz</td></tr>' +
        '<tr class="rv g4"><td>Çocuklar parkta <span class="an-w">koştu</span>.</td><td>onu koştu?</td><td class="an-bad-t">geçişsiz</td></tr></table>',
      steps: [
        { s: 'Gelelim ikinci açıya. Nesne alabilen fiile geçişli, nesne alamayan fiile geçişsiz diyoruz.', on: '.g0' },
        { s: 'Burada da pratik bir test var. Fiilin önüne “onu” sözcüğünü getir. Anlamlı oluyorsa fiil geçişlidir.', v: 'Burada da pratik bir test var. Fiilin önüne onu sözcüğünü getir. Anlamlı oluyorsa fiil geçişlidir.', mk: '.g5' },
        { s: '“Onu budadı.” Oldu. “Onu içer.” O da oldu. İkisi de geçişli.', v: 'Onu budadı. Oldu. Onu içer. O da oldu. İkisi de geçişli.', on: '.g1,.g2' },
        { s: '“Onu uyudu”, “onu koştu” diyebilir miyiz? Hayır, kulağa yanlış geliyor. Bu fiiller geçişsiz.', v: 'Onu uyudu, onu koştu diyebilir miyiz? Hayır, kulağa yanlış geliyor. Bu fiiller geçişsiz.', on: '.g3,.g4' },
        { s: 'Cümlede de yükleme “neyi, kimi?” diye sorabilirsin. Cevap çıkıyorsa nesne var demektir.', v: 'Cümlede de yükleme, neyi, kimi, diye sorabilirsin. Cevap çıkıyorsa nesne var demektir.',
          h: '<div class="an-tip">Dedem <span class="an-w">dalları</span> budadı. → <b>neyi</b> budadı? dalları → nesne var</div>' }
      ] },

    { t: 'Geçişlilikte iki tuzak',
      steps: [
        { s: 'Birinci tuzak: cümlede nesne yazılmamış olabilir ama fiil yine geçişli olabilir.',
          h: '<div class="an-trap">Durakta iki saat boyunca <span class="an-w">bekledik</span>. → nesne yok ama <span class="q0">“onu bekledik”</span> olur → <b>geçişli</b></div>' },
        { s: '“Durakta iki saat bekledik.” Nesne yok, ama “onu bekledik” diyebiliyoruz. Önemli olan fiilin nesne alabilmesi.',
          v: 'Durakta iki saat bekledik. Nesne yok, ama onu bekledik diyebiliyoruz. Önemli olan fiilin nesne alabilmesi.', mk: '.q0' },
        { s: 'İkinci tuzak: aynı fiil anlamına göre değişebilir. O yüzden testi yaparken cümlenin anlamına da bak.',
          h: '<table class="an-tbl"><tr class="rv q1"><td>Merdivenleri hızla <span class="an-w">çıktı</span>.</td><td>neyi? merdivenleri → <b>geçişli</b></td></tr>' +
             '<tr class="rv q2"><td>Akşam yemeğinden sonra dışarı <span class="an-w">çıktı</span>.</td><td>neyi? cevap yok → <b>geçişsiz</b></td></tr></table>' },
        { s: 'Neyi çıktı? Merdivenleri. Bu cümlede “çıkmak” nesne almış, geçişli.', v: 'Neyi çıktı? Merdivenleri. Bu cümlede çıkmak nesne almış, geçişli.', on: '.q1' },
        { s: '“Dışarı çıktı” cümlesinde ise “neyi?” sorusunun cevabı yok. Burada geçişsiz.', v: 'Dışarı çıktı cümlesinde ise neyi sorusunun cevabı yok. Burada geçişsiz.', on: '.q2' }
      ] },

    { t: 'Nesneyi doğru bul',
      base: '<svg class="an-svg" viewBox="0 0 340 216" role="img" aria-label="Kervansaraylarda sözü nesne değil yer tamlayıcısıdır; inşa edildiğini sözü ise uzun bir nesnedir">' +
        '<text x="6" y="16" font-size="11" class="mut rv n1">1) -de ekli söz nesne olamaz</text>' +
        '<rect x="6" y="26" width="66" height="36" rx="9" class="box rv n1"/><text x="39" y="49" font-size="13" text-anchor="middle" class="rv n1">Kervan</text>' +
        '<rect x="78" y="26" width="140" height="36" rx="9" class="box rv n1"/><text x="148" y="49" font-size="13" text-anchor="middle" class="rv n1">kervansaraylarda</text>' +
        '<rect x="224" y="26" width="110" height="36" rx="9" class="boxa rv n1"/><text x="279" y="49" font-size="13" text-anchor="middle" font-weight="700" class="rv n1">konakladı.</text>' +
        '<path class="st2 dr n2" d="M279 64 C279 88, 148 88, 148 64"/>' +
        '<text x="148" y="106" font-size="11" text-anchor="middle" class="acc rv n2">nerede? → yer tamlayıcısı</text>' +
        '<text x="286" y="106" font-size="11" text-anchor="middle" class="acc rv n2">neyi? → cevap yok</text>' +
        '<text x="6" y="128" font-size="11" class="mut rv n3">2) Nesne uzun bir söz öbeği olabilir</text>' +
        '<rect x="6" y="138" width="52" height="36" rx="9" class="box rv n3"/><text x="32" y="161" font-size="13" text-anchor="middle" class="rv n3">Kazı</text>' +
        '<rect x="64" y="138" width="138" height="36" rx="9" class="box rv n3"/><text x="133" y="161" font-size="13" text-anchor="middle" class="rv n3">… inşa edildiğini</text>' +
        '<rect x="208" y="138" width="126" height="36" rx="9" class="boxa rv n3 n5"/><text x="271" y="161" font-size="13" text-anchor="middle" font-weight="700" class="rv n3">ortaya çıkardı.</text>' +
        '<path class="st dr n4" d="M271 176 C271 200, 133 200, 133 176"/>' +
        '<text x="202" y="212" font-size="11" text-anchor="middle" class="acc rv n4">neyi? → inşa edildiğini = nesne</text></svg>',
      steps: [
        { s: 'LGS nesneyi bulurken iki tuzak kuruyor. İlki şu cümlede: “Kervan kervansaraylarda konakladı.”',
          v: 'LGS nesneyi bulurken iki tuzak kuruyor. İlki şu cümlede: Kervan kervansaraylarda konakladı.', on: '.n1' },
        { s: '“Neyi konakladı?” Soru bile anlamsız. “Kervansaraylarda” nesne değil, “nerede?” sorusunun cevabı. Fiil geçişsiz.',
          v: 'Neyi konakladı? Soru bile anlamsız. Kervansaraylarda nesne değil, nerede sorusunun cevabı. Fiil geçişsiz.', on: '.n2', w: 600 },
        { s: 'Kuralı aklına yaz: nesne ya -ı, -i ekli ya da eksiz olur. -de, -den, -e ekli sözler nesne olamaz.',
          v: 'Kuralı aklına yaz: nesne ya ı, i ekli ya da eksiz olur. De, den, e ekli sözler nesne olamaz.',
          h: '<div class="an-rule"><b>Nesne:</b> kitab<span class="an-ek">ı</span> okudu · kitap okudu ✓<br>kitap<span class="an-ek">ta</span>, kitap<span class="an-ek">tan</span>, kitab<span class="an-ek">a</span> → nesne değil ✗</div>' },
        { s: 'İkinci tuzak: nesne uzun bir söz öbeği olabilir. “Kazı, kentin plana göre inşa edildiğini ortaya çıkardı.” Neyi ortaya çıkardı?',
          v: 'İkinci tuzak: nesne uzun bir söz öbeği olabilir. Kazı, kentin plana göre inşa edildiğini ortaya çıkardı. Neyi ortaya çıkardı?', on: '.n3,.n4', w: 600 },
        { s: 'Cevap: inşa edildiğini. İçindeki edilgen sözcüğe aldanma! Çatıya yalnızca yüklemde bakılır: “ortaya çıkardı” etken ve geçişli.',
          v: 'Cevap: inşa edildiğini. İçindeki edilgen sözcüğe aldanma! Çatıya yalnızca yüklemde bakılır: ortaya çıkardı, etken ve geçişli.', mk: '.n5' }
      ] },

    { t: 'Geçişli yüklemlere dokun',
      steps: [{ s: 'Yüklemi geçişli olan cümlelere dokun. Nesne yazılmasa da fiil geçişli olabilir, unutma!' }],
      ia: { tip: 'gorselsec', q: '<p>Yüklemi <b>geçişli</b> olan cümlelerin hepsine dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 194" role="group" aria-label="Dört cümle">' +
          '<g data-b="c1"><rect x="10" y="8" width="320" height="40" rx="9" class="box"/><text x="170" y="33" text-anchor="middle" font-size="15">Durakta iki saat bekledik.</text></g>' +
          '<g data-b="c2"><rect x="10" y="54" width="320" height="40" rx="9" class="box"/><text x="170" y="79" text-anchor="middle" font-size="15">Yemekten sonra dışarı çıktık.</text></g>' +
          '<g data-b="c3"><rect x="10" y="100" width="320" height="40" rx="9" class="box"/><text x="170" y="125" text-anchor="middle" font-size="15">Yokuşu güçlükle çıktık.</text></g>' +
          '<g data-b="c4"><rect x="10" y="146" width="320" height="40" rx="9" class="box"/><text x="170" y="171" text-anchor="middle" font-size="15">Bebek erkenden uyudu.</text></g>' + '</svg>',
        dogru: ['c1', 'c3'],
        hint: 'Her yüklemin önüne “onu” getir ya da “neyi?” diye sor. Aynı fiil anlamına göre değişebilir.',
        hintV: 'Her yüklemin önüne onu sözcüğünü getir ya da neyi diye sor. Aynı fiil anlamına göre değişebilir.',
        why: '“Onu bekledik” olur: nesne yazılmasa da geçişli. Neyi çıktık? Yokuşu: geçişli. “Dışarı çıktık” ve “uyudu” nesne alamaz: geçişsiz.',
        whyV: 'Onu bekledik denebilir: nesne yazılmasa da geçişli. Neyi çıktık? Yokuşu: geçişli. Dışarı çıktık ve uyudu ise nesne alamaz: geçişsiz.' } },
    { t: 'Ekle geçişli yapmak',
      base: '<svg class="an-svg" viewBox="0 0 340 186" role="img" aria-label="Geçişsiz fiiller t, ir, dür ekleriyle geçişli olur: uyut, pişir, güldür">' +
        '<text x="58" y="16" font-size="12" text-anchor="middle" font-weight="700" class="mut rv x0">geçişsiz</text><text x="268" y="16" font-size="12" text-anchor="middle" font-weight="700" class="acc rv x0">geçişli</text>' +
        '<rect x="8" y="26" width="100" height="36" rx="9" class="box rv x1"/><text x="58" y="50" font-size="15" text-anchor="middle" class="rv x1">uyu-</text>' +
        '<path class="st dr x1" d="M114 44 L190 44"/><path class="st dr x1" d="M182 37 L190 44 L182 51"/><text x="152" y="38" font-size="13" text-anchor="middle" font-weight="700" class="acc rv x1">+t</text>' +
        '<rect x="198" y="26" width="136" height="36" rx="9" class="boxa rv x1"/><text x="266" y="50" font-size="15" text-anchor="middle" font-weight="700" class="rv x1">uyu<tspan class="acc">t</tspan>-</text>' +
        '<text x="266" y="75" font-size="11" text-anchor="middle" class="mut rv x1">bebeği uyuttu</text>' +
        '<rect x="8" y="80" width="100" height="36" rx="9" class="box rv x2"/><text x="58" y="104" font-size="15" text-anchor="middle" class="rv x2">piş-</text>' +
        '<path class="st dr x2" d="M114 98 L190 98"/><path class="st dr x2" d="M182 91 L190 98 L182 105"/><text x="152" y="92" font-size="13" text-anchor="middle" font-weight="700" class="acc rv x2">+ir</text>' +
        '<rect x="198" y="80" width="136" height="36" rx="9" class="boxa rv x2"/><text x="266" y="104" font-size="15" text-anchor="middle" font-weight="700" class="rv x2">piş<tspan class="acc">ir</tspan>-</text>' +
        '<text x="266" y="129" font-size="11" text-anchor="middle" class="mut rv x2">yemeği pişirdi</text>' +
        '<rect x="8" y="134" width="100" height="36" rx="9" class="box rv x3"/><text x="58" y="158" font-size="15" text-anchor="middle" class="rv x3">gül-</text>' +
        '<path class="st dr x3" d="M114 152 L190 152"/><path class="st dr x3" d="M182 145 L190 152 L182 159"/><text x="152" y="146" font-size="13" text-anchor="middle" font-weight="700" class="acc rv x3">+dür</text>' +
        '<rect x="198" y="134" width="136" height="36" rx="9" class="boxa rv x3"/><text x="266" y="158" font-size="15" text-anchor="middle" font-weight="700" class="rv x3">gül<tspan class="acc">dür</tspan>-</text>' +
        '<text x="266" y="183" font-size="11" text-anchor="middle" class="mut rv x3">bizi güldürdü</text></svg>',
      steps: [
        { s: 'Geçişsiz bir fiil bazı eklerle geçişli hâle gelebilir. Bu ekler -t, -ir, -dür gibi eklerdir.', v: 'Geçişsiz bir fiil bazı eklerle geçişli hâle gelebilir. Bu ekler, t, ır, dür gibi eklerdir.', on: '.x0' },
        { s: 'Bebek uyudu, geçişsiz. Ama “Annem bebeği uyuttu.” Neyi uyuttu? Bebeği. Artık geçişli.', v: 'Bebek uyudu, geçişsiz. Ama annem bebeği uyuttu. Neyi uyuttu? Bebeği. Artık geçişli.', on: '.x1' },
        { s: 'Yemek pişti, geçişsiz. “Yemeği pişirdi” dediğimizde geçişli oldu.', v: 'Yemek pişti, geçişsiz. Yemeği pişirdi dediğimizde geçişli oldu.', on: '.x2' },
        { s: 'Güldük, geçişsiz. “Palyaço bizi güldürdü”, geçişli. Ek gelince fiil nesne almaya başladı.', v: 'Güldük, geçişsiz. Palyaço bizi güldürdü, geçişli. Ek gelince fiil nesne almaya başladı.', on: '.x3' }
      ] },

    { t: 'Geçişli yapan eki seç',
      steps: [{ s: 'Her boşluğa geçişsiz fiili geçişli yapan eki yerleştir. Edilgenlik eklerine dikkat!' }],
      ia: { tip: 'bosluk', q: '<p>Fiilleri <b>geçişli</b> yapacak ekleri yerleştir.</p>',
        metin: 'Annem bebeği uyu[_]tu.<br>Aşçı yemeği piş[_]di.<br>Palyaço bizi gül[_]dü.',
        secenek: ['t', 'ir', 'dür', 'ül', 'ün', 'il'], cevap: ['t', 'ir', 'dür'],
        hint: 'Nesne alabilmesi için geçişlilik eki gerekir: -t, -ir, -dür. -l ve -n edilgenlik ekidir, nesneyi kaldırır.',
        hintV: 'Nesne alabilmesi için geçişlilik eki gerekir: t, ır, dür. Edilgenlik ekleri olan ıl ve ın ise nesneyi ortadan kaldırır.',
        why: 'uyuttu, pişirdi, güldürdü: üçü de artık nesne alıyor (bebeği, yemeği, bizi). -ül, -ün, -il edilgen yapar, nesne alamaz.',
        whyV: 'Uyuttu, pişirdi, güldürdü: üçü de artık nesne alıyor; bebeği, yemeği, bizi. Ül, ün, il ekleri ise fiili edilgen yapar; edilgen fiil nesne alamaz.' } },
    { t: 'Altın kural: edilgen = geçişsiz',
      base: '<svg class="an-svg" viewBox="0 0 340 176" role="img" aria-label="Öğrenciler kitapları okudu cümlesi edilgen yapılınca kitaplar okundu olur; nesne sözde özne olur, fiil geçişsiz olur">' +
        '<text x="149" y="15" font-size="11" text-anchor="middle" class="mut rv a1">nesne</text>' +
        '<rect x="6" y="22" width="92" height="36" rx="9" class="box rv a1"/><text x="52" y="45" font-size="14" text-anchor="middle" class="rv a1">Öğrenciler</text>' +
        '<rect x="104" y="22" width="90" height="36" rx="9" class="boxa rv a1"/><text x="149" y="45" font-size="14" text-anchor="middle" font-weight="700" class="rv a1">kitapları</text>' +
        '<rect x="200" y="22" width="68" height="36" rx="9" class="box rv a1"/><text x="234" y="45" font-size="14" text-anchor="middle" class="rv a1">okudu.</text>' +
        '<text x="304" y="37" font-size="11" text-anchor="middle" font-weight="700" class="acc rv a1">etken</text><text x="304" y="52" font-size="11" text-anchor="middle" font-weight="700" class="acc rv a1">geçişli</text>' +
        '<path class="st dr a2" d="M149 60 L149 92"/><path class="st dr a2" d="M143 85 L149 92 L155 85"/>' +
        '<text x="140" y="80" font-size="11" text-anchor="end" class="acc rv a2">-n eki gelince</text>' +
        '<rect x="104" y="96" width="90" height="36" rx="9" class="boxa rv a2"/><text x="149" y="119" font-size="14" text-anchor="middle" font-weight="700" class="rv a2">Kitaplar</text>' +
        '<rect x="200" y="96" width="68" height="36" rx="9" class="box rv a2"/><text x="234" y="119" font-size="14" text-anchor="middle" class="rv a2">oku<tspan class="acc">n</tspan>du.</text>' +
        '<text x="304" y="111" font-size="11" text-anchor="middle" font-weight="700" class="acc rv a2">edilgen</text><text x="304" y="126" font-size="11" text-anchor="middle" font-weight="700" class="acc rv a2">geçişsiz</text>' +
        '<text x="149" y="148" font-size="11" text-anchor="middle" class="mut rv a2">sözde özne</text>' +
        '<text x="170" y="170" font-size="12" text-anchor="middle" font-weight="700" class="acc rv a3">Neyi okundu? → cevap yok, nesne yok</text></svg>',
      steps: [
        { s: 'Şimdi iki açıyı birleştiriyoruz. Bu kural LGS sorularında çözümün anahtarı oldu, çok iyi dinle.', v: 'Şimdi iki açıyı birleştiriyoruz. Bu kural LGS sorularında çözümün anahtarı oldu, çok iyi dinle.',
          h: '<div class="an-rule" style="font-size:16px"><b>Edilgen fiil nesne alamaz → her zaman geçişsizdir.</b></div>' },
        { s: 'Neden mi? Hatırla: edilgen yapınca nesne sözde özneye dönüşüyordu. Cümlede artık nesne kalmıyor.', on: '.a1,.a2', w: 600 },
        { s: '“Kitaplar okundu.” Neyi okundu? Bu soru anlamsız. Kitaplar artık nesne değil, sözde özne.', v: 'Kitaplar okundu. Neyi okundu? Bu soru anlamsız. Kitaplar artık nesne değil, sözde özne.', on: '.a3' },
        { s: 'Kısacası şıklarda “edilgen ve geçişli” diye bir eşleşme görürsen, gözün kapalı ele.', v: 'Kısacası şıklarda edilgen ve geçişli diye bir eşleşme görürsen, gözün kapalı ele.',
          h: '<div class="an-trap">“edilgen + geçişli” olamaz! · edilgen ise geçişsiz</div>' }
      ] },

    { t: 'Ekleri sırala: geliştirilmiştir',
      steps: [{ s: 'Bu uzun sözcüğün parçalarına baştan sona doğru sırayla dokun.' }],
      ia: { tip: 'sirala', q: '<p>“Eğitim sistemimiz zamanla <b>geliştirilmiştir</b>.” Sözcüğün parçalarını baştan sona sırala.</p>', ust: 'sözcüğün başı', alt: 'sözcüğün sonu',
        ogeler: ['geliş- (fiil gövdesi)', '-tir (geçişli yapan)', '-il (edilgenlik eki)', '-miş (kip eki)', '-tir (ek-fiil)'],
        hint: 'Önce fiil geçişli olur, ancak ondan sonra edilgen yapılır. Kip eki ve ek-fiil en sona gelir.',
        why: 'geliş + tir (geçişli) + il (edilgen) + miş + tir. Fiil önce geçişli olmuş, sonra edilgen olmuş; edilgen olduğu için artık geçişsiz.',
        whyV: 'Geliş, sonra geçişli yapan tir, sonra edilgenlik eki il, sonra miş, en sonda ek fiil tir. Fiil önce geçişli olmuş, sonra edilgen olmuş; edilgen olduğu için artık geçişsiz.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde yüklem hem <b>etken</b> hem <b>geçişsizdir</b>?</p>',
        c: ['Bu konu derste ayrıntılı biçimde anlatıldı.', 'Dedem her sabah gazetesini okur.', 'Yorgun yolcular otelde erkenden uyudu.', 'Eski evler tek tek yıkıldı.'], a: 'C',
        hint: 'Önce edilgen olanları ele: edilgen fiil zaten etken olamaz. Kalanlarda “onu” testini yap.',
        hintV: 'Önce edilgen olanları ele: edilgen fiil zaten etken olamaz. Kalanlarda onu testini yap.',
        why: 'Uyuyan kim? Yolcular, yani etken. “Onu uyudu” denmez, geçişsiz. A ve D edilgen (anlat-ıl, yık-ıl); B’de “gazetesini” nesnesi var, etken ama geçişli.',
        whyV: 'Uyuyan kim? Yolcular, yani etken. Onu uyudu denmez, yani geçişsiz. A ve D edilgen: anlatıldı ve yıkıldı. B’de gazetesini nesnesi var; etken ama geçişli.' },
      steps: [{ s: 'Bu sefer iki soruyu birden soracaksın. Önce öznesine, sonra nesnesine bak.' }] },

    { t: 'Karar şeması: üç soru',
      base: '<svg class="an-svg" viewBox="0 0 340 242" role="img" aria-label="Çatı karar şeması: yüklem fiil mi, birileri tarafından uyuyor mu, onu uyuyor mu">' +
        '<rect x="68" y="4" width="204" height="32" rx="9" class="boxa rv f1"/><text x="170" y="25" font-size="13" text-anchor="middle" font-weight="700" class="rv f1">Yüklem çekimli fiil mi?</text>' +
        '<path class="st2 dr f2" d="M68 20 L52 20 L52 46"/><text x="30" y="36" font-size="11" text-anchor="middle" class="mut rv f2">hayır</text>' +
        '<rect x="4" y="48" width="96" height="28" rx="8" class="box rv f2"/><text x="52" y="67" font-size="12" text-anchor="middle" class="rv f2">çatı aranmaz</text>' +
        '<path class="st dr f2" d="M170 36 L170 84"/><text x="178" y="64" font-size="11" class="mut rv f2">evet</text>' +
        '<rect x="46" y="86" width="248" height="32" rx="9" class="boxa rv f2"/><text x="170" y="107" font-size="12" text-anchor="middle" font-weight="700" class="rv f2">“birileri tarafından” uyuyor mu?</text>' +
        '<path class="st dr f3" d="M110 118 L72 146"/><text x="84" y="138" font-size="11" text-anchor="end" class="mut rv f3">evet</text>' +
        '<rect x="4" y="148" width="136" height="34" rx="9" class="boxa rv f3"/><text x="72" y="170" font-size="14" text-anchor="middle" font-weight="700" class="acc rv f3">Edilgen</text>' +
        '<text x="72" y="200" font-size="11" text-anchor="middle" font-weight="700" class="acc rv f3">→ her zaman geçişsiz</text>' +
        '<path class="st dr f4" d="M230 118 L268 146"/><text x="256" y="138" font-size="11" class="mut rv f4">hayır</text>' +
        '<rect x="200" y="148" width="136" height="34" rx="9" class="boxa rv f4"/><text x="268" y="170" font-size="14" text-anchor="middle" font-weight="700" class="acc rv f4">Etken</text>' +
        '<path class="st dr f4" d="M268 184 L268 194"/><text x="268" y="207" font-size="11" text-anchor="middle" class="rv f4">“onu” uyuyor mu?</text>' +
        '<text x="268" y="223" font-size="11" text-anchor="middle" font-weight="700" class="acc rv f4">evet → geçişli</text>' +
        '<text x="268" y="238" font-size="11" text-anchor="middle" font-weight="700" class="acc rv f4">hayır → geçişsiz</text></svg>',
      steps: [
        { s: 'Şimdi bütün dersi tek bir karar şemasında toplayalım. İlk soru hep aynı: yüklem çekimli bir fiil mi?', on: '.f1' },
        { s: 'Değilse orada dur, çatı aranmaz. Fiilse ikinci soruya geç: yüklemin önüne “birileri tarafından” uyuyor mu?',
          v: 'Değilse orada dur, çatı aranmaz. Fiilse ikinci soruya geç: yüklemin önüne, birileri tarafından, uyuyor mu?', on: '.f2', w: 500 },
        { s: 'Uyuyorsa fiil edilgen. Üçüncü soruya gerek yok: edilgen fiil nesne alamadığı için aynı zamanda geçişsiz.', on: '.f3', w: 500 },
        { s: 'Uymuyorsa fiil etken. Etken fiile son soruyu sor: “onu” uyuyor mu? Uyuyorsa geçişli, uymuyorsa geçişsiz.',
          v: 'Uymuyorsa fiil etken. Etken fiile son soruyu sor: onu uyuyor mu? Uyuyorsa geçişli, uymuyorsa geçişsiz.', on: '.f4', w: 500 }
      ] },

    { t: 'Çatı kimliklerini eşleştir',
      steps: [{ s: 'Her cümleyi çatı kimliğiyle eşleştir. İki edilgen cümle var; birinde özne var, birinde yok. Dikkat!' }],
      ia: { tip: 'eslestir', q: '<p>Her cümleyi yükleminin <b>çatı özelliğiyle</b> eşleştir.</p>', solBaslik: 'Cümle', sagBaslik: 'Çatı',
        sol: ['Vazo kırıldı.', 'Sabah yola çıkıldı.', 'Ali vazoyu kırdı.', 'Ali erkenden uyudu.'],
        sag: ['edilgen · sözde özne var', 'edilgen · özne yok', 'etken · geçişli', 'etken · geçişsiz'],
        hint: 'Önce “birileri tarafından” testini yap. Edilgense “ne kırıldı, ne çıkıldı?” diye sözde özneyi ara.',
        hintV: 'Önce birileri tarafından testini yap. Edilgense, ne kırıldı, ne çıkıldı, diye sözde özneyi ara.',
        why: 'Kırılan vazo: sözde özne. “Yola çıkılmak”ta özneye dönüşecek nesne yok: öznesiz edilgen. Kıran ve uyuyan Ali: etken; “kırdı” vazoyu nesne aldığı için geçişli, “uyudu” geçişsiz.',
        whyV: 'Kırılan şey vazo, yani sözde özne. Yola çıkıldı cümlesinde özneye dönüşecek bir nesne yok: öznesiz edilgen. Kıran ve uyuyan Ali, yani etken. Kırdı, vazoyu nesne olarak aldığı için geçişli; uyudu ise geçişsiz.' } },

    { t: 'Adım adım çözüm',
      base: '<table class="an-tbl"><tr><th></th><th>I. kapsar</th><th>II. geliştirilmiştir</th></tr>' +
        '<tr class="rv w1"><td><b>İşi yapan belli mi?</b></td><td>Türk eğitim tarihi → etken</td><td>-il eki, yapan yok → edilgen</td></tr>' +
        '<tr class="rv w2"><td><b>Nesne alıyor mu?</b></td><td>neyi? bir süreci → geçişli</td><td>edilgen → geçişsiz</td></tr></table>',
      steps: [
        { s: 'LGS’de çıkmış bir soru kalıbını birlikte çözelim. İki cümlenin yüklemini inceleyeceğiz.', v: 'LGS’de çıkmış bir soru kalıbını birlikte çözelim. İki cümlenin yüklemini inceleyeceğiz.',
          h: '<div class="an-ex"><span class="an-l">I. Türk eğitim tarihi uzun bir süreci <span class="an-w">kapsar</span>.</span><span class="an-l">II. Eğitim sistemimiz zamanla <span class="an-w">geliştirilmiştir</span>.</span></div>' },
        { s: 'Önce öznesine bakalım. Kapsayan ne? Türk eğitim tarihi, yani etken. “Geliştirilmiştir”de ise -il eki var, geliştiren belli değil, edilgen.',
          v: 'Önce öznesine bakalım. Kapsayan ne? Türk eğitim tarihi, yani etken. Geliştirilmiştir sözcüğünde ise il eki var, geliştiren belli değil. Bu edilgen.', on: '.w1' },
        { s: 'Şimdi nesnesine. Neyi kapsar? Bir süreci, geçişli. İkinci fiil edilgen olduğu için kuralımız gereği geçişsiz.',
          v: 'Şimdi nesnesine. Neyi kapsar? Bir süreci, yani geçişli. İkinci fiil edilgen olduğu için kuralımız gereği geçişsiz.', on: '.w2' },
        { s: 'Gördün mü? Her yükleme iki soruyu sırayla sorunca şıkları tek tek kontrol etmek çok kolaylaşıyor.', mk: '.w1,.w2' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>(I) Arkeologlar antik kentte yeni bir mozaik buldu. (II) Kazı ekibi yaz boyunca çadırlarda kaldı. (III) Uzmanlar mozaiğin yaşını hesapladı. (IV) Bilim insanları kentin bir limana sahip olduğunu kanıtladı.</p><p>Bu cümlelerin hangisinde yüklem, <b>nesnesine göre</b> diğerlerinden farklıdır?</p>',
        c: ['I', 'II', 'III', 'IV'], a: 'B',
        hint: 'Her yükleme “neyi?” diye sor. Nesne bazen uzun bir yan cümle olabilir. -de ekli söz nesne değildir.',
        hintV: 'Her yükleme neyi diye sor. Nesne bazen uzun bir yan cümle olabilir. De ekli söz nesne değildir.',
        why: '“Kalmak” nesne almaz: “onu kaldı” denmez, “çadırlarda” yer tamlayıcısıdır. Geçişsiz. Diğerleri geçişli: bir mozaik buldu, yaşını hesapladı, limana sahip olduğunu kanıtladı.',
        whyV: 'Kalmak nesne almaz. Onu kaldı denmez; çadırlarda ise yer tamlayıcısıdır. Yani geçişsiz. Diğerleri geçişli: bir mozaik buldu, yaşını hesapladı, limana sahip olduğunu kanıtladı.' },
      steps: [{ s: 'Son soru. Bu kalıp LGS’de gerçekten çıktı. Sakin ol ve “neyi?” diye sor.', v: 'Son soru. Bu kalıp LGS’de gerçekten çıktı. Sakin ol ve neyi diye sor.' }] }
  ]
};
