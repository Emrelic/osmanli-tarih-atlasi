# Kaynak turu 4 — küçük grup, ZORUNLU OKUMA (AJAN-BRIFI-2 ve -3'ün üstüne)

Önce AJAN-BRIFI-2.md ve AJAN-BRIFI-3.md'yi oku; geçerlidir. Önceki turlar başarısızdı: ajanlar çoğu kaydı
genel bilgiye ya da Vikipedi'ye dayandırdı. Bu turda **grubun küçük (~10 kayıt)**: her kayda yeterli zaman ayır.

Girdi: `kuyruk4_T<N>.json`; her kayıtta `onceki_hukum` (önceki turun GENEL BİLGİYE dayanan, KAYNAKSIZ ön hükmü) var. O hükmü doğrulamaya
ya da çürütmeye çalış; ona güvenme, onu doğru kabul etme. Çıktı: `sonuc4_T<N>.json` (aynı şema, `okuma_kaniti`, `fetch_sayisi` zorunlu).

**Kaynak kabul kuralı (bu turda sıkı):**
- `durum: okundu` YALNIZ şunlardan biri sayfa metninden okunmuşsa: TDV maddesi; TTK/Belleten/İSAM/DergiPark/YÖK/akademik yayınevi monografisi
  veya hakemli dergi makalesi (HTML ya da metin çıkarılabilen PDF); üniversite/akademik arşiv yayını; yabancı hakemli kaynak (JSTOR açık sayfa, Cambridge/Oxford açık bölüm,
  Persée, HAL, Iranica metni açılırsa). **Vikipedi, Wikisource/EB1911, Britannica özeti, EBSCO "research starter", worldhistory.org, popüler site = `okundu` DEĞİL** (`ozet` yaz).
- `okuma_kaniti`: açtığın URL + sayfadaki ilgili cümlenin kendi cümlelerinle özeti + o cümlenin hangi tarih/yeri söylediği. Sayfa ilgili yeri söylemiyorsa bunu yaz (`durum` `ozet`/`bulunamadi`).
- 403/404/boş sayfa: `okunamadi` yaz, User-Agent değiştirme, **hemen başka akademik kaynağa geç** (aynı olguyu veren ikinci URL). Her kayıt için en az iki farklı kaynak dene (TDV + biri), biri okunsa bile ikincisini ara; çift teyit varsa `neden`e "çift teyit" yaz.
- TDV'de madde yoksa: DergiPark makale ara (WebSearch "site:dergipark.org.tr <konu>"), sonra TTK/İSAM/YÖK, sonra yabancı akademik. Gerçekten bulamazsan `bulunamadi`; denemediysen `denenmedi` (bu turda kabul edilmez).
- Çıktıyı yazdıktan sonra `py -I -c` ile ayrıştırıp kayıt sayısını doğrula; bash heredoc kullanma (kanca engeller): JSON'u Write ile yaz.
- Raporda dürüst say: kaç kayıt `okundu` (yukarıdaki sıkı tanımla), kaç `ozet`, kaç `okunamadi`/`bulunamadi`, toplam gerçek WebFetch/WebSearch sayısı, hangi kaynaklar 403 verdi.
- Başka bir ajanın dosyasını/betiğini ÇALIŞTIRMA; betiğini kendi adınla scratchpad'e yaz.
