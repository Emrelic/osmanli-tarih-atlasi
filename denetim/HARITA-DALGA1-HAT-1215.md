# HARİTA — DALGA 1 (1991-2000 olayları) HAT YAZIMI, 15 Aralık 2026 (MAC)

Betik: `arac/harita2000_pilot.py` (Dalga 2 betiğine `D3` listesi + `Yugoslavia` = NE Sırbistan+Karadağ+Kosova birleşimi eklendi; yeni çiftler `FD` künye başlangıçlarıyla). Ölçüt değişmedi: NE 10m ortak sınır, CShapes 2.0 2000-06-15 ölçütüyle hat p95 ≤ 5 km ve kapsama ≥ %90. Ham ölçüm: `denetim/HARITA-2000-DALGA1-OLCUM-1215.json`.

## Sonuç

- `data/d_sinirlar_2000.js`: **61 → 122 kayıt** (yeni 61 kayıt = 56 çiftin 52'si geçti; eski 61 kayıt bayt bayt aynı). Toplam hat 64 709 km (yeni 19 564 km); 2000 sınırının (224 450 km) yaklaşık %29'u. Ölçüm tahmindir, CShapes ölçütüne göredir.
- **Yazılan çiftler (52):** Almanya 1990 (de-pl, de-cz, de-at, de-ch, de-fr, de-lu, de-nl, de-dk) · Çek/Slovak (cz-sk, cz-pl, cz-at, sk-pl, sk-at, sk-hu, sk-ua) · Baltık üçlüsü (ee-lv, ee-ru, lv-lt, lv-by, lt-by, lt-ru, pl-lt) · Belarus (by-ru, by-ua, pl-by) · Ukrayna (pl-ua, ua-hu, ua-ro, ua-md) · Moldova (md-ro) · Romanya/Bulgaristan (ro-hu, ro-bg, ro-yu, bg-gr, bg-yu, bg-tr) · Macaristan (hu-at, hu-hr, hu-yu, hu-si) · Bosna (ba-hr, ba-yu) · Makedonya (mk-al, mk-gr, mk-bg, mk-yu) · Arnavutluk (al-gr, al-yu) · Slovenya (si-at, si-it) · Yunanistan–Türkiye (gr-tr) · pl-ru.
- **Yazılmayan çiftler (eşik gevşetilmedi):** de-be (p95 7,3 km) · lv-ru (6,6 km; Abrene/Pytalovo farkı) · ua-ru (p95 377 km: NE'de Kırım/Donbas Rusya tarafı, 2000'e uymuyor) · hr-yu (5,2 km; Prevlaka ihtilafı, tip C zaten). Yemen–Umman (om-ye) Dalga 2'de kapsama %74,5 ile yazılmadı, hâlâ yazılmadı. Güney Yemen sonu: 1990-05-22'den beri tek `yemen-cumhuriyeti` hattı ye-sa (2000-06-12) mevcut, Güney Yemen için ayrı hat gerekmedi.
- **f günleri:** `f = max(künye ortak başlangıcı, CShapes sabit-sınır başlangıcı)`; 15 yeni çiftte f ileri alındı (örn. 1991-09-06 Baltık tanınması, 1991-12-26 SSCB sonu, 1992-04-27 Yugoslavya Federal Cumhuriyeti, 1991-11-20 Makedonya). Bu günlere dayanan kronoloji maddeleri Dalga 0 listesinde (±30 gün) mevcut; antlaşma/tanınma günlerinin akademik kaynak okuması YAPILMADI.
- **Kosova:** Kosova–Makedonya/Arnavutluk kesimleri `yugoslavya-federal-cumhuriyeti` taraflı yazıldı (CShapes 2000'de Kosova ayrı kayıt değil); `unmik-kosova` (1999-06-10→) gövdesi ile taraf uyumu motor deneyinde bakılacak.

## Güncelleme (denetle sonrası)

denetle 8k, defterde olmayan 24 kayıtta (23 hat) körleşme gösterdi; bunlar KOR kümesiyle çıkarıldı. Son durum: d_sinirlar_2000.js 99 kayıt, denetle çıkış 0 (8k ✓, 8a 290). Çıkarılanlar: ae-sa, am-ir, ir-pk, om-sa, ni-cr, qa-sa-2, sr-br, sr-gy-2 (Dalga 2) ve hu-at/hr/si/yu, md-ro, ro-bg/hu/yu, sk-hu, ua-hu, ua-ro (Dalga 1). Aşağıdaki/yukarıdaki 122 kayıt ve %29 rakamları bu çıkarma öncesidir. Hat f günleri: 1990-10-03, 1991-12-26, 1992-04-27, 1993-01-01 madde günüyle aynı; diğerleri için birebir madde yok (borç D-H2000-1215-8).

## Yazılmayan iş (sebebiyle)

- Kronoloji maddesi yazılmadı: (a) Eritre hukukî bağımsızlığı 24 Mayıs 1993 — atlasta `eritre` künyesi 1991-05-24 (fiilî), 1993-05-24 maddesi YOK; kaynak (referandum 23-25 Nisan, BM kabulü 28 Mayıs 1993) okunmadı. (b) Cidde Antlaşması 12 Haziran 2000 (Yemen–Suudi) maddesi YOK; akademik kaynak okunmadı. İkisi borca.
- Künye/dönem düzeltmesi: gerek görülmedi; Dalga 0 ölçümü künye ömrü kusuru bulmadı, hat betiği künyeleri `devletler.js` ile tutarlı kullandı.
