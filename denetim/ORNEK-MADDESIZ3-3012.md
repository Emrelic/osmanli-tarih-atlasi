# Kapanış kontrolü: maddesiz-3012 (30.12.2026)

Evren 78da89907..eb058ae13 (iki commit; 13 yeni, 8 silinen madde, 28 yer). Yalnız okuma; `denetle` ve tarayıcı kullanılmadı.

## Sorulan kusurlar

| Kusur | Durum | Okunan / ölçülen |
|---|---|---|
| Urbino 1814-1815 | KAPANDI | `s:` 1814-04-16..1815-05-07 beyanlı boşluk, `isg:` Napoli, sonra Papalık. Treccani «Urbino» 7 Mayıs 1815; «Ancona»: Murat 1813-1815 tuttu. Ancona'nın kendisi hâlâ 1814-04-16'dan Papalık; borçta (B-MADDESIZ-3012-12) |
| Asti 1522-1575 | KAPANDI | Fransa 1522-04-27'de biter, 1522-1538 Milano (beyanlı), 1538 Savoya, `isg:` İspanya 1538-1575. Treccani EI «Asti» ile uyumlu |
| Quito, Loja, Barbacoas 1810 | KAPANDI | Kırılma Aralık 1812'ye taşındı, maddesi m-951040 (kaynak notu aşağıda). 1810-1812 cuntası künyesiz, beyanlı |
| Venezuela'nın 8 yeri | KAPANDI | Caracas günü kaynakta: Petre 1910, «Bolivar was in Caracas on the 29th». Mérida: Baralt-Díaz, Bolívar 1 Ekim 1820'de girdi. Barinas günü Mérida'dan, San Cristóbal yıl; kalan beş yer Caracas'a bağlı, hepsi beyanlı. 24 Haziran'da yalnız Valencia kaldı |
| İkiz: Hohenzollern | KAPANDI | 30 Nisan 1415: ADB «am 30. April vollzog der König eine Urkunde» (deutsche-biographie.de/sfz52985). Üç yer ve künye ucu aynı günde |
| İkiz: Mayorka | KAPANDI | 25 Mayıs 1343: GEC «el 25 desembarcà a Santa Ponça»; 18 Mayıs donanmanın geçişi. Dilimlerle aynı gün |

## Silinen 8 madde

Sekizinin de olayı duruyor, geçerli gün ve kırılma korunmuş, `taraflar`daki bütün kimliklerin künyesi var:
m-008887 ve m-024179 > m-008886 (atina-dukaligi, katalan, bizans) · m-009301 > m-024388 (brandenburg-prusya, brandenburg-markgrafligi) · m-011307 > m-011306 (osmanli, macaristan-habsburg) ·
m-014424 > m-038958 (ingiltere, ispanya, fransa-cumhuriyet) · m-015983 > m-015984 (almanya, fransa-cumhuriyet) · m-016599 > m-016600 (samoa-kralligi, abd) · m-023897 > m-008348 (aragon, mayorka).

- **m-016600:** kırılma `samoa-kralligi > amerikan-samoasi`; `taraflar`da `amerikan-samoasi` yok. Künyesinde kendi maddesi (m-028617) var, engel değil.
- m-011306'nın `kaynak`ı hâlâ yalnız TDV «erdel»; diyetin kaynağı (History of Transylvania) `ic_not_yer`e yazılmış, `kaynak`a taşınmalı.
- Silinen kimlikler `data/kronoloji_sira.json` ve `data/paket_*.js` içinde duruyor: paketler bu commit'te yenilenmemiş. **`paketle.py yenile` koşmadan yayına çıkarsa silinen maddeler sitede görünür.**

## Künye ucu değişen dört devlet

Dilim taşması yok: atlas genelinde künye aşımı 481 > 481, yeni aşım 0.
brandenburg-prusya f 1415-04-30 (Berlin, Prenzlau, Brandenburg aynı gün; Cottbus 1462 ve Magdeburg 1680 içeride) · mandan ve hidatsa t 1870-04-12 (birer yer) ·
kri t 1930-07-28 (Winisk 1930, Sandy Lake 1910; Obedjiwan ve Pukatawagan 1876'da kaldı, borçta).
Üç kuzey künyesinin `kaynak` metni hâlâ eski ucu anlatıyor (mandan, hidatsa «t: 1851-09-17», kri «t: 1876-08-23»); yeni uç `ic_not_uc_3012`de.

## Yeni maddeler (13'ten 7'sinin kaynağına bakıldı)

| Madde | Hüküm | Okunan |
|---|---|---|
| m-951038 Mérida 1820-10-01 | VAR | Baralt-Díaz c. III |
| m-951040 Quito 1812-12 | VAR (ay) | LoC Ecuador: Peru birlikleri Aralık 1812; «Quito Revolt of 1809» (encyclopedia.com) aynı ay |
| m-951041 Tesalya 1318 | VAR | Treccani «Tessaglia»: 1271-1318 ayrı devlet, sonra bölündü |
| m-951042 Melun 1420-11-17 | VAR | Kingsford: 17 Kasım, koşulsuz teslim |
| m-951045 Nin 1328 | VAR | Treccani «Dalmazia»: Nona (1328) |
| m-951046 São Miguel 1444-05-08 | VAR | Treccani «Azzorre»: 8 Mayıs 1444 |
| m-951048 Fort Berthold 1870-04-12 | VAR | ndstudies.gov: Grant'ın 12 Nisan 1870 emri; Knife River ağzı dışarıda kaldı |

Nin'in 1797-1945 arasındaki sekiz kırılması Nadin'den devralındı; aynı günlerde başka maddeler var ama hiçbiri Nin'i adıyla anmıyor.

## Hüküm

**GİRER.** YANLIŞ 0, BEYANSIZ 0. Birleştirmede şart: paketler yenilenmeli.
