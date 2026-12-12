/* Adım Adım Anlatım · İnkılap Tarihi · Demokratikleşme Çabaları (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['ink-demokrasi'] = {
  title: 'Demokratikleşme Çabaları',
  desc: 'Çok partili hayata geçiş denemeleri: Terakkiperver ve Serbest Cumhuriyet fırkaları, Cumhuriyete yönelik tehditler, ordunun siyasetten ayrılması ve kadınların siyasi hakları.',
  ozet: [
    'Demokraside birden fazla parti gerekir: farklı görüşler temsil edilir, iktidar denetlenir.',
    'Halk Fırkası 9 Eylül 1923’te Mustafa Kemal tarafından kuruldu; 1924’te adı Cumhuriyet Halk Fırkası oldu.',
    'İlk muhalefet partisi Terakkiperver Cumhuriyet Fırkası’dır (17 Kasım 1924; Kâzım Karabekir, Rauf, Ali Fuat, Refet, Adnan). Liberal ekonomi; Şeyh Sait İsyanı sonrası Takrir-i Sükûn’a dayanılarak hükûmet kararıyla kapatıldı (1925).',
    'Serbest Cumhuriyet Fırkası (12 Ağustos 1930) Atatürk’ün isteğiyle Ali Fethi Bey tarafından kuruldu; liberaldi; rejim karşıtları dolunca kurucusu tarafından kapatıldı (17 Kasım 1930).',
    'Ortak yönleri: Cumhuriyete bağlı, liberal ekonomi, tek dereceli seçim; ikisi de rejim karşıtlarının sızması yüzünden kapandı. Fark: TCF hükûmet kararıyla kapatıldı, SCF kendini feshetti.',
    'Şeyh Sait İsyanı (1925) iç sorundur ama Musul’u kaybetmemizde etkili oldu. İzmir Suikastı’nda İstiklal Mahkemesi, Menemen Olayı’nda (1930) Divan-ı Harp yargıladı.',
    'Ordu siyasetten ayrıldı: 1924’te Genelkurmay hükûmet dışına çıktı, milletvekili komutanlar ya askerliği ya vekilliği seçti. Kadınlara siyasi haklar 1930, 1933, 1934.',
    'Çok partili hayata kalıcı geçiş 1945–1946’da oldu: Millî Kalkınma Partisi (1945), Demokrat Parti (1946); 1950’de iktidar seçimle değişti.'
  ],
  scenes: [
    { t: 'Demokrasi neden birden çok parti ister?',
      base: '<svg class="an-svg" viewBox="0 0 340 120" role="img" aria-label="Halk, iktidar ve muhalefet ilişkisi şeması">' +
      '<rect x="110" y="4" width="120" height="32" rx="9" class="boxa rv p0"/>' +
      '<text x="170" y="25" font-size="13" text-anchor="middle" font-weight="700" class="rv p0">HALK · seçim</text>' +
      '<path class="st dr p1" d="M170 36 L170 54 M70 54 L270 54 M70 54 L70 66 M270 54 L270 66"/>' +
      '<rect x="10" y="66" width="120" height="32" rx="9" class="box rv p1"/>' +
      '<text x="70" y="87" font-size="13" text-anchor="middle" font-weight="700" class="rv p1">İktidar</text>' +
      '<text x="70" y="114" font-size="11" text-anchor="middle" class="mut rv p1">ülkeyi yönetir</text>' +
      '<rect x="210" y="66" width="120" height="32" rx="9" class="box rv p2"/>' +
      '<text x="270" y="87" font-size="13" text-anchor="middle" font-weight="700" class="rv p2">Muhalefet</text>' +
      '<text x="270" y="114" font-size="11" text-anchor="middle" class="mut rv p2">denetler, seçenek sunar</text>' +
      '<path class="st2 dr p2" d="M208 82 L134 82"/>' +
      '<text x="171" y="77" font-size="11" text-anchor="middle" font-weight="700" class="acc rv p2">denetim</text>' +
      '</svg>',
      steps: [
        { s: 'Merhaba! Bu derste genç Cumhuriyet’in demokrasiyi nasıl güçlendirmeye çalıştığını konuşacağız.', on: '.p0' },
        { s: 'Önce temel soru: Demokraside neden birden fazla parti olmalı? Çünkü halkın farklı görüşleri meclise ancak böyle yansır.', on: '.p1',
          h: '<div class="an-grid"><div><b>Çoğulculuk</b>farklı görüşler temsil edilir</div><div><b>Denetim</b>iktidarın yaptıkları denetlenir</div><div><b>Millî irade</b>halkın sesi meclise tam yansır</div></div>' },
        { s: 'Bir de iktidarın yaptıklarını denetleyecek bir muhalefet gerekir. Tek parti varsa bu denetim zayıf kalır.', on: '.p2' },
        { s: 'Atatürk döneminde çok partili hayata iki kez geçilmeye çalışıldı. İkisi de kısa sürdü. Neden? Şimdi göreceğiz.',
          h: '<div class="an-rule">1. deneme → <b>1924</b> Terakkiperver · 2. deneme → <b>1930</b> Serbest · Kalıcı geçiş → <b>1946</b></div>' }
      ] },

    { t: 'Çok partinin katkısı',
      steps: [{ s: 'Çok partili hayatın demokrasiye ne kattığını düşün. Bu listede katkı olmayanlar da var; onları ele.' }],
      ia: { tip: 'eleme', q: '<p>Çok partili hayatın demokrasiye <b>katkısı olmayanları</b> ele.</p>',
        ogeler: ['Farklı görüşler temsil edilir', 'Muhalefet ortadan kalkar', 'İktidar denetlenir', 'Millî irade meclise yansır', 'Kararları tek kişi alır', 'Halk seçim yaparken seçeneği olur'],
        ele: [1, 4],
        hint: 'Demokrasi denetim ve seçenek ister. Hangi maddeler denetimi ve seçeneği azaltıyor?',
        why: 'Çok parti; farklı görüşlerin temsilini, iktidarın denetlenmesini, millî iradenin meclise yansımasını ve halka seçenek sunar. Muhalefetin kalkması ve tek kişinin karar vermesi demokrasiye aykırıdır.' } },
    { t: 'Zaman şeridi',
      base: '<svg class="an-svg" viewBox="0 0 340 265" role="img" aria-label="Demokratikleşme çabaları ve rejim karşıtı olaylar zaman şeridi">' +
      '<path class="st dr t1" d="M100 12 L100 257"/>' +
      '<circle cx="100" cy="22" r="6" class="box rv t1"/>' +
      '<text x="88" y="27" font-size="13" text-anchor="end" font-weight="700" class="mut rv t1">9 Eyl 1923</text>' +
      '<text x="114" y="27" font-size="13" class="rv t1">Halk Fırkası kuruldu</text>' +
      '<circle cx="100" cy="53" r="6" class="boxa rv t2"/>' +
      '<text x="88" y="58" font-size="13" text-anchor="end" font-weight="700" class="acc rv t2">17 Kas 1924</text>' +
      '<text x="114" y="52" font-size="13" class="rv t2">Terakkiperver Cumhuriyet Fırkası</text>' +
      '<text x="114" y="67" font-size="11" class="mut rv t2">ilk muhalefet partisi</text>' +
      '<circle cx="100" cy="84" r="6" class="box rv t3"/>' +
      '<text x="88" y="89" font-size="13" text-anchor="end" font-weight="700" class="mut rv t3">Şub 1925</text>' +
      '<text x="114" y="89" font-size="13" class="rv t3">Şeyh Sait İsyanı</text>' +
      '<circle cx="100" cy="115" r="6" class="box rv t4"/>' +
      '<text x="88" y="120" font-size="13" text-anchor="end" font-weight="700" class="mut rv t4">Haz 1926</text>' +
      '<text x="114" y="120" font-size="13" class="rv t4">İzmir Suikastı girişimi</text>' +
      '<circle cx="100" cy="146" r="6" class="boxa rv t5"/>' +
      '<text x="88" y="151" font-size="13" text-anchor="end" font-weight="700" class="acc rv t5">12 Ağu 1930</text>' +
      '<text x="114" y="145" font-size="13" class="rv t5">Serbest Cumhuriyet Fırkası</text>' +
      '<text x="114" y="160" font-size="11" class="mut rv t5">ikinci muhalefet partisi</text>' +
      '<circle cx="100" cy="177" r="6" class="box rv t6"/>' +
      '<text x="88" y="182" font-size="13" text-anchor="end" font-weight="700" class="mut rv t6">23 Ara 1930</text>' +
      '<text x="114" y="182" font-size="13" class="rv t6">Menemen Olayı</text>' +
      '<circle cx="100" cy="208" r="6" class="box rv t7"/>' +
      '<text x="88" y="213" font-size="13" text-anchor="end" font-weight="700" class="mut rv t7">1930–1934</text>' +
      '<text x="114" y="213" font-size="13" class="rv t7">Kadınlara siyasi haklar</text>' +
      '<circle cx="100" cy="239" r="6" class="boxa rv t8"/>' +
      '<text x="88" y="244" font-size="13" text-anchor="end" font-weight="700" class="acc rv t8">1945–1946</text>' +
      '<text x="114" y="244" font-size="13" class="rv t8">Çok partili hayata kalıcı geçiş</text>' +
      '</svg>',
      steps: [
        { s: 'Olayları bir şeride dizelim; sınavda kronoloji çok önemli.', mk: '.t1' },
        { s: '1923’te Halk Fırkası kuruldu. 1924’te ilk muhalefet partisi, Terakkiperver Cumhuriyet Fırkası geldi.', v: 'Bin dokuz yüz yirmi üçte Halk Fırkası kuruldu. Bin dokuz yüz yirmi dörtte ilk muhalefet partisi, Terakkiperver Cumhuriyet Fırkası geldi.', on: '.t1,.t2' },
        { s: 'Hemen ardından Cumhuriyete yönelik iki tehdit: Şeyh Sait İsyanı ve İzmir Suikastı girişimi.', on: '.t3,.t4' },
        { s: '1930’da ikinci deneme, Serbest Cumhuriyet Fırkası. Aynı yılın sonunda Menemen Olayı yaşandı.', v: 'Bin dokuz yüz otuzda ikinci deneme, Serbest Cumhuriyet Fırkası. Aynı yılın sonunda Menemen Olayı yaşandı.', on: '.t5,.t6' },
        { s: 'Kadınlara siyasi haklar verildi. Çok partili hayata kalıcı geçiş ise Atatürk’ten sonra, 1945 ve 1946’da oldu.', v: 'Kadınlara siyasi haklar verildi. Çok partili hayata kalıcı geçiş ise Atatürk’ten sonra, bin dokuz yüz kırk beş ve bin dokuz yüz kırk altıda oldu.', on: '.t7,.t8' }
      ] },

    { t: 'İlk parti: Halk Fırkası',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Müdafaa-i Hukuk Grubu’ndan Cumhuriyet Halk Fırkası’na akış şeması">' +
      '<rect x="4" y="8" width="150" height="44" rx="9" class="box rv f1"/>' +
      '<text x="79" y="27" font-size="12" text-anchor="middle" font-weight="700" class="rv f1">Müdafaa-i Hukuk</text>' +
      '<text x="79" y="43" font-size="11" text-anchor="middle" class="mut rv f1">Grubu · mecliste</text>' +
      '<path class="st dr f2" d="M156 30 L184 30"/>' +
      '<rect x="186" y="8" width="150" height="44" rx="9" class="boxa rv f2"/>' +
      '<text x="261" y="27" font-size="12" text-anchor="middle" font-weight="700" class="rv f2">Halk Fırkası</text>' +
      '<text x="261" y="43" font-size="11" text-anchor="middle" class="mut rv f2">9 Eylül 1923</text>' +
      '<path class="st dr f3" d="M261 54 L261 76"/>' +
      '<rect x="186" y="78" width="150" height="44" rx="9" class="box rv f3"/>' +
      '<text x="261" y="97" font-size="12" text-anchor="middle" font-weight="700" class="rv f3">Cumhuriyet Halk F.</text>' +
      '<text x="261" y="113" font-size="11" text-anchor="middle" class="mut rv f3">10 Kasım 1924</text>' +
      '<path class="st2 dr f4" d="M184 100 L156 100"/>' +
      '<rect x="4" y="78" width="150" height="44" rx="9" class="box rv f4"/>' +
      '<text x="79" y="97" font-size="12" text-anchor="middle" font-weight="700" class="rv f4">Tek parti</text>' +
      '<text x="79" y="113" font-size="11" text-anchor="middle" class="mut rv f4">mecliste muhalefet yok</text>' +
      '<text x="170" y="143" font-size="12" text-anchor="middle" font-weight="700" class="acc rv f4">Soru: iktidarı kim denetleyecek?</text>' +
      '</svg>',
      steps: [
        { s: 'Önce ilk partiyi tanıyalım. Mecliste Millî Mücadele’yi yürüten grubun adı Müdafaa-i Hukuk Grubu’ydu.', v: 'Önce ilk partiyi tanıyalım. Mecliste Millî Mücadele’yi yürüten grubun adı Müdafaai Hukuk Grubu’ydu.', on: '.f1' },
        { s: '9 Eylül 1923’te Mustafa Kemal bu gruptan Halk Fırkası’nı kurdu. Millî Mücadele’den doğan ilk parti budur.', on: '.f2' },
        { s: '10 Kasım 1924’te adı Cumhuriyet Halk Fırkası oldu. Bir süre mecliste tek parti olarak kaldı.', on: '.f3' },
        { s: 'Peki iktidarı kim denetleyecekti? Muhalefet ihtiyacı işte buradan doğdu.', on: '.f4' }
      ] },

    { t: 'Terakkiperver Cumhuriyet Fırkası',
      base: '<svg class="an-svg" viewBox="0 0 340 178" role="img" aria-label="Cumhuriyet Halk Fırkası ile Terakkiperver Cumhuriyet Fırkası programlarının karşılaştırması">' +
      '<rect x="88" y="4" width="122" height="28" rx="8" class="box rv k0"/>' +
      '<text x="149" y="23" font-size="12" text-anchor="middle" font-weight="700" class="rv k0">C. Halk Fırkası</text>' +
      '<rect x="214" y="4" width="122" height="28" rx="8" class="boxa rv k0"/>' +
      '<text x="275" y="23" font-size="12" text-anchor="middle" font-weight="700" class="rv k0">Terakkiperver</text>' +
      '<rect x="0" y="40" width="336" height="28" rx="8" class="box rv k1"/>' +
      '<text x="6" y="59" font-size="12" class="mut rv k1">Seçim</text>' +
      '<text x="149" y="59" font-size="12" text-anchor="middle" class="rv k1">iki dereceli</text>' +
      '<text x="275" y="59" font-size="12" text-anchor="middle" font-weight="700" class="acc rv k1">tek dereceli</text>' +
      '<rect x="0" y="76" width="336" height="28" rx="8" class="box rv k2"/>' +
      '<text x="6" y="95" font-size="12" class="mut rv k2">Yönetim</text>' +
      '<text x="149" y="95" font-size="12" text-anchor="middle" class="rv k2">merkeziyetçi</text>' +
      '<text x="275" y="95" font-size="12" text-anchor="middle" font-weight="700" class="acc rv k2">yerinden yönetim</text>' +
      '<rect x="0" y="112" width="336" height="28" rx="8" class="box rv k3"/>' +
      '<text x="6" y="131" font-size="12" class="mut rv k3">Ekonomi</text>' +
      '<text x="149" y="131" font-size="12" text-anchor="middle" class="rv k3">zamanla devletçi</text>' +
      '<text x="275" y="131" font-size="12" text-anchor="middle" font-weight="700" class="acc rv k3">liberal</text>' +
      '<rect x="0" y="148" width="336" height="28" rx="8" class="box rv k4"/>' +
      '<text x="6" y="167" font-size="12" class="mut rv k4">İnkılaplar</text>' +
      '<text x="149" y="167" font-size="12" text-anchor="middle" class="rv k4">hızlı, köklü</text>' +
      '<text x="275" y="167" font-size="12" text-anchor="middle" font-weight="700" class="acc rv k4">zamana yayılsın</text>' +
      '</svg>',
      steps: [
        { s: '17 Kasım 1924’te ilk muhalefet partisi kuruldu: Terakkiperver Cumhuriyet Fırkası. Başkanı Kâzım Karabekir’di.', v: 'On yedi Kasım bin dokuz yüz yirmi dörtte ilk muhalefet partisi kuruldu: Terakkiperver Cumhuriyet Fırkası. Başkanı Kâzım Karabekir’di.', on: '.k0',
          h: '<div class="an-ex"><span class="an-l"><b>Kurucular:</b> Kâzım Karabekir, Rauf Orbay, Ali Fuat Cebesoy, Refet Bele, Adnan Adıvar</span></div>' },
        { s: 'Kurucuları Millî Mücadele’nin tanınmış komutanlarıydı. Programları iktidardan nerede ayrılıyordu? Önce seçim ve yönetim.', on: '.k1,.k2' },
        { s: 'Ekonomide liberaldiler; inkılapların da zamana yayılarak yapılmasını istiyorlardı.', on: '.k3,.k4' },
        { s: 'Programındaki “dinî düşünce ve inançlara saygılıdır” maddesi rejim karşıtlarınca istismar edildi.', v: 'Programındaki, dinî düşünce ve inançlara saygılıdır maddesi, rejim karşıtlarınca istismar edildi.',
          h: '<div class="an-trap">Program maddesi: “Fırka, dinî düşünce ve inançlara saygılıdır.” → Cumhuriyet ve laiklik karşıtları partiye bu maddeyle sızdı.</div>' },
        { s: 'Şeyh Sait İsyanı’ndan sonra, 1925’te Takrir-i Sükûn Kanunu’na dayanılarak hükûmet kararıyla kapatıldı.', v: 'Şeyh Sait İsyanı’ndan sonra, bin dokuz yüz yirmi beşte Takriri Sükûn Kanunu’na dayanılarak hükûmet kararıyla kapatıldı.',
          h: '<div class="an-rule"><b>3 Haziran 1925:</b> Takrir-i Sükûn’a dayanılarak Bakanlar Kurulu kararıyla kapatıldı · ömrü yaklaşık 7 ay</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Cumhuriyet döneminde kurulan ilk muhalefet partisi; ekonomide liberal politikayı savunmuş, kurucuları arasında Millî Mücadele’nin önde gelen komutanları yer almış ve Şeyh Sait İsyanı’ndan sonra kapatılmıştır.</p><p>Sözü edilen parti aşağıdakilerden hangisidir?</p>',
        c: ['Halk Fırkası', 'Terakkiperver Cumhuriyet Fırkası', 'Serbest Cumhuriyet Fırkası', 'Demokrat Parti'], a: 'B',
        hint: 'İlk muhalefet partisi hangisiydi? Hangisi Şeyh Sait İsyanı’ndan (1925) sonra kapatıldı?',
        why: 'İlk muhalefet partisi Terakkiperver Cumhuriyet Fırkası’dır (1924). Serbest Cumhuriyet Fırkası ikinci muhalefet partisidir (1930); Demokrat Parti 1946’da kuruldu.',
        whyV: 'İlk muhalefet partisi Terakkiperver Cumhuriyet Fırkası’dır. Serbest Cumhuriyet Fırkası ikinci muhalefet partisidir, bin dokuz yüz otuzda kuruldu; Demokrat Parti ise bin dokuz yüz kırk altıda.' },
      steps: [{ s: 'Sıra sende. LGS’de çeldirici olarak çoğu zaman diğer parti verilir.', v: 'Sıra sende. le ge se’de çeldirici olarak çoğu zaman diğer parti verilir.' }] },

    { t: 'Şeyh Sait İsyanı: zincirleme sonuçlar',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Şeyh Sait İsyanı’nın iç ve dış politikadaki sonuçları akış şeması">' +
      '<rect x="80" y="4" width="180" height="32" rx="9" class="boxa rv s1"/>' +
      '<text x="170" y="25" font-size="13" text-anchor="middle" font-weight="700" class="rv s1">Şeyh Sait İsyanı · 1925</text>' +
      '<text x="170" y="52" font-size="11" text-anchor="middle" class="mut rv s1">amaç: Cumhuriyeti ve laikliği yıkmak</text>' +
      '<path class="st dr s2" d="M140 58 L90 80"/>' +
      '<text x="100" y="70" font-size="11" text-anchor="end" class="mut rv s2">iç politika</text>' +
      '<rect x="4" y="82" width="160" height="46" rx="9" class="box rv s2"/>' +
      '<text x="84" y="101" font-size="13" text-anchor="middle" font-weight="700" class="rv s2">Takrir-i Sükûn</text>' +
      '<text x="84" y="119" font-size="11" text-anchor="middle" class="mut rv s2">+ İstiklal Mahkemeleri</text>' +
      '<path class="st dr s4" d="M84 130 L84 148"/>' +
      '<rect x="4" y="150" width="160" height="42" rx="9" class="box rv s4"/>' +
      '<text x="84" y="168" font-size="12" text-anchor="middle" font-weight="700" class="rv s4">Terakkiperver kapandı</text>' +
      '<text x="84" y="184" font-size="11" text-anchor="middle" class="mut rv s4">3 Haziran 1925</text>' +
      '<path class="st2 dr s3" d="M200 58 L250 80"/>' +
      '<text x="240" y="70" font-size="11" class="mut rv s3">dış politika</text>' +
      '<rect x="176" y="82" width="160" height="46" rx="9" class="box rv s3"/>' +
      '<text x="256" y="101" font-size="12" text-anchor="middle" font-weight="700" class="rv s3">Ordu isyanla uğraştı</text>' +
      '<text x="256" y="119" font-size="11" text-anchor="middle" class="mut rv s3">Musul’a harekât yapılamadı</text>' +
      '<path class="st2 dr s5" d="M256 130 L256 148"/>' +
      '<rect x="176" y="150" width="160" height="42" rx="9" class="boxa rv s5"/>' +
      '<text x="256" y="168" font-size="12" text-anchor="middle" font-weight="700" class="rv s5">Musul Irak’a bırakıldı</text>' +
      '<text x="256" y="184" font-size="11" text-anchor="middle" class="mut rv s5">1926 Ankara Antlaşması</text>' +
      '</svg>',
      steps: [
        { s: 'Şubat 1925’te Şeyh Sait İsyanı çıktı. Amaç Cumhuriyeti ve laikliği yıkmaktı; Musul sorunu sürerken İngiltere’nin kışkırtması da etkiliydi.', v: 'Şubat bin dokuz yüz yirmi beşte Şeyh Sait İsyanı çıktı. Amaç Cumhuriyeti ve laikliği yıkmaktı; Musul sorunu sürerken İngiltere’nin kışkırtması da etkiliydi.', on: '.s1' },
        { s: 'Fethi Bey hükûmeti çekildi, İsmet Paşa geldi. Takrir-i Sükûn Kanunu çıkarıldı, İstiklal Mahkemeleri kuruldu.', v: 'Fethi Bey hükûmeti çekildi, İsmet Paşa geldi. Takriri Sükûn Kanunu çıkarıldı, İstiklal Mahkemeleri kuruldu.', on: '.s2' },
        { s: 'Takrir-i Sükûn hükûmete olağanüstü yetki veriyordu. Bu kanuna dayanılarak Terakkiperver Fırka da kapatıldı.', v: 'Takriri Sükûn hükûmete olağanüstü yetki veriyordu. Bu kanuna dayanılarak Terakkiperver Fırka da kapatıldı.', on: '.s4' },
        { s: 'Şimdi öbür kola bak: ordu isyanla uğraşırken Musul’a askerî bir harekât yapılamadı.', on: '.s3' },
        { s: 'Burada iç ve dış politika birbirine bağlanıyor, dikkat et.', on: '.s5',
          h: '<div class="an-trap">Şeyh Sait İsyanı bir <b>iç</b> sorundur; ama ordu bununla uğraşırken Musul’a harekât yapılamadı ve 1926’da Musul Irak’a bırakıldı → iç sorun dış politikada kayba yol açtı.</div>' }
      ] },

    { t: 'İzmir Suikastı girişimi (1926)',
      steps: [
        { s: 'Haziran 1926’da İzmir’de Mustafa Kemal’e suikast planlandı. Bir ihbarla önlendi ve suçlular İstiklal Mahkemesi’nde yargılandı.', v: 'Haziran bin dokuz yüz yirmi altıda İzmir’de Mustafa Kemal’e suikast planlandı. Bir ihbarla önlendi ve suçlular İstiklal Mahkemesi’nde yargılandı.',
          h: '<div class="an-ex"><span class="an-l"><b>Plan:</b> Ziya Hurşit ve arkadaşları</span><span class="an-l"><b>Önlenme:</b> Giritli Şevki’nin ihbarı</span><span class="an-l"><b>Yargı:</b> İstiklal Mahkemesi</span></div>' },
        { s: 'Plan ortaya çıkınca Atatürk bir demeç verdi. En ünlü cümlesi şudur.', h: '<div class="an-big" style="font-size:16px">“Benim naçiz vücudum elbet bir gün toprak olacaktır; fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır.”</div>', v: 'Plan ortaya çıkınca Atatürk bir demeç verdi. En ünlü cümlesi şudur: Benim naçiz vücudum elbet bir gün toprak olacaktır; fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır.' },
        { s: 'Demeçte halkın mektup ve telgraflarla destek verdiğini, saldırının asıl hedefinin Cumhuriyet ve ilkeleri olduğunu söyledi.',
          h: '<table class="an-tbl"><tr><th>Soru</th><th>Demeçte var mı?</th></tr>' +
            '<tr class="rv q1"><td>Halk nasıl tepki verdi?</td><td class="an-ok-t">mektup ve telgraflar</td></tr>' +
            '<tr class="rv q1"><td>Asıl hedef neydi?</td><td class="an-ok-t">Cumhuriyet ve ilkeleri</td></tr>' +
            '<tr class="rv q1"><td>Amaçlarına ulaştılar mı?</td><td class="an-ok-t">boşa çıkarıldı</td></tr>' +
            '<tr class="rv q2"><td>Suçlular nerede yargılandı?</td><td><span class="an-bad-t">demeçte yok</span></td></tr></table>', on: '.q1' },
        { s: 'LGS bu demeçten “hangi sorunun cevabı yoktur?” diye sordu. Bilgin doğru olsa da metinde yoksa cevap odur.', v: 'le ge se bu demeçten, hangi sorunun cevabı yoktur, diye sordu. Bilgin doğru olsa da metinde yoksa cevap odur.', on: '.q2', mk: '.q2 td' }
      ] },

    { t: 'Tehditlerde tuzak',
      steps: [{ s: 'İsyan ve suikast girişimi sınavda sık karıştırılır. Her ifade için doğru mu, yanlış mı, karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: 'Şeyh Sait İsyanı, Musul sorununun aleyhimize çözülmesinde etkili oldu.', d: true, a: 'Ordu isyanla uğraşırken Musul’a harekât yapılamadı.' },
          { m: 'Takrir-i Sükûn Kanunu İzmir Suikastı girişiminden sonra çıkarıldı.', d: false, a: 'Şeyh Sait İsyanı üzerine, 1925’te çıkarıldı.' },
          { m: 'İzmir Suikastı girişiminin suçluları İstiklal Mahkemesi’nde yargılandı.', d: true, a: 'Menemen’de ise Divan-ı Harp yargıladı.' },
          { m: 'Terakkiperver Fırka Menemen Olayı’ndan sonra kapatıldı.', d: false, a: 'Şeyh Sait İsyanı’ndan sonra, 1925’te kapatıldı.' }],
        hint: 'Takrir-i Sükûn ve Terakkiperver’in kapanışı aynı isyana bağlı. Menemen hangi yıldaydı?',
        why: 'Şeyh Sait İsyanı Musul’da elimizi zayıflattı, Takrir-i Sükûn’u ve Terakkiperver’in kapanışını getirdi. İzmir Suikastı İstiklal Mahkemesi’nde yargılandı; Menemen 1930’dadır.' } },
    { t: 'Serbest Cumhuriyet Fırkası',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Serbest Cumhuriyet Fırkası’nın kuruluşundan kapanışına akış şeması">' +
      '<rect x="20" y="4" width="300" height="28" rx="9" class="box rv m1"/>' +
      '<text x="170" y="23" font-size="12" text-anchor="middle" font-weight="700" class="rv m1">1929 Dünya Ekonomik Bunalımı</text>' +
      '<path class="st dr m2" d="M170 32 L170 42"/>' +
      '<rect x="20" y="42" width="300" height="28" rx="9" class="box rv m2"/>' +
      '<text x="170" y="61" font-size="12" text-anchor="middle" class="rv m2">hükûmeti denetleyecek muhalefet gerek</text>' +
      '<path class="st dr m3" d="M170 70 L170 80"/>' +
      '<rect x="20" y="80" width="300" height="28" rx="9" class="boxa rv m3"/>' +
      '<text x="170" y="99" font-size="12" text-anchor="middle" font-weight="700" class="rv m3">12 Ağu 1930 · Serbest Cumhuriyet Fırkası</text>' +
      '<path class="st2 dr m4" d="M170 108 L170 118"/>' +
      '<rect x="20" y="118" width="300" height="28" rx="9" class="box rv m4"/>' +
      '<text x="170" y="137" font-size="12" text-anchor="middle" class="rv m4">rejim karşıtları partiye doluştu</text>' +
      '<path class="st2 dr m5" d="M170 146 L170 156"/>' +
      '<rect x="20" y="156" width="300" height="28" rx="9" class="box rv m5"/>' +
      '<text x="170" y="175" font-size="12" text-anchor="middle" font-weight="700" class="rv m5">17 Kas 1930 · Ali Fethi Bey feshetti</text>' +
      '</svg>',
      steps: [
        { s: '1929 Dünya Ekonomik Bunalımı ülkeyi de sarstı. Hükûmeti denetleyecek bir muhalefet gerekiyordu.', v: 'Bin dokuz yüz yirmi dokuz Dünya Ekonomik Bunalımı ülkeyi de sarstı. Hükûmeti denetleyecek bir muhalefet gerekiyordu.', on: '.m1,.m2' },
        { s: 'Mustafa Kemal yeni bir parti istedi. Gerekçesi açıktı: mecliste hükûmeti denetleyen bir muhalefet yoktu.',
          h: '<div class="an-tip"><b>LGS 2022:</b> “Meclis’te bir muhalefet yok ki ben memleketin durumunu anlayayım.” → vurgu: farklı görüşleri temsil eden bir partiye ihtiyaç var.</div>' },
        { s: 'Bu kez partiyi bizzat Atatürk istedi. 12 Ağustos 1930’da yakın arkadaşı Ali Fethi Bey, Serbest Cumhuriyet Fırkası’nı kurdu.', v: 'Bu kez partiyi bizzat Atatürk istedi. On iki Ağustos bin dokuz yüz otuzda yakın arkadaşı Ali Fethi Bey, Serbest Cumhuriyet Fırkası’nı kurdu.', on: '.m3' },
        { s: 'Kız kardeşi Makbule Hanım bile partiye üye oldu. Bu parti de ekonomide liberaldi; kadınlara siyasi hak ve tek dereceli seçim istiyordu.',
          h: '<div class="an-ex"><span class="an-l"><b>Program:</b> laik cumhuriyete bağlılık · liberal ekonomi · tek dereceli seçim · kadınlara siyasi haklar</span><span class="an-l"><b>Üyeler:</b> Cumhuriyet Halk Fırkası’ndan ayrılan bazı milletvekilleri → parti mecliste temsil edildi</span></div>' },
        { s: 'Ama rejim karşıtları partiye doluşunca Ali Fethi Bey partiyi kendisi kapattı. Parti yalnızca üç ay kadar yaşadı.', on: '.m4,.m5' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>12 Ağustos 1930’da kurulan Serbest Cumhuriyet Fırkası’na, Cumhuriyet Halk Fırkası’ndan istifa eden bazı milletvekilleri katılmıştır. Partinin programında laik cumhuriyete bağlı kalınacağı ve ekonomide liberal bir yol izleneceği belirtilmiştir.</p><p>Bu bilgilere göre Serbest Cumhuriyet Fırkası ile ilgili aşağıdakilerden hangisine <b>ulaşılabilir</b>?</p>',
        c: ['Cumhuriyet döneminin ilk muhalefet partisi olduğuna', 'Ekonomide devletçiliği savunduğuna', 'Mecliste temsil edildiğine', 'Kadınların oyuyla iktidara geldiğine'], a: 'C',
        hint: 'Partiye kimler katıldı? Milletvekilleri bir partiye geçerse o parti nerede temsil edilir?',
        why: 'Partiye milletvekilleri katıldığı için parti mecliste temsil edildi. İlk muhalefet partisi 1924’teki Terakkiperver’dir; Serbest Fırka liberaldi ve hiç iktidara gelmedi.',
        whyV: 'Partiye milletvekilleri katıldığı için parti mecliste temsil edildi. İlk muhalefet partisi bin dokuz yüz yirmi dörtteki Terakkiperver’dir; Serbest Fırka liberaldi ve hiç iktidara gelmedi.' },
      steps: [{ s: 'Çıkmış soru kalıbı: yalnızca metinden ulaşılan yargıyı seç. Bildiğin bir bilgiyle ters düşen şıkka da dikkat et.' }] },

    { t: 'Menemen Olayı (1930)',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Cumhuriyete yönelik üç tehdit ve yargılandıkları mahkemeler şeması">' +
      '<rect x="4" y="6" width="152" height="36" rx="9" class="box rv z0"/>' +
      '<text x="80" y="29" font-size="12" text-anchor="middle" font-weight="700" class="rv z0">Şeyh Sait · 1925</text>' +
      '<rect x="4" y="54" width="152" height="36" rx="9" class="box rv z0"/>' +
      '<text x="80" y="77" font-size="12" text-anchor="middle" font-weight="700" class="rv z0">İzmir Suikastı · 1926</text>' +
      '<rect x="4" y="104" width="152" height="36" rx="9" class="box rv z0"/>' +
      '<text x="80" y="127" font-size="12" text-anchor="middle" font-weight="700" class="rv z0">Menemen · 1930</text>' +
      '<path class="st dr z1" d="M158 24 L194 42 M158 72 L194 56"/>' +
      '<rect x="196" y="24" width="140" height="50" rx="9" class="box rv z1"/>' +
      '<text x="266" y="45" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">İstiklal</text>' +
      '<text x="266" y="62" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">Mahkemesi</text>' +
      '<path class="st2 dr z2" d="M158 122 L194 122"/>' +
      '<rect x="196" y="100" width="140" height="44" rx="9" class="boxa rv z2"/>' +
      '<text x="266" y="119" font-size="13" text-anchor="middle" font-weight="700" class="rv z2">Divan-ı Harp</text>' +
      '<text x="266" y="135" font-size="11" text-anchor="middle" class="mut rv z2">askerî mahkeme</text>' +
      '</svg>',
      steps: [
        { s: 'Kapanıştan yaklaşık bir ay sonra Menemen’de Derviş Mehmet ve yandaşları ayaklandı. Öğretmen Kubilay şehit edildi.',
          h: '<div class="an-ex"><span class="an-l"><b>23 Aralık 1930:</b> Derviş Mehmet ve yandaşları Menemen’de ayaklandı</span><span class="an-l"><b>Şehitler:</b> Öğretmen Asteğmen Mustafa Fehmi Kubilay, Bekçi Hasan, Bekçi Şevki</span></div>' },
        { s: 'Menemen, Cumhuriyet ve laiklik karşıtlarının hâlâ tehlike olduğunu gösterdi. Çok partili hayata 1945’e kadar yeniden geçilmedi.', v: 'Menemen, Cumhuriyet ve laiklik karşıtlarının hâlâ tehlike olduğunu gösterdi. Çok partili hayata bin dokuz yüz kırk beşe kadar yeniden geçilmedi.', on: '.z0' },
        { s: 'Üç tehdit, iki farklı mahkeme. Sınavın en sevdiği ayrıntı bu.', on: '.z1,.z2',
          h: '<div class="an-trap">Menemen Olayı’nda suçlular <b>Divan-ı Harp</b>’te (askerî mahkeme) yargılandı, İstiklal Mahkemesi’nde değil!</div>' }
      ] },

    { t: 'Olay ve izi',
      steps: [{ s: 'Her olayı ya da kanunu, ona ait bilgiyle eşleştir. Tarihleri değil, ayırt edici izlerini düşün.' }],
      ia: { tip: 'eslestir', q: '<p>Her olayı <b>ona ait bilgiyle</b> eşleştir.</p>', solBaslik: 'Olay', sagBaslik: 'Bilgi',
        sol: ['Şeyh Sait İsyanı', 'İzmir Suikastı girişimi', 'Menemen Olayı', 'Takrir-i Sükûn Kanunu', 'Serbest Cumhuriyet F.'],
        sag: ['Musul’da elimiz zayıfladı', 'İhbarla önlendi', 'Divan-ı Harp yargıladı', 'Hükûmete olağanüstü yetki', 'Kurucusu kendisi kapattı'],
        hint: 'Biri dış politikayı etkiledi, biri bir ihbarla önlendi, biri askerî mahkemede yargılandı. Bir kanun hükûmeti güçlendirdi, bir parti kendini kapattı.',
        why: 'Şeyh Sait İsyanı Musul’da elimizi zayıflattı; İzmir Suikastı ihbarla önlendi; Menemen’i Divan-ı Harp yargıladı. Takrir-i Sükûn hükûmete olağanüstü yetki verdi; Serbest Fırka’yı kurucusu kapattı.' } },
    { t: 'Kronoloji: 1923–1930',
      steps: [{ s: 'Bu altı gelişmeyi yaşandıkları sıraya koy. Partilerle tehditlerin nasıl birbirini izlediğine dikkat et.' }],
      ia: { tip: 'sirala', q: '<p>Gelişmeleri <b>eskiden yeniye</b> sırala.</p>', ust: 'en eski', alt: 'en yeni',
        ogeler: ['Halk Fırkası kuruldu', 'Terakkiperver Fırka kuruldu', 'Şeyh Sait İsyanı', 'İzmir Suikastı girişimi', 'Serbest Fırka kuruldu', 'Menemen Olayı'],
        hint: 'Her deneme partisinin ardından bir tehdit geldi. İlk parti 1923’te, ikinci deneme 1930’da.',
        why: '1923 Halk Fırkası, 1924 Terakkiperver, 1925 Şeyh Sait, 1926 İzmir Suikastı, 1930 Serbest Fırka ve aynı yılın sonunda Menemen.' } },
    { t: 'İki parti, yan yana',
      base: '<table class="an-tbl"><tr><th></th><th>Terakkiperver C.F.</th><th>Serbest C.F.</th></tr>' +
        '<tr class="rv c1"><td><b>Kuruluş</b></td><td>1924 · komutanlar kendi isteğiyle</td><td>1930 · Atatürk’ün isteğiyle, Ali Fethi Bey</td></tr>' +
        '<tr class="rv c2"><td><b>Ekonomi</b></td><td>liberal</td><td>liberal</td></tr>' +
        '<tr class="rv c3"><td><b>Kapanış</b></td><td>hükûmet kararıyla kapatıldı</td><td>kurucusu kendi feshetti</td></tr>' +
        '<tr class="rv c4"><td><b>Ortak neden</b></td><td colspan="2">rejim ve laiklik karşıtlarının partiye sızması</td></tr></table>',
      steps: [
        { s: 'Bu iki parti sınavda hep karşılaştırılır. Önce kuruluşa bakalım: biri komutanların kendi isteğiyle, diğeri Atatürk’ün isteğiyle kuruldu.', on: '.c1' },
        { s: 'Ekonomide ikisi de liberaldi. LGS’de “Serbest Fırka devletçiydi” diye bir çeldirici görürsen hemen ele.', v: 'Ekonomide ikisi de liberaldi. le ge se’de, Serbest Fırka devletçiydi diye bir çeldirici görürsen hemen ele.', on: '.c2', mk: '.c2 td' },
        { s: 'Kapanışları farklı: Terakkiperver hükûmet kararıyla kapatıldı, Serbest Fırka ise kendini feshetti.', on: '.c3' },
        { s: 'Ama kapanmalarının ortak nedeni aynıydı: rejim karşıtlarının partiye sızması. Ortam henüz çok partili hayata hazır değildi.', on: '.c4' }
      ] },

    { t: 'Ne kadar yaşadılar?',
      base: '<svg class="an-svg" viewBox="0 0 340 142" role="img" aria-label="Terakkiperver ve Serbest Cumhuriyet fırkalarının ne kadar süre açık kaldığını gösteren çubuk çizelge">' +
      '<path class="st dr o0" d="M100 116 L324 116"/>' +
      '<text x="100" y="134" font-size="11" text-anchor="middle" class="mut rv o0">0</text>' +
      '<text x="156" y="134" font-size="11" text-anchor="middle" class="mut rv o0">2</text>' +
      '<text x="212" y="134" font-size="11" text-anchor="middle" class="mut rv o0">4</text>' +
      '<text x="268" y="134" font-size="11" text-anchor="middle" class="mut rv o0">6</text>' +
      '<text x="324" y="134" font-size="11" text-anchor="middle" class="mut rv o0">8 ay</text>' +
      '<text x="94" y="31" font-size="12" text-anchor="end" font-weight="700" class="rv o1">Terakkiperver</text>' +
      '<rect x="100" y="14" width="182" height="24" rx="6" class="boxa rv o1"/>' +
      '<text x="288" y="31" font-size="12" font-weight="700" class="acc rv o1">≈ 7 ay</text>' +
      '<text x="100" y="54" font-size="11" class="mut rv o1">Kasım 1924 → Haziran 1925 · kapatıldı</text>' +
      '<text x="94" y="81" font-size="12" text-anchor="end" font-weight="700" class="rv o2">Serbest</text>' +
      '<rect x="100" y="64" width="90" height="24" rx="6" class="boxa rv o2"/>' +
      '<text x="196" y="81" font-size="12" font-weight="700" class="acc rv o2">≈ 3 ay</text>' +
      '<text x="100" y="104" font-size="11" class="mut rv o2">Ağustos → Kasım 1930 · kendini feshetti</text>' +
      '</svg>',
      steps: [
        { s: 'İki muhalefet denemesi ne kadar sürdü? Terakkiperver yaklaşık yedi ay yaşadı: Kasım 1924’ten Haziran 1925’e.', v: 'İki muhalefet denemesi ne kadar sürdü? Terakkiperver yaklaşık yedi ay yaşadı: Kasım bin dokuz yüz yirmi dörtten Haziran bin dokuz yüz yirmi beşe.', on: '.o0,.o1' },
        { s: 'Serbest Fırka ise yalnızca üç ay kadar açık kaldı: Ağustos’tan Kasım 1930’a.', v: 'Serbest Fırka ise yalnızca üç ay kadar açık kaldı: Ağustos’tan Kasım bin dokuz yüz otuza.', on: '.o2' },
        { s: 'İkisi de kısa sürdü ve ikisinde de neden aynıydı. LGS buradan “ortam çok partili hayata hazır değildi” yargısını istedi.', v: 'İkisi de kısa sürdü ve ikisinde de neden aynıydı. le ge se buradan, ortam çok partili hayata hazır değildi, yargısını istedi.',
          h: '<div class="an-rule">Kısa ömür + rejim karşıtlarının sızması → <b>ortam henüz çok partili hayata hazır değildi</b></div>' },
        { s: 'Dikkat: “İnkılaplardan geri adım atıldı” gibi bir sonuç çıkmaz. Tam tersine, Cumhuriyet ve inkılaplar korundu.', v: 'Dikkat: inkılaplardan geri adım atıldı gibi bir sonuç çıkmaz. Tam tersine, Cumhuriyet ve inkılaplar korundu.',
          h: '<div class="an-trap">“Partiler kapanınca inkılaplardan vazgeçildi” → <span class="an-bad-t">yanlış</span> sebep-sonuç. Partiler, inkılapları korumak için kapandı.</div>' }
      ] },

    { t: 'Hangi parti?',
      steps: [{ s: 'Her bilgiyi ait olduğu partinin kutusuna yerleştir. İki partide ortak olan bilgileri buraya koymadım.' }],
      ia: { tip: 'grup', q: '<p>Her bilgiyi ait olduğu <b>partiye</b> yerleştir.</p>', gruplar: ['Terakkiperver C.F.', 'Serbest C.F.'],
        ogeler: [{ m: 'Başkanı Kâzım Karabekir', g: 0 }, { m: 'Ali Fethi Bey kurdu', g: 1 }, { m: 'Hükûmet kararıyla kapandı', g: 0 },
          { m: 'Kurucusu kendisi feshetti', g: 1 }, { m: 'Atatürk’ün isteğiyle kuruldu', g: 1 }, { m: 'Takrir-i Sükûn’la kapandı', g: 0 }],
        hint: 'Biri komutanların kendi isteğiyle kuruldu ve bir isyandan sonra kapatıldı. Öbürünü Atatürk istedi ve üç ay sonra kendini kapattı.',
        why: 'Terakkiperver’in başında Kâzım Karabekir vardı ve Takrir-i Sükûn’a dayanılarak hükûmet kararıyla kapatıldı. Serbest Fırka’yı Atatürk’ün isteğiyle Ali Fethi Bey kurdu ve kendisi feshetti.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Terakkiperver Cumhuriyet Fırkası ile Serbest Cumhuriyet Fırkası’nın <b>ortak</b> özellikleri arasında aşağıdakilerden hangisi gösterilebilir?</p>',
        c: ['Atatürk’ün isteğiyle kurulmaları', 'Ekonomide devletçiliği savunmaları', 'Kurucuları tarafından kapatılmaları', 'Rejim karşıtlarının partiye sızması nedeniyle kapanmaları'], a: 'D',
        hint: 'Hangi şık iki parti için de doğru? Kuruluşlarını, ekonomi görüşlerini ve kapanış biçimlerini düşün.',
        why: 'İki partinin de kapanmasında rejim karşıtlarının partiye sızması etkili oldu. Yalnız SCF Atatürk’ün isteğiyle kuruldu ve kendini feshetti; ikisi de liberaldi, devletçi değil.',
        whyV: 'İki partinin de kapanmasında rejim karşıtlarının partiye sızması etkili oldu. Yalnızca Serbest Fırka Atatürk’ün isteğiyle kuruldu ve kendini feshetti; ikisi de liberaldi, devletçi değil.' },
      steps: [{ s: 'Ortak özellik soruyor. Her şıkkı iki parti için de dene.' }] },

    { t: 'Ordu siyasetten ayrılıyor',
      base: '<svg class="an-svg" viewBox="0 0 340 146" role="img" aria-label="Ordunun siyasetten ayrılması adımları zaman şeridi">' +
      '<path class="st dr u0" d="M96 12 L96 138"/>' +
      '<circle cx="96" cy="22" r="6" class="box rv u1"/>' +
      '<text x="84" y="27" font-size="12" text-anchor="end" font-weight="700" class="mut rv u1">Ara 1923</text>' +
      '<text x="110" y="21" font-size="13" class="rv u1">Askere vekillik yasağı</text>' +
      '<text x="110" y="36" font-size="11" class="mut rv u1">görevdeki asker milletvekili olamaz</text>' +
      '<circle cx="96" cy="70" r="6" class="box rv u2"/>' +
      '<text x="84" y="75" font-size="12" text-anchor="end" font-weight="700" class="mut rv u2">3 Mar 1924</text>' +
      '<text x="110" y="69" font-size="13" class="rv u2">Genelkurmay ayrıldı</text>' +
      '<text x="110" y="84" font-size="11" class="mut rv u2">hükûmetin dışına çıkarıldı</text>' +
      '<circle cx="96" cy="118" r="6" class="boxa rv u3"/>' +
      '<text x="84" y="123" font-size="12" text-anchor="end" font-weight="700" class="acc rv u3">Eki–Kas 1924</text>' +
      '<text x="110" y="117" font-size="13" class="rv u3">Komutanlar seçim yaptı</text>' +
      '<text x="110" y="132" font-size="11" class="mut rv u3">ya askerlik ya milletvekilliği</text>' +
      '</svg>',
      steps: [
        { s: 'Demokrasi sadece partilerle güçlenmez. Bir de ordunun siyasetten ayrılması gerekiyordu.', on: '.u0' },
        { s: 'Aralık 1923’te görevdeki askerlerin milletvekili seçilmesi yasaklandı. Mart 1924’te Genelkurmay hükûmetin dışına çıkarıldı.', v: 'Aralık bin dokuz yüz yirmi üçte görevdeki askerlerin milletvekili seçilmesi yasaklandı. Mart bin dokuz yüz yirmi dörtte Genelkurmay hükûmetin dışına çıkarıldı.', on: '.u1,.u2' },
        { s: 'Milletvekili olan komutanlardan bir seçim yapmaları istendi: ya askerlik ya milletvekilliği. Kâzım Karabekir mecliste kaldı, Fevzi Çakmak orduda.', on: '.u3' },
        { s: 'Neden? Mustafa Kemal ordunun siyasi tartışmalara karışmasını uygun bulmuyordu. Ordu tarafsız kalmalıydı.',
          h: '<div class="an-rule">Amaç → <b>ordunun siyasetin dışında tutulması</b> · ordu partilerin üstünde, tarafsız</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>1924 yılında milletvekili olan komutanlardan ya askerlik görevini ya da milletvekilliğini seçmeleri istenmiştir. Bazı komutanlar askerlikten istifa ederek mecliste kalmış, bazıları ise milletvekilliğinden ayrılıp orduda görevine devam etmiştir.</p><p>Bu düzenlemeyle aşağıdakilerden hangisinin amaçlandığı <b>söylenebilir</b>?</p>',
        c: ['Ordunun siyasetin dışında tutulması', 'Kadınların siyasi haklar kazanması', 'Çok partili hayata kalıcı olarak geçilmesi', 'Meclisin yargı yetkisini kullanması'], a: 'A',
        hint: 'Komutanlardan iki görevden birini seçmeleri istendi. Hangi iki alan birbirinden ayrılmak isteniyor?',
        why: 'Askerlik ile milletvekilliğinin birbirinden ayrılması, ordunun siyasetin dışında tutulmasını amaçlar. Bu da demokrasinin güçlenmesine katkı sağlar.' },
      steps: [{ s: 'Düzenlemenin amacını bul. Metinde iki görev birbirinden ayrılıyor.' }] },

    { t: 'Kadınlara siyasi haklar',
      base: '<svg class="an-svg" viewBox="0 0 340 168" role="img" aria-label="Kadınların siyasi haklarını basamak basamak kazanması çizelgesi">' +
      '<path class="st dr k0" d="M6 162 L334 162"/>' +
      '<rect x="10" y="118" width="100" height="44" rx="6" class="box rv k1"/>' +
      '<text x="60" y="137" font-size="14" text-anchor="middle" font-weight="700" class="acc rv k1">1930</text>' +
      '<text x="60" y="154" font-size="12" text-anchor="middle" class="rv k1">belediye</text>' +
      '<rect x="118" y="82" width="100" height="80" rx="6" class="box rv k2"/>' +
      '<text x="168" y="101" font-size="14" text-anchor="middle" font-weight="700" class="acc rv k2">1933</text>' +
      '<text x="168" y="118" font-size="12" text-anchor="middle" class="rv k2">muhtarlık</text>' +
      '<rect x="226" y="46" width="104" height="116" rx="6" class="boxa rv k3"/>' +
      '<text x="278" y="65" font-size="14" text-anchor="middle" font-weight="700" class="acc rv k3">1934</text>' +
      '<text x="278" y="82" font-size="12" text-anchor="middle" class="rv k3">milletvekili</text>' +
      '<text x="278" y="97" font-size="11" text-anchor="middle" class="mut rv k3">5 Aralık</text>' +
      '<text x="334" y="30" font-size="12" text-anchor="end" font-weight="700" class="acc rv k4">1935: 18 kadın vekil</text>' +
      '<path class="st2 dr k4" d="M60 112 L168 76 L278 40"/>' +
      '</svg>',
      steps: [
        { s: 'Demokrasinin bir eksiği daha vardı: nüfusun yarısı olan kadınlar seçimlere katılamıyordu. Haklar basamak basamak geldi.', on: '.k0' },
        { s: '1930’da kadınlar belediye seçimlerinde seçme ve seçilme hakkı kazandı.', on: '.k1' },
        { s: '1933’te muhtarlık seçimleri, 5 Aralık 1934’te de milletvekili seçme ve seçilme hakkı geldi.', on: '.k2,.k3' },
        { s: '1935 seçimlerinde 18 kadın milletvekili meclise girdi. Millî irade meclise daha güçlü yansıdı.', on: '.k4' },
        { s: 'LGS bu üç adımın ortak alanını sordu: siyaset. Eğitim, sanat ya da ekonomi değil.', v: 'le ge se bu üç adımın ortak alanını sordu: siyaset. Eğitim, sanat ya da ekonomi değil.',
          h: '<div class="an-rule">belediye · muhtarlık · milletvekilliği → <b>siyasi haklar</b> → cumhuriyetçilik ve halkçılık</div>' }
      ] },

    { t: 'Basamakları tamamla',
      steps: [{ s: 'Kadınların siyasi haklarıyla ilgili boşlukları doldur. Kartlarda bir çeldirici yıl da var, dikkat.' }],
      ia: { tip: 'bosluk', q: '<p>Boşlukları uygun kartlarla doldur.</p>',
        metin: '1930 → [_] seçimleri<br>1934 → [_] seçimleri<br>Bu hakların ortak alanı: [_]',
        secenek: ['belediye', 'muhtarlık', 'milletvekili', 'siyaset', 'eğitim', 'ekonomi'], cevap: ['belediye', 'milletvekili', 'siyaset'],
        hint: 'Basamaklar küçük yerel seçimden meclise doğru çıkıyor. Muhtarlık ortadaki basamaktı. Seçme ve seçilme hangi alana girer?',
        why: '1930’da belediye, 1933’te muhtarlık, 1934’te milletvekili seçimleri. Seçme ve seçilme hakları siyasi haklardır; kadınlar siyasette etkin kılındı.' } },
    { t: 'Kalıcı geçiş',
      base: '<svg class="an-svg" viewBox="0 0 340 156" role="img" aria-label="Çok partili hayata kalıcı geçiş zaman şeridi">' +
      '<path class="st dr g0" d="M96 12 L96 146"/>' +
      '<circle cx="96" cy="22" r="6" class="box rv g1"/>' +
      '<text x="84" y="27" font-size="12" text-anchor="end" font-weight="700" class="mut rv g1">1945</text>' +
      '<text x="110" y="21" font-size="13" class="rv g1">Millî Kalkınma Partisi</text>' +
      '<text x="110" y="36" font-size="11" class="mut rv g1">Nuri Demirağ</text>' +
      '<circle cx="96" cy="58" r="6" class="boxa rv g2"/>' +
      '<text x="84" y="63" font-size="12" text-anchor="end" font-weight="700" class="acc rv g2">7 Oca 1946</text>' +
      '<text x="110" y="57" font-size="13" class="rv g2">Demokrat Parti</text>' +
      '<text x="110" y="72" font-size="11" class="mut rv g2">Bayar, Menderes, Köprülü, Koraltan</text>' +
      '<circle cx="96" cy="96" r="6" class="box rv g3"/>' +
      '<text x="84" y="101" font-size="12" text-anchor="end" font-weight="700" class="mut rv g3">1946</text>' +
      '<text x="110" y="95" font-size="13" class="rv g3">İlk çok partili seçim</text>' +
      '<text x="110" y="110" font-size="11" class="mut rv g3">açık oy, gizli sayım</text>' +
      '<circle cx="96" cy="134" r="6" class="boxa rv g4"/>' +
      '<text x="84" y="139" font-size="12" text-anchor="end" font-weight="700" class="acc rv g4">14 May 1950</text>' +
      '<text x="110" y="133" font-size="13" class="rv g4">İktidar seçimle değişti</text>' +
      '<text x="110" y="148" font-size="11" class="mut rv g4">gizli oy, açık sayım</text>' +
      '</svg>',
      steps: [
        { s: 'Kalıcı geçiş ise İkinci Dünya Savaşı’ndan sonra geldi: 1945’te Millî Kalkınma Partisi, 1946’da Demokrat Parti kuruldu.', v: 'Kalıcı geçiş ise İkinci Dünya Savaşı’ndan sonra geldi: bin dokuz yüz kırk beşte Millî Kalkınma Partisi, bin dokuz yüz kırk altıda Demokrat Parti kuruldu.', on: '.g0,.g1,.g2' },
        { s: '1946 seçimleri açık oy, gizli sayımla yapıldı. 1950’de gizli oy, açık sayım geldi ve iktidar seçimle Demokrat Parti’ye geçti.', v: 'Bin dokuz yüz kırk altı seçimleri açık oy, gizli sayımla yapıldı. Bin dokuz yüz ellide gizli oy, açık sayım geldi ve iktidar seçimle Demokrat Parti’ye geçti.', on: '.g3,.g4' },
        { s: 'Atatürk döneminde ortam hazır değildi; ama iki deneme bu yolun taşlarını döşedi.',
          h: '<div class="an-rule">1924 deneme → 1930 deneme → <b>1946 kalıcı geçiş</b> → 1950 seçimle iktidar değişimi</div>' }
      ] },

    { t: 'Aradaki yıllar',
      steps: [{ s: 'İlk muhalefet partisinin kuruluşundan çok partili hayata kalıcı geçişe kaç yıl geçti? İki tarihi hatırla, farkı kaydırıcıyla işaretle.' }],
      ia: { tip: 'kaydir', q: '<p>İlk muhalefet partisinin kuruluşu ile Demokrat Parti’nin kuruluşu arasında <b>kaç yıl</b> var?</p>', min: 0, max: 30, adim: 1, cevap: 22, tol: 0, bas: 0, birim: 'yıl',
        etiket: [0, 10, 20, 30],
        hint: 'İlk muhalefet partisi Terakkiperver’dir, Serbest Fırka değil. Kalıcı geçiş İkinci Dünya Savaşı’ndan bir yıl sonra oldu.',
        why: 'Terakkiperver 1924’te, Demokrat Parti 1946’da kuruldu: 1946 − 1924 = 22 yıl. Serbest Fırka’dan (1930) hesaplarsan 16 bulursun; o ikinci denemedir.' } }
  ]
};
