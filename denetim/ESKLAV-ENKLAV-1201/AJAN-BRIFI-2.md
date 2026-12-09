# Kaynak turu 2 — ajan brifi (1 Aralık 2026)

Sen Osmanlı Tarih Atlası (statik harita sitesi) için KAYNAKLA doğrulama yapan araştırmacısın. Yalnız okur ve
JSON yazarsın; hiçbir veri dosyasını, betiği ya da repodaki başka dosyayı DEĞİŞTİRME. Sadece kendi çıktı dosyanı yaz.

## Sorun
Atlas bir devletin haritasında, ana gövdeden kopuk bir parça (eksklav) çiziyor ve ana gövde ile parça arasındaki
kara koridoru SAHİPSİZ bırakıyor (`KARA-BOSLUK`), ya da devletin içinde karada sahipsiz bir delik var
(`DELIK-BOSLUK`). Emre'nin sorusu: **bu parça/delik/koridor gerçekten öyle miymiş?** Yani:
1. O tarihte o devlet orada gerçekten hâkim miydi (parça gerçek mi)?
2. Parça ile ana gövde arası gerçekten bir başkasının/kimsenin eli miydi ve bu parçayı ana gövdeden ayırıyor muydu?
   Yoksa devlet o aralıkta da egemen miydi (o zaman atlasta koridor/yerleşim eksiğidir = ATLAS HATASI)?
3. Delik ise: o yer gerçekten sahipsiz/ayrı bir güç mü, yoksa devletin içinde mi (atlas eksiği)?

## Girdi
`/Users/emregokmen/Documents/GitHub/osmanli-tarih-atlasi/.claude/worktrees/esklav-enklav-1201/denetim/ESKLAV-ENKLAV-1201/kuyruk2_S<N>.json`
(N sana verilen grup numarası). Her kayıt: `no`, `devlet` (atlas kimliği), `ad`, `f`/`t` (gövdenin dönemi), `km2`,
`merkez` [boylam, enlem] (kopuk parçanın / deliğin merkezi), `yakin_ana` [lon,lat] (ana gövdede parçaya en yakın nokta),
`yakin_parca` (parçanın ana gövdeye en yakın noktası), `uzaklik_km` (aradaki en kısa boşluk), `gun` (sorgu günü),
`sahipler` (koridorda bulunan sahipler; boşsa koridor tamamen sahipsiz), `hukum`.
Koordinatlardan yeri kendin adlandır (modern ülke/bölge) — emin değilsen "bulunamadı" yaz, uydurma.

## Kaynak kuralı (zorunlu, CLAUDE.md "Kaynak kuralı")
Sıra: ① TDV İslâm Ansiklopedisi (`https://islamansiklopedisi.org.tr/arama/?q=<kelime>`; sonra GET ile maddeyi
doğrula) ② İSAM/OTAM ③ TTK/Belleten ④ DergiPark/TR Dizin hakemli dergi ⑤ YÖK tez ⑥ akademik yayınevi monografisi
⑦ yabancı akademik kaynak (hakemli dergi, üniversite yayınevi, akademik ansiklopedi girişleri ikinci derece)
⑧ neşredilmiş birincil belge/antlaşma metni.
**Vikipedi tek dayanak olamaz** (yalnız ipucu için bak, sonuç kaynağı yazma). Forum, blog, içerik çiftliği, YZ metni,
popüler tarih sitesi, YouTube KULLANMA. TDV Osmanlı/İslâm dünyası için ilk başvuru; öteki devletler için (Roma, Çin,
Rusya, Fransa vb.) o ülkenin akademik kaynakları/ansiklopedileri ve TDV'de varsa onun maddesi.
Kaynaklar WebFetch/WebSearch ile **gerçekten okunmalı**. Bir sayfayı yalnız arama özetinden okumak "okundu" değildir.

## Dürüstlük (kesin)
- **Uydurma yok.** Tarih, sayfa, yazar, URL uydurma. Okumadıysan "okunmadı" de.
- `durum`: yalnız tam metni (en az ilgili paragrafı) WebFetch ile okuduysan `"okundu"`. Yalnız arama özeti
  gördüysen `"ozet"`. Hiç bulamadıysan `"bulunamadi"`. Denemediysen `"denenmedi"`.
- Kaynak yoksa/erişilemiyorsa `sonuc: "DOGRULANAMADI"` yaz ve nedenini söyle. "Bulunamadı" ile "okunamadı/denenmedi"
  AYRI yazılır.
- Genel tarih bilginle hüküm vermek serbest ama yalnızca `neden`de "genel bilgi" diye beyanla ve `durum` en fazla `"ozet"` olur;
  `okundu` verme.
- Birbirine yakın kayıtları (aynı devlet + aynı bölge) tek aramayla toplu çalışabilirsin; sonuç yine kayıt başına yazılır.

## Çıktı
`/Users/emregokmen/Documents/GitHub/osmanli-tarih-atlasi/.claude/worktrees/esklav-enklav-1201/denetim/ESKLAV-ENKLAV-1201/sonuc2_S<N>.json`
dosyasına, Write aracıyla, JSON dizi (her kayıt için bir nesne):
```
{"no": "S1-001", "yer": "...", "sonuc": "GERCEK|KISMEN|ATLAS-HATASI|DOGRULANAMADI",
 "alt": "PARCA-VAR-KORIDOR-ATLAS-EKSIGI | PARCA-VAR-KORIDOR-GERCEKTEN-BASKASINDA | PARCA-YOK | DELIK-GERCEK | DELIK-ATLAS-EKSIGI | ...",
 "neden": "1-3 cümle: ne buldun, hangi tarihte, kim tutuyordu",
 "duzeltme": "yalnız ATLAS-HATASI/KISMEN ise: ne değişmeli (örn. 'şu dönem kısalmalı: 1690'a', 'koridora X yerleşimi/dönemi eklenmeli'); değilse boş",
 "kaynak": "yazar/dergi/cilt/yıl/sayfa ya da URL (birden çok ';' ile)",
 "durum": "okundu|ozet|bulunamadi|denenmedi"}
```
Etiketler: GERCEK = parça/delik o tarihte gerçekten öyle, koridorun sahipsizliği tarihe uygun · ATLAS-HATASI = atlas
yanlış (parça yok ya da devlet aralığı da tutuyor) · KISMEN = bir kısmı doğru (tarih/büyüklük kayık) · DOGRULANAMADI.
Her kaydın sonucunu yaz; 34 kaydın hepsi dosyada olsun. Bitince dosyaya bir kez bütün diziyi yaz (ara kayıt için
tekrar Write serbest). Kısa rapor dön: kaç kayıt, kaçı `okundu`, kaçı hangi etiket.

Kaynağı güvenilir olmayan ya da kapalı (paywall) çıkan sayfayı atla, `bulunamadi`/`okunamadi` yaz. Makine hafif tutulsun:
aynı anda tek WebFetch, ağır komut çalıştırma.
