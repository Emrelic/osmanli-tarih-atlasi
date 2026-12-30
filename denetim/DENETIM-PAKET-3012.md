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
- TÜBA Millî Mücadele'nin Yerel Tarihi c. 10 (978-625-8352-72-6): ch01 Çetin, Edirne (basılı 59-62, 84-86 = PDF 61-64, 86-88) ·
  ch02 Doğruöz, Kırklareli (basılı 144, 177-178 = PDF 40, 73-74, 81) · ch03 Çetin, Tekirdağ (basılı 237, 250-251 = PDF 37, 50-51) ·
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
