# KASA raporu — 23.12.2026 02:25 — KASA çok bilgisayarlı koordinatör devri [1394e1] (devir makine)
## Yapılan
- Ana ağaç main 1ec8ef30e, origin/main ile eşit. Stash 0, süren atlas süreci 0.
- Eski KASA oturumu [ffbbac] rapor verdi: işi bitti; dalları origin/hindistan-gezi-1223 (23b5fdec2) ve origin/sinir-denetim-1223 (06f8284a8).
- hindistan-gezi-1223 worktree'si ölçüldü ve kaldırıldı:
  - HEAD 06f8284a8, origin/sinir-denetim-1223'te.
  - 3 commit'siz dosya (arac/olay_harita_uyum*) origin/olay-harita-uyum-2212'de birebir var.
  - Boş klasör, eski oturum kapanınca gider. Dal silinmedi.
- 166 uzak dalın sınıflaması aşağıda: MAIN'DE 23, YEDEK 51, ACIK 92.
## Yapılmakta / yarım
- Yok. "/devir komutu ile koordinatör devri" [aa9702] oturumundan cevap bekleniyor.
## Yapılacak
- MACAIR "İNİŞ main'de" yazınca kapı sırası:
  1. 3b2304d88 + 0bd2b33bf + cf2e07755
  2. ekokuma-teyit dalları: claude/ekokuma-teyit-mac-2212 ve claude/ öneksiz emrelic/havva/umit dalları
  3. postit-grup-balkan-2212, postit-1453-emrelic-2212, postit-291-295-2212
  4. Kalanlar MACAIR söyleyince.
## Emre'den beklenen
- İlk itmeden önce bu oturumda itme onayı.
- Eski 40 ACIK dalın ve 35 ikizsiz yedeğin akıbeti.
## Ölçülemeyen
- Oturum araçları bu oturumda yok: get_usage, başlık, Remote Control, archive.

# KASA dal sınıflaması — 166 uzak dal (son 7 gün, main dışı listesi)

Özet: ACIK 92, YEDEK 51, MAIN'DE 23

Ölçüm: KASA, 23.12 02:20, origin/main 1ec8ef30e. Sınıflar:
- MAIN'DE: dal main'in atası ya da git cherry'ye göre bütün patch'leri main'de.
- YEDEK: yedek-* adlı ve main'de olmayan patch taşıyor.
- ACIK: main'de olmayan patch taşıyan iş dalı.

Silme yok, yalnız liste.

- ACIK tarih dağılımı: 16.12: 26 · 17.12: 4 · 18.12: 4 · 19.12: 6 · 20.12: 6 · 21.12: 3 · 22.12: 31 · 23.12: 12.
- 16-19.12'deki 40 dal ESKİ sayıldı (≥4 gün; çoğu teyit2/duzelt -r varyantı): inceleme ister.
- YEDEK 51: 16'sının ikizi origin'de var, 35'inin ikizi yok (tek kopya, silinmez).
- Plan notu: claude/ekokuma-teyit-{emrelic,havva,umit}-2212 origin'de YOK. Doğru adlar claude/ öneksiz: ekokuma-teyit-{emrelic,havva,umit}-2212.
- 3b2304d88, 0bd2b33bf ve cf2e07755 origin'de ek-okuma-savas-umit-1223, ek-okuma-yeni-1223 ve kisi-pilot-umit-1223 dallarında görüldü (her commit için ilk 3 dal listelendi). Cherry-pick bu commit'lerden yapılır.

## MAIN'DE
- claude/bosna-1458-arastirma-dae119 · 1 commit · 20.12 10:55 · MAIN'DE (esdeger patch) | 0 yeni patch | 2 files changed, 125 insertions(+) 
- claude/kasa-vekil-mac-1220-50aa3f · 4 commit · 21.12 13:51 · MAIN'DE (esdeger patch) | 0 yeni patch | 5 files changed, 172 insertions(+), 2 deletions(-) 
- havva-taninmayan-1218 · 1 commit · 18.12 11:25 · MAIN'DE (esdeger patch) | 0 yeni patch | 32 files changed, 135 insertions(+), 30 deletions(-) 
- lab-teyit2-1216-2 · 1 commit · 16.12 20:48 · MAIN'DE (esdeger patch) | 0 yeni patch | 9 files changed, 44 insertions(+), 44 deletions(-) 
- postit-227 · 2 commit · 17.12 22:27 · MAIN'DE (esdeger patch) | 0 yeni patch | 5 files changed, 10 insertions(+), 9 deletions(-) 
- postit-228 · 1 commit · 17.12 22:31 · MAIN'DE (esdeger patch) | 0 yeni patch | 6 files changed, 35 insertions(+), 6 deletions(-) 
- postit-229 · 1 commit · 17.12 13:13 · MAIN'DE (esdeger patch) | 0 yeni patch | 1 file changed, 3 insertions(+), 3 deletions(-) 
- postit-230 · 1 commit · 17.12 22:33 · MAIN'DE (esdeger patch) | 0 yeni patch | 11 files changed, 49 insertions(+), 48 deletions(-) 
- postit-231 · 1 commit · 17.12 22:20 · MAIN'DE (esdeger patch) | 0 yeni patch | 3 files changed, 29 insertions(+), 24 deletions(-) 
- postit-240 · 1 commit · 17.12 22:43 · MAIN'DE (esdeger patch) | 0 yeni patch | 1 file changed, 13 insertions(+), 1 deletion(-) 
- postit-243 · 1 commit · 17.12 22:48 · MAIN'DE (esdeger patch) | 0 yeni patch | 2 files changed, 25 insertions(+) 
- postit-247 · 1 commit · 17.12 23:33 · MAIN'DE (esdeger patch) | 0 yeni patch | 1 file changed, 1 insertion(+), 1 deletion(-) 
- worktree-ek-kart-odak · 2 commit · 17.12 22:21 · MAIN'DE (esdeger patch) | 0 yeni patch | 3 files changed, 33 insertions(+), 2 deletions(-) 
- yedek-emrelic-2212/yeni-dunya-baglama-1216-1 · 1 commit · 16.12 10:31 · MAIN'DE (esdeger patch) | 0 yeni patch | 2 files changed, 34 insertions(+) 
- yedek-havva-2212/havva-taninmayan-karsilastir-1218 · 1 commit · 18.12 11:25 · MAIN'DE (esdeger patch) | 0 yeni patch | 32 files changed, 135 insertions(+), 30 deletions(-) 
- yedek-havva-2212/worktree-postit-227 · 2 commit · 17.12 22:27 · MAIN'DE (esdeger patch) | 0 yeni patch | 5 files changed, 10 insertions(+), 9 deletions(-) 
- yedek-havva-2212/worktree-postit-231 · 1 commit · 17.12 22:20 · MAIN'DE (esdeger patch) | 0 yeni patch | 3 files changed, 29 insertions(+), 24 deletions(-) 
- yedek-havva-2212/worktree-postit-243 · 1 commit · 17.12 22:48 · MAIN'DE (esdeger patch) | 0 yeni patch | 2 files changed, 25 insertions(+) 
- yedek-kasa-1219/devir-beceri · 1 commit · 17.12 16:07 · MAIN'DE (esdeger patch) | 0 yeni patch | 1 file changed, 122 insertions(+), 138 deletions(-) 
- yedek-kasa-2212/kasa-p11-1217 · 8 commit · 17.12 13:40 · MAIN'DE (esdeger patch) | 0 yeni patch | 237 files changed, 7540 insertions(+), 1160 deletions(-) 
- yeni-dunya-1216-11 · 1 commit · 16.12 10:50 · MAIN'DE (esdeger patch) | 0 yeni patch | 36 files changed, 41 insertions(+), 41 deletions(-) 
- yeni-dunya-baglama-1216-1 · 1 commit · 16.12 10:31 · MAIN'DE (esdeger patch) | 0 yeni patch | 2 files changed, 34 insertions(+) 
- yeni-dunya-duzelt-1216-3 · 1 commit · 16.12 10:50 · MAIN'DE (esdeger patch) | 0 yeni patch | 36 files changed, 41 insertions(+), 41 deletions(-) 

## ACIK
- borc-mac-1216-gece2 · 1 commit · 16.12 23:22 · ACIK | 1 yeni patch | 1 file changed, 3 insertions(+) 
- borc-mac-1217 · 7 commit · 17.12 12:18 · ACIK | 7 yeni patch | 3 files changed, 176 insertions(+) 
- claude/borc-erit-1219-e6df9d · 4 commit · 19.12 22:20 · ACIK | 4 yeni patch | 4 files changed, 1641 insertions(+), 24 deletions(-) 
- claude/borc-g4-kunye-f9e1c3 · 1 commit · 19.12 20:40 · ACIK | 1 yeni patch | 9 files changed, 32 insertions(+), 31 deletions(-) 
- claude/ekokuma-teyit-mac-2212 · 15 commit · 22.12 22:25 · ACIK | 15 yeni patch | 10 files changed, 702 insertions(+), 52 deletions(-) **plan-2**
- claude/elated-bun-abaf0d · 1 commit · 20.12 20:58 · ACIK | 1 yeni patch | 3 files changed, 36 insertions(+) 
- claude/enklav-tarama-1219-9e9bb9 · 1 commit · 19.12 19:11 · ACIK | 1 yeni patch | 6 files changed, 6182 insertions(+) 
- claude/gracious-noether-ab4c1f · 1 commit · 20.12 15:26 · ACIK | 1 yeni patch | 4 files changed, 8 insertions(+), 6 deletions(-) 
- claude/hopeful-aryabhata-320611 · 6 commit · 19.12 21:23 · ACIK | 6 yeni patch | 13 files changed, 6757 insertions(+) 
- claude/kosu-1216-de259e · 2 commit · 16.12 20:59 · ACIK | 2 yeni patch | 526 files changed, 586 insertions(+), 584 deletions(-) 
- claude/laughing-jang-5d7147 · 1 commit · 20.12 20:51 · ACIK | 1 yeni patch | 3 files changed, 30 insertions(+), 3 deletions(-) 
- claude/nostalgic-merkle-051321 · 1 commit · 20.12 21:10 · ACIK | 1 yeni patch | 9 files changed, 268 insertions(+), 7 deletions(-) 
- claude/pensive-payne-72ea55 · 2 commit · 20.12 19:46 · ACIK | 2 yeni patch | 34 files changed, 1186 insertions(+), 81 deletions(-) 
- claude/postit-afrika-a-1221-b8e67a · 1 commit · 21.12 15:32 · ACIK | 1 yeni patch | 6 files changed, 170 insertions(+), 5 deletions(-) 
- claude/postit-grup-kod-1221 · 9 commit · 22.12 08:17 · ACIK | 4 yeni patch | 14 files changed, 840 insertions(+), 59 deletions(-) 
- claude/sad-hypatia-7b5a48 · 1 commit · 22.12 08:17 · ACIK | 1 yeni patch | 1 file changed, 1 insertion(+) 
- claude/veritabani-istisare-2112-78f28b · 12 commit · 22.12 00:52 · ACIK | 12 yeni patch | 11 files changed, 1920 insertions(+) 
- ek-okuma-savas-umit-1223 · 17 commit · 23.12 01:49 · ACIK | 17 yeni patch | 22 files changed, 2773 insertions(+), 5 deletions(-) 
- ek-okuma-yeni-1223 · 18 commit · 23.12 01:50 · ACIK | 18 yeni patch | 26 files changed, 3004 insertions(+), 5 deletions(-) 
- ekokuma-teyit-emrelic-2212 · 1 commit · 22.12 21:54 · ACIK | 1 yeni patch | 4 files changed, 88 insertions(+), 31 deletions(-) **plan-2?**
- ekokuma-teyit-havva-2212 · 1 commit · 22.12 21:54 · ACIK | 1 yeni patch | 2 files changed, 9 insertions(+), 8 deletions(-) **plan-2?**
- ekokuma-teyit-umit-2212 · 3 commit · 22.12 21:57 · ACIK | 3 yeni patch | 4 files changed, 103 insertions(+), 27 deletions(-) **plan-2?**
- emrelic-duzelt-1216-2 · 3 commit · 16.12 12:29 · ACIK | 2 yeni patch | 102 files changed, 270 insertions(+), 128 deletions(-) 
- emrelic-duzelt-1216-2-r · 3 commit · 16.12 16:37 · ACIK | 2 yeni patch | 102 files changed, 270 insertions(+), 128 deletions(-) 
- emrelic-duzelt-1216-2-r3 · 1 commit · 16.12 18:51 · ACIK | 1 yeni patch | 78 files changed, 105 insertions(+), 103 deletions(-) 
- emrelic-duzelt-1216-2-r4 · 1 commit · 16.12 20:37 · ACIK | 1 yeni patch | 78 files changed, 106 insertions(+), 104 deletions(-) 
- emrelic-harita-gezi-2212 · 3 commit · 22.12 20:58 · ACIK | 3 yeni patch | 2 files changed, 143 insertions(+) 
- emrelic-kimlik-2212 · 1 commit · 22.12 01:57 · ACIK | 1 yeni patch | 4 files changed, 124 insertions(+), 121 deletions(-) 
- emrelic-kron-bosluk2-1220 · 1 commit · 20.12 01:20 · ACIK | 1 yeni patch | 6 files changed, 514 insertions(+), 21 deletions(-) 
- emrelic-p4-1217-1 · 2 commit · 17.12 12:43 · ACIK | 2 yeni patch | 25 files changed, 113 insertions(+), 50 deletions(-) 
- emrelic-teyit-1216-4 · 3 commit · 16.12 12:29 · ACIK | 2 yeni patch | 102 files changed, 270 insertions(+), 128 deletions(-) 
- emrelic-teyit-1216-4-r · 8 commit · 16.12 16:03 · ACIK | 1 yeni patch | 79 files changed, 625 insertions(+), 162 deletions(-) 
- emrelic-teyit-1216-4-r2 · 2 commit · 16.12 16:37 · ACIK | 1 yeni patch | 31 files changed, 176 insertions(+), 36 deletions(-) 
- emrelic-teyit2-1216-2 · 1 commit · 16.12 20:24 · ACIK | 1 yeni patch | 41 files changed, 272 insertions(+), 248 deletions(-) 
- emrelic-teyit2-1216-3 · 1 commit · 16.12 20:24 · ACIK | 1 yeni patch | 41 files changed, 272 insertions(+), 248 deletions(-) 
- emrelic-toprak-1217 · 9 commit · 17.12 16:06 · ACIK | 1 yeni patch | 11 files changed, 24195 insertions(+) 
- emrelic-yaslama-wip-1219 · 1 commit · 19.12 15:22 · ACIK | 1 yeni patch | 2 files changed, 55 insertions(+), 4 deletions(-) 
- emrelic-yetim-2212 · 1 commit · 22.12 08:23 · ACIK | 1 yeni patch | 1 file changed, 1 insertion(+) 
- harita-ad-sagtik · 1 commit · 16.12 22:59 · ACIK | 1 yeni patch | 33 files changed, 303 insertions(+), 64 deletions(-) 
- harita-gezi-havva-2212 · 3 commit · 22.12 22:22 · ACIK | 3 yeni patch | 2 files changed, 88 insertions(+) 
- harita-gezi-umit-tara-2212 · 1 commit · 22.12 22:07 · ACIK | 1 yeni patch | 3 files changed, 215 insertions(+) 
- havva-kartnot-1217 · 1 commit · 17.12 12:00 · ACIK | 1 yeni patch | 22 files changed, 382 insertions(+), 62 deletions(-) 
- havva-kosu1219-veri-1218 · 10 commit · 19.12 16:39 · ACIK | 7 yeni patch | 68 files changed, 524 insertions(+), 352 deletions(-) 
- havva-teyit-1216-2 · 1 commit · 16.12 16:57 · ACIK | 1 yeni patch | 16 files changed, 23 insertions(+), 22 deletions(-) 
- havva-teyit-1216-3 · 1 commit · 16.12 17:08 · ACIK | 1 yeni patch | 16 files changed, 24 insertions(+), 22 deletions(-) 
- havva-teyit2-1216-7 · 1 commit · 16.12 19:30 · ACIK | 1 yeni patch | 10 files changed, 190 insertions(+), 18 deletions(-) 
- havva-teyit2-1216-r10 · 8 commit · 16.12 20:06 · ACIK | 5 yeni patch | 37 files changed, 1301 insertions(+), 134 deletions(-) 
- havva-teyit2-1216-r11 · 9 commit · 16.12 20:23 · ACIK | 5 yeni patch | 38 files changed, 1405 insertions(+), 146 deletions(-) 
- havva-teyit2-1216-r12 · 10 commit · 16.12 20:35 · ACIK | 6 yeni patch | 45 files changed, 1948 insertions(+), 201 deletions(-) 
- havva-teyit2-1216-r8 · 6 commit · 16.12 19:41 · ACIK | 3 yeni patch | 28 files changed, 909 insertions(+), 95 deletions(-) 
- havva-teyit2-1216-r9 · 7 commit · 16.12 19:51 · ACIK | 4 yeni patch | 32 files changed, 1072 insertions(+), 113 deletions(-) 
- hindistan-gezi-1223 · 1 commit · 23.12 01:48 · ACIK | 1 yeni patch | 2 files changed, 260 insertions(+) 
- japon-kore-gezi-umit-2212 · 2 commit · 23.12 01:32 · ACIK | 2 yeni patch | 2 files changed, 28 insertions(+) 
- kaynak-okuma-istek · 9 commit · 16.12 20:38 · ACIK | 9 yeni patch | 3 files changed, 434 insertions(+) 
- kisi-pilot-umit-1223 · 18 commit · 23.12 02:02 · ACIK | 18 yeni patch | 23 files changed, 3064 insertions(+), 5 deletions(-) 
- kron-capraz-2212 · 14 commit · 22.12 22:26 · ACIK | 14 yeni patch | 15 files changed, 2250 insertions(+), 5 deletions(-) **plan-4 (veriye yazilmaz)**
- kron-capraz-d-a · 16 commit · 22.12 22:33 · ACIK | 16 yeni patch | 18 files changed, 2577 insertions(+), 5 deletions(-) 
- kron-capraz-d-b · 16 commit · 22.12 22:33 · ACIK | 16 yeni patch | 18 files changed, 2577 insertions(+), 5 deletions(-) 
- kron-capraz-d-c · 17 commit · 22.12 22:42 · ACIK | 17 yeni patch | 18 files changed, 2617 insertions(+), 5 deletions(-) 
- kron-capraz-d-d · 17 commit · 22.12 22:43 · ACIK | 17 yeni patch | 18 files changed, 2617 insertions(+), 5 deletions(-) 
- kron-capraz-emrelic-2212 · 32 commit · 23.12 01:40 · ACIK | 32 yeni patch | 22 files changed, 3258 insertions(+), 5 deletions(-) 
- kron-capraz-havva-2212 · 17 commit · 22.12 22:50 · ACIK | 17 yeni patch | 18 files changed, 2877 insertions(+), 5 deletions(-) 
- kron-capraz-mac-2212 · 16 commit · 22.12 22:29 · ACIK | 16 yeni patch | 16 files changed, 2555 insertions(+), 5 deletions(-) 
- kron-capraz-umit-2212 · 21 commit · 23.12 01:45 · ACIK | 21 yeni patch | 17 files changed, 2588 insertions(+), 5 deletions(-) 
- lab-teyit2-1216-3 · 2 commit · 16.12 20:56 · ACIK | 1 yeni patch | 14 files changed, 55 insertions(+), 55 deletions(-) 
- mac-ekokuma-gece-1218 · 20 commit · 18.12 01:32 · ACIK | 6 yeni patch | 69 files changed, 1717 insertions(+), 331 deletions(-) 
- mac-hakem-1216 · 6 commit · 16.12 21:29 · ACIK | 5 yeni patch | 34 files changed, 294 insertions(+), 233 deletions(-) 
- mac-kart-cift-1216 · 4 commit · 16.12 22:45 · ACIK | 4 yeni patch | 2 files changed, 99 insertions(+), 1 deletion(-) 
- mac-teyit2-1216-a · 6 commit · 16.12 20:30 · ACIK | 6 yeni patch | 2 files changed, 27 insertions(+), 27 deletions(-) 
- mac-teyit2-1216-b · 5 commit · 16.12 20:24 · ACIK | 5 yeni patch | 7 files changed, 18 insertions(+), 18 deletions(-) 
- motor-kod-1218 · 6 commit · 18.12 11:47 · ACIK | 6 yeni patch | 8 files changed, 1405 insertions(+), 56 deletions(-) 
- odak-yer-havva-2312 · 29 commit · 23.12 01:33 · ACIK | 29 yeni patch | 38 files changed, 6497 insertions(+), 7 deletions(-) 
- olay-harita-emrelic-2212 · 26 commit · 23.12 01:35 · ACIK | 26 yeni patch | 36 files changed, 6270 insertions(+), 5 deletions(-) 
- olay-harita-havva-2212 · 27 commit · 23.12 01:28 · ACIK | 27 yeni patch | 36 files changed, 6491 insertions(+), 5 deletions(-) 
- olay-harita-inc-avusturya · 20 commit · 22.12 23:05 · ACIK | 20 yeni patch | 27 files changed, 4114 insertions(+), 5 deletions(-) 
- olay-harita-inc-fransa · 19 commit · 22.12 22:56 · ACIK | 19 yeni patch | 23 files changed, 3425 insertions(+), 5 deletions(-) 
- olay-harita-inc-hjk · 20 commit · 22.12 23:04 · ACIK | 20 yeni patch | 27 files changed, 4063 insertions(+), 5 deletions(-) 
- olay-harita-inc-ingiltere · 20 commit · 22.12 23:00 · ACIK | 20 yeni patch | 27 files changed, 4074 insertions(+), 5 deletions(-) 
- olay-harita-inc-rusya · 19 commit · 22.12 22:57 · ACIK | 19 yeni patch | 23 files changed, 3434 insertions(+), 5 deletions(-) 
- olay-harita-osm-1 · 24 commit · 22.12 23:33 · ACIK | 24 yeni patch | 32 files changed, 5975 insertions(+), 5 deletions(-) 
- olay-harita-osm-2 · 24 commit · 22.12 23:35 · ACIK | 24 yeni patch | 32 files changed, 6088 insertions(+), 5 deletions(-) 
- olay-harita-osm-3 · 24 commit · 22.12 23:40 · ACIK | 24 yeni patch | 32 files changed, 6072 insertions(+), 5 deletions(-) 
- olay-harita-uyum-2212 · 18 commit · 22.12 22:49 · ACIK | 18 yeni patch | 22 files changed, 3359 insertions(+), 5 deletions(-) 
- postit-1453-emrelic-2212 · 1 commit · 22.12 22:21 · ACIK | 1 yeni patch | 1 file changed, 35 insertions(+), 35 deletions(-) **plan-3**
- postit-267 · 1 commit · 18.12 03:37 · ACIK | 1 yeni patch | 2 files changed, 75 insertions(+), 3 deletions(-) 
- postit-267b · 1 commit · 18.12 04:06 · ACIK | 1 yeni patch | 2 files changed, 76 insertions(+), 3 deletions(-) 
- postit-291-295-2212 · 1 commit · 22.12 22:16 · ACIK | 1 yeni patch | 7 files changed, 29 insertions(+), 25 deletions(-) 
- postit-322 · 2 commit · 21.12 15:37 · ACIK | 2 yeni patch | 2 files changed, 30 insertions(+), 1 deletion(-) 
- postit-323 · 2 commit · 21.12 16:11 · ACIK | 2 yeni patch | 4 files changed, 7 insertions(+), 4 deletions(-) 
- postit-grup-balkan-2212 · 1 commit · 22.12 22:16 · ACIK | 1 yeni patch | 2 files changed, 15 insertions(+), 1 deletion(-) **plan-3**
- savas-pilot-havva-2312 · 20 commit · 23.12 02:05 · ACIK | 20 yeni patch | 24 files changed, 3032 insertions(+), 5 deletions(-) 
- sinir-denetim-1223 · 5 commit · 23.12 02:03 · ACIK | 5 yeni patch | 13 files changed, 30053 insertions(+) 

## YEDEK
- yedek-emrelic-2112/ana-agac · 1 commit · 21.12 14:55 · YEDEK (ikizi yok) | 1 yeni patch | 2561 files changed, 255691 insertions(+), 1508693 deletions(-) 
- yedek-emrelic-2112/worktree-emrelic-kron-bosluk2-1220 · 1 commit · 20.12 01:20 · YEDEK (ikizi yok) | 1 yeni patch | 6 files changed, 514 insertions(+), 21 deletions(-) 
- yedek-emrelic-2112/worktree-hat-devam-1218 · 1 commit · 19.12 15:22 · YEDEK (ikizi yok) | 1 yeni patch | 2 files changed, 55 insertions(+), 4 deletions(-) 
- yedek-emrelic-2212/emrelic-duzelt-1216-2-r · 3 commit · 16.12 16:37 · YEDEK (ikizi origin'de: emrelic-duzelt-1216-2-r) | 2 yeni patch | 102 files changed, 270 insertions(+), 128 deletions(-) 
- yedek-emrelic-2212/emrelic-duzelt-1216-2-r3 · 1 commit · 16.12 18:51 · YEDEK (ikizi origin'de: emrelic-duzelt-1216-2-r3) | 1 yeni patch | 78 files changed, 105 insertions(+), 103 deletions(-) 
- yedek-emrelic-2212/emrelic-duzelt-1216-2-r4 · 1 commit · 16.12 20:37 · YEDEK (ikizi origin'de: emrelic-duzelt-1216-2-r4) | 1 yeni patch | 78 files changed, 106 insertions(+), 104 deletions(-) 
- yedek-emrelic-2212/emrelic-p4-1217-1 · 2 commit · 17.12 12:43 · YEDEK (ikizi origin'de: emrelic-p4-1217-1) | 2 yeni patch | 25 files changed, 113 insertions(+), 50 deletions(-) 
- yedek-emrelic-2212/emrelic-teyit-1216-4 · 2 commit · 16.12 12:16 · YEDEK (ikizi origin'de: emrelic-teyit-1216-4) | 1 yeni patch | 31 files changed, 176 insertions(+), 36 deletions(-) 
- yedek-emrelic-2212/emrelic-teyit-1216-4-r · 8 commit · 16.12 16:03 · YEDEK (ikizi origin'de: emrelic-teyit-1216-4-r) | 1 yeni patch | 79 files changed, 625 insertions(+), 162 deletions(-) 
- yedek-emrelic-2212/emrelic-teyit-1216-4-r2 · 2 commit · 16.12 16:37 · YEDEK (ikizi origin'de: emrelic-teyit-1216-4-r2) | 1 yeni patch | 31 files changed, 176 insertions(+), 36 deletions(-) 
- yedek-emrelic-2212/emrelic-toprak-1217 · 9 commit · 17.12 16:06 · YEDEK (ikizi origin'de: emrelic-toprak-1217) | 1 yeni patch | 11 files changed, 24195 insertions(+) 
- yedek-emrelic-2212/kaynak-okuma-istek · 7 commit · 16.12 17:47 · YEDEK (ikizi origin'de: kaynak-okuma-istek) | 7 yeni patch | 3 files changed, 179 insertions(+) 
- yedek-emrelic-2212/postit-322 · 2 commit · 21.12 15:37 · YEDEK (ikizi origin'de: postit-322) | 2 yeni patch | 2 files changed, 30 insertions(+), 1 deletion(-) 
- yedek-emrelic-2212/postit-323 · 2 commit · 21.12 16:11 · YEDEK (ikizi origin'de: postit-323) | 2 yeni patch | 4 files changed, 7 insertions(+), 4 deletions(-) 
- yedek-emrelic-2212/worktree-emrelic-kron-bosluk2-1220 · 1 commit · 20.12 01:20 · YEDEK (ikizi yok) | 1 yeni patch | 6 files changed, 514 insertions(+), 21 deletions(-) 
- yedek-emrelic-2212/worktree-hat-devam-1218 · 1 commit · 19.12 15:22 · YEDEK (ikizi yok) | 1 yeni patch | 2 files changed, 55 insertions(+), 4 deletions(-) 
- yedek-havva-1216/atlas-main-kosu38 · 1 commit · 16.12 02:58 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 415 insertions(+) 
- yedek-havva-1219/borc-dagitici-1217 · 1 commit · 17.12 23:45 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 1 insertion(+) 
- yedek-havva-2112/havva-alparslan-1219 · 2 commit · 20.12 00:49 · YEDEK (ikizi yok) | 2 yeni patch | 48 files changed, 140 insertions(+), 139 deletions(-) 
- yedek-havva-2212/borc-dagitici-1217 · 1 commit · 17.12 23:45 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 1 insertion(+) 
- yedek-havva-2212/havva-alparslan-1219 · 2 commit · 20.12 00:49 · YEDEK (ikizi yok) | 2 yeni patch | 48 files changed, 140 insertions(+), 139 deletions(-) 
- yedek-havva-2212/havva-istek-1216 · 9 commit · 16.12 20:38 · YEDEK (ikizi yok) | 9 yeni patch | 3 files changed, 434 insertions(+) 
- yedek-havva-2212/havva-teyit-1216-2 · 1 commit · 16.12 17:08 · YEDEK (ikizi origin'de: havva-teyit-1216-2) | 1 yeni patch | 16 files changed, 24 insertions(+), 22 deletions(-) 
- yedek-havva-2212/havva-teyit2-1216-8 · 2 commit · 16.12 19:41 · YEDEK (ikizi yok) | 2 yeni patch | 14 files changed, 313 insertions(+), 33 deletions(-) 
- yedek-havva-2212/worktree-borc-dagitici-1217 · 1 commit · 17.12 23:45 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 1 insertion(+) 
- yedek-kasa-2112/atlas-push-0w4sryfd · 15 commit · 20.12 00:25 · YEDEK (ikizi yok) | 10 yeni patch | 564 files changed, 16978 insertions(+), 406 deletions(-) 
- yedek-kasa-2112/atlas-push-kbetpoo4 · 15 commit · 20.12 00:38 · YEDEK (ikizi yok) | 11 yeni patch | 20 files changed, 8437 insertions(+), 25 deletions(-) 
- yedek-kasa-2112/kasa-demet-1219 · 15 commit · 20.12 00:38 · YEDEK (ikizi yok) | 11 yeni patch | 20 files changed, 8437 insertions(+), 25 deletions(-) 
- yedek-kasa-2212/kasa-hypatia-2112 · 3 commit · 21.12 13:57 · YEDEK (ikizi yok) | 3 yeni patch | 8 files changed, 30 insertions(+), 27 deletions(-) 
- yedek-kasa-2212/kasa-p11b-1217 · 8 commit · 17.12 13:43 · YEDEK (ikizi yok) | 1 yeni patch | 84 files changed, 6322 insertions(+), 248 deletions(-) 
- yedek-kasa-2212/kasa-umit-2212 · 2 commit · 22.12 01:06 · YEDEK (ikizi yok) | 1 yeni patch | 44 files changed, 461 insertions(+), 40 deletions(-) 
- yedek-kasa-2212/kuyruk-sonuc · 1 commit · 22.12 04:42 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 98 insertions(+) 
- yedek-lab-2212/analiz-veritabani · 1 commit · 23.12 01:08 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 112 insertions(+) 
- yedek-mac-1219/borc-erit · 4 commit · 19.12 22:20 · YEDEK (ikizi yok) | 4 yeni patch | 4 files changed, 1641 insertions(+), 24 deletions(-) 
- yedek-mac-2112/claude/charming-matsumoto-9a1687 · 5 commit · 21.12 20:47 · YEDEK (ikizi yok) | 5 yeni patch | 8 files changed, 608 insertions(+), 1 deletion(-) 
- yedek-mac-2112/claude/focused-sammet-b8d284 · 2 commit · 21.12 20:38 · YEDEK (ikizi yok) | 2 yeni patch | 7 files changed, 212 insertions(+), 30 deletions(-) 
- yedek-mac-2112/claude/funny-kirch-e1352d · 3 commit · 20.12 08:17 · YEDEK (ikizi yok) | 3 yeni patch | 2 files changed, 556 insertions(+) 
- yedek-mac-2112/claude/hopeful-payne-3520cc · 3 commit · 20.12 08:17 · YEDEK (ikizi yok) | 3 yeni patch | 2 files changed, 556 insertions(+) 
- yedek-mac-2112/claude/pensive-rhodes-bf4024 · 1 commit · 20.12 04:05 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 33 insertions(+) 
- yedek-mac-2112/claude/postit-gamerika-1221-c85b34 · 5 commit · 21.12 19:46 · YEDEK (ikizi yok) | 5 yeni patch | 3 files changed, 559 insertions(+) 
- yedek-mac-2112/claude/vigorous-leakey-6f492b · 1 commit · 20.12 04:05 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 33 insertions(+) 
- yedek-mac-2112/kunye-zinciri-1216 · 1 commit · 16.12 23:12 · YEDEK (ikizi yok) | 1 yeni patch | 37 files changed, 1524 insertions(+), 66 deletions(-) 
- yedek-mac-2112/kural-forum-teyit-1219 · 5 commit · 21.12 23:34 · YEDEK (ikizi origin'de: kural-forum-teyit-1219) | 5 yeni patch | 3 files changed, 566 insertions(+) 
- yedek-mac-2212/claude/bold-joliot-ee6317 · 1 commit · 22.12 01:57 · YEDEK (ikizi yok) | 1 yeni patch | 1 file changed, 1 insertion(+) 
- yedek-mac-2212/claude/devlet-kart-mac2-1215-6d3d70 · 14 commit · 22.12 00:52 · YEDEK (ikizi origin'de: claude/devlet-kart-mac2-1215-6d3d70) | 8 yeni patch | 20 files changed, 10241 insertions(+) 
- yedek-mac-2212/claude/musing-hertz-4d5b41 · 9 commit · 22.12 08:17 · YEDEK (ikizi yok) | 4 yeni patch | 14 files changed, 840 insertions(+), 59 deletions(-) 
- yedek-mac-2212/claude/vigorous-jemison-780c67 · 2 commit · 22.12 08:18 · YEDEK (ikizi yok) | 2 yeni patch | 2 files changed, 2 insertions(+), 1 deletion(-) 
- yedek-mac-2212/kural-forum-teyit-1219 · 15 commit · 22.12 22:36 · YEDEK (ikizi origin'de: kural-forum-teyit-1219) | 15 yeni patch | 15 files changed, 2270 insertions(+), 5 deletions(-) **plan-1**
- yedek-mac-2212/worktree-devir-bildirim-kurali-1211 · 8 commit · 18.12 10:17 · YEDEK (ikizi origin'de: worktree-devir-bildirim-kurali-1211) | 8 yeni patch | 5 files changed, 186 insertions(+), 7 deletions(-) 
- yedek-mac-2212/worktree-devlet-kart-mac1-1215 · 5 commit · 22.12 00:52 · YEDEK (ikizi yok) | 5 yeni patch | 8 files changed, 568 insertions(+) 
- yedek-mac-2212/yedek-216-oncesi · 2 commit · 17.12 10:08 · YEDEK (ikizi yok) | 2 yeni patch | 10 files changed, 1060 insertions(+), 17 deletions(-) 

