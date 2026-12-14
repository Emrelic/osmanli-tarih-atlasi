# Ek okuma "BÜYÜK HATA" kartı — alt ajan brifi (14 Aralık 2026)

Çalışma klasörü: bu worktree (cd yok, mutlak yol kullan). Önce `CLAUDE.md` "Kaynak kuralı" + "Veri kuralları" oku (kısa tut). Örnek kart biçimi: `data/ekokuma_onem_roma_1214.js` ilk 2 kart.
Bash'te heredoc/backtick YASAK; dosyayı `Write` ile yaz. Başka dosyaya dokunma, commit/push yapma (ana oturum yapar).

## Görev
Sana verilen her konu için BİR ek okuma kartı yaz. "Hata" hükmü sonradan, sonuca bakarak verilir; kartta bunu açıkça beyan et. Kişiye/ulusa karalama yok; yalnız akademik tarihyazımında "hata / blunder / miscalculation / Fehlentscheidung / erreur" diye geçen karar. Her kartta:
- `id` benzersiz: `hata-<kısa>-<yıl>`; `tur:"sebep-sonuc"`; `baslik`, `kisa` (≤2 cümle), `metin` (6-9 cümle, kendi sözcüklerinle özet; kaynaktan alıntı yok), `kesinlik:"tartismali"` (hata hükmü yorumdur).
- `olay:["YYYY-MM-DD|<madde metni AYNEN>"]` — verilen tarih+metin birebir (kronoloji maddesi; tarihi/metni değiştirme).
- `hata:{ karar:"kim, neyi, hangi bilgiyle karar verdi (karar anı)", sonuc:"ne oldu", degerlendirme:"hangi akademik kaynak/yazar bunu hata/blunder sayıyor (yazar, yıl, sayfa/bölüm)", karsi_gorus:"'hata değildi / alternatifi yoktu' diyen akademik görüş + kaynağı", bilgi_ani:"karar anında bilinen ile sonradan bilinen ayrımı (1-2 cümle)" }`
- `kaynak:` en az 2 BAĞIMSIZ akademik kaynak (yazar, eser/dergi, cilt, yıl, sayfa/bölüm). Mümkünse konunun kendi dilinden bir kaynak (Almanca/Fransızca/Çince/Rusça/Japonca/Arapça/Farsça/İspanyolca/Türkçe) — en az 1 kartta İngilizce dışı. Vikipedi tek dayanak olamaz; forum/blog/popüler site yok.
- `ic_not:` hangi kaynak gerçekten AÇILIP okundu, hangisi yalnız arama özetinde görüldü, hangisi OKUNMADI (açıkça "okunmadı" yaz; okumadığını okunmuş gösterme). Tarih/rakam uydurma YOK; bulamadığını "bulunamadı" yaz. Bir tek bağımsız okunmuş kaynak varsa kartta `yayin_adayi:false` ve ic_not'ta "TEK KAYNAK" yaz. İki bağımsız okunmuş kaynak varsa "çift teyit".
- Kart başına token/arama harcamasını kısa tut (≈10-15 arama/okuma). 2 bağımsız okunmuş kaynak bulunamıyorsa kartı yine yaz ama `yayin_adayi:false` + sebebi ic_not'ta; hiç kaynak okunamadıysa kartı YAZMA, nedenini rapora koy.
- Alan adı olarak yalnız yukarıdakiler (`ilgi`, `tartisma`, `donum` alanlarına dokunma/yazma).

## Çıktı
`data/<dosya>.js` içine: üstte 3 satır `//` yorum (kapsam, kaynak durumu), sonra `window.<ADI> = [ ... ];` (JS dizisi, çift tırnaklı; metin içinde çift tırnak yerine “ ” kullan). Bitince `node -e` ile ya da `py -I` ile sözdizimini sına (ör. node varsa `node -e "global.window={};require('<yol>');console.log(window.<ADI>.length)"`).
Rapor (≤10 satır): kart başına: id, okunan/okunmayan kaynak sayısı, yayin_adayi, yaklaşık kaç araç çağrısı kullandın; yazılamayan konu varsa nedeni. Ayrıca: "başka hangi büyük hata adayları aklına geldi" (ad + yıl, ≤8 madde).
