# Ziyaretçi günlüğü + yönetim paneli — KARAR (Emre, 23-24 Kasım 2026)

Kaynak: Emre ile bu oturumdaki konuşma. Konu: BORC-DEFTERI A21.

## Kararlar
1. **Kapsam: B + C birlikte.**
   - B: giriş yapmayanlar da izlenir; tarayıcıda üretilen rastgele takma numara (localStorage) ile.
     **IP, ad, e-posta, telefon, makine adı SAKLANMAZ.** Çerez silinirse ya da başka tarayıcıdan gelinirse yeni kişi sayılır.
   - C: giriş yapanlar (üyelik/forum hesabı) kullanıcı adıyla izlenir ve istatistiğe girer (giriş altyapısı
     `giris-altyapi` oturumundan; aynı Supabase projesi `kronoatlas`).
   - D (IP + cihaz parmak izi) YAPILMAYACAK (kişisel veri, doğruluğu düşük).
2. **Yönetim paneli:** yalnız Emre (yönetici rolü). Ayrı sayfa `yonetim/`; ana sitenin açılışına yük bindirmez.
   Rol `profiller.rol = 'yonetici'` (forum_f1.sql); Emre'nin hesabına elle atanır.
3. **Saklama: 12 ay.** Ayrıntılı olay kaydı 12 aydan sonra silinir (günlük toplu özet kalabilir; kişi numarası içermez).
4. **Bildirim:** ilk açılışta kısa çerez/istatistik bildirimi. Emre "kabul et bildirimi" dedi; hukuken sağlam olması için
   **Kabul / Reddet** iki düğmeli yapılacak: Reddedenin hiçbir şeyi (numara, olay) kaydedilmez. Gizlilik sayfasına link,
   silme/itiraz yolu (kendi numarasını "verilerimi sil" ile siler).
5. **Ölçülecek olaylar (öneri listesinin hepsi):** açılış, kronoloji/sayfa seçimi, kronolojide kalma süresi, oynatma,
   uçuş kipi, dil, cihaz türü, kaba ülke (şehir YOK). Ülke sunucu tarafında IP'den türetilir, ham IP yazılmaz.
6. **Hizmet:** mevcut Supabase ücretsiz katmanı (500 MB). Olaylar tarayıcıda biriktirilip toplu gönderilir
   (`sendBeacon`). Ölçülmedi: gerçek trafikte doluluk; gerekirse eski ayrıntı özetlenip silinir.
7. **Güvenlik:** tablolarda RLS: herkes yalnız EKLER, yalnız yönetici OKUR. `service_role` anahtarı repoya yazılmaz.

## Uygulama sırası
1. Tablo şeması + toplama istemcisi iskeleti + kurulum rehberi (karar-bağımsız hazırlık).
2. Çerez bildirimi + toplama istemcisi (geç yüklenir, 21 dil çevirisi).
3. `yonetim/` paneli.
4. Gizlilik metni eki (saklama, takma numara, silme yolu).

## Açık
- **Giriş sağlayıcıları ilerleme (24 Kasım):** Supabase: SQL (auth_f2) çalıştı, Site URL + 4 yönlendirme adresi, şifre ≥10,
  Google = ENABLED. Google Cloud hesabı `iletisim.kronoatlas@gmail.com`, proje KRONOATLAS (`tribal-bay-515611-g2`),
  OAuth istemcisi oluşturuldu (secret yalnız Supabase'de). **Google "Publish app" BEKLİYOR:** Branding sayfasında gizlilik
  politikası adresi (`https://kronoatlas.com/gizlilik/`, giris-altyapi dalında, main'de YOK) + yetkili alan adı gerekiyor;
  test kipinde yalnız eklenen test kullanıcıları girer. Sıra: gizlilik sayfası yayına inince Branding'i doldur, Publish.
  Microsoft (Azure): Entra uygulaması KRONOATLAS (Client ID 34bed9dd-6a45-4a9b-85eb-ea7bb1d7fff3), secret 730 gün,
  **BİTİŞ 22.11.2028 — takvime yaz**, dolunca Microsoft girişi durur; Supabase Azure = ENABLED. Meta henüz yapılmadı. SMTP + e-posta şablonları yapılmadı (şablon düzenleme SMTP ister).
- **Alan adı e-postası (Emre, 24 Kasım):** `iletisim@kronoatlas.com` açılacak; gelen posta Gmail'e yönlenecek
  (Cloudflare Email Routing ya da benzeri), giden için SMTP (Resend/Brevo, SPF+DKIM). Sıra: önce giriş sağlayıcıları
  (Google/Microsoft/Meta), SONRA bu. Ölçülmedi: `kronoatlas.com` alan adının alındığı firma ve DNS'in yönetildiği yer.
  Geçici adres: `iletisim.kronoatlas@gmail.com` (Google destek e-postası, gizlilik sayfası). Geçişte Google destek adresi,
  Supabase SMTP gönderen adı ve gizlilik sayfası değişir.
- Meta/Google/Azure (Microsoft) girişi: `denetim/GIRIS-KURULUM-1124.md` (giris-altyapi dalı) — Emre'nin tıklamaları.

## Ek karar (Emre, 11 Aralık 2026): B, kişi kartları
- Emre seçti: kendi sistemimiz genişletilir; panelde kişi listesi ve kişi kartı olur. Parmak izi yine yok.
- Emre ayrıca cevaplamadı, önerilen varsayılan uygulandı: üye e-postası yalnız kişi kartında (hesaptan okunur,
  günlüğe yazılmaz); tıklama devlet/şehir/düğme adı düzeyinde, koordinat yok; telefon modeli alınmaz.
- 1. aşama (bu commit): ziyaret = 30 dk arayla bölünen olay dizisi; süre parçaların toplamı (eski "ortalama kalma"
  60 sn'yi geçemiyordu); dönen kişi, sıklık, `ziyaret_kisiler()`, `ziyaret_kisi()`.
  Emre `supabase/gunluk_g1.sql`i 11 Aralık 2026'da Supabase'te yeniden koşturdu ("Success").
- 2. aşama (yazıldı 11 Aralık 2026, dal `ziyaretci-tiklama-1211`; Emre: "2. aşamaya başla"): izin bildirimi ve gizlilik §8 genişledi,
  29 dile çevrildi; onay sürümlü (`ka_cerez_surum` = 2, eski "Kabul" yeniden sorulur, cevap gelene kadar kayıt yok); tarayıcı ve
  işletim sistemi adı (sürümsüz); `tik` olayı: `harita|<devlet>|<şehir>` ya da `dugme|<kimlik>` (koordinat ve düğme yazısı yok).
  `supabase/gunluk_g1.sql`in 2. aşama hâli 11 Aralık 2026'da Supabase'te (yeni biçimli `ziyaret_kaydet` çağrısı 204 döndü).
- 3. aşama (yazıldı 11 Aralık 2026, dal `ziyaretci-hata-kaynak-1211`; Emre: "3. aşamaya başla"): onay sürümü 3 (metne bir cümle
  eklendi, 29 dil; gizlilik §8'e üç satır). `kaynak`: yalnız alan adı, `dogrudan` ya da `etiket:<utm_source>`, sekme başına bir kez.
  `bosarama`: yalnız SONUÇ VERMEYEN arama (şehir, kronoloji, devlet seçici, kaynakça, anlaşılmayan tarih), en çok 60 karakter;
  "@" ya da 7+ rakam taşıyan metin tarayıcıda elenir. `hata`: yalnız kendi dosyalarımız, ileti + dosya + satır, adres/e-posta silinir,
  sayfa başına en çok 10; `js/ziyaret.js` son betik olduğu ve izin beklediği için açılıştaki hatalar YAKALANMAZ.
  Üye olma oranı = dönem başında üye olmayan, istatistiğe izin vermiş kişilerden hesap açanlar; yeni hesap sayısı herkesi kapsar.
  `supabase/gunluk_g1.sql`in 3. aşama hâli henüz Supabase'te koşturulmadı (koşmadan yayına girerse yeni olaylar sessizce atlanır).

## Ek (31 Aralık 2026): yöneticinin kendi cihazları
- Emre: "bu cihazlardan girişlerin benim tarafımdan tanınabilmesi için bunlara özel bir nickname olarak cihaz isimlerini yazalım".
- Yeni tablo `yonetici_cihazlari` (`supabase/gunluk_g2_cihaz.sql`): takma numara → ad. Yalnız yönetici okur ve yazar.
  Ziyaretçiden yeni veri toplanmaz; izin metni, gizlilik §8 ve `IZIN_SURUM` değişmedi.
- `yonetim/`: "Bu tarayıcı" kutusu, listede ve kartta ad verme/kaldırma, "Benim cihazlarım" / "Ötekiler" süzgeci,
  "Kendi cihazlarım hariç" sayıları (kişi listesinden, en çok 1000 kişi). Tablo yokken sayfa eskisi gibi çalışır.
- Yalnız yöneticinin kendi cihazları içindir: başka üyenin hesabına bağlı numarada ad verme düğmesi çıkmaz.
- SQL henüz Supabase'te koşturulmadı. Yeni veri toplama seçenekleri: `denetim/ZIYARETCI-TANIMA-ONERI-3112.md`.

## Ek (31 Aralık 2026): 4. aşama, yaklaşık şehir + ekran sınıfı (yazıldı, YAYINA HAZIR DEĞİL)
- Emre, genel koordinatör ekranında: "evet şehir bilgisini ekleyelim senin önerilerime göre yapalım" (koordinatör aktardı).
  24 Kasım kararındaki "şehir YOK" bununla değişti; IP saklama, parmak izi, semt, konum izni, telefon modeli yine yok.
- `IZIN_SURUM` 4: eski "Kabul"ler yeniden sorulur. Sunucu şehri yalnız `p_ekran` gönderen yeni sayfadan yazar;
  önbellekteki eski sayfanın izni şehri kapsamadığı için ondan yazılmaz.
- Şehir `ziyaret_sehir_bul()` içinde `cf-ipcity` başlığından okunur. **Bu başlığın Supabase'e geldiği ÖLÇÜLMEDİ**; Cloudflare
  onu yalnız site sahibi "visitor location headers" ayarını açarsa ekler, `supabase.co` için ayar bizde değildir.
  Ölçüm: `supabase/olcum_sehir_basligi.sql` (Emre bir kez çalıştırır). Başlık gelmiyorsa bu dal yayına alınmaz, yoksa
  hiç toplanamayan bir veri için herkese yeniden izin sorulur.
- **ÖLÇÜLDÜ (31 Aralık 2026, Mac'ten anon çağrı; işlevi Emre kurdu): `cf-ipcity` GELMİYOR.** Gelenler: `cf-ipcountry` (TR),
  `cf-connecting-ip`, `x-forwarded-for`, `sb-forwarded-for`. Yani bu dal bugünkü hâliyle şehri hep boş yazar; yayına alınmaz.
- Başlık gelmediği için yollar: (a) Supabase içinde yerel IP-şehir tablosu, yalnız Türkiye satırları: IP dışarı gitmez; tablonun boyutu,
  lisansı ve isabeti ölçülmedi, ayda bir elle yenilenir. (b) Emre'nin Cloudflare hesabında küçük bir Worker: kolay, ama
  ziyaretçinin tarayıcısı ayrıca Cloudflare'e bağlanır; Emre'nin açık onayı gerekir. (c) ipinfo gibi hizmete IP göndermek: YAPILMAZ.
- **Yerel tablo ölçümü (31 Aralık 2026, Mac; Emre indirmeyi onayladı):** DB-IP City Lite 2026-12 (CC BY 4.0, sonucu gösteren sayfada
  db-ip.com bağlantısı şart; 85 MB, 7.524.275 satır). Türkiye: 45.593 IPv4 + 10.391 IPv6 satır; ile göre birleştirilince
  30.379 + 7.827 aralık, yani boyut sorun değil. "Şehir" sütunu İstanbul'da çoğunlukla İLÇE/SEMT verir (Esenyurt, Beyoğlu, Acıbadem…):
  semt alınmayacağı için kullanılırsa yalnız **il** sütunu alınmalı. Türkiye IPv4 adreslerinin %54,5'i İstanbul görünüyor;
  İstanbul dışındakilerin de İstanbul çıkması beklenir (isabet ölçülmedi). Bu Mac'in bağlantısı: İstanbul, doğruluğu Emre'ye soruldu.
  Supabase'e hiçbir şey yüklenmedi.
- **İki bağlantıda sınandı (31 Aralık 2026):** sabit internet ve Samsung'un mobil erişim noktası (IPv4 + IPv6) → ikisi de İstanbul;
  Emre: Mac İstanbul'da, yani il düzeyinde 2/2 doğru. İstanbul dışında SINANMADI. Emre'den beklenen: il eklensin mi, vazgeçilsin mi.
- **Emre seçti (31 Aralık 2026, kendi ekranında): "Şimdi ekle".** Uygulanan: Supabase içinde `ip_il` tablosu, yalnız Türkiye, yalnız il
  (`arac/uret_ip_il.py`; DB-IP bağlantısı `yonetim/` altında). Yukarıdaki `cf-ipcity` yolu ve "şehir" alanı kaldırıldı, alan adı `il`.
  Sıra: ① metinleri Emre onaylar ② izin cümlesi 34 dile çevrilir ③ Emre `gunluk_g1.sql`i koşar ④ `ip_il` CSV'si yüklenir ⑤ yayın.
  SQL koşmadan yayına girerse kayıt sürer (404'te eski biçimle yeniden dener) ama il ve ekran sınıfı yazılmaz.
