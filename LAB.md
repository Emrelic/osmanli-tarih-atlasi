# LAB raporu — 08.12.2026 20:35 — LAB 8 ARALIK

Görev (GENEL.md): yarım işleri ölç (hafif). Yeni iş başlatılmadı, hiçbir şey silinmedi/itilmedi.

## Yapılan (dal + commit)
- Ölçüm (`devir.py olc --ad LAB`, git): süren atlas süreci 0.
- `C:\atlas` [lab-1004]: temiz. origin/main'de olmayan TEK commit 9ce0f0123 (yalnız "merge origin/main", içerik yok). Dal origin/main'in 4619 commit gerisinde — eski tahta dönemi dalı. İçindeki asıl iş (f2ada8513 LAB-EMRE-6-MADDE-1024) main'de: cc672863d + 2e10a6751.
- worktree lab-yazilim-denetim-1130: temiz, origin dalıyla eşit (itilmemiş 0).
- worktree sehir-afrika-1116 [lab-sehir-afrika-yarim-1204]: temiz, origin dalıyla eşit.
- scratchpad/deneme [deneme/lab-inis-dolgu-1130]: geçici deneme worktree'si.

## Yarım (neden, nerede)
- `C:\atlas-tahta` [main, 5659 commit geride]: commit'siz `oturumlar/TAHTA.md`, `oturumlar/tahta.json` (+319 satır), izlenmeyen `tahta.json.makineler.json`. Eski tahta düzeninin kalıntısı (tahta artık kullanılmıyor). Dokunulmadı.
- stash@{0} (lab-1004, 28.10.2026 "pull-oncesi-0001"): css/style.css +5, js/app.js +57 = LAB-KRONO-ARAMA-1024 yaması. Aynı yama 2e10a6751 ile main'e girmiş, sonra main'de başka uygulamayla (devlet-secici-ara) değişmiş → zula artık gereksiz.

## Yapılacak
- Emre onayıyla temizlik: stash@{0} düşürülsün; atlas-tahta worktree'si kaldırılsın; lab-1004 ve deneme worktree'si emekli edilsin. LAB'de başka yarım iş yok.

## Emre'den beklenen
- Yukarıdaki temizliğe onay (silme olduğu için sormadan yapılmadı).
- LAB'e yeni görev ya da "emekli ol".

## Ölçülemeyen
- get_usage bu oturumda yok: haftalık pay ölçülmedi.
- `denetle` koşturulmadı (görev ölçümdü, veri değişmedi).
