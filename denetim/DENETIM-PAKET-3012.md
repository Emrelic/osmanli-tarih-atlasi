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
| 2 | m-038766 Bocskai Erdel prensi 1605-04-05 → 02-21 | Juhász s. 9 (PDF 4): "Az 1605. február 21-i, nyárádszeredai országgyűlésen … Bocskai Istvánt Erdély fejedelmévé … választották" (seçim). MEK 03407/119: 16 Şubat beyannamesi, "Five days later … acclaimed their new prince"; aynı sayfa: "on 20 April 1605, a diet convened at Szerencs had acclaimed István Bocskai ruling prince of Hungary". Ayrım kaynakta var. Not: kapalı hakem kararı Ç-K6-T2I-6'yı (20 Nisan) değiştirir | 1 | VAR | hayır |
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
