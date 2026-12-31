# BİRLEŞİK-3012, beşinci tur (30.12.2026)

Tur tabanı ve yedek aday 19fe6877e. `main`e push, koşu, tavan, ölçüt ve motor değişikliği yapılmadı. Birleştirme `birlesik5-3012` dalında yapıldı.

## Alınan dallar

viki-dunya-3012 e7a6d665f · amdz2-3012 d390cab15 · viki-bati-3012 5bd7b8c5b · kilic-belleten-3012 68a3f4047d · gezi-orta2-3012 756b3911c · gezi-afrika-3012 f4288136a · gezi-dogu-asya2-3012 2420355ee.

Alınmayan: gezi-arap4, bit-yasayan2, cizim, motor-pencere, deneme-cizim. viki-dunya (54eafbdd1), gezi-afrika (607ca78cb) ve gezi-dogu-asya2 (ce9f91dee) dallarının verilen SHA'dan sonraki commit'leri bu turda yoktur.

## Çakışma kararları

- İkinci Meksika İmparatorluğu: bitiş amdz2'nin 1867-06-21'i, kaynakta viki-dunya'nın UNAM kaydı da duruyor (m-027811).
- m-038561 Sempach: NDB (Uiblein) ve HLS birlikte.
- Doğu Asya: gezi-dogu-asya2'nin toplu "UÇ BEYANI" ekleri, amdz2'nin okunmuş kaynağıyla çatıştığı yerde alınmadı (Nemuro, Fenghuangcheng, Tibet noktaları). m-029814'te Avalon, m-026074'te Petech kaldı. Petech'in yalnız 1720'yi tanıkladığı, 1912 ucunun künyeden geldiği yazıldı.

## Birleştirme sonrası düzeltilenler

- Kimlik çarpışması: İtalya m-991015/016 → m-991041/042 (Lima kayıtları eski kimliğinde).
- Mükerrer: Lyon 1601 m-991031 → m-011973; Addis m-945109 → m-017961, m-945102 → m-018162.
- Çift anahtar: Debârve'de sondaki `d:[]` Osmanlı dilimlerini siliyordu; Benevento'da iki `isg:` dizisi birleşti.
- Madagaskar: 10 noktada Fransız himayesi `v:` ile yazılmıştı; `v:` yalnız Osmanlı tâbiliğidir, koşuda Osmanlı tâbisi boyanırdı. Kaldırıldı, himaye merina künyesine `tabi:` olarak yazıldı.
- Bourg-en-Bresse, Belley ve Gex: Roma başlangıcı -0121 → -0026-01-16; Gex `kur:` 1944-08-20 → -0026-01-16.
- Yibin, Luzhou (1373) ve Leshan (1734): kuruluş alt sınırı eklendi. Yedi yeni noktaya kayıt düzeyi kaynak yazıldı.
- Kronoloji evrenine taşınan: m-945104, m-945107, m-945108, m-010889. Yeni işgal/iade maddeleri m-991043–m-991049 (Milano 1500, Piacenza 1547 ve 1556, Savoya 1559, Toskana 1800, Japonya 1952, Amami 1953).
- `arac/denetle.py`: karşılığı kalmayan bir BILINEN_AYRI satırı (Ayutthaya/Thonburi — Nakhon Pathom) silindi. Tavan ve ölçüt aynı.

## KASA örneklemi düzeltmeleri

- m-023924: kaynak Pirenne, Histoire de Belgique II ve Treccani. Pirenne'in metni 26 Ağustos 1346, kendi kronoloji tablosu (s. 447) 25 Ağustos der; `ic_not`ta beyanlı.
- m-038708, m-038722: `ic_not`tan EB1911 dayanağı çıktı.
- m-026320 (Louisiana) metni ve Yeni Fransa özeti düzeltildi; m-029688'den "90.000" çıktı.
- Louisiana ölçümü: New Orleans, Natchitoches ve Spiro 1762-11-03 yazıyor. Doğu yakası (Kaskaskia, Mobile, Biloxi, Natchez, Vincennes, Detroit) 1763-02-10'da İngiltere'ye geçiyor. Batı yakasındaki Ste. Genevieve de 1763-02-10 yazıyor; tutarsız, değiştirilmedi. St. Louis 1764'te başlıyor.

Önceki turlarda silinen 5 kart (m-010970, m-014319, m-011277, m-015688, m-015961) geri gelmedi.

## Sınama

Sıfır/ters/çakışan dönem 0 · çift anahtar 0 · yeni "undefined" 0 · yeni mükerrer yer ve madde 0 · `v:`/`d:`–`s:` örtüşmesi 184 → 184 · yeni nokta 13 · yeni işgal dilimi 137 · maddesi olmayan `s:` kırılması 634 → 634 · işgal kırılması 3 → 3.

## ISGALLER

main 433, tur 4 690, şimdi 724. main'e göre kaybolan 5 (kimlik, tarih) kaydı gün kaymasıdır: tur 4'te açıklanan dördü ve İtalya–Antalya (1919-04-29 → 1919-03-28, hakemli karar). 1654 yerleşim sınamasında 41 satır örtü dışı kaldı: bir bölümü tur 4'te bilinen `isg:` eksikleri, öbürleri o tarihte dönemi olmayan antik noktalar ya da başka bir işgalcinin kaydında duran yerler.

## Çeviri

4 madde × 29 dil = 116 kayıt; denetim çıkış 0. Beklenen 40-60 maddeden az, çünkü künye ve sınır maddeleri çeviri kapsamında değil. m-026320 ve m-029688 de bu yüzden kuyruğa girmedi.

## Tam prova (cc41b86f8)

coz-c, devirler, paketle, damga, odak, renk 0 · **denetle 0 · denetle_yayin 0** ("SONUÇ: temiz"). İlk prova denetle'de 4 ihlal vermiş, düzeltilip baştan koşturulmuştu.

Prova artıkları (paketler, `devirler.js`, `index.html`) geri alındı, commit'lenmedi.

## Tarayıcı

Yerel sunucu, başsız Chrome, her gün taze tarayıcıda: açılış, 1453, 1819, 1914, 1936, 2000 — konsol hatası 0, ISGALLER 724. Görüntüler gözle bakıldı (açılış dışındaki beşi). 1936'da Habeşistan İtalya işgalinde taralı. Harita çizimi son koşununkidir; yeni noktalar ve sahip değişiklikleri koşudan sonra görünür.

Aynı sekmede beş sayfa art arda açılınca 1936 sayfası yanıt vermedi (yerel sunucuda 2 denemede 2). `main` sürümü aynı yerel düzende aynı yerde durdu; yayındaki site aynı sırayla 6/6 hatasız açıldı. Bu turdan gelen bir gerileme değil; sebebi bulunmadı.

## Açık

- Maddesi olmayan kırılma 634 (sayı değişmedi, içeriği değişti). Bu turda açılanlar: Rason 1437, Patna/Gayâ/Rajagriha 1526, Fujian 1646 ve 1674, Bela 1742, Java 1755 ve 1830, Nimar 1760, Mergui 1765, Malang 1771, Asirgarh 1819, Huizhou 1853 ve 1861, Tayland iadesi 1946. Çoğunun künye maddesi var, kronoloji evreninde değil.
- m-010889 (1531) yalnız TDV alıntısına dayanıyor; Satarov olayı anmıyor.
- Ste. Genevieve 1762/1763.
- Kaynak metnindeki devralma günü dilimle uymayan 28 dilim (çoğu Siyam) ve yılı tutmayan 41 `kaynak:` adayı.
- İşgal örtüsündeki delikler (Tartus, Mısyâf, Havran, Katna, Krak des Chevaliers, Bâlis, Köysancak, Thasos, Pella): `isg:` kaynağı aranacak.
- m-030205 ile m-944101 aynı olayı iki künyede anlatıyor; bırakıldı.
