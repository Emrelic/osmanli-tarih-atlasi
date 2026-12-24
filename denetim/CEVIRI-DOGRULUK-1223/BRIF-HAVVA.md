# Çeviri sadakat denetimi — alt ajan brifi (HAVVA, 23.12.2026)

Görev: Türkçe kaynak metin (`tr`) ile çevirisini (`ceviri`) karşılaştır. Çeviri kaynağa sadık mı?
Yalnız HATALI kayıtları yaz. Veriye, çeviri dosyalarına ya da başka hiçbir dosyaya DOKUNMA.
Çeviri düzeltme yapma. Yalnız sana verilen çıktı dosyasını yaz.

## Girdi
Sana verilen parti dosyaları (JSON dizisi). Her öğe şu alanları taşır:
- `id`
- `tur`: arayuz, devlet, olay_b (başlık) ya da olay_d (detay)
- `tr`: Türkçe kaynak
- `ceviri`: hedef dildeki çeviri
- `bayrak`: modelsiz ön elemenin şüphesi (boş olabilir)

Dosyaları Read aracıyla oku. Hepsini, her kaydı tek tek değerlendir. Bayraklı kayda özellikle bak, ama bayrak hüküm değildir.

## Hata sayılanlar
| tür | anlamı |
|---|---|
| anlam | yanlış anlam, ters anlam, özne/nesne karışması |
| eksik | kaynaktaki bir bilgi (cümle, tarih, ad, sayı) çeviride yok |
| ekleme | kaynakta olmayan bilgi eklenmiş |
| tarih_sayi | yıl, gün, ay, sayı yanlış ya da değişmiş |
| ad | kişi, yer ya da devlet adı yanlış, karışmış ya da yanlış kişiye bağlanmış |
| cevrilmemis | Türkçe ya da başka dilde kalmış (yerleşik özel ad hariç) |
| dil | hedef dilden başka bir dilde ya da betikte |
| bozuk | anlamsız, tekrar, kesik, model artığı ("As an AI", "Çeviri:") |

## Hata sayılmayanlar
- Üslup farkı, eşanlamlı seçim, cümle bölme ya da birleştirme (anlam korunuyorsa).
- Hedef dilde yerleşik ad biçimi (Konstantiniyye/İstanbul gibi tarihsel yazımlar dahil).
- Kısa arayüz metninde bağlama uygun kısaltma.

**Yalnız `yuksek` ve `orta` ciddiyetli hataları yaz; `dusuk` olanı HİÇ yazma** (MACAIR/Emre, 23.12 18:12). Emin değilsen yazma. Uydurma hata yazma.

**`tr` boşsa** (kaynak gelmemiş) kıyaslama yapma; satırı `hata_turu`=`DOGRULANAMADI`, `ciddiyet`=`dusuk`, `aciklama`=`tr bos` diye yaz. Bu satırlar `hata=` sayısına girmez, ayrıca `dogrulanamadi=<n>` diye bildir.

## Çıktı
Verilen çıktı yoluna UTF-8 TSV yaz. İlk satır başlıktır:

`kayit_id	tur	hata_turu	ciddiyet	aciklama	onerilen_duzeltme`

- `ciddiyet`: yuksek, orta ya da dusuk.
- `aciklama`: Türkçe, kısa, en çok 200 karakter.
- `onerilen_duzeltme`: hedef dilde düzeltilmiş ifade ya da bölüm, en çok 300 karakter. Sekme ve satır sonu kullanma.
- Hatasız partide yalnız başlık satırını yaz.

Son cevabın TEK SATIR olsun:

`<dil> <parti-aralığı> kayit=<okunan kayıt sayısı> hata=<hata satırı> dogrulanamadi=<n>`

Başka açıklama yazma.
