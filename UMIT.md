# UMIT raporu — 09.12.2026 16:10 — UMIT 9 ARALIK (makine koordinatörü)
## Yapılan (dal + commit)
- ALMANYA ① ENVANTER bitti: origin/almanya-envanter-1209 @f1517ad6b, dosya denetim/ALMANYA-ENVANTER-1209.md (198 satır; ölçüm HEAD 55d3e97ce = origin/main, node ile tek tek yükleme).
- Bulgular (ölçüldü): kapsamda 83 devlet kaydı; `almanya` künyesi 962-1945 tek parça (Emre 14 Ekim kararı: bölünmedi). Ayrı künyesi olmayan: Kuzey Alman Konf., Kaiserreich, Weimar, Nazi dönemi, SBZ, Avusturya-Macaristan; Hessen, Oldenburg, Thüringen devletleri, prens-piskoposluklar da yok.
- Künye gömülü kronoloji 563 madde: 525 kaynaklı, 22 "bulunamadı"; kaynaksız büyükler: prusya 0/6, macaristan-habsburg 0/7, habsburg 2/14.
- Kronoloji: kapsam için 983 tekil madde; KRONOLOJI_ALMANYA 136 madde yalnız 1338-1923. Boş onyıllar: 900,940,980,1010,1040,1060,1100,1110,1200,1390,1570,1580,1720; 1950-99 yalnız 48 madde. Hiç eşleşmeyen olaylar: Frankfurt Parlamentosu, Birahane Darbesi, Yetkilendirme Yasası, Nürnberg Yasaları, Wannsee, 20 Temmuz, Berlin Blokajı, Duvar 1961/1989, Élysée.
- Boya: boyasız/hayalet kimlik yok (81/81). Kronolojide devletler.js'te id'si olmayan etiketler: avusturya 26, hansa 4, dini-elektorlukler 1. 27 kapsam devletinin hiç `s:` kaydı yok (Alman Konf., Hanse, imparatorluk şehirleri…).
- Kişi: KISILER'de 8 Alman/Habsburg kişi (hepsi Habsburg/Bohemya); Bismarck, Hitler, Adenauer kartı yok.
- Ek okuma: 1094 kart, Alman konulu 55 (Almanya merkezli ≈3-5). origin/ekokuma-avusturya-1125 (28 kart) main'e girmemiş; Roma ek okuma dosyaları yalnız dallarda.
- Savaşlar: 169 kayıt, `taraf:` almanya/prusya taşıyan 0. Çeviri: KRONOLOJI_ALMANYA/HABSBURG/COK_HABSBURG 0/262 (başlatılmayacak).
- Boşluk listesi 25 madde: kronoloji A1-A13, harita H1-H6, kişi K1-K2, savaş S1, ek okuma E1-E2, çeviri C1.
## Yarım (neden, nerede)
- Post-it jetonu 401 (ölçülmedi, önceki rapor). worktree silme (umit-devir-1204, atlas-push-* x2) onay bekliyor.
## Yapılacak (mesai: ≤2 hafif Sonnet ajan; 19:00 sonrası serbest)
- ② Kronoloji A1-A13 küçük partiler (gün hassasiyetli, akademik kaynak; önce eşleşmeyen büyük olaylar).
- ④ Kişi kartı K1-K2, ⑤ ek okuma E1-E2 (ekokuma-avusturya-1125 dalıyla çakışma önce ölçülecek).
- ③ harita (H1-H6) yalnız rapor/liste: renkler.py/girdi motor tuzu, yerlesimler*.js bekletiliyor.
## Emre'den beklenen
- H1: `almanya` künyesi bölünsün mü (1806 / 1871 / 1919 / 1933 / 1945 sınırları)? 14 Ekim kararı bölmeme idi.
- H2/H4 motor tuzu dosyaları HAVVA koşusuyla koordine.
- GitHub jetonu · worktree silme onayı.
## Ölçülemeyen
- denetle.py Alman kapsamında koşturulmadı (Değişmez 1/2/3/8 bilinmiyor; UMIT'te denetle yok, KASA). "Var görünüyor" olayların kapsamı okunmadı; kaynak slug'ları doğrulanmadı. Haftalık pay (MACAIR).
