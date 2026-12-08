# LAB raporu — 08.12.2026 22:30 — LAB 8 ARALIK (makine koordinatörü)

## Yapılan (dal + commit)
- SİTE DENETİMİ bitti. Dal: origin/lab-site-denetim-1208 · d875a09f4 (main'e değil).
  Rapor: denetim/SITE-DENETIM-1208.md (15 bulgu, öncelik sıralı) + denetim/SITE-DENETIM-1208/.
  Tekrar koşturulabilir 3 betik: arac/site_denetim_yazilim.py (~1 dk), arac/site_denetim_materyal.py (~3,5 dk),
  arac/site_denetim_arayuz.mjs (~7 dk, kurulumsuz headless Chrome).
- 2 Sonnet alt ajan kullanıldı (biri Chrome eklentisi bağlı olmadığı için ölçemedi; arayüz headless betikle ölçüldü).
- Yedekler: stash → origin/lab-stash-yedek-1208 (f1f4f4314); atlas-tahta izlenmeyen dosya → origin/lab-tahta-yedek-1204 (1b6ae4e25).

- ROMA DENETİMİ bitti: origin/lab-roma-denetim-1208 38282214d, denetim/ROMA-DENETIM-1208.md (17 bulgu; 64 örnek: 44 teyit/13 kısmi/2 çelişki/5 açılamadı/0 uydurma). Araç: arac/roma_cek.py + arac/roma_denetle.mjs.
- Parti 3 (4b0365cb1): Hexamilion 1446-12-10 TDV Murad II ile ÇÖZÜLDÜ; Bizans/1204 parçaları künye kronolojisinde 32 kaynaksız maddeye öneri (kaynak_oneri_A/B.md).

- KÜNYE KAYNAK (TDV verimli): parti C beylikler 42 + D Selçuklu/Memlük/Akkoyunlu/Safevî vb. 51 → 9c66fff29 (lab-roma-denetim-1208). 11 gün teyit, 61 yıl, 12 çelişki, 9 bulunamadı. Alıntılar WebFetch özetinden. Verim düşük → durduruldu; öneri: curl+grep betikli ham TDV okuması.

- TDV ham eşleme (arac/tdv_ham_esle.py, 93 madde birebir: GÜN 5/YIL 68/±1 12/YOK 8) + R5 görsel denetimi (arac/gorsel_denetle.py; 21 CC BY açık soru, 35 uzak url, Commons 429 → ölçülemedi) → b2cab8134.

- Parti 6 (4600f9b60): yeni kişi/ek okuma/görsel partileri denetlendi. gorsel_bizans 11 yerel resim dalda yok; Commons lisansları uyuşuyor; ek okuma ciddi sorun 0; kişi teyit turu doğru.
- Arşiv adayları (araç yok): "LAB" [653f70], "lab asist" [94b5e0] — çevrimdışı. Bu oturum (atlas-b3) emekliliğe hazır.

- TDV ham eşleme parti 7 (doğu/güney komşuları 82 madde) + parti 4 düzeltmesi (Memlûk/Eretna ölü slug) → origin/lab-roma-denetim-1208 5d099c887.
- SİTE ELEŞTİRİSİ (beş şapka + envanter + 14 adımlık yol haritası) → origin/lab-site-elestiri-1208 bdc34e6ae, denetim/SITE-ELESTIRI-1208.md. Araç: arac/site_tikla.mjs (tıklama/duman testi).

- GÖRSEL ATIF ölçümü (roma-bagla-1208-b @94f09d52c): atıf + kaynak + büyütme çalışıyor; R5 sikke altyazısında "bulunamadı" sızıyor (EMRELIC'e bildirildi); zoomEsigi derin bağlantı hatası yayında da var → lab-site-elestiri-1208 628c5d7c2, denetim/GORSEL-ATIF-0912/.
- Post-it sahip oturumları (#205/206/208/193/194/203/204/186/175): LAB'de yok.

- HASSAS MADDE önerileri (Kosova 1389, fetih/işgal kuralı, Ermeni 1894-1915) + GÜVEN PAKETİ tarayıcı doğrulaması (3 kaldı: zoomEsigi, tam ekran penceresi, beta şeridi çubuğu örtüyor) → origin/lab-hassas-madde-1209 2daa6bd9b.

- GÜVEN PAKETİ b410480e1 yeniden doğrulandı (tam ekran sorusu dışında geçti) → 17543d354.
- UMIT künye kaynak çelişki denetimi: 119 satır, DOĞRU 98 / YANLIŞ 7 / BELİRSİZ 14 → lab-hassas-madde-1209 bebb53f4d.

## Yarım (neden, nerede)
- Eski worktree silme (lab-yazilim-denetim-1130, sehir-afrika-1116, scratchpad/deneme, C:/atlas-tahta) + stash drop:
  otomatik izin sınıflandırıcısı REDDETTİ. Hepsi yedekli; Emre elle yapmalı ya da izin vermeli.

## Yapılacak
- Önerilen sıra: bulgu 1-4 küçük işler (bozuk iç başvuru 30+2, çeviri sızıntısı "Katılım:"/tarih biçimi,
  her açılışta 9-10 console.error, fetret/hilafet kaynaksız). 5 (20 MiB ilk yükleme) ayrı tasarım işi.
- Roma programı envanteri: materyal.md §3 (Bizans 400 madde = Osmanlı'nın %24'ü; kişi kartı ~0).

## Emre'den beklenen
- Worktree silme onayı/izni (yukarıda).
- origin/worktree-lab-yazilim-denetim-1130'daki main'de olmayan 1 commit (852f53b44 banner + 21 dil) main'e alınsın mı?
- Denetim bulgularından hangileri düzeltilsin, hangi makinede.
- LAB boşta: yeni görev ya da emeklilik.

## Ölçülemeyen
- get_usage bu oturumda yok. Arayüz akışları (tıklama/arama/kart) ölçülmedi: Chrome eklentisi bağlı değil.
