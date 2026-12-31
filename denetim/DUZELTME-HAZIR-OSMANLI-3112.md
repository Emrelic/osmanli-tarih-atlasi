# Osmanlı düzeltmeye hazır paket — EMRELIC, 31.12.2026 (veri değişmedi)

- `DUZELTME-HAZIR-OSMANLI-3112.tsv`: 566 satır (karar: METIN 338, KARAR 157, TEK KAYNAK 71). 8 satırda `uyari` sütununda "elle" notu var.
- `GEZI-METIN-OSMANLI-SINAMA-3112.tsv`: her bulgunun kararı, gerekçesi, dayanağı.
- `DUZELTME-OSMANLI-YERLESIM-ONERI-3112.tsv`: yerleşim dönemi önerileri (harita verisi).
- `IKIZ-HUKUM-OSMANLI-3112.tsv`: 32 çift → 12 silme, 20 kalsın.
- `SAHIPLIK-TERS-OSMANLI-3112.tsv`: haritada değişen ama metni başka anlatan 58 satır.

## Uygulamadan önce bilinmesi gerekenler
- "KARAR" satırlarının birçoğu **kayıt içi mantığa** dayanır (`dayanak` = kayit ici), iki bağımsız akademik kaynağa değil.
- Canlı TDV bu makineye 403 verdi; TDV yalnız depodaki önbellekten okundu. Bazı akademik sayfalar açılmadı, aşılmadı.
- Ajan kararlarının tamamı ayrıca denetlenmedi; 8 KARAR satırına göz attım. Bazı `yeni` metinler cümle ekliyor (kaynak sütununa bakın).
- `t` değiştiren satırlar harita kırılmasıyla birlikte taşınmalı ve `denetle` ile ölçülmeli.
- Ters yön yalnız Osmanlı'ya geçiş/kayıp (`d:`/`v:`) günlerini ve maddede adı geçen yerleri kapsar; iki yabancı devlet arası değişim (`s:`) ve adı anılmayan yerler ölçülmedi.
