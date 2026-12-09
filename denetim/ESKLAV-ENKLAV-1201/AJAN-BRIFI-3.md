# Kaynak turu 3 — ZORUNLU OKUMA eki (1 Aralık 2026)

Bu brif AJAN-BRIFI-2.md'nin üstüne gelir; orada yazan her şey geçerli. **İlk tur başarısız oldu:** ajanların çoğu
hiç WebFetch/WebSearch yapmadan genel bilgiyle hüküm yazdı. Web araçları ÇALIŞIYOR (TDV arama sayfası HTTP 200
döndü, madde sayfaları okunuyor). Bu turda aşağıdakiler ZORUNLU:

1. **Her kayıt için en az bir arama + en az bir sayfa okuması.** Sırayla: TDV (`https://islamansiklopedisi.org.tr/arama/?q=<kelime>`,
   sonra çıkan maddeyi aç; "Madde İçerikleri" sekmesi `&p=t` başka maddelerdeki geçişleri gösterir) → bulunamazsa
   DergiPark/TTK/İSAM/akademik yabancı kaynak (WebSearch ile aday bul, sayfayı WebFetch ile OKU).
2. Birbirine yakın kayıtlar (aynı devlet/bölge) tek kaynakla işlenebilir; yine de her kayıt için okuma kanıtı yaz.
3. Çıktıdaki her nesneye şu iki alanı EKLE: `"okuma_kaniti": "açılan URL + sayfada bulduğun ilgili cümlenin kendi cümlelerinle özeti"` ve
   `"fetch_sayisi": <o kayıt için yaptığın arama+okuma sayısı>`. Kanıt yoksa `durum` `okundu` OLAMAZ.
4. `kaynak` alanına kullandığın URL ve sayfa/madde adı yazılır. Okuyamadıysan (403, boş, paywall) `okunamadi` yaz ve
   **User-Agent değiştirmeye çalışma, başka kaynağa geç**. Hiç denemediysen `denenmedi` — ama bu turda `denenmedi` kabul edilmez,
   en az bir deneme yap. Aradın ama sonuç çıkmadıysa `bulunamadi`.
5. Genel bilgiyle hüküm yazabilirsin ama `durum` en fazla `ozet` olur ve bu yine kabul edilebilir bir tamamlama DEĞİLDİR; amaç `okundu`.
6. **Deniz aşırı koloni/ada kayıtlarında** (ana gövde ile parça arası deniz, "kara koridoru" anlamsız): kaynak aramana gerek yok;
   `sonuc: "GERCEK"`, `alt: "DENIZASIRI-KORIDOR-ANLAMSIZ"`, `durum: "denenmedi"` yaz, ama parçanın o tarihte var olduğunu kısaca
   (1 arama ile) doğrularsan daha iyi. Zamanını kara kayıtlarına ayır.
7. Dosya adı: girdi `kuyruk3_R<N>.json`, çıktı `sonuc3_R<N>.json` (aynı dizin). Bitince dosyayı JSON olarak ayrıştırıp (py -I -c ile) kayıt sayısını doğrula.
8. Bitirince raporda: kaç kayıt, kaç `okundu`, toplam fetch/arama sayısı, `okunamadi`/`bulunamadi` sayıları.
