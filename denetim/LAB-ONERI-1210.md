# LAB önerileri — CSP, Kosova 1389, 3 yanlış tarih (10 Aralık 2026)

Taban `main` 69df9a8fb. **Veriye ve site koduna dokunulmadı**; LAB yalnız bakar, uygulama yazıcı
makinenin (HAVVA) işidir (CLAUDE.md "İş dağıtımı"). Önerilen uygulama dalları: **`csp-1210`** (yalnız
`index.html`) ve B-C veri düzeltmeleri için ayrı bir HAVVA dalı.

## A · CSP (SITE-DENETIM-ONCELIK-1210 madde 1)

### Ölçüm (69df9a8fb; `csp_olc.py`, 35 dosya: index.html, js/*.js, css/*.css)
- Barındırma GitHub Pages (kökte `CNAME`): HTTP üstbilgisi verilemez ⇒ CSP **`<meta http-equiv>`** olur.
  Meta CSP'de `frame-ancestors`, `report-uri`/`report-to` ve `sandbox` çalışmaz.
- Çalışma anında erişilen dış kökenler:

| Köken | Nerede | Yönerge |
|---|---|---|
| `https://unpkg.com` | MapLibre 5.24.0 JS + CSS (SRI'li) | script-src, style-src |
| `https://cdn.jsdelivr.net` | polygon-clipping (SRI'li), supabase-js 2.45.4 (`js/auth.js:14`, SRI'li) | script-src |
| `https://challenges.cloudflare.com` | Turnstile (`js/auth.js:16`) | script-src, frame-src |
| `https://avwiwpzglhkxgabhwcuh.supabase.co` | üyelik (`data/auth_ayar.js:11`) | connect-src |
| `https://api.pwnedpasswords.com` | parola sızıntı denetimi (`js/auth.js:189`) | connect-src |
| `https://api.github.com`, `https://raw.githubusercontent.com` | geliştirici kipi notları (`js/gelistirici.js`) | connect-src |
| `https://server.arcgisonline.com` | fiziki altlık karoları (`js/app.js`, `World_Physical_Map`) | img-src, connect-src |

- Kalıplar: 31 satır içi `<script>` (index.html) · 1 satır içi olay özniteliği · 1 `style=` (html) ·
  4 `innerHTML` içinde `style=` · 199 JS `.style.` ataması (CSP'den etkilenmez) · 11 `data:` URL (css) ·
  2 `blob:` URL · 1 `new Worker("js/cakisma_isci.js")` (aynı köken; içindeki `importScripts`
  işçinin kendi yanıtına bağlıdır, meta CSP'ye değil) · 1 `document.write` (`js/ceviri.js`, aynı köken) ·
  `eval(`/`new Function(` 0.
- `islamansiklopedisi.org.tr` ve `github.com` yalnız bağlantı (gezinme); CSP gerekmez.

### Önerilen meta (1. aşama)
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com https://cdn.jsdelivr.net https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://unpkg.com; img-src 'self' data: blob: https://server.arcgisonline.com; font-src 'self' data:; connect-src 'self' https://server.arcgisonline.com https://avwiwpzglhkxgabhwcuh.supabase.co wss://avwiwpzglhkxgabhwcuh.supabase.co https://api.pwnedpasswords.com https://api.github.com https://raw.githubusercontent.com https://cdn.jsdelivr.net; worker-src 'self' blob:; child-src 'self' blob:; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'">
```
- `<head>`in en başına, ilk `<script>`ten önce konmalı (meta yalnız kendinden sonrasını korur).
- Kazanç (1. aşama): `connect-src` beyaz listesi, geliştirici jetonunun ya da oturumun yabancı sunucuya
  `fetch` ile kaçırılmasını keser; `object-src 'none'`, `base-uri` enjeksiyonu kapanır; yabancı
  kökenden betik yüklenemez. **Sınır:** `'unsafe-inline'` yüzünden enjekte edilen satır içi betik hâlâ
  çalışır; gezinmeyle (`location=`) sızdırma CSP ile kapanmaz.
- 2. aşama (ayrı iş): 31 satır içi betik dış dosyaya ya da SHA-256 karmasına taşınır, `'unsafe-inline'`
  script-src'den kalkar. Satır içi betikler `surum_damgala` ile değişiyorsa karma her yayında yeniden
  hesaplanmalı; o yüzden dış dosyaya taşıma tercih.

### Uygulayıcı için sınama (LAB'da yapılamadı: 0,3 GB boş RAM, tarayıcı açılmadı)
1. `node arac/site_tikla.mjs` + konsolda `Refused to` / `Content Security Policy` sayısı = 0.
2. Elle: harita açılışı (MapLibre işçisi `blob:`), fiziki altlık, çakışma işçisi, üyelik/Turnstile
   penceresi, geliştirici kipi not okuma, dil değiştirme (`document.write` yolu), statik sayfalar.
3. Supabase gerçek zamanlı kanal kullanılmıyor (`.channel(` 0); `wss:` yine de zararsız, kalabilir.
4. MapLibre 5 `unsafe-eval` istememeli; konsolda eval reddi görülürse rapor edilmeli (doğrulanmadı).

## B · Kosova 1389 (m-008898, `data/olaylar.js`)

- **Sorun:** `d:` "Balkan ittifakı Kosova Ovası'nda **kesin yenilgiye uğratıldı**" diyor; sitenin kendi
  `karsi-kosova-1389` kartı "çağdaş kaynakların kimin kazandığını açıkça söylemediğini" yazıyor.
- **Kaynak (okundu, 10.12.2026):** TDV, Feridun Emecen, "Kosova Savaşları" (2002),
  https://islamansiklopedisi.org.tr/kosova-savaslari — birebir:
  «Bazı Sırp kaynaklarında bu savaş büyük bir Sırp zaferi olarak nitelendirilir … Daha temkinli
  olanlar ise savaşın galip ve mağlûbunun bulunmadığı görüşündedir.» · «Lazar'ın da Murad'ın uğradığı
  suikast sonrasında öldürülmüş olduğu açıktır.» · Brankoviç «hem Lazar'ın ölümü hem de ordunun
  bozulması sebebiyle geriye çekilmek durumunda kalmıştır.» · Tarih: «Batı kaynaklarında 15 Haziran
  1389 … eski takvime dayalı olması sebebiyle 28 Haziran'a rastgeldiği üzerinde de durulmaktadır.»
- **Öneri (`d:` ilk cümlesi):** "Knez Lazar önderliğindeki Balkan ittifakıyla Kosova Ovası'nda yapılan
  savaşta iki hükümdar da hayatını kaybetti; Lazar'ın ölümü ve ordunun bozulması üzerine Vuk Brankoviç
  geri çekildi. Osmanlı kaynakları savaşı zafer, bazı Sırp kaynakları Sırp zaferi sayar; temkinli
  tarihçiler açık bir galibi olmadığını söyler (TDV, Emecen)." (Her yargı yukarıdaki TDV alıntılarına
  dayanır; "Osmanlı meydanda kaldı" gibi çıkarım bilerek yazılmadı.)
- "Sırbistan Osmanlı yüksek hâkimiyetine girdi" cümlesi bu TDV maddesinde **okunmadı**; ya kaynağı
  (TDV "Bayezid I" / "Lazar" maddeleri) gösterilmeli ya da cümle "savaşı izleyen yıllarda" diye
  zamanlanmalı.
- `t:"1389-06-15"` kalır (1582 öncesi kaynak günü, Jülyen); `ic_not`a TDV'nin 28 Haziran notu.
- İkinci bağımsız akademik kaynak (ör. N. Malcolm, *Kosovo: A Short History*, 1998, böl. 4)
  **okunmadı**; hakemli karar için HAVVA okumalı. Başlıktaki "şehadeti" terimi ve fetih/işgal yazım
  kuralı ayrı bir editoryal karar (Emre).

## C · 3 yanlış tarih (çapraz denetim 9 Aralık, `lab-capraz-1209:denetim/CAPRAZ-DENETIM-1209.md`)

| # | Dosya/kronoloji | Madde | Şimdi | Öneri | Dayanak (okundu) |
|---|---|---|---|---|---|
| 5 | iran-C | Lutf Ali Han'ın ölümü | 1794-01-01 | **1794-12-23/24** (Cemâziyelâhir 1209 ∩ Aralık 1794, kesişimin ilk günü; tablo çevirisi epoğa göre 23 ya da 24 Aralık, NAOJ/Diyanet tablosuyla kesinleştirilmeli) + `ic_not` hicrî beyan. Metindeki "idam" TDV'de geçmiyor → "öldürüldü" | TDV "Zendler": «Lutf Ali Han'ın öldürülmesiyle (Cemâziyelâhir 1209 / Aralık 1794)» |
| 27 | V9d | Girit, Aziz Titus isyanı | 1363-08-09 | **1363-08-08** ya da 9 Ağustos'u veren kaynak okunup hakemli karar | Treccani DBI "Trevisan, Nicolò": «dall'8 agosto 1363» |
| 34 | V9d | Kara Ölüm (Venedik) | 1348-01-25 | **1348-03-01**, ay hassasiyetinde; `ic_not`: 25 Ocak depremin günü | Treccani *Storia di Venezia*, «Le "temporali calamità"»: deprem «25 gennaio 1348»; veba için «nessun riflesso ufficiale … prima della fine del mese di marzo 1348» |

Ek (yanlış değil, iyileştirme): #1 fransa-A Pippin 768-01-01 → en az 768-09-01 (CMH II: «Shortly
before his death in September 768»). Her taşımada ±30 gün kırılma kontrolü (Değişmez 2) ve
CELISKI-DEFTERI satırı (#27) uygulayıcının işidir.
