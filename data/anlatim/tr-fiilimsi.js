/* Adım Adım Anlatım · Türkçe · Fiilimsiler (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['tr-fiilimsi'] = {
  title: 'Fiilimsiler',
  desc: 'İsim-fiil, sıfat-fiil, zarf-fiil: ekleri, görevleri ve LGS’de çeldirici olan kalıcı isim, çekimli fiil ve isimden türeyen sözcük tuzakları.',
  ozet: [
    'Fiilimsi: fiil kök ya da gövdesine gelen eklerle türer; fiil anlamını korur ama cümlede isim, sıfat ya da zarf görevi yapar. Kip ve kişi eki almaz.',
    'En güvenilir test: kökü fiil mi, olumsuzu (-ma/-me) yapılabiliyor mu, eylem anlamı sürüyor mu?',
    'İsim-fiil: -ma/-me, -ış/-iş, -mak/-mek. Kalıcı isimler (dolma, dondurma, çakmak, giriş) fiilimsi değildir.',
    'Sıfat-fiil: -an, -ası, -mez, -ar, -dik, -ecek, -miş. İsmi niteler; ismi düşerse adlaşmış sıfat-fiil olur ve yine fiilimsidir.',
    'Cümle sonunda kip-kişi bildiren -acak, -mış, -ar, -maz çekimli fiildir, sıfat-fiil değildir.',
    'İsimden türeyen sıfatlar (meyvesiz, boyalı) ismi nitelese de sıfat-fiil değildir: önce köke bak.',
    'Zarf-fiil: -ıp, -arak, -madan, -maksızın, -ınca, -ken, -dıkça, -alı, -a…-a, -r…-maz, -casına, -dığında, -esiye. Fiilin nasıl ya da ne zaman yapıldığını söyler.',
    '-ken ve -casına isme gelirse fiilimsi olmaz: çocukken, evdeyken, delicesine.',
    '“-mek için” kalıbındaki fiilimsi isim-fiildir; “için” onu zarf-fiil yapmaz. Fiilimsi, çevresiyle bir yan cümlecik kurar.',
    '-ma olumsuzluk ekinden sonra kip-kişi eki gelir (gelmedin); isim-fiil ekinden sonra isim çekim ekleri gelir (gelmene).'
  ],
  scenes: [
    { t: 'Fiilimsi nedir?',
      base: '<svg class="an-svg" viewBox="0 0 340 190" role="img" aria-label="Fiil kökü fiilimsi ekiyle isim, sıfat ya da zarf görevine geçer">' +
        '<rect x="110" y="8" width="120" height="40" rx="10" class="boxa rv f1"/><text x="170" y="34" font-size="17" text-anchor="middle" font-weight="700" class="rv f1">oku- (fiil)</text>' +
        '<path class="st dr f2" d="M150 50 L60 108"/><path class="st dr f2" d="M170 50 L170 108"/><path class="st dr f2" d="M190 50 L280 108"/>' +
        '<rect x="8" y="110" width="104" height="40" rx="10" class="box rv f3"/><text x="60" y="136" font-size="16" text-anchor="middle" font-weight="700" class="rv f3">oku<tspan class="acc">mak</tspan></text>' +
        '<rect x="118" y="110" width="104" height="40" rx="10" class="box rv f4"/><text x="170" y="136" font-size="16" text-anchor="middle" font-weight="700" class="rv f4">oku<tspan class="acc">yan</tspan></text>' +
        '<rect x="228" y="110" width="104" height="40" rx="10" class="box rv f5"/><text x="280" y="136" font-size="16" text-anchor="middle" font-weight="700" class="rv f5">oku<tspan class="acc">yunca</tspan></text>' +
        '<text x="60" y="174" font-size="14" text-anchor="middle" class="mut rv f3">isim-fiil</text>' +
        '<text x="170" y="174" font-size="14" text-anchor="middle" class="mut rv f4">sıfat-fiil</text>' +
        '<text x="280" y="174" font-size="14" text-anchor="middle" class="mut rv f5">zarf-fiil</text></svg>',
      steps: [
        { s: 'Her fiilimsi bir <b>fiilden</b> doğar. Örneğin “oku-” fiili.', v: 'Her fiilimsi bir fiilden doğar. Örneğin oku fiili.', on: '.f1' },
        { s: 'Bu köke belirli ekler gelince sözcük fiil anlamını korur ama cümlede başka bir görev üstlenir.', on: '.f2' },
        { s: '“okumak” isim gibi kullanılır: <b>isim-fiil</b>.', v: 'Okumak, isim gibi kullanılır: isim fiil.', on: '.f3' },
        { s: '“okuyan” bir ismi niteler: <b>sıfat-fiil</b>.', v: 'Okuyan, bir ismi niteler: sıfat fiil.', on: '.f4' },
        { s: '“okuyunca” fiilin zamanını ya da durumunu bildirir: <b>zarf-fiil</b>.', v: 'Okuyunca, fiilin zamanını ya da durumunu bildirir: zarf fiil.', on: '.f5' },
        { s: 'Fiilimsiye <b>eylemsi</b> de denir.', v: 'Fiilimsiye eylemsi de denir.',
          h: '<div class="an-tip"><b>fiilimsi = eylemsi</b> · fiil anlamı sürer, görevi değişir: isim, sıfat ya da zarf</div>' }
      ] },

    { t: 'Fiilimsiyi tanımanın 4 testi',
      steps: [
        { s: '1. Kökü mutlaka fiildir. İsimden türeyen sözcük fiilimsi olamaz.', v: 'Bir: kökü mutlaka fiildir. İsimden türeyen sözcük fiilimsi olamaz.',
          h: '<div class="an-rule"><b>1. Kök fiil mi?</b> oku-mak ✓ &nbsp;·&nbsp; ev-de-yken ✗</div>' },
        { s: '2. Olumsuzu yapılabilir: okumamak, gelmeyen, dinlenmeden.', v: 'İki: olumsuzu yapılabilir. Okumamak, gelmeyen, dinlenmeden.',
          h: '<div class="an-rule"><b>2. Olumsuzu olur mu?</b> oku<span class="an-ek">ma</span>mak, gel<span class="an-ek">me</span>yen, dinlen<span class="an-ek">me</span>den</div>' },
        { s: '3. Kip ve kişi eki almaz; cümlede temel yargıyı değil, yan yargıyı kurar.', v: 'Üç: kip ve kişi eki almaz; cümlede temel yargıyı değil, yan yargıyı kurar.',
          h: '<div class="an-rule"><b>3. Kip-kişi eki yok.</b> “okudum” çekimli fiildir, fiilimsi değildir.</div>' },
        { s: '4. Ek-fiil alırsa yüklem olabilir: “En büyük tutkusu kitap okumaktı.”', v: 'Dört: ek fiil alırsa yüklem olabilir. En büyük tutkusu kitap okumaktı.',
          h: '<div class="an-tip">En büyük tutkusu kitap <span class="an-w">okumak</span>tı. → fiilimsi + ek-fiil = yüklem</div>' }
      ] },

    { t: 'İsim-fiil: -ma, -ış, -mak',
      base: '<div class="an-grid"><div class="rv g1"><b>-ma / -me</b>yüzme, gelme</div><div class="rv g2"><b>-ış / -iş</b>bakış, gidiş</div><div class="rv g3"><b>-mak / -mek</b>okumak, gülmek</div></div>',
      steps: [
        { s: 'İsim-fiil, fiile isim görevi kazandırır. Üç eki vardır.', v: 'İsim fiil, fiile isim görevi kazandırır. Üç eki vardır.' },
        { s: '-ma, -me: yüzme, gelme.', v: 'ma, me ekleri: yüzme, gelme.', on: '.g1' },
        { s: '-ış, -iş, -uş, -üş: bakış, gidiş, duruş.', v: 'ış, iş ekleri: bakış, gidiş, duruş.', on: '.g2' },
        { s: '-mak, -mek: okumak, gülmek.', v: 'mak, mek ekleri: okumak, gülmek.', on: '.g3' },
        { s: 'Cümlede isim gibi hâl eki ve iyelik eki alabilir.', h: '<div class="an-ex"><span class="an-l"><span class="an-w">Yüzmeyi</span> çok severim.</span><span class="an-l">Annemin <span class="an-w">bakışı</span> her şeyi anlattı.</span><span class="an-l">Erken <span class="an-w">kalkmak</span> zor geliyor.</span></div>' }
      ] },

    { t: 'İsim-fiil ekini yerleştir',
      steps: [{ s: 'Her boşluğa fiile isim görevi kazandıran eki yerleştir. Ünlü uyumuna da dikkat!' }],
      ia: { tip: 'bosluk', q: '<p>Cümleleri <b>isim-fiil ekleriyle</b> tamamla.</p>',
        metin: 'Kitap oku[_] çok severim.<br>Onun bak[_] bana güven verdi.<br>Yüz[_] bu yaz öğreneceğim.',
        secenek: ['mayı', 'ışı', 'meyi', 'an', 'arak', 'unca'], cevap: ['mayı', 'ışı', 'meyi'],
        hint: 'İsim-fiil ekleri -ma/-me, -ış/-iş, -mak/-mek; arkasından iyelik ya da hâl eki gelebilir. -an sıfat-fiil, -arak ve -ınca zarf-fiil ekidir.',
        hintV: 'İsim fiil ekleri ma, me; ış, iş; mak, mek. Arkasından iyelik ya da hâl eki gelebilir. An sıfat fiil, arak ve ınca zarf fiil ekidir.',
        why: 'okumayı (-ma + -yı), bakışı (-ış + -ı), yüzmeyi (-me + -yi): üçü de isim gibi hâl ve iyelik eki almış isim-fiil.',
        whyV: 'Okumayı, bakışı, yüzmeyi: üçü de isim gibi hâl ya da iyelik eki almış isim fiillerdir.' } },
    { t: 'Tuzak: kalıcı isim',
      steps: [
        { s: 'Bazı sözcükler isim-fiil eki taşır ama zamanla bir nesnenin adı olmuştur. Bunlara <b>kalıcı isim</b> denir.',
          h: '<div class="an-trap"><b>Kalıcı isim (fiilimsi değil):</b> dolma, sarma, dondurma, kıyma, çakmak, uçurtma, kazma, giriş, çıkış, yemek, ekmek</div>' },
        { s: 'Test: olumsuzunu yapmayı dene. “Dondurmama” diye bir yiyecek yoktur; demek ki kalıcı isim.', v: 'Test: olumsuzunu yapmayı dene. Dondurmama diye bir yiyecek yoktur; demek ki kalıcı isim.',
          h: '<div class="an-ex"><span class="an-l">dondurma → <span class="an-bad-t">dondurmama</span> (böyle yiyecek yok) → <b>kalıcı isim</b></span><span class="an-l">koşmak → koş<span class="an-ek">ma</span>mak ✓ → <b>isim-fiil</b></span></div>' },
        { s: 'Aynı sözcük üç farklı kılıkta gelebilir. “dolma” üzerinden görelim:', v: 'Aynı sözcük üç farklı kılıkta gelebilir. Dolma sözcüğü üzerinden görelim.',
          h: '<table class="an-tbl"><tr class="rv d1"><td>Annem <span class="an-w">dolma</span> pişirdi.</td><td><b>kalıcı isim</b> ✗</td></tr>' +
             '<tr class="rv d2"><td>Kavanozun <span class="an-w">dolmasını</span> bekledik.</td><td><b>isim-fiil</b> ✓</td></tr>' +
             '<tr class="rv d3"><td>Bu kaba su <span class="an-w">dolmasın</span>!</td><td><b>çekimli fiil</b> ✗</td></tr></table>' },
        { s: 'Yemek adı olarak “dolma” kalıcı isimdir.', v: 'Yemek adı olarak dolma, kalıcı isimdir.', on: '.d1' },
        { s: '“Kavanozun dolması” bir eylemdir; olumsuzu da olur: dolmaması. Bu isim-fiil.', v: 'Kavanozun dolması bir eylemdir; olumsuzu da olur: dolmaması. Bu isim fiil.', on: '.d2' },
        { s: '“dolmasın” emir kipinde çekimli fiildir. Buradaki -ma olumsuzluk ekidir.', v: 'Dolmasın, emir kipinde çekimli fiildir. Buradaki ma, olumsuzluk ekidir.', on: '.d3' }
      ] },

    { t: 'Kalıcı isimleri ele',
      steps: [{ s: 'Şimdi uygulama: kalıcı isim olan, yani fiilimsi sayılmayan sözcükleri ele.' }],
      ia: { tip: 'eleme', q: '<p>Koyu yazılan sözcüklerden <b>kalıcı isim olanları</b> (fiilimsi olmayanları) ele.</p>',
        ogeler: ['<b>Koşmak</b> beni dinlendirir.', 'Annem <b>dolma</b> yaptı.', 'Sıcakta <b>dondurma</b> eridi.', 'Onun <b>bakışı</b> değişti.', '<b>Çakmak</b> masada duruyor.', '<b>Gülmek</b> insana iyi gelir.'],
        ele: [1, 2, 4],
        hint: 'Olumsuzunu dene: “dondurmama” diye bir yiyecek, “çakmamak” diye bir eşya yoktur.',
        why: 'Dolma, dondurma ve çakmak birer nesnenin adı olmuş: kalıcı isim. Koşmak, bakış ve gülmek hâlâ eylem bildirir: isim-fiil.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde altı çizili sözcük <b>isim-fiildir</b>?</p>',
        c: ['Annem akşama <span class="an-w">sarma</span> hazırladı.', 'Kardeşimin <span class="an-w">gülmesi</span> hepimizi neşelendirdi.', 'Kapıyı bu kadar sert <span class="an-w">kapatma</span>!', 'Mahallede en sevdiğimiz tatlı <span class="an-w">dondurma</span>ydı.'], a: 'B',
        hint: 'Kalıcı isimleri (yiyecek adları) ve cümle sonundaki emir kipini ele. Hangisi hem eylem bildiriyor hem isim gibi ek almış?',
        why: '“gülmesi” = gül- + -me (isim-fiil) + -si. Olumsuzu da yapılır: gülmemesi. A ve D kalıcı isim; C olumsuz emir, yani çekimli fiil.',
        whyV: 'Gülmesi: gül kökü, me isim fiil eki ve iyelik eki. Olumsuzu da yapılır: gülmemesi. A ve D kalıcı isim; C ise olumsuz emir, yani çekimli fiil.' },
      steps: [{ s: 'Şimdi sen dene. Şıkkı seç, <b>İşaretle</b>’ye bas.' }] },

    { t: 'Sıfat-fiil: ismi niteleyen eylem',
      base: '<div class="an-grid" style="grid-template-columns:repeat(4,1fr)"><div class="rv s1"><b>-an</b>koşan</div><div class="rv s1"><b>-ası</b>görülesi</div><div class="rv s1"><b>-mez</b>bitmez</div><div class="rv s1"><b>-ar</b>akar</div><div class="rv s2"><b>-dik</b>bildik</div><div class="rv s2"><b>-ecek</b>okunacak</div><div class="rv s2"><b>-miş</b>pişmiş</div><div class="rv s2" style="font-size:12px"><b>kısaca</b>an, ası, mez, ar, dik, ecek, miş</div></div>',
      steps: [
        { s: 'Sıfat-fiil, fiile sıfat görevi kazandırır: bir ismin önüne gelip onu niteler.', v: 'Sıfat fiil, fiile sıfat görevi kazandırır: bir ismin önüne gelip onu niteler.' },
        { s: 'Ekleri: -an, -ası, -mez, -ar.', v: 'Ekleri: an, ası, mez, ar.', on: '.s1' },
        { s: 've -dik, -ecek, -miş.', v: 've dik, ecek, miş.', on: '.s2' },
        { s: 'Nasıl bulunur? Sözcükten sonra gelen isme “nasıl, hangi” diye sor.',
          h: '<div class="an-ex"><span class="an-l"><span class="an-w">Koşan</span> atlar tozu dumana kattı. <small>(hangi atlar?)</small></span><span class="an-l"><span class="an-w">Okunacak</span> kitapları masaya dizdi.</span><span class="an-l"><span class="an-w">Pişmiş</span> aş, <span class="an-w">akar</span> su, <span class="an-w">bitmez</span> tükenmez yol</span></div>' }
      ] },

    { t: 'Sıfat mı, sıfat-fiil mi? Köke bak',
      base: '<svg class="an-svg" viewBox="0 0 340 138" role="img" aria-label="meyvesiz isim kökünden sıfat, küçülmeyen fiil kökünden sıfat-fiil">' +
        '<g class="rv q1"><rect x="6" y="8" width="72" height="36" rx="8" class="box"/><text x="42" y="32" font-size="15" text-anchor="middle" font-weight="700">meyve</text>' +
        '<rect x="82" y="8" width="48" height="36" rx="8" class="box"/><text x="106" y="32" font-size="15" text-anchor="middle" font-weight="700" class="acc">siz</text>' +
        '<text x="140" y="24" font-size="13" font-weight="700">meyvesiz ağaç</text></g>' +
        '<text x="140" y="40" font-size="11" class="mut rv q2">isim kökü: fiilimsi değil ✗</text>' +
        '<g class="rv q3"><rect x="6" y="58" width="64" height="36" rx="8" class="boxa"/><text x="38" y="82" font-size="15" text-anchor="middle" font-weight="700">küçül</text>' +
        '<rect x="74" y="58" width="40" height="36" rx="8" class="box"/><text x="94" y="82" font-size="15" text-anchor="middle" font-weight="700">me</text>' +
        '<rect x="118" y="58" width="46" height="36" rx="8" class="box"/><text x="141" y="82" font-size="15" text-anchor="middle" font-weight="700" class="acc">yen</text>' +
        '<text x="172" y="74" font-size="13" font-weight="700">küçülmeyen insan</text></g>' +
        '<text x="172" y="90" font-size="11" class="mut rv q4">kök fiil → sıfat-fiil ✓</text>' +
        '<text x="170" y="126" font-size="13" text-anchor="middle" font-weight="700" class="acc rv q5">Kök isimse fiilimsi olamaz!</text></svg>',
      steps: [
        { s: 'LGS bir yıl şu tuzağı kurdu: “Meyvesiz ağaç” sözünde “meyvesiz” de ağacı niteliyor. Peki sıfat-fiil mi?', v: 'LGS bir yıl şu tuzağı kurdu: Meyvesiz ağaç sözünde, meyvesiz de ağacı niteliyor. Peki sıfat fiil mi?', on: '.q1' },
        { s: 'Köke in: “meyve” bir isim, “-siz” isimden sıfat yapan bir ek. Kök fiil olmadığı için bu düz bir sıfattır, fiilimsi değil.', v: 'Köke in: meyve bir isim, siz ise isimden sıfat yapan bir ek. Kök fiil olmadığı için bu düz bir sıfattır, fiilimsi değil.', on: '.q2' },
        { s: '“Küçülmeyen” ise “küçül-” fiilinden geliyor. Olumsuzluk ekini ve sıfat-fiil ekini almış, insanı niteliyor: sıfat-fiil.', v: 'Küçülmeyen ise küçül fiilinden geliyor. Olumsuzluk ekini ve sıfat fiil ekini almış, insanı niteliyor: sıfat fiil.', on: '.q3,.q4', w: 400 },
        { s: 'Kısacası önce köke bak. Kök isimse, sözcük bir ismi nitelese de fiilimsi olamaz.', on: '.q5',
          h: '<div class="an-trap">Çeldirici kalıbı: <b>meyvesiz, boyalı, akıllı, taşlı</b> → isimden türemiş sıfat, sıfat-fiil <b>değil</b>.</div>' }
      ] },

    { t: 'Sıfat-fiil mi, çekimli fiil mi?',
      steps: [
        { s: 'Dikkat: -acak, -mış, -ar, -maz aynı zamanda zaman ekidir. Yerine bak!', v: 'Dikkat: acak, mış, ar, maz ekleri aynı zamanda zaman ekidir. Yerine bak!',
          h: '<table class="an-tbl"><tr><th>Sıfat-fiil (ismi niteler)</th><th>Çekimli fiil (yargı bildirir)</th></tr>' +
             '<tr class="rv p1"><td><span class="an-w">Gelecek</span> misafirler için hazırlık yaptık.</td><td>Misafirler yarın <span class="an-w">gelecek</span>.</td></tr>' +
             '<tr class="rv p2"><td><span class="an-w">Soğumuş</span> çayı içmedi.</td><td>Çay çoktan <span class="an-w">soğumuş</span>.</td></tr></table>' },
        { s: '“Gelecek misafirler”de sözcük ismin önünde: sıfat-fiil. “yarın gelecek”te cümle sonunda yargı bildiriyor: çekimli fiil.', v: 'Gelecek misafirler örneğinde sözcük ismin önünde: sıfat fiil. Yarın gelecek örneğinde ise cümle sonunda yargı bildiriyor: çekimli fiil.', on: '.p1' },
        { s: 'Aynısı “soğumuş” için geçerli.', v: 'Aynısı soğumuş için de geçerli.', on: '.p2' },
        { s: 'Devrik cümlede yüklem başa da gelebilir; ekin kip-kişi bildirip bildirmediğine bak.', v: 'Devrik cümlede yüklem başa da gelebilir; ekin kip ve kişi bildirip bildirmediğine bak.' }
      ] },

    { t: 'Sıfat-fiile dokun',
      steps: [{ s: 'Bu cümlede iki sıfat-fiil var. İkisine de dokun, sonra Kontrol et’e bas.' }],
      ia: { tip: 'gorselsec', q: '<p>Cümledeki <b>sıfat-fiillere</b> dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 112" role="group" aria-label="Dün gelen misafirler annemin pişirdiği yemeği beğenecek.">' +
          '<g data-b="w1"><rect x="13" y="8" width="44" height="40" rx="9" class="box"/><text x="35" y="33" text-anchor="middle" font-size="15">Dün</text></g>' +
          '<g data-b="w2"><rect x="65" y="8" width="62" height="40" rx="9" class="box"/><text x="96" y="33" text-anchor="middle" font-size="15">gelen</text></g>' +
          '<g data-b="w3"><rect x="135" y="8" width="104" height="40" rx="9" class="box"/><text x="187" y="33" text-anchor="middle" font-size="15">misafirler</text></g>' +
          '<g data-b="w4"><rect x="247" y="8" width="80" height="40" rx="9" class="box"/><text x="287" y="33" text-anchor="middle" font-size="15">annemin</text></g>' +
          '<g data-b="w5"><rect x="25" y="62" width="96" height="40" rx="9" class="box"/><text x="73" y="87" text-anchor="middle" font-size="15">pişirdiği</text></g>' +
          '<g data-b="w6"><rect x="129" y="62" width="76" height="40" rx="9" class="box"/><text x="167" y="87" text-anchor="middle" font-size="15">yemeği</text></g>' +
          '<g data-b="w7"><rect x="213" y="62" width="106" height="40" rx="9" class="box"/><text x="266" y="87" text-anchor="middle" font-size="15">beğenecek.</text></g></svg>',
        dogru: ['w2', 'w5'],
        hint: 'Sözcükten sonra gelen isme “hangi?” diye sor. Cümle sonundaki çekimli fiil sıfat-fiil olmaz.',
        why: '“gelen misafirler”, “pişirdiği yemek”: ismin önünde onu niteliyorlar. “beğenecek” cümle sonunda yargı bildiriyor, çekimli fiildir.' } },
    { t: 'Adlaşmış sıfat-fiil',
      steps: [
        { s: 'Sıfat-fiilin nitelediği isim düşerse, ismin ekleri sıfat-fiile geçer.', h: '<div class="an-ex"><span class="an-l">Kitap okuyan <b>öğrenciler</b> başarılı olur.</span><span class="an-l">Kitap <span class="an-w">okuyanlar</span> başarılı olur.</span></div>' },
        { s: 'Buna <b>adlaşmış sıfat-fiil</b> denir ve yine bir fiilimsidir; sıfat-fiil olarak sayılır.', v: 'Buna adlaşmış sıfat fiil denir ve yine bir fiilimsidir; sıfat fiil olarak sayılır.',
          h: '<div class="an-rule"><b>okuyanlar</b> = okuyan (öğrenciler) → adlaşmış sıfat-fiil ✓</div>' },
        { s: 'Ama bazı sıfat-fiil ekli sözcükler kalıcı isim olmuştur: dolmuş, yakacak, giyecek, yiyecek, yazar, geçmiş.', v: 'Ama bazı sıfat fiil ekli sözcükler kalıcı isim olmuştur: dolmuş, yakacak, giyecek, yiyecek, yazar, geçmiş.',
          h: '<div class="an-trap">Durakta <span class="an-w">dolmuş</span> bekledik. → taşıt adı, kalıcı isim<br>Sepetteki <span class="an-w">dolmuş</span> şişeleri boşalttık. → sıfat-fiil</div>' }
      ] },

    { t: 'Doğru mu, yanlış mı?',
      steps: [{ s: 'Dört ifade var. Her biri için Doğru ya da Yanlış seç.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>',
        ifadeler: [
          { m: '“<b>Okuyanlar</b> ödül aldı.” cümlesinde koyu sözcük adlaşmış sıfat-fiildir.', d: true, a: '“Okuyan öğrenciler”den isim düştü, ekler sıfat-fiile geçti.' },
          { m: '“Misafirler yarın <b>gelecek</b>.” cümlesinde “gelecek” sıfat-fiildir.', d: false, a: 'Cümle sonunda kip ve kişi bildiriyor: çekimli fiil.' },
          { m: '“<b>Dolmuş</b> durağa yanaştı.” cümlesinde “dolmuş” fiilimsidir.', d: false, a: 'Bir taşıtın adı olmuş: kalıcı isim.' },
          { m: '“<b>Kırılan</b> camı değiştirdik.” cümlesinde “kırılan” sıfat-fiildir.', d: true, a: '“Hangi cam?” Kırılan cam: ismi niteliyor.' }],
        hint: 'Sözcüğün yerine bak: ismin önündeyse sıfat-fiil, cümle sonunda yargı bildiriyorsa çekimli fiil, bir nesnenin adıysa kalıcı isim.',
        why: 'Aynı ek üç kılıkta gelebilir: sıfat-fiil (gelecek misafir), çekimli fiil (yarın gelecek), kalıcı isim (dolmuş). Yerine ve anlamına bak.',
        whyV: 'Aynı ek üç kılıkta gelebilir: gelecek misafirde sıfat fiil, yarın gelecekte çekimli fiil, dolmuşta kalıcı isim. Yerine ve anlamına bak.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>sıfat-fiil yoktur</b>?</p>',
        c: ['Bahçede koşan çocuklar bize el salladı.', 'Bu romanı tatilde mutlaka okuyacağım.', 'Okunmuş gazeteleri kapının önüne koydu.', 'Yarışmayı kazananlar sahneye çağrıldı.'], a: 'B',
        hint: 'Adlaşmış sıfat-fiil de sıfat-fiildir. Cümle sonunda kip ve kişi bildiren sözcüğe dikkat et.',
        why: '“okuyacağım” gelecek zaman ve 1. tekil kişi bildiren çekimli fiildir. A’da koşan, C’de okunmuş sıfat-fiil; D’deki kazananlar adlaşmış sıfat-fiildir.',
        whyV: 'Okuyacağım, gelecek zaman ve birinci tekil kişi bildiren çekimli fiildir. A’da koşan, C’de okunmuş sıfat fiildir; D’deki kazananlar da adlaşmış sıfat fiildir.' },
      steps: [{ s: 'Dikkatli oku: soru “yoktur” diyor.', v: 'Dikkatli oku: soru yoktur diyor.' }] },

    { t: 'Zarf-fiil: nasıl ve ne zaman?',
      base: '<table class="an-tbl"><tr><th>Anlam</th><th>Başlıca ekler</th></tr>' +
        '<tr class="rv z1"><td><b>Durum</b><br><small>Nasıl?</small></td><td>-arak, -ıp, -madan, -maksızın, -a…-a, -casına, -esiye</td></tr>' +
        '<tr class="rv z2"><td><b>Zaman</b><br><small>Ne zaman?</small></td><td>-ınca, -ken, -dığında, -alı, -dıkça, -r…-maz</td></tr></table>',
      steps: [
        { s: 'Zarf-fiil, fiilin <b>nasıl</b> ya da <b>ne zaman</b> yapıldığını bildirir.', v: 'Zarf fiil, fiilin nasıl ya da ne zaman yapıldığını bildirir.' },
        { s: 'Durum bildirenler “nasıl?” sorusuna cevap verir.', v: 'Durum bildirenler nasıl sorusuna cevap verir.', on: '.z1',
          h: '<div class="an-ex"><span class="an-l">Çocuklar <span class="an-w">gülerek</span> bahçeye çıktı. <small>(Nasıl?)</small></span><span class="an-l">Hiç <span class="an-w">dinlenmeden</span> yürüdük.</span><span class="an-l"><span class="an-w">Ağlaya ağlaya</span> derdini anlattı.</span></div>' },
        { s: 'Zaman bildirenler “ne zaman?” sorusuna cevap verir.', v: 'Zaman bildirenler ne zaman sorusuna cevap verir.', on: '.z2',
          h: '<div class="an-ex"><span class="an-l">Güneş <span class="an-w">batınca</span> hava serinledi. <small>(Ne zaman?)</small></span><span class="an-l">Ders <span class="an-w">çalışırken</span> müzik dinlemem.</span><span class="an-l">Eve <span class="an-w">gelir gelmez</span> ellerini yıkadı.</span></div>' },
        { s: '“-dıkça” zaman ve süreklilik yanında ölçü-koşul anlamı da katabilir: Okudukça öğrenirsin.', v: 'dıkça eki, zaman ve süreklilik yanında ölçü ve koşul anlamı da katabilir: Okudukça öğrenirsin.',
          h: '<div class="an-ex"><span class="an-l"><span class="an-w">Okudukça</span> öğrenirsin. → okuduğun ölçüde, okursan</span></div>' },
        { s: 'Gözden kaçanlar: saatteki “kala, geçe” (kal-a, geç-e) ve “-esiye”: Ölesiye çalıştı.', v: 'Gözden kaçanlar: saat söylerken kullanılan kala ve geçe, yani kal a ve geç e; bir de esiye eki: Ölesiye çalıştı.',
          h: '<div class="an-tip">Ona beş <span class="an-w">kala</span> geldi. · Sekizi çeyrek <span class="an-w">geçe</span> çıktık. · <span class="an-w">Ölesiye</span> çalıştı.</div>' }
      ] },

    { t: 'Zarf-fiil hangi soruya cevap verir?',
      steps: [{ s: 'Her zarf-fiili cevap verdiği soruyla eşleştir.' }],
      ia: { tip: 'eslestir', q: '<p>Koyu zarf-fiili, yükleme sorulan soruyla eşleştir.</p>', solBaslik: 'Zarf-fiil', sagBaslik: 'Sorusu',
        sol: ['Eve <b>gelince</b> ara.', 'Merdivenleri <b>koşarak</b> çıktı.', 'Okul <b>açılalı</b> iki ay oldu.', '<b>Okudukça</b> ufkun genişler.'],
        sag: ['Ne zaman?', 'Nasıl?', 'Ne zamandan beri?', 'Ne ölçüde, hangi koşulda?'],
        hint: 'Zarf-fiili yüklemle birlikte sorgula: “ne zaman ara?”, “nasıl çıktı?”',
        why: '-ınca zaman, -arak durum (nasıl), -alı “-dığından beri”, -dıkça zamanla birlikte ölçü bildirir.',
        whyV: 'Eklere bak: ınca zaman, arak durum yani nasıl, alı dığından beri, dıkça ise zamanla birlikte ölçü bildirir.' } },
    { t: 'Zarf-fiil tuzakları',
      steps: [
        { s: '-ken ve -casına isme gelirse fiilimsi olmaz!', v: 'ken ve casına ekleri isme gelirse fiilimsi olmaz!',
          h: '<div class="an-trap"><span class="an-w">Çocukken</span> · <span class="an-w">evdeyken</span> · <span class="an-w">delicesine</span> → isimden türedi, zarf-fiil değil</div>' },
        { s: 'Fiile gelirse zarf-fiildir: okurken, giderken, uçarcasına.', h: '<div class="an-rule"><b>oku-r-ken, gid-er-ken, uç-ar-casına</b> → kök fiil, zarf-fiil ✓</div>', v: 'Fiile gelirse zarf fiildir: okurken, giderken, uçarcasına.' },
        { s: '“-madan” iki kılıkta gelir. Soruya bak:', v: 'madan eki iki kılıkta gelir. Soruya bak.',
          h: '<table class="an-tbl"><tr class="rv m1"><td>Yüksek sesle <span class="an-w">konuşmadan</span> hoşlanmam.</td><td>Neyden? → <b>isim-fiil</b></td></tr><tr class="rv m2"><td>Kimseyle <span class="an-w">konuşmadan</span> dışarı çıktı.</td><td>Nasıl? → <b>zarf-fiil</b></td></tr></table>' },
        { s: 'Neyden hoşlanmam? Konuşmadan: isim-fiil, -dan burada ayrılma hâl ekidir.', v: 'Neyden hoşlanmam? Konuşmadan. Burada isim fiildir; dan, ayrılma hâl ekidir.', on: '.m1' },
        { s: 'Nasıl çıktı? Konuşmadan: zarf-fiil.', v: 'Nasıl çıktı? Konuşmadan. Bu zarf fiildir.', on: '.m2' }
      ] },

    { t: 'Tuzak: “-mek için” zarf-fiil değil',
      base: '<div class="an-big rv e0" style="font-size:18px">Yeni yerler <span class="an-w">keşfetmek için</span> yola çıktılar.</div>' +
        '<svg class="an-svg" viewBox="0 0 340 128" role="img" aria-label="keşfetmek için: keşfet fiil kökü, mek isim-fiil eki, için edat">' +
        '<rect x="20" y="8" width="96" height="40" rx="9" class="box rv e2"/><text x="68" y="34" font-size="16" text-anchor="middle" font-weight="700" class="rv e2">keşfet</text>' +
        '<rect x="122" y="8" width="70" height="40" rx="9" class="boxa rv e2"/><text x="157" y="34" font-size="16" text-anchor="middle" font-weight="700" class="acc rv e2">mek</text>' +
        '<rect x="216" y="8" width="96" height="40" rx="9" class="box rv e2"/><text x="264" y="34" font-size="16" text-anchor="middle" font-weight="700" class="rv e2">için</text>' +
        '<text x="68" y="68" font-size="11" text-anchor="middle" class="mut rv e2">fiil kökü</text><text x="157" y="68" font-size="11" text-anchor="middle" class="mut rv e2">isim-fiil eki</text><text x="264" y="68" font-size="11" text-anchor="middle" class="mut rv e2">edat (ayrı sözcük)</text>' +
        '<path class="st dr e3" d="M157 76 V92"/><rect x="62" y="94" width="190" height="30" rx="9" class="boxa rv e3"/><text x="157" y="114" font-size="13" text-anchor="middle" font-weight="700" class="rv e3">türü: isim-fiil</text></svg>',
      steps: [
        { s: 'Bir tuzak daha var ve LGS’de soruldu: “-mek için” kalıbı. Şu cümleye bak.', v: 'Bir tuzak daha var ve LGS’de soruldu: mek için kalıbı. Şu cümleye bak.', on: '.e0' },
        { s: '“Keşfetmek için” amaç bildiriyor: Niçin yola çıktılar? Bu yüzden zarf-fiil sanılabilir.', v: 'Keşfetmek için, amaç bildiriyor: Niçin yola çıktılar? Bu yüzden zarf fiil sanılabilir.', mk: '.e0 .an-w' },
        { s: 'Ama sözcüğü parçala: “keşfet-” fiil kökü, “-mek” isim-fiil eki, “için” ise ayrı bir sözcük, bir edat.', v: 'Ama sözcüğü parçala: keşfet fiil kökü, mek isim fiil eki, için ise ayrı bir sözcük, bir edat.', on: '.e2' },
        { s: 'Fiilimsinin türünü sözcüğün kendi eki belirler. “-mek” isim-fiil ekidir; “için” onu zarf-fiile çevirmez.', v: 'Fiilimsinin türünü sözcüğün kendi eki belirler. Mek, isim fiil ekidir; için edatı onu zarf fiile çevirmez.', on: '.e3', w: 400,
          h: '<div class="an-trap">“oyna<span class="an-ek">mak</span> için”, “gör<span class="an-ek">mek</span> üzere” → <b>isim-fiil</b>. Zarf-fiil eki sözcüğün kendisinde olmalı: -arak, -ınca, -ıp…</div>' }
      ] },

    { t: 'Fiilimsileri sınıflandır',
      steps: [{ s: 'Dokuz fiilimsiyi üç kutuya ayır: önce öğeye, sonra kutusuna dokun.' }],
      ia: { tip: 'grup', q: '<p>Koyu sözcükleri türüne göre kutulara yerleştir.</p>',
        gruplar: ['İsim-fiil', 'Sıfat-fiil', 'Zarf-fiil'],
        ogeler: [{ m: 'kitap <b>okumak</b>', g: 0 }, { m: '<b>koşan</b> çocuk', g: 1 }, { m: 'eve <b>gelince</b>', g: 2 }, { m: '<b>yanmış</b> ekmek', g: 1 },
          { m: 'onun <b>bakışı</b>', g: 0 }, { m: '<b>gülerek</b> anlattı', g: 2 }, { m: '<b>okunası</b> bir kitap', g: 1 }, { m: '<b>ağlamaya</b> başladı', g: 0 }, { m: '<b>bakmadan</b> geçti', g: 2 }],
        hint: 'İsim gibi ek alıyorsa isim-fiil, ismin önünde onu niteliyorsa sıfat-fiil, yüklemin nasıl ya da ne zaman yapıldığını söylüyorsa zarf-fiil.',
        why: 'İsim-fiil: okumak, bakışı, ağlamaya. Sıfat-fiil: koşan, yanmış, okunası. Zarf-fiil: gelince, gülerek, bakmadan.' } },
    { t: 'Olumsuzluk -ma mı, isim-fiil -ma mı?',
      steps: [
        { s: 'Olumsuzluk ekinden sonra kip ve kişi eki gelir: çekimli fiil.', v: 'Olumsuzluk ekinden sonra kip ve kişi eki gelir: çekimli fiil.',
          h: '<div class="an-ex"><span class="an-l">Dün bizimle gel<span class="an-ek">me</span>din. → gel + me (olumsuzluk) + di + n</span></div>' },
        { s: 'İsim-fiil ekinden sonra isim çekim ekleri gelir.', h: '<div class="an-ex"><span class="an-l">Gel<span class="an-ek">me</span>ne çok sevindim. → Neye sevindim? isim-fiil</span></div>' },
        { s: 'İkisi bir arada da olur: “yapmaması”nda ilk -ma olumsuzluk, ikinci -ma isim-fiil ekidir.', v: 'İkisi bir arada da olur: yapmaması sözcüğünde ilk ma olumsuzluk eki, ikinci ma isim fiil ekidir.',
          h: '<svg class="an-svg" viewBox="0 0 340 104" role="img" aria-label="yapmaması: yap fiil kökü, ma olumsuzluk, ma isim-fiil, sı iyelik">' +
             '<text x="170" y="16" font-size="13" text-anchor="middle">Ödevini <tspan font-weight="700">yapmaması</tspan> öğretmeni üzdü.</text>' +
             '<rect x="22" y="28" width="64" height="40" rx="9" class="box"/><text x="54" y="54" font-size="16" text-anchor="middle" font-weight="700">yap</text>' +
             '<rect x="94" y="28" width="64" height="40" rx="9" class="boxa"/><text x="126" y="54" font-size="16" text-anchor="middle" font-weight="700" class="acc">ma</text>' +
             '<rect x="166" y="28" width="64" height="40" rx="9" class="boxa"/><text x="198" y="54" font-size="16" text-anchor="middle" font-weight="700" class="acc">ma</text>' +
             '<rect x="238" y="28" width="64" height="40" rx="9" class="box"/><text x="270" y="54" font-size="16" text-anchor="middle" font-weight="700">sı</text>' +
             '<text x="54" y="88" font-size="11" text-anchor="middle" class="mut">fiil kökü</text><text x="126" y="88" font-size="11" text-anchor="middle">1. olumsuzluk</text>' +
             '<text x="198" y="88" font-size="11" text-anchor="middle">2. isim-fiil</text><text x="270" y="88" font-size="11" text-anchor="middle" class="mut">iyelik</text></svg>' },
        { s: 'LGS’de sorular genelde numaralı cümleler içinden bir türü seçtirir; çeldiriciler isimden türeyen sözcükler ve çekimli fiillerdir.', v: 'LGS’de sorular genelde numaralı cümleler içinden bir türü seçtirir; çeldiriciler, isimden türeyen sözcükler ve çekimli fiillerdir.',
          h: '<div class="an-tip"><b>Sık çeldiriciler:</b> meyve<span class="an-ek">siz</span>, boya<span class="an-ek">lı</span> (isimden) · seç<span class="an-ek">erler</span>, çekil<span class="an-ek">ir</span> (çekimli fiil)</div>' }
      ] },

    { t: 'Ekleri sırala: yapmamasına',
      steps: [{ s: 'Parçalara sözcüğün başından sonuna doğru sırayla dokun.' }],
      ia: { tip: 'sirala', q: '<p>“Ödevini <b>yapmamasına</b> şaşırdım.” Sözcüğü oluşturan parçaları baştan sona sırala.</p>', ust: 'sözcüğün başı', alt: 'sözcüğün sonu',
        ogeler: ['yap- (fiil kökü)', '-ma (olumsuzluk eki)', '-ma (isim-fiil eki)', '-sı (iyelik eki)', '-na (yönelme hâli eki)'],
        hint: 'Olumsuzluk eki fiil kökünün hemen ardından gelir; isim çekim ekleri (iyelik, hâl) en sona.',
        hintV: 'Olumsuzluk eki fiil kökünün hemen ardından gelir; isim çekim ekleri, yani iyelik ve hâl ekleri, en sona gelir.',
        why: 'yap + ma (olumsuzluk) + ma (isim-fiil) + sı (iyelik) + na (yönelme). İlk -ma olumsuzluk, ikinci -ma isim-fiil ekidir.',
        whyV: 'Yap, sonra olumsuzluk eki ma, sonra isim fiil eki ma, sonra iyelik eki sı, en sonda yönelme hâli eki na. İlk ma olumsuzluk, ikinci ma isim fiil ekidir.' } },
    { t: 'Fiilimsi grubu ve “aynı türler” sorusu',
      base: '<svg class="an-svg" viewBox="0 0 340 158" role="img" aria-label="Annemin dün pişirdiği yemek güzeldi: fiilimsi grubu yan yargı, yüklem temel yargı">' +
        '<g class="rv y0"><rect x="4" y="8" width="76" height="36" rx="8" class="box"/><text x="42" y="31" font-size="14" text-anchor="middle">Annemin</text>' +
        '<rect x="84" y="8" width="44" height="36" rx="8" class="box"/><text x="106" y="31" font-size="14" text-anchor="middle">dün</text>' +
        '<rect x="132" y="8" width="80" height="36" rx="8" class="boxa"/><text x="172" y="31" font-size="14" text-anchor="middle" font-weight="700">pişirdiği</text>' +
        '<rect x="216" y="8" width="56" height="36" rx="8" class="box"/><text x="244" y="31" font-size="14" text-anchor="middle">yemek</text>' +
        '<rect x="276" y="8" width="60" height="36" rx="8" class="box"/><text x="306" y="31" font-size="13" text-anchor="middle">güzeldi.</text></g>' +
        '<path class="st dr y1" d="M8 50 V58 H208 V50"/><text x="108" y="74" font-size="11" text-anchor="middle" class="acc rv y1">fiilimsi grubu = yan yargı</text>' +
        '<path class="st2 dr y2" d="M280 50 V58 H332 V50"/><text x="304" y="74" font-size="11" text-anchor="middle" class="rv y2">temel yargı</text>' +
        '<rect x="4" y="94" width="104" height="58" rx="9" class="box rv y3"/><text x="56" y="118" font-size="11" text-anchor="middle" class="rv y3">1. Fiilimsileri</text><text x="56" y="134" font-size="11" text-anchor="middle" class="rv y3">bul</text>' +
        '<rect x="118" y="94" width="104" height="58" rx="9" class="box rv y4"/><text x="170" y="118" font-size="11" text-anchor="middle" class="rv y4">2. Her birinin</text><text x="170" y="134" font-size="11" text-anchor="middle" class="rv y4">türünü yaz</text>' +
        '<rect x="232" y="94" width="104" height="58" rx="9" class="boxa rv y4"/><text x="284" y="118" font-size="11" text-anchor="middle" class="rv y4">3. Şıkta aynı</text><text x="284" y="134" font-size="11" text-anchor="middle" class="rv y4">ikiliyi ara</text></svg>',
      steps: [
        { s: 'Fiilimsi tek başına kalmaz, çevresindeki sözcüklerle bir grup kurar. “Annemin dün pişirdiği” bir bütündür ve yemeği niteler.', v: 'Fiilimsi tek başına kalmaz, çevresindeki sözcüklerle bir grup kurar. Annemin dün pişirdiği, bir bütündür ve yemeği niteler.', on: '.y0,.y1', w: 400 },
        { s: 'Bu gruba yan cümlecik denir. İçinde bir yargı var ama asıl yargı değil; asıl yargı yüklemde: “güzeldi”.', v: 'Bu gruba yan cümlecik denir. İçinde bir yargı var ama asıl yargı değil; asıl yargı yüklemde: güzeldi.', on: '.y2' },
        { s: 'LGS bazen parçadaki fiilimsilerin türünü verip aynı türlerin bir arada kullanıldığı cümleyi sorar.', on: '.y3' },
        { s: 'Yolu şu: Fiilimsileri bul, her birinin türünü yaz, sonra şıklarda aynı ikiliyi ara.', on: '.y4' },
        { s: 'Örneğin parçada “delip geçse” zarf-fiil, “kök salan düş” sıfat-fiilse, doğru şıkta da bir zarf-fiil ile bir sıfat-fiil birlikte olmalı.', v: 'Örneğin parçada delip geçse zarf fiil, kök salan düş sıfat fiilse, doğru şıkta da bir zarf fiil ile bir sıfat fiil birlikte olmalı.',
          h: '<div class="an-ex"><span class="an-l">del<span class="an-ek">ip</span> geçse → zarf-fiil · kök sal<span class="an-ek">an</span> düş → sıfat-fiil</span><span class="an-l">Aranan şık: <b>zarf-fiil + sıfat-fiil</b> birlikte</span></div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>“Kuşlar <span class="an-w">uçuşarak</span> <span class="an-w">yeşeren</span> dallara kondu.”</p><p>Bu cümledeki fiilimsi türleri aşağıdakilerin hangisinde <b>bir arada</b> kullanılmıştır?</p>',
        c: ['Okula gelince sınıfımızı süsleyen panolara baktık.', 'Kardeşim ağlaya ağlaya odasına koşup kapıyı kapattı.', 'Bahçede oynamak için çıkan çocuklar yağmurda ıslandı.', 'Annemin yaptığı börekleri yemeyi çok severim.'], a: 'A',
        hint: 'Önce verilen iki fiilimsinin türünü bul: biri nasıl sorusuna cevap veriyor, öteki ismi niteliyor. “-mak için”e aldanma.',
        hintV: 'Önce verilen iki fiilimsinin türünü bul: biri nasıl sorusuna cevap veriyor, öteki ismi niteliyor. Mak için kalıbına aldanma.',
        why: 'Uçuşarak zarf-fiil, yeşeren sıfat-fiil. A’da gelince zarf-fiil, süsleyen sıfat-fiil. B’de yalnız zarf-fiil var; C’de oynamak isim-fiil, çıkan sıfat-fiil; D’de yaptığı sıfat-fiil, yemeyi isim-fiil.',
        whyV: 'Uçuşarak zarf fiil, yeşeren sıfat fiil. A’da gelince zarf fiil, süsleyen sıfat fiil. B’de yalnız zarf fiil var. C’de oynamak isim fiil, çıkan sıfat fiil. D’de yaptığı sıfat fiil, yemeyi isim fiil.' },
      steps: [{ s: 'Şimdi bu yolu sen uygula. Her şıkta iki türü birden ara.', v: 'Şimdi bu yolu sen uygula. Her şıkta iki türü birden ara.' }] },

    { t: 'Çözüm yolu',
      base: '<div class="an-ex"><span class="an-l rv x1"><b>1. Kök fiil mi?</b> İsimse ele: çocukken, meyvesiz.</span>' +
        '<span class="an-l rv x2"><b>2. Kip-kişi eki var mı?</b> Varsa çekimli fiil: seçerler, gelecek (yarın).</span>' +
        '<span class="an-l rv x3"><b>3. Kalıcı isim mi?</b> Dolma, dondurma, dolmuş ele.</span>' +
        '<span class="an-l rv x4"><b>4. Görevi ne?</b> İsim gibi → isim-fiil · ismi niteliyor → sıfat-fiil · nasıl, ne zaman → zarf-fiil</span></div>',
      steps: [
        { s: 'Bir sözcük fiilimsi mi diye karar verirken dört adımı sırayla uygula. Birincisi: Kökü fiil mi?', on: '.x1' },
        { s: 'İkincisi: Kip ve kişi eki almış mı? Almışsa çekimli fiildir, fiilimsi değil.', on: '.x2' },
        { s: 'Üçüncüsü: Bir nesnenin adı olmuş mu? Olmuşsa kalıcı isimdir.', on: '.x3' },
        { s: 'Dördüncüsü: Cümledeki görevine bak. İsim gibiyse isim-fiil, ismi niteliyorsa sıfat-fiil, nasıl ya da ne zaman bildiriyorsa zarf-fiil.', v: 'Dördüncüsü: Cümledeki görevine bak. İsim gibiyse isim fiil, ismi niteliyorsa sıfat fiil, nasıl ya da ne zaman bildiriyorsa zarf fiil.', on: '.x4' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdaki cümlelerin hangisinde <b>zarf-fiil kullanılmamıştır</b>?</p>',
        c: ['Çocukken bu sokakta saatlerce top oynardık.', 'Kapıyı açınca içeriye serin bir rüzgâr doldu.', 'Ödevini bitirmeden televizyonun başına geçti.', 'Kardeşim ağlaya ağlaya odasına koştu.'], a: 'A',
        hint: '-ken ekinin geldiği sözcüğün kökü fiil mi, isim mi?',
        why: '“Çocukken” isimden (çocuk) türemiştir; zarf-fiil değildir. “saatlerce” de isimden türemiş bir zarftır. B’de açınca, C’de bitirmeden, D’de ağlaya ağlaya zarf-fiildir.',
        whyV: 'Çocukken, çocuk isminden türemiştir; zarf fiil değildir. Saatlerce de isimden türemiş bir zarftır. B’de açınca, C’de bitirmeden, D’de ağlaya ağlaya zarf fiildir.' },
      steps: [{ s: 'Son soru. Tuzaklara dikkat!' }] }
  ]
};
