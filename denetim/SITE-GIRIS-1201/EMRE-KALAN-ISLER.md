# Girişi tam açmak için Emre'nin kalan işleri (adım adım)

Not: Bu işler hesap/panel işi, ben yapamam. Şifre ve gizli anahtarları sohbete YAZMA; yalnız panele gir.

## 1. SMTP (e-posta doğrulama mektupları) — en önemlisi
Neden: Supabase'in kendi postası saatte çok az mektup yollar; herkes "doğrulama maili gelmedi" der.
1. Tarayıcıda https://supabase.com/dashboard aç, giriş yap, **kronoatlas** projesini seç.
2. Sol menü **Authentication** → **Emails** → **SMTP Settings** → "Enable Custom SMTP".
3. Bir posta servisi seç (ücretsiz katmanı yeter): Brevo ya da Resend. Orada hesap aç, "SMTP" ya da "API anahtarı" bölümünden sunucu adı, port, kullanıcı, parolayı al.
4. Bu bilgileri Supabase'teki kutulara yapıştır (parola yalnız orada kalsın). Sender e-posta: kendi adresin ya da servisin verdiği adres.
5. **Save**. Sonra sitede kendi e-postanla üye ol; mektup gelmeli.
6. Aynı yerde **Email Templates**: "Confirm signup", "Magic Link", "Reset Password" şablonlarını `denetim/GIRIS-KURULUM-1124.md` §3'teki Türkçe metinlerle değiştir.

## 2. Google "Publish app" (Google ile giriş için)
1. https://console.cloud.google.com → giriş yaptığın projeyi seç.
2. Sol menü **APIs & Services** → **OAuth consent screen** (yeni arayüzde "Google Auth Platform → Audience").
3. "Publishing status: Testing" yazıyorsa **Publish app** düğmesine bas, onayla.
4. Bittiğinde bana "Google yayında" de; ben `data/auth_ayar.js`te `google: true` yaparım (tek satır).
Not: Bu yapılana kadar Google düğmesi sitede gizli kalır, kimse bozuk düğme görmez.

## 3. Gizlilik sayfası: [DOLDURULACAK]
1. `gizlilik/index.html` dosyasında "[DOLDURULACAK]" yazan yeri bul (veri sorumlusu: adın ve iletişim e-postan).
2. Bana "gizlilik için adım şu, e-postam şu" yazarsan ben dosyaya işlerim; e-posta sitede herkese açık görünecek, bunu bilerek ver.

## 4. Bunlar bitince
Yayından sonra canlı sitede (kronoatlas.com) sağ üstte "Giriş" düğmesine bas: pencere açılmalı; kendi e-postanla üye ol, gelen mektuptaki bağlantıya tıkla, giriş yap. Çalışmazsa ekran görüntüsünü gönder.
