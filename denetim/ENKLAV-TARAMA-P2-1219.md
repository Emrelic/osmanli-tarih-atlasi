# Enklav taraması PARÇA 2 — Avrupa/Akdeniz, 82 satırın gerçeklik sınaması (19 Aralık 2026)

**Durum: PARÇA 2 YARIM — kaynak teyidi yapılamadı.** Veri değiştirilmedi. Dosyalar: bu rapor + `ENKLAV-TARAMA-P2-1219.tsv` (82 satır, 54 olgu).

## Ne yapıldı
- Seçim: Parça 1'de `parca=P2`, sınıf EKSKLAV/ENKLAV/ENKLAV-DEVLET, ömür > 1 yıl, ≥ 1.000 km², eski hüküm `SINANMADI` → **82 satır**. 82 satır **54 olguya** indirildi (aynı yer-aynı dönem tek olgu).
- Her olgu için: sınıf (eksklav / enklav / artefakt / denizaşırı-benzeri / tabi aralığı), ön hüküm ve düzeltme önerisi yazıldı (TSV).
- Teyit: iki Sonnet alt ajanı 54 soruyla (`sorular.md`) arama yaptı. **İkisi de akademik sayfa açıp okuyamadı**; web araması Vikipedi/ayna döndürdü, cevaplar ajanların bilgi birikiminden geldi. CLAUDE.md'ye göre bu **teyit değildir**.

## Sonuç (satır sayısı; hepsi KAYNAKSIZ ÖN HÜKÜM)
| ön hüküm | satır |
|---|---|
| GERÇEK DEĞİL (ön) | 33 |
| OKUNAMADI (hüküm yok) | 22 |
| ÇELİŞKİLİ (ön) | 15 |
| GERÇEK (ön) | 12 |

**Resmî hüküm: 82 satırın tamamı OKUNAMADI** (akademik kaynak okunmadı). "Ön hüküm" yalnız Parça 3 öncesi öncelik içindir, veriye girmez.

## Öne çıkan bulgular (ön hüküm; teyit şart)
Gerçek eksklav/enklav olmaları beklenenler: Batı Berlin (alan şişkin 12.753 km²), Kaliningrad (başlangıç 1990-03-11 erken, fiilen 1991 sonu; kimlik sovyet-rusya→rusya), Doğu Prusya 1920-39, Doğu Prusya 1701-1772, Ren/Vestfalya 1815-66, Avignon, Freiburg/Konstanz, Franche-Comté, Sırp Krajina Vukovar, Orašje, Ada Kaleh (alan şişkin).
Artefakt beklenenler (GERÇEK DEĞİL): Münih ("Bavyera enklavı"), NDH parçaları, Vichy, RK Ukraine, İspanya Milliyetçi gövde, Bukovina, Valais 1810-13, Lübeck, Pisa, Preslav, Kasım/Ryazan "Altın Orda çevresi", Thomond, Erdel 1526-51.
Sahip/kimlik hataları: **Benevento 1809-14 papalık değil** (Talleyrand prensliği), Lucca 1799-1802 Fransa'ya katılmadı, Norapat 1918-20 Sovyet değil Ermenistan, San Sebastián 1936-09 Milliyetçi, Memel manda yönetimi, Kerak.
Koridor: Posavina (Brčko) koridoru gerçek görünüyor; Doboj bağlı.
**Gözlem (eski hükümlerle çelişki):** T0041 (İspanya Milliyetçi, Sevilla–Badajoz–Salamanca, 1936-08-14→) eski hükmü GERÇEK; ama Badajoz 1936-08-14'te güney-kuzey bitişti. T0044 Bukovina 1772-95 GERÇEK de aynı soruyla yeniden bakılmalı.
**Kaynak çelişkisi:** Gyula düşüşü 2 Eylül (atlas) / 10 Eylül 1566 (MNL listesi); Ada Kaleh Trianon 1920 vs Lozan 1923; Kaliningrad kopukluk tarihi.

## Bulamadığım / okuyamadığım
Treccani, HLS, TDV, Hrvatska enciklopedija, Deutsche Biographie gibi kaynakları ajanlar açamadı; ben de WebFetch'e sahip değildim. Yeni ajan dalgası aynı sonucu verir. TDV/Iranica 403 riski var.

## İstek
Teyit için **Claude in Chrome (Emre'nin Chrome'u)** ile Treccani/HLS/TDV/DergiPark sayfalarını okutmak, ya da bu turu "kaynaksız ön hüküm" olarak kabul edip Parça 3'e geçmek. Öneri: Chrome ile en öncelikli ~15 olgu (O01-O06, O09-O12, O20, O25, O45, O46, O52); sonra Parça 3.

## Maliyet
Haftalık: başlangıç %38. İki ajan ~200 bin token; bu oturum ~190 bin bağlam. Haftalık % sonda ölçülür.

## Chrome teyit eki (19.12.2026)
Claude in Chrome ile Treccani okundu (açılıyor); yalnız 3 olgu teyit edildi, her biri TEK kaynakla (çift teyit değil). Kalan olgular hâlâ OKUNAMADI.

| Olgu | Hüküm | Kaynak |
|---|---|---|
| O12 Benevento 1809-14 | GERÇEK DEĞİL (sahip papalık değil; Talleyrand prensliği 1806) | Treccani "Benevento" |
| O11 Avignon+Comtat | GERÇEK (kısmen); Avignon f=1281 erken, 1348 olmalı | Treccani "Avignone" |
| O20 Franche-Comté | GERÇEK (kısmen); t=1674 fiilî / 1678 hukukî çelişkisi | Treccani "Franca contea" |

Prusya (O05/O06) sayfası metin kesildiği için okunamadı. TDV/HLS/DergiPark/ICTY denenmedi.

### Chrome turu 2 (19.12.2026, koordinatör onayıyla)
- O05/O06 Prusya: Treccani "Prussia" 1618 şahsî birlik (bitişik olmayan iki devlet) ve Ren-Vestfalya varlıklarını doğruluyor; 1772 ve 1815/1866 köprüsü bulunamadı (Treccani slug tahminleri 404/boş; DB/HLS denenmedi). Çift teyit YOK.
- O25 Gyula: TDV "Tımışvar" Göle sancağını ve 1566 fethini veriyor; gün (2 mi 10 Eylül mü) bulunamadı.
- O45/O46 (ICTY), O52 (İspanya), O09 Tirol, O10 Freiburg: bu turda okunmadı (zaman/bütçe). Kalan her şey OKUNAMADI.
