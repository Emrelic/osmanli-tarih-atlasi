# HARİTA 2000 — MOTOR DENEY ÖNERİSİ (D-H2000-1214-9) — YALNIZ ÖNERİ, UYGULANMADI

**Durum:** motor dosyalarına (`uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`) DOKUNULMADI; koşu yapılmadı. Karar ve koşu Emre'nindir (borç D-H2000-1214-9).

## 1. Soru
2000'de atlas karasının %24,6'sı (32,5 M km²) delik. Dalga 0'da ölçüldü: delik içine düşen aday yerleşimlerin çoğu **veride zaten var** (Baotou, Hotan, Mopti…). Hipotez: kök neden **veri değil motor erişimi** (puan halkası 200/300/400 km — `PUAN_HALKA`, `uret_petek.py:7423`; çöl ufku; sınır kısıt kuyruğu 400 km — `SINIR_KISIT_KUYRUK_KM`). Deney bu hipotezi ayırt eder.

## 2. Önerilen tek-devlet deney (en ucuz ayırt edici)
- **Konu:** Çin Tibet/Kuzeybatı dilimi (CShapes Çin deliği 6,14 M km²; en büyük tek parça) — Mali/Sahra ikinci aday.
- **Koşul A (taban):** mevcut motor, 2000-06-15 kesiti, yalnız Çin gövdesi + komşu 4 devlet (Hindistan, Nepal, Moğolistan, Kazakistan; sınır etkisini ayırmak için).
- **Koşul B:** yalnız `PUAN_HALKA` son halkası 400 → 800 km (veya çöl ufku ×2), başka değişiklik yok.
- **Koşul C (kontrol):** halka sabit, Dalga 0'daki 2 noktasız çekirdek (Golmud, Nagçu) *geçici deney verisi* olarak eklenir (repoya GİRMEZ; kaynaklı zincir yazılmadı).
- **Ölçü:** `arac/harita2000_olc.py` aynı betik; Çin IoU (taban 0,466), delik km², sınır p95. B delik ≥%50 kapatıyorsa kök neden motor erişimi; C kapatıyorsa noktasızlık; ikisi de azsa petek emilimi (`__BOSLUK__`) yolu.
- **Bedel:** tam koşu 7–8 saat değil; tek-devlet alt kesit için motor girdisi daraltılırsa dakikalar–saat mertebesi (TAHMİN, ölçülmedi). Makine: MAC (koşu); koşu varken yan iş ≤3 GB kuralı.

## 3. Hat yazımı ile ilişki
Dalga 2 hatları (`data/d_sinirlar_2000.js`, 61 kayıt) yalnız `MOTOR_SINIR_KISIT=1` koşusunda etki eder (`uret_petek.py:559`); delik deneyiyle aynı koşuya konabilir ama **iki değişken aynı anda değiştirilmez** (etkiler ayrışmaz): önce hat koşusu (veri), sonra B/C deneyi.

## 4. Tahmin / ölçülmemiş
Her iyileşme beklentisi TAHMİNDİR; koşu olmadan görünmez. Bu belge Emre onayı olmadan motor/koşu işi başlatmaz.
