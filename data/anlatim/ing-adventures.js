/* Adım Adım Anlatım · İngilizce · 6. Ünite Adventures (biçim: tools/ANLATIM.md)
   Altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i>; tools/anlatim_ses.py İngilizce sesle okur. */
(function () {
  var L = {
  title: 'Adventures: Ekstrem Sporlar',
  desc: 'Ekstrem spor adları ve karıştırılan ikililer, ekipman–spor eşleştirme, -ing / -ed sıfatlar, karşılaştırma ve sıfat dereceleri, tercih kalıpları, sevme–sevmeme ifadeleri, dolaylı görüş, macera anlatma, röportajda soru–cevap eşleştirme ve güvenlik uyarıları.',
  ozet: [
    'Hava: skydiving, paragliding, bungee jumping · Su: rafting, canoeing / kayaking, scuba diving · Kara: rock climbing, caving, trekking · Kar: skiing, snowboarding.',
    'skiing (iki kayak + baton) ≠ snowboarding (tek tahta) · rafting (grup, şişme bot) ≠ canoeing (dar tekne) · scuba (tüplü) ≠ free diving (nefes tutarak).',
    'Ekipman: helmet · harness + rope (climbing, bungee) · life jacket + paddle (rafting, canoeing) · parachute (skydiving) · wetsuit, oxygen tank, fins (scuba) · headlamp (caving).',
    '-ing etkinliği anlatır (Skydiving is exciting), -ed kişinin duygusunu (I was excited). breathtaking = nefes kesecek kadar güzel.',
    'safe → safer → the safest · risky → riskier · big → bigger · more / the most dangerous · good → better → the best.',
    'more … than · the most … · not as … as (daha az) · as … as (eşit) · less … than · one of the most … + <b>çoğul isim</b>.',
    'prefer A <b>to</b> B · would rather A <b>than</b> B (yalın fiil) · I’d rather not …',
    'I’m into / keen on / fond of / interested in + V-ing 👍 · I can’t stand… · No way! 👎. Macera anlatırken Past Simple: I was nervous at first, but it turned out to be amazing.',
    'Dolaylı anlam: Nothing beats… (çok seviyor) · It’s not my cup of tea (sevmiyor) · Never again! (pişman) · once-in-a-lifetime (unutulmaz). Fact (bilgi) ≠ opinion (görüş).',
    'Röportaj: How often → sıklık · How long → süre · Why → Because… · What do you need? → ekipman · When did you start? → … ago. Eşleşmeyen soru cevaptır.'
  ],
  scenes: [
    { t: 'Ekstrem sporlar',
      base: '<div class="an-grid"><div class="rv g1"><b>☁ Air</b>skydiving · paragliding · bungee jumping</div><div class="rv g2"><b>🌊 Water</b>rafting · canoeing · scuba diving</div><div class="rv g3"><b>⛰ Land & snow</b>rock climbing · caving · skiing</div></div>',
      steps: [
        { s: 'Altıncı ünite [[Adventures]], yani maceralar. Konumuz ekstrem sporlar: heyecan ve risk.' },
        { s: 'Havada yapılanlar: [[skydiving]] uçaktan atlamak, [[paragliding]] yamaç paraşütü, [[bungee jumping]].', on: '.g1' },
        { s: 'Suda: [[rafting]], [[canoeing]] yani kano, [[scuba diving]] yani tüplü dalış.', on: '.g2' },
        { s: 'Karada ve karda: [[rock climbing]] kaya tırmanışı, [[caving]] mağaracılık, [[skiing]] kayak, [[snowboarding]].', on: '.g3' }
      ] },

    { t: 'Karıştırılan ikililer',
      base: '<table class="an-tbl">' +
        '<tr class="rv c1"><td><b>skiing</b><br><small>iki kayak + baton</small></td><td><b>snowboarding</b><br><small>iki ayak tek tahtada</small></td></tr>' +
        '<tr class="rv c2"><td><b>rafting</b><br><small>grup, şişme bot, hızlı nehir</small></td><td><b>canoeing</b><br><small>1–2 kişilik dar tekne</small></td></tr>' +
        '<tr class="rv c3"><td><b>skydiving</b><br><small>uçaktan atla, paraşüt aç</small></td><td><b>paragliding</b><br><small>yamaçtan koşarak havalan</small></td></tr>' +
        '<tr class="rv c4"><td><b>scuba diving</b><br><small>oksijen tüpüyle</small></td><td><b>free diving</b><br><small>tüpsüz, nefes tutarak</small></td></tr></table>',
      steps: [
        { s: 'Şimdi şuna bir bakalım. LGS bazen sporu adıyla değil, tarifiyle verir. Bu ikilileri ayırabilmelisin.' },
        { s: '[[Skiing]] sporunda iki ayrı kayak ve baton vardır. [[Snowboarding]] sporunda ise iki ayak tek bir tahtadadır.', on: '.c1' },
        { s: '[[Rafting]], bir grubun şişme botla hızlı akan nehirden inmesidir. [[Canoeing]] ise bir iki kişilik dar bir teknede kürek çekmek.', on: '.c2' },
        { s: '[[Skydiving]] sporunda uçaktan atlanır. [[Paragliding]] sporunda ise yamaçtan koşarak havalanılır ve uzun süre süzülünür.', on: '.c3' },
        { s: '[[Scuba diving]] oksijen tüpüyle, [[free diving]] ise nefes tutarak yapılan dalıştır.', on: '.c4' }
      ] },

    { t: 'Sporu tarifinden tanı',
      steps: [{ s: 'LGS sporu adıyla değil, tarifiyle verir. Her tarifi doğru sporla eşleştir. Karıştırılan ikililere dikkat!' }],
      ia: { tip: 'eslestir', q: '<p>Her tarifi sporuyla eşleştir.</p>', solBaslik: 'Tarif', sagBaslik: 'Spor',
        sol: ['two skis and poles', 'one board, both feet', 'a group, a rubber boat', 'jump from a plane', 'run off a hill', 'hold your breath'],
        sag: ['skiing', 'snowboarding', 'rafting', 'skydiving', 'paragliding', 'free diving'],
        hint: 'İkilileri ayır: iki kayak mı, tek tahta mı? Uçaktan mı atlıyor, yamaçtan mı koşuyor? Tüp var mı, nefes mi tutuyor?',
        why: 'İki kayak ve baton [[skiing]], tek tahta [[snowboarding]]. Grup ve şişme bot [[rafting]]. Uçaktan atlamak [[skydiving]], yamaçtan koşmak [[paragliding]]. Nefes tutarak dalmak [[free diving]].' } },

    { t: 'Ekipman',
      base: '<table class="an-tbl"><tr><th>Equipment</th><th>Hangi spor?</th></tr>' +
        '<tr class="rv e1"><td><b>helmet</b> kask</td><td>climbing, rafting, caving</td></tr>' +
        '<tr class="rv e2"><td><b>harness · rope</b> emniyet kemeri · halat</td><td>rock climbing, bungee jumping</td></tr>' +
        '<tr class="rv e3"><td><b>life jacket · paddle</b> can yeleği · kürek</td><td>rafting, canoeing</td></tr>' +
        '<tr class="rv e4"><td><b>parachute</b> paraşüt</td><td>skydiving</td></tr>' +
        '<tr class="rv e5"><td><b>wetsuit · oxygen tank · fins</b></td><td>scuba diving</td></tr>' +
        '<tr class="rv e6"><td><b>headlamp</b> kafa lambası</td><td>caving</td></tr></table>',
      steps: [
        { s: '2024 LGS’de ekipman ile sporu eşleştirmek soruldu. [[Helmet]], yani kask, birçok sporda var.', on: '.e1' },
        { s: '[[Harness]] emniyet kemeri, [[rope]] halat: kaya tırmanışı ve [[bungee jumping]].', on: '.e2' },
        { s: '[[Life jacket]] can yeleği, [[paddle]] kürek: [[rafting]] ve kano.', on: '.e3' },
        { s: '[[Parachute]], paraşüt: [[skydiving]].', on: '.e4' },
        { s: '[[Wetsuit]] dalış elbisesi, [[oxygen tank]] oksijen tüpü, [[fins]] palet: tüplü dalış.', on: '.e5' },
        { s: 'Ve [[headlamp]], kafa lambası. Karanlık mağaralar için, yani [[caving]].', on: '.e6' }
      ] },

    { t: 'Ekipmanı sporuna yerleştir',
      steps: [{ s: 'Altı ekipmanı ait olduğu sporun kutusuna yerleştir. Önce ekipmana, sonra kutusuna dokun.' }],
      ia: { tip: 'grup', q: '<p>Her ekipmanı sporunun kutusuna koy.</p>', gruplar: ['rafting', 'scuba diving', 'skydiving', 'caving'],
        ogeler: [{ m: 'paddle', g: 0 }, { m: 'life jacket', g: 0 }, { m: 'oxygen tank', g: 1 }, { m: 'fins', g: 1 }, { m: 'parachute', g: 2 }, { m: 'headlamp', g: 3 }],
        hint: '[[Paddle]] kürek, [[fins]] palet, [[headlamp]] kafa lambası demek. Karanlık bir yerde hangisine ihtiyaç duyarsın?',
        why: 'Kürek ve can yeleği [[rafting]]. Oksijen tüpü ve palet tüplü dalış. Paraşüt [[skydiving]]. Kafa lambası da karanlık mağaralar için, yani [[caving]].' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>Burak:</b> Before we start, everyone needs a <b>helmet</b>, a <b>life jacket</b> and a <b>paddle</b>. We will go down the river together in a big rubber boat.</p><p>Which activity is Burak talking about?</p>',
        c: ['Rafting', 'Skydiving', 'Scuba diving', 'Caving'], a: 'A',
        hint: 'Can yeleği ve kürek hangi sporda kullanılır? Bir de grup ve şişme bot ipucunu düşün.',
        why: 'Kask, can yeleği ve kürek; bir de grupla şişme botla nehirden inmek. Bu [[rafting]].' },
      steps: [{ s: 'Ekipmanlardan sporu bul.' }] },

    { t: 'Sıfatlar: -ing mi, -ed mi?',
      steps: [
        { s: 'Etkinlikleri anlatan sıfatlar: [[thrilling]], [[exciting]] heyecan verici; [[challenging]] zorlayıcı; [[breathtaking]] nefes kesici.',
          h: '<table class="an-tbl"><tr><th>👍</th><th>👎</th></tr><tr><td>thrilling · exciting · breathtaking · challenging · safe · fun</td><td>dangerous · risky · terrifying · boring · tiring · a waste of money</td></tr></table>' },
        { s: 'Burada dikkat: [[breathtaking]], nefes almayı zorlaştıran değil, nefes kesecek kadar güzel demek.',
          h: '<div class="an-tip"><b>breathtaking</b> = <span class="an-ok-t">nefes kesecek kadar güzel</span> (= stunning, amazing) · <span class="an-bad-t">nefes almayı zorlaştıran</span></div>' },
        { s: 'Şimdi önemli kural: ing ile biten sıfat etkinliği anlatır. [[Skydiving is exciting.]]',
          h: '<div class="an-rule"><b>-ing</b> → şeyin kendisi: Skydiving is <span class="an-w">exciting</span>.<br><b>-ed</b> → kişinin duygusu: I was <span class="an-w">excited</span> before the jump.</div>' },
        { s: 'ed ile biten sıfat ise kişinin duygusunu anlatır: [[I was excited before the jump.]]',
          h: '<svg class="an-svg" viewBox="0 0 340 112" role="img" aria-label="Etkinlik exciting, kişi excited">' +
             '<rect x="6" y="20" width="124" height="50" rx="10" class="boxa"/><text x="68" y="40" font-size="12" font-weight="700" text-anchor="middle">Bungee jumping</text><text x="68" y="60" font-size="13" font-weight="700" text-anchor="middle" class="acc">is exciting</text>' +
             '<path class="st dr ie1" d="M134 45 L204 45"/><path class="st dr ie1" d="M196 38 L205 45 L196 52"/><text x="170" y="34" font-size="11" text-anchor="middle" class="mut rv ie1">so</text>' +
             '<rect x="210" y="20" width="124" height="50" rx="10" class="box rv ie1"/><text x="272" y="40" font-size="12" font-weight="700" text-anchor="middle" class="rv ie1">I was</text><text x="272" y="60" font-size="13" font-weight="700" text-anchor="middle" class="acc rv ie1">excited</text>' +
             '<text x="68" y="92" font-size="11" text-anchor="middle" class="mut">-ing → etkinlik</text><text x="272" y="92" font-size="11" text-anchor="middle" class="mut rv ie1">-ed → kişinin duygusu</text></svg>', on: '.ie1' },
        { s: 'Kişi duyguları için şunlar da çok geçer: [[nervous]] gergin, [[scared]] korkmuş, [[brave]] cesur, [[proud]] gururlu.',
          h: '<div class="an-grid"><div><b>nervous</b>gergin</div><div><b>scared</b>korkmuş</div><div><b>brave</b>cesur</div><div><b>proud</b>gururlu</div><div><b>terrified</b>dehşete düşmüş</div><div><b>bored</b>sıkılmış</div></div>' }
      ] },

    { t: '-ing mi, -ed mi?',
      steps: [{ s: 'Üç boşluğu doldur. Sıfat etkinliği mi anlatıyor, kişinin duygusunu mu? Cümlenin devamına da bak.' }],
      ia: { tip: 'bosluk', q: '<p>Cümleleri doğru sıfatla tamamla.</p>',
        metin: 'Bungee jumping is really [_]. I want to do it again!<br>I was so [_] before the jump that I couldn’t sleep.<br>I felt [_] of myself when I reached the top.',
        secenek: ['exciting', 'excited', 'boring', 'bored', 'proud', 'brave'], cevap: ['exciting', 'excited', 'proud'],
        hint: 'Etkinliği anlatan sıfat ing ile, kişinin duygusu ed ile biter. Son cümlede [[of myself]] ifadesiyle hangi duygu kullanılır?',
        why: '[[Bungee jumping is exciting]]: etkinlik. [[I was excited]]: kişinin duygusu. [[Proud of myself]]: kendimle gurur duydum. [[Brave]] cesur demek ama [[of myself]] ile kullanılmaz.' } },

    { t: 'Karşılaştırma',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Tehlike puanı: hiking 2, rafting 6, skydiving 9">' +
        '<text x="6" y="16" font-size="12" class="mut">Danger (1–10)</text>' +
        '<rect x="96" y="30" width="48" height="24" rx="4" class="box rv k1"/><text x="6" y="47" font-size="13" font-weight="700" class="rv k1">hiking</text><text x="150" y="47" font-size="13" class="rv k1">2</text>' +
        '<rect x="96" y="66" width="144" height="24" rx="4" class="box rv k1"/><text x="6" y="83" font-size="13" font-weight="700" class="rv k1">rafting</text><text x="246" y="83" font-size="13" class="rv k1">6</text>' +
        '<rect x="96" y="102" width="216" height="24" rx="4" class="boxa rv k1"/><text x="6" y="119" font-size="13" font-weight="700" class="rv k1">skydiving</text><text x="318" y="119" font-size="13" class="rv k1">9</text></svg>',
      steps: [
        { s: 'Üç etkinliğin tehlike puanına bakalım: yürüyüş iki, [[rafting]] altı, [[skydiving]] dokuz.', on: '.k1' },
        { s: '[[Rafting is more dangerous than hiking.]] Uzun sıfatlarda [[more]] ve [[than]] kullanılır.',
          h: '<div class="an-ex"><span class="an-l cm1">Rafting is <b>more dangerous than</b> hiking.</span><span class="an-l cm2">Skydiving is <b>the most dangerous</b> of the three.</span><span class="an-l cm3">Hiking is <b>the safest</b>.</span><span class="an-l cm4">Hiking is <b>not as dangerous as</b> rafting.</span></div>' },
        { s: 'En tehlikelisi: [[Skydiving is the most dangerous.]] En güvenlisi: [[Hiking is the safest.]]', mk: '.cm2,.cm3' },
        { s: 'Ve tuzaklı yapı: [[Hiking is not as dangerous as rafting.]] Bu, yürüyüş daha az tehlikeli demek.', mk: '.cm4' },
        { s: 'Eşitlik için [[as tiring as]], iki kat için [[twice as long as]]. Grafik sorularında [[twice]] ve [[the most]] kelimelerini sayıyla kontrol et.',
          h: '<div class="an-tip"><b>as tiring as</b> = eşit · <b>not as … as</b> = daha az · <b>twice as long as</b> = iki katı · <b>the most</b> = en çok</div>' }
      ] },

    { t: 'Puanlarla karşılaştırma',
      steps: [{ s: 'Tehlike puanlarına bakarak her cümleye karar ver: doğru mu, yanlış mı? Sayıları tek tek kontrol et.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Danger points: <b>hiking 2</b> · <b>rafting 6</b> · <b>skydiving 9</b></p>', ifadeler: [
          { m: 'Hiking is not as dangerous as rafting.', d: true, a: '2 < 6: yürüyüş daha az tehlikeli.' },
          { m: 'Rafting is the most dangerous of the three.', d: false, a: 'En tehlikelisi skydiving (9).' },
          { m: 'Rafting is three times as dangerous as hiking.', d: true, a: '6 = 3 × 2.' },
          { m: 'Hiking is as dangerous as skydiving.', d: false, a: 'as … as eşitlik bildirir; 2 ≠ 9.' }],
        hint: '[[Not as dangerous as]] daha az tehlikeli demek, [[as dangerous as]] ise eşit derecede tehlikeli. [[Three times]] için puanları birbirine böl.',
        why: 'Yürüyüş [[rafting]] kadar tehlikeli değil; [[rafting]] ise yürüyüşün tam üç katı tehlikeli. En tehlikelisi [[skydiving]]; yürüyüşle eşit de değil.' } },

    { t: 'Sıfatın dereceleri: -er, more, the most',
      base: '<svg class="an-svg" viewBox="0 0 340 178" role="img" aria-label="Sıfat dereceleri tablosu">' +
        '<text x="52" y="16" font-size="11" text-anchor="middle" class="mut">sıfat</text><text x="148" y="16" font-size="11" text-anchor="middle" class="mut">daha … (than)</text><text x="270" y="16" font-size="11" text-anchor="middle" class="mut">en …</text>' +
        '<g class="rv d1"><rect x="2" y="24" width="336" height="26" rx="6" class="box"/><text x="52" y="42" font-size="12" text-anchor="middle">safe</text><text x="148" y="42" font-size="12" text-anchor="middle">safer</text><text x="270" y="42" font-size="12" font-weight="700" text-anchor="middle" class="acc">the safest</text></g>' +
        '<g class="rv d2"><rect x="2" y="54" width="336" height="26" rx="6" class="box"/><text x="52" y="72" font-size="12" text-anchor="middle">risky</text><text x="148" y="72" font-size="12" text-anchor="middle">riskier</text><text x="270" y="72" font-size="12" font-weight="700" text-anchor="middle" class="acc">the riskiest</text></g>' +
        '<g class="rv d3"><rect x="2" y="84" width="336" height="26" rx="6" class="box"/><text x="52" y="102" font-size="12" text-anchor="middle">big</text><text x="148" y="102" font-size="12" text-anchor="middle">bigger</text><text x="270" y="102" font-size="12" font-weight="700" text-anchor="middle" class="acc">the biggest</text></g>' +
        '<g class="rv d4"><rect x="2" y="114" width="336" height="26" rx="6" class="boxa"/><text x="52" y="132" font-size="12" text-anchor="middle">dangerous</text><text x="148" y="132" font-size="12" text-anchor="middle">more dangerous</text><text x="270" y="132" font-size="12" font-weight="700" text-anchor="middle" class="acc">the most dangerous</text></g>' +
        '<g class="rv d5"><rect x="2" y="144" width="336" height="26" rx="6" class="box"/><text x="52" y="162" font-size="12" text-anchor="middle">good / bad</text><text x="148" y="162" font-size="12" text-anchor="middle">better / worse</text><text x="270" y="162" font-size="12" font-weight="700" text-anchor="middle" class="acc">the best / the worst</text></g></svg>',
      steps: [
        { s: 'Karşılaştırmanın kuralı sıfatın uzunluğuna göre değişir. Kısa sıfat er ve est eki alır: [[safe, safer, the safest]].', on: '.d1' },
        { s: 'y ile biten sıfatta y harfi i olur: [[risky, riskier, the riskiest]]. Tek heceli [[big]] gibi sıfatlarda son harf ikilenir: [[bigger, the biggest]].', on: '.d2,.d3' },
        { s: 'Uzun sıfatlar [[more]] ve [[the most]] alır: [[dangerous, more dangerous, the most dangerous]].', on: '.d4' },
        { s: 'Düzensizleri ezberle: [[good, better, the best]]; [[bad, worse, the worst]].', on: '.d5' },
        { s: 'Bir kalıp daha: [[Base jumping is one of the most dangerous sports.]] [[One of the]] kalıbından sonra isim çoğul olur.',
          h: '<div class="an-trap">one of the most dangerous <b>sports</b> ✓ · one of the most dangerous <span class="an-bad-t">sport</span> ✗</div>' },
        { s: '[[Less]] ise daha az demek: [[Hiking is less expensive than scuba diving.]] Yani yürüyüş daha ucuz.',
          h: '<div class="an-ex"><span class="an-l">Hiking is <b>less expensive than</b> scuba diving. = Scuba diving is <b>more expensive than</b> hiking.</span></div>' }
      ] },

    { t: 'Hatları sırala',
      steps: [{ s: 'Dört [[zip line]] hattı var. Cümlelere göre hatları en kısadan en uzuna sırala. Her cümlede kıyaslanan iki hattı bul.' }],
      ia: { tip: 'sirala', q: '<p>Zip A is <b>200 m</b> long. Zip B is <b>twice as long as</b> Zip A. Zip C is <b>not as long as</b> Zip A. Zip D is <b>longer than</b> Zip B.</p><p>En kısadan en uzuna sırala.</p>', ust: 'en kısa', alt: 'en uzun',
        ogeler: ['Zip C', 'Zip A', 'Zip B', 'Zip D'],
        hint: '[[Not as long as]] daha kısa, [[twice as long as]] iki katı uzun demek. Önce A hattını yerleştir, ötekileri ona göre diz.',
        why: 'C hattı, A hattı kadar uzun değil; yani daha kısa. B hattı A’nın iki katı, dört yüz metre. D hattı ise B’den de uzun. Sıra: C, A, B, D.' } },

    { t: 'Tercih kalıpları',
      steps: [
        { s: 'Tercih bildirirken iki kalıp: [[I prefer rafting to caving.]] [[Prefer]] ile [[to]] gelir.',
          h: '<div class="an-ex"><span class="an-l tc1">I prefer caving <b>to</b> ice climbing. <span class="an-ok-t">✓</span></span><span class="an-l tc2">I prefer caving <span class="an-bad-t">than</span> ice climbing. ✗</span><span class="an-l tc3">I’d rather <b>climb than dive</b>. <span class="an-ok-t">✓</span> · I’d rather <span class="an-bad-t">climbing</span> ✗</span></div>' },
        { s: '[[I’d rather climb than dive.]] [[Would rather]] ile [[than]] gelir ve fiil yalın kalır.', mk: '.tc3' },
        { s: 'Yapmak istemediğimizi de şöyle söyleriz: [[I’d rather not try bungee jumping.]]',
          h: '<div class="an-ex"><span class="an-l">I’d rather <b>not</b> try bungee jumping. → yapmamayı tercih ederim</span></div>' },
        { s: 'Ve unutma, her iki kalıpta da ilk söylenen tercih edilendir.',
          h: '<div class="an-rule">prefer <span class="an-w">A</span> to B · would rather <span class="an-w">A</span> than B → tercih edilen: <b>A</b> (ilk söylenen)</div>' }
      ] },

    { t: 'Hatalı tercih cümleleri',
      steps: [{ s: 'Altı tercih cümlesinden yanlış kurulanları ele. [[Prefer]] ile hangi kelime, [[would rather]] ile hangi kelime geliyordu?' }],
      ia: { tip: 'eleme', q: '<p>Yanlış kurulan cümleleri <b>ele</b>.</p>',
        ogeler: ['I prefer rafting to caving.', 'I prefer caving than diving.', 'I’d rather climb than dive.', 'I’d rather climbing than diving.', 'I’d rather not try it.', 'She prefers skiing to skating.'], ele: [1, 3],
        hint: '[[Prefer]] yanında [[than]] kullanılmaz. Peki [[would rather]] kalıbından sonra fiil hangi biçimde kalıyordu?',
        why: '[[Prefer]] ile [[to]] gelir, [[than]] gelmez. [[Would rather]] ise [[than]] ister ve fiil yalın kalır: [[climb than dive]], ing takısı almaz.' } },

    { t: 'Seviyor mu, sevmiyor mu?',
      base: '<svg class="an-svg" viewBox="0 0 340 176" role="img" aria-label="Dört kişinin konuşma balonları">' +
        '<g class="rv lk1"><rect x="6" y="4" width="236" height="30" rx="10" class="boxa"/><path d="M20 33 L32 33 L16 42 Z" class="boxa"/><text x="16" y="24" font-size="12"><tspan font-weight="700" class="acc">Ece:</tspan> I’m really into paragliding!</text></g>' +
        '<g class="rv lk2"><rect x="98" y="48" width="236" height="30" rx="10" class="box"/><path d="M318 77 L306 77 L324 86 Z" class="box"/><text x="108" y="68" font-size="12"><tspan font-weight="700" class="acc">Jack:</tspan> I can’t stand heights. No way!</text></g>' +
        '<g class="rv lk3"><rect x="6" y="92" width="236" height="30" rx="10" class="boxa"/><path d="M20 121 L32 121 L16 130 Z" class="boxa"/><text x="16" y="112" font-size="12"><tspan font-weight="700" class="acc">Selin:</tspan> I’m keen on rock climbing.</text></g>' +
        '<g class="rv lk3"><rect x="98" y="136" width="236" height="30" rx="10" class="box"/><path d="M318 165 L306 165 L324 174 Z" class="box"/><text x="108" y="156" font-size="12"><tspan font-weight="700" class="acc">Tom:</tspan> I’d rather have a picnic.</text></g>' +
        '<g class="rv lk4"><text x="262" y="25" font-size="16">👍</text><text x="60" y="69" font-size="16">👎</text><text x="262" y="113" font-size="16">👍</text><text x="60" y="157" font-size="16">👎</text></g></svg>',
      steps: [
        { s: 'Sevdiğini söylemenin birçok yolu var. [[I’m really into paragliding!]] Yani yamaç paraşütüne bayılıyor.', on: '.lk1' },
        { s: '[[I can’t stand heights. No way!]] Yüksekliğe hiç dayanamıyor, asla yapmaz. Bu kişi ekstrem sporları sevmiyor.', on: '.lk2' },
        { s: '[[I’m keen on rock climbing.]] Kaya tırmanışına meraklı. Son kişi ise sakin bir piknik tercih ediyor.', on: '.lk3' },
        { s: 'Kim ekstrem sporlarla ilgileniyor? Ece ile Selin. 2026 LGS’de tam böyle bir soru geldi.', on: '.lk4' },
        { s: '[[Into]], [[keen on]], [[fond of]], [[interested in]] kalıplarından sonra fiil ing takısı alır: [[I’m fond of skiing.]]',
          h: '<div class="an-rule">I’m <b>into</b> / <b>keen on</b> / <b>fond of</b> / <b>interested in</b> + <span class="an-w">V-ing</span> / isim 👍<br>I <b>can’t stand</b> + <span class="an-w">V-ing</span> / isim · <b>No way!</b> 👎</div>' }
      ] },

    { t: 'Dolaylı görüş ifadeleri',
      base: '<table class="an-tbl"><tr><th>İfade</th><th>Anlamı</th></tr>' +
        '<tr class="rv d1"><td>Nothing beats rafting!</td><td>👍 hiçbir şey onu geçemez</td></tr>' +
        '<tr class="rv d1"><td>It was a once-in-a-lifetime experience.</td><td>👍 unutulmaz bir deneyim</td></tr>' +
        '<tr class="rv d2"><td>It’s not my cup of tea.</td><td>👎 bana göre değil</td></tr>' +
        '<tr class="rv d2"><td>Never again! / A waste of money.</td><td>👎 pişmanlık</td></tr>' +
        '<tr class="rv d3"><td>I can’t wait to try it.</td><td>👍 sabırsızlanıyor</td></tr></table>',
      steps: [
        { s: 'Bu ünitedeki soruların çoğu bir yorumdan kişinin duygusunu bulmayı ister. Anahtar kelime çoğu zaman doğrudan verilmez.' },
        { s: '[[Nothing beats rafting!]] Yani hiçbir şey bu sporu geçemez. [[It was a once-in-a-lifetime experience.]] Hayatta bir kez yaşanacak bir deneyim.', on: '.d1' },
        { s: 'Olumsuzlar: [[It’s not my cup of tea]], yani bana göre değil. [[Never again!]] Bir daha asla!', on: '.d2' },
        { s: '[[I can’t wait to try it]] ise sabırsızlanıyorum, yani çok istiyor.', on: '.d3' },
        { s: 'Son olarak bilgi ve görüş farkı. [[Scuba divers use oxygen tanks]] bir bilgi. [[It’s the most enjoyable sport]] ise bir görüş.',
          h: '<div class="an-tip"><b>Fact:</b> herkes için doğru bilgi · <b>Opinion:</b> I think, the best, amazing gibi kişisel yargı</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>People wrote comments about their adventure holidays.</p><p><b>Ada:</b> It was a once-in-a-lifetime experience!<br><b>Bora:</b> Nothing beats rafting on the Köprülü River.<br><b>Cem:</b> Never again! It was a waste of money.<br><b>Dila:</b> I can’t wait to try it again next summer.</p><p>Who does <b>NOT</b> recommend the activity?</p>',
        c: ['Ada', 'Bora', 'Cem', 'Dila'], a: 'C',
        hint: 'Bir daha yapmak istemeyen ve parasına yandığını söyleyen kim?',
        why: 'Cem [[Never again!]] ve [[a waste of money]] diyor; yani pişman ve önermiyor. Diğer üçü etkinliği çok sevmiş.' },
      steps: [{ s: 'Dolaylı ifadeleri çöz.' }] },

    { t: 'Bir maceranı anlatmak',
      base: '<svg class="an-svg" viewBox="0 0 340 108" role="img" aria-label="Önce gergin, sırasında heyecan verici, sonra gururlu">' +
        '<path class="st dr ex1" d="M30 44 L310 44"/>' +
        '<g class="rv ex1"><circle cx="60" cy="44" r="8" class="boxa"/><text x="60" y="24" font-size="12" font-weight="700" text-anchor="middle">before</text><text x="60" y="72" font-size="13" font-weight="700" text-anchor="middle" class="acc">nervous</text><text x="60" y="94" font-size="11" text-anchor="middle" class="mut">I was nervous.</text></g>' +
        '<g class="rv ex2"><circle cx="170" cy="44" r="8" class="boxa"/><text x="170" y="24" font-size="12" font-weight="700" text-anchor="middle">during</text><text x="170" y="72" font-size="13" font-weight="700" text-anchor="middle" class="acc">thrilling</text><text x="170" y="94" font-size="11" text-anchor="middle" class="mut">It was thrilling!</text></g>' +
        '<g class="rv ex3"><circle cx="280" cy="44" r="8" class="boxa"/><text x="280" y="24" font-size="12" font-weight="700" text-anchor="middle">after</text><text x="280" y="72" font-size="13" font-weight="700" text-anchor="middle" class="acc">proud</text><text x="280" y="94" font-size="11" text-anchor="middle" class="mut">I felt proud.</text></g></svg>',
      steps: [
        { s: 'Geçmişteki bir maceranı anlatırken geçmiş zaman kullanırsın. Önce duygun: [[I was nervous at first.]]', on: '.ex1' },
        { s: 'Sonra o an: [[It was thrilling!]] Etkinliği anlattığın için ing ile biten sıfat geldi.', on: '.ex2' },
        { s: 'En sonda: [[I felt proud.]] Hepsini şöyle bağlayabilirsin: [[I was nervous at first, but it turned out to be amazing.]]', on: '.ex3' },
        { s: 'Biri sorabilir: [[Have you ever tried rafting?]] Cevap: [[Yes, I tried it last year.]] ya da [[No, this is my first time.]]',
          h: '<div class="an-ex"><span class="an-l"><b>Have you ever tried</b> rafting?</span><span class="an-l">→ Yes, I <b>tried</b> it <b>last year</b>. · No, this is my first time.</span></div>' },
        { s: 'Arkadaşının macera fotoğrafını övmek istersen: [[I think this is one of your greatest photos!]] 2022 LGS’de bu soruldu.',
          h: '<div class="an-tip">“one of your <b>greatest</b> photos” → övgü 👍 · “You look scared in this photo.” → övgü değil</div>' }
      ] },

    { t: 'Röportajda soru–cevap',
      base: '<table class="an-tbl"><tr><th>Soru</th><th>Cevap</th></tr>' +
        '<tr class="rv i1"><td>How often …?</td><td>Twice a week.</td></tr>' +
        '<tr class="rv i2"><td>How long …?</td><td>For two hours.</td></tr>' +
        '<tr class="rv i3"><td>Why …?</td><td>Because it’s thrilling.</td></tr>' +
        '<tr class="rv i4"><td>What do you need?</td><td>A helmet and a rope.</td></tr>' +
        '<tr class="rv i5"><td>When did you start?</td><td>Two years ago.</td></tr></table>',
      steps: [
        { s: 'LGS bir sporcuyla röportaj verip “hangi soru sorulmadı” diye sorabilir. Yol basit: her cevabı bir soruyla eşleştir.' },
        { s: '[[Twice a week]] sıklık, soru [[How often]]. [[For two hours]] süre, soru [[How long]].', on: '.i1,.i2' },
        { s: '[[Because]] ile başlayan cevap [[Why]] sorusunun cevabıdır.', on: '.i3' },
        { s: 'Ekipman sayılıyorsa soru [[What do you need?]] [[Two years ago]] diyorsa soru [[When did you start?]]', on: '.i4,.i5' },
        { s: 'Eşleşmeyen tek soru, cevabın ta kendisi.',
          h: '<div class="an-trap"><b>Which question is NOT answered?</b> → Her cevabı bir soruya bağla; cevabı olmayan soru doğru şıktır.</div>' }
      ] },

    { t: 'Hangi cevap “How long?”',
      steps: [{ s: 'Bir dağcıyla röportajdan dört cevap var. [[How long do you climb each time?]] sorusunun cevabına dokun.' }],
      ia: { tip: 'gorselsec', q: '<p><b>“How long do you climb each time?”</b> Bu sorunun cevabına dokun.</p>', dogru: ['r2'],
        svg: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Röportaj cevapları">' +
          '<g data-b="r1" aria-label="Twice a week"><rect x="10" y="8" width="320" height="40" rx="9" class="box"/><text x="22" y="33" font-size="14">— Twice a week, at weekends.</text></g>' +
          '<g data-b="r2" aria-label="For about three hours"><rect x="10" y="54" width="320" height="40" rx="9" class="box"/><text x="22" y="79" font-size="14">— For about three hours.</text></g>' +
          '<g data-b="r3" aria-label="Because"><rect x="10" y="100" width="320" height="40" rx="9" class="box"/><text x="22" y="125" font-size="14">— Because it’s so thrilling!</text></g>' +
          '<g data-b="r4" aria-label="Two years ago"><rect x="10" y="146" width="320" height="40" rx="9" class="box"/><text x="22" y="171" font-size="14">— I started two years ago.</text></g></svg>',
        hint: '[[How long]] süreyi sorar. Sıklık, sebep ve başlama zamanı bildiren cevaplar başka soruların cevabıdır.',
        why: '[[For about three hours]] bir süre, yani [[How long]]. [[Twice a week]] sıklık, [[because]] sebep, [[two years ago]] ise başlama zamanı bildirir.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>Interview with a caver</b></p><p>— I go caving twice a month.<br>— Because I love exploring places that nobody has seen.<br>— A helmet with a headlamp, gloves and strong boots.</p><p>Which question is <b>NOT</b> answered in the interview?</p>',
        c: ['How often do you go caving?', 'Why do you like caving?', 'What equipment do you need?', 'When did you start caving?'], a: 'D',
        hint: 'Üç cevabı tek tek eşleştir: sıklık, sebep, ekipman. Hangi soruya karşılık gelen bir cevap yok?',
        why: '[[Twice a month]] sıklık, [[Because]] sebep, kask ve eldiven de ekipman. Ama ne zaman başladığına dair bir cevap yok, yani [[ago]] ya da bir tarih geçmiyor.' },
      steps: [{ s: 'Her cevabı bir soruya bağla.' }] },

    { t: 'Güvenlik ve uyarı',
      steps: [
        { s: 'Ekstrem sporlarda kurallar çok önemli. [[You must wear a life jacket]]: zorunlu.',
          h: '<div class="an-ex"><span class="an-l"><b>must / have to:</b> You must wear a life jacket.</span><span class="an-l gv2"><b>mustn’t:</b> You mustn’t dive alone.</span><span class="an-l gv2"><b>should:</b> Beginners should start with an instructor.</span></div>' },
        { s: '[[You mustn’t dive alone]]: yasak. [[Beginners should start with an instructor]]: tavsiye.', mk: '.gv2' },
        { s: 'Uyarılar da dolaylı gelebilir. [[Did you check your harness twice?]] Bu bir soru gibi ama aslında bir uyarı.',
          h: '<div class="an-trap">“Did you check your harness twice?” → <b>uyarı</b> · <span class="gv4">“I wish I could climb like you!” → <b>hayranlık</b></span></div>' },
        { s: '[[I wish I could climb like you!]] ise hayranlık bildirir. Konuşmacının duygusunu cümlenin bütününden çıkar.', mk: '.gv4' }
      ] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. Sporu tarifinden ve ekipmanından tanı: kürek ve can yeleği [[rafting]], paraşüt [[skydiving]], kafa lambası [[caving]].' },
        { s: 'ing ile biten sıfat etkinliği, ed ile biten kişinin duygusunu anlatır. [[Breathtaking]] çok güzel demek.' },
        { s: '[[Prefer]] ile [[to]], [[would rather]] ile [[than]]. Röportajda her cevabı bir soruya bağla.' },
        { s: '[[Nothing beats]] çok sevmek, [[Never again]] pişmanlık. Bu macerayı da tamamladın, tebrikler!' }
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
  (window.LGS_AN = window.LGS_AN || {})['ing-adventures'] = L;
})();
