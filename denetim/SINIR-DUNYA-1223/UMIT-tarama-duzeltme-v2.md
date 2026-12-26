# UMIT — TARAMA DÜZELTMESİ v2 (KASA uyarısı üzerine, 23.12.2026)

Hata: ilk betiğim (harita_olay_dok.js) yalnız data/olaylar*|kronoloji*.js dosyalarının üst düzey dizilerini ve 1885-2001 aralığını taradı (2.943 madde). KASA'nın düzeltilmiş toplayıcısı (kimliği "m-" ile başlayan her nesne, data/*.js hepsi + devletler.js künye kronolojileri) ile **34.480 madde** tarandı. Aynı eşleme mantığı (devlet kimliği ya da madde metninde ülke adı, ±30 gün) yeniden koşuldu: UMIT-olaylar-v2.tsv.

## Sonuç (68 olay, Amerika+Okyanusya, 1886-2000)
| hüküm | v1 (2.943 madde) | v2 (34.480 madde) |
|---|---|---|
| UYUMLU | 23 | 39 |
| FARKLI (>3 gün) | 2 | 2 (aynı: NZ 1907, Porto Riko 1898) |
| MADDE-YOK | 43 | 27 (statü satırları dahil) |

Alanı gerçekten değişen sınır-değişimi/oluşum/bitiş içinde MADDE-YOK: **17 satır** (v1: 29): 1949-07-01 PNG oluşumu, 1949-06-30 Yeni Gine bitişi, 1948-07-22 Kanada, 1930-07-06 Fransız Guyanası, 1920-06-28 Yeni Gine, 1909-07-09 Peru/Brezilya/Bolivya (3 satır), 1903-05-19 Fransız Polinezyası, 1902-11-20 Şili/Arjantin (2), 1900-12-31 Queensland, 1899-11-14 Solomon, 1899-03-24 Şili/Arjantin (2), 1898-07-06 Hawaii oluşumu, 1893-03-15 Solomon. Zayıf (yalnız ülke adı) eşleşmeler elle doğrulanmadı; ör. 1900-12-31 New South Wales satırının en yakın maddesi (Aşanti) yanlış, ama federasyon maddesi (1901-01-01) aynı aralıkta var.

## UMIT-oneri-hakem dosyasındaki önerilerden ZATEN VAR olanlar (yazılmamalı)
- Panama 1903-11-03 (Kolombiya'dan ayrılış) var · Alaska 1959-01-03 var ("Alaska 49. eyalet") · Hawaii 1959-08-21 var ("Hawaii 50. eyalet") · Newfoundland 1948-07-22 ikinci referandum var, fiilî birleşme 1949-03-31 var · Yeni Gine mandat 1920-12-17 var · Rabaul 1914-09-17 var · Porto Riko yürürlük 1899-04-11 var · Salomón-Lozano imza 1922-03-24 var · Petrópolis 1903-11-17 var.
- **Hâlâ eksik (öneri geçerli):** Leticia fiilî devir 1930-08-17 (kural: harita günü fiilî devirdir; atlasta yalnız imza günü maddesi var) · Şili–Arjantin hakem kararı 1902-11-20 · Puna de Atacama 1899-03-24 (fiilî devir günü bulunamadı) · Porto Riko fiilî ABD denetimi 1898-10-18 · 1909 Brezilya-Peru 8 Eylül / Bolivya protokolü 15 Eylül · Solomon 1893/1899 · Fransız Polinezyası 1903.
- Yani 10 adaydan 5'i (Panama, Alaska, Hawaii, Newfoundland, Yeni Gine mandat/Rabaul) zaten maddeli; ajanın "madde YOK" kabulü v1 taramasına dayanıyordu.
