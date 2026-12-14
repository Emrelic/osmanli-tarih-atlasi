# EK OKUMA — DEVRİM/DARBE/REFORM kartı: alt ajan brifi (14.12.2026)

Çalışma dizini (yalnız burada çalış): /Users/emregokmen/Documents/GitHub/osmanli-tarih-atlasi/.claude/worktrees/ek-okuma-devrim-1214-14ec18
Önce `CLAUDE.md`nin "Kaynak kuralı" ve "Veri kuralları" bölümlerini oku. Örnek kart biçimi: `data/ekokuma_onem_roma_1214.js` (ilk 2 kartı oku, tamamını okuma).
Kural: heredoc/backtick/sed yok; dosyayı Write ile yaz. Tarih uydurma yasak. Vikipedi tek dayanak olamaz (yalnız yön bulmak için). Forum/blog/popüler tarih sitesi/YZ metni kullanılmaz.

## Kart biçimi (JS nesnesi; dosya `window.EKOKUMA_DEVRIM_<A|B>_1214 = [ ... ];`)
Alanlar: `id` (benzersiz, `devrim-<bolge>-<yil>-<kisa-ad>`), `tur:"tartisma"`, `yayin_adayi:false` (yalnız TEK bağımsız akademik kaynak okunabildiyse; ≥2 bağımsız kaynak okunduysa bu alanı HİÇ yazma), `baslik`, `olay:["<GÜN>|<madde başlığından kelime>"]` (verilen gün ve başlık aynen), `kisa` (1-2 cümle), `metin` (150-260 kelime, Türkçe, düz, süssüz; taraf tutma yok), `kesinlik:"tartismali"|"kismen"|"kesin"`, `kaynak` (okunan her kaynak: yazar, başlık, dergi/yayınevi, yıl, sayfa/bölüm; ` · ` ile ayır), `ic_not` (okunmayan/erişilemeyen kaynakları "okunmadı" diye say; çelişen iddialar; yapılan seçimler; TDV okunduysa/okunmadıysa söyle; "okunmadı" ile "bulunamadı"yı ayır), ve YENİ alan:

`devrim:{ tip:"devrim|darbe|reform|ayaklanma|restorasyon", tip_gerekce:"...", tip_tartismasi:"aynı olay için 'devrim mi darbe mi reform mu' ayrımını kim nasıl yapıyor; her tarafın akademik kaynağıyla, taraf tutmadan", cerceve:"hangi akademik tipoloji ölçütünü uyguladın (Skocpol: toplumsal devrim = devlet ve sınıf yapılarının aynı anda ve aşağıdan gelen sınıf eylemiyle değişmesi; Huntington: hızlı, geniş, şiddetli siyasi-toplumsal değer/kurum/liderlik değişimi; Goldstone: devlet-elit-halk çatışması; Kuran/Tilly vb.) — YALNIZ okuduğun kaynağın kullandığı çerçeveyi yaz, kendi uydurduğun çerçeveyi değil", kim_kime:"hangi taraf kime karşı, hangi toplumsal/siyasi sınıf/grup", rejim_degisti:"evet|hayır|kismen: ne değişti, ne değişmedi", sonuc:"kısa vadeli ve uzun vadeli sonuçlar", kalicilik:"düzen ne kadar yaşadı/geri alındı mı" }`

## Kaynak kuralı (kritik)
- Kart başına ≥2 BAĞIMSIZ (biri ötekinin kopyası/özeti olmayan) akademik kaynak AÇIP OKU (WebFetch/web-fetch ajanı, archive.org, DergiPark, JSTOR açık önizleme, Cambridge/Oxford/Brill açık erişim, ülkenin kendi akademik kaynağı). Çok dilli kaynak tercih et (konunun kendi dili + İngilizce). Okuyamadığını (paywall, 403, yalnız özet) "okunmadı" yaz, kaynak listesine sayma; yalnız özet/inceleme (review) okunduysa bunu söyle.
- Gün/tarih: atlas günü (olay alanı) kaynakla çelişirse düzeltme, `ic_not`ta çelişkiyi iki kaynağıyla yaz; atlas dayanak değildir.
- Siyasi hassas konularda (Ekim 1917, Meiji, Xinhai, Arap isyanı vb.) her tarafın akademik kaynağı: ör. liberal-revizyonist, Marksist-sosyal tarihçi, ülkenin kendi resmî tarihyazımı; birini "doğru" ilan etme; ağır sözcük yok.
- Alıntı yok (en çok 15 kelimelik tek kısa alıntı); kaynağı kendi cümlenle özetle.
- Okuduğun sayfa/bölümü `kaynak:`a yaz. Okumadığın sayfa numarasını UYDURMA.

## Çıktı
Dosyayı Write ile yaz, sonra `node -e "global.window={};require('./<dosya>');console.log(window.<AD>.length)"` ile sözdizimini sına (hata varsa düzelt). Rapor ≤12 satır: kart başına: id, okunan kaynaklar (sayı), yayin_adayi durumu, okunmayanlar. Commit ETME, push ETME.
