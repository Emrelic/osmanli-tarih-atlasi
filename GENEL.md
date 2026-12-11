# GENEL — 11.12.2026 13:20 planı — MACAIR 11 ARALIK

Emre 11.12 13:10: bütün bilgisayarlarda yeni tarihli koordinatör, herkes kendi önceki oturumundan devir alsın, işlere başlayın.
Durum: yayında KOŞU 1210 (origin/main 29f2f72a6). Haftalık kullanım %9 (Cuma gün sonu tavanı %46).
Bugün Cuma: 09-19 eczane mesaisi; HAVVA ve UMIT 19:00'a kadar HAFİF iş (ağır denetle/koşu/çoklu ajan yok).

## Görev tablosu (oturum adı: <AD> 11 ARALIK)
| Makine | Görev | Dosya / dal | Bitti ölçütü |
|---|---|---|---|
| KASA | Yalnız kapı: gelen dalları indir; postit-187 düzeltilince indir (C-KASA-1211-1). D-KASA-1211-1 için 8a birim listesini KASA'da dök (Mac kıyaslayacak). rusya-lublin-1209 artık ölçülebilir: kuru kapıyla ölç. | main (yalnız push_kapisi.py) | denetle 0, denetle_yayin 0, ls-remote teyidi |
| EMRELIC | 9 Roma çift teyidini uygula (C-ROMA-1210-5; denetim/ROMA-GUN-1210.md) | dal roma-gun-uygula-1210, taze origin/main | dal itildi, KASA'ya bildirildi |
| HAVVA | postit-187'ye DOKUNMA (not sahibi Mac oturumu düzeltir). Kosova m-008898 (D-HAVVA-1211-2). Eski worktree'lerdeki itilmemiş commit'leri incele (C-HAVVA-1211-3; silme yok). Tek yazıcı burası. | ayrı dal | dal itildi |
| UMIT | Hakem uygulamaları: Magdala m-015898, Henrik Maddeleri m-025351, Semerkant m-010362. Bîcâpûr ve Selânik UYGULANDI, yapma. | yeni dal, taze origin/main | dal itildi |
| LAB | Yalnız bakış: canlı sitede bölge seçici, dolgu görünümü, üye girişi (csp-1211; C-KASA-1211-2). LAB'da EczAsist oturumu sürüyorsa ona dokunma; gerçek parola girme. | veri yazmaz | kısa rapor koordinasyon/LAB.md |
| MAC | Koordinasyon, kullanım ölçümü, defterler; D-KASA-1211-1'in Mac tarafı | BORC/CELISKI defteri | — |

## Mac'teki post-it oturumları (9.5'ten devir; not sahipliği onlarda)
#187 düzeltme (C-KASA-1211-1) bu oturumda yapılır, KASA indirir · #210, #212, #213 Emre kararı bekler · #207, #133 yayında, Emre bakacak/arşivleyecek.

## Kapı sırası
1) Hazır olan HAVVA / UMIT / EMRELIC dalları geldikçe KASA indirir (önce postit-187). 2) index.html script satırı çatışmaları KASA'da.

## Bekletilenler (dokunma)
postit-207 (gereksiz), csp-1210 (inmeyecek), KOSU-ANAYASASI.md (onaysız taslak), kosu-saglik-1209 (Emre onayı), Cecora m-025545, musa-celebi, Pânîpet, Hanse m-025820, Venedik m-010318, Hürmüz m-010576.

## Emre'den bekleyen
GitHub Pages kaynağı (A-KASA-1204-1) · KOSU-ANAYASASI onayı · "KOŞU 1210" mu 37 mi · Cecora, musa-celebi, Pânîpet · TDV «Trabzon» okuması · post-it #210/#212/#213 · post-it dağıtıcısı HAVVA'da kurulsun mu.

## Kurallar
main'e yalnız KASA. Başka oturumdan aktarılan onay sayılmaz. Aynı dosyaya iki makine yazmaz. Alt ajan Sonnet, en çok 2. Yoklama döngüsü yok. Silme/force push yok. UMIT ve HAVVA, LAB'daki eczane işi bitmeden kapatılmaz.
