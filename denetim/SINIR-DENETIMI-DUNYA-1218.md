# Dünya devlet sınırları ve harita sapmaları — envanter (18.12.2026 gece, MAC)

Ağaç: `claude/sinir-dunya-1218`, taban `origin/main` 4a7d7c9f4. Harita koşusu 18.12 00:30'da sürüyor;
**yayındaki harita bu veriden eskidir**, aşağıdaki "koşu sonrası" satırları haritada bakılarak doğrulanmadı.

## Ölçüm

`py arac/denetle.py` (shapely'li python): çıkış **0**, temiz. İzlenen sapma sayıları (ihlal sayılmayan):

| Ölçü | Değer |
|---|---|
| Değişmez 8a: şehir peteği D hattını ≥5 km aşıyor | 1983 birim (tavan 1987) |
| Değişmez 8k: hiçbir günü ölçülmeyen hat | 209 tam kör, 75 yarım |
| Değişmez 3b: gövde binmesi | 51 örnek günün 40'ında, 56.151 km² |
| Değişmez 7: sorgusuz enklav (dondurulmuş) | 2869 (tavan 731) |
| Değişmez 2sk: yalnız-taraf görünür+maskeli | 6334 (tavan 5938), uyarı |

CShapes 2.0 karşılaştırması (`arac/harita_cshapes_ters.py`, güncel veri, 19 kesit 1890-2000): 4111 satır,
3114 YABANCI. CShapes yalnız ölçüttür. Sınıra 2 km'den uzak satırların kümeleri aşağıda.

## Sapmalar, etki sırasıyla

### A. Emre'nin 17.12 gecesi 2000 haritasına düştüğü notlar (#249-#279) — sahipleri HAVVA/EMRELIC post-it kuyruğu

Yalnız okundu, nota yazılmadı. Nokta çevresindeki veri sahipleri ölçüldü (6 en yakın yerleşim):

| Notlar | Veride görülen | Olası sebep (haritada doğrulanmadı) |
|---|---|---|
| #250-#254 (Mısır-Libya, Suriye, Lübnan, TR-Gürcistan "renk hatta oturmuyor") | iki yanda sahip doğru | yayındaki gövde eski; hatlar koşu 1218'e girdiyse koşu sonrası yeniden bakılır |
| #268 (Fas-Cezayir hattı yok) | iki yanda sahip doğru | hat eksikliği; hat dalları KASA'da |
| #269-#277, #279 (Benelüks, K. Almanya, Polonya-Belarus-Baltık sıçraması) | yakın noktaların sahipleri doğru | petek taşması (nokta seyrek) ya da eski gövde |
| #266, #267 (Çekoslovakya rengi 2000'de) | yakın sahipler Çekya/Slovakya/Polonya/Ukrayna | eski gövde ya da boya anahtarı; veri sahibi `cekoslovakya` değil |
| #249, #251-#253, #262-#265 (boşluk) | yakın noktaların çoğu `s:` taşımayan etiket | o bölgede sahipli nokta yok |
| #258 (Çeçenistan 1.1.2000'de bağımsız) | Şali/Grozni/Gudermes `ickerya` | içerik kararı: Grozni Şubat 2000'de düştü |
| #256, #260 (G. Osetya, Karabağ) | fiilî yapı boyalı | içerik kararı (fiilî/hukukî) |
| #278 (Finnmark) | yalnız Vardø/Petsamo, çok seyrek | nokta eksikliği |

### B. Veride ölü ya da yanlış sahip (CShapes taramasıyla bulundu)

| Yer | Hata | Durum |
|---|---|---|
| Tripuri (Tewar), Hindistan | `kalacuri-tripuri` 1000 → **2000** | ✅ düzeltildi (1281'den sonra Cabalpûr zinciri, beyanlı) |
| Ngāruawāhia, Yeni Zelanda | `maori-kingitanga` 1858 → **2000** | ✅ düzeltildi (8.12.1863'ten sonra `yeni-zelanda`) |
| Şefşâven, Fas | 1956 sonrası eski `fas` kimliği | ✅ düzeltildi (`fas-krallik`) |
| Avustralya iç kesimi (8 topluluk, ~39 nokta) + Tazmanya | yerli topluluk künyeleri 1281 → **2000**; 2000 haritasında Avustralya'nın büyük kısmı ayrı "devlet" | ⏸ 18.11 HAVVA kararıyla bilerek böyle; Emre kararı (B-SINIR-1218-1) |
| Amazon/Guyana "Beyan" noktaları (10 topluluk) | aynı biçim, Brezilya/Guyana içinde 2000'e dek | ⏸ aynı karar |
| el-Hüseyme (Alhucemas) | kayıt adaları anlatıyor, nokta anakaradaki şehirde (35.246,-3.931); 1673-2000 `ispanya` | ⏸ B-SINIR-1218-2 |

### C. CShapes farkı olup atlasın bilerek farklı gösterdiği (düzeltme gerekmez)

Hint beylikleri, Finlandiya Büyük Dukalığı, Kongre Polonyası, Norveç-İsveç birliği, Alman devletleri,
Kıbrıs'ta İngiliz idaresi, UNMIK/UNTAET, Somaliland, Transdinyester, Karabağ, G. Osetya, Panama Kanalı,
Fransız/Portekiz Hindistanı. CShapes bunları tek egemen altında toplar.

### D. Kaynak bekleyen egemenlik çelişkileri (açık borç, bu turda araştırılmadı)

`denetim/HARITA-CSHAPES-EGEMEN-1216.tsv` (490 satır, B-EMRELIC-1216-5): Ege adaları 1912-23, Vonitsa,
Lado (Gondokoro/Yei) 1910, Cimma/Asâyita 1936, Fort Nascopie, Maucatar.

### E. Bekleyen hat/sınır dalları (`git cherry`, main'de görünmeyen) — KASA kuyruğu, dokunulmadı

`mac-hat-erken-{bati,osmanli,asya,amerika}-1216`, `emrelic-hat-ters-1216-3/-3b`, `hat-eksik-1216`,
`umit-hat-1217`, `himaye-hat-1217` (Emre onayı), `mac-sinir-dayanak-1215b/c`. Bir kısmı başka adla
girmiş olabilir; ölçülmedi.

### F. Hat olarak hiç yazılmamış (açık borçlar)

B-MAC-1216-HATAVR-1 (9 Avrupa hattı), B-EMRELIC-1216-3 (1886-1920), B-EMRELIC-1217-3 (13 hat),
B-EMRELIC-1217-12, B-EMRELIC-1217-14, D-KASA-HAT-OZET-1217.
