# SAVAŞ ANLATISI — TAM ÜRETİM (Emre onayı 23.12.2026: "Osmanlı ve etrafından başla, öncelik vererek genişle, tamamla")

Öncelik dosyaları (modelsiz, taraf alanına göre): `savas-oncelik-1.tsv` (177: Osmanlı tarafı), `savas-oncelik-2.tsv` (61: komşu/bağlantılı devletler),
`savas-oncelik-3.tsv` (71: kalan). Sıra: 1 → 2 → 3. Eski 5'li tarih dilimleri (`savas-dilim-*.tsv`) KULLANILMAZ.

## Pay (tier başına satır sırası, başlık hariç, 1'den sayılır)
HAVVA: satır no ≡ 0 (mod 3) · UMIT: ≡ 1 (mod 3) · LAB: ≡ 2 (mod 3) · KASA + yeni EMRELIC oturumu: sınır denetimi/B2 bitince tier 2-3'ten
kalanlara (koordinatör ayrıca paylar). Pilotta işlenen 10 savaş (Malazgirt, Miryokefalon, I. Kosova, Niğbolu, Ankara, Haçova, II. Viyana,
Zenta, Leuthen, Çeşme) atlanır.

## Yöntem (UMIT pilotu: ≈28 bin token/savaş; HAVVA pilotu ≈90 bin → UMIT yolunu izle)
Önce hakemli makale/akademik monografi (DergiPark, Belleten, hakemli dergi, İSAM/TTK), TDV Chrome'da açılabiliyorsa onu da; DergiPark 429'a karşı
12 sn aralık. Aynı savaş için ayrı ajan başlatma: bir oturum, savaşları sırayla, Sonnet. Her savaş: `sa-<ad>-seyir` + `sa-<ad>-rakam` (≤900
karakter, kesinlik dolu, olay günü + adı kronolojide VAR). Rakam kaynakta yoksa "kaynakta yok"; çelişen rakamlar iki kaynakla yazılır.
`yayin_adayi:true` YALNIZ açılıp okunmuş tek ciddi akademik kaynakla (hakemsiz/ansiklopedik zayıf kaynak → false + ic_not). Jülyen/Gregoryen
farkı olan savaşta (1582 sonrası Rusya, İsveç, Britanya vb.) iki günü ic_not'a yaz.

## Dosya
`data/ekokuma_savas_anlati_<MAKİNE>_1223.js` (`window.EKOKUMA_SAVAS_ANLATI_<MAKİNE>_1223`, dizi). app.js/index.html'e DOKUNMA: yükleme kaydını
koordinatör tek seferde yapar (yetim kuralı). Kendi dalına her 5 savaşta commit+push; `denetle` 0 (RAM kısıtlıysa söz dizimi + olay günü ölçümü
yeter, tam denetle KASA kapısında). Bağlam %80'e yaklaşınca DEVAM notu + bana bildir.
Rapor: her 20 savaşta ≤3 satır (savaş sayısı, yayin_adayi true/false, token tahmini).
