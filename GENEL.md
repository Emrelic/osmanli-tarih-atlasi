# GENEL plan — 08.12.2026 21:35 — MACAIR 8 ARALIK

## Emre'nin emri (08.12 21:28, genel koordinatör sohbetinden)
- Perşembe 00:00 (TR) sıfırlamasına kadar kalan haftalık pay işe çevrilecek: israf yok, savurganlık yok,
  yanan pay yok. Ağırlık araştırma ve denetleme.
- "eski worktreelerin silinmesi gerekiyor ise silinsin bunun gerekip gerekmediğine o bilgisayarın
  koordinatörü karar versin"
- EMRELIC dahil bütün bilgisayarlar aktif.
- Roma, Batı Roma, Doğu Roma (Bizans) ve 1204 sonrası parçaları Osmanlı düzeyinde doldurulacak:
  kronoloji, harita doğrulaması, kişi kartları, ek okumalar, savaşlar, görseller (imparator, saray,
  sikke, mozaik, yapı).
- Eksik dil çevirisi: PLANLANACAK, BAŞLANMAYACAK (son gün paya bakılır).
- Site denetimi (arayüz, yazılım, kaynak, materyal) kurulup raporlanacak.
- UMIT'te GitHub jetonu yenilenecek; oturum Emre'ye adım adım yol gösterecek.

## Bütçe (ölçüm 08.12 21:29: haftalık %61; kalan %39, süre ~26 saat)
Paylar TAHMİNDİR, ilk dalga ölçülünce düzeltilir: Roma programı %26 · site denetimi %4 ·
kapı + koordinasyon + iniş %5 · çeviri/yedek %4. Toplam %96'da bütün araştırma durur, commit + push edilir.
Kullanımı yalnız MACAIR ölçer; "DUR" mesajı oradan gelir.

## Makine görevleri
| Makine | Görev | Eşzamanlı alt ajan |
|---|---|---|
| EMRELIC | Roma programı BAŞI: envanter + R1 (Cumhuriyet ve Principatus) + R2 (Geç Roma, Batı Roma) | 4 |
| HAVVA | #209/#211 bitince R3 (Bizans 395-1081) + R4 (Bizans 1081-1453) | gece 4; Çarşamba 09-19 en çok 2 |
| UMIT | R5 (1204 parçaları: Latin İmp., İznik, Trabzon, Epir, Atina, Mora vb.) + jeton yardımı + çeviri açığı PLANI | gece 3; Çarşamba 09-19 en çok 2 |
| LAB | Site denetimi: arayüz, yazılım, kaynak, materyal eksikleri; öncelikli rapor | 2 |
| KASA | main kapısı; hazır dallar; araştırma dallarını sırayla indirme; KASA yük ve EczAsist ölçümü | 1 |
| MAC | koordinasyon, kullanım ölçümü, koşu/dolgu durumu | 0 |

## Roma programı kuralları
1. Önce kısa ENVANTER: depoda Roma/Bizans için ne var, Osmanlı'da olup bunlarda olmayan ne (madde,
   kişi kartı, savaş, ek okuma, görsel). Boşluğu olmayan yere token harcanmaz.
2. Her parça kendi dalında: roma-<R1..R5>-1208. Kendi yeni dosyaları: data/<tur>_<kisaltma>.js.
   index.html, yerlesimler*.js (koşu inişine kadar bekletiliyor) ve motor dosyaları DEĞİŞTİRİLMEZ;
   yerleşim/harita bulguları parça raporuna liste olarak yazılır.
3. Küçük partiler: her parti sonunda commit + push (main'e değil). Yarım kalan token yanmasın.
4. Kaynak kuralı CLAUDE.md'deki gibi (akademik; Vikipedi tek dayanak olamaz; tarih uydurma yok).
   Görsel yalnız açık lisanslı; lisans + kaynak URL kayda yazılır.
5. Araştırma alt ajanı Sonnet; Haiku yok. Aynı dosyaya iki ajan yazmaz.
6. İlk dalga KÜÇÜK (alt ajan başına tek parti); bitince MACAIR'e "dalga bitti: kaç ajan, kaç madde"
   yaz. Ölçüme göre dalga büyütülür ya da küçültülür.

## Worktree temizliği (karar makine koordinatöründe)
Silmeden önce: commit'siz ya da itilmemiş içerik varsa yedek dalına it. İçeriği yedeklenmemiş worktree
zorla (--force) silinmez. Silinenleri ve geri kazanılan diski raporuna yaz. Temizlik token harcatmasın:
toplu ve betikle, uzun inceleme yok.

## Bekletilen (koşu inişine kadar)
havva-partiB-ceviri-1204, postit-203/204/205/209/211, worktree-esklav-enklav-1201,
havva-bosluk-bizans-1204, havva-kronoloji-kalan-1204

## Emre'den beklenen
#210/#212/#213 (beklesin mi, şimdi mi) · depo büyümesi/Pages · site girişi (SMTP, Google yayını,
gizlilik sayfası) · ~121 MiB silme · A∪dolgu sınır çizgisi ve desen · Mac dolgusunun yeniden başlatılması.

## Emre'nin öncelik sırası (08.12 ~23:00) — bundan sonraki görevler buna göre
1. Kronoloji maddelerinin tamlığı ve doğruluğu
2. Harita uyumu ve tutarlılığı
3. Ek okuma kartları (kişi, olay, yer, mimari eser, tartışma)
4. En önemli dillerin çevirisi
5. İkinci derece diller
Çeviri şimdilik başlatılmaz. Bütün dillerin bir tur kontrolü Roma programından sonra, azar azar.
Roma görsellerinde PD/CC0 + CC BY/BY-SA kabul (yazar + lisans gösterilir).

## KAPI SIRASI (9 Aralık 01:55, MACAIR 8.75) — "hazır" denmeyen indirilmez
1. HAZIR: umit-balkan-duzeltme-1208 @10a461e67 (kapıda).
2. Emre'nin KASA ekranındaki doğrudan onayıyla: umit-dil-ac-1208 @01326e0b4.
3. HAZIR: roma-bagla-1208-b @7022e4e57 (Roma verisi + görseller içinde; atıf LAB'da doğrulandı). Kapıda ihlal çıkarsa geçirme, bildir.
İNDİRME: umit-balkan-kaynak-1208 (öneri/denetim), lab-roma-denetim-1208 ve lab-site-elestiri-1208 (rapor), roma-R* ve roma-gorsel dalları (bağlama dalında; ayrıca inmez), postit-212/213 ve öteki bekletilenler (koşu inişine kadar).
Süre: site dosyası değiştiren işler ~15:00'ten önce kapıda olmalı (KASA ölçümü).
4. HAZIR (Roma'dan sonra; tabanı roma-bagla): guven-paketi-1209 @b410480e1 (LAB doğruladı). paketle/damga koşmadı. (02:50)


## ÜLKE KAMPANYALARI — 9 Aralık 2026 15:30 (MACAIR 8.75; Emre'nin emri)
Amaç: gece 23:00'e kadar haftalık token payını (%77 -> ~%100) yakmak; sabahtan sonra yarım iş bırakmamak.
Hız tavanı: saatte en çok %3 haftalık kullanım. Hızı yalnız MACAIR ölçer; DUR derse hemen commit+push edip dur.
Sıra: 1) Rusya (EMRELIC) 2) Almanya (UMIT, mesaide hafif) 3) İngiltere 4) Fransa 5) İran — her saat ölçümüyle açılır.
Her kampanya aynı şablon (Roma programı gibi): ① envanter (atlasta o ülkenin devletleri, künye, s: zinciri, kronoloji, kişi,
ek okuma; eksik/boşluk listesi) ② kronoloji maddeleri (gün hassasiyetli, akademik kaynaklı, hakemli karar, Değişmez 2)
③ harita uyumu (künye+s: zinciri+yerleşim; yazma-makinesi kipi: yalnız kendi dalına commit+push, main'e DEĞİL)
④ kişi kartları ⑤ ek okuma kartları (kaynak+lisans). Kaynak kuralı CLAUDE.md'deki gibi; TDV'de durma;
Wikipedia tek dayanak değil. Emre kaynak sitesini tarayıcıda açmayı kabul etti: izin gerekirse GENEL'e/Emre'ye yaz.
Kapsam adları:
- RUSYA: Rus knezlikleri, Kiev Rus, Moskova Knezliği/Büyük Dukalığı, Rus Çarlığı, Rus İmparatorluğu, Sovyet Rusya ve SSCB, Rusya Federasyonu.
- ALMANYA: Kutsal Roma-Germen İmparatorluğu, Prusya, Habsburg/Avusturya, küçük Alman devletleri/kontluk/dükalık,
  Alman İmparatorluğu, Weimar, Nazi Almanyası, Batı/Doğu Almanya, birleşik Almanya.
- İNGİLTERE: İngiltere/İskoçya/Galler/İrlanda krallıkları, Büyük Britanya, Birleşik Krallık, İngiliz İmparatorluğu.
- FRANSA: Frank/Fransa krallığı, imparatorluklar, cumhuriyetler, Vichy, sömürgeler.
- İRAN: Ahameniş, Part, Sasani, halifelik sonrası İran hanedanları, Safevi, Afşar, Zend, Kaçar, Pehlevi, İran İslam Cumhuriyeti.
Eczane mesaisi (Pzt-Cmt 09-19; bugün Çarşamba): HAVVA/UMIT'te Claude+Python <=%25 CPU, <=2 hafif ajan; ağır iş yok.


## İŞ DAĞITIMI ÖNCE ÖLÇÜLÜR — Emre, 9 Aralık 2026 (kalıcı kural; KASA işledi, MAKINELER.md'ye de)
İş/oturum dağıtımından önce ölç: ① işin büyüklüğü ② makinenin kapasitesi ③ makinenin yükü (boş RAM, CPU)
④ en boş uygun makine. İş en boş / en büyük bardağa verilir; ölçüm sayısı dağıtım mesajında yazılır.
Ölçüm 9.12 17:15 (boş/toplam RAM): HAVVA 12,5/23,7 GB CPU %11 · KASA 7,1/15,9 · UMIT 6,0/15,7 · EMRELIC 5,2/11,9 · LAB 1,6/7,9.

## KAPI DURUMU (KASA, 9.12 17:20)
- Roma İNDİ: main be630a957 (16:27→17:02, 35 dk).
- Kapıda: kunye-duzeltme-1209 (guven-paketi-1209 dahil), birleşim 4fae85a6b, BORC-DEFTERI 4 satırıyla.
- Sıra: 8 dil (umit-dil-ac-1208, Emre onaylı) → Almanya tek birleşim (H3b ucu + A15 + H6 + A10 + S1 + E1, index.html bağlamasıyla)
  → rusya-kronoloji/ingiltere (2215c53ca) → iran-A/B/duzeltme, rusya-lublin.
