# HAVVA raporu — 09.12.2026 20:30 (makine saati) — HAVVA 9 ARALIK (makine koordinatörü, /devir makine HAVVA)

## ① Ne ölçtüm (dal + commit; hepsi origin'de, main'de DEĞİL, index.html'e bağlı DEĞİL, kronoloji kimliği atanmadı, denetle koşmadı)
| Dal | Commit | İçerik |
|---|---|---|
| roma-R3R4-teyit-1209 | 013f5647d | Bizans R3/R4 teyit: yalnız ic_not; tarih değişmedi; borç B-HAVVA-1209-1 BORC-DEFTERI'nde |
| fransa-envanter-1209 | e90571654 | denetim/FRANSA-ENVANTER-1209.md (60 künye) |
| iran-envanter-1209 | 74e345d64 | denetim/IRAN-ENVANTER-1209.md (75 künye) |
| fransa-A-1209 | 3ff9afc1c | 481-1285: 55 kronoloji (41 günlü), 38 kişi, 9 ek okuma, öneri |
| fransa-B-1209 | f1ead3207 | 1285-1815: 54 kronoloji (hepsi günlü), 31 kişi, 17 savaş, 8 ek okuma, öneri |
| fransa-F-1209 | 61931e151 | ⊃ C (cf5b1062f/f0067d484: 1815-bugün 126 kronoloji, 38 kişi, 9 ek okuma, 6 kaynaklı halka) ⊃ D (3357ef670: XVIII. Louis + X. Charles, sömürge öneri) ⊃ E (4d68a963b: 14 ek okuma) + F (Dreyfus aklanması 1906-07-12; Verdun kartı bağı) |
| iran-D-1209 | de90981ae | ⊃ iran-C (52c26b32e: 1709-1989 77 kronoloji (52 günlü), 25 kişi, 12 savaş, 9 ek okuma, öneri) + D: 22 ek okuma |
| iran-E-1209 | 3a0b41121 | antik + IX-XVI. yy 18 ek okuma + öneri (Iranica teyidi, livius borcu) |
Toplam yeni: 313 kronoloji maddesi · 134 kişi kartı · 29 savaş · 89 ek okuma · 6 kaynaklı halka. Alt ajan: 13 Sonnet koşusu (aynı anda ≤2).
KASA indirme önerisi: fransa-F-1209 (C,D,E dahil), fransa-A-1209, fransa-B-1209, iran-D-1209 (C dahil), iran-E-1209. Bağlamada:
EKOKUMA_IRANC → EKOKUMA_IRAN_C; iran-E antik kartlarından Kyros silindiri, Behistun, Carrhae akademik teyitsiz (yalnız livius.org) → teyit ya da çıkar.

## ② Ne bulamadım / okunmadı (bulunamadı ≠ okunmadı)
- Bizans: Runciman 1929 (archive.org 401), Nicol "Abdication", ODB, PLP, PBW, Treadgold, Skylitzes.
- Fransa: Einhard + Royal Frankish Annals (archive.org 401), Lavisse VI/1 (indirme hatası), CMH ortaçağ VII-VIII (ödünç), Légifrance/Britannica 403,
  vie-publique, conseil-constitutionnel, Larousse 18 Haziran/Sacré-Cœur; Hai Phong (1 May 1955) ve Hanoi (9/10 Eki 1954) çekilme günleri; Vichy hattı; Mayotte 1841.
- İran: Iranica (HAVVA'dan 403; Mac'ten açılıyor), Cambridge History of Iran 7, Briant 2002; Karnal, Mugan, Gülnâbâd günleri; Tütün imtiyazı günleri.

## ③ Çelişkiler (hakem yok; öneri dosyalarında beyanlı — Emre sabahı)
Fransa: Puvatya 732 (atlas 03-03 ↔ TDV+CMH Ekim) · Odo 887/888 · Dimyat 1249-05-16/06-05 · VIII. Louis 1226 Kas/Eki · Clovis 496/508 (Sot 1996: 496) ·
Cezayir 3/5 Tem 1962 · Cenevre 20/21 Tem 1954 (Britannica 21) · Büyük Lübnan 1920/1921 · Louis-Philippe 7/9 Ağu 1830 (Britannica 9) · Bicocca 27/29 Nis 1522 · VIII. Charles 7/8 Nis 1498.
İran: Gülistan atlas 24 Eki ↔ TDV 24 Kas 1813 ↔ LoC 1812 · Kerim Han 1/2 Mar 1779 · Ağa Muhammed cülûsu 1786/1789 · 1919 antlaşması 9 Ağu/9 Nis · 1906 anayasa imzası (5 Ağu ↔ 30 Ara) ·
Kaçar sonu 1924/1925 (31 Eki teyitsiz) · Nâsırüddin 16 Nis/1 May 1896 · Muzafferüddin 8/9 Oca 1907 · 1953 darbesi 19/20 Ağu · 1911 Meclis 20/24 Ara · Beyaz Devrim yılı ·
İsfahan geri alınışı 1729/1730 · Olcaytu Şiîliği atlas 1309-01-01 ↔ TDV 709 H. Türkmençay 10 Şub (Jülyen) = 22 Şub (Gregoryen): çelişki değil, iki günle beyan.

## Worktree temizliği (DURDURULDU — MACAIR 9.5: bu gece silme yok)
- Bu akşamın ajan worktree'leri (temiz, dalları itilmiş) iş biter bitmez kaldırıldı: 11.
- Eski (8 Ara Roma dalgaları) ajan worktree'leri için toplu betik başladı, MACAIR uyarısıyla 20:28'de DURDURULDU. Durmadan önce ~8 temiz + commit'i origin'de olan
  ajan worktree'si kaldırıldı (33 → 25; içerik kaybı yok: hepsinin HEAD'i origin dallarında). agent-a4ae105c33135ff46'nın klasörü silindi, git kaydı kaldı (prune bekliyor).
- KALAN: 25 agent-* worktree (agent-aa69568a80f7a8117 kilitli: bu oturum) + toplam 157 worktree. Onay istenen: kalan agent-* (temiz + origin'de olanlar) ve
  `git worktree prune`. Silme yalnız Emre onayıyla.

## ④ Ne istiyorum (Emre'den)
1. Yukarıdaki çelişkilerde hakem kararları (öneri dosyalarında kaynaklarıyla).
2. Künye kararları: III/IV/V. Cumhuriyet bölünsün mü (öneri: hayır) · Pehlevî/İİC bölünsün mü (geçici: hayır) · antik İran konvansiyonu Briant/Iranica (geçici karar) kalıcı mı.
3. Worktree temizliği onayı (yukarıda).
4. Post-it: #206 (+#207) HAVVA'daki kapalı oturumda — `/postit 206`; #132 başka makinede; #205 yöntem (a/b).
5. Kütüphane/ödünç erişimi (Runciman, Einhard, CMH ortaçağ, Briant).

## Yük
19:00-20:30 arası aynı anda ≤2 Sonnet; 20:30'da HAVVA'da çalışan ajan yok, arka plan süreci yok.
