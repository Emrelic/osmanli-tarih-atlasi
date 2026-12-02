# ÇELİŞKİ DEFTERİ

Kuruluş: 2 Aralık 2026 (Emre'nin emri). Amaç: kaynakların birbiriyle çelişen iddiaları (tarih, olay,
sahip, ad…) tek yerde tutulsun, hakemli araştırma durumu görünsün, **hakem sonucu çıkan konu bir daha
araştırılmasın.** Borç defterinin (`BORC-DEFTERI.md`) kardeşidir; Emre'den bekleyen karar orada, kaynak
çelişkisi burada tutulur.

## Kural (bütün makineler, bütün oturumlar)

1. Bir oturum iki kaynağın aynı olguda çeliştiğini görünce satırı **hemen** ("tık diye") yazar.
   Karar kuralı CLAUDE.md "Hakemli karar" maddesindedir (bağımsız ≥2 akademik kaynak TDV'ye karşı aynı
   günü verirse o gün; eşit/teyitsiz ise TDV günü kalır; okunamayan kaynak sayılmaz).
2. Yazım yolu: oturum MAC oturumuna (MACBOOK AIR 29 KASIM) **`ÇELİŞKİ:`** önekli `SendMessage`
   gönderir; MAC ilgili bölüme işler. MAC ulaşılamazsa oturum satırı kendi worktree'sinde ekler (yalnız
   kendi satırı) ve dalı kapıya yönlendirir (sormadan).
3. Satır biçimi: `| No | Tarih | Oturum | Konu | Kaynaklar | Çelişen iddialar | Hakemli araştırma durumu | Karar |`
   - **Kaynaklar:** ad, yazar, yıl, sayfa/URL. **Tarih:** satırın açıldığı gün.
   - **Çelişen iddialar:** her kaynağın ne dediği (gün/yıl/kişi), yan yana.
   - **Hakemli araştırma durumu:** ARAŞTIRILMADI · SÜRÜYOR · HAKEM SONUCU VAR · TEYİTSİZ KALDI.
4. **Hakem sonucu çıkınca satır Kapalı bölümüne taşınır** (karar + teyit edenler + gerekçe + commit).
   Kapalı bir konu **bir daha araştırılmaz**; yeni kaynak çıkarsa yalnız o kaynak Kapalı satırın
   karşısına yazılıp tek karşılaştırma yapılır.
5. Karar atlas verisine de işlenir: `ic_not`ta çelişen kaynaklar + teyit edenler + seçilen değer (CLAUDE.md).
6. Defter `main`e yalnız KASA kapısından girer.

## Açık çelişkiler

| No | Tarih | Oturum | Konu | Kaynaklar | Çelişen iddialar | Hakemli araştırma durumu | Karar |
|---|---|---|---|---|---|---|---|
| Ç1 | 19.11 | LAB 19 (borç A4'ten taşındı) | Batum ele geçirilişi | TDV (iki ayrı madde) | biri XV. yy sonu, öteki 1520-21 | ARAŞTIRILMADI (üçüncü/dördüncü kaynak aranmadı) | Bekliyor |

## Kapalı çelişkiler (hakem sonucu çıktı — tekrar araştırılmaz)

| No | Kapanış | Konu | Kaynaklar | Karar ve gerekçe | Kanıt (commit/dal) |
|---|---|---|---|---|---|
| Ç2 | 19.11 | Maskat'tan Portekizlilerin çıkarılışı | TDV 'Maskat' (1630) ↔ Iranica (Cunha 2009) + EB 1911 'Muscat' (1650) | YIL 1650 (borç A8: EMRELİC 19, Emre'nin "üçüncü kaynaklara danış" emriyle). GÜN teyitsiz → borç C24 | BORC-DEFTERI A8 |
