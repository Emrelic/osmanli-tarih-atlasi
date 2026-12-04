# UMIT gece raporu — 29/30.11.2026

Taban: origin/main f3cddadc5. Yazan: UMIT 29 KASIM. Hiçbir şey itilmedi, kapıya alınmadı, silinmedi
(oturumun kendi geçici sınama dosyaları dışında).

## 1. Borç sayacı (arac/borc_say.py) — commit 1e6ea2161

Eski desen yalnız `A1` biçimini sayıyordu. Gerçek açık satır **142 değil 169**
(A 29 · B 31 · C 74 · D 11 · E 8 · H 16). Eski açık satırların hiçbiri düşmedi. Yapay sınama:
8 sayılmalı + 13 sayılmamalı kimlik ve 2 ek durum, hata 0. Tanınmayan satır artık uyarı olarak basılıyor.
- Yinelenen kimlikler (her satır ayrı sayılıyor, deftere dokunulmadı): A14, A28, A30, B-ANKARA-1354,
  C60, C61, C62 (ikişer).
- "Kapalı" ölçütü (Durum hücresinde sözcük arama) değişmedi; yanlış kapalı/açık olasılığı ölçülmedi.

## 2. Beş yeni dil (K9: kapıya girmez)

Dallar: bs 345cf84ab · sq 02d5d1c3b · hy 28f9e09c1 · ka ddcc95b2f · ku 85a44f18f
(taban 98d5191ba; main'den 118 commit geride).

### 2a. Bayat / eksik (güncel main metnine göre, her dilde aynı)
| tür | güncel | bayat | eksik |
|---|---|---|---|
| arayüz | 1955 | 0 | 45 (+79 yetim) |
| devlet | 2233 | 82 | 0 |
| olay | 4881 | 310 | 5 (+5 yetim) |

Toplam: dil başına 392 bayat + 50 eksik. Yeniden çevirtilmedi.

### 2b. Mekanik tarama (güncel kayıtların tamamı, dil başına 13950 alan)
Boş alan, yıl kaybı, sözcük içi karışık yazı, öteki dilin yazısı, aşırı kısa açıklama: bulgu çıkmadı.
"Yabancı yazı", "yıl fazla", "hedef yazı yok" ve "Türkçeyle aynı" bulgularının bakılan örnekleri yanlış
alarm (Rusça kaynak adı, "93 Harbi" açılımı, kodlar, Maya tarihi, güzergâh özel adları). Hepsi tek tek
incelenmedi. "Türkçe harf içeren" sayımı (özel ad olabilir; bs 476, sq 353, ku 282, hy 170, ka 168)
incelenmedi. Bu tarama anlam doğruluğunu ölçmez.

### 2c. İkinci göz (Opus; dil başına 20 olay + 15 arayüz, beş dilde aynı örnek, sabit tohum 20261130)
Sayılar kaydın en ağır bulgusuna göredir. Denetçi ana dil konuşuru değil, ağa çıkmadı.

| dil | hatasız | ağır | orta | hafif | denetçi hükmü |
|---|---|---|---|---|---|
| ka | 28 | 0 | 0 | 7 | uygun |
| bs | 25 | 0 | 1 | 9 | uygun; sözcükler Boşnakça, Hırvatça standardına uymuyor |
| sq | 28 | 0 | 3 | 4 | 3 küçük düzeltmeyle uygun |
| hy | 19 | 0 | 9 | 7 | düzeltilirse uygun |
| ku | 18 | 0 | 9 | 8 | koşullu; ana dil konuşuru bakmadan yayınlanmasın |

Ayrıntı: denetim_hy_ka.md · denetim_ku_sq_bs.md. Hükümler 35'er kayıtlık örnekten; bütün dil için
kanıt değil. Eski plandaki "Sonnet–Opus karşılaştırması" ayrı çeviri üretilerek değil, mevcut metnin
Opus denetimi olarak yapıldı. Rapordaki bulguları ayrıca doğrulamadım, hiçbir çeviriyi değiştirmedim.

### 2d. Türkçe kaynakta şüphe (K10: kaynaksız değiştirilmez)
`OLAYLAR_EK7:1902-01-15:0`: açıklama 1902 Riyad baskınını "İkinci Suûd Devleti"nin kuruluş anı sayıyor.
İki denetçi de yaygın sayımda bunun Üçüncü devlet olduğunu söylüyor. Kaynaktan teyit EDİLMEDİ.

### 2e. Yazı tipi (hy, ka) — yerel önizleme, uygulama içi tarayıcı, 1400x850
Arayüz, kronoloji paneli ve harita etiketlerinde iki yazı da düzgün göründü; bakılan metinde U+FFFD yok
(hy ve ka sayfaları). Görülen Türkçe kalıntılar: hükümdar adı, "Dünya olayı" satırının metni, "tarihe git"
kutusu, "sefer" etiketi, yapım aşaması uyarısı; hy'de 1453 maddesinin ayrıntı metni Türkçe (nedeni
ölçülmedi). Konsoldaki "reading 'points'" hatası ?dil=tr'de de çıkıyor; yerel ortamda mı yayında da mı
olduğu ölçülmedi. Telefon boyutu ve başka tarayıcı sınanmadı. Dallardaki dosyalar worktree'ye geçici
alındı, sınama sonrası kaldırıldı.

## 3. Yapılmayanlar
- Ek okuma İran/Rusya üretimi (koordinatör kararı: bu gece açılmadı; K2/K4).
- Bayat ve eksik kayıtların çevirisi; denetim bulgularının uygulanması.
- K8 yeniden doğrulama, Latin harfli adlar 2. turu, post-it kuyruğu (GitHub 401).
- Defterdeki UMIT satırlarının güncel durumu.
- 20 dakikalık hatırlatıcı: kurulmadı (Emre'nin UMIT talimatı "düzenli yoklama ya da bekçi döngüsü
  kurma" diyor; aktarılan emir bu ekranda teyit edilmedi).

## 4. Sabah listesi (Emre'nin kendi cevabı gerekiyor)
1. Bu dal (worktree-borc-say-1130) origin'e itilsin mi?
2. GitHub jetonu yenileme (post-it 401).
3. mobil-dikey-1127 yayını.
4. Latin harfli adlar ikinci turu.
5. Eski atlas oturumlarının arşivi.
6. origin/postit-173-a ve -zend silme; A1 Defender dışlaması; C:\atlas-artik-YEDEK-1124 silme.
7. İndirilmiş 5 Rusya PDF'i (yaklaşık 77 MB, geçici klasörde `rusya-indir`) kalıcı yere
   (Documents\atlas-kaynaklar) kopyalansın mı?
