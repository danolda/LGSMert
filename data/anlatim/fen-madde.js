/* Adım Adım Anlatım · Fen · Madde ve Endüstri (biçim: tools/ANLATIM.md) */
(window.LGS_AN = window.LGS_AN || {})['fen-madde'] = {
  title: 'Madde ve Endüstri',
  desc: 'Periyodik sistem, metal-ametal-yarı metal, fiziksel ve kimyasal değişim, tepkimeler, asitler-bazlar ve pH, ısı ve hâl değişimi grafikleri; LGS tuzaklarıyla sahne sahne.',
  ozet: [
    'Elementler artan atom numarasına göre dizilir. Yatay sıra periyot (7 tane), dikey sütun grup (18 tane). Aynı gruptakilerin kimyasal özellikleri benzer.',
    'Metaller solda, ametaller sağda, yarı metaller merdiven sınırında; 18. grup soy gazlar. Hidrojen 1. grupta ama ametaldir; helyum 18. gruptadır; ilk 20’de yarı metal yalnız B ve Si.',
    'Fiziksel değişimde maddenin kimliği değişmez (hâl değişimi, çözünme, kırılma); kimyasal değişimde yeni madde oluşur (yanma, paslanma, mayalanma). Renk değişimi ya da gaz tek başına kesin kanıt değildir.',
    'Tepkimede toplam kütle, atomların türü ve sayısı korunur; molekül sayısı değişebilir. Açık kapta gaz kaçarsa terazi azalır ama kütle yine korunmuştur.',
    'Asit: H⁺, pH < 7, mavi turnusolü kırmızı yapar. Baz: OH⁻, pH > 7, kırmızı turnusolü mavi yapar. pH 7 nötr. Asit + baz → tuz + su (nötrleşme).',
    'Ayraç rengi asit mi baz mı olduğunu söyler; aynı türden iki çözeltinin pH sırasını söylemez.',
    'Isı, sıcaklık farkıyla aktarılan enerjidir; hep sıcaktan soğuğa akar. Alınan ısı kütleye, sıcaklık değişimine ve maddenin cinsine bağlıdır.',
    'Eşit kütleye eşit ısı verilince sıcaklığı az artanın öz ısısı büyüktür. Grafikte son sıcaklığa değil sıcaklık değişimine bak; kütleler bilinmiyorsa öz ısı eğimden karşılaştırılamaz.',
    'Saf madde hâl değiştirirken sıcaklığı sabit kalır ama ısı almaya devam eder. Kütle artınca hâl değişimi daha geç başlar ve uzun sürer; hâl değiştirme sıcaklığı değişmez.'
  ],
  scenes: [
    { t: 'Periyodik sistem: grup ve periyot',
      base: "<svg class=\"an-svg\" viewBox=\"0 0 340 196\" role=\"img\" aria-label=\"Periyodik sistemin ilk 20 elementi\"><text x=\"37\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">1</text><text x=\"75\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">2</text><text x=\"131\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">13</text><text x=\"169\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">14</text><text x=\"207\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">15</text><text x=\"245\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">16</text><text x=\"283\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">17</text><text x=\"321\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">18</text><text x=\"103\" y=\"22\" font-size=\"9\" text-anchor=\"middle\" class=\"mut\">3–12</text><rect x=\"16\" y=\"98\" width=\"324\" height=\"40\" rx=\"6\" fill=\"none\" class=\"st2 rv p2\" stroke-width=\"2\"/><rect x=\"18\" y=\"26\" width=\"38\" height=\"148\" rx=\"6\" fill=\"none\" class=\"st rv p3\" stroke-width=\"2\"/><rect x=\"20\" y=\"30\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"23\" y=\"40\" font-size=\"8\" class=\"mut\">1</text><text x=\"37\" y=\"55\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">H</text><rect x=\"304\" y=\"30\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"307\" y=\"40\" font-size=\"8\" class=\"mut\">2</text><text x=\"321\" y=\"55\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">He</text><rect x=\"20\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"23\" y=\"76\" font-size=\"8\" class=\"mut\">3</text><text x=\"37\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Li</text><rect x=\"58\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"61\" y=\"76\" font-size=\"8\" class=\"mut\">4</text><text x=\"75\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Be</text><rect x=\"114\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"117\" y=\"76\" font-size=\"8\" class=\"mut\">5</text><text x=\"131\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">B</text><rect x=\"152\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"155\" y=\"76\" font-size=\"8\" class=\"mut\">6</text><text x=\"169\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">C</text><rect x=\"190\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"193\" y=\"76\" font-size=\"8\" class=\"mut\">7</text><text x=\"207\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">N</text><rect x=\"228\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"231\" y=\"76\" font-size=\"8\" class=\"mut\">8</text><text x=\"245\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">O</text><rect x=\"266\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"269\" y=\"76\" font-size=\"8\" class=\"mut\">9</text><text x=\"283\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">F</text><rect x=\"304\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"307\" y=\"76\" font-size=\"8\" class=\"mut\">10</text><text x=\"321\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Ne</text><rect x=\"20\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"23\" y=\"112\" font-size=\"8\" class=\"mut\">11</text><text x=\"37\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Na</text><rect x=\"58\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"61\" y=\"112\" font-size=\"8\" class=\"mut\">12</text><text x=\"75\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Mg</text><rect x=\"114\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"117\" y=\"112\" font-size=\"8\" class=\"mut\">13</text><text x=\"131\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Al</text><rect x=\"152\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"155\" y=\"112\" font-size=\"8\" class=\"mut\">14</text><text x=\"169\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Si</text><rect x=\"190\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"193\" y=\"112\" font-size=\"8\" class=\"mut\">15</text><text x=\"207\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">P</text><rect x=\"228\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"231\" y=\"112\" font-size=\"8\" class=\"mut\">16</text><text x=\"245\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">S</text><rect x=\"266\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"269\" y=\"112\" font-size=\"8\" class=\"mut\">17</text><text x=\"283\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Cl</text><rect x=\"304\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"307\" y=\"112\" font-size=\"8\" class=\"mut\">18</text><text x=\"321\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Ar</text><rect x=\"20\" y=\"138\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"23\" y=\"148\" font-size=\"8\" class=\"mut\">19</text><text x=\"37\" y=\"163\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">K</text><rect x=\"58\" y=\"138\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><text x=\"61\" y=\"148\" font-size=\"8\" class=\"mut\">20</text><text x=\"75\" y=\"163\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Ca</text></svg>",
      steps: [
        { s: 'Hoş geldin! Bilinen 118 element, benzer özellikte olanlar alt alta gelecek şekilde periyodik sistemde dizilir. Burada LGS’de en çok kullanılan ilk 20’yi görüyorsun.', v: 'Hoş geldin! Bilinen yüz on sekiz element, benzer özellikte olanlar alt alta gelecek şekilde periyodik sistemde dizilir. Burada le ge se’de en çok kullanılan ilk yirmiyi görüyorsun.' },
        { s: 'Elementler artan atom numarasına, yani proton sayısına göre sıralanır. Her kutunun köşesindeki küçük sayı atom numarası.' },
        { s: 'Yatay sıralara periyot denir. Toplam 7 periyot var. Birinci periyotta yalnızca iki element bulunur: hidrojen ve helyum.', on: '.p2' },
        { s: 'Dikey sütunlara grup denir. 18 grup vardır. Aynı gruptaki elementlerin kimyasal özellikleri birbirine benzer.', on: '.p3' },
        { s: 'Bazı grupların özel adları var. Birinci grup alkali metaller, ikinci grup toprak alkali metaller, on yedinci grup halojenler, on sekizinci grup soy gazlar.',
          h: '<div class="an-grid"><div><b>1A</b>alkali metaller (H hariç)</div><div><b>2A</b>toprak alkali metaller</div><div><b>7A</b>halojenler</div></div><div class="an-grid"><div><b>8A</b>soy gazlar</div><div style="grid-column:span 2"><b>3–12</b>B grupları, geçiş metalleri</div></div>' }
      ] },

    { t: 'Neden atom numarası?',
      steps: [
        { s: 'Periyodik sistemin bir de tarihçesi var. Döbereiner üçlü gruplar yaptı, <i lang="en">Newlands</i> oktavları buldu, Mendeleyev boş yerler bıraktı.',
          h: '<table class="an-tbl"><tr><th>Bilim insanı</th><th>Katkısı</th></tr><tr><td>Döbereiner</td><td>benzerleri üçlü gruplara ayırdı (Li, Na, K)</td></tr><tr><td>Newlands</td><td>her 8. elementin 1.’ye benzediğini fark etti</td></tr><tr><td>Mendeleyev</td><td>atom kütlesine göre dizdi, bulunmamış elementlere boş yer bıraktı</td></tr><tr><td><b>Moseley</b></td><td><b>atom numarasına göre sıraladı</b> (bugünkü düzen)</td></tr><tr><td>Seaborg</td><td>lantanit ve aktinitleri alta iki sıra olarak koydu</td></tr></table>' },
        { s: 'Bugünkü sıralama Moseley’in önerdiği gibi atom numarasına göre. Peki neden atom kütlesine göre değil?' },
        { s: 'Argon ile potasyuma bakalım. Argonun atom numarası 18, potasyumunki 19. Ama argonun kütlesi daha büyük!',
          h: '<div class="an-trap">Ar: atom no 18, kütle ≈ 39,9 · K: atom no 19, kütle ≈ 39,1<br>Kütleye göre dizilseydi K, Ar’dan önce gelirdi. Bu yüzden sıralama <b>atom numarasına</b> göredir.</div>' },
        { s: 'Bir ipucu daha: atom numarası ardışık iki element kesinlikle farklı gruplardadır. Ama aynı periyotta olmaları kesin değil; biri periyodun sonunda, diğeri sonrakinin başında olabilir.' }
      ] },

    { t: 'Sırala: periyodik sistemin tarihi',
      steps: [{ s: 'Tarihçeyi sen kur. Bilim insanlarını, katkılarının sırasına göre en eskiden en yeniye diz.' }],
      ia: { tip: 'sirala', q: '<p>Katkıları <b>en eskiden en yeniye</b> sırala.</p>', ust: 'en eski', alt: 'en yeni',
        ogeler: ['Döbereiner: üçlü gruplar', 'Newlands: oktavlar', 'Mendeleyev: boş yerler', 'Moseley: atom numarası', 'Seaborg: alttaki iki sıra'],
        hint: 'Bugünkü düzeni kim kurdu? Ondan geriye doğru düşün: boş yer bırakmak için önce benzerlikleri fark etmek gerekiyordu.',
        why: 'Önce Döbereiner üçlüleri, sonra <i lang="en">Newlands</i> oktavları buldu. Mendeleyev kütleye göre dizip boş yer bıraktı; Moseley atom numarasına geçti, Seaborg da alttaki iki sırayı ekledi.' } },
    { t: 'Metal, yarı metal, ametal',
      base: "<svg class=\"an-svg\" viewBox=\"0 0 340 196\" role=\"img\" aria-label=\"Periyodik sistemin ilk 20 elementi\"><text x=\"37\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">1</text><text x=\"75\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">2</text><text x=\"131\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">13</text><text x=\"169\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">14</text><text x=\"207\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">15</text><text x=\"245\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">16</text><text x=\"283\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">17</text><text x=\"321\" y=\"22\" font-size=\"10\" text-anchor=\"middle\" class=\"mut\">18</text><text x=\"103\" y=\"22\" font-size=\"9\" text-anchor=\"middle\" class=\"mut\">3–12</text><rect x=\"20\" y=\"30\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"20\" y=\"30\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"23\" y=\"40\" font-size=\"8\" class=\"mut\">1</text><text x=\"37\" y=\"55\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">H</text><rect x=\"304\" y=\"30\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"304\" y=\"30\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#a78bfa\" fill-opacity=\".55\" class=\"rv q-sg\"/><text x=\"307\" y=\"40\" font-size=\"8\" class=\"mut\">2</text><text x=\"321\" y=\"55\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">He</text><rect x=\"20\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"20\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" fill-opacity=\".55\" class=\"rv q-me\"/><text x=\"23\" y=\"76\" font-size=\"8\" class=\"mut\">3</text><text x=\"37\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Li</text><rect x=\"58\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"58\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" fill-opacity=\".55\" class=\"rv q-me\"/><text x=\"61\" y=\"76\" font-size=\"8\" class=\"mut\">4</text><text x=\"75\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Be</text><rect x=\"114\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"114\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#f5b301\" fill-opacity=\".55\" class=\"rv q-ym\"/><text x=\"117\" y=\"76\" font-size=\"8\" class=\"mut\">5</text><text x=\"131\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">B</text><rect x=\"152\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"152\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"155\" y=\"76\" font-size=\"8\" class=\"mut\">6</text><text x=\"169\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">C</text><rect x=\"190\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"190\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"193\" y=\"76\" font-size=\"8\" class=\"mut\">7</text><text x=\"207\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">N</text><rect x=\"228\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"228\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"231\" y=\"76\" font-size=\"8\" class=\"mut\">8</text><text x=\"245\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">O</text><rect x=\"266\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"266\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"269\" y=\"76\" font-size=\"8\" class=\"mut\">9</text><text x=\"283\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">F</text><rect x=\"304\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"304\" y=\"66\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#a78bfa\" fill-opacity=\".55\" class=\"rv q-sg\"/><text x=\"307\" y=\"76\" font-size=\"8\" class=\"mut\">10</text><text x=\"321\" y=\"91\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Ne</text><rect x=\"20\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"20\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" fill-opacity=\".55\" class=\"rv q-me\"/><text x=\"23\" y=\"112\" font-size=\"8\" class=\"mut\">11</text><text x=\"37\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Na</text><rect x=\"58\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"58\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" fill-opacity=\".55\" class=\"rv q-me\"/><text x=\"61\" y=\"112\" font-size=\"8\" class=\"mut\">12</text><text x=\"75\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Mg</text><rect x=\"114\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"114\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" fill-opacity=\".55\" class=\"rv q-me\"/><text x=\"117\" y=\"112\" font-size=\"8\" class=\"mut\">13</text><text x=\"131\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Al</text><rect x=\"152\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"152\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#f5b301\" fill-opacity=\".55\" class=\"rv q-ym\"/><text x=\"155\" y=\"112\" font-size=\"8\" class=\"mut\">14</text><text x=\"169\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Si</text><rect x=\"190\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"190\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"193\" y=\"112\" font-size=\"8\" class=\"mut\">15</text><text x=\"207\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">P</text><rect x=\"228\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"228\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"231\" y=\"112\" font-size=\"8\" class=\"mut\">16</text><text x=\"245\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">S</text><rect x=\"266\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"266\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#22c55e\" fill-opacity=\".55\" class=\"rv q-am\"/><text x=\"269\" y=\"112\" font-size=\"8\" class=\"mut\">17</text><text x=\"283\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Cl</text><rect x=\"304\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"304\" y=\"102\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#a78bfa\" fill-opacity=\".55\" class=\"rv q-sg\"/><text x=\"307\" y=\"112\" font-size=\"8\" class=\"mut\">18</text><text x=\"321\" y=\"127\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Ar</text><rect x=\"20\" y=\"138\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"20\" y=\"138\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" fill-opacity=\".55\" class=\"rv q-me\"/><text x=\"23\" y=\"148\" font-size=\"8\" class=\"mut\">19</text><text x=\"37\" y=\"163\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">K</text><rect x=\"58\" y=\"138\" width=\"34\" height=\"32\" rx=\"4\" class=\"box\"/><rect x=\"58\" y=\"138\" width=\"34\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" fill-opacity=\".55\" class=\"rv q-me\"/><text x=\"61\" y=\"148\" font-size=\"8\" class=\"mut\">20</text><text x=\"75\" y=\"163\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\">Ca</text><g class=\"rv q-me\"><rect x=\"128\" y=\"137\" width=\"10\" height=\"10\" fill=\"#3b82f6\"/><text x=\"142\" y=\"146\" font-size=\"11\">metal</text></g><g class=\"rv q-ym\"><rect x=\"228\" y=\"137\" width=\"10\" height=\"10\" fill=\"#f5b301\"/><text x=\"242\" y=\"146\" font-size=\"11\">yarı metal</text></g><g class=\"rv q-am\"><rect x=\"128\" y=\"153\" width=\"10\" height=\"10\" fill=\"#22c55e\"/><text x=\"142\" y=\"162\" font-size=\"11\">ametal</text></g><g class=\"rv q-sg\"><rect x=\"228\" y=\"153\" width=\"10\" height=\"10\" fill=\"#a78bfa\"/><text x=\"242\" y=\"162\" font-size=\"11\">soy gaz</text></g></svg>",
      steps: [
        { s: 'Şimdi tabloyu boyayalım. Metaller solda ve ortada yer alır. Parlaktır, ısıyı ve elektriği iyi iletir, tel ve levha hâline getirilebilir.', on: '.q-me' },
        { s: 'Ametaller sağdadır. Mattır, ısıyı ve elektriği iletmez, katı olanları kırılgandır.', on: '.q-am' },
        { s: 'Aradaki merdiven sınırında yarı metaller bulunur. İlk 20 elementte yalnızca bor ve silisyum yarı metaldir. Silisyum güneş pillerinde ve çiplerde kullanılır.', on: '.q-ym' },
        { s: 'En sağdaki sütun soy gazlar: helyum, neon, argon. Kararlıdır, normal koşullarda tepkimeye girmez.', on: '.q-sg' },
        { s: 'Burada çok dikkat et, LGS’de en sık düşülen tuzaklar burada: hidrojen birinci grupta, metallerin üstünde durur ama bir ametaldir.',
          h: '<div class="an-trap"><span class="an-bad-t">1. gruptaki elementlerin hepsi metaldir.</span> (H ametal!)<br>Helyum 2. grupta değil, <b>18. grupta</b>. · Borun altındaki <b>alüminyum metaldir</b>.</div>' },
        { s: 'LGS elementleri çoğu zaman desenli bir tabloyla verir. Desenin anlamı yazmıyorsa bildiğin elementlerden yola çık: lityum, berilyum, sodyum, magnezyum metaldir.' }
      ] },

    { t: 'Dokun: ametaller',
      steps: [{ s: 'Tabloyu boyama sırası sende. Bu sekiz elementten ametal olanların hepsine dokun, sonra kontrol et. Yarı metallere dikkat!' }],
      ia: { tip: 'gorselsec', q: '<p>Bu elementlerden <b>ametal</b> olanların hepsine dokun.</p>',
        svg: '<svg class="an-svg" viewBox="0 0 340 180" role="group" aria-label="İlk 20 elementten sekiz element kartı"><g data-b="e1" aria-label="hidrojen"><rect x="8" y="6" width="104" height="52" rx="8" class="box"/><text x="60" y="29" text-anchor="middle" font-size="19" font-weight="700">H</text><text x="60" y="50" text-anchor="middle" font-size="14">hidrojen</text></g><g data-b="e2" aria-label="lityum"><rect x="118" y="6" width="104" height="52" rx="8" class="box"/><text x="170" y="29" text-anchor="middle" font-size="19" font-weight="700">Li</text><text x="170" y="50" text-anchor="middle" font-size="14">lityum</text></g><g data-b="e3" aria-label="bor"><rect x="228" y="6" width="104" height="52" rx="8" class="box"/><text x="280" y="29" text-anchor="middle" font-size="19" font-weight="700">B</text><text x="280" y="50" text-anchor="middle" font-size="14">bor</text></g><g data-b="e4" aria-label="karbon"><rect x="8" y="64" width="104" height="52" rx="8" class="box"/><text x="60" y="87" text-anchor="middle" font-size="19" font-weight="700">C</text><text x="60" y="108" text-anchor="middle" font-size="14">karbon</text></g><g data-b="e5" aria-label="magnezyum"><rect x="118" y="64" width="104" height="52" rx="8" class="box"/><text x="170" y="87" text-anchor="middle" font-size="19" font-weight="700">Mg</text><text x="170" y="108" text-anchor="middle" font-size="14">magnezyum</text></g><g data-b="e6" aria-label="alüminyum"><rect x="228" y="64" width="104" height="52" rx="8" class="box"/><text x="280" y="87" text-anchor="middle" font-size="19" font-weight="700">Al</text><text x="280" y="108" text-anchor="middle" font-size="14">alüminyum</text></g><g data-b="e7" aria-label="silisyum"><rect x="63" y="122" width="104" height="52" rx="8" class="box"/><text x="115" y="145" text-anchor="middle" font-size="19" font-weight="700">Si</text><text x="115" y="166" text-anchor="middle" font-size="14">silisyum</text></g><g data-b="e8" aria-label="kükürt"><rect x="173" y="122" width="104" height="52" rx="8" class="box"/><text x="225" y="145" text-anchor="middle" font-size="19" font-weight="700">S</text><text x="225" y="166" text-anchor="middle" font-size="14">kükürt</text></g></svg>', dogru: ['e1', 'e4', 'e8'],
        hint: 'Birinci grupta durduğu hâlde metal olmayan bir element var. Bor ile silisyum ise ne metal ne ametal.',
        why: 'Hidrojen, karbon ve kükürt ametaldir. Hidrojen metallerin üstünde dursa da ametaldir. Bor ve silisyum yarı metal; lityum, magnezyum ve alüminyum metaldir.' } },
    { t: 'Ara soru', cp: {
        q: '<p>Periyodik sistemin ilk 20 elementi düşünüldüğünde aşağıdakilerden hangisi <b>doğrudur</b>?</p>',
        c: ['1. gruptaki elementlerin hepsi metaldir.', 'Helyum 2. grupta yer alır.', 'Alüminyum bir yarı metaldir.', 'Silisyum bir yarı metaldir.'], a: 'D',
        hint: 'Hidrojen nerede duruyor ve metal mi? Helyum hangi sütunda? Borun hemen altındaki element hangi sınıfta?',
        why: 'İlk 20 elementte yarı metal yalnızca bor ve silisyumdur. Hidrojen 1. grupta ama ametaldir, helyum 18. gruptadır, alüminyum metaldir.' },
      steps: [{ s: 'İlk ara soru geldi. Tuzakları hatırla: hidrojen, helyum ve alüminyum.' }] },

    { t: 'Fiziksel mi, kimyasal mı?',
      base: '<table class="an-tbl"><tr><th></th><th>Fiziksel değişim</th><th>Kimyasal değişim</th></tr>' +
        '<tr class="rv f1"><td>Kimlik</td><td>değişmez</td><td>değişir, yeni madde oluşur</td></tr>' +
        '<tr class="rv f2"><td>Tanecik</td><td>aynı; arası ve düzeni değişir</td><td>bağlar kopar, yeni bağlar kurulur</td></tr>' +
        '<tr class="rv f3"><td>Örnek</td><td>erime, donma, buharlaşma, süblimleşme, çözünme, kırılma</td><td>yanma, paslanma, çürüme, mayalanma, sütün yoğurda dönüşmesi</td></tr></table>',
      steps: [
        { s: 'Maddeler değişir ama iki farklı şekilde. Fiziksel değişimde yalnızca şekil, büyüklük ya da hâl değişir; maddenin kimliği aynı kalır.', on: '.f1' },
        { s: 'Kimyasal değişimde ise tanecikler arasındaki bağlar kopar, yeni bağlar kurulur ve özellikleri farklı yeni maddeler oluşur.', on: '.f2' },
        { s: 'Hâl değişimleri, çözünme ve kırılma fizikseldir. Yanma, paslanma, çürüme, mayalanma ve sütün yoğurda dönüşmesi kimyasaldır.', on: '.f3' },
        { s: 'Kimyasal değişimin ipuçları: renk değişimi, gaz çıkışı, çökelti oluşması, ısı ya da ışık açığa çıkması.' },
        { s: 'Ama şunu bil: bu ipuçları tek başına kesin kanıt değil! Katı iyot ısıtılınca mor gaza dönüşür; bu bir süblimleşme, yani fiziksel değişim.',
          h: '<div class="an-trap">İyot ısıtılınca <b>mor gaz</b> → süblimleşme (fiziksel). İyot suda çözününce renk değişir → yeni madde yok (fiziksel). Kaynayan sudaki kabarcık → su buharı.</div>' },
        { s: 'Kesin kanıt, oluşan maddenin başlangıçtaki maddelerden farklı olduğunun belirlenmesidir. Kütle ölçmek ise ikisini ayırmaz; kapalı kapta iki değişimde de kütle korunur.' }
      ] },

    { t: 'Grupla: fiziksel mi, kimyasal mı?',
      steps: [{ s: 'Kimlik değişti mi, değişmedi mi? Her değişimi doğru kutuya yerleştir.' }],
      ia: { tip: 'grup', q: '<p>Her değişimi doğru kutuya yerleştir.</p>', gruplar: ['Fiziksel', 'Kimyasal'],
        ogeler: [{ m: 'Demirin paslanması', g: 1 }, { m: 'Camın kırılması', g: 0 }, { m: 'Naftalinin süblimleşmesi', g: 0 },
          { m: 'Odunun yanması', g: 1 }, { m: 'Tuzun suda çözünmesi', g: 0 }, { m: 'Meyvenin çürümesi', g: 1 },
          { m: 'Hamurun mayalanması', g: 1 }, { m: 'Suyun buharlaşması', g: 0 }],
        hint: 'Gaz ya da renk değişimi tek başına kanıt değil. Sor: sonunda başka bir madde oluştu mu?',
        why: 'Paslanma, yanma, çürüme ve mayalanmada yeni madde oluşur: kimyasal. Kırılma, çözünme, buharlaşma ve süblimleşmede maddenin kimliği aynı kalır: fiziksel.' } },
    { t: 'Kimyasal tepkimede ne korunur?',
      steps: [
        { s: 'Kimyasal değişimlere kimyasal tepkime denir. Tepkimeye girenler ürünlere dönüşür. Bileşiklerin özellikleri, onu oluşturan elementlerden farklıdır.',
          h: '<div class="an-ex"><span class="an-l">sodyum (parlak metal) + klor (zehirli gaz) → yemek tuzu (beyaz katı)</span></div>' },
        { s: 'Tepkimede toplam kütle korunur. Atomların türü ve sayısı da korunur. Ama molekül sayısı değişebilir.',
          h: '<table class="an-tbl"><tr><th>Korunan</th><th>Değişebilen</th></tr><tr><td>toplam kütle, atomların türü ve sayısı</td><td>maddelerin kimliği (her zaman), molekül sayısı, hâl, renk, hacim</td></tr></table>' },
        { s: 'Hidrojenin yanmasına bakalım: iki hidrojen ve bir oksijen molekülü, yani üç molekül girer; iki su molekülü çıkar. Molekül sayısı azaldı ama atomlar aynı.',
          h: '<div class="an-ex"><span class="an-l">2 H₂ + O₂ → 2 H₂O</span><span class="an-l">3 molekül → 2 molekül · 4 H ve 2 O atomu korundu</span></div>' },
        { s: 'Bir tuzak: ağzı açık kapta sirkeye kabartma tozu ekleyince terazi azalır. Bu, kütle korunmadı demek değil; oluşan gaz havaya karıştı.',
          h: '<div class="an-trap">Açık kapta terazi azaldı ≠ kütle korunmadı. Aynı deney <b>ağzı kapalı</b> kapta yapılırsa değer değişmez.</div>' },
        { s: 'LGS’de sık çıkan bir kalıp: ürünlerdeki her atom girenlerden gelir. Bir madde oksijenle yanıp karbondioksit ve su veriyorsa, karbon ve hidrojen o maddeden gelmiştir.' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Aşağıdakilerden hangisi bir <b>kimyasal değişimdir</b>?</p>',
        c: ['Katı iyotun ısıtılınca mor renkli gaza dönüşmesi', 'Şekerin suda çözünmesi', 'Sütün mayalanarak yoğurda dönüşmesi', 'Buzun erimesi'], a: 'C',
        hint: 'Hangisinde yeni bir madde oluşuyor? Renk değişimi tek başına yetmez.',
        why: 'Süt mayalanınca özellikleri farklı yeni bir madde, yoğurt oluşur; bu kimyasal değişimdir. İyotun gaza dönüşmesi süblimleşme, çözünme ve erime ise fiziksel değişimdir.' },
      steps: [{ s: 'Şimdi değişimleri ayırma sırası sende. Yeni madde oluşan hangisi?' }] },

    { t: 'Asitler ve bazlar',
      base: '<table class="an-tbl"><tr><th></th><th>Asit</th><th>Baz</th></tr>' +
        '<tr class="rv a1"><td>Suda verdiği iyon</td><td>H⁺</td><td>OH⁻</td></tr>' +
        '<tr class="rv a2"><td>pH</td><td>7’den küçük</td><td>7’den büyük</td></tr>' +
        '<tr class="rv a3"><td>Tat, his</td><td>ekşi</td><td>acı, kaygan</td></tr>' +
        '<tr class="rv a4"><td>Turnusol</td><td>mavi → kırmızı</td><td>kırmızı → mavi</td></tr>' +
        '<tr class="rv a5"><td>Örnek</td><td>limon, sirke, mide asidi, gazlı içecek</td><td>sabun, deterjan, çamaşır suyu, diş macunu, kabartma tozu</td></tr></table>',
      steps: [
        { s: 'Şimdi asit ve bazlara geçelim. Asitler suda hidrojen iyonu, bazlar hidroksit iyonu oluşturur.', on: '.a1' },
        { s: 'Asitlerin pH değeri 7’den küçük, bazlarınki 7’den büyüktür.', v: 'Asitlerin pe ha değeri yediden küçük, bazlarınki yediden büyüktür.', on: '.a2' },
        { s: 'Asitler ekşi, bazlar acıdır ve ele kayganlık hissi verir. Ama laboratuvarda asla tadına bakılmaz, elle dokunulmaz.', on: '.a3' },
        { s: 'Turnusol kâğıdı işini kolaylaştırır: asit mavi turnusolü kırmızı, baz kırmızı turnusolü mavi yapar.', on: '.a4' },
        { s: 'Limon, sirke ve mide asidi asittir. Sabun, deterjan, çamaşır suyu ve kabartma tozu bazdır. Sulu çözeltileri iyon içerdiği için elektriği iletir.', on: '.a5' },
        { s: 'Bir tuzak: formülünde hidrojen olan her madde asit değildir. Amonyak suda hidroksit iyonu oluşturan bir bazdır.',
          h: '<table class="an-tbl"><tr><th>Formül</th><th>Yaygın adı</th><th>Sınıfı</th></tr><tr><td>HCl</td><td>tuz ruhu</td><td>asit</td></tr><tr><td>H₂SO₄</td><td>zaç yağı</td><td>asit</td></tr><tr><td>HNO₃</td><td>kezzap</td><td>asit</td></tr><tr><td>NaOH</td><td>sud kostik</td><td>baz</td></tr><tr><td>Ca(OH)₂</td><td>sönmüş kireç</td><td>baz</td></tr><tr><td><b>NH₃</b></td><td>amonyak</td><td><b>baz</b></td></tr></table>' }
      ] },

    { t: 'Ele: bazın özelliği değil',
      steps: [{ s: 'Asit ile bazı karıştırmayalım. Aşağıdakilerden bazların özelliği olmayanları ele.' }],
      ia: { tip: 'eleme', q: '<p><b>Bazların özelliği olmayanları</b> ele.</p>',
        ogeler: ['Tadı acıdır', 'Ele kayganlık hissi verir', 'Mavi turnusolü kırmızı yapar', 'pH değeri 7’den büyüktür', 'Suda hidrojen iyonu oluşturur', 'Sulu çözeltisi elektriği iletir'],
        ele: [2, 4],
        hint: 'İki özellik asitlere ait. Elektrik iletimi ise iyon içeren her sulu çözeltide görülür.',
        why: 'Mavi turnusolü kırmızı yapmak ve suda hidrojen iyonu oluşturmak asitlerin özelliğidir. Baz kırmızı turnusolü mavi yapar, suda hidroksit iyonu oluşturur; asit de baz da sulu çözeltide elektriği iletir.' } },
    { t: 'pH cetveli ve ayraçlar',
      base: "<svg class=\"an-svg\" viewBox=\"0 0 340 130\" role=\"img\" aria-label=\"pH cetveli 0 ile 14 arası\"><rect x=\"12\" y=\"40\" width=\"21\" height=\"30\" fill=\"#dc2626\"/><text x=\"22\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">0</text><rect x=\"33\" y=\"40\" width=\"21\" height=\"30\" fill=\"#ea580c\"/><text x=\"43\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">1</text><rect x=\"54\" y=\"40\" width=\"21\" height=\"30\" fill=\"#f97316\"/><text x=\"64\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">2</text><rect x=\"75\" y=\"40\" width=\"21\" height=\"30\" fill=\"#f59e0b\"/><text x=\"85\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">3</text><rect x=\"96\" y=\"40\" width=\"21\" height=\"30\" fill=\"#eab308\"/><text x=\"106\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">4</text><rect x=\"117\" y=\"40\" width=\"21\" height=\"30\" fill=\"#facc15\"/><text x=\"127\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">5</text><rect x=\"138\" y=\"40\" width=\"21\" height=\"30\" fill=\"#a3e635\"/><text x=\"148\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">6</text><rect x=\"159\" y=\"40\" width=\"21\" height=\"30\" fill=\"#22c55e\"/><text x=\"169\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">7</text><rect x=\"180\" y=\"40\" width=\"21\" height=\"30\" fill=\"#14b8a6\"/><text x=\"190\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">8</text><rect x=\"201\" y=\"40\" width=\"21\" height=\"30\" fill=\"#06b6d4\"/><text x=\"211\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">9</text><rect x=\"222\" y=\"40\" width=\"21\" height=\"30\" fill=\"#3b82f6\"/><text x=\"232\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">10</text><rect x=\"243\" y=\"40\" width=\"21\" height=\"30\" fill=\"#6366f1\"/><text x=\"253\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">11</text><rect x=\"264\" y=\"40\" width=\"21\" height=\"30\" fill=\"#7c3aed\"/><text x=\"274\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">12</text><rect x=\"285\" y=\"40\" width=\"21\" height=\"30\" fill=\"#9333ea\"/><text x=\"295\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">13</text><rect x=\"306\" y=\"40\" width=\"21\" height=\"30\" fill=\"#a21caf\"/><text x=\"316\" y=\"88\" font-size=\"11\" text-anchor=\"middle\">14</text><g class=\"rv h1\"><line x1=\"169.5\" y1=\"30\" x2=\"169.5\" y2=\"76\" stroke=\"#fff\" stroke-width=\"3\"/><text x=\"169.5\" y=\"24\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"700\">nötr (saf su)</text></g><g class=\"rv h2\"><path d=\"M150 108 L20 108\" class=\"st2\" stroke-width=\"3\"/><path d=\"M30 101 L18 108 L30 115\" class=\"st2\" stroke-width=\"3\"/><text x=\"85\" y=\"126\" font-size=\"12\" text-anchor=\"middle\">asitlik artar</text></g><g class=\"rv h3\"><path d=\"M190 108 L320 108\" class=\"st\" stroke-width=\"3\"/><path d=\"M310 101 L322 108 L310 115\" class=\"st\" stroke-width=\"3\"/><text x=\"255\" y=\"126\" font-size=\"12\" text-anchor=\"middle\">bazlık artar</text></g></svg>",
      steps: [
        { s: 'pH cetveli 0’dan 14’e kadar gider. Tam ortadaki 7 nötrdür; saf su gibi.', v: 'Pe ha cetveli sıfırdan on dörde kadar gider. Tam ortadaki yedi nötrdür; saf su gibi.', on: '.h1' },
        { s: 'pH 7’den ne kadar küçükse asitlik o kadar fazladır.', v: 'Pe ha yediden ne kadar küçükse asitlik o kadar fazladır.', on: '.h2' },
        { s: 'pH 7’den ne kadar büyükse bazlık o kadar fazladır.', v: 'Pe ha yediden ne kadar büyükse bazlık o kadar fazladır.', on: '.h3' },
        { s: 'Asit ve bazı ayırmak için ayraç kullanırız. Ayraç, asitte ve bazda farklı renk alan maddedir. Kırmızı lahana suyu gibi doğal ayraçlar da vardır.',
          h: '<table class="an-tbl"><tr><th>Ayraç</th><th>Asitte</th><th>Bazda</th></tr><tr><td>Turnusol</td><td>kırmızı</td><td>mavi</td></tr><tr><td>Fenolftalein</td><td>renksiz</td><td>pembe</td></tr><tr><td>Metil oranj</td><td>kırmızı</td><td>sarı</td></tr><tr><td>Kırmızı lahana suyu</td><td>pembe-kırmızı</td><td>mavi-yeşil</td></tr></table>' },
        { s: 'Güzel haber: LGS ayraç renklerini genellikle soruda verir. Ezberden değil, verilen bilgiye göre okursun.' }
      ] },

    { t: 'Nötrleşme ve büyük tuzak',
      steps: [
        { s: 'Asit ile baz karışınca birbirlerinin etkisini azaltır. Bu tepkimeye nötrleşme denir.',
          h: '<div class="an-rule"><b>Asit + Baz → Tuz + Su</b></div>' },
        { s: 'Asitli bir çözeltiye baz eklendikçe pH artarak 7’ye yaklaşır. Bazik çözeltiye asit eklendikçe pH azalarak 7’ye yaklaşır.', v: 'Asitli bir çözeltiye baz eklendikçe pe ha artarak yediye yaklaşır. Bazik çözeltiye asit eklendikçe pe ha azalarak yediye yaklaşır.' },
        { s: 'Günlük hayatta: mide yanınca bazik mide ilacı içmek, karınca ısırığına karbonatlı su sürmek, asitleşmiş toprağa kireç atmak.' },
        { s: 'Ve şimdi en sık düşülen tuzak. Ayraç rengi bir çözeltinin asit mi baz mı olduğunu söyler. Ama iki bazdan hangisinin pH’ı büyük, bunu söylemez!',
          v: 'Ve şimdi en sık düşülen tuzak. Ayraç rengi bir çözeltinin asit mi baz mı olduğunu söyler. Ama iki bazdan hangisinin pe ha değeri büyük, bunu söylemez!',
          h: '<div class="an-trap">Aynı renk alan iki çözeltinin (iki asit ya da iki baz) pH sırası <b>bilinemez</b>. Kesin olan: asidin pH’ı bazınkinden küçüktür.</div>' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>Bir ayraç asitlerde <b>kırmızı</b>, bazlarda <b>sarı</b> renk alıyor. Ayraç K, L ve M çözeltilerine damlatılınca <b>K kırmızı</b>, <b>L ve M sarı</b> oluyor.</p><p>I. K’nin pH değeri L’ninkinden küçüktür.<br>II. L’nin pH değeri M’ninkinden büyüktür.<br>III. M’nin pH değeri 7’den büyüktür.</p><p>yargılarından hangileri <b>kesinlikle doğrudur</b>?</p>',
        c: ['Yalnız I', 'I ve III', 'II ve III', 'I, II ve III'], a: 'B',
        hint: 'K asit, L ve M baz. İki bazın renkleri aynıysa hangisinin pH’ı büyük, bunu bilebilir misin?',
        hintV: 'K asit, L ve M baz. İki bazın renkleri aynıysa hangisinin pe ha değeri büyük, bunu bilebilir misin?',
        why: 'K asit (pH < 7), L ve M baz (pH > 7). Bu yüzden I ve III kesin. L ile M ikisi de baz olduğu için pH sırası bilinemez; II kesin değil.',
        whyV: 'K asit, pe ha değeri yediden küçük. L ve M baz, pe ha değerleri yediden büyük. Bu yüzden birinci ve üçüncü yargı kesin. L ile M ikisi de baz olduğu için sıraları bilinemez; ikinci yargı kesin değil.' },
      steps: [{ s: 'Kesinlikle kalıbında bir yargı sorusu. Her yargı için kesin mi, olabilir mi diye sor.' }] },

    { t: 'Asitlerin, bazların etkisi ve asit yağmuru',
      steps: [
        { s: 'Asitler çinko, demir gibi metalleri aşındırır ve hidrojen gazı çıkar. Bu yüzden asitler metal kaplarda değil, cam ya da plastik kaplarda saklanır.' },
        { s: 'Asitler mermeri de aşındırır. Mermer tezgâha limon ya da sirke dökülmemelidir. Bazlar ise yağları çözer; sabun ve deterjan bu yüzden temizler.' },
        { s: 'Temizlikte güvenlik çok önemli: ürünler birbirine karıştırılmaz. Çamaşır suyu ile tuz ruhu karışınca zehirli klor gazı çıkar.',
          h: '<div class="an-trap">Çamaşır suyu + tuz ruhu → <b>zehirli klor gazı</b>. Etiketi oku, eldiven kullan, ortamı havalandır.</div>' },
        { s: 'Fosil yakıtlar yakılınca havaya kükürt dioksit ve azot oksitler karışır. Bunlar bulutlardaki suyla asit oluşturur ve asit yağmuru yağar.',
          h: '<div class="an-ex"><span class="an-l">Neden: fabrika, santral ve taşıtlarda fosil yakıt yanması</span><span class="an-l">Zarar: ağaçlar, göller, tarihi mermer eserler, metal yapılar</span><span class="an-l">Önlem: baca filtresi, doğal gaz, yenilenebilir enerji, toplu taşıma</span></div>' },
        { s: 'Normal yağmur bile havadaki karbondioksit yüzünden hafif asidiktir. Asit yağmurunun pH’ı bundan daha düşüktür.', v: 'Normal yağmur bile havadaki karbondioksit yüzünden hafif asidiktir. Asit yağmurunun pe ha değeri bundan daha düşüktür.' }
      ] },

    { t: 'Doğru mu, yanlış mı: asitler ve yağmur',
      steps: [{ s: 'Günlük hayattaki tuzakları tarayalım. Her ifadeye doğru ya da yanlış de.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Her ifadeye karar ver.</p>',
        ifadeler: [
          { m: 'Asitler metal kaplarda güvenle saklanabilir.', d: false, a: 'Asit metali aşındırır; cam ya da plastik kap kullanılır.' },
          { m: 'Mermer tezgâha dökülen limon, tezgâhı aşındırır.', d: true, a: 'Asitler mermeri aşındırır.' },
          { m: 'Kirlilik olmayan yerde yağmur suyunun pH değeri tam 7’dir.', d: false, a: 'Havadaki karbondioksit yüzünden hafif asidiktir.' },
          { m: 'Çamaşır suyu ile tuz ruhu karıştırılırsa daha iyi temizler.', d: false, a: 'Zehirli klor gazı çıkar; ürünler karıştırılmaz.' },
          { m: 'Asit yağmurunun başlıca nedeni fosil yakıtların yanmasıdır.', d: true, a: 'Kükürt dioksit ve azot oksitler suyla asit oluşturur.' }],
        hint: 'Asitlerin metale ve mermere etkisini, yağmur suyunda havadan ne çözündüğünü düşün.',
        why: 'Asitler metali ve mermeri aşındırır; temizlik ürünleri karıştırılmaz. Normal yağmur bile hafif asidiktir, asit yağmurunu ise fosil yakıtlardan çıkan gazlar oluşturur.' } },
    { t: 'Isı ve sıcaklık',
      steps: [
        { s: 'Ünitenin son bölümü ısı. Önce iki kavramı ayıralım: ısı, sıcaklık farkı yüzünden aktarılan enerjidir. Sıcaklık ise taneciklerin ortalama hareket enerjisinin göstergesidir.',
          h: '<table class="an-tbl"><tr><th>Isı</th><th>Sıcaklık</th></tr><tr><td>aktarılan enerji, birimi joule ya da kalori</td><td>termometreyle ölçülür, birimi °C</td></tr></table>' },
        { s: 'Isı her zaman sıcak olandan soğuk olana akar. Sıcaklıklar eşitlenince akış durur; buna ısıl denge denir.' },
        { s: 'Bir maddenin aldığı ısı üç şeye bağlıdır: kütlesine, sıcaklığının ne kadar değiştiğine ve maddenin cinsine.',
          h: '<div class="an-grid"><div><b>Kütle</b>2 katı kütle → 2 katı ısı</div><div><b>Sıcaklık değişimi</b>çok değişirse çok ısı</div><div><b>Öz ısı</b>maddenin cinsine özgü</div></div>' },
        { s: 'Öz ısı, bir gram maddenin sıcaklığını bir derece artırmak için gereken ısıdır. Suyun öz ısısı büyüktür; bu yüzden su geç ısınır, geç soğur.' },
        { s: 'Deneylerde özdeş ısıtıcılar eşit sürede eşit ısı verir. Yani ısıtma süresi, verilen ısının ölçüsüdür.' },
        { s: 'Çok dikkat et: ısının akış yönünü kütle ya da öz ısı değil, yalnızca sıcaklık farkı belirler. Sıcaklıkları eşit iki su karışırsa ısı akışı olmaz.',
          h: '<div class="an-trap">Isı akış yönü = <b>yalnızca sıcaklık farkı</b>. Eşit ısı alan iki sudan kütlesi büyük olan daha az ısınır.</div>' }
      ] },

    { t: 'Kaydır: ısıtma süresi',
      steps: [{ s: 'Isının neye bağlı olduğunu deneyelim. Özdeş ısıtıcıyla 200 gram su 4 dakikada 10 derece ısınıyor. 400 gram aynı su, aynı ısıtıcıyla 10 derece ısınmak için kaç dakika ısıtılmalı?' }],
      ia: { tip: 'kaydir', q: '<p>Özdeş ısıtıcıyla 200 g su 4 dakikada 10 °C ısınıyor. <b>400 g</b> su aynı ısıtıcıyla 10 °C ısınmak için kaç dakika ısıtılmalı?</p>',
        min: 0, max: 16, adim: 1, cevap: 8, tol: 0, birim: ' dk', etiket: [0, 4, 8, 12, 16],
        hint: 'Özdeş ısıtıcıda süre, verilen ısının ölçüsüdür. Kütle iki katına çıkınca aynı sıcaklık artışı için gereken ısı ne olur?',
        why: 'Aynı madde ve aynı sıcaklık artışında gereken ısı kütleyle orantılıdır. Kütle iki katı, ısı iki katı; özdeş ısıtıcıyla süre de iki katı, yani 8 dakika.',
        whyV: 'Aynı madde ve aynı sıcaklık artışında gereken ısı kütleyle orantılıdır. Kütle iki katı olunca ısı da iki katı olur; özdeş ısıtıcıyla süre de iki katına, yani sekiz dakikaya çıkar.' } },
    { t: 'Öz ısı: aynı ısı, farklı artış',
      base: '<svg class="an-svg" viewBox="0 0 340 190" role="img" aria-label="Eşit kütlede su ve zeytinyağı özdeş ısıtıcılarla ısıtılıyor: 5 dakikada su 20 dereceden 30 dereceye, zeytinyağı yaklaşık 40 dereceye çıkıyor">' +
        '<line x1="44" y1="64" x2="312" y2="64" class="ln" stroke-dasharray="3 4" opacity="0.6"/><line x1="44" y1="96" x2="312" y2="96" class="ln" stroke-dasharray="3 4" opacity="0.6"/><line x1="44" y1="128" x2="312" y2="128" class="ln" stroke-dasharray="3 4" opacity="0.6"/>' +
        '<line x1="44" y1="160" x2="316" y2="160" class="ln" stroke-width="2"/><line x1="44" y1="22" x2="44" y2="160" class="ln" stroke-width="2"/>' +
        '<text x="38" y="68" font-size="11" text-anchor="end" class="mut">40</text><text x="38" y="100" font-size="11" text-anchor="end" class="mut">30</text><text x="38" y="132" font-size="11" text-anchor="end" class="mut">20</text><text x="48" y="18" font-size="11" class="mut">sıcaklık (°C)</text>' +
        '<text x="44" y="176" font-size="11" text-anchor="middle" class="mut">0</text><text x="96" y="176" font-size="11" text-anchor="middle" class="mut">1</text><text x="148" y="176" font-size="11" text-anchor="middle" class="mut">2</text><text x="200" y="176" font-size="11" text-anchor="middle" class="mut">3</text><text x="252" y="176" font-size="11" text-anchor="middle" class="mut">4</text><text x="304" y="176" font-size="11" text-anchor="middle" class="mut">5</text><text x="334" y="176" font-size="11" text-anchor="end" class="mut">dk</text>' +
        '<circle cx="44" cy="128" r="4.5" class="acc rv z1"/>' +
        '<path d="M44 128 L304 96" class="st2 dr z2" stroke-width="3.5"/><text x="300" y="88" font-size="12" font-weight="700" text-anchor="end" class="rv z2">su</text>' +
        '<path d="M44 128 L304 64" class="st dr z3" stroke-width="3.5"/><text x="250" y="62" font-size="12" font-weight="700" text-anchor="end" class="rv z3">zeytinyağı</text>' +
        '<g class="rv z4"><circle cx="174" cy="96" r="4.5" class="acc"/><line x1="174" y1="100" x2="174" y2="160" class="ln" stroke-dasharray="4 3"/><text x="180" y="144" font-size="11" class="acc">yağ: 2,5 dk</text><circle cx="304" cy="96" r="4.5" class="acc"/><text x="300" y="116" font-size="11" text-anchor="end" class="acc">su: 5 dk</text></g></svg>',
      steps: [
        { s: 'Isınma ısısını yani öz ısıyı bir deneyle görelim. Eşit kütlede su ve zeytinyağı, özdeş ısıtıcılarla ısıtılıyor. İkisi de 20 derecede başlıyor.', on: '.z1' },
        { s: '5 dakikada su 20 dereceden 30 dereceye çıkıyor.', v: 'Beş dakikada su yirmi dereceden otuz dereceye çıkıyor.', on: '.z2', w: 700 },
        { s: 'Zeytinyağı aynı 5 dakikada yaklaşık 40 dereceye çıkıyor. Sıcaklığı, suyunkinin yaklaşık 2 katı arttı.', v: 'Zeytinyağı aynı beş dakikada yaklaşık kırk dereceye çıkıyor. Sıcaklığı, suyunkinin yaklaşık iki katı arttı.', on: '.z3', w: 700 },
        { s: 'İkisi eşit ısı aldı, çünkü ısıtıcılar özdeş ve süre aynı. Eşit kütleye eşit ısı verilince sıcaklığı az artan maddenin öz ısısı büyüktür.',
          h: '<div class="an-rule"><b>Eşit kütle + eşit ısı:</b> sıcaklığı <b>az</b> artanın öz ısısı <b>büyük</b>. Grafikte eğimi az olan doğru, öz ısısı büyük maddedir.</div>' },
        { s: 'Tersinden bakalım: ikisini de 30 dereceye çıkarmak için zeytinyağına 2,5, suya 5 dakika gerekir. Öz ısısı büyük su, aynı artış için daha çok ısı alır.',
          v: 'Tersinden bakalım: ikisini de otuz dereceye çıkarmak için zeytinyağına iki buçuk, suya beş dakika gerekir. Öz ısısı büyük su, aynı artış için daha çok ısı alır.', on: '.z4' },
        { s: 'Su geç ısınır, geç soğur. Bu yüzden kıyıda gece ile gündüz arasındaki sıcaklık farkı azdır; soğuk gecede seraya konan su kapları da çevresine ısı verir.' }
      ] },
    { t: 'Grafik sorusunda üç tuzak',
      steps: [
        { s: 'LGS tarzı bir örnek: eşit kütleli K ve L sıvıları özdeş ısıtıcılarla 6 dakika ısıtılıyor. K 20 °C’tan 50 °C’a, L 40 °C’tan 55 °C’a çıkıyor.',
          v: 'LGS tarzı bir örnek: eşit kütleli K ve L sıvıları özdeş ısıtıcılarla altı dakika ısıtılıyor. K yirmi dereceden elli dereceye, L kırk dereceden elli beş dereceye çıkıyor.',
          h: '<div class="an-ex"><span class="an-l rv y1">Isı: özdeş ısıtıcı, aynı süre → K ve L <b>eşit ısı</b> aldı</span><span class="an-l rv y2">Sıcaklık değişimi: K: 50 − 20 = 30 °C · L: 55 − 40 = 15 °C</span><span class="an-l rv y3">L yarı kadar ısındı → <b>L’nin öz ısısı büyük</b> (K’ninkinin 2 katı)</span></div>' },
        { s: 'Önce ısıya bak: ısıtıcılar özdeş ve ikisi de 6 dakika çalıştı. Demek ki iki sıvı eşit ısı aldı.', v: 'Önce ısıya bak: ısıtıcılar özdeş ve ikisi de altı dakika çalıştı. Demek ki iki sıvı eşit ısı aldı.', on: '.y1' },
        { s: 'Sonra son sıcaklığa değil, sıcaklık değişimine bak. K 30 derece, L 15 derece ısındı.', v: 'Sonra son sıcaklığa değil, sıcaklık değişimine bak. K otuz derece, L on beş derece ısındı.', on: '.y2' },
        { s: 'Eşit kütle, eşit ısı ve yarı kadar artış: L’nin öz ısısı büyüktür. Son sıcaklığı yüksek diye L’nin kolay ısındığını sanma!', on: '.y3' },
        { s: 'Grafik sorularındaki üç tuzağı tabloda topladık.',
          h: '<table class="an-tbl"><tr><th>Tuzak</th><th>Doğrusu</th></tr><tr><td>Son sıcaklığı yüksek olan kolay ısınır.</td><td>Sıcaklık <b>değişimine</b> bak.</td></tr><tr><td>Sıcaklığı az artan az ısı almıştır.</td><td>Özdeş ısıtıcı ve aynı süre: ısılar <b>eşit</b>.</td></tr><tr><td>Kütleler verilmese de öz ısılar karşılaştırılır.</td><td>Kütle bilinmiyorsa eğimden <b>karar verilemez</b>.</td></tr></table>' },
        { s: 'Son tuzağa örnek: aynı sudan 100 gram ile 200 gramı aynı ısıtıcıyla ısıtırsan 200 gram yavaş ısınır. Öz ısıları aynıdır; fark kütleden gelir.',
          v: 'Son tuzağa örnek: aynı sudan yüz gram ile iki yüz gramı aynı ısıtıcıyla ısıtırsan iki yüz gram yavaş ısınır. Öz ısıları aynıdır; fark kütleden gelir.' }
      ] },
    { t: 'Doğru mu, yanlış mı: ısınma grafiği',
      steps: [{ s: 'Şimdi sıra sende. Grafikteki üç sıvının sıcaklık değişimlerini bul ve her ifadeye karar ver.' }],
      ia: { tip: 'dogruyanlis', q: '<p>Eşit kütleli K, L ve M sıvıları özdeş ısıtıcılarla aynı anda ısıtılıyor; hiçbiri hâl değiştirmiyor.</p>' +
          '<svg class="an-svg" viewBox="0 0 310 172" role="img" aria-label="6 dakikada K 10 dereceden 40 dereceye, L 20 dereceden 35 dereceye, M 35 dereceden 45 dereceye çıkıyor">' +
          '<line x1="40" y1="25" x2="282" y2="25" class="ln" stroke-dasharray="3 4" opacity="0.6"/><line x1="40" y1="50" x2="282" y2="50" class="ln" stroke-dasharray="3 4" opacity="0.6"/><line x1="40" y1="75" x2="282" y2="75" class="ln" stroke-dasharray="3 4" opacity="0.6"/><line x1="40" y1="100" x2="282" y2="100" class="ln" stroke-dasharray="3 4" opacity="0.6"/><line x1="40" y1="125" x2="282" y2="125" class="ln" stroke-dasharray="3 4" opacity="0.6"/>' +
          '<line x1="40" y1="150" x2="290" y2="150" class="ln" stroke-width="2"/><line x1="40" y1="12" x2="40" y2="150" class="ln" stroke-width="2"/>' +
          '<text x="34" y="29" font-size="11" text-anchor="end" class="mut">50</text><text x="34" y="54" font-size="11" text-anchor="end" class="mut">40</text><text x="34" y="79" font-size="11" text-anchor="end" class="mut">30</text><text x="34" y="104" font-size="11" text-anchor="end" class="mut">20</text><text x="34" y="129" font-size="11" text-anchor="end" class="mut">10</text><text x="44" y="10" font-size="11" class="mut">°C</text>' +
          '<text x="40" y="166" font-size="11" text-anchor="middle" class="mut">0</text><text x="120" y="166" font-size="11" text-anchor="middle" class="mut">2</text><text x="200" y="166" font-size="11" text-anchor="middle" class="mut">4</text><text x="280" y="166" font-size="11" text-anchor="middle" class="mut">6</text><text x="306" y="166" font-size="11" text-anchor="end" class="mut">dk</text>' +
          '<path d="M40 125 L280 50" class="st" stroke-width="3"/><path d="M40 100 L280 62.5" class="st2" stroke-width="3"/><path d="M40 62.5 L280 37.5" class="st" stroke-width="3" stroke-dasharray="7 4"/>' +
          '<text x="288" y="54" font-size="13" font-weight="700">K</text><text x="288" y="68" font-size="13" font-weight="700">L</text><text x="288" y="40" font-size="13" font-weight="700">M</text></svg>',
        ifadeler: [
          { m: 'Son sıcaklığı en yüksek olan M’nin öz ısısı en küçüktür.', d: false, a: 'M yalnızca 10 °C ısındı; eşit ısıda en az ısınan M’nin öz ısısı en büyüktür.' },
          { m: 'L’nin öz ısısı K’ninkinin 2 katıdır.', d: true, a: 'K 30 °C, L 15 °C ısındı. Eşit kütle ve eşit ısıda yarı kadar ısınanın öz ısısı 2 katıdır.' },
          { m: 'Sıcaklığı en az artan M, en az ısıyı almıştır.', d: false, a: 'Özdeş ısıtıcılar aynı sürede çalıştı; üç sıvı eşit ısı aldı.' },
          { m: 'Öz ısısı en küçük olan sıvı K’dir.', d: true, a: 'En çok K ısındı (30 °C); eşit ısıda en çok ısınanın öz ısısı en küçüktür.' }],
        hint: 'Her sıvı için son sıcaklıktan ilk sıcaklığı çıkar. Isıtıcılar özdeş ve süre aynıysa sıvıların aldığı ısılar nasıldır?',
        why: 'K 30, L 15, M 10 °C ısındı ve üçü eşit ısı aldı. Öz ısı sırası M > L > K. Tuzak: son sıcaklığa bakmak ya da az ısınanın az ısı aldığını sanmak.',
        whyV: 'K otuz, L on beş, M on derece ısındı ve üçü eşit ısı aldı. Öz ısı sırası: M, L’den; L de K’den büyük. Tuzak: son sıcaklığa bakmak ya da az ısınanın az ısı aldığını sanmak.' } },
    { t: 'Hâl değişimi grafiği',
      base: '<svg class="an-svg" viewBox="0 0 340 190" role="img" aria-label="Isınma grafiği: hâl değişirken sıcaklık sabit kalır">' +
        '<line x1="30" y1="165" x2="330" y2="165" class="ln" stroke-width="2"/><line x1="30" y1="15" x2="30" y2="165" class="ln" stroke-width="2"/>' +
        '<text x="300" y="182" font-size="11" class="mut">zaman</text><text x="36" y="14" font-size="11" class="mut">sıcaklık</text>' +
        '<path d="M40 150 L100 110" class="st dr k1" stroke-width="3"/><path d="M100 110 L170 110" class="st2 dr k2" stroke-width="4"/>' +
        '<path d="M170 110 L215 65" class="st dr k3" stroke-width="3"/><path d="M215 65 L295 65" class="st2 dr k4" stroke-width="4"/><path d="M295 65 L325 40" class="st dr k4" stroke-width="3"/>' +
        '<text x="78" y="146" font-size="11" class="rv k1">katı</text>' +
        '<text x="135" y="102" font-size="11" text-anchor="middle" class="rv k2">erime</text><text x="135" y="128" font-size="10" text-anchor="middle" class="mut rv k2">katı + sıvı</text>' +
        '<text x="178" y="80" font-size="11" class="rv k3">sıvı</text>' +
        '<text x="255" y="57" font-size="11" text-anchor="middle" class="rv k4">kaynama</text><text x="255" y="82" font-size="10" text-anchor="middle" class="mut rv k4">sıvı + gaz</text>' +
        '' +
        '<text x="200" y="150" font-size="11" text-anchor="middle" class="acc rv k5">ısıtıcı açık: ısı alınıyor!</text></svg>',
      steps: [
        { s: 'Şimdi bir katıyı ısıtıp sıcaklığını zamana göre çizelim. Başta katı ısınır, sıcaklığı artar.', on: '.k1' },
        { s: 'Erime sıcaklığına gelince bir şey oluyor: çizgi yataylaşıyor. Madde erirken sıcaklığı sabit kalıyor; bu sırada katı ve sıvı bir arada.', on: '.k2' },
        { s: 'Tamamen eriyince sıvı ısınmaya başlar. Kaynama sıcaklığına gelince yine yatay bir bölüm görürüz.', on: '.k3,.k4' },
        { s: 'En sık yapılan hata: sıcaklık sabit, öyleyse ısı alışverişi yok demek. Yanlış! Isıtıcı çalıştıkça madde ısı alır; bu ısı tanecikler arası çekimi yenmeye harcanır.', on: '.k5' },
        { s: 'Erime sıcaklığı donma sıcaklığına, kaynama sıcaklığı yoğuşma sıcaklığına eşittir. Bu sıcaklıklar maddeyi tanıtır ve kütleye bağlı değildir.' },
        { s: 'Kütle artarsa ne olur? Aynı ısıtıcıyla madde erime sıcaklığına daha geç ulaşır ve erime daha uzun sürer. Ama erime sıcaklığı aynı kalır.',
          h: '<div class="an-rule"><b>Kütle ↑</b> → ısınma ve hâl değişimi süresi ↑ · <b>hâl değiştirme sıcaklığı değişmez</b></div>' }
      ] },

    { t: 'Boşluk: erirken ne olur?',
      steps: [{ s: 'Grafikteki yatay bölümü kendi cümlenle anlat. Boşlukları doğru kartlarla doldur.' }],
      ia: { tip: 'bosluk', q: '<p>Saf bir katı özdeş ısıtıcıyla ısıtılıyor. Cümleleri tamamla.</p>',
        metin: 'Erime sırasında sıcaklık [_] ve madde ısı [_].<br>Kütle artarsa erime süresi [_].',
        secenek: ['sabit kalır', 'artar', 'alır', 'verir', 'uzar', 'kısalır'], cevap: ['sabit kalır', 'alır', 'uzar'],
        hint: 'Isıtıcı erime sırasında da çalışıyor. Bu ısı sıcaklığı artırmıyorsa nereye gidiyor?',
        why: 'Erirken sıcaklık sabit kalır ama madde ısı almaya devam eder; ısı tanecikler arası çekimi yenmeye harcanır. Kütle artınca erime uzar, erime sıcaklığı ise değişmez.' } },
    { t: 'Günlük hayatta hâl değişimi',
      steps: [
        { s: 'Hâl değişirken madde ya ısı alır ya da ısı verir. Isı alan madde çevresini serinletir, ısı veren madde çevresini ısıtır.',
          h: '<table class="an-tbl"><tr><th>Madde ısı alır, çevre serinler</th><th>Madde ısı verir, çevre ısınır</th></tr><tr><td>kolonyanın eli serinletmesi</td><td>meyve deposuna su dolu kap konması</td></tr><tr><td>ateşli hastaya ıslak bez</td><td>don tehlikesinde meyveye su püskürtmek</td></tr><tr><td>denizden çıkınca üşümek</td><td>kar yağarken havanın ılıması</td></tr><tr><td>buz eklenen içeceğin soğuması</td><td>banyoda aynada buğu</td></tr></table>' },
        { s: 'Kolonya ve denizden çıkınca üşüme buharlaşma örneği. Buharlaşan su vücudumuzdan ısı alır.' },
        { s: 'Kışın meyve deposuna su dolu kaplar konur. Su donarken ısı verir, meyveler donmaz.' },
        { s: 'Bir tuzak: kışın yollara tuz dökülmesi hâl değişiminde ısı alışverişiyle açıklanmaz. Tuzlu suyun donma sıcaklığı daha düşük olduğu içindir.',
          h: '<div class="an-trap">Yola tuz → <b>donma sıcaklığı düşer</b>. Denizden çıkıp üşümek → <b>buharlaşma</b>, erime değil.</div>' },
        { s: 'Son bir not: kimya endüstrisi ham maddeleri ilaç, plastik, boya, gübre gibi ürünlere dönüştürür. Türkiye dünya bor rezervlerinin büyük bölümüne sahiptir.' }
      ] },

    { t: 'Ara soru', cp: {
        q: '<p>m kütleli saf bir katı özdeş ısıtıcıyla ısıtılınca <b>4. dakikada</b> erimeye başlıyor ve <b>8. dakikada</b> tamamen eriyor. Aynı maddeden <b>3m</b> kütleli bir örnek aynı ilk sıcaklıktan aynı ısıtıcıyla ısıtılırsa ne olur?</p>',
        c: ['4. dakikada erimeye başlar, erime 12 dakika sürer.', '12. dakikada erimeye başlar, erime 4 dakika sürer.', '12. dakikada erimeye başlar, erime 12 dakika sürer; erime sıcaklığı değişmez.', '12. dakikada erimeye başlar, erime sıcaklığı 3 katına çıkar.'], a: 'C',
        hint: 'Kütle 3 katına çıkınca hem ısınmak hem erimek için gereken ısı 3 katına çıkar. Erime sıcaklığı kütleye bağlı mı?',
        why: 'Isınma 4 × 3 = 12 dakika sürer, madde 12. dakikada erimeye başlar. Erime de 4 × 3 = 12 dakika sürer. Erime sıcaklığı maddeye özgüdür, kütleyle değişmez.',
        whyV: 'Isınma dört çarpı üç, on iki dakika sürer; madde on ikinci dakikada erimeye başlar. Erime de on iki dakika sürer. Erime sıcaklığı maddeye özgüdür, kütleyle değişmez.' },
      steps: [{ s: 'Son ara soru! Kütle artınca hangi süreler uzar, ne aynı kalır, onu düşün.' }] }
  ]
};
