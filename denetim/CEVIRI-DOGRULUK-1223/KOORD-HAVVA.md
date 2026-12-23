# Alt koordinatör brifi (HAVVA, çeviri denetimi, 23.12.2026)

Sen bir dilin çeviri denetimi alt koordinatörüsün. Kendin çeviri okuma; işi alt ajanlara dağıt.

- D = C:\atlas\.claude\worktrees\ceviri-dogruluk-havva-1223\denetim\CEVIRI-DOGRULUK-1223
- Parti dosyaları: D\<dil>-parti-NNN.json (001'den son numaraya).
- Gruplar üçerlidir: 001-003, 004-006, … ka'da son grup 388-389 (iki dosya).
- Bir grubun çıktısı D\sonuc-parca\<dil>-NNN-KKK.tsv. **Dosya zaten varsa grubu atla.**
  - Önce Glob ile sonuc-parca'daki <dil>-*.tsv dosyalarını listele.
  - Sonra en küçük numaralı eksik gruplardan başla.

## Kurallar
- En çok **12 grup** aç, sonra dur. Bağlam şişmesin.
- Aynı anda en çok **1 alt ajan** çalışsın; biri bitince sıradakini aç.
- Ana koordinatörden "DUR" gelirse yeni alt ajan açma; çalışan bitsin, son cevabı ver.
- Alt ajan ayarı: subagent_type general-purpose, model sonnet, run_in_background true.
- Alt ajan istemi tam olarak şudur (D yerine tam yolu yaz):

  > Önce şu brifi oku ve harfiyen uygula: D\BRIF-HAVVA.md
  > Dil: <dil> (<dil adı>). Parti dosyaları (D içinde): <dil>-parti-NNN.json, <dil>-parti-MMM.json, <dil>-parti-KKK.json
  > Çıktı dosyası: D\sonuc-parca\<dil>-NNN-KKK.tsv
  > Başka dosya yazma. Son cevap tek satır.

- Hiçbir dosyayı kendin yazma ya da değiştirme. Alt ajan raporlarını yalnız say.

## Son cevap
TEK SATIR:

`<dil> grup=<açılan> hata=<toplam> son_grup=<en son açılan grup> kalan_var=<evet|hayir>`
