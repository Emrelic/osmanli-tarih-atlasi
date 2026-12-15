# HARİTA GERİYE — Dalga 6 (1941-1950) + Dalga 7 (1931-1940), HAVVA 15.12.2026

Dal: `harita-geri-d6-d7-1215` (temel `origin/claude/harita-2000-dalga2-54e55e`). Plan: `koordinasyon/HARITA-GERIYE-DAGITIM-1215.md`.

## Yöntem
- Ölçüt: CShapes 2.0 (icr.ethz.ch, CC BY-NC-SA; YALNIZ ÖLÇÜT, geometri kopyalanmadı). Olaylar `arac/harita_olay_eslestir.py` ile çıkarıldı: 1931-1950 = **75 olay**.
- Her olayda el değiştiren alan (önceki kayıt − sonraki kayıt) içindeki atlas yerleşimleri bulundu; atlas sahibi gün−1 / gün+1 ve ±3 yıl içindeki en yakın sahiplik kırılması ölçüldü (betik scratchpad `olc_d67.py`; 5650 yerleşim, 749 satır).
- Karar ölçütü: F8 (Emre, 5 Eki 2026: de jure devir antlaşma gününde) + kronoloji maddesiyle aynı gün. CShapes günü tek başına dayanak sayılmadı.

## Düzeltilen (4 konu, 15 kayıt)
| Konu | Kayıt | Eski | Yeni | Dayanak |
|---|---|---|---|---|
| Birinci Viyana Hakemliği | Léva (Levice) | Çekoslovakya → Slovakya 1939-03-14 | Macaristan 1938-11-02 → 1945-04-04 | Gyebnár 2023 s.144 dn.7 (doi 10.17048/EKKETDIKonf.20.2023.143); dönüş günü komşudan, beyanlı |
| Chaco Barışı | San Ignacio de Zamucos | Paraguay 1923-10-29 (atlasın eski zaman sınırı, olay değil) | Bolivya → Paraguay 1938-07-21 | kaydın kendi kaynağı (Buenos Aires Barışı 21 Temmuz 1938) + madde 1938-07-21 |
| Craiova Antlaşması | Silistre, Balçık, Hacıoğlupazarcığı, Tutrakan, Küçük Kaynarca | Bulgaristan 1940-09-25 (fiilî) | 1940-09-07 | F8 + iki kronoloji maddesi 1940-09-07 |
| Potsdam | Breslau, Liegnitz, Oppeln, Glatz, Gleiwitz, Elbing, Stettin; Königsberg | Polonya 1945-06-05; Königsberg Almanya → 1945-08-02 (künye aşımı) | almanya-muttefik-isgali 1945-06-05 → 1945-08-02, sonra Polonya / SSCB | F8 + maddeler 1945-08-02; Königsberg'in künye aşımı kalktı |

## Atlas doğru, CShapes günü farklı (dokunulmadı)
Münih bölgeleri 1938-10-01…10 (bölge bölge işgal) · Danzig 1939-09-01 · Fin Karelyası 1940-03-12 · Baltık ilhakı 1940-08 (CShapes 06-02) · Besarabya 1940-06-28 · Karpat-Ukrayna 1945-06-29 antlaşması · Kore 1945-08-26/09-09 · G. Sahalin 1945-09-02 · Tayvan 1945-10-25 · Malaya 1946-04-01 · Keşmir'in katılması 1947-10-26 · Kalat 1948-03-27 · Newfoundland 1949-03-31 (CShapes referandum günü 1948-07-22) · Hollanda Yeni Ginesi 1949-12-27 · Tibet 1951-05-23 (On Yedi Madde; CShapes 1950-10) · Macar-Çek güney Slovakya dönüşü 1945-04-04 (CShapes Paris 1947-02-10).

## Ölçek dışı (atlas çözünürlüğünde değişim yok)
Fransız Batı Afrikası iç sınırları (Yukarı Volta 1932/1947, Mali-Moritanya 1944), Komorlar'ın Madagaskar'dan idarî ayrılışı 1946, Burma'nın Hindistan'dan ayrılışı 1937 (atlas zaten ingiliz-burma), Aden 1937, Sarra üçgeni 1934 (kasıtlı boşluk), Ekvador-Peru 1942 (Andoas zaten Peru), Yeni Gine iç bölgeleri (kasıtlı kabile boşluğu), antik/harabe noktalar (`bit`).

## Yapılmayan / borç
- `denetle`, `paketle`, `surum_damgala` HAVVA'da koşmadı (yazma makinesi kipi) → KASA kapısı.
- Hat (D/E/F `d_sinirlar`) yazımı bu dilimde YAPILMADI: 1931-1950 sınır hatları için NE 10m + kaynak eşlemesi ayrı iş (B-HAVVA-1215-2).
- Atlasta olup CShapes'te olmayan 1931-1950 kırılmaları (ters yön) taranmadı.
- Léva'nın kendi 1945 dönüş günü ve Chaco'da 1932-1935 fiilî Paraguay işgali (`isg:`) okunmadı.
