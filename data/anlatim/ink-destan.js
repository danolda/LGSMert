/* Adım Adım Anlatım · İnkılap Tarihi · Millî Bir Destan: Ya İstiklal Ya Ölüm! (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['ink-destan'] = {
  title: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
  desc: 'Doğu, Güney ve Batı cepheleri; İnönü’den Sakarya’ya ve Büyük Taarruz’a, Mudanya’dan Lozan’a. Hangi gelişme hangi zaferden sonra geldi? Haritalar, zaman şeritleri ve kronoloji tuzaklarıyla adım adım.',
  ozet: [
    'Doğu Cephesi’nde Kâzım Karabekir Ermenileri yendi: Gümrü (3 Aralık 1920) TBMM’nin ilk uluslararası antlaşması ve ilk siyasi başarısıdır. Doğu sınırı sırası: Gümrü → Moskova → Kars.',
    'Güney Cephesi’nde düzenli ordu savaşmadı; Maraş, Antep, Urfa’da halk (Kuvâ-yı Milliye) direndi: Kahraman, Gazi, Şanlı unvanları. Ankara Antlaşması (20 Ekim 1921) ile Güney Cephesi kapandı.',
    'I. İnönü’den sonra (MİLAT): Moskova Antlaşması, İstiklal Marşı, Londra Konferansı, Afganistan antlaşması, Teşkilat-ı Esasiye. Moskova’da Batum verildi (Misak-ı Millî’den ilk taviz).',
    'II. İnönü’den sonra İtalya çekilmeye başladı; Kütahya-Eskişehir yenilgisinden sonra durdu. Cephedeki sonuç, işgalci devletlerin politikasını belirledi.',
    'Kütahya-Eskişehir tek yenilgidir; ordu Sakarya’nın doğusuna çekildi. Ardından Maarif Kongresi, Başkomutanlık Kanunu (5 Ağustos 1921) ve Tekâlif-i Millîye emirleri geldi: asıl olan iç cephedir.',
    'Sakarya’da “Hattı müdafaa yoktur, sathı müdafaa vardır.” denildi. Sonrasında Gazi unvanı ve mareşallik, Kars ve Ankara antlaşmaları, İtalyanların tamamen çekilmesi geldi.',
    'Büyük Taarruz (26–30 Ağustos 1922) silahlı mücadeleyi bitirdi; “Ordular! İlk hedefiniz Akdeniz’dir.” 9 Eylül 1922’de İzmir kurtuldu.',
    'Mudanya (11 Ekim 1922): Doğu Trakya, İstanbul ve Boğazlar savaşmadan alındı. Saltanatın kaldırılması Mudanya’nın değil, Lozan’a iki davetin sonucudur.',
    'Lozan (24 Temmuz 1923): kapitülasyonlar kaldırıldı; Boğazlar uluslararası komisyona bırakıldı (1936 Montrö ile çözüldü); Musul sonraya kaldı, Hatay dışarıda kaldı.'
  ],
  scenes: [
    { t: 'Üç cephe, üç ayrı düşman',
      base: '<svg class="an-svg" viewBox="0 0 330 206" role="img" aria-label="Kurtuluş Savaşı cepheleri temsilî harita">' +
      '<polygon points="16,12 39,20 56,30 76,31 96,29 116,15 139,11 157,10 170,18 179,29 199,34 218,36 235,36 248,34 263,24 282,21 296,34 300,51 318,68 311,86 310,111 311,126 293,129 278,134 258,134 238,139 215,141 199,144 184,141 179,156 172,164 169,154 175,144 165,146 149,141 137,154 119,160 106,149 89,140 81,151 66,156 57,146 43,142 29,136 26,114 16,104 21,89 18,76 9,71 9,59 18,51 6,45 9,31" fill="none" class="ln" stroke-width="1.6"/>' +
      '<ellipse cx="43" cy="42" rx="20" ry="6" fill="none" class="ln" stroke-width="1.2"/>' +
      '<ellipse cx="59" cy="81" rx="44" ry="34" class="boxa rv w1" fill-opacity=".5"/>' +
      '<ellipse cx="282" cy="56" rx="30" ry="18" class="boxa rv e1" fill-opacity=".5"/>' +
      '<ellipse cx="194" cy="131" rx="40" ry="15" class="boxa rv s1" fill-opacity=".5"/>' +
      '<circle cx="121" cy="64" r="4" class="boxa rv a1"/>' +
      '<text x="127" y="61" font-size="11" text-anchor="start" font-weight="700" class="rv a1">Ankara · TBMM</text>' +
      '<circle cx="25" cy="101" r="3" class="boxa rv w1"/>' +
      '<text x="29" y="113" font-size="11" text-anchor="start" font-weight="700" class="rv w1">İzmir</text>' +
      '<circle cx="104" cy="72" r="3" class="boxa rv w1"/>' +
      '<text x="100" y="86" font-size="11" text-anchor="end" font-weight="700" class="rv w1">Sakarya</text>' +
      '<circle cx="290" cy="46" r="3" class="boxa rv e1"/>' +
      '<text x="286" y="42" font-size="11" text-anchor="end" font-weight="700" class="rv e1">Kars</text>' +
      '<circle cx="187" cy="122" r="3" class="boxa rv s1"/>' +
      '<text x="187" y="116" font-size="11" text-anchor="middle" font-weight="700" class="rv s1">Maraş</text>' +
      '<circle cx="195" cy="134" r="3" class="boxa rv s1"/>' +
      '<text x="192" y="147" font-size="11" text-anchor="end" font-weight="700" class="rv s1">Antep</text>' +
      '<circle cx="218" cy="132" r="3" class="boxa rv s1"/>' +
      '<text x="221" y="145" font-size="11" text-anchor="start" font-weight="700" class="rv s1">Urfa</text>' +
      '<text x="59" y="41" font-size="13" text-anchor="middle" font-weight="700" class="acc rv w1">BATI</text>' +
      '<text x="62" y="128" font-size="11" text-anchor="middle" class="mut rv w1">Yunanlılara karşı</text>' +
      '<text x="62" y="141" font-size="11" text-anchor="middle" class="mut rv w1">düzenli ordu</text>' +
      '<text x="282" y="30" font-size="13" text-anchor="middle" font-weight="700" class="acc rv e1">DOĞU</text>' +
      '<text x="274" y="88" font-size="11" text-anchor="middle" class="mut rv e1">Ermenilere karşı</text>' +
      '<text x="274" y="101" font-size="11" text-anchor="middle" class="mut rv e1">düzenli ordu</text>' +
      '<text x="194" y="170" font-size="13" text-anchor="middle" font-weight="700" class="acc rv s1">GÜNEY</text>' +
      '<text x="194" y="184" font-size="11" text-anchor="middle" class="mut rv s1">Fransızlara karşı</text>' +
      '<text x="194" y="198" font-size="11" text-anchor="middle" class="mut rv s1">Kuvâ-yı Milliye</text>' +
      '<text x="165" y="12" font-size="11" text-anchor="middle" class="mut">temsilî harita</text></svg>',
      steps: [
        { s: 'Merhaba! Bu derste destanın kendisini anlatacağız. Önce haritaya bakalım: Kurtuluş Savaşı üç cephede verildi.', on: '.a1' },
        { s: 'Doğu’da Ermenilere karşı savaştık. Burada Kâzım Karabekir komutasında düzenli birlikler vardı.', on: '.e1' },
        { s: 'Güney’de önce İngilizler, sonra Fransızlar ve onlarla iş birliği yapan Ermeni birlikleri vardı. Burayı halk, yani Kuvâ-yı Milliye kurtardı.', v: 'Güney’de önce İngilizler, sonra Fransızlar ve onlarla iş birliği yapan Ermeni birlikleri vardı. Burayı halk, yani Kuvâyı Milliye kurtardı.', on: '.s1' },
        { s: 'Batı’da ise Yunanlılara karşı savaştık. Asıl büyük savaşlar burada, düzenli orduyla verildi.', on: '.w1' },
        { s: 'Sınavda birlik türü sık karşılaştırılır. Şunu aklında tut: Güney Cephesi’nde düzenli ordu savaşmadı.',
          h: '<div class="an-trap">Güney Cephesi → <b>Kuvâ-yı Milliye</b> (bölge halkı) · Doğu ve Batı → <b>düzenli ordu</b></div>' }
      ] },

    { t: 'Doğu Cephesi ve Gümrü',
      base: '<svg class="an-svg" viewBox="0 0 340 222" role="img" aria-label="Doğu sınırı temsilî harita: Batum, Artvin, Ardahan, Kars, Gümrü">' +
      '<path class="ln" stroke-width="1.6" d="M96 8 L80 36 L66 56 L40 70 L8 80"/>' +
      '<text x="14" y="34" font-size="11" class="mut" font-style="italic">Karadeniz</text>' +
      '<text x="336" y="14" font-size="11" text-anchor="end" class="mut">temsilî harita</text>' +
      '<path class="st dr d1" d="M60 208 L192 156"/>' +
      '<text x="8" y="218" font-size="11" class="mut rv d1">Erzurum’dan · 15. Kolordu</text>' +
      '<circle cx="200" cy="150" r="5" class="boxa rv d1"/>' +
      '<text x="194" y="140" font-size="12" text-anchor="end" font-weight="700" class="rv d1">Kars</text>' +
      '<text x="128" y="128" font-size="12" text-anchor="middle" class="mut rv d1">Türkiye</text>' +
      '<path class="st dr d2" d="M204 146 L258 133"/>' +
      '<circle cx="264" cy="131" r="5" class="boxa rv d2"/>' +
      '<text x="272" y="127" font-size="12" font-weight="700" class="rv d2">Gümrü</text>' +
      '<text x="272" y="142" font-size="11" class="mut rv d2">3 Aralık 1920</text>' +
      '<text x="292" y="176" font-size="11" text-anchor="middle" class="mut rv d2">Ermenistan</text>' +
      '<path class="st2 dr d2b" stroke-dasharray="5 4" d="M190 160 Q110 152 26 142"/>' +
      '<text x="26" y="134" font-size="11" class="mut rv d2b">Batı Cephesi’ne</text>' +
      '<circle cx="75" cy="46" r="4" class="boxa rv d3"/>' +
      '<text x="84" y="44" font-size="12" font-weight="700" class="rv d3 d3b">Batum (Gürcistan’a)</text>' +
      '<text x="200" y="62" font-size="11" text-anchor="middle" class="mut rv d3">Gürcistan</text>' +
      '<circle cx="90" cy="92" r="4" class="boxa rv d3"/>' +
      '<text x="98" y="96" font-size="12" class="rv d3">Artvin</text>' +
      '<circle cx="165" cy="99" r="4" class="boxa rv d3"/>' +
      '<text x="173" y="103" font-size="12" class="rv d3">Ardahan</text>' +
      '<path class="st dr d4" stroke-dasharray="7 4" d="M68 58 L120 68 L178 80 L216 96 L228 130 L240 204"/>' +
      '<text x="248" y="196" font-size="11" class="acc rv d4">doğu sınırı</text><text x="248" y="210" font-size="11" class="acc rv d4">Kars, 1921</text>' +
      '</svg>',
      steps: [
        { s: 'Kâzım Karabekir, Mondros’tan sonra kolordusunu dağıtmamıştı. TBMM’nin emriyle harekete geçti ve Ermenileri yendi.', v: 'Kâzım Karabekir, Mondros’tan sonra kolordusunu dağıtmamıştı. Meclisin emriyle harekete geçti ve Ermenileri yendi.', on: '.d1' },
        { s: '3 Aralık 1920’de Gümrü Antlaşması imzalandı. Bu, TBMM’nin imzaladığı ilk uluslararası antlaşma ve ilk siyasi başarısıdır.', v: 'Üç Aralık bin dokuz yüz yirmide Gümrü Antlaşması imzalandı. Bu, Büyük Millet Meclisinin imzaladığı ilk uluslararası antlaşma ve ilk siyasi başarısıdır.', on: '.d2',
          h: '<div class="an-ex"><span class="an-l">TBMM’nin ilk uluslararası antlaşması ve ilk siyasi başarısı</span><span class="an-l g2">Ermenistan, Sevr’den doğan haklarından vazgeçti</span><span class="an-l g3">Doğu Cephesi kapandı → birlikler Batı’ya kaydırılabildi</span></div>' },
        { s: 'Ermenistan, Sevr’den doğan haklarından vazgeçti. Doğu Cephesi kapanınca birliklerin bir kısmı Batı’ya kaydırılabildi.', on: '.d2b', mk: '.g3' },
        { s: 'Kâzım Karabekir savaştan sonra kimsesiz çocuklar için yurtlar ve okullar açtı. Bu yüzden ona “Yetimlerin Babası” denir.', v: 'Kâzım Karabekir savaştan sonra kimsesiz çocuklar için yurtlar ve okullar açtı. Bu yüzden ona Yetimlerin Babası denir.',
          h: '<div class="an-tip"><b>Kâzım Karabekir:</b> Doğu zaferi → <b>askerî</b> alan · yetimlere yurt, okul, meslek → <b>sosyal</b> alan</div>' },
        { s: '1921’de Moskova Antlaşması’yla Kars, Ardahan ve Artvin bizde kaldı. Batum ise Gürcistan’a bırakıldı.', on: '.d3', mk: '.d3b' },
        { s: 'Doğu sınırımız üç adımda çizildi. Sırasını bil: Gümrü, Moskova, Kars.', v: 'Doğu sınırımız üç adımda çizildi. Sırasını bil: Gümrü, Moskova, Kars.', on: '.d4',
          h: '<div class="an-rule"><b>G – M – K:</b> Gümrü (1920, Ermenistan) → Moskova (1921, Sovyet Rusya) → Kars (1921, Kafkas cumhuriyetleri: doğu sınırı kesinleşti)</div>' }
      ] },

    { t: 'Doğu Cephesi tuzakları',
      steps: [{ s: 'Doğu Cephesi’yle ilgili dört ifade var. Sınavda en çok karıştırılan bilgilere dikkat ederek karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: 'Gümrü, TBMM’nin imzaladığı ilk uluslararası antlaşmadır.', d: true, a: '3 Aralık 1920, Ermenistan ile; ilk siyasi başarı.' },
          { m: 'Doğu sınırımız Moskova Antlaşması ile kesinleşti.', d: false, a: 'Kesinleşme Kars Antlaşması ile oldu (1921).' },
          { m: 'Doğu Cephesi Kuvâ-yı Milliye birlikleriyle kazanıldı.', d: false, a: 'Kâzım Karabekir’in düzenli kolordusuyla kazanıldı.' },
          { m: 'Doğu Cephesi kapanınca birlikler Batı’ya kaydırılabildi.', d: true, a: 'Gümrü’nün askerî sonucu budur.' }],
        hint: 'Sırayı hatırla: Gümrü, Moskova, Kars. Hangisi sınırı kesinleştirdi? Kâzım Karabekir kolordusunu dağıtmış mıydı?',
        why: 'Gümrü ilk antlaşmadır ve Doğu Cephesi kapanınca birlikler Batı’ya geçti. Sınırı Kars kesinleştirdi; Doğu’da düzenli ordu savaştı.' } },
    { t: 'Güney Cephesi: halkın direnişi',
      base: '<table class="an-tbl"><tr><th>Şehir</th><th>Sembol kahraman</th><th>Unvan</th></tr>' +
        '<tr class="rv u1"><td><b>Maraş</b></td><td>Sütçü İmam, Rıdvan Hoca</td><td>Kahraman</td></tr>' +
        '<tr class="rv u2"><td><b>Antep</b></td><td>Şahin Bey, Şehit Kâmil, Karayılan</td><td>Gazi</td></tr>' +
        '<tr class="rv u3"><td><b>Urfa</b></td><td>Ali Saip Bey</td><td>Şanlı</td></tr></table>',
      steps: [
        { s: 'Güney’de düzenli ordu yoktu. Şehirleri halk kendi gücüyle savundu ve şehirler sonradan bu kahramanlığı anlatan unvanlar aldı.',
          h: '<div class="an-tip">İşgal sırası: önce <b>İngilizler</b>, sonra yerlerini <b>Fransızlara</b> bıraktılar. Fransızlarla iş birliği yapan Ermeni birlikleri halka baskı yaptı.</div>' },
        { s: 'Maraş’ta Sütçü İmam’ın direnişi başladı; Maraş Şubat 1920’de kurtuldu ve Kahraman unvanını aldı.', v: 'Maraş’ta Sütçü İmam’ın direnişi başladı; Maraş Şubat bin dokuz yüz yirmide kurtuldu ve Kahraman unvanını aldı.', on: '.u1' },
        { s: 'Antep’te Şahin Bey, “Düşman arabaları cesedimi çiğnemeden Antep’e giremez.” dedi. Antep Gazi unvanını aldı.', v: 'Antep’te Şahin Bey, düşman arabaları cesedimi çiğnemeden Antep’e giremez, dedi. Antep, Gazi unvanını aldı.', on: '.u2' },
        { s: 'Urfa, Nisan 1920’de kurtuldu ve Şanlı unvanını aldı.', v: 'Urfa, Nisan bin dokuz yüz yirmide kurtuldu ve Şanlı unvanını aldı.', on: '.u3' },
        { s: 'Güney Cephesi, Sakarya’dan sonra Fransa ile imzalanan Ankara Antlaşması’yla kapandı. Bunu birazdan ayrıntılı göreceğiz.',
          h: '<div class="an-rule"><b>Güney Cephesi’ni kapatan:</b> Ankara Antlaşması (20 Ekim 1921, Fransa) · Sakarya’dan <b>sonra</b></div>' }
      ] },

    { t: 'Haritada unvanlı şehirler',
      steps: [{ s: 'Haritada, Fransızlara karşı halkın direnişiyle unvan alan şehirleri bul. Hepsine dokun, sonra Kontrol et’e bas.' }],
      ia: { tip: 'gorselsec', q: '<p>Halkın direnişi sayesinde <b>unvan alan</b> şehirlere dokun.</p>', dogru: ['mr', 'ap', 'ur'],
        svg: '<svg class="an-svg" viewBox="0 0 330 226" role="group" aria-label="Kurtuluş Savaşında bazı şehirler, dokunulabilir temsilî harita">' +
          '<polygon points="16,12 39,20 56,30 76,31 96,29 116,15 139,11 157,10 170,18 179,29 199,34 218,36 235,36 248,34 263,24 282,21 296,34 300,51 318,68 311,86 310,111 311,126 293,129 278,134 258,134 238,139 215,141 199,144 184,141 179,156 172,164 169,154 175,144 165,146 149,141 137,154 119,160 106,149 89,140 81,151 66,156 57,146 43,142 29,136 26,114 16,104 21,89 18,76 9,71 9,59 18,51 6,45 9,31" fill="none" class="ln" stroke-width="1.6"/>' +
          '<ellipse cx="43" cy="42" rx="20" ry="6" fill="none" class="ln" stroke-width="1.2"/>' +
          '<text x="200" y="14" font-size="11" text-anchor="middle" class="mut">temsilî harita</text>' +
          '<circle cx="25" cy="101" r="3.5" class="boxa"/>' +
          '<path class="st2" d="M25 101 L37 150" stroke-dasharray="3 3"/>' +
          '<g data-b="iz" aria-label="İzmir"><rect x="4" y="150" width="66" height="38" rx="9" class="box"/><text x="37" y="174" text-anchor="middle" font-size="14">İzmir</text></g>' +
          '<circle cx="120" cy="63" r="3.5" class="boxa"/>' +
          '<path class="st2" d="M120 63 L120 10" stroke-dasharray="3 3"/>' +
          '<g data-b="an" aria-label="Ankara"><rect x="84" y="10" width="72" height="38" rx="9" class="box"/><text x="120" y="34" text-anchor="middle" font-size="14">Ankara</text></g>' +
          '<circle cx="290" cy="46" r="3.5" class="boxa"/>' +
          '<path class="st2" d="M290 46 L293 64" stroke-dasharray="3 3"/>' +
          '<g data-b="ks" aria-label="Kars"><rect x="262" y="64" width="62" height="38" rx="9" class="box"/><text x="293" y="88" text-anchor="middle" font-size="14">Kars</text></g>' +
          '<circle cx="161" cy="136" r="3.5" class="boxa"/>' +
          '<path class="st2" d="M161 136 L107 180" stroke-dasharray="3 3"/>' +
          '<g data-b="ad" aria-label="Adana"><rect x="74" y="180" width="66" height="38" rx="9" class="box"/><text x="107" y="204" text-anchor="middle" font-size="14">Adana</text></g>' +
          '<circle cx="187" cy="122" r="3.5" class="boxa"/>' +
          '<path class="st2" d="M187 122 L177 180" stroke-dasharray="3 3"/>' +
          '<g data-b="mr" aria-label="Maraş"><rect x="146" y="180" width="62" height="38" rx="9" class="box"/><text x="177" y="204" text-anchor="middle" font-size="14">Maraş</text></g>' +
          '<circle cx="195" cy="134" r="3.5" class="boxa"/>' +
          '<path class="st2" d="M195 134 L242 180" stroke-dasharray="3 3"/>' +
          '<g data-b="ap" aria-label="Antep"><rect x="214" y="180" width="56" height="38" rx="9" class="box"/><text x="242" y="204" text-anchor="middle" font-size="14">Antep</text></g>' +
          '<circle cx="218" cy="132" r="3.5" class="boxa"/>' +
          '<path class="st2" d="M218 132 L301 180" stroke-dasharray="3 3"/>' +
          '<g data-b="ur" aria-label="Urfa"><rect x="276" y="180" width="50" height="38" rx="9" class="box"/><text x="301" y="204" text-anchor="middle" font-size="14">Urfa</text></g>' +
          '</svg>',
        hint: 'Unvanlı şehirler Güney Cephesi’ndedir. Ama güneydeki şehirlerden birinin böyle bir unvanı yok.',
        why: 'Maraş Kahraman, Antep Gazi, Urfa Şanlı unvanını aldı. Adana unvan almadı, Ankara Antlaşması’yla kurtuldu; İzmir, Ankara ve Kars Güney Cephesi’nde değildir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Maraş, Antep ve Urfa’da Fransız işgaline karşı çarşı esnafı, din adamları ve köylüler bir araya gelerek direniş örgütlemiş, bu şehirler düzenli ordu bölgeye gelmeden önce kendi imkânlarıyla mücadele etmiştir.</p><p>Bu bilgilere göre aşağıdakilerden hangisi <b>söylenebilir</b>?</p>',
        c: ['Güney Cephesi’nde Kuvâ-yı Milliye etkili olmuştur.', 'Güney Cephesi Gümrü Antlaşması ile kapanmıştır.', 'Fransa, TBMM’yi tanıyan ilk Müslüman devlettir.', 'Bu bölgede Yunan ordusuyla savaşılmıştır.'], a: 'A',
        hint: 'Metin kimin savaştığını anlatıyor: düzenli ordu mu, halk mı?',
        why: 'Düzenli ordu gelmeden halk kendi imkânlarıyla savaşmıştır: bu Kuvâ-yı Milliye’dir. Güney Cephesi Ankara Antlaşması’yla kapandı; ilk tanıyan Müslüman devlet Afganistan’dır; burada düşman Fransızlardı.',
        whyV: 'Düzenli ordu gelmeden halk kendi imkânlarıyla savaşmıştır: bu Kuvâyı Milliye’dir. Güney Cephesi Ankara Antlaşması’yla kapandı; ilk tanıyan Müslüman devlet Afganistan’dır; burada düşman Fransızlardı.' },
      steps: [{ s: 'Sıra sende. Metnin dayanağı olmayan şıkları ele.' }] },

    { t: 'Batı Cephesi: büyük savaşlar',
      base: '<svg class="an-svg" viewBox="0 0 340 218" role="img" aria-label="Batı Cephesi savaşları zaman şeridi">' +
      '<path class="st dr b0" d="M104 12 L104 210"/>' +
      '<circle cx="104" cy="22" r="6" class="boxa rv b1"/>' +
      '<text x="92" y="27" font-size="13" text-anchor="end" font-weight="700" class="acc rv b1">Ocak 1921</text>' +
      '<text x="118" y="21" font-size="13" class="rv b1">I. İnönü</text>' +
      '<text x="118" y="36" font-size="11" class="mut rv b1">düzenli ordunun ilk zaferi</text>' +
      '<circle cx="104" cy="56" r="6" class="box rv b2"/>' +
      '<text x="92" y="61" font-size="13" text-anchor="end" font-weight="700" class="mut rv b2">Mart 1921</text>' +
      '<text x="118" y="55" font-size="13" class="rv b2">II. İnönü</text>' +
      '<text x="118" y="70" font-size="11" class="mut rv b2">“milletin makûs talihini de yendiniz”</text>' +
      '<circle cx="104" cy="90" r="6" class="box rv b3"/>' +
      '<text x="92" y="95" font-size="13" text-anchor="end" font-weight="700" class="mut rv b3">Temmuz 1921</text>' +
      '<text x="118" y="89" font-size="13" class="rv b3">Kütahya-Eskişehir</text>' +
      '<text x="118" y="104" font-size="11" class="mut rv b3">tek yenilgi, Sakarya’nın doğusuna çekilme</text>' +
      '<circle cx="104" cy="124" r="6" class="boxa rv b4"/>' +
      '<text x="92" y="129" font-size="13" text-anchor="end" font-weight="700" class="acc rv b4">Ağustos 1921</text>' +
      '<text x="118" y="123" font-size="13" class="rv b4">Sakarya Meydan Muharebesi</text>' +
      '<text x="118" y="138" font-size="11" class="mut rv b4">23 Ağustos – 13 Eylül</text>' +
      '<circle cx="104" cy="158" r="6" class="boxa rv b5"/>' +
      '<text x="92" y="163" font-size="13" text-anchor="end" font-weight="700" class="acc rv b5">Ağustos 1922</text>' +
      '<text x="118" y="157" font-size="13" class="rv b5">Büyük Taarruz</text>' +
      '<text x="118" y="172" font-size="11" class="mut rv b5">26–30 Ağustos</text>' +
      '<circle cx="104" cy="192" r="6" class="box rv b6"/>' +
      '<text x="92" y="197" font-size="13" text-anchor="end" font-weight="700" class="mut rv b6">9 Eylül 1922</text>' +
      '<text x="118" y="197" font-size="13" class="rv b6">İzmir kurtuldu</text>' +
      '</svg>',
      steps: [
        { s: 'Şimdi destanın ana sahnesine, Batı Cephesi’ne geçiyoruz. Bu savaşların sırasını bilmek bu konunun anahtarıdır.', on: '.b0' },
        { s: 'Ocak 1921’de Birinci İnönü: TBMM’nin kurduğu düzenli ordunun ilk zaferi.', v: 'Ocak bin dokuz yüz yirmi birde Birinci İnönü: Büyük Millet Meclisinin kurduğu düzenli ordunun ilk zaferi.', on: '.b1' },
        { s: 'Mart 1921’de İkinci İnönü geldi. Ardından Temmuz’da Kütahya-Eskişehir’de yenildik.', v: 'Mart bin dokuz yüz yirmi birde İkinci İnönü geldi. Ardından Temmuz’da Kütahya Eskişehir’de yenildik.', on: '.b2,.b3' },
        { s: 'Ağustos 1921’de Sakarya, bir yıl sonra da Büyük Taarruz. 9 Eylül 1922’de İzmir kurtuldu.', v: 'Ağustos bin dokuz yüz yirmi birde Sakarya, bir yıl sonra da Büyük Taarruz. Dokuz Eylül bin dokuz yüz yirmi ikide İzmir kurtuldu.', on: '.b4,.b5,.b6' },
        { s: 'Sorular çoğu zaman şöyle gelir: “Bu gelişme hangi zaferden sonra oldu?” Şimdi her savaşın ardından neler olduğuna bakalım.', v: 'Sorular çoğu zaman şöyle gelir: bu gelişme hangi zaferden sonra oldu? Şimdi her savaşın ardından neler olduğuna bakalım.',
          h: '<div class="an-tip">Soru kalıbı: “Bu gelişme <b>hangi savaştan sonra</b> oldu?” → Önce tarihi şeritte yerine koy, sonra şıkları ele.</div>' }
      ] },

    { t: 'Birinci İnönü’den sonra',
      base: '<svg class="an-svg" viewBox="0 0 340 184" role="img" aria-label="Birinci İnönü sonrası gelişmeler zaman şeridi">' +
      '<path class="st dr m0" d="M118 12 L118 176"/>' +
      '<circle cx="118" cy="22" r="6" class="box rv m1"/>' +
      '<text x="106" y="27" font-size="13" text-anchor="end" font-weight="700" class="mut rv m1">20 Ocak 1921</text>' +
      '<text x="132" y="21" font-size="13" class="rv m1">Teşkilat-ı Esasiye</text>' +
      '<text x="132" y="36" font-size="11" class="mut rv m1">ilk anayasa</text>' +
      '<circle cx="118" cy="56" r="6" class="box rv m2"/>' +
      '<text x="106" y="61" font-size="13" text-anchor="end" font-weight="700" class="mut rv m2">21 Şubat 1921</text>' +
      '<text x="132" y="61" font-size="13" class="rv m2">Londra Konferansı başladı</text>' +
      '<circle cx="118" cy="90" r="6" class="box rv m3"/>' +
      '<text x="106" y="95" font-size="13" text-anchor="end" font-weight="700" class="mut rv m3">1 Mart 1921</text>' +
      '<text x="132" y="95" font-size="13" class="rv m3">Afganistan ile Dostluk Antlaşması</text>' +
      '<circle cx="118" cy="124" r="6" class="box rv m4"/>' +
      '<text x="106" y="129" font-size="13" text-anchor="end" font-weight="700" class="mut rv m4">12 Mart 1921</text>' +
      '<text x="132" y="129" font-size="13" class="rv m4">İstiklal Marşı kabul edildi</text>' +
      '<circle cx="118" cy="158" r="6" class="boxa rv m5"/>' +
      '<text x="106" y="163" font-size="13" text-anchor="end" font-weight="700" class="acc rv m5">16 Mart 1921</text>' +
      '<text x="132" y="157" font-size="13" class="rv m5">Moskova Antlaşması</text>' +
      '<text x="132" y="172" font-size="11" class="mut rv m5">Batum verildi</text>' +
      '</svg>',
      steps: [
        { s: 'Birinci İnönü’den sonra halkın meclise ve düzenli orduya güveni arttı. Çerkez Ethem isyanı da bastırıldı.', on: '.m0',
          h: '<div class="an-tip">Birinci İnönü’nün ardından gelenler için kısa yol: <b>MİLAT</b> → <b>M</b>oskova · <b>İ</b>stiklal Marşı · <b>L</b>ondra · <b>A</b>fganistan · <b>T</b>eşkilat-ı Esasiye</div>' },
        { s: 'Ocak 1921’de ilk anayasamız Teşkilat-ı Esasiye kabul edildi. “Egemenlik kayıtsız şartsız milletindir.” dedi.', v: 'Ocak bin dokuz yüz yirmi birde ilk anayasamız Teşkilatı Esasiye kabul edildi. Egemenlik kayıtsız şartsız milletindir, dedi.', on: '.m1' },
        { s: 'Londra Konferansı’nda İtilaf Devletleri hem İstanbul’u hem TBMM’yi çağırdı. Böylece TBMM’yi hukuken tanımış oldular.', v: 'Londra Konferansı’nda İtilaf Devletleri hem İstanbul’u hem Büyük Millet Meclisini çağırdı. Böylece meclisi hukuken tanımış oldular.', on: '.m2' },
        { s: 'Afganistan, TBMM’yi tanıyan ilk Müslüman devlet oldu. 12 Mart’ta da Mehmet Akif’in şiiri İstiklal Marşı olarak kabul edildi.', v: 'Afganistan, Büyük Millet Meclisini tanıyan ilk Müslüman devlet oldu. On iki Mart’ta da Mehmet Akif’in şiiri İstiklal Marşı olarak kabul edildi.', on: '.m3,.m4' },
        { s: 'Moskova Antlaşması’yla Sovyet Rusya Sevr’i reddetti. Ama dikkat: Batum Gürcistan’a bırakıldı.', on: '.m5',
          h: '<div class="an-trap"><b>Misak-ı Millî’den tavizler:</b> 1. Batum (Moskova, 1921) · 2. Hatay (Ankara Antlaşması, 1921) · 3. Musul (1926)</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>16 Mart 1921’de Sovyet Rusya ile imzalanan Moskova Antlaşması’nın bazı maddeleri:</p><p>• Taraflardan birine zorla kabul ettirilmek istenen bir antlaşmayı diğer taraf tanımayacaktır.<br>• Kars, Ardahan ve Artvin Türkiye’de kalacak, Batum Gürcistan’a bırakılacaktır.</p><p>Bu maddelere göre aşağıdakilerden hangisi <b>söylenemez</b>?</p>',
        c: ['Sovyet Rusya, Sevr Antlaşması’nı tanımamıştır.', 'Doğu sınırı Misak-ı Millî’ye tamamen uygun çizilmiştir.', 'Sovyet Rusya, TBMM Hükûmetini muhatap almıştır.', 'Kars, Ardahan ve Artvin Türkiye’de kalmıştır.'], a: 'B',
        hint: 'Misak-ı Millî’de Kars, Ardahan ve Batum millî sınırlar içinde sayılmıştı. Batum’a ne oldu?',
        hintV: 'Misakı Millî’de Kars, Ardahan ve Batum millî sınırlar içinde sayılmıştı. Batum’a ne oldu?',
        why: 'Batum Gürcistan’a bırakıldığı için doğu sınırı Misak-ı Millî’ye tam uygun değildir; bu, ilk tavizdir. Zorla kabul ettirilmek istenen antlaşma Sevr’dir; Sovyet Rusya onu tanımadı.',
        whyV: 'Batum Gürcistan’a bırakıldığı için doğu sınırı Misakı Millî’ye tam uygun değildir; bu, ilk tavizdir. Zorla kabul ettirilmek istenen antlaşma Sevr’dir; Sovyet Rusya onu tanımadı.' },
      steps: [{ s: 'Antlaşma maddeleriyle bir soru. Kökteki “söylenemez” sözcüğünü unutma.', v: 'Antlaşma maddeleriyle bir soru. Kökteki söylenemez sözcüğünü unutma.' }] },

    { t: 'Zafer de yenilgi de yankı yapar',
      base: '<svg class="an-svg" viewBox="0 0 340 214" role="img" aria-label="II. İnönü ve Kütahya-Eskişehir savaşlarının sonuçları, neden sonuç şeması">' +
      '<rect x="6" y="8" width="128" height="50" rx="9" class="boxa rv z1"/>' +
      '<text x="70" y="30" font-size="13" text-anchor="middle" font-weight="700" class="rv z1">II. İnönü</text>' +
      '<text x="70" y="47" font-size="11" text-anchor="middle" class="mut rv z1">zafer · Mart 1921</text>' +
      '<path class="st dr z2" d="M134 33 L152 19"/><path class="st dr z2" d="M134 33 L152 49"/>' +
      '<rect x="152" y="6" width="182" height="26" rx="8" class="box rv z2"/>' +
      '<text x="243" y="24" font-size="12" text-anchor="middle" class="rv z2">İtalya çekilmeye başladı</text>' +
      '<rect x="152" y="36" width="182" height="26" rx="8" class="box rv z2"/>' +
      '<text x="243" y="54" font-size="12" text-anchor="middle" class="rv z2">Fransa görüşmeye yanaştı</text>' +
      '<rect x="6" y="88" width="128" height="50" rx="9" class="box rv z3"/>' +
      '<text x="70" y="110" font-size="12.5" text-anchor="middle" font-weight="700" class="rv z3">Kütahya-Eskişehir</text>' +
      '<text x="70" y="127" font-size="11" text-anchor="middle" class="mut rv z3">yenilgi · Temmuz 1921</text>' +
      '<path class="st2 dr z4" d="M134 113 L152 99"/><path class="st2 dr z4" d="M134 113 L152 129"/>' +
      '<rect x="152" y="86" width="182" height="26" rx="8" class="box rv z4"/>' +
      '<text x="243" y="104" font-size="12" text-anchor="middle" class="rv z4">İtalya çekilmeyi durdurdu</text>' +
      '<rect x="152" y="116" width="182" height="26" rx="8" class="box rv z4"/>' +
      '<text x="243" y="134" font-size="11.5" text-anchor="middle" class="rv z4">Fransa görüşmelere ara verdi</text>' +
      '<path class="st dr z5" d="M170 146 L170 162"/>' +
      '<rect x="30" y="164" width="280" height="44" rx="10" class="boxa rv z5"/>' +
      '<text x="170" y="183" font-size="12.5" text-anchor="middle" font-weight="700" class="rv z5">Cephedeki sonuç →</text>' +
      '<text x="170" y="200" font-size="12" text-anchor="middle" class="rv z5">işgalcilerin politikasını belirledi</text>' +
      '</svg>',
      steps: [
        { s: 'Mart 1921’de İkinci İnönü’de yine kazandık. Mustafa Kemal, İsmet Paşa’ya şu ünlü telgrafı çekti.', on: '.z1',
          h: '<div class="an-big" style="font-size:17px">“Siz orada yalnız düşmanı değil, milletin makûs talihini de yendiniz!”</div>' },
        { s: 'Zaferin yankısı hemen geldi: İtalyanlar Anadolu’dan çekilmeye başladı, Fransa da TBMM ile görüşmeye yanaştı.', v: 'Zaferin yankısı hemen geldi: İtalyanlar Anadolu’dan çekilmeye başladı, Fransa da Büyük Millet Meclisiyle görüşmeye yanaştı.', on: '.z2' },
        { s: 'Temmuz 1921’de Kütahya-Eskişehir’de ise yenildik. Batı Cephesi’nin büyük savaşları içinde tek yenilgimiz budur.', v: 'Temmuz bin dokuz yüz yirmi birde Kütahya Eskişehir’de ise yenildik. Batı Cephesi’nin büyük savaşları içinde tek yenilgimiz budur.', on: '.z3' },
        { s: 'Bu kez rüzgâr tersine döndü: İtalya çekilmeyi durdurdu, Fransa görüşmelere ara verdi.', on: '.z4' },
        { s: 'Çıkarım şu: cephedeki zafer ya da yenilgi, işgalci devletlerin politikasını belirliyordu. LGS bu yorumu sordu.', v: 'Çıkarım şu: cephedeki zafer ya da yenilgi, işgalci devletlerin politikasını belirliyordu. Sınavda bu yorum soruldu.', on: '.z5' }
      ] },

    { t: 'Yenilgiden sonra: Sakarya’ya hazırlık',
      base: '<svg class="an-svg" viewBox="0 0 340 198" role="img" aria-label="Kütahya-Eskişehir yenilgisinden Sakarya’ya uzanan hazırlık akışı">' +
      '<rect x="6" y="4" width="200" height="30" rx="8" class="box rv h1"/>' +
      '<text x="106" y="24" font-size="12" text-anchor="middle" font-weight="700" class="rv h1">Sakarya’nın doğusuna çekiliş</text>' +
      '<text x="214" y="24" font-size="11" class="mut rv h1">kayıp vermemek için</text>' +
      '<path class="st dr h2" d="M106 34 L106 44"/>' +
      '<rect x="6" y="44" width="200" height="30" rx="8" class="box rv h2"/>' +
      '<text x="106" y="64" font-size="12" text-anchor="middle" font-weight="700" class="rv h2">Maarif Kongresi · Temmuz</text>' +
      '<text x="214" y="64" font-size="11" class="mut rv h2">savaşta bile eğitim</text>' +
      '<path class="st dr h3" d="M106 74 L106 84"/>' +
      '<rect x="6" y="84" width="200" height="30" rx="8" class="box rv h3"/>' +
      '<text x="106" y="104" font-size="12" text-anchor="middle" font-weight="700" class="rv h3">Başkomutanlık Kanunu · 5 Ağu</text>' +
      '<text x="214" y="104" font-size="11" class="mut rv h3">ordu yetkisi 3 ay</text>' +
      '<path class="st dr h4" d="M106 114 L106 124"/>' +
      '<rect x="6" y="124" width="200" height="30" rx="8" class="box rv h4"/>' +
      '<text x="106" y="144" font-size="12" text-anchor="middle" font-weight="700" class="rv h4">Tekâlif-i Millîye · 7–8 Ağu</text>' +
      '<text x="214" y="144" font-size="11" class="mut rv h4">ihtiyaç halktan</text>' +
      '<path class="st dr h5" d="M106 154 L106 164"/>' +
      '<rect x="6" y="164" width="200" height="30" rx="8" class="boxa rv h5"/>' +
      '<text x="106" y="184" font-size="12" text-anchor="middle" font-weight="700" class="rv h5">Sakarya Meydan Muharebesi</text>' +
      '<text x="214" y="184" font-size="11" class="mut rv h5">23 Ağustos 1921</text>' +
      '</svg>',
      steps: [
        { s: 'Kütahya-Eskişehir’de ordu daha fazla kayıp vermesin diye Mustafa Kemal geri çekilme emri verdi. Ordu Sakarya’nın doğusuna çekildi.', v: 'Kütahya Eskişehir’de ordu daha fazla kayıp vermesin diye Mustafa Kemal geri çekilme emri verdi. Ordu Sakarya’nın doğusuna çekildi.', on: '.h1' },
        { s: 'Ve tam o en zor günlerde Ankara’da Maarif Kongresi toplandı. Bu, savaşta bile eğitime ne kadar önem verildiğini gösterir.', on: '.h2' },
        { s: 'Meclis hızlı karar alınabilsin diye Başkomutanlık Kanunu’yla ordu yetkisini üç aylığına Mustafa Kemal’e verdi.', on: '.h3' },
        { s: 'Mustafa Kemal de bu yetkiyle Tekâlif-i Millîye emirlerini yayımladı. Halkın elindeki silah, cephane, giyecek, yiyecek orduya verildi.', v: 'Mustafa Kemal de bu yetkiyle Tekâlifi Millîye emirlerini yayımladı. Halkın elindeki silah, cephane, giyecek, yiyecek orduya verildi.', on: '.h4,.h5' },
        { s: 'Bu, topyekûn seferberlik demektir: bütün millet savaşın içindeydi.',
          h: '<div class="an-rule"><b>Görünür cephe:</b> ordunun düşmanla savaştığı cephe · <span class="ic"><b>İç cephe:</b> evinde, tarlasında bütün milletin oluşturduğu cephe</span></div>' },
        { s: 'Mustafa Kemal’e göre asıl olan iç cepheydi. Bu yüzden TBMM’ye karşı çıkan ayaklanmalar, iç cepheyi çökertebilecek büyük bir tehlikeydi.', v: 'Mustafa Kemal’e göre asıl olan iç cepheydi. Bu yüzden Büyük Millet Meclisine karşı çıkan ayaklanmalar, iç cepheyi çökertebilecek büyük bir tehlikeydi.', mk: '.ic' }
      ] },

    { t: 'Zor günlerin sırası',
      steps: [{ s: 'Şimdi bu yedi gelişmeyi yaşandıkları sıraya koy. Yenilgiden sonra alınan kararlara özellikle dikkat et.' }],
      ia: { tip: 'sirala', q: '<p>Gelişmeleri <b>eskiden yeniye</b> sırala.</p>', ust: 'en eski', alt: 'en yeni',
        ogeler: ['I. İnönü Savaşı', 'İstiklal Marşı kabul edildi', 'Kütahya-Eskişehir Savaşları', 'Başkomutanlık Kanunu', 'Tekâlif-i Millîye emirleri', 'Sakarya Meydan Muharebesi', 'Büyük Taarruz'],
        hint: 'İstiklal Marşı iki İnönü arasında kabul edildi. Önce yetki verilir, sonra o yetkiyle emirler çıkar.',
        why: 'Ocak 1921 Birinci İnönü, 12 Mart İstiklal Marşı, Temmuz Kütahya-Eskişehir, 5 Ağustos Başkomutanlık Kanunu, 7 ve 8 Ağustos Tekâlif-i Millîye, Ağustos sonu Sakarya, 1922’de Büyük Taarruz.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Kütahya-Eskişehir Savaşları’ndan sonra yayımlanan emirlerle her aile orduya bir kat çamaşır ve bir çift çarık vermiş, halkın elindeki silah ve cephane toplanmış, taşıtların bir kısmı ordunun hizmetine verilmiştir.</p><p>Bu uygulamayla ilgili aşağıdakilerden hangisi <b>söylenemez</b>?</p>',
        c: ['Ordunun ihtiyaçları halkın desteğiyle karşılanmaya çalışılmıştır.', 'Mustafa Kemal, Başkomutan olarak meclisten aldığı yetkiyi kullanmıştır.', 'Millî Mücadele’de topyekûn bir seferberlik yaşanmıştır.', 'Bu emirler Büyük Taarruz kazanıldıktan sonra yayımlanmıştır.'], a: 'D',
        hint: 'Metindeki zaman ifadesine bak: emirler hangi savaştan sonra, hangi savaştan önce?',
        why: 'Tekâlif-i Millîye, Kütahya-Eskişehir’den sonra ve Sakarya’dan önce (Ağustos 1921) yayımlandı; Büyük Taarruz 1922’dedir. Diğer üç yorum metinle uyumludur.',
        whyV: 'Tekâlifi Millîye, Kütahya Eskişehir’den sonra ve Sakarya’dan önce, Ağustos bin dokuz yüz yirmi birde yayımlandı; Büyük Taarruz bin dokuz yüz yirmi ikidedir. Diğer üç yorum metinle uyumludur.' },
      steps: [{ s: 'Hadi bakalım. Soru kökü “söylenemez” diyor, unutma.', v: 'Hadi bakalım. Soru kökü söylenemez diyor, unutma.' }] },

    { t: 'Sakarya: hat değil, yüzey',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="Hat savunması ile yüzey savunması karşılaştırması ve Sakarya zaman çizgisi">' +
      '<rect x="6" y="6" width="158" height="96" rx="10" class="box rv s1"/>' +
      '<text x="85" y="26" font-size="12.5" text-anchor="middle" font-weight="700" class="rv s1">Hat savunması</text>' +
      '<path class="st dr s1" d="M24 58 L146 58"/>' +
      '<path class="st2 dr s1" stroke-dasharray="4 3" d="M85 84 L85 36"/>' +
      '<text x="85" y="96" font-size="11" text-anchor="middle" class="mut rv s1">hat yarılırsa çöker</text>' +
      '<rect x="176" y="6" width="158" height="96" rx="10" class="boxa rv s2"/>' +
      '<text x="255" y="26" font-size="12.5" text-anchor="middle" font-weight="700" class="rv s2">Yüzey savunması</text>' +
      '<circle cx="200" cy="46" r="4" class="st rv s2"/><circle cx="232" cy="60" r="4" class="st rv s2"/><circle cx="264" cy="44" r="4" class="st rv s2"/>' +
      '<circle cx="296" cy="58" r="4" class="st rv s2"/><circle cx="214" cy="76" r="4" class="st rv s2"/><circle cx="250" cy="78" r="4" class="st rv s2"/>' +
      '<circle cx="286" cy="78" r="4" class="st rv s2"/><circle cx="314" cy="42" r="4" class="st rv s2"/>' +
      '<text x="255" y="96" font-size="11" text-anchor="middle" class="mut rv s2">her karışta direniş</text>' +
      '<path class="st dr s3" d="M20 140 L320 140"/>' +
      '<circle cx="30" cy="140" r="5" class="box rv s3"/>' +
      '<text x="22" y="130" font-size="11" class="rv s3">Yunan taarruzu</text>' +
      '<text x="22" y="158" font-size="11" class="mut rv s3">23 Ağustos</text>' +
      '<text x="150" y="158" font-size="11" text-anchor="middle" class="mut rv s3">22 gün</text>' +
      '<circle cx="261" cy="140" r="5" class="boxa rv s3"/>' +
      '<text x="256" y="130" font-size="11" text-anchor="end" class="rv s3">karşı taarruz</text>' +
      '<text x="261" y="158" font-size="11" text-anchor="middle" class="mut rv s3">10 Eyl</text>' +
      '<circle cx="304" cy="140" r="5" class="boxa rv s3"/>' +
      '<text x="304" y="130" font-size="11" text-anchor="middle" font-weight="700" class="acc rv s3">Zafer</text>' +
      '<text x="306" y="158" font-size="11" text-anchor="middle" class="mut rv s3">13 Eyl</text>' +
      '<text x="170" y="186" font-size="11.5" text-anchor="middle" class="acc rv s4">1683’ten beri süren geri çekiliş bitti</text>' +
      '</svg>',
      steps: [
        { s: 'Sakarya Meydan Muharebesi tam yirmi iki gün sürdü. Mustafa Kemal burada dünya savaş tarihine geçen bir emir verdi.',
          h: '<div class="an-big" style="font-size:18px">“Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.”</div>', v: 'Sakarya Meydan Muharebesi tam yirmi iki gün sürdü. Mustafa Kemal burada dünya savaş tarihine geçen bir emir verdi: Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.' },
        { s: 'Yani bir çizgiyi değil, bütün vatan toprağını savunuyoruz. Bir yer kaybedilse de en yakın noktada yeniden direnilecekti.', on: '.s1,.s2' },
        { s: 'Önce 23 Ağustos’ta Yunan ordusu saldırdı, biz savunduk. 10 Eylül’de karşı taarruza geçtik ve 13 Eylül’de kazandık.', on: '.s3' },
        { s: 'Sonuçlar çok önemli. Önce askerî sonuç: 1683 Viyana Kuşatması’ndan beri süren geri çekilme bitti, Türk ordusu taarruza geçti.', v: 'Sonuçlar çok önemli. Önce askerî sonuç: bin altı yüz seksen üç Viyana Kuşatması’ndan beri süren geri çekilme bitti, Türk ordusu taarruza geçti.', on: '.s4',
          h: '<div class="an-ex"><span class="an-l">Geri çekiliş bitti, savunmadan taarruza geçildi</span><span class="an-l r2">Mustafa Kemal’e <b>Gazi</b> unvanı ve <b>mareşal</b> rütbesi</span><span class="an-l r3">İtalyanlar Anadolu’yu tamamen terk etti</span><span class="an-l r4"><b>Kars Antlaşması</b> (doğu sınırı) · <b>Ankara Antlaşması</b> (Güney Cephesi kapandı)</span></div>' },
        { s: 'Meclis, Mustafa Kemal’e Gazi unvanı ve mareşal rütbesi verdi. İtalyanlar da Anadolu’dan tamamen çekildi.', mk: '.r2,.r3' },
        { s: 'Diplomasi de hareketlendi: Kars Antlaşması’yla doğu sınırı kesinleşti, Ankara Antlaşması’yla Güney Cephesi kapandı.', mk: '.r4' },
        { s: 'Ankara Antlaşması’yla Fransa, TBMM’yi tanıyan ilk İtilaf devleti oldu. Ama Hatay, Fransa mandasındaki Suriye’ye bırakıldı.', v: 'Ankara Antlaşması’yla Fransa, Büyük Millet Meclisini tanıyan ilk İtilaf devleti oldu. Ama Hatay, Fransa mandasındaki Suriye’ye bırakıldı.',
          h: '<div class="an-trap">Ankara Antlaşması (20 Ekim 1921): Fransa = TBMM’yi tanıyan <b>ilk İtilaf devleti</b> · Hatay dışarıda kaldı → Misak-ı Millî’den 2. taviz</div>' }
      ] },

    { t: 'Hangi savaştan sonra?',
      steps: [{ s: 'LGS’nin sevdiği soru: bu gelişme hangi savaştan sonra geldi? Her gelişmeyi doğru kutuya yerleştir.', v: 'Sınavın sevdiği soru: bu gelişme hangi savaştan sonra geldi? Her gelişmeyi doğru kutuya yerleştir.' }],
      ia: { tip: 'grup', q: '<p>Her gelişmeyi, <b>hangi savaştan sonra</b> geldiyse o kutuya yerleştir.</p>', gruplar: ['I. İnönü’den sonra', 'Kütahya-Eskişehir’den sonra', 'Sakarya’dan sonra'],
        ogeler: [{ m: 'Londra Konferansı', g: 0 }, { m: 'Kars Antlaşması', g: 2 }, { m: 'Başkomutanlık Kanunu', g: 1 }, { m: 'Moskova Antlaşması', g: 0 },
          { m: 'İtalya tamamen çekildi', g: 2 }, { m: 'Tekâlif-i Millîye', g: 1 }, { m: 'Afganistan antlaşması', g: 0 }, { m: 'Ankara Antlaşması', g: 2 }],
        hint: 'İtalya çekilmeye II. İnönü’den sonra başladı, ama tamamen ne zaman gitti? Moskova baharda, Kars ve Ankara antlaşmaları ise sonbaharda imzalandı.',
        why: 'Londra, Afganistan ve Moskova Birinci İnönü’nün ardından geldi. Yenilgiden sonra Başkomutanlık Kanunu ve Tekâlif-i Millîye çıktı. Sakarya’dan sonra Kars ve Ankara antlaşmaları imzalandı, İtalyanlar tamamen çekildi.',
        whyV: 'Londra, Afganistan ve Moskova Birinci İnönü’nün ardından geldi. Yenilgiden sonra Başkomutanlık Kanunu ve Tekâlifi Millîye çıktı. Sakarya’dan sonra Kars ve Ankara antlaşmaları imzalandı, İtalyanlar tamamen çekildi.' } },

    { t: 'Büyük Taarruz',
      base: '<svg class="an-svg" viewBox="0 0 340 200" role="img" aria-label="Büyük Taarruz temsilî harita: Kocatepe, Dumlupınar, İzmir">' +
      '<path class="ln" stroke-width="1.6" d="M10 30 L38 66 L22 84 L36 98 L26 120 L52 134 L30 140 L14 150 L32 172 L40 198"/>' +
      '<path class="ln" stroke-width="1.6" d="M40 20 L104 19 L140 24 L162 18 L196 14"/>' +
      '<text x="8" y="190" font-size="11" class="mut" font-style="italic">Ege</text>' +
      '<text x="96" y="12" font-size="11" class="mut" font-style="italic">Marmara</text>' +
      '<text x="336" y="196" font-size="11" text-anchor="end" class="mut">temsilî harita</text>' +
      '<circle cx="264" cy="123" r="5" class="boxa rv t1"/>' +
      '<text x="272" y="138" font-size="12" font-weight="700" class="rv t1">Kocatepe</text>' +
      '<text x="272" y="152" font-size="11" class="mut rv t1">26 Ağustos</text>' +
      '<path class="st dr t2" d="M260 121 L237 111"/>' +
      '<circle cx="232" cy="109" r="5" class="boxa rv t2"/>' +
      '<text x="232" y="98" font-size="12" text-anchor="middle" font-weight="700" class="rv t2">Dumlupınar</text>' +
      '<text x="232" y="84" font-size="11" text-anchor="middle" class="mut rv t2">30 Ağustos</text>' +
      '<path class="st dr t3" d="M226 112 Q150 156 60 138"/>' +
      '<text x="140" y="168" font-size="11.5" text-anchor="middle" class="acc rv t3">“İlk hedefiniz Akdeniz’dir!”</text>' +
      '<circle cx="51" cy="135" r="5" class="boxa rv t4"/>' +
      '<text x="60" y="124" font-size="12" font-weight="700" class="rv t4">İzmir · 9 Eylül</text>' +
      '<circle cx="162" cy="18" r="4" class="box rv t5"/>' +
      '<text x="168" y="36" font-size="12" font-weight="700" class="rv t5">Mudanya</text>' +
      '<text x="168" y="50" font-size="11" class="mut rv t5">ateşkes · 11 Ekim</text>' +
      '</svg>',
      steps: [
        { s: 'Sakarya’dan sonra ordu bir yıl boyunca hazırlandı. 26 Ağustos 1922’de Büyük Taarruz başladı.', v: 'Sakarya’dan sonra ordu bir yıl boyunca hazırlandı. Yirmi altı Ağustos bin dokuz yüz yirmi ikide Büyük Taarruz başladı.', on: '.t1' },
        { s: '30 Ağustos’ta Başkomutanlık Meydan Muharebesi’nde Yunan ordusu Dumlupınar’da büyük ölçüde yok edildi.', v: 'Otuz Ağustos’ta Başkomutanlık Meydan Muharebesi’nde Yunan ordusu Dumlupınar’da büyük ölçüde yok edildi.', on: '.t2' },
        { s: '1 Eylül’de Mustafa Kemal o ünlü emri verdi.', v: 'Bir Eylül’de Mustafa Kemal o ünlü emri verdi.', on: '.t3', h: '<div class="an-big" style="font-size:20px">“Ordular! İlk hedefiniz Akdeniz’dir. İleri!”</div>' },
        { s: '9 Eylül’de İzmir kurtuldu, 18 Eylül’de Batı Anadolu tamamen temizlendi. Silahlı mücadele dönemi bitti.', v: 'Dokuz Eylül’de İzmir kurtuldu, on sekiz Eylül’de Batı Anadolu tamamen temizlendi. Silahlı mücadele dönemi bitti.', on: '.t4' },
        { s: 'Hatırla: İnönüler ve Sakarya savunma savaşlarıydı. Büyük Taarruz ise düşmanı yurttan atan taarruzdur. Sıra artık Mudanya’daki masada.', on: '.t5',
          h: '<div class="an-rule">I. İnönü · II. İnönü · Sakarya → <b>savunma</b> · Büyük Taarruz → <b>taarruz</b> → silahlı mücadele bitti</div>' }
      ] },

    { t: 'Mudanya Ateşkesi (11 Ekim 1922)',
      steps: [
        { s: 'Şimdi silahlar sustu, diplomasi konuşuyor. Mudanya’da TBMM adına İsmet Paşa vardı.', v: 'Şimdi silahlar sustu, diplomasi konuşuyor. Mudanya’da meclis adına İsmet Paşa vardı.',
          h: '<div class="an-tip">Mudanya bir <b>ateşkestir</b>: silahlı mücadele bitti, barış görüşmelerinin (Lozan) yolu açıldı.</div>' },
        { s: 'Mudanya’nın en büyük kazancı şu: Doğu Trakya, İstanbul ve Boğazlar tek kurşun atılmadan kurtarıldı.',
          h: '<div class="an-rule">Doğu Trakya (Edirne, Kırklareli, Tekirdağ) + İstanbul + Boğazlar → <b>savaşmadan</b>, diplomasiyle</div>' },
        { s: 'Burada çok dikkat et, LGS’de bu konuda düşülen tuzak bu: saltanatın kaldırılması Mudanya’nın sonucu değildir.',
          h: '<div class="an-trap">Saltanat 1 Kasım 1922’de kaldırıldı. Nedeni: İtilaf Devletleri Lozan’a hem TBMM’yi hem İstanbul Hükûmetini çağırıp <b class="mz">ikilik</b> çıkarmak istedi.</div>' },
        { s: 'Saltanat, İtilaf Devletleri Lozan’a iki hükûmeti birden çağırınca kaldırıldı. Amaçları ikilik çıkarmaktı, ama oyun bozuldu.', mk: '.mz' }
      ] },

    { t: 'Mudanya’nın sonucu mu?',
      steps: [{ s: 'Bu listede Mudanya Ateşkesi’nin sonucu olmayanlar da var. Onları bul ve ele.' }],
      ia: { tip: 'eleme', q: '<p>Mudanya Ateşkesi’nin <b>sonucu olmayanları</b> ele.</p>',
        ogeler: ['Doğu Trakya savaşmadan alındı', 'Saltanat kaldırıldı', 'İstanbul kurtarıldı', 'Kapitülasyonlar kaldırıldı', 'Boğazlar kurtarıldı', 'Hatay anavatana katıldı', 'Diplomasi dönemi başladı'],
        ele: [1, 3, 5],
        hint: 'Mudanya bir ateşkestir: toprakları diplomasiyle kurtarır. Saltanatın kaldırılmasına Lozan daveti yol açtı.',
        why: 'Mudanya Doğu Trakya’yı, İstanbul’u ve Boğazları savaşmadan kurtardı, diplomasi dönemini başlattı. Saltanat Lozan daveti yüzünden, kapitülasyonlar Lozan’da kaldırıldı; Hatay 1939’da katıldı.' } },
    { t: 'Lozan Barış Antlaşması (24 Temmuz 1923)',
      base: '<table class="an-tbl"><tr><th>Konu</th><th>Karar</th></tr>' +
        '<tr class="rv l1"><td><b>Kapitülasyonlar</b></td><td>tamamen kaldırıldı → ekonomik ve hukuki bağımsızlık</td></tr>' +
        '<tr class="rv l2"><td><b>Azınlıklar</b></td><td>Türk vatandaşı sayıldı; yabancı okullar Türk yasalarına bağlı</td></tr>' +
        '<tr class="rv l3"><td><b>Nüfus mübadelesi</b></td><td>Anadolu Rumları ↔ Yunanistan Türkleri (İstanbul Rumları ve Batı Trakya Türkleri hariç)</td></tr>' +
        '<tr class="rv l4"><td><b>Boğazlar</b></td><td>başkanı Türk uluslararası komisyon; iki yaka askersiz → egemenliğe aykırı</td></tr>' +
        '<tr class="rv l5"><td><b>Sınırlar</b></td><td>Musul sonraya kaldı; Hatay 1921 Ankara Antlaşması’na göre dışarıda</td></tr>' +
        '<tr class="rv l6"><td><b>Borç ve tazminat</b></td><td>Osmanlı borçları paylaştırıldı; tazminat yerine Karaağaç</td></tr></table>',
      steps: [
        { s: 'Mustafa Kemal, İsmet Paşa’ya iki konuda asla taviz vermemesini söylemişti: Ermeni yurdu ve kapitülasyonlar.',
          h: '<div class="an-rule"><b>Kırmızı çizgiler:</b> Ermeni yurdu → toprak bütünlüğü · kapitülasyonlar → tam bağımsızlık</div>' },
        { s: 'Kapitülasyonlar tamamen kaldırıldı. Ekonomik ve hukuki bağımsızlık kazanıldı, Lozan’ın en büyük başarısı budur.', on: '.l1' },
        { s: 'Azınlıklar Türk vatandaşı sayıldı, yabancı okullar Türk yasalarına bağlandı. Böylece iç işlerimize karışılmasının önü kapandı.', on: '.l2' },
        { s: 'Anadolu’daki Rumlarla Yunanistan’daki Türkler karşılıklı değiştirildi. İstanbul Rumları ve Batı Trakya Türkleri bunun dışında kaldı.', on: '.l3' },
        { s: 'Boğazlar ise uluslararası bir komisyona bırakıldı. Bu, tam egemenliğimizi zedeledi ve ancak 1936’da Montrö ile çözüldü.', v: 'Boğazlar ise uluslararası bir komisyona bırakıldı. Bu, tam egemenliğimizi zedeledi ve ancak bin dokuz yüz otuz altıda Montrö ile çözüldü.', on: '.l4', mk: '.l4 td' },
        { s: 'Musul meselesi İngiltere ile çözülemedi, sonraya bırakıldı. Hatay da sınırın dışında kaldı ve 1939’da anavatana katıldı.', v: 'Musul meselesi İngiltere ile çözülemedi, sonraya bırakıldı. Hatay da sınırın dışında kaldı ve bin dokuz yüz otuz dokuzda anavatana katıldı.', on: '.l5' },
        { s: 'Osmanlı borçları, Osmanlı’dan ayrılan devletlerle paylaştırıldı. Yunanistan’dan savaş tazminatı alınmadı, karşılığında Karaağaç bize bırakıldı.', on: '.l6' }
      ] },

    { t: 'Lozan’ı tamamla',
      steps: [{ s: 'Lozan’ın iki kararını tamamla. Mübadelenin dışında kalanlara dikkat et.' }],
      ia: { tip: 'bosluk', q: '<p>Boşlukları uygun kartlarla doldur.</p>',
        metin: 'Nüfus mübadelesinin dışında kalanlar: [_] Rumları ve [_] Türkleri.<br>Musul sorunu [_] ile çözülemedi, sonraya kaldı.',
        secenek: ['İstanbul', 'Batı Trakya', 'İzmir', 'Girit', 'İngiltere', 'Fransa'], cevap: ['İstanbul', 'Batı Trakya', 'İngiltere'],
        hint: 'Mübadele dışında kalanlar, İstanbul ile Yunanistan sınırındaki bölgede yaşıyordu. Musul’un yönetimi o gün hangi devletin elindeydi?',
        why: 'İstanbul Rumları ile Batı Trakya Türkleri yerinde kaldı. Musul İngiltere ile çözülemedi ve sonradan, 1926’da ele alındı.' } },
    { t: 'Destanın izleri: İstiklal Yolu ve sanat',
      base: '<svg class="an-svg" viewBox="0 0 340 196" role="img" aria-label="İstiklal Yolu temsilî harita: İstanbul, İnebolu, Kastamonu, Ilgaz, Çankırı, Ankara">' +
      '<path class="ln" stroke-width="1.6" d="M45 84 L71 86 L120 84 L167 78 L217 45 L248 35 L288 30 L332 22"/>' +
      '<text x="150" y="66" font-size="11" class="mut" font-style="italic">Karadeniz</text>' +
      '<text x="8" y="192" font-size="11" class="mut">temsilî harita</text>' +
      '<circle cx="39" cy="97" r="5" class="boxa rv y0"/>' +
      '<text x="12" y="118" font-size="12" font-weight="700" class="rv y0">İstanbul</text>' +
      '<path class="st2 dr y1" stroke-dasharray="6 4" d="M40 92 C80 40 200 6 284 28"/>' +
      '<text x="96" y="22" font-size="11" class="mut rv y1">deniz yolu</text>' +
      '<circle cx="288" cy="30" r="5" class="boxa rv y1"/>' +
      '<text x="282" y="50" font-size="12" text-anchor="end" font-weight="700" class="rv y1">İnebolu</text>' +
      '<path class="st dr y2" d="M288 35 L289 72 L281 104 L280 126 L242 170"/>' +
      '<circle cx="289" cy="72" r="4" class="box rv y2"/><text x="282" y="76" font-size="12" text-anchor="end" class="rv y2">Kastamonu</text>' +
      '<circle cx="281" cy="104" r="4" class="box rv y2"/><text x="274" y="108" font-size="12" text-anchor="end" class="rv y2">Ilgaz</text>' +
      '<circle cx="280" cy="126" r="4" class="box rv y2"/><text x="273" y="130" font-size="12" text-anchor="end" class="rv y2">Çankırı</text>' +
      '<circle cx="240" cy="173" r="6" class="boxa rv y2"/><text x="232" y="178" font-size="12" text-anchor="end" font-weight="700" class="rv y2">Ankara</text>' +
      '<text x="296" y="98" font-size="11" class="mut rv y2">kağnı</text>' +
      '</svg>',
      steps: [
        { s: 'Cephede savaşanlar kadar cephaneyi taşıyanlar da kahramandı. İstanbul’dan kaçırılan silahlar önce deniz yoluyla İnebolu’ya geldi.', on: '.y0,.y1' },
        { s: 'Oradan kağnılarla Kastamonu, Ilgaz ve Çankırı üzerinden Ankara’ya taşındı. Şerife Bacı ve Halime Çavuş bu yolun simgeleridir.', on: '.y2' },
        { s: 'Millî Mücadele edebiyata ve resme de yansıdı. Halide Edip’in Ateşten Gömlek’i, Yakup Kadri’nin Yaban’ı bunlardan sadece ikisi.',
          h: '<div class="an-grid"><div><b>Halide Edip</b>Ateşten Gömlek</div><div class="yb"><b>Yakup Kadri</b>Yaban</div><div><b>Tarık Buğra</b>Küçük Ağa</div></div>' },
        { s: 'Yaban, düşmanın yakıp yıktığı köylerdeki yoksulluğu ve korkuyu anlatır. Yani savaşın ekonomik, sosyal ve psikolojik izlerini gösterir.', mk: '.yb' }
      ] },

    { t: 'Kim, ne yaptı?',
      steps: [{ s: 'Destanın kahramanlarını tanıyalım. Her kişiyi adının geçtiği olay ya da eserle eşleştir.' }],
      ia: { tip: 'eslestir', q: '<p>Her kişiyi <b>olay ya da eseriyle</b> eşleştir.</p>', solBaslik: 'Kişi', sagBaslik: 'Olay / eser',
        sol: ['Kâzım Karabekir', 'Sütçü İmam', 'İsmet Paşa', 'Mehmet Akif', 'Halide Edip', 'Şerife Bacı'],
        sag: ['Gümrü Antlaşması', 'Maraş direnişi', 'Mudanya ve Lozan', 'İstiklal Marşı', 'Ateşten Gömlek', 'İstiklal Yolu'],
        hint: 'Doğu Cephesi’nin komutanı, Maraş’ın sembolü, masadaki diplomat, şiirin şairi, romanın yazarı ve cephane taşıyan kahraman kadın.',
        why: 'Kâzım Karabekir Doğu’da zafer kazanıp Gümrü’ye ulaştı; Sütçü İmam Maraş’ın, Şerife Bacı İstiklal Yolu’nun simgesidir. İsmet Paşa Mudanya ve Lozan’da, Mehmet Akif İstiklal Marşı’nda, Halide Edip Ateşten Gömlek’te.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Lozan Barış Antlaşması’nın aşağıdaki kararlarından hangisi, Türkiye’nin <b>tam bağımsızlık</b> anlayışıyla en az bağdaşır?</p>',
        c: ['Kapitülasyonların tamamen kaldırılması', 'Azınlıkların Türk vatandaşı sayılması', 'Boğazların uluslararası bir komisyona bırakılması', 'Yabancı okulların Türk yasalarına bağlı olması'], a: 'C',
        hint: 'Hangi kararda Türkiye kendi toprağındaki bir yerin yönetimini başkalarıyla paylaşmak zorunda kaldı?',
        why: 'Boğazların uluslararası komisyona bırakılması ve iki yakasının askerden arındırılması Türk egemenliğini sınırladı; bu sorun ancak 1936 Montrö Boğazlar Sözleşmesi ile çözüldü.',
        whyV: 'Boğazların uluslararası komisyona bırakılması ve iki yakasının askerden arındırılması Türk egemenliğini sınırladı; bu sorun ancak bin dokuz yüz otuz altı Montrö Boğazlar Sözleşmesi ile çözüldü.' },
      steps: [{ s: 'Son soru! Hangi karar egemenliğimizi kısıtladı, onu bul.' }] }
  ]
};
