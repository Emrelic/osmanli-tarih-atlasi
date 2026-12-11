# GENEL plan — 11.12.2026 — MACAIR 9.5 ARALIK (genel koordinatör)

## KASA: yeni oturum için kapı sırası (her biri: push_kapisi --kuru -> ihlal 0 ise gerçek tur)
1. origin/kosu-inis-1210 @5336b40cb — KOŞU 1210 inişi, İLK bu. Kuru kapı geçmişti (denetle 0, denetle_yayin 0).
   Komut: py arac/push_kapisi.py --kim "KASA" --autostash --uretilen-onay "KOŞU 1210" --tuz-onay "kosu-1210-032345 10.12 17:33'te bitti, MacAir'de koşu yok"
   main ilerlediyse çatışma çözümü KOSU-YAYIN.md satır 65.
2. postit-133, postit-187
3. roma-R1R2-1210 @697f1feea
4. amerika-1209 @7ba46352b (amerika-ek-1209 çatışması bununla çözülüyor mu ölç)
5. tek-kaynak-1210 @c6f038243
6. roma-R5b-1210 @e8378a391, roma-R5c-1210 @b45afc148
7. kasa-ulke7 (yalnız main'de yoksa; 69df9a8fb'de inmiş görünüyor, ölç)
8. borc-1210 (defterler; güncel dal başı)
- Rapor dalları İNDİRİLMEZ: lab-site-denetim-1210, celiski-hakem*-1210.
- Sonra: Brömsebro 13 Ağustos (Jülyen) -> 23 Ağustos 1645 (kayıt + madde birlikte).
- bölge-kronoloji dalı henüz itilmedi (Emre onayı bekliyor); itilirse kosu-inis'ten SONRA iner.

## Bütün makineler
- Haftalık kullanım 11.12'de %7 (Cuma gün sonu tavanı %46). Alt ajan Sonnet, en çok 2.
- KOŞU 1210 main'e inince: UMIT (Bîcâpûr 1686, Selânik 1224 uygulaması) ve EMRELIC (9 çift teyit, dal roma-gun-uygula-1210) başlar; haberi MAC verir.
- KASA 1. adımı bitirince MAC'e tek satır yazsın.
