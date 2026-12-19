# BORÇ ERİTME — 19 Aralık 2026 (oturum borc-erit-1219, Sonnet)

Ölçüm tabanı: `origin/main` @ f5145ca4f (ağaç güncel, 0 geri). Kaynak: `BORC-DEFTERI.md` (1760 satır).
Satır başına tek satır gerekçe/sahip/koşul: `BORC-ERIT-1219.tsv` (sütunlar: satır, bölüm, no, sınıf, sahip, koşul, öneri, hash_say/hash_main/hash_bilinen = satırda anılan commit ve bunların origin/main atası olup olmadığı).

**Yöntem ve sınır:** sınıflama BETİKLE (bölüm + anahtar sözcük + commit-atalık ölçümü), tek tek elle okuma değil.
Kural tabanlı sınıf = "ön sınıf"; yalnız C ve E elle doğrulandı. A/B/D'nin satır satır okunması **ölçülmedi**.

## 1. Sayılar (ölçüldü: 1453 tablo satırı)

| Sınıf | Satır | Anlam |
|---|---:|---|
| ÖDENDİ-ZATEN | 65 | F bölümü + "17.12 HAVVA taşıdı" (zaten Ödendi'de) |
| A Emre kararı/izni | 170 | |
| B araç/erişim engeli | 1018 | 778'i tek aile (`B-HAVVA-1216-K6-*`, kart başı "ikinci tur Chrome/TDV") + 240 öteki |
| C bugün ödenebilir | 22 | sahibi KAPANDI/ÖDENDİ/ONAYLANDI yazmış, hâlâ açık bölümde |
| D araştırma | 177 | |
| E bayat/kanıtlı kapanır | 1 | C36 (`603fc29fe` origin/main atası) |
| **Açık (A+B+C+D+E)** | **1388** | |

Bölüm bazında (bölüm, sınıf): A bölümü 57 A · B bölümü 67 B/20 D/11 A · C bölümü 54 D/28 A/19 B · D bölümü 4 A/4 B/6 D · G 8 B · H 14 A · sonradan eklenen bölümler (MACAIR 9.5 devri ve sonrası) 918 B/85 D/52 A.

## 2. Uzak dallardaki yeni (main'de olmayan) borç satırları — 19.12

| Dal | Durum |
|---|---|
| `origin/emrelic-kron-bosluk-1219` | +1: B-EMRELIC-1219-bosluk1 (20 devlet, kaynak yok/denenmedi) |
| `origin/forum-konu-1219` | +6: C-FORUM-1219-1..6 (reddit/historum/ekşi/quora okunamadı; denenmeyen siteler; Iranica 403; çelişki adayları; yazılmamış madde adayları; kaba kart taraması) |
| `origin/havva-kosu1219-veri-1218` | 3 satır GÜNCELLENMİŞ (B-OZKAYNAK-1219, B-HAKEM-1219, D-HAVVA-MODENA-1219; yeni satır yok) |
| `umit-kron-bosluk-1219` | origin'de YOK (yalnız UMIT yerelinde): **ölçülmedi**; UMIT dalı itince sayılır |
| `claude/toprak-sinama-1219-30c45e`, `kural-forum-teyit-1219` | defterde fark yok |

Bu 7 satır TSV'ye girmedi (kendi dallarında; başka dalın dosyasına dokunulmaz). Sınıf önerisi: forum-1..3 → B (erişim), forum-4 → D (hakem), forum-5 → D (**teyitsiz aday, atlasa girmez**), forum-6 → D (ölçüm), emrelic-bosluk1 → B/D.

## 3. A — Emre'ye kısa liste (≤15; öneri parantezde)

1. **Poppler kurulumu** (PDF → metin aracı) — evet, `brew install poppler` (küçük, B planının ön koşulu).
2. **TDV/Iranica 403:** gerçek tarayıcıyla (Claude in Chrome, Emre oturumu) açma izni — evet, tek oturumda toplu okuma (B planı 1. adım).
3. **Koşu 1219 tarihi** — veri dalları hazır olunca MAC'te gece koşusu (KOSU-YAYIN.md); tarihi Emre seçsin.
4. **Dal itme onayı (oturum başına, kendi ekranında):** bekleyen dallar `emrelic-kron-bosluk-1219`, `forum-konu-1219`, `havva-kosu1219-veri-1218`, `umit-kron-bosluk-1219` — evet, sırayla KASA kapısına.
5. **`umit19_*.tsv` (4 dosya) ve `lab-teyit2-1216-*` silme** — (C-UMIT-1204-5: işlenip işlenmediği ölçülmedi) önce işlendi mi ölç, sonra sil; silme Emre'nin.
6. **Kart kapsamı:** UMIT 683 kalan kart (çift oranı %16, ~13-14 bin token/kart) — bu hafta başlamasın; tavan açıksa Chrome/TDV makinesinde yalnız gün/sınır etkili 27 kart.
7. **A10/C28/D-DEVIR-1204-3/C-UMIT-1204-7: eski worktree/dal temizliği** (silme onayı) — CLAUDE.md "işi biten worktree sorulmadan silinir" kuralı yeterli; yedekli olanlar silinsin, dallar kalsın.
8. **A-HAVVA-1204c: GitHub token düz metin yapıştırılmış** — token'ı yenile/iptal et (güvenlik; Emre'nin işi).
9. **A21/A28/A29/A-MAC-1204b: giriş altyapısı** (SMTP, Google "Publish app", Meta Live, hukukçu bakışı) — Emre sırası; kod tarafı bekliyor.
10. **A6/A6b/H13: çeviri insan okuması** (bg anadilli, bn/sw/ur/fa/hi/ar) — okuyucu bulunursa; yoksa kapsam dışı beyan.
11. **Yayın kararları:** A-ARDIL-1217, A-EKKART-1217, A-KRONSIRA-1204, A-ROMA-1217-1 — her biri tek evet/hayır (dal adları defterde).
12. **Boya/künye/motor tuzu kararları:** A-HAVVA-1204f (#173 iki boya), C-UMIT-1204-6, C56/C61/C62 BOYA-İSTEKLERİ — koşu penceresinde tek seferde.
13. **A-HAVVA-1127a/b/c, A-MAC-1208a: koşu anayasası + aşamalı plan + dolgu sınır çizgisi** — anayasaya evet, planı A→B sırasıyla.
14. **A4 Batum (iki TDV), A-KASA-1209a Hanse m-025820, B-KASA-1209a Hansetag 1669** — hakem turu sonucuna göre; Emre kararı yalnız TDV-TDV çelişkisinde.
15. **H1-H16 sonraya bırakılan projeler** (14 satır) — "bu çeyrek" / "sonra" diye tek cümlelik sıralama.

(Tam A listesi 170 satır: TSV'de `sinif=A`; yinelenen/bayat olanlar bir sonraki turda ayıklanmalı — ölçülmedi.)

## 4. B — "erişim gelince ne yapılacak" sıralı plan

Ön koşul 1: **poppler** (Mac: `brew install poppler`; Emre onayı). Ön koşul 2: **gerçek tarayıcı oturumu** (Chrome; TDV/Iranica Cloudflare 403 yalnız oradan geçer).
1. TDV'li makinede (MAC, Chrome açık) tek oturum: `B-HAVVA-1216-K6-*` ailesi (778 satır) — kart başı ikinci tur; **önce** gün/sınır etkili ~27 kart, sonra kalan. Bu aile B'nin %76'sı: tek planla bağlandı.
2. TDV 403'e bağlı tekil satırlar: B7, B12, B-K5-OKUNMADI/BULUNAMADI, B-EKOKUMA-VENEDIK-*, D-EKOKUMA-*, C-FORUM-1219-3 (Iranica) → aynı oturumun 2. adımı.
3. archive.org/ödünç/JSTOR/Cambridge (B3, B9, B10, C53-C58, G bölümü): Breasted/UEE zaten tamam; geri kalan EKUAL/kütüphane erişimi (Emre) — erişim yoksa "okunmadı" kalır, atlasa girmez.
4. QDL (B1, C49): Cloudflare; Chrome denemesi.
5. Yeniden okuma biter bitmez: satır sahibi `ic_not`/`kaynak:`a yazar, satırı Ödendi'ye taşır, `denetle` 0.

## 5. D — öncelik (araştırmaya başlanmadı; yalnız plan)

| Sıra | İş | Ağırlık | Tahmini token | Makine |
|---|---|---|---|---|
| 1 | Hakem açıkları: B-HAKEM-1219 (kalan teyitsiz 13), B-K5-CELISKI (13), B-KAYNAK-1202-2c (42 çelişki), D-GUN-* (20+4), B-194-GUN | düşük/orta (kaynak okuma) | ~300-500 bin | MAC + Chrome |
| 2 | B-KAYNAK-1219b..j (künye/kronoloji "bulunamadı" kalanları, ~150 madde) | orta | ~400 bin | MAC |
| 3 | D-H-* / D-MAC-* harita-hat borçları (CShapes, 1886-1990) | ağır (geometri + kaynak) | ~1 M | MAC/HAVVA (mesai dışı) |
| 4 | C12/H6: 379 antik + 22 Osmanlı tarihçesiz yerleşim | çok ağır | ~2 M | bulut (claude/*) uygun |
| 5 | C-FORUM-1219-5 aday maddeler | aday; teyit çıkmazsa atlasa girmez | ~200 bin | MAC |
| 6 | D-DEVLETSIZ-* (15 madde) | düşük | ~50 bin | herhangi |

Tahminler "tahmin"dir; ölçülmedi.

## 6. C ve E — Faz 2'de ödenenler

23 satır `BORC-DEFTERI.md` "19.12.2026 — borc-erit-1219 taşıdı" altına taşındı (22 C + 1 E; açık 1388 → 1365):
- C (22): A8, A-KRONSIRA-1129, B-POSTIT-195, C46, D4, A-KASA-1204-8, C-KASA-1204-9, D-ROMA-1210-3, D-R5B-1210-1, D-R5C-1210-1, D-TEK-1210-1, A-BOLGE-1211-1, A-KASA-1211-1, D-UMIT-1211-1, D-EKOKUMA-1212-14, D-IRAN-1213-1, D-MISIR-1214-2, D-MISIR-1214-3, D-MAC-1214-6k, A-HIMAYE-1217-1, A-HIMAYE-1217-2, C-HIMAYE-1217-4. Kanıt: sahibinin kendi KAPANDI/ÖDENDİ/ONAYLANDI durumu (satırda commit/dal anılanlar `git merge-base --is-ancestor` ile origin/main atası çıktı); bu oturum içeriği yeniden doğrulamadı — yalnız defter muhasebesi.
- E (1): C36 — `603fc29fe` origin/main atası (git ile ölçüldü), "KASA kapısında bekliyor" bayat.
- Elle çıkarılanlar (ödenmedi): D-HAVVA-1127 (koşu kapandı, akıbet kararı A'da), C-HAVVA-1205f, D-POSTIT187-1, C65, C-KASA-1123 (hash main'de ama asıl borç sürüyor / ölçülmedi).
Eski E adayı sayısı: araç kuralı "hash main'de" tek başına yetmedi; 5 yanlış pozitif elendi.
