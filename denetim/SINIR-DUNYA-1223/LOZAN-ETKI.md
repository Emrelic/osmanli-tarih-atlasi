# Lozan kuralı — veri yamasının etki raporu (23.12.2026)

Ölçüm: `origin/main@76df8b957`, node ile `GIRDI_DOSYALARI` (6112 yerleşim). `data/` değişmedi. Kapsam: enlem 11,5-37,6 · boylam 34,2-60,5; 1925'te Türkiye/İran olanlar ve Mısır (3 nokta) hariç; 28.10.1914'te `d:`/`v:` Osmanlı olanlar.

## Sayılar: **120 yerleşim** (hiçbirinde `d:`/`v:` Lozan'a ulaşmıyor, hiçbirinde `isg:` yok)

| grup | yerleşim | değişecek dönem |
|---|---|---|
| A. Manda toprakları (Irak 48, Suriye-Lübnan 33, Filistin 9, Ürdün 3) | 93 | `d:` 93 uzar · Lozan öncesi 93 `s:` dönemi kalkar · 93 `s:` başı 24.07.1923 olur · **102 `isg:`** eklenir |
| B. Hicaz 11, Yemen 8, Suud 5, İdrisi 1, Kuveyt 1, Kemeran 1 | 27 | 20 `d:` + 7 `v:` ucu ilan gününe bağlı; `s:` büyük ölçüde kalır; yaklaşık 3 `isg:`; günler **TEYİTSİZ** |

Irak Krallığı 23.08.1921'den ayrı `isg:` dilimi yazılırsa A'ya +48. Kapsam dışı: güney Türkiye'de 58 noktada da `d:` Lozan'dan önce bitiyor.

**Dosyalar.** A: `yerlesimler.js` 53, `_postit_309_331` 13, `_sinir_guney` 7, `_ek25` 5, `_ek29` 3, `_odak_yedek_1023` 3, `_zincir64` 2, yedi dosyada 1'er. B: `yerlesimler.js` 16, `_ok101` 4, `_ok104` 3, `_ok107` 2, `_nokta_ortadogu_0917` 2. `_sinir_guney` **üreteç çıktısı** (`denetim/ARAC-TR1923-YAZ-0914.py`, "elle düzenleme"); ötekiler elle yazılan kaynak (başlık taraması). `ISGALLER` (`uret_devirler.py`) ve harita koşusu gerekir.

**Kronoloji.** 29.10.1914-24.07.1923 arasında 394 madde; kırılma gününde 59, etkilenen yeri anan 47, **birleşim 64 madde gözden geçirilmeli** (metin "kayıp/devir" diyorsa "işgal"). Lozan maddesi var (`olaylar.js`).

**Künye.** Zorunlu `f`/`t` değişikliği 0. Karar gerektiren 4: irak-kralligi (f 23.08.1921), suriye-lubnan-mandasi ve filistin-mandasi (01.07.1920), urdun-emirligi (02.1921): harita Lozan'dan başlar, künye kalabilir. `suriye-arap-kralligi` yalnız `isg:` olur. Ek bulgu: Türabe ve Hurma `s:`'de `hicaz` kimliği var, `devletler.js`'te yok.

**Değişmez riski.** 1: `d.t` = `s.f` = 24.07.1923 yazılırsa boşluk yok. 2: yeni `d:` kırılmasını Lozan maddesi kapatır. 2s: eski kırılmalar kalkar. 2i: `isg:` başları eski günlerde, madde var; yeri eşleşmeyenler "kırılmasız madde"ye düşebilir (ölçülmedi). `denetle` koşulmadı.

## Atlas bugün ne gösteriyor (`isg:` yok; renk tümden el değiştiriyor)

| yer | Osmanlı biter | sonra |
|---|---|---|
| Bağdat | 11.03.1917 | İngiltere; 23.08.1921 Irak Krallığı |
| Şam | 01.10.1918 | Suriye Arap Krallığı; 25.07.1920 manda |
| Kudüs | 09.12.1917 | İngiltere; 01.07.1920 manda |
| Sana | 30.10.1918 | yemen-zeydi |
| Mekke | 10.06.1916 (`v:`) | Hicaz Krallığı; 16.10.1924 Suud |

## Eski karar çelişkisi

Arap topraklarının işgal gününde Osmanlı'dan çıkacağını söyleyen yazılı Emre kararı **bulunamadı** (CLAUDE.md, VERI-YAPISI, `denetim/`, `dersler/` taraması). Çelişen yalnız veri uygulaması. Yeni kuralla uyumlu olanlar: F8, "de jure devir antlaşma gününde" (Emre, 05.10); VERI-YAPISI §151: "eski sahibin iddiası sürüyorsa, devir geçici/askerî anlaşılıyorsa → `isg:`". 4 Kasım "Levant 1918-20" emsal listesi (`umit-1104-dadim`, `OLCUM.md`) **okunmadı** (dal bu kopyada yok).

## Netleşmesi gerekenler

1. "Mondros = işgal başlangıcı": Mondros öncesi işgaller (Bağdat 1917) gerçek gününde mi başlasın? Sayım **evet** varsayar.
2. Medine atlasta 10.01.1919'a dek Osmanlı tâbiliğinde; Hicaz ilanı 1916 sayılırsa arası `isg:` mi?
3. Necid ilan günü yok; Lahsa, Katar, Kuveyt kapsamda mı?

## Parçalama

Parçaların hepsi `yerlesimler.js`'e dokunuyor: paralel değil, sırayla ve tek elden. **Mac:** ① Irak (48) → ② Suriye-Lübnan (33) → ③ Filistin+Ürdün (12), tek betikli yama, sonunda bir koşu. **EMRELİC/LAB (araştırma önce):** ④ Hicaz/Yemen/Asir/Necid/Körfez (27); ilan günleri kaynaktan okunmadan yazılmaz.
