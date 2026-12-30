# KAYNAK TEMİZLİĞİ (30 Aralık 2026, dal kaynak-temizlik-3012)

## 1. Başlıklı istekler
- 30.12 gecesinden itibaren 33 kayıt (ilk iletideki "29" yanlıştı: o, açılmayan adres sayısıydı). 76 eski kayıt incelenmedi (borç).
- 33 kaydın hemen hepsinde gerçek başlıklı istek var (curl/urllib). İstisna a598e67f: yalnız 127.0.0.1'e yerel başsız Chrome. cd826906 (koordinatör) yalnız 10 kök adresin erişimini yokladı.
- Çıkarılan 913 adresin hepsi düz curl ile birer kez istendi (TDV/Iranica hariç). 254'i kullanılabilir metin vermedi: 404: 78 · 403: 58 · 200 ama robot/bos/madde yok: 54 · 000: 37 · 500: 8 · 503: 5 · 401: 4 · 202: 3 · 410: 3 · 400: 2 · 502: 2. Bunların bir kısmı tahmin edilmiş ya da kesik adrestir.
- Metni yalnız başlıkla alınmış ve veride atıf bulunan iki yer: Tarki 1747 dilimi, Waimea (Kauai). Eşleme adres dizgesiyle yapıldı; adresi yazılmamış atıflar yakalanmaz.
- TDV/Iranica'ya başlıkla gidenler ve açık işler: BORC-DEFTERI.md B-KAYNAK-TEMIZLIK-3012-1…11.

## 2. encyclopedia.com / JewishGen
- 40 satırda atıf değişti ya da beyan yazıldı; bunun içinde Huda atıfları (m-029886, m-018516, iki Surakarta dilimi) açılan UII metnine çevrildi. Tarih, sahip ve madde metni değişmedi.
- Bu oturumda yeniden açılmayan, atlastaki "okundu" kaydından alınan alıntılar: m-025896 (Deutsche Biographie), yeni-granada-valiligi (Ruigómez), m-012693 (VLE).
- Tek dayanağı kalmayan: m-024973 Karadağ 1516 (beyan). Yalnız yıl okunanlar borçta.
- Płock 7 dilimin JewishGen atıfları (tek dayanak) bu dalda yok; yedek kaynak borçta.
- "Bamburgh": encyclopedia.com atfı yalnız eski bit-yasayan3 metninde vardı; birlesik9’da kayıt English Heritage ve Treccani’ye dayanıyor. DÜZELTME: "bu atıf yayında" bilgisi yanlıştı, yapılacak iş yok.

## 3. Ek (30 Aralık 2026 akşam)
- TDV/Iranica’ya dayanan kayıtlar: denetim/TDV-YENIDEN-OKU-3112.tsv (siteye istek atılmadı; ajan kaydı, commit ve atıf eşlendi).
- Płock ve Waimea atıfları: denetim/KAYNAK-TEMIZLIK-BIRLESIK9-3012.patch (taban origin/birlesik9-3012, `git apply`; yalnız kaynak/ic_not).
- Andrusovo: m-025806 1667-02-09’a taşındı; m-012691, m-012693, m-012694 silindi, bilgileri m-012696’ya geçti (ic_not_birlesim). m-012697 ayrı kaldı.
