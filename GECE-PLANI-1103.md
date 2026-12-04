# GECE PLANI — 3 Kasım 2026 (haftalık limit Perşembe 00:00'da sıfırlanıyor)

Hazırlayan: EMRELİC 1 KASIM. Ölçüm saati 3 Kasım ~01:30.

## Durum
- Erişilebilen tek oturum KASA PAZAR; HAVVA, UMIT ve LAB oturumları **offline**.
- Her makinede Claude uygulamasında **yeni bir oturum aç** ve aşağıdaki promptu yapıştır.
- `main`e yazan tek makine yine **KASA**. Öteki makineler kendi `<makine>-1103-*` dallarını
  GitHub'a iter; KASA bunları kapıdan geçirerek `main`e alır. Aynı dosyaya iki el yazmaz.

## Eczane mesaisi kuralı (HAVVA ve UMIT)
Mesai saati **09:00–19:00** (Emre, 3 Kasım).
- **Mesai dışı:** tam güç. Aynı anda en çok 3 araç koşturan alt ajan.
- **Mesai içi:** en çok **1** alt ajan çalışır. Oturum kendi başlattığı python süreçlerinin
  (PID'le, başkasınınkine dokunmadan) önceliğini `Idle`a çeker ve çekirdek sayısının ~%20'siyle
  sınırlar:
  `$p=Get-Process -Id <PID>; $p.PriorityClass='Idle'; $p.ProcessorAffinity=<maske>`
  Maske 8 çekirdekte `3` (2 çekirdek), 4 çekirdekte `1` olur.
- **RAM sınırı:** koşu iki işçiyle ~15 GB tutar; bu, süreç öldürülmeden düşürülemez.
  - HAVVA'da koşu gündüz `Idle` öncelikle sürer; RAM'i aynen kullanmaya devam eder.
  - Gündüz RAM'in de %20'yi geçmemesi şartsa, koşu yalnız gece yapılabilir (19:00'da başlar,
    ertesi gün ~11:00'de biter; son 2 saati mesaiye taşar). Bu karar Emre'nin.

---

## PROMPT 1 — HAVVA (koşu + renk/künye indeksi)

```
HAVVA GECE 1103. CLAUDE.md'yi ve KOSU-YAYIN.md'yi oku. Rolün: koşu + yayın inişi + renk.
1) KOŞU 33: önce koşu 33'ün sürüp sürmediğini ölç. Sürmüyorsa main'in son hâlinden HEMEN başlat
   (KOSU-YAYIN.md). Koşu biter bitmez iniş zincirini onay beklemeden push kapısına kadar götür.
2) RENK + KÜNYE İNDEKSİ (Emre'nin 4. maddesi). Koşu sürerken yalnız Sonnet alt ajanla çalış:
   - denetim/DUNYA-1102/renk_bekleyen.md listesini ve renk_olc'nin "yakın ama değmeyen" 248
     kaydını (tavan 72) ölç.
   - Her biri için renk önerisi yaz: komşu devletlerden ayırt edilebilsin, aynı hanedanın
     ardılları aynı renk ailesinden olsun.
   - Devlet indeksini (devletler.js) renk anahtarıyla eşle: harita: anahtarı olmayan ya da
     BOYALAR'da olmayan künye var mı?
   - Öneriyi denetim/RENK-1103/ altına yaz.
   - renkler.py tuz dosyasıdır: koşu 33 inip koşu 34 başlamadan önce tek partide uygula,
     sonra koşu 34'ü başlat.
3) ECZANE MESAİSİ (09:00–19:00): en çok 1 ajan çalışır. Koşu süreçlerinin önceliğini Idle'a
   çek ve ~%20 çekirdekle sınırla (yalnız kendi PID'lerin). Gece tam güç.
4) Rapor: EMRELİC 1 KASIM'a kısa yaz (koşu başlangıcı, iniş, renk partisi).
```

## PROMPT 2 — UMIT (ilk 100 devletin çapraz denetimi)

```
UMIT GECE 1103. CLAUDE.md'yi oku. Main'e PUSH YOK: işin umit-1103-top100 dalına gider,
KASA alır. İş: Emre'nin "tarihin en önemli 100 devleti" listesinin kronoloji ve harita
uyumunun çapraz denetimi (Emre'nin 3. maddesi).

Her devlet için:
a) Künye eşleme: devletler.js'te hangi id'ler var (bir devlet birden çok künyeye
   bölünmüş olabilir)? Hangileri eksik?
b) f/t ve evreler: en az 2 bağımsız akademik kaynakla çapraz teyit. Devletin kendi
   akademik kaynakları ve komşularının kaynakları kullanılır; çelişkide üçüncü kaynak.
c) Kronoloji: kuruluş, başkent değişimleri, büyük fetih ve kayıplar, antlaşmalar, yıkılış
   maddeleri var mı, tarihleri doğru mu? Eksik maddeler yazılır.
d) Harita uyumu: bu devletin s: dönemleri olan yerleşimlerinin kırılmaları kronoloji
   maddeleriyle karşılanıyor mu (Değişmez 2)? En geniş sınır dönemindeki yerleşim
   sahipliği kaynakla uyuyor mu?

Çıktı: denetim/TOP100-1103/<sıra>-<id>.md dosyaları (bulgu, kaynak, önerilen düzeltme
satırı) + denetim/TOP100-1103/OZET.md. Veri dosyalarına YAZMA; düzeltme önerisini
KASA uygular.

Model: araştırma Sonnet alt ajan, çatışma kararı Opus, Haiku yok. Gece en çok 3 ajan.
ECZANE MESAİSİ (09:00–19:00): en çok 1 ajan, kendi python PID'lerin Idle + ~%20 çekirdek.
Her 10 devlette bir dalı origin'e it ve EMRELİC 1 KASIM'a 4 satır yaz.
Kaynak kuralları CLAUDE.md'deki gibi: TDV ilk başvuru, Vikipedi yalnız yol gösterici.

Liste (sırayla):
1 Roma İmp · 2 Moğol İmp · 3 Osmanlı · 4 Britanya İmp · 5 Han · 6 Abbasi ·
7 Ahameniş · 8 Bizans · 9 Tang · 10 Qing · 11 Rus Çarlığı/İmp · 12 Emevi ·
13 İspanyol İmp · 14 Ming · 15 Makedonya (İskender) · 16 Sasani · 17 Maurya ·
18 Babür · 19 Yeni Asur · 20 Mısır Yeni Krallık · 21 Sovyetler · 22 Fransız sömürge
imp · 23 Portekiz İmp · 24 ABD · 25 Raşid Halifeler · 26 Büyük Selçuklu · 27 Yuan ·
28 Altın Orda · 29 Timur · 30 Asya Hun (Hsiung-nu) · 31 Göktürk · 32 Kutsal Roma ·
33 Frank/Karolenj · 34 Gupta · 35 Akkad · 36 Eski Babil · 37 Hitit · 38 Part ·
39 Selevkos · 40 Fatımi · 41 Safevi · 42 Memlük · 43 Song · 44 Qin · 45 Zhou ·
46 Kuşan · 47 İlhanlı · 48 Habsburg · 49 Delhi Sultanlığı · 50 Kartaca · 51 Shang ·
52 Sui · 53 Liao · 54 Jin (Cürçen) · 55 Tibet İmp · 56 Uygur Kağanlığı · 57 Hazar ·
58 Avrupa Hun (Attila) · 59 Çağatay · 60 Gazneli · 61 Harezmşah · 62 Eyyubi ·
63 Anadolu Selçuklu · 64 Endülüs Emevi · 65 Muvahhid · 66 Mısır Eski Krallık · 67 Ur III ·
68 Yeni Babil · 69 Med · 70 Ptolemaios · 71 Atina · 72 Çola · 73 Vijayanagara ·
74 Maratha · 75 Durrani · 76 Japonya (Tokugawa + Japon İmp) · 77 Joseon · 78 Khmer ·
79 Srivijaya · 80 Majapahit · 81 İnka · 82 Aztek · 83 Maya (Tikal/Calakmul) · 84 Mali ·
85 Songhay · 86 Gana · 87 Aksum · 88 Habeş (Süleymani) · 89 Kanem-Bornu · 90 Sokoto ·
91 Kuş (Nubya) · 92 Lehistan-Litvanya · 93 İsveç İmp · 94 Hollanda sömürge imp ·
95 Prusya/Alman İmp · 96 Fransa Krallığı + Napolyon · 97 Venedik · 98 Kiev Rus ·
99 Macaristan Krallığı · 100 Birinci Bulgar
```

## PROMPT 3 — LAB (enklav / eksklav denetimi)

```
LAB GECE 1103. CLAUDE.md'yi ve KOSU-YAYIN.md'nin "üretilmiş haritayı ölçmek" kısmını oku.
Main'e PUSH YOK: işin lab-1103-enklav dalına gider, KASA alır. LAB zayıf: en çok 1 alt ajan,
Sonnet.
İş: Emre'nin 5. maddesi, enklav ve eksklav denetimi.
1) ÖLÇ: koşu 32 çıktısında (main, kosu_damga 32) her yıl dilimi için her devletin parçalarını
   say. Ana gövdeden kopuk parçalar eksklavdır, başka devletin içinde kalan parçalar enklavdır.
   Ayrıca yerleşimlerdeki s.eksklav alanını oku (247 kayıt). Aday listesini
   denetim/ENKLAV-1103/ADAYLAR.md'ye yaz: devlet, yıl aralığı, parça, alan km², içindeki
   yerleşimler.
2) Adayları alanı büyükten küçüğe sırala. Her aday için gerçek bir eksklav mı, yoksa
   eksik yerleşim, yanlış dönem ya da noktasız bölgenin emilmesi sonucu oluşan bir yapay
   ürün mü, onu araştır.
   Ara koridordaki yerleşimlerin kronolojilerine bak: o yıllarda koridor kimindi? Kaynak
   akademik olmalı (CLAUDE.md kaynak sırası).
3) Hüküm yaz: GERÇEK (kaynakla) · YAPAY (sebep + önerilen veri düzeltmesi: hangi yerleşim,
   hangi dönem) · BİRLEŞMELİ (ara yerleşimin dönemi yanlış).
   Düzeltmeyi kendin uygulama; KASA uygular.
4) Her 20 adayda bir dalı origin'e it ve EMRELİC 1 KASIM'a 3 satır yaz.
```

## PROMPT 4 — EMRELİC ikinci oturum (çeviri altyapısı, Emre'nin 6. maddesi)

```
CEVIRI 1103. CLAUDE.md'yi oku. Main'e PUSH YOK: emrelic-1103-ceviri dalı, Emre siteye bakıp
onaylayacak.
1) TASARIM: denetim/CEVIRI-1103/TASARIM.md. Kaynak dil Türkçedir.
   - Her çeviri kaydı {madde id, dil, metin, kaynak_ozet = Türkçe metnin hash'i} taşır.
   - Türkçe metin değişince hash tutmaz, çeviri "bayat" sayılır ve site o maddede Türkçeyi
     gösterir.
   - Bir betik yalnız bayatları yeniden çevirir. Böylece site bitmeden çeviriye başlanabilir;
     sonraki ekleme, düzeltme ve çıkarmalar bütün dillere otomatik olarak "yeniden çevir"
     listesi olarak düşer.
2) ALTYAPI: arayüz metinlerini (js/app.js, index.html) bir sözlük dosyasına çıkar; dil seçici ve
   ?dil=en desteği ekle. Dil dosyaları data/ceviri_<dil>_*.js, tembel yüklenir.
3) PİLOT: arayüz + devlet adları + çekirdek kronoloji (olaylar*.js, ~7300 madde) İngilizce.
   Tarih ve özel adlar için kural: devlet adları için o dildeki yerleşik akademik ad kullanılır.
4) Sıradaki diller (konuşan sayısı ve yayılım): İngilizce, Arapça, İspanyolca, Fransızca,
   Rusça, Çince, Hintçe, Portekizce, Almanca, Japonca, Farsça, İtalyanca, Korece, Lehçe,
   Felemenkçe, Yunanca. Sonra öteki diller.
Sonnet alt ajan, en çok 2. Bitince siteyi tarayıcıda ?dil=en ile sına ve ekran görüntüsünü
EMRELİC 1 KASIM'a bildir.
```

---

## KASA (zaten çalışıyor; Emre'nin 1. ve 2. maddeleri)
- D adımı: yerleşim sahipliğinin kayıt kayıt gerçek kaynakla teyidi.
  - Öncelik: başkentler, kronolojide adı geçen yerleşimler, ilk 100 devletin yerleşimleri.
  - Toplu kaynak devralma reddedildi; kaynaksız kalan dönem dürüstçe kaynaksız kalır.
- UMIT, LAB ve HAVVA'nın dallarını ve önerilerini kapıdan geçirerek `main`e alır.

## Şifreler
Kullanıcı adı ve şifre paylaşma; Claude şifre giremez (güvenlik kuralı). Iranica, JSTOR ya da
kurumsal erişim için:
- Emre EMRELİC'teki uygulama içi tarayıcıda (ya da Chrome'da) **kendisi giriş yapar**.
- Ardından EMRELİC oturumu o açık oturumdan insan hızında okur.
- KASA okunacak listeleri hazırlar: `denetim/DUNYA-1102/IRANICA-LISTE.md` ve `JSTOR-LISTE.md`.
