# EK OKUMA — TARTIŞMALI OLAYLAR: PİLOT + PLAN (14 Aralık 2026)

Emre isteği: tarihin en tartışmalı olaylarına ek okuma kartları; her dilde aratılsın, listelensin, ilgili kronoloji maddelerine serpilsin.
Pilot: 9 kart, `data/ekokuma_tartismali_1214_a.js` (5) ve `_b.js` (4). Kart şeması mevcut `tur:"tartisma"` + `tartisma:` alanı (■ KONU / TARAFLAR / UZLAŞILAN / AÇIK / KAYNAK AĞIRLIĞI). İlgi etiketine ve yükleyiciye dokunulmadı.

## 1. Aday havuzu (ölçüldü)
- `ic_not`unda "çelişki/hakem" geçen kayıt: 410 (238'i "çelişki"). Bunların çoğu **gün/yıl çelişkisi** (Bagration 22/23 Haziran gibi): kart konusu DEĞİL, yalnız kaynak-çelişkisi satırı. Tarihyazımı tartışması çıkaranlar azınlıktır (tahmin: %5-10, ölçülmedi).
- `CELISKI-DEFTERI.md`: 36 satır (22'si "hakem bekliyor"); `BORC-DEFTERI.md` 341 satır; `denetim/*HAKEM*` 17 dosya. Hepsi gün/yıl düzeyi: kart adayı yalnız Ç26 (Geoffroi), Ç1 (Batum) gibi "olgu çelişkisi" olanlardır.
- Mevcut `tur:"tartisma"` kartı: 399 → 408 (Osmanlı ağırlıklı). Zaten kapsananlar (tekrar yazılmadı): Tehcir (`ermeni-1915-…-tartisma`, `ermeni-nufusu-…`), Somnat 1025-26 amaç, Timur İsfahan sayıları, Çarmıha günü, Kosova/Ermeni "karşı anlatı".
- Havuz tahmini: **~150-250 gerçek tarihyazımı tartışması** (ölçülmedi; kronolojide `onem>=4` + gün + ≥2 okul). Pilot aday listesi (kaynak taranmadan, yalnız ajan önerisi): Nanjing 1937 ölü sayısı, Katyn 1940, Kalka 1223, Hazar Yahudiliği, Bafeus yeri/yılı (1299/1301/1302), 1337 Bursa kitabesi, Kosova'da Vuk Branković "ihaneti" ve Obilić, Alexios mektupları (1095), 476'nın "dönüm noktası" oluşu, Hafız Hakkı/Hasan İzzet'in Sarıkamış sorumluluğu, Holodomor sayıları ve nitelemesi, Troya savaşı tarihselliği (kronolojide gün maddesi yok), Kral Arthur/Badon, İskenderiye Kütüphanesi'nin yıkımı, Hannibal'in Alpler yolu, 1258 Bağdat ölü sayısı (kronolojide madde yok).
- **Kronolojide maddesi olmayan konu karta bağlanamaz** (Nanjing Aralık 1937, Troya, Holodomor, Bağdat 1258, İskenderiye): önce madde eklenmeli (gün kaynaklı, `olaylar_*` + Değişmez 2) — ayrı iş.

## 2. Pilot sonucu (9 kart)
| konu (bağ günü) | diller | yayin_adayi | okunan / eksik |
|---|---|---|---|
| Clermont: Urbanus'un amacı (1095-11-27) | İng, Alm, Fr (aktarımla) | false | 2 okundu; Arap/İslâm tarafı ve Riley-Smith/Flori okunmadı |
| Batı Roma 476: çöküş/dönüşüm (0476-09-04) | İng, Lat | false | 3 (2 kitap incelemesi); Fransız-Alman okulu boş |
| Kosova 1389: sonuç, Murad'ın ölümü (1389-06-15) | Hırv, İng, Tr | alan yok (çift teyit) | 3 okundu |
| Osmanlı kuruluşu: gaza tezi (1302-07-27) | Tr, Ar (yalnız özet) | false | 2 tam; Wittek/Lindner/Kafadar okunmadı |
| Sarıkamış kayıp/sorumluluk (1914-12-22) | Tr (Rus/Alm aktarımla) | false (düzeltildi) | 3 Türkçe makale; Erickson okunmadı |
| Pereyaslav 1654 (1654-01-18) | Rus, Ukr, İng | false | 3; Batı okulu tek lisans makalesi |
| Marco Polo Köprüsü 1937 (1937-07-07) | Jap, Çince, İng | false | 3; Hata'nın kitabı okunmadı |
| Talas 751 (0751-07-01) | Jap, İng (Çince/Arapça aktarımla) | false | 3; Taberî okunmadı |
| Moğol/Kiev 1240 (1240-01-01) | Rus, Ukr, İng | false | 5-6; Kiev nüfus rakamı hakemli kaynakta çıkmadı |

Dürüst sonuç: yalnız **1 kart çift teyitli** (yayın adayı); 8'i tek taraflı/ikinci elden → `yayin_adayi:false`. Neden: açık erişimde hakemli tam metin zor; klasik eserler (Wittek, Erdmann, Hata…) paywall/baskı dışı. Çıkarım: sonraki dalgalarda **önce kütüphane/DergiPark/OA erişimli taraf kaynağı** seçilmeli; ajan "tam metin okundu"yu ayırmalı. Yükleyici (`_EKOKUMA_DOSYA_ADLARI` + `index.html`) KASA borcudur: `ekokuma_tartismali_1214_a`, `_b`.
Tekrar tarama gerekenler (yayına almadan): her `false` kartın ikinci taraf kaynağı tamamlanınca bayrak kalkar.

## 3. Dil / devlet dağılımı (pilot)
Türkçe 4, İngilizce 8, Rusça 2, Ukraynaca 2, Japonca 3, Çince 1, Hırvatça 1, Arapça (özet) 1, Latince 1. Siyasi taraf çifti: Rus–Ukrayna (Pereyaslav), Japon–Çin (1937), Sırp–Osmanlı (Kosova), Rus/Sovyet–Ukrayna (Kiev). Eksik: Fransızca/Almanca/Arapça/Farsça/İbranice birincil akademik okuma.

## 4. Makine bölüşümü ve maliyet
- Araştırma+yazım **HAVVA/MAC** (kaynak okuma bilgisayarda; bulutta TDV/DergiPark kapalı): bulut uygun değil. Doğrulama ve kapı KASA.
- Ölçülen maliyet (bu pilot): 2 Sonnet ajan, 9 kart ≈ 465k alt ajan token (227k + 237k), 189 araç çağrısı, ~13,5 dk → **kart başına ≈ 50k token** (+ benim koordinasyonum ≈ 60k). Tek-taraflı kart ucuz, çift teyitli kart ≥2× (tahmin).
- Hesap: 50 kart ≈ 2,5M token; haftalık kota payı ölçülmedi (kullanım ölçümü `get_usage` ile yapılmalı; günlük tavan kuralı geçerli).

## 5. Sonraki dalgalar (öneri)
1. Dalga 1 (10 kart): bu pilotun `false` kartlarını çift teyide çıkar (ikinci taraf + OA kaynak) + ek olay bağı olan adaylar.
2. Dalga 2 (≤15 kart): çelişki defterindeki *olgu* çelişkileri + Osmanlı kuruluşu/Bafeus/1337 kitabe.
3. Dalga 3: dünya (Nanjing, Katyn, Kalka, Hazar, Holodomor) — **önce kronoloji maddesi eklenir**.
Kural: ajan başına ≤4 konu, ≤2 ajan eşzamanlı, kaynak açılamazsa kart yazılmaz.

## 6. Emre'ye sorulacak kararlar (siyasi hassas)
1. Nanjing, Holodomor, 1915 (genişletme), Katyn, Dersim: kart yazılsın mı, yazılırsa ilk yayın bayrağı `yayin_adayi:false` kalıp Emre onayından mı geçsin? (Öneri: evet, onaydan geçsin.)
2. "Soykırım" terimi tartışmalı konularda atlas hangi dili kullansın: yalnız her tarafın kendi terimini aktarma (öneri) mi?
3. Tek taraflı kaynaklı kartlar (`false`) ekranda "kaynak eksik" ibaresiyle yayınlansın mı, yoksa yayına hiç girmesin mi? (Öneri: girmesin.)
4. Kronolojide maddesi olmayan konular için madde eklensin mi (Nanjing 1937-12, Holodomor, Troya)?
5. Çelişki defteri "olgu" satırları kart olsun mu, yoksa defterde kalsın mı? (Öneri: yalnız tarihyazımı tartışmaları kart.)
