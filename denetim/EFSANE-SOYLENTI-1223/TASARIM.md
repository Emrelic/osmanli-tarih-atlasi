# TASARIM — "Efsane / söylenti" ek okuma kartı türü (Emre emri 23.12.2026)

Amaç: akademik kaynakla teyit edilemeyen ya da aksi teyit edilen, ama halk arasında yaygın bilgileri
**açıkça "bilimsel kaynakla desteklenemiyor" uyarısıyla** sunan ayrı bir ek okuma kartı türü. Bu kartlar
`kesinlik` ölçeğinde "kesin" değildir; olay anlatmaz, **bir iddianın akıbetini** anlatır.

## 1. Şema (VERI-YAPISI.md "Ek okuma kartı" bölümünün uzantısı)

`data/ekokuma_efsane_<NN>.js` → `window.EKOKUMA_EFSANE_<NN>` (dizi). Mevcut alanlar aynen (`id`, `baslik`,
`olay:["YYYY-MM-DD|madde adı"]`, `kisa`, `metin`, `kaynak`, `ic_not`, `yayin_adayi`) + yeni:

| alan | değer |
|---|---|
| `tur` | `"efsane-soylenti"` (tek yeni tür; alt ayrım `alt_tur`) |
| `alt_tur` | `iddia` · `halk-inanisi` · `sehir-efsanesi` · `destansi-hikaye` · `soylenti` · `menkibe` · `rivayet` · `dogru-bilinen-yanlis` · `populer` |
| `bilimsel_durum` | `desteklenemiyor` (akademik kaynakta bulunamadı) · `aksi-teyitli` (akademik kaynak aksini söylüyor) · `kismen` (bir kısmı belgeli) |
| `iddia` | 1 cümle: halk arasında ne söyleniyor |
| `bakilan` | `["TDV İslâm Ans. <madde>", "<dergi, cilt/sayı, yazar, yıl>", …]` — "bulunamadı" beyanının dayanağı |
| `yayginlik` | `{olcum:"GG.AA.YYYY", sayfa:N, tur_sayisi:N, not:"…"}` — forum/blog YALNIZ yaygınlık ölçer, kaynak değildir |
| `kesinlik` | her zaman `"iddia"` |
| `yayin_adayi` | `false` başlar; Emre onayı + KASA kapısı olmadan `true` olmaz |

- `kaynak:` yalnız akademik/ansiklopedik kaynağı yazar (kartın "bilimsel kaynakta şu bulunuyor" kısmı). Forum/blog/Vikipedi
  `kaynak:`a **yazılmaz**; yaygınlık kanıtı `yayginlik.not` + `ic_not`ta ("ağırlık ölçümü: …") durur.
- Aksi teyit ya da "bulunamadı" beyanı için `ic_not`ta hangi kaynaklara bakıldığı (TDV, İSAM, DergiPark, YÖK…) yazılır; okunamayan "okunmadı".
- Tek ciddi kaynak yeter (CLAUDE.md 22.12.2026): metni okunmuş, gün/olgu kaynakta aynen var, çelişki yok, `ic_not`a "TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): …".
- `metin` ≤900 karakter, şablon: **"Şöyle bir iddia/söylenti/inanış var → akademik kaynaklarda şu bulunuyor / şu bulunamadı → bu nedenle bilimsel olarak desteklenemiyor."** Dil tarafsız; alay yok.
- Kronoloji bağı: `olay` ile mevcut maddeye; maddesi yoksa **yeni madde önerisi** `KUYRUK.md`de (en yakın devlet kronolojisi → yoksa dünya kronolojisi). Kimlik/gün uydurulmaz; Değişmez 2 evreni bu kartlarla genişletilmez, madde eklenirse kendi kuralları (gün+kaynak) geçerlidir.

## 2. Arayüz (uygulanacak — bu oturum `js/app.js`e dokunmadı, motor/UI değişikliği ayrı iş)

- `EKOKUMA_TUR`a tek satır: `"efsane-soylenti": { etiket: "🌫️ Efsane / Söylenti", kaynak: function () { return _ekHavuz(); } }`
  (D099: tanımsız tür sessizce kaybolur ⇒ satır, kart `tur`u ile aynı commit'te iner). Dosya adları `_EKOKUMA_DOSYA_ADLARI` ve
  `arac/denetle_yayin.py` listelerine eklenir (yoksa yayın kapısı "yetim" öter).
- Kart gövdesinde üstte **rozet**: `⚠️ BİLİMSEL DEĞİL — akademik kaynakla desteklenemiyor` (alt_tur'a göre ikinci satır: "Şehir efsanesi", "Rivayet"…);
  `aksi-teyitli` için "Akademik kaynaklar aksini gösteriyor". Rozet renk olarak kehribar (uyarı), kırmızı değil (suçlayıcı olmasın); satır başlığı simgesi 🌫️.
- Akordeon başlığı soru/iddia biçimindedir ("Yıldırım Bayezid demir kafese kapatıldı mı?"); `kisa` başlığa konmaz (mevcut kural).

## 3. Kapsam ve ağırlık ölçütü (Emre)

Her yanlış bilgi kapsama girmez: **belli bir inanan kitlesi olan, yayınlamaya değer ağırlıkta** olanlar.
Ağırlık ölçümü (yalnız yaygınlık; kaynak değil): her aday için ① kaç **bağımsız** sayfada/tartışmada geçiyor (forum, Soru-Cevap, blog,
haber/popüler tarih sitesi, video, ders/sınav içeriği) ② kaç **farklı tür** sitede ③ tartışma hacmi (yorum/cevap sayısı, tekrar).
Arama TR + EN (+ konunun dili) en çok 2 sorgu/aday; sonuçlar `yayginlik` alanına sayı olarak yazılır.

**Eşik (TASLAK — ilk 30 adayın ölçümü yapılınca kesinleşir):**
`bağımsız sayfa ≥ 5` **ve** `site türü ≥ 3` → kart yazılır · `3–4 sayfa / 2 tür` → "ikincil", kota boşsa · altı → atılır (BORC-DEFTERI "düşük ağırlık" satırı).
Ağırlıkta eşitlikte Osmanlı/Türk tarihiyle ilgili olan öne geçer (atlas önceliği). Eşik, ilk 30 ölçümden sonra bu dosyaya "KESİNLEŞTİ" notuyla yazılır; önce ölçüm, sonra eşik (ölçümsüz eşik uydurma olur).

## 4. Akış (kart başına)

1. Aday → yaygınlık ölçümü (≤2 sorgu) → eşik.
2. Akademik kaynak aranır (CLAUDE.md "Kaynak sırası": TDV → İSAM → TTK/Belleten → DergiPark → YÖK …), **tam metin okunur**.
3. Kaynakta: (a) iddia açıkça çürütülüyor → `aksi-teyitli`; (b) hiç geçmiyor → `desteklenemiyor` + `bakilan` listesi; (c) kısmen → `kismen` ve hangi kısmın belgeli olduğu.
4. Kart yazılır (`yayin_adayi:false`), `denetle.py` (veri değişmedi ama şema sağlaması: `node` ile dosya yüklenir), commit + kendi dalına push. `main`e GİRMEZ; Emre onayı + KASA kapısı.

## 5. Sınıflandırma sonucu (modelsiz, `siniflandir.js`, 23.12.2026, bu worktree)

- Toplam ek okuma kartı 1163; gizli (`yayin_adayi:false`) **967**.
- Ölçüt kelimeleri: iç notta/kaynakta Vikipedi/forum/blog/teyitsiz geçen **349** (regex geniş; Emre'nin "~161"inden fazla çünkü "forum" kelimesi "karşılaştırıldı, forum yok" gibi olumsuz geçişleri de yakalıyor — kesin sayı için elle süzme gerekir); efsane/rivayet/menkıbe/söylenti/uydurma kelimeli **145**; `kesinlik` ∈ {iddia 62, rivayet 28} = 90.
- İkisinin kesişimi 45. Birleşik ham aday havuzu 491 (`aday_ham.jsonl`); bunların çoğu **akademik "tartışma" kartıdır** (tarih/rakam çelişkisi), halk efsanesi değildir.
  Gerçek efsane/söylenti niteliğinde elle seçilen 29 kart `KUYRUK.md` A bölümünde; 4 kartlık "halifelik devri" ve 2 kartlık "demir kafes" çiftleri **birleştirilecek** (mükerrer).
- Gizli kartların tür dağılımı: tartışma 244 · savaş-hikâyesi 219 · sebep-sonuç 123 · kavram 112 · tartışma-meselesi 118 · diğer ≤ 24 (ayrıntı `siniflandir.js` çıktısı).
- Efsane/söylenti adayı olarak mevcut kartlar 3 ayrım taşır: (i) kartı **yeniden etiketle** (içerik zaten rivayeti anlatıyor: demir kafes, Edebali rüyası, halifelik devri); (ii) kart **yeniden yazılır** (soru/uyarı çerçevesi); (iii) tartışma kartı olarak kalır (tarih çelişkisi, efsane değil) — bu 3. grup bu kapsamda DEĞİL.

## 6. Sınırlar / açık

- Ağırlık ölçümü ve akademik kaynak okuma haftalık limit (≥%60) nedeniyle başlamadı; sıfırlanma 24.12.2026 00:00 TR.
- UI (`EKOKUMA_TUR` satırı, rozet CSS) uygulanmadı — kartlar dosyada hazır olunca ayrı ve küçük bir iş.
- B listesi (kaynaksız ADAY) genel kültür bilgisidir: hiçbiri veri olarak kullanılamaz; yalnız arama konusudur.
