# ALMANYA H5b — 1866 İLHAK EVREN MADDELERİ (9 Aralık 2026)

Taban: `almanya-H5-1209`. Yazılan: `data/kronoloji_sinir_almanya_1866.js` (4 madde, index.html'e bağlanmadı, kimlik yazılmadı), `data/devletler.js` (hannover ic_not_t + Prag maddesi başlığı/ic_not). Doğrulama: node+vm, devletler uzunluğu 2315 (değişmedi), id taraması (prusya, hannover, nassau, frankfurt-serbest-sehri mevcut). denetle/paketle koşulmadı.

| t | olay | kaynak (AÇILDI/OKUNDU) | durum |
|---|---|---|---|
| 1866-10-03 | Hannover ilhakı (devletler: prusya, hannover) | IEG-Mainz HGISG Hannover.php «Besitzergreifungspatent vom 3. Oktober 1866…»; verfassungen.de GS S.591 | 2 kaynak; LeMO 1.10.1866 karşıt (hakem: 3.10) |
| 1866-10-03 | Kurhessen ilhakı (devlet: prusya; künye YOK, karar bekler) | verfassungen.de GS S.594 + Annexionsgesetz sayfası | tek kaynak tipi; LAGIS okunmadı |
| 1866-10-03 | Nassau ilhakı (prusya, nassau) | Wiesbaden Stadtlexikon «am 03.10.1866 auf Schloss Babelsberg…» + GS S.597 | çift teyit; 09.10 törenli ilan ic_not'ta |
| 1866-10-08 | Frankfurt ilhakı (prusya, frankfurt-serbest-sehri) | Frankfurter Personenlexikon node/9678 «am 8. Oktober 1866 formell vollzogen»; GS S.600 (10-03 patent) | HAKEM BEKLİYOR (10-08 Vollziehung; 10-03 için bağımsız ikinci kaynak yok) |

Okunmayan/yapılmayan: LAGIS Hessen, Kulturerbe Niedersachsen (403, aşılmadı), reichsgesetzblatt.de Frankfurt GSS (bu oturumda yeniden açılmadı). verfassungen.de URL'si H5'teki hâliyle değil, arama sonucundaki gerçek adres kullanıldı (`/preussen/gesetze/leiste1860-1869.htm`).

## Hannover künyesi
Yalnız `ic_not_t` sonuna "KARAR VERİLDİ…TAŞIMA BEKLİYOR" notu eklendi (künyede ayrı `ic_not` alanı yok). `t`, `s:` değişmedi.

## Prag maddesi (m-027861, hannover gömülü)
Eski b: «Prag Barışı ile Avusturya, Prusya'nın Hannover, Hessen-Kassel, Nassau ve Frankfurt'u ilhakını kabul etti.»
Yeni b: «Prag Barışı (md.IV): Avusturya, Alman Konfederasyonu'nun feshini tanıdı ve Almanya'nın Avusturya'sız yeni düzenine rıza gösterdi, Prusya'nın Main hattının kuzeyinde kuracağı daha sıkı birliği tanımayı vaat etti; antlaşma Hannover, Hessen-Kassel ve Nassau'yu adla anmaz.»
Kaynak: MJP https://mjp.univ-perp.fr/traites/1866prague.htm (md.IV alıntısı; Hanovre/Hesse/Nassau metinde yok, Francfort yalnız md.7 komisyon yeri). `t`, `tur`, `kimlik` değişmedi; silme yok. `kaynak:` alanında Britannica/Vikipedi duruyor (dayanak olamaz; dokunulmadı, borç).
Aynı yanlış olgu m-027860 (alman-konfederasyonu bloğu), m-027859 (nassau), m-027858 (frankfurt) maddelerinde de var; kapsam dışı bırakıldı (borç).

## Çeviri etkisi
Anahtar biçimi `KAYNAK:tarih:sıra` + FNV-1a özeti (bayat olur). `ceviri_en_olay_*.js`te gömülü devlet kronolojisi maddesi için anahtar bulunamadı (1866-08-23 için yalnız OLAYLAR_AVMAC_FINAL_1029:1866-08-23:0). Çeviri etkisi ölçülmedi/bulunamadı; çeviri dosyalarına dokunulmadı.
