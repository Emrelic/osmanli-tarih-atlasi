# Denetim: bu gecenin paketi (origin/birlesik-3012 76507609a), Osmanlı bölümleri (30.12.2026, DENETÇİ-2, model Claude Fable 5.2)

Üç evren, üç ayrı hüküm. Ortak yöntem: `DENETIM-ANAYASASI.md` §6; tohum 30122026; üreteç mulberry32 + Fisher-Yates;
çekiliş kaynak açılmadan önce; yer başına en çok 1 birim. Kaynaklar denetçinin kendi indirdiği kopyadan okundu
(`~/Documents/atlas-kaynaklar/denetim2-3012/<ad>/`, depo dışı; PDF metni macOS PDFKit ile çıkarıldı).
Yapılmayan (üç evrende de): `denetle`, `paketle`, koşu, tarayıcı; veri düzeltilmedi; TDV ve Iranica'ya istek atılmadı.
Denetçinin modeli brifte "Opus 5.6" diye geçiyor; oturumun kendi kimliği Claude Fable 5.2'dir, öyle yazıldı.

---

# A · istanbul-1922-3012 = 0f8f70614e (yazan: KASA'nın Sonnet alt ajanları, KASA bildirimi)

**Uç commit uyarısı:** `origin/istanbul-1922-3012` ucu bugün `0a88e9329` (aşama 2: Mudanya, Gemlik, Erdek, İznik). O commit
`origin/birlesik-3012`de **yok** (`git merge-base --is-ancestor` olumsuz); pakette olan `0f8f70614e`dir. Bu hüküm yalnız
`0f8f70614e`ye kadardır; aşama 2 denetlenmedi.

Evren: `011791484e..0f8f70614e`, `git log --no-merges --first-parent` = 4 commit (dee8d885b, 6a48f7697, 827797698, 0f8f70614).
Taban doğrulandı: 011791484 "gezi KASA2" başka işin commit'i, dalın ilk commit'i dee8d885b onun çocuğu.
Birim sayımı betikle (iki commit'te `data/yerlesimler*.js` vm ile yüklenip dilim dilim karşılaştırıldı): **123 birim** =
42 kırılma (Osmanlı → TBMM; `d:` bitişi ile `s:` başlangıcı tek birim) + 64 `isg:` dilimi (yeni ya da ucu değişen) +
16 madde (14 yeni m-943280…287 ve m-943290…295, 1 silinen m-017719, 1 değişen m-017645) + 1 künye ucu
(`itilaf-isgal-kuvvetleri` f). Yazarın sayısı: taşınan 42 yer; fark yok (yazar `isg:` dilimlerini 29 + 23 + diğer diye sayar).
Çekiliş: sıralama anahtarı `tür|ad|gün|sahip` (kod birimi sırası); evren 21-200 ⇒ rastgele 20, eşik ≤ 1.
Hedefli: bütün yeni maddeler, künye ucu, İzmit, Yalova, Çanakkale, Gelibolu, Tekirdağ, Lüleburgaz, Malkara, Vize `isg:`.

Okunan (kendim açtım):
- Özgür Mert, «İşgalden Kurtuluşa Doğu Trakya», Atatürk Yolu 58 (2016), dergipark 624436 (PDF s. 37-41 = basılı 159-163)
- Bülent Bakar, «Esaretten Kurtuluş», İLKE 23 (2009), dergipark 217265 (PDF s. 1-6 = basılı 13-18; PDF s. 34 vd.)
- Hüseyin Arabacı, Tarih ve Günce 8 (2021), dergipark 1539151 (PDF s. 3)
- TÜBA Millî Mücadele'nin Yerel Tarihi c. 10 (978-625-8352-72-6): ch01 Çetin, Edirne (basılı 57-58, 62, 84-86 = PDF 59-60, 64, 86-88) ·
  ch02 Doğruöz, Kırklareli (basılı 144, 177, 185 = PDF 40, 73, 81) · ch03 Çetin, Tekirdağ (basılı 237, 250-251 = PDF 37, 50-51) ·
  ch04 Doğruöz, Gelibolu (basılı 285-287, 293, 304-305 = PDF 21-23, 29, 40-41)
- TÜBA aynı dizi (978-625-8352-65-8): ch04, ch05, ch06 Sofuoğlu–Bilgin (ch06 §8.1 = PDF s. 41) · ch08 Sezer, Yalova (PDF s. 10-11)
AÇILAMADI: yok. Okunmadı (istek atılmadı): TDV gelibolu, tekirdag, izmit (eski kayıtlardaki alıntılar; dalın birimi değil).

## Rastgele (20)

| # | Kayıt | Kaynak, sayfa, cümle; cümle neyi tarihliyor | Kat. | Sınıf | Ağır? |
|---|---|---|---|---|---|
| 1 | Gelibolu, kırılma Osmanlı → TBMM 1922-11-01 | Hukukî gün: Bakar s. 17 "TBMM, 1 Kasım 1922'de saltanatı kaldırdı" (saltanatın kaldırılışı; Trakya'yı anmaz). Fiilî devir: Doğruöz s. 305 "devir teslimini ancak 26 Kasım 1922 tarihinde gerçekleştirebildi" (teslim). Kayıt hukukî/fiilî ayrımını yazıyor; dayanak olarak atlas maddesi m-017718'i gösteriyor | 6, 8 | BEYANLI | hayır |
| 2 | Kırklareli, kırılma 1922-11-01 | Fiilî: Mert s. 162 "9 Kasım'da Babaeski 10 Kasım'da Kırklareli'ye Türk jandarması dâhil olarak TBMM idaresi kurulmuştu"; Doğruöz (Kırklareli) s. 177 "devir teslim tarihi 10 Kasım 1922 olarak kesinleşti". Hukukî gün #1 gibi | 6, 8 | BEYANLI | hayır |
| 3 | Gelibolu yarımadası güneyi, kırılma 1922-11-01 | Gün sancaktan (Gelibolu), kayıtta "gün komşudan … BEYANLI YAKLAŞIKLIK" yazılı | 9 | BEYANLI | hayır |
| 4 | m-943294 (26.09.1920, İngilizler İzmit'i Yunanlara bıraktı) | Sofuoğlu–Bilgin ch06 §8.1 (PDF s. 41): "İngiliz kuvvetleri 26 Eylül 1920 tarihinden itibaren bölgeyi Yunan kuvvetlerine bıraktı" (devir). ch05'in "Ağustos" demesi `ic_not`ta ve Ç-IZMIT-1920'de | 1 | VAR | hayır |
| 5 | İstanbul, kırılma Osmanlı → TBMM 1922-11-04 | Bakar s. 18 (PDF s. 6): "4 Kasım 1918'de İstanbul Hükümeti istifa etti. Refet Paşa aynı gün yönetimi TBMM adına devralarak…" (idarî devir). Yıl baskı hatası; dipnot 7-8 ve önceki paragraf (1 Kasım 1922) 1922'yi gösterir; kayıt bunu aynen beyan ediyor | 2 | VAR | hayır |
| 6 | m-943286 (25.11.1922 Edirne protokolü) | Çetin (Edirne) s. 86: "25 Kasım'da Edirne'nin teslimi hakkındaki protokol imzalandı … Edirne, Babaeski, Havsa kazalarıyla … TBMM Hükûmeti idaresi kurulmuştur" (protokol imzası ve idarenin kuruluşu) | 8 | VAR | hayır |
| 7 | Dereköy (Kırklareli), kırılma 1922-11-01 | Gün komşudan (Kırklareli), beyanlı | 9 | BEYANLI | hayır |
| 8 | Havsa, `isg:` yunanistan 1920-07-26 → 1922-10-30 | Başlangıç "gün komşudan: Kırklareli, kendi günü okunmadı" diye beyanlı; ama dalın aynı yerde atıf yaptığı Çetin (Tekirdağ) s. 237 Havsa'yı adıyla verir: "25 Temmuz'da Uzunköprü, Pınarhisar, Havsa, 26 Temmuz'da Malkara, Kırkkilise, Lalapaşa, Edirne işgal edildi" (işgal). Kayıt 26, kaynak 25 Temmuz. Dal dilime dokundu (bitiş ve not), başlangıcı hizalamadı | 17 | **YANLIŞ** | hayır (1 gün, `isg:`, sahip değişmiyor) |
| 9 | Lalapaşa, kırılma 1922-11-01 | Gün komşudan (Edirne); "Lalapaşa Edirne'den sonra teslim" beyanı Mert s. 163 ve Doğruöz s. 305'teki Refet Paşa telgrafıyla tutuyor ("Lalapaşa, Havza, Gelibolu kazalarının teslimi ikmal edilmiş", 1 Aralık 1922) | 9 | BEYANLI | hayır |
| 10 | Meriç (İpsala kuzeyi), `isg:` itilaf 1922-10-30 → 11-18 | Başlangıç program günü, bitiş komşudan (Uzunköprü 18 Kasım, Çetin s. 84); ikisi de beyanlı | 9 | BEYANLI | hayır |
| 11 | m-943280 (30.10.1922 Çorlu ve Silivri) | Mert s. 161-162: "30 Ekim 1922 günü … Çorlu'da toplanarak Çorlu, Vize, Saray ve Silivri kazalarında Türk idaresinin yeniden kurulduğuna dair mazbatayı tanzim ettiler" (mazbata). Çetin (Tekirdağ) s. 250 Çorlu için 31 Ekim der; `ic_not` bunu yazıyor | 8 | VAR | hayır |
| 12 | Boğaziçi (Rumeli yakası), `isg:` itilaf 1918-11-13 → 1923-10-02 | Şehrin günleri Bakar s. 13-14 ("13 Kasım 1918'de … demirledi"; "2 Ekim 1923'te şehirden ayrılmışlardır"); semt için ABİ MERKEZ + beyan yazılı | 9 | BEYANLI | hayır |
| 13 | Babaeski, `isg:` yunanistan 1920-07-24 → 1922-10-30 | Çetin (Tekirdağ) s. 237: "24 Temmuz'da Babaeski ve Meriç (Kavaklı) … işgal edildi" (işgal). Bitiş program günü, beyanlı | 1 | VAR | hayır |
| 14 | Saroz kuzey kıyısı, `isg:` itilaf 1922-10-30 → 11-18 | Kendi günü yok, beyanlı (komşu Keşan) | 9 | BEYANLI | hayır |
| 15 | İpsala, kırılma 1922-11-01 | Fiilî: Çetin (Edirne) s. 84 "20 Kasım'da İpsala'yı … teslim aldılar" (teslim). Hukukî gün #1 gibi. Not: Doğruöz s. 304 (plan) ve Doğruöz (Kırklareli) dn. 349 İpsala için 19 Kasım der; kayıtta anılmıyor | 6, 8 | BEYANLI | hayır |
| 16 | Enez, `isg:` yunanistan 1920-07-28 → 1922-10-30 | Çetin (Tekirdağ) s. 237 ve Doğruöz (Gelibolu) "28 Temmuz'da Enez … işgal edildi" (işgal). Sayfa düzeltmesi: Doğruöz'de cümle s. 293'tedir (PDF 29), kayıttaki "s. 304-305" değil | 1 | VAR | hayır |
| 17 | m-943295 (19.07.1921 Yalova) | Sezer s. (PDF 11): "Yalova Müstakil Bölüğü 19 Temmuz 1921 tarihinde Yalova'yı Yunan işgalinden kurtarmıştır" (kurtuluş). Maddedeki "tamamen boşalttı" ifadesi kaynakta yok; kaynak "kurtarmıştır" der | 1 | VAR | hayır |
| 18 | Edirne, `isg:` itilaf 1922-10-30 → 11-25 | Bitiş Çetin s. 86 (25 Kasım protokolü) VAR; başlangıç program günü, beyanlı | 8 | BEYANLI | hayır |
| 19 | Kofçaz, `isg:` itilaf 1922-10-30 → 11-10 | Kendi günü yok, komşudan (Kırklareli), beyanlı | 9 | BEYANLI | hayır |
| 20 | Kadıköy, kırılma 1922-11-04 | ABİ MERKEZ İstanbul/Üsküdar; "semt İstanbul vilâyeti sayıldı, kendi devir günü okunmadı" yazılı. Merkez günü #5 | 9 | BEYANLI | hayır |

## Hedefli

| Kayıt | Kaynakta okunan | Sınıf | Ağır? |
|---|---|---|---|
| Tekirdağ `isg:` itilaf başlangıcı 1922-10-30 | Mert s. 159: 16 Ekim 1922'de "Tekirdağ'da aynı gün İngiliz birlikleri tarafından işgal edildi". Kayıt 30 Ekim (program günü). Dalın kendi kaynağının iki sayfa öncesi başka gün veriyor | YANLIŞ | hayır (`isg:`, 14 gün) |
| Lüleburgaz `isg:` itilaf başlangıcı 1922-10-30 | Mert s. 159: "Fransızlar ise ancak 17 Ekim günü Lüleburgaz'ı işgal etmeye başlamışlardı" | YANLIŞ | hayır |
| Öteki 24 yerde `isg:` yunanistan → itilaf geçişi 1922-10-30 | Kayıt "s. 304: devrin … 30 Ekim 1922'de başlayacağını yazar; bu yerin kendi tahliye günü okunmadı" diye beyan ediyor. Cümle (Doğruöz s. 304) **TBMM'ye teslimin** başlayacağı günü tarihler, Yunan idaresinin müttefik heyetlerine devrini değil. Mert s. 159: müttefik taburları 14 Ekim akşamı mıntıkalarına vardı; s. 161: Yunan tahliyesi 1 Kasım'da bitti. Yani geçiş 14 Ekim - 1 Kasım arasında yer yer oldu | BEYANLI (beyan metni düzeltilmeli) | hayır |
| Malkara `isg:` yunanistan f 1920-07-24 | Kayıt Mert'ten 24 Temmuz; Çetin (Tekirdağ) s. 237 Malkara için **26 Temmuz** der. Çelişki kayıtta ve defterde yok. Başlangıç dalın değişikliği değil (dal bitişi böldü) | eski hata, BEYANSIZ çelişki | hayır |
| Vize: Mert 30 Ekim, Çetin s. 250 "2 Kasım'da Vize BMM idaresi altına girdi" | İkisi de okundu; kayıt 2 Kasım'ı seçip çelişkiyi `ic_not`a yazmış. `CELISKI-DEFTERI.md`de satırı yok; üçüncü kaynak aranmamış | BEYANLI | hayır |
| Çorlu: Mert 30 Ekim, Çetin s. 250 31 Ekim | Aynı durum; kayıt Mert'i seçmiş, `ic_not`ta yazılı, defterde yok | BEYANLI | hayır |
| m-943281 Vize 2 Kasım, Demirköy 2 Kasım | Vize VAR (Çetin s. 250). Demirköy: Doğruöz (Kırklareli) s. 177 "Demirköy 2 Kasım … teslim edilecekti" (plan); kayıt "teslim planına dayanır" diyor. Atıftaki "ch02 s. 178" bir sayfa kayık | VAR / BEYANLI | hayır |
| m-943282 İstanbul 4 Kasım | Rastgele #5 | VAR | hayır |
| m-943283 Lüleburgaz 8, Babaeski 9, Kırklareli 10 Kasım | Mert s. 162, üçü de adıyla | VAR | hayır |
| m-943284 Tekirdağ 13, Malkara 14, Şarköy 17 Kasım | Mert s. 163 (13 ve 14 Kasım); Çetin s. 251 "17 Kasım'da Mürefte ve Şarköy'ü". Malkara 14/15 farkı `ic_not`ta | VAR | hayır |
| m-943285 Uzunköprü ve Keşan 18, İpsala 20, Enez 23 Kasım | Çetin (Edirne) s. 84: Uzunköprü 18, İpsala 20, Enez 23. Keşan plan günü (Doğruöz s. 304), beyanlı | VAR / BEYANLI | hayır |
| m-943287 Gelibolu 26 Kasım | Doğruöz s. 305 | VAR | hayır |
| m-943290 Çanakkale 10.11.1918 | Arabacı s. 229 (PDF 3): "Çanakkale, 4 Kasım günü denizden 10 Kasım günü de karadan işgal edilmiştir". Makalenin konusu başka (Lapseki Rumları), cümle yan cümle (§4a.3); atıftaki "s. 227-242" makalenin tamamıdır | VAR (zayıf dayanak) | hayır |
| Künye `itilaf-isgal-kuvvetleri` f 1918-11-13 → 1918-11-10 | Dayanak yukarıdaki cümle. Doğruöz (Gelibolu) s. 286: Boğaz'da işgal "9 Kasım 1918 tarihinde resmen başlamıştır" (Seddülbahir ve Kumkale). Künye atlasta kullanılan en erken `isg:` gününe çekilmiş; gerçek ilk işgal günü daha erken. `ic_not`un eski cümlesi "atlas günü donanmanın gelişidir" bayat kaldı | BEYANLI (bayat metin) | hayır |
| m-943291 İzmit 26.04.1920, m-943292/293 Yalova, m-017645 metni | ch06 §8.1 "26 Nisan 1920 tarihinde İzmit'i resmen işgal etti"; Sezer s. (PDF 10) 7-21 Ağustos, 5 Eylül ve dört gün sonra, 15 Eylül; ch06 "28 Haziran 1921" | VAR | hayır |
| Silinen m-017719 | Günleri m-943283 ve m-943284'te duruyor; kayıp yok. Kimlik üretilmiş `kronoloji_sira.json`da kalmış (1 kez) | sorun yok | hayır |
| Bolayır, Çimpe `isg:` yunanistan bitişi 1922-10-03 | Gelibolu kaydından devralınmış (TDV alıntısı, okunmadı); 3 Ekim Mudanya görüşmelerinin başladığı gündür (Doğruöz s. 303), Yunan çekilişi olarak başka kaynakta okunmadı. Yazar raporunda bunu kendisi açık bırakmış | BEYANLI (komşudan) | hayır |

Yapı (betik, 0f8f70614e): evrendeki 45 yerde 1918-1923 arasında ters, sıfır uzunluk, çakışma ve boşluk yok; `isg:` çakışması yok;
işgalci ile hukukî sahip aynı olan dilim yok. `node --check` olaylar.js, olaylar_p0057.js, devletler.js temiz. Yeni kimlikler tekil.
Madde-kırılma: kırılması taşınan 42 yerden 11'ini ±30 günde **adıyla anan** madde yok (Anadolu Hisarı, Ayastefanos, Aydos Kalesi,
Boğaziçi (Rumeli yakası), Rumeli Hisarı, Samandıra, Gelibolu yarımadası güneyi, Karpuzlu, Küfkaynapınarı, Saroz kuzey kıyısı, Uluköy).
Bunlar taşınmadan önce de yalnız TBMM'nin açılış maddesine bağlıydı; yeni açık değildir, ağır sayılmadı. `denetle` ölçülmedi.

Sayım (rastgele 20): VAR 7 · BEYANLI 12 · BEYANSIZ 0 · YANLIŞ 1 · AÇILAMADI 0 | AĞIR 0
Hedeflide ayrıca: YANLIŞ 2 (hafif), eski hata 1.
Eski hatalar (dalın değil): Malkara `isg:` başlangıcı 24/26 Temmuz çelişkisi beyansız.

## Hüküm A: GİRER, ŞARTLI

Rastgele 20'de 1 hata; bu, işin tamamı için kanıt değil, ölçüdür. Ağır hata yok. Asıl iş (42 yerin 23.04.1920 kırılmasının
1922 sonbaharına taşınması, İstanbul 4 Kasım 1922, devir günleri) okunan kaynaklarla tutuyor.

Birleşmeden önce düzeltilecek (yazana döner):
1. Havsa `isg:` yunanistan başlangıcı 1920-07-26 → 25 Temmuz (Çetin, Tekirdağ, s. 237). Kök neden taraması: aynı cümlede adı geçen
   her yer için "gün komşudan" kaydı var mı bakılmalı (betikle; Pınarhisar, Hayrabolu, Midye, Saray dahil).
2. Tekirdağ ve Lüleburgaz `isg:` itilaf başlangıcı: Mert s. 159'a göre 16 ve 17 Ekim 1922; Yunan dilimi de o gün biter.
Düzeltme önerileri (girişi durdurmaz):
3. 24 yerdeki 30 Ekim beyanı: "30 Ekim TBMM'ye teslimin başlangıç günüdür; müttefik işgali 14 Ekim'den, Yunan tahliyesinin bitişi 1 Kasım" diye yazılmalı.
4. Vize (30 Ekim / 2 Kasım) ve Çorlu (30 / 31 Ekim) çelişkileri `CELISKI-DEFTERI.md`ye; Malkara 24/26 Temmuz da.
5. Hukukî gün (1.11.1922) için atlas maddesi yerine akademik kaynak yazılmalı (Bakar s. 17 bu cümleyi taşıyor).
6. Künye `ic_not`undaki bayat cümle; Enez ve Demirköy sayfa atıfları; m-943295'te "tamamen boşalttı" → kaynağın fiili.
Doğrulananlar (yeniden yapılmasın): İstanbul 4 Kasım 1922 · Çorlu/Silivri 30 Ekim · Lüleburgaz 8, Babaeski 9, Kırklareli 10,
Tekirdağ 13, Malkara 14, Şarköy 17, Uzunköprü 18, İpsala 20, Enez 23, Edirne/Havsa 25, Gelibolu 26 Kasım · 1920 işgal günleri
(Tekirdağ 20, Lüleburgaz 22, Babaeski/Meriç 24, Uzunköprü 25, Edirne/Kırklareli/Lalapaşa 26, Vize/Demirköy/Şarköy/İpsala 27,
Enez 28, Keşan 30 Temmuz, Gelibolu 4 Ağustos) · İzmit 26.04 ve 26.09.1920, 28.06.1921 · Yalova'nın üç işgali · Çanakkale 10.11.1918.
Borç ve çelişki: BORÇ: aşama 2 (0a88e9329) denetlenmedi · ÇELİŞKİ (deftere yazılmamış): Vize, Çorlu, Malkara, İpsala 19/20 Kasım.

---

# B · viki-osmanli-3012 = 4de011d89a (yazan: KASA'nın Sonnet alt ajanları, KASA bildirimi)

Evren: dalın kendi commit'leri `424e022f0`, `1d1a5f8c5`, `553e67008`, `fef0b8921`, `f6ba4bbfc` (yalnız rapor), `4de011d89`.
Taban commit mesajlarından: `0d5d6f6e9` (celiski-3012 defter commit'i; 424e022f0'ın atası). Aradaki `ca4f3ffe1` birleştirmedir
(origin/celiski-osmanli-3012), evrene girmez; bu yüzden iki aralık karşılaştırıldı: `0d5d6f6e9..fef0b8921` ve `f6ba4bbfc..4de011d89`.
Birim sayımı betikle (8 veri dosyası vm ile yüklenip kimlik kimlik karşılaştırıldı): **37 birim** = 33 madde (5'inde gün değişti,
1'i ikiz diye silindi), 2 kişi kaydı, 1 ek okuma kartı, 1 kardeş madde. Yazarın sayısı: 43 kayıttan 34'ü bağlandı (18 tam, 16 KISMEN);
fark: denetçi düzeltme commit'inin (4de011d89) dokunduğu m-039172, m-008805 ve Bocskai kartı.
Kapsam notu: evren adının aksine kayıtlar Macaristan, Erdel, Habsburg, Eflak, Venedik ve Arnavutluk maddeleridir; çekirdek
Osmanlı toprak kırılması yok (toprak:true 4 madde: m-038767, m-038541, m-039074, m-039117).
Çekiliş: sıralama anahtarı kimlik (kod birimi sırası); evren 21-200 ⇒ rastgele 20, eşik ≤ 1. Çekilen 21 (1 AÇILAMADI yerine y1).

Okunan (kendim açtım): Erdély története (MEK 02109: 93, 196) · History of Transylvania (MEK 03407: 119, 254) · Juhász K.,
Belvedere Meridionale 24/3 (2012) s. 6-16 · Köpeczi B., Szörényi-Festschrift (2007) · Puskár A. (EPA 02137, 2008) ·
Deutsche Biographie: Andrássy (NDB + ADB), Otto I., Matthias Corvinus, Rudolf II. (ADB), Sigismund (ADB), Elisabeth ·
Hrvatski biografski leksikon «Anžuvinci» · Treccani: Villa (DBI), Morosini (DBI), Valacchia, Lek Ducagin, Scanderbeg ·
Hrvatska enciklopedija «Skenderbeg» · Nánási L., JAP 2017/2 · Korunk 2007/12 · Hengerer, Kaiser Ferdinand III. (2012) ·
AOSR, 140 de ani de la unirea Dobrogei (2018).
AÇILAMADI: real.mtak.hu ve real-eod.mtak.hu (Kárbin; Heka; Erdélyi Országgyűlési Emlékek VI): sunucu curl'e boş yanıt verdi,
iki denemeden sonra bırakıldı. Okunmadı: EB1911 metinleri (sayılmayan kaynak, açmaya gerek görülmedi).

## Rastgele (20 etkin)

| # | Kayıt | Kaynak, cümle; cümle neyi tarihliyor | Kat. | Sınıf | Ağır? |
|---|---|---|---|---|---|
| 1 | m-025151 Varad antlaşması 1538-02-24 | Erdély története (MEK 02109/93): "A békét Nagyváradon, 1538. február 24-én írták alá" (imza). Alıntı aynen | 8 | VAR | hayır |
| 2 | m-038766 Bocskai Erdel prensi 1605-04-05 → 02-21 | Juhász s. 10 (PDF 5): "Az 1605. február 21-i, nyárádszeredai országgyűlésen … Bocskai Istvánt Erdély fejedelmévé … választották" (seçim). MEK 03407/119: 16 Şubat beyannamesi, "Five days later … acclaimed their new prince"; aynı sayfa: "on 20 April 1605, a diet convened at Szerencs had acclaimed István Bocskai ruling prince of Hungary". Ayrım kaynakta var. Not: kapalı hakem kararı Ç-K6-T2I-6'yı (20 Nisan) değiştirir | 1 | VAR | hayır |
| 3 | m-039172 Koalisyon-taç anlaşması ve Wekerle kabinesi 1906-04-08 | Kárbin AÇILAMADI. Korunk 2007/12 (kayıt kardeş maddeye atıfla anıyor): "kompromisszum árán – 1906. április 8-án kinevezte a koalíciós kormányt" (atama). Anlaşmanın günü için kayıt hâlâ EB1911'i gösteriyor | 17 | VAR | hayır |
| 4 | m-039122 Andrássy'nin ayrılışı 1879-10-08 | NDB: "Am 8.10.1879 schied A. aus dem Staatsdienst aus" (hizmetten ayrılış). Başlık ve metin buna göre düzeltilmiş | 1 | VAR | hayır |
| 5 | Kişi othon1 (1815-1867) | NDB: "* 1.6.1815 … † 26.7.1867"; "Im Oktober 1862 zwang eine erneute Militärrevolte O. … zur Rückkehr". 23 Ekim günü yok; kayıt bunu yazıp Britannica'yı gösteriyor | 18 | BEYANLI | hayır |
| 6 | m-038872 Rákóczi prens seçildi 1704-07-06 | Köpeczi (2007): "II. Rákóczi Ferencet 1704. július 6-án választották meg a rendek Gyulafehérvárott erdélyi fejedelemnek" (Erdel prensi seçimi). Madde başlığı ve metni "Macar sınıflarınca / Macar zümreleri adına" diyor; yazar farkı `ic_not`a yazmış ama kullanıcıya görünen metni düzeltmemiş. İkinci kaynak (MEK 03407/254) diyetin 7 Temmuz'da toplandığını yazar; çelişki açık | 17 | **YANLIŞ** | hayır |
| 7 | m-038626 III. Friedrich Macar kralı 1459-03-04 | NDB (Matthias): muhalifler "am 17.2.1459 … zum König" seçti (seçim). 4 Mart taç giyme günü yalnız EB1911'de; kayıt bunu yazıyor, Ç-VIKI2-3012-8 açık | 18 | BEYANLI | hayır |
| 8 | m-039146 Medenî evlilik yasası 1894-06-21 | Heka (real.mtak.hu) | | AÇILAMADI | |
| 9 | m-039091 Beust düştü, Andrássy bakan 1871-11-06 | ADB: "wurde am 13. November 1871 … zum gemeinsamen Minister der auswärtigen Angelegenheiten ernannt" (atama). 6 Kasım yalnız EB1911'de; kayıt yazıyor, çelişki açık | 17, 18 | BEYANLI | hayır |
| 10 | m-038541 Zadar 1346-07-01 | HBL: "završila je Ludovikovim porazom pred Zadrom 1346" (yalnız yıl). Gün yalnız EB1911'de; kayıt yazıyor. `kesinlik` gün düzeyinde kalmış | 18 | BEYANLI | hayır |
| 11 | m-038555 (silindi; m-008805'in ikizi) | HBL: "poslije njegove smrti (11. IX 1382)". Kalan madde aynı günü taşıyor; kayıp yok | 11 | VAR | hayır |
| 12 | m-038768 Báthory Gábor 1608-11-11 → 03-07 | Erdély története (MEK 02109/196): "március 7-én pedig már Báthori Gábor volt Erdély fejedelme" (o gün prens). EOE VI AÇILAMADI; "Kolozsvár" yeri ondan | 1 | VAR | hayır |
| 13 | m-025710 Kandiye kuşatması 1648 (yıl) | DBI «Villa»: "all'assedio di Candia (1648-69)" (yan cümle, yalnız yıl). `kesinlik: yil`; 1649 diyen kaynak Ç-VIKI2-3012-6'da | 18 | BEYANLI | hayır |
| 14 | Kişi francesco-morosini (1619-1694) | DBI (Gullino): "Nacque a Venezia il 26 febbraio 1619"; "Morì a Nauplia il 6 gennaio 1694"; "patteggiò la resa il 6 settembre 1669". Görevden alınma cümlesi yalnız Britannica'da; kayıt yazıyor | 18 | BEYANLI | hayır |
| 15 | m-038767 Lieben 1608-06-25 | ADB (Ritter): "Am 25. Juni 1608 mußte R. durch den Vertrag von Lieben Ungarn, Oesterreich und Mähren an Matthias abtreten" (antlaşma). Alıntı aynen | 8 | VAR | hayır |
| 16 | m-038702 Tokaj diyeti 1526-10-14 | Puskár: "Szapolyai tokaji várába sietett, ahová október 14-re gyűlést hívott össze" (toplantının çağrıldığı gün) | 2 | VAR | hayır |
| 17 | m-038765 Cesur Mihai 1601-08-19 | Enciclopedia Italiana «Valacchia»: "fu assassinato (19 agosto 1601)" (ölüm) | 4 | VAR | hayır |
| 18 | m-024679 İskender Bey öldü, Lek Dukagjini 1468-01-17 | Treccani «Lek»: "Morto costui (1467), L. D. si sottomise alla signoria di Venezia" (yıl 1467). Kayıt "(1467 der)" diye yazıyor, günü kardeş maddeye bağlıyor; o maddenin kaynaklarından ikisini açtım: Treccani «Scanderbeg» "morì … il 17 gennaio 1468", Hrvatska enciklopedija "17. I. 1468" | 18 | BEYANLI | hayır |
| 19 | m-008805 I. Lajos'un ölümü 1382-09-11 | HBL (yukarıda) · ADB «Sigismund»: "Als jedoch Ludwig am 11. September 1382 starb". Kayıttaki alıntı "jedoch"u atlamış | 1 | VAR | hayır |
| 20 | Kart macaristan-bocskai-ayaklanmasi-1604-1606 (değişen cümleler) | 21 Şubat Nyárádszereda ve 20 Nisan Szerencs iki kaynakta da okundu (#2). Kartın gövdesi hâlâ EB1911'e dayanıyor ve metinde "Atlasta…" çalışma dili var; ikisi de daldan önce vardı | §3e | VAR (değişen kısım) | hayır |
| y1 | m-029142 Béla Kun hükûmeti 1919-08-01 | Nánási (JAP 2017/2): "Tanácsköztársaság legtöbb vezetője 1919. augusztus 1-jén Ausztriába menekült. Ekkor … Peidl Gyula vezette kormány alakult meg" (kaçış ve yeni hükûmet). "İstifa etti" fiili kaynakta yok | 1 | VAR | hayır |

## Hedefli

| Kayıt | Kaynakta okunan | Sınıf | Ağır? |
|---|---|---|---|
| m-038802 Linz Barışı 1645-09-16 (çekilişte y2; örnekleme girmedi) | Hengerer (2012): "Linzer Vertrag vom 16. November 1645". Kayıt günü EB1911'den 16 Eylül bırakmış, akademik kaynağın başka gün verdiğini kendisi yazmış (Ç-VIKI2-3012-4 açık) | **YANLIŞ** | hayır (toprak değil) |
| m-038602 Elisabeth 1443-12-13 → 1442-12-19 | NDB "† 19.12.1442 Raab"; ADB "† 19. Decbr. 1442" | VAR | hayır |
| m-039173 Wekerle 1906-04-09 → 04-08 | Korunk 2007/12 (yukarıda); Kárbin AÇILAMADI | VAR | hayır |
| m-039117 Dobruca 1878-11-26 (çekirdek toprak) | AOSR 2018: "Preluarea de facto a regiunii a început în ziua de 14/26 noiembrie 1878 la Brăila" (Rus idaresinden fiilî devralmanın başlangıcı). Gün tutuyor; maddenin "işgal etti" fiili kaynağın "devralma"sıyla uyuşmuyor (metin dalın değil) | VAR; fiil eski hata | hayır |
| m-029090 Gürcistan seçimleri 1919-02-14 | Kayıt günü için açıkça `en.wikipedia.org` gösteriyor; akademik kaynak yalnız "February 1919" der | BEYANSIZ (Vikipedi tek dayanak; `CLAUDE.md`) | hayır |
| KISMEN kayıtlar (betik: 37'de 13) | Günü ya da bir cümlesi hâlâ EB1911, Britannica ya da Vikipedi'de: m-038852, m-039091, m-038541, m-038556, m-038626, m-038802, m-039074, m-029090, othon1, morosini | BEYANLI; borç | hayır |

Yapı: 8 dosyada `node --check` temiz. Silinen m-038555 üretilmiş `kronoloji_sira.json`da 1 kez kalmış. `denetle` ölçülmedi.

Sayım (rastgele 20 etkin): VAR 13 · BEYANLI 6 · BEYANSIZ 0 · YANLIŞ 1 · AÇILAMADI 1 (21 çekilişte, %5) | AĞIR 0
Hedeflide ayrıca: YANLIŞ 1 (Linz), BEYANSIZ 1 (m-029090).
Sınıflama notu: #3'te kaydın `kaynak:` alanındaki akademik kaynak açılamadı; günü, kaydın andığı ikinci akademik kaynakta
okuduğum için VAR yazdım. Bu birim AÇILAMADI sayılsaydı sıradaki yedek Linz olurdu ve rastgele sayım 2 YANLIŞ ile eşiği aşardı.
Karar benimdir, gerekçesi budur; koordinatör katı okumayı seçerse hüküm GİRMEZ olur.

## Hüküm B: GİRER, ŞARTLI

Rastgele 20'de 1 hata; bu, işin tamamı için kanıt değil, ölçüdür. Ağır hata yok. Günü değişen beş maddenin beşi de okunan
kaynakla tutuyor; alıntılar kaynakta geçiyor (iki yerde bir sözcük atlanmış, anlam aynı).

Birleşmeden önce düzeltilecek (yazana döner):
1. m-038872: başlık ve metin "Erdel zümreleri, Gyulafehérvár, Erdel prensi" olmalı (Köpeczi 2007).
2. m-038802: gün ya okunan akademik kaynağa (16 Kasım 1645, Hengerer) ya da yıl düzeyine çekilmeli; EB1911 günü tek başına kalamaz.
3. m-029090: Vikipedi atfı kalkmalı; gün ay düzeyine inmeli ya da akademik kaynak bulunmalı.
Düzeltme önerileri (girişi durdurmaz):
4. Günü yalnız EB1911'de kalan KISMEN kayıtlar (yukarıdaki liste) yıl düzeyine inmeli ya da borca "teyitsiz gün" yazılmalı.
5. Bocskai kartı: gövde EB1911'e dayalı ve "Atlasta…" ifadesi kullanıcıya görünüyor; Emre'nin 25.12 Britannica kararına göre ayrı iş.
6. m-039117 "işgal etti" → "devraldı"; m-029142 "istifa etti" kaynağın fiiliyle hizalanmalı; Juhász adının atıfta yazılması.
7. Kapalı Ç-K6-T2I-6 kararının değiştiği koordinatöre ayrıca bildirilmeli (gerekçe kaynakta tutuyor).
Doğrulananlar (yeniden yapılmasın): m-038766, m-038768, m-038602, m-038555/m-008805, m-039173, m-025151, m-038767, m-038702,
m-038765, m-039122, m-029142, m-039117 günleri.
Borç ve çelişki: BORÇ: real.mtak.hu açılamadı (Kárbin, Heka, EOE VI) · ÇELİŞKİ: yeni yok (yazarın açtıkları defterde).


# C · abi-osmanli2-3012 = 195ea26bcc (yazan: Opus, KASA bildirimi)

Taban: 39dc97a58. Kendi commit'leri (birleştirme hariç, `--first-parent`): a77bf93cc, 65a30c2ed, 6bd9b5086, ab6b03e81,
ec6021713, 0066abd38, 8268759fe, c14b293a8, 80a9d3114, 900aecf9e, 195ea26bc. Birleştirme 14f33ce05 (abi-osmanli-3012 kolu,
ucu fa76f69ba) evren dışı tutuldu; ölçülen aralıklar 39dc97a58..80a9d3114 ve 14f33ce05..195ea26bc.
Evren: **467 birim** = 465 dönem dilimi (438 yalnız kaynak/not, 17 yeni dilim ya da sahip, 7 gün, 2 yeni `d:`, 1 `isg` kaynağı;
151 yer) + 2 yeni madde (m-943220, m-943221). 200'den büyük: rastgele 30, eşik ≤2. Tohum 30122026, çekiliş kaynak açılmadan
önce yapıldı (anahtar: tür|ad|alan|f|sahip; yer başına 1 birim). `denetle` koşturulmadı.

Okunan kaynaklar (hepsi curl ile, başlıksız, 200): Treccani «Atene» (EI), «Nicea» (çevrimiçi ve EI), «Efeso», «Nicomedia»,
«Mistra», «Serbia» (EI), «Bulgaria», «Dobrugia» (EI) · Hrvatska enciklopedija «Istanbul», «Balšići», «Bugarska», «Albanija»,
«Jugoslavija», «Temišvar» · Malltezi, Studia Albanica · Premović, Radovi HAZU Zadar 60 (2018) · Kılıç, U.Ü. FEF SBD 14/25 (2013)
· Alican, MKÜ SBE 11/27 (2014) · Kurt 2018 (dergipark 2247136) · İbn Şeddâd çev. Güneş (dergipark 622938) · dergipark 3645251
(Nâdir Şah) · Miller, The Latins in the Levant (1908, archive.org düz metni). TDV ve Iranica'ya istek yapılmadı.

## Rastgele (30 etkin; 33 çekildi)

| # | Birim | Kaynakta ne var | Sınıf |
|---|---|---|---|
| 1 | Eleusis 1204 → 1311-03-15 atina-dukaligi [gün: t 1456 → 1311] | Treccani Atene: "morì in battaglia, al Cefiso (15 marzo 1311)", dukalık Katalanlara. Yer adıyla yok (beyan var) | BEYANLI |
| 2 | Bursa MÖ 73 roma-cumhuriyeti | Treccani Nicomedia: "capitale del regno di Bitinia e poi della provincia romana di Ponto e Bitinia"; yıl yok (beyan var) | BEYANLI |
| 3 | Dömeke 1388 bizans | Dal yalnız "merkez tanığı yok" beyanını ve Miller çelişkisini ekledi; Miller: Bayezid Domoko'yu Sırp vali Stephen Doukas Chlapen'den aldı (metinde var) | BEYANLI |
| 4 | Edremit MÖ 27 roma-imp | Treccani Efeso: Asia eyaleti (129); şehir adıyla yok (beyan var) | BEYANLI |
| 5 | Muş 1281 ilhanli | Dal "merkez günü kaynaksız" beyanını ekledi; okunacak kaynak yok | BEYANLI |
| 6 | Ereğli (Konya) 1216 selcuklu | Yalnız TDV (karaman, eregli); istek yasak | AÇILAMADI |
| 7 | Ljubovija 1878 | Dal "merkez günü kaynaksız" beyanını ekledi | BEYANLI |
| 8 | İstanbul 1204 latin | HE Istanbul: "1204. podlegao je križarima i Mlečanima… Latinskoga Carstva. Restauracija bizantske vlasti (1261)". Gün (13 Nisan) eski TDV alıntısından | VAR |
| 9 | Drivasto 1396-04-14 venedik [gün] | Malltezi: "Shkodra and Drishti from Gjergj II Balsha in 1396"; HE Balšići: "iduće godine ustupio Mlečanima". Yıl teyitli; 14 Nisan İşkodra antlaşma günü, Drivast için teyitsiz (beyan var; Premović'te de antlaşma metni Drivast'ı saymaz) | BEYANLI |
| 10 | Enevo 1940 | HE Bugarska: "7. IX. 1940. sporazumom u Krajovi dobila je od Rumunjske južnu Dobrudžu"; köy adıyla yok | BEYANLI |
| 11 | Oreshene 1913 | HE Bugarska: "Bukureštu 10. VIII. 1913 … izgubila je južnu Dobrudžu" | BEYANLI |
| 12 | Beri 1338 cobaniler | Yalnız Iranica «Chobanids»; istek yasak | AÇILAMADI |
| 13 | İşkodra 1991-04-29 | HE Albanija: 1991 ilk çok partili seçim; 29 Nisan yok (beyan var) | BEYANLI |
| 14 | Haram 1918 | Dal "DOĞRULANAMADI" beyanını ekledi | BEYANLI |
| 15 | Mora (Tripoliçe) 1281-1349 bizans | Treccani Mistra: "(1348-1460) capitale del despotato"; atlas 1349. Çelişki notta ve defterde (Ç-MORA-3012) | BEYANLI |
| 16 | Strahil 1946 | HE Bugarska: "15. IX. 1946. postaje narodna republika" | BEYANLI |
| 17 | Adranos 1097 bizans | Treccani Nicea: "conquistata nel 1078 dal sultano Solimano, fu liberata nel 1097"; gün yok, yer yok (beyan var) | BEYANLI |
| 18 | Obrochishte 1940 | #10 ile aynı kaynak | BEYANLI |
| 19 | Leblebicihisar 1078 | #17 ile aynı kaynak | BEYANLI |
| 20 | Tutrakan 1946 | HE Bugarska 15. IX. 1946; Treccani Dobrugia "Turtucaia"yı anar | BEYANLI |
| 21 | Balçık 1940-09-07 | HE Bugarska 7. IX. 1940; Treccani Dobrugia: "Balcic … grosso borgo del quadrilatero". Fiilî giriş 21 Eylül ayrı maddede beyanlı (m-943240) | VAR |
| 22 | Goris 1357 altinorda | Yalnız Iranica; istek yasak | AÇILAMADI |
| 23 | Sart MÖ 129 | Treccani Efeso (129); Sardis adıyla yok | BEYANLI |
| 24 | Savin 1946 | #16 ile aynı | BEYANLI |
| 25 | Tebriz 1736-03-08 afsar | dergipark 3645251: "22 Şevval 1148'de (6 Mart 1736) … Moğan kurultayında … taç giydi". Atlas 8 Mart; fark notta beyanlı, gün değiştirilmedi | BEYANLI |
| 26 | Hasköy 1946 | #16 ile aynı | BEYANLI |
| 27 | Rudnik 1281 sirbistan-nemanjic | Treccani Serbia: "nel 1217 elevatosi a regno, indi nel 1346 ad impero, per declinare dopo il 1389"; uçlar sınanmadı (beyan var) | BEYANLI |
| 28 | Kozluca 1410-06-15 suleyman-celebi [yeni dilim] | Kılıç: "(14-15 June 1410). At first, Süleyman succeeded in pushing back Musa … killed on 17 February 1411". Yer adıyla yok; bağ yakınlık (beyan var) | BEYANLI |
| 29 | Ayasuluk MÖ 129 | Treccani Efeso: "Passata sotto il dominio romano divenne capitale della provincia di Asia (129)" | VAR |
| 30 | İnegöl 1078 | #17 ile aynı | BEYANLI |
| y1 | Akhisar (Manisa) MÖ 129 | Treccani Efeso; şehir adıyla yok | BEYANLI |
| y2 | Behisni 1150 selcuklu | Alican: "545/1150 … Behesni şehri … Türkiye Selçuklu Sultanı I. Mesûd'un hâkimiyetine girdi" | VAR |
| y3 | Valjevo 1992-04-27 | HE Jugoslavija: "Srbija i Crna Gora proglasile su 27. IV. 1992. Saveznu Republiku Jugoslaviju" | BEYANLI |

Sayım (30 etkin): VAR 4 · BEYANLI 26 · BEYANSIZ 0 · YANLIŞ 0 · AĞIR 0 · AÇILAMADI 3/33 (%9; yedekle değiştirildi).

## Hedefli

- **İşkodra-Drivast 1393-1396 (m-943220, m-943221, m-940643; 2 yeni `d:`):** Premović alıntıları metinde AYNEN var:
  "Osmanlije su se zadržali više od dvije godine (1393. – 1395.) u Danju, Drivastu i Skadru"; "u rujnu ili u prvoj polovici
  listopada 1395., vratiti od Osmanlija …"; "Prekinuo je veze s Osmanlijama i daljnje plaćanje harača"; "14. travnja 1396.
  zaključio sporazum s Mlečanima". 1395-09-01 iki aylık aralığın ilk günü, beyanlı. VAR. Not: esir düşme Premović'te Eylül
  1392 sonu ("na prijevaru zarobili"), HE'de 1392; teslim yılı 1393 Premović aralığından. Tutarlı.
- **Eleusis 4 yeni dilim (1311, 1388-05-02, 1395, 1402):** Treccani Atene'de hepsi var ("nel 1387 la città e il 2 maggio 1388
  l'acropoli"; "Dal 1395 al 1402 Atene fu in possesso dei Veneziani"; Neri 1394'te öldü). Yer adıyla yok, beyanlı. BEYANLI.
- **Süleyman/Musa dilimleri (Dömeke, Kozluca, Kumanova, Pharsalus; 12 yeni dilim):** günler merkez kayıtlarından; Kılıç'ta
  28 Temmuz 1402, "mid 1409 Musa arrived in Wallachia", Şubat 1410 Gelibolu, 14-15 Haziran 1410, 17 Şubat 1411 var. 13 Şubat
  1410 bu makalede yok (beyan var). BEYANLI. **Küçük kusur:** notlar savaşı "Kosmidion savaşı" diye Kılıç'a bağlıyor; bu ad
  Kılıç'ın metninde geçmiyor ("near the Byzantine capital"). Ad kaynaktan değil; atıftan çıkarılmalı ya da kaynağı yazılmalı.
- **Güney Dobruca 1940:** ilk ölçümde (80a9d3114) 17 köy 25.09.1940'ta, merkezleri 07.09.1940'taydı; pakette (uç 195ea26bc ve
  birlesik-3012) 22 dilim 07.09.1940, 25.09'da kalan yok. Düzelten commit fa76f69ba (abi-osmanli-3012 kolu, birleştirmeyle
  geldi). m-943240 (21 Eylül fiilî giriş) kaynağı lege5.ro ve Şumnu bildirisi: bu turda açılmadı (ölçülmedi).
- **Doğrulanamadı beyanları:** Ahıska: Kurt 2018'de "5 Aralık 1918'de Ahıska ve çevresi Gürcistan Hükümet kuvvetleri
  tarafından işgal edilmiştir" aynen var; defterde (Ç-AHISKA-3012). Urfa: İbn Şeddâd'da Ruha Melik Nâsır'ın elindeki yerler
  arasında sayılır; "1251 sıraları" yılını bu turda metinden çıkaramadım (ölçülmedi); defterde (Ç-URFA-3012).
- **Yazarın kendi beyanı (süreç):** ec6021713 mesajı 16 istekte tarayıcı başlığı kullanıldığını, sonra başlıksız yeniden
  açıldığını söylüyor. Veriye etkisini ölçemem; kural ihlali olarak koordinatöre bildirilir.
- **Çapraz sınama (hüküm dışı):** uç durumuna göre (39dc97a58..195ea26bc, birleşen kol dahil 469 birim) ikinci bir 30'luk
  çekiliş yapıldı; kaynaklar açıldıktan sonra çekildiği için hükme sayılmadı. Açılabilen birimlerde YANLIŞ yok: Lippa 1716
  (HE Temišvar "osvojile 1716"), Vranje 1992, İznik zinciri, Kumanova, Behisni 949/1085 (Alican "338/949", "477/1085"; atlasın
  1084'ü TDV'den, fark notta), Şamahı (Iranica) açılmadı.
- **Yapı:** değişen bütün `data/yerlesimler*.js`, `kronoloji_sinir_komsu.js`, `kronoloji_sinir_halef_1923_2000.js` uç
  durumunda `node --check` temiz. `denetle` koşturulmadı.

## Hüküm C: GİRER

Rastgele örneklemde YANLIŞ/BEYANSIZ 0 (eşik ≤2), AĞIR yok, AÇILAMADI %9. Dalın yaptığı iş büyük ölçüde "merkez kaynağını
adıyla yazmak ve yer adının geçmediğini beyan etmek"tir; okunan her alıntı kaynakta bulundu.
Düzeltme önerileri (girişi durdurmaz):
1. "Kosmidion" adı Kılıç atfından çıkarılmalı ya da adı veren kaynak yazılmalı (12 dilim notu).
2. Tebriz 8 Mart / 6 Mart 1736 farkı CELISKI-DEFTERI'nde bulunamadı ("6 Mart 1736", "22 Şevval" araması 0); deftere yazılmalı.
3. Drivasto 1396-04-14: antlaşma metni Drivast'ı saymıyor (Premović s. 110); gün yıl düzeyine inebilir.
4. m-943240 kaynakları ve Urfa "1251" yılı ikinci bir gözle okunmalı (bu turda ölçülmedi).
Borç: TDV ve Iranica'ya dayalı birimler (Ereğli, Beri, Goris, Şamahı) bu denetimde açılmadı; AÇILAMADI, yok değil.


# D · abi-osmanli3-3012 = 350e7ed3a (yazan: Opus, KASA bildirimi)

Aralık: b463ff054..350e7ed3a (2 commit: a22f27018, 350e7ed3a; birleştirme yok). **Ölçüm: bu dal `origin/birlesik-3012`
76507609a içinde DEĞİL** (`merge-base --is-ancestor` olumsuz); hüküm dalın kendisi içindir.
Evren: **164 birim** = 156 dönem dilimi (98 yalnız kaynak/not, 24 yeni dilim ya da sahip, 22 gün, 4 yeni `d:`, 4 `d:` günü,
4 `d:` kaynağı; 49 yer) + 6 madde (m-954004, -005, -006, -007, -008, m-024467) + 2 künye ucu (Ahaya 1432, Çobanlı 1360).
21-200: rastgele 20, eşik ≤1. Tohum 30122026; çekiliş kaynak açılmadan önce yapıldı. `denetle` koşturulmadı.

Okunan kaynaklar (curl, başlıksız, 200): P. Wing, The Jalayirids (2016; OAPEN kopyasının archive.org düz metni,
oapen-20.500.12657-30061) · Nesirov, SUTAD 42 (dergipark 402523) · Bıyık (106327) · Serdaroğlu, Vakanüvis 3 (555430) ·
Bilgili, Ermeni Araştırmaları 53 (638569) · Bilge, Vakanüvis 2 (368079) · Özgüdenli 2003 (782523) · Məmmədova 2024 (4309242) ·
Hocaoğlu, Cihannüma II/1 (265577) · Miller 1908 (archive.org düz metni) · Office of the Historian (Yugoslavya) · C'de okunan
HE «Bugarska».
Açılmayan: Kocakaplan 2007 ve Akyıldız 2012 (notta yalnız "katalog.marmara.edu.tr", adres eksik; aranmadı) · Sahillioğlu,
Belleten 1990 (adres yok) · Basciani 2009, Kanitz 1904, Rodd 1907, LoC (bu turda denenmedi) · Jireček 1891 (archive.org metni
açıldı, Fraktur OCR'ı bozuk; s. 134 cetveli doğrulanamadı) · OAPEN ve DOAB arama uçları 403 (aşılmadı). TDV/Iranica'ya istek yok.

## Rastgele (20 etkin; 23 çekildi)

| # | Birim | Kaynakta ne var | Sınıf |
|---|---|---|---|
| 1, 3, 5, 9 | Yuper, Oreshene, Zvŭnartsi, Zavet 1990-11-15 | Dal "köy adıyla bağ arandı, bulunamadı; 15.11.1990 okunan metinlerde yok" beyanını ekledi. Jireček cetveli doğrulanamadı (OCR) | BEYANLI |
| 2, 14, 16 | Meğri, Gavar, Kapan 1281 → 1338-07-16 ilhanli [gün] | Wing s. 85-86: "at Aladagh on 27 Dhū al-Hijja 738/16 July 1338, Shaykh Hasan Jalayir retreated, and his forces were defeated". Yer adıyla yok (beyan var) | BEYANLI |
| 4, 10 | İcevan, Goris 1357 altinorda [yeni] | Wing: "Jochid invasion of Azarbayjan in 758/1357"; Nesirov: "57'de Tebriz'i zaptedip Melik Eşref'i öldürmüştü". Yer adıyla yok (beyan var). Not: Wing'e göre Birdi Beg kısa sürede ayrıldı ve boşluğu Ahi Cuk doldurdu; 1357-58'in tamamı Altın Orda değil | BEYANLI |
| 6 | Yeğegnadzor `d:` 1583 | Bilge: "97 köy ve 3 mezradan meydana gelen Dereleyez" Nahçıvan'ın nahiyeleri arasında; merkez Revan bırakıldı (beyan var) | BEYANLI |
| 7, 17 | Gradnitsa, Zheglartsi (Küçük Kaynarca → Silistre) | Bağ kaynağı Kocakaplan/Akyıldız açılamadı (adres eksik) | AÇILAMADI |
| 8 | Eleusis 1388-05-02 atina-dukaligi | Miller'da Eleusis Atina ülkesinde anılır (metinde var); günler C'de Treccani'den doğrulandı | BEYANLI |
| 11 | m-954004 Arran 1360 | Wing s. 105-106: Şaban 759/Ağustos 1358 savaşı ve Üveys'in Tebriz'e girişi; "'Ali Piltan was routed … on 27 Safar 760/28 January 1359"; bahar 1359 Muzafferî; "Akhi Jūq was captured and executed … Thus, by 761/1360, the Jalayirids … had united Azarbayjan and Iraq". Nesirov: 29 Ocak 1359 (fark `ic_not_d`'de) | VAR |
| 12, 20 | Samuilovo, Prilep 1990 | Hocaoğlu: "Çukurova Прилеп (Prilep)", "Самуилово (Samuilovo)" metinde var; gün beyanı aynı | BEYANLI |
| 13 | Ahaya künyesi 1430 → 1432 | Miller s. 391-392: "reserving for himself nothing except the family barony of Kyparissia and the title of prince. The wedding took place … January 1430 … Two years later the last Prince of Achaia died"; "Thus, in 1432 … the whole peninsula was Greek" | VAR |
| 15, 19 | Negotin, Majdanpek 1945-11-29 | Office of the Historian: "In 1946, Yugoslavia became a socialist federation of six republics"; 29.11.1945 yok (beyan var). Kanitz açılmadı; not zaten "yanlış merkez" beyanı | BEYANLI |
| 18 | Altınköprü `d:` 1534 (Kerkük → Erbil) | Sahillioğlu, Belleten 1990 açılamadı (adres yok) | AÇILAMADI |
| y1, y3 | Donji Milanovac, Kladovo 1918-12-01 | Office of the Historian: "Kingdom of Serbs, Croats, and Slovenes in December 1918" (ay; beyan var) | BEYANLI |
| y2 | Vazovo 1913 | "bağ arandı, bulunamadı" beyanı; 10.08.1913 HE Bugarska'da var | BEYANLI |

Sayım (20 etkin): VAR 2 · BEYANLI 18 · BEYANSIZ 0 · YANLIŞ 0 · AĞIR 0 · AÇILAMADI 3/23 (%13).

## Hedefli (koordinatörün zorunlu listesi)

- **Versec / Temeşvar 13.10.1716:** Bıyık: "Temeşvar Sancağı'na bağlı Pançova, Çakova, Vireşçe … kazaları" aynen var; merkez
  düzeltmesi tutuyor. 13 Ekim Temeşvar'ın teslim günü (m-013258), Versec'in kendi günü yok: beyanlı. BEYANLI.
  Ek: Lippa 27 → 30 Temmuz 1552: Serdaroğlu s. 309 "27 Temmuz 1552 tarihinde Tımışvar Kalesi, ardından 30 Temmuz'da Lipova
  Kalesi Osmanlı idaresine girmiştir" aynen. VAR.
- **Kapan-Meğri-Goris 1724-35:** Bilgili s. 120: "Mayıs 1724'de ele geçirilen Hoy, Karadağ ve Kapan livalarının mufassal
  defteridir", nahiyeler arasında "Macirî … ve Zengezûr"; Özgüdenli: Kapan livası "Nahiye: 12 … 282" (TD 911). Başlangıç
  ayı kaynakta (gün 6 Mayıs m-013367'den, bu turda sınanmadı); **bitiş 1735-06-19 Nahçıvan'dan çıkarım**, notta "KOMŞUDAN"
  ve Ç-KAPAN-1724-3012 ile beyanlı. Goris adıyla yok (KISMEN beyanı var). BEYANLI.
- **Yeğegnadzor 1724-1828:** Bilgili: "Sisyan ve Dere Alakes nahiyeleri" Nahçıvan livasında (1727); Məmmədova: "Keşişkənd
  kəndi Dərələyəz nahiyəsinin mərkəzi", Nahçıvan hanlığı Rus işgalinden sonra Nahçıvan eyaleti (1831). 1724-35 dilimi
  BEYANLI. **1747-1828 nahcivan-hanligi dilimi iki uçtan çıkarımdır** (1727 Osmanlı livası ve 1831 Rus eyaleti); hanlık
  dönemini doğrudan gösteren cümle okunan iki kaynakta yok ve notta "BEYANLI YAKLAŞIKLIK" ibaresi bu dilimde yazılmamış.
  Sınıf: BEYANSIZ (hafif; çıkarım kaynaklı ama adı konmamış). Örneklem dışı.
- **Gence / Berde / İcevan 1358-60 Ahicuk:** Wing ve Nesirov alıntıları tutuyor (yukarıda #11). Nesirov: "Çobanîler'den Emîr
  Ahicuk Arran ve Yukarı Karabağ'ı zaptederek". İki ince nokta: (a) Wing Ahi Cuk'u hanedan üyesi değil, "a former amir of
  Malik Ashraf who had entered the service of Jani Beg" diye tanıtır; (b) Wing'de 1359 kışı sonunda "returned to power in
  Azarbayjan", yani Tebriz dahil; atlas dönemi yalnız Arran'da gösteriyor (künye notunda beyanlı). BEYANLI.
- **Çobanlı künyesi 1357 → 1360:** Wing: "by 761/1360 … eliminated … Akhi Jūq and the supporters of Malik Ashraf Chūbānī";
  ayrıca Melik Eşref'in oğlu Timurtaş'ın 761/1360'ta idamı "marked the end of any Chubanid revival". Uzatma kaynaklı. VAR.
  Künyenin `ozet`i hâlâ "1357'ye dek" diyor ve Iranica notunu taşıyor: metin uçla çelişir (düzeltilmeli).
- **Ahaya künyesi 1432:** VAR (#13). m-024467 kaynağında "Britannica" atfı duruyor (dal maddenin `b`'sini değiştirdi, atfı
  bıraktı); Emre'nin 25.12 kararına göre kalkmalı. Damala 1391 (m-954006): Miller 1391 listesi "the barons of Arkadia and
  Chalandritza; and the Archbishop of Patras" aynen; yıl "en geç" sınırı ve sahip çıkarımı beyanlı. BEYANLI. Rodd açılmadı.
- **Küçük Kaynarca'nın 6 köyü → Silistre** (Enevo, Gradnitsa, Grancharovo, Nova Kamena, Okorsh, Zheglartsi): dayanak
  Kocakaplan 2007; **AÇILAMADI** (notta yalnız alan adı var, belge adresi yok). Not kendi beyanıyla "dilim günleri iki
  merkezde aynıdır": harita ve gün değişmiyor; "eski ad-yeni ad eşlemesi GeoNames'ten, akademik teyidi yok" beyanı var.
- **Yapı:** değişen 11 `data/*.js` uç durumunda `node --check` temiz; Ç-ARRAN-1358-3012 ve Ç-KAPAN-1724-3012 defterde.

## Hüküm D: GİRER, ŞARTLI

Rastgele örneklemde YANLIŞ/BEYANSIZ 0 (eşik ≤1), AĞIR yok, AÇILAMADI %13. Zorunlu hedeflerin beşi kaynakta tutuyor; şart
hedefli bulgulardan doğuyor.
Birleşmeden önce düzeltilecek (yazana döner):
1. Yeğegnadzor 1747-1828 nahcivan-hanligi: nota "BEYANLI YAKLAŞIKLIK: 1727 ve 1831 uçlarından çıkarım" yazılmalı ya da
   hanlık dönemini gösteren kaynak eklenmeli.
2. Çobanlı künyesinin `ozet`i yeni uçla (1360) hizalanmalı; m-024467'den Britannica atfı kalkmalı.
3. Kocakaplan 2007, Akyıldız 2012 ve Sahillioğlu 1990 atıflarına açılabilir adres ya da tam künye yazılmalı (bugün
   denetlenemiyor).
Öneri (girişi durdurmaz): Altın Orda 1357-58 dilimi ile Ahi Cuk'un 1357-58 Tebriz hâkimiyeti (Wing s. 104-105) arasındaki
fark CELISKI-DEFTERI'ne not edilmeli; Jireček s. 134 ve Basciani s. 161, 167 ikinci gözle okunmalı.
Borç: D'de açılmayan kaynaklar yukarıda; "denenmedi" ile "açılamadı" ayrı yazıldı.

# Genel notlar (DENETÇİ-2)

- Önceki örneklem raporlarına (denetim/ORNEKLEM-3012.md, ORNEKLEM-BALKAN-TDV-3012.md) en sonda yalnız başlık düzeyinde
  bakıldı; hükümler onlardan bağımsız verildi, karşılaştırma yapılmadı.
- Dört evrende AĞIR bulgu yok. Hükümler: A GİRER, ŞARTLI · B GİRER, ŞARTLI · C GİRER · D GİRER, ŞARTLI.
- Hiçbir veri, not, defter değiştirilmedi; dal itilmedi; tarayıcı açılmadı; alt ajan kullanılmadı.
