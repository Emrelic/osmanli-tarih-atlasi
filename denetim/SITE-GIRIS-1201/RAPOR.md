# Site girişi — mevcut durum (1 Aralık 2026)

Ölçülen ağaç: `origin/main` (worktree `site-giris`) + canlı `kronoatlas.com` HTTP kontrolü.

## Bulgu özeti
Sitede giriş / üye ol altyapısı **kodda var ama kapalı**: `data/auth_ayar.js` içinde `url` ve `anonAnahtar` **boş**.

| Ölçüm | Sonuç |
|---|---|
| `js/auth.js` (657 satır, Supabase Auth: e-posta+şifre, sihirli bağlantı/kod, şifre sıfırlama, Google/Microsoft/Facebook bayraklı, Turnstile, KVKK rızası, hesap silme) | `origin/main`de VAR; canlıda 200 |
| `data/auth_ayar.js` canlıda | 200; `url: ""`, `anonAnahtar: ""`; `saglayicilar` hepsi `false`; `turnstileSiteKey` boş |
| `index.html` bu betikleri yüklüyor mu | Evet (`auth_ayar.js`, `auth.js`, `auth.css`) — canlı HTML'de doğrulandı |
| Beklenen davranış (kod okumasıyla) | "Giriş" düğmesi açılır, "henüz yapılandırılmadı" der, ağ isteği atmaz |
| Düğme/pencere tarayıcıda denendi mi | **Hayır** — bkz. BORÇ |
| Yerel kopyada deneme | Yapılamadı: önizleme sunucusu klasöre erişemedi (`PermissionError: Operation not permitted`) |

## Kodun beklediği ama kurulmamış olan (denetim/GIRIS-KURULUM-1124.md)
- Supabase projesi `kronoatlas` (forumla AYNI) var; `supabase/auth_f2.sql` koşturuldu (24 Kasım notu).
- **Bekleyen:** SMTP + Türkçe e-posta şablonları, `auth_ayar.js`e `url`/`anonAnahtar` geri yazımı (iki değer herkese açık; rehberde yazılı, `forum/ayar.js` ile aynı), Google "Publish", Meta "Live", Edge Function `kullanici-girisi`, Turnstile, gizlilik sayfasında `[DOLDURULACAK]` veri sorumlusu.

## Başka "giriş" olarak ne var (karıştırılmasın)
- **Geliştirici kipi** (`?gelistirici=1`, `js/gelistirici.js`): giriş değil; Emre'nin GitHub token'ı (`atlas_gh_token`, tarayıcıda) ile not yazma. Yalnız depo sahibinin token'ı kabul edilir.
- **Ziyaretçi günlüğü** (`js/ziyaret.js`): rastgele takma numara; hesap değil.
- **Forum** (`forum/`): Supabase oturumunu kullanır; ana sitedeki üyelikle aynı proje.

## BORÇ
- BORÇ: Giriş penceresi tarayıcıda denenmedi. Canlı sayfa `readyState: loading`de takıldı (pane gizli), `AUTH_AYAR` tanımsız göründü; yerel sunucu da açılamadı. "Çalışıyor/çalışmıyor" ölçülmedi.
- BORÇ: Emre'den cevap bekleyen karar — giriş neden gerekli, hangi sağlayıcı, `url`/`anonAnahtar` yazılsın mı. (Cevaplandı: aşağıdaki "Yapılan".)

## Yapılan (Emre kararı, 1 Aralık: "Hazır sistemi aç"; yöntemler: e-posta+şifre, e-posta bağlantı/kod, Google)
- `data/auth_ayar.js`: `url` ve `anonAnahtar` yazıldı (forum/ayar.js ile aynı, herkese açık değerler) + `surum_damgala`. Gizli anahtar yok.
- Google bayrağı **false bırakıldı**: rehbere göre Google uygulaması "Publish" edilmeden yalnız test kullanıcıları girebilir. Publish olunca tek satır (`saglayicilar.google: true`).
- E-posta+şifre ve bağlantı/kod dış hesap istemez; ama Supabase'in yerleşik postası saatte çok az mektup yollar (SMTP bekliyor).
- Tarayıcı denemesi YAPILAMADI: yerel sunucu başlatılamadı (macOS izni), `file://` önizleme betik çalıştırmıyor. Push sonrası canlıda denenecek.
