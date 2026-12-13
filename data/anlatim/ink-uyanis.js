/* Adım Adım Anlatım · İnkılap Tarihi · Millî Uyanış (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['ink-uyanis'] = {
  title: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
  desc: 'Birinci Dünya Savaşı, Osmanlı’nın savaşa girişi ve cephelerden Mondros’a, cemiyetlerden genelge ve kongrelere, Misak-ı Millî’den TBMM’nin açılışına, ayaklanmalara ve Sevr’e; kronoloji tuzaklarıyla adım adım.',
  ozet: [
    'I. Dünya Savaşı: ham madde-pazar yarışı, milliyetçilik, bloklaşma; kıvılcım Saraybosna suikastı (28 Haziran 1914). Osmanlı İttifak bloğunda, Almanya’nın yanında savaştı.',
    'Almanya Osmanlı’nın askerî gücünü değil; konumunu (yeni cepheler, sömürge yolları) ve halifeliğin gücünü (cihat) istedi.',
    'Savaşa giriş: gizli ittifak (2 Ağustos 1914) → tarafsızlık ve seferberlik → Yavuz ve Midilli → kapitülasyonlar kaldırıldı (Eylül 1914) → Rus limanları bombalandı (29 Ekim 1914).',
    'Cepheler: taarruz (Kafkas, Kanal), savunma (Çanakkale, Irak, Suriye-Filistin, Hicaz-Yemen), yardım (Galiçya, Romanya, Makedonya; sınır dışında).',
    'Çanakkale kazanılan tek cephe; savaşı uzattı, Rusya’ya yardım gidemedi, Mustafa Kemal’i tanıttı. Kafkas’ta Brest-Litowsk ile toprak geri alındı. Mustafa Kemal’in cephe sırası: Çanakkale → Kafkas → Suriye-Filistin.',
    'Mondros (30 Ekim 1918): ordu terhis, silahlar teslim, haberleşme İtilaf denetiminde. 7. madde: istenen stratejik yer işgal edilebilir; 24. madde: Vilâyât-ı Sitte’de Ermeni devleti hazırlığı.',
    'Paris Barış Konferansı: İzmir Yunanistan’a verildi; Wilson İlkeleri “manda” adıyla delindi (manda = kılık değiştirmiş sömürge).',
    'Havza Genelgesi: mitingler, protesto, azınlıklara kötü davranılmasın. Amasya Genelgesi: gerekçe (vatan tehlikede, İstanbul görevini yapamıyor), amaç (bağımsızlık), yöntem (milletin azim ve kararı), Sivas’ta kongre.',
    'Erzurum: toplanış bölgesel, kararlar ulusal; manda ilk kez reddedildi, millî sınırlar ilk kez. Sivas: toplanış ve kararlar ulusal; cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk adıyla birleşti.',
    'Misak-ı Millî (28 Ocak 1920) son Osmanlı Mebusan Meclisi’nde kabul edildi. İstanbul resmen işgal edildi (16 Mart 1920), TBMM açıldı (23 Nisan 1920). Hıyanet-i Vataniye = yasama, İstiklal Mahkemeleri = yargı. Ayaklanmalar bastırıldı ama düzenli ordu gecikti.',
    'Sevr (10 Ağustos 1920) Mebusan Meclisi onaylamadığı için hukuken geçersizdir. Kronoloji tuzağı: 1919’da TBMM yok, Başkomutanlık 1921’de.'
  ],
  scenes: [
    { t: 'Birinci Dünya Savaşı neden çıktı?',
      base: '<div class="an-grid"><div class="rv n1"><b>Genel nedenler</b>ham madde-pazar yarışı, milliyetçilik, silahlanma, bloklaşma</div><div class="rv n2"><b>Özel nedenler</b>Alsas-Loren, Panslavizm, Balkanlar’da rekabet</div><div class="rv n3"><b>Kıvılcım</b>28 Haziran 1914 Saraybosna suikastı</div></div>',
      steps: [
        { s: 'Merhaba! Bu derste bir milletin nasıl ayağa kalktığını göreceğiz. Ama önce o büyük savaşı, Birinci Dünya Savaşı’nı anlamamız gerek.' },
        { s: 'Genel nedenler tanıdık geliyor olmalı: Sanayi İnkılabı’nın doğurduğu ham madde ve pazar yarışı, milliyetçilik, silahlanma ve bloklaşma.', on: '.n1' },
        { s: 'Özel nedenler daha somut: Almanya ile Fransa arasındaki Alsas-Loren sorunu, Rusya’nın Panslavizmi ve Balkanlar’daki rekabet.', on: '.n2' },
        { s: 'Savaşı başlatan kıvılcım ise 28 Haziran 1914’te Avusturya-Macaristan veliahdının Saraybosna’da bir Sırp milliyetçisi tarafından öldürülmesiydi.', v: 'Savaşı başlatan kıvılcım ise yirmi sekiz Haziran bin dokuz yüz on dörtte Avusturya Macaristan veliahdının Saraybosna’da bir Sırp milliyetçisi tarafından öldürülmesiydi.', on: '.n3' },
        { s: 'İki blok karşı karşıya geldi: İttifak’ta Almanya ve Avusturya-Macaristan; İtilaf’ta İngiltere, Fransa ve Rusya.', on: '.bl1',
          h: '<svg class="an-svg" viewBox="0 0 340 132" role="img" aria-label="Birinci Dünya Savaşı öncesi bloklar: İttifak ve İtilaf; İtalyanın taraf değiştirmesi">' +
          '<rect x="6" y="6" width="150" height="98" rx="12" class="box"/>' +
          '<text x="81" y="26" font-size="13" text-anchor="middle" font-weight="700" class="acc">İTTİFAK</text>' +
          '<text x="81" y="50" font-size="13" text-anchor="middle">Almanya</text>' +
          '<text x="81" y="70" font-size="12" text-anchor="middle">Avusturya-Macaristan</text>' +
          '<text x="81" y="92" font-size="13" text-anchor="middle" class="rv bl1">İtalya</text>' +
          '<path class="st2 dr bl2" d="M58 88 L104 88"/>' +
          '<rect x="184" y="6" width="150" height="98" rx="12" class="box"/>' +
          '<text x="259" y="26" font-size="13" text-anchor="middle" font-weight="700" class="acc">İTİLAF</text>' +
          '<text x="259" y="50" font-size="13" text-anchor="middle">İngiltere</text>' +
          '<text x="259" y="70" font-size="13" text-anchor="middle">Fransa</text>' +
          '<text x="259" y="92" font-size="13" text-anchor="middle">Rusya</text>' +
          '<path class="st2 dr bl2" d="M108 96 Q150 126 196 120 M188 114 L196 120 L188 126"/>' +
          '<text x="259" y="124" font-size="13" text-anchor="middle" font-weight="700" class="acc rv bl2">+ İtalya (1915)</text>' +
          '</svg>' },
        { s: 'Ama İtalya’ya dikkat: önce İttifak’taydı. 1915’te Antalya çevresinden toprak vaat edilince taraf değiştirip İtilaf’a geçti.', on: '.bl2' }
      ] },

    { t: 'Osmanlı neden savaşa girdi?',
      steps: [
        { s: 'Osmanlı Almanya’nın yanında savaşa girdi. Peki ne umuyordu? Kaybettiği toprakları geri almak ve yalnızlıktan kurtulmak.',
          h: '<div class="an-ex"><span class="an-l"><b>Osmanlı’nın amacı</b></span><span class="an-l rv oa1">• kaybedilen toprakları geri almak</span><span class="an-l rv oa1">• siyasi yalnızlıktan kurtulmak</span><span class="an-l rv oa2">• kapitülasyonlardan ve dış borçlardan kurtulmak</span><span class="an-l rv oa2">• “Almanya kazanacak” inancı</span></div>', on: '.oa1' },
        { s: 'Bir de kapitülasyonlardan ve dış borçlardan kurtulmayı istiyordu. Üstelik savaşı Almanya’nın kazanacağına inanıyordu.', on: '.oa2' },
        { s: 'Almanya ise Osmanlı’yı neden istedi? Şimdi buraya çok dikkat et.',
          h: '<div class="an-ex"><span class="an-l"><b>Almanya’nın amacı</b></span><span class="an-l rv ga1">• yeni cepheler açıp savaş yükünü hafifletmek</span><span class="an-l rv ga1">• İngiltere’nin sömürge yollarını kesmek</span><span class="an-l rv ga1">• halifelikle Müslümanları ayaklandırmak (cihat)</span><span class="an-l rv ga1">• Musul-Kerkük (Orta Doğu) petrolleri</span></div>' },
        { s: 'Yeni cepheler açıp yükünü hafifletmek, İngiltere’nin sömürge yollarını kesmek ve halifenin gücüyle sömürgelerdeki Müslümanları ayaklandırmak.', on: '.ga1' },
        { s: 'LGS’de en sık düşülen tuzak bu: Almanya Osmanlı’nın askerî gücünü değil, konumunu ve halifeliğin dinî gücünü istedi.',
          h: '<div class="an-trap">“Almanya, Osmanlı ordusunun gücünden yararlanmak istedi” → <span class="an-bad-t">yanlış</span>. Doğrusu: <b>jeopolitik konum + halifelik</b>.</div>' }
      ] },

    { t: 'Osmanlı savaşa nasıl girdi?',
      base: '<svg class="an-svg" viewBox="0 0 340 192" role="img" aria-label="Osmanlı Devletinin Birinci Dünya Savaşına girişi zaman şeridi">' +
      '<rect x="4" y="4" width="332" height="30" rx="10" class="box rv sg0"/>' +
      '<text x="170" y="24" font-size="12.5" text-anchor="middle" class="rv sg0">İngiltere-Fransa güvence vermedi → Almanya</text>' +
      '<path class="st dr sg1" d="M104 46 L104 176"/>' +
      '<circle cx="104" cy="60" r="6" class="box rv sg1"/>' +
      '<text x="92" y="64" font-size="12" text-anchor="end" font-weight="700" class="mut rv sg1">2 Ağu 1914</text>' +
      '<text x="116" y="59" font-size="13" class="rv sg1">Almanya ile gizli ittifak</text>' +
      '<text x="116" y="74" font-size="11" class="mut rv sg1">tarafsızlık ilanı · seferberlik</text>' +
      '<circle cx="104" cy="96" r="6" class="box rv sg2"/>' +
      '<text x="92" y="100" font-size="12" text-anchor="end" font-weight="700" class="mut rv sg2">Ağu 1914</text>' +
      '<text x="116" y="95" font-size="13" class="rv sg2">Goeben ve Breslau geldi</text>' +
      '<text x="116" y="110" font-size="11" class="mut rv sg2">yeni adları: Yavuz ve Midilli</text>' +
      '<circle cx="104" cy="132" r="6" class="box rv sg3"/>' +
      '<text x="92" y="136" font-size="12" text-anchor="end" font-weight="700" class="mut rv sg3">Eyl 1914</text>' +
      '<text x="116" y="131" font-size="13" class="rv sg3">Kapitülasyonlar kaldırıldı</text>' +
      '<text x="116" y="146" font-size="11" class="mut rv sg3">Boğazlar da kapatıldı</text>' +
      '<circle cx="104" cy="168" r="6" class="boxa rv sg4"/>' +
      '<text x="92" y="172" font-size="12" text-anchor="end" font-weight="700" class="acc rv sg4">29 Eki 1914</text>' +
      '<text x="116" y="167" font-size="13" font-weight="700" class="acc rv sg4">Rus limanları bombalandı</text>' +
      '<text x="116" y="182" font-size="11" class="mut rv sg4">Osmanlı fiilen savaşta</text>' +
      '</svg>',
      steps: [
        { s: 'Peki Osmanlı savaşa nasıl girdi? Önce İngiltere ve Fransa’dan güvence istedi; bunu alamayınca Almanya’ya yöneldi.', on: '.sg0' },
        { s: '2 Ağustos 1914’te Almanya ile gizli bir ittifak imzaladı. Ama hazır değildi; önce tarafsızlığını ilan edip seferberlik başlattı.', on: '.sg1' },
        { s: 'İngiliz donanmasından kaçan iki Alman gemisi, Goeben ve Breslau, Boğazlar’a sığındı. Osmanlı onları satın aldığını açıkladı: Yavuz ve Midilli.',
          v: 'İngiliz donanmasından kaçan iki Alman gemisi, Göben ve Breslav, Boğazlar’a sığındı. Osmanlı onları satın aldığını açıkladı: Yavuz ve Midilli.', on: '.sg2' },
        { s: 'Eylül 1914’te Boğazları kapattı ve kapitülasyonları kaldırdığını duyurdu. Bu, ekonomik bağımsızlık yolunda önemli bir adımdı.', on: '.sg3' },
        { s: '29 Ekim 1914’te Yavuz ve Midilli’nin de katıldığı donanma Karadeniz’de Rus limanlarını bombaladı. Böylece Osmanlı fiilen savaşa girdi.', on: '.sg4' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Birinci Dünya Savaşı’nda Almanya, Osmanlı Devleti’nin kendi yanında savaşa girmesini istemiştir.</p><p>Aşağıdakilerden hangisi Almanya’nın bu isteğinin nedenleri arasında <b>gösterilemez</b>?</p>',
        c: ['Yeni cepheler açtırarak kendi üzerindeki savaş yükünü hafifletmek', 'Halifeliğin etkisiyle İngiliz sömürgelerindeki Müslümanları ayaklandırmak', 'Osmanlı ordusunun üstün silah ve teknolojisinden yararlanmak', 'İngiltere’nin sömürgeleriyle bağlantısını kesmek'], a: 'C',
        hint: 'Almanya Osmanlı’nın neyinden yararlanmak istiyordu: ordusundan mı, konumundan ve halifelikten mi?',
        why: 'Osmanlı ordusu o dönemde yorgun ve teknolojik olarak geriydi. Almanya Osmanlı’nın askerî gücünü değil, jeopolitik konumunu ve halifeliğin dinî gücünü kullanmak istemişti.' },
      steps: [{ s: 'Sıra sende. Soru kökündeki “gösterilemez” sözcüğüne dikkat!', v: 'Sıra sende. Soru kökündeki gösterilemez sözcüğüne dikkat!' }] },

    { t: 'Osmanlı’nın cepheleri',
      base: '<svg class="an-svg" viewBox="0 0 330 222" role="img" aria-label="Birinci Dünya Savaşında Osmanlı cepheleri temsilî harita">' +
      '<polygon points="16,12 39,20 56,30 76,31 96,29 116,15 139,11 157,10 170,18 179,29 199,34 218,36 235,36 248,34 263,24 282,21 296,34 300,51 318,68 311,86 310,111 311,126 293,129 278,134 258,134 238,139 215,141 199,144 184,141 179,156 172,164 169,154 175,144 165,146 149,141 137,154 119,160 106,149 89,140 81,151 66,156 57,146 43,142 29,136 26,114 16,104 21,89 18,76 9,71 9,59 18,51 6,45 9,31" fill="none" class="ln" stroke-width="1.6"/>' +
      '<ellipse cx="43" cy="42" rx="20" ry="6" fill="none" class="ln" stroke-width="1.2"/>' +
      '<circle cx="13" cy="57" r="6" class="boxa rv c2"/>' +
      '<text x="17" y="83" font-size="12" text-anchor="start" font-weight="700" class="acc rv c2">Çanakkale</text>' +
      '<text x="17" y="96" font-size="10" text-anchor="start" class="mut rv c2">kazanıldı</text>' +
      '<circle cx="282" cy="54" r="6" class="boxa rv c1"/>' +
      '<text x="276" y="40" font-size="12" text-anchor="middle" font-weight="700" class="acc rv c1">Kafkas</text>' +
      '<text x="278" y="76" font-size="11" text-anchor="middle" font-weight="700" class="acc rv c1b">Sarıkamış</text>' +
      '<path class="st2 dr c3" d="M296 134 L306 172"/>' +
      '<text x="306" y="186" font-size="12" text-anchor="middle" font-weight="700" class="acc rv c3">Irak</text>' +
      '<path class="st2 dr c3" d="M176 164 L164 176"/>' +
      '<text x="150" y="188" font-size="12" text-anchor="middle" font-weight="700" class="acc rv c3">Suriye-Filistin</text>' +
      '<path class="st2 dr c3" d="M200 150 L236 198"/>' +
      '<text x="246" y="212" font-size="12" text-anchor="middle" font-weight="700" class="acc rv c3">Hicaz-Yemen</text>' +
      '<text x="165" y="96" font-size="11" text-anchor="middle" class="mut">ANADOLU</text>' +
      '<text x="165" y="14" font-size="10" text-anchor="middle" class="mut">Karadeniz · temsilî harita</text>' +
      '<text x="60" y="186" font-size="10" text-anchor="middle" class="mut">Akdeniz</text>' +
      '</svg>',
      steps: [
        { s: 'Haritaya bakalım. Kafkas Cephesi’ni Osmanlı açtı: amaç Rusları atmak, Bakü petrollerine ve Orta Asya Türklerine ulaşmaktı.', on: '.c1' },
        { s: 'Sarıkamış’ta ağır kayıplar verildi. Ama Rusya’da ihtilal çıkınca Brest-Litowsk Antlaşması’yla Kars, Ardahan ve Batum geri alındı.', v: 'Sarıkamış’ta ağır kayıplar verildi. Ama Rusya’da ihtilal çıkınca Brest Litovsk Antlaşması’yla Kars, Ardahan ve Batum geri alındı.', on: '.c1b' },
        { s: 'Yani Kafkas, toprak kazanılan tek cephedir. Bunu not et.', h: '<div class="an-rule">Kazanılan tek cephe → <b>Çanakkale</b> · Toprak kazanılan tek cephe → <b>Kafkas</b></div>' },
        { s: 'Çanakkale Cephesi’ni ise İtilaf Devletleri açtı: İstanbul’u ve Boğazları alıp müttefikleri Rusya’ya yardım götürmek istiyorlardı.', on: '.c2' },
        { s: 'Güneyde Irak, Suriye-Filistin ve Hicaz-Yemen cepheleri vardı. Bazı Arap kabilelerinin İngilizlerle iş birliği yapması İslamcılığın geçersizliğini gösterdi.', on: '.c3' }
      ] },

    { t: 'Cepheleri amaca göre ayıralım',
      base: '<svg class="an-svg" viewBox="0 0 340 206" role="img" aria-label="Osmanlı cepheleri: taarruz, savunma ve yardım cepheleri şeması">' +
      '<rect x="95" y="4" width="150" height="28" rx="9" class="boxa"/>' +
      '<text x="170" y="23" font-size="13" text-anchor="middle" font-weight="700">Osmanlı’nın cepheleri</text>' +
      '<path class="ln" stroke-width="1.6" d="M170 32 L170 42 M58 42 L282 42 M58 42 L58 52 M170 42 L170 52 M282 42 L282 52"/>' +
      '<rect x="4" y="52" width="108" height="116" rx="10" class="box rv k1"/>' +
      '<text x="58" y="72" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k1">Taarruz</text>' +
      '<text x="58" y="87" font-size="11" text-anchor="middle" class="mut rv k1">saldırı</text>' +
      '<text x="58" y="112" font-size="13" text-anchor="middle" class="rv k1">Kafkas</text>' +
      '<text x="58" y="134" font-size="13" text-anchor="middle" class="rv k1 k1k">Kanal</text>' +
      '<text x="58" y="150" font-size="11" text-anchor="middle" class="mut rv k1">(Süveyş)</text>' +
      '<rect x="116" y="52" width="108" height="116" rx="10" class="box rv k2"/>' +
      '<text x="170" y="72" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k2">Savunma</text>' +
      '<text x="170" y="87" font-size="11" text-anchor="middle" class="mut rv k2">toprak korundu</text>' +
      '<text x="170" y="108" font-size="12" text-anchor="middle" class="rv k2">Çanakkale</text>' +
      '<text x="170" y="126" font-size="12" text-anchor="middle" class="rv k2 k2i">Irak</text>' +
      '<text x="170" y="144" font-size="12" text-anchor="middle" class="rv k2">Suriye-Filistin</text>' +
      '<text x="170" y="162" font-size="12" text-anchor="middle" class="rv k2">Hicaz-Yemen</text>' +
      '<rect x="228" y="52" width="108" height="116" rx="10" class="box rv k3"/>' +
      '<text x="282" y="72" font-size="13" text-anchor="middle" font-weight="700" class="acc rv k3">Yardım</text>' +
      '<text x="282" y="87" font-size="11" text-anchor="middle" class="mut rv k3">müttefiklere</text>' +
      '<text x="282" y="112" font-size="13" text-anchor="middle" class="rv k3">Galiçya</text>' +
      '<text x="282" y="134" font-size="13" text-anchor="middle" class="rv k3">Romanya</text>' +
      '<text x="282" y="156" font-size="13" text-anchor="middle" class="rv k3">Makedonya</text>' +
      '<rect x="4" y="176" width="332" height="26" rx="9" class="boxa rv k4"/>' +
      '<text x="170" y="194" font-size="12" text-anchor="middle" font-weight="700" class="rv k4">Yardım cepheleri Osmanlı sınırları dışındaydı</text>' +
      '</svg>',
      steps: [
        { s: 'Cepheleri bir de amaçlarına göre ayıralım. Osmanlı’nın saldırı, yani taarruz için açtığı iki cephe vardı: Kafkas ve Kanal.', on: '.k1' },
        { s: 'Kanal Cephesi, İngiltere’nin Hindistan’a uzanan sömürge yolunu, Süveyş Kanalı’nı kesmek için açıldı. Almanya da bunu istiyordu ama başarılamadı.', mk: '.k1k' },
        { s: 'Savunma cepheleri İtilaf saldırılarına karşı kendi topraklarımızı korumak içindi: Çanakkale, Irak, Suriye-Filistin ve Hicaz-Yemen.', on: '.k2' },
        { s: 'Irak’ta Kut’ül Amare’de bir İngiliz tümeni esir alındı; ama bu cephe de sonunda kaybedildi.', v: 'Irak’ta Kutül Amare’de bir İngiliz tümeni esir alındı; ama bu cephe de sonunda kaybedildi.', mk: '.k2i' },
        { s: 'Yardım cepheleri ise sınırlarımızın dışındaydı: Galiçya, Romanya ve Makedonya’da müttefiklerimize asker gönderdik.', on: '.k3,.k4' }
      ] },

    { t: 'Çanakkale ve Mustafa Kemal’in cepheleri',
      base: '<svg class="an-svg" viewBox="0 0 340 208" role="img" aria-label="Çanakkale Zaferinin sonuçları neden sonuç şeması">' +
      '<rect x="90" y="4" width="160" height="30" rx="10" class="boxa rv q0"/>' +
      '<text x="170" y="24" font-size="13" text-anchor="middle" font-weight="700" class="rv q0">Çanakkale Zaferi · 1915</text>' +
      '<path class="st dr q1" d="M150 34 L84 50 M78 46 L84 50 L78 55 M190 34 L256 50 M250 45 L256 50 L251 55"/>' +
      '<rect x="4" y="52" width="160" height="36" rx="9" class="box rv q1"/>' +
      '<text x="84" y="75" font-size="12" text-anchor="middle" class="rv q1">Rusya’ya yardım gidemedi</text>' +
      '<path class="st2 dr q1" d="M84 88 L84 100"/>' +
      '<rect x="4" y="100" width="160" height="40" rx="9" class="box rv q1"/>' +
      '<text x="84" y="116" font-size="11.5" text-anchor="middle" class="rv q1">Bolşevik İhtilali çıktı,</text>' +
      '<text x="84" y="132" font-size="11.5" text-anchor="middle" class="rv q1">Rusya savaştan çekildi</text>' +
      '<path class="st2 dr q3" d="M84 140 L84 152"/>' +
      '<rect x="4" y="152" width="160" height="40" rx="9" class="boxa rv q3"/>' +
      '<text x="84" y="168" font-size="11.5" text-anchor="middle" class="rv q3 q3t">Brest-Litowsk: Kars,</text>' +
      '<text x="84" y="184" font-size="11.5" text-anchor="middle" class="rv q3 q3t">Ardahan, Batum geri</text>' +
      '<rect x="176" y="52" width="160" height="36" rx="9" class="box rv q1"/>' +
      '<text x="256" y="75" font-size="12" text-anchor="middle" class="rv q1">Savaş yaklaşık 2 yıl uzadı</text>' +
      '<rect x="176" y="100" width="160" height="40" rx="9" class="box rv q1"/>' +
      '<text x="256" y="116" font-size="11.5" text-anchor="middle" class="rv q1">Bulgaristan İttifak’ta</text>' +
      '<text x="256" y="132" font-size="11.5" text-anchor="middle" class="rv q1">savaşa girdi</text>' +
      '<rect x="176" y="152" width="160" height="40" rx="9" class="boxa rv q2"/>' +
      '<text x="256" y="168" font-size="11.5" text-anchor="middle" font-weight="700" class="acc rv q2">Mustafa Kemal tanındı</text>' +
      '<text x="256" y="184" font-size="11.5" text-anchor="middle" class="rv q2">→ Millî Mücadele lideri</text>' +
      '</svg>',
      steps: [
        { s: 'Çanakkale’de Mustafa Kemal Arıburnu, Conkbayırı ve Anafartalar’da öne çıktı. Peki bu zaferin sonuçları neydi?', on: '.q0' },
        { s: 'Savaş yaklaşık iki yıl uzadı, yardım alamayan Rusya’da ihtilal çıktı, Bulgaristan İttifak tarafında savaşa girdi.', on: '.q1' },
        { s: 'En önemlisi de Mustafa Kemal bütün yurtta tanındı. Bu, onun Millî Mücadele’nin lideri olmasının yolunu açtı.', on: '.q2' },
        { s: 'Sol taraftaki zincire dikkat et: Çanakkale yüzünden Rusya savaştan çekildi, böylece Kafkas’ta Kars, Ardahan ve Batum geri alındı.', on: '.q3', mk: '.q3t' },
        { s: 'Mustafa Kemal’in cephe sırasını kısaca “Çi-Ka-S” diye aklında tut: Çanakkale, Kafkas, Suriye-Filistin.', v: 'Mustafa Kemal’in cephe sırasını kısaca Çi Ka Se diye aklında tut: Çanakkale, Kafkas, Suriye Filistin.',
          h: '<div class="an-rule"><b>Çi</b>-<b>Ka</b>-<b>S</b>: Çanakkale (1915) → Kafkas (1916, Muş ve Bitlis geri alındı) → Suriye-Filistin (1917–1918, 7. Ordu ile İngilizleri Halep’in kuzeyinde durdurdu)</div>' }
      ] },

    { t: 'Mustafa Kemal hangi cephelerde?',
      steps: [{ s: 'Haritada Mustafa Kemal’in Birinci Dünya Savaşı’nda görev yaptığı bütün cepheleri bul, hepsine dokun ve Kontrol et’e bas.' }],
      ia: { tip: 'gorselsec', q: '<p>Mustafa Kemal’in Birinci Dünya Savaşı’nda <b>görev yaptığı cephelere</b> dokun.</p>', dogru: ['ca', 'ka', 'sf'],
        svg: '<svg class="an-svg" viewBox="0 0 330 256" role="group" aria-label="Birinci Dünya Savaşında Osmanlı cepheleri, dokunulabilir temsilî harita">' +
          '<polygon points="16,12 39,20 56,30 76,31 96,29 116,15 139,11 157,10 170,18 179,29 199,34 218,36 235,36 248,34 263,24 282,21 296,34 300,51 318,68 311,86 310,111 311,126 293,129 278,134 258,134 238,139 215,141 199,144 184,141 179,156 172,164 169,154 175,144 165,146 149,141 137,154 119,160 106,149 89,140 81,151 66,156 57,146 43,142 29,136 26,114 16,104 21,89 18,76 9,71 9,59 18,51 6,45 9,31" fill="none" class="ln" stroke-width="1.6"/>' +
          '<ellipse cx="43" cy="42" rx="20" ry="6" fill="none" class="ln" stroke-width="1.2"/>' +
          '<text x="165" y="96" font-size="11" text-anchor="middle" class="mut">ANADOLU</text>' +
          '<text x="165" y="14" font-size="10" text-anchor="middle" class="mut">temsilî harita</text>' +
          '<g data-b="ca" aria-label="Çanakkale"><rect x="4" y="62" width="100" height="38" rx="9" class="box"/><text x="54" y="86" text-anchor="middle" font-size="14">Çanakkale</text></g>' +
          '<g data-b="ka" aria-label="Kafkas"><rect x="236" y="62" width="86" height="38" rx="9" class="box"/><text x="279" y="86" text-anchor="middle" font-size="14">Kafkas</text></g>' +
          '<g data-b="ir" aria-label="Irak"><rect x="258" y="150" width="64" height="38" rx="9" class="box"/><text x="290" y="174" text-anchor="middle" font-size="14">Irak</text></g>' +
          '<g data-b="sf" aria-label="Suriye-Filistin"><rect x="86" y="170" width="124" height="38" rx="9" class="box"/><text x="148" y="194" text-anchor="middle" font-size="14">Suriye-Filistin</text></g>' +
          '<g data-b="kn" aria-label="Kanal"><rect x="4" y="212" width="76" height="38" rx="9" class="box"/><text x="42" y="236" text-anchor="middle" font-size="14">Kanal</text></g>' +
          '<g data-b="hy" aria-label="Hicaz-Yemen"><rect x="178" y="214" width="116" height="38" rx="9" class="box"/><text x="236" y="238" text-anchor="middle" font-size="14">Hicaz-Yemen</text></g>' +
          '</svg>',
        hint: 'Kısa şifreyi hatırla: Çi, Ka, S. Üç cephe, üç harf.',
        why: 'Çanakkale 1915, Kafkas 1916, Suriye-Filistin 1917 ile 1918 arası. Kanal, Irak ve Hicaz-Yemen cephelerinde Mustafa Kemal görev yapmadı.' } },
    { t: 'Mondros Ateşkesi (30 Ekim 1918)',
      steps: [
        { s: 'Savaş kaybedildi. 30 Ekim 1918’de Limni Adası’nın Mondros Limanı’nda ateşkes imzalandı. Şimdi maddelere ve amaçlarına bakalım.', v: 'Savaş kaybedildi. Otuz Ekim bin dokuz yüz on sekizde Limni Adası’nın Mondros Limanı’nda ateşkes imzalandı. Şimdi maddelere ve amaçlarına bakalım.',
          h: '<table class="an-tbl"><tr><th>Madde</th><th>Amaç</th></tr><tr class="rv o1"><td>Ordu terhis, silahlar teslim</td><td>Osmanlı’yı savunmasız bırakmak</td></tr><tr class="rv o2"><td>Haberleşme, demir yolları, Toros tünelleri İtilaf denetiminde</td><td>halkın haberleşmesini ve örgütlenmesini engellemek</td></tr><tr class="rv o3"><td><b>7. madde:</b> güvenliği tehdit eden durumda her stratejik yer işgal edilebilir</td><td>işgallere hukuki kılıf</td></tr><tr class="rv o4"><td><b>24. madde:</b> Vilâyât-ı Sitte’de karışıklık çıkarsa işgal</td><td>Doğu’da Ermeni devleti kurmak</td></tr></table>' },
        { s: 'Ordunun terhisi ve silahların teslimiyle Osmanlı savunmasız bırakıldı.', on: '.o1' },
        { s: 'Haberleşme ve demir yollarının denetime verilmesiyle de halkın örgütlenmesi engellenmek istendi.', on: '.o2' },
        { s: 'En tehlikeli madde yedinci maddedir. “Güvenliğimiz tehdit edilirse” bahanesiyle her yer işgal edilebilecekti.', v: 'En tehlikeli madde yedinci maddedir. Güvenliğimiz tehdit edilirse bahanesiyle her yer işgal edilebilecekti.', on: '.o3' },
        { s: 'Yirmi dördüncü madde de Doğu Anadolu’daki altı ili hedef alıyordu: Erzurum, Van, Elazığ, Diyarbakır, Bitlis, Sivas.', on: '.o4' }
      ] },

    { t: 'Madde ve amacı',
      steps: [{ s: 'Mondros’un her maddesinin bir amacı vardı. Maddeleri amaçlarıyla eşleştir.' }],
      ia: { tip: 'eslestir', q: '<p>Mondros Ateşkesi’nin maddelerini <b>amaçlarıyla</b> eşleştir.</p>', solBaslik: 'Madde', sagBaslik: 'Amacı',
        sol: ['Ordu terhis edilecek', 'Haberleşme denetimde', '7. madde', '24. madde'],
        sag: ['Savunmasız bırakmak', 'Örgütlenmeyi önlemek', 'Her yeri işgale bahane', 'Doğuda Ermeni devleti'],
        hint: 'Silahsız kalan savunamaz; haberleşemeyen örgütlenemez. Yedinci madde her yere, yirmi dördüncü madde altı ile bakar.',
        why: 'Terhis ve silah teslimi ülkeyi savunmasız bıraktı; haberleşme denetimi örgütlenmeyi engelledi. Yedinci madde her yeri işgal bahanesi, yirmi dördüncü madde ise altı ilde Ermeni devletine zemin hazırladı.' } },
    { t: 'İşgaller ve tepkiler',
      steps: [
        { s: 'Paris Barış Konferansı’nda İngiltere, Akdeniz’de güçlü bir İtalya istemediği için İzmir’i Yunanistan’a verdirdi.',
          h: '<div class="an-ex"><span class="an-l rv w1"><b>Paris Barış Konferansı (1919):</b> İzmir Yunanistan’a verildi; Wilson İlkeleri “manda” adıyla delindi</span><span class="an-l rv w2"><b>15 Mayıs 1919:</b> İzmir’in işgali; Hasan Tahsin ilk kurşunu attı</span><span class="an-l rv w3"><b>Amiral Bristol Raporu:</b> işgal haksız; Türklerin haklılığını gösteren ilk uluslararası belge</span></div>', on: '.w1' },
        { s: 'Konferansta Wilson İlkeleri de delindi. Sömürgeciliğe yeni bir ad bulundu: manda. Buna çok dikkat et, sınavda tanımıyla sorulur.',
          h: '<div class="an-rule"><b>Wilson İlkeleri:</b> yenilenden toprak alınmaz, Türk çoğunluğuna egemenlik verilir.<br><b>Manda:</b> “kendini yönetemeyen” bir halkın yönetimini ve kaynaklarını gelişmiş bir devlete bırakmak → kılık değiştirmiş sömürgecilik</div>' },
        { s: '15 Mayıs 1919’da Yunanlılar İzmir’i işgal etti. Gazeteci Hasan Tahsin ilk kurşunu attı ve Kuvâ-yı Milliye ruhu doğdu.', v: 'On beş Mayıs bin dokuz yüz on dokuzda Yunanlılar İzmir’i işgal etti. Gazeteci Hasan Tahsin ilk kurşunu attı ve Kuvâyı Milliye ruhu doğdu.', on: '.w2' },
        { s: 'Amiral Bristol Raporu ise işgalin haksız olduğunu ortaya koydu. Türk milletinin haklılığını gösteren ilk uluslararası belgedir.', on: '.w3' },
        { s: 'Bu işgaller karşısında herkes aynı tavrı almadı. Üç tutumu karşılaştıralım.',
          h: '<div class="an-grid"><div><b>İstanbul Hükûmeti</b>teslimiyetçi, sessiz; nasihat heyetleri</div><div><b>Mustafa Kemal</b>“Geldikleri gibi giderler!” · kararlı</div><div><b>Türk halkı</b>cemiyetler ve Kuvâ-yı Milliye</div></div>' }
      ] },

    { t: 'Cemiyetler ve Kuvâ-yı Milliye',
      steps: [
        { s: 'Yararlı cemiyetler bölgeseldi; her biri kendi bölgesini korumak için kuruldu ve Sivas’ta tek çatı altında birleşti.',
          h: '<table class="an-tbl"><tr><th>Yararlı cemiyet</th><th>Bölge ve amaç</th></tr><tr><td>Trakya-Paşaeli M.H.</td><td>Trakya Yunan’a verilmesin</td></tr><tr><td>İzmir M.H. / Redd-i İlhak</td><td>Ege Yunan’a verilmesin</td></tr><tr><td>Doğu Anadolu M.H.</td><td>Doğu Ermenilere verilmesin</td></tr><tr><td>Trabzon Muhafaza-i Hukuk</td><td>Pontus Rum devleti kurulmasın</td></tr><tr><td>Kilikyalılar</td><td>Çukurova’yı savunmak</td></tr></table>', v: 'Yararlı cemiyetler bölgeseldi; her biri kendi bölgesini korumak için kuruldu ve Sivas’ta tek çatı altında birleşti.' },
        { s: 'Burada çok dikkat et: Kilikyalılar Cemiyeti’nin adı yabancı gibi durur ama yararlıdır. Çukurova’yı savunmak için kurulmuştur.',
          h: '<div class="an-trap">Kilikyalılar → <span class="an-ok-t">yararlı</span> · Mavri Mira, Pontus, Taşnak → azınlıkların <span class="an-bad-t">zararlı</span> cemiyetleri · İngiliz Muhipleri, Wilson Prensipleri → kurtuluşu mandada gören <span class="an-bad-t">zararlı</span> cemiyetler</div>' },
        { s: 'Kuvâ-yı Milliye ise ordu terhis edilip hükûmet sessiz kalınca halkın kendi kurduğu düzensiz direniş birlikleridir.', v: 'Kuvâyı Milliye ise ordu terhis edilip hükûmet sessiz kalınca halkın kendi kurduğu düzensiz direniş birlikleridir.',
          h: '<div class="an-grid" style="grid-template-columns:1fr 1fr"><div><b>Olumlu</b>düşmanı oyaladı, iç isyanları bastırdı, millî bilinci uyandırdı</div><div class="kv2"><b>Olumsuz</b>disiplinsiz, tek merkezden yönetilemedi, halktan zorla malzeme topladı</div></div>' },
        { s: 'Düzenli ordu kurulana kadar düşmanı oyaladı. Ama disiplinsizdi ve düşmanı yurttan atacak güçte değildi; bu yüzden yerini düzenli orduya bıraktı.', mk: '.kv2' }
      ] },

    { t: 'Zararlı cemiyetleri ayıkla',
      steps: [{ s: 'Bu listede yararlı ve zararlı cemiyetler karışık. Zararlı olanların hepsini ele. Adına aldanma!' }],
      ia: { tip: 'eleme', q: '<p><b>Zararlı cemiyetlerin</b> hepsini ele.</p>',
        ogeler: ['Kilikyalılar Cemiyeti', 'Mavri Mira', 'Redd-i İlhak Cemiyeti', 'Taşnak Cemiyeti', 'Trabzon Muhafaza-i Hukuk', 'İngiliz Muhipleri', 'Trakya-Paşaeli Cemiyeti', 'Wilson Prensipleri'],
        ele: [1, 3, 5, 7],
        hint: 'Kendi bölgesini savunan cemiyet yararlıdır. Azınlıkların cemiyetleri ve kurtuluşu mandada görenler zararlıdır.',
        why: 'Mavri Mira ve Taşnak azınlık cemiyetleri; İngiliz Muhipleri ve Wilson Prensipleri kurtuluşu mandada gördü. Kilikyalılar adı yabancı gibi dursa da Çukurova’yı savunan yararlı bir cemiyettir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Mondros Ateşkesi’nden sonra Doğu Anadolu’da kurulan bir cemiyet, bölgenin Ermenilere verilmesini engellemek için gazeteler çıkarmış ve bir kongre toplamıştır. Batı Anadolu’da kurulan bir başka cemiyet ise İzmir ve çevresinin Yunanlılara verilmesine karşı çıkmıştır.</p><p>Bu bilgilere göre yararlı cemiyetlerle ilgili hangisi <b>söylenebilir</b>?</p>',
        c: ['Tek merkezden yönetildikleri', 'Bölgesel amaçlarla kuruldukları', 'Kurtuluşu manda yönetiminde gördükleri', 'İstanbul Hükûmeti’nin emriyle kuruldukları'], a: 'B',
        hint: 'İki cemiyetin amacını karşılaştır: her biri hangi bölgeyi korumaya çalışıyor?',
        why: 'Her cemiyet kendi bölgesini korumak için kurulmuştu: yararlı cemiyetler bölgeseldir. Sivas Kongresi’ne kadar tek çatı altında değillerdi; manda fikrini ise zararlı cemiyetler savunuyordu.' },
      steps: [{ s: 'Hadi bakalım. Metinde iki cemiyetin ortak özelliğini ara.' }] },

    { t: 'Samsun’dan Ankara’ya',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="Samsun’dan Ankara’ya Millî Mücadele hazırlık yolu temsilî harita">' +
      '<defs><clipPath id="clUyanis"><rect x="0" y="0" width="340" height="150"/></clipPath></defs>' +
      '<polygon points="-127,18 -88,30 -60,46 -26,48 7,44 41,22 80,16 111,14 133,28 147,44 181,52 214,56 242,56 265,52 290,36 321,32 346,52 352,80 382,108 371,136 368,176 371,200 340,204 315,212 282,212 248,220 209,224 181,228 156,224 147,248 136,260 130,244 142,228 125,232 97,224 77,244 46,254 24,236 -4,222 -18,240 -43,248 -57,232 -82,226 -105,216 -110,180 -127,164 -119,140 -124,120 -138,112 -138,92 -124,80 -144,70 -138,48" fill="none" class="ln" stroke-width="1.6" clip-path="url(#clUyanis)"/>' +
      '<text x="60" y="20" font-size="10" class="mut">Karadeniz</text>' +
      '<path class="st dr r2" d="M145 44 L126 56"/>' +
      '<path class="st dr r3" d="M126 56 L131 70"/>' +
      '<path class="st dr r4" d="M131 70 L284 100"/>' +
      '<path class="st dr r5" d="M284 100 L164 106"/>' +
      '<path class="st dr r6" d="M164 106 L48 99"/>' +
      '<circle cx="145" cy="44" r="5" class="boxa rv r1"/>' +
      '<text x="154" y="41" font-size="11.5" text-anchor="start" font-weight="700" class="rv r1">Samsun · 19 May</text>' +
      '<circle cx="126" cy="56" r="5" class="boxa rv r2"/>' +
      '<text x="117" y="55" font-size="11.5" text-anchor="end" font-weight="700" class="rv r2">Havza · 28 May</text>' +
      '<circle cx="131" cy="70" r="5" class="boxa rv r3"/>' +
      '<text x="122" y="79" font-size="11.5" text-anchor="end" font-weight="700" class="rv r3">Amasya · 22 Haz</text>' +
      '<circle cx="284" cy="100" r="5" class="boxa rv r4"/>' +
      '<text x="284" y="119" font-size="11.5" text-anchor="middle" font-weight="700" class="rv r4">Erzurum · 23 Tem</text>' +
      '<circle cx="164" cy="106" r="5" class="boxa rv r5"/>' +
      '<text x="164" y="125" font-size="11.5" text-anchor="middle" font-weight="700" class="rv r5">Sivas · 4 Eyl</text>' +
      '<circle cx="48" cy="99" r="5" class="boxa rv r6"/>' +
      '<text x="56" y="118" font-size="11.5" text-anchor="middle" font-weight="700" class="rv r6">Ankara · 27 Ara</text>' +
      '<text x="335" y="146" font-size="10" text-anchor="end" class="mut">1919 · temsilî harita</text></svg>',
      steps: [
        { s: 'Şimdi Mustafa Kemal’in izini haritada sürelim. 19 Mayıs 1919’da geniş yetkilerle, 9. Ordu Müfettişi olarak Samsun’a çıktı.', v: 'Şimdi Mustafa Kemal’in izini haritada sürelim. On dokuz Mayıs bin dokuz yüz on dokuzda geniş yetkilerle, dokuzuncu Ordu Müfettişi olarak Samsun’a çıktı.', on: '.r1' },
        { s: 'Havza’da ilk genelgesini yayımladı: işgaller mitinglerle protesto edilsin, ama azınlıklara kötü davranılmasın.', on: '.r2' },
        { s: 'Neden azınlıklara kötü davranılmasın dedi? Çünkü Mondros’un yedinci maddesine göre yeni işgallere bahane verilmesin istedi.',
          h: '<div class="an-rule"><b>Havza Genelgesi</b> · mitingler ve protesto telgrafları → millî bilinci uyandırmak · azınlıklara dokunma → 7. maddeye bahane vermemek</div>' },
        { s: 'Amasya’da Kurtuluş Savaşı’nın yol haritasını yayımladı. Sonra Erzurum’a geçip askerlikten istifa etti ve sivil olarak devam etti.', on: '.r3,.r4' },
        { s: 'Erzurum’dan sonra Sivas’ta kongre yapıldı; 27 Aralık 1919’da da Temsil Heyeti Ankara’ya geldi.', v: 'Erzurum’dan sonra Sivas’ta kongre yapıldı; yirmi yedi Aralık bin dokuz yüz on dokuzda da Temsil Heyeti Ankara’ya geldi.', on: '.r5,.r6' }
      ] },

    { t: 'Yolculukta tuzak var',
      steps: [{ s: 'Samsun’dan Ankara’ya uzanan yolculukla ilgili bu ifadelere bak. Hangisi doğru, hangisi yanlış?' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: 'Mustafa Kemal Samsun’a 9. Ordu Müfettişi olarak çıktı.', d: true, a: 'Geniş yetkili bir görevle, 19 Mayıs 1919’da.' },
          { m: 'Havza Genelgesi’nde azınlıklara karşı silahlı direniş istendi.', d: false, a: 'Tersine: azınlıklara kötü davranılmasın, yeni işgale bahane olmasın.' },
          { m: 'Mustafa Kemal askerlikten Sivas Kongresi’nden sonra istifa etti.', d: false, a: 'Erzurum Kongresi’nden önce, Erzurum’da istifa etti.' },
          { m: 'Kurtuluş Savaşı’nın yol haritası Amasya’da yayımlandı.', d: true, a: 'Amasya Genelgesi: neden, ne için, nasıl.' }],
        hint: 'Havza’da hedef yeni işgallere bahane vermemekti. İstifa, kongrelerin hangisinden önceydi?',
        why: 'Havza Genelgesi azınlıklara kötü davranılmamasını istedi; istifa Erzurum Kongresi’nden önce, Erzurum’da oldu. Samsun’a müfettiş olarak çıkış ve Amasya’daki yol haritası doğrudur.' } },
    { t: 'Amasya Genelgesi: yol haritası',
      base: '<table class="an-tbl"><tr><th>Madde (özetle)</th><th>Ne anlama gelir?</th></tr>' +
        '<tr class="rv g1"><td>Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir.</td><td><b>Gerekçe</b></td></tr>' +
        '<tr class="rv g2"><td>İstanbul Hükûmeti sorumluluğunu yerine getiremiyor.</td><td><b>Gerekçe</b> · İstanbul’a ilk açık karşı çıkış</td></tr>' +
        '<tr class="rv g3"><td>Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.</td><td><b>Amaç + yöntem</b> · millî egemenlik</td></tr>' +
        '<tr class="rv g4"><td>Her türlü etkiden uzak millî bir kurul oluşturulmalı; Sivas’ta kongre toplanacak.</td><td>Temsil Heyeti fikri · millî irade</td></tr></table>',
      steps: [
        { s: 'Amasya Genelgesi’ne Kurtuluş Savaşı’nın yol haritası denir. Çünkü neden, ne için ve nasıl savaşacağımızı söyler.',
          h: '<div class="an-grid"><div><b>Neden?</b>gerekçe</div><div><b>Ne için?</b>amaç</div><div><b>Nasıl?</b>yöntem</div></div>' },
        { s: 'İlk iki madde gerekçedir: vatan tehlikede ve İstanbul Hükûmeti görevini yapamıyor.', on: '.g1,.g2' },
        { s: 'Üçüncü madde en önemlisi: “Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.”', v: 'Üçüncü madde en önemlisi: Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.', on: '.g3', mk: '.g3 td' },
        { s: 'Bu maddede amaç bağımsızlık, yöntem ise milletin kendi gücüdür. Millî egemenliğe ilk işaret de buradadır.',
          h: '<div class="an-rule">Amaç → <b>bağımsızlık</b> · Yöntem → <b>milletin azim ve kararı</b> · ilk kez <b>millî egemenlik</b> vurgusu</div>' },
        { s: 'Son olarak Temsil Heyeti fikri ortaya atıldı ve her sancaktan seçilecek delegelerle Sivas’ta kongre toplanmasına karar verildi.', on: '.g4' }
      ] },

    { t: 'Erzurum ve Sivas kongreleri',
      base: '<table class="an-tbl"><tr class="zh"><th></th><th>Erzurum<br><small>23 Tem – 7 Ağu 1919</small></th><th>Sivas<br><small>4 – 11 Eyl 1919</small></th></tr>' +
        '<tr class="rv z1"><td><b>Nitelik</b></td><td>toplanış bölgesel, kararlar ulusal</td><td>toplanış da kararlar da ulusal</td></tr>' +
        '<tr class="rv z2"><td><b>Manda</b></td><td>ilk kez reddedildi</td><td>kesin olarak reddedildi</td></tr>' +
        '<tr class="rv z3"><td><b>Temsil Heyeti</b></td><td>ilk kez kuruldu (9 kişi)</td><td>bütün vatanı temsil eder</td></tr>' +
        '<tr class="rv z4"><td><b>Cemiyetler</b></td><td>Doğu’dakiler birleşti</td><td>hepsi Anadolu ve Rumeli Müdafaa-i Hukuk adıyla birleşti</td></tr></table>',
      steps: [
        { s: 'Bu iki kongre sınavda hep karşılaştırılır. Yan yana koyalım.', mk: '.zh th' },
        { s: 'Erzurum bölgesel olarak toplandı ama kararları ulusaldı. Sivas ise hem toplanışıyla hem kararlarıyla ulusaldı.', on: '.z1', mk: '.z1 td' },
        { s: 'Manda ve himaye ilk kez Erzurum’da reddedildi; millî sınırlardan da ilk kez Erzurum’da söz edildi. Sivas bunu kesinleştirdi.', on: '.z2' },
        { s: 'Temsil Heyeti Erzurum’da kuruldu, Sivas’ta bütün vatanı temsil eder hâle geldi.', on: '.z3' },
        { s: 'Sivas’ta bütün yararlı cemiyetler tek çatıda birleşti. Temsil Heyeti, Ali Fuat Paşa’yı Batı Cephesi komutanı atayarak hükûmet gibi davrandı.', on: '.z4' }
      ] },

    { t: 'Erzurum mu, Sivas mı?',
      steps: [{ s: 'Şimdi iki kongreyi ayıralım. Her bilgiyi ait olduğu kongrenin kutusuna yerleştir.' }],
      ia: { tip: 'grup', q: '<p>Her bilgiyi ait olduğu <b>kongreye</b> yerleştir.</p>', gruplar: ['Erzurum Kongresi', 'Sivas Kongresi'],
        ogeler: [{ m: 'Toplanışı bölgesel', g: 0 }, { m: 'Cemiyetler tek çatıda', g: 1 }, { m: 'Manda ilk kez reddedildi', g: 0 },
          { m: 'Ali Fuat Paşa atandı', g: 1 }, { m: 'Temsil Heyeti kuruldu', g: 0 }, { m: 'Toplanışı da ulusal', g: 1 }],
        hint: '“İlk kez” olanlar genellikle Erzurum’dadır. Bütün yurdu birleştiren adımlar Sivas’tadır.',
        why: 'Erzurum bölgesel toplandı; manda ilk kez orada reddedildi, Temsil Heyeti orada kuruldu. Sivas hem toplanışıyla hem kararlarıyla ulusaldı; cemiyetleri birleştirdi, Ali Fuat Paşa’yı atadı.' } },
    { t: 'Ara soru', cp: {
        q: '<p>“Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.”</p><p>Amasya Genelgesi’ndeki bu maddeyle ilgili olarak aşağıdakilerden hangisi <b>söylenebilir</b>?</p>',
        c: ['Kurtuluş Savaşı’nın gerekçesi açıklanmıştır.', 'Millî Mücadele’nin amacı ve yöntemi belirlenmiştir.', 'Manda ve himaye ilk kez reddedilmiştir.', 'Bütün cemiyetler tek çatı altında birleştirilmiştir.'], a: 'B',
        hint: 'Maddede iki şey var: neye ulaşılmak isteniyor ve bu nasıl yapılacak?',
        why: 'Bağımsızlık amaçtır; milletin azim ve kararı ise yöntemdir. Gerekçe ilk iki maddededir; manda ilk kez Erzurum’da reddedildi, cemiyetler Sivas’ta birleşti.' },
      steps: [{ s: 'Şimdi bir madde yorumu. Ne söylediğine ve ne söylemediğine dikkat et.' }] },

    { t: 'Ankara’ya doğru: Misak-ı Millî',
      base: '<svg class="an-svg" viewBox="0 0 340 170" role="img" aria-label="Sivas Kongresinden Misak-ı Millîye zaman şeridi">' +
      '<path class="st dr m1" d="M104 8 L104 160"/>' +
      '<circle cx="104" cy="18" r="6" class="box rv m1"/>' +
      '<text x="92" y="22" font-size="12" text-anchor="end" font-weight="700" class="mut rv m1">Eki 1919</text>' +
      '<text x="116" y="17" font-size="13" class="rv m1">Damat Ferit istifa etti</text>' +
      '<text x="116" y="31" font-size="11" class="mut rv m1">Temsil Heyeti’nin ilk siyasi başarısı</text>' +
      '<circle cx="104" cy="50" r="6" class="box rv m2"/>' +
      '<text x="92" y="54" font-size="12" text-anchor="end" font-weight="700" class="mut rv m2">20 Eki 1919</text>' +
      '<text x="116" y="49" font-size="13" class="rv m2">Amasya Görüşmeleri</text>' +
      '<text x="116" y="63" font-size="11" class="mut rv m2">İstanbul, Temsil Heyeti’ni tanıdı</text>' +
      '<circle cx="104" cy="82" r="6" class="box rv m3"/>' +
      '<text x="92" y="86" font-size="12" text-anchor="end" font-weight="700" class="mut rv m3">27 Ara 1919</text>' +
      '<text x="116" y="81" font-size="13" class="rv m3">Temsil Heyeti Ankara’da</text>' +
      '<text x="116" y="95" font-size="11" class="mut rv m3">güvenli · cepheye yakın · telgraf</text>' +
      '<circle cx="104" cy="114" r="6" class="box rv m4"/>' +
      '<text x="92" y="118" font-size="12" text-anchor="end" font-weight="700" class="mut rv m4">12 Oca 1920</text>' +
      '<text x="116" y="117" font-size="13" class="rv m4">Son Mebusan Meclisi açıldı</text>' +
      '<circle cx="104" cy="146" r="6" class="boxa rv m4"/>' +
      '<text x="92" y="150" font-size="12" text-anchor="end" font-weight="700" class="acc rv m4">28 Oca 1920</text>' +
      '<text x="116" y="150" font-size="13" font-weight="700" class="acc rv m4">Misak-ı Millî kabul edildi</text>' +
      '</svg>',
      steps: [
        { s: 'Sivas’ı engellemek isteyen Damat Ferit, Mustafa Kemal İstanbul’la haberleşmeyi kesince istifa etti. Bu, Temsil Heyeti’nin ilk siyasi başarısıydı.', on: '.m1' },
        { s: 'Ardından Amasya Görüşmeleri’yle İstanbul Hükûmeti, Temsil Heyeti’ni hukuken tanımış oldu.', on: '.m2' },
        { s: 'Temsil Heyeti Ankara’yı merkez seçti: güvenliydi, Batı Cephesi’ne yakındı, demir yolu ve telgraf vardı.', on: '.m3' },
        { s: 'İstanbul’da toplanan son Osmanlı Mebusan Meclisi, 28 Ocak 1920’de Misak-ı Millî’yi kabul etti. Yani millî yemin, yeni devletin sınırlarını çizdi.', v: 'İstanbul’da toplanan son Osmanlı Mebusan Meclisi, yirmi sekiz Ocak bin dokuz yüz yirmide Misak-ı Millî’yi kabul etti. Yani millî yemin, yeni devletin sınırlarını çizdi.', on: '.m4,.mc0',
          h: '<svg class="an-svg" viewBox="0 0 340 204" role="img" aria-label="Misak-ı Millî kararları kavram haritası">' +
          '<path class="ln dr mc1" stroke-width="1.6" d="M130 74 L100 44 M210 74 L240 44 M130 98 L100 116 M210 98 L240 116 M170 104 L170 164"/>' +
          '<rect x="110" y="64" width="120" height="40" rx="12" class="boxa rv mc0"/>' +
          '<text x="170" y="82" font-size="13" text-anchor="middle" font-weight="700" class="rv mc0">Misak-ı Millî</text>' +
          '<text x="170" y="97" font-size="11" text-anchor="middle" class="mut rv mc0">millî yemin</text>' +
          '<rect x="2" y="4" width="160" height="40" rx="9" class="box rv mc1"/>' +
          '<text x="82" y="20" font-size="12" text-anchor="middle" font-weight="700" class="acc rv mc1">Kapitülasyonlar</text>' +
          '<text x="82" y="36" font-size="11" text-anchor="middle" class="rv mc1">kalkar → tam bağımsızlık</text>' +
          '<rect x="178" y="4" width="160" height="40" rx="9" class="box rv mc1"/>' +
          '<text x="258" y="20" font-size="12" text-anchor="middle" font-weight="700" class="acc rv mc1">Azınlık hakları</text>' +
          '<text x="258" y="36" font-size="11" text-anchor="middle" class="rv mc1">komşularla karşılıklı</text>' +
          '<rect x="2" y="116" width="160" height="40" rx="9" class="box rv mc1"/>' +
          '<text x="82" y="132" font-size="12" text-anchor="middle" font-weight="700" class="acc rv mc1">Ateşkes sınırı</text>' +
          '<text x="82" y="148" font-size="11" text-anchor="middle" class="rv mc1">Türk yurdu bölünmez</text>' +
          '<rect x="178" y="116" width="160" height="40" rx="9" class="box rv mc1"/>' +
          '<text x="258" y="132" font-size="12" text-anchor="middle" font-weight="700" class="acc rv mc1">Boğazlar</text>' +
          '<text x="258" y="148" font-size="11" text-anchor="middle" class="rv mc1">güvenlikle ticarete açık</text>' +
          '<rect x="16" y="164" width="308" height="36" rx="9" class="box rv mc1"/>' +
          '<text x="170" y="178" font-size="12" text-anchor="middle" font-weight="700" class="acc rv mc1">Referandum (halk oylaması)</text>' +
          '<text x="170" y="193" font-size="11" text-anchor="middle" class="rv mc1">Batı Trakya · Kars-Ardahan-Batum · Arap toprakları</text>' +
          '</svg>' },
        { s: 'Aklında kalsın diye kısa bir şifre: kapitülasyonlar, azınlıklar, referandum, ateşkes sınırı ve Boğazlar.', on: '.mc1' }
      ] },

    { t: 'Misak-ı Millî’yi tamamla',
      steps: [{ s: 'Misak-ı Millî’nin üç kararını tamamla. Çeldiricilere dikkat, biri çok tanıdık gelecek.' }],
      ia: { tip: 'bosluk', q: '<p>Boşlukları uygun kartlarla doldur.</p>',
        metin: 'Mondros günü işgal edilmemiş Türk toprakları [_].<br>Batı Trakya, Kars-Ardahan-Batum ve [_] için halk oylaması yapılır.<br>Kapitülasyonlar kaldırılır, çünkü amaç tam [_].',
        secenek: ['bölünmez', 'Arap toprakları', 'bağımsızlıktır', 'mandaya verilir', 'İzmir', 'özerkliktir'], cevap: ['bölünmez', 'Arap toprakları', 'bağımsızlıktır'],
        hint: 'Misak-ı Millî manda kabul etmez. Halk oylaması Türk çoğunluğu kesin olmayan yerler içindir; İzmir ateşkes sınırının içindedir.',
        why: 'Ateşkes sınırı içindeki Türk toprakları bölünmez; Arap topraklarında halk oylaması istenir; kapitülasyonların kaldırılması tam bağımsızlık demektir.' } },
    { t: '1920: Meclis açılıyor',
      base: '<svg class="an-svg" viewBox="0 0 340 150" role="img" aria-label="1920 yılı İstanbul’un işgalinden Sevr’e zaman şeridi">' +
      '<path class="st dr i1" d="M118 12 L118 142"/>' +
      '<circle cx="118" cy="22" r="6" class="box rv i1"/>' +
      '<text x="106" y="27" font-size="12" text-anchor="end" font-weight="700" class="mut rv i1">16 Mart 1920</text>' +
      '<text x="132" y="21" font-size="13" class="rv i1">İstanbul resmen işgal edildi</text>' +
      '<text x="132" y="36" font-size="11" class="mut rv i1">Mebusan Meclisi dağıldı</text>' +
      '<circle cx="118" cy="56" r="6" class="boxa rv i2"/>' +
      '<text x="106" y="61" font-size="12" text-anchor="end" font-weight="700" class="acc rv i2">23 Nisan 1920</text>' +
      '<text x="132" y="61" font-size="13" class="rv i2">TBMM Ankara’da açıldı</text>' +
      '<circle cx="118" cy="90" r="6" class="box rv i3"/>' +
      '<text x="106" y="95" font-size="12" text-anchor="end" font-weight="700" class="mut rv i3">24 Nisan 1920</text>' +
      '<text x="132" y="89" font-size="13" class="rv i3">Mustafa Kemal’in önergesi</text>' +
      '<text x="132" y="104" font-size="11" class="mut rv i3">meclisin üstünde güç yok</text>' +
      '<circle cx="118" cy="124" r="6" class="box rv i4"/>' +
      '<text x="106" y="129" font-size="12" text-anchor="end" font-weight="700" class="mut rv i4">10 Ağustos 1920</text>' +
      '<text x="132" y="123" font-size="13" class="rv i4">Sevr imzalandı</text>' +
      '<text x="132" y="138" font-size="11" class="mut rv i4">hukuken geçersiz, “ölü doğdu”</text>' +
      '</svg>',
      steps: [
        { s: 'Misak-ı Millî’ye kızan İtilaf Devletleri 16 Mart 1920’de İstanbul’u resmen işgal etti. Mebusan Meclisi çalışamaz hâle geldi.', v: 'Misak-ı Millî’ye kızan İtilaf Devletleri on altı Mart bin dokuz yüz yirmide İstanbul’u resmen işgal etti. Mebusan Meclisi çalışamaz hâle geldi.', on: '.i1' },
        { s: 'Bu olay Mustafa Kemal’i haklı çıkardı. 23 Nisan 1920’de Büyük Millet Meclisi Ankara’da açıldı.', v: 'Bu olay Mustafa Kemal’i haklı çıkardı. Yirmi üç Nisan bin dokuz yüz yirmide Büyük Millet Meclisi Ankara’da açıldı.', on: '.i2' },
        { s: 'Ertesi gün kabul edilen önergeyle “Meclisin üstünde hiçbir güç yoktur” denildi. Meclis yasama ve yürütmeyi kendinde topladı.', v: 'Ertesi gün kabul edilen önergeyle, meclisin üstünde hiçbir güç yoktur denildi. Meclis yasama ve yürütmeyi kendinde topladı.', on: '.i3',
          h: '<div class="an-rule">Ayaklanmalara karşı: <span class="hv1"><b>Hıyanet-i Vataniye Kanunu</b> → yasama yetkisi</span> · <span class="hv1"><b>İstiklal Mahkemeleri</b> → yargı yetkisi</span></div>' },
        { s: 'İçerideki ayaklanmalara karşı Hıyanet-i Vataniye Kanunu çıkarıldı, bu yasama yetkisi. İstiklal Mahkemeleri kuruldu, bu da yargı yetkisi.', v: 'İçerideki ayaklanmalara karşı Hıyaneti Vataniye Kanunu çıkarıldı, bu yasama yetkisi. İstiklal Mahkemeleri kuruldu, bu da yargı yetkisi.', mk: '.hv1' },
        { s: '10 Ağustos 1920’de Sevr imzalandı. Ama Mebusan Meclisi kapalıydı ve onaylamadı; bu yüzden Sevr hukuken geçersiz, ölü doğmuş bir antlaşmadır.', v: 'On Ağustos bin dokuz yüz yirmide Sevr imzalandı. Ama Mebusan Meclisi kapalıydı ve onaylamadı; bu yüzden Sevr hukuken geçersiz, ölü doğmuş bir antlaşmadır.', on: '.i4' }
      ] },

    { t: 'Meclise karşı ayaklanmalar',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="TBMMye karşı ayaklanmaların kaynakları, alınan önlemler ve sonuçları şeması">' +
      '<rect x="2" y="4" width="108" height="56" rx="9" class="box rv y1"/>' +
      '<text x="56" y="21" font-size="11" text-anchor="middle" font-weight="700" class="acc rv y1">İstanbul, İtilaf</text>' +
      '<text x="56" y="37" font-size="11" text-anchor="middle" class="rv y1">Anzavur</text>' +
      '<text x="56" y="52" font-size="11" text-anchor="middle" class="rv y1">Kuvâ-yı İnzibatiye</text>' +
      '<rect x="116" y="4" width="108" height="56" rx="9" class="box rv y2"/>' +
      '<text x="170" y="21" font-size="11.5" text-anchor="middle" font-weight="700" class="acc rv y2">Azınlıklar</text>' +
      '<text x="170" y="37" font-size="11" text-anchor="middle" class="rv y2">Pontus Rumları</text>' +
      '<text x="170" y="52" font-size="11" text-anchor="middle" class="rv y2">Ermeniler</text>' +
      '<rect x="230" y="4" width="108" height="56" rx="9" class="box rv y3"/>' +
      '<text x="284" y="21" font-size="11" text-anchor="middle" font-weight="700" class="acc rv y3">Kuvâ-yı Milliye</text>' +
      '<text x="284" y="37" font-size="11" text-anchor="middle" class="rv y3">Çerkez Ethem</text>' +
      '<text x="284" y="52" font-size="11" text-anchor="middle" class="rv y3">Demirci Mehmet Efe</text>' +
      '<path class="st dr y1" d="M56 60 L120 78"/>' +
      '<path class="st dr y2" d="M170 60 L170 76"/>' +
      '<path class="st dr y3" d="M284 60 L220 78"/>' +
      '<rect x="70" y="78" width="200" height="30" rx="10" class="boxa rv y0"/>' +
      '<text x="170" y="98" font-size="12.5" text-anchor="middle" font-weight="700" class="rv y0">TBMM’ye karşı ayaklanmalar</text>' +
      '<path class="st2 dr y4" d="M120 108 L86 124"/>' +
      '<path class="st2 dr y5" d="M220 108 L254 124"/>' +
      '<rect x="2" y="124" width="166" height="72" rx="9" class="box rv y4"/>' +
      '<text x="85" y="141" font-size="12" text-anchor="middle" font-weight="700" class="acc rv y4">Önlemler</text>' +
      '<text x="85" y="157" font-size="11" text-anchor="middle" class="rv y4">Hıyanet-i Vataniye Kanunu</text>' +
      '<text x="85" y="172" font-size="11" text-anchor="middle" class="rv y4">İstiklal Mahkemeleri</text>' +
      '<text x="85" y="187" font-size="11" text-anchor="middle" class="rv y4">karşı fetva (Ankara Müftüsü)</text>' +
      '<rect x="172" y="124" width="166" height="72" rx="9" class="box rv y5"/>' +
      '<text x="255" y="141" font-size="12" text-anchor="middle" font-weight="700" class="acc rv y5">Sonuçlar</text>' +
      '<text x="255" y="157" font-size="11" text-anchor="middle" class="rv y5">düzenli ordu gecikti</text>' +
      '<text x="255" y="172" font-size="11" text-anchor="middle" class="rv y5">düşman rahat ilerledi</text>' +
      '<text x="255" y="187" font-size="11" text-anchor="middle" font-weight="700" class="rv y5">meclisin otoritesi arttı</text>' +
      '</svg>',
      steps: [
        { s: 'Meclis açılır açılmaz yurdun birçok yerinde ayaklanmalar çıktı. Bu ayaklanmaların üç kaynağı vardı.', on: '.y0' },
        { s: 'Bir kısmını İstanbul Hükûmeti ve İtilaf Devletleri çıkardı ya da kışkırttı: Anzavur ayaklanması ve Halife Ordusu denen Kuvâ-yı İnzibatiye gibi.',
          v: 'Bir kısmını İstanbul Hükûmeti ve İtilaf Devletleri çıkardı ya da kışkırttı: Anzavur ayaklanması ve Halife Ordusu denen Kuvâyı İnzibatiye gibi.', on: '.y1' },
        { s: 'Pontus Rumları ve Ermeniler gibi azınlıklar da ayaklandı. Düzenli orduya katılmak istemeyen Çerkez Ethem gibi bazı Kuvâ-yı Milliyeciler de.',
          v: 'Pontus Rumları ve Ermeniler gibi azınlıklar da ayaklandı. Düzenli orduya katılmak istemeyen Çerkez Ethem gibi bazı Kuvâyı Milliyeciler de.', on: '.y2,.y3' },
        { s: 'Meclis yasa çıkardı, mahkeme kurdu. Ayrıca İstanbul’un fetvasına karşı Ankara Müftüsü Rıfat Efendi’nin karşı fetvası halkı aydınlattı.', on: '.y4' },
        { s: 'Ayaklanmalar bastırıldı ama bedeli ağırdı: insan ve malzeme kaybedildi, düzenli ordu gecikti, düşman rahat ilerledi. Meclisin otoritesi ise güçlendi.', on: '.y5' }
      ] },

    { t: 'Kronoloji: genelgeden Sevr’e',
      steps: [{ s: 'Son bir kronoloji. Bu yedi gelişmeyi eskiden yeniye sırala.' }],
      ia: { tip: 'sirala', q: '<p>Gelişmeleri <b>eskiden yeniye</b> sırala.</p>', ust: 'en eski', alt: 'en yeni',
        ogeler: ['Amasya Genelgesi', 'Erzurum Kongresi', 'Sivas Kongresi', 'Misak-ı Millî kabul edildi', 'İstanbul resmen işgal edildi', 'TBMM açıldı', 'Sevr imzalandı'],
        hint: 'Genelge kongrelerden önce gelir. İstanbul’un işgali Misak-ı Millî’ye tepkidir ve meclisin Ankara’da açılmasına yol açar.',
        why: 'Haziran 1919 Amasya, Temmuz Erzurum, Eylül Sivas; Ocak 1920 Misak-ı Millî, 16 Mart İstanbul’un işgali, 23 Nisan TBMM, 10 Ağustos Sevr.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Mustafa Kemal, Haziran 1919’da yayımladığı bir genelgede askerî birliklerin hiçbir şekilde dağıtılmamasını, silah ve cephanenin teslim edilmemesini istemiştir.</p><p>Bu bilgiyi değerlendiren bir öğrencinin aşağıdaki yorumlarından hangisi <b>yanlıştır</b>?</p>',
        c: ['Mondros’un silah teslimi hükmüne karşı çıkılmıştır.', 'İşgallere karşı direnme hazırlığı yapılmıştır.', 'Bu istek TBMM’nin yürütme yetkisine dayanılarak yapılmıştır.', 'Mustafa Kemal’in kararlı ve bağımsızlıkçı bir tutum sergilediği görülmektedir.'], a: 'C',
        hint: 'Tarihe bak: Haziran 1919. O tarihte hangi kurumlar vardı, hangileri henüz yoktu?',
        why: 'TBMM 23 Nisan 1920’de açıldı; Haziran 1919’da henüz yoktu. Kronoloji tuzağı: o tarihte olmayan bir kurum ya da yetki seçeneğe konursa yanlıştır.',
        whyV: 'Büyük Millet Meclisi yirmi üç Nisan bin dokuz yüz yirmide açıldı; Haziran bin dokuz yüz on dokuzda henüz yoktu. Kronoloji tuzağı: o tarihte olmayan bir kurum ya da yetki seçeneğe konursa yanlıştır.' },
      steps: [{ s: 'Son soru, en sevilen tuzak! Tarihlere dikkat et.' }] }
  ]
};
