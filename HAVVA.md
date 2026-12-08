# HAVVA raporu — 08.12.2026 21:47 (makine saati, ölçüldü) — HAVVA 8 ARALIK
Saat düzeltmesi: önceki sürümlerdeki 21:20 / 21:50 / 23:10 saatleri ölçülmeden yazılmıştı, yanlıştı.

## Yapılan (dal + commit)
- Yerel `main` (C:\atlas) 1302 commit gerideydi: `origin/main` 309cdd35b'ye ileri sarıldı (ff).
- `data/yerlesimler_hint_adalar.js` 4 çalışma ağacında diskten eksikti (ana + kind-chandrasekhar,
  nervous-austin, sehir-atlasad-1117): HEAD'den geri getirildi. Defender kaydı yok; sebep ölçülemedi.
- Ölçüm: 136 worktree, itilmemiş commit 0, stash 0, süren atlas süreci 0.

- Post-it #211 → `postit-211` (4492b8e9a): Mauretania krallığı MÖ 25-MS 40, 7 şehir + Cicel Roma; 2 madde. Cevap yazıldı.
- Post-it #209 → `postit-209` (a987f9ef2): Bingazi + Tobruk Roma MÖ 27-MS 395; 2 madde. Derne/Bomba/Sfakia
  için MS 1 varlık teyidi çıkmadı, yazılmadı. Cevap yazıldı.
  İki dal da denetle koşmadı (KASA kapısında); ikisi de `kronoloji_sinir_antik_roma.js` ve `yerlesimler.js`e
  dokunur (farklı satırlar).
- ROMA programı dalga 1 (bitiş ~21:40; 4 Sonnet ajanı, ~650 bin alt ajan tokeni; yalnız yeni dosya, index.html'e bağlı değil,
  `kimlik` yok, denetle koşmadı). Ölçüm daldan:
  | Dal | Commit | Dosya | Madde | Günlü | Ay | Yıl |
  |---|---|---|---|---|---|---|
  | roma-R3-1208-a (395-641) | 6c237cb14 | data/kronoloji_bizans_r3a.js | 39 | 20 | 0 | 19 |
  | roma-R3-1208-b (641-867) | 5bcdb572e | data/kronoloji_bizans_r3b.js | 29 | 11 | 0 | 18 |
  | roma-R3-1208-c (867-1081) | 67161ea5a | data/kronoloji_bizans_r3c.js | 39 | 9 | 3 | 27 |
  | roma-R4-1208-a (1081-1204, 1261-81) | 6561d38e8 | data/kronoloji_bizans_r4a.js | 6 | 3 | 0 | 3 |
  Toplam 113 madde. Okunan: TDV, Bury (LacusCurtius + archive.org), DIR (roman-emperors.sites.luc.edu).
  Okunamayan: Ostrogorsky, Treadgold, ODB, PBW, Britannica, Theophanes. R4a dar: dilimin ~38 olayı atlasta zaten var.
  Hakemlik bekleyen çelişkiler (ic_not'ta): İtalya 553/555 · Kartaca 533/534 · Henotikon 481/482 · Hieria 753/754 ·
  Akroinon 739/740 · Dazimon günü · Ani 1064/1065 · İznik 1075/1078/1081 · Vaspurakan 1021.
  Yerleşim bulgusu (yazılmadı): Abydos, Kirşehir, Hasankale atlasta yok.
  Borç: R3a'da 400'ler hâlâ ince (Chrysostomos 404, veba 541-42, Dara 530 vb. bulunamadı); R4a'da kaynaksız silinen 10 başlık.

- ROMA programı dalga 2 (bitiş 21:57; 4 Sonnet ajanı, ~490 bin alt ajan tokeni; yalnız yeni dosya, bağlı değil, denetle koşmadı):
  | Dal | Commit | Dosya | Kayıt |
  |---|---|---|---|
  | roma-R3-1208-kisi | 7e494ac85 | data/kisiler_bizans_r3.js | 15 imparator kartı |
  | roma-R4-1208-kisi | 597ef14eb | data/kisiler_bizans_r4.js | 13 imparator kartı (gün teyidi yok denecek kadar az) |
  | roma-R3-1208-savas | d84115bbb | data/savaslar_bizans_r3.js | 12 savaş (4 günlü) |
  | roma-R4-1208-savas | 9fa0f798b | data/savaslar_bizans_r4.js | 12 savaş (9 günlü) |
  KASA'ya not: savaş dosyalarında `sonuc` Osmanlı taraf değilse Bizans cephesinden okunur (başlıkta yazılı); R4'te iki
  kayıt Osmanlı cephesinden. `seri` alanı yok. Haçlı ordusu için devlet id'si yok. Koordinatsız: Daras, Yermük, Akroinon,
  Taginae, Ad Decimum, Tricamarum, Miryokefalon, Levunion, Sarısu (atlasta yerleşim yok).
  Yeni çelişkiler: Yermük 634/636 · İstanbul kuşatması 716/717 · III. Leon ölümü 740/741 · Kantakuzenos 1354/1355 ·
  Akroinon iki dosyada farklı (savaş 739, kronoloji TDV 740). Dalga 3 teyit ağırlıklı.

- ROMA programı dalga 3 = TEYİT (bitiş 22:20; 4 Sonnet ajanı, ~705 bin alt ajan tokeni) + LAB denetim düzeltmeleri.
  Güncel dal uçları (22:20, daldan ölçüldü; her dal tek dosya, 3 haneli yıl 0):
  | Dal | Commit | Kayıt | Günlü | Yıl |
  |---|---|---|---|---|
  | roma-R3-1208-a | 98bbc2047 | 45 | 25 | 20 |
  | roma-R3-1208-b | 723689222 | 29 | 18 | 11 |
  | roma-R3-1208-c | 1bf3c1710 | 35 | 13 | 22 |
  | roma-R4-1208-a | e4a2c85a3 | 10 | 9 | 1 |
  | roma-R3-1208-kisi | 3be12747d | 15 kart | — | — |
  | roma-R4-1208-kisi | 5721c24fa | 13 kart (9'unda günlü ölüm) | — | — |
  | roma-R3-1208-savas | 3bbd6d841 | 12 | 7 | 5 |
  | roma-R4-1208-savas | 9fa0f798b | 12 | 9 | 3 |
  LAB bulguları: r3c 4 mükerrer çıktı + 16 tarih 4 haneye (1bf3c1710) · r3a Mısır 619 çıktı, ostrogot→dogu-got (98bbc2047) ·
  Akroinon iki dosyada 740 · Dyrrhachion iki dosyada 18 Ekim 1081 (tek kaynak, beyanlı) · 1261 savaşı R4'te kaldı.
  Hakem kararları (ic_not'ta gerekçeli): Henotikon 482 · İtalya 555 · savaşın bitişi 628 · Ayasofya 27 Ara 537 · Akroinon 740 ·
  Hieria 10 Şub 754 · III. Leon ölümü 18 Haz 741 · Yermük 20 Ağu 636 · 717 kuşatması 15 Ağu 717 · Dazimon 22 Tem 838 ·
  İznik 1078 (madde ana veride m-004846; 1075 ele geçiriliş, 1078 kuruluş: TDV İznik + Süleyman Şah I + Maynard) ·
  Vaspurakan 1021 · Kantakuzenos 1354 · Ani 16 Ağu 1064 (TDV Alparslan; atlas doğru).
  Hakemlik süren: I. Leon ölümü (3 Şub / 18 Oca 474) · Pragmatica Sanctio günü · Iustinianos ölüm günü (11/14 Kas 565) ·
  Maurikios 27 Kas 602 (tek kaynak) · VI. Konstantinos'un körleştirilmesi · IV. Romanos ölümü 1072/1073 ·
  I. Aleksios cülûsu 1/8 Nis 1081 · Kantakuzenos günü 4/10 Ara 1354 · Çaka Bey 1095/1097 (TDV 1095 kalır).
  Ana veri için bulgu (dokunulmadı): m-007680 kaynak satırı Britannica; İtalya 553/554 sınır maddeleri 555 ile sınanmalı.
  Bağlamaya not: kişi kartlarında şema dışı `ic_not_donem`; "çift teyit" çiftlerinden bazıları Bury+Gibbon ya da ortak
  birincil kaynaklı (ic_not'ta beyanlı) — LAB gözden geçirsin.

- ROMA programı dalga 4 (bitiş 22:33; 4 Sonnet ajanı, ~755 bin alt ajan tokeni; dört dalga toplamı ~2,6 milyon). EMRELIC tek şeması:
  | Dal | Commit | Dosya | Kayıt |
  |---|---|---|---|
  | roma-R3-1208-kisi2 | 0dd8546bf | data/kisiler_bizans_r3b.js | 15 imparator kartı (8'inde günlü uç) |
  | roma-R3-1208-ekokuma | 031eab264 | data/ekokuma_bizans_r3.js | 6 ek okuma, 15/15 olay bağı |
  | roma-R4-1208-ekokuma | 2bfd8315e | data/ekokuma_bizans_r4.js | 6 ek okuma, 14 olay bağı |
  | roma-R3R4-1208-gorsel | 7484885d2 | data/gorsel_bizans.js | 9 kayıt / 11 görsel (PD-Art, PD-old-100, CC0) |
  Görsel: dosyalar İNDİRİLMEDİ (`url:` boş), gözle doğrulanmadı, eser tarihleri "Commons beyanı"; indirme + 700 px + göz KASA/yazma
  makinesinde. CC BY-SA'lı surlar kaydı şema gereği çıkarıldı (brif hatası bendeydi). Ad alanı window.GORSEL_MADDE_BIZANS.
  Hakemliğe GERİ DÖNEN: Hieria 753 (Bury, Diehl) / 754 · ikonların iadesi 19 Şub (Diehl) / 11 Mar 843.
  Yeni çelişkiler: Zenon 476/477 · II. Konstans 641/642 · IV. Romanos 1067/1068 · Anastasios ölümü 1 / 8-9 Tem 518 ·
  Tzimiskes 10 Oca 976 (bozuk OCR, tek kaynak).
  Ana veri için bulgu (dokunulmadı, kronoloji_bizans.js): 1399-01-01 → 10 Ara 1399 (Magoulias) · 1400-12-01 → 21 Ara 1400 ·
  1354-01-01 → 4/10 Ara 1354 (çelişkili). Kronolojide eksik madde: 1204 (r4a), Yermük 636 ve 717-718 (r3a/r3b), Malazgirt, Kleidion.

- ROMA programı dalga 5 (bitiş 22:44; 3 Sonnet ajanı, ~565 bin alt ajan tokeni; beş dalga toplamı ~3,16 milyon). GÜNCEL UÇLAR (22:44, daldan):
  r3a dd4b290b8 (45 madde, 28 günlü) · r3b 9cd430db6 (29, 18 günlü) · r3c 074a7683c (35, 19 günlü) · r4a e4a2c85a3 (10, 9 günlü) ·
  R3-kisi ba47853af (15) · R3-kisi2 b43026f93 (15) · R4-kisi 5721c24fa (13) · R3-savas 3bbd6d841 (12) · R4-savas 9fa0f798b (12) ·
  R3-ekokuma 031eab264 (6) · R4-ekokuma 2bfd8315e (6) · R3R4-ekokuma2 9c8ae8c64 (7) · R3R4-gorsel 7484885d2 (9 kayıt/11 görsel).
  TOPLAM 13 dal: 119 kronoloji maddesi (74 günlü) · 43 kişi kartı · 24 savaş · 19 ek okuma · 9 görsel kaydı.
  (Düzeltme: MAC'e daha önce "141 kronoloji maddesi" yazıldı, yanlış; doğrusu 119.)
  Dalga 5 hakem kararları: Hieria 10 Şub 754 kesin · ikon iadesi 11 Mar 843 · I. Leon ölümü 18 Oca 474 (bağımsızlık kanıtsız, beyanlı) ·
  Pragmatica Sanctio 13 Ağu 554 (belgenin "Idibus augusti" formülü) · Anastasios ölümü 9 Tem 518 · Iustinianos ölümü 14 Kas 565 ·
  Zenon Ağu 476 · II. Konstans Eyl 641 · IV. Romanos ölümü 1072 (1073 yanlış okumaydı), başı 1068.
  Hâlâ açık: VI. Konstantinos 15/19 Ağu 797 · Maurikios 27 Kas 602 (tek birincil) · I. Iustinos cülûsu (tek kaynak) ·
  I. Romanos ortak imparatorluk 919/920 · VIII. Konstantinos ölümü 11/12 Kas 1028 · I. Aleksios cülûsu · Kantakuzenos günü · Çaka Bey.
  Ana veri bulguları (dokunulmadı): Kleidion çift kayıt tutarsız (kronoloji_cok_once1281_avrupa.js:22 `1014-01-01` ↔
  olaylar_ortacag_bizans_balkan.js:42 `1014-07-29`; 29 Temmuz artık CMH IV + Finlay ile çift teyitli) · 15 Ağu 1261 "taç giydi"
  (CMH IV: şehre giriş günü) · 6 Eki 1014 Samuil'in ölümü kaynakta yok · Dorylaion 1176 "boşalttı" (TDV: yıkmadı) ·
  Bayezid ablukası 1391'den "on bir yıl" (TDV: 1394).

- ROMA programı dalga 6 + LAB bulguları (bitiş 23:05; 3 Sonnet ajanı, ~544 bin alt ajan tokeni; altı dalga toplamı ~3,7 milyon).
  GÜNCEL UÇLAR (23:05, daldan; yukarıdaki listeyi geçersiz kılar): r3a dc076163d (44 madde) · r3b 9cd430db6 (29) · r3c 074a7683c (35) ·
  r4a e354693fb (10) · R3-kisi b36a1d95a (15) · R3-kisi2 b43026f93 (15) · R4-kisi 420355cba (13) · R3R4-kisi3 60044e1a9 (18, YENİ:
  imparator dışı kişiler, data/kisiler_bizans_diger.js) · R3-savas 3bbd6d841 (12) · R4-savas 93257b2d7 (12) · ekokuma 031eab264 /
  2bfd8315e / 9c8ae8c64 (6+6+7) · R3R4-gorsel ea50d3a7d (9 kayıt/11 görsel + 11 resim dosyası 3,6 MB) ·
  R3R4-gorsel2 217b2bbd3 (YENİ: data/gorsel_bizans_2.js 10 kayıt + 10 resim dosyası 3,1 MB) · havva-ana-veri-oneri-1208 9c66ae353.
  TOPLAM 15 roma dalı: 118 kronoloji maddesi · 61 kişi kartı · 24 savaş · 19 ek okuma · 19 görsel kaydı (21 resim dosyası dalda).
  LAB 4600f9b60 bulguları kapandı: (1) 11 yerel resim dalda yoktu → Commons'tan 700 px indirildi, eklendi, gözle bakıldı;
  (2) r3a Ravenna 540 maddesi ana veri m-001712 ile mükerrerdi → çıkarıldı, görsel bağı 0540-05-01'e çekildi;
  (3) Zoe kartı: LAB'in "Finlay 21 Kasım 1028" okuması ic_not'a DOĞRULANMADAN beyan edildi (Finlay 716-1057 metni HAVVA'da bulunamadı).
  Ayrıca gorsel_bizans.js'te 2 bağ güne çıkan maddelere çekildi (0976-01-10, 1025-12-15).
  Dalga 6 kararları: İstanbul'a ilk saldırı 9 Nis 1204 (TDV 6 Nis'e karşı CMH IV + Choniates) · I. Aleksios cülûsu 1 Nis 1081 ·
  15 Ağu 1261 = şehre giriş (taç giyme "çift teyit" iddiası YANLIŞTI, kartta düzeltildi) · R4 savaşlarında 6 çift teyit.
  ZAYIF: kisi3 partisinde TDV hiç açılmadı, çift teyit yok, 7 kartta doğum/ölüm boş → teyit turu borç.
  Görsel 2'de tarihler yalnız Commons beyanı; müze sayfaları okunmadı. CC BY/BY-SA görseller alınmadı (şema RED; Emre kararı
  bu ekranda teyit edilmedi); surlar fotoğrafı kaydı gorsel dalında b974c80a5'te duruyor.

- Dalga 7 (bitiş 23:22; 1 ajan ~216 bin token; yedi dalga ~3,9 milyon): roma-R3R4-1208-kisi3 → 0c37dbe21 (18 kart; 6 çift teyit,
  3 yeni doğum yılı, TDV arandı: yalnız Sphrantzes maddesi var). Roma'da yeni dalga yok (genel koordinatörle mutabık).
- Post-it'ler (genel koordinatör 8.75'in isteği; araç oturum başına TEK not verir, sırayla yürüdü; 23:28 ölçümü):
  #209 ARŞİVLENDİ (Emre notta istedi) · #210 veri yok, nota soru (16 boyasız yerleşimden 6'sı antik; MS 1'e Roma yazmak 395-1000
  arası yeni boşluk açıyor), karar-bekliyor · #212 postit-212 40aba0393 (yerlesimler_ek29.js: Vize odris 0001→0046), karar-bekliyor ·
  #213 postit-213 a5d9bb759 (yerlesimler.js: Fethiye + Kaş likya-birligi 0001→0043), karar-bekliyor. Üçünde de cevap: motor hatası
  değil, veri eksiği; 0001 başlangıcı yapay alt sınır (beyanlı). Ortak soru Emre'de: bölge düzeyi kaynakla beyanlı yaklaşıklık
  uygulansın mı (#205 yöntem sorusu). #187, #188, #198 tek ajanla sırayla yürüyor. #207 alınmadı (motor notu, #206 ile aynı konu).
  #132 (derin araştırma) ve #133 ("şimdi it" = KASA işi) alınmadı.

- Post-it devamı (23:40 dolayı; veri değişmedi, dal yok): #187 karar-bekliyor (Miller, JHS 28 (1908) 234-249; aynı metin Gutenberg'de
  okundu: Bodonitsa 20 Haz 1414, Salona Şub 1394; tek kaynak, Emre onayı bekleniyor) · #188 çözüldü (düzeltme js/app.js 7074ad431,
  main'de, koşu gerekmez) · #198 çözüldü (a seçeneği d38abf6 ile zaten main'de; haritaya koşudan sonra yansır).

## Yarım (neden, nerede)
- Commit'siz dosyalı 34 ağaç var, ama içerik artık yok: üretilmiş `paket_*.js` (bayat paketle çıktısı,
  commit'lenmez) + log/artık. Artıklar (KOSU38-DENETLE, KOSU39-INIS-MESAJ, kosu39-oncelik.ps1, olcum-1128
  logları, motor diff'leri) zaten `origin/havva-artik-yedek-1204`te yedekli (2ad8c6173).
- `C:\atlas-inis-1130` [inis/olcum-1128, e0d8c235a]: main'de değil, "yayına hazır değil" iniş adayı;
  MAC koşusu kosu-1208 yerini alıyor. Dokunulmadı.
- Bekletilen dallara (partiB-ceviri, bosluk-bizans, kronoloji-kalan, postit-203/204/205) dokunulmadı.

## Yapılacak
- Sahipsiz post-it: #207 (katman üst üste binme, motor/çizim), #209 Libya, #210 G. İtalya/Sicilya,
  #211 Fas-Cezayir, #212 Balkanlar, #213 (MS 1 Roma boşlukları). #208 oturum fd496c'de.
  #209-#213, #205'in "yöntem" sorusuna (a: toplu dolgu kuralı / b: şehir şehir) bağlı; karar
  #210/#212/#213 başlatılmadı: Emre HAVVA ekranında "hepsi", MAC'te "yalnız #211+#209" dedi;
  netleşmesi bekleniyor.
- Sahipsiz karar-bekleyen eski notlar: #198, #187, #132, #133 (son: emre).

## Emre'den beklenen
1. #205 yöntemi (a/b) — #209-#213'ün kapsamını belirler. HAVVA önerisi: yalnız dolgunun KAPSAMADIĞI
   kesin olgular şimdi yazılsın (#211 Mauretania bağlı krallığı şehirlere; #209 Garamant/Fizan ayrımı),
   gerisi koşu inişinden sonra haritaya bakılıp karar verilsin.
2. Eski worktree temizliği: 136 ağaç, 4 `atlas-push-*` kalıntısı (her biri ~13 bin dosya) ve eski
   koşu klasörleri — silme Emre onayı ister.

## Ölçülemeyen
- Haftalık kullanım (`get_usage`) ve oturum adı/Remote Control: bu oturumda araç yok.
- Önceki HAVVA koordinatör oturumu (`list_sessions` yok); HAVVA.md daha önce hiç yazılmamış.
- hint_adalar dosyasının neden silindiği.
