# EK OKUMA — SOSYAL İDEOLOJİLER VE SİYASAL-YÖNETİMSEL SİSTEMLER: PİLOT + PLAN (14 Aralık 2026)

Dal: `claude/ek-okuma-ideoloji-1214-eeb3cf` (main'e push yok). Kartlar: `data/ekokuma_sistem_1214_a.js` (`EKOKUMA_SISTEM_1214_A`), `data/ekokuma_sistem_1214_b.js` (`EKOKUMA_SISTEM_1214_B`). Alan adı `sistem`, kart türü `tur:"kavram"`. Yükleyici adları `js/app.js _EKOKUMA_DOSYA_ADLARI` ve `index.html` `<script>` satırına KASA tarafından eklenecek (bu görevde dokunulmadı; BORC-DEFTERI). `sistem:{ad,tanim,terim_ilk_kullanim,somutlasma,yayilma_elestiri}` alt alanlarını arayüz henüz okumaz.
Devrim/darbe/reform/ayaklanma maddeleri bilerek alınmadı (devrim oturumu alanı).

## 1. Aday havuzu (ölçülen, modelsiz betik)

Betik: tarama kodu scratchpad'de (kimlik/t/b ayrıştırması, başlıkta anahtar sözcük). 227 kronoloji dosyasında 23.538 benzersiz kimlik var; tek satırlı ayrıştırma 7.637 kaydı yakaladı (kalan çok satırlı kayıtlar taranmadı → havuz alt sınırdır). Başlığında çekirdek anahtar sözcük (anayasa, cumhuriyet, meşrutiyet, hilâfet, federasyon, meclis/parlamento/senato/konsey/şûra, feodal, timar, divan, lonca, seçim, oy hakkı, bildirge…) olan, savaş/devrim/darbe/isyan/reform içermeyen madde: **210** (önem ≥4: 31; önem 0 sayılan: ~150). Tam taramada tahmini 400-700 aday (ölçülmedi).
Dağılım (kaba): Avrupa ~%55 (İngiliz-Fransız-İtalyan cumhuriyetleri, Polonya, Habsburg, Alman), Osmanlı/Balkan ~%20, İslâm dünyası-İran ~%8, Doğu Asya ~%5, Amerika-Okyanusya-Hawaii ~%7, Kafkasya-Orta Asya-Sovyet ~%5. Afrika, Güney/Güneydoğu Asya, Latin Amerika zayıf: kronolojide başlık anahtar sözcüğüyle yakalanmıyor; kaynak-ilk aramayla (bölüm 3) doldurulmalı.
Kronolojide maddesi olmayan kavramlar (liberalizm, sosyalizm terimi, milliyetçilik, mandaterlik 1920, hilâfetin kaldırılması 1924, Magna Carta 1215, Roma Senatosu/Principatus, Çin sınav/bürokrasi, Mısır/Mezopotamya kutsal krallık) için önce madde önerisi gerekir (Değişmez 2).

## 2. Pilot: 8 kart

| kart | bölge/dil | madde günü | durum |
|---|---|---|---|
| Haklar Bildirgesi — anayasal monarşi | İngiltere (İng.) | 1689-12-26 | çift teyit (Crawford 2021 tez + Cox JEH 2012; ikisi ikincil) |
| 3 Mayıs Anayasası — yazılı anayasa | Polonya (İng./Lehçe) | 1791-05-03 | çift teyit (Butterwick 2021 + Wiązek 2020); "ilk modern" ifadesi güvenli, "ilk yazılı" tartışmalı |
| Kanûn-ı Esâsî — Osmanlı anayasalcılığı | Osmanlı (Tr.) | 1876-12-23 | çift teyit (Cenan 2023 + Bucaktepe 2014); 23/24 Aralık çelişkisi kapıda |
| Timar ve "Osmanlı feodal miydi?" | Osmanlı (Fr./Tr.) | 1432-06-01 (yer tutucu gün) | çift teyit (Gelez 2020 + Küçükkalay 2025 + Görtan tezi) |
| Meiji Anayasası — kokutai | Japonya (İng./Jp.) | 1889-02-11 | **yayin_adayi:false** (tek yazar Andō + birincil NDL metni; Beasley/Banno/Siemes okunmadı) |
| İran Meşrutiyeti — 5 Ağustos fermanı | İran (İng.) | 1906-08-05 | çift teyit (Hashemi D.Phil. 2014 + Katouzian ORA); madde "anayasayı imzaladı" diyor, 5 Ağustos fermandır, Temel Yasa 30 Aralık 1906 |
| Hilâfet devri rivayeti | Arap-İslâm (Tr.) | 1517-09-11 | kesinlik:rivayet; Demir 2019 + Sümer, Belleten 1992 + Somel 2021; gün 10/11 Eylül farkı |
| Avustralya federasyonu | Okyanusya (İng.) | 1901-01-01 | **yayin_adayi:false** (birincil Constitution Act 1900 + Aroney'den yalnız yayıncı özeti) |

Bölge: Batı Avrupa, Doğu Avrupa, Osmanlı (2), Japonya, İran, Arap-İslâm, Okyanusya = 7 (hedef ≥5). 6/8 kart çift teyitli; ancak çoğu ikinci kaynak da ikincil; klasikler (Schwoerer, Pincus, Berktay, İnalcık, Devereux, Davison, Beasley, Banno, Afary, Martin, Arnold, Hassan, Riker, Elazar) her kartta "okunmadı" yazılı. `terim_ilk_kullanim` alanları çoğunlukla "okunmadı". Metinler 133-161 kelime (hedef 150-220: kısa). TDV hiçbir kartta okunmadı (MAC'te TDV erişimiyle Osmanlı/İslâm kartları güçlendirilmeli).

## 3. Gerçek maliyet (ölçülen)

İki Sonnet alt ajan, her biri 4 kart: A 190.642 token / 62 araç çağrısı / 7,2 dk; B 184.932 token / 59 araç çağrısı / 8,5 dk. Toplam **375.574 token / 8 kart ≈ 47 bin token/kart** (≈15 çağrı/kart; atlanan yok). Ana oturum (aday tarama, planlama, doğrulama) ≈130 bin bağlam eklenmedi sayılmaz: kart başı +~16 bin → **uçtan uca ≈ 60 bin/kart**. İlginç pilotuna (≈39 bin) göre %20-50 pahalı: kavram kartı daha çok kaynak okuma ister; sınır koşulları: PDF'i metne çevirme betiği ve 403'ler. Haftalık kullanım başlangıçta %38 (Pazartesi tavanı %90); bu iş sonrası ölçülmedi.
Öngörü: 40 kart ≈ 1,9-2,4 milyon token.

## 4. Sonraki dalgalar (≤2 Sonnet ajan, parça parça; her parçada dur/devam)

| dalga | konu | kart | makine |
|---|---|---|---|
| 1 | Kronolojide günü olan yapılar: Venedik/Dubrovnik/Floransa/Novgorod cumhuriyetleri (aristokratik cumhuriyet), Batav/Commonwealth 1649, Magna Carta/Parlamento 1295/1376 (temsil), Kongeloven 1665 (mutlak monarşi), Ausgleich 1867 (ikili monarşi), Alman Konfederasyonu 1815/İmp. 1871 (federalizm), 1791/1814/1830 Fransız-Norveç anayasaları | ~12 | bulut/MAC |
| 2 | Osmanlı-İslâm: Divan-ı Hümâyun 1451, devşirme 1421, iktâ'/timar karşılaştırması, 1838 Meclis-i Vâlâ, 1908 II. Meşrutiyet, 1920 TBMM, 1923 cumhuriyet, 1924 hilâfetin kaldırılması (madde önerisi), Tunus 1861 | ~12 | MAC (TDV/DergiPark) |
| 3 | Doğu Asya-Hint-Afrika: Hongwu 1368 (imparatorluk bürokrasisi, sınav sistemi), Kurultay/Moğol idaresi, Meiji, Travankur meclisi 1888, Yuan Shikai 1915, Mısır-Habeşistan-Magrib anayasaları | ~10 | MAC |
| 4 | Antik/Roma: Principatus, Senato, Atina demokrasisi, Mısır kutsal krallık, Çin Qin yasacılığı (madde önerisi gerekir) | ~8 | bulut |
| 5 | İdeolojiler (-izmler): liberalizm, sosyalizm, anarşizm, milliyetçilik, mandaterlik, komünizm, faşizm, teokrasi: terim ve uygulama günü farklı; **taraf tutmayan tarih yazımı** | ~10 | MAC; Emre kararları sonrası |

Dil: ek kaynak dili olayın yerel akademisi (Almanca, Fransızca, Lehçe, Japonca, Farsça, Arapça, Rusça, Çince, İspanyolca) — pilotta yalnız İngilizce/Türkçe/Fransızca/Lehçe tam okundu; Farsça/Arapça/Japonca/Çince/Rusça/Almanca/İspanyolca okuma YAPILMADI (borç). Makine bölüşümü: TDV, DergiPark, Iranica gerektirenler MAC (HAVVA mesaide kastırılmaz); kaynağı açık İngilizce/Fransızca akademik işler bulut (`claude/sistem-<no>`, brife dal adı yazılır, itilmemiş iş kayıp sayılır).

## 5. Emre'ye sorulacak kararlar (siyasi hassas; cevap gelene kadar dalga 5 bekler)

1. **Komünizm/sosyalizm, faşizm, milliyetçilik, teokrasi, mandaterlik kartları** yazılsın mı; yazılırsa kural: yalnız akademik tanım + tarihyazımı tartışması, değer yargısı yok, karşılaştırmalı en az iki farklı akademik gelenek (ör. Batı + Sovyet/Çin tarihyazımı) — onay?
2. **Cumhuriyet/hilâfet/laiklik** kartları (1923-1924) Türkiye için hassas: aynı kural + "Atatürk dönemi resmî tarihyazımı" ayrımı beyanı — onay?
3. **Çağdaş sınır:** en geç hangi tarihe kadar (öneri: 1945; 1945 sonrası yaşayan siyasi tartışmalar kart dışı)?
4. **Rivayet ve "ilk" iddiaları** (ör. "ilk yazılı anayasa", "Osmanlı halifeliği devri") kart başlığında soru biçiminde mi kalsın (pilot böyle)?
5. Kart uzunluğu: 133-161 kelime kısa; kavram kartı için 150-220 isteniyor mu, yoksa şema bütünlüğü için mevcut uzunluk yeterli mi?

## 6. Borçlar (BORC-DEFTERI'ne)

- Yükleyici satırları (KASA): `ekokuma_sistem_1214_a`, `ekokuma_sistem_1214_b`.
- `sistem:{}` alanı için arayüz ve `denetle` şema kontrolü yok.
- Okunmayan: yukarıda sayılan klasikler; Meiji için Beasley/Banno/Siemes/Itō Commentaries kokutai şerhi; İran için Afary/Martin/Kurzman/Browne/Iranica (403); Avustralya için Riker/Elazar/Quick-Garran/Galligan; hilâfet için Arnold/Hassan/Kramer/Mikhail/Hathaway ve geniş hilâfet kavramı tartışması (kartta yok); TDV (hiçbir kartta).
- Çelişki (CELISKI-DEFTERI, kapıda): Kanûn-ı Esâsî 23 vs 24 Aralık 1876 (Cenan 23; madde 23 kaldı); Hilâfet devri 10 vs 11 Eylül 1517 (Sümer OCR belirsiz; madde 11); Meiji/İran maddelerinin "anayasayı imzaladı" ifadesi (İran: ferman 5 Ağustos 1906, Temel Yasa 30 Aralık 1906 → madde başlığı düzeltme önerisi).
- Kronoloji madde önerileri (kart bağlayamayan kavramlar): bölüm 1 sonu.
- Timar kartı madde günü `06-01` yer tutucu (kaynağı yalnız ay/yıl); gün teyidi yapılmadı.
