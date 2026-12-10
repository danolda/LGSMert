window.LGS = {
  version: 129,
  xpMax: 809660,          // tüm sorular 4 kez doğru çözülünce toplanan EXP (100. seviye)
  examDate: '2027-06-13', // LGS 2027 resmi tarih: 13 Haziran 2027 Pazar (MEB, 30.10.2026) https://www.meb.gov.tr/lgs-kapsamindaki-merkezi-sinavin-tarihi-belli-oldu/haber/42348/tr
  topics: {},
  past: {},
  pastDrop: ['2018-fen-2', '2018-fen-9', '2018-fen-10', '2018-din-6'], // güncel 8. sınıf programında olmadığı için çıkarılan çıkmışlar (2018 LGS eski 2010-2013 programıyla yapıldı); app.js hatırlatıcıdan temizler
  pastLoaded: {},
  meb: {},
  mebLoaded: {},
  mebSubj: { fen: 1, mat: 1, tr: 1, ink: 1, din: 1, ing: 1 }, // MEB LGS Çalışma Kitabı soruları yüklenen dersler
  mebiLoaded: {},
  mebidLoaded: {},
  mebidSubj: { tr: 1, ink: 1, din: 1, ing: 1, mat: 1, fen: 1 }, // MEBİ LGS denemeleri 2025-26 (data/meb/mebid-<ders>.js, data/meb/mebid.js); python3 tools/mebid.py üretir
  ornek24Loaded: {},
  ornek25Loaded: {},
  ornek25Subj: { ink: 1 }, // MEB LGS örnek soru kitapçıkları 2025-26: yalnız sitede olmayan sorular (data/meb/ornek25-<ders>.js); kitapçık dizini data/meb/ornek25.js; python3 tools/ornek25.py üretir
  ornek24Subj: { tr: 1, ink: 1, din: 1, ing: 1, mat: 1, fen: 1 }, // MEB LGS örnek soru kitapçıkları 2024-25 (data/meb/ornek24-<ders>.js, data/meb/ornek24.js); python3 tools/ornek24.py üretir
  mebiSubj: { din: 1, ink: 1, fen: 1, mat: 1, ing: 1, tr: 1 }, // MEBİ yaprak test soruları (data/meb/mebi-<ders>.js) yüklenen dersler; node tools/meb.js apply mebi-<ders> günceller
  alt: {},
  altLoaded: {},
  altSubj: { tr: 1, mat: 1, fen: 1, ink: 1, din: 1, ing: 1 }, // alt konu etiketleri (data/altkonu/<ders>.js): konu → { s: [[id, ad]…] müfredat sırasıyla, q: { soruAnahtarı: 's indeksleri' } }; üretici /workspace/work/altkonu/build.py
  addAlt: function (obj) { for (var k in obj) if (obj.hasOwnProperty(k)) this.alt[k] = obj[k]; },
  add: function (t) { this.topics[t.id] = t; },
  addMeb: function (obj) { for (var k in obj) if (obj.hasOwnProperty(k)) this.meb[k] = obj[k]; },
  addPast: function (obj) { for (var k in obj) if (obj.hasOwnProperty(k)) this.past[k] = obj[k]; },
  subjects: [
    {
      id: 'tr', name: 'Türkçe', icon: '📖', color: 'var(--c-tr)',
      desc: 'Sözcükten paragrafa anlam bilgisi, dil bilgisi, yazım-noktalama ve sözel mantık.',
      topics: [
        { id: 'tr-sozcuk', title: 'Sözcükte Anlam', n: 286 },
        { id: 'tr-cumle', title: 'Cümlede Anlam', n: 295 },
        { id: 'tr-paragraf', title: 'Paragrafta Anlam', n: 373 },
        { id: 'tr-paryapi', title: 'Paragrafın Yapısı ve Anlatım Teknikleri', n: 265 },
        { id: 'tr-sozelmantik', title: 'Sözel Mantık, Grafik ve Tablo Okuma', n: 284 },
        { id: 'tr-sanat', title: 'Söz Sanatları', n: 146 },
        { id: 'tr-metin', title: 'Metin Türleri', n: 152 },
        { id: 'tr-fiilimsi', title: 'Fiilimsiler', n: 210 },
        { id: 'tr-ogeler', title: 'Cümlenin Ögeleri', n: 191 },
        { id: 'tr-cati', title: 'Fiilde Çatı', n: 116 },
        { id: 'tr-cumleturu', title: 'Cümle Türleri', n: 114 },
        { id: 'tr-yazim', title: 'Yazım Kuralları', n: 155 },
        { id: 'tr-noktalama', title: 'Noktalama İşaretleri', n: 151 },
        { id: 'tr-bozukluk', title: 'Anlatım Bozuklukları', n: 120 }
      ]
    },
    {
      id: 'mat', name: 'Matematik', icon: '📐', color: 'var(--c-mat)',
      desc: '8. sınıf matematik müfredatının tüm üniteleri.',
      topics: [
        { id: 'mat-carpan', title: 'Çarpanlar ve Katlar', n: 316 },
        { id: 'mat-uslu', title: 'Üslü İfadeler', n: 326 },
        { id: 'mat-karekok', title: 'Kareköklü İfadeler', n: 349 },
        { id: 'mat-veri', title: 'Veri Analizi', n: 181 },
        { id: 'mat-olasilik', title: 'Basit Olayların Olma Olasılığı', n: 193 },
        { id: 'mat-cebir', title: 'Cebirsel İfadeler ve Özdeşlikler', n: 209 },
        { id: 'mat-denklem', title: 'Doğrusal Denklemler', n: 202 },
        { id: 'mat-esitsizlik', title: 'Eşitsizlikler', n: 152 },
        { id: 'mat-ucgen', title: 'Üçgenler', n: 159 },
        { id: 'mat-benzerlik', title: 'Eşlik ve Benzerlik', n: 129 },
        { id: 'mat-donusum', title: 'Dönüşüm Geometrisi', n: 122 },
        { id: 'mat-cisim', title: 'Geometrik Cisimler', n: 130 }
      ]
    },
    {
      id: 'fen', name: 'Fen Bilimleri', icon: '🔬', color: 'var(--c-fen)',
      desc: '8. sınıf fen bilimleri: 7 ünite.',
      topics: [
        { id: 'fen-mevsim', title: 'Mevsimler ve İklim', n: 301 },
        { id: 'fen-dna', title: 'DNA ve Genetik Kod', n: 417 },
        { id: 'fen-basinc', title: 'Basınç', n: 267 },
        { id: 'fen-madde', title: 'Madde ve Endüstri', n: 310 },
        { id: 'fen-makine', title: 'Basit Makineler', n: 191 },
        { id: 'fen-enerji', title: 'Enerji Dönüşümleri ve Çevre Bilimi', n: 193 },
        { id: 'fen-elektrik', title: 'Elektrik Yükleri ve Elektrik Enerjisi', n: 148 }
      ]
    },
    {
      id: 'ink', name: 'T.C. İnkılap Tarihi ve Atatürkçülük', icon: '🇹🇷', color: 'var(--c-ink)',
      desc: 'Mustafa Kemal’in hayatından Atatürk’ün ölümü sonrasına 7 ünite.',
      topics: [
        { id: 'ink-kahraman', title: 'Bir Kahraman Doğuyor', n: 261 },
        { id: 'ink-uyanis', title: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar', n: 315 },
        { id: 'ink-destan', title: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!', n: 201 },
        { id: 'ink-ataturkculuk', title: 'Atatürkçülük ve Çağdaşlaşan Türkiye', n: 193 },
        { id: 'ink-demokrasi', title: 'Demokratikleşme Çabaları', n: 132 },
        { id: 'ink-dispolitika', title: 'Atatürk Dönemi Türk Dış Politikası', n: 136 },
        { id: 'ink-olum', title: 'Atatürk’ün Ölümü ve Sonrası', n: 107 }
      ]
    },
    {
      id: 'din', name: 'Din Kültürü ve Ahlak Bilgisi', icon: '🕌', color: 'var(--c-din)',
      desc: '8. sınıf din kültürü ve ahlak bilgisi: 5 ünite.',
      topics: [
        { id: 'din-kader', title: 'Kader İnancı', n: 338 },
        { id: 'din-zekat', title: 'Zekât ve Sadaka', n: 291 },
        { id: 'din-hayat', title: 'Din ve Hayat', n: 216 },
        { id: 'din-ornek', title: 'Hz. Muhammed’in Örnekliği', n: 172 },
        { id: 'din-kuran', title: 'Kur’an-ı Kerim ve Özellikleri', n: 143 }
      ]
    },
    {
      id: 'ing', name: 'İngilizce', icon: '🇬🇧', color: 'var(--c-ing)',
      desc: '8. sınıf İngilizce: 10 ünite (kelime, kalıp ve okuma).',
      topics: [
        { id: 'ing-friendship', title: '1. Friendship', n: 275 },
        { id: 'ing-teen', title: '2. Teen Life', n: 249 },
        { id: 'ing-kitchen', title: '3. In the Kitchen', n: 258 },
        { id: 'ing-phone', title: '4. On the Phone', n: 165 },
        { id: 'ing-internet', title: '5. The Internet', n: 164 },
        { id: 'ing-adventures', title: '6. Adventures', n: 146 },
        { id: 'ing-tourism', title: '7. Tourism', n: 146 },
        { id: 'ing-chores', title: '8. Chores', n: 132 },
        { id: 'ing-science', title: '9. Science', n: 123 },
        { id: 'ing-natural', title: '10. Natural Forces', n: 110 }
      ]
    }
  ]
};
