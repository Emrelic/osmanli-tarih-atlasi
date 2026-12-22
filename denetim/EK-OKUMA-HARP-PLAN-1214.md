# EK OKUMA — HARP (savaş yöntemi/sistemi) pilot + plan (14 Aralık 2026)

Dal: claude/ek-okuma-harp-1214-6b267d · Dosya: data/ekokuma_harp_1214.js (EKOKUMA_HARP_1214, 8 kart). Kart şemasına ek alan: `harp:{ad,tanim,dogus,yayilma,karsi,sonuc,tartisma}`.
Kapsam: belirli savaşın hikâyesi değil, yöntem/sistem gelişimi (savaş hikâyeleri savas-kartlari-1214 dalındadır).

## 1) Sonuç (ölçülen)
| Kart | Bölge | Dil/kaynak | Okunan bağımsız | yayin_adayi |
|---|---|---|---|---|
| osmanli-timar-ates | Osmanlı | Mac., İng. | Ágoston + İnalcık (Noordam ikincil) | açık (çift) |
| kades-araba-piyade | Mısır/Hitit | İng. | Spalinger + Drews | açık (çift) |
| nagashino-uc-sira | Japonya | İng. | Varley + Noordam (derleme) | açık (çift) |
| memluk-ates-direnci | Memlük | İng. | Zaky=Ayalon'dan, Ágoston de Ayalon'dan: bağımsız YOK | false |
| crecy-uzun-yay | İngiltere/Fransa | İng. | yalnız Rogers | false |
| adrianopolis-suvari | Roma/Got | İng. | Oman + blog + öğrenci dergisi | false |
| tunmen-folangji | Çin | İng. | yalnız Andrade | false |
| inebahti-galeas | Akdeniz | İng., İsp. | iki ikincil, ortak dayanak | false |
8 kart, 8 bölge/medeniyet. 3 kart çift teyitli, 5 kart yayin_adayi:false. Yükleyici satırı KASA borcu (dokunulmadı).

## 2) Aday havuzu (repodaki kronoloji maddeleri, ölçüm)
Tarama (grep, kronoloji*.js + olaylar*.js): askerî yenilik/ordu/silah türünde madde ≈ 60 benzersiz gün+başlık; kullanılabilir çekirdek:
- Osmanlı/İslâm: devşirme 1421, tımar 1432, Otlukbeli 1473 (topçu), Kansu Gavri tüfekçi 1510, Mercidâbık 1516, Tofangçı/Kurçi 1598 (Safevî), İnebahtı 1571, Sapienza 1499, Çaldıran 1514, Mohaç 1526.
- Antik/Roma: Marathon, Salamis (-479), Gaugamela (-330), Kannai (-215), Zama (-201), Adrianopolis 378, Talas 751.
- Ortaçağ: Hastings 1066, Courtrai 1302, Crécy 1346, Grunwald 1410, Azincourt 1415, Varna 1444.
- Doğu Asya: Tunmen 1521, Tanegaşima 1543, Nagashino 1575, Sekigahara 1600.
- Mısır/Yakın Doğu: Megiddo -1456, Kadeş -1273, Raphia -216.
- Yakın dönem (havuzda var, bu turda yok): Nizam-ı Cedid, Vaka-i Hayriye, Napolyon/genel askerlik, Landwehr (kronoloji_almanya), Tank (Cambrai), Blitzkrieg 1940.
Dil dağılımı: bu pilotta okunan kaynakların TAMAMI İngilizce (1 Macarca makale, 1 İspanyolca makale). Türkçe (TDV, İSAM, DergiPark), Arapça (Memlük kronikleri), Farsça, Çince, Japonca (Suzuki, Fujimoto), Rusça, Almanca, Fransızca birincil/ikincil okuma YAPILMADI: pilotun en büyük açığı.

## 3) GERÇEK maliyet (ölçülen)
- Alt ajan A (Osmanlı, Memlük, Roma, Kadeş): 219.037 token, 93 araç çağrısı, 14,8 dk.
- Alt ajan B (Crécy, Nagashino, Tunmen, İnebahtı): 188.053 token, 64 araç çağrısı, 10,7 dk.
- Toplam alt ajan 407.090 token / 8 kart ≈ 50.9 bin token/kart (koordinatörün tahmini 39 bin/kart: %30 yukarıda).
- Bu oturum (ana ajan): okuma + kart yazımı ≈ 8 kart için ana oturum tokeni ölçülmedi (araç çıktısında yok); kabaca kart başına +8-12 bin TAHMİN. Kart başı toplam ≈ 60 bin TAHMİN (alt ajan kısmı ölçüm).
- Neden pahalı: ajanların çoğu çağrısı paywall/403 üstünde yeniden denemeyle gitti; 2 bağımsız okunmuş kaynak şartı yalnız 3 konuda sağlandı.

## 4) Çıkarılan ders ve sonraki dalgalar
- Askerî tarihte ikinci bağımsız OKUNABİLİR kaynak darboğazdır (Murphey, Ayalon, Guilmartin, Nicasie, Lenski, Hess, Irwin ödünç/duvar). Dalga başarısı, bilgisayarda kütüphane/İSAM erişimiyle (bulut değil) artar.
- Dalga 2 (önerilen, önce borçları kapatan): ① Memlük: Ayalon + Irwin okunup kart yayin_adayi'ya çıkarılır ② Crécy: DeVries/Ayton-Preston ③ Tunmen: Needham/Lorge ④ İnebahtı: Guilmartin 1974/2003 + Hess ⑤ Adrianopolis: Lenski 2002 böl. 7 + Nicasie. Kısmi okumalar yerine bu 5 kartı tamamlamak 5 yeni kart yazmaktan ucuz ve daha doğru.
- Dalga 3 (yeni konu, ≥ çok dilli): Roma lejyonu/Marius reformları (Kannai, -215), Makedon falanksı (Gaugamela), Mongol onluk düzen (Çince/Farsça: Rashīd al-Dīn), Moğol-Memlük (Ayn Calut), Safevî tofangçı/kurçi 1598 (Farsça), Nizam-ı Cedid/Vaka-i Hayriye 1826 (Türkçe, ISAM), Napolyon-Landwehr (Almanca), Tank/Cambrai ve Blitzkrieg (Almanca/Fransızca), Song-Ming huo (Çince), Tokugawa ateşli silahı bırakma tartışması (Japonca; Perrin ↔ Suzuki), Rus streltsy/Petro reformu (Rusça).
- Her dalga ≤ 8 kart; konu başına ajan yerine 2 ajan toplam kalır. Tasarruf: ajana paywall'lı kaynak için yeniden deneme yasağı (iki denemeden sonra OKUNMADI), kaynak başına ≤ 3 araç çağrısı sınırı.
- Haftalık hesabın ~%38'ine oranla: pilot ~407 bin alt ajan tokenı; yüzdeye çevirme ölçülemedi (hesap kullanım API'si bu oturumdan okunmadı).
