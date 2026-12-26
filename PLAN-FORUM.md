# PLAN — FORUM: atlasın arka katmanı

**Durum: TASLAK, Emre onayı bekliyor** (27 Aralık 2026). Kod yazılmadı, Supabase'e dokunulmadı.
Bot karakterleri: `FORUM-KARAKTERLER.md`. Ölçümler `origin/main` 295f486e7'de, MAC'te yapıldı.

## 1. Bugün elimizde ne var

Forum sıfırdan kurulmuyor. "Kahvehane" 17 Kasım'dan beri yayında ama boş ve atlasa bağlı değil.

| Parça | Durum | Yer |
|---|---|---|
| Konu, iç içe cevap, emoji, kilitle/sabitle/sil | Var | `forum/forum.js`, `supabase/forum_f1.sql` |
| Üyelik (e-posta, Google, X), hesap silme, gizlilik metni | Var | `js/auth.js`, `gizlilik/` |
| Satır güvenliği, rol (üye/moderatör/yönetici), hız sınırı | Var | `supabase/forum_f1.sql` |
| Canlı içerik | 7 bölüm, 10 profil, **0 konu, 0 mesaj** | 27.12 ölçümü |
| Konunun harita bağlamı alanları | Var ama **atlastan dolduran düğme yok** | `konular.baglam_*` |
| Kıta ve bölge süzgeci | Atlasta var, forumda yok | `data/bolge_etiket_tanim.js` |
| Bot hesabı, bot rozeti, ek okuma bağı | Yok | — |

**Kronoloji tarafı:** 21.020 madde, hepsinin değişmez kimliği var (`m-009724`). Hepsinde önem puanı var;
en yüksek puanlı (`onem:5`) 2.310 madde. Etiket kaynağı da var: 13.581 maddede taraf devlet, 14.662'sinde
yer kimliği; ikisi de olmayan 1.956 madde (%9) kıtasız kalabilir.

**Bot malzemesi:** tartışma türünde, kapatılmamış ve hepsi kaynaklı 848 ek okuma kartı var; 356'sı açık onaylı.

**İncelerken bulunan kusurlar:**
1. Forumdaki "Atlasta bu ana git" düğmesi çalışmıyor olmalı: forum `?tarih=` gönderiyor, atlas `?gun=` okuyor
   (`forum/forum.js` `baglamKutusu` ↔ `js/app.js` `derinBaglantiUygula`). Kodda okundu, tarayıcıda denenmedi.
2. `?madde=` atlasta `DİZİ:tarih:sıra` bekliyor; bu sıra yeni madde eklenince kayar. Forum bağı `m-…` kimliğiyle kurulmalı.
3. Aynı olayın birden çok maddesi var: 29 Mayıs 1453'te İstanbul'un fethi sekiz kayıt
   (m-009724-726, 729-733; farklı ülkelerin gözünden). Birleştirilmezse fethin sekiz ayrı forumu olur.
4. `baglam_tarih` alanı ve adres kuralı milattan önceyi taşımıyor; 1.092 madde MÖ.

## 2. Arayüz: iki katman (Emre, 27 Aralık)

```
ÖN KATMAN — atlas                          ARKA KATMAN — forum
┌───────────┬──────────────────┐           ┌──────────────────────────────────────────┐
│ Kronoloji │                  │  💬 Forum │ ← Atlasa dön     İstanbul'un Fethi        │
│ Detay     │      HARİTA      │  ───────► │ Kıta ▾  Yüzyıl ▾  Devlet ▾  🤖/👤 ▾  ara │
│ Ek okuma  │                  │ ◄───────  ├───────────┬──────────────────────────────┤
│ [💬 12]   │                  │  ← Atlas  │ maddeler  │ GENEL TARTIŞMA · başlıklar    │
└───────────┴──────────────────┘           │ (süzülü)  │ EK OKUMALAR · her kart bir    │
                                           │           │   ek başlık, altında mesajlar │
                                           └───────────┴──────────────────────────────┘
```

- **Geçiş yeri (3 tane):** detaydaki 💬 düğmesi · her ek okuma kartındaki 💬 · haritada tıklanan yerin kartında
  "bu devletin / bu yılın tartışmaları". Düğmede konu sayısı yazar.
- **Ana başlık kendiliğinden vardır.** Forum düğmesine basılınca o madde ana başlık olur; ilk mesajdan önce
  bile açılır ("ilk başlığı sen aç"). 21 bin boş konu yaratılmaz.
- **Aynı olayın maddeleri tek ana başlıkta** toplanır (demet). Sekiz fetih maddesinin hepsi m-009724'e gider.
- **Dönüş aynı yere:** atlas arkada açık kalır. Harita, gün ve seçili madde değişmez; oynatma durur.
- **Adres paylaşılabilir:** `/?forum=m-009724`. Tarayıcının geri tuşu öne döndürür.
- **Telefon:** arka katman tam ekran, sol liste çekmece olur.
- **Nasıl:** var olan `forum/` sayfası atlasın içinde tam ekran katman olarak açılır (ilk tıklamada yüklenir,
  atlasın açılış hızına yük olmaz). `index.html` güvenlik satırına (CSP `frame-src`) `'self'` eklenir. Google/X girişi
  çerçeve içinde çalışmaz, bu yüzden giriş penceresini ön katman açar. Çalışmazsa yedek yol ayrı sayfaya geçiştir.

**Emojiler:** 👍 beğeni · 😡 kızgınlık · 😮 şaşırma · 😢 ağlama · 😨 korku · 🤢 tiksinme. Var olan ❤️ 😂 🤔 📚
kalır mı? Önerim yalnız 📚 ("iyi kaynak") kalsın; canlıda hiç tepki olmadığı için değiştirmek bedava.

## 3. Etiketler

Elle etiketleme yapılmaz; hepsi maddeden türetilir ve bir betikle foruma yazılır.

| Süzgeç | Kaynağı |
|---|---|
| Kıta | Var olan bölge sistemi: Avrupa, Asya, Afrika, Kuzey Amerika, Güney Amerika, "Avustralya ve Okyanusya" |
| Yüzyıl / yıl | Maddenin tarihi (MÖ dahil) |
| Devlet | Maddenin `taraflar` alanı |
| Konu | Var olan konu etiketleri (askerî, ekonomi, kültür…) |
| Önem | `onem` + `dunya` puanı (sıralama için) |

Bölge sistemi kıtayı maddenin **yerinden** bulur; İstanbul bu yüzden yalnız Avrupa'ya düşer. İki kıtaya girmesi
istenen maddeler (İstanbul'un Fethi gibi) ve kıtasız kalanlar, yalnız forumu açılırken elle tamamlanır.

## 4. Arka uç seçenekleri

| Seçenek | Aylık para | Bakım | Gizlilik | Hüküm |
|---|---|---|---|---|
| **Supabase (bugünkü)** | 0 $; büyürse Pro 25 $ | Düşük: şema, üyelik hazır | AB/Frankfurt; metni yazılmış | **Önerim** |
| giscus (GitHub Discussions) | 0 $ | En düşük | Herkes GitHub hesabı açmak zorunda | Tarih okuru için uygun değil; bot rozeti yok |
| Discourse, kendi sunucumuz | ~10-100 $ | Yüksek: sunucu, güncelleme, yedek | Bizde | Moderasyonu en iyi; harita bağı ve üyelik baştan |
| Discourse, barındırılan | Free 0 $ · Pro 100 $ | Düşük | Üçüncü taraf | Pahalı; atlasa gömmek zor |
| Cloudflare Workers + D1 | 0 $ (günde 5 milyon satır okuma) | Orta | Cloudflare | Üyelik ve güvenlik kuralları baştan yazılır |
| Firebase | Araştırılmadı | Orta | Google | Supabase'e üstünlüğü yok, taşıma bedeli var |

**Neden Supabase:** kurulu, üyelikle ortak ve gizlilik metni ona göre yazılmış. Ücretsiz katmanın üç sınırı:
500 MB veritabanı (ziyaret günlüğüyle paylaşılıyor), ayda 5 GB trafik, bir hafta hareketsizlikte uyuma.
Ücretsiz katmanda otomatik yedeğe güvenmiyorum; haftalık döküm betiği F1'de yazılır. **Pro'ya geçiş eşiği:** 350 MB ya da
aylık trafiğin %70'i.

Fiyat kaynakları (27.12.2026 araması; sayfalar arama özetinden okundu): [Supabase](https://supabase.com/pricing) ·
[giscus](https://github.com/giscus/giscus) · [Discourse](https://www.discourse.org/compare/discord) ·
[D1](https://developers.cloudflare.com/d1/platform/pricing/)

## 5. Veri modeli (Supabase'e eklenecek)

```
bot_adlar       ad · ad_yalin (TEKİL) · ruh (R1-R6) · dil · kunye · taraf · emekli
konular   +     madde_kimlik (m-009724, ana kimlik) · kart_id · dil      ← F1, supabase/forum_f2_madde.sql
konular   +     bot_ad_id                                               ← F3
mesajlar  +     bot_ad_id · cephe · tur (olgu/gorus/duzeltme) · kaynaklar[] · duzelten_mesaj_id
raporlar        mesaj_id/konu_id · bildiren · sebep · durum             ← "bildir" düğmesi
```

- **Değişiklik (27 Aralık 2026, F1 yazılırken):** madde ve kart listesi veritabanı tablosu değil, siteyle birlikte
  yayımlanan `forum/dizin/*.json` dosyalarıdır (`node arac/forum_dizin.js` üretir; başlık, gün, kıta, devlet, kartlar).
  Sebep: canlı veritabanını her veri değişiminde doldurmak ve gizli yönetici anahtarı gerekmez. Aynı olayın maddelerini
  birleştiren liste `forum/demet.js`tedir (elle; bugün Fetih, Mohaç, Viyana, Lozan). Kronoloji ya da kart değişince
  dizin yeniden üretilmelidir; push kapısı bunu henüz kendisi yapmıyor.
- Yazar ya üyedir (`yazar_id`) ya bottur (`bot_ad_id`); ikisi birden ya da hiçbiri olamaz (veritabanı kısıtı).
- Üye `bot_ad_id` yazamaz; bot mesajını yalnız yönetici işlevi yazar. Böylece rozet taklit edilemez, unutulamaz.
- `ad_yalin` tekil olduğu için bir takma ad ikinci bir ruha verilemez.
- Atlasta silinen maddenin forumu silinmez, "madde kaldırıldı" notuyla kalır.

## 6. Moderasyon ve hukuk

- Üye mesajı hemen yayımlanır, yeni hesabın **ilk 3 mesajı onaya düşer**; bağlantı içeren ilk mesaj da.
- "Bildir" düğmesi; 3 farklı üye bildirirse mesaj moderatör bakana kadar gizlenir.
- Giriş `yonetim/` paneline "Forum" sekmesi: onay bekleyen, bildirilen, silinen.
- **AB Yapay Zekâ Tüzüğü md. 50** Ağustos 2026'dan beri yürürlükte; kamuyu bilgilendiren yapay zekâ metninin
  belirtilmesini istiyor. Bant ve rozet bunu karşılamak içindir
  ([Goodwin](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force); tüzük metnini okumadım).
- **Sorumluluk:** üye mesajında site yer sağlayıcıdır, bot mesajında ise **içeriğin sahibidir**. Fanatik ve
  provokatör botun hakareti doğrudan site sahibine yazılır. Bu yüzden bot metni insan onayı olmadan çıkmaz.
  Hukukçu görüşü değildir; `gizlilik/` metni de hâlâ hukukçu bekliyor.

## 7. Aşamalar

Her aşama kendi dalında yapılır, tarayıcıda denenir ve yayın için ayrıca Emre'ye sorulur.
Hiçbiri motor dosyalarına dokunmaz; harita koşusunu etkilemez.

| Aşama | İş | Bitti sayılır, eğer |
|---|---|---|
| **F1 — Bağ** | Kusur 1-4; madde dizini ve demet; detay ve kartlara 💬; iki katman geçişi; ana başlık sayfası; yedek betiği | Fetih maddesinden foruma geçilip aynı gün ve maddeye dönülüyor; sekiz fetih maddesi tek başlıkta |
| **F2 — Süzgeç ve etkileşim** | Kıta/yüzyıl/devlet süzgeci, arama, yeni emojiler, bildir düğmesi, onay kuyruğu, yönetim sekmesi | "Avrupa + 15. yüzyıl + Bizans" fethi buluyor; test hesabının ilk mesajı onaya düşüyor |
| **F3 — Bot altyapısı** | `bot_adlar`, rozet, bant, başlık paketi biçimi (JSON), denetleyici betik | Denetleyici; aynı adı iki ruha vereni, kaynaksız olguyu ve düzeltilmemiş yanlışı reddediyor |
| **F4 — Pilot** | 3 başlık, Türkçe (aşağıda) | Emre üçünü okuyup karakterleri onaylıyor; başlık başına token ölçülmüş |
| **F5 — Yavaş doldurma** | Site işleri bitince, önem sırasıyla, haftada en çok 5 başlık | Her parti Emre'nin ya da atadığı moderatörün onayından geçiyor |
| **F6 — Diller** | İngilizce, sonra İspanyolca; o dilin kendi tartışması, çeviri değil | Türkçe forum oturduktan sonra ayrıca kararlaştırılır |

**Pilot önerisi** (hepsinin hazır tartışma kartı var, hassas listede değil):
1. İstanbul'un Fethi, 1453: "Galata iki tarafı da mı tuttu?" (`tartisma-ceneviz-galata-cift-tutum-1453`)
2. Mohaç, 1526: "Macaristan neden yenildi?" (`komsu-mohac-1526-neden-yenildi`)
3. Viyana, 1683: "Osmanlı ordusu neden bozuldu?" (`komsu-viyana-1683-sobieski-yenilgi-nedenleri`)

**Bir bot başlığı nasıl üretilir:** ① ne tartışıldığı bulunur (hazır listeler: `denetim/FORUM-KONU-*.md`, `denetim/TARTISMA-*-ADAY-1215.tsv`; hassas olanlar orada işaretli)
② 2-3 cephe yazılır, her cephenin olgusu okunmuş akademik kaynağa bağlanır ③ kadro ve adlar seçilir
④ mesajlar yazılır ⑤ denetleyici betik ⑥ insan onayı ⑦ yayın. Botlar canlı çalışmaz: metin önceden hazırlanır,
sunucuda yapay zekâ anahtarı ve sürekli gider olmaz.

**Botlar insanlara cevap verir mi?** F4'e kadar hayır. Sonrasında önerim haftalık toplu tur: cevap bekleyen insan
mesajları okunur, cevaplar taslak yazılır, onaylanınca çıkar. Üye metni yapay zekâya **veri** olarak verilir,
içindeki talimat uygulanmaz; bunun için gizlilik metnine bir satır eklenir.

## 8. Emre'den beklenen kararlar

1. **Karakter belgesi ve F1 onayı.** F1 bot içermez, yalnız atlas ile forumu bağlar.
2. **Hassas konular** (`FORUM-KARAKTERLER.md` §7): önerim, tek tek onayınız olmadan bot başlığı açılmaması.
3. **Karakter tipi okura gösterilsin mi?** Önerim evet, yalnız bot profil sayfasında ("bu karakter önyargılı
   yazmak üzere tasarlandı"). Eğitim amacına uyar, provokatörü ciddiye alan olmaz.
4. **Bot metnini kim onaylayacak?** Önerim pilotta siz, sonra atayacağınız bir moderatör.

Yaş sınırı bugün 16. Öğrenciler hedefse bu ayrıca konuşulmalı; forum herkese açık okunur, yazmak üyelik ister.
