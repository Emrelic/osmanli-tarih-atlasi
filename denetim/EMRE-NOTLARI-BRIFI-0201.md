# Emre'nin elle açtığı notlar (#750-784) — ortak brif, 02.01.2027

Emre bu 35 notu siteye (yayındaki harita, koşu 1231, main 38a235bca7) bakarak kendi yazdı. Sistemin
açtığı notlardan önce çözülür. Her notta üç şey istiyor: hata mı gerçek mi, kök sebep ne (kod mu veri mi),
benzeri başka yerde var mı.

## Nereden ölçülür
- Yayındaki harita (Emre'nin gördüğü): `/Users/emregokmen/atlas-inis-1231b/data/` (yalnız oku).
- Şu an SÜREN koşunun verisi ve kodu: dal `tren-0201` (c01cf5dccb); senin worktree'nin tabanı budur.
  Bu koşunun haritası 3-4 Ocak gecesi çıkar. Koşu klasörü `~/atlas-kosu-0102.noindex/`: yalnız oku, hiçbir
  dosyasına ve sürecine dokunma.
- Boyama kuralı değişikliği: `denetim/DOLGU-YURUYUS-0201.md` (boş yer, karada eğimli yürüyüşle en yakın
  sahipli yerleşimin devletine gider; denizi ve antlaşma hattını aşmaz; yalnız dönemin eşikleri içinde).
- Koşuya binenler ve binmeyenler: `denetim/TREN-0201.tsv`. Notun tam metni: `py arac/not.py oku N`
  (Mac'te `~/atlas-venv/bin/python3 arac/not.py oku N`).

## Her not için
1. `not.py al N` ile sahiplen. Başka oturumun aldığı nota dokunma.
2. Yayındaki haritada o noktayı ölç (hangi devlet, boş mu, parça kaç km²), gerçek sınırla karşılaştır.
3. Hüküm: GERÇEK (hata değil) · VERİ HATASI · KOD HATASI · NOKTA/DÖNEM EKSİĞİ.
4. Süren koşuda düzelmiş olacak mı? Veriye ve koda bakarak söyle; koşmadan kesin deme ("beklenen", "ölçülmedi").
5. Düzelmeyecekse: veri düzeltmesini kendi dalında yaz. KOD düzeltmesini yazma: kök sebebi dosya:satır ile ve
   önerdiğin değişikliği teslim dosyasına yaz (üç oturumun kod bulguları tek elde birleşecek).
6. Nota kısa, sade Türkçe cevap yaz (`not.py yanit N --dosya <yol> --durum <d>`; `Kanıt:` satırı şart):
   ne gördüm, hata mı, sebep, ne zaman düzelir (koşu adıyla: süren koşu kosu-0102 ya da ondan sonraki ilk koşu).
   Notu arşivleme.

## Sınırlar
- Motor dosyalarına (`uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `dolgu.py`) ve üretilmiş
  `data/*.js`e yazma. Koşu, denetle, paketle, surum_damgala, push_kapisi çalıştırma.
- Mac'te koşu sürüyor: bellek kullanımın 1 GB'ı geçmesin; büyük haritayı tek kez, parça parça oku; 3D/tarayıcı
  açma. Alt ajan açma.
- Aynı kök sebepli notları birlikte çöz, aynı ölçümü iki kez yapma. Haftalık kullanım %78, %80'de duruluyor:
  önce kolay ve kesin olanlar; not başına uzayan karışık işi `BORC-DEFTERI.md`ye yaz, geç.
- Kaynak siteleri: TDV, dergipark, archive.org ve `DUZELTICI-BRIFI-0101.md` listesindekiler kapalı
  (`/private/tmp/claude-501/s/192693650406/scratchpad/DUZELTICI-BRIFI-0101.md`). Siteye aynı anda tek istek,
  ilk rette bırak. Vikipedi kaynak değildir. Tarih uydurma.
- Commit: dosyaları adıyla ekle, kendi dalına push et (`main`e değil, force yok).

## Teslim
`denetim/EMRE-NOT-<GRUP>-0201.tsv`: not · yer · yayındaki durum · hüküm · kök sebep (dosya:satır ya da kayıt) ·
süren koşuda düzelir mi · yapılan/önerilen · benzer yerler. Son mesajın en çok 10 satır: kaç not hangi hüküm,
kod önerileri, dal ve commit, açık kalanlar.
