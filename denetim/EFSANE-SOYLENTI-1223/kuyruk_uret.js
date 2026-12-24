// KUYRUK.md uretir: A = mevcut gizli kartlardan secilenler (olay baglari kartlardan okunur),
// B = kaynaksiz ADAY (genel bilinen yaygin soylenti; yaygınlik OLCULMEDI).
// Kullanim: node kuyruk_uret.js > KUYRUK.md   (cwd = depo koku)
const fs = require('fs'), path = require('path');
const kart = {};
for (const f of fs.readdirSync('data').filter(x => /^ekokuma.*\.js$/.test(x))) {
  const w = {};
  try { new Function('window', fs.readFileSync(path.join('data', f), 'utf8'))(w); } catch (e) { continue; }
  for (const k in w) if (Array.isArray(w[k])) for (const x of w[k]) if (x && x.id) kart[x.id] = Object.assign({ _dosya: f }, x);
}
// [kart id, alt tur, not]
const A = [
  ['ilginc-bayezid-demir-kafes', 'şehir efsanesi', 'Demir kafes; iran-bayezid-demir-kafes-1402 ile BİRLEŞTİR (çift kart)'],
  ['tartisma-edebali-ruyasi-1299', 'menkıbe', 'Osman Gazi rüyası'],
  ['tartisma-mutevekkil-hilafet-devri-rivayeti', 'doğru bilinen yanlış', 'Halifelik devri; sistem-kahire-hilafeti-devir-toreni-rivayeti, tartisma-halifelik-devri-1517, tartisma-misir-halifeligin-devri-1517 ile BİRLEŞTİR (4 kart, tek kart)'],
  ['tartisma-tomanbay-idami-golge-oyunu-rivayeti', 'rivayet', 'Karagöz/gölge oyunu'],
  ['tartisma-hirka-i-saadet-istanbul-intikali', 'rivayet', 'Mısır’dan getirildiği'],
  ['hindistan-ek5-tac-mahal-rivayet-ve-kayit', 'popüler söylenti', 'mimarın elleri/ikinci kara Tac vb. söylentiler; önce kartın içeriğine bak'],
  ['ilginc-qin-kitap-yakma-gomme', 'doğru bilinen yanlış', '460 âlimin diri diri gömülmesi'],
  ['tartisma-rurik-varyag-cagrisi-nikolayev', 'destansı hikâye', 'Varyag çağrısı'],
  ['magazin-sicilya-aksami-nohut-sinavi-sperlinga', 'rivayet', 'ciceri sınavı'],
  ['cin-zheng-he-amiral-secimi-fizyonomi-rivayeti', 'rivayet', ''],
  ['onem-iran-a-hosrev-perviz-mektup-yirtma', 'rivayet', ''],
  ['onem-iran-b-buhara-saray-kutuphanesi-ibn-sina', 'rivayet', ''],
  ['onem-ming-jianwen-kayip', 'menkıbe', ''],
  ['onem-ming-murekkepli-at', 'rivayet', ''],
  ['onem-tang-sarayda-kedi-yasagi', 'rivayet', ''],
  ['onem-song-yue-fei-dovme', 'halk inanışı', ''],
  ['roma-romulus-remus-kurulus-rivayeti', 'destansı hikâye', ''],
  ['roma-lucretia-krallik-sonu-rivayeti', 'destansı hikâye', ''],
  ['roma-rubicon-ve-calan-borazan-rivayeti', 'rivayet', ''],
  ['roma-kleopatra-olumu-asp-rivayeti', 'popüler söylenti', ''],
  ['roma-augustus-olumu-zehir-sayinti', 'söylenti', ''],
  ['sv-lyndanise-1219', 'menkıbe', 'Dannebrog gökten düştü'],
  ['kavram-vestfalya-efsanesi', 'doğru bilinen yanlış', 'Vestfalya = egemen devletler düzeni'],
  ['tartisma-viyana-1529-ibrahim-pasha-rusvet-iddiasi', 'iddia', ''],
  ['tartisma-mercidabik-hayir-bey-ihaneti-1516', 'iddia', 'Hayır Bey ihaneti'],
  ['tartisma-kafes-sistemi', 'doğru bilinen yanlış', 'Kafes = hapis'],
  ['tartisma-kapitulasyon-1536', 'doğru bilinen yanlış', '1536 kapitülasyonu'],
  ['magazin-padisah-baskini-bayram-sabahi-1914', 'iddia', ''],
  ['kimdir-angrok-1222-haydut-kral-ve-pararaton', 'destansı hikâye', ''],
];
// [baslik, alt tur, kronoloji bagi onerisi (gun belirsizse kaynaktan teyit edilecek), not]
const B = [
  ['Lozan’ın gizli maddeleri / 2023’te sona erecek “100 yıllık” anlaşma', 'şehir efsanesi', '1923-07-24|Lozan Antlaşması (mevcut madde var; bağ: ilgili Lozan maddesi)', 'Çok yaygın; ağırlık tahmini: yüksek'],
  ['Piri Reis haritası: Antarktika/uzaylı kökenli', 'popüler söylenti', 'Piri Reis haritası (1513) — Osmanlı kronolojisinde madde varsa bağla, yoksa yeni madde öner', 'tahmin: yüksek'],
  ['Kolomb’dan önce Müslümanlar Amerika’yı keşfetti (1178)', 'iddia', 'Dünya kronolojisi: Kolomb’un ilk seferi 1492-10-12', 'tahmin: orta-yüksek'],
  ['Hasan Sabbâh: “Hiçbir şey gerçek değildir, her şey serbesttir” ve esrarla hazırlanan fedaîler (haşîşîler)', 'halk inanışı', 'Alamut’un ele geçirilişi (1090) — madde yoksa yeni madde öner', 'tahmin: yüksek'],
  ['Timur’un mezarı ve 1941 laneti (Gûr-ı Emîr açılışı → Alman saldırısı)', 'şehir efsanesi', '1941-06 Gûr-ı Emîr açılışı — dünya kronolojisi', 'tahmin: orta-yüksek'],
  ['Tutankhamun’un laneti (Lord Carnarvon’un ölümü)', 'şehir efsanesi', '1923-04-05 Carnarvon ölümü / 1922-11 mezarın bulunuşu — dünya kronolojisi', 'tahmin: yüksek'],
  ['Hürrem Sultan’ın Kanunî’yi büyüyle etkilemesi', 'söylenti', 'Kanunî–Hürrem evliliği (≈1530’lar; gün TDV’den) — Osmanlı kronolojisi', 'tahmin: yüksek'],
  ['Şehzade Mustafa’nın katli Hürrem’in tuzağı mıydı (yaygın anlatı)', 'iddia', '1553-10-06 Şehzade Mustafa idamı — gün teyit', 'tahmin: yüksek; kartta akademik ayrım şart'],
  ['Seyit Onbaşı’nın 215 kg’lık mermiyi taşıması', 'popüler söylenti', '1915-03-18 Çanakkale deniz harbi — madde mevcut olmalı', 'tahmin: çok yüksek; hassas konu — kartta tarafsız dil'],
  ['Sultan Abdülaziz’in “intiharı” değil cinayeti', 'söylenti', '1876-06-04 Abdülaziz’in ölümü — gün teyit', 'tahmin: yüksek'],
  ['II. Abdülhamid’in Herzl’e “Filistin’i satmam” sözü', 'doğru bilinen yanlış', '1901-05 Herzl’in kabulü — gün teyit', 'tahmin: yüksek; söz/belge ayrımı akademik kaynakta okunacak'],
  ['Osmanlı’nın İrlanda’ya 1847 yardımı (Drogheda gemileri, “padişah 1000 sterlin” anlatısı)', 'popüler söylenti', '1847 İrlanda Büyük Kıtlığı — dünya kronolojisi', 'tahmin: yüksek; kısmen belgeli olabilir: kart “doğrulanan/doğrulanamayan” ayırır'],
  ['Despina Hatun’un Timur’un sofrasında çıplak servis yaptırılması', 'rivayet', '1402-07-28 Ankara Savaşı (bağ var)', 'tahmin: orta'],
  ['Vlad Țepeș = Bram Stoker’ın Drakula’sı; “Fatih’in karşısında kazıklı orman”', 'doğru bilinen yanlış', '1462-06-17 Gece Baskını — Osmanlı kronolojisi', 'tahmin: yüksek'],
  ['İskender ve Gordion düğümünü kılıçla kesmesi', 'destansı hikâye', 'Dünya kronolojisi: MÖ 333', 'tahmin: orta'],
  ['Dicle’nin Bağdat’ta kitap mürekkebiyle mavi/siyah aktığı', 'rivayet', '1258-02-10 Bağdat’ın düşüşü (bağ var)', 'tahmin: orta-yüksek'],
  ['Neron Roma yanarken lir çaldı', 'doğru bilinen yanlış', 'MS 64-07-19 Roma yangını — dünya kronolojisi', 'tahmin: yüksek'],
  ['Marie Antoinette: “Ekmek yoksa pasta yesinler”', 'doğru bilinen yanlış', 'Fransız Devrimi dönemi — dünya kronolojisi', 'tahmin: çok yüksek'],
  ['Orta Çağ’da herkes dünyanın düz olduğuna inanıyordu / Kolomb’un düz dünya sınavı', 'doğru bilinen yanlış', 'Dünya kronolojisi: 1492', 'tahmin: çok yüksek'],
  ['Piramitleri köleler yaptı', 'doğru bilinen yanlış', 'Dünya kronolojisi: Giza (Eski Krallık)', 'tahmin: yüksek'],
  ['Çin Seddi uzaydan çıplak gözle görülür', 'doğru bilinen yanlış', 'Dünya kronolojisi (tarih bağı zayıf; kart adayı düşük)', 'tahmin: yüksek ama kronoloji bağı zayıf'],
  ['Napolyon kısaydı', 'doğru bilinen yanlış', 'Napolyon dönemi — dünya kronolojisi', 'tahmin: çok yüksek'],
  ['Salem cadılarının yakılması', 'doğru bilinen yanlış', '1692 Salem — dünya kronolojisi', 'tahmin: orta'],
  ['Ertuğrul Gazi’nin eşi Halime Hatun ve dizideki olaylar', 'popüler söylenti', 'Osmanlı kuruluş öncesi — Osmanlı kronolojisi', 'tahmin: çok yüksek; hassas: TDV’de kaynak yoksunluğu'],
  ['Jus primae noctis (“ilk gece hakkı”) Orta Çağ’da yaygındı', 'doğru bilinen yanlış', 'Dünya kronolojisi (zayıf bağ)', 'tahmin: yüksek'],
];
const esc = s => String(s || '').replace(/\|/g, '/');
let o = '# KUYRUK — efsane/söylenti kartı adayları (23.12.2026, ön hazırlık)\n\n';
o += 'Durum: **ağırlık (yaygınlık) ÖLÇÜLMEDİ** — haftalık limit nedeniyle arama yapılmadı. "tahmin" sütunu kaynaksız öngörüdür, kanıt değildir.\n';
o += 'Kronoloji bağı: kimlik verilmedi; "gün|madde adı" yazıldı. Maddesi yoksa yeni madde ÖNERİSİ (en yakın devlet → yoksa dünya kronolojisi).\n';
o += 'Hiçbir adayın "bilimsel kaynakta ne diyor" kısmı henüz okunmadı; kartlar sıfırlanma sonrası yazılacak.\n\n';
o += '## A — Mevcut gizli kartlardan (' + A.length + ')\n\n| # | kart id | tür etiketi | kronoloji bağı (kartın `olay`ı) | not |\n|---|---|---|---|---|\n';
A.forEach((a, i) => {
  const k = kart[a[0]];
  o += '| A' + (i + 1) + ' | ' + a[0] + (k ? '' : ' ⚠️YOK') + ' | ' + a[1] + ' | ' + esc(k ? (k.olay || []).join('; ') : '') + ' | ' + esc(a[2]) + (k ? ' [' + k._dosya + ']' : '') + ' |\n';
});
o += '\n## B — Kaynaksız ADAY (genel bilinen; ' + B.length + ')\n\n| # | iddia | tür etiketi | kronoloji bağı önerisi | ağırlık (tahmin) |\n|---|---|---|---|---|\n';
B.forEach((b, i) => { o += '| B' + (i + 1) + ' | ' + esc(b[0]) + ' | ' + b[1] + ' | ' + esc(b[2]) + ' | ' + esc(b[3]) + ' |\n'; });
o += '\n## Birinci parti önerisi (sıfırlanma sonrası, en çok 6 kart)\nB1 Lozan gizli maddeleri · B9 Seyit Onbaşı · B7 Hürrem büyü · A1 Demir kafes · B6 Tutankhamun laneti · A3 Halifelik devri. Gerekçe: Osmanlı-merkezli, ağırlık tahmini yüksek, akademik kaynak (TDV/İSAM/hakemli) erişilebilir; yine de önce ağırlık ölçülür, ölçüm düşük çıkanın yerine sıradaki alınır.\n';
console.log(o);
