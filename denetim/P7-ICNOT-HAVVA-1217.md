# P7 / D-TM1 — okura görünen `kaynak` alanında iç not (HAVVA, 17.12.2026)

Dal `havva-p7-icnot-1217`; commit/push yapılmadı. denetle / paketle / surum_damgala koşulmadı.

## Sayılar (güçlü iç not kalıbı taşıyan `kaynak` dizgesi)

| küme | önce | sonra |
|---|---|---|
| sitede yüklenen, düzenlenebilir | 4789 | 4313 |
| hariç (yerleşim / motor girdisi / paket ve parça dosyaları) | 17879 | 17879 |
| sitede yüklenmeyen (yer_yama, sehir_tarihce, kademe …) | 3684 | 3684 |

"Hariç" kümesindeki paket_*.js kaynak dosyaların kopyasıdır: sayı mükerrer içerir ve `paketle.py yenile` koşulana kadar site eski metni gösterir.
Kalıp listesi geniştir ("okunmadı", "künye" dâhil); kalan sayının tamamı temizlenmesi gereken iç not değildir.

## Kural (ne taşındı)

- Yalnız parantez içi ya da `;` `|` `·` `‖` (` — ` için yalnız kuyruk) ile ayrılmış tam parça; `ic_not_kaynak` alanına, ` | ` ile.
- Kaynak izi (TDV, URL, yayın yılı, s./md., alıntı, yazar, yayın adı) taşıyan parça taşınmadı.
- Okura uyarı olan beyanlar yerinde bırakıldı: doğrulanmadı, teyit, okunmadı (tek istisna: tek başına "ikinci kaynak okunmadı"), yaklaşık, çelişki, devralma, bulunamadı, BEYAN.
- `kaynak_damga.js` sınıfı (güvensiz madde gizleme) değişecek kayda dokunulmadı.

## Sınama

- 101 dosya, 689 kayıt; 476 kayıtta kalıp kalmadı.
- node --check: hepsi geçti. HEAD kıyası: kaynak / ic_not_kaynak dışında fark 0; her kayıtta eski = yeni + taşınan (ayraç ve boşluk hariç).

## Yapılmayanlar

- `window.OLAYLAR*` dosyaları: `kaynak` detay penceresinde TDV href'i olarak kullanılıyor (app.js ~10302). Bu kümede iç notlu dizge duruyor; bağlantı zaten bozuk olanlar ayrı iş.
- Üretilmiş başlıklı dosyalar (üreticisi düzeltilmeli, elle düzenleme yeniden üretimde ezilir).
- Motor girdisi, yerleşim, paket, çeviri dosyaları. app.js değişmedi.
- Tarayıcıda görsel kontrol yapılmadı.

## Çeviri ve paket etkisi

- `arac/ceviri.py` yalnız b/d, devlet adı ve arayüz metnini özetliyor; `kaynak` özette yok. Çeviri bayatlamaz; `ozet_tazele.py` gerekmez.
- KASA: `paketle.py yenile` + `surum_damgala.py` gerekir (kaynakça indeksi `data/kaynakca.js` de eski metni taşır).

## Atlanan: üretilmiş dosya

altlik.js 1 · d_sinirlar.js 1 · d_sinirlar_1922.js 2 · d_sinirlar_1925.js 4 · d_sinirlar_1938.js 104 · d_sinirlar_1950.js 577 · d_sinirlar_1960.js 8 · d_sinirlar_1960gb.js 1 · d_sinirlar_1965.js 39 · d_sinirlar_1965gb.js 2 · d_sinirlar_1970.js 5 · d_sinirlar_1975.js 3 · d_sinirlar_1980.js 7 · d_sinirlar_1990.js 4 · d_sinirlar_2000.js 178 · d_sinirlar_afrika.js 15 · d_sinirlar_amerika.js 12 · d_sinirlar_asya.js 7 · d_sinirlar_avrupa_bati.js 27 · d_sinirlar_avrupa_orta.js 23 · d_sinirlar_icasya.js 1 · d_sinirlar_komsu.js 9 · kronoloji_cok_1dunya_B.js 2 · kronoloji_sinir_asya.js 1 · kronoloji_sinir_avrupa_orta.js 3 · kronoloji_sinir_halef_1923_2000.js 8 · kronoloji_sinir_nokta2.js 1 · kronoloji_sinir_ortadogu.js 1

## Atlanan: OLAYLAR (kaynak = TDV slug/href)

olaylar_2s_0918.js 7 · olaylar_2s_0919.js 45 · olaylar_2s_0920.js 19 · olaylar_2s_1019.js 24 · olaylar_2s_1114_d5.js 2 · olaylar_antik_akdeniz.js 1 · olaylar_antik_yakin_dogu.js 1 · olaylar_arkeoloji_amerika.js 1 · olaylar_arkeoloji_d2-afrika-amerika.js 1 · olaylar_arkeoloji_d3-anadolu-ege.js 1 · olaylar_arkeoloji_d3-hint-cin.js 1 · olaylar_arkeoloji_d3-italya-avrupa.js 1 · olaylar_arkeoloji_gecis.js 9 · olaylar_arkeoloji_mezopotamya.js 1 · olaylar_arkeoloji_zincir.js 49 · olaylar_avmac_a_1029.js 1 · olaylar_avmac_b_1029.js 8 · olaylar_avmac_c_1029.js 3 · olaylar_bk_zincir_1024.js 1 · olaylar_din_isa_1120.js 4 · olaylar_din_muhammed_mekke_1119.js 13 · olaylar_din_musa_1120.js 2 · olaylar_dunya_bolge_1109.js 6 · olaylar_ek.js 1 · olaylar_ek11.js 1 · olaylar_ek12.js 1 · olaylar_ek16.js 25 · olaylar_ek19.js 1 · olaylar_ek20.js 1 · olaylar_ek5.js 10 · olaylar_ek6.js 2 · olaylar_ek7.js 3 · olaylar_ek8.js 7 · olaylar_fransa_kontrol_1027.js 3 · olaylar_gezginler.js 19 · olaylar_ilirya_0072.js 4 · olaylar_kamerika.js 6 · olaylar_lab19_2s.js 11 · olaylar_lab19_bos_1119_d.js 1 · olaylar_lab19_bos_1119_e.js 2 · olaylar_misir1801.js 3 · olaylar_napolyon_italya_1028.js 28 · olaylar_ok106.js 3 · olaylar_ok109.js 3 · olaylar_once1281_geriye.js 1 · olaylar_ortacag_anadolu_kafkasya.js 4 · olaylar_ortacag_bati_avrupa.js 1 · olaylar_ortacag_bekleyen_acik.js 2 · olaylar_ortacag_iberya_magrib.js 1 · olaylar_ortacag_italya_dogu_avrupa.js 1 · olaylar_ortacag_ortadogu.js 2 · olaylar_ortadogu_0919.js 1 · olaylar_p0043kirim.js 3 · olaylar_p0044.js 1 · olaylar_p0055.js 1 · olaylar_sehir_ilk.js 1 · olaylar_senusi_0919.js 1 · olaylar_t5_1000a.js 1 · olaylar_t5_1000b.js 11 · olaylar_umit19_asiret_1119.js 13

## Değişen dosyalar (kayıt sayısı; kalıp önce → sonra)

| dosya | değişen | önce | sonra |
|---|---|---|---|
| antlasma_haritalari.js | 14 | 85 | 72 |
| antlasma_madde_aynalikavak.js | 1 | 1 | 1 |
| antlasma_madde_belgrad.js | 1 | 1 | 1 |
| antlasma_madde_bucas.js | 1 | 1 | 1 |
| antlasma_madde_bulgar1909.js | 1 | 1 | 1 |
| antlasma_madde_istanbul1700.js | 1 | 1 | 1 |
| antlasma_madde_karlofca.js | 1 | 6 | 6 |
| antlasma_madde_kucuk_kaynarca.js | 1 | 1 | 1 |
| antlasma_madde_lozan.js | 1 | 1 | 0 |
| antlasma_madde_pasarofca.js | 1 | 1 | 1 |
| antlasma_madde_prut.js | 1 | 1 | 0 |
| antlasma_madde_sevr.js | 1 | 1 | 1 |
| antlasma_madde_vasvar.js | 1 | 1 | 1 |
| antlasma_madde_yergogu1790.js | 1 | 1 | 1 |
| antlasma_madde_zitvatorok.js | 1 | 1 | 1 |
| d_sinirlar_okyanusya.js | 1 | 1 | 0 |
| d_sinirlar_ortadogu.js | 3 | 3 | 0 |
| ekokuma_antlasma6.js | 1 | 3 | 2 |
| ekokuma_buyuk_devletler_c_1214.js | 1 | 1 | 0 |
| ekokuma_dunya.js | 2 | 5 | 3 |
| ekokuma_ihtilal.js | 1 | 2 | 1 |
| ekokuma_ingiltere_imp.js | 2 | 3 | 1 |
| ekokuma_kavram_lab_1215c.js | 1 | 1 | 0 |
| ekokuma_lozan.js | 1 | 8 | 8 |
| ekokuma_savas_d1_1214.js | 1 | 36 | 35 |
| ekokuma_tartisma_1216u3.js | 1 | 5 | 5 |
| ekokuma_teknoloji.js | 6 | 7 | 1 |
| hukuki_sinirlar.js | 8 | 18 | 10 |
| kisiler.js | 6 | 25 | 20 |
| kisiler_bizans_r3.js | 2 | 4 | 2 |
| kisiler_habesistan.js | 4 | 11 | 11 |
| kisiler_hollanda.js | 14 | 17 | 3 |
| kisiler_hollanda_b.js | 1 | 3 | 2 |
| kisiler_ingiltere_yeni.js | 1 | 11 | 10 |
| kisiler_ispanya_a.js | 1 | 12 | 11 |
| kisiler_ispanya_b.js | 1 | 11 | 10 |
| kisiler_isvec.js | 13 | 13 | 0 |
| kisiler_macaristan.js | 1 | 1 | 0 |
| kisiler_portekiz_a.js | 1 | 9 | 9 |
| kisiler_portekiz_c.js | 1 | 5 | 5 |
| kisiler_rusya_eski.js | 11 | 11 | 0 |
| kisiler_rusya_yeni.js | 9 | 9 | 2 |
| koridor_f5c9a5.js | 2 | 8 | 8 |
| kronoloji_akkoyunlu.js | 1 | 1 | 1 |
| kronoloji_almanya.js | 4 | 35 | 35 |
| kronoloji_altinorda.js | 5 | 11 | 6 |
| kronoloji_arabistan.js | 7 | 58 | 58 |
| kronoloji_atina_dukaligi.js | 5 | 5 | 2 |
| kronoloji_bizans.js | 1 | 9 | 9 |
| kronoloji_cin.js | 6 | 6 | 0 |
| kronoloji_cok_1923_1945.js | 1 | 3 | 2 |
| kronoloji_cok_dogu_500_1281.js | 3 | 10 | 7 |
| kronoloji_cok_ispanya.js | 1 | 73 | 73 |
| kronoloji_cok_once1281_ortadogu.js | 1 | 1 | 0 |
| kronoloji_cok_orta_amerika_2.js | 1 | 2 | 1 |
| kronoloji_dogu_afrika.js | 10 | 218 | 216 |
| kronoloji_fransa.js | 2 | 137 | 136 |
| kronoloji_guney_asya.js | 4 | 8 | 6 |
| kronoloji_gurcistan.js | 5 | 16 | 12 |
| kronoloji_habsburg.js | 19 | 36 | 36 |
| kronoloji_hindistan.js | 2 | 15 | 15 |
| kronoloji_hollanda.js | 3 | 23 | 23 |
| kronoloji_ingiltere.js | 4 | 4 | 0 |
| kronoloji_ispanya.js | 6 | 17 | 17 |
| kronoloji_isvec.js | 10 | 11 | 1 |
| kronoloji_italya.js | 26 | 78 | 56 |
| kronoloji_japonya.js | 4 | 6 | 2 |
| kronoloji_karakoyunlu.js | 5 | 5 | 5 |
| kronoloji_katalan.js | 2 | 3 | 1 |
| kronoloji_kirim.js | 13 | 15 | 4 |
| kronoloji_lehistan.js | 2 | 2 | 2 |
| kronoloji_macaristan.js | 11 | 33 | 24 |
| kronoloji_memluk.js | 1 | 17 | 16 |
| kronoloji_memluk_a.js | 3 | 4 | 1 |
| kronoloji_misir.js | 70 | 78 | 8 |
| kronoloji_naksa_dukaligi.js | 3 | 4 | 2 |
| kronoloji_orta_asya.js | 2 | 7 | 6 |
| kronoloji_ozbek.js | 2 | 10 | 8 |
| kronoloji_portekiz.js | 3 | 25 | 25 |
| kronoloji_rodos_sovalyeleri.js | 4 | 14 | 11 |
| kronoloji_rusya.js | 14 | 21 | 9 |
| kronoloji_safevi.js | 1 | 2 | 2 |
| kronoloji_sinir_amerika.js | 1 | 3 | 3 |
| kronoloji_sinir_antik_bizans_komsu.js | 1 | 6 | 5 |
| kronoloji_sinir_antik_roma.js | 92 | 159 | 96 |
| kronoloji_sinir_asya_zincir_1024.js | 1 | 1 | 0 |
| kronoloji_sinir_avrupa_bati.js | 4 | 4 | 0 |
| kronoloji_sinir_benelux.js | 8 | 8 | 0 |
| kronoloji_sinir_dogu_500_1281.js | 73 | 152 | 114 |
| kronoloji_sinir_guney_g8.js | 1 | 79 | 79 |
| kronoloji_sinir_hint_1115b.js | 1 | 2 | 2 |
| kronoloji_sinir_iskandinavya.js | 1 | 1 | 0 |
| kronoloji_sinir_once1281_geriye.js | 87 | 175 | 104 |
| kronoloji_sinir_zincir_1281sonra_1024.js | 1 | 1 | 0 |
| kronoloji_sinir_zincir_avrupa_h.js | 1 | 1 | 0 |
| kronoloji_sirbistan.js | 6 | 34 | 34 |
| kronoloji_timurlu.js | 3 | 23 | 23 |
| kronoloji_venedik.js | 13 | 58 | 58 |
| savaslar_roma_r1b.js | 1 | 28 | 27 |
| savaslar_roma_r2b.js | 1 | 1 | 0 |
| seferler_p0071.js | 1 | 1 | 0 |

## ELLE listesi (2670 kayıt)

Tam liste: `denetim/P7-ICNOT-HAVVA-1217-ELLE.tsv` (dosya, satır, neden, metin).

- birleşik ifade: 7
- ayrılabilir parça yok: 2627
- parantez/tırnak dengesiz: 17
- kalan boş/anlamsız: 10
- kaynak damgası değişirdi: 5
- kanıt tutmadı: 4
