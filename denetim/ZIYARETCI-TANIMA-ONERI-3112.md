# Ziyaretçiyi daha iyi tanımak: ne eklenebilir? (öneri, 31 Aralık 2026)

Emre'nin sorusu: ziyaretçi hakkında daha fazla ne bilinebilir?
Bu belge yalnız öneridir. Kod yazılmadı; Emre seçmeden yeni veri toplanmaz.

> **Sonuç (31 Aralık 2026):** Emre yaklaşık şehri istedi; ekran sınıfıyla birlikte ayrı dalda yazıldı.
> Ayrıntı ve bekleyen ölçüm: `denetim/YONETIM-KARAR-1124.md`, "4. aşama". Aşağısı seçimden önceki öneridir.

## Kısa cevap

**Şimdilik hiçbir şey eklemeyelim.** "Bu ben miyim, yabancı mı?" sorusunu yeni eklenen cihaz adları çözer:
kendi cihazlarınız adlanınca "Ötekiler" listesinde sizin olmayan ya da daha tanıtmadığınız tarayıcılar kalır.
Bunun için ziyaretçiden yeni veri almak gerekmez.

İki hafta sonra "Ötekiler" listesi yetmezse tek aday **yaklaşık il**dir. Hepsini birden eklemek önerilmez.

## Bugün ne toplanıyor (yalnız "Kabul" diyenden)

- Tarayıcıda üretilen rastgele numara; ülke (iki harf); cihaz türü; tarayıcı ve işletim sistemi adı (sürümsüz); dil.
- Baktığı madde, haritada tıkladığı devlet/şehir, bastığı düğme, kalma süresi, geldiği sitenin alan adı,
  sonuç vermeyen aramalar, sayfa hataları.
- Giriş yaptıysa üye hesabı.
- Toplanmayanlar: IP, şehir, makine adı, telefon modeli, sürümler, parmak izi. Gizlilik metni bunu söz veriyor.

Kaynak: `js/ziyaret.js`, `supabase/gunluk_g1.sql`, `gizlilik/index.html` §8.

## Neler eklenebilir?

| Aday | Ne kadar doğru? | Kişiyi ele verme riski | Öneri |
|---|---|---|---|
| **Ekran boyutu sınıfı** (küçük / orta / büyük) | Yüksek. Aynı boy ekranları ayırmaz. | Düşük; tam piksel ölçüsü alınırsa artar. | Yalnız tasarım için gerekirse. Yabancıyı ayırmaz. |
| **Tarayıcı ana sürümü** (ör. Chrome 14x) | Yüksek; ama çoğu kişi aynı güncel sürümdedir ve sürüm sık değişir. | Düşük-orta. | Yalnız hata ayıklarken işe yarar. Şimdi gerek yok. |
| **İşletim sistemi sürümü** | Düşük-orta. Tarayıcılar gerçek sürümü çoğunlukla gizler; Windows 10 ile 11 olağan yoldan ayrılmaz. | Orta. | Hayır. |
| **Telefon modeli** (ör. Samsung SM-…) | Android'de Chrome, Edge ve Samsung Internet'te çoğunlukla alınır; iPhone'da ve Firefox'ta alınmaz. | Orta-yüksek: seyrek bir model, ülke ve dille birleşince tek kişiyi gösterebilir. | Hayır. Kendi telefonunuzu cihaz adı zaten tanır. |
| **Yaklaşık il / şehir** | Orta-düşük. İnternet adresinden tahmin edilir; cep telefonu bağlantısında ve VPN'de sık sık başka il çıkar. | Yüksek: az ziyaretçili bir ilde tek kişiyi gösterebilir. | Tek gerçek aday; ancak isterseniz ve yalnız **il** düzeyinde. |

İsabet sütunu genel teknik bilgiye dayanan bir değerlendirmedir; kendi sitemizde ölçülmedi.

## Yapılamayan ya da önerilmeyenler

- **Bilgisayar adı (EMRELIC, KASA gibi):** tarayıcı bunu hiçbir siteye vermez.
- **Semt / mahalle:** internet adresinden güvenilir çıkmaz. Konum izni istemek de bir atlas için aşırı olur.
- **Parmak izi** (birçok teknik ayrıntıyı birleştirip kişiyi tanımak): 24 Kasım kararıyla reddedildi, ret sürmeli.
  "Reddet" diyenin ya da verisini silenin yeniden tanınması demektir; izin düzenini boşa çıkarır.
- **Ham IP saklamak:** kişisel veridir, sık değişir, eczanedeki dört bilgisayarı da birbirinden ayırmaz.

## Bir şey eklemenin bedeli

Hangisi seçilirse seçilsin şunlar birlikte değişir:

1. İzin bildiriminin metni ve bütün dillerdeki çevirileri.
2. `gizlilik/index.html` §8. Bugünkü metin şehir, sürüm ve telefon modeli alınmadığını açıkça yazıyor.
3. `js/ziyaret.js` içindeki `IZIN_SURUM`. Artınca **eski "Kabul"ler geçersiz olur**, herkese yeniden sorulur;
   yeniden "Kabul" demeyen ziyaretçi artık kaydedilmez. Yani veri eklerken ziyaretçi kaydı azalabilir.
4. Supabase tablosu (SQL'i yine siz çalıştırırsınız).

KVKK/GDPR yönünden: rastgele numaraya bağlı her ek bilgi kişiyi belirlenebilir kılmaya yaklaştırır. Toplanan veri amaçla
sınırlı olmalıdır; "merak" zayıf, "siteyi hangi illerde okullar kullanıyor" daha savunulabilir bir amaçtır.
Bu bir hukukî görüş değildir; gizlilik metninin hukukî incelemesi de hâlâ bekliyor.

**İl seçilirse ek iş:** Supabase bugün bize yalnız ülke kodunu veriyor. İl için ya araya bir sunucu işlevi ya da bir konum
hizmeti gerekir. Ziyaretçinin IP'si üçüncü bir şirkete gönderilmemeli; il sunucuda bulunup IP hemen atılmalı ve kişi kartında değil,
yalnız toplu listede (ör. en az 5 kişi olan iller) gösterilmelidir. Uygulama yolu denenmedi.

## Emre'nin seçeceği

- **A (önerilen):** yeni veri yok; cihaz adlarıyla iki hafta izle.
- **B:** yalnız il, yalnız toplu listede; izin yeniden sorulur.
- **C:** ekran sınıfı ve tarayıcı ana sürümü; tasarım ve hata ayıklama için, izin yeniden sorulur.
