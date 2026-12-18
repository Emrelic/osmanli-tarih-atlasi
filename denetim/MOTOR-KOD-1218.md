# MOTOR-KOD-1218 — tasarım belgesinin koddaki karşılığı ve DÜZELTMELERİ (18 Aralık 2026, MAC)

Tasarım: `origin/motor-tasarim-1218:denetim/MOTOR-TASARIM-1218.md`. Dal: `motor-kod-1218`.
Koşu hazırlığı ve bayrak listesi: `KOSU-1219-HAZIRLIK.md`. Sınav: `py arac/_motor1218_sinav.py hepsi`.
Ölçümler bu Mac'te, koşu 1218 dolgu aşamasındayken, yalnız hafif betikle yapıldı.

## Tasarımla çelişen ya da "ölçülmedi" denen yerler — ölçüm ve karar

**D1 — M1: KUR koluna `kasitli_bosluk` istisnası UYGULANMADI.** Tasarım "Kuveyt kur:1716 öncesi
devrediliyor olabilir, ölçülmedi" deyip istisnayı önerdi. Ölçüldü (6 gün): istisna 49–52 henüz kurulmamış
kasıtlı noktayı devirden düşürüyor ⇒ nokta KURULUŞUNDAN ÖNCE delik tutar — M1'in düzelttiği kusurun aynısı
(sahnede olmayan nokta toprak tutmaz). Kasıtlı boşluk ancak nokta var olduğu günlerde anlamlıdır. KUR kolu eski.

**D2 — K2 / M5b: 80 saatlik ikinci ızgara GEREKMEZ.** Tasarım "`_YR_SAHIP` 40 sa (5 gün) bütçeli; ötesi
etiketsiz" diyordu. Kod: `_YR_SAHIP` = `_kv_dijkstra`nın SINIRSIZ çok kaynaklı sahibi (`uret_petek.py`
`_kvuzak, _kvsahip = _kv_dijkstra(...)`), bütçe yalnız bant kesiminde uygulanır; mesafe alanı `_yr_u`
(km-eşdeğeri) aynı koşuda zaten var. Karar: mesafe alanı saat olarak (`/NEHIR_KM_SAAT`, float32) dolguya verilir
(`_dg_izgara` → `izgara["uzak"]`, anlık görüntüde isteğe bağlı `uzak.npy`). `MOTOR_UFUK_BANT=40,80` istenmez ⇒
tasarımın A süresine eklediği +1–2 sa düşer. SINIR (beyan): mesafe, o gün sahipli olsun olmasın EN YAKIN
yerleşimedir; hücrenin sahibi o gün sahipsizse ek adım kuşuçuşu tavana (403 km) düşer.

**D3 — M3b "yalnız dolgu" DEĞİL.** Duvar `_dg_duvar` A sürecinde kurulup anlık görüntüye (`kesit.pkl`)
yazılıyor (`anlik_yaz`). Bayrak değişirse görüntü (A'nın sonu) yeniden yazılmalı; yalnız dolgu koşusu yetmez.

**D4 — M5a: var olan `MOTOR_DOLGU_MO_YARICAP_KM=0` yetmez.** O değer MÖ dalını tümden kapatıyor, ince yarık
eşiği (`MO_ESIK_KM2`) de gidiyor. Yeni `MOTOR_DOLGU_MO_YALNIZ_ESIK=1`: yarıçap kısılmaz, eşik kalır. Eşik
önbellek anahtarında yok ⇒ MÖ kaydı MS-eşikli eski kayıtla çakışmasın diye yarıçap 0,1 m kaydırılır.

**D5 — #265 geri alma: 8 değil 6 dönem.** Bactria, Tirmiz, Soğd, Bagram, Tohâristân (+ bir ek dönem satırı).
Yahudiyye (Maymana) dokunulmadı: #264 ile Belh'ten kaynaklı zincir taşıyor, `__BOSLUK__` hilesi değil.

**D6 — M3a ölçümü doğrulandı.** `d1923-de-at` (sol almanya): bayrak kapalı Friedrichshafen → AT (tasarımın
ölçümüyle aynı), Bregenz AT, Biberach/Ravensburg/Kempten/Lindau DE. Açık: Friedrichshafen kararsız
(uç bölgesi), ötekiler aynı. Uç bölgesi = 1 km örneklerin Voronoi'sinde uç noktaya ait hücre ∩ kuyruk diski.

**D7 — M2 etkisi (ölçüldü, `_kusatilmis`/merkez kuralı hariç).** MÖ günleri (−508, 1, 1078): +320…412 nokta
(≈ %90 `veri-yok`); CE (1281, 1923, 2000): +8…9 (Kasai/Ubangi-Uele havzası, Malebo, Niani, Oyo-İle…).
M1: CE +638…681 (MÖ'de 0: MÖ sahne kuralı zaten çıkarıyordu). Muaf sınıflardan eklenen 0.

**D8 — M4 simetrisi:** `_sk_pay` yalnız koridora (T) değen hücreleri alıyordu; kuyruktaki kopuk adayı `_sk_ic`
keser ama karşı taraf ekleyemezdi (delik). Bayrak açıkken hücre süzgeci T ∪ kuyruk.

## Koda giren bayraklar
`MOTOR_OLU_DEVIR` · `MOTOR_SAHIPSIZ_DEVIR` (+ `_yasakli_mi` daralması) · `MOTOR_SK_UC_KARARSIZ` ·
`MOTOR_SK_KOPUK_KES` · `MOTOR_DOLGU_DUVAR_A` · `MOTOR_DOLGU_MO_YALNIZ_ESIK` · `MOTOR_DOLGU_ARA_PAYLASIM` ·
`MOTOR_DOLGU_GIRINTI` · `MOTOR_DOLGU_ENKLAV_YOL` (son üçü `arac/dolgu_ek.py`). M6, M7 kodlanmadı.
