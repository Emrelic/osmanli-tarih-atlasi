// celiski.tsv'de elle "GERCEK" çıkan 28 kaydı, kayıtların kaynak/ic_not alanlarından elle okunan dayanakla birleştirir.
// Kullanım: node denetim/TUTARLILIK-1223-EMRELIC/gercek28.js  → gercek28.tsv
// kaynakli: kart = taraf 1 (kart; kartsız satırda savaş kaydı / künye / kişi), madde = taraf 2. Hangi günün doğru olduğu ÖLÇÜLMEDİ.
const fs = require("fs"), path = require("path");
const rows = fs.readFileSync(path.join(__dirname, "celiski.tsv"), "utf8").split("\n").slice(1).filter(l => /\tGERCEK/.test(l)).map(l => l.split("\t"));
// [kaynakli, taraf 1 dayanağı, taraf 2 dayanağı, not]
const E = [
  ["hicbiri", "savaslar.js kaydında kaynak/ic_not yok", "devletler.js m-025154'te kaynak yok", ""],
  ["ikisi", "künye: TDV «Yedi Ada Cumhuriyeti» (21 Mart 1800)", "madde ic_not_gun: Noradounghian c. II n° 11, TDV «Yedi Ada», TDV «Korfu»; hakemli karar 2 Nisan", ""],
  ["ikisi", "künye: Cawkwell, CQ 23.1 (1973); Brandeis tezi; Enc. Italiana «Atene»", "madde: IG II² 43; Diodoros 15.28-30; Cargill 1981", "ic_not_d: kaynak sayfası açılmadı; kararname 378/7"],
  ["ikisi", "künye: Poddighe (Univ. Cagliari); Enc. Italiana", "madde: Livius.org; Justinus 9.5; Diodoros 16.89", "iki taraf da 338/7 kışını farklı yıla yazıyor"],
  ["ikisi", "künye: Treccani «Gepidi» (f'yi teyit etmiyor); ic_not_f: Britannica «Gepidae», Maenchen-Helfen 1973 (454)", "madde: Britannica «Attila» (455), WHE, Maenchen-Helfen (454)", ""],
  ["kart", "künye: kaynak 'malaka'; ic_not_gece_f: TDV 1396 (o gece yeniden okunamadı)", "devletler.js m-024269'da kaynak yok", ""],
  ["kart", "künye: kaynak 'tayland'; ic_not: t yerleşim dilimlerine uydurularak genişletildi (güne ait kaynak beyanı yok)", "devletler.js m-026455'te kaynak yok", ""],
  ["ikisi", "künye: Avalon 5 Haziran 1945 bildirisi (f içindir); t için ic_not_t: ADC ilanı 7 Ekim 1949", "madde: en.wikipedia «Allied Control Council» (tek dayanak Vikipedi)", "iki gün iki ayrı olayı tarihliyor olabilir"],
  ["ikisi", "künye: Britannica; ic_not_t: TDV esas (21 Eylül)", "madde: Britannica «Central African Republic»", ""],
  ["ikisi", "künye: NDB/ADB «Heinrich Raspe» (ADB 17, NDB 16 Şubat; ic_not beyanlı)", "madde: en.wikipedia; Britannica «Henry Raspe»", ""],
  ["ikisi", "künye: TDV «İran», «Sâsânîler» (MÖ 250)", "madde: Enc. Iranica «Arsacids ii» (yaklaşık MÖ 247); WorldHistory.org", ""],
  ["ikisi", "künye: Theobald, chinaknowledge.de (256 + 7 yıl); ic_not: zayıf, özet metniyle çelişik", "madde: Britannica «Zhou dynasty» (MÖ 256)", ""],
  ["ikisi", "künye: Taylor 2013; ic_not_gece_f: 938 sonu", "madde: Taylor 2013 (aynı eser)", "aynı kaynaktan iki yıl"],
  ["ikisi", "kişi: TDV «Kerim Han Zend» (2 Mart 1779)", "madde: Enc. Iranica «Karim Khan Zand» (1 Mart 1779)", ""],
  ["ikisi", "kart: TDV sadabad (28'i açıkça dayandıran not yok; ic_not maddenin 25 olduğunu yazıyor)", "madde: sadabad (TDV)", ""],
  ["ikisi", "kart: TDV lale-devri; ic_not: Gül 2022 başlangıcı 28 Eylül verir", "madde: patrona-isyani (TDV)", ""],
  ["ikisi", "kart: TDV patrona-isyani", "madde: patrona-isyani (TDV)", "iki taraf aynı TDV maddesini gösteriyor"],
  ["ikisi", "kart: TDV patrona-isyani, lale-devri, sadabad ve ötekiler", "madde: patrona-isyani (TDV)", "iki taraf aynı TDV maddesini gösteriyor"],
  ["ikisi", "kart: BRE «Персидский поход 1722–23» (23 Ağustos / 3 Eylül çift tarih)", "madde: TDV dagistan, derbend; BRE (çift tarih)", "kart takvim farkını anlatıyor: iki bağ bilerek konmuş, gün aynı"],
  ["ikisi", "kart: encyclopedia.com «French War of 1812» (14 Eylül - 18 Ekim)", "madde: Riasanovsky & Steinberg", ""],
  ["ikisi", "kart: EB1911 «Andrássy» (8 Ekim 1879 istifa)", "madde: Avalon, Dual Alliance (7 Ekim 1879)", "kartın günü istifa, maddenin günü Zweibund imzası: ayrı olay olabilir"],
  ["ikisi", "kart: TDV suleyman-i, rodos; tarih_metin 20 Aralık; ic_not: Doğan 21/22 Aralık", "madde: rodos (TDV); Rodos kronolojisi maddesi Vatin 21 Aralık, TDV 20 (beyanlı)", ""],
  ["ikisi", "kart: TDV bayezid-i (17 Mayıs 1395), TDV eflak (1394)", "madde: Madgearu 2023, Sırp salnameleri (10 Ekim 1394); madde kaynak alanı 'bulgaristan'", ""],
  ["ikisi", "kart: Nuti, DBI «Doria, Lamba» (7 Eylül)", "madde: Treccani EI «Curzola», DBI «Dandolo, Andrea» (8 Eylül)", ""],
  ["ikisi", "kart: TDV halil-pasa-kayserili, osman-ii (29 Eylül tasdik)", "madde: TDV dilaver-pasa (26 Eylül antlaşma); Cambridge History of Iran c.6", "tasdik ile imza ayrı işlem olabilir"],
  ["ikisi", "kart: TDV halil-pasa-kayserili (29 Eylül tasdik; yenilgi 10 Eylül)", "madde: TDV dilaver-pasa (10 Eylül savaş)", "10 Eylül savaş günü, 29 Eylül tasdik: ayrı olay (ilk elle hüküm yeniden bakılmalı)"],
  ["ikisi", "kart: Vasiliev 2018 (1 Kasım; Gerland 8 Kasım)", "madde: TDV keykavus-i (2 Kasım)", ""],
  ["madde", "kart: TDV kavalali (işgalin ayrıntısı yok); 2 Eylül için dayanak sitenin kendi misir-eyaleti künyesi (atlas referans değil)", "madde: Fondation Napoléon (31 Ağustos kapitülasyon; 2 Eylül dönüşün başlaması)", ""]
];
if (rows.length !== E.length) throw new Error("satır sayısı " + rows.length + " ≠ " + E.length);
const temiz = s => String(s).replace(/[\t\r\n]+/g, " ");
fs.writeFileSync(path.join(__dirname, "gercek28.tsv"), "no\tsinif\tkayit1\tdeger1\tkayit2\tdeger2\tkaynakli\ttaraf1_dayanak\ttaraf2_dayanak\tnot\n" +
  rows.map((r, i) => [i + 1, ...r.slice(0, 5), ...E[i]].map(temiz).join("\t")).join("\n") + "\n");
console.log(E.reduce((o, e) => (o[e[0]] = (o[e[0]] || 0) + 1, o), {}));
