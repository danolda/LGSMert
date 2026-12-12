/* Adım Adım Anlatım · İngilizce · 1. Ünite Friendship (biçim: tools/ANLATIM.md)
   Anlatım Türkçe; altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i> olur ve
   tools/anlatim_ses.py onu İngilizce sesle (en-US-AndrewNeural) okur. */
(function () {
  var L = {
  title: 'Friendship: Davet, Kabul, Ret ve Kişilik',
  desc: 'Davet etme, kabul ve ret kalıpları, mazeret bildirme, iyi ve kötü arkadaş sıfatları, davetiye kartı okuma ve LGS’nin “Why not?” tuzağı.',
  ozet: [
    'Davet: <b>Would you like to / Do you want to / Let’s / Why don’t we / Shall we</b> + yalın fiil; <b>How about / What about / Do you fancy</b> + V-ing (ya da isim).',
    'Kabul: Sure! · Count me in! · That sounds great! · I’d love to. · <b>Yeah, why not?</b> · <b>I can’t refuse this offer!</b> (olumsuz görünür ama kabuldür).',
    'Ret: Sorry, I can’t. · I’m afraid I can’t. · <b>I’d love to / It would be great / I wish I could, but…</b> → karar <b>but</b>’tan sonra. Mazeret: I have to… / I’m going to… / My parents won’t let me. Teklife ret: No, thanks. I’m full. · I’m stuffed.',
    'Kabulden sonra ayrıntı: <b>Where</b> shall we meet? (yer) · <b>What time</b>? (saat) · <b>When</b>? (gün).',
    'Olumlu: trustworthy, reliable, supportive, honest, generous, laid-back, tactful, determined, understanding. Olumsuz: selfish, stubborn, arrogant, two-faced, bad-tempered, jealous, mean, unreliable.',
    '“never tells my secrets”, “doesn’t forget my birthday”, “never gives up” olumsuz yapılı ama <b>olumlu</b> anlamlıdır.',
    'back up = support · count on = rely on = trust · get on well with = get along with · have a lot in common = share interests.',
    'Davetiye: When (tarih/saat), Where (yer), How much (ücret), Who (gönderen/davetli), reply by (son cevap günü). Kartta yazmayan bilgi sorulamaz.'
  ],
  scenes: [
    { t: 'Friendship ünitesinde neler var?',
      base: '<div class="an-grid"><div class="rv g1"><b>Davet · Kabul · Ret</b>Would you like to…? / Sure! / Sorry, I can’t.</div><div class="rv g2"><b>Kişilik</b>reliable, selfish, generous…</div><div class="rv g3"><b>Davetiye kartı</b>When? Where? How much?</div></div>',
      steps: [
        { s: 'Merhaba! İngilizcenin ilk ünitesi [[Friendship]], yani arkadaşlık. LGS’de en çok soru gelen ünite de bu.' },
        { s: 'Üç ana konumuz var. Birincisi, birini davet etmek ve gelen daveti kabul ya da reddetmek.', on: '.g1' },
        { s: 'İkincisi, arkadaşlarımızı anlatan kişilik sıfatları: iyi arkadaş mı, kötü arkadaş mı?', on: '.g2' },
        { s: 'Üçüncüsü de davetiye kartı okumak. Hadi en çok sorulandan, davet kalıplarından başlayalım.', on: '.g3' }
      ] },

    { t: 'Davet etme kalıpları',
      base: '<table class="an-tbl"><tr><th>Kalıp</th><th>Örnek</th></tr>' +
        '<tr class="rv d1"><td><b>Would you like to</b> …?</td><td>Would you like to come to my party?</td></tr>' +
        '<tr class="rv d2"><td><b>Do you want to</b> …?</td><td>Do you want to play chess?</td></tr>' +
        '<tr class="rv d3"><td><b>Let’s</b> … / <b>Shall we</b> …?</td><td>Let’s go to the cinema.</td></tr>' +
        '<tr class="rv d4"><td><b>Why don’t we</b> …?</td><td>Why don’t we have a picnic?</td></tr>' +
        '<tr class="rv d5"><td><b>How about / What about</b> …?</td><td>How about going bowling?</td></tr>' +
        '<tr class="rv d6"><td><b>Are you free</b> …?</td><td>Are you free on Saturday?</td></tr></table>',
      steps: [
        { s: 'Birini bir etkinliğe çağırırken en kibar kalıp şu: [[Would you like to come to my party?]]', on: '.d1' },
        { s: 'Daha samimi hâli [[Do you want to play chess?]] Yani “satranç oynamak ister misin?”', on: '.d2' },
        { s: '[[Let’s]] “hadi yapalım” demek. [[Shall we]] ise “yapalım mı” diye sorar.', on: '.d3' },
        { s: '[[Why don’t we have a picnic?]] Bu soru gibi görünür ama aslında bir öneridir: “Hadi piknik yapalım.”', on: '.d4' },
        { s: '[[How about going bowling?]] Yani “[[bowling]] oynamaya gitsek mi, ne dersin?” Bunun fiil biçimine birazdan çok dikkat edeceğiz.', on: '.d5' },
        { s: 'Bir de önce müsait mi diye sorarız: [[Are you free on Saturday?]]', on: '.d6' }
      ] },

    { t: 'Fiil yalın mı, -ing mi?',
      steps: [
        { s: 'Şimdi küçük ama önemli bir kural. Bazı kalıplardan sonra fiil yalın gelir.',
          h: '<div class="an-rule"><b>Would you like to · Do you want to · Let’s · Why don’t we · Shall we</b> + <b>yalın fiil</b><br><small>Would you like to <span class="an-w">watch</span> a film? · Let’s <span class="an-w">go</span> swimming.</small></div>' },
        { s: 'Mesela [[Would you like to watch a film?]] Burada [[watch]] yalın hâlde.' },
        { s: '[[How about]] ve [[What about]] ise fiile ing takısı ister. Ya da arkasından direkt bir isim gelir.',
          h: '<div class="an-rule"><b>How about · What about</b> + <b>fiil-ing</b> ya da <b>isim</b><br><small>How about <span class="an-w">going</span> to the cinema? · What about <span class="an-w">a pizza</span>?</small></div>' },
        { s: 'Yani [[How about going to the cinema?]] doğru; ama [[how about go]] yanlış olur.',
          h: '<div class="an-ex"><span class="an-l"><span class="an-ok-t">How about going to the cinema?</span> ✓</span><span class="an-l"><span class="an-bad-t">How about go to the cinema?</span> ✗</span></div>' },
        { s: 'Bir kalıp daha: [[Do you fancy joining us?]] Yani “bize katılmaya ne dersin?” [[Fancy]] da tıpkı [[How about]] gibi ing takısı ister.',
          h: '<div class="an-tip"><b>Do you fancy</b> + fiil-ing? · Do you fancy <span class="an-w">joining</span> us? · Do you fancy <span class="an-w">going</span> skating?</div>' }
      ] },

    { t: 'Kalıbı tamamla: yalın mı, -ing mi?',
      steps: [{ s: 'Üç davet cümlesini tamamla. Önce boşluğa, sonra karta dokun. Kalıba bak: fiil yalın mı kalıyor, ing takısı mı alıyor?' }],
      ia: { tip: 'bosluk', q: '<p>Davet cümlelerini doğru fiil biçimiyle tamamla.</p>',
        metin: 'How about [_] to the cinema?<br>Would you like to [_] a film?<br>Why don’t we [_] a picnic?',
        secenek: ['going', 'go', 'watch', 'watching', 'have', 'having'], cevap: ['going', 'watch', 'have'],
        hint: 'Üç kalıptan yalnızca biri ing takısı istiyordu. Hangisiydi? Diğer ikisinde fiil yalın kalır.',
        why: '[[How about going]] doğru, çünkü [[How about]] ing ister. [[Would you like to watch]] ve [[Why don’t we have]] ise yalın fiille kurulur.' } },

    { t: 'Daveti kabul etmek',
      base: '<div class="an-grid"><div class="rv k1"><b>Sure!</b>Tabii!</div><div class="rv k1"><b>Of course!</b>Elbette!</div><div class="rv k1"><b>I’d love to.</b>Çok isterim.</div>' +
        '<div class="rv k2"><b>Count me in!</b>Beni de say!</div><div class="rv k2"><b>That sounds great!</b>Harika olur!</div><div class="rv k2"><b>I’ll be there.</b>Orada olacağım.</div>' +
        '<div class="rv k3"><b>Yeah, why not?</b>Neden olmasın?</div><div class="rv k3"><b>I can’t refuse!</b>Reddedemem!</div><div class="rv k3"><b>Nothing better to do</b>Daha iyi işim yok</div></div>',
      steps: [
        { s: 'Davet geldi, gitmek istiyoruz. En basit cevaplar: [[Sure!]] [[Of course!]] ve [[I’d love to.]]', on: '.k1' },
        { s: 'Biraz daha coşkulu olanlar: [[Count me in!]] yani “beni de say”, [[That sounds great!]] ve [[I’ll be there.]]', on: '.k2' },
        { s: 'Şimdi şu üçüne çok dikkat et. [[Yeah, why not?]] [[I can’t refuse this offer!]] ve [[I have nothing better to do.]]', on: '.k3', mk: '.k3' },
        { s: 'İçlerinde [[not]] ya da [[can’t]] geçiyor diye ret sanma. Üçü de kabul cümlesi.' }
      ] },

    { t: 'Reddetmek ve mazeret bildirmek',
      steps: [
        { s: 'Gelemeyeceksek kibarca reddederiz: [[Sorry, I can’t.]] ya da [[I’m afraid I can’t.]]',
          h: '<div class="an-rule"><b>Ret:</b> Sorry, I can’t. · I’m afraid I can’t. · Maybe another time. · <b>I’d love to, but…</b></div>' },
        { s: 'Genelde arkasından bir mazeret gelir. Mazeretin fiillerine bak: zorunluluk, plan ya da aile izni.',
          h: '<div class="an-ex"><span class="an-l">I <span class="an-w">have to</span> study for my exam. <small>(zorunluluk)</small></span><span class="an-l">I’m <span class="an-w">going to</span> visit my grandparents. <small>(plan)</small></span><span class="an-l">My parents <span class="an-w">won’t let me</span>. <small>(aile izin vermiyor)</small></span></div>' },
        { s: 'Mesela [[I have to study for my exam.]] Ya da [[My parents won’t let me.]]' },
        { s: 'Ve en meşhuru: [[I’d love to, but I have a dentist appointment.]] “Çok isterdim ama” diye başlıyor.' },
        { s: 'Burada [[I’d love to]] ile başlıyor diye kabul sanma. Arkasından [[but]] geliyorsa bu bir ret.',
          h: '<div class="an-trap"><b>I’d love to, but…</b> = RET + mazeret<br><b>Yeah, why not?</b> · <b>I can’t refuse!</b> = KABUL</div>' }
      ] },

    { t: 'Ret cümlesinin yapısı',
      base: '<svg class="an-svg" viewBox="0 0 340 236" role="img" aria-label="Ret cümlesi: nazik giriş, but, mazeret">' +
        '<rect x="4" y="8" width="118" height="70" rx="10" class="boxa rv r1"/>' +
        '<text x="63" y="30" font-size="12" text-anchor="middle" class="rv r1">I’d love to,</text>' +
        '<text x="63" y="48" font-size="12" text-anchor="middle" class="rv r1">It would be great,</text>' +
        '<text x="63" y="66" font-size="12" text-anchor="middle" class="rv r1">I wish I could,</text>' +
        '<text x="63" y="94" font-size="11" text-anchor="middle" class="mut rv r1">nazik giriş</text>' +
        '<text x="129" y="49" font-size="16" text-anchor="middle" class="mut rv r2">+</text>' +
        '<rect x="136" y="24" width="48" height="38" rx="10" class="boxa rv r2"/>' +
        '<text x="160" y="49" font-size="16" text-anchor="middle" font-weight="700" class="acc rv r2">but</text>' +
        '<text x="160" y="94" font-size="11" text-anchor="middle" class="acc rv r2">asıl karar</text>' +
        '<text x="192" y="49" font-size="16" text-anchor="middle" class="mut rv r3">+</text>' +
        '<rect x="200" y="8" width="136" height="70" rx="10" class="box rv r3"/>' +
        '<text x="268" y="30" font-size="12" text-anchor="middle" class="rv r3">I have to study.</text>' +
        '<text x="268" y="48" font-size="12" text-anchor="middle" class="rv r3">my cousin is coming.</text>' +
        '<text x="268" y="66" font-size="12" text-anchor="middle" class="rv r3">I’m busy.</text>' +
        '<text x="268" y="94" font-size="11" text-anchor="middle" class="mut rv r3">mazeret (sebep)</text>' +
        '<rect x="4" y="110" width="332" height="50" rx="10" class="box rv r4"/>' +
        '<text x="14" y="131" font-size="12.5" class="rv r4">I’d love to come, but I have to study.</text>' +
        '<text x="14" y="150" font-size="11.5" class="acc rv r4">→ ret + mazeret var</text>' +
        '<rect x="4" y="170" width="332" height="50" rx="10" class="box rv r5"/>' +
        '<text x="14" y="191" font-size="12" class="rv r5">I love rock music, but I can’t join you tonight.</text>' +
        '<text x="14" y="210" font-size="11.5" class="acc rv r5 r5m">→ ret var ama mazeret YOK!</text></svg>',
      steps: [
        { s: 'LGS’nin sevdiği ret cümleleri hep aynı yapıda kurulur. Önce nazik bir giriş: [[I’d love to]], [[It would be great]] ya da [[I wish I could]].', on: '.r1' },
        { s: 'Sonra [[but]] gelir. Cümlenin asıl kararı her zaman [[but]] kelimesinden sonradır.', on: '.r2' },
        { s: 'En sonda da mazeret, yani sebep: [[I have to study]], [[my cousin is coming]], [[I’m busy]].', on: '.r3' },
        { s: '[[I’d love to come, but I have to study.]] Bu cümle hem daveti reddediyor hem de bir sebep veriyor.', on: '.r4' },
        { s: 'Ama şuna dikkat: [[I love rock music, but I can’t join you tonight.]] Ret var, sebep yok. LGS tam olarak bunu sordu.', on: '.r5', mk: '.r5m' },
        { s: 'Yemek teklifine ret de var: [[No, thanks. I’m full.]] ya da [[I’m stuffed.]] İkisi de “tokum” demek.',
          h: '<div class="an-tip"><b>No, thanks. I’m full.</b> = <b>I’m stuffed.</b> → teklifi kibarca reddetmek (tokum)</div>' }
      ] },

    { t: 'Kabul mü, ret mi?',
      steps: [{ s: 'Sekiz cevabı iki kutuya ayır: daveti kabul edenler ve reddedenler. Önce cevaba, sonra kutusuna dokun.' }],
      ia: { tip: 'grup', q: '<p>“Would you like to come to my party?” sorusuna verilen cevapları ayır.</p>',
        gruplar: ['Kabul ✓', 'Ret ✗'],
        ogeler: [{ m: 'Count me in!', g: 0 }, { m: 'Yeah, why not?', g: 0 }, { m: 'I can’t refuse!', g: 0 }, { m: 'Nothing better to do!', g: 0 },
          { m: 'I’d love to, but…', g: 1 }, { m: 'I’m afraid I can’t.', g: 1 }, { m: 'Maybe another time.', g: 1 }, { m: 'My parents won’t let me.', g: 1 }],
        hint: 'İçinde [[not]] ya da [[can’t]] geçiyor diye hemen ret deme. Arkasından [[but]] gelen cevaba da dikkat et.',
        why: '[[Why not?]], [[I can’t refuse]] ve [[nothing better to do]] olumsuz görünür ama kabuldür. [[I’d love to, but]] ise mazeretli bir ret.' } },

    { t: 'Kabulden sonra: ayrıntı sormak',
      base: '<svg class="an-svg" viewBox="0 0 340 232" role="img" aria-label="Mark ile Sarah arasında davet diyaloğu">' +
        '<rect x="4" y="6" width="252" height="46" rx="12" class="box rv b1"/><polygon points="16,52 30,52 14,62" class="box rv b1"/>' +
        '<text x="14" y="25" font-size="12.5" class="rv b1"><tspan class="acc" font-weight="700">Mark:</tspan> I’m going to the cinema with</text>' +
        '<text x="14" y="43" font-size="12.5" class="rv b1">my sister. Would you like to come?</text>' +
        '<rect x="84" y="68" width="252" height="30" rx="12" class="boxa rv b2"/><polygon points="310,98 324,98 326,108" class="boxa rv b2"/>' +
        '<text x="94" y="88" font-size="12" class="rv b2"><tspan class="acc" font-weight="700">Sarah:</tspan> Why not? Where shall we meet?</text>' +
        '<rect x="4" y="114" width="212" height="30" rx="12" class="box rv b3"/><polygon points="16,144 30,144 14,154" class="box rv b3"/>' +
        '<text x="14" y="134" font-size="12.5" class="rv b3"><tspan class="acc" font-weight="700">Mark:</tspan> In front of the cinema.</text>' +
        '<rect x="124" y="158" width="212" height="30" rx="12" class="boxa rv b4"/><polygon points="310,188 324,188 326,198" class="boxa rv b4"/>' +
        '<text x="134" y="178" font-size="12.5" class="rv b4"><tspan class="acc" font-weight="700">Sarah:</tspan> Great! What time?</text>' +
        '<rect x="4" y="198" width="212" height="30" rx="12" class="box rv b4"/>' +
        '<text x="14" y="218" font-size="12.5" class="rv b4"><tspan class="acc" font-weight="700">Mark:</tspan> At three. See you!</text></svg>',
      steps: [
        { s: 'Daveti kabul eden kişi genelde hemen ayrıntı sorar. Mark, Sarah’yı kız kardeşiyle birlikte sinemaya çağırıyor.', on: '.b1' },
        { s: 'Sarah kabul ediyor ve soruyor: [[Why not? Where shall we meet?]] Yani “neden olmasın, nerede buluşalım?”', on: '.b2' },
        { s: 'Mark’ın cevabı bir yer: [[In front of the cinema.]] Sinemanın önünde.', on: '.b3' },
        { s: 'Saati sormak için [[What time?]] denir. Cevap da bir saat: [[At three.]]', on: '.b4' },
        { s: 'LGS soruyu boş bırakıp cevabı verir. Cevap bir yer ise soru [[Where]], bir saat ise [[What time]], bir gün ise [[When]] ile kurulur.',
          h: '<table class="an-tbl"><tr><th>Cevap</th><th>Soru</th></tr><tr><td>In front of the cinema.</td><td><b>Where</b> shall we meet?</td></tr><tr><td>At 3 p.m.</td><td><b>What time</b> shall we meet?</td></tr><tr><td>On Saturday.</td><td><b>When</b> is the party?</td></tr></table>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p><b>Ece:</b> Would you like to come to my birthday party on Saturday?</p>' +
           '<p><b>Ali:</b> Yeah, why not? &nbsp;<b>Zeynep:</b> I’d love to, but I have to visit my aunt. &nbsp;<b>Can:</b> I’m afraid I can’t come. &nbsp;<b>Deniz:</b> I can’t refuse your invitation!</p>' +
           '<p>Which friend <b>refuses</b> the invitation <b>without giving an excuse</b>?</p>',
        c: ['Can', 'Ali', 'Zeynep', 'Deniz'], a: 'A',
        hint: 'Önce kabul edenleri ele: [[Why not?]] ve [[I can’t refuse]] kabuldür. Kalan iki kişiden hangisi sebep söylemiyor?',
        why: 'Ali ve Deniz kabul ediyor. Zeynep reddediyor ama halasını ziyaret edeceğini söylüyor. Can ise [[I’m afraid I can’t come]] deyip hiçbir sebep vermiyor.' },
      steps: [{ s: 'Sıra sende. Dört arkadaşın cevabını oku, şıkkı seç ve İşaretle’ye bas.' }] },

    { t: 'İyi arkadaşın sıfatları',
      base: '<table class="an-tbl"><tr><th>Sıfat</th><th>LGS’de verilen tanım</th></tr>' +
        '<tr class="rv p1"><td><b>trustworthy / reliable</b><br><small>güvenilir</small></td><td>keeps secrets, you can count on him</td></tr>' +
        '<tr class="rv p2"><td><b>supportive</b><br><small>destekleyici</small></td><td>always backs me up, helps me when I’m in trouble</td></tr>' +
        '<tr class="rv p3"><td><b>honest</b><br><small>dürüst</small></td><td>always tells the truth, never lies</td></tr>' +
        '<tr class="rv p4"><td><b>generous</b><br><small>cömert</small></td><td>likes sharing things with friends</td></tr>' +
        '<tr class="rv p5"><td><b>laid-back · tactful · determined</b></td><td>calm · careful not to hurt others · never gives up</td></tr></table>',
      steps: [
        { s: 'LGS sıfatın kendisini nadiren verir. Metinde tanımını verir, şıklarda sıfatı sorar. O yüzden tanımlarla öğrenelim.' },
        { s: '[[Trustworthy]] ya da [[reliable]]: güvenilir. Sır tutar, ona güvenebilirsin.', on: '.p1' },
        { s: '[[Supportive]]: destekleyici. Başın dertteyken sana arka çıkar.', on: '.p2' },
        { s: '[[Honest]]: dürüst. Hep doğruyu söyler, asla yalan söylemez.', on: '.p3' },
        { s: '[[Generous]]: cömert. Eşyasını, yiyeceğini arkadaşlarıyla paylaşmayı sever.', on: '.p4' },
        { s: 'Bir de [[laid-back]] yani rahat ve sakin; [[tactful]] yani kimseyi kırmamaya özen gösteren; [[determined]] yani asla pes etmeyen.', on: '.p5' }
      ] },

    { t: 'Sıfatı tanımıyla eşleştir',
      steps: [{ s: 'LGS gibi düşün: tanımı oku, sıfatı bul. Her sıfatı onu anlatan tanımla eşleştir.' }],
      ia: { tip: 'eslestir', q: '<p>Her sıfatı LGS’deki tanımıyla eşleştir.</p>', solBaslik: 'Sıfat', sagBaslik: 'Tanım',
        sol: ['trustworthy', 'supportive', 'generous', 'tactful', 'determined'],
        sag: ['keeps my secrets', 'always backs me up', 'loves sharing', 'never hurts feelings', 'never gives up'],
        hint: '[[Back up]] arka çıkmak, [[share]] paylaşmak demek. Kimseyi kırmamaya özen gösteren kişiyi anlatan sıfat hangisiydi?',
        why: '[[Trustworthy]] sır tutar, [[supportive]] arka çıkar, [[generous]] paylaşır, [[tactful]] kimseyi kırmaz, [[determined]] asla pes etmez.' } },

    { t: 'Kötü arkadaşın sıfatları',
      base: '<div class="an-grid"><div class="rv n1"><b>selfish</b>only thinks about himself</div><div class="rv n1"><b>stubborn</b>never changes his mind</div><div class="rv n1"><b>arrogant</b>thinks he is better than others</div>' +
        '<div class="rv n2"><b>two-faced</b>does things behind your back</div><div class="rv n2"><b>bad-tempered</b>gets angry easily</div><div class="rv n2"><b>jealous</b>unhappy when friends succeed</div>' +
        '<div class="rv n3"><b>mean</b>hates sharing</div><div class="rv n3"><b>unreliable</b>shares your secrets</div><div class="rv n3"><b>rude</b>not polite</div></div>',
      steps: [
        { s: 'Şimdi de kaçınacağımız arkadaşlar. [[Selfish]]: bencil, sadece kendini düşünür. [[Stubborn]]: inatçı. [[Arrogant]]: kibirli.', on: '.n1' },
        { s: '[[Two-faced]]: ikiyüzlü, arkandan iş çevirir. [[Bad-tempered]]: çabuk sinirlenir. [[Jealous]]: kıskanç.', on: '.n2' },
        { s: '[[Mean]]: cimri ya da kaba. [[Unreliable]]: güvenilmez, sırlarını başkasına anlatır.', on: '.n3' }
      ] },

    { t: 'Kötü arkadaşı ele',
      steps: [{ s: 'Sekiz sıfattan kötü arkadaşı anlatanları ele. Geriye yalnızca iyi bir arkadaşın sıfatları kalsın.' }],
      ia: { tip: 'eleme', q: '<p>Kötü arkadaşı anlatan sıfatları <b>ele</b>.</p>',
        ogeler: ['reliable', 'selfish', 'laid-back', 'two-faced', 'honest', 'stubborn', 'generous', 'mean'], ele: [1, 3, 5, 7],
        hint: 'Emin olamadığın sıfatın tanımını hatırla: [[laid-back]] sakin ve rahat biri, [[mean]] ise paylaşmayı sevmeyen biri.',
        why: '[[Selfish]] bencil, [[two-faced]] ikiyüzlü, [[stubborn]] inatçı, [[mean]] cimri. Kalanlar güvenilir, rahat, dürüst ve cömert arkadaşlar.' } },

    { t: 'Tuzak: olumsuz cümle, olumlu anlam',
      steps: [
        { s: 'Şimdi burada çok dikkat et. LGS’de en sık düşülen tuzaklardan biri bu.' },
        { s: '[[She never tells my secrets to anyone.]] Cümlede [[never]] var ama anlam çok olumlu. Bu kişi güvenilir.',
          h: '<svg class="an-svg" viewBox="0 0 340 180" role="img" aria-label="Olumsuz yapılı cümleler ve anlamları">' +
             '<rect x="4" y="4" width="200" height="36" rx="9" class="box rv t1"/><text x="12" y="27" font-size="12" class="rv t1">She <tspan class="acc" font-weight="700">never</tspan> tells my secrets.</text><path class="st dr t1" d="M208 22 h14 m-6 -5 l6 5 l-6 5"/><text x="228" y="27" font-size="12.5" font-weight="700" class="rv t1">trustworthy 👍</text>' +
             '<rect x="4" y="48" width="200" height="36" rx="9" class="box rv t2"/><text x="12" y="71" font-size="12" class="rv t2">He <tspan class="acc" font-weight="700">doesn’t</tspan> forget my birthday.</text><path class="st dr t2" d="M208 66 h14 m-6 -5 l6 5 l-6 5"/><text x="228" y="71" font-size="12.5" font-weight="700" class="rv t2">caring 👍</text>' +
             '<rect x="4" y="92" width="200" height="36" rx="9" class="box rv t3"/><text x="12" y="115" font-size="12" class="rv t3">She <tspan class="acc" font-weight="700">never</tspan> gives up.</text><path class="st dr t3" d="M208 110 h14 m-6 -5 l6 5 l-6 5"/><text x="228" y="115" font-size="12.5" font-weight="700" class="rv t3">determined 👍</text>' +
             '<rect x="4" y="136" width="200" height="36" rx="9" class="box rv t4"/><text x="12" y="159" font-size="12" class="rv t4">He <tspan class="acc" font-weight="700">never</tspan> keeps his promises.</text><path class="st dr t4" d="M208 154 h14 m-6 -5 l6 5 l-6 5"/><text x="228" y="159" font-size="12.5" font-weight="700" class="rv t4 t4m">unreliable 👎</text>' + '</svg>', on: '.t1' },
        { s: '[[He doesn’t forget my birthday.]] Doğum günümü unutmuyor. Yine olumlu.', on: '.t2' },
        { s: '[[She never gives up.]] Asla pes etmiyor. Bu da kararlı, yani [[determined]].', on: '.t3' },
        { s: 'Ama [[He never keeps his promises.]] Sözünü hiç tutmuyor. İşte bu olumsuz. Kelimeye değil, anlamın tamamına bak.', on: '.t4', mk: '.t4m' }
      ] },

    { t: 'Olumsuz cümle tuzağı',
      steps: [{ s: 'Her cümle için yorumun doğru olup olmadığına karar ver. Kelimeye değil, anlamın tamamına bak.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Cümle ile yorumu uyuşuyor mu?</p>', ifadeler: [
          { m: '“He never lies to me.” → Arkadaşı dürüst.', d: true, a: 'Asla yalan söylemiyor: honest 👍' },
          { m: '“She doesn’t forget my birthday.” → Olumsuz bir özellik.', d: false, a: 'Doğum gününü unutmuyor: ilgili, yani olumlu.' },
          { m: '“She never shares her snacks.” → Arkadaşı cömert.', d: false, a: 'Paylaşmıyor: mean ya da selfish 👎' },
          { m: '“He always talks behind my back.” → Arkadaşı ikiyüzlü.', d: true, a: 'Arkandan konuşuyor: two-faced 👎' }],
        hint: '[[Never]] ya da [[doesn’t]] görünce hemen olumsuz deme. Yapılmayan şey iyi bir şey mi, kötü bir şey mi?',
        why: 'Yalan söylememek ve doğum gününü unutmamak olumlu. Atıştırmalığını paylaşmamak ve arkadan konuşmak ise olumsuz. Anlamın tamamına baktın, aferin!' } },

    { t: 'Eş anlamlı ifadeler',
      steps: [
        { s: 'Şıklar genelde aynı şeyi farklı kelimelerle söyler. Bu eşleşmeleri bilirsen soru çok kolaylaşır.',
          h: '<svg class="an-svg" viewBox="0 0 340 222" role="img" aria-label="Eş anlamlı ifadeler">' +
             '<rect x="4" y="4" width="150" height="36" rx="9" class="boxa rv e1"/><text x="79" y="27" font-size="12.5" text-anchor="middle" font-weight="700" class="rv e1">back up</text><path class="st dr e1" d="M160 22 h18 m-6 -5 l6 5 l-6 5"/><text x="186" y="27" font-size="12.5" class="rv e1">= support · help</text>' +
             '<rect x="4" y="48" width="150" height="36" rx="9" class="boxa rv e2"/><text x="79" y="71" font-size="12.5" text-anchor="middle" font-weight="700" class="rv e2">count on</text><path class="st dr e2" d="M160 66 h18 m-6 -5 l6 5 l-6 5"/><text x="186" y="63" font-size="12.5" class="rv e2">= rely on · depend on</text><text x="186" y="79" font-size="12.5" class="rv e2">= trust</text>' +
             '<rect x="4" y="92" width="150" height="36" rx="9" class="boxa rv e3"/><text x="79" y="115" font-size="12.5" text-anchor="middle" font-weight="700" class="rv e3">get on well with</text><path class="st dr e3" d="M160 110 h18 m-6 -5 l6 5 l-6 5"/><text x="186" y="115" font-size="12.5" class="rv e3">= get along with</text>' +
             '<rect x="4" y="136" width="150" height="36" rx="9" class="boxa rv e4"/><text x="79" y="159" font-size="12" text-anchor="middle" font-weight="700" class="rv e4">have a lot in common</text><path class="st dr e4" d="M160 154 h18 m-6 -5 l6 5 l-6 5"/><text x="186" y="151" font-size="12.5" class="rv e4">= share similar</text><text x="198" y="167" font-size="12.5" class="rv e4">interests</text>' +
             '<rect x="4" y="180" width="150" height="36" rx="9" class="boxa rv e5"/><text x="79" y="203" font-size="12.5" text-anchor="middle" font-weight="700" class="rv e5">buddy · mate · pal</text><path class="st dr e5" d="M160 198 h18 m-6 -5 l6 5 l-6 5"/><text x="186" y="203" font-size="12.5" class="rv e5">= close friend</text>' + '</svg>' },
        { s: '[[Back up]], arka çıkmak demek. Yani [[support]] ile aynı.', on: '.e1' },
        { s: '[[Count on]], [[rely on]] ve [[depend on]]: üçü de “güvenmek”.', on: '.e2' },
        { s: '[[Get on well with]] ve [[get along with]]: biriyle iyi geçinmek.', on: '.e3' },
        { s: '[[Have a lot in common]]: çok ortak noktası olmak, yani benzer şeyleri sevmek.', on: '.e4' },
        { s: 'Ve yakın arkadaş için [[buddy]], [[mate]], [[pal]] da kullanılır.', on: '.e5' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Students are talking about their best friends.</p><p><b>Ayşe:</b> She never shares my secrets with others.<br><b>Mert:</b> He doesn’t forget my birthday.<br><b>Elif:</b> She never thinks about other people’s feelings.<br><b>Kaan:</b> He never gives up until he gets what he wants.</p><p>Who is talking about a <b>negative</b> trait of a friend?</p>',
        c: ['Ayşe', 'Mert', 'Elif', 'Kaan'], a: 'C',
        hint: 'Hepsinde olumsuz kelime var. Cümlenin bütün anlamına bak: hangisi arkadaşı kötü gösteriyor?',
        why: 'Elif’in arkadaşı başkalarının duygularını hiç düşünmüyor; bu bencillik, yani [[selfish]]. Ayşe’nin arkadaşı güvenilir, Mert’inki ilgili, Kaan’ınki kararlı.' },
      steps: [{ s: 'Şimdi bu tuzağı sen yakala.' }] },

    { t: 'Davetiye kartını okumak',
      base: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="Davetiye kartı ve bölümleri">' +
        '<rect x="4" y="4" width="212" height="206" rx="12" class="boxa"/>' +
        '<text x="110" y="28" font-size="14" font-weight="700" text-anchor="middle" class="acc">BOWLING PARTY!</text>' +
        '<text x="14" y="52" font-size="12.5" class="rv c1">Dear Selin,</text>' +
        '<text x="14" y="74" font-size="12" class="rv c2">Date: Sunday, May 24</text>' +
        '<text x="14" y="92" font-size="12" class="rv c2">Time: 6 p.m. – 10 p.m.</text>' +
        '<text x="14" y="114" font-size="12" class="rv c3">Place: Star Bowling, Atakum</text>' +
        '<text x="14" y="136" font-size="12" class="rv c4">Fee: 200 TL per person</text>' +
        '<text x="14" y="160" font-size="12" class="rv c5">Please reply by May 20.</text>' +
        '<text x="14" y="188" font-size="12.5" class="rv c1">Love, Mert</text>' +
        '<text x="226" y="52" font-size="12" class="mut rv c1">Who? (davetli)</text>' +
        '<text x="226" y="84" font-size="12" class="mut rv c2">When?</text>' +
        '<text x="226" y="114" font-size="12" class="mut rv c3">Where?</text>' +
        '<text x="226" y="136" font-size="12" class="mut rv c4">How much?</text>' +
        '<text x="226" y="160" font-size="12" class="mut rv c5">Son cevap günü</text>' +
        '<text x="226" y="188" font-size="12" class="mut rv c1">Who? (davet eden)</text></svg>',
      steps: [
        { s: 'Son konumuz davetiye kartı. Bir kartın her satırı bir soru kelimesine cevap verir. Bakalım.' },
        { s: 'Kart Selin’e yazılmış; onu davet eden de Mert. Yani kime ve kimden sorusu [[Who]] ile sorulur.', on: '.c1' },
        { s: 'Tarih ve saat [[When]] sorusunun cevabı: 24 Mayıs Pazar, akşam altıdan ona kadar.', on: '.c2' },
        { s: 'Yer [[Where]] sorusunun cevabı: Atakum’daki [[Star Bowling]] salonu.', on: '.c3' },
        { s: 'Ücret [[How much]] ile sorulur: kişi başı iki yüz lira.', on: '.c4' },
        { s: 'Ve [[Please reply by May 20]]: en geç 20 Mayıs’a kadar cevap ver demek. Bu, partinin tarihi değil!', on: '.c5', mk: '.c5' }
      ] },

    { t: 'Kartta “When?” sorusunun cevabı',
      steps: [{ s: 'Kerem kartı okuyor ve soruyor: parti ne zaman? Cevabı veren satırlara dokun, sonra Kontrol et’e bas.' }],
      ia: { tip: 'gorselsec', q: '<p>Kerem soruyor: <b>“When is the movie night?”</b> Cevabı veren satırlara dokun.</p>', dogru: ['m1', 'm2'],
        svg: '<svg class="an-svg" viewBox="0 0 340 252" role="img" aria-label="Film gecesi davetiyesi">' +
          '<text x="170" y="22" text-anchor="middle" font-size="16" font-weight="700" class="acc">MOVIE NIGHT!</text>' +
          '<g data-b="m0" aria-label="Dear Kerem"><rect x="10" y="34" width="320" height="36" rx="9" class="box"/><text x="22" y="57" font-size="14">Dear Kerem, join my movie night!</text></g>' +
          '<g data-b="m1" aria-label="Date"><rect x="10" y="76" width="320" height="36" rx="9" class="box"/><text x="22" y="99" font-size="14">Date: Friday, March 7</text></g>' +
          '<g data-b="m2" aria-label="Time"><rect x="10" y="118" width="320" height="36" rx="9" class="box"/><text x="22" y="141" font-size="14">Time: 7 p.m. – 10 p.m.</text></g>' +
          '<g data-b="m3" aria-label="Place"><rect x="10" y="160" width="320" height="36" rx="9" class="box"/><text x="22" y="183" font-size="14">Place: Ada’s house, Bornova</text></g>' +
          '<g data-b="m4" aria-label="Reply"><rect x="10" y="202" width="320" height="36" rx="9" class="box"/><text x="22" y="225" font-size="14">Please reply by March 3. — Ada</text></g></svg>',
        hint: 'Kartta iki ayrı tarih var. Biri partinin günü, diğeri en son cevap verme günü. [[When]] sorusu hangisini sorar? Saati de unutma.',
        why: 'Film gecesi 7 Mart Cuma, akşam yedide. [[Please reply by March 3]] ise son cevap günü; partinin tarihi değil.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>BEACH PICNIC!</b><br>Dear friends, join us for a picnic at Kordon Beach on Saturday, June 14, from 11 a.m. to 4 p.m. We will play volleyball and have a barbecue. It is free! Please reply by June 10. — Selin</p>' +
           '<p>Which question can <b>NOT</b> be answered according to the invitation?</p>',
        c: ['Where is the picnic?', 'What should the guests bring?', 'What will they do there?', 'How much does it cost?'], a: 'B',
        hint: 'Her şıkkın cevabını kartta ara. Yer, etkinlik ve ücret yazıyor mu? Hangisi yazmıyor?',
        why: 'Yer Kordon Beach, etkinlik voleybol ve mangal, ücret yok, yani [[It is free]]. Ama misafirlerin ne getireceği kartta hiç yazmıyor.' },
      steps: [{ s: 'Kartta yazmayan bilgi sorulamaz. Hadi bul bakalım.' }] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. Davette [[Would you like to]], [[Let’s]] ve [[Why don’t we]] yalın fiil ister; [[How about]] ing takısı ister.' },
        { s: '[[Why not?]] ve [[I can’t refuse]] kabuldür. [[I’d love to, but]] ise ret.' },
        { s: 'Kişilik sorularında olumsuz kelimeye değil, anlamın tamamına bak.' },
        { s: 'Davetiyede de yazmayan bilgiyi işaretle. Bu üniteden her yıl soru geliyor, sen hazırsın. Aferin!' }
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
  (window.LGS_AN = window.LGS_AN || {})['ing-friendship'] = L;
})();
