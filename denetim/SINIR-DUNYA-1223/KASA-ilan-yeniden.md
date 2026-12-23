# KASA ilan/tanınma sınıflarının yeniden okunması (23 Aralık 2026)

Kural (MACAIR): harita kırılma günü = fiilî egemenlik/denetim değişimi; ilan, tanınma, referandum, üyelik ve onay
ayrı kronoloji maddesidir. Veriye dokunulmadı; aşağıdaki liste yama önerisidir.

## Sayılar
- Okunan satır: 47 = 17 İLAN↔RESMÎ (görevde 16 denmişti, dosyada 17) + 30 TASARIM.
- Hüküm: DOGRU-FIILI 6 · ATLAS-ILAN-GUNU 8 · ATLAS-RESMI-GUNU 10 · EKSIK-MADDE 1 · TEYITSIZ 22.
- TEYITSIZ, "atlas doğru" demek değildir: fiilî gün kaynakla ayrılamadı. `atlas_gun_turu` sütunu atlas gününün
  ilan/referandum/antlaşma günü olduğunu bu satırlarda da gösterir.
- Atlas kırılma günleri `data/` yerleşim dönemlerinden örnek şehirlerle ölçüldü (KASA-B'nin madde günü değil);
  bileşik satırlarda bütün yerleşimler tek tek ölçülmedi.

## Yama önerisi (kaynağı okunanlar; yerleşim sayısı = o günde kırılan kayıt)
| # | Kırılma (atlas) | Öneri (fiilî) | Kapsam | Kaynak | Güven |
|---|---|---|---|---|---|
| 1 | Baltık 1940: 03/05/06.08 | 15.06 (LT), 17.06 (LV, EE) | 4 + 8 + 6 yerleşim | Mälksoo 2003 | yüksek (LT 15.06 ikinci kaynak ister) |
| 2 | İrlanda 06.12.1922 | 16.01.1922 | 19 | Gibney 2021 | orta (tahliye aşamalı; künye kararı gerekir) |
| 3 | Bratislava 04.06.1920 (Trianon) | 02.01.1919 | 1; aynı günde 11 Çekoslovakya kaydı var | Hronský | yüksek (diğer şehirler tek tek) |
| 4 | Katowice 03.06.1922 | 20.06.1922 | 1 | Bębnik (IPN) | yüksek |
| 5 | Kaunas/Vilnius 16.02.1918 | Kaunas 1919-07 | 2 + 2 (Šiauliai, Marijampolė ayrıca ölçülmeli) | Jakštys 2025 | orta |
| 6 | Estonya 24.02.1918 | 19.11.1918 (arada Alman işgali) | Tallinn ve Estonya kayıtları | Tooming 2018 | orta |
| 7 | Riga hattı 18.03.1921 | 12.10.1920 mütarekesi | 5 (Brest, Pinsk, Grodno, Kovel ...) | IPN | orta |
| 8 | Litvanya 11.03.1990 | 1991-08 | Litvanya kayıtları | Siegelbaum; Kučinskas | orta (kesin gün açık) |
| 9 | Türkmenistan 27.10.1991, Tacikistan 09.09.1991 | 25.12.1991 | Aynı mantık KZ, UZ, KG için de sınanmalı | Olcott 2011 | orta (tek kaynak) |
| 10 | Kraków 11.11.1918 | 31.10.1918 | 1+ (Galiçya ayrıca) | Havacılık Müzesi | düşük |

## Sistematik bulgu
`1920-06-04` (Trianon imzası) 57 yerleşimde kırılma günüdür (20 Romanya, 11 Çekoslovakya, 25 Yugoslavya,
1 Avusturya). Bu gün hukukîdir; fiilî devir 1918-19'dadır (Burgenland için daha geç olabilir). Zagreb gibi bazı
kayıtlarda fiilî durum `isg:` katmanında duruyor, Bratislava ve Uyvar'da yok. Konvansiyon kararı gerekir:
`s:` fiilî güne mi taşınacak, yoksa `isg:` fiilî katman mı sayılacak? Benzer antlaşma günü kalıbı:
Dobruca (10.08.1913, 07.09.1940), Riga (18.03.1921).

## İlan/tanınma/antlaşma maddeleri
Taşınan her kırılmada eski gün madde olarak kalmalı (ilhak, Trianon, İngiliz-İrlanda devri vb.). EKSIK-MADDE:
Kuzey Schleswig plebisiti (10.02.1920).

## Okunamayan / erişilemeyen (hiçbiri dolanılmadı)
- Bağlantı kurulamadı: encyclopedia.1914-1918-online.net, akademos.asm.md.
- 403: core.ac.uk, ibn.idsi.md, doaj.org, ojs.lib.unideb.hu, iris.uniroma1.it, makale.isam.org.tr.
- 410 / bağlantı koptu: gmr.mapn.ro. PDF yerine HTML döndü: CEU tezi (Kurkina).
- Fiilî günü açık kalanlar: Hırvatistan, Bosna, Makedonya, Ukrayna, Moldova, Ermenistan, Azerbaycan, Gürcistan,
  Finlandiya, Karadağ 1918, Zagreb 1918, Besarabya 1918, Vilnius 1920, Silistre 1913/1940, Danzig, Malta.
- db.history.go.kr / contents.history.go.kr kullanılmadı.
- Sınır: web sayfaları WebFetch özetiyle okundu; alıntılar tırnaksız olanlarda özet-çeviridir. Bazı kaynaklar
  hakemli değil (resmî site, müze, arşiv blogu); güven sütunu buna göre düşürüldü. CShapes dayanak yapılmadı.

Satır satır döküm: `KASA-ilan-yeniden.tsv`.
