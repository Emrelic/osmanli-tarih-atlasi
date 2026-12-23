# KAPI SIRASI — 23 Aralık 2026

Üretim: `py denetim/KAPI-SIRASI-1223/tara.py` sonra `sira.py` (KUYRUK ortam değişkeni = KASA kuyruk dosyası). Ölçüm KASA'da, `origin/main` = 1ec8ef30e. Veriye ve hiçbir dala dokunulmadı; `denetle` / `yayin_tutarlilik` KOŞULMADI.

## Sayım
- Son 7 gün (16.12 sonrası) `main`'in atası olmayan ve ortak atası olan dal: 274; içeriği main'de: 35; yedek-*: 54.
- Aday (uç tarihi 22-23.12, yedek değil): 134; başka adayın içinde (kapsanan): 33; sıraya giren: 101 (kuyrukta adı geçen 21).
- Sınıf başına: denetim 29 · olay-harita 15 · yama 12 · kişi 9 · savaş 9 · teyit 7 · defter 5 · ek okuma 4 · araç 4 · kronoloji-oneri 4 · yerlesim 2 · kunduz 1.
- Uç tarihi 16-21.12 olup main'de olmayan: 51 (hazır SAYILMADI; en altta).

"Hazır" mekanik ölçülemez: tarih + kapsama + çatışma ölçüldü. Kuyrukta adı olmayan dalın bittiği teyit edilmedi.

## Gövde uyarısı
`b14010d7d` (`kron-capraz-2212`) üstüne açılmış dallar (tabloda "gövde taşır") kendi işinden başka 14 commit getirir: 3 kural commit'i, BORC defteri devir satırları, "yarım iş yedeği", KRON-CAPRAZ dilimleri, `arac/uzak_erisim_kur.ps1`. İlk böyle dal birleştirilince hepsi girer (CLAUDE.md değişikliği dahil).

- b14010d7d kronoloji capraz denetimi: 1517 guvensiz madde 5 dilime bolundu (Emre emri 22 Aralik)
- 0bd2b33bf postit skill: TEKIL ve GRUP calisma bicimi, dagitici karar sirasi, 2 eszamanli oturum (Emre 22 Aralik)
- 3b2304d88 CLAUDE.md: ek okuma karti tek ciddi akademik kaynakla acilir (Emre karari 22 Aralik 2026)
- effed8cb2 KALITE-KONULARI.md: sitenin 12 kalite kalemi, olcen arac ve maliyet sinifi (Emre 22 Aralik)
- ea0ebd138 Borç defteri: çeviri turu sonucu, 4 iade dalı kapandı, tavan açılışları (C-DEVIR-2212e)
- f1fc59c5d Borç defteri: oturum temizliği satırı, C-DEVIR-2112a/h kapanış notu (C-DEVIR-2212d)
- 68653a1af Borç defteri: gece toplama sonucu, main tam denetle temiz, iade listeleri ve tavan üstü uyarılar (C-DEVIR-2212c)
- 3da811fa0 Borç defteri: MACAIR 19 ARALIK-B devri, açık Emre kararları ve defterlenmemiş borçlar (C-DEVIR-2212a-b)
- a9fa9a8d2 Yarım iş yedeği: commit'siz dosyalar adıyla işlendi (22 Aralık toplama emri, dal kendi içinde, main'e değil)
- 80e1cbd9e Borç defteri: veritabanı istişaresi, Emre kararı bekleyen 3 madde (C-DEVIR-2112i)
- 7539e3f2c Borç defteri: 21 Aralık devir tam — açık işler ve Emre kararları (C-DEVIR-2112a-h)
- 7021493b3 Sınır günleri listesi 1800-1900: betikle, 514 toprak değişikliği kaydı
- c0388622d Harita karşılaştırma notu: Paraguay, Yemen ve künye aşımı satırları hata değil
- 5aced9984 Harita karşılaştırma 2000-1900: görsel şüphe listesi (teyitsiz)

## Sıra

**0. Kural/skill (cherry-pick):** 3b2304d88 temiz · 0bd2b33bf temiz · effed8cb2 temiz · cf2e07755 temiz

"dosya" = dalın kendi (gövde hariç) / main'e göre toplam. "çakışır" = ikili sınamada GERÇEK çatışan sıra numaraları.

### Denetim ve araç (veriye dokunmaz)

| no | dal | uç | sınıf | dosya | çakışır | ön koşul |
|---|---|---|---|---|---|---|
| 1 | antlasma-okuma-havva-2312 | 420134513 | denetim | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 2 | baglanti-yama-emrelic-1223 | b0160000f | yama | 9/9 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 3 | bosluk-boyali-kasa-1223 | e58ebfecb | denetim | 8/8 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 4 | cin-gezi-inceleme-emrelic-1223 | c9c8c59fe | denetim | 23/37 | 40,41,42,84 | sırada çatışıyor: KALITE-KONULARI.md; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 5 | claude/sad-hypatia-7b5a48 | de4b198fc | denetim | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 6 | claude/veritabani-istisare-2112-78f28b | dd90e79b8 | denetim | 8/11 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 7 | ek-okuma-savas-umit-1223 | 696ed58b9 | ek okuma | 8/22 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 8 | emrelic-harita-gezi-2212 | 2a221c86e | araç | 2/2 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 9 | emrelic-yetim-2212 | 084cedc7a | denetim | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 10 | hakem-kasa-1223 | edf87fdae | denetim | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 11 | harita-gezi-havva-2212 | 9c177452b | araç | 2/2 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 12 | harita-gezi-umit-tara-2212 | 5b4e43c76 | araç | 3/3 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 13 | hindistan-1816-breda-kasa-1223 | 37311e0c6 | denetim | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 14 | hindistan-gezi-1223 | 8b4161020 | denetim | 5/5 | 33,35,36,40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 15 | iran-gezi-havva-2312 | 03ff0c391 | denetim | 23/37 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 16 | japon-kore-gezi-umit-2212 | c501f0771 | denetim | 2/2 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 17 | kasa-kapi-yayin-1223 | bd62915d8 | araç | 1/1 | - | - |
| 18 | kaynak-dogrula-havva-1223 | 99baac9b3 | denetim | 24/38 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 19 | kaynak-dogrula-kasa-1223 | 2bf380af1 | denetim | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 20 | kisi-denetim-emrelic-1223 | ca011883a | kişi | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 21 | kisi-kart-havva-1223-k3 | f0ea541e2 | kişi | 5/5 | - | - |
| 22 | kisi-kart-umit-1223 | 312bfd11c | kişi | 31/31 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 23 | kisi-pilot-umit-1223 | c6885eccb | kişi | 9/23 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 24 | kronoloji-oneri-emrelic-1223 | f4097b24c | kronoloji-oneri | 1/1 | - | yalnız öneri metni; VERİ uygulanırken yerleşim yaması + kronoloji maddesi aynı commit; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 25 | kronoloji-oneri-havva-1223 | 6d013b1d2 | kronoloji-oneri | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 26 | kronoloji-oneri-umit-1223 | 220868dbc | kronoloji-oneri | 4/4 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 27 | kronoloji-savas-emrelic-1223 | 55ccfd9db | kronoloji-oneri | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 28 | mukerrer-tarama-kasa-1223 | f9ae7752e | denetim | 3/3 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 29 | olay-arac-olcum-havva-1223 | 715c18c59 | olay-harita | 25/39 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 30 | olay-harita-bizans-kasa-1223 | 150d30285 | olay-harita | 23/37 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 31 | olay-harita-endonezya-kasa-1223 | bd4e5f863 | olay-harita | 24/38 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 32 | olay-harita-g1-kasa-1223 | 96144cfb7 | olay-harita | 25/39 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 33 | olay-harita-inc-avusturya | d4a842c69 | olay-harita | 12/27 | 14,44 | sırada çatışıyor: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 34 | olay-harita-inc-fransa | e3aff0a91 | olay-harita | 8/23 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 35 | olay-harita-inc-hjk | b55321661 | olay-harita | 12/27 | 14,44 | sırada çatışıyor: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 36 | olay-harita-inc-ingiltere | cce1bb772 | olay-harita | 12/27 | 14,44 | sırada çatışıyor: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 37 | olay-harita-inc-rusya | ee8531523 | olay-harita | 8/23 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 38 | olay-harita-ispanya-kasa-1223 | 39bea9724 | olay-harita | 23/37 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 39 | olay-harita-italya-kasa-1223 | 5052635d9 | olay-harita | 23/37 | 40,41,42,84 | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 40 | olay-harita-osm-1 | 2ef4c3557 | olay-harita | 17/32 | 4,14,15,18,29,30,31,32,38,39,44 | sırada çatışıyor: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 41 | olay-harita-osm-2 | 558d4dc51 | olay-harita | 17/32 | 4,14,15,18,29,30,31,32,38,39,44 | sırada çatışıyor: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 42 | olay-harita-osm-3 | 8d5cb1fc6 | olay-harita | 17/32 | 4,14,15,18,29,30,31,32,38,39,44 | sırada çatışıyor: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 43 | olay-harita-osmanli-emrelic-1223 | f1c76f88d | olay-harita | 11/26 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 44 | sinir-denetim-1223 | 48f2df049 | denetim | 29/29 | 33,35,36,40,41,42,84 | - |
| 45 | sinir-modern-kasa-1223 | 548951ae1 | denetim | 8/8 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 46 | tdv-okuma-havva-2312 | 3361db85d | denetim | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 47 | tutarlilik-emrelic-1223 | 357bb26c1 | denetim | 11/11 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 48 | yerlesim-orneklem-emrelic-1223 | 7bf37f58f | yerlesim | 18/18 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 49 | yerlesim-yama-emrelic-1223 | 295659bbc | yerlesim | 1/1 | - | yalnız öneri metni; VERİ uygulanırken yerleşim yaması + kronoloji maddesi aynı commit; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |

### Teyit (kapsayan ek okuma dalları) ve Yemen yaması

| no | dal | uç | sınıf | dosya | çakışır | ön koşul |
|---|---|---|---|---|---|---|
| 50 | ekokuma-teyit-havva-1223-birlesik | 2c19f459d | teyit | 104/104 | 51,52,54,56 | yayin_tutarlilik.js: yeni TUTARSIZ yok |
| 51 | claude/ekokuma-teyit-mac-2212 | f6507fbf7 | teyit | 4/10 | 50 | yayin_tutarlilik.js: yeni TUTARSIZ yok; sırada çatışıyor: data/ekokuma_cin2_1214.js, data/ekokuma_cin_okuma2_1214.js; gövde taşır |
| 52 | ekokuma-teyit-emrelic-2212 | 18ebae3f1 | teyit | 4/4 | 50,57 | yayin_tutarlilik.js: yeni TUTARSIZ yok; sırada çatışıyor: data/ekokuma_roma_antik_1212.js |
| 53 | ekokuma-teyit-umit-2212 | 592336cf0 | teyit | 4/4 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok |
| 54 | ekokuma-teyit-tartisma-emrelic-1223 | f04afd056 | teyit | 76/76 | 50 | yayin_tutarlilik.js: yeni TUTARSIZ yok; sırada çatışıyor: data/ekokuma_antlasma4.js; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 55 | yemen-zebid-yama-emrelic-1223 | 2904692a4 | yama | 50/50 | - | teyit-tartisma (gizli'yi kapsar) SONRASI; rebase sonrası yayin_tutarlilik yeniden |
| 56 | ekokuma-teyit-izsiz-havva-1223-i1 | 8ed519ae5 | teyit | 20/20 | 50 | yayin_tutarlilik.js: yeni TUTARSIZ yok; sırada çatışıyor: data/ekokuma_antlasma5.js; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 57 | ekokuma-teyit-izsiz-havva-1223-i3b | 9e0476d18 | teyit | 29/29 | 52 | yayin_tutarlilik.js: yeni TUTARSIZ yok; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |

### Yeni kartlar: ek okuma / kişi / savaş

| no | dal | uç | sınıf | dosya | çakışır | ön koşul |
|---|---|---|---|---|---|---|
| 58 | ek-pilot-emrelic-1223 | 9552898a8 | ek okuma | 8/22 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 59 | kisi-kart-emrelic-a-1223 | 6dcd47a6e | kişi | 12/12 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 60 | kisi-kart-emrelic-b-1223 | 6ab0fdecc | kişi | 5/5 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 61 | kisi-kart-emrelic-c-1223 | 063c0972e | kişi | 4/4 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 62 | padisah-kart-havva-2312-b | bf57ed3b4 | kişi | 1/1 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 63 | padisah-kart-umit-1223 | f626dba5d | kişi | 13/27 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 64 | rivayet-kart-emrelic-1223 | cf3b5e45b | ek okuma | 1/1 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 65 | savas-anlati-emrelic-1223 | 3abe44c21 | savaş | 15/28 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 66 | savas-anlati-emrelic-t1b-1223 | 1fff2001f | savaş | 16/29 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 67 | savas-anlati-emrelic-t1c-1223 | d84770f32 | savaş | 16/29 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 68 | savas-anlati-emrelic-t2-1223 | 86e852648 | savaş | 16/29 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 69 | savas-anlati-emrelic-t3-1223 | 6f90c6951 | savaş | 16/29 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 70 | savas-tam-havva-2312 | bea5714a4 | savaş | 11/25 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); gövde taşır |
| 71 | savas-tam-havva-2312-b | 775b05dec | savaş | 12/26 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 72 | savas-tam-havva-2312-c | fd24c3eba | savaş | 12/26 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 73 | savas-tam-umit-1223 | 9f2a35956 | savaş | 13/27 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; yükleyici MACAIR'de (kuyruk); KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 74 | umit-kunye-dalga3-2312 | b2cc81ddb | ek okuma | 6/6 | - | yayin_tutarlilik.js: yeni TUTARSIZ yok; yükleyici satırı; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |

### Veri yamaları (bağımlılık sırasıyla)

| no | dal | uç | sınıf | dosya | çakışır | ön koşul |
|---|---|---|---|---|---|---|
| 75 | mukerrer-duzelt-kasa-1223 | 738c43fda | yama | 2/2 | - | - |
| 76 | antlasma-yama-1223 | a40910554 | yama | 2/2 | - | - |
| 77 | amenofis-yama-emrelic-1223 | fbe7b4400 | yama | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 78 | breda-kaynak-1223 | 2464f94bc | yama | 1/1 | 80 | g6'dan ÖNCE; d değişti → ceviri-yenile |
| 79 | olay-harita-yama-g6-kasa-1223 | bc9a4cc40 | yama | 11/11 | 80 | breda-kaynak-1223 SONRASI; denetle yeniden |
| 80 | hindistan-tur-yama-1223 | 75aa3b7a4 | yama | 17/17 | 78,79 | breda + g6 SONRASI; kronoloji_sinir_benelux.js elle birleştir (Breda m-012232: breda metni + tur toprak-kazanc ikisi de korunur; g6 ile geriye.js); sırada çatışıyor: data/kronoloji_sinir_benelux.js, data/kronoloji_sinir_once1281_geriye.js |
| 81 | kunduz-bagram-kasa-1223 | 50433729b | kunduz | 1/1 | - | kapıda denetle koş |
| 82 | claude/postit-grup-kod-1221 | a72e7c236 | yama | 14/14 | - | main ile ÇATIŞIYOR: .gitattributes, koordinasyon/POSTIT-YONETIMI.md; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |

### Post-it ve öteki veri/kod dalları

| no | dal | uç | sınıf | dosya | çakışır | ön koşul |
|---|---|---|---|---|---|---|
| 83 | emrelic-kimlik-2212 | 84918d221 | denetim | 4/4 | - | kimlik verisi main'de ZATEN VAR (diff 0); kalan yalnız index.html damga + BORC satırı → veri için alma; main ile ÇATIŞIYOR: index.html; KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 84 | odak-yer-havva-2312 | 551e5eb3d | denetim | 24/38 | 4,14,15,18,29,30,31,32,38,39,44 | sırada çatışıyor: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 85 | postit-1453-emrelic-2212 | 39caa1281 | yama | 1/1 | - | - |
| 86 | postit-291-295-2212 | 530aa15b2 | yama | 7/7 | - | main ile ÇATIŞIYOR: data/yerlesimler.js, data/yerlesimler_afrika.js, data/yerlesimler_odak_yedek_1023.js, data/yerlesimler_once1281_yt_avrupa.js |
| 87 | postit-grup-balkan-2212 | 62cbc401d | yama | 2/2 | - | - |

### Defter (sona; iki taraf korunur)

| no | dal | uç | sınıf | dosya | çakışır | ön koşul |
|---|---|---|---|---|---|---|
| 88 | celiski-hk-togo-havva-2312 | 2673b5bbd | defter | 1/1 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 89 | celiski-savas-havva-2312 | 397e3e5d9 | defter | 2/2 | - | - |
| 90 | defter-kasa-1223 | 590cfd66b | defter | 2/2 | - | - |
| 91 | hindistan-okuma-havva-2312 | df0dc0ee5 | defter | 2/2 | - | KASA kuyruğunda yok: sahibinden 'hazır' teyidi |
| 92 | kudus-zincir-havva-2312 | 1c0eed0cb | defter | 2/2 | - | - |

### BEKLEYEN: kron-capraz

| no | dal | uç | sınıf | dosya | çakışır | ön koşul |
|---|---|---|---|---|---|---|
| 93 | kron-capraz-d-a | 397652662 | denetim | 3/18 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 94 | kron-capraz-d-b | c4b365c10 | denetim | 3/18 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 95 | kron-capraz-d-c | 7596ce9a7 | denetim | 3/18 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 96 | kron-capraz-d-d | 8a7872c8b | denetim | 3/18 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 97 | kron-capraz-emrelic-2212 | ccaed0374 | denetim | 38/53 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 98 | kron-capraz-havva-1223-d1 | 90cb71189 | denetim | 5/20 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 99 | kron-capraz-havva-1223-d2 | f7f97fd60 | denetim | 5/20 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 100 | kron-capraz-mac-2212 | b6971658f | denetim | 2/16 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |
| 101 | kron-capraz-umit-2212 | add3860ed | denetim | 2/17 | - | BEKLE: MACAIR söylemeden girmez; KASA kuyruğunda yok: sahibinden 'hazır' teyidi; gövde taşır |

## Kapsanan dallar (ayrıca ALINMAZ)

| dal | uç | içinde olduğu |
|---|---|---|
| arac-bosluk-yon-kasa-1223 | 9cd287339 | olay-arac-olcum-havva-1223 |
| bosluk-tarama-kasa-1223 | 3790ce118 | bosluk-boyali-kasa-1223 |
| celiski-hakem-havva-1223 | 822eeb99b | kisi-kart-havva-1223-k3 |
| ek-okuma-yeni-1223 | b5212fcdd | padisah-kart-umit-1223 |
| ekokuma-teyit-gizli-emrelic-1223 | d2ffae01b | ekokuma-teyit-tartisma-emrelic-1223 |
| ekokuma-teyit-havva-2212 | eff1fa0d4 | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-izsiz-havva-1223-i2 | 321dce7b5 | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-izsiz-havva-1223-i2b | 0e22f21da | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-izsiz-havva-1223-i2i3 | 9936898da | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-izsiz-havva-1223-i3 | 565cea4df | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-okunmadi-havva-1223 | 79e1bb9b2 | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223 | 8e294455a | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223-p0b | 7d4e321e9 | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223-p1 | 2baa1456b | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223-p2 | f81f01f30 | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223-p3 | fc6b3faee | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223-p4 | f189a70d3 | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223-p5 | 1004eb321 | ekokuma-teyit-havva-1223-birlesik |
| ekokuma-teyit-sebep-havva-1223-p7 | 9ea499b2f | ekokuma-teyit-havva-1223-birlesik |
| islam-tutarlilik-havva-2312 | 04e67fb7b | ekokuma-teyit-havva-1223-birlesik |
| kisi-duzelt-b-emrelic-1223 | 2ad569913 | kisi-kart-emrelic-b-1223 |
| kisi-kart-havva-1223 | 095689f34 | kisi-kart-havva-1223-k3 |
| kisi-kart-havva-1223-k4 | ab339c691 | kisi-kart-havva-1223-k3 |
| kron-capraz-2212 | b14010d7d | cin-gezi-inceleme-emrelic-1223 |
| kron-capraz-3tur-umit-2312 | 4865d0647 | kisi-kart-umit-1223 |
| kron-capraz-havva-2212 | 2ecb6ae6e | kron-capraz-havva-1223-d1 |
| olay-harita-emrelic-2212 | 0238f3ea2 | cin-gezi-inceleme-emrelic-1223 |
| olay-harita-g6-8-10-kasa-1223 | cf664a810 | kaynak-dogrula-havva-1223 |
| olay-harita-havva-2212 | a3a3e0068 | odak-yer-havva-2312 |
| olay-harita-uyum-2212 | 3e6e29f44 | cin-gezi-inceleme-emrelic-1223 |
| olay-harita-yeniden-kasa-1223 | 8f5d65420 | olay-arac-olcum-havva-1223 |
| padisah-kart-havva-2312 | 97ef2f482 | padisah-kart-havva-2312-b |
| savas-pilot-havva-2312 | 6beb09343 | savas-tam-havva-2312 |

## Çakışma matrisi

Ortak dosyalı çift: 1028; `git merge-tree` ile sınanan: 921 (sınanmayan 107 çiftte bir uç zaten main ile çatışıyor); gerçek çatışan: 57 (yalnız defter: 0; veri/kod/kural: 57).

### Defter DIŞI gerçek çatışmalar

- 4 cin-gezi-inceleme-emrelic-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 4 cin-gezi-inceleme-emrelic-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 4 cin-gezi-inceleme-emrelic-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 4 cin-gezi-inceleme-emrelic-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 14 hindistan-gezi-1223 × 33 olay-harita-inc-avusturya: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 14 hindistan-gezi-1223 × 35 olay-harita-inc-hjk: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 14 hindistan-gezi-1223 × 36 olay-harita-inc-ingiltere: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 14 hindistan-gezi-1223 × 40 olay-harita-osm-1: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 14 hindistan-gezi-1223 × 41 olay-harita-osm-2: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 14 hindistan-gezi-1223 × 42 olay-harita-osm-3: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 14 hindistan-gezi-1223 × 84 odak-yer-havva-2312: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 15 iran-gezi-havva-2312 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 15 iran-gezi-havva-2312 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 15 iran-gezi-havva-2312 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 15 iran-gezi-havva-2312 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 18 kaynak-dogrula-havva-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 18 kaynak-dogrula-havva-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 18 kaynak-dogrula-havva-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 18 kaynak-dogrula-havva-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 29 olay-arac-olcum-havva-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 29 olay-arac-olcum-havva-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 29 olay-arac-olcum-havva-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 29 olay-arac-olcum-havva-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 30 olay-harita-bizans-kasa-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 30 olay-harita-bizans-kasa-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 30 olay-harita-bizans-kasa-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 30 olay-harita-bizans-kasa-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 31 olay-harita-endonezya-kasa-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 31 olay-harita-endonezya-kasa-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 31 olay-harita-endonezya-kasa-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 31 olay-harita-endonezya-kasa-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 32 olay-harita-g1-kasa-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 32 olay-harita-g1-kasa-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 32 olay-harita-g1-kasa-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 32 olay-harita-g1-kasa-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 33 olay-harita-inc-avusturya × 44 sinir-denetim-1223: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 35 olay-harita-inc-hjk × 44 sinir-denetim-1223: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 36 olay-harita-inc-ingiltere × 44 sinir-denetim-1223: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 38 olay-harita-ispanya-kasa-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 38 olay-harita-ispanya-kasa-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 38 olay-harita-ispanya-kasa-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 38 olay-harita-ispanya-kasa-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 39 olay-harita-italya-kasa-1223 × 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 39 olay-harita-italya-kasa-1223 × 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 39 olay-harita-italya-kasa-1223 × 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 39 olay-harita-italya-kasa-1223 × 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv
- 40 olay-harita-osm-1 × 44 sinir-denetim-1223: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 41 olay-harita-osm-2 × 44 sinir-denetim-1223: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 42 olay-harita-osm-3 × 44 sinir-denetim-1223: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 44 sinir-denetim-1223 × 84 odak-yer-havva-2312: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 50 ekokuma-teyit-havva-1223-birlesik × 51 claude/ekokuma-teyit-mac-2212: data/ekokuma_cin2_1214.js, data/ekokuma_cin_okuma2_1214.js
- 50 ekokuma-teyit-havva-1223-birlesik × 52 ekokuma-teyit-emrelic-2212: data/ekokuma_roma_antik_1212.js
- 50 ekokuma-teyit-havva-1223-birlesik × 54 ekokuma-teyit-tartisma-emrelic-1223: data/ekokuma_antlasma4.js
- 50 ekokuma-teyit-havva-1223-birlesik × 56 ekokuma-teyit-izsiz-havva-1223-i1: data/ekokuma_antlasma5.js
- 52 ekokuma-teyit-emrelic-2212 × 57 ekokuma-teyit-izsiz-havva-1223-i3b: data/ekokuma_roma_antik_1212.js
- 78 breda-kaynak-1223 × 80 hindistan-tur-yama-1223: data/kronoloji_sinir_benelux.js
- 79 olay-harita-yama-g6-kasa-1223 × 80 hindistan-tur-yama-1223: data/kronoloji_sinir_benelux.js, data/kronoloji_sinir_once1281_geriye.js

### Yalnız defter dosyasında çatışanlar (iki taraf korunur)

yok

### Aynı dosyaya dokunup temiz birleşen çiftler (veri/kod)

- 4 × 15: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 18: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 29: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 30: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 31: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 32: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 33: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 4 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 18: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 29: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 30: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 31: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 32: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 33: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 15 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 29: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 30: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 31: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 32: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 33: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 18 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 30: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 31: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 32: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 33: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 29 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 31: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 32: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 33: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 30 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 32: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 33: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 31 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 33: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 32 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 34: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 40: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 41: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 42: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 33 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 35: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 40: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 41: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 42: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 34 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 36: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 40: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 41: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 42: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 35 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 37: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 40: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 41: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 42: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 36 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 37 × 38: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 37 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 37 × 40: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 37 × 41: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 37 × 42: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 37 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 37 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 38 × 39: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 38 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 39 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 40 × 41: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 40 × 42: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 40 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 40 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 41 × 42: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 41 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 41 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 42 × 43: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 42 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 43 × 84: arac/olay_harita_uyum.py, arac/olay_harita_uyum_yer.js, arac/olay_harita_uyum_yukle.js
- 50 × 55: data/ekokuma_abd_rusya_1214.js, data/ekokuma_balkan_kafkas_1214.js, data/ekokuma_d1_osm_b3_1212.js, data/ekokuma_d1_osm_b4_1212.js (+15)
- 50 × 57: data/ekokuma_abd_rusya_1214.js, data/ekokuma_alemdar.js, data/ekokuma_antlasma4.js, data/ekokuma_bolge0073.js (+20)
- 54 × 55: data/ekokuma_abd_rusya_1214.js, data/ekokuma_balkan_kafkas_1214.js, data/ekokuma_bizans_1215.js, data/ekokuma_bizans_lab_1215.js (+41)
- 54 × 56: data/ekokuma_alman_habsburg_1214.js, data/ekokuma_antlasma4.js
- 54 × 57: data/ekokuma_abd_rusya_1214.js, data/ekokuma_antlasma4.js, data/ekokuma_hollanda.js, data/ekokuma_hollanda_1214.js (+2)
- 55 × 57: data/ekokuma_abd_rusya_1214.js, data/ekokuma_venedik_macar_1214.js
- 56 × 57: data/ekokuma_alemdar.js, data/ekokuma_antlasma4.js, data/ekokuma_bolge0073.js, data/ekokuma_hollanda_2_1214.js (+5)
- 59 × 60: data/kisiler.js
- 65 × 66: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 65 × 67: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 65 × 68: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 65 × 69: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 66 × 67: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 66 × 68: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 66 × 69: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 67 × 68: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 67 × 69: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 68 × 69: data/ekokuma_savas_anlati_EMRELIC_1223.js
- 70 × 71: data/ekokuma_kisi_pilot_havva_1223.js, data/ekokuma_savas_anlati_havva_1223.js
- 70 × 72: data/ekokuma_kisi_pilot_havva_1223.js, data/ekokuma_savas_anlati_havva_1223.js
- 71 × 72: data/ekokuma_kisi_pilot_havva_1223.js, data/ekokuma_savas_anlati_havva_1223.js
- 78 × 79: data/kronoloji_sinir_benelux.js
- 79 × 87: data/yerlesimler_halef_1946.js

### Sırayla benzetimde çatışan (yukarıdaki sıra, defterler union)

- 4 cin-gezi-inceleme-emrelic-1223: KALITE-KONULARI.md
- 33 olay-harita-inc-avusturya: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 35 olay-harita-inc-hjk: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 36 olay-harita-inc-ingiltere: denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 40 olay-harita-osm-1: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 41 olay-harita-osm-2: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 42 olay-harita-osm-3: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 51 claude/ekokuma-teyit-mac-2212: data/ekokuma_cin2_1214.js, data/ekokuma_cin_okuma2_1214.js
- 52 ekokuma-teyit-emrelic-2212: data/ekokuma_roma_antik_1212.js
- 54 ekokuma-teyit-tartisma-emrelic-1223: data/ekokuma_antlasma4.js
- 56 ekokuma-teyit-izsiz-havva-1223-i1: data/ekokuma_antlasma5.js
- 80 hindistan-tur-yama-1223: data/kronoloji_sinir_benelux.js, data/kronoloji_sinir_once1281_geriye.js
- 82 claude/postit-grup-kod-1221: .claude/skills/postit/SKILL.md, .gitattributes, koordinasyon/POSTIT-YONETIMI.md
- 83 emrelic-kimlik-2212: index.html
- 84 odak-yer-havva-2312: arac/olay_harita_uyum.py, denetim/OLAY-HARITA-UYUM-2212/grup1.tsv, denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv
- 86 postit-291-295-2212: data/yerlesimler.js, data/yerlesimler_afrika.js, data/yerlesimler_h2_kuzeyafrika.js, data/yerlesimler_odak_yedek_1023.js, data/yerlesimler_once1281_yt_avrupa.js

Çatışan dal benzetime eklenmedi; sonraki adımlar onsuz sınandı.

## Bağımlılıklar
- `yerlesim-yama-emrelic-1223` ↔ `kronoloji-oneri-emrelic-1223` (Seydişehir/Allakaket): iki dal da yalnız `denetim/` öneri metni, veri yok; dal olarak sıra serbest. Bağımlılık VERİ uygulanırken geçerli: yerleşim yaması ve kronoloji maddesi birlikte girmeli (Değişmez 2).
- `breda-kaynak-1223` → `olay-harita-yama-g6-kasa-1223` (ikisi de `kronoloji_sinir_benelux.js`).
- `ekokuma-teyit-gizli-emrelic-1223` → `yemen-zebid-yama-emrelic-1223`; gizli, `ekokuma-teyit-tartisma-emrelic-1223` içinde.

## Yükleyici: js/app.js / index.html

Bu iki dosyayı DEĞİŞTİREN dallar:
- 83 emrelic-kimlik-2212: index.html

Yeni `data/*.js` getirip main'deki yükleyicide adı GEÇMEYEN dosyalar (18):

| dosya | dal (no) |
|---|---|
| data/ekokuma_savas_emrelic_1223.js | ek-pilot-emrelic-1223 (58) |
| data/ekokuma_kisi_emrelic_a_1223.js | kisi-kart-emrelic-a-1223 (59) |
| data/ekokuma_kisi_emrelic_b_1223.js | kisi-kart-emrelic-b-1223 (60) |
| data/ekokuma_kisi_emrelic_c_1223.js | kisi-kart-emrelic-c-1223 (61) |
| data/ekokuma_padisah_kart_havva_1223.js | padisah-kart-havva-2312-b (62) |
| data/ekokuma_padisah_kart_umit_1223.js | padisah-kart-umit-1223 (63) |
| data/ekokuma_rivayet_emrelic_1223.js | rivayet-kart-emrelic-1223 (64) |
| data/ekokuma_savas_anlati_EMRELIC_1223.js | savas-anlati-emrelic-1223 (65), savas-anlati-emrelic-t1b-1223 (66), savas-anlati-emrelic-t1c-1223 (67), savas-anlati-emrelic-t2-1223 (68), savas-anlati-emrelic-t3-1223 (69) |
| data/ekokuma_savas_anlati_EMRELIC_T1B_1223.js | savas-anlati-emrelic-t1b-1223 (66) |
| data/ekokuma_savas_anlati_EMRELIC_T1C_1223.js | savas-anlati-emrelic-t1c-1223 (67) |
| data/ekokuma_savas_anlati_EMRELIC_T2_1223.js | savas-anlati-emrelic-t2-1223 (68) |
| data/ekokuma_savas_anlati_EMRELIC_T3_1223.js | savas-anlati-emrelic-t3-1223 (69) |
| data/ekokuma_kisi_pilot_havva_1223.js | savas-tam-havva-2312 (70), savas-tam-havva-2312-b (71), savas-tam-havva-2312-c (72) |
| data/ekokuma_savas_anlati_havva_1223.js | savas-tam-havva-2312 (70), savas-tam-havva-2312-b (71), savas-tam-havva-2312-c (72) |
| data/ekokuma_savas_anlati_havva_b_1223.js | savas-tam-havva-2312-b (71) |
| data/ekokuma_savas_anlati_havva_c_1223.js | savas-tam-havva-2312-c (72) |
| data/ekokuma_savas_anlati_umit_1223.js | savas-tam-umit-1223 (73) |
| data/ekokuma_savas_anlati_umit2_1223.js | umit-kunye-dalga3-2312 (74) |

**Öneri (tek seferde):** bütün kart dalları girdikten SONRA tek yükleyici commit'i; `js/app.js` ek okuma ad listesine (`"ekokuma_havva_islam_1215"` satırının yanına) şunlar eklenir, ardından `surum_damgala.py`. Kartların yayına hazır olup olmadığı (`yayin_adayi`) dosya sahibinden sorulur:

```js
  "ekokuma_savas_emrelic_1223", "ekokuma_kisi_emrelic_a_1223", "ekokuma_kisi_emrelic_b_1223", "ekokuma_kisi_emrelic_c_1223", "ekokuma_padisah_kart_havva_1223", "ekokuma_padisah_kart_umit_1223", "ekokuma_rivayet_emrelic_1223", "ekokuma_savas_anlati_EMRELIC_1223", "ekokuma_savas_anlati_EMRELIC_T1B_1223", "ekokuma_savas_anlati_EMRELIC_T1C_1223", "ekokuma_savas_anlati_EMRELIC_T2_1223", "ekokuma_savas_anlati_EMRELIC_T3_1223", "ekokuma_kisi_pilot_havva_1223", "ekokuma_savas_anlati_havva_1223", "ekokuma_savas_anlati_havva_b_1223", "ekokuma_savas_anlati_havva_c_1223", "ekokuma_savas_anlati_umit_1223", "ekokuma_savas_anlati_umit2_1223",
```

## Eski dallar (uç 16-21.12, main'de yok; hazır sayılmadı)

- 12-21 postit-323 70b7f10e7
- 12-21 postit-322 cf3efa1df
- 12-21 claude/postit-afrika-a-1221-b8e67a a45570bd0 (main ile çatışır: 1 dosya)
- 12-20 emrelic-kron-bosluk2-1220 a8a379273 (main ile çatışır: 2 dosya)
- 12-20 claude/pensive-payne-72ea55 5d13f5243 (main ile çatışır: 2 dosya)
- 12-20 claude/nostalgic-merkle-051321 fb35611e9 (main ile çatışır: 3 dosya)
- 12-20 claude/laughing-jang-5d7147 d8a33f071 (main ile çatışır: 1 dosya)
- 12-20 claude/gracious-noether-ab4c1f f2d7442d6 (main ile çatışır: 3 dosya)
- 12-20 claude/elated-bun-abaf0d f8a2f1842 (main ile çatışır: 2 dosya)
- 12-19 havva-kosu1219-veri-1218 abc459a22 (main ile çatışır: 6 dosya)
- 12-19 emrelic-yaslama-wip-1219 524927b10 (main ile çatışır: 1 dosya)
- 12-19 claude/hopeful-aryabhata-320611 58d7d5f23
- 12-19 claude/enklav-tarama-1219-9e9bb9 534fef48d
- 12-19 claude/borc-g4-kunye-f9e1c3 46f2dfb06 (main ile çatışır: 2 dosya)
- 12-19 claude/borc-erit-1219-e6df9d a1510ac4c
- 12-18 postit-267b 367f2530b (main ile çatışır: 1 dosya)
- 12-18 postit-267 1933b2e17 (main ile çatışır: 1 dosya)
- 12-18 motor-kod-1218 1f08e6f38
- 12-18 mac-ekokuma-gece-1218 2ad85758c (main ile çatışır: 14 dosya)
- 12-17 havva-kartnot-1217 fcefe49f7 (main ile çatışır: 8 dosya)
- 12-17 emrelic-toprak-1217 363e12a22 (main ile çatışır: 2 dosya)
- 12-17 emrelic-p4-1217-1 d7306d309 (main ile çatışır: 8 dosya)
- 12-17 borc-mac-1217 9f5107ab6
- 12-16 mac-teyit2-1216-b 4fb94cf12 (main ile çatışır: 2 dosya)
- 12-16 mac-teyit2-1216-a 6d3ac1906 (main ile çatışır: 1 dosya)
- 12-16 mac-kart-cift-1216 1be55efaa (main ile çatışır: 1 dosya)
- 12-16 mac-hakem-1216 33dbf7cb1 (main ile çatışır: 17 dosya)
- 12-16 lab-teyit2-1216-3 69247fdac (main ile çatışır: 7 dosya)
- 12-16 kaynak-okuma-istek fd08fcdfc
- 12-16 kasa-kapi-1215j-6 669091725 (main ile çatışır: 5 dosya)
- 12-16 havva-teyit2-1216-r9 5cf0f6cb6 (main ile çatışır: 24 dosya)
- 12-16 havva-teyit2-1216-r8 84783cef3 (main ile çatışır: 21 dosya)
- 12-16 havva-teyit2-1216-r12 e7fa53ce5 (main ile çatışır: 34 dosya)
- 12-16 havva-teyit2-1216-r11 188fb5ee2 (main ile çatışır: 28 dosya)
- 12-16 havva-teyit2-1216-r10 35d4ef4ac (main ile çatışır: 28 dosya)
- 12-16 havva-teyit2-1216-7 89275a4b0 (main ile çatışır: 7 dosya)
- 12-16 havva-teyit-1216-3 96652ad1b (main ile çatışır: 13 dosya)
- 12-16 havva-teyit-1216-2 c4c48c924 (main ile çatışır: 13 dosya)
- 12-16 harita-ad-sagtik f67e1fdc8 (main ile çatışır: 2 dosya)
- 12-16 emrelic-teyit2-1216-3 4e22ea9d7 (main ile çatışır: 39 dosya)
- 12-16 emrelic-teyit2-1216-2 4e22ea9d7 (main ile çatışır: 39 dosya)
- 12-16 emrelic-teyit-1216-4-r2 60efbada6 (main ile çatışır: 14 dosya)
- 12-16 emrelic-teyit-1216-4-r e97ca3ef2 (main ile çatışır: 32 dosya)
- 12-16 emrelic-teyit-1216-4 65abacf8f (main ile çatışır: 79 dosya)
- 12-16 emrelic-teyit-1215 9225a319e (main ile çatışır: 8 dosya)
- 12-16 emrelic-duzelt-1216-2-r4 1b0d7e3f9 (main ile çatışır: 71 dosya)
- 12-16 emrelic-duzelt-1216-2-r3 3ff5b5cb9 (main ile çatışır: 71 dosya)
- 12-16 emrelic-duzelt-1216-2-r 3ce59f74a (main ile çatışır: 79 dosya)
- 12-16 emrelic-duzelt-1216-2 65abacf8f (main ile çatışır: 79 dosya)
- 12-16 claude/kosu-1216-de259e 4406d0c49 (main ile çatışır: 523 dosya)
- 12-16 borc-mac-1216-gece2 7637dbfe9

## Kuyrukla fark
- kuyruktaki `54b72727b` bugün hiçbir adayın ucu değil (içeren dal: defter-kasa-1223)
