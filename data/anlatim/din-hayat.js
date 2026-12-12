/* Adım Adım Anlatım · Din Kültürü · Din ve Hayat (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['din-hayat'] = {
  title: 'Din ve Hayat',
  desc: 'Dinin bireye, topluma, kültür ve sanata etkisi; dinin korumayı amaçladığı beş temel değer, ayet-değer eşleştirmesi, bid’at ve hurafe; Hz. Yusuf ve Asr suresi.',
  ozet: [
    'Din: akıl sahibi insanları özgür iradeleriyle iyiye ve doğruya yönelten, dünya ve ahiret mutluluğunu amaçlayan ilahi kurallar bütünüdür. Din duygusu fıtridir.',
    'Bireye: hayatın anlamı, sabır, ümit, iç huzur (“Kalpler ancak Allah’ı anmakla huzur bulur.” Ra’d, 28). Topluma: adalet, yardımlaşma, kardeşlik, güven.',
    'Kültür ve sanata: cami, külliye, şifahane; hat, tezhip, ebru, minyatür; mevlid, naat, ilahi. Camiler çok işlevlidir. Çevreye: doğa Allah’ın emanetidir.',
    'Beş temel değer: can, akıl, mal, nesil ve din. Can: Mâide 32, Bakara 195 · Akıl: içki ve uyuşturucu yasağı (Mâide 90) · Mal: helal kazanç, israf yasağı (Necm 39, A’râf 31) · Nesil: aile (Rûm 21) · Din: inanç özgürlüğü (Bakara 256), bid’at ve hurafeden korumak.',
    'Beş değerin ortak amacı insanın huzur ve güven içinde yaşamasıdır; biri yitirilirse kargaşa çıkar.',
    'Bid’at: sonradan dine ibadet diye eklenen uygulama. Hurafe: akla ve dine aykırı batıl inanç (türbeye bez bağlamak, kurşun döktürmek, fal). Temel nedeni bilgi eksikliğidir.',
    'Hz. Yusuf: kuyuya atıldı, iffetini korudu, zindanda sabretti, rüyayı yorumlayıp kıtlığa karşı tedbir aldı, kardeşlerini affetti (Yusuf, 92). Yusuf suresi “kıssaların en güzeli”dir.',
    'Asr suresi (Mekki, 3 ayet): insan ziyandadır; ancak iman eden, salih amel işleyen, hakkı ve sabrı tavsiye edenler hariç.',
    'Sorular çoğunlukla bir metin ya da ayet verip “asıl anlatılan / hangisine ulaşılamaz” diye sorar; metinde geçmeyen doğru bilgi çeldiricidir.'
  ],
  scenes: [
    { t: 'Din nedir?',
      base: '<svg class="an-svg" viewBox="0 0 340 222" role="img" aria-label="Dinin tanımı akış şeması">' +
      '<rect x="80" y="2" width="180" height="40" rx="9" class="boxa rv g0"/>' +
      '<text x="170" y="20" font-size="14" text-anchor="middle" font-weight="700" class="rv g0">Din</text>' +
      '<text x="170" y="35" font-size="11" text-anchor="middle" class="mut rv g1">ilahi kurallar bütünü</text>' +
      '<path class="st dr g1" d="M120 42 L85 58"/><path class="st dr g1" d="M220 42 L255 58"/>' +
      '<rect x="20" y="58" width="130" height="30" rx="8" class="box rv g1"/>' +
      '<text x="85" y="78" font-size="12" text-anchor="middle" class="rv g1">akıl sahibi insan</text>' +
      '<rect x="190" y="58" width="130" height="30" rx="8" class="box rv g1"/>' +
      '<text x="255" y="78" font-size="12" text-anchor="middle" class="rv g1">özgür irade</text>' +
      '<path class="st dr g1" d="M85 88 L140 108"/><path class="st dr g1" d="M255 88 L200 108"/>' +
      '<rect x="70" y="108" width="200" height="32" rx="8" class="box rv g1"/>' +
      '<text x="170" y="129" font-size="13" text-anchor="middle" class="rv g1">iyiye · doğruya · güzele</text>' +
      '<path class="st dr g2" d="M170 140 L170 158"/><polygon points="164,156 176,156 170,164" class="acc rv g2"/>' +
      '<rect x="50" y="164" width="240" height="32" rx="9" class="boxa rv g2"/>' +
      '<text x="170" y="185" font-size="13" text-anchor="middle" font-weight="700" class="rv g2">dünya ve ahiret mutluluğu</text>' +
      '<text x="170" y="214" font-size="12" text-anchor="middle" font-weight="700" class="acc rv g3">din duygusu fıtri → her toplumda bir inanç var</text>' +
      '</svg>',
      steps: [
        { s: 'Merhaba! Bu derste dinin hayatımıza nasıl dokunduğunu konuşacağız. Önce tanımla başlayalım.', on: '.g0' },
        { s: 'Din, akıl sahibi insanları kendi özgür iradeleriyle iyiye, doğruya ve güzele yönelten ilahi kurallar bütünüdür.', on: '.g1', w: 600 },
        { s: 'Amacı insanın hem dünya hem ahiret mutluluğudur.', on: '.g2' },
        { s: 'Din duygusu insanın doğuştan getirdiği, yani fıtri bir duygudur. Bu yüzden tarih boyunca her toplumda bir inanç olmuştur.', on: '.g3' }
      ] },

    { t: 'Dinin bireye ve topluma etkisi',
      base: '<div class="an-grid"><div class="rv b1"><b>Bireysel hayat</b>hayata anlam, sabır, ümit, iç huzur, sorumluluk</div><div class="rv b2"><b>Toplumsal hayat</b>adalet, yardımlaşma, kardeşlik, güven</div><div class="rv b3"><b>Kültür ve sanat</b>cami, hat, ebru, mevlid, ilahi; çevre bilinci</div></div>',
      steps: [
        { s: 'Din insanın “Nereden geldim, neden yaşıyorum, nereye gidiyorum?” sorularına cevap verir ve hayata anlam katar.', v: 'Din, insanın nereden geldim, neden yaşıyorum, nereye gidiyorum sorularına cevap verir ve hayata anlam katar.', on: '.b1' },
        { s: 'Zor günlerde sabır, ümit ve iç huzur verir. Ra’d suresinde, kalplerin ancak Allah’ı anmakla huzur bulduğu söylenir.',
          h: '<div class="an-rule">“Kalpler ancak Allah’ı anmakla huzur bulur.” <small>Ra’d, 28</small></div>' },
        { s: 'Toplumda ise adaleti, yardımlaşmayı ve kardeşliği güçlendirir. Zekât, iftar sofraları, bayramlaşma, hasta ziyareti bunun örnekleridir.', on: '.b2' },
        { s: 'Din kültürü ve sanatı da şekillendirir: camiler, külliyeler, hat ve ebru sanatı, mevlid ve ilahiler.', on: '.b3' },
        { s: 'Doğayı Allah’ın emaneti gördüğü için çevre bilinci de kazandırır.', mk: '.b3' }
      ] },

    { t: 'Dinin kültür, sanat ve çevreye izi',
      base: '<svg class="an-svg" viewBox="0 0 340 230" role="img" aria-label="Dinin kültür, sanat ve çevreye etkisi kavram haritası">' +
      '<path class="st dr k1" d="M140 100 L110 68"/><path class="st dr k2" d="M200 100 L230 68"/>' +
      '<path class="st dr k3" d="M140 130 L110 162"/><path class="st dr k4" d="M200 130 L230 162"/>' +
      '<ellipse cx="170" cy="115" rx="40" ry="24" class="boxa rv k0"/>' +
      '<text x="170" y="120" font-size="15" text-anchor="middle" font-weight="700" class="rv k0">Din</text>' +
      '<rect x="4" y="6" width="136" height="62" rx="9" class="box rv k1"/>' +
      '<text x="72" y="26" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k1">Mimari</text>' +
      '<text x="72" y="44" font-size="12" text-anchor="middle" class="rv k1">cami, külliye</text>' +
      '<text x="72" y="60" font-size="12" text-anchor="middle" class="rv k1">şifahane</text>' +
      '<rect x="200" y="6" width="136" height="62" rx="9" class="box rv k2"/>' +
      '<text x="268" y="26" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k2">Sanat</text>' +
      '<text x="268" y="44" font-size="12" text-anchor="middle" class="rv k2">hat, tezhip</text>' +
      '<text x="268" y="60" font-size="12" text-anchor="middle" class="rv k2">ebru, minyatür</text>' +
      '<rect x="4" y="162" width="136" height="62" rx="9" class="box rv k3"/>' +
      '<text x="72" y="182" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k3">Edebiyat, musiki</text>' +
      '<text x="72" y="200" font-size="12" text-anchor="middle" class="rv k3">mevlid, naat</text>' +
      '<text x="72" y="216" font-size="12" text-anchor="middle" class="rv k3">ilahi</text>' +
      '<rect x="200" y="162" width="136" height="62" rx="9" class="box rv k4"/>' +
      '<text x="268" y="182" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k4">Çevre</text>' +
      '<text x="268" y="200" font-size="12" text-anchor="middle" class="rv k4">doğa, Allah’ın</text>' +
      '<text x="268" y="216" font-size="12" text-anchor="middle" class="rv k4">emanetidir</text>' +
      '</svg>',
      steps: [
        { s: 'Dinin kültüre ve sanata etkisini bir kavram haritasıyla açalım. Ortada din var, dallarını tek tek çizeceğiz.', on: '.k0' },
        { s: 'Mimaride camiler, külliyeler, şifahaneler yükseldi. Külliye; cami, medrese, aşevi gibi yapıların bir arada olduğu yapı topluluğudur.', on: '.k1' },
        { s: 'Süsleme sanatlarında hat yani güzel yazı, tezhip yani altınla süsleme, ebru ve minyatür gelişti.', on: '.k2' },
        { s: 'Edebiyat ve musikide mevlid, naat ve ilahiler yazıldı. Naat, Peygamberimizi öven şiirdir.', on: '.k3' },
        { s: 'Din, doğayı ve bütün canlıları Allah’ın emaneti olarak gördüğü için çevreyi koruma bilinci de kazandırır.', on: '.k4' },
        { s: 'Çıkmış sorularda iki örnek geldi: halı ve kilimlerdeki kubbe, mihrap motifleri ve aşevi, kütüphanesi, kursları olan camiler.',
          h: '<div class="an-tip">Halı ve kilimde kubbe, mihrap motifi → din <b>kültürü ve sanatı</b> etkiler · Kütüphanesi, aşevi, kursu olan cami → camiler yalnız ibadet yeri değil, <b>çok işlevli</b> merkezlerdir.</div>' }
      ] },

    { t: 'Dinin etkisi nerede?',
      steps: [{ s: 'Her örneği dinin etkilediği alanın kutusuna yerleştir: kişinin iç dünyası mı, toplum mu, kültür ve sanat mı?' }],
      ia: { tip: 'grup', q: '<p>Her örneği <b>etkilendiği alana</b> yerleştir.</p>', gruplar: ['Bireysel hayat', 'Toplumsal hayat', 'Kültür ve sanat'],
        ogeler: [{ m: 'İç huzur', g: 0 }, { m: 'Bayramlaşma', g: 1 }, { m: 'Ebru sanatı', g: 2 }, { m: 'Hayata anlam katmak', g: 0 },
          { m: 'Hasta ziyareti', g: 1 }, { m: 'Külliyeler', g: 2 }, { m: 'Zorlukta sabır, ümit', g: 0 }, { m: 'İftar sofraları', g: 1 }],
        hint: 'Kişinin kendi içinde hissettikleri bireysel; insanlar arasındaki ilişkiler toplumsal; eserler ve sanat dalları kültürdür.',
        why: 'Huzur, anlam, sabır ve ümit bireysel; bayramlaşma, hasta ziyareti ve iftar sofraları toplumsal; ebru ve külliyeler kültür ve sanat alanındadır.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Ramazan ayında mahallemizdeki aileler sırayla birbirini iftara davet eder, yalnız yaşayan yaşlılar da bu sofralarda unutulmaz. Bayram sabahları ise küçük büyük herkes birbirinin elini öper, küs olanlar barışır.</p><p>Bu metinde asıl olarak aşağıdakilerden hangisi <b>anlatılmaktadır</b>?</p>',
        c: ['Dinin toplumsal dayanışmayı ve kardeşliği güçlendirdiği', 'Dinin mimariyi ve sanatı etkilediği', 'Dinî duygunun doğuştan geldiği', 'İbadetlerin yalnızca bireysel olduğu'], a: 'A',
        hint: 'Metinde anlatılanlar kişinin iç dünyasıyla mı, yoksa insanlar arasındaki ilişkiyle mi ilgili?',
        why: 'İftar sofraları, yaşlıların gözetilmesi, bayramlaşma ve barışma toplumsal dayanışmayı ve kardeşliği gösterir. Sanat ya da fıtrat metinde geçmez.' },
      steps: [{ s: 'Sıra sende. “Asıl anlatılan” sorularında metnin tamamını kapsayan şıkkı seç.', v: 'Sıra sende. Asıl anlatılan sorularında metnin tamamını kapsayan şıkkı seç.' }] },

    { t: 'Dinin koruduğu beş temel değer',
      base: '<div class="an-grid" style="grid-template-columns:1fr 1fr"><div class="rv d1"><b>Can</b>yaşama hakkı kutsal; cinayet, intihar haram</div><div class="rv d2"><b>Akıl</b>sorumluluğun şartı; içki, uyuşturucu yasak</div><div class="rv d3"><b>Mal</b>helal kazanç; hırsızlık, rüşvet, israf yasak</div><div class="rv d4"><b>Nesil</b>aile, nikâh, çocukların iyi yetiştirilmesi</div><div class="rv d5"><b>Din</b>inanç özgürlüğü; bid’at ve hurafeden korumak</div></div>',
      steps: [
        { s: 'İslam’ın bütün emir ve yasaklarının amacı beş temel değeri korumaktır. Buna zarûrât-ı dîniyye denir.', v: 'İslam’ın bütün emir ve yasaklarının amacı beş temel değeri korumaktır. Buna zarûrâtı dîniyye denir.',
          h: '<div class="an-rule"><b>Zarûrât-ı dîniyye</b> (zarûrât-ı hamse) = dinin korumayı amaçladığı beş temel değer</div>' },
        { s: 'Birincisi can. Yaşama hakkı kutsaldır; insanın kendine ya da başkasına zarar vermesi yasaktır.', on: '.d1' },
        { s: 'İkincisi akıl. Akıl sorumluluğun şartıdır; bu yüzden içki ve uyuşturucu gibi aklı bozan her şey yasaktır.', on: '.d2' },
        { s: 'Üçüncüsü mal. Helal yoldan kazanmak esastır; hırsızlık, rüşvet, kumar ve israf yasaktır.', on: '.d3' },
        { s: 'Dördüncüsü nesil, yani aile ve çocuklar. Beşincisi de dinin kendisi: inancı doğru kaynaktan öğrenmek ve hurafelerden korumak.', on: '.d4,.d5' }
      ] },

    { t: 'Beş değer neden korunur?',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Beş temel değer korunursa huzur ve güven, yitirilirse kargaşa">' +
      '<path class="st dr z2" d="M35 40 L170 92"/><path class="st dr z2" d="M100 40 L170 92"/><path class="st dr z2" d="M165 40 L170 92"/>' +
      '<path class="st dr z2" d="M230 40 L170 92"/><path class="st dr z2" d="M295 40 L170 92"/>' +
      '<rect x="5" y="6" width="60" height="34" rx="8" class="box rv z1"/><text x="35" y="28" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">Can</text>' +
      '<rect x="70" y="6" width="60" height="34" rx="8" class="box rv z1"/><text x="100" y="28" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">Akıl</text>' +
      '<rect x="135" y="6" width="60" height="34" rx="8" class="box rv z1"/><text x="165" y="28" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">Mal</text>' +
      '<rect x="200" y="6" width="60" height="34" rx="8" class="box rv z1"/><text x="230" y="28" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">Nesil</text>' +
      '<rect x="265" y="6" width="60" height="34" rx="8" class="box rv z1"/><text x="295" y="28" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">Din</text>' +
      '<polygon points="164,88 176,88 170,96" class="acc rv z2"/>' +
      '<rect x="60" y="96" width="220" height="36" rx="9" class="boxa rv z2"/>' +
      '<text x="170" y="119" font-size="14" text-anchor="middle" font-weight="700" class="rv z2">huzur ve güven</text>' +
      '<path class="st2 dr z3" d="M170 132 L170 150"/>' +
      '<rect x="60" y="152" width="220" height="38" rx="9" class="box rv z3"/>' +
      '<text x="170" y="168" font-size="11" text-anchor="middle" class="mut rv z3">biri bile yitirilirse</text>' +
      '<text x="170" y="184" font-size="13" text-anchor="middle" class="rv z3">kargaşa ve huzursuzluk</text>' +
      '</svg>',
      steps: [
        { s: 'Peki bu beş değer neden bu kadar önemli? Önce beşini yan yana koyalım.', on: '.z1' },
        { s: 'Bu değerler korunduğunda insan hem dünyada hem ahirette huzur ve güven içinde yaşar. Beşinin ortak amacı budur.', on: '.z2', w: 600 },
        { s: 'Biri bile yitirilirse hayatın düzeni bozulur; huzursuzluk ve kargaşa çıkar.', on: '.z3' },
        { s: 'Çıkmış bir soruda bu beş ilkenin genel amacı soruldu. Cevap tek bir değer değil, hepsini kapsayan huzur ve güvendi.',
          h: '<div class="an-trap">Genel amaç sorulursa “yaşam hakkı” ya da “helal kazanç” gibi <b>tek değeri</b> anlatan şık dardır. Beşini birden kapsayan: <b>huzur ve güven</b>.</div>' }
      ] },

    { t: 'Yasak ve koruduğu değer',
      steps: [{ s: 'Her yasak ya da emir bir değeri korur. Hangisi hangi değeri koruyor, eşleştir.' }],
      ia: { tip: 'eslestir', q: '<p>Her yasağı ya da emri <b>koruduğu değerle</b> eşleştir.</p>', solBaslik: 'Yasak / emir', sagBaslik: 'Korunan değer',
        sol: ['İçki ve uyuşturucu yasağı', 'Rüşvet ve kumar yasağı', 'Kendine zarar verme yasağı', 'Hurafelerden uzak durmak', 'Nikâh ve aileye önem'],
        sag: ['Akıl', 'Mal', 'Can', 'Din', 'Nesil'],
        hint: 'Neyi bozuyor ya da neye zarar veriyor, ona bak. Aklı bozan, malı haksızca el değiştiren, canı tehlikeye atan…',
        why: 'İçki aklı, rüşvet ve kumar malı, kendine zarar verme yasağı canı korur. Hurafelerden uzak durmak dini, nikâh ve aileye verilen önem nesli korur.' } },
    { t: 'Ayet ile değeri eşleştirmek',
      steps: [
        { s: 'Bu konunun en sık soru tipi: ayet verilir, hangi değerin korunduğu sorulur. Örneklere bakalım.',
          h: '<table class="an-tbl"><tr><th>Ayet (özetle)</th><th>Değer</th></tr><tr class="rv a1"><td>“Kim bir cana kıyarsa bütün insanları öldürmüş gibidir.” Mâide, 32</td><td><b>Can</b></td></tr><tr class="rv a1"><td>“Kendi ellerinizle kendinizi tehlikeye atmayın.” Bakara, 195</td><td><b>Can</b></td></tr><tr class="rv a2"><td>“Şarap, kumar… şeytan işi birer pisliktir; bunlardan uzak durun.” Mâide, 90</td><td><b>Akıl</b></td></tr><tr class="rv a3"><td>“Yiyin, için fakat israf etmeyin.” A’râf, 31</td><td><b>Mal</b></td></tr><tr class="rv a3"><td>“Mallarınızı aranızda haksız yollarla yemeyin.” Bakara, 188</td><td><b>Mal</b></td></tr><tr class="rv a4"><td>“İnsan için ancak çalıştığının karşılığı vardır.” Necm, 39</td><td><b>Mal</b></td></tr><tr class="rv a5"><td>“…aranızda sevgi ve merhamet var etmesi de O’nun ayetlerindendir.” Rûm, 21</td><td><b>Nesil</b></td></tr><tr class="rv a5"><td>“Dinde zorlama yoktur.” Bakara, 256</td><td><b>Din</b></td></tr></table>' },
        { s: 'Mâide 32 ve Bakara 195 canın korunmasıyla ilgili.', v: 'Mâide otuz iki ve Bakara yüz doksan beş, canın korunmasıyla ilgili.', on: '.a1' },
        { s: 'Mâide 90’daki içki yasağı aklın korunmasıyla ilgili.', v: 'Mâide doksandaki içki yasağı, aklın korunmasıyla ilgili.', on: '.a2' },
        { s: 'İsraf yasağı ve haksız kazanç yasağı ise malın korunmasıyla ilgili. İsrafı unutma, sık sorulur!', on: '.a3' },
        { s: 'Necm 39 da malla ilgili: insan için ancak çalıştığının karşılığı vardır. Yani emek ve helal kazanç.', v: 'Necm otuz dokuz da malla ilgili: insan için ancak çalıştığının karşılığı vardır. Yani emek ve helal kazanç.', on: '.a4' },
        { s: 'Rûm 21, eşler arasındaki sevgi ve merhameti anlatır: nesil. Bakara 256, dinde zorlama olmadığını söyler: din ve inanç özgürlüğü.', v: 'Rûm yirmi bir, eşler arasındaki sevgi ve merhameti anlatır: nesil. Bakara iki yüz elli altı, dinde zorlama olmadığını söyler: din ve inanç özgürlüğü.', on: '.a5' }
      ] },

    { t: 'Hangi ayet beş değerle ilgili değil?',
      steps: [{ s: 'Çıkmış bir sorunun kalıbı bu: beş değerle ilgisi olmayan ayetleri bul ve ele.' }],
      ia: { tip: 'eleme', q: '<p>Dinin koruduğu <b>beş değerden biriyle ilgili olmayan</b> ayetleri ele.</p>',
        ogeler: ['Dinde zorlama yoktur. (Bakara, 256)', 'Güneş ve Ay bir hesaba göre hareket eder. (Rahmân, 5)', 'İnsan için ancak çalıştığının karşılığı vardır. (Necm, 39)',
          'Kendinizi tehlikeye atmayın. (Bakara, 195)', 'Her canlıyı sudan yarattık. (Enbiyâ, 30)', 'Şarap ve kumardan uzak durun. (Mâide, 90)', 'Aranızda sevgi ve merhamet var etti. (Rûm, 21)'],
        ele: [1, 4],
        hint: 'Her ayette can, akıl, mal, nesil ya da dinden birini koruyan bir emir, yasak ya da güvence var mı? Evrendeki düzeni anlatan ayetler başka bir konudur.',
        why: 'Güneş ile Ay’ın hesabı ve canlıların sudan yaratılması evrendeki yasaları anlatır; beş değerle ilgisi yoktur. Diğerleri sırasıyla din, mal, can, akıl ve nesli korur.' } },
    { t: 'Ara soru', cp: {
        q: '<p>“…Yiyin, için fakat israf etmeyin. Çünkü Allah israf edenleri sevmez.” (A’râf suresi, 31. ayet)</p><p>Bu ayette dinin korumayı amaçladığı temel değerlerden hangisine <b>öncelikle</b> vurgu yapılmaktadır?</p>',
        c: ['Canın korunması', 'Aklın korunması', 'Malın korunması', 'Neslin korunması'], a: 'C',
        hint: 'İsraf neyi boşa harcamaktır?',
        why: 'İsraf, malı ve nimeti gereksiz yere harcamaktır. İsrafın yasaklanması malın korunmasıyla ilgilidir.' },
      steps: [{ s: 'Bir ayet, bir değer. Eşleştir bakalım.' }] },

    { t: 'Bid’at mı, hurafe mi?',
      steps: [
        { s: 'Dinin korunması deyince iki kavramı iyi ayırmalısın: bid’at ve hurafe.',
          h: '<div class="an-grid" style="grid-template-columns:1fr 1fr"><div class="ba1"><b>Bid’at</b>dinin aslında olmadığı hâlde sonradan ibadet diye dine eklenen uygulama</div><div class="ba2"><b>Hurafe</b>akla ve dine aykırı batıl inanç: türbeye bez bağlamak, kurşun döktürmek, fal</div></div>' },
        { s: 'Bid’at, dinde olmadığı hâlde sonradan ibadet diye dine eklenen uygulamadır.', mk: '.ba1' },
        { s: 'Hurafe ise akla ve dine aykırı batıl inançtır: türbelere bez bağlamak, mum dikmek, kurşun döktürmek, fala inanmak.', mk: '.ba2' },
        { s: 'Bunlarla mücadele etmek ve dini Kur’an ile sünnetten doğru öğrenmek dinin korunması kapsamındadır.',
          h: '<div class="an-trap">Türbe ziyareti ve dua → kendi başına hurafe değildir. Türbeden medet ummak, bez bağlamak, mum yakmak → <b>hurafe</b>.</div>' }
      ] },

    { t: 'Hurafe nasıl ortaya çıkar?',
      base: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="Hurafenin nedenleri, sonucu ve çözümü akış şeması">' +
      '<rect x="4" y="8" width="156" height="36" rx="8" class="box rv h1"/>' +
      '<text x="82" y="31" font-size="13" text-anchor="middle" font-weight="700" class="rv h1">bilgi eksikliği</text>' +
      '<rect x="4" y="54" width="156" height="48" rx="8" class="box rv h1"/>' +
      '<text x="82" y="74" font-size="12" text-anchor="middle" class="rv h1">sorunlara hayalî</text>' +
      '<text x="82" y="90" font-size="12" text-anchor="middle" class="rv h1">çözüm aramak</text>' +
      '<path class="st dr h2" d="M160 26 L182 53 L160 80"/><path class="st dr h2" d="M182 53 L198 53"/>' +
      '<polygon points="196,47 204,53 196,59" class="acc rv h2"/>' +
      '<rect x="204" y="24" width="132" height="56" rx="9" class="boxa rv h2"/>' +
      '<text x="270" y="48" font-size="15" text-anchor="middle" font-weight="700" class="rv h2">Hurafe</text>' +
      '<text x="270" y="66" font-size="11" text-anchor="middle" class="mut rv h2">batıl inanç</text>' +
      '<text x="82" y="124" font-size="11" text-anchor="middle" class="mut rv h2">hemen her toplumda</text>' +
      '<text x="82" y="138" font-size="11" text-anchor="middle" class="mut rv h2">görülebilir</text>' +
      '<path class="st dr h3" d="M270 80 L270 102"/><polygon points="264,100 276,100 270,108" class="acc rv h3"/>' +
      '<rect x="204" y="108" width="132" height="44" rx="8" class="box rv h3"/>' +
      '<text x="270" y="126" font-size="12" text-anchor="middle" class="rv h3">dinin yanlış</text>' +
      '<text x="270" y="142" font-size="12" text-anchor="middle" class="rv h3">anlaşılması</text>' +
      '<rect x="4" y="166" width="332" height="42" rx="9" class="boxa rv h4"/>' +
      '<text x="170" y="184" font-size="13" text-anchor="middle" font-weight="700" class="acc rv h4">Çözüm</text>' +
      '<text x="170" y="200" font-size="11" text-anchor="middle" class="rv h4">Kur’an ve sünnetten doğru bilgi · araştırmak, sorgulamak</text>' +
      '</svg>',
      steps: [
        { s: 'Hurafeler nereden çıkar? Temel neden bilgi eksikliğidir. Sorunlara akla uygun çözüm yerine hayalî yollar aramak da zemin hazırlar.', on: '.h1' },
        { s: 'Bu ikisi birleşince batıl inançlar, yani hurafeler doğar. Hurafeler tek bir millete özgü değildir; hemen her toplumda görülebilir.', on: '.h2', w: 500 },
        { s: 'Hurafeler dinin yanlış anlaşılmasına yol açar. İşte bu yüzden dini hurafelerden korumak gerekir.', on: '.h3' },
        { s: 'Çözüm ne? Dini Kur’an ve sünnetten doğru öğrenmek, araştırmak ve sorgulamak.', on: '.h4' }
      ] },

    { t: 'Bid’at, hurafe, ziyaret',
      steps: [{ s: 'Bid’at ve hurafe sık karıştırılır. Dört ifadeye bak ve her biri için karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: 'Türbe ziyareti ve orada dua etmek kendi başına hurafedir.', d: false, a: 'Ziyaret ve dua hurafe değildir; medet ummak hurafedir.' },
          { m: 'Kurşun döktürmek ve fala inanmak hurafedir.', d: true, a: 'Akla ve dine aykırı batıl inançlardır.' },
          { m: 'Hurafe, sonradan ibadet diye dine eklenen uygulamadır.', d: false, a: 'Bu bid’attır; hurafe batıl inançtır.' },
          { m: 'Hurafelerin temel nedeni bilgi eksikliğidir.', d: true, a: 'Doğru bilgi ve araştırma hurafeyi önler.' }],
        hint: 'Bid’at “ibadet diye eklenen”, hurafe “batıl inanç”. Ziyaret ile medet ummak arasındaki farkı düşün.',
        why: 'Ziyaret ve dua hurafe değildir, ama bez bağlamak, kurşun döktürmek, fala inanmak hurafedir. Sonradan ibadet diye eklenen uygulamanın adı bid’attır. Hurafeyi besleyen bilgi eksikliğidir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Bir türbenin girişine şu levha asılmıştır: “Türbelere mum yakmak, bez bağlamak, taşlara para yapıştırmak ve ölülerden medet ummak dinimizde yoktur.”</p><p>Bu uyarı ile aşağıdakilerden hangisinin <b>amaçlandığı</b> söylenebilir?</p>',
        c: ['Malın israftan korunması', 'Dinin hurafelerden korunması', 'Canın tehlikelerden korunması', 'Neslin korunması'], a: 'B',
        hint: 'Levhada sayılan davranışlar dinde var mı? Bunlara ne ad verilir?',
        why: 'Levhadaki davranışlar akla ve dine aykırı batıl inançlardır, yani hurafedir. Uyarı dini hurafelerden korumayı amaçlar.' },
      steps: [{ s: 'Bu soru tipi çıkmışlarda bir levha görseliyle geldi. Hadi bakalım.' }] },

    { t: 'Bir peygamber tanıyorum: Hz. Yusuf',
      base: '<svg class="an-svg" viewBox="0 0 340 238" role="img" aria-label="Hazreti Yusuf’un hayatı akış şeması">' +
      '<path class="st dr y1" d="M40 12 L40 210"/>' +
      '<circle cx="40" cy="22" r="6" class="box rv y1"/>' +
      '<text x="28" y="27" font-size="13" text-anchor="end" font-weight="700" class="mut rv y1">1</text>' +
      '<text x="54" y="21" font-size="13" class="rv y1">Rüya: 11 yıldız, Güneş ve Ay</text>' +
      '<text x="54" y="36" font-size="11" class="mut rv y1">babası Hz. Yakup</text>' +
      '<circle cx="40" cy="56" r="6" class="box rv y2"/>' +
      '<text x="28" y="61" font-size="13" text-anchor="end" font-weight="700" class="mut rv y2">2</text>' +
      '<text x="54" y="55" font-size="13" class="rv y2">Kıskanç kardeşler kuyuya attı</text>' +
      '<text x="54" y="70" font-size="11" class="mut rv y2">“Onu kurt yedi” dediler</text>' +
      '<circle cx="40" cy="90" r="6" class="box rv y3"/>' +
      '<text x="28" y="95" font-size="13" text-anchor="end" font-weight="700" class="mut rv y3">3</text>' +
      '<text x="54" y="89" font-size="13" class="rv y3">Mısır’da azizin sarayı</text>' +
      '<text x="54" y="104" font-size="11" class="mut rv y3">iffetini korudu, iftiraya uğradı</text>' +
      '<circle cx="40" cy="124" r="6" class="box rv y4"/>' +
      '<text x="28" y="129" font-size="13" text-anchor="end" font-weight="700" class="mut rv y4">4</text>' +
      '<text x="54" y="123" font-size="13" class="rv y4">Zindan yılları</text>' +
      '<text x="54" y="138" font-size="11" class="mut rv y4">sabır ve tevekkül</text>' +
      '<circle cx="40" cy="158" r="6" class="boxa rv y5"/>' +
      '<text x="28" y="163" font-size="13" text-anchor="end" font-weight="700" class="acc rv y5">5</text>' +
      '<text x="54" y="157" font-size="13" class="rv y5">Hükümdarın rüyasını yorumladı</text>' +
      '<text x="54" y="172" font-size="11" class="mut rv y5">7 bolluk, 7 kıtlık yılı</text>' +
      '<circle cx="40" cy="192" r="6" class="box rv y6"/>' +
      '<text x="28" y="197" font-size="13" text-anchor="end" font-weight="700" class="mut rv y6">6</text>' +
      '<text x="54" y="191" font-size="13" class="rv y6">Hazinenin başında</text>' +
      '<text x="54" y="206" font-size="11" class="mut rv y6">kıtlıkta kardeşlerini affetti</text>' +
      '<text x="170" y="232" font-size="13" text-anchor="middle" font-weight="700" class="acc rv y0">Yusuf suresi · “kıssaların en güzeli”</text>' +
      '</svg>',
      steps: [
        { s: 'Bu ünitenin peygamberi Hazreti Yusuf. Kur’an onun hikâyesine “kıssaların en güzeli” der.', v: 'Bu ünitenin peygamberi Hazreti Yusuf. Kur’an onun hikâyesine kıssaların en güzeli der.', on: '.y0' },
        { s: 'Babası Hazreti Yakup’tur. Çocukken rüyasında on bir yıldızın, Güneş’in ve Ay’ın kendisine secde ettiğini gördü.', on: '.y1' },
        { s: 'Kıskanç kardeşleri onu kuyuya attı, babalarına da “Onu kurt yedi” dediler.', v: 'Kıskanç kardeşleri onu kuyuya attı, babalarına da onu kurt yedi dediler.', on: '.y2' },
        { s: 'Mısır’da vezirin sarayına satıldı. Vezirin eşinin günaha çağrısını reddedip iffetini korudu, ama iftiraya uğradı ve zindana atıldı.', on: '.y3' },
        { s: 'Zindanda sabrını ve tevekkülünü kaybetmedi.', on: '.y4' },
        { s: 'Hükümdarın rüyasını yedi bolluk ve yedi kıtlık yılı diye yorumladı. Hazinenin başına geçip bolluk yıllarında tahıl biriktirdi; halkı kıtlıktan kurtardı.', on: '.y5' },
        { s: 'Erzak almaya gelen kardeşlerini tanıdı ve onları affetti: “Bugün size kınama yok, Allah sizi bağışlasın.”', v: 'Erzak almaya gelen kardeşlerini tanıdı ve onları affetti: Bugün size kınama yok, Allah sizi bağışlasın.', on: '.y6' }
      ] },

    { t: 'Hz. Yusuf’tan dersler',
      base: '<svg class="an-svg" viewBox="0 0 340 238" role="img" aria-label="Hazreti Yusuf’un hayatından çıkan dersler kavram haritası">' +
      '<path class="st dr u1" d="M140 90 L110 64"/><path class="st dr u2" d="M200 90 L230 64"/>' +
      '<path class="st dr u3" d="M140 112 L110 136"/><path class="st dr u4" d="M200 112 L230 136"/>' +
      '<ellipse cx="170" cy="100" rx="46" ry="22" class="boxa rv u0"/>' +
      '<text x="170" y="105" font-size="14" text-anchor="middle" font-weight="700" class="rv u0">Hz. Yusuf</text>' +
      '<rect x="4" y="6" width="136" height="58" rx="9" class="box rv u1"/>' +
      '<text x="72" y="28" font-size="13" text-anchor="middle" font-weight="700" class="acc rv u1">İffet</text>' +
      '<text x="72" y="48" font-size="11" text-anchor="middle" class="mut rv u1">günaha “hayır” dedi</text>' +
      '<rect x="200" y="6" width="136" height="58" rx="9" class="box rv u2"/>' +
      '<text x="268" y="28" font-size="13" text-anchor="middle" font-weight="700" class="acc rv u2">Sabır, tevekkül</text>' +
      '<text x="268" y="48" font-size="11" text-anchor="middle" class="mut rv u2">kuyu ve zindan</text>' +
      '<rect x="4" y="136" width="136" height="58" rx="9" class="box rv u3"/>' +
      '<text x="72" y="158" font-size="13" text-anchor="middle" font-weight="700" class="acc rv u3">Tedbir, plan</text>' +
      '<text x="72" y="178" font-size="11" text-anchor="middle" class="mut rv u3">kıtlığa hazırlık</text>' +
      '<rect x="200" y="136" width="136" height="58" rx="9" class="box rv u4"/>' +
      '<text x="268" y="158" font-size="13" text-anchor="middle" font-weight="700" class="acc rv u4">Affetmek</text>' +
      '<text x="268" y="178" font-size="11" text-anchor="middle" class="mut rv u4">Yusuf, 92</text>' +
      '<rect x="4" y="204" width="332" height="30" rx="8" class="box rv u5"/>' +
      '<text x="170" y="224" font-size="12" text-anchor="middle" class="rv u5">Yusuf suresi → zor günlerde teselli ve müjde</text>' +
      '</svg>',
      steps: [
        { s: 'Hazreti Yusuf’un hayatı bize hangi değerleri öğretir? Ortaya onu koyup dallarını çizelim.', on: '.u0' },
        { s: 'Vezirin eşinin çağrısını reddedip iffetini korudu; zindana girmeyi günaha tercih etti.', on: '.u1' },
        { s: 'Kuyuda da zindanda da ümidini kaybetmedi: sabır ve tevekkül.', on: '.u2' },
        { s: 'Bolluk yıllarında tahıl biriktirip kıtlığa hazırlandı: planlı ve tedbirli olmak.', on: '.u3' },
        { s: 'Kendisine kötülük eden kardeşlerini affetti. Bunu Yusuf suresinin 92. ayetinde okuruz.', v: 'Kendisine kötülük eden kardeşlerini affetti. Bunu Yusuf suresinin doksan ikinci ayetinde okuruz.', on: '.u4' },
        { s: 'Yusuf suresi, Mekke’de baskı gören Müslümanlara indi. Onun kıssası, zorluk çekenlere teselli ve müjde oldu.', on: '.u5' },
        { s: 'Bir ipucu: Sorudaki ayette rüya yorumu ve Mısır’da makam geçiyorsa, o ayet Hazreti Yusuf’la ilgilidir.',
          h: '<div class="an-tip">Rüya yorumu + Mısır’da makam → <b>Hz. Yusuf</b> · Medyen + ölçü ve tartı → Hz. Şuayb · kardeşi Harun’u yardımcı istemek → Hz. Musa</div>' }
      ] },

    { t: 'Hazreti Yusuf’un kıssası',
      steps: [{ s: 'Kıssaların en güzelini baştan sona sırala.' }],
      ia: { tip: 'sirala', q: '<p>Olayları <b>yaşandığı sıraya</b> koy.</p>', ust: 'ilk', alt: 'son',
        ogeler: ['Yıldızların secde ettiği rüya', 'Kardeşleri kuyuya attı', 'Mısır’da saraya satıldı', 'İftiraya uğrayıp zindana atıldı', 'Hükümdarın rüyasını yorumladı', 'Hazinenin başına geçti', 'Kardeşlerini affetti'],
        hint: 'Zindandan, hükümdarın rüyasını yorumlayınca çıktı. Kardeşleri kıtlık yıllarında erzak almaya geldi.',
        why: 'Rüya, kuyu, saray, iftira ve zindan, hükümdarın rüyasının yorumu, hazinenin yönetimi ve kıtlıkta gelen kardeşlerini affetmesi.' } },
    { t: 'Bir sure tanıyorum: Asr',
      steps: [
        { s: 'Asr suresi Mekke’de inmiş, üç ayetlik kısa bir suredir. Önce anlamını okuyalım.',
          h: '<div class="an-ex"><span class="an-l">1. Asra (zamana) yemin olsun ki,</span><span class="an-l">2. İnsan gerçekten ziyan içindedir.</span><span class="an-l">3. Ancak iman edip salih ameller işleyenler, birbirlerine hakkı ve sabrı tavsiye edenler bunun dışındadır.</span></div>' },
        { s: 'Sure zamana yemin ederek başlar: insan ziyan içindedir. Yani zamanını boşa harcayan kaybeder.',
          h: '<svg class="an-svg" viewBox="0 0 340 206" role="img" aria-label="Asr suresinin akışı: insan ziyanda, dört şartı yerine getiren kurtulur">' +
          '<rect x="90" y="4" width="160" height="30" rx="8" class="box rv r0"/>' +
          '<text x="170" y="24" font-size="12" text-anchor="middle" class="rv r0">Asra (zamana) yemin</text>' +
          '<path class="st dr r0" d="M170 34 L170 48"/>' +
          '<rect x="90" y="48" width="160" height="32" rx="8" class="box rv r0"/>' +
          '<text x="170" y="69" font-size="13" text-anchor="middle" font-weight="700" class="acc rv r0">insan ziyan içinde</text>' +
          '<text x="170" y="98" font-size="11" text-anchor="middle" class="mut rv r1">ancak şunları yapanlar hariç:</text>' +
          '<rect x="6" y="106" width="160" height="30" rx="8" class="box rv r1"/><text x="86" y="126" font-size="12" text-anchor="middle" class="rv r1">1 · iman etmek</text>' +
          '<rect x="174" y="106" width="160" height="30" rx="8" class="box rv r1"/><text x="254" y="126" font-size="12" text-anchor="middle" class="rv r1">2 · salih amel</text>' +
          '<rect x="6" y="142" width="160" height="30" rx="8" class="box rv r2"/><text x="86" y="162" font-size="12" text-anchor="middle" class="rv r2">3 · hakkı tavsiye</text>' +
          '<rect x="174" y="142" width="160" height="30" rx="8" class="box rv r2"/><text x="254" y="162" font-size="12" text-anchor="middle" class="rv r2">4 · sabrı tavsiye</text>' +
          '<rect x="70" y="178" width="200" height="26" rx="8" class="boxa rv r2"/>' +
          '<text x="170" y="196" font-size="13" text-anchor="middle" font-weight="700" class="rv r2">ziyandan kurtuluş</text>' +
          '</svg>', on: '.r0' },
        { s: 'Ama kaybetmeyenler de var. Kurtuluşun dört şartını sayalım.', on: '.r1' },
        { s: 'İman etmek, iyi ve yararlı işler yapmak, birbirine doğruyu tavsiye etmek ve sabrı tavsiye etmek.', on: '.r2' }
      ] },

    { t: 'Asr suresini tamamla',
      steps: [{ s: 'Asr suresine göre ziyandan kurtulmanın dört şartını tamamla.' }],
      ia: { tip: 'bosluk', q: '<p>Boşlukları uygun kartlarla doldur.</p>',
        metin: 'Ziyandan kurtulanlar: iman edenler, [_] işleyenler,<br>birbirine [_] ve [_] tavsiye edenler.',
        secenek: ['salih amel', 'hakkı', 'sabrı', 'serveti', 'gösterişi', 'uykuyu'], cevap: ['salih amel', 'hakkı', 'sabrı'],
        hint: 'Sure zamana yemin eder. Kurtuluş iman, iyi iş ve iki güzel tavsiyeyle gelir: doğruyu ve dayanmayı tavsiye etmek.',
        why: 'Asr suresinin üçüncü ayetine göre iman edip salih amel işleyen, birbirine hakkı ve sabrı tavsiye edenler ziyanda değildir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Hz. Yusuf, Mısır hükümdarının rüyasını yedi yıl bolluk ve ardından yedi yıl kıtlık olacağı şeklinde yorumlamıştır. Hazinenin başına geçince bolluk yıllarında ürünün bir kısmını başaklarıyla saklatmış, kıtlık yıllarında da halkı ve komşu toplulukları açlıktan kurtarmıştır.</p><p>Bu kıssadan aşağıdakilerden hangisine <b>ulaşılabilir</b>?</p>',
        c: ['Geleceği planlamak ve tedbirli olmak önemlidir.', 'Kardeşler arasında kıskançlık olmamalıdır.', 'İffeti korumak için zindanı göze almak gerekir.', 'Bütün rüyalar mutlaka gerçekleşir.'], a: 'A',
        hint: 'Metin Hz. Yusuf’un hayatının hangi bölümünü anlatıyor? Kardeşler ve iffet bu metinde geçiyor mu?',
        hintV: 'Metin Hazreti Yusuf’un hayatının hangi bölümünü anlatıyor? Kardeşler ve iffet bu metinde geçiyor mu?',
        why: 'Bolluk yıllarında ürün biriktirip kıtlığa hazırlanmak planlı ve tedbirli olmayı gösterir. Kıskançlık ve iffet doğru bilgilerdir ama bu metinde geçmez; bu, en sık kullanılan çeldiricidir.' },
      steps: [{ s: 'Son soru! Doğru bilgi değil, metinden çıkan bilgi aranıyor.' }] }
  ]
};
