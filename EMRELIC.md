# EMRELIC raporu — 16.12.2026 — devir (bağlam ağır)
## Yapılan (hepsi origin dalında; main'e itilmedi)
- hizli-yol-ac-1216: 13 UMIT kartı açıldı · hizli-yol-ac-1216b: 15 kart · -1216c: 3 kart · -1216d: 6 kart · -1216e: selahaddin (tek kaynak TDV, ihtiyat ic_not'ta)
- kart-duzelt-1216: 5 canlı kart düzeltildi · kart-duzelt-1216b: clermont + prut desteksiz cümleler · gizli-kart-aday-1216: aday ve sınama TSV · emrelic-teyit-1215: 33 kartta teyit notu
## Yarım / açık
- Borç: BORC-DEFTERI B-EMRELIC-1215-1…9 (-8 okunmayan kartlar, -9 sonraki 30 durumu; kart-duzelt-1216b dalında).
- "Sonraki 30" sırası: $TEMP/top30b.json (aday TSV sıra 11-40; açılmışlar+hassaslar atlı). Yeniden üret: GIZLI-KART-ADAY-1216.tsv (origin/gizli-kart-aday-1216) üzerinden, scratchpad top30b.js mantığı.
- TDV bloke kuralı: TDV 16.12'de Chrome'dan 403 verdi; aşılmaz, "okunmadı" yazılır. Selahaddin tam metni 403'ten önce okundu.
- DergiPark/PDF adayları: onem-iran-a-hosrev-perviz (Argun PDF), onem-iran-b-adududdevle (Bilgin), onem-iran-b-bagrat-1064 (Güven, Sönmez), tartisma-abdulaziz-olumu-1876, ilginc-bayezid-demir-kafes (Zema açık erişim), bizans-manzikert (Neville/Theotokis), onem-iran-b-buhara-ibn-sina (Willinsky/Reisman), komsu-viyana-1529, tartisma-kardes-katli, tartisma-kurulus-gaza-tezi, iran-nadir-sah-hindistan-ganimeti, iran-hataayi-*, iran-hafiz-*; online: sv-pavia-1525 (HLS), sistem-meiji (NDL), ulasim-suveys/panama.
- Yöntem: Treccani/CIUS Chrome'da JS-render olduğundan curl "yok" yanlış alarm; Chrome sayfa içi fetch (2.5 sn aralık) kullan. PDF: indir → $TEMP/umit_pdf, pdftotext, OCR için gevşek regex.
- Açma kuralı: teyit:"teyitli", yayin_adayi:true + ic_not_teyit notu; hassas (devrim/darbe/soykırım…) atlanır; ≥8 kart/dal.
## Emre'den beklenen
- Yok (push KASA'dan; dalları koordinatör iletir).
## Ölçülemeyen
- 5 teyit kartı (B-EMRELIC-1215-7) okunmadı; Hertslet/Somali, bolge0073 TDV II. Mahmud slug.
## ÇELİŞKİ — yeni oturumun ilk işi (koordinatör 16.12)
- ilginc-gemiler-karadan-halic (gemiler-karadan-1453) kartı: HAVVA bağımsız örneklemde UYUŞMAZ buldu. Kart "günü ayrışır" diyor; Turan-Altınkaynak (DergiPark) "tarihinde Osmanlı, Bizans, Latin kaynakları hemfikir" diyor. Önceki oturumum UYUŞUR demişti.
- Yapılacak: (1) ilgili cümleyi iki kaynakla yeniden oku, (2) hakem sonucunu ic_not + CELISKI-DEFTERI.md'ye yaz, (3) kart cümlesini kaynağa uydur. Kart KASA'da işaretli kalır.
- Ayrıca: 1216'daki öteki 12 kartın tam metin örneklemini HAVVA ile çapraz yap.
