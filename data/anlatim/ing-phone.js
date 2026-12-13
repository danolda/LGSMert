/* Adım Adım Anlatım · İngilizce · 4. Ünite On the Phone (biçim: tools/ANLATIM.md)
   Altyazıdaki [[...]] İngilizce bölümdür → <i lang="en">…</i>; tools/anlatim_ses.py İngilizce sesle okur. */
(function () {
  var L = {
  title: 'On the Phone: Telefon Görüşmesi',
  desc: 'Görüşmenin akışı, arayan ve açanın kalıpları, müsait / müsait değil ayrımı, mesaj bırakma, phrasal verb’ler, telefon sorunları, mesaj notu, rica kalıpları ve müşteri hizmetleri.',
  ozet: [
    'Akış: önce <b>açan</b> konuşur (Hello, Star Travel. How can I help you?) → arayan kendini tanıtır (<b>This is</b> Mert, “I am” değil) ve kimi istediğini söyler → kontrol → bağlama ya da mesaj → kapanış.',
    '<b>Speaking.</b> = Benim, buyurun (aranan kişi telefondaki kişidir).',
    'Müsait: Hold on. · I’ll put you through. · I’ll get him for you. Müsait değil: I’m afraid he’s out / in a meeting. · Can I take a message? · Would you like to leave a message?',
    '<b>hang up</b> = kapatmak · <b>hang on / hold on</b> = beklemek · pick up · call back · put through · get through · speak up · break up · cut off · run out of battery.',
    'The line is busy / engaged = hat meşgul; I’m busy = işim var. Ekran: missed call · voicemail · text · no signal · battery is low · on silent.',
    'Mesaj teklifine cevap: Could you ask him to call me back? ya da No, thanks. I’ll call again later. Kapanış: Thanks for calling. · Talk to you soon. · Take care!',
    'While You Were Out: <b>Please call back</b> → mesajın sahibi arar; <b>Will call again</b> → arayan yine arar.',
    'Would you mind + V-ing? → “No, not at all.” = sorun değil (kabul). Numara: 0 = oh, 44 = double four.',
    'Arama amacı çoğu zaman ilk cümlelerdedir (şikâyet, randevu, bilgi, rezervasyon).'
  ],
  scenes: [
    { t: 'Bir telefon görüşmesinin akışı',
      base: '<svg class="an-svg" viewBox="0 0 340 232" role="img" aria-label="Telefon görüşmesinin dört aşaması">' +
        '<rect x="6" y="4" width="328" height="46" rx="10" class="boxa rv a1"/><text x="16" y="22" font-size="12" class="mut rv a1">1. Açan (receiver)</text><text x="16" y="41" font-size="13" font-weight="700" class="rv a1">Hello, Star Travel. How can I help you?</text>' +
        '<rect x="6" y="60" width="328" height="46" rx="10" class="box rv a2"/><text x="16" y="78" font-size="12" class="mut rv a2">2. Arayan (caller)</text><text x="16" y="97" font-size="13" font-weight="700" class="rv a2">Hi, this is Mert. Can I speak to Mr. Kaya?</text>' +
        '<rect x="6" y="116" width="328" height="46" rx="10" class="box rv a3"/><text x="16" y="134" font-size="12" class="mut rv a3">3. Kontrol</text><text x="16" y="153" font-size="13" font-weight="700" class="rv a3">Who’s calling, please? Hold on.</text>' +
        '<rect x="6" y="172" width="328" height="56" rx="10" class="box rv a4"/><text x="16" y="190" font-size="12" class="mut rv a4">4. Bağlama ya da mesaj → kapanış</text><text x="16" y="208" font-size="12.5" font-weight="700" class="rv a4">I’ll put you through. / Can I take a message?</text><text x="16" y="223" font-size="12" class="rv a4">Thanks for calling. Bye!</text></svg>',
      steps: [
        { s: 'Dördüncü ünite [[On the Phone]], yani telefonda. Önce bir görüşmenin akışını ezberleyelim; sıralama sorularının yarısı buradan çözülür.' },
        { s: 'Telefonu ilk açan konuşur: [[Hello, Star Travel. How can I help you?]]', on: '.a1' },
        { s: 'Sonra arayan kendini tanıtır ve kimi istediğini söyler: [[Hi, this is Mert. Can I speak to Mr. Kaya?]]', on: '.a2' },
        { s: 'Açan kişi kontrol eder: [[Who’s calling, please? Hold on.]]', on: '.a3' },
        { s: 'Sonra ya bağlar ya da mesaj alır. En sonda da vedalaşılır: [[Thanks for calling. Bye!]]', on: '.a4' }
      ] },

    { t: 'Kendini tanıtmak: This is…',
      steps: [
        { s: 'Telefonda kendini tanıtırken [[I am Ada]] denmez. [[This is Ada]] ya da [[It’s Ada here]] denir.',
          h: '<div class="an-ex"><span class="an-l"><span class="an-bad-t">Hello, I am Ada.</span> ✗</span><span class="an-l"><span class="an-ok-t">Hello, this is Ada. / It’s Ada here.</span> ✓</span></div>' },
        { s: 'Birini istemek için: [[Can I speak to Burak, please?]] ya da [[Is Burak there?]]',
          h: '<div class="an-rule"><b>Can / Could / May I speak to</b> …? · <b>Is</b> Burak <b>there / in</b>? · <b>I’d like to talk to</b> …</div>' },
        { s: 'Şimdi bir tuzak. Arayan [[Can I speak to Ms. Polat?]] dedi. Açan kişi [[Speaking.]] diyor.',
          h: '<div class="an-trap"><b>Speaking.</b> = “Benim, buyurun.” Aranan kişi zaten telefonda! (“Yüksek sesle konuş” değil.)</div>' },
        { s: 'Bu, “benim, buyurun” demek. Yani aranan kişi telefonu açan kişinin ta kendisi.' }
      ] },

    { t: 'Görüşmeyi sırala',
      steps: [{ s: 'Bir telefon görüşmesinin satırları karışmış. Akışı hatırla ve satırları baştan sona sırala.' }],
      ia: { tip: 'sirala', q: '<p>Telefon görüşmesini baştan sona sırala.</p>', ust: 'ilk satır', alt: 'son satır',
        ogeler: ['Hello, Green Hotel.', 'Hi. Can I speak to Ms. Ak?', 'Who’s calling, please?', 'This is Ece Demir.', 'Hold on. I’ll put you through.'],
        hint: 'Telefonu önce açan konuşur. [[This is]] cümlesi neye cevap veriyor? Bağlama işi de en sonda gelir.',
        why: 'Önce açan kişi kurumun adını söyler. Arayan birini ister, açan kişi kimin aradığını sorar, arayan [[This is]] ile kendini tanıtır ve en sonda bağlanır.' } },

    { t: 'Müsait mi, değil mi?',
      base: '<table class="an-tbl"><tr><th>✅ Müsait</th><th>❌ Müsait değil</th></tr>' +
        '<tr class="rv y1"><td>Hold on, please.</td><td>I’m afraid he’s out.</td></tr>' +
        '<tr class="rv y2"><td>I’ll put you through.</td><td>She’s in a meeting.</td></tr>' +
        '<tr class="rv y3"><td>I’ll get him for you.</td><td>Can I take a message?</td></tr>' +
        '<tr class="rv y4"><td>He’s waiting for your call.</td><td>Would you like to leave a message?</td></tr></table>',
      steps: [
        { s: 'LGS’de en çok sorulan şey şu: aranan kişi müsait mi? Bunu açan kişinin cümlesinden anlarız.' },
        { s: '[[Hold on, please]] bekleyin demek. [[I’m afraid he’s out]] ise maalesef dışarıda.', on: '.y1' },
        { s: '[[I’ll put you through]], sizi bağlıyorum. Karşısında [[She’s in a meeting]], toplantıda.', on: '.y2' },
        { s: '[[I’ll get him for you]], onu çağırıyorum. Ama [[Can I take a message?]] diyorsa kişi orada değildir.', on: '.y3' },
        { s: 'Kısacası mesaj teklifi geliyorsa kişi müsait değil. Mesaj teklifi hep “orada değil” cümlesinden sonra gelir.', on: '.y4', mk: '.y4 td' }
      ] },

    { t: 'Müsait mi? Kutulara ayır',
      steps: [{ s: 'Arayan biri, Bay Kaya’yı istedi. Telefonu açan kişinin cevaplarını iki kutuya ayır: Bay Kaya müsait mi, değil mi?' }],
      ia: { tip: 'grup', q: '<p>“Can I speak to Mr. Kaya?” Cevaba göre Mr. Kaya müsait mi?</p>', gruplar: ['Müsait ✓', 'Müsait değil ✗'],
        ogeler: [{ m: 'Hold on, please.', g: 0 }, { m: 'I’ll put you through.', g: 0 }, { m: 'I’ll get him for you.', g: 0 }, { m: 'Speaking.', g: 0 },
          { m: 'I’m afraid he’s out.', g: 1 }, { m: 'He’s in a meeting.', g: 1 }, { m: 'Can I take a message?', g: 1 }, { m: 'He isn’t available.', g: 1 }],
        hint: 'Mesaj teklifi geliyorsa kişi orada değildir. [[Speaking]] ise telefonu açanın kim olduğunu söyler.',
        why: 'Bekletmek, bağlamak, çağırmak ve [[Speaking]] müsait demek; [[Speaking]] “benim” anlamına gelir. Dışarıda, toplantıda ya da mesaj teklifi ise müsait değil.' } },

    { t: 'Mesaj bırakmak',
      steps: [
        { s: 'Kişi yoksa arayan mesaj bırakır: [[Can I leave a message?]]',
          h: '<svg class="an-svg" viewBox="0 0 340 236" role="img" aria-label="Mesaj bırakma diyaloğu">' +
             '<text x="4" y="13" font-size="11.5" class="mut rv m1">Arayan (caller)</text><text x="336" y="13" font-size="11.5" text-anchor="end" class="mut rv m3">Açan (receiver)</text>' +
             '<rect x="4" y="20" width="200" height="32" rx="12" class="box rv m1"/><polygon points="16,52 30,52 14,62" class="box rv m1"/>' +
             '<text x="14" y="41" font-size="12.5" class="rv m1">Can I leave a message?</text>' +
             '<rect x="4" y="68" width="244" height="50" rx="12" class="box rv m2"/><polygon points="16,118 30,118 14,128" class="box rv m2"/>' +
             '<text x="14" y="88" font-size="12.5" class="rv m2">Could you tell him that I called?</text>' +
             '<text x="14" y="107" font-size="12.5" class="rv m2">Could you ask her to call me back?</text>' +
             '<rect x="92" y="134" width="244" height="32" rx="12" class="boxa rv m3"/><polygon points="310,166 324,166 326,176" class="boxa rv m3"/>' +
             '<text x="102" y="155" font-size="12.5" class="rv m3">Shall I ask him to ring you back?</text>' +
             '<rect x="132" y="180" width="204" height="32" rx="12" class="boxa rv m3"/>' +
             '<text x="142" y="201" font-size="12.5" class="rv m3">I’ll give him the message.</text>' +
             '<text x="170" y="230" font-size="12" text-anchor="middle" class="acc rv m3">leave a message: arayan · take a message: açan</text></svg>', on: '.m1' },
        { s: '[[Could you tell him that I called?]] Aradığımı söyler misiniz? [[Could you ask her to call me back?]] Beni geri aramasını söyler misiniz?', on: '.m2' },
        { s: 'Açan kişi de der ki: [[Shall I ask him to ring you back?]] Ve en sonda söz verir: [[I’ll give him the message.]]', on: '.m3' }
      ] },

    { t: 'Karar ağacı: müsait mi?',
      base: '<svg class="an-svg" viewBox="0 0 340 262" role="img" aria-label="Telefon görüşmesi karar ağacı">' +
        '<rect x="70" y="4" width="200" height="32" rx="10" class="boxa rv k1"/><text x="170" y="25" font-size="12.5" text-anchor="middle" font-weight="700" class="rv k1">Can I speak to Mr. Kaya?</text>' +
        '<path class="st dr k2" d="M140 36 L82 62"/><text x="92" y="50" font-size="11" text-anchor="end" class="acc rv k2">müsait</text>' +
        '<rect x="4" y="64" width="156" height="48" rx="10" class="box rv k2"/><text x="82" y="84" font-size="12.5" text-anchor="middle" class="rv k2">Hold on.</text><text x="82" y="102" font-size="12.5" text-anchor="middle" class="rv k2">I’ll put you through.</text>' +
        '<path class="st dr k3" d="M200 36 L258 62"/><text x="248" y="50" font-size="11" class="acc rv k3">müsait değil</text>' +
        '<rect x="180" y="64" width="156" height="48" rx="10" class="box rv k3"/><text x="258" y="84" font-size="12.5" text-anchor="middle" class="rv k3">I’m afraid he’s out.</text><text x="258" y="102" font-size="12.5" text-anchor="middle" class="rv k3">Can I take a message?</text>' +
        '<path class="st2 dr k4" d="M258 112 v14"/>' +
        '<rect x="180" y="128" width="156" height="42" rx="10" class="boxa rv k4"/><text x="258" y="145" font-size="12" text-anchor="middle" class="rv k4">Could you ask him</text><text x="258" y="162" font-size="12" text-anchor="middle" class="rv k4">to call me back?</text>' +
        '<text x="258" y="186" font-size="11" text-anchor="middle" class="mut rv k4">ya da</text>' +
        '<rect x="180" y="192" width="156" height="42" rx="10" class="boxa rv k4"/><text x="258" y="209" font-size="12" text-anchor="middle" class="rv k4">No, thanks. I’ll</text><text x="258" y="226" font-size="12" text-anchor="middle" class="rv k4">call again later.</text>' +
        '<path class="st2 dr k5" d="M82 112 v126"/>' +
        '<rect x="4" y="238" width="332" height="22" rx="8" class="box rv k5"/><text x="170" y="253" font-size="11.5" text-anchor="middle" class="rv k5">Thanks for calling. · Talk to you soon. · Take care!</text></svg>',
      steps: [
        { s: 'Şimdi bütün görüşmeyi bir karar ağacına dökelim. Arayan birini istedi: [[Can I speak to Mr. Kaya?]]', on: '.k1' },
        { s: 'Kişi müsaitse açan kişi bekletir ve bağlar: [[Hold on. I’ll put you through.]]', on: '.k2' },
        { s: 'Müsait değilse önce sebep, sonra mesaj teklifi gelir: [[I’m afraid he’s out. Can I take a message?]]', on: '.k3' },
        { s: 'Arayan bu teklife iki şekilde cevap verir: [[Could you ask him to call me back?]] ya da [[No, thanks. I’ll call again later.]]', on: '.k4' },
        { s: 'Hangi yoldan gidersen git, görüşme bir kapanışla biter: [[Thanks for calling.]] [[Talk to you soon.]] [[Take care!]]', on: '.k5' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p><b>Ece:</b> Hello, can I speak to Mr. Demir, please?<br><b>Receptionist:</b> ______<br><b>Ece:</b> Oh, OK. Could you tell him that Ece called?</p><p>Which one can <b>NOT</b> complete the dialogue?</p>',
        c: ['I’m afraid he’s in a meeting.', 'Sorry, he’s out at the moment.', 'Hold on, I’ll put you through.', 'He isn’t available right now.'], a: 'C',
        hint: 'Ece boşluktan sonra mesaj bırakıyor. Demek ki Bay Demir orada mı, değil mi?',
        why: 'Ece mesaj bıraktığına göre Bay Demir müsait değil. [[Hold on, I’ll put you through]] ise “sizi bağlıyorum” demek; kişi müsait olduğu için boşluğa uymaz.' },
      steps: [{ s: 'Boşluktan sonraki cümleye bak. Bu, LGS’nin tam kalıbı.' }] },

    { t: 'Telefon phrasal verb’leri',
      base: '<div class="an-grid"><div class="rv f1"><b>pick up</b>telefonu açmak</div><div class="rv f1"><b>hang up</b>kapatmak</div><div class="rv f1"><b>hold on / hang on</b>beklemek</div>' +
        '<div class="rv f2"><b>call back</b>geri aramak</div><div class="rv f2"><b>put through</b>bağlamak</div><div class="rv f2"><b>get through</b>ulaşabilmek</div>' +
        '<div class="rv f3"><b>speak up</b>yüksek sesle konuşmak</div><div class="rv f3"><b>break up</b>ses kesik gelmek</div><div class="rv f3"><b>cut off</b>görüşme kesilmek</div></div>',
      steps: [
        { s: 'Bu ünitenin en çok soru çıkan kelimeleri kalıp fiiller, yani [[phrasal verbs]]. [[pick up]] açmak, [[hang up]] kapatmak, [[hold on]] beklemek.', on: '.f1' },
        { s: '[[call back]] geri aramak, [[put through]] bağlamak, [[get through]] de telefonla ulaşabilmek.', on: '.f2' },
        { s: '[[speak up]] daha yüksek sesle konuşmak, [[break up]] sesin kesik kesik gelmesi, [[cut off]] görüşmenin aniden kesilmesi.', on: '.f3' },
        { s: 'Ve şarj biterse: [[My phone ran out of battery.]]' }
      ] },

    { t: 'Kalıp fiili anlamıyla eşleştir',
      steps: [{ s: 'Telefon kalıp fiillerini Türkçe anlamlarıyla eşleştir. Önce fiile, sonra anlamına dokun.' }],
      ia: { tip: 'eslestir', q: '<p>Her kalıp fiili anlamıyla eşleştir.</p>', solBaslik: 'Phrasal verb', sagBaslik: 'Anlam',
        sol: ['pick up', 'hang up', 'hold on', 'call back', 'put through', 'speak up'],
        sag: ['telefonu açmak', 'telefonu kapatmak', 'beklemek', 'geri aramak', 'bağlamak', 'sesini yükseltmek'],
        hint: '[[Hang up]] ile [[hold on]] karışmasın: biri görüşmeyi bitirir, öteki beklemeyi ister. [[Up]] her zaman yukarı demek değil.',
        why: '[[Pick up]] açmak, [[hang up]] kapatmak, [[hold on]] beklemek, [[call back]] geri aramak, [[put through]] bağlamak, [[speak up]] daha yüksek sesle konuşmak.' } },

    { t: 'Tuzak: hang up mı, hang on mu?',
      steps: [
        { s: 'Şimdi çok dikkat. Tek kelime fark, anlam tam ters.',
          h: '<div class="an-trap"><b>hang up</b> = telefonu KAPAT &nbsp;·&nbsp; <b>hang on / hold on</b> = BEKLE, kapatma</div>' },
        { s: '[[Don’t hang up, I’ll put you through.]] Kapatmayın, sizi bağlıyorum. Yani cümle beklemesini istiyor.' },
        { s: 'Bir de [[busy]] kelimesine dikkat. [[The line is busy]] hat meşgul demek. [[I’m busy]] ise işim var demek.',
          h: '<div class="an-tip"><b>The line is busy / engaged.</b> = Hat meşgul. &nbsp;·&nbsp; <b>I’m busy.</b> = İşim var.</div>' }
      ] },

    { t: 'Telefon sorunları',
      base: '<table class="an-tbl"><tr><th>Sorun</th><th>Ne deriz?</th></tr>' +
        '<tr class="rv s1"><td>Ortam gürültülü</td><td>Could you speak up, please?</td></tr>' +
        '<tr class="rv s2"><td>Sinyal zayıf</td><td>You’re breaking up. I’ll call you back.</td></tr>' +
        '<tr class="rv s3"><td>Şarj bitiyor</td><td>My battery is low. Let me call you later.</td></tr>' +
        '<tr class="rv s4"><td>Yanlış numara</td><td>Sorry, I think you’ve got the wrong number.</td></tr></table>',
      steps: [
        { s: 'Ortam gürültülüyse: [[Could you speak up, please?]]', on: '.s1' },
        { s: 'Ses kesik geliyorsa: [[You’re breaking up. I’ll call you back.]]', on: '.s2' },
        { s: 'Şarj azsa: [[My battery is low. Let me call you later.]]', on: '.s3' },
        { s: 'Yanlış numarayı arayan birine de: [[Sorry, I think you’ve got the wrong number.]]', on: '.s4' }
      ] },

    { t: 'Telefon ekranındaki kelimeler',
      base: '<svg class="an-svg" viewBox="0 0 340 236" role="img" aria-label="Telefon ekranı ve telefon kelimeleri">' +
        '<rect x="118" y="4" width="104" height="228" rx="16" class="box"/><rect x="126" y="18" width="88" height="200" rx="6" class="boxa"/>' +
        '<text x="134" y="36" font-size="12" class="rv v1">🔋 5%</text>' +
        '<text x="170" y="56" font-size="12" text-anchor="middle" class="rv v1">No signal</text>' +
        '<text x="170" y="92" font-size="12" text-anchor="middle" class="rv v3">3 missed calls</text>' +
        '<text x="170" y="126" font-size="12" text-anchor="middle" class="rv v3">1 voicemail</text>' +
        '<text x="170" y="160" font-size="12" text-anchor="middle" class="rv v5">2 new texts</text>' +
        '<text x="170" y="200" font-size="12" text-anchor="middle" class="rv v5">🔕 on silent</text>' +
        '<text x="4" y="32" font-size="12" font-weight="700" class="rv v1">battery is low</text><text x="4" y="46" font-size="11" class="mut rv v1">şarj az</text>' +
        '<text x="336" y="52" font-size="12" font-weight="700" text-anchor="end" class="rv v1">no signal</text><text x="336" y="66" font-size="11" text-anchor="end" class="mut rv v1">sinyal yok</text>' +
        '<text x="4" y="88" font-size="12" font-weight="700" class="rv v3">missed call</text><text x="4" y="102" font-size="11" class="mut rv v3">cevapsız çağrı</text>' +
        '<text x="336" y="122" font-size="12" font-weight="700" text-anchor="end" class="rv v3">voicemail</text><text x="336" y="136" font-size="11" text-anchor="end" class="mut rv v3">sesli mesaj</text>' +
        '<text x="4" y="156" font-size="12" font-weight="700" class="rv v5">text (message)</text><text x="4" y="170" font-size="11" class="mut rv v5">kısa mesaj</text>' +
        '<text x="336" y="196" font-size="12" font-weight="700" text-anchor="end" class="rv v5">on silent</text><text x="336" y="210" font-size="11" text-anchor="end" class="mut rv v5">sessizde</text></svg>',
      steps: [
        { s: 'Telefon ekranındaki kelimeler de soruluyor. Şarj azsa [[My battery is low.]] Sinyal yoksa [[There’s no signal here.]]', on: '.v1' },
        { s: '[[Missed call]] cevapsız çağrı demek. Arayan bir sesli mesaj bıraktıysa ekranda [[voicemail]] yazar.', on: '.v3' },
        { s: '[[Text]] kısa mesaj; fiil olarak da “mesaj atmak” demek: [[Text me later.]] Telefon sessizdeyse de [[My phone was on silent.]]', on: '.v5' },
        { s: 'Bir de hat kelimeleri: [[landline]] sabit hat, [[mobile phone]] cep telefonu, [[engaged]] hat meşgul, [[dead]] ise şarjı tamamen bitmiş.',
          h: '<div class="an-grid"><div><b>landline</b>sabit hat</div><div><b>mobile / cell phone</b>cep telefonu</div><div><b>engaged</b>hat meşgul</div><div><b>dead</b>şarjı bitmiş</div><div><b>out of order</b>bozuk</div><div><b>area code</b>alan kodu</div></div>' }
      ] },

    { t: 'Sorunlu bir görüşme',
      steps: [{ s: 'Ada ile Mert telefonda konuşuyor ama ses kötü. Diyaloğu doğru kelimelerle tamamla.' }],
      ia: { tip: 'bosluk', q: '<p>Diyaloğu tamamla.</p>',
        metin: '<b>Ada:</b> I can’t hear you well. Could you [_] up, please?<br><b>Mert:</b> Sorry, you’re [_] up. I’ll call you back.<br><b>Ada:</b> OK. My battery is [_] anyway.',
        secenek: ['speak', 'hang', 'breaking', 'picking', 'low', 'busy'], cevap: ['speak', 'breaking', 'low'],
        hint: 'Sesi duyamayan kişi ne ister? Ses kesik kesik geliyorsa hangi kalıp fiil kullanılır? Şarj için hangi sıfat?',
        why: '[[Could you speak up?]] daha yüksek sesle konuş demek. [[You’re breaking up]] sesin kesik geliyor demek. [[My battery is low]] şarjım az demek.' } },

    { t: 'Mesaj notunu okumak',
      base: '<svg class="an-svg" viewBox="0 0 340 222" role="img" aria-label="While You Were Out mesaj notu">' +
        '<rect x="4" y="4" width="216" height="214" rx="12" class="boxa"/>' +
        '<text x="112" y="26" font-size="13" font-weight="700" text-anchor="middle" class="acc">WHILE YOU WERE OUT</text>' +
        '<text x="14" y="50" font-size="12" class="rv w1">To: Ms. Er</text>' +
        '<text x="14" y="70" font-size="12" class="rv w1">From: Mr. Uslu</text>' +
        '<text x="14" y="90" font-size="12" class="rv w2">Time: Mon, 10:15 a.m.</text>' +
        '<text x="14" y="114" font-size="12" class="rv w3">☑ Please call back</text>' +
        '<text x="14" y="132" font-size="12" class="rv w3">☐ Will call again</text>' +
        '<text x="14" y="156" font-size="12" class="rv w4">Message: Your tickets</text>' +
        '<text x="14" y="172" font-size="12" class="rv w4">are ready.</text>' +
        '<text x="14" y="200" font-size="12" class="rv w5">Taken by: Can</text>' +
        '<text x="228" y="50" font-size="11.5" class="mut rv w1">← mesajın sahibi</text>' +
        '<text x="228" y="70" font-size="11.5" class="mut rv w1">← arayan kişi</text>' +
        '<text x="228" y="90" font-size="11.5" class="mut rv w2">← arama saati</text>' +
        '<text x="228" y="122" font-size="11.5" class="mut rv w3">← kim arayacak?</text>' +
        '<text x="228" y="164" font-size="11.5" class="mut rv w4">← asıl bilgi</text>' +
        '<text x="228" y="200" font-size="11.5" class="mut rv w5">← notu alan</text></svg>',
      steps: [
        { s: 'LGS bazen bir mesaj notu verir. Başlığı [[While You Were Out]], yani “sen yokken”.' },
        { s: 'Not Bayan Er için. Arayan Bay Uslu. Demek ki Bayan Er arayanla hiç konuşmadı.', on: '.w1' },
        { s: 'Saat de arama saatidir.', on: '.w2' },
        { s: 'En önemli yer burası. [[Please call back]] işaretliyse mesajın sahibi geri arayacak. [[Will call again]] işaretliyse arayan kişi yine arayacak.', on: '.w3', mk: '.w3' },
        { s: 'Asıl bilgi mesaj kısmında: biletler hazır. Soruların çoğu buradan gelir.', on: '.w4' },
        { s: 'En altta da notu alan kişi: Can. Can arayan değil, telefonu açan kişi.', on: '.w5' }
      ] },

    { t: 'Kim yeniden arayacak?',
      steps: [{ s: 'Yeni bir mesaj notu. Kutucuklara dikkat et ve yeniden arayacak kişinin satırına dokun.' }],
      ia: { tip: 'gorselsec', q: '<p>Nota göre <b>yeniden arayacak kişi</b> kim? O kişinin satırına dokun.</p>', dogru: ['n2'],
        svg: '<svg class="an-svg" viewBox="0 0 340 262" role="img" aria-label="Mesaj notu">' +
          '<text x="170" y="22" text-anchor="middle" font-size="15" font-weight="700" class="acc">WHILE YOU WERE OUT</text>' +
          '<g data-b="n1" aria-label="To"><rect x="10" y="34" width="320" height="38" rx="9" class="box"/><text x="22" y="58" font-size="14">To: Mr. Arı</text></g>' +
          '<g data-b="n2" aria-label="From"><rect x="10" y="78" width="320" height="38" rx="9" class="box"/><text x="22" y="102" font-size="14">From: Ms. Tan (City Bank)</text></g>' +
          '<text x="22" y="140" font-size="14">☐ Please call back    ☑ Will call again</text>' +
          '<g data-b="n3" aria-label="Message"><rect x="10" y="154" width="320" height="38" rx="9" class="box"/><text x="22" y="178" font-size="14">Message: Your new card is ready.</text></g>' +
          '<g data-b="n4" aria-label="Taken by"><rect x="10" y="198" width="320" height="38" rx="9" class="box"/><text x="22" y="222" font-size="14">Taken by: Elif</text></g></svg>',
        hint: 'Hangi kutucuk işaretli? [[Will call again]] işaretliyse kim arar: notun sahibi mi, arayan kişi mi?',
        why: '[[Will call again]] işaretli, yani arayan kişi yine arayacak: bankadan Bayan Tan. Bay Arı notun sahibi, Elif ise notu alan kişi.' } },

    { t: 'Ara soru', cp: {
        q: '<p><b>WHILE YOU WERE OUT</b><br>To: Ms. Er · From: Mr. Uslu (Star Travel)<br>Time: Monday, 10:15 a.m.<br>☑ Please call back &nbsp; ☐ Will call again<br>Message: Your tickets are ready. Bring your passport.<br>Taken by: Can</p><p>Which of the following is <b>correct</b>?</p>',
        c: ['Ms. Er talked to Mr. Uslu on Monday.', 'Ms. Er should call Mr. Uslu back.', 'Mr. Uslu will call Ms. Er again.', 'Can called Star Travel at 10:15.'], a: 'B',
        hint: 'Başlık ne diyor: Bayan Er aramada orada mıydı? Hangi kutu işaretli?',
        why: '[[Please call back]] işaretli, yani Bayan Er, Bay Uslu’yu geri aramalı. Bayan Er arayanla konuşmadı, Bay Uslu tekrar aramayacak, Can da arayan değil, notu alan kişi.' },
      steps: [{ s: 'Notu dikkatle oku. İşaretli kutu çok önemli.' }] },

    { t: 'Rica kalıpları ve numara okuma',
      steps: [
        { s: 'İzin isterken [[Can I]] ya da daha resmî [[May I]]: [[May I speak to Doctor Aydın?]]',
          h: '<div class="an-rule"><b>Can / May I</b> …? izin · <b>Could / Would you</b> …? rica · <b>Shall I</b> …? teklif · <b>I’ll</b> … söz</div>' },
        { s: 'Karşıdakinden bir şey isterken [[Could you spell that, please?]] Teklif ederken [[Shall I take a message?]]' },
        { s: 'Çok kibar rica: [[Would you mind calling back later?]] Cevap [[No, not at all.]] Bu “sorun değil” demek, yani kabul!',
          h: '<div class="an-trap"><b>Would you mind</b> + V-ing …? → <b>No, not at all.</b> = Hiç sorun değil (KABUL)</div>' },
        { s: 'Numaralar tek tek okunur. Sıfır [[oh]] diye, yan yana iki aynı rakam [[double]] diye söylenir. Dinle: [[oh five three two, double four seven.]]',
          h: '<div class="an-big" style="font-size:22px">0532 447 → oh-five-three-two, double-four-seven</div>' }
      ] },

    { t: 'Rica ve numara tuzakları',
      steps: [{ s: 'Rica kalıpları ve numara okumayla ilgili her ifadeye karar ver: doğru mu, yanlış mı?' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifade için karar ver.</p>', ifadeler: [
          { m: '“Would you mind calling back later?” — “Not at all.” → Kabul etti.', d: true, a: 'Not at all = hiç sakıncası yok.' },
          { m: '“Would you mind waiting?” — “Yes, I do.” → Kabul etti.', d: false, a: 'Yes, I do = sakıncası var, yani ret.' },
          { m: '0533 numarası “oh five double three” diye okunur.', d: true, a: 'Sıfır oh, iki aynı rakam double.' },
          { m: '“Shall I take a message?” bir izin isteğidir.', d: false, a: 'Shall I…? bir tekliftir.' }],
        hint: '[[Would you mind]] “sakıncası var mı” diye sorar. Sakıncası yoksa kişi ne der? [[Shall I]] ile ne yapılıyordu?',
        why: '[[Not at all]] kabul, [[Yes, I do]] ise ret. Sıfır [[oh]], yan yana iki rakam [[double]] diye okunur. [[Shall I]] ise teklif bildirir.' } },

    { t: 'Müşteri hizmetleri ve arama amacı',
      steps: [
        { s: 'Kurum aramaları da çok soruluyor. Görevli önce karşılar: [[Thank you for calling Green Mobile. How may I help you?]]',
          h: '<div class="an-ex"><span class="an-l"><b>Bilgi:</b> Can I have your order number?</span><span class="an-l"><b>Anlayış:</b> I’m sorry to hear that.</span><span class="an-l"><b>Çözüm:</b> Our team will be there in an hour. · I’ll transfer you to our technical team.</span></div>' },
        { s: 'Sonra bilgi ister, anlayış gösterir ve çözüm sunar: [[I’m sorry to hear that. Our team will be there in an hour.]]' },
        { s: 'Görevlinin işi yardım etmek. Yardımı reddeden ya da konuyla ilgisiz cümle şıklarda çeldiricidir.' },
        { s: '“Neden aradı” sorusunda cevap genelde arayanın ilk cümlelerinde gizlidir: şikâyet, randevu, bilgi ya da rezervasyon.',
          h: '<div class="an-trap">Görüşme sırasında teşekkür etmek, adres vermek <b>arama amacı değildir</b>.</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p><b>Operator:</b> Thank you for calling Techno Shop. How can I help you?<br><b>Mr. Ak:</b> Hi. I bought a washing machine from your shop last week, but it makes a terrible noise and doesn’t work properly. Can you send someone to fix it?<br><b>Operator:</b> I’m sorry to hear that. Can I have your address, please?</p><p>Why is Mr. Ak calling?</p>',
        c: ['To order a new washing machine', 'To learn the address of the shop', 'To complain about a broken product', 'To thank the shop for fast delivery'], a: 'C',
        hint: 'Bay Ak’ın ilk cümlelerine bak. Makinede ne sorun var ve ne istiyor?',
        why: 'Bay Ak aldığı çamaşır makinesinin çalışmadığını söyleyip tamir istiyor; bu bir şikâyet. Adresi görevli istiyor, mağazanın adresi sorulmuyor.' },
      steps: [{ s: 'Arama amacını bul. İlk cümleler ipucu verir.' }] },

    { t: 'Akılda kalsın',
      steps: [
        { s: 'Toparlayalım. Önce açan konuşur. Arayan [[This is]] ile kendini tanıtır. [[Speaking]] “benim” demek.' },
        { s: '[[Hold on]] ve [[I’ll put you through]] kişi müsait demek. Mesaj teklifi geliyorsa müsait değil.' },
        { s: '[[Hang up]] kapat, [[hang on]] bekle. [[Please call back]] işaretliyse mesajın sahibi arar.' },
        { s: 'Ve [[Would you mind]] sorusuna [[Not at all]] kabul demek. Bu ünite de bitti, hatta kalma, devam!' }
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
  (window.LGS_AN = window.LGS_AN || {})['ing-phone'] = L;
})();
