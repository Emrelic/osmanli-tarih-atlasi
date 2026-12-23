# DEVAM — EMRELİC (23 Aralık 2026, bağlam ~%80)

Oturum: EMRELİC (Claude Sonnet 5.5). Yeni oturum bu notla devralır. Emirler MACAIR 22 ARALIK'tandır (Emre emri sayılır).

## Biten (dallarda, veriye yazma YOK)
- Dilim E 301/301 · HAVVA-D 24 · Osmanlı gün 41 (`sonuc-EMRELIC-OSMANLI-GUN.tsv`) · Dilim B 304/304 (`sonuc-EMRELIC-B.tsv`) — dal `kron-capraz-emrelic-2212`.
- Olay-harita uyum grup 1-3, 5, 7, 9, 10, 14 + A-adayları + araç MÖ desteği + 3 borç satırı (cin1-3) + Çin B-gün 6 (`cin-b-gun-EMRELIC.tsv`) — dal `olay-harita-emrelic-2212`.

## Süren
1. **Dilim B2** (`sonuc-EMRELIC-B2.tsv`, dal `kron-capraz-emrelic-2212`, son commit `8f723a9c6`): aranmamış 223 maddenin parti dosyaları `parti_c1..c18.tsv` (scratchpad `C:\Users\emrem\AppData\Local\Temp\claude\s\241409702585\scratchpad\`). c1, c2, c4 birleştirildi; **c3 çalışıyor** (`res_c3.tsv` gelince `py -X utf8 -I b2_birlestir.py`, sonra commit+push). Kalan c5..c18. Yöntem: Sonnet ajan (en çok 2), talimat `talimat_b2.md`, çıktı `res_cN.tsv`. Verim ≈%25, kaynak çoğu zaman Vikipedi'ye kalıyor; devam kararı MACAIR'in.
2. **Ek okuma savaş pilotu**: ajan `a713562c4cd123346` çalışıyor; worktree `.claude/worktrees/ek-pilot-1223`, dal `ek-pilot-emrelic-1223` (origin/ek-okuma-yeni-1223 üstünde). Bitince ajanın 5 satırlık raporunu MACAIR'e ilet (kart sayısı, kaynak tipi, kaynakta olmayan alan, denetle çıkışı, token). Pilottan sonra DUR; tam üretimi MACAIR açar. ③④ üretimi (ilginç olaylar, rivayet/halk anlatıları) pilottan sonra, MACAIR emriyle.

3. **ÖNCELİKLİ (MACAIR 22, Emre emri 23.12): SINIR DENETİMİ 2000 → 1850 GERİYE** — B2'nin ve savaş pilotunun önüne geçer; HENÜZ BAŞLANMADI (bağlam doldu). İş: (1) 2000-01-01'de var olan devletlerin listesi (devletler.js f/t + harita dönemleri); (2) her devletin sınırı: `arac/harita_kesit_hat.py --ince --gbgeo`, geoBoundaries/Natural Earth karşılaştırması, ölçüt: bölge sahibi doğru mu, delik/örtüşme/küçük parça, kıyı-nehir-sırt hattı; (3) yanlışı not et, kaynaklı ve basitse kendi dalında düzelt (yerlesimler*.js, s:/m: dönemleri; `denetle` 0; motor dosyalarına dokunma), değilse BORC-DEFTERI; (4) 2000 bitince haritanın önceki kırılma gününe geri sar (d:/v: günleri ve dönem sınırları, modelsiz script), 1850'ye kadar; (5) RENK-SINIR UYUMU: renk bölgesi D/E/F tipi sınır hattına oturuyor mu (A<B<C<D/E), `arac/renk_olc.py`, `renkler.py` BOYALAR'da boyası eksik devlet = bulgu. Çıktı: `denetim/SINIR-DENETIM-1223/` (yıl başına tsv + özet), her 20 devlette commit+push kendi dalına; her yıl dilimi sonunda MACAIR'e ≤3 satır, sabah ≤8 satır. Ölçüm ESKİ üretimde: bulgular "eski harita" etiketli. Tek oturum/tek makine bu işi yürütür.

## Bekleyen / borç
- Osmanlı gün: 27 teyit-edilemedi, Tilimsân 1553/1554 çelişkisi (uygulama MACAIR'de, `teyit_uygula.py`).
- BORC-DEFTERI: C-EMRELIC-1223-cin1 (araç MÖ — **çözüldü**, satır güncellenmeli), cin2 (tür/devlet perspektifi), cin3 (Mançurya işgali).
- Chrome sekmelerim kapalı. Açık worktree'ler: olay-harita-2212, kron-capraz-2212, ek-pilot-1223 (+ eskiler); dallar silinmez.

## Kurallar hatırlatma
`main`e push yok; Haiku yok; bash'te heredoc yok (Write → `py <yol>`); kanca nedeniyle Bash'te alt klasöre cd etme, PowerShell `Set-Location <worktree kökü>`; TDV'ye yalnız yavaş tek ajanla (paralel 4 ajan hız sınırı yedi); engelleri aşma.

B2 bitti
