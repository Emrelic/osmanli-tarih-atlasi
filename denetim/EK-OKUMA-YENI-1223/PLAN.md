# EK OKUMA YENİ KARTLAR — PLAN (MACAIR 22 ARALIK, 23.12.2026, Emre emri)

Emre emri: ① tartışma ② magazin ③ ilginç olaylar ④ rivayetler ve halk anlatıları ⑤ sebep-sonuç kartlarını akademik
kaynaktan üret, uygun kronoloji maddelerine serpiştir; ⑥ ayrıca HER SAVAŞ için savaş anlatısı kartı: nasıl geçti, ordu
büyüklükleri, top/tüfek/atlı sayısı, zayiat, komutanlar, harekât, yenilen/yenen.

## Ölçüm (23.12, modelsiz, 405 data/ekokuma_*.js + savaslar*.js)
- Mevcut kart ≈2.600; **gizli (yayin_adayi true değil) ≈2.300**. En çok: tartışma 676 gizli/42 açık, sebep-sonuç 524/56,
  savaş-hikâyesi 389/23, magazin 125/2. Yani bu beş türde asıl iş ÜRETMEKTEN çok **teyitli olanı açmaktır** (tek ciddi
  kaynak kuralı, CLAUDE.md 22.12).
- **Gerçek boşluk:** rivayet/halk anlatısı (menkibeler 7, kabile-halk 9), ilginç/şok olaylar (sok-haberler 11, merak 2),
  savaş anlatısı (309 savaş kaydı; günü bir savaş-hikâyesi kartıyla eşleşen yalnız ~104; mevcut kartlar ≈600 karakter,
  "ilginç yön" tarzı, ordu/zayiat/komutan/silah dökümü YOK).
- Dizin: `denetim/EK-OKUMA-YENI-1223/savas-dilim-<MAKİNE>.tsv` (309 savaş, tarih sıralı, 5 dilim ≈62).

## Kural (değişmez)
Tek ciddi akademik kaynak yeter (CLAUDE.md "EK OKUMA KARTI"); kaynak AÇILIP OKUNMUŞ olmalı; rakam kaynakta aynen olmalı
("X'e göre", aralık; kaynaklar çelişirse iki rakam + kaynak, birini seçme); Vikipedi/forum/popüler site kaynak olamaz;
kullanıcı yorumu karta girmez; `kesinlik:` zorunlu (kesin|tartismali|iddia|rivayet; rivayet/halk anlatısı = `rivayet`,
kaynakta "anlatılır" diye geçer, olgu gibi yazılmaz). Kart olaya `olay:["YYYY-MM-DD|madde adı"]` ile bağlanır, o madde
kronolojide VAR olmalı (gün aynen). Kart kotası olayın önemine göre (EK-OKUMA.md §④ "bütçe").

## Savaş anlatısı kartı
Şema (mevcut şema, yeni alan YOK; app.js değişmez): `tur:"savas-hikayesi"`, id öneki `sa-`, `kisa` 1 cümle sonuç;
`metin` ≤900 karakter DAR gelirse aynı savaş için İKİ kart: `sa-<ad>-seyir` (taraflar, komutanlar, harekât, seyir, sonuç)
ve `sa-<ad>-rakam` (ordu büyüklükleri, top/tüfek/atlı, zayiat; her rakam kaynaklı, ay/yıl gibi "ayrıntı yok" açıkça yazılır).
`ic_not`: "SAVAŞ ANLATISI 23.12 (Emre emri): kaynak X". Bulunamayan alan boş geçilir, UYDURULMAZ ("kaynakta ordu sayısı
verilmiyor"). Meydan savaşı/çarpışma öncelikli; kuşatma ve deniz savaşı da dahil. Yeni `tur` ya da uzun metin
gerekiyorsa (EKOKUMA_TUR + denetle limiti) ek okuma sekmesi oturumuna borç yaz, önce pilot.

## Pilot (ilk iş, her makine)
Her makine kendi dilimlerinden 5 savaş (en bilinenleri) için kart yazar, `denetle` 0, dalına commit+push, bana 5 satır:
kart sayısı, kaynak tipi, kaynakta olmayan alan sayısı, harcanan token (tahmin). Pilot sonucuna göre tam üretim
(dilim başına ≈62 savaş) ya da şema/limit düzeltmesi. Tam üretim kararını koordinatör verir, makine pilotu bitirince durur.

## Beş tür için iş bölümü
- ③④ (ilginç olaylar, rivayet/halk anlatıları): ÜRETİM. Kaynak: folklor/tarih monografileri, hakemli makaleler, TDV (menâkıb,
  destan, rivayet maddeleri). Kronoloji maddesine bağlı, `kesinlik:rivayet|iddia`.
- ①②⑤ (tartışma, magazin, sebep-sonuç): önce AÇMA turu (gizli kartların tek ciddi kaynakla teyidi, `yayin_adayi`),
  sonra yeni üretim yalnız kartı olmayan önemli olaylar için.
- Dağıtım (gece gezisi/B2/Chrome işleri bitince, sabah): savaş dilimleri 5 makineye (tsv adı = makine); ③④ EMRELIC +
  HAVVA'nın boş vaktinde; ①②⑤ açma turu KASA (kapıya yalnız koşu sonrası) ve UMIT (Chrome turuyla birlikte).
- Bulut mu: kaynak sitelerine erişim sorunlu (403); bilgisayar. Savaş anlatısı pilotu hariç bulut kullanılmaz.
- Bütçe: pilot ≈ makine başına küçük; tam savaş üretimi büyük (≈300 savaş × 1-2 kart). Pilot sonrası ölçülüp Emre'ye
  tavan/zaman raporu verilir (haftalık %: ölçülecek).
