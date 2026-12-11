/* Adım Adım Anlatım · Fen · Basit Makineler (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['fen-makine'] = {
  title: 'Basit Makineler',
  desc: 'Altın kural, kaldıraçlar, makaralar ve palangalar, eğik düzlem, çıkrık ve bileşik makineler; “ne değişirse kuvvet nasıl değişir?” mantığı ve LGS tuzaklarıyla sahne sahne.',
  ozet: [
    'Basit makineler işi kolaylaştırır ama işten (enerjiden) kazanç sağlamaz: kuvvetten kaç kat kazanç varsa yoldan o kadar kayıp vardır.',
    'Kaldıraçta kuvvet kolu yük kolundan uzunsa kuvvetten kazanç vardır. Dengede: kuvvet × kuvvet kolu = yük × yük kolu. Kollar destek noktasından ölçülür.',
    'Yük desteğe yaklaşırsa kuvvet azalır; kuvvetin uygulandığı nokta desteğe yaklaşırsa kuvvet artar.',
    'Sabit makara kuvvet kazancı sağlamaz, yalnız yönü değiştirir. Hareketli makara kuvveti yarıya indirir, ip 2 kat çekilir.',
    'Palangada makara değil, hareketli kısmı taşıyan ip kolu sayılır. Kuvvet = yük ÷ ip kolu sayısı; ip, yükün yükselmesinin ip kolu sayısı katı kadar çekilir.',
    'Eğik düzlemde kuvvet yükten küçüktür. Eğim azalırsa kuvvet azalır; eğimleri aynı iki eğik düzlemde kuvvet aynıdır.',
    'Çıkrıkta kolu uzatmak ya da silindiri inceltmek kuvveti azaltır; ipin uzunluğu ya da silindirin boyu kuvveti değiştirmez.',
    'Bileşik makine birden fazla basit makineden oluşur: makas, bisiklet, kıyma makinesi.',
    'Değen dişliler ve çapraz kayışla bağlı kasnaklar zıt, düz kayış ya da zincirle bağlılar aynı yönde döner; ortak mildekiler aynı yönde aynı sayıda tur atar. Diş sayısı ya da yarıçapı küçük olan daha çok tur atar.'
  ],
  scenes: [
    { t: 'Basit makine ve altın kural',
      base: '<svg class="an-svg" viewBox="0 0 340 185" role="img" aria-label="Kutu dik kaldırılırsa 1 m yol, rampayla 4 m yol; kuvvet dörtte birine iner">' +
        '<line x1="5" y1="150" x2="335" y2="150" class="ln" stroke-width="2"/>' +
        '<g class="rv g1"><rect x="40" y="76" width="28" height="24" rx="3" fill="#3b82f6"/><line x1="54" y1="74" x2="54" y2="30" class="st" stroke-width="3"/><path d="M47 38 L54 28 L61 38" class="st" stroke-width="3"/>' +
        '<line x1="80" y1="100" x2="80" y2="150" class="st2"/><text x="86" y="130" font-size="12">1 m</text><text x="54" y="20" font-size="12" text-anchor="middle" font-weight="700">400 N</text></g>' +
        '<g class="rv g2"><polygon points="116,150 310,150 310,100" fill="#94a3b8" fill-opacity=".35" stroke="#94a3b8"/>' +
        '<g transform="rotate(-14.5 250 116)"><rect x="236" y="92" width="28" height="24" rx="3" fill="#3b82f6"/></g>' +
        '<text x="200" y="118" font-size="12" text-anchor="middle" transform="rotate(-14.5 200 118)">4 m</text>' +
        '<text x="230" y="80" font-size="12" text-anchor="middle" font-weight="700" class="acc">100 N</text><text x="318" y="130" font-size="12">1 m</text></g>' +
        '<text x="170" y="176" font-size="12" text-anchor="middle" class="rv g3">kuvvet 4’te 1 · yol 4 katı · iş aynı</text></svg>',
      steps: [
        { s: 'Merhaba! Basit makineler, az parçadan oluşan ve tek bir kuvvetle çalışan araçlardır. Bizim uyguladığımız kuvvete kuvvet, makinenin kaldırdığına yük denir.' },
        { s: 'Basit makine işimizi üç şekilde kolaylaştırır: kuvveti küçültür, kuvvetin yönünü değiştirir ya da yoldan, yani hızdan kazanç sağlar.' },
        { s: 'Şimdi bir deneme yapalım. 400 newtonluk bir kutuyu 1 metre yükseğe dik kaldırmak için 400 newton kuvvet gerekir.', v: 'Şimdi bir deneme yapalım. Dört yüz nevtonluk bir kutuyu bir metre yükseğe dik kaldırmak için dört yüz nevton kuvvet gerekir.', on: '.g1' },
        { s: 'Aynı kutuyu 4 metrelik bir rampayla çıkarırsak yalnızca 100 newton yeter. Kuvvet dörtte birine indi. Ama kutu 1 metre yerine 4 metre yol aldı.', v: 'Aynı kutuyu dört metrelik bir rampayla çıkarırsak yalnızca yüz nevton yeter. Kuvvet dörtte birine indi. Ama kutu bir metre yerine dört metre yol aldı.', on: '.g2,.g3' },
        { s: 'İşte bütün konunun altın kuralı: hiçbir basit makine işten kazanç sağlamaz. Kuvvetten kaç kat kazanırsan yoldan o kadar kaybedersin.',
          h: '<div class="an-rule"><b>Altın kural:</b> Kuvvette kâr = yolda zarar. Basit makine <b>işten kazanç sağlamaz</b>; sürtünme varsa iş biraz artar, asla azalmaz.</div>' },
        { s: 'Burada çok dikkat et: daha az kuvvet uyguladık, demek ki daha az iş yaptık düşüncesi yanlış. LGS’de işten kazanç sağlanmıştır diyen yargı her zaman yanlıştır.',
          h: '<table class="an-tbl"><tr><th>Durum</th><th>Ne olur?</th><th>Örnek</th></tr><tr><td>Kuvvet &lt; yük</td><td>kuvvetten kazanç, yoldan kayıp</td><td>hareketli makara, eğik düzlem, çıkrık</td></tr><tr><td>Kuvvet = yük</td><td>yalnız yön değişir</td><td>sabit makara</td></tr><tr><td>Kuvvet &gt; yük</td><td>yoldan kazanç, kuvvetten kayıp</td><td>cımbız, maşa, olta kamışı</td></tr></table>' }
      ] },

    { t: 'Doğru mu, yanlış mı: altın kural',
      steps: [{ s: 'Altın kuralı sağlamlaştıralım. Her ifadeye doğru ya da yanlış de.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Basit makineler için her ifadeye karar ver.</p>',
        ifadeler: [
          { m: 'Rampa kullanınca kuvvet azaldığı için yapılan iş de azalır.', d: false, a: 'Kuvvet azalır ama yol uzar; iş aynı kalır.' },
          { m: 'Kuvvetten 3 kat kazandıran bir makine yoldan 3 kat kaybettirir.', d: true, a: 'Altın kural: kazanç ve kayıp aynı oranda.' },
          { m: 'Bazı basit makineler yalnızca kuvvetin yönünü değiştirir.', d: true, a: 'Örneğin sabit makara.' },
          { m: 'İyi tasarlanmış bir basit makine işten kazanç sağlar.', d: false, a: 'Hiçbir basit makine işten kazanç sağlamaz.' }],
        hint: 'İş, kuvvet ile yolun birlikte sonucu. Biri azalırsa öbürüne ne olmalı?',
        why: 'Basit makine kuvvetten kazandırırsa yoldan aynı oranda kaybettirir; iş değişmez. İşten kazanç diyen yargı LGS’de her zaman yanlıştır.' } },
    { t: 'Kaldıraç: destek, yük, kuvvet',
      base: '<svg class="an-svg" viewBox="0 0 340 190" role="img" aria-label="Eşit bölmeli kaldıraç: yük kolu 3, kuvvet kolu 8 bölme">' +
        '<line x1="20" y1="100" x2="317" y2="100" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>' +
        '<g class="mut" font-size="9" text-anchor="middle"><text x="20" y="116">|</text><text x="47" y="116">|</text><text x="74" y="116">|</text><text x="128" y="116">|</text><text x="155" y="116">|</text><text x="182" y="116">|</text><text x="209" y="116">|</text><text x="236" y="116">|</text><text x="263" y="116">|</text><text x="290" y="116">|</text><text x="317" y="116">|</text></g>' +
        '<polygon points="101,104 89,130 113,130" class="rv l1" fill="#22c55e"/><text x="101" y="146" font-size="12" text-anchor="middle" class="rv l1">destek</text>' +
        '<g class="rv l2"><line x1="20" y1="100" x2="20" y2="140" class="ln" stroke-width="2"/><rect x="4" y="140" width="32" height="26" rx="3" fill="#3b82f6"/><text x="20" y="158" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">80 N</text><text x="20" y="182" font-size="12" text-anchor="middle">yük</text></g>' +
        '<g class="rv l3"><line x1="317" y1="40" x2="317" y2="92" class="st" stroke-width="3"/><path d="M310 84 L317 94 L324 84" class="st" stroke-width="3"/><text x="317" y="32" font-size="12" text-anchor="middle" font-weight="700">F</text></g>' +
        '<g class="rv l4"><path d="M20 80 L20 74 L101 74 L101 80" class="st2"/><text x="60" y="68" font-size="12" text-anchor="middle">yük kolu: 3</text>' +
        '<path d="M101 60 L101 54 L317 54 L317 60" class="st"/><text x="209" y="48" font-size="12" text-anchor="middle" class="acc">kuvvet kolu: 8</text></g></svg>',
      steps: [
        { s: 'İlk makinemiz kaldıraç: sabit bir nokta etrafında dönebilen sağlam bir çubuk. Çubuğun döndüğü noktaya destek noktası denir.', on: '.l1' },
        { s: 'Çubuğun bir ucuna 80 newtonluk bir yük asalım.', v: 'Çubuğun bir ucuna seksen nevtonluk bir yük asalım.', on: '.l2' },
        { s: 'Öbür uçtan da kuvvet uygulayarak dengede tutalım.', on: '.l3' },
        { s: 'Yükün desteğe uzaklığı yük kolu, kuvvetin desteğe uzaklığı kuvvet kolu. Burada yük kolu 3, kuvvet kolu 8 bölme.', v: 'Yükün desteğe uzaklığı yük kolu, kuvvetin desteğe uzaklığı kuvvet kolu. Burada yük kolu üç, kuvvet kolu sekiz bölme.', on: '.l4' },
        { s: 'Dengede iki yöndeki döndürme etkileri eşittir: kuvvet çarpı kuvvet kolu, yük çarpı yük koluna eşit. 80 çarpı 3, F çarpı 8. F, 30 newton çıkar.', v: 'Dengede iki yöndeki döndürme etkileri eşittir: kuvvet çarpı kuvvet kolu, yük çarpı yük koluna eşit. Seksen çarpı üç, ef çarpı sekiz. Ef, otuz nevton çıkar.',
          h: '<div class="an-ex"><span class="an-l">kuvvet × kuvvet kolu = yük × yük kolu</span><span class="an-l">F × 8 = 80 × 3 → <b>F = 30 N</b></span></div>' },
        { s: 'Kural kısaca şu: kuvvet kolu yük kolundan uzunsa kuvvetten kazanç, kısaysa kayıp, eşitse kuvvet yüke eşittir.' },
        { s: 'Dikkat: bölmeleri çubuğun ucundan değil, destek noktasından say. Yük ve kuvvet desteğin aynı tarafındaysa yönleri zıt olmalıdır.',
          h: '<div class="an-trap">Kollar <b>destek noktasından</b> ölçülür, çubuğun ucundan değil.</div>' }
      ] },

    { t: 'Kaydır: dengede kuvvet',
      steps: [{ s: 'Denge kuralını kendin uygula. Destekten 3 bölme uzakta 120 newtonluk bir yük var. Kuvvet desteğin öbür tarafında, 4 bölme uzaktan uygulanıyor. Kaç newton gerekir?' }],
      ia: { tip: 'kaydir', q: '<p>Yük 120 N, yük kolu 3 bölme. Kuvvet kolu 4 bölme. Dengeyi sağlayan kuvvet kaç N?</p>',
        min: 0, max: 160, adim: 10, cevap: 90, tol: 0, birim: ' N', etiket: [0, 40, 80, 120, 160],
        hint: 'Kuvvet çarpı kuvvet kolu, yük çarpı yük koluna eşit. Önce 120 ile 3’ü çarp.',
        hintV: 'Kuvvet çarpı kuvvet kolu, yük çarpı yük koluna eşittir. Önce yüz yirmi ile üçü çarp.',
        why: '120 · 3 = F · 4 → 360 = 4F → F = 90 N. Kuvvet kolu daha uzun olduğu için kuvvet yükten küçük çıktı.',
        whyV: 'Yüz yirmi çarpı üç, kuvvet çarpı dörde eşit. Üç yüz altmış, dört kuvvete eşit; kuvvet doksan newton. Kuvvet kolu daha uzun olduğu için kuvvet yükten küçük çıktı.' } },
    { t: 'Kaldıraç çeşitleri',
      base: '<table class="an-tbl"><tr><th>Ortada ne var?</th><th>Kuvvet kazancı</th><th>Örnek</th></tr>' +
        '<tr class="rv t1"><td><b>Destek</b><br><small>yük · destek · kuvvet</small></td><td>kollara bağlı: var, yok ya da kayıp</td><td>tahterevalli, makas, pense</td></tr>' +
        '<tr class="rv t2"><td><b>Yük</b><br><small>destek · yük · kuvvet</small></td><td>her zaman var</td><td>el arabası, ceviz kıracağı, gazoz açacağı</td></tr>' +
        '<tr class="rv t3"><td><b>Kuvvet</b><br><small>destek · kuvvet · yük</small></td><td>hiç yok, yoldan kazanç</td><td>cımbız, maşa, olta kamışı</td></tr></table>',
      steps: [
        { s: 'Destek, yük ve kuvvetten hangisinin ortada olduğuna göre üç tür kaldıraç vardır.' },
        { s: 'Destek ortadaysa kuvvet kazancı kolların uzunluğuna bağlıdır. Tahterevalli, makas ve pense bu türdendir. Aşağı bastırırsın, yük yukarı kalkar.', on: '.t1' },
        { s: 'Yük ortadaysa kuvvet kolu her zaman daha uzundur, yani her zaman kuvvetten kazanç vardır. El arabası en bilinen örnek.', on: '.t2' },
        { s: 'Kuvvet ortadaysa kuvvet kolu hep kısadır; kuvvetten kayıp, yoldan kazanç vardır. Cımbız ve maşa böyle çalışır.', on: '.t3' }
      ] },

    { t: 'Grupla: ortada ne var?',
      steps: [{ s: 'Kaldıraç türlerini ayıralım. Her aracı, ortada ne olduğuna göre doğru kutuya yerleştir.' }],
      ia: { tip: 'grup', q: '<p>Her aracı, ortada bulunan noktaya göre yerleştir.</p>', gruplar: ['Destek ortada', 'Yük ortada', 'Kuvvet ortada'],
        ogeler: [{ m: 'Tahterevalli', g: 0 }, { m: 'Makas', g: 0 }, { m: 'El arabası', g: 1 }, { m: 'Ceviz kıracağı', g: 1 },
          { m: 'Cımbız', g: 2 }, { m: 'Maşa', g: 2 }, { m: 'Pense', g: 0 }, { m: 'Gazoz açacağı', g: 1 }],
        hint: 'Aracı kullanırken düşün: nereden tutuyorsun, ezilen ya da kaldırılan şey nerede, dönme noktası nerede?',
        why: 'Tahterevalli, makas, pense destek ortada; el arabası, ceviz kıracağı, gazoz açacağı yük ortada, bunlar hep kuvvetten kazandırır. Cımbız ve maşada kuvvet ortada: kuvvetten kayıp, yoldan kazanç.' } },
    { t: 'Bir şey kayınca kuvvet nasıl değişir?',
      steps: [
        { s: 'Çıkmışlarda kaldıraç çoğu zaman bir şey kayarken sorulur. Hepsini aynı mantıkla çözersin: hangi kol uzadı, hangisi kısaldı?' },
        { s: 'Yük desteğe yaklaşırsa yük kolu kısalır ve gereken kuvvet azalır. Yük destekten uzaklaşırsa kuvvet artar.',
          h: '<div class="an-rule"><b>Yük → desteğe yaklaşır</b> ⇒ yük kolu ↓ ⇒ kuvvet ↓</div>' },
        { s: 'Elini desteğe doğru kaydırırsan kuvvet kolu kısalır, bu sefer kuvvet artar.',
          h: '<div class="an-rule"><b>Kuvvet → desteğe yaklaşır</b> ⇒ kuvvet kolu ↓ ⇒ kuvvet ↑</div>' },
        { s: 'Destek tahta boyunca yüke doğru değil de kuvvete doğru kaydırılırsa yük kolu uzar, kuvvet kolu kısalır. Kuvvet sürekli artar.' },
        { s: 'Yük desteğin öbür tarafına geçerse döndürme yönü tersine döner. Dengeyi korumak için kuvvetin yönü de değişmelidir.' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Eşit bölmeli, ağırlığı önemsiz bir çubukta destekten <b>2 bölme solda 60 N</b>’luk bir kutu asılıdır. Çubuk ayrı ayrı şu kişilerce yatay dengede tutuluyor:</p><p>Ayşe: destekten 1 bölme sağdan aşağı çekiyor.<br>Efe: destekten 4 bölme sağdan aşağı çekiyor.<br>Can: destekten 3 bölme soldan yukarı itiyor.</p><p>Hangileri kutunun ağırlığından <b>daha az</b> kuvvet uygular?</p>',
        c: ['Yalnız Ayşe', 'Yalnız Efe', 'Efe ve Can', 'Ayşe, Efe ve Can'], a: 'C',
        hint: 'Kutunun döndürme etkisi 60 × 2 = 120. Her kişinin kolu kaç bölme? Kolu yük kolundan uzun olan daha az kuvvet uygular.',
        hintV: 'Kutunun döndürme etkisi altmış çarpı iki, yüz yirmi. Her kişinin kolu kaç bölme? Kolu yük kolundan uzun olan daha az kuvvet uygular.',
        why: 'Ayşe: 120 ÷ 1 = 120 N (fazla). Efe: 120 ÷ 4 = 30 N. Can kutuyla aynı tarafta ama yukarı itiyor: 120 ÷ 3 = 40 N. Efe ve Can daha az kuvvet uygular.',
        whyV: 'Ayşe’nin kolu bir bölme: yüz yirmi nevton, yani fazla. Efe’nin kolu dört bölme: otuz nevton. Can kutuyla aynı tarafta ama yukarı itiyor; kolu üç bölme: kırk nevton. Efe ve Can daha az kuvvet uygular.' },
      steps: [{ s: 'Çubuk sorusu geldi. Kolları destekten saymayı unutma.' }] },

    { t: 'Sabit ve hareketli makara',
      base: '<svg class="an-svg" viewBox="0 0 340 190" role="img" aria-label="Sabit makara kuvveti değiştirmez, hareketli makara yarıya indirir">' +
        '<line x1="10" y1="12" x2="140" y2="12" class="ln" stroke-width="4"/><line x1="190" y1="12" x2="330" y2="12" class="ln" stroke-width="4"/>' +
        '<g class="rv m1"><line x1="75" y1="12" x2="75" y2="48" class="ln" stroke-width="2"/><circle cx="75" cy="60" r="18" fill="none" stroke="#94a3b8" stroke-width="4"/>' +
        '<line x1="57" y1="60" x2="57" y2="130" stroke="#f5b301" stroke-width="2.5"/><line x1="93" y1="60" x2="93" y2="140" stroke="#f5b301" stroke-width="2.5"/>' +
        '<rect x="42" y="130" width="30" height="26" rx="3" fill="#3b82f6"/><path d="M86 132 L93 144 L100 132" class="st" stroke-width="3"/>' +
        '<text x="75" y="176" font-size="12" text-anchor="middle" font-weight="700">Sabit: F = yük</text><text x="112" y="140" font-size="11" class="acc">F</text></g>' +
        '<g class="rv m2"><line x1="230" y1="12" x2="230" y2="110" stroke="#f5b301" stroke-width="2.5"/><circle cx="248" cy="110" r="18" fill="none" stroke="#94a3b8" stroke-width="4"/>' +
        '<line x1="266" y1="110" x2="266" y2="36" stroke="#f5b301" stroke-width="2.5"/><path d="M259 46 L266 34 L273 46" class="st" stroke-width="3"/>' +
        '<line x1="248" y1="128" x2="248" y2="140" class="ln" stroke-width="2"/><rect x="233" y="140" width="30" height="24" rx="3" fill="#3b82f6"/>' +
        '<text x="258" y="184" font-size="12" text-anchor="middle" font-weight="700">Hareketli: F = yük ÷ 2</text><text x="276" y="40" font-size="11" class="acc">F</text></g></svg>',
      steps: [
        { s: 'Sıra makaralarda. Makara, çevresinden ip geçen ve ekseni etrafında dönen bir tekerdir.' },
        { s: 'Ekseni tavana bağlı olana sabit makara denir. İpi aşağı çekersin, yük yukarı çıkar. Ama kuvvet yüke eşittir; yalnızca yön değişir.', on: '.m1' },
        { s: 'Yükle birlikte hareket edene hareketli makara denir. Yük iki ip koluyla taşındığı için kuvvet yükün yarısına iner.', on: '.m2' },
        { s: 'Ama altın kuralı hatırla: yükü 1 metre kaldırmak için ipi 2 metre çekmen gerekir. Kuvvetten kazanç, yoldan kayıp.', v: 'Ama altın kuralı hatırla: yükü bir metre kaldırmak için ipi iki metre çekmen gerekir. Kuvvetten kazanç, yoldan kayıp.' },
        { s: 'Hareketli makaranın kendi ağırlığı önemsenirse yüke eklenir. Sabit makaranın ağırlığı ise uyguladığın kuvveti değiştirmez.' }
      ] },

    { t: 'Palanga: ip kolunu say',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Palangada hareketli kısmı taşıyan ip kolları sayılır">' +
        '<line x1="60" y1="12" x2="280" y2="12" class="ln" stroke-width="4"/>' +
        '<rect x="110" y="22" width="120" height="26" rx="6" class="box"/><text x="170" y="40" font-size="11" text-anchor="middle">sabit makaralar</text><line x1="170" y1="12" x2="170" y2="22" class="ln" stroke-width="3"/>' +
        '<rect x="110" y="128" width="120" height="26" rx="6" class="boxa"/><text x="170" y="146" font-size="11" text-anchor="middle">hareketli makaralar</text>' +
        '<rect x="150" y="160" width="40" height="28" rx="3" fill="#3b82f6"/><line x1="170" y1="154" x2="170" y2="160" class="ln" stroke-width="2"/><text x="170" y="179" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">yük</text>' +
        '<g stroke="#f5b301" stroke-width="2.5"><line x1="128" y1="48" x2="128" y2="128"/><line x1="170" y1="48" x2="170" y2="128"/><line x1="212" y1="48" x2="212" y2="128"/><line x1="226" y1="44" x2="290" y2="44"/><line x1="290" y1="44" x2="290" y2="150"/></g>' +
        '<path d="M283 140 L290 152 L297 140" class="st" stroke-width="3"/><text x="300" y="150" font-size="12" class="acc">F</text>' +
        '<line x1="100" y1="88" x2="240" y2="88" class="st2 dr p1" stroke-dasharray="6 4"/><text x="40" y="92" font-size="11" class="rv p1">hayali çizgi</text>' +
        '<g class="rv p2" font-size="11" font-weight="700" text-anchor="middle"><circle cx="128" cy="88" r="9" fill="#22c55e"/><text x="128" y="92" fill="#fff">1</text><circle cx="170" cy="88" r="9" fill="#22c55e"/><text x="170" y="92" fill="#fff">2</text><circle cx="212" cy="88" r="9" fill="#22c55e"/><text x="212" y="92" fill="#fff">3</text></g></svg>',
      steps: [
        { s: 'Sabit ve hareketli makaraların birlikte kullanıldığı düzeneklere palanga denir. Kuvveti bulmanın tek yolu var: ip kolunu saymak.' },
        { s: 'Sabit makaralarla hareketli makaraların arasından hayali yatay bir çizgi çek.', on: '.p1', w: 600 },
        { s: 'Bu çizginin kestiği ve hareketli kısma bağlı ip parçalarını say. Burada üç ip kolu var.', on: '.p2' },
        { s: 'İp tek parça olduğu için her koldaki gerilme senin kuvvetine eşittir. Yük bu üç kol arasında paylaşılır: kuvvet, yükün üçte biri.',
          h: '<div class="an-rule"><b>Kuvvet = yük ÷ ip kolu sayısı</b> · ip, yükün yükselmesinin <b>ip kolu sayısı katı</b> kadar çekilir</div>' },
        { s: 'Yükü 2 metre kaldırmak için ipi 2 çarpı 3, yani 6 metre çekmen gerekir.', v: 'Yükü iki metre kaldırmak için ipi iki çarpı üç, yani altı metre çekmen gerekir.' },
        { s: 'Burada çok dikkat et, LGS’de en sık düşülen tuzak bu: sayılan şey makara sayısı değil, ip kolu sayısıdır. İpin ucu tavana mı, hareketli makaraya mı bağlı, mutlaka bak.',
          h: '<div class="an-trap"><span class="an-bad-t">Makara sayısını say.</span> → <span class="an-ok-t">Hareketli kısmı taşıyan ip kollarını say.</span><br>Sabit makaranın tavana askısı ip kolu sayılmaz. Sabit makara eklemek kuvveti azaltmaz.</div>' }
      ] },

    { t: 'Dokun: yükü taşıyan ip kolları',
      steps: [{ s: 'Palangada ip kolunu sayma sırası sende. Kesikli çizgiyi kesen ve hareketli makarayı taşıyan ip kollarının hepsine dokun.' }],
      ia: { tip: 'gorselsec', q: '<p>Hareketli makarayı ve yükü <b>taşıyan</b> ip kollarının hepsine dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 236" role="group" aria-label="Tavana bağlı bir sabit makara ve yükü taşıyan bir hareketli makaradan oluşan palanga; üç ip parçası numaralı"><line x1="60" y1="10" x2="280" y2="10" class="st" stroke-width="4"/><line x1="160" y1="10" x2="160" y2="50" class="st" stroke-width="3"/><path d="M180 202 l-7 -12 m7 12 l7 -12" class="st2" stroke-width="3" fill="none"/><text x="180" y="226" text-anchor="middle" font-size="14" class="acc">F</text><circle cx="160" cy="50" r="20" fill="none" class="st" stroke-width="3"/><circle cx="160" cy="50" r="4" class="st"/><circle cx="120" cy="160" r="20" fill="none" class="st" stroke-width="3"/><circle cx="120" cy="160" r="4" class="st"/><line x1="120" y1="164" x2="120" y2="192" class="st" stroke-width="3"/><rect x="96" y="192" width="48" height="34" rx="4" fill="#f59e0b" opacity="0.8"/><text x="120" y="215" text-anchor="middle" font-size="14">yük</text><text x="270" y="56" font-size="14" class="mut" text-anchor="middle">sabit</text><text x="270" y="166" font-size="14" class="mut" text-anchor="middle">hareketli</text><line x1="60" y1="105" x2="300" y2="105" stroke-dasharray="5 5" class="st2" stroke-width="1.5"/><g data-b="k1" aria-label="1 numaralı ip"><rect x="89" y="14" width="22" height="146" rx="8" class="box"/><line x1="100" y1="10" x2="100" y2="160" class="st" stroke-width="3"/><text x="78" y="92" text-anchor="middle" font-size="15" font-weight="700">1</text></g><g data-b="k2" aria-label="2 numaralı ip"><rect x="129" y="54" width="22" height="106" rx="8" class="box"/><line x1="140" y1="50" x2="140" y2="160" class="st" stroke-width="3"/><text x="162" y="112" text-anchor="middle" font-size="15" font-weight="700">2</text></g><g data-b="k3" aria-label="3 numaralı ip, çekilen uç"><rect x="169" y="54" width="22" height="146" rx="8" class="box"/><line x1="180" y1="50" x2="180" y2="200" class="st" stroke-width="3"/><text x="202" y="132" text-anchor="middle" font-size="15" font-weight="700">3</text></g></svg>', dogru: ['k1', 'k2'],
        hint: 'Kesikli çizginin altında yükle birlikte hareket eden parça hangisi? Ona hangi ip parçaları bağlı?',
        why: '1 ve 2 hareketli makarayı taşır; yük iki kol arasında paylaşılır, kuvvet yükün yarısıdır. 3 senin çektiğin uç; sabit makaradan geçip aşağı iner, yükü taşımaz.',
        whyV: 'Bir ve iki numaralı ip kolları hareketli makarayı taşır; yük iki kol arasında paylaşılır, kuvvet yükün yarısı olur. Üç numara senin çektiğin uç; sabit makaradan geçip aşağı iner, yükü taşımaz.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Bir palangada yük, hareketli kısma bağlı <b>3 ip koluyla</b> taşınmaktadır. <b>300 N</b>’luk yükü <b>2 m</b> yükseltmek için (sürtünme ve makara ağırlıkları önemsiz) ip ne kadar çekilmeli ve en az kaç N kuvvet uygulanmalıdır?</p>',
        c: ['2 m · 300 N', '6 m · 100 N', '6 m · 300 N', '2 m · 100 N'], a: 'B',
        hint: 'Kuvvet yükün ip kolu sayısına bölümüdür; çekilen ip ise yükselmenin ip kolu sayısı katıdır.',
        why: 'Kuvvet = 300 ÷ 3 = 100 N. Kuvvetten 3 kat kazanç olduğu için yoldan 3 kat kayıp var: ip 2 × 3 = 6 m çekilir. İş değişmedi.',
        whyV: 'Kuvvet, üç yüz bölü üç, yüz nevton. Kuvvetten üç kat kazanç olduğu için yoldan üç kat kayıp var: ip iki çarpı üç, altı metre çekilir. İş değişmedi.' },
      steps: [{ s: 'Palanga sorusu. İp kolu sayısını kullan, altın kuralı unutma.' }] },

    { t: 'Eğik düzlem',
      base: '<svg class="an-svg" viewBox="0 0 340 175" role="img" aria-label="Eğimleri aynı iki eğik düzlemde kuvvet aynıdır">' +
        '<line x1="5" y1="150" x2="335" y2="150" class="ln" stroke-width="2"/>' +
        '<g class="rv e1"><polygon points="20,150 180,150 180,93" fill="#94a3b8" fill-opacity=".35" stroke="#94a3b8"/><text x="100" y="112" font-size="12" text-anchor="middle" transform="rotate(-19.5 100 112)">P: boy 6 m</text><text x="186" y="125" font-size="11">2 m</text></g>' +
        '<g class="rv e2"><polygon points="215,150 295,150 295,121.7" fill="#94a3b8" fill-opacity=".35" stroke="#94a3b8"/><text x="250" y="130" font-size="11" text-anchor="middle" transform="rotate(-19.5 250 130)">S: boy 3 m</text><text x="300" y="142" font-size="11">1 m</text></g>' +
        '<text x="170" y="170" font-size="12" text-anchor="middle" class="acc rv e3">eğim aynı → gereken kuvvet aynı</text></svg>',
      steps: [
        { s: 'Eğik düzlem, yükü dik kaldırmak yerine eğimli bir yüzeyden iterek çıkarmaya yarar. Rampalar ve dağlardaki virajlı yollar eğik düzlemdir.' },
        { s: 'Sürtünmesiz eğik düzlemde kuvvet her zaman yükten küçüktür, çünkü boy her zaman yükseklikten uzundur.' },
        { s: 'Yükseklik aynı kalıp boy uzarsa eğim azalır ve kuvvet azalır. Boy aynı kalıp yükseklik artarsa eğim artar ve kuvvet artar.' },
        { s: 'Şimdi şu iki rampaya bakalım. P’nin boyu 6, yüksekliği 2 metre.', v: 'Şimdi şu iki rampaya bakalım. P’nin boyu altı, yüksekliği iki metre.', on: '.e1' },
        { s: 'S’nin boyu 3, yüksekliği 1 metre. P daha uzun, ama daha yüksek de.', v: 'S’nin boyu üç, yüksekliği bir metre. P daha uzun, ama daha yüksek de.', on: '.e2' },
        { s: 'İkisinin eğimi aynı. Bu yüzden aynı yük için gereken kuvvet de aynı. Daha uzun, daha az kuvvet diye düşünüp tuzağa düşme!', on: '.e3',
          h: '<div class="an-trap"><span class="an-bad-t">Daha uzun eğik düzlem = daha az kuvvet</span><br>Önce <b>eğime</b> bak: eğimler aynıysa kuvvet aynıdır.</div>' },
        { s: 'Deney tasarlarken yine tek değişken: yüksekliğin etkisi için boyu aynı, uzunluğun etkisi için yüksekliği aynı düzenekler seçilir. Vida ve kama da eğik düzlemin akrabalarıdır.' }
      ] },

    { t: 'Sırala: hangi rampa daha kolay?',
      steps: [{ s: 'Aynı yük, sürtünmesiz dört rampadan çıkarılacak. Rampaları gereken kuvvete göre en azdan en çoğa sırala. Uzunluğa değil, eğime bak!' }],
      ia: { tip: 'sirala', q: '<p>Aynı yük için gereken kuvvete göre <b>en azdan en çoğa</b> sırala.</p>', ust: 'en az kuvvet', alt: 'en çok kuvvet',
        ogeler: ['Boy 6 m · yükseklik 1 m', 'Boy 4 m · yükseklik 1 m', 'Boy 3 m · yükseklik 1 m', 'Boy 6 m · yükseklik 3 m'],
        hint: 'Her rampada yüksekliği boya böl. Bu oran küçüldükçe eğim azalır, kuvvet de azalır.',
        why: 'Yükseklik bölü boy: 1/6 < 1/4 < 1/3 < 1/2. En uzun rampalardan biri en çok kuvveti istiyor, çünkü yüksekliği de büyük. Kuvveti eğim belirler.',
        whyV: 'Yüksekliği boya bölelim: altıda bir, dörtte birden; dörtte bir, üçte birden; üçte bir de ikide birden küçük. En uzun rampalardan biri en çok kuvveti istiyor, çünkü yüksekliği de büyük. Kuvveti eğim belirler.' } },
    { t: 'Çıkrık',
      base: '<svg class="an-svg" viewBox="0 0 340 180" role="img" aria-label="Çıkrık: büyük kol ile küçük silindir aynı eksende döner">' +
        '<circle cx="110" cy="80" r="62" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<circle cx="110" cy="80" r="16" fill="#94a3b8"/><circle cx="110" cy="80" r="3" fill="#111"/>' +
        '<line x1="126" y1="80" x2="126" y2="140" stroke="#f5b301" stroke-width="2.5"/><rect x="112" y="140" width="28" height="26" rx="3" fill="#3b82f6"/>' +
        '<g class="rv w1"><line x1="110" y1="80" x2="48" y2="80" class="st" stroke-width="3"/><circle cx="48" cy="80" r="5" fill="#22c55e"/><line x1="48" y1="86" x2="48" y2="130" class="st" stroke-width="3"/><path d="M41 122 L48 132 L55 122" class="st" stroke-width="3"/>' +
        '<text x="54" y="108" font-size="11" class="acc">kuvvet kolu</text><text x="58" y="146" font-size="12" class="acc">F</text></g>' +
        '<g class="rv w2"><text x="132" y="112" font-size="11">yük kolu</text><path d="M110 80 L126 80" class="st2" stroke-width="3"/></g>' +
        '<g class="rv w3" font-size="12"><text x="200" y="50">• kuvvet kolu uzun</text><text x="200" y="70">• yük kolu kısa</text><text x="200" y="96" class="acc" font-weight="700">kuvvetten kazanç</text><text x="200" y="116" class="mut">yoldan kayıp</text></g></svg>',
      steps: [
        { s: 'Çıkrık, aynı eksende birlikte dönen iki parçadır: kuvvetin uygulandığı büyük kol ve ipin sarıldığı küçük silindir. Kuyu çıkrığı, kapı kolu, tornavida birer çıkrıktır.' },
        { s: 'Kuvveti büyük kolun ucundan uyguluyoruz. Kolun uzunluğu kuvvet kolu.', on: '.w1' },
        { s: 'İp küçük silindire sarılı. Silindirin yarıçapı da yük kolu.', on: '.w2' },
        { s: 'Çıkrık aslında dönen bir kaldıraç gibi. Kuvvet kolu uzun, yük kolu kısa olduğu için kuvvetten kazanç, yoldan kayıp sağlar.', on: '.w3' },
        { s: 'Peki neyi değiştirirsek kuvvet azalır? Tabloya bakalım.',
          h: '<table class="an-tbl"><tr><th>Değişiklik</th><th>Kuvvet</th></tr><tr><td>Kolu uzatmak</td><td class="an-ok-t">azalır</td></tr><tr><td>Silindiri inceltmek</td><td class="an-ok-t">azalır</td></tr><tr><td>Silindiri kalınlaştırmak</td><td>artar</td></tr><tr><td>İpi uzatmak, silindirin boyunu değiştirmek</td><td>değişmez</td></tr></table>' },
        { s: 'Bir ayrıntı: kolu uzatmak kuvveti azaltır ama bir turda yükün ne kadar yükseldiğini değiştirmez. Bir turda yük, silindirin çevresi kadar yükselir.' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Kuyudan kovayı daha az kuvvetle çekmek için şu öneriler yapılıyor:</p><p>I. Çıkrığın kolunu 30 cm yerine 45 cm yapmak<br>II. İpin sarıldığı silindiri kalınlaştırmak<br>III. Daha uzun bir ip kullanmak</p><p>Bu önerilerden hangileri <b>işe yarar</b>?</p>',
        c: ['Yalnız I', 'Yalnız II', 'I ve III', 'I, II ve III'], a: 'A',
        hint: 'Hangi öneri kuvvet kolunu uzatıyor, hangisi yük kolunu uzatıyor, hangisi kollara hiç dokunmuyor?',
        why: 'I kuvvet kolunu uzatır, kuvvet azalır. II yük kolunu uzatır, kuvvet artar. III kolları değiştirmez. Yalnız I işe yarar.',
        whyV: 'Birinci öneri kuvvet kolunu uzatır, kuvvet azalır. İkincisi yük kolunu uzatır, kuvvet artar. Üçüncüsü kolları değiştirmez. Yalnızca birinci öneri işe yarar.' },
      steps: [{ s: 'Çıkrık sorusu. Her öneride hangi kolun değiştiğini düşün.' }] },

    { t: 'Dişliler, bileşik makineler ve tasarım',
      steps: [
        { s: 'Dişli çarklar ve kasnaklar da basit makinedir. Programda yalnızca tanımaları beklenir. Özdeş iki dişli kuvveti değiştirmez, yalnızca dönme yönünü değiştirir.' },
        { s: 'İki ya da daha fazla basit makinenin birleşmesiyle bileşik makine oluşur.',
          h: '<table class="an-tbl"><tr><th>Bileşik makine</th><th>İçindeki basit makineler</th></tr><tr><td>Makas</td><td>kaldıraç + kama</td></tr><tr><td>Bisiklet</td><td>dişli ve zincir + çıkrık (pedal, gidon) + kaldıraç (fren kolu)</td></tr><tr><td>Kıyma makinesi</td><td>çıkrık + vida + kama</td></tr></table>' },
        { s: 'Tasarım sorularında önce amacı belirle: daha az kuvvet mi, yönü değiştirmek mi, hız mı? Sonra her parçanın görevini ayır.' },
        { s: 'Makaranın türünü neye bağlı olduğundan anla: tavana, duvara ya da ağaca bağlıysa sabit; yükle ya da araçla birlikte hareket ediyorsa hareketlidir.' },
        { s: 'Ve son tuzak: kolları eşit bir kaldıraçla yalnızca sabit makara kullanan bir düzenek kuvveti hiç azaltmaz. Amaca uygun olmayan şık genellikle budur.',
          h: '<div class="an-trap">Sabit makara (ya da sabit noktaya bağlı halka, ağaç) <b>kuvvet kazancı sağlamaz</b>, yalnızca yönü değiştirir.</div>' }
      ] },

    { t: 'Dişli ve kasnakta dönme yönü',
      base: '<svg class="an-svg" viewBox="0 0 340 210" role="img" aria-label="Dört bağlantı: değen dişliler zıt, düz kayış aynı, çapraz kayış zıt yönde döner; ortak mildeki kasnaklar aynı yönde aynı tur atar"><defs><marker id="fenMakineOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="acc"/></marker></defs>' +
        '<rect x="1" y="1" width="163" height="98" rx="8" class="box"/><rect x="176" y="1" width="163" height="98" rx="8" class="box"/><rect x="1" y="109" width="163" height="98" rx="8" class="box"/><rect x="176" y="109" width="163" height="98" rx="8" class="box"/>' +
        '<text x="82" y="16" font-size="12" font-weight="700" text-anchor="middle">Değen dişliler</text><text x="257" y="16" font-size="12" font-weight="700" text-anchor="middle">Düz kayış, zincir</text><text x="82" y="124" font-size="12" font-weight="700" text-anchor="middle">Çapraz kayış</text><text x="257" y="124" font-size="12" font-weight="700" text-anchor="middle">Ortak mil</text>' +
        '<g class="rv p1"><circle cx="66" cy="50" r="20" class="box"/><circle cx="66" cy="50" r="20" fill="none" class="st" stroke-width="6" stroke-dasharray="5.2 5.27"/><circle cx="100" cy="50" r="14" class="box"/><circle cx="100" cy="50" r="14" fill="none" class="st" stroke-width="6" stroke-dasharray="5.5 5.5"/><circle cx="66" cy="50" r="3" class="mut"/><circle cx="100" cy="50" r="3" class="mut"/><text x="82" y="93" font-size="12" font-weight="700" text-anchor="middle" class="acc">zıt yönde</text></g>' +
        '<path d="M43.8 68.6 A29 29 0 0 1 43.8 31.4" class="st dr p1" stroke-width="2.5" marker-end="url(#fenMakineOk)"/><path d="M117.6 64.8 A23 23 0 0 0 117.6 35.2" class="st dr p1" stroke-width="2.5" marker-end="url(#fenMakineOk)"/>' +
        '<g class="rv p2"><line x1="225" y1="32" x2="293" y2="38" class="st2"/><line x1="225" y1="68" x2="293" y2="62" class="st2"/><circle cx="225" cy="50" r="18" class="box"/><circle cx="293" cy="50" r="12" class="box"/><circle cx="225" cy="50" r="3" class="mut"/><circle cx="293" cy="50" r="3" class="mut"/><text x="257" y="93" font-size="12" font-weight="700" text-anchor="middle" class="acc">aynı yönde</text></g>' +
        '<path d="M205.1 66.7 A26 26 0 0 1 205.1 33.3" class="st dr p2" stroke-width="2.5" marker-end="url(#fenMakineOk)"/><path d="M308.3 37.1 A20 20 0 0 1 308.3 62.9" class="st dr p2" stroke-width="2.5" marker-end="url(#fenMakineOk)"/>' +
        '<g class="rv p3"><line x1="50" y1="140" x2="118" y2="170" class="st2"/><line x1="50" y1="176" x2="118" y2="146" class="st2"/><circle cx="50" cy="158" r="18" class="box"/><circle cx="118" cy="158" r="12" class="box"/><circle cx="50" cy="158" r="3" class="mut"/><circle cx="118" cy="158" r="3" class="mut"/><text x="82" y="201" font-size="12" font-weight="700" text-anchor="middle" class="acc">zıt yönde</text></g>' +
        '<path d="M30.1 174.7 A26 26 0 0 1 30.1 141.3" class="st dr p3" stroke-width="2.5" marker-end="url(#fenMakineOk)"/><path d="M133.3 170.9 A20 20 0 0 0 133.3 145.1" class="st dr p3" stroke-width="2.5" marker-end="url(#fenMakineOk)"/>' +
        '<g class="rv p4"><circle cx="257" cy="158" r="26" class="box"/><circle cx="257" cy="158" r="12" class="boxa"/><circle cx="257" cy="158" r="3" class="mut"/><text x="257" y="201" font-size="12" font-weight="700" text-anchor="middle" class="acc">aynı yön, aynı tur</text></g>' +
        '<path d="M231.7 179.2 A33 33 0 0 1 231.7 136.8" class="st dr p4" stroke-width="2.5" marker-end="url(#fenMakineOk)"/><path d="M282.3 136.8 A33 33 0 0 1 282.3 179.2" class="st dr p4" stroke-width="2.5" marker-end="url(#fenMakineOk)"/></svg>',
      steps: [
        { s: 'Dişli ve kasnak sorularında en çok dönme yönü sorulur. Dört bağlantı türünü tek tek görelim: her birinde yön ya korunur ya da ters döner.' },
        { s: 'Birbirine değen iki dişli her zaman zıt yönde döner. Biri saat yönünde dönerse öteki saatin tersine döner.', on: '.p1', w: 600 },
        { s: 'Düz bir kayışla bağlı kasnaklar aynı yönde döner. Bisikletin zinciri de düz kayış gibidir; iki dişliyi aynı yönde döndürür.', on: '.p2', w: 600 },
        { s: 'Kayış iki kasnağın arasında çarpı gibi kesişiyorsa buna çapraz kayış denir. Çapraz kayışla bağlı kasnaklar zıt yönde döner.', on: '.p3', w: 600 },
        { s: 'Aynı mile takılı kasnaklar tek parça gibidir. Büyük ya da küçük olsalar da aynı yönde döner, aynı sürede aynı sayıda tur atarlar.', on: '.p4', w: 600 },
        { s: 'Uzun bir düzenekte yönü halka halka izle. Değen dişli ve çapraz kayış yönü ters çevirir; düz kayış, zincir ve ortak mil yönü korur.',
          h: '<div class="an-rule"><b>Yön ters döner:</b> değen dişliler, çapraz kayış &nbsp;·&nbsp; <b>Yön korunur:</b> düz kayış, zincir, ortak mil</div>' },
        { s: 'Sık yapılan hata, kayış gördüğü her yerde aynı yön demek. Önce kayışın düz mü çapraz mı olduğuna bak. Yan yana üç dişlide birinci ile üçüncü aynı yönde döner.',
          h: '<div class="an-trap"><span class="an-bad-t">Kayışla bağlı kasnaklar hep aynı yönde döner.</span><br>Çapraz kayışta yön <b>ters</b> döner.</div>' }
      ] },
    { t: 'Dokun: hangileri aynı yönde?',
      steps: [{ s: 'Bu düzenekte dişliler, bir ortak mil ve iki kayış var. A dişlisinden başla, her bağlantıda yönü izle ve A ile aynı yönde dönenleri bul.' }],
      ia: { tip: 'gorselsec', q: '<p>A dişlisi saat yönünde dönüyor. <b>A ile aynı yönde</b> dönenlerin hepsine dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 210" role="group" aria-label="A, B, C dişlileri yan yana değiyor; C ile D kasnağı ortak milde; D ile E çapraz kayışla, E ile F düz kayışla bağlı"><defs><marker id="fenMakineOk2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="acc"/></marker></defs>' +
          '<line x1="120" y1="78" x2="120" y2="126" class="st" stroke-width="7" opacity="0.45"/><text x="130" y="106" font-size="12" class="mut">ortak mil</text>' +
          '<line x1="120" y1="128" x2="210" y2="172" class="st2"/><line x1="120" y1="172" x2="210" y2="128" class="st2"/><line x1="210" y1="128" x2="300" y2="128" class="st2"/><line x1="210" y1="172" x2="300" y2="172" class="st2"/>' +
          '<text x="165" y="200" font-size="12" text-anchor="middle" class="mut">çapraz kayış</text><text x="255" y="200" font-size="12" text-anchor="middle" class="mut">düz kayış</text>' +
          '<circle cx="40" cy="52" r="22" class="boxa"/><circle cx="40" cy="52" r="22" fill="none" class="st" stroke-width="6" stroke-dasharray="5.3 5.33"/><text x="40" y="57" font-size="15" font-weight="700" text-anchor="middle">A</text><path d="M16.3 71.9 A31 31 0 0 1 16.3 32.1" class="st" stroke-width="2.5" marker-end="url(#fenMakineOk2)"/>' +
          '<g data-b="b" aria-label="B dişlisi"><circle cx="80" cy="52" r="18" class="box"/><circle cx="80" cy="52" r="18" fill="none" class="st" stroke-width="6" stroke-dasharray="5.1 5.18"/><text x="80" y="57" font-size="15" font-weight="700" text-anchor="middle">B</text></g>' +
          '<g data-b="c" aria-label="C dişlisi"><circle cx="120" cy="52" r="22" class="box"/><circle cx="120" cy="52" r="22" fill="none" class="st" stroke-width="6" stroke-dasharray="5.3 5.33"/><text x="120" y="57" font-size="15" font-weight="700" text-anchor="middle">C</text></g>' +
          '<g data-b="d" aria-label="D kasnağı"><circle cx="120" cy="150" r="22" class="box"/><text x="120" y="155" font-size="15" font-weight="700" text-anchor="middle">D</text></g>' +
          '<g data-b="e" aria-label="E kasnağı"><circle cx="210" cy="150" r="22" class="box"/><text x="210" y="155" font-size="15" font-weight="700" text-anchor="middle">E</text></g>' +
          '<g data-b="f" aria-label="F kasnağı"><circle cx="300" cy="150" r="22" class="box"/><text x="300" y="155" font-size="15" font-weight="700" text-anchor="middle">F</text></g></svg>',
        dogru: ['c', 'd'],
        hint: 'A’dan başla ve her bağlantıda dur: bu bağlantı yönü ters mi çeviriyor, yoksa koruyor mu? F’ye gelmeden önce E’nin yönünü bulmalısın.',
        why: 'A saat yönünde, B tersine, C yine saat yönünde döner. D, C ile ortak milde: saat yönü. Çapraz kayış E’yi ters çevirir, F de düz kayışla E gibi döner. Tuzak: F’yi kayışla bağlı diye A ile aynı sanmak.' } },
    { t: 'Diş sayısı, tur ve bisiklet',
      base: '<svg class="an-svg" viewBox="0 0 340 172" role="img" aria-label="24 dişli büyük çark 1 tur atarken ona değen 12 dişli küçük çark 2 tur atar"><defs><marker id="fenMakineOk3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="acc"/></marker></defs>' +
        '<g class="rv t1"><circle cx="100" cy="78" r="44" class="box"/><circle cx="100" cy="78" r="44" fill="none" class="st" stroke-width="7" stroke-dasharray="5.8 5.72"/><circle cx="166" cy="78" r="22" class="box"/><circle cx="166" cy="78" r="22" fill="none" class="st" stroke-width="7" stroke-dasharray="5.8 5.72"/><circle cx="100" cy="78" r="4" class="mut"/><circle cx="166" cy="78" r="3" class="mut"/><circle cx="100" cy="34" r="5" class="acc"/><circle cx="166" cy="56" r="5" class="acc"/><text x="100" y="146" font-size="13" text-anchor="middle">24 diş</text><text x="166" y="146" font-size="13" text-anchor="middle">12 diş</text></g>' +
        '<path d="M54.1 104.5 A53 53 0 0 1 54.1 51.5" class="st dr t1" stroke-width="2.5" marker-end="url(#fenMakineOk3)"/><path d="M189.7 97.9 A31 31 0 0 0 189.7 58.1" class="st dr t1" stroke-width="2.5" marker-end="url(#fenMakineOk3)"/>' +
        '<g class="rv t2"><text x="100" y="166" font-size="13" font-weight="700" text-anchor="middle" class="acc">1 tur</text><text x="166" y="166" font-size="13" font-weight="700" text-anchor="middle" class="acc">2 tur</text></g>' +
        '<g class="rv t3"><text x="212" y="62" font-size="13" font-weight="700" class="acc">24 × 1 = 12 × 2</text><text x="212" y="82" font-size="12" class="mut">diş × tur sayısı</text><text x="212" y="98" font-size="12" class="mut">iki çarkta eşittir</text></g></svg>',
      steps: [
        { s: 'Şimdi tur sayısına bakalım. Büyük çarkta 24, küçük çarkta 12 diş var. Dönerken aynı sürede iki çarktan da eşit sayıda diş geçer.', on: '.t1', w: 600 },
        { s: 'Büyük çark 1 tur atınca 24 dişi geçer. Küçük çarkın 24 dişi geçirmesi için 2 tur atması gerekir.', on: '.t2' },
        { s: 'Kısacası diş sayısı ile tur sayısının çarpımı iki çarkta eşittir. Diş sayısı yarıysa tur sayısı iki katıdır; küçük çark daha hızlı döner.', on: '.t3' },
        { s: 'Kayışla bağlı kasnaklarda aynı ilişki yarıçapla kurulur, çünkü kayış iki kasnakta da eşit yol alır. Bir örnek çözelim.',
          h: '<div class="an-ex"><span class="an-l">Düz kayışla bağlı kasnaklar: yarıçaplar 30 cm ve 10 cm. Büyük kasnak 2 tur atıyor.</span><span class="an-l rv x1">30 × 2 = 10 × ? → küçük kasnak <b>6 tur</b></span><span class="an-l rv x2">düz kayış → <b>aynı yönde</b></span></div>' },
        { s: 'Büyük kasnağın 2 turunda kayış küçük kasnağı 6 tur döndürür. Yarıçap üçte bir, tur sayısı 3 katı.', v: 'Büyük kasnağın iki turunda kayış küçük kasnağı altı tur döndürür. Yarıçap üçte bir, tur sayısı üç katı.', on: '.x1' },
        { s: 'Kayış düz olduğu için ikisi aynı yönde döner. Kayış çapraz olsaydı tur sayısı yine 6 olurdu, yalnızca yön ters dönerdi.', v: 'Kayış düz olduğu için ikisi aynı yönde döner. Kayış çapraz olsaydı tur sayısı yine altı olurdu, yalnızca yön ters dönerdi.', on: '.x2' },
        { s: 'Bisiklet bu bilgilerin birleştiği bir bileşik makinedir. Pedal kolu ön dişliyi çevirir, zincir dönmeyi arka dişliye taşır.',
          h: '<table class="an-tbl"><tr><th>Parça</th><th>Basit makine</th><th>Görevi</th></tr><tr><td>pedal kolu ve ön dişli</td><td>çıkrık</td><td>ayağın kuvvetiyle dişliyi döndürmek</td></tr><tr><td>zincir ve iki dişli</td><td>dişli çark</td><td>dönmeyi arka tekere aynı yönde taşımak</td></tr><tr><td>fren kolu</td><td>kaldıraç</td><td>az kuvvetle freni sıkmak</td></tr></table>' },
        { s: 'Ön dişli arka dişliden büyük, bu yüzden arka tekerlek pedaldan çok tur atar. Bisiklet hızdan kazandırır; altın kurala göre bedeli kuvvetten kayıptır.' }
      ] },
    { t: 'Boşluk: kaç tur, hangi yön?',
      steps: [{ s: 'Diş sayılarından tur sayısını, bağlantının türünden de yönü bul. Boşlukları doğru kartlarla doldur.' }],
      ia: { tip: 'bosluk', q: '<p>36 dişli büyük çark ile 12 dişli küçük çark birbirine değiyor. Cümleleri tamamla.</p>',
        metin: 'Büyük çark 1 tur atınca küçük çark [_] tur atar.<br>Küçük çark 6 tur atınca büyük çark [_] tur atar.<br>İki çark [_] yönde döner.',
        secenek: ['3', '{{1|3}}', '2', '18', 'aynı', 'zıt'], cevap: ['3', '2', 'zıt'],
        hint: 'Aynı sürede iki çarktan eşit sayıda diş geçer. Önce kaç diş geçtiğini bul, sonra bunu soruda istenen çarkın diş sayısına böl.',
        why: 'Büyük çarkın 1 turunda 36 diş geçer; küçük çark 36 ÷ 12 = 3 tur atar. Küçüğün 6 turunda 72 diş geçer; büyük 72 ÷ 36 = 2 tur atar. Değen çarklar zıt döner. Tuzak: 6 × 3 = 18 demek.',
        whyV: 'Büyük çarkın bir turunda otuz altı diş geçer; küçük çark otuz altı bölü on iki, üç tur atar. Küçüğün altı turunda yetmiş iki diş geçer; büyük çark yetmiş iki bölü otuz altı, iki tur atar. Değen çarklar zıt yönde döner. Tuzak: altı çarpı üç, on sekiz demek.' } },
    { t: 'Ele: kuvvetten kazanç yok',
      steps: [{ s: 'Son etkinlik. Aşağıdakilerden kuvvetten kazanç sağlamayanları ele.' }],
      ia: { tip: 'eleme', q: '<p><b>Kuvvetten kazanç sağlamayanları</b> ele.</p>',
        ogeler: ['Sabit makara', 'Hareketli makara', 'Cımbız', 'El arabası', 'Özdeş iki dişli', 'Kuyu çıkrığı', 'Sürtünmesiz rampa'],
        ele: [0, 2, 4],
        hint: 'Üç tanesi ya yalnızca yönü değiştirir ya da kuvvet kolu kısa olduğu için yoldan kazandırır.',
        why: 'Sabit makara ve özdeş dişliler yalnızca yönü değiştirir; cımbızda kuvvet ortada, kuvvetten kayıp vardır. Hareketli makara, el arabası, çıkrık ve rampa kuvveti küçültür.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Aynı yük, sürtünmesiz iki eğik düzlemden çıkarılıyor. <b>P</b> düzeneğinin boyu <b>6 m</b>, yüksekliği <b>2 m</b>; <b>S</b> düzeneğinin boyu <b>3 m</b>, yüksekliği <b>1 m</b>’dir. Buna göre hangisi <b>doğrudur</b>?</p>',
        c: ['P daha uzun olduğu için P’de daha az kuvvet gerekir.', 'S daha kısa olduğu için S’de daha az kuvvet gerekir.', 'İki düzenekte gereken kuvvet eşittir.', 'P’de işten kazanç sağlanır.'], a: 'C',
        hint: 'Boy ile yüksekliğin oranına, yani eğime bak. İki düzenekte eğim farklı mı?',
        why: 'P’de 6 ÷ 2 = 3, S’de 3 ÷ 1 = 3; eğimler aynı. Bu yüzden gereken kuvvet eşittir. Hiçbir basit makine işten kazanç sağlamaz.',
        whyV: 'P’de boy, yüksekliğin üç katı; S’de de üç katı. Eğimler aynı olduğu için gereken kuvvet eşittir. Hiçbir basit makine işten kazanç sağlamaz.' },
      steps: [{ s: 'Son ara soru! Uzunluğa değil, eğime odaklan.' }] }
  ]
};
