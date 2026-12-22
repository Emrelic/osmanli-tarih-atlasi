# EK OKUMA — ULAŞIM SİSTEMLERİ: pilot + plan (14.12.2026)

Dal: claude/ek-okuma-ulasim-1214-24f1cb (main'e push yok). Dosya: data/ekokuma_ulasim_1214.js (EKOKUMA_ULASIM_1214, 6 kart, ek alan `ulasim`).
Çakışma taraması: başka ek-okuma dallarında bu 6 maddeye kart yok (git grep, 14.12).

## Pilot: 6 kart

| kart | bölge | dil (okunan) | durum |
|---|---|---|---|
| Tongji/Büyük Kanal 605 | Çin | Çince (Sui shu), Fransızca, İngilizce | çift teyit; gün dönüşümü doğrulanmadı |
| Memlük berîd 1263 | Mısır-Suriye | Türkçe | TEK kaynak, yayin_adayi:false; 1263 dayanaksız (kaynak 1260-61) |
| Süveyş 1869 | Mısır | Fransızca, İngilizce | açılış günü çift teyit; ölü sayısı tek kaynak (Piquet) |
| Hicaz Demiryolu 1900 | Arabistan-Osmanlı | Türkçe, İngilizce, Almanca (sözlük) | başlangıç 1 Eylül 1900 çift teyit; 1908 Medine tek |
| Trans-Sibirya 1916 | Rusya | Rusça | Levin tek tam kaynak, false; atlas 18 Ekim, kaynak 5 Ekim |
| Panama 1914 | Orta Amerika | İspanyolca, İngilizce | resmî kurum ağırlıklı, false |

5 bölge, 6 dil. Okunmayanlar (TDV Berîd ve Hicaz Demiryolu 403, Xiong, Needham, Silverstein, Sauvaget, Karabell, Huber, Ochsenwald, Özyüksel, Marks, McCullough, Greene) kartların ic_not'unda yazılı.

## Bulgular (çekirdek maddelere geri bildirim)
- m-007391 berîd: yıl 1263'ün dayanağı bulunamadı, okunan kaynak 1260-61 (çelişki, hakem bekliyor).
- m-017166 Trans-Sibirya: başlık 'Amur hattı tamamlandı'; kaynaklar olayı 'Habarovsk Amur köprüsü açıldı, 5 Ekim 1916' diyor, Levin son kesimi 1915 yazıyor. 18 Ekim = 5 Ekim + 13 gün (yalnız hesap; kaynak stil yazmıyor).
- m-016609 Hicaz: '40 gün → 5 gün' rakamının dayanağı yok (okunan: 3-4 gün); 1 Eylül 1908 Medine tek kaynak.

## Gerçek maliyet
Alt ajanlar: 137.932 + 121.685 = 259.617 token (2 Sonnet). Ana oturum payı ölçülmedi (tahmin: ~80-100 bin). Kart başına ≈ 55-60 bin token (tahmin); yukarıdaki ölçülen 39 bin/kart'tan yüksek çünkü 6 farklı bölge/dilde sıfırdan kaynak arandı ve 3 kart tek kaynakla kaldı. Haftalık yüzde bu makinede ölçülmedi.

## Aday havuzu (kalan, dalga 2+)
Kronolojide okunmuş ama kartsız: Japonya ilk demiryolu 1872 (m-016016) · Woosung Demiryolu 1876 Çin (m-016083) · Union Pacific/Promontory 1869 (m-015932) · Semmering 1854 (m-015573) · Nürnberg-Fürth 1835 (m-015217) · St. Petersburg-Tsarskoye Selo 1837 (m-015245) · Korint Kanalı 1893 (m-016462) · Bağdat Demiryolu imtiyazı 1899/1903 (m-016586, m-016647) · Atlantik telgraf kablosu 1866 (m-015840) · Telgraf İstanbul 1855 (m-015596) · Via Francigena 990 (m-004022) · Sibirya Posta Yolu (m-014846). Kronolojide olmayan, eklenmesi gereken: Kral Yolu/Pers Kral Yolu, Roma yolları (Via Appia), İnka yol ağı Qhapaq Ñan, Hindistan Grand Trunk, Osmanlı menzil sistemi, Kızılırmak/Malabadi köprüleri, otomobil/havacılık (Wright 1903).

## Sonraki dalgalar (öneri)
1. Dalga 2: Osmanlı odaklı (Bağdat Demiryolu, menzil, telgraf) + Japonya/Çin demiryolu; kaynak TDV açılabiliyorsa makinede elle.
2. Dalga 3: antik/orta çağ ağları (Kral Yolu, Roma yolları, Qhapaq Ñan, İpek Yolu) — kronolojide madde önce eklenmeli (kartın bağlanacağı olay yok).
3. Dalga 4: otomobil/havacılık (kronoloji maddesi yok).
Her dalga ≤6 kart; Çince/Arapça hakemli kaynak CNKI/Arapça erişimi olan makinede (bu oturumda erişilemedi).
