/* Adım Adım Anlatım · Din Kültürü · Kader İnancı (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['din-kader'] = {
  title: 'Kader İnancı',
  yazimOk: ['küllî', 'Küllî'],
  desc: 'Kader ve kaza, Allah’ın ilim, irade, kudret ve tekvin sıfatları, evrendeki yasalar ve doğadaki denge, insanın iradesi ve sorumluluğu, tevekkül; Hz. Musa ve Âyetel Kürsî. Ayet-yasa eşleştirme tuzaklarıyla.',
  ozet: [
    'Kader: Allah’ın her şeyi önceden bilip bir ölçü ve plana göre takdir etmesi. Kaza: takdir edilenin yeri ve zamanı gelince gerçekleşmesi.',
    'Henüz olmamış genel kural ya da plan → kader; yaşanmış, gerçekleşmiş olay → kaza.',
    'İlim (her şeyi bilmesi, En’âm 59), İrade (dilemesi, Yâsîn 82), Kudret (gücünün her şeye yetmesi), Tekvin (yaratması, Furkan 2).',
    'Sünnetullah: fiziksel (madde, gök cisimleri), biyolojik (canlılar), toplumsal (insan ve toplum: Ra’d 11) yasalar. Yağmur + bitkinin büyümesi = fiziksel ve biyolojik birlikte.',
    'Yasaları Allah koymuştur, insan keşfeder; değişmezler, aynı türden bütün olaylarda geçerlidirler. İnsan düzeni bozarsa zarar ona döner (Rûm, 41); görevimiz dengeyi korumaktır.',
    'Küllî irade Allah’ındır; cüz’î irade insanın seçme özgürlüğüdür. İnsan seçtiklerinden sorumludur, seçemediklerinden (doğum yeri, göz rengi) sorumlu değildir. Bakara 286: kimseye gücünün üstünde yük yüklenmez.',
    'Ömrü iyi kullanmak, rızık için helal yoldan çalışmak, hastalıkta tedavi olmak kadere imanın gereğidir. Hz. Ömer: “Allah’ın kaderinden yine Allah’ın kaderine kaçıyorum.”',
    'Tevekkül: bütün tedbirleri alıp çalıştıktan sonra sonucu Allah’a bırakmak. Çalışmadan “ne olacaksa olur” demek tembelliktir.',
    'Hz. Musa: Kelîmullah, Tevrat, asa ve yed-i beyza. Âyetel Kürsî (Bakara 255): tevhid, el-Hayy, el-Kayyûm, uyku ve uyuklamadan uzak olması, sonsuz ilim, kürsî = hükümranlık ve kudret.'
  ],
  scenes: [
    { t: 'Kader ve kaza',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Kader planlama, kaza gerçekleşme şeması">' +
      '<rect x="6" y="20" width="140" height="74" rx="12" class="boxa rv k1"/>' +
      '<text x="76" y="46" font-size="17" text-anchor="middle" font-weight="700" class="rv k1">KADER</text>' +
      '<text x="76" y="66" font-size="11.5" text-anchor="middle" class="mut rv k1">önceden bilme,</text><text x="76" y="81" font-size="11.5" text-anchor="middle" class="mut rv k1">ölçü ve plan</text>' +
      '<path class="st dr k2" d="M150 57 L188 57"/><path class="st dr k2" d="M180 49 L190 57 L180 65"/>' +
      '<text x="170" y="40" font-size="11" text-anchor="middle" class="acc rv k2">zamanı</text><text x="170" y="82" font-size="11" text-anchor="middle" class="acc rv k2">gelince</text>' +
      '<rect x="194" y="20" width="140" height="74" rx="12" class="boxa rv k3"/>' +
      '<text x="264" y="46" font-size="17" text-anchor="middle" font-weight="700" class="rv k3">KAZA</text>' +
      '<text x="264" y="66" font-size="11.5" text-anchor="middle" class="mut rv k3">planın yeri ve</text><text x="264" y="81" font-size="11.5" text-anchor="middle" class="mut rv k3">zamanı gelince olması</text>' +
      '<text x="170" y="122" font-size="11.5" text-anchor="middle" class="rv k4">“Biz her şeyi bir ölçüye (kadere) göre yarattık.”</text>' +
      '<text x="170" y="140" font-size="11" text-anchor="middle" class="mut rv k4">Kamer suresi, 49. ayet</text></svg>',
      steps: [
        { s: 'Merhaba! Bugün imanın altı şartından biri olan kadere iman konusunu konuşacağız. Önce iki kavramı netleştirelim.' },
        { s: 'Kader, Allah’ın evrende olmuş ve olacak her şeyi önceden bilmesi, bir ölçü ve plana göre takdir etmesidir.', on: '.k1' },
        { s: 'Kelime olarak kader ölçü, miktar, plan demektir. Yani her şeyin bir ölçüsü ve düzeni var.',
          h: '<div class="an-rule"><b>Kader</b> (kelime) = ölçü · miktar · plan · düzen</div>' },
        { s: 'Kaza ise o planın yeri ve zamanı geldiğinde gerçekleşmesidir. Kelime anlamı hükmetmek, yerine getirmektir.', on: '.k2,.k3' },
        { s: 'Kur’an bunu şöyle anlatır: “Biz her şeyi bir ölçüye göre yarattık.” Kamer suresi, 49. ayet.', v: 'Kur’an bunu şöyle anlatır: Biz her şeyi bir ölçüye göre yarattık. Kamer suresi, kırk dokuzuncu ayet.', on: '.k4' }
      ] },

    { t: 'Tuzak: kader cümlesi mi, kaza cümlesi mi?',
      steps: [
        { s: 'Şimdi şuna bir bakalım, sorularda bazen cümleleri kader ve kaza diye ayırmanı isterler.',
          h: '<table class="an-tbl"><tr><th>Kader (plan, kural)</th><th>Kaza (gerçekleşme)</th></tr><tr class="rv c1"><td class="kd">Su 100 °C’de kaynar.</td><td class="kz">Ocaktaki su 100 °C’ye ulaşınca kaynadı.</td></tr><tr class="rv c1"><td class="kd">Yarın öğleden sonra yağmur yağacak.</td><td class="kz">Bugün Samsun’da sağanak yağdı.</td></tr></table>' },
        { s: 'Henüz gerçekleşmemiş bir genel kural ya da plan anlatılıyorsa bu kaderdir: “Su yüz derecede kaynar.”', v: 'Henüz gerçekleşmemiş bir genel kural ya da plan anlatılıyorsa bu kaderdir: su yüz derecede kaynar.', on: '.c1', mk: '.kd' },
        { s: 'Zamanı gelip yaşanmış bir olay anlatılıyorsa bu kazadır: “Ocaktaki su kaynadı.”', v: 'Zamanı gelip yaşanmış bir olay anlatılıyorsa bu kazadır: ocaktaki su kaynadı.', mk: '.kz' },
        { s: 'Kısa yol: fiilin zamanına bak. Gelecek ya da genel kural kader; geçmiş, gerçekleşmiş olay kaza.',
          h: '<div class="an-tip"><b>Kısa yol:</b> genel kural / gelecek → <b>kader</b> · yaşanmış olay → <b>kaza</b></div>' }
      ] },

    { t: 'Kaza cümlesini bul',
      steps: [{ s: 'Bu altı cümleden yaşanmış, gerçekleşmiş bir olayı anlatanları bul. Hepsine dokun, sonra Kontrol et’e bas.' }],
      ia: { tip: 'gorselsec', q: '<p><b>Kaza</b> kavramına örnek olan cümlelere dokun.</p>', dogru: ['s2', 's4', 's5'],
        svg: '<svg class="an-svg" viewBox="0 0 340 268" role="group" aria-label="Altı cümle: kader mi kaza mı">' +
          '<g data-b="s1" aria-label="Demir, nemli havada paslanır."><rect x="6" y="4" width="328" height="38" rx="9" class="box"/><text x="18" y="28" font-size="14">Demir, nemli havada paslanır.</text></g>' +
          '<g data-b="s2" aria-label="Bahçe kapısı yağmurdan paslandı."><rect x="6" y="48" width="328" height="38" rx="9" class="box"/><text x="18" y="72" font-size="14">Bahçe kapısı yağmurdan paslandı.</text></g>' +
          '<g data-b="s3" aria-label="Mevsimler sırayla birbirini izler."><rect x="6" y="92" width="328" height="38" rx="9" class="box"/><text x="18" y="116" font-size="14">Mevsimler sırayla birbirini izler.</text></g>' +
          '<g data-b="s4" aria-label="Dün akşam gökyüzünde dolunay vardı."><rect x="6" y="136" width="328" height="38" rx="9" class="box"/><text x="18" y="160" font-size="14">Dün akşam gökyüzünde dolunay vardı.</text></g>' +
          '<g data-b="s5" aria-label="Ağaçtaki olgun elma yere düştü."><rect x="6" y="180" width="328" height="38" rx="9" class="box"/><text x="18" y="204" font-size="14">Ağaçtaki olgun elma yere düştü.</text></g>' +
          '<g data-b="s6" aria-label="Yarın sabah güneş yine doğacak."><rect x="6" y="224" width="328" height="38" rx="9" class="box"/><text x="18" y="248" font-size="14">Yarın sabah güneş yine doğacak.</text></g>' +
          '</svg>',
        hint: 'Fiilin zamanına bak. Genel kural ya da gelecek plan kaderdir; yaşanıp bitmiş olay kazadır.',
        why: 'Kapının paslanması, dünkü dolunay ve elmanın düşmesi gerçekleşmiş olaylardır: kaza. Demirin paslanması, mevsimlerin düzeni ve yarın doğacak güneş ise genel kural ve plandır: kader.' } },
    { t: 'Allah’ın kaderle ilgili sıfatları',
      base: '<svg class="an-svg" viewBox="0 0 340 170" role="img" aria-label="Kader ilim ve irade, kaza kudret ve tekvin sıfatlarıyla ilgilidir">' +
      '<g class="rv f0"><rect x="4" y="4" width="160" height="30" rx="10" class="boxa hk"/><text x="84" y="24" font-size="13.5" font-weight="700" text-anchor="middle">KADER · plan</text>' +
      '<rect x="176" y="4" width="160" height="30" rx="10" class="boxa hk"/><text x="256" y="24" font-size="13.5" font-weight="700" text-anchor="middle">KAZA · gerçekleşme</text></g>' +
      '<path class="st dr f1" d="M84 34 L84 46"/><path class="st dr f2" d="M84 100 L84 110"/><path class="st dr f3" d="M256 34 L256 46"/><path class="st dr f4" d="M256 100 L256 110"/>' +
      '<g class="rv f1"><rect x="4" y="46" width="160" height="54" rx="9" class="box"/><text x="14" y="64" font-size="13"><tspan font-weight="700">İlim</tspan><tspan class="acc"> · bilmek</tspan></text>' +
      '<text x="14" y="80" font-size="11.5">Bir yaprak bile düşmez</text><text x="14" y="94" font-size="11" class="mut">En’âm, 59</text></g>' +
      '<g class="rv f2"><rect x="4" y="110" width="160" height="54" rx="9" class="box"/><text x="14" y="128" font-size="13"><tspan font-weight="700">İrade</tspan><tspan class="acc"> · dilemek</tspan></text>' +
      '<text x="14" y="144" font-size="11.5">“Ol!” der, o da olur</text><text x="14" y="158" font-size="11" class="mut">Yâsîn, 82</text></g>' +
      '<g class="rv f3"><rect x="176" y="46" width="160" height="54" rx="9" class="box"/><text x="186" y="64" font-size="13"><tspan font-weight="700">Kudret</tspan><tspan class="acc"> · güç</tspan></text>' +
      '<text x="186" y="80" font-size="11.5">Gücü her şeye yeter</text><text x="186" y="94" font-size="11" class="mut">Bakara, 20</text></g>' +
      '<g class="rv f4"><rect x="176" y="110" width="160" height="54" rx="9" class="box"/><text x="186" y="128" font-size="13"><tspan font-weight="700">Tekvin</tspan><tspan class="acc"> · yaratmak</tspan></text>' +
      '<text x="186" y="144" font-size="11.5">Yaratır, ölçü verir</text><text x="186" y="158" font-size="11" class="mut">Furkan, 2</text></g></svg>',
      steps: [
        { s: 'Kader inancını Allah’ın dört sıfatıyla birlikte düşünürüz.', on: '.f0' },
        { s: 'İlim: Allah her şeyi bilir. En’âm suresinde O’nun ilmi dışında bir yaprak bile düşmez, denir.', on: '.f1' },
        { s: 'İrade: Allah dilediğini yapar. Bir şeyin olmasını dilediğinde “Ol!” der ve o şey olur.', v: 'İrade: Allah dilediğini yapar. Bir şeyin olmasını dilediğinde, ol, der ve o şey olur.', on: '.f2' },
        { s: 'Kudret: Allah’ın gücü her şeye yeter. Tekvin ise yoktan var etmesi, yaratmasıdır.', on: '.f3,.f4' },
        { s: 'Şemaya bak: kader daha çok Allah’ın bilmesi ve dilemesiyle, kaza ise gücü ve yaratmasıyla ilgilidir.', mk: '.hk' },
        { s: 'Soruda ayet verilip sıfat soruluyorsa anahtar kelimeyi yakala: bilmek ilim, dilemek irade, güç kudret, yaratmak tekvin.',
          h: '<div class="an-tip"><b>Anahtar:</b> bilmek → <b>ilim</b> · dilemek → <b>irade</b> · güç → <b>kudret</b> · yaratmak → <b>tekvin</b></div>' }
      ] },

    { t: 'Sıfat ve anahtar kelime',
      steps: [{ s: 'Bu kez ayetlerden farklı ifadeler var. Her ifadeyi ilgili olduğu sıfatla eşleştir.' }],
      ia: { tip: 'eslestir', q: '<p>Her sıfatı <b>anlamıyla</b> eşleştir.</p>', solBaslik: 'Sıfat', sagBaslik: 'Anlamı',
        sol: ['İlim', 'İrade', 'Kudret', 'Tekvin'], sag: ['Gizliyi, açığı bilir', 'Dilediğini seçer', 'Gücü yetmeyen şey yok', 'Gökleri ve yeri yaratan'],
        hint: 'Her cümledeki anahtar fiili bul: bilmek mi, dilemek mi, güç mü, yaratmak mı?',
        why: 'Gizliyi ve açığı bilmek ilim, dilediğini seçmek irade, gücünün yetmediği hiçbir şeyin olmaması kudret, gökleri ve yeri yaratmak tekvindir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdakilerin hangisinde <b>kaza</b> kavramına örnek verilmiştir?</p>',
        c: ['Dünya kendi ekseni etrafında dönerek gece ve gündüzü oluşturur.', 'Meteoroloji yarın kar yağışı beklendiğini açıkladı.', 'Dün gece şehrimize mevsimin ilk karı yağdı.', 'Isıtılan metaller genleşir.'], a: 'C',
        hint: 'Kaza, planın yeri ve zamanı gelip gerçekleşmesidir. Hangi cümle yaşanmış bir olayı anlatıyor?',
        why: '“Dün gece kar yağdı” zamanı gelip gerçekleşmiş bir olaydır: kaza. A ve D genel kurallar, B henüz gerçekleşmemiş bir beklentidir; bunlar kaderle ilgilidir.',
        whyV: 'Dün gece kar yağdı cümlesi, zamanı gelip gerçekleşmiş bir olaydır: kaza. A ve D genel kurallar, B ise henüz gerçekleşmemiş bir beklentidir; bunlar kaderle ilgilidir.' },
      steps: [{ s: 'Sıra sende. Cümlelerin zamanına dikkat et.' }] },

    { t: 'Evrendeki yasalar: Sünnetullah',
      base: '<svg class="an-svg" viewBox="0 0 340 178" role="img" aria-label="Sünnetullah: fiziksel, biyolojik ve toplumsal yasalar şeması">' +
      '<g class="rv y0"><rect x="70" y="4" width="200" height="38" rx="11" class="boxa"/><text x="170" y="21" font-size="14" font-weight="700" text-anchor="middle">SÜNNETULLAH</text>' +
      '<text x="170" y="36" font-size="11" text-anchor="middle" class="mut">Allah’ın koyduğu yasalar</text></g>' +
      '<path class="st dr y1" d="M120 42 L57 56"/><path class="st dr y2" d="M170 42 L170 56"/><path class="st dr y3" d="M220 42 L283 56"/>' +
      '<g class="rv y1"><rect x="4" y="56" width="106" height="84" rx="9" class="box"/><text x="57" y="73" font-size="13" font-weight="700" text-anchor="middle" class="acc">Fiziksel</text>' +
      '<text x="57" y="88" font-size="11" text-anchor="middle" class="mut">madde · enerji</text><text x="57" y="104" font-size="11" text-anchor="middle">gece-gündüz</text>' +
      '<text x="57" y="118" font-size="11" text-anchor="middle">yer çekimi</text><text x="57" y="132" font-size="11" text-anchor="middle">kaldırma kuvveti</text></g>' +
      '<g class="rv y2"><rect x="117" y="56" width="106" height="84" rx="9" class="box"/><text x="170" y="73" font-size="13" font-weight="700" text-anchor="middle" class="acc">Biyolojik</text>' +
      '<text x="170" y="88" font-size="11" text-anchor="middle" class="mut">canlılar</text><text x="170" y="104" font-size="11" text-anchor="middle">doğum, büyüme</text>' +
      '<text x="170" y="118" font-size="11" text-anchor="middle">fotosentez</text><text x="170" y="132" font-size="11" text-anchor="middle">kalıtım</text></g>' +
      '<g class="rv y3"><rect x="230" y="56" width="106" height="84" rx="9" class="box"/><text x="283" y="73" font-size="13" font-weight="700" text-anchor="middle" class="acc">Toplumsal</text>' +
      '<text x="283" y="88" font-size="11" text-anchor="middle" class="mut">insan · toplum</text><text x="283" y="104" font-size="11" text-anchor="middle">adalet → huzur</text>' +
      '<text x="283" y="118" font-size="11" text-anchor="middle">haksızlık → çöküş</text><text x="283" y="132" font-size="11" text-anchor="middle">göç</text></g>' +
      '<g class="rv y4"><rect x="4" y="148" width="219" height="26" rx="8" class="boxa"/><text x="113" y="165" font-size="11.5" text-anchor="middle">deney ve gözlemle anlaşılır</text>' +
      '<rect x="230" y="148" width="106" height="26" rx="8" class="boxa"/><text x="283" y="165" font-size="11.5" text-anchor="middle">sebep-sonuçla</text></g></svg>',
      steps: [
        { s: 'Allah evrendeki düzeni sağlamak için değişmeyen yasalar koymuştur. Bu yasalara Sünnetullah ya da Âdetullah denir.', v: 'Allah evrendeki düzeni sağlamak için değişmeyen yasalar koymuştur. Bu yasalara Sünnetullah, ya da Âdetullah denir.', on: '.y0' },
        { s: 'Fiziksel yasalar madde ve enerjiyle ilgilidir. Gece ile gündüzün oluşumu, gezegenlerin yörüngesi, suyun kaldırma kuvveti.', on: '.y1' },
        { s: 'Biyolojik yasalar canlılarla ilgilidir: doğum, büyüme, üreme, bitkinin topraktan çıkması.', on: '.y2' },
        { s: 'Toplumsal yasalar ise insanla ve toplumla ilgilidir. Adaletin huzur, haksızlığın çöküş getirmesi gibi.', on: '.y3' },
        { s: 'Bir fark daha var: fiziksel ve biyolojik yasaları deneyle gözlemleyebiliriz; toplumsal yasalar ise sebep sonuç ilişkisiyle anlaşılır.', on: '.y4' },
        { s: 'Bu yasaları Allah koymuştur; insan onları yalnızca keşfeder. Zamana ve yere göre değişmezler, aynı türden bütün olaylarda geçerlidirler.',
          h: '<div class="an-rule"><b>Yasaların özellikleri:</b> Allah koymuştur, insan keşfeder · zamana ve yere göre <b>değişmez</b> · aynı türden bütün olaylar için geçerlidir</div>' },
        { s: 'Peygamberimizin oğlu İbrahim vefat ettiğinde Güneş tutuldu. Peygamberimiz: Güneş ve Ay kimsenin ölümü ya da doğumu için tutulmaz, dedi.',
          h: '<div class="an-tip"><b>Ders:</b> Güneş ve Ay belli bir hesaba göre hareket eder. Doğa olaylarını insanların başına gelenlere bağlamak batıl inançtır.</div>' }
      ] },

    { t: 'Ayet ile yasayı eşleştirmek',
      steps: [
        { s: 'LGS’de en sık gelen soru tipi bu: bir ayet verilir, hangi yasaya örnek olduğu sorulur.',
          h: '<table class="an-tbl"><tr><th>Ayet (özetle)</th><th>Yasa</th></tr><tr class="rv a1"><td>“Güneş ve Ay bir hesaba göre hareket eder.” Rahmân, 5</td><td><b>Fiziksel</b></td></tr><tr class="rv a2"><td>“Her canlıyı sudan yarattık.” Enbiyâ, 30</td><td><b>Biyolojik</b></td></tr><tr class="rv a3"><td>“Bir toplum kendini değiştirmedikçe Allah onların durumunu değiştirmez.” Ra’d, 11</td><td><b>Toplumsal</b></td></tr></table>' },
        { s: 'Güneş ve Ay’ın bir hesaba göre hareket etmesi: fiziksel yasa.', on: '.a1' },
        { s: 'Her canlının sudan yaratılması: biyolojik yasa.', on: '.a2' },
        { s: 'Bir toplum kendini değiştirmedikçe Allah’ın onların durumunu değiştirmemesi: toplumsal yasa.', on: '.a3' },
        { s: 'Burada çok dikkat et, LGS’de en sık düşülen tuzak bu: yağmur ve bitki aynı ayette geçerse iki yasa birden vardır.',
          h: '<div class="an-trap">Sadece yağmurun yağması, rüzgâr, gece-gündüz → <b>fiziksel</b><br>Yağmurla toprağın canlanıp bitkilerin büyümesi → <b>fiziksel + biyolojik</b></div>' }
      ] },

    { t: 'Hangi yasa?',
      steps: [{ s: 'Her örneği ait olduğu yasa türünün kutusuna yerleştir. Madde mi, canlı mı, toplum mu, buna bak.' }],
      ia: { tip: 'grup', q: '<p>Her örneği <b>yasa türüne</b> yerleştir.</p>', gruplar: ['Fiziksel', 'Biyolojik', 'Toplumsal'],
        ogeler: [{ m: 'Gezegenlerin yörüngesi', g: 0 }, { m: 'Fotosentez', g: 1 }, { m: 'Adaletin huzur getirmesi', g: 2 }, { m: 'Suyun kaldırma kuvveti', g: 0 },
          { m: 'Kalıtım', g: 1 }, { m: 'Haksızlığın çöküş getirmesi', g: 2 }, { m: 'Gece ile gündüzün oluşumu', g: 0 }, { m: 'Canlının büyümesi', g: 1 }],
        hint: 'Madde, enerji ve gök cisimleri fiziksel; canlılar biyolojik; insan ve toplum toplumsal yasadır.',
        why: 'Yörünge, kaldırma kuvveti ve gece ile gündüz fiziksel; fotosentez, kalıtım ve büyüme biyolojik; adaletin huzur, haksızlığın çöküş getirmesi toplumsal yasadır.' } },
    { t: 'Ara soru', cp: {
        q: '<p>“…Sizden önceki milletlerin başından nice olaylar gelip geçmiştir. Yeryüzünde gezin dolaşın da yalanlayanların sonunun nasıl olduğunu görün!” (Âl-i İmrân suresi, 137. ayet)</p><p>Bu ayette öncelikle hangi tür yasaya <b>dikkat çekilmektedir</b>?</p>',
        c: ['Fiziksel yasalara', 'Biyolojik yasalara', 'Toplumsal yasalara', 'Fiziksel ve biyolojik yasalara'], a: 'C',
        hint: 'Ayette gök cisimleri ya da canlıların yapısı mı anlatılıyor, yoksa geçmiş milletlerin başına gelenler mi?',
        why: 'Ayet geçmiş toplumların başına gelenlerden ve yalanlayanların akıbetinden söz eder. Toplumların yükselişi ve çöküşü toplumsal yasalarla ilgilidir.' },
      steps: [{ s: 'Şimdi bir ayet eşleştirmesi. Ayetin konusu ne?' }] },

    { t: 'İnsan ve doğadaki denge',
      base: '<svg class="an-svg" viewBox="0 0 340 166" role="img" aria-label="İnsanın hatası doğadaki dengeyi bozar, zarar yine insana döner: neden sonuç şeması">' +
      '<g class="rv d1"><rect x="4" y="10" width="100" height="48" rx="9" class="box"/><text x="54" y="30" font-size="12" font-weight="700" text-anchor="middle">İnsanın hatası</text><text x="54" y="47" font-size="11" text-anchor="middle" class="mut">kirlilik, israf</text></g>' +
      '<path class="st dr d2" d="M104 34 L118 34"/><path class="st dr d2" d="M112 28 L119 34 L112 40"/>' +
      '<g class="rv d2"><rect x="120" y="10" width="100" height="48" rx="9" class="box"/><text x="170" y="30" font-size="12" font-weight="700" text-anchor="middle">Denge bozulur</text><text x="170" y="47" font-size="11" text-anchor="middle" class="mut">karada, denizde</text></g>' +
      '<path class="st dr d3" d="M220 34 L234 34"/><path class="st dr d3" d="M228 28 L235 34 L228 40"/>' +
      '<g class="rv d3"><rect x="236" y="10" width="100" height="48" rx="9" class="boxa"/><text x="286" y="30" font-size="12" font-weight="700" text-anchor="middle">Zarar insana</text><text x="286" y="47" font-size="11" text-anchor="middle" class="mut">sel, kuraklık</text></g>' +
      '<path class="st2 dr d3" d="M286 58 C286 104 54 104 54 62"/><path class="st2 dr d3" d="M48 70 L54 60 L60 70"/>' +
      '<text x="170" y="80" font-size="11.5" text-anchor="middle" class="acc rv d3">yaptığının sonucunu tadar</text>' +
      '<g class="rv d4"><rect x="40" y="114" width="260" height="46" rx="11" class="boxa"/><text x="170" y="134" font-size="13" font-weight="700" text-anchor="middle">Görevimiz: düzeni korumak</text><text x="170" y="151" font-size="11" text-anchor="middle" class="mut">Rûm, 41</text></g></svg>',
      steps: [
        { s: 'Evrendeki düzen insanın hizmetine sunulmuştur. Peki insan bu düzeni hiçe sayarsa ne olur?', on: '.d1' },
        { s: 'Doğadaki denge bozulur. Örneğin plastik poşetlerle tıkanan kanalizasyonlar büyük sellere yol açabilir.', on: '.d2' },
        { s: 'Sonunda zarar yine insana döner. Kur’an bunu şöyle anlatır.', on: '.d3', w: 500,
          h: '<div class="an-big" style="font-size:16px">“İnsanların kendi elleriyle işledikleri yüzünden karada ve denizde düzen bozuldu…”<br><small>Rûm, 41</small></div>' },
        { s: 'Evrende hiçbir varlık insanın düşmanı değildir. Doğaya zarar veren aslında kendine zarar verir. Görevimiz bu düzeni korumaktır.', on: '.d4' }
      ] },

    { t: 'İnsanın iradesi ve sorumluluğu',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Küllî irade içinde insanın cüz’î iradesi: seçtiklerimizden sorumluyuz">' +
      '<g class="rv i0"><ellipse cx="170" cy="100" rx="164" ry="92" class="box"/><text x="170" y="26" font-size="14" font-weight="700" text-anchor="middle">Küllî irade</text>' +
      '<text x="170" y="40" font-size="11" text-anchor="middle" class="mut">Allah’ın sınırsız iradesi</text></g>' +
      '<g class="rv i1"><text x="82" y="78" font-size="11.5" text-anchor="middle">doğduğu yer</text><text x="82" y="94" font-size="11.5" text-anchor="middle">anne-baba</text>' +
      '<text x="82" y="110" font-size="11.5" text-anchor="middle">göz rengi</text><text x="82" y="126" font-size="11.5" text-anchor="middle">kalp atışı</text></g>' +
      '<g class="rv i2"><circle cx="230" cy="108" r="64" class="boxa"/><text x="230" y="78" font-size="13.5" font-weight="700" text-anchor="middle">Cüz’î irade</text>' +
      '<text x="230" y="93" font-size="11" text-anchor="middle" class="mut">insanın seçimi</text><text x="230" y="113" font-size="11.5" text-anchor="middle">inanç · ibadet</text>' +
      '<text x="230" y="129" font-size="11.5" text-anchor="middle">ders · meslek</text></g>' +
      '<g class="rv i3"><text x="230" y="153" font-size="12.5" font-weight="700" text-anchor="middle" class="acc">→ sorumlu</text>' +
      '<text x="82" y="150" font-size="12" font-weight="700" text-anchor="middle" class="mut">sorumlu değil</text></g></svg>',
      steps: [
        { s: 'İnsanın akıl ve irade sahibi olduğunu biliyoruz. Peki irade nedir? İkiye ayrılır: küllî irade ve cüz’î irade.', v: 'İnsanın akıl ve irade sahibi olduğunu biliyoruz. Peki irade nedir? İkiye ayrılır: küllî irade ve cüzî irade.', on: '.i0' },
        { s: 'Doğduğumuz yer, anne babamız, göz rengimiz bizim seçimimiz değildir. Bunlar küllî iradeye bağlıdır.', on: '.i1' },
        { s: 'Ama ders çalışmak, iyilik yapmak, meslek seçmek bizim seçimimizdir. Bunlar cüz’î irademizle olur.', v: 'Ama ders çalışmak, iyilik yapmak, meslek seçmek bizim seçimimizdir. Bunlar cüzî irademizle olur.', on: '.i2' },
        { s: 'İşte kritik nokta: insan yalnızca kendi seçtiklerinden sorumludur. Seçemediği şeylerden hesaba çekilmez.', on: '.i3',
          h: '<div class="an-rule"><b>Seçebildiğin</b> şeyden sorumlusun; seçemediğin şeyden hesaba çekilmezsin.</div>' },
        { s: 'Bir yazar düşün: Yazma yeteneği Allah’ın ona bir hediyesidir. Yazmayı seçmesi cüz’î iradesi, saatlerce çalışması ise emeğidir.', v: 'Bir yazar düşün: Yazma yeteneği Allah’ın ona bir hediyesidir. Yazmayı seçmesi cüzî iradesi, saatlerce çalışması ise emeğidir.',
          h: '<div class="an-ex"><span class="an-l">Yetenek → Allah’ın takdiri</span><span class="an-l">Yazmayı seçmek → <span class="an-ek">cüz’î irade</span></span><span class="an-l">Saatlerce çalışmak → <span class="an-ek">emek</span></span></div>' }
      ] },

    { t: 'İrade tuzakları',
      steps: [{ s: 'İrade ve sorumlulukla ilgili dört ifade var. Hangisi doğru, hangisi yanlış, karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: 'İnsan göz renginden ve doğduğu yerden sorumludur.', d: false, a: 'Bunları seçmedik; seçemediğimizden sorumlu değiliz.' },
          { m: 'Meslek seçimi insanın cüz’î iradesiyle olur.', d: true, a: 'Seçme özgürlüğümüzle yaptığımız bir tercihtir.' },
          { m: 'Kalp atışımız bizim seçimimize bağlıdır.', d: false, a: 'Kalp atışı Allah’ın iradesine bağlıdır.' },
          { m: 'İnsan yalnızca kendi seçtiklerinden hesaba çekilir.', d: true, a: 'Sorumluluk seçme özgürlüğüyle sınırlıdır.' }],
        hint: 'Kendin seçebildiğin şey senin sorumluluğundadır. Göz rengini ya da kalp atışını sen mi seçtin?',
        why: 'Göz rengi, doğum yeri ve kalp atışı bizim seçimimiz değildir, bunlardan sorumlu değiliz. Meslek seçmek gibi tercihler cüz’î iradeyle olur ve sorumluluk buradan doğar.' } },
    { t: 'İrade ve sorumluluk ayetleri',
      steps: [
        { s: 'Kur’an insana seçme özgürlüğü verildiğini açıkça söyler.',
          h: '<div class="an-ex"><span class="an-l rv q1">“Dileyen iman etsin, dileyen inkâr etsin.” <small>Kehf, 29 → irade özgürlüğü</small></span><span class="an-l rv q2">“Biz ona doğru yolu gösterdik; ister şükredici olsun ister nankör.” <small>İnsan, 3 → seçme özgürlüğü</small></span><span class="an-l rv q3">“İnsan için ancak çalıştığının karşılığı vardır.” <small>Necm, 39 → emek</small></span><span class="an-l rv q4">“Allah hiç kimseye gücünün yetmeyeceği bir yük yüklemez.” <small>Bakara, 286 → sorumluluk sınırı</small></span></div>', on: '.q1' },
        { s: 'İnsan suresinde, doğru yolun gösterildiği, isteyenin şükredici, isteyenin nankör olabileceği söylenir.', on: '.q2' },
        { s: 'Necm suresi 39. ayet çok sorulur: İnsan için ancak çalıştığının karşılığı vardır. Bu, emeğe ve çabaya vurgudur.', v: 'Necm suresi otuz dokuzuncu ayet çok sorulur: İnsan için ancak çalıştığının karşılığı vardır. Bu, emeğe ve çabaya vurgudur.', on: '.q3' },
        { s: 'Bakara suresi 286. ayet de sorumluluğun insanın gücüyle sınırlı olduğunu söyler.', v: 'Bakara suresi iki yüz seksen altıncı ayet de sorumluluğun insanın gücüyle sınırlı olduğunu söyler.', on: '.q4' }
      ] },

    { t: 'Ömür, rızık ve sağlık',
      steps: [
        { s: 'Kader inancı bizi tembelliğe değil, sorumluluğa çağırır. Üç örnekle bakalım.',
          h: '<div class="an-grid"><div class="o1"><b>Ömür ve ecel</b>ömrü faydalı işlerle geçirmek, emniyet kemeri, iş güvenliği</div><div class="o2"><b>Rızık ve emek</b>rızkı veren Allah, ama helal yoldan çalışmak şart</div><div class="o3"><b>Sağlık</b>korunmak ve hastalanınca tedavi olmak</div></div>' },
        { s: 'Ömür, doğumdan ölüme geçen süredir; ecel ise ömrün sona erdiği an. Biz ömrümüzü iyi kullanmaktan ve canımızı korumaktan sorumluyuz.', mk: '.o1' },
        { s: 'Rızkı veren Allah’tır, ama insan rızkı için helal yoldan çalışmalıdır.', mk: '.o2' },
        { s: 'Sağlık da öyle. Peygamberimiz buyurur: Ey Allah’ın kulları, tedavi olunuz! Allah yarattığı her hastalığın şifasını da yaratmıştır.', mk: '.o3' },
        { s: 'Hazreti Ömer, Şam’da veba olduğunu öğrenince şehre girmedi. “Allah’ın kaderinden mi kaçıyorsun?” diyenlere şöyle cevap verdi.', v: 'Hazreti Ömer, Şam’da veba olduğunu öğrenince şehre girmedi. Allah’ın kaderinden mi kaçıyorsun diyenlere şöyle cevap verdi.',
          h: '<div class="an-big" style="font-size:17px">“Evet, Allah’ın kaderinden yine Allah’ın kaderine kaçıyorum.”</div>' },
        { s: 'Yani tedbir almak kadere karşı gelmek değil, kadere imanın gereğidir.',
          h: '<div class="an-rule"><b>Tedbir almak</b> kadere karşı gelmek değil, <b>kadere imanın gereğidir</b>.</div>' }
      ] },

    { t: 'Tevekkül nedir?',
      steps: [
        { s: 'Tevekkül şudur: bir amaç için gereken bütün tedbirleri alıp elinden geleni yaptıktan sonra sonucu Allah’a bırakmak.',
          h: '<div class="an-rule"><b>Tevekkül</b> = tedbir + çaba + dua → sonucu Allah’a bırakmak<br><small class="dv">“Önce deveni bağla, sonra Allah’a tevekkül et.” (hadis)</small></div>' },
        { s: 'Peygamberimizin güzel bir sözü var: “Önce deveni bağla, sonra tevekkül et.”', v: 'Peygamberimizin güzel bir sözü var: Önce deveni bağla, sonra tevekkül et.', mk: '.dv' },
        { s: 'Burada çok dikkat et: hiç çalışmadan “Kaderimde ne varsa o olur” demek tevekkül değildir, tembelliktir.', v: 'Burada çok dikkat et: hiç çalışmadan, kaderimde ne varsa o olur demek tevekkül değildir, tembelliktir.',
          h: '<div class="an-trap">Sınava çalışmadan “nasılsa kaderimde ne yazıyorsa o” demek → <span class="an-bad-t">tevekkül değil</span></div>' },
        { s: 'Başarı da emek ve sebat ister. İbn-i Sina, kuyu ipinin taşı aşındırdığını görünce düzenli çalışmanın gücünü anlamıştı.', v: 'Başarı da emek ve sebat ister. İbni Sina, kuyu ipinin taşı aşındırdığını görünce düzenli çalışmanın gücünü anlamıştı.',
          h: '<div class="an-ex"><span class="an-l">Yumuşak ip + sürekli gidip gelme → sert taş aşınır</span><span class="an-l">Düzenli çalışma + sebat → <span class="an-ek">başarı</span></span></div>' }
      ] },

    { t: 'Tevekkül mü, tembellik mi?',
      steps: [{ s: 'Bu davranışlardan hangileri tevekkül değil? Tedbir almadan sonucu beklemek olanları ele.' }],
      ia: { tip: 'eleme', q: '<p><b>Tevekküle uygun olmayan</b> davranışları ele.</p>',
        ogeler: ['Emniyet kemerini takıp yola çıkmak', 'Çalışmadan “Ne olacaksa olur” demek', 'Hastalanınca tedavi olup dua etmek', 'Kapıyı kilitlemeden “Allah korur” demek', 'Tarlayı sürüp ekip ürünü beklemek', 'Salgın olan şehre bile bile girmek'],
        ele: [1, 3, 5],
        hint: 'Tevekkül önce tedbir ve çaba, sonra sonucu Allah’a bırakmaktır. Hangi davranışta tedbir yok?',
        why: 'Kemer takmak, tedavi olmak ve tarlayı ekmek tedbirdir; ardından sonucu Allah’a bırakmak tevekküldür. Çalışmamak, kapıyı açık bırakmak ve salgına bile bile girmek tembellik ve tedbirsizliktir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Elif, LGS’ye aylarca düzenli çalışmış, deneme sınavlarındaki yanlışlarını tek tek gözden geçirmiştir. Sınav sabahı erkenden kalkıp kahvaltısını yapmış, dua ederek sınava girmiş ve “Ben elimden geleni yaptım, gerisini Allah’a bırakıyorum.” demiştir.</p><p>Elif’in bu davranışı en çok hangi kavramla <b>ilişkilendirilebilir</b>?</p>',
        c: ['Tevekkül', 'Ecel', 'Kaza', 'Küllî irade'], a: 'A',
        hint: 'Elif önce ne yaptı, sonra sonucu kime bıraktı?',
        why: 'Elif önce bütün çabayı ve tedbiri gösterip ardından dua ederek sonucu Allah’a bırakmıştır. Bu, tevekkülün tam tanımıdır.' },
      steps: [{ s: 'Hadi bakalım, bir hayat hikâyesi. Ne vurgulanıyor?' }] },

    { t: 'Bir peygamber tanıyorum: Hz. Musa',
      base: '<svg class="an-svg" viewBox="0 0 340 184" role="img" aria-label="Hazreti Musa’nın hayatı akış şeması">' +
      '<path class="st dr u1" d="M40 12 L40 176"/>' +
      '<circle cx="40" cy="22" r="6" class="box rv u1"/>' +
      '<text x="28" y="27" font-size="13" text-anchor="end" font-weight="700" class="mut rv u1">1</text>' +
      '<text x="54" y="21" font-size="13" class="rv u1">Mısır: Nil’e bırakıldı</text>' +
      '<text x="54" y="36" font-size="11" class="mut rv u1">Firavun’un sarayında büyüdü, annesi emzirdi</text>' +
      '<circle cx="40" cy="56" r="6" class="box rv u2"/>' +
      '<text x="28" y="61" font-size="13" text-anchor="end" font-weight="700" class="mut rv u2">2</text>' +
      '<text x="54" y="55" font-size="13" class="rv u2">Medyen’e gitti</text>' +
      '<text x="54" y="70" font-size="11" class="mut rv u2">Hz. Şuayb’ın yanında kaldı</text>' +
      '<circle cx="40" cy="90" r="6" class="boxa rv u3"/>' +
      '<text x="28" y="95" font-size="13" text-anchor="end" font-weight="700" class="acc rv u3">3</text>' +
      '<text x="54" y="89" font-size="13" class="rv u3">Tûr’da peygamberlik</text>' +
      '<text x="54" y="104" font-size="11" class="mut rv u3">Allah ile konuştu: Kelîmullah</text>' +
      '<circle cx="40" cy="124" r="6" class="box rv u4"/>' +
      '<text x="28" y="129" font-size="13" text-anchor="end" font-weight="700" class="mut rv u4">4</text>' +
      '<text x="54" y="123" font-size="13" class="rv u4">Kardeşi Hz. Harun ile Firavun’a</text>' +
      '<text x="54" y="138" font-size="11" class="mut rv u4">asa ve yed-i beyza mucizeleri</text>' +
      '<circle cx="40" cy="158" r="6" class="box rv u5"/>' +
      '<text x="28" y="163" font-size="13" text-anchor="end" font-weight="700" class="mut rv u5">5</text>' +
      '<text x="54" y="157" font-size="13" class="rv u5">Denizin yarılması</text>' +
      '<text x="54" y="172" font-size="11" class="mut rv u5">Firavun boğuldu, Tevrat indirildi</text>' +
      '</svg>',
      steps: [
        { s: 'Şimdi bu ünitenin peygamberi Hazreti Musa’yı tanıyalım.' },
        { s: 'Firavun erkek bebekleri öldürtüyordu. Annesi onu bir sandıkla Nil’e bıraktı; saraya ulaştı ve kendi annesi tarafından emzirildi.', on: '.u1' },
        { s: 'Mısır’dan ayrılıp Medyen’e gitti ve Hazreti Şuayb’ın yanında kaldı.', on: '.u2' },
        { s: 'Dönüşte Tûr Dağı yakınında ona peygamberlik verildi. Allah ile konuştuğu için ona Kelîmullah denir.', on: '.u3' },
        { s: 'Kardeşi Hazreti Harun ile Firavun’a gitti. Asa ve yed-i beyza mucizelerini gören sihirbazlar iman etti.', on: '.u4' },
        { s: 'Sonunda deniz yarıldı, inananlar kurtuldu, Firavun boğuldu. Hazreti Musa’ya Tevrat indirildi.', on: '.u5' },
        { s: 'Firavun’un ordusu yetişince halkı “Yakalandık!” diye korktu. Hazreti Musa ise “Hayır! Rabb’im benimledir, bana yol gösterecek.” dedi.', v: 'Firavun’un ordusu yetişince halkı, yakalandık, diye korktu. Hazreti Musa ise, hayır, Rabb’im benimledir, bana yol gösterecek, dedi.',
          h: '<div class="an-tip"><b>Şuarâ, 61–62:</b> zor anda Allah’a güven ve teslimiyet → <b>tevekkül</b></div>' }
      ] },

    { t: 'Hazreti Musa’nın hayatı',
      steps: [{ s: 'Hazreti Musa’nın hayatındaki olayları yaşandığı sıraya koy.' }],
      ia: { tip: 'sirala', q: '<p>Olayları <b>yaşandığı sıraya</b> koy.</p>', ust: 'ilk', alt: 'son',
        ogeler: ['Sandıkla Nil’e bırakıldı', 'Firavun’un sarayında büyüdü', 'Medyen’de Hz. Şuayb’ın yanında kaldı', 'Tûr’da peygamberlik verildi', 'Hz. Harun ile Firavun’a gitti', 'Deniz yarıldı, Firavun boğuldu'],
        hint: 'Peygamberlik Medyen’den dönüş yolunda verildi. Firavun’a ancak peygamber olduktan sonra, kardeşiyle gitti.',
        why: 'Nil, saray, Medyen, Tûr Dağı yakınında peygamberlik, Hazreti Harun ile Firavun’a davet ve sonunda denizin yarılması. Firavun’un boğulmasıyla inananlar kurtuldu.' } },
    { t: 'Bir ayet tanıyorum: Âyetel Kürsî',
      base: '<table class="an-tbl"><tr><th>Ayetteki ifade</th><th>Vurgu</th></tr>' +
        '<tr class="rv s1"><td>“Allah, O’ndan başka ilah yoktur.”</td><td><b>Tevhid</b></td></tr>' +
        '<tr class="rv s2"><td>“O, el-Hayy’dır, el-Kayyûm’dur.”</td><td>diri ve her şeyi ayakta tutan</td></tr>' +
        '<tr class="rv s3"><td>“O’nu ne uyuklama tutar ne de uyku.”</td><td>eksikliklerden uzak, her an gözetir</td></tr>' +
        '<tr class="rv s4"><td>“Önlerindekini ve arkalarındakini bilir.”</td><td>sonsuz <b>ilim</b></td></tr>' +
        '<tr class="rv s5"><td>“Kürsüsü gökleri ve yeri kaplamıştır.”</td><td>hükümranlık ve <b>kudret</b></td></tr></table>',
      steps: [
        { s: 'Âyetel Kürsî, Bakara suresinin 255. ayetidir. Adını ayetteki “kürsî” kelimesinden alır.', v: 'Âyetel Kürsî, Bakara suresinin iki yüz elli beşinci ayetidir. Adını ayetteki kürsî kelimesinden alır.',
          h: '<div class="an-rule"><b>Âyetel Kürsî</b> · Bakara suresi · Allah’ın birliğini ve sıfatlarını anlatır · namazlardan sonra okunması gelenektir</div>' },
        { s: 'İlk cümle tevhidi vurgular: Allah’tan başka ilah yoktur.', on: '.s1' },
        { s: 'el-Hayy diri, hayatın kaynağı demek; el-Kayyûm ise her şeyi ayakta tutan, yöneten.', v: 'El Hayy diri, hayatın kaynağı demek; el Kayyûm ise her şeyi ayakta tutan, yöneten.', on: '.s2' },
        { s: 'Allah’ı ne uyuklama ne uyku tutar; O, her an evreni gözetir.', on: '.s3' },
        { s: 'Kullarının önündekini ve arkasındakini bilir; bu ilim sıfatıdır. Kürsüsünün gökleri ve yeri kaplaması ise hükümranlığını ve kudretini anlatır.', on: '.s4,.s5' }
      ] },

    { t: 'Âyetel Kürsî’nin yeri',
      steps: [{ s: 'Âyetel Kürsî’nin Kur’an’daki yerini tamamla. Derste geçen öbür ayet numaralarına dikkat et.' }],
      ia: { tip: 'bosluk', q: '<p>Boşlukları uygun kartlarla doldur.</p>',
        metin: 'Âyetel Kürsî, [_] suresinin [_]. ayetidir.<br>Adını ayetteki “[_]” kelimesinden alır.',
        secenek: ['Bakara', 'Kamer', '255', '286', 'kürsî', 'Hayy'], cevap: ['Bakara', '255', 'kürsî'],
        hint: 'Bakara suresinin 286. ayeti sorumluluğu anlatıyordu. Âyetel Kürsî daha önce gelir; adı da kendi içindeki bir kelimeden.',
        why: 'Âyetel Kürsî Bakara suresinin 255. ayetidir ve adını “kürsî” kelimesinden alır. Bakara suresinin 286. ayeti sorumluluğun güçle sınırlı olduğunu, Kamer suresinin 49. ayeti ise her şeyin bir ölçüyle yaratıldığını anlatır.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Âyetel Kürsî’deki “…O’nu ne bir uyuklama tutabilir ne de bir uyku…” ifadesiyle aşağıdakilerden hangisi <b>vurgulanmaktadır</b>?</p>',
        c: ['Allah’ın her şeyi yoktan var ettiği', 'Allah’ın evreni her an gözetip koruduğu', 'İnsanın seçme özgürlüğüne sahip olduğu', 'Evrendeki toplumsal yasaların değişmediği'], a: 'B',
        hint: 'Uyuyan biri neyi yapamaz? Allah’ın uykudan uzak olması neyi gösterir?',
        why: 'Allah’ın uyuklama ve uykudan uzak olması, O’nun acizlikten münezzeh olduğunu ve evreni bir an bile boş bırakmadan gözetip koruduğunu gösterir.' },
      steps: [{ s: 'Son soru! Ayetteki ifadenin anlamını düşün.' }] }
  ]
};
